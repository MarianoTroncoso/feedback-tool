import { NextRequest, NextResponse } from "next/server";
import { submitFeedbackSchema } from "@/lib/validation";
import { decodePayload } from "@/lib/codec";
import { createRateLimiter } from "@/lib/rate-limit";
import { getResend } from "@/lib/resend";
import FeedbackReceivedEmail from "@/emails/feedback-received";

const rateLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 5 });

export async function POST(req: NextRequest) {
  // Rate limit by IP
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  const limit = rateLimiter(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  const body = await req.json();
  const parsed = submitFeedbackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  // Decode the questionnaire to get requester info
  let payload;
  try {
    payload = decodePayload(parsed.data.encodedData);
  } catch {
    return NextResponse.json(
      { error: "Invalid or corrupted questionnaire link." },
      { status: 400 }
    );
  }

  // Validate answer count matches question count
  if (parsed.data.answers.length !== payload.q.length) {
    return NextResponse.json(
      { error: "Answer count does not match question count." },
      { status: 400 }
    );
  }

  // Validate each questionIndex is within bounds and matches the expected type
  for (let i = 0; i < parsed.data.answers.length; i++) {
    const answer = parsed.data.answers[i];
    if (answer.questionIndex !== i) {
      return NextResponse.json(
        { error: "Answer indices must be sequential starting from 0." },
        { status: 400 }
      );
    }
    const expectedType = payload.q[i].t === "r" ? "rating" : "open-ended";
    if (answer.type !== expectedType) {
      return NextResponse.json(
        {
          error: `Answer type mismatch at index ${i}: expected ${expectedType}.`,
        },
        { status: 400 }
      );
    }
  }

  // Build formatted answers for the email
  const formattedAnswers = payload.q.map((q, i) => ({
    question: q.x,
    type: q.t === "r" ? "Rating" : "Open-ended",
    value: parsed.data.answers[i].value,
  }));

  const { error } = await getResend().emails.send({
    from: "Feedback Tool <onboarding@resend.dev>",
    to: payload.e,
    subject: `New feedback from ${parsed.data.firstName} ${parsed.data.lastName}`,
    react: FeedbackReceivedEmail({
      requesterName: payload.n,
      responderFirstName: parsed.data.firstName,
      responderLastName: parsed.data.lastName,
      answers: formattedAnswers,
    }),
  });

  if (error) {
    console.error("Failed to send feedback email:", error);
    return NextResponse.json(
      { error: "Failed to send email. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true });
}

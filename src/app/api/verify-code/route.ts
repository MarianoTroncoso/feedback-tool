import { NextRequest, NextResponse } from "next/server";
import { verifyCodeSchema } from "@/lib/validation";
import { verifyCode } from "@/lib/verification";
import { encodePayload } from "@/lib/codec";
import { createRateLimiter } from "@/lib/rate-limit";
import { getResend } from "@/lib/resend";
import LinkReadyEmail from "@/emails/link-ready";
import type { QuestionnairePayload } from "@/lib/types";

const rateLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 10 });

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = verifyCodeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  // Rate limit by session token to prevent brute-force guessing
  const limit = rateLimiter(parsed.data.session);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many attempts. Please request a new code." },
      { status: 429 }
    );
  }

  const result = verifyCode(parsed.data.session, parsed.data.code);

  if (!result.success) {
    const messages: Record<typeof result.reason, string> = {
      "not-found": "Session not found. Please request a new code.",
      expired: "Code has expired. Please request a new code.",
      "wrong-code": "Incorrect code. Please try again.",
      "too-many-attempts": "Too many failed attempts. Please request a new code.",
    };
    const statusMap: Record<typeof result.reason, number> = {
      "not-found": 404,
      expired: 410,
      "wrong-code": 401,
      "too-many-attempts": 429,
    };
    return NextResponse.json(
      { error: messages[result.reason] },
      { status: statusMap[result.reason] }
    );
  }

  // Build the shareable link
  const { entry } = result;
  const payload: QuestionnairePayload = {
    n: entry.name,
    e: entry.email,
    q: entry.questions,
  };
  const encoded = encodePayload(payload);
  const baseUrl = process.env.BASE_URL || "http://localhost:3000";
  const link = `${baseUrl}/feedback/${encoded}`;

  // Send the "link ready" email with a summary of the questions
  const questionsSummary = entry.questions.map((q) => ({
    type: q.t === "r" ? "Rating (1-5)" : "Open-ended",
    text: q.x,
  }));

  await getResend().emails.send({
    from: "Feedback Tool <onboarding@resend.dev>",
    to: entry.email,
    subject: "Your feedback questionnaire link is ready",
    react: LinkReadyEmail({
      name: entry.name,
      link,
      questions: questionsSummary,
    }),
  });

  return NextResponse.json({ link });
}

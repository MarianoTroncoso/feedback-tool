import { NextRequest, NextResponse } from "next/server";
import { sendCodeSchema } from "@/lib/validation";
import { createVerification } from "@/lib/verification";
import { createRateLimiter } from "@/lib/rate-limit";
import { getResend } from "@/lib/resend";
import VerificationCodeEmail from "@/emails/verification-code";

const rateLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 3 });

export async function POST(req: NextRequest) {
  // Rate limit by IP
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  const limit = rateLimiter(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Try again later." },
      {
        status: 429,
        headers: {
          "Retry-After": String(
            Math.ceil((limit.resetAt - Date.now()) / 1000)
          ),
        },
      }
    );
  }

  // Parse and validate body
  const body = await req.json();
  const parsed = sendCodeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { email, name, questions } = parsed.data;

  // Create verification entry + code
  const { session, code } = createVerification(email, name, questions);

  // Send verification email
  const { error } = await getResend().emails.send({
    from: "Feedback Tool <onboarding@resend.dev>",
    to: email,
    subject: `Your verification code: ${code}`,
    react: VerificationCodeEmail({ name, code }),
  });

  if (error) {
    console.error("Failed to send verification email:", error);
    return NextResponse.json(
      { error: "Failed to send email. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({ session });
}

import { Resend } from "resend";

// Lazy initialization to avoid throwing during build (no env vars at build time).
let _resend: Resend | null = null;

export function getResend(): Resend {
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY);
  }
  return _resend;
}

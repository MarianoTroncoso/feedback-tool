# Feedback Tool

## What it builds
A stateless web app for requesting peer feedback. Users create a custom questionnaire, get a shareable link, and receive answers via email. No database, no accounts — the questionnaire is encoded directly in the URL.

## Learning Objectives
- **URL encoding strategies**: Compression (deflate) + base64url to fit structured data in URLs
- **Serverless API design**: Stateless routes with in-memory stores on Vercel
- **Email delivery**: Resend API + react-email templates
- **Form state management**: Multi-step forms with client-side state
- **Input validation**: Zod schemas at API boundaries
- **Rate limiting**: Fixed-window algorithm implemented from scratch

## Tech Stack
- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- Resend + @react-email/components
- pako (deflate compression)
- zod (validation)
- vitest (testing)

## "Done" Definition
- Full flow works: create questionnaire → verify email → get link → share → teammate submits → email received
- Unit tests pass for codec, validation, verification, and rate-limit modules
- Deployed on Vercel free tier
- Mobile-responsive UI

## Good Practices
- Validate all inputs at API boundaries with Zod
- Keep the URL payload minimal (short keys, deflateRaw)
- Rate limit all public API routes
- React escapes HTML by default — never use dangerouslySetInnerHTML with user content
- Test the codec thoroughly (it's the foundation of the whole architecture)

## Common Mistakes to Avoid
- Don't use `Buffer` in shared code (not available in browser) — use `atob`/`btoa`
- Don't forget to re-add base64url padding before decoding
- Don't trust the `questionIndex` in feedback submissions without bounds checking
- Don't store secrets in the URL payload (email is acceptable for v1, but not passwords/tokens)

## Environment Variables
- `RESEND_API_KEY` — API key from resend.com
- `BASE_URL` — App URL (http://localhost:3000 in dev, production URL on Vercel)

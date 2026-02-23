# Feedback Tool

A stateless web app for requesting peer feedback. Create a custom questionnaire, get a shareable link, and receive answers via email — no accounts, no database.

## How it works

1. Enter your name and email, customize your questions
2. Receive a verification code via email
3. Enter the code to generate a shareable link (also emailed to you)
4. Share the link with teammates via Slack/Teams
5. Teammates open the link, fill in their name and answers, and submit
6. You receive the formatted feedback via email

All questionnaire data is encoded directly in the URL (JSON → deflate → base64url), so there's no database or server-side storage.

## Tech Stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS** for styling
- **Resend** + `@react-email/components` for email delivery
- **pako** for deflate compression
- **zod** for input validation
- **vitest** for testing

## Getting Started

### Prerequisites

- Node.js 20+
- A [Resend](https://resend.com) API key (free tier: 100 emails/day)

### Setup

```bash
npm install
cp .env.example .env.local
```

Edit `.env.local` and add your values:

```
RESEND_API_KEY=re_your_key_here
BASE_URL=http://localhost:3000
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Tests

```bash
npx vitest
```

39 tests covering codec, validation, verification, and rate limiting.

## Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Homepage: create questionnaire
│   ├── verify/page.tsx             # Enter verification code
│   ├── success/page.tsx            # Link ready + copy button
│   ├── feedback/[data]/page.tsx    # Teammate fills out questionnaire
│   ├── thank-you/page.tsx          # Confirmation after submit
│   └── api/
│       ├── send-code/route.ts      # Send verification email
│       ├── verify-code/route.ts    # Verify code, generate link
│       └── submit-feedback/route.ts # Submit answers, send email
├── lib/
│   ├── types.ts                    # Shared types
│   ├── codec.ts                    # URL encode/decode
│   ├── validation.ts               # Zod schemas
│   ├── verification.ts             # In-memory verification store
│   ├── rate-limit.ts               # Fixed-window rate limiter
│   ├── resend.ts                   # Lazy Resend client
│   └── constants.ts                # Limits, default questions
├── emails/                         # react-email templates
├── components/                     # UI components
└── __tests__/                      # Unit tests
```

## Deployment

Deploy to [Vercel](https://vercel.com):

1. Push to a GitHub repo
2. Import in Vercel
3. Add environment variables (`RESEND_API_KEY`, `BASE_URL`)
4. Deploy

Set `BASE_URL` to your production URL (e.g. `https://feedback-tool.vercel.app`).

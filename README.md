# Next.js forms protected by CleanTalk Anti-Spam

A Next.js App Router starter with a contact form and an order form that reject spam without a CAPTCHA. Every submission goes to a Route Handler that checks it with the [CleanTalk Anti-Spam API](https://cleantalk.org/anti-spam-api?utm_source=github&utm_medium=template&utm_campaign=vercel_template): sender email and IP reputation across 1,000,000+ protected websites, message text, and behaviour signals from the Bot Detector script. Real visitors never see a puzzle.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FCleanTalk%2Fnextjs-cleantalk-antispam-starter&env=CLEANTALK_API_KEY&envDescription=CleanTalk%20Anti-Spam%20access%20key%20(7-day%20free%20trial%2C%20no%20card)&envLink=https%3A%2F%2Fcleantalk.org%2Fregister%3Fproduct_name%3Danti-spam%26platform%3Dvercel_template&project-name=nextjs-cleantalk-antispam-starter&repository-name=nextjs-cleantalk-antispam-starter)

Demo: https://nextjs-cleantalk-antispam-starter.vercel.app

## What is inside

- `src/app/layout.tsx` loads the CleanTalk Bot Detector with `next/script` (`afterInteractive`). It adds a hidden `ct_bot_detector_event_token` field to every form.
- `src/components/ProtectedForm.tsx` is a client component that posts the form as JSON and shows the verdict under the form (`role="alert"` on block, `role="status"` on success).
- `src/app/api/submit/route.ts` checks the submission with the [cleantalk-antispam](https://www.npmjs.com/package/cleantalk-antispam) SDK and optionally forwards accepted submissions to a webhook.
- Tailwind CSS 4, TypeScript, no database. Plug in your own storage, email or CRM where the comment says so.

## Run locally

```bash
git clone https://github.com/CleanTalk/nextjs-cleantalk-antispam-starter
cd nextjs-cleantalk-antispam-starter
npm install
cp .env.example .env.local   # put your CleanTalk access key into CLEANTALK_API_KEY
npm run dev
```

Get an access key at [cleantalk.org](https://cleantalk.org/register?product_name=anti-spam&platform=vercel_template) (7-day trial, no card). Open http://localhost:3000 and submit a form with the email `stop_email@example.com`: CleanTalk always marks this address as spam, so you see the block. A real address with a normal message goes through.

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `CLEANTALK_API_KEY` | yes | Access key from your CleanTalk dashboard. Server-side only. |
| `SUBMISSION_WEBHOOK_URL` | no | Accepted submissions are POSTed here as JSON (Zapier, Make, n8n, your CRM). |

## How the check works

```ts
const verdict = await cleantalk.checkMessage({ email, name, message, ip, eventToken });
if (verdict.isSpam) return NextResponse.json({ message: verdict.reason }, { status: 403 });
```

`verdict.reason` explains the decision, `verdict.codes` lists the rule codes, `verdict.requestId` lets you find the request in the dashboard. The SDK fails open: if the CleanTalk cloud does not answer within 5 seconds, `verdict.skipped` is `true` and the submission goes through, so you never lose a lead to a network problem.

## Other forms

- Registration or newsletter sign-up (no message text): use `checkNewUser()` from the same SDK.
- Supabase Edge Function version with a table and RLS: https://github.com/CleanTalk/supabase-antispam-template
- Step-by-step article: https://blog.cleantalk.org/nextjs-contact-form-spam/

## License

MIT

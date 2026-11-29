# DreamForge

DreamForge is an AI media generator. Sign in with your email, pick text,
image, or audio, type a prompt, and get a result back.

## How it works

- Email sign-in via Supabase Auth (magic link / OTP).
- Generation runs through Supabase Edge Functions:
  - `synth-generate-text`
  - `synth-generate-image`
  - `synth-generate-audio`

## Run it locally

```bash
npm install
npm run dev
```

## What it needs

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_SUPABASE_URL` — your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — your Supabase anon (public) key

The three `synth-generate-*` Edge Functions must exist in that Supabase
project, or Generate will error. To go live, import this repo into Vercel,
set the two env vars above, and deploy.

## Tech

Next.js 14 (App Router), React 18, Supabase JS.

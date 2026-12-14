# AstroNova Studio

Mobile-first React + Vite creative workspace with Capacitor Android packaging and Supabase authentication, private project storage, and an Astro AI Edge Function.

## Features currently implemented
- Email/password sign-up, sign-in, email-verification flow (depending on Supabase Auth settings), and password-reset email.
- Authenticated project storage in Supabase Postgres with row-level security.
- Create, search, open, edit, save, refresh, and delete projects.
- Website, app-screen, playable tap-game, and code starter projects.
- HTML editor with sandboxed live preview.
- Astro AI chat through a Supabase Edge Function; the OpenRouter key stays server-side.
- Workspace settings and sign-out.

## Build
Run `npm install`, then `npm run build`.

## Android APK
GitHub Actions builds a debug APK on pushes to main. The debug APK is for testing, not a Play Store release-signed package.

## Current limitations
The Website, App, Game, and Code studios currently create editable HTML starter projects. They are not yet full visual no-code builders, native Android app generators, or advanced 2D/3D game engines. Project files are saved in the signed-in user's Supabase account. AI usage is subject to OpenRouter free-model availability and rate limits. Never put provider secrets in frontend code.

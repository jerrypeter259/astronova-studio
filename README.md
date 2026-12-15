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

## Android email-confirmation redirect

The Android app uses the native callback URL `com.astronova.studio://auth/callback`. In the Supabase Dashboard, open **Authentication → URL Configuration** for the `astronova-studio` project and:

- Set **Site URL** to `com.astronova.studio://auth/callback`.
- Add `com.astronova.studio://auth/callback` to **Redirect URLs**.

The app's signup and password-reset requests explicitly use this URL. The Android build registers the matching scheme and the Capacitor App plugin restores the Supabase session when the callback opens the app. If a custom email template builds a callback URL manually using `{{ .SiteURL }}`, update it to use `{{ .RedirectTo }}`; the default `{{ .ConfirmationURL }}` template can remain as-is.

## Build
Run `npm install`, then `npm run build`.

## Android APK
GitHub Actions builds a debug APK on pushes to main. The debug APK is for testing, not a Play Store release-signed package.

## Current limitations
The Website, App, Game, and Code studios currently create editable HTML starter projects. They are not yet full visual no-code builders, native Android app generators, or advanced 2D/3D game engines. Project files are saved in the signed-in user's Supabase account. AI usage is subject to OpenRouter free-model availability and rate limits. Never put provider secrets in frontend code.

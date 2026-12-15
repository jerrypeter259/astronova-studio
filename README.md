# AstroNova Studio

Mobile-first React + Vite creative workspace with Capacitor Android packaging and Supabase authentication, private project storage, and an Astro AI Edge Function.

## Features currently implemented
- Email/password sign-up, sign-in, email-verification flow (depending on Supabase Auth settings), and password-reset email.
- Authenticated project storage in Supabase Postgres with row-level security.
- Create, search, open, edit, save, refresh, and delete projects.
- Ask Astro AI to generate a complete website; the app saves it to My Projects and shows a live preview in the chat.
- Store provider API keys as Supabase Edge Function secrets, never in the public app.
- Website, app-screen, playable tap-game, and code starter projects.
- HTML editor with sandboxed live preview.
- Astro AI chat through a Supabase Edge Function; the OpenRouter key stays server-side.
- Workspace settings and sign-out.

## Android email-confirmation redirect

The Android app uses the native callback URL `com.astronova.studio://auth/callback`. In the Supabase Dashboard, open **Authentication → URL Configuration** for the `astronova-studio` project and:

- Keep **Site URL** set to your real HTTPS website address (not the Android app scheme).
- Add `com.astronova.studio://auth/callback` to **Redirect URLs**.

The app's signup and password-reset requests explicitly use this URL. The Android build registers the matching scheme and the Capacitor App plugin restores the Supabase session when the callback opens the app. If a custom email template builds a callback URL manually using `{{ .SiteURL }}`, update it to use `{{ .RedirectTo }}`; the default `{{ .ConfirmationURL }}` template can remain as-is.

## Private AI provider key

In Supabase Dashboard, open **Project Settings → Edge Functions → Secrets** and add `OPENROUTER_API_KEY` with your provider key. Do not put provider keys in React source, local storage, project files, generated websites, or APKs. The Astro AI Edge Function reads this secret server-side.

## Website publishing

Generated websites are saved and previewable inside AstroNova. A public free hosting URL requires connecting a hosting provider/account and deploying the saved website; a free subdomain may be available depending on that provider's current plan and limits. A preview inside the app is not itself a public domain URL.

## Build
Run `npm install`, then `npm run build`.

## Android APK
GitHub Actions builds a debug APK on pushes to main. The debug APK is for testing, not a Play Store release-signed package.

## Current limitations
The Website, App, Game, and Code studios currently create editable HTML starter projects. They are not yet full visual no-code builders, native Android app generators, or advanced 2D/3D game engines. Project files are saved in the signed-in user's Supabase account. AI usage is subject to OpenRouter free-model availability and rate limits. Never put provider secrets in frontend code.


## Astro AI conversation limits

AstroNova does not impose a fixed message count, conversation count, or per-message character limit in the chat interface. The app sends the full conversation history currently open in the chat. Actual requests and responses remain subject to the selected AI provider's context window, rate limits, availability, and any usage or billing rules. This is not a promise of unlimited provider access or unlimited output length.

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

## Website publishing and isolation

Generated websites are stored in the public Supabase Storage bucket `astronova-sites`. Their public URLs use the Supabase project hostname, which is a different origin from the AstroNova workspace. This separation prevents generated HTML from running on the same origin as the signed-in app. A published site is public to anyone with its link.

The `astro-publish` Edge Function verifies the signed-in user, checks ownership of the saved website project, and uses a server-side Supabase secret key to upload or remove the public HTML file. The public hosting bucket has a 200 KB object limit and accepts HTML files only. Never place secrets, passwords or private information in published content.

The AstroNova browser app itself is intended to be hosted at:

`https://jerrypeter259.github.io/astronova-studio/`

The GitHub Pages workflow still requires GitHub Pages to be enabled in the repository and its deployment to complete successfully. The browser URL must not be advertised as live until that workflow passes.

## Privacy and terms

- Privacy policy: `public/privacy.html`
- Terms of use: `public/terms.html`
- The app links to both pages from the sign-up screen, Settings and footer.
- The developer must add a monitored support email to the official app listing before public distribution. Self-service account deletion is not currently available.
- The current OpenRouter privacy policy states its service is for people aged 18 or older. The adult app administrator must confirm provider eligibility for the intended audience before enabling AI in a public release; do not bypass provider age rules.
- Saved projects are protected by Row Level Security policies restricted to the authenticated owner. The `astro-chat` and `astro-publish` Edge Functions require authenticated sessions.

## Build
Run `npm install`, then `npm run build`.

## Android APK
GitHub Actions builds a debug APK on relevant app-code changes to main. The workflow applies the AstroNova adaptive Android launcher icon and registers the email deep link. The AstroNova Overview includes a **Build APK** shortcut that opens the Android workflow; sign in to GitHub and select **Run workflow** to start a manual build. When the run succeeds, download `app-debug.apk` from the repository's Releases page. The workflow creates a debug test APK unless all four protected GitHub Actions secrets are configured: ANDROID_KEYSTORE_BASE64, ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS, and ANDROID_KEY_PASSWORD. With those secrets, it creates a signed release APK. A parent or guardian should create and securely store the long-lived signing key; never commit the keystore or passwords.

## Current limitations
The Website, App, Game, and Code studios currently create editable HTML starter projects. They are not yet full visual no-code builders, native Android app generators, or advanced 2D/3D game engines. Project files are saved in the signed-in user's Supabase account. AI usage is subject to OpenRouter free-model availability and rate limits. Never put provider secrets in frontend code.


## Astro AI conversation limits

AstroNova sends at most the 40 most recent messages per request, with a maximum of 12,000 characters per message and 60,000 characters total. The selected AI provider also applies its own context, output, availability, rate and usage limits. This is not a promise of unlimited provider access or unlimited output length.

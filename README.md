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

The Pages workflow builds and hosts the AstroNova browser app at:

`https://jerrypeter259.github.io/astronova-studio/`

It also includes separately generated websites from the `sites/` directory at project-specific paths, for example:

`https://jerrypeter259.github.io/astronova-studio/<project-id>/`

Generated websites receive a visible **Built with AstroNova Studio** credit. Publishing uses GitHub Pages (not Cloudflare). When a user asks Astro AI to create a website, AstroNova saves the generated project and then offers a confirmation before automatically publishing it. After the Pages workflow succeeds and the public URL responds successfully, the live link appears on the AI project card and is saved to the project. A preview inside the app is not a public website URL.

To enable hosting, open the repository's **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**. Website publishing also needs a fine-grained GitHub personal access token limited to this repository with **Contents: Read and write** and **Actions: Read-only** permissions. Store it in Supabase Edge Function secrets as `ASTRONOVA_GITHUB_TOKEN`. Never place the token in frontend code or chat. A parent or guardian should help with account settings and protect the token.

For browser sign-up and password reset, add `https://jerrypeter259.github.io/astronova-studio/` to Supabase **Authentication → URL Configuration → Redirect URLs**. Keep the Android callback `com.astronova.studio://auth/callback` in the allow-list as well.

## Build
Run `npm install`, then `npm run build`.

## Android APK
GitHub Actions builds a debug APK on pushes to main. The AstroNova Overview includes a **Build APK** shortcut that opens the Android workflow; sign in to GitHub and select **Run workflow** to start a manual build. When the run succeeds, download `app-debug.apk` from the repository's Releases page. The debug APK is for testing, not a Play Store release-signed package.

## Current limitations
The Website, App, Game, and Code studios currently create editable HTML starter projects. They are not yet full visual no-code builders, native Android app generators, or advanced 2D/3D game engines. Project files are saved in the signed-in user's Supabase account. AI usage is subject to OpenRouter free-model availability and rate limits. Never put provider secrets in frontend code.


## Astro AI conversation limits

AstroNova does not impose a fixed message count, conversation count, or per-message character limit in the chat interface. The app sends the full conversation history currently open in the chat. Actual requests and responses remain subject to the selected AI provider's context window, rate limits, availability, and any usage or billing rules. This is not a promise of unlimited provider access or unlimited output length.

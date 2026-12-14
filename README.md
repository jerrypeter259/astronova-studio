# AstroNova Studio

Independent React + Vite creative workspace with Capacitor Android packaging.

## Build
Run `npm install`, then `npm run build`.

## Android APK
A GitHub Actions workflow builds a debug APK on pushes to main and on manual dispatch. Download the `astronova-studio-debug-apk` artifact from the Actions run. This debug APK is for testing, not a Play Store release-signed package.

## Current limitations
Astro AI is a setup placeholder. No model provider, API key, backend, database, or full game engine is connected. Studio creation tools and project persistence remain to be implemented. Never put API secrets in frontend code.
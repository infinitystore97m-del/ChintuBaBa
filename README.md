# ChintuBaBa — native Android + website

The repository contains the complete Capacitor 7 source for com.chintubaba.jyotish. The Android app is a signed native APK, not a PWA.

## One-time source upload

Upload **one ZIP file** containing the complete source into the existing imports/ folder. No filename change and no separate files are required. The importer verifies the ZIP, extracts the project without replacing repository workflows, regenerates the lockfile and starts the signed APK build.

## Automatic releases

Every source change on main runs tests and creates a signed Android release. The original release key is encrypted in the existing Supabase Vault and is returned only after the exact GitHub Actions workflow proves its OIDC identity. No signing password or keystore is stored in the repository.

The APK and manifest are published as GitHub Release assets. The website APK buttons read the latest release metadata.

## Website auto-updates in installed apps

The first updater-enabled native APK includes @capgo/capacitor-updater for Capacitor 7. After that APK is installed, web-only changes (HTML, CSS, JavaScript and static assets) are packaged as an OTA bundle, checksummed and published with the release. Compatible installed apps download it in the background and activate it when the app backgrounds/reopens.

Native Android/plugin/permission/manifest/package changes still require a newer signed APK and Android's approval to install it. Older APKs without the updater cannot acquire it silently.

## Checks

npm test, npm run check and npm run release:check run in CI before signing. Never add .env.release, keystores, .jks files, signing passwords or service-role keys to the repo or upload ZIP.

The first signed APK must complete in GitHub Actions and pass apksigner verify before it is considered ready.

# ChintuBaBa V36.5 — Supabase APK release pipeline

## Existing Supabase storage

Use the existing Supabase project `astro` (ref `kdtlhsyeajouwocetzsj`). Its public bucket `android-releases` already exists with a 50 MiB object limit and the required APK, JSON, and text MIME types. The release workflow only uploads APK, checksum, and manifest objects to this bucket. It does not create, delete, or modify buckets, tables, policies, payment functions, or user data.

## Automatic build behavior

Every push to `main` triggers the full signed APK build, regardless of whether the change was in the website, Android project, Supabase source, assets, or tests. The same workflow can also be started manually with `full-app` or `app-only`; both produce a complete APK from the current repository state.

The app checks the public `apk-release.json` manifest and only accepts a real APK from the exact approved Supabase bucket/path with a valid SHA-256 checksum and package/version metadata. Android still requires the user to approve installation of a downloaded APK; an app or website cannot silently replace the installed native package.

## Required GitHub Actions repository secrets

Add these in GitHub Repository → Settings → Secrets and variables → Actions:

- `CHINTUBABA_KEYSTORE_BASE64` — Base64 of the original `ChintuBaBa_Android_Release_Key.jks`.
- `CHINTUBABA_KEYSTORE_ALIAS` — `chintubaba`.
- `CHINTUBABA_STORE_PASSWORD` — from the separate release credentials file.
- `CHINTUBABA_KEY_PASSWORD` — from the separate release credentials file.
- `SUPABASE_SERVICE_ROLE_KEY` — the server-side service-role key for project `kdtlhsyeajouwocetzsj`.

Do not commit or paste the keystore, passwords, service-role key, or `.env.release` to the repository. The source ZIP and local signing bundle are deliberately separate.

## Free-plan operation

GitHub Free supports Actions on private repositories with included usage. Standard Linux runner minutes beyond the monthly included allowance may incur usage charges, so keep the repository's Actions budget set to stop usage at the selected limit. No GitHub Pro subscription is required for this workflow.

## Important source-import state

The original source archive must be imported in full before this workflow can build. Do not treat a repository containing only the release README/workflow as a complete source project. Required source includes `package.json`, `package-lock.json`, `index.html`, `astro-engine.js`, `vendor/`, `assets/`, `android/`, `supabase/`, `tests/`, and the release scripts.

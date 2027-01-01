# ChintuBaBa

ChintuBaBa is a native Capacitor Android app (applicationId: `com.chintubaba.jyotish`) with a website frontend and Supabase backend.

## Release goals

- Keep the canonical source in this repository.
- Use GitHub Actions on GitHub Free; private repository compatibility is required.
- Use the existing Supabase project `astro` (ref `kdtlhsyeajouwocetzsj`) and preserve the pre-existing public `android-releases` bucket.
- Separate web-layer releases (HTML/CSS/JS/assets) from native APK releases (Android/Gradle/plugins/permissions).
- Use the same first-release Android signing key for all in-place APK upgrades. Keep credentials only in GitHub Actions encrypted secrets.
- Never delete existing Supabase tables, functions, policies, objects, or buckets as part of release automation.

## Current source baseline

The supplied V36.5 package identifies app version `1.8.4`. It contains the website source, Capacitor Android project, Supabase function/migration snapshots, release scripts and regression tests. Its `npm test` and `npm run check` pass in the inspection environment.

The repository was empty when initially audited. The provided source is retained as the baseline and must be imported before build workflows can produce a working app.

## Update boundary

An already-installed Android binary can receive OTA updates only for the web layer and only after a compatible native updater has been included in that binary. Android code, native plugins, permissions, manifest and Gradle changes require a newly signed APK and user-approved installation. OTA is not a mechanism for silently replacing native Android code.

## Required encrypted repository secrets

- `CHINTUBABA_KEYSTORE_BASE64`
- `CHINTUBABA_KEYSTORE_ALIAS`
- `CHINTUBABA_STORE_PASSWORD`
- `CHINTUBABA_KEY_PASSWORD`
- `SUPABASE_SERVICE_ROLE_KEY` (server-side upload only; never ship to a browser or APK)

Never commit `.jks`, `.keystore`, `.env.release`, service-role keys, or passwords.

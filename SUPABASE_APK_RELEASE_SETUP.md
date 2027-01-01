# ChintuBaBa V36.5 — APK release pipeline

## Existing storage (preserve it)

Use Supabase project astro (ref kdtlhsyeajouwocetzsj). Its existing public bucket android-releases already has a 50 MiB object limit and allows APK, JSON manifest, and checksum content types. The release workflow uploads to this bucket; it does not delete or recreate the bucket and does not change tables, RLS policies, Auth, payment functions, or user records.

## Release behavior

- Every push to main, other than the initial archive upload under imports/, runs a full Android APK build.
- The manual full-app option publishes a complete APK plus the build's web deployment bundle artifact.
- The manual app-only option still builds the complete current APK but exposes only the APK, manifest, and checksum as the workflow artifact.
- A private repository works with the same GitHub Actions workflow. No GitHub Pro subscription is required; usage remains subject to GitHub Free included Actions quota and spending controls.

## First-time repository import

Upload the supplied archive ChintuBaBa_V36_5_Supabase_Release_Pipeline_Source.zip to this exact repository path:

imports/ChintuBaBa_V36_5_Supabase_Release_Pipeline_Source.zip

The import-v36.5-source.yml workflow verifies the expected SHA-256, checks ZIP integrity and rejects signing secrets, then extracts the entire source tree without overwriting the active release workflow or repo-level safety docs. It commits the source, then explicitly dispatches android-apk.yml because a workflow commit made with GITHUB_TOKEN does not automatically trigger every other push workflow.

## Required GitHub Actions repository secrets

Add these in GitHub Repository → Settings → Secrets and variables → Actions:

- CHINTUBABA_KEYSTORE_BASE64
- CHINTUBABA_KEYSTORE_ALIAS (chintubaba)
- CHINTUBABA_STORE_PASSWORD
- CHINTUBABA_KEY_PASSWORD
- SUPABASE_SERVICE_ROLE_KEY (server-side uploader only; never place it in website JavaScript or the APK)

Use the original key from the separate signing bundle. The workflow compares its SHA-256 certificate fingerprint to the recorded ChintuBaBa first-release certificate and stops if it does not match. Do not create or rotate a signing key casually.

## Supabase publication

The CI uploader validates the release manifest, package ID, storage path, APK byte count and SHA-256. It uploads a unique versioned APK object and checksum before replacing apk-release.json, so clients are not pointed at a release until the APK is present. Objects over the existing 50 MiB bucket limit are rejected, not silently truncated.

## Installed app updates

The V36.5 app can check the published manifest and offer the latest full APK. Android requires user approval to install it. V36.5 does not include a Capacitor OTA updater; website source changes therefore cause a new APK release, but do not silently replace web assets already installed in an old APK. OTA web-bundle delivery requires a future native update that installs and tests a Capacitor 7-compatible updater plugin. Native plugin, Java/Kotlin, permission, manifest or Gradle changes require a full signed APK.

## Do not change unrelated Supabase resources

Do not run the historical migration directory against the live production project. This release pipeline only uses the existing bucket and release publisher. Preserve all tables, Edge Functions, payment settings, Auth settings, RLS policies, and stored user data.

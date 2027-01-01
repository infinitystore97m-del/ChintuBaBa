# ChintuBaBa — V36.5 source and Android release system

**Application:** com.chintubaba.jyotish  
**Current source baseline:** V36.5 / 1.8.4  
**Native shell:** Capacitor 7 / Android  
**Canonical website source:** repository-root index.html

This is a native Android app with a web application frontend. It is not a PWA replacement. The project includes the native Android wrapper, website assets, Supabase migration/function snapshots, regression tests, and release tooling.

## Release automation

- Every push to main (except the one-time source archive upload under imports/) runs the full signed Android APK release workflow.
- The workflow installs Node, Java and the Android SDK on a GitHub-hosted Linux runner; it runs the regression checks; it builds a complete signed APK; it verifies the original signing certificate; and it publishes the APK, checksum, and latest manifest to the existing Supabase android-releases bucket.
- The same workflow can be started manually with full-app or app-only. app-only still packages the complete current app but only attaches the APK release files as the Actions artifact.
- The workflow is designed for a private GitHub repository. It does not require GitHub Pro. GitHub Free Actions usage is subject to included monthly minutes/compute and storage limits; configure a spending limit that stops usage rather than allowing overage.

## Update behavior

A source-code change on main produces a new APK and publishes the latest signed release manifest in Supabase. The installed app checks the manifest and can offer the newer APK. Android still requires the person using the device to approve installation of a downloaded APK; apps cannot silently replace their installed native package.

V36.5 does not yet contain a native OTA web-bundle updater. Therefore this release pipeline guarantees an APK rebuild/publication for web and native source changes, but already-installed V36.5 APKs will only receive web changes when the user installs the newly signed APK. A future native release can add a Capacitor-compatible OTA updater for HTML/CSS/JavaScript-only updates. Native code, plugins, permissions, manifest or Gradle changes always require a new signed APK.

## Existing Supabase project

Use project astro (kdtlhsyeajouwocetzsj). The pre-existing public bucket android-releases is preserved, with its current 50 MiB file limit and existing APK/JSON/text MIME types. The uploader writes immutable versioned APK objects and their checksums first, then publishes apk-release.json last. No migration, Auth change, payment function change, bucket recreation, or deletion is part of the APK pipeline.

## GitHub Actions secrets

Configure these as repository Actions secrets, not ordinary variables:

- CHINTUBABA_KEYSTORE_BASE64 — Base64 of the original ChintuBaBa_Android_Release_Key.jks from the separate signing bundle.
- CHINTUBABA_KEYSTORE_ALIAS — chintubaba.
- CHINTUBABA_STORE_PASSWORD — value from the separate release credentials file.
- CHINTUBABA_KEY_PASSWORD — value from the separate release credentials file.
- SUPABASE_SERVICE_ROLE_KEY — service-role key for Supabase project kdtlhsyeajouwocetzsj, used only by the CI uploader.

Never commit the .jks, .keystore, .env.release, Base64 key, passwords, or Supabase service-role key. The original signing certificate SHA-256 is pinned in the workflow; a different key fails the build rather than silently breaking Android upgrades.

## First-time source import

The source-import workflow is prepared to unpack the exact V36.5 Supabase release source archive after it is uploaded to imports/ChintuBaBa_V36_5_Supabase_Release_Pipeline_Source.zip. It verifies the archive SHA-256 before extraction, does not overwrite the active Android release workflow or repository safety files, commits the full source tree, and then dispatches the APK workflow.

## Verification

Run npm ci, npm test, npm run check, and npm run release:check. For a signed release, the runner needs Android SDK Platform 35 / Build Tools 35.0.0, Java 21, Node 22, and the protected original signing key. The workflow performs apksigner verify before uploading.

The source ZIP contains no release keystore or .env.release credential file. The separate release bundle is the only place where signing credentials belong.

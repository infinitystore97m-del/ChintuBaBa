# One-time ChintuBaBa source upload

Upload **one ZIP file** containing the complete V36.5 project into this existing imports/ folder. Keep its name as-is; the importer accepts any ZIP filename. Do not upload .env/.env.release, passwords, .jks/keystore files or other credentials.

After the upload commit, GitHub Actions verifies and extracts the source, regenerates the dependency lockfile, commits the complete project to main and starts the signed APK build. No other file, rename or manual secret setup is required.

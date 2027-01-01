# Source archive upload

Upload the complete verified source archive to this folder using this exact filename:

ChintuBaBa_V36_5_Supabase_Release_Pipeline_Source.zip

The upload triggers .github/workflows/import-v36.5-source.yml. That workflow verifies the archive checksum, rejects any signing files or secrets in the ZIP, imports the complete project tree without overwriting the repository's current workflow/safety documentation, commits the files, and dispatches the APK release workflow.

Verified archive SHA-256: 6686b77d6852a8fa849260f60612a612e21548cda1c8984c7fb3c4e369636174.

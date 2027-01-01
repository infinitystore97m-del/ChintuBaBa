# Source archive upload

Upload the complete verified source archive to this folder using this exact filename:

ChintuBaBa_V36_5_Supabase_Release_Pipeline_Source.zip

The upload triggers .github/workflows/import-v36.5-source.yml. That workflow verifies the archive checksum, rejects any signing files or secrets in the ZIP, imports the complete project tree without overwriting the repository's current workflow/safety documentation, commits the files, and dispatches the APK release workflow.

Verified archive SHA-256: 7b41c13d7e8976172f07d12249a26ed2857439f805a3d68871347614ded63f89.

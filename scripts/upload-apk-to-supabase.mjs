import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const artifacts = path.join(root, 'release-artifacts');
const url = process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required.');
}

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const manifest = JSON.parse(
  await readFile(path.join(artifacts, 'apk-release.json'), 'utf8'),
);

if (
  manifest.format !== 'signed-apk' ||
  manifest.packageId !== 'com.chintubaba.jyotish' ||
  !Number.isInteger(manifest.versionCode) ||
  !/^[a-f0-9]{64}$/i.test(manifest.sha256 || '') ||
  !/^releases\/[A-Za-z0-9._-]+\/ChintuBaBa\.apk$/.test(manifest.storagePath || '')
) {
  throw new Error('Refusing to upload an invalid APK release manifest or storage path.');
}

const apkPath = path.join(artifacts, 'ChintuBaBa.apk');
const apkInfo = await stat(apkPath);

if (!apkInfo.isFile() || apkInfo.size < 500_000 || apkInfo.size > 50 * 1024 * 1024) {
  throw new Error(
    `APK size ${apkInfo.size} is outside the configured Supabase Free bucket limit (50 MiB).`,
  );
}

const apk = await readFile(apkPath);
const actualHash = createHash('sha256').update(apk).digest('hex');

if (
  actualHash.toLowerCase() !== manifest.sha256.toLowerCase() ||
  Number(manifest.bytes) !== apkInfo.size
) {
  throw new Error('APK bytes do not match the release manifest checksum/size.');
}

const baseUrl = `${url.replace(/\/$/, '')}/storage/v1/object/public/android-releases`;
if (
  manifest.downloadUrl !==
  `${baseUrl}/${manifest.storagePath}?download=ChintuBaBa.apk`
) {
  throw new Error('APK download URL does not match the configured Supabase project and release path.');
}

// Upload immutable release assets first. Publish the latest manifest last so
// clients never observe a new version before its APK and checksum are available.
const files = [
  [
    manifest.storagePath,
    apk,
    'application/vnd.android.package-archive',
    '31536000',
  ],
  [
    `${manifest.storagePath}.sha256`,
    await readFile(path.join(artifacts, 'ChintuBaBa.apk.sha256')),
    'text/plain',
    '31536000',
  ],
  [
    'apk-release.json',
    await readFile(path.join(artifacts, 'apk-release.json')),
    'application/json',
    '0',
  ],
];

for (const [name, body, contentType, cacheControl] of files) {
  const { error } = await supabase.storage
    .from('android-releases')
    .upload(name, body, { contentType, cacheControl, upsert: true });

  if (error) {
    throw new Error(`Supabase upload failed for ${name}: ${error.message}`);
  }

  console.log(`Uploaded ${name} (${body.length} bytes)`);
}

console.log('Verified APK release uploaded. Latest manifest was published last.');

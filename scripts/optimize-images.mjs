import { readdir, stat } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('..', import.meta.url)), 'public', 'assets');
const RASTER = new Set(['.png', '.jpg', '.jpeg']);
const MAX_WIDTH = 1920;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else if (RASTER.has(extname(entry.name).toLowerCase())) files.push(path);
  }
  return files;
}

async function optimize() {
  let sharp;
  try {
    sharp = (await import('sharp')).default;
  } catch {
    console.log('sharp not installed — skip image optimization (npm i -D sharp)');
    return;
  }

  let files;
  try {
    files = await walk(root);
  } catch {
    console.log('No public/assets directory — skip image optimization');
    return;
  }

  if (files.length === 0) {
    console.log('No PNG/JPG images found under public/assets');
    return;
  }

  for (const file of files) {
    const image = sharp(file);
    const meta = await image.metadata();
    const pipeline =
      meta.width && meta.width > MAX_WIDTH
        ? image.resize({ width: MAX_WIDTH, withoutEnlargement: true })
        : image;

    const webpPath = file.replace(/\.(png|jpe?g)$/i, '.webp');
    const isHero = /hero-iphone-electric/i.test(file);
    const webpQuality = isHero ? 92 : 82;
    await pipeline.clone().webp({ quality: webpQuality, effort: 4 }).toFile(webpPath);

    const before = (await stat(file)).size;
    const after = (await stat(webpPath)).size;
    console.log(
      `✓ ${file.replace(root, '')} → WebP ${Math.round(after / 1024)} KiB (was ${Math.round(before / 1024)} KiB PNG/JPG)`
    );
  }
}

optimize().catch((err) => {
  console.error(err);
  process.exit(1);
});

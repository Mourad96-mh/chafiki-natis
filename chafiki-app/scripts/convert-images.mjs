import sharp from "sharp";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";

const PUBLIC_DIR = path.resolve("public");
const MAX_SIDE = 1400; // only downscale if larger
const QUALITY = 80;

const files = (await readdir(PUBLIC_DIR)).filter((f) =>
  /\.(jpe?g|png)$/i.test(f)
);

for (const file of files) {
  const input = path.join(PUBLIC_DIR, file);
  const out = path.join(PUBLIC_DIR, file.replace(/\.(jpe?g|png)$/i, ".webp"));

  const img = sharp(input);
  const meta = await img.metadata();
  const resize =
    Math.max(meta.width, meta.height) > MAX_SIDE
      ? { width: meta.width >= meta.height ? MAX_SIDE : null,
          height: meta.height > meta.width ? MAX_SIDE : null,
          withoutEnlargement: true }
      : null;

  let pipeline = img;
  if (resize) pipeline = pipeline.resize(resize);
  await pipeline.webp({ quality: QUALITY }).toFile(out);

  const before = (await stat(input)).size / 1024;
  const after = (await stat(out)).size / 1024;
  const fmeta = await sharp(out).metadata();
  console.log(
    `${file.padEnd(22)} ${fmeta.width}x${fmeta.height}  ${before.toFixed(0)}KB -> ${after.toFixed(0)}KB`
  );
}

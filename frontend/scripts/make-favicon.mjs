import sharp from "sharp";
import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = join(__dirname, "../public/logo.png");
const dest = join(__dirname, "../app/icon.png");

// Read original image dimensions
const meta = await sharp(src).metadata();
const size = Math.min(meta.width, meta.height); // square crop

// Build a circular SVG mask
const circleMask = Buffer.from(
  `<svg width="${size}" height="${size}">
     <circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="white"/>
   </svg>`
);

await sharp(src)
  // Crop to square from centre
  .resize(size, size, { fit: "cover", position: "centre" })
  // Apply circular mask (composite mask as dest-in)
  .composite([{ input: circleMask, blend: "dest-in" }])
  // Output as PNG with transparency
  .png()
  .toFile(dest);

console.log(`✅ Round favicon saved → ${dest}`);


// Phone-size and full-size WebP copies of the screenshots: node scripts/images.mjs
import sharp from "sharp";
const jobs = { "bvconnect-events": [660, 1320], "bvconnect-agenda": [660, 1320], "global-trade-exchange-cover": [960, 1920], "orbit-cover": [960, 1920] };
for (const [name, widths] of Object.entries(jobs))
  for (const w of widths) {
    const { size } = await sharp(`public/work/${name}.jpg`).resize(w).webp({ quality: 82 }).toFile(`public/work/${name}-${w}.webp`);
    console.log(name, w, `${Math.round(size / 1024)} KB`);
  }

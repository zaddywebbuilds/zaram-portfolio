const sharp = require("sharp");
const fs = require("fs");
const path = require("path");
const src = process.argv[2];
const dest = process.argv[3];
fs.mkdirSync(dest, { recursive: true });
const files = fs.readdirSync(src).filter((f) => f.endsWith(".png"));
(async () => {
  for (const f of files) {
    const slug = path.basename(f, ".png");
    const out = path.join(dest, `${slug}.webp`);
    await sharp(path.join(src, f))
      .resize(1600, 1000, { fit: "cover", position: "top" })
      .webp({ quality: 72, effort: 5 })
      .toFile(out);
    const kb = (fs.statSync(out).size / 1024).toFixed(0);
    console.log(`${slug}.webp  ${kb} KB`);
  }
})();

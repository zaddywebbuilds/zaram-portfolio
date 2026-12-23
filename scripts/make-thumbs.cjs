// Small textures for the 3D gallery. The full captures stay for the viewer.
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");
const src = "public/shots";
const dest = "public/shots/tex";
fs.mkdirSync(dest, { recursive: true });
const files = fs.readdirSync(src).filter((f) => f.endsWith(".webp"));
(async () => {
  let total = 0;
  for (const f of files) {
    const out = path.join(dest, f);
    await sharp(path.join(src, f))
      .resize(640, 400, { fit: "cover", position: "top" })
      .webp({ quality: 70, effort: 5 })
      .toFile(out);
    total += fs.statSync(out).size;
  }
  console.log(`${files.length} textures, ${(total / 1024 / 1024).toFixed(2)} MB`);
})();

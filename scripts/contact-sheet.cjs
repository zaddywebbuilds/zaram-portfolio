// Contact sheet: thumbnails in a grid with numbered labels, so a whole batch
// can be judged in one look.
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const src = process.argv[2];
const outDir = process.argv[3];
const COLS = 4, TW = 340, TH = 213, LABEL = 22, PER = 16;

const files = fs.readdirSync(src).filter(f => f.endsWith(".png")).sort();
fs.mkdirSync(outDir, { recursive: true });

(async () => {
  for (let page = 0; page * PER < files.length; page++) {
    const batch = files.slice(page * PER, page * PER + PER);
    const rows = Math.ceil(batch.length / COLS);
    const W = COLS * TW, H = rows * (TH + LABEL);
    const layers = [];

    for (let i = 0; i < batch.length; i++) {
      const slug = path.basename(batch[i], ".png");
      const x = (i % COLS) * TW, y = Math.floor(i / COLS) * (TH + LABEL);
      const buf = await sharp(path.join(src, batch[i]))
        .resize(TW - 4, TH - 4, { fit: "cover", position: "top" }).png().toBuffer();
      layers.push({ input: buf, left: x + 2, top: y + LABEL });
      const txt = `<svg width="${TW}" height="${LABEL}"><rect width="${TW}" height="${LABEL}" fill="#111"/>` +
        `<text x="4" y="15" font-family="monospace" font-size="12" fill="#fff">${page*PER+i+1}. ${slug}</text></svg>`;
      layers.push({ input: Buffer.from(txt), left: x, top: y });
    }

    const out = path.join(outDir, `sheet-${page + 1}.jpg`);
    await sharp({ create: { width: W, height: H, channels: 3, background: "#000" } })
      .composite(layers).jpeg({ quality: 72 }).toFile(out);
    console.log(out, batch.length);
  }
})();

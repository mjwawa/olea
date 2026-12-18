// Przygotowanie zdjęć: zdjecia-zrodlowe/<slug>/<nazwa>.(jpg|png|webp)
// → public/img/realizacje/<slug>/<nazwa>-{1200,2000}.webp
// Wyjątek: zdjecia-zrodlowe/strona/ (zdjęcia ogólne stron) → public/img/strona/
// Uruchom: node scripts/przygotuj-zdjecia.mjs
import { readdir, mkdir, stat } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const SRC = 'zdjecia-zrodlowe';
const OUT = 'public/img/realizacje';
const WIDTHS = [1200, 2000];

const slugs = (await readdir(SRC, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name);
let count = 0;
for (const slug of slugs) {
  const files = (await readdir(join(SRC, slug))).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  const outDir = slug === 'strona' ? 'public/img/strona' : join(OUT, slug);
  await mkdir(outDir, { recursive: true });
  for (const f of files) {
    const { name } = parse(f);
    const input = join(SRC, slug, f);
    const meta = await sharp(input).metadata();
    for (const w of WIDTHS) {
      const out = join(outDir, `${name}-${w}.webp`);
      await sharp(input).resize({ width: Math.min(w, meta.width ?? w) }).webp({ quality: 80 }).toFile(out);
      const kb = Math.round((await stat(out)).size / 1024);
      console.log(`${out}  ${kb} KB`);
      count++;
    }
    if ((meta.width ?? 0) < 1600) console.warn(`  ! ${input}: tylko ${meta.width}px szerokości, zalecane min. 2000px`);
  }
}
console.log(`Gotowe: ${count} plików WebP.`);

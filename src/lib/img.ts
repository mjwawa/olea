// Zdjęcia z public/: zwraca ścieżkę tylko, jeśli plik istnieje (inaczej komponent pokaże miejsce na zdjęcie).
// Konwencja nazw ze scripts/przygotuj-zdjecia.mjs: <nazwa>-1200.webp i <nazwa>-2000.webp.
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export function img(src?: string): string | undefined {
  if (!src) return undefined;
  if (/^https?:\/\//.test(src)) return src;
  return existsSync(join(process.cwd(), 'public', src)) ? src : undefined;
}

export function srcset(src?: string): string | undefined {
  const s = img(src);
  if (!s) return undefined;
  const small = s.replace(/-2000\.webp$/, '-1200.webp');
  return small !== s && img(small) ? `${small} 1200w, ${s} 2000w` : undefined;
}

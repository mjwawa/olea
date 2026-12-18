# Olea Studio — strona www

Statyczna strona w [Astro](https://astro.build) dla Olea Studio (oleastudio.pl).

```bash
npm ci
npm run dev      # podgląd lokalny
npm run build    # wynik w dist/
```

- Treści segmentów: `src/data/`, realizacje: `src/content/realizacje/`.
- Zdjęcia źródłowe: `zdjecia-zrodlowe/`, skrypt przygotowujący WebP: `scripts/przygotuj-zdjecia.mjs`.
- Formularz kontaktowy: `public/api/kontakt.php`. Na serwerze utwórz `kontakt-config.php` na wzór `kontakt-config.example.php` (nie trzymaj go w repozytorium).

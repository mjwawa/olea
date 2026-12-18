import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Realizacje: pliki Markdown edytowane przez Decap CMS (src/content/realizacje).
// Format case study: wyzwanie → rozwiązanie (decyzje z uzasadnieniem) → efekt.
const realizacje = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/realizacje' }),
  schema: z.object({
    tytul: z.string(),
    typ: z.enum(['medycyna-estetyczna', 'placowka-medyczna', 'spa-beauty-wellness']),
    miasto: z.string(),
    metraz: z.number(),
    gabinety: z.string(),
    zakres: z.string(),
    rok: z.number().optional(),
    wyzwanie: z.string(), // jedno zdanie na kafel
    wyzwanieOpis: z.string().optional(), // pełny opis problemu inwestora
    rozwiazanie: z.array(z.object({ decyzja: z.string(), dlaczego: z.string() })).default([]),
    efekt: z.string().optional(),
    efektLiczby: z.array(z.object({ wartosc: z.string(), opis: z.string() })).default([]),
    zdjecie: z.string().optional(),
    zdjecieAlt: z.string().optional(),
    // Linie wymiarowe na zdjęciu głównym: co widać na zdjęciu i jego prawdziwe wymiary
    wymiar: z.object({
      pomieszczenie: z.string(),            // np. „Gabinet zabiegowy”
      szerokosc: z.string(),                // np. „4,2 m” (linia pozioma)
      wysokosc: z.string().optional(),      // np. „2,9 m” (linia pionowa, tylko desktop)
      powierzchnia: z.string().optional(),  // np. „18 m²”
    }).optional(),
    galeria: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    referencja: z.object({ cytat: z.string(), autor: z.string(), rola: z.string() }).optional(),
    wyrozniona: z.boolean().default(false), // pokazuj na stronie głównej
    kolejnosc: z.number().default(100),
    przyklad: z.boolean().default(false), // treść przykładowa — nie może trafić na produkcję
  }),
});

export const collections = { realizacje };

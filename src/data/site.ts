// Ustawienia całej strony.
// PRELAUNCH = true → wszystkie strony mają noindex. Przełączyć na false w dniu startu.
export const PRELAUNCH = true;

export const SITE = {
  name: 'Olea Studio',
  url: 'https://oleastudio.pl',
  claim: 'Designed by Artists, Verified by Practitioners.',
  // Dane kontaktowe do uzupełnienia
  email: 'kontakt@oleastudio.pl',
  phone: '',
  city: 'Warszawa',
  linkedin: '',
  instagram: '',
};

export const TYP_LABEL = {
  'medycyna-estetyczna': 'Medycyna estetyczna',
  'placowka-medyczna': 'Placówka medyczna',
  'spa-beauty-wellness': 'SPA, beauty i wellness',
} as const;

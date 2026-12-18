// Jedno źródło prawdy dla procesu, zakresu usług i FAQ.
// Używane na /jak-pracujemy, /podejscie i we wzorniku. Teksty przepisane 2026-10-11 prostszym językiem.

export const PROCES = [
  { title: 'Konsultacja', text: 'Rozmawiamy o lokalu, zabiegach, terminie otwarcia i budżecie. Jeśli coś nie pasuje do planu, mówimy to od razu.', output: 'propozycję zakresu i harmonogramu' },
  { title: 'Ocena lokalu', text: 'Sprawdzamy, czy lokal się nadaje: instalacje, wentylacja, wysokość, piony kanalizacyjne i dojście dla pacjentów.', output: 'ocenę lokalu z listą ryzyk' },
  { title: 'Rozmowa o tym, jak pracujesz', text: 'Ekspert Kliniczny spisuje z Tobą zabiegi, sprzęt i to, jak poruszają się pacjenci i zespół.', output: 'listę pomieszczeń i ich potrzeb' },
  { title: 'Koncepcja', text: 'Pokazujemy układ i wygląd wnętrza. Wszystko wynika z Twojej pracy, a nie odwrotnie.', output: 'koncepcję z wizualizacjami' },
  { title: 'Projekt do budowy', text: 'Przygotowujemy pełną dokumentację dla wykonawcy, z przepisami sanepidu uwzględnionymi od początku.', output: 'komplet rysunków do budowy i uzgodnień' },
  { title: 'Budowa i odbiór', text: 'W wariantach z nadzorem pilnujemy, żeby wykonawca zrobił wszystko zgodnie z projektem, i jesteśmy z Tobą przy odbiorze sanepidu.', output: 'gotowe miejsce, w którym możesz przyjmować pacjentów' },
];

// Poziomy współpracy. Każdy kolejny zawiera poprzedni.
export const TIERY = [
  { id: 'projekt', name: 'Projekt', who: 'Masz sprawdzonego wykonawcę i potrzebujesz kompletnych rysunków.' },
  { id: 'nadzor', name: 'Projekt i nadzór', who: 'Chcesz, żeby wszystko powstało dokładnie tak, jak zaprojektowaliśmy.' },
  { id: 'pod-klucz', name: 'Pod klucz', who: 'Chcesz, żeby jedna firma zajęła się wszystkim, od lokalu po odbiór.' },
] as const;

// 'tak' = w zakresie, 'opcja' = usługa dodatkowa, null = nie dotyczy
type Cell = 'tak' | 'opcja' | null;
export const USLUGI: { name: string; note?: string; cells: [Cell, Cell, Cell] }[] = [
  { name: 'Ocena lokalu przed podpisaniem umowy najmu', cells: ['opcja', 'opcja', 'opcja'] },
  { name: 'Rozmowa o tym, jak pracujesz, i lista pomieszczeń', cells: ['tak', 'tak', 'tak'] },
  { name: 'Koncepcja z wizualizacjami', cells: ['tak', 'tak', 'tak'] },
  { name: 'Projekt do budowy (rysunki i dokumentacja)', cells: ['tak', 'tak', 'tak'] },
  { name: 'Kontrola Eksperta Klinicznego na każdym etapie', note: 'zawsze', cells: ['tak', 'tak', 'tak'] },
  { name: 'Nadzór nad budową', cells: [null, 'tak', 'tak'] },
  { name: 'Załatwienie uzgodnień i odbioru sanepidu', cells: ['opcja', 'opcja', 'tak'] },
  { name: 'Budowa: wykonawcy, zakupy, terminy', cells: [null, null, 'tak'] },
];

export const FAQ = [
  {
    q: 'Kiedy się odezwać: przed czy po podpisaniu umowy najmu?',
    a: 'Przed. Brak wentylacji, za niski sufit albo jeden pion kanalizacyjny potrafią wykluczyć lokal. Sprawdzenie go kosztuje mniej niż zerwanie umowy najmu.',
  },
  {
    q: 'Czy odbiór sanepidu przejdzie bez poprawek?',
    a: 'Na to projektujemy. Przepisy bierzemy pod uwagę od pierwszego szkicu, a Ekspert Kliniczny sprawdza dokumentację punkt po punkcie. Ostatnie słowo ma inspektor, ale nie zostawiamy mu powodów do uwag.',
  },
  {
    q: 'Ile trwa projekt?',
    a: 'Zależy od wielkości lokalu, liczby gabinetów i zakresu. Dokładny harmonogram dostajesz przed podpisaniem umowy.',
  },
  {
    q: 'Ile to kosztuje? Dlaczego nie ma cennika?',
    a: 'Każdy projekt jest inny, więc jedna cena na stronie po prostu by się nie zgadzała. Wycenę przygotujemy po konsultacji. W kosztorysie każda pozycja jest rozpisana, więc widzisz, za co płacisz.',
  },
  {
    q: 'A jeśli nasz budżet okaże się za mały?',
    a: 'Powiemy to wprost na konsultacji i pokażemy, co da się zrobić: zmniejszyć zakres, podzielić inwestycję na etapy albo poszukać innego lokalu. Lepiej usłyszeć to teraz niż na budowie.',
  },
  {
    q: 'Planujemy kolejne miejsca. Czy projekt da się powtórzyć?',
    a: 'Tak, jeśli zaplanujemy to od początku. Spisujemy rozwiązania i materiały jako Twój standard. W kolejnym miejscu tylko dopasowujemy go do lokalu.',
  },
  {
    q: 'Możemy pracować z własnym wykonawcą?',
    a: 'Tak. Przekazujemy mu komplet rysunków. Jeśli wybierzesz wariant z nadzorem, dopilnujemy, żeby niczego nie zmienił po swojemu.',
  },
  {
    q: 'Czy pracujecie poza Warszawą?',
    a: 'Działamy z Warszawy. Projekty w innych miastach też robimy, wtedy ustalamy, jak często będziemy na budowie.',
  },
];

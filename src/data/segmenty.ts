import type { Znak } from './znaki';
// Treść trzech podstron segmentów (persony z olea_strategia_final, Faza 3B).
// Segment 3 rozszerzony 2026-10-11 z „SPA medyczne” na salony beauty, kosmetologię, SPA i wellness.
// Teksty przepisane 2026-10-11 prostszym językiem (draft-content). Szczegóły stref do przeglądu przez Eksperta Klinicznego.

export type Segment = {
  slug: string;
  typ: 'medycyna-estetyczna' | 'placowka-medyczna' | 'spa-beauty-wellness';
  nav: string;
  navInline: string; // nazwa w środku zdania (z zachowaniem skrótu SPA)
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  concerns: { fear: string; answer: string }[];
  zonesTitle: string;
  zones: { name: string; text: string; icon?: Znak }[];
  band?: { src: string; alt: string }; // pas zdjęcia po sekcji obaw
  specialtiesIntro?: string;
  specialties?: { id: string; short: string; name: string; text: string; img?: { src: string; alt: string } }[];
  proof: { quote: string; points: string[] };
  cta: { title: string; text: string };
};

export const SEGMENTY: Segment[] = [
  {
    slug: 'projektowanie-klinik-medycyny-estetycznej',
    typ: 'medycyna-estetyczna',
    nav: 'Kliniki medycyny estetycznej',
    navInline: 'kliniki medycyny estetycznej',
    seoTitle: 'Projektowanie klinik medycyny estetycznej · Olea Studio',
    seoDescription: 'Projekt kliniki medycyny estetycznej od oceny lokalu po odbiór sanepidu. Gabinety zaplanowane pod Twoje zabiegi, miejsce na laser, wnętrze w stylu Twojej marki.',
    h1: 'Projekt kliniki medycyny estetycznej bez tłumaczenia, gdzie stoi laser',
    lead: 'Pomagamy lekarzom otworzyć pierwszą własną klinikę. Wiemy, jak wygląda dzień pracy przy fotelu, więc nie musisz nam tego tłumaczyć.',
    concerns: [
      { fear: 'Nie wiem, od czego zacząć: lokal, projekt, sanepid czy remont?', answer: 'Od lokalu. Najpierw sprawdzamy, czy się nadaje, a potem prowadzimy Cię krok po kroku. Zawsze wiesz, co jest do zrobienia teraz, a co za miesiąc.' },
      { fear: 'Architekt nie zrozumie, jak pracuję przy fotelu i gdzie stoi laser.', answer: 'Zanim cokolwiek narysujemy, pytamy o Twoje zabiegi: ile trwają, jakiego sprzętu wymagają, gdzie stoi asystentka. Wnętrze układamy pod to, jak pracujesz.' },
      { fear: 'Przekroczę budżet, zanim klinika się otworzy.', answer: 'Dokładny kosztorys i harmonogram dostajesz na starcie. Jeśli coś zmienia koszt, mówimy o tym wcześniej i pokazujemy, z czego możesz wybrać.' },
      { fear: 'Odbiór sanepidu skończy się listą poprawek.', answer: 'Przepisy bierzemy pod uwagę od pierwszego szkicu, a dokumentację sprawdzamy punkt po punkcie. Robimy wszystko, żeby inspektor nie miał się do czego przyczepić.' },
    ],
    band: { src: '/img/realizacje/przyklad-klinika-estetyczna/recepcja-2000.webp', alt: 'Wizualizacja: recepcja kliniki medycyny estetycznej' },
    zonesTitle: 'Co projektujemy w klinice medycyny estetycznej',
    zones: [
      { name: 'Gabinety zabiegowe', icon: 'fotel', text: 'Miejsce dla Ciebie i asystentki, umywalka po właściwej stronie fotela, dobre światło do pracy i miejsce na wózek z preparatami.' },
      { name: 'Strefa laserowa', icon: 'laser', text: 'Prąd, wentylacja i zabezpieczenia zaplanowane pod konkretne urządzenie, zanim je kupisz.' },
      { name: 'Gabinet konsultacyjny', icon: 'konsultacja', text: 'Spokojne miejsce na rozmowę o zabiegach, z dziennym światłem i lustrem. Bez sprzętu na widoku.' },
      { name: 'Sterylizacja', icon: 'sterylizacja', text: 'Zużyte narzędzia mają swoją drogę i nie mijają się z czystymi ani z pacjentem.' },
      { name: 'Recepcja i poczekalnia', icon: 'recepcja', text: 'Rozmowa i płatność bez świadków, a z poczekalni nie widać gabinetów. Pierwsze wrażenie, które uzasadnia cenę zabiegu.' },
      { name: 'Wyjście po zabiegu', icon: 'wyjscie', text: 'Pacjent może chwilę odpocząć i wyjść tak, żeby nie mijać pełnej poczekalni.' },
    ],
    proof: {
      quote: 'Nie musisz nam tłumaczyć, gdzie stoi laser. Wiemy to, zanim przyjdziemy na pierwszą konsultację.',
      points: ['Każdy projekt sprawdza osoba, która pracowała w klinikach', 'Wnętrze ułożone pod Twoje zabiegi, a nie pod ładny rzut', 'Twoja marka, a nie katalogowy wystrój'],
    },
    cta: { title: 'Opowiedz nam o swojej klinice', text: 'Lokal, liczba gabinetów, zabiegi, termin otwarcia. Na konsultacji powiemy, co z tego wynika.' },
  },
  {
    slug: 'projektowanie-prywatnych-placowek-medycznych',
    typ: 'placowka-medyczna',
    nav: 'Prywatne placówki medyczne',
    navInline: 'prywatne placówki medyczne',
    seoTitle: 'Projektowanie prywatnych placówek medycznych · Olea Studio',
    seoDescription: 'Projekt prywatnej placówki medycznej: ginekologia, ortopedia, okulistyka, urologia, chirurgia jednego dnia. Gabinety pod Twoją specjalizację i projekt, który powtórzysz w kolejnym miejscu.',
    h1: 'Projektowanie prywatnych placówek medycznych, które powtórzysz w kolejnej lokalizacji',
    lead: 'Projektujemy pierwszą placówkę tak, żeby przy drugiej i trzeciej nie zaczynać od zera. Gabinety spełniają wymogi Twojej specjalizacji, a pacjent czuje, że trafił do dobrego miejsca, a nie do przychodni.',
    concerns: [
      { fear: 'To moja pierwsza placówka. Nie wiem, od czego zacząć.', answer: 'Od lokalu. Zanim podpiszesz umowę najmu, sprawdzimy, czy zmieszczą się w nim gabinety, diagnostyka i pacjenci.' },
      { fear: 'Projektu pod jedną placówkę nie da się powtórzyć w następnej.', answer: 'Da się, jeśli zaplanujemy to od początku. Spisujemy rozwiązania i materiały jako Twój standard. W kolejnym miejscu tylko dopasowujemy go do lokalu.' },
      { fear: 'Przez przepisy placówka będzie wyglądać jak szpital.', answer: 'Przepisy spełniamy tak, żeby pacjent ich nie zauważył. Widzi zadbane, spokojne wnętrze, a inspektor ma wszystko, czego potrzebuje.' },
      { fear: 'Budżet i terminy wymkną się spod kontroli.', answer: 'Harmonogram ustalamy przed podpisaniem umowy, a w kosztorysie każda pozycja jest rozpisana. Wiesz, za co płacisz i kiedy.' },
    ],
    band: { src: '/img/realizacje/przyklad-placowka-ginekologiczna/rejestracja-2000.webp', alt: 'Wizualizacja: rejestracja i poczekalnia prywatnej placówki medycznej' },
    zonesTitle: 'Co projektujemy w prywatnej placówce medycznej',
    zones: [
      { name: 'Gabinety specjalistyczne', icon: 'fotel', text: 'Urządzone pod wymogi Twojej specjalizacji, z miejscem na sprzęt, który kupisz za kilka lat.' },
      { name: 'Diagnostyka', icon: 'diagnostyka', text: 'USG, RTG i inne pracownie z prądem, osłonami i dostępem zaplanowanymi z wyprzedzeniem.' },
      { name: 'Gabinet zabiegowy', icon: 'zabiegowy', text: 'Miejsce na drobne zabiegi i zastrzyki, z osobną drogą dla zużytych materiałów.' },
      { name: 'Rejestracja i poczekalnia', icon: 'recepcja', text: 'Sprawna obsługa, gdy przyjmuje kilku lekarzy naraz. Rozmowy bez świadków i bez widoku na gabinety.' },
      { name: 'Zaplecze dla zespołu', icon: 'personel', text: 'Szatnie, pokój socjalny, magazyn i sterylizacja, których pacjent nie widzi.' },
      { name: 'Standard na kolejne lokalizacje', icon: 'standard', text: 'Spisane rozwiązania, materiały i detale, które przenosisz do następnych placówek.' },
    ],
    specialtiesIntro: 'Każda specjalizacja ma swoje wymogi i swoich pacjentów. Projektujemy pod konkretne badania i zabiegi, a nie pod ogólny „gabinet lekarski”.',
    specialties: [
      { id: 'ginekologia', short: 'Ginekologia', name: 'Projekt gabinetu ginekologicznego', text: 'Dyskrecja od rejestracji po gabinet. Przebieralnia tuż przy fotelu, fotel z dala od drzwi, toaleta obok gabinetu i miejsce na USG.' },
      { id: 'ortopedia', short: 'Ortopedia i medycyna sportowa', name: 'Projekt kliniki ortopedycznej i medycyny sportowej', text: 'Szerokie przejścia dla osób o kulach i na wózkach, gabinet do zastrzyków i pracownie diagnostyczne z osłonami.' },
      { id: 'okulistyka', short: 'Okulistyka', name: 'Projekt gabinetu okulistycznego', text: 'Pełna kontrola światła, gabinet odpowiednio długi do badania wzroku, miejsce na aparaty i spokojna poczekalnia dla pacjentów po kroplach.' },
      { id: 'chirurgia-jednego-dnia', short: 'Chirurgia jednego dnia', name: 'Projekt ośrodka chirurgii jednego dnia', text: 'Blok operacyjny ze śluzami, sterylizacja, sala wybudzeń i ścisły podział na strefę czystą i brudną. Najbardziej wymagający typ placówki, jeśli chodzi o przepisy.' },
      { id: 'urologia', short: 'Urologia', name: 'Projekt gabinetu urologicznego', text: 'Dyskrecja, toaleta tuż przy gabinecie diagnostycznym i gabinet zabiegowy do badań endoskopowych.' },
      { id: 'przychodnia', short: 'Przychodnia wielospecjalistyczna', name: 'Projekt przychodni wielospecjalistycznej', text: 'Gabinety, w których mogą zmieniać się lekarze, sprawna rejestracja i standard gotowy do powtórzenia w kolejnych miejscach.' },
    ],
    proof: {
      quote: 'Projektujemy Twoją pierwszą placówkę tak, żeby druga i trzecia były już tylko powtórzeniem sprawdzonego standardu, nie nauką od zera.',
      points: ['Wymogi Twojej specjalizacji spełnione od pierwszego szkicu', 'Pacjenci i personel nie wchodzą sobie w drogę', 'Placówka, która wygląda jak marka, a nie jak przychodnia'],
    },
    cta: { title: 'Porozmawiajmy o Twojej placówce', text: 'Specjalizacja, lokal, liczba gabinetów i plany na kolejne miejsca. Na konsultacji ustalimy, od czego zacząć.' },
  },
  {
    slug: 'projektowanie-spa-beauty-wellness',
    typ: 'spa-beauty-wellness',
    nav: 'SPA, beauty i wellness',
    navInline: 'SPA, beauty i wellness',
    seoTitle: 'Projektowanie salonów beauty, SPA i wellness · Olea Studio',
    seoDescription: 'Projekt salonu kosmetycznego, kosmetologicznego, day spa i studia wellness. Wnętrze, które pasuje do Twojej marki, dobrze wygląda na zdjęciach i spełnia wymogi sanepidu.',
    h1: 'Projektowanie salonów beauty, SPA i wellness rozpoznawalnych na zdjęciu',
    lead: 'Projektujemy salony kosmetyczne, gabinety kosmetologiczne, studia beauty, day spa i miejsca wellness. Zaczynamy od Twojej wizji marki i dbamy, żeby wnętrze świetnie wyglądało i spełniało wymogi sanepidu.',
    concerns: [
      { fear: 'Architekt zgasi moją wizję, zamiast ją rozwinąć.', answer: 'Pracujemy na Twoim moodboardzie i identyfikacji. Jeśli jakiś pomysł nie przejdzie przez przepisy, pokazujemy inny sposób na ten sam efekt.' },
      { fear: 'Przez sanepid salon będzie wyglądać jak gabinet lekarski.', answer: 'Materiał, który łatwo umyć, nie musi wyglądać szpitalnie. Dobieramy takie, które wytrzymają dezynfekcję i wilgoć, a przy tym są ładne.' },
      { fear: 'Wnętrze musi dobrze wyglądać na Instagramie, nie tylko na żywo.', answer: 'Planujemy miejsca do zdjęć: światło, tło i kadr. Salon jest gotowy do fotografowania od pierwszego dnia.' },
      { fear: 'Na małym metrażu nie zmieszczę wszystkich zabiegów.', answer: 'Zaczynamy od listy zabiegów: które stanowiska mogą być wspólne, a które potrzebują osobnego gabinetu. Każdy metr ma u nas zadanie.' },
    ],
    band: { src: '/img/realizacje/przyklad-spa-wellness/recepcja-2000.webp', alt: 'Wizualizacja: recepcja salonu z ekspozycją kosmetyków' },
    zonesTitle: 'Co projektujemy w salonach beauty, SPA i wellness',
    zones: [
      { name: 'Gabinety i stanowiska', icon: 'zabiegowy', text: 'Kosmetologia, pielęgnacja, stylizacja: wygodne stanowisko, dobre światło do pracy, umywalka i miejsce na sprzęt.' },
      { name: 'Strefa relaksu', icon: 'relaks', text: 'Po zabiegu klientka odpoczywa w ciszy, bez widoku na zaplecze. Światło, dźwięk i temperatura budują nastrój.' },
      { name: 'Strefy mokre i wellness', icon: 'mokre', text: 'Prysznice, sauny i rytuały z wodą. Materiały odporne na wilgoć, które nadal wyglądają elegancko.' },
      { name: 'Recepcja i sprzedaż', icon: 'recepcja', text: 'Wizytówka salonu: pierwsze wrażenie, półka z kosmetykami i płatność bez świadków.' },
      { name: 'Miejsca do zdjęć', icon: 'zdjecie', text: 'Zaplanowane kadry, tła i światło, dzięki którym salon rozpoznają ludzie w mediach społecznościowych.' },
      { name: 'Zaplecze i sterylizacja', icon: 'sterylizacja', text: 'Pralnia, magazyn, szatnia dla zespołu i sterylizacja narzędzi, których klientka nie widzi.' },
    ],
    specialtiesIntro: 'Każdy rodzaj salonu ma inne zabiegi, inne instalacje i inne klientki. Projektujemy pod konkretną usługę, a nie pod „salon ogólny”.',
    specialties: [
      { id: 'salon-kosmetyczny', short: 'Salon kosmetyczny', name: 'Projekt salonu kosmetycznego', text: 'Gabinety do pielęgnacji twarzy i ciała z umywalką i miejscem na sprzęt, sterylizacja poza wzrokiem klientki i recepcja, przy której łatwo sprzedać kosmetyki.', img: { src: '/img/strona/detal-umywalka-2000.webp', alt: 'Wizualizacja: umywalka z trawertynu z mosiężną baterią' } },
      { id: 'gabinet-kosmetologiczny', short: 'Gabinet kosmetologiczny', name: 'Projekt gabinetu kosmetologicznego', text: 'Zabiegi na urządzeniach i peelingi: prąd i wentylacja pod konkretny sprzęt, dobre światło do oceny skóry i miejsce na rozmowę przed zabiegiem. Najbliżej standardu gabinetu medycznego.' },
      { id: 'stylizacja-paznokci-brwi-rzes', short: 'Paznokcie, brwi i rzęsy', name: 'Projekt studia stylizacji paznokci, brwi i rzęs', text: 'Stanowiska z odciągiem pyłu i zapachów, światło bez cieni i wygoda pracy przez cały dzień. Więcej stanowisk bez wrażenia ciasnoty.', img: { src: '/img/strona/manicure-2000.webp', alt: 'Wizualizacja: stanowiska manicure z odciągiem pyłu i światłem dziennym' } },
      { id: 'salon-fryzjerski', short: 'Salon fryzjerski', name: 'Projekt salonu fryzjerskiego', text: 'Myjnie z dobrą instalacją wodną, wentylacja przy koloryzacji, lustra i światło, w którym dobrze widać kolor, oraz zaplecze na farby i ręczniki.' },
      { id: 'day-spa', short: 'Day spa', name: 'Projekt day spa', text: 'Prysznice, sauny, szatnie, gabinety rytuałów i strefa relaksu. Materiały odporne na wilgoć i przejścia, z których nie widać zaplecza.', img: { src: '/img/strona/day-spa-2000.webp', alt: 'Wizualizacja: strefa mokra day spa z prysznicem i sauną' } },
      { id: 'masaz-wellness', short: 'Masaż i wellness', name: 'Projekt studia masażu i wellness', text: 'Cisza, ciepło i regulowane światło w każdym gabinecie, spokojne przejścia i miejsce na odpoczynek po masażu. Spokój zaplanowany od początku, a nie dodany dekoracjami.' },
    ],
    proof: {
      quote: 'Wiemy, jak sprawić, żeby Twoje wnętrze było rozpoznawalne na zdjęciu i spełniało wszystkie wymogi sanepidu.',
      points: ['Współtworzymy Twoją markę, a nie tylko wykonujemy projekt', 'Ładne materiały, które spełniają wymogi sanepidu', 'Wnętrze, które uzasadnia cenę zabiegu'],
    },
    cta: { title: 'Pokaż nam swoją wizję', text: 'Moodboard, logo, lokal i lista zabiegów. Na konsultacji powiemy, jak przełożyć je na wnętrze.' },
  },
];

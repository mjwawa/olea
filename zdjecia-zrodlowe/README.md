# Zdjęcia źródłowe realizacji

Wrzuć tu oryginały (JPG/PNG, min. 2000 px szerokości) w podfolderach nazwanych jak realizacja.
Potem uruchom w folderze `strona`:

```
node scripts/przygotuj-zdjecia.mjs
```

Skrypt zrobi wersje WebP (1200 i 2000 px) w `public/img/realizacje/<realizacja>/` (nie w `public/realizacje/`: katalog o nazwie strony zepsułby adresy na Apache).

## Demo: wizualizacje AI z Canvy (2026-10-11)

**Stan:** wszystkie 17 plików podmienione na pełne wersje z Canvy (1776 × 896 px dla 2:1, 1456 × 1088 px dla 4:3) i przetworzone skryptem.

Wygenerowane w Canvie. Leżą w **Canva → Projekty**, na najwyższym poziomie (nie w folderze), jako obrazy z 11.10.2026 z losowymi nazwami. Dopasuj je po początku nazwy z ostatniej kolumny.
Pobierz każdą jako JPG lub PNG i zapisz pod podaną nazwą:

| Plik | Realizacja | Ujęcie | Canva media ID | Nazwa w Canvie (początek) |
|------|-----------|--------|----------------|------|
| `przyklad-klinika-estetyczna/glowne.jpg` | Klinika estetyczna | gabinet zabiegowy z laserem (2:1) | MAHXp0NuPa8 | `AaEoJnCkIx1E…` |
| `przyklad-klinika-estetyczna/recepcja.jpg` | Klinika estetyczna | recepcja i oczekiwanie | MAHXp_LCJ_M | `AaEoJvFj5Awi…` |
| `przyklad-klinika-estetyczna/konsultacje.jpg` | Klinika estetyczna | gabinet konsultacyjny z lustrem | MAHXp3hpMn8 | `AaEoJvWho2vi…` |
| `przyklad-placowka-ginekologiczna/glowne.jpg` | Placówka ginekologiczna | gabinet z przebieralnią (2:1) | MAHXp6zS5Ls | `AaEoJvl9bs89…` |
| `przyklad-placowka-ginekologiczna/rejestracja.jpg` | Placówka ginekologiczna | rejestracja i poczekalnia | MAHXp2QyhsA | `AaEoJwERwgrG…` |
| `przyklad-placowka-ginekologiczna/korytarz.jpg` | Placówka ginekologiczna | korytarz gabinetów | MAHXp3d38Bw | `AaEoJwXJboGg…` |
| `przyklad-spa-wellness/glowne.jpg` | SPA i wellness | strefa relaksu (2:1) | MAHXp78yzTQ | `AaEoJwmyvb4n…` |
| `przyklad-spa-wellness/gabinet.jpg` | SPA i wellness | gabinet zabiegowy | MAHXpymJ3Kk | `AaEoKEIvkAcZ…` |
| `przyklad-spa-wellness/recepcja.jpg` | SPA i wellness | recepcja z ekspozycją | MAHXpzPA20I | `AaEoKEXlEi5U…` |

To wizualizacje demonstracyjne, nie zdjęcia prawdziwych realizacji. Przed startem strony
zastąpić fotografiami z sesji (brief: tylko fotografia architektoniczna i reportażowa).

### Zdjęcia ogólne stron (folder `strona/`, wynik w `public/img/strona/`)

| Plik | Gdzie na stronie | Canva media ID | Nazwa w Canvie (początek) |
|------|------------------|----------------|------|
| `strona/korytarz.jpg` | Nasze podejście: pas zdjęcia pod nagłówkiem (2:1) | MAHXqJQrE-Q | `AaEoXs2RqsUF…` |
| `strona/sterylizacja.jpg` | Nasze podejście: filar Spokój formalny | MAHXqGaa0Vg | `AaEoW4FuF0Jq…` |
| `strona/poczekalnia.jpg` | Nasze podejście: filar Inżynieria doświadczeń | MAHXqPDIh2w | `AaEoXtFaC7aC…` |
| `strona/rzut-materialy.jpg` | Jak pracujemy: pas zdjęcia po procesie (2:1) | MAHXqO2vMO0 | `AaEoW325Y2VP…` |
| `strona/klinika-recepcja.jpg` | O nas: pas zdjęcia przed schematem duetu (recepcja, poczekalnia, korytarz do gabinetu) | MAHXtL2-dvE | `AaEq4i0ATK1s…` |
| `strona/detal-dab.jpg` | (zastąpione przez klinika-recepcja.jpg; zostaje jako zapas) | MAHXqDqO_GQ | `AaEoW3dhZcLG…` |
| `strona/detal-umywalka.jpg` | SPA, beauty i wellness: Salon kosmetyczny | MAHXqA2C1IM | `AaEoW3InRYPu…` |
| `strona/manicure.jpg` | SPA, beauty i wellness: Paznokcie, brwi i rzęsy | MAHXqDXXNw8 | `AaEoXti6u-ey…` |
| `strona/day-spa.jpg` | SPA, beauty i wellness: Day spa | MAHXqOUEeyo | `AaEoXtUH-IGW…` |
| `strona/dzialanie.jpg` | Strona główna: duże zdjęcie z kartą „Ładne wnętrze to za mało” (2:1, okno i drzewko oliwne po lewej, fotel po prawej) | MAHXsVJbMVI | `AaEqRM3vC60z…` |

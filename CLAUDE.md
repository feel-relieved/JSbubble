# babelki
 
Strona w HTML i JavaScript: sortuje liczby wpisane w polu tekstowym sortowaniem bąbelkowym.
 
## Budowanie i testy
- Instalacja bibliotek: `npm ci`
- Wszystkie sprawdzenia naraz: `npm run check`
- Same testy (Vitest): `npm test`
- Formatowanie (Prettier): `npm run format`
- Strona z podglądem zmian: `npm run dev`
- Budowanie do folderu `dist`: `npm run build`
 
## Struktura
- `index.html` - strona, `src/style.css` - wygląd
- `src/` - `bubbleSort.js` (algorytm), `main.js` (obsługa strony)
- `tests/` - testy Vitest, jeden plik na moduł
- `.github/workflows/` - CI (`ci.yml`) i wydania (`release.yml`)
 
## Sposób pracy
- Nigdy nie commituj na `main`. Każde zadanie na osobnej gałęzi: `feat/<nr-issue>-opis`, `fix/<nr-issue>-opis`.
- Commity w formacie Conventional Commits: `feat:`, `fix:`, `test:`, `refactor:`, `docs:`, `ci:`, `chore:`.
- Najpierw test, potem kod. Przy błędzie najpierw test, który go odtwarza.
- Przed commitem: `npm run check` przechodzi (lint bez ostrzeżeń, formatowanie, testy, budowanie).
- Gdy test nie przechodzi, poprawiaj kod, nie test, chyba że o to poproszę.
- Zmiany widoczne dla użytkownika dopisuj do `CHANGELOG.md` w sekcji `[Unreleased]`.
- Logikę umieszczaj w osobnych modułach, żeby dało się ją testować bez przeglądarki. `main.js` tylko łączy ją ze stroną.
- Nie dodawaj zależności i nie rób commitów ani pushy bez mojej prośby.
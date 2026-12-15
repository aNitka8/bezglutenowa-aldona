# Bezglutenowa Aldona – instrukcje dla Claude

Właścicielka: Anita (nietechniczna, po polsku, prosto). Rób sama, nie każ jej uruchamiać poleceń.
- Każdy krok zapisuj na GitHubie: sprawdź, commit (adres noreply), tag przy etapach, `git push`. Dopisuj do `CHANGELOG.md`.
- Nigdy nie commituj kluczy API ani haseł.
- Repozytorium jest PRYWATNE (publiczne tylko na prośbę Anity).
- Jeśli to aplikacja: firmowy turkus `#1c6f7a` w nagłówku . Tło: wzór `img/tlo.svg` (na prośbę Anity zamiast kratki).

## Budowa
- `js/data.js` przepisy, `js/facts.js` porady, słowniki glutenu, karta; `js/images.js` autorzy zdjęć; `js/app.js` widoki; `css/aldona.css` wygląd (na bazie `css/style.css`).
- Po zmianie podbij `CACHE` w `sw.js`.
- `js/foods.js`: tabela produktów i gramatura przepisów. Nowy przepis wymaga wpisu w `WIW.grams`.

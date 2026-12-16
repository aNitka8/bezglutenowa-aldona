# Bezglutenowa Aldona – instrukcje dla Claude

Właścicielka: Anita (nietechniczna, po polsku, prosto). Rób sama, nie każ jej uruchamiać poleceń.
- Każdy krok zapisuj na GitHubie: sprawdź, commit (adres noreply), tag przy etapach, `git push`. Dopisuj do `CHANGELOG.md`.
- Nigdy nie commituj kluczy API ani haseł.
- Repozytorium jest PUBLICZNE (na prośbę Anity). Link (GitHub Pages z main, odświeża się ~1–2 min po pushu): https://anitka8.github.io/bezglutenowa-aldona/
- Jeśli to aplikacja: firmowy turkus `#1c6f7a` w nagłówku . Tło: wzór `img/tlo.svg` (na prośbę Anity zamiast kratki).

## Budowa
- `js/data.js` przepisy, `js/facts.js` porady, słowniki glutenu, karta; `js/images.js` autorzy zdjęć; `js/app.js` widoki; `css/aldona.css` wygląd (na bazie `css/style.css`).
- Po zmianie podbij `CACHE` w `sw.js`.
- `js/recipes2.js`, `js/recipes3.js`: przepisy z gramaturą (razem 200; nowe nie były gotowane na próbę).
- `js/foods.js`: tabela produktów i gramatura przepisów. Nowy przepis wymaga wpisu w `WIW.grams`.
- `js/scan.js`: odczyt składu aparatem; biblioteka z jsDelivr w stałej wersji z sumą kontrolną (SRI).
- `js/barcode.js`: kod kreskowy (@zxing/browser 0.1.5 z SRI) + Open Food Facts (limit 15 zapytań/min). Zielony wynik tylko przy oznaczeniu „bez glutenu”.
- `js/products.js`: zapisane produkty (localStorage `bga-prod`); zapis nie zmienia oceny z bazy.
- `js/backup.js`: kopia danych (klucze `bga-v1`, `bga-prod`); nowy klucz w localStorage trzeba tu dopisać.
- `js/guide.js`: słownik „Czy mogę to jeść?” i ściągawka z mąk (odpowiedzi ogólne, warto dać do przejrzenia dietetykowi).
- `js/flour.js`: dane „Zamiast mąki” (proporcje szacunkowe, niesprawdzone w kuchni).
- `js/shop.js`: działy i uwagi o glutenie na liście zakupów (rozpoznawanie po początkach słów).
- `js/voice.js`: dyktowanie listy zakupów (Web Speech API, pl-PL; w Chrome nagranie przetwarza usługa Google).
- `js/tracker.js`: wartości z Open Food Facts dla licznika i kalkulator celów (Mifflin–St Jeor, tylko dorośli).
- `js/health.js`: ocena zdrowotna ze składu (lista dodatków w `WIW.additives`). Ostrożne sformułowania; to przesiew, nie badanie. Nie porównuje produktów z listą wycofanych.
- `js/alerts.js` + `gis.json`: ostrzeżenia GIS; `gis.json` zapisuje bot (`.github/workflows/gis.yml`, 2× dziennie), więc przed pushem zrób `git pull --rebase`.
- `js/plu.js`: kody PLU (wygenerowane z kopii listy IFPS, stan 1.12.2025). Cyfra 8 NIE oznacza GMO.
- `js/labels.js`: znaczki i daty, sezon w Polsce, przechowywanie, ciekawostki (treść ogólna, do przejrzenia).
- `js/today.js`: święta, przysłowia, porady dnia. Nie dodawaj świąt bez pewnej daty; „Dzień Przystojniaka” – nie znalazłam źródła.

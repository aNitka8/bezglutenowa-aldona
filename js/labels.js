/* Czytam etykiety (znaczki i daty), sezon w Polsce i ciekawostka dnia. */
window.WIW = window.WIW || {};
(function () {
  WIW.signs = [
    ['📅 Daty', [
      ['⏰', '„Należy spożyć do…”', 'Termin bezpieczeństwa (mięso, ryby, świeży nabiał). Po tej dacie nie jedz, nawet jeśli pachnie dobrze.'],
      ['🗓️', '„Najlepiej spożyć przed…”', 'Termin jakości (kasze, makarony, puszki). Po dacie zwykle można jeść, jeśli opakowanie było całe i przechowywane jak trzeba, a produkt wygląda i pachnie normalnie.'],
      ['🥫', 'Otwarty słoiczek z napisem „12M”', 'Na kosmetykach: tyle miesięcy po otwarciu. Na jedzeniu szukaj napisu „po otwarciu spożyć w ciągu…”.']]],
    ['🌾 Gluten i skład', [
      ['🚫🌾', 'Przekreślony kłos', 'Licencjonowany znak produktu bezglutenowego (najwyżej 20 mg glutenu w kg).'],
      ['🔠', 'Pogrubione słowa w składzie', 'Tak wyróżnia się alergeny, np. pszenica, jęczmień, mleko, orzechy.'],
      ['⚠️', '„Może zawierać gluten”', 'Ryzyko zanieczyszczenia. Przy celiakii nie bierz.']]],
    ['🌿 Jakość i pochodzenie', [
      ['🍃', 'Zielony listek z gwiazdek', 'Unijny znak żywności ekologicznej (bio): co najmniej 95% składników z upraw ekologicznych.'],
      ['Ⓥ', 'V / Vegan', 'Produkt wegetariański lub wegański. Nie mówi nic o glutenie.'],
      ['🅰️', 'Nutri-Score A–E', 'Ogólna ocena wartości odżywczej. A to najlepiej, E najgorzej.'],
      ['🐟', 'Niebieski znak MSC', 'Ryba z kontrolowanych, zrównoważonych połowów.'],
      ['🤝', 'Fairtrade', 'Sprawiedliwsze warunki dla rolników, np. przy kawie i kakao.'],
      ['℮', 'Litera „e” przy wadze', 'Waga lub objętość mieści się w unijnych dopuszczalnych odchyłkach.']]],
    ['♻️ Opakowanie', [
      ['🍷🍴', 'Kieliszek i widelec', 'Materiał może mieć kontakt z żywnością.'],
      ['💰', 'Znak kaucji', 'Oddaj w punkcie zwrotu: plastik do 3 l i puszki do 1 l po 50 gr, butelki szklane wielorazowe do 1,5 l po 1 zł. Nie zgniataj i nie zrywaj etykiety.'],
      ['🟢', 'Zielony Punkt (dwie strzałki w kółku)', 'Producent wnosi opłatę na recykling. Nie znaczy, że to opakowanie da się przetworzyć.'],
      ['1️⃣', 'Trójkąt 1 (PET)', 'Butelki po napojach. Najlepiej do jednego użycia.'],
      ['2️⃣', 'Trójkąt 2 lub 4 (PE)', 'Butelki po mleku, folie, woreczki. Dobrze się przetwarza.'],
      ['3️⃣', 'Trójkąt 3 (PVC)', 'Unikaj kontaktu z gorącym i tłustym jedzeniem.'],
      ['5️⃣', 'Trójkąt 5 (PP)', 'Pojemniki i kubki. Dość odporny na ciepło.'],
      ['6️⃣', 'Trójkąt 6 (PS, styropian)', 'Nie podgrzewaj w nim jedzenia.'],
      ['7️⃣', 'Trójkąt 7 (inne)', 'Różne tworzywa. Podgrzewaj tylko, gdy producent to dopuszcza.']]]
  ];
  /* sezon w Polsce: [świeże z pola i sadu, z przechowalni] dla miesięcy 1–12 */
  var STORE = 'jabłka, marchew, ziemniaki, buraki, cebula, kapusta, seler, pietruszka';
  WIW.season = [
    ['jarmuż, brukselka, por', STORE + ', gruszki'], ['jarmuż, por, kiełki', STORE], ['kiełki, szczypiorek', STORE],
    ['rabarbar, szczypiorek, rzodkiewka, sałata, pokrzywa', 'jabłka, marchew, ziemniaki, buraki, cebula'],
    ['szparagi, rabarbar, rzodkiewka, sałata, szpinak, botwinka', ''],
    ['truskawki, czereśnie, szparagi, groszek, bób, młode ziemniaki, kalarepa', ''],
    ['maliny, borówki, porzeczki, wiśnie, agrest, ogórki, cukinia, fasolka, bób', ''],
    ['pomidory, papryka, śliwki, borówki, jabłka, gruszki, kukurydza, cukinia', ''],
    ['śliwki, jabłka, gruszki, winogrona, dynia, papryka, pomidory, grzyby', ''],
    ['dynia, jabłka, gruszki, kapusta, buraki, por, brukselka, orzechy włoskie', ''],
    ['jarmuż, brukselka, por, dynia', STORE + ', gruszki'], ['jarmuż, brukselka, por', STORE + ', gruszki, dynia']
  ];
  WIW.keep = [
    ['🍅 Pomidory', 'Trzymaj poza lodówką, wtedy mają więcej smaku.'],
    ['🥔 Ziemniaki', 'Ciemne i chłodne miejsce, nie lodówka. Zielone części i kiełki wytnij, mocno zzieleniałe wyrzuć.'],
    ['🍎 Jabłka', 'Przyspieszają dojrzewanie innych owoców. Trzymaj osobno.'],
    ['🌿 Zioła i sałata', 'Umyte i osuszone, w pudełku z ręcznikiem papierowym w lodówce.'],
    ['🍓 Owoce jagodowe', 'Myj tuż przed jedzeniem, inaczej szybko pleśnieją.'],
    ['🥕 Marchew i buraki', 'Obetnij natkę, dłużej zostaną jędrne.']
  ];
  WIW.trivia = [
    'Gryka to nie zboże i nie ma glutenu. Jest krewną rabarbaru i szczawiu.',
    'Botanicznie banan to jagoda, a truskawka nie.',
    'Owies sam nie ma pszennego glutenu, ale często jest nim zanieczyszczony. Wybieraj tylko certyfikowany bezglutenowy.',
    'Komosa ryżowa (quinoa) jest spokrewniona ze szpinakiem i burakiem.',
    'Zwykły sos sojowy często zawiera pszenicę. Szukaj bezglutenowego tamari.',
    'Orkisz to odmiana pszenicy, więc ma gluten.',
    'Chleb pszenny na zakwasie nadal zawiera gluten.',
    'Celiakia to choroba autoimmunologiczna, a nie zwykła alergia.',
    'Celiakię ma około 1 na 100 osób, a wiele o tym nie wie.',
    'Przy celiakii liczą się nawet okruchy. Warto mieć osobny toster i deskę.',
    'Tapioka powstaje z korzenia manioku i nie ma glutenu.',
    'Kaszę jaglaną przepłucz gorącą wodą, będzie mniej gorzka.',
    'Czerwona papryka ma więcej witaminy C niż cytryna.',
    'Kiwi ma więcej witaminy C niż pomarańcza.',
    'Natka pietruszki to jedna z najlepszych domowych porcji witaminy C.',
    'Witamina C pomaga wchłaniać żelazo z roślin. Dodaj paprykę lub natkę do kaszy.',
    'Witaminy A, D, E i K lepiej się wchłaniają z odrobiną tłuszczu.',
    'Mrożone warzywa bywają równie wartościowe jak świeże.',
    'Ugotowany ryż szybko schłodź i włóż do lodówki. Ciepły sprzyja bakteriom.',
    'Liście rabarbaru są trujące. Jemy tylko łodygi.',
    'Surowa lub niedogotowana fasola szkodzi. Namocz ją i porządnie ugotuj.',
    'Orzechy brazylijskie mają bardzo dużo selenu. Wystarczą 1–2 dziennie.',
    'Orzeszek ziemny to roślina strączkowa, jak fasola.',
    'Awokado szybciej dojrzeje w papierowej torbie z bananem.',
    'Banan w lodówce ciemnieje na skórce, ale w środku długo jest dobry.',
    'Miód może długo stać, ale nie wolno go dawać dzieciom przed 1. rokiem życia.',
    'WHO zaleca mniej niż 5 g soli dziennie, to około płaska łyżeczka.',
    'Biała czekolada ma masło kakaowe, ale nie ma kakaowej miazgi.',
    'Duże ilości gałki muszkatołowej są trujące. Używaj szczypty.',
    'Pestki dyni to dobre źródło magnezu i cynku.'
  ];
})();

/* kody na jajkach, np. 1-PL-30091304 */
(function () {
  var HOW = [
    ['ok', '0: ekologiczne', 'Kury z chowu ekologicznego: wybieg i ekologiczna pasza.'],
    ['ok', '1: z wolnego wybiegu', 'Kury mogą w ciągu dnia wychodzić na zewnątrz.'],
    ['info', '2: ściółkowe', 'Kury żyją w kurniku, bez klatek i bez wyjścia na dwór.'],
    ['warn', '3: klatkowe', 'Kury żyją w klatkach.']
  ];
  var LANDS = { PL: 'Polska', DE: 'Niemcy', CZ: 'Czechy', SK: 'Słowacja', LT: 'Litwa', NL: 'Holandia', BE: 'Belgia', DK: 'Dania', FR: 'Francja', IT: 'Włochy', ES: 'Hiszpania', HU: 'Węgry', AT: 'Austria', UA: 'Ukraina', LV: 'Łotwa', EE: 'Estonia', RO: 'Rumunia', BG: 'Bułgaria' };
  var REGIONS = { '02': 'dolnośląskie', '04': 'kujawsko-pomorskie', '06': 'lubelskie', '08': 'lubuskie', '10': 'łódzkie', '12': 'małopolskie', '14': 'mazowieckie', '16': 'opolskie', '18': 'podkarpackie', '20': 'podlaskie', '22': 'pomorskie', '24': 'śląskie', '26': 'świętokrzyskie', '28': 'warmińsko-mazurskie', '30': 'wielkopolskie', '32': 'zachodniopomorskie' };
  WIW.eggHow = HOW;
  /* zwraca { kind, title, lines } albo null, gdy nic nie wpisano */
  WIW.egg = function (text) {
    var m = /^([0-9])([A-Z]{2})?(\d*)$/.exec(String(text).toUpperCase().replace(/[^0-9A-Z]/g, ''));
    if (!String(text).trim()) return null;
    if (!m || !HOW[+m[1]]) return { kind: 'wait', title: 'Nie rozpoznaję tego kodu', lines: ['Kod zaczyna się od cyfry 0, 1, 2 lub 3, np. 1-PL-30091304.'] };
    var h = HOW[+m[1]], lines = [h[2]];
    if (m[2]) lines.push('Kraj: ' + (LANDS[m[2]] || m[2]) + '.');
    if (m[2] === 'PL' && m[3].length >= 2 && REGIONS[m[3].slice(0, 2)]) lines.push('Ferma z województwa: ' + REGIONS[m[3].slice(0, 2)] + '.');
    return { kind: h[0], title: h[1], lines: lines };
  };
})();

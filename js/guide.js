/* „Czy mogę to jeść?” i ściągawka z mąk. Odpowiedzi ogólne; o konkretnym produkcie decyduje etykieta. */
window.WIW = window.WIW || {};
(function () {
  /* [dział, [[odpowiedź, nazwy po średniku, wyjaśnienie]]] */
  WIW.canCats = [
    ["🌾 Zboża i kasze", [
      ["no", "pszenica; orkisz; płaskurka; samopsza; kamut; pszenżyto", "Zboże z glutenem. Orkisz to też pszenica."],
      ["no", "żyto", "Żyto zawiera gluten."],
      ["no", "jęczmień; kasza jęczmienna; pęczak", "Jęczmień zawiera gluten."],
      ["no", "kasza manna; kuskus; bulgur; semolina; kasza kus-kus perłowa", "Produkt z pszenicy."],
      ["no", "otręby pszenne; otręby żytnie; zarodki pszenne; płatki pszenne; płatki żytnie; płatki jęczmienne", "Ze zboża z glutenem."],
      ["warn", "płatki owsiane; owies; otręby owsiane; owsianka instant", "Tylko z oznaczeniem „bezglutenowy”. Nie każdy z celiakią toleruje owies."],
      ["warn", "kasza gryczana; kasza jaglana; komosa ryżowa (quinoa); amarantus; sorgo; teff; kasza kukurydziana; polenta", "Naturalnie bez glutenu, ale bywa zanieczyszczona. Kupuj z oznaczeniem."],
      ["warn", "płatki kukurydziane; płatki śniadaniowe; granola; musli", "Często ze słodem jęczmiennym lub pszenicą. Szukaj oznaczenia."],
      ["warn", "płatki ryżowe; płatki gryczane; płatki jaglane", "Kupuj z oznaczeniem „bezglutenowe”."],
      ["ok", "ryż biały; ryż brązowy; ryż basmati; ryż jaśminowy; dziki ryż; ryż do risotto", "Naturalnie bez glutenu. Ryż z gotową przyprawą sprawdź."]
    ]],
    ["🥣 Mąki i zagęstniki", [
      ["no", "mąka pszenna; mąka orkiszowa; mąka żytnia; mąka jęczmienna; mąka graham; mąka razowa pszenna", "Mąka ze zboża z glutenem."],
      ["warn", "mąka ryżowa; mąka kukurydziana; mąka gryczana; mąka jaglana; mąka owsiana; mąka ziemniaczana; skrobia kukurydziana", "Kupuj z oznaczeniem, bo w młynie może się zanieczyścić."],
      ["warn", "mąka z ciecierzycy; mąka migdałowa; mąka kokosowa; mąka z soczewicy; mąka kasztanowa; mąka sojowa", "Sam surowiec nie ma glutenu. Sprawdź oznaczenie."],
      ["warn", "tapioka; maranta; babka płesznik (psyllium); guma ksantanowa; guma guar; siemię lniane mielone", "Dobre zamienniki glutenu. Sprawdź opakowanie."],
      ["warn", "skrobia modyfikowana; błonnik spożywczy", "Jeśli pochodzi z pszenicy lub jęczmienia, musi to być napisane. Czytaj skład."],
      ["warn", "skrobia pszenna bezglutenowa", "Tylko z oznaczeniem „bezglutenowy”. Przy alergii na pszenicę nie jedz."],
      ["ok", "żelatyna; agar; pektyna", "Nie zawierają glutenu."]
    ]],
    ["🍞 Pieczywo i wypieki", [
      ["no", "chleb pszenny; chleb żytni; chleb razowy; chleb orkiszowy; bułka; kajzerka; bagietka; ciabatta; chałka; rogal; croissant; pumpernikiel; chleb na zakwasie zwykły", "Z pszenicy lub żyta. Szukaj pieczywa bezglutenowego."],
      ["no", "bułka tarta; grzanki; maca; pita; tortilla pszenna; chrupkie pieczywo zwykłe; focaccia; obwarzanek; precel; bajgiel", "Zwykle z mąki pszennej lub żytniej."],
      ["no", "drożdżówka; pączek; faworki; eklerka; ptyś; ciasto francuskie; ciasto drożdżowe; ciasto kruche zwykłe; biszkopty zwykłe; herbatniki; wafle do lodów; piernik zwykły", "Z mąki pszennej. Jedz tylko wersje bezglutenowe."],
      ["warn", "chleb bezglutenowy; bułki bezglutenowe; ciasto bezglutenowe", "Szukaj oznaczenia. W piekarni zapytaj, czy pieką osobno od zwykłej mąki."],
      ["warn", "beza; kokosanki; sernik; tort; ciasto bez mąki", "Może być spód, posypka, proszek lub okruchy z mąki. Zapytaj o skład."],
      ["warn", "tortilla kukurydziana; wafle ryżowe; wafle kukurydziane; chrupki kukurydziane", "Zwykle dobre, ale sprawdź skład i oznaczenie."]
    ]],
    ["🥟 Makarony i dania mączne", [
      ["no", "makaron pszenny; spaghetti zwykłe; makaron jajeczny; lasagne; ravioli; tortellini; makaron udon; ramen; zupka chińska", "Z pszenicy."],
      ["no", "pierogi; uszka; naleśniki zwykłe; krokiety; kopytka zwykłe; leniwe; gnocchi zwykłe; łazanki; pampuchy; racuchy zwykłe; gofry zwykłe; pizza zwykła; zapiekanka z bułki", "Zwykle z mąki pszennej. Jedz tylko wersje bezglutenowe."],
      ["warn", "makaron ryżowy; makaron kukurydziany; makaron gryczany (soba); makaron sojowy; makaron z soczewicy", "Sprawdź skład. Soba często ma domieszkę pszenicy."],
      ["warn", "kluski śląskie; pyzy; placki ziemniaczane; kartacze", "Często z dodatkiem mąki pszennej. Zapytaj lub zrób w domu."]
    ]],
    ["🥩 Mięso, ryby i wędliny", [
      ["ok", "kurczak świeży; indyk; wołowina; wieprzowina; cielęcina; jagnięcina; kaczka; królik; dziczyzna; podroby świeże", "Świeże mięso nie ma glutenu. Uwaga na marynaty i panierkę."],
      ["ok", "łosoś; dorsz; pstrąg; śledź świeży; makrela świeża; karp; tuńczyk świeży; krewetki; małże", "Świeże ryby i owoce morza nie mają glutenu."],
      ["no", "schabowy; kotlet panierowany; kotlet mielony zwykły; pulpety zwykłe; ryba panierowana; paluszki rybne; nuggetsy; cordon bleu", "Panierka lub bułka w środku. Wersje bezglutenowe zrobisz w domu."],
      ["warn", "szynka; kiełbasa; parówki; kabanosy; salami; pasztet; mielonka; boczek wędzony; polędwica wędzona; konserwa mięsna", "Mogą mieć dodatki z pszenicy. Czytaj skład."],
      ["warn", "kaszanka; salceson; biała kiełbasa", "Kaszanka bywa z kaszą jęczmienną. Zawsze czytaj skład."],
      ["warn", "surimi; paluszki krabowe; śledź w sosie; ryba w puszce; ryba wędzona; mięso marynowane; gyros; burger mięsny", "Sos, marynata lub wypełniacz mogą zawierać gluten."]
    ]],
    ["🧀 Nabiał i jajka", [
      ["ok", "jajka; mleko; masło; śmietana; śmietanka; jogurt naturalny; kefir; maślanka; twaróg; mascarpone; ricotta", "Naturalne produkty bez dodatków są dobre."],
      ["ok", "ser żółty; mozzarella; feta; parmezan; oscypek; ser kozi; ser pleśniowy", "Sery naturalne w kawałku są dobre. Tarte i marynowane sprawdź."],
      ["warn", "serek topiony; serek smakowy; jogurt smakowy; jogurt z musli; deser mleczny; ser tarty; śmietana w sprayu; mleko smakowe", "Dodatki i zagęstniki mogą zawierać zboża."],
      ["warn", "napój owsiany; napój ryżowy; napój sojowy; napój migdałowy; jogurt roślinny", "Owsiany tylko bezglutenowy. Inne mogą mieć słód jęczmienny."]
    ]],
    ["🥕 Warzywa, owoce, orzechy i strączki", [
      ["ok", "ziemniaki; bataty; marchew; pomidory; ogórki; papryka; cebula; czosnek; kapusta; brokuł; kalafior; cukinia; dynia; buraki; szpinak; sałata; grzyby świeże; kukurydza", "Świeże warzywa nie mają glutenu."],
      ["ok", "jabłka; gruszki; banany; truskawki; maliny; borówki; winogrona; pomarańcze; cytryny; awokado; owoce mrożone bez dodatków", "Świeże owoce nie mają glutenu."],
      ["ok", "kapusta kiszona; ogórki kiszone", "Kiszonki z warzyw, soli i przypraw są dobre."],
      ["warn", "soczewica; ciecierzyca; fasola sucha; groch; bób", "Naturalnie bez glutenu. Przebierz i przepłucz, bo zdarzają się ziarna zbóż."],
      ["warn", "orzechy włoskie; orzechy laskowe; migdały; orzechy nerkowca; orzeszki ziemne; słonecznik; pestki dyni; sezam; rodzynki; suszone owoce", "Wybieraj bez ostrzeżenia o pszenicy. Prażone i w posypce sprawdź."],
      ["warn", "frytki mrożone; puree w proszku; warzywa na patelnię z przyprawą; prażona cebulka; fasolka w puszce w sosie", "Bywają z mąką lub przyprawą z glutenem. Prażona cebulka zwykle jest w mące pszennej."],
      ["warn", "tofu; tempeh; hummus gotowy; kotlety sojowe", "Naturalne tofu jest dobre. Marynowane i gotowe produkty sprawdź."],
      ["no", "seitan; kotlety z glutenu pszennego", "To sam gluten."]
    ]],
    ["🧂 Sosy, przyprawy i dodatki", [
      ["ok", "sól; pieprz; zioła świeże; zioła suszone pojedyncze; cynamon; papryka mielona; kurkuma; wanilia", "Czyste przyprawy bez mieszanek są dobre."],
      ["ok", "olej; oliwa; smalec; cukier; miód; syrop klonowy; dżem; powidła", "Nie zawierają glutenu."],
      ["ok", "ocet spirytusowy; ocet jabłkowy; ocet winny; ocet balsamiczny", "Są bez glutenu."],
      ["ok", "drożdże świeże; drożdże suszone; soda oczyszczona", "Nie mają glutenu. Drożdże piwne to co innego."],
      ["no", "sos sojowy; sos teriyaki; drożdże piwne", "Zawierają pszenicę lub jęczmień, chyba że są oznaczone jako bezglutenowe."],
      ["warn", "sos tamari; miso; sos ostrygowy; sos rybny; sos Worcestershire; ocet słodowy", "Niektóre zawierają pszenicę lub jęczmień. Czytaj skład."],
      ["warn", "keczup; musztarda; majonez; sos czosnkowy; dressing; sos pomidorowy gotowy; pesto; koncentrat pomidorowy; chrzan w słoiku; krem balsamiczny", "Bywają zagęszczane mąką. Czytaj skład."],
      ["warn", "kostka rosołowa; bulion w proszku; przyprawa uniwersalna; przyprawa w płynie (maggi); mieszanka przypraw; curry w proszku; sos w proszku; zupa w proszku", "Często mają mąkę lub dodatki z pszenicy."],
      ["warn", "proszek do pieczenia; cukier waniliowy; cukier puder; masło orzechowe; krem czekoladowy; posypka do ciast", "Czasem z dodatkiem zbóż. Sprawdź."],
      ["ok", "syrop glukozowy; maltodekstryna; dekstroza; karmel (barwnik)", "Nawet z pszenicy są tak oczyszczone, że uznaje się je za bezpieczne."],
      ["no", "słód jęczmienny; ekstrakt słodowy; gluten pszenny; białko pszenne", "Zawiera gluten."]
    ]],
    ["🍫 Słodycze i przekąski", [
      ["no", "paluszki słone; krakersy zwykłe; delicje; wafelki; rurki waflowe; ciastka owsiane zwykłe; makowiec; szarlotka zwykła; chrupiące kulki zbożowe", "Zawierają mąkę ze zbóż z glutenem."],
      ["warn", "czekolada; baton; cukierki; krówki; żelki; guma do żucia; lizaki; chałwa; marcepan; ptasie mleczko; galaretka; sezamki", "Może mieć słód, wafle, skrobię lub ślady pszenicy."],
      ["warn", "lody; sorbet; budyń w proszku; kisiel; bita śmietana gotowa", "Uwaga na ciasteczka, słód, wafelek i zagęstniki."],
      ["warn", "chipsy; nachos; popcorn gotowy", "Przyprawy mogą zawierać pszenicę."],
      ["ok", "popcorn z ziaren w domu; domowa galaretka z owoców", "Same w sobie bez glutenu."]
    ]],
    ["🥤 Napoje", [
      ["ok", "woda; kawa czarna; kawa ziarnista; herbata czarna; herbata zielona; sok 100%; cola; lemoniada; kakao naturalne", "Są bez glutenu."],
      ["warn", "kawa smakowa; kawa z automatu; kakao rozpuszczalne; herbata smakowa; czekolada do picia; koktajl gotowy; napój izotoniczny", "Dodatki lub automat mogą zawierać gluten."],
      ["no", "kawa zbożowa; kwas chlebowy; podpiwek; napój słodowy", "Zwykle z jęczmienia lub żyta."]
    ]],
    ["🍷 Alkohole", [
      ["no", "piwo jasne; piwo ciemne; piwo pszeniczne; piwo bezalkoholowe zwykłe; radler", "Z jęczmienia lub pszenicy. Tylko z oznaczeniem „bezglutenowe”."],
      ["ok", "wino; szampan; prosecco; cydr; wódka czysta; whisky; gin; rum; tequila; koniak; brandy", "Uznawane za bezglutenowe (destylacja usuwa gluten). Alkohol i tak z umiarem."],
      ["warn", "likier; wódka smakowa; drink gotowy; grzaniec gotowy; nalewka kupna; piwo bezglutenowe", "Sprawdź dodatki i oznaczenie."]
    ]],
    ["🍽️ Na mieście", [
      ["no", "kebab w bułce; hamburger w bułce; hot dog; zapiekanka z budki; gofry z budki; langosz", "Pieczywo i ciasto z pszenicy."],
      ["warn", "frytki w barze; sushi; kebab na talerzu; sałatka w barze; lody z automatu; danie z grilla", "Zapytaj o sosy, marynaty, sos sojowy i wspólny olej lub ruszt."],
      ["warn", "zupa w restauracji; sos w restauracji; gulasz w restauracji; kuchnia chińska; bufet; catering", "Często zagęszczane mąką. Pokaż kartę dla kelnera."]
    ]],
    ["🎄 Święta i domowe dania", [
      ["no", "opłatek wigilijny; komunikant; kutia z pszenicą; uszka wigilijne; pierogi z kapustą i grzybami; karp w panierce; baba wielkanocna; mazurek zwykły; żurek zwykły; barszcz biały na zakwasie; tort zwykły", "Zawiera pszenicę lub żyto. Poszukaj wersji bezglutenowej. O opłatek i hostię zapytaj w parafii."],
      ["warn", "barszcz czerwony; kapusta z grochem; bigos; gołąbki; rosół; grochówka; sałatka jarzynowa; śledź w oleju; kompot z suszu", "Uwaga na zasmażkę, kostki rosołowe, makaron, kiełbasę i gotowe dodatki."]
    ]],
    ["💊 Inne, o które warto zapytać", [
      ["no", "ciastolina dla dzieci", "Zwykle z mąki pszennej. Ważne, gdy dziecko bierze ręce do buzi."],
      ["warn", "leki; suplementy; witaminy w tabletkach; szminka; pasta do zębów", "Zapytaj farmaceutę i czytaj ulotkę. Nie odstawiaj leków samodzielnie."]
    ]]
  ];
  WIW.can = [];
  WIW.canCats.forEach(function (c) { c[1].forEach(function (row) { row[1].split('; ').forEach(function (n) { WIW.can.push({ name: n, kind: row[0], why: row[2], cat: c[0] }); }); }); });
  WIW.plain = function (s) { return String(s).toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); };
  WIW.ask = function (q) {
    var p = WIW.plain(q); if (p.length < 2) return [];
    var hits = [];
    WIW.can.forEach(function (it) {
      var x = WIW.plain(it.name), w = ' ' + x + ' ';
      var s = x === p ? 4 : w.indexOf(' ' + p + ' ') >= 0 ? 3 : w.indexOf(' ' + p) >= 0 ? 2 : (' ' + p + ' ').indexOf(w) >= 0 ? 1 : 0;
      if (s) hits.push({ score: s, name: it.name, kind: it.kind, why: it.why });
    });
    hits.sort(function (a, b) { return b.score - a.score || a.name.localeCompare(b.name, 'pl'); });
    return hits.slice(0, 40);
  };
  /* [do czego, czym zastąpić pszenną, wskazówka] */
  WIW.flours = [
    ['🥞 Naleśniki', 'Pół na pół mąka ryżowa i gryczana, albo sama uniwersalna mieszanka.', 'Odstaw ciasto na 20 minut, żeby zgęstniało.'],
    ['🍰 Biszkopt i ciasta ucierane', 'Mieszanka ryżowej ze skrobią ziemniaczaną lub gotowa bezglutenowa.', 'Dodaj trochę więcej płynu lub jedno jajko więcej, bo ciasto szybciej wysycha.'],
    ['🥧 Kruche ciasto i tarta', 'Ryżowa z kukurydzianą i migdałową.', 'Schłodź przed wałkowaniem. Wałkuj między dwoma arkuszami papieru.'],
    ['🍞 Chleb i bułki', 'Gryczana, ryżowa i skrobia, koniecznie z babką płesznik (psyllium) lub gumą ksantanową.', 'One trzymają ciasto zamiast glutenu. Ciasto jest luźniejsze niż zwykłe.'],
    ['🍲 Zagęszczanie sosu i zupy', 'Skrobia ziemniaczana lub kukurydziana.', 'Daj około połowę tego, co mąki pszennej. Rozmieszaj w zimnej wodzie i dopiero wlej.'],
    ['🍗 Panierka', 'Mąka ryżowa, mielone płatki kukurydziane lub bezglutenowa bułka tarta.', 'Smaż na osobnym oleju i patelni.'],
    ['🥟 Pierogi i kluski', 'Ryżowa ze skrobią i odrobiną psyllium.', 'Zagniataj z gorącą wodą i przykryj, żeby ciasto nie wyschło.']
  ];
})();

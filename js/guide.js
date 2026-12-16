/* „Czy mogę to jeść?” i ściągawka z mąk. Odpowiedzi ogólne; o konkretnym produkcie decyduje etykieta. */
window.WIW = window.WIW || {};
(function () {
  /* [odpowiedź, nazwy po przecinku (pierwsza jest wyświetlana), wyjaśnienie] */
  var T = 'ok', N = 'no', S = 'warn';
  WIW.can = [
    [N, 'pszenica,orkisz,płaskurka,samopsza,kamut,pszenżyto', 'To zboża z glutenem. Orkisz to też pszenica.'],
    [N, 'żyto,mąka żytnia,chleb żytni', 'Żyto zawiera gluten, także na zakwasie.'],
    [N, 'jęczmień,kasza jęczmienna,pęczak', 'Jęczmień zawiera gluten.'],
    [N, 'kasza manna,kuskus,bulgur,semolina', 'To produkty z pszenicy.'],
    [N, 'chleb zwykły,bułka,bagietka,bułka tarta', 'Z mąki pszennej lub żytniej. Szukaj wersji bezglutenowej.'],
    [N, 'makaron zwykły,makaron pszenny,spaghetti zwykłe', 'Z pszenicy. Wybierz makaron ryżowy, kukurydziany lub gryczany z oznaczeniem.'],
    [N, 'pierogi,naleśniki zwykłe,pizza zwykła,ciasto zwykłe,ciastka,pączki', 'Zwykle z mąki pszennej. Jedz tylko wersje bezglutenowe.'],
    [N, 'panierka,schabowy,kotlet panierowany', 'Zwykła panierka to pszenica. Użyj mąki lub płatków kukurydzianych z oznaczeniem.'],
    [N, 'opłatek,opłatek wigilijny,komunikant', 'Zwykły opłatek jest z pszenicy. Są opłatki o obniżonej lub zerowej zawartości glutenu – zapytaj w sklepie lub parafii.'],
    [N, 'piwo,piwo jasne,piwo ciemne', 'Zwykłe piwo jest z jęczmienia lub pszenicy. Można tylko piwo z oznaczeniem „bezglutenowe”.'],
    [N, 'kawa zbożowa,kawa inka', 'Zwykle z jęczmienia i żyta. Są wersje bezglutenowe z oznaczeniem.'],
    [N, 'seitan,gluten pszenny', 'To sam gluten.'],
    [N, 'słód,słód jęczmienny,ekstrakt słodowy', 'Najczęściej z jęczmienia.'],
    [N, 'sos sojowy', 'Zwykły sos sojowy zawiera pszenicę. Można tamari lub sos z oznaczeniem „bezglutenowy”.'],
    [N, 'żurek zwykły,barszcz biały,zakwas żytni', 'Zakwas jest z żyta. Można na zakwasie gryczanym z oznaczeniem.'],
    [S, 'płatki owsiane,owies,owsianka,mąka owsiana', 'Tylko z oznaczeniem „bezglutenowy”. Nie każdy z celiakią toleruje owies.'],
    [S, 'kasza gryczana,gryka,mąka gryczana', 'Gryka nie ma glutenu, ale bywa zanieczyszczona. Kupuj z oznaczeniem.'],
    [S, 'kasza jaglana,proso,mąka jaglana', 'Proso nie ma glutenu, ale bywa zanieczyszczone. Kupuj z oznaczeniem.'],
    [S, 'mąka ryżowa,mąka kukurydziana,mąka ziemniaczana,skrobia', 'Surowiec nie ma glutenu, ale w młynie może się zanieczyścić. Szukaj oznaczenia.'],
    [S, 'komosa ryżowa,quinoa,amarantus,sorgo,teff', 'Naturalnie bez glutenu. Wybieraj z oznaczeniem.'],
    [S, 'soczewica,ciecierzyca,fasola sucha,groch', 'Naturalnie bez glutenu. Zdarzają się ziarna zbóż: przebierz i przepłucz.'],
    [S, 'makaron ryżowy,makaron kukurydziany,wafle ryżowe', 'Zwykle dobre, ale sprawdź skład i oznaczenie.'],
    [S, 'wędlina,szynka,kiełbasa,parówki,pasztet', 'Mogą mieć dodatki z pszenicy. Czytaj skład.'],
    [S, 'kostka rosołowa,bulion,przyprawy,mieszanka przypraw,vegeta', 'Często mają mąkę lub dodatki z pszenicy.'],
    [S, 'keczup,musztarda,majonez,sos gotowy,dressing', 'Bywają zagęszczane mąką. Czytaj skład.'],
    [S, 'zupa w proszku,danie instant,sos w proszku', 'Bardzo często zawiera pszenicę.'],
    [S, 'czekolada,baton,cukierki', 'Może mieć słód, wafle lub ślady pszenicy.'],
    [S, 'lody', 'Uwaga na ciasteczka, słód i wafelek.'],
    [S, 'chipsy,frytki', 'W domu z ziemniaków są dobre. W sklepie czytaj skład, w barze zapytaj, czy olej nie jest wspólny z panierką.'],
    [S, 'proszek do pieczenia,cukier waniliowy', 'Czasem z dodatkiem mąki. Kupuj z oznaczeniem.'],
    [S, 'skrobia modyfikowana,błonnik,ekstrakt drożdżowy', 'Może pochodzić ze zboża z glutenem. Sprawdź, czy przy nazwie nie ma pszenicy lub jęczmienia.'],
    [S, 'surimi,paluszki krabowe,paluszki rybne', 'Zwykle zawierają pszenicę.'],
    [S, 'serek smakowy,jogurt smakowy,deser mleczny', 'Dodatki mogą zawierać zboża.'],
    [S, 'ocet słodowy,likier,piwo smakowe', 'Może pochodzić z jęczmienia. Sprawdź.'],
    [T, 'ryż,ryż biały,ryż brązowy', 'Naturalnie bez glutenu.'],
    [T, 'ziemniaki,bataty,kukurydza', 'Naturalnie bez glutenu (świeże, bez gotowych sosów i panierki).'],
    [T, 'mięso,kurczak,wołowina,wieprzowina,indyk', 'Świeże mięso nie ma glutenu. Uwaga na marynaty i panierkę.'],
    [T, 'ryby,łosoś,dorsz,śledź', 'Świeże ryby nie mają glutenu. Uwaga na sosy i panierkę.'],
    [T, 'jajka,mleko,masło,śmietana,jogurt naturalny,twaróg,ser żółty', 'Naturalne produkty bez dodatków są dobre.'],
    [T, 'warzywa,owoce,sałata,pomidory,jabłka,banany', 'Świeże są bez glutenu.'],
    [T, 'orzechy,migdały,pestki', 'Naturalne są dobre. Przy celiakii sprawdź, czy nie ma ostrzeżenia o śladach pszenicy.'],
    [T, 'olej,oliwa,cukier,miód,sól', 'Nie zawierają glutenu.'],
    [T, 'drożdże', 'Drożdże piekarskie, świeże i suszone, nie mają glutenu. Drożdże piwne już mogą.'],
    [T, 'syrop glukozowy,maltodekstryna,dekstroza', 'Nawet z pszenicy są tak oczyszczone, że prawo UE uznaje je za bezpieczne.'],
    [T, 'wino,cydr,wódka,whisky', 'Uznawane za bezglutenowe (destylacja usuwa gluten). Smakowe sprawdź.'],
    [T, 'kawa,herbata,woda', 'Czyste są bez glutenu. Kawy smakowe i z automatu sprawdź.']
  ];
  WIW.plain = function (s) { return String(s).toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); };
  WIW.ask = function (q) {
    var p = WIW.plain(q); if (p.length < 2) return [];
    var hits = [];
    WIW.can.forEach(function (row) {
      var best = 0, name = '';
      row[1].split(',').forEach(function (a) {
        var x = WIW.plain(a), w = (' ' + x + ' '), s = x === p ? 4 : w.indexOf(' ' + p + ' ') >= 0 ? 3 : (' ' + p + ' ').indexOf(w) >= 0 ? 2 : w.indexOf(' ' + p) >= 0 ? 1 : 0;
        if (s > best) { best = s; name = a; }
      });
      if (best) hits.push({ score: best, name: name, kind: row[0], why: row[2] });
    });
    var best = Math.max.apply(null, hits.map(function (h) { return h.score; }).concat(0));
    /* dokładna nazwa wygrywa; całe słowo wygrywa z samym początkiem („mąka” to nie „makaron”) */
    return hits.filter(function (h) { return best === 4 ? h.score === 4 : best === 1 || h.score > 1; }).sort(function (a, b) { return b.score - a.score; }).slice(0, 6);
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

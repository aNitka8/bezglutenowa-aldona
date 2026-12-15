/* Porady, słownik „czy to ma gluten” i karta dla kelnera. Źródła na dole. */
window.WIW = window.WIW || {};
WIW.knowledge = [
  { t: 'Najpierw badania, potem dieta', ico: '🩺', items: ['Nie odstawiaj glutenu przed badaniami. Dieta może zafałszować wynik.', 'Zwykle najpierw robi się badanie krwi, a potwierdza je biopsja jelita cienkiego.', 'Celiakia, alergia na pszenicę i nadwrażliwość na gluten to trzy różne sprawy. Lekarz pomoże je rozróżnić.', 'W celiakii dieta jest na całe życie, bez „dni wolnych”.'] },
  { t: 'Tego nie jemy', ico: '⛔', items: ['pszenica (także orkisz, płaskurka, samopsza, kamut), żyto, jęczmień, pszenżyto', 'kasza manna, jęczmienna i pęczak, kuskus, bulgur', 'zwykły chleb, makaron, bułka tarta, ciasta i ciastka', 'piwo z jęczmienia, słód, kawa zbożowa, seitan'] },
  { t: 'To jest naturalnie bezglutenowe', ico: '✅', items: ['ryż, kukurydza, gryka, proso (kasza jaglana), komosa ryżowa, amarantus, sorgo, teff', 'ziemniaki, bataty, tapioka, rośliny strączkowe', 'świeże mięso, ryby, jajka, mleko, warzywa, owoce, orzechy, oleje', 'Uwaga: kasze i mąki mogą być zanieczyszczone przy przerobie. Wybieraj oznaczone jako bezglutenowe.'] },
  { t: 'Przekreślony kłos i etykiety', ico: '🌾', items: ['Napis „bezglutenowy” wolno dać tylko, gdy glutenu jest najwyżej 20 mg na kilogram.', 'Przekreślony kłos to znak licencyjny z kontrolą produktu. W Polsce prowadzi go Polskie Stowarzyszenie Osób z Celiakią.', 'Owies tylko ze znakiem „bezglutenowy”. Zwykły owies bywa zanieczyszczony. Nie każdy z celiakią go toleruje.', 'Czytaj skład za każdym razem. Producent może zmienić recepturę.'] },
  { t: 'Ukryty gluten', ico: '🕵️', items: ['wędliny, parówki, kiełbasy, pasztety', 'sosy (zwłaszcza sojowy), kostki rosołowe, mieszanki przypraw', 'panierki, zagęszczane zupy, gotowe dania', 'słodycze, lody, jogurty z dodatkami', 'leki i suplementy: zapytaj w aptece'] },
  { t: 'Bezpieczna kuchnia', ico: '🧽', items: ['osobny toster, deska, sitko i drewniane łyżki', 'czysty blat i naczynia przed gotowaniem', 'nie smaż na oleju po panierce i nie gotuj w wodzie po zwykłym makaronie', 'osobne masło i dżem, żeby nie trafiły do nich okruchy', 'zwykła mąka unosi się w powietrzu i osiada: nie używaj jej obok posiłków bezglutenowych'] },
  { t: 'Zdrowo na diecie', ico: '💪', items: ['Gotowe produkty bezglutenowe często mają mniej błonnika i nie są wzbogacane w witaminy.', 'Jedz grykę, komosę, strączki, warzywa, orzechy i nasiona.', 'Warto kontrolować żelazo, kwas foliowy, witaminy z grupy B, witaminę D i wapń.', 'Dietetyk pomoże ułożyć jadłospis.'] },
  { t: 'Poza domem', ico: '🧳', items: ['Zapytaj, jak przygotowują danie, nie tylko co w nim jest.', 'Pokaż kelnerowi kartę z zakładki „Karta”.', 'Na wyjazd weź przekąski: wafle ryżowe, orzechy, owoce.'] }
];
WIW.sources = [
  ['Rozporządzenie UE 1169/2011: dzienne wartości referencyjne', 'https://eur-lex.europa.eu/eli/reg/2011/1169/oj/pol'],
  ['NCEZ PZH: zalecenia w diecie bezglutenowej', 'https://ncez.pzh.gov.pl/wp-content/uploads/2024/04/zalecenia_dietetycy_dieta-bezglutenowa.pdf'],
  ['NFZ: celiakia, przewodnik dla pacjenta', 'https://www.nfz.gov.pl/aktualnosci/aktualnosci-oddzialow/celiakia-przewodnik-dla-pacjenta,460.html'],
  ['Polskie Stowarzyszenie Osób z Celiakią', 'https://celiakia.pl'],
  ['GIS: żywność bezglutenowa i o bardzo niskiej zawartości glutenu', 'https://www.gov.pl/web/gis/wymagania-dla-zywnosci-znakowanej-jako-bezglutenowa-lub-o-bardzo-niskiej-zawartosci-glutenu--informacje-dla-konsumentow-i-obowiazki-przedsiebiorcy'],
  ['Rozporządzenie UE 828/2014', 'https://eur-lex.europa.eu/eli/reg_impl/2014/828/oj/pol'],
  ['NIDDK (USA): rozpoznawanie celiakii', 'https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/diagnosis'],
  ['Przegląd badań: niedobory na diecie bezglutenowej', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6683263']
];
/* [fragmenty słów], wyjaśnienie */
WIW.bad = [
  [['pszen', 'pszeń'], 'pszenica'], [['żyt', 'żytn'], 'żyto'], [['jęczm', 'pęczak', 'perłow'], 'jęczmień'], [['orkisz'], 'orkisz to pszenica'],
  [['płaskur', 'samopsz', 'kamut', 'durum', 'semolin'], 'odmiana pszenicy'], [['manna', 'manny'], 'z pszenicy'], [['kuskus', 'bulgur'], 'z pszenicy'],
  [['słód', 'słodow', 'słodu'], 'słód, zwykle jęczmienny'], [['seitan', 'gluten'], 'to gluten'], [['bułka tarta', 'bułki tartej', 'panierk'], 'zwykle z pszenicy'],
  [['piwo', 'piwa'], 'zwykłe piwo ma gluten']
];
WIW.maybe = [
  [['owies', 'owsian', 'owsa'], 'owies musi być oznaczony jako bezglutenowy'], [['mąka', 'mąki', 'mączk'], 'sprawdź, z czego i czy oznaczona'], [['makaron'], 'zwykły makaron ma gluten'],
  [['chleb', 'bułk', 'pieczyw', 'tortill', 'ciast', 'herbatnik', 'wafl'], 'zwykle z mąki pszennej'], [['kasz', 'płatki', 'otręb'], 'sprawdź rodzaj i znak'], [['sos'], 'sosy często zagęszcza się mąką'],
  [['bulion', 'kostk', 'przypraw', 'curry'], 'mieszanki mogą mieć dodatki'], [['parówk', 'wędlin', 'kiełbas', 'pasztet', 'szynk', 'surimi'], 'wędliny mogą mieć zagęstniki'],
  [['skrobia'], 'sprawdź, z jakiej rośliny'], [['proszek do pieczenia', 'drożdż'], 'sprawdź znak na opakowaniu'], [['czekolad', 'lody', 'cukierk', 'baton'], 'możliwe dodatki lub ślady'],
  [['majonez', 'ketchup', 'musztard', 'aromat'], 'sprawdź skład']
];
WIW.good = ['ryż', 'kukurydz', 'gryk', 'grycz', 'jaglan', 'proso', 'quinoa', 'komos', 'amarant', 'ziemniacz', 'ziemniak', 'tapiok', 'migdał', 'kokos', 'ciecierzyc', 'sorgo', 'teff'];
WIW.card = [
  ['🇵🇱 Po polsku', 'Jestem na ścisłej diecie bezglutenowej. Nie mogę jeść pszenicy, żyta, jęczmienia ani zwykłego owsa, nawet w małych ilościach. Proszę użyć czystych naczyń i osobnego oleju. Czy to danie jest dla mnie bezpieczne?'],
  ['🇬🇧 English', 'I am on a strict gluten-free diet. I cannot eat wheat, rye, barley or regular oats, not even a small amount. Please use clean utensils and separate frying oil. Is this dish safe for me?'],
  ['🇩🇪 Deutsch', 'Ich muss mich streng glutenfrei ernähren. Ich darf keinen Weizen, Roggen, Gerste oder normalen Hafer essen, auch nicht in kleinen Mengen. Bitte verwenden Sie sauberes Geschirr und separates Frittieröl. Ist dieses Gericht für mich sicher?'],
  ['🇮🇹 Italiano', 'Seguo una rigorosa dieta senza glutine. Non posso mangiare frumento, segale, orzo o avena comune, nemmeno in piccole quantità. Per favore usate utensili puliti e olio separato. Questo piatto è sicuro per me?']
];

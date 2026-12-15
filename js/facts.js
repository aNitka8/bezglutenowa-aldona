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
/* [kod, flaga, nazwa po polsku, nazwa własna, tekst] */
WIW.card = [
  ["pl", "🇵🇱", "Polski", "Po polsku", "Jestem na ścisłej diecie bezglutenowej. Nie mogę jeść pszenicy, żyta, jęczmienia ani zwykłego owsa, nawet w małych ilościach. Proszę użyć czystych naczyń i osobnego oleju. Czy to danie jest dla mnie bezpieczne?"],
  ["en", "🇬🇧", "Angielski", "English", "I am on a strict gluten-free diet. I cannot eat wheat, rye, barley or regular oats, not even a small amount. Please use clean utensils and separate frying oil. Is this dish safe for me?"],
  ["de", "🇩🇪", "Niemiecki", "Deutsch", "Ich muss mich streng glutenfrei ernähren. Ich darf keinen Weizen, Roggen, Gerste oder normalen Hafer essen, auch nicht in kleinen Mengen. Bitte verwenden Sie sauberes Geschirr und separates Frittieröl. Ist dieses Gericht für mich sicher?"],
  ["it", "🇮🇹", "Włoski", "Italiano", "Seguo una rigorosa dieta senza glutine. Non posso mangiare frumento, segale, orzo o avena comune, nemmeno in piccole quantità. Per favore usate utensili puliti e olio separato. Questo piatto è sicuro per me?"],
  ["es", "🇪🇸", "Hiszpański", "Español", "Sigo una dieta estricta sin gluten. No puedo comer trigo, centeno, cebada ni avena común, ni siquiera en pequeñas cantidades. Por favor, usen utensilios limpios y un aceite aparte para freír. ¿Este plato es seguro para mí?"],
  ["fr", "🇫🇷", "Francuski", "Français", "Je suis un régime strict sans gluten. Je ne peux pas manger de blé, de seigle, d’orge ni d’avoine ordinaire, même en petite quantité. Merci d’utiliser des ustensiles propres et une huile de friture séparée. Ce plat est-il sans danger pour moi ?"],
  ["pt", "🇵🇹", "Portugalski", "Português", "Faço uma dieta rigorosa sem glúten. Não posso comer trigo, centeio, cevada nem aveia comum, nem mesmo em pequenas quantidades. Por favor, usem utensílios limpos e óleo de fritura separado. Este prato é seguro para mim?"],
  ["el", "🇬🇷", "Grecki", "Ελληνικά", "Ακολουθώ αυστηρή διατροφή χωρίς γλουτένη. Δεν μπορώ να φάω σιτάρι, σίκαλη, κριθάρι ή κοινή βρώμη, ούτε σε μικρή ποσότητα. Παρακαλώ χρησιμοποιήστε καθαρά σκεύη και ξεχωριστό λάδι τηγανίσματος. Είναι αυτό το πιάτο ασφαλές για μένα;"],
  ["hr", "🇭🇷", "Chorwacki", "Hrvatski", "Na strogoj sam bezglutenskoj prehrani. Ne smijem jesti pšenicu, raž, ječam ni običnu zob, čak ni u malim količinama. Molim vas, koristite čisto posuđe i odvojeno ulje za prženje. Je li ovo jelo sigurno za mene?"],
  ["cs", "🇨🇿", "Czeski", "Čeština", "Držím přísnou bezlepkovou dietu. Nesmím jíst pšenici, žito, ječmen ani běžný oves, a to ani v malém množství. Použijte prosím čisté nádobí a oddělený olej na smažení. Je pro mě toto jídlo bezpečné?"],
  ["sk", "🇸🇰", "Słowacki", "Slovenčina", "Držím prísnu bezlepkovú diétu. Nesmiem jesť pšenicu, raž, jačmeň ani bežný ovos, a to ani v malom množstve. Použite, prosím, čistý riad a samostatný olej na vyprážanie. Je toto jedlo pre mňa bezpečné?"],
  ["hu", "🇭🇺", "Węgierski", "Magyar", "Szigorú gluténmentes diétát tartok. Nem ehetek búzát, rozsot, árpát és hagyományos zabot, még kis mennyiségben sem. Kérem, használjanak tiszta eszközöket és külön sütőolajat. Biztonságos számomra ez az étel?"],
  ["bg", "🇧🇬", "Bułgarski", "Български", "Спазвам строга безглутенова диета. Не мога да ям пшеница, ръж, ечемик или обикновен овес, дори в малки количества. Моля, използвайте чисти съдове и отделно олио за пържене. Безопасно ли е това ястие за мен?"],
  ["tr", "🇹🇷", "Turecki", "Türkçe", "Sıkı bir glütensiz diyet uyguluyorum. Az miktarda bile olsa buğday, çavdar, arpa veya normal yulaf yiyemem. Lütfen temiz mutfak gereçleri ve ayrı bir kızartma yağı kullanın. Bu yemek benim için güvenli mi?"],
  ["nl", "🇳🇱", "Niderlandzki", "Nederlands", "Ik volg een streng glutenvrij dieet. Ik mag geen tarwe, rogge, gerst of gewone haver eten, ook niet in kleine hoeveelheden. Gebruik alstublieft schoon keukengerei en aparte frituurolie. Is dit gerecht veilig voor mij?"],
  ["sv", "🇸🇪", "Szwedzki", "Svenska", "Jag äter strikt glutenfritt. Jag kan inte äta vete, råg, korn eller vanlig havre, inte ens i små mängder. Använd rena redskap och separat frityrolja. Är den här rätten säker för mig?"],
  ["uk", "🇺🇦", "Ukraiński", "Українська", "Я дотримуюся суворої безглютенової дієти. Мені не можна їсти пшеницю, жито, ячмінь чи звичайний овес, навіть у невеликій кількості. Будь ласка, використовуйте чистий посуд та окрему олію для смаження. Чи безпечна ця страва для мене?"],
  ["ar", "🇪🇬", "Arabski", "العربية", "أتبع نظامًا غذائيًا صارمًا خاليًا من الغلوتين. لا يمكنني تناول القمح أو الجاودار أو الشعير أو الشوفان العادي، ولا حتى بكمية قليلة. من فضلكم استخدموا أدوات نظيفة وزيت قلي منفصلًا. هل هذا الطبق آمن لي؟"],
  ["zh", "🇨🇳", "Chiński", "中文", "我必须严格遵守无麸质饮食。我不能吃小麦、黑麦、大麦或普通燕麦，即使很少量也不行。酱油和一些酱料也含有小麦。请使用干净的厨具和单独的油炸用油。这道菜我可以放心吃吗？"],
  ["ja", "🇯🇵", "Japoński", "日本語", "私は厳格なグルテンフリーの食事をしています。小麦、ライ麦、大麦、一般的なオーツ麦は、少量でも食べられません。醤油にも小麦が含まれることがあります。清潔な調理器具と、別の揚げ油を使ってください。この料理は私が食べても大丈夫ですか？"],
  ["th", "🇹🇭", "Tajski", "ไทย", "ฉันต้องกินอาหารปลอดกลูเตนอย่างเคร่งครัด ฉันกินข้าวสาลี ข้าวไรย์ ข้าวบาร์เลย์ หรือข้าวโอ๊ตทั่วไปไม่ได้ แม้เพียงเล็กน้อย ซีอิ๊วและซอสปรุงรสบางชนิดมีข้าวสาลี กรุณาใช้อุปกรณ์ที่สะอาดและน้ำมันทอดแยกต่างหาก อาหารจานนี้ปลอดภัยสำหรับฉันไหม"]
];

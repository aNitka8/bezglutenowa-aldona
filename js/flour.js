/* „Zamiast mąki”: przelicznik, mąki, mieszanki i inne zamienniki. Proporcje to punkt wyjścia, nie gwarancja. */
window.WIW = window.WIW || {};
/* przelicznik: ile bezglutenowych składników zamiast X g mąki pszennej; [nazwa, części na 100 g] */
WIW.calc = [
  { k: '🍰 Ciasto', mix: [['mąka ryżowa', 60], ['skrobia ziemniaczana', 25], ['skrobia z tapioki', 15]], gum: ['guma ksantanowa', 0.8], tip: 'Dodaj trochę więcej płynu niż w przepisie.' },
  { k: '🥞 Naleśniki', mix: [['mąka ryżowa', 45], ['mąka gryczana jasna', 35], ['skrobia ziemniaczana', 20]], tip: 'Odstaw ciasto na 20 minut. Dolej płynu, jeśli zgęstnieje.' },
  { k: '🍞 Chleb', mix: [['mąka gryczana', 50], ['mąka ryżowa', 30], ['skrobia ziemniaczana', 20]], gum: ['babka płesznik (łuski)', 5], tip: 'Wody potrzeba dużo, zwykle 80–90 g na każde 100 g mąki pszennej z przepisu. Ciasto jest luźne, to normalne.' },
  { k: '🥧 Kruche', mix: [['mąka ryżowa', 50], ['mąka kukurydziana', 25], ['mąka migdałowa', 25]], gum: ['guma ksantanowa', 0.5], tip: 'Schłodź ciasto i wałkuj między dwoma arkuszami papieru.' },
  { k: '🍲 Sos', mix: [['skrobia ziemniaczana lub kukurydziana', 50]], tip: 'Skrobię rozmieszaj najpierw w zimnej wodzie.' }
];
WIW.rules = [
  'Jedna mąka rzadko zastąpi pszenną. Najlepiej łączyć mąkę (smak) ze skrobią (lekkość).',
  'Gluten trzeba czymś zastąpić: gumą ksantanową lub babką płesznik (psyllium). Sprawdź, czy gotowa mieszanka już ich nie ma.',
  'Guma ksantanowa: do ciast około ¼–½ łyżeczki na szklankę mąki, do wypieków drożdżowych około ¾ łyżeczki.',
  'Babka płesznik do chleba: około 5 g na 100 g mąki. Łuski i proszek to nie to samo, odmierzaj na wadze.',
  'Mąki bezglutenowe zwykle chłoną więcej wody. Daj ciastu chwilę odpocząć.',
  'Kupuj mąki z oznaczeniem „bezglutenowa”. Używaj osobnych sit, desek i tostera.'
];
/* [dział, [[nazwa, smak i cechy, do czego, ile]]] */
WIW.flourList = [
  ['🌾 Mąki ze zbóż i pseudozbóż', [
    ['Ryżowa biała', 'Neutralna, lekko piaszczysta.', 'Ciasta, biszkopt, naleśniki, panierka.', 'Podstawa mieszanek, do około 60%.'],
    ['Ryżowa brązowa', 'Lekko orzechowa, cięższa od białej.', 'Chleb, muffinki, ciastka.', 'Część mieszanki, łącz ze skrobią.'],
    ['Gryczana jasna', 'Łagodna, dobrze się zachowuje w cieście.', 'Naleśniki, chleb, pierogi.', 'W wielu przepisach można dać 1:1.'],
    ['Gryczana z palonej kaszy', 'Mocny, wyraźny smak.', 'Chleb, placki, wytrawne wypieki.', 'Lepiej jako część mieszanki.'],
    ['Jaglana', 'Delikatna, może być lekko gorzka. Ciasto się kruszy.', 'Placki, ciastka, zagęszczanie.', 'Część mieszanki, około 30%.'],
    ['Kukurydziana', 'Słodkawa, żółta.', 'Chleb kukurydziany, tortille, panierka, kruche.', 'Część mieszanki.'],
    ['Z sorga', 'Łagodna, przypomina pszenną w wypiekach.', 'Chleb, ciasta, naleśniki.', 'Część mieszanki, około 30%.'],
    ['Teff', 'Lekko orzechowa, ciemna.', 'Chleb, piernik, naleśniki.', 'Część mieszanki, około 20–30%.'],
    ['Owsiana (tylko oznaczona)', 'Słodkawa, daje wilgotność.', 'Ciastka, placki, kruszonka.', 'Tylko jeśli tolerujesz owies.'],
    ['Amarantusowa', 'Ziemisty, mocny smak.', 'Chleb, placki.', 'Mały dodatek, około 15–20%.'],
    ['Z komosy ryżowej (quinoa)', 'Wyrazista, lekko gorzkawa.', 'Wytrawne wypieki, chleb.', 'Mały dodatek, około 20%.']
  ]],
  ['🥜 Mąki z orzechów i pestek', [
    ['Migdałowa', 'Słodkawa, tłusta, bogata w białko.', 'Kruche, ciasta bez pieczenia, makaroniki.', 'Część mieszanki, około 25–50%.'],
    ['Kokosowa', 'Bardzo chłonna, smak kokosa.', 'Ciasta, placuszki.', 'Tylko ¼–⅓ szklanki zamiast szklanki pszennej, plus więcej jajek i płynu.'],
    ['Z orzechów laskowych', 'Intensywna, orzechowa.', 'Ciasta czekoladowe, ciastka.', 'Najwyżej około 30% mąki.'],
    ['Kasztanowa', 'Słodka, delikatna.', 'Naleśniki, muffinki, kruche ciastka.', 'Naleśniki około 50%, muffinki 30%, kruche nawet 100%.'],
    ['Lniana (mielone siemię)', 'Orzechowa, skleja ciasto.', 'Chleb, krakersy. Łyżka z 3 łyżkami wody zastępuje jajko.', 'Dodatek, 1–3 łyżki.']
  ]],
  ['🫘 Mąki ze strączków', [
    ['Z ciecierzycy', 'Wyraźna, „fasolowa”, dużo białka.', 'Placki, omlety wegańskie, panierka, tarty wytrawne.', 'Część mieszanki, około 30%.'],
    ['Z soczewicy', 'Ziemista.', 'Placki, zagęszczanie zup.', 'Mały dodatek.'],
    ['Sojowa', 'Mocny smak, dużo białka.', 'Ciasta, chleb.', 'Mały dodatek, około 10–15%.']
  ]],
  ['🥔 Skrobie', [
    ['Ziemniaczana', 'Lekkość i puszystość.', 'Biszkopt, sosy, kluski.', 'Do około 30% mieszanki.'],
    ['Kukurydziana', 'Delikatna.', 'Budyń, sosy, kruche ciastka.', 'Sos: połowa ilości mąki pszennej.'],
    ['Z tapioki', 'Daje sprężystość i chrupiącą skórkę.', 'Chleb, pizza, serowe bułeczki.', 'Około 15–25% mieszanki.'],
    ['Maranta (arrowroot)', 'Przejrzysta po ugotowaniu.', 'Galaretki, sosy owocowe.', 'Sos: połowa ilości mąki pszennej.']
  ]]
];
/* [nazwa, na 1 kg lub porcję, składniki] */
WIW.mixes = [
  ['🥣 Uniwersalna (1 kg)', '600 g mąki ryżowej, 250 g skrobi ziemniaczanej, 150 g skrobi z tapioki.', 'Do większości przepisów. Do ciast dodaj 1 płaską łyżeczkę ksantanu na 300 g.'],
  ['🍞 Chlebowa', '250 g gryczanej, 150 g ryżowej, 100 g skrobi ziemniaczanej, 25 g łusek babki płesznik.', 'Dodaj 7 g suszonych drożdży, 10 g soli i około 450 ml ciepłej wody.'],
  ['🥞 Naleśnikowa', '150 g ryżowej, 100 g gryczanej jasnej, 50 g skrobi ziemniaczanej.', 'Do tego 2 jajka, około 500 ml mleka lub wody i łyżka oleju.'],
  ['🍰 Do biszkoptu', '100 g skrobi ziemniaczanej, 50 g mąki ryżowej.', 'Na 5 jajek i 150 g cukru.'],
  ['🥧 Na kruche', '150 g ryżowej, 75 g kukurydzianej, 75 g migdałowej, ½ łyżeczki ksantanu.', 'Do tego 150 g zimnego masła, 70 g cukru i 1 jajko.'],
  ['🍗 Panierka', 'Pokruszone płatki kukurydziane (oznaczone) lub mąka ryżowa z mielonym siemieniem.', 'Smaż na osobnym oleju.']
];
WIW.swaps = [
  ['Bułka tarta', 'mielone płatki kukurydziane, bezglutenowa bułka tarta, mielone orzechy'],
  ['Kasza manna', 'drobna kaszka kukurydziana lub ryżowa'],
  ['Kuskus i bulgur', 'kasza jaglana, komosa ryżowa'],
  ['Pęczak i kasza jęczmienna', 'kasza gryczana, brązowy ryż'],
  ['Makaron pszenny', 'makaron ryżowy, kukurydziany, gryczany, z soczewicy'],
  ['Sos sojowy', 'tamari lub sos sojowy z oznaczeniem „bezglutenowy”'],
  ['Zasmażka', 'skrobia ziemniaczana z zimną wodą albo zmiksowane warzywa'],
  ['Piwo do ciasta', 'piwo bezglutenowe lub woda gazowana'],
  ['Płatki pszenne i musli', 'płatki gryczane, jaglane, ryżowe lub owsiane z oznaczeniem'],
  ['Słód i kawa zbożowa', 'cykoria, karob, kakao'],
  ['Tortilla pszenna', 'tortilla kukurydziana z oznaczeniem, liście sałaty']
];
WIW.flourSources = [
  ["America's Test Kitchen: problemy z wypiekami", 'https://www.americastestkitchen.com/articles/gluten-free-baked-goods-common-problems-solutions'],
  ['Beyond Celiac: mąki bezglutenowe', 'https://www.beyondceliac.org/gluten-free-diet/baking/intro-to-flour'],
  ['King Arthur Baking: wagi składników', 'https://www.kingarthurbaking.com/recipe/master-weight-chart.html'],
  ['Colorado State University: pieczenie bez glutenu', 'https://foodsmartcolorado.colostate.edu/recipes/cooking-and-baking/gluten-free-baking'],
  ['Iowa State University Extension: mąki alternatywne', 'https://blogs.extension.iastate.edu/answerline/tag/alternative-flours/'],
  ['go4taste: mąka kasztanowa', 'https://go4taste.pl/blog/maka-kasztanowa-jak-stosowac/'],
  ['go4taste: mąka z orzechów laskowych', 'https://go4taste.pl/blog/jak-stosowac-make-z-orzechow-laskowych/']
];

/* v0.18.0: więcej zastosowań, mieszanek i zamienników */
WIW.flourMore = [
  ['🍕 Pizza', 'Ryżowa ze skrobią z tapioki i babką płesznik.', 'Spód rozciągaj mokrymi dłońmi i podpiecz przed dodaniem składników.'],
  ['🧁 Muffinki', 'Ryżowa z migdałową i skrobią.', 'Mieszaj krótko. Zostaw ciasto na 15 minut przed pieczeniem.'],
  ['🍪 Ciastka', 'Ryżowa, gryczana lub owsiana z oznaczeniem.', 'Schłodzone ciasto mniej się rozlewa na blasze.'],
  ['🥯 Bułki', 'Gryczana, ryżowa, skrobia i babka płesznik.', 'Formuj mokrymi dłońmi i nie dosypuj dużo mąki.'],
  ['🧇 Gofry', 'Ryżowa ze skrobią ziemniaczaną i jajkiem.', 'Odrobina oleju w cieście pomaga w chrupkości.'],
  ['🌮 Tortille i placki', 'Kukurydziana z tapioką albo gryczana.', 'Zagniataj z gorącą wodą i wałkuj między papierem.'],
  ['🍮 Budyń i kisiel', 'Skrobia ziemniaczana lub kukurydziana.', 'Rozmieszaj w zimnym płynie przed wlaniem do gorącego.'],
  ['🥣 Zabielanie zupy', 'Skrobia albo zmiksowane ziemniaki i warzywa.', 'Śmietanę zahartuj gorącą zupą.']
];
WIW.mixesMore = [
  ['🍕 Na pizzę (1 duża)', '150 g ryżowej, 100 g skrobi z tapioki, 10 g łusek babki płesznik.', 'Do tego 5 g suszonych drożdży, 5 g soli, łyżka oliwy i około 220 ml ciepłej wody.'],
  ['🧁 Na muffinki (12 sztuk)', '150 g ryżowej, 60 g migdałowej, 40 g skrobi ziemniaczanej, 2 płaskie łyżeczki proszku do pieczenia.', 'Do tego 2 jajka, 100 g cukru, 80 ml oleju i 150 ml mleka.'],
  ['🥯 Na bułki (8 sztuk)', '200 g gryczanej jasnej, 150 g ryżowej, 100 g skrobi, 25 g łusek babki płesznik.', 'Do tego 7 g suszonych drożdży, 8 g soli i około 420 ml ciepłej wody.']
];
WIW.swapsMore = [
  ['Jajko w cieście', 'łyżka mielonego siemienia i 3 łyżki wody (odstaw na 10 minut), pół rozgniecionego banana albo mus jabłkowy'],
  ['Gluten (klej w cieście)', 'babka płesznik, guma ksantanowa, guma guar, zmielone siemię'],
  ['Zwykły proszek do pieczenia', 'proszek z oznaczeniem albo soda z sokiem z cytryny'],
  ['Makaron do rosołu', 'makaron ryżowy, kukurydziany, lane kluski na mące ryżowej'],
  ['Spód do ciasta', 'pokruszone bezglutenowe herbatniki, mielone orzechy z daktylami'],
  ['Gęstość w sosie', 'redukcja, zmiksowane warzywa, łyżka mielonego siemienia']
];
/* [kłopot, dlaczego, co zrobić] */
WIW.rescue = [
  ['Ciasto się kruszy i rozpada', 'Za mało spoiwa, czyli tego, co zastępuje gluten.', 'Dodaj około ½ łyżeczki ksantanu na szklankę mąki (jeśli mieszanka go nie ma), jedno jajko albo łyżkę oleju.'],
  ['Środek jest gliniasty, mokry', 'Najczęściej niedopieczone. Czasem za dużo skrobi lub płynu.', 'Piecz 5–10 minut dłużej, w razie potrzeby w trochę niższej temperaturze. Studź do końca przed krojeniem.'],
  ['Chleb opadł po wyjęciu', 'Za dużo wilgoci w środku.', 'Zostaw bochenek na kilka minut w wyłączonym piekarniku, żeby podsechł. Następnym razem daj trochę mniej wody.'],
  ['Ciasto wyszło suche', 'Za długo w piecu, za mało płynu albo za dużo mąki kokosowej.', 'Skróć pieczenie, dodaj trochę mleka, jogurtu lub oleju.'],
  ['Czuć piasek w zębach', 'Mąka ryżowa nie zdążyła wchłonąć płynu.', 'Odstaw ciasto na 15–20 minut przed pieczeniem albo użyj drobniej mielonej mąki.'],
  ['Spód jest blady i miękki', 'Za niska temperatura albo za mokre nadzienie.', 'Podpiecz sam spód, piecz niżej w piekarniku.'],
  ['Chleb jest zbity i niski', 'Za mało wody, za chłodno albo stare drożdże.', 'Ciasto ma być luźne. Wyrastaj w cieple i sprawdź datę drożdży.'],
  ['Wypiek czerstwieje następnego dnia', 'Tak mają wypieki bez glutenu.', 'Pokrój, zamroź w porcjach i podgrzewaj w tosterze lub piekarniku.']
];
WIW.cups = [['Gotowa mieszanka uniwersalna', 155], ['Mąka ryżowa', 160], ['Mąka gryczana', 130], ['Mąka kukurydziana', 140], ['Skrobia ziemniaczana', 180], ['Skrobia z tapioki', 120], ['Mąka migdałowa', 100], ['Mąka kokosowa', 120]];
WIW.storage = [
  'Przesyp mąkę do szczelnego słoja i opisz: co to i od kiedy. Trzymaj z dala od zwykłej mąki pszennej, najlepiej na wyższej półce.',
  'W szafce w szczelnym pojemniku: około 1–3 miesiące. W zamrażarce: do około 6 miesięcy.',
  'Mąki pełnoziarniste, orzechowe i mielone siemię szybko jełczeją. Trzymaj je w lodówce lub zamrażarce.',
  'Skrobie trzymane sucho i chłodno wytrzymują bardzo długo.',
  'Gotowe mieszanki przechowuj tak, jak każe producent na opakowaniu.',
  'Stęchły, gorzki lub „farbowy” zapach oznacza, że mąka nie nadaje się do użycia. Zawsze sprawdź też datę na paczce.'
];
/* [dział, [ciekawostki]] */
WIW.facts = [
  ['🌾 O mąkach i ziarnach', [
    'Gryka to wcale nie zboże. Należy do rdestowatych i jest krewną rabarbaru i szczawiu.',
    'Proso, z którego jest kasza jaglana, to jedna z najstarszych roślin uprawnych. Dobrze znosi suszę.',
    'Komosa ryżowa to krewna buraka i szpinaku. Gorzkawy smak daje naturalna otoczka, którą warto spłukać.',
    'Amarantus był ważnym pożywieniem Azteków.',
    'Ziarna teffu są maleńkie. W Etiopii piecze się z niego gąbczasty placek zwany indżera.',
    'Sorgo należy do najważniejszych zbóż świata, a u nas jest prawie nieznane.',
    'Orkisz brzmi „zdrowo i inaczej”, ale to rodzaj pszenicy i ma gluten.',
    'Mąkę kasztanową w górach Włoch nazywano chlebem biednych.',
    'Tapiokę robi się z korzenia manioku. Z niej są też kulki w herbacie bubble tea.',
    'Mąka kokosowa powstaje z miąższu kokosa po odciśnięciu mleczka lub oleju.'
  ]],
  ['🧪 O pieczeniu', [
    'Słowo „gluten” pochodzi z łaciny i oznacza klej.',
    'Gluten powstaje z dwóch białek, gliadyny i gluteniny, gdy mąkę pszenną miesza się z wodą.',
    'Ciasta bez glutenu zwykle nie trzeba długo wyrabiać, bo nie ma w nim czego rozwijać.',
    'Guma ksantanowa powstaje dzięki fermentacji z udziałem bakterii. Wystarcza jej bardzo mało.',
    'Babka płesznik to łuski nasion rośliny Plantago ovata. Z wodą tworzą żel.',
    'Makaroniki z migdałów od dawna robi się bez mąki pszennej.',
    'Beza i tort Pavlova mogą być całkiem bez mąki.',
    'Meksykańskie tortille kukurydziane moczy się w wodzie z wapnem, dzięki czemu witamina B3 jest lepiej przyswajana.'
  ]],
  ['🩺 O glutenie i celiakii', [
    'Celiakia dotyczy około 1 osoby na 100 i wiele z nich o tym nie wie.',
    'Nazwa pochodzi od greckiego słowa oznaczającego brzuch. Chorobę opisywano już w starożytności.',
    'W latach 40. holenderski lekarz Willem Dicke powiązał celiakię z pszenicą.',
    '16 maja to Międzynarodowy Dzień Celiakii.',
    'Napis „bezglutenowy” oznacza najwyżej 20 mg glutenu w kilogramie.',
    'Pył mączny długo unosi się w powietrzu i osiada na blatach. Dlatego wypieki bezglutenowe robi się osobno.',
    'Japoński makaron soba jest z gryki, ale często ma domieszkę pszenicy.',
    'Tradycyjny sos sojowy powstaje z soi i pszenicy.'
  ]]
];

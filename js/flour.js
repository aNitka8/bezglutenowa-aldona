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
  ['Colorado State University: pieczenie bez glutenu', 'https://foodsmartcolorado.colostate.edu/recipes/cooking-and-baking/gluten-free-baking'],
  ['Iowa State University Extension: mąki alternatywne', 'https://blogs.extension.iastate.edu/answerline/tag/alternative-flours/'],
  ['go4taste: mąka kasztanowa', 'https://go4taste.pl/blog/maka-kasztanowa-jak-stosowac/'],
  ['go4taste: mąka z orzechów laskowych', 'https://go4taste.pl/blog/jak-stosowac-make-z-orzechow-laskowych/']
];

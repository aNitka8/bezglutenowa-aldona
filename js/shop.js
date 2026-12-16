/* Zakupy: działy sklepu, podpowiedzi o glutenie i produkty do szybkiego dodania. */
window.WIW = window.WIW || {};
(function () {
  /* początki słów bez polskich znaków; kolejność = pierwszeństwo */
  var RULES = [
    ['🧂 Przyprawy, sosy, tłuszcze', 'sos|sosu|przypraw|sol |soli |pieprz|bulion|kostk|ocet|octu|olej|oliw|musztard|keczup|majonez|koncentrat|passat|cynamon|oregano|kurkum|curry|majeran|lisc laur|ziele'],
    ['🌾 Suche: mąki, kasze, pieczywo, bakalie', 'mak[aiu] |maki |maka |skrobi|kasz|ryz|platk|makaron|chleb|bulk|tortill|drozdz|proszek|proszku|soda|sody|cukier|cukru|miod|kakao|czekolad|orzech|migdal|siemi|siemien|pestk|sezam|slonecznik|rodzyn|daktyl|ciecierzyc|soczewic|fasol|groch|komos|babk|ksantan|wafl|zelatyn|kokosow|wiork'],
    ['🥛 Nabiał i jajka', 'jaj|mlek|mlecz|masl|smietan|jogurt|kefir|twar|ser |sera |sery |serek|serka|mozzarell|feta|fety |parmezan|maslank|mascarpone|ricott'],
    ['🥩 Mięso i ryby', 'kurczak|indyk|wolow|wieprz|schab|mies|kielbas|szynk|boczek|boczku|losos|dorsz|tunczyk|ryb|filet|piers|udk|udzik|sledz|krewet'],
    ['🥕 Warzywa i owoce', 'ziemniak|batat|marchew|marchw|cebul|czosn|pomidor|ogor|papryk|kapust|brokul|kalafior|cukini|dyni|burak|szpinak|salat|pieczark|grzyb|pietruszk|seler|por |pora |pory |jabl|banan|truskaw|malin|borow|owoc|cytryn|awokado|kukurydz|koper|kopru|szczypior|natk|bazyli|imbir|grusz|rzodkiew|warzyw|wisni|sliw|pomaran']
  ];
  var OTHER = '🛍️ Pozostałe';
  WIW.shopCats = [RULES[4][0], RULES[2][0], RULES[3][0], RULES[1][0], RULES[0][0], OTHER];
  function has(text, stems) { return new RegExp(' (' + stems + ')').test(' ' + WIW.plain(text) + ' '); }
  WIW.shopCat = function (t) { for (var i = 0; i < RULES.length; i++) if (has(t, RULES[i][1])) return RULES[i][0]; return OTHER; };
  /* uwaga przy produkcie: null albo {kind, text} */
  WIW.shopNote = function (t) {
    if (/bezglutenow|bez glutenu/i.test(t)) return null;
    if (has(t, 'pszen|zytni|zyto |jeczm|peczak|kuskus|bulgur|manna|orkisz|seitan')) return { kind: 'no', text: '⛔ zawiera gluten' };
    if (has(t, 'chleb|bulk|makaron|tortill|ciastk|herbatnik|piwo|piwa |sos sojow|sosu sojow')) return { kind: 'warn', text: '⚠️ wybierz wersję bezglutenową' };
    if (has(t, 'mak[aiu] |maka |maki |skrobi|kasz|platk|owies|owsian|proszek|proszku|bulion|kostk|przypraw|wedlin|szynk|kielbas|parowk|keczup|musztard|majonez|czekolad|sos ')) return { kind: 'warn', text: '⚠️ szukaj oznaczenia „bezglutenowy”' };
    return null;
  };
  WIW.shopQuick = [
    ['🥕 Warzywa i owoce', ['ziemniaki', 'marchew', 'cebula', 'czosnek', 'pomidory', 'ogórki', 'papryka', 'brokuł', 'sałata', 'pieczarki', 'jabłka', 'banany', 'cytryny']],
    ['🥛 Nabiał i jajka', ['jajka', 'mleko', 'masło', 'jogurt naturalny', 'śmietana', 'twaróg', 'ser żółty', 'mozzarella', 'kefir']],
    ['🥩 Mięso i ryby', ['pierś z kurczaka', 'mięso mielone', 'schab', 'łosoś', 'dorsz', 'tuńczyk w puszce', 'szynka bezglutenowa']],
    ['🌾 Suche i pieczywo', ['chleb bezglutenowy', 'bułki bezglutenowe', 'makaron bezglutenowy', 'mąka ryżowa bezglutenowa', 'mąka gryczana bezglutenowa', 'skrobia ziemniaczana', 'kasza gryczana bezglutenowa', 'kasza jaglana', 'ryż', 'płatki owsiane bezglutenowe', 'babka płesznik']],
    ['🧂 Przyprawy i inne', ['olej', 'oliwa', 'sól', 'pieprz', 'sos tamari bezglutenowy', 'passata pomidorowa', 'proszek do pieczenia bezglutenowy', 'cukier', 'miód', 'kawa', 'herbata']]
  ];
})();

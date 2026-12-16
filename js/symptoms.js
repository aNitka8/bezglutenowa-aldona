/* Niedobory witamin i minerałów: [nazwa, objawy, gdzie jest (bez glutenu), na co uważać] */
window.WIW = window.WIW || {};
WIW.symptoms = [
  ['Żelazo', 'zmęczenie, bladość, zadyszka, zawroty i ból głowy, zimne dłonie i stopy, wypadanie włosów, łamliwe paznokcie', 'czerwone mięso, podroby, jajka, soczewica, fasola, pestki dyni, kasza gryczana; łącz z witaminą C', 'Przed suplementem zrób badanie (morfologia, ferrytyna). Nadmiar żelaza szkodzi.'],
  ['Witamina B12', 'zmęczenie, osłabienie, mrowienie i drętwienie rąk i stóp, kłopoty z pamięcią i równowagą, obniżony nastrój, pieczenie języka', 'mięso, ryby, jajka, mleko i sery', 'Więcej uwagi przy diecie bez mięsa i nabiału, po 50. roku życia i przy chorobach jelit. Niedobór może trwale uszkodzić nerwy.'],
  ['Witamina D', 'bóle kości i mięśni, osłabienie mięśni, częstsze zmęczenie; często brak wyraźnych objawów', 'słońce, tłuste ryby, jajka, produkty wzbogacane', 'Jesienią i zimą zwykle potrzebny suplement. Nie przesadzaj z dawką.'],
  ['Wapń', 'długo brak objawów, potem słabsze kości i łatwiejsze złamania; przy dużym braku skurcze i mrowienie', 'mleko, jogurt, kefir, sery, sardynki z ośćmi, mak, sezam, jarmuż', 'O stanie kości mówi lekarz i badanie gęstości kości, sam poziom we krwi nie wystarcza.'],
  ['Magnez', 'brak apetytu, nudności, zmęczenie, osłabienie; przy większym braku skurcze, drętwienie, mrowienie, kołatanie serca', 'pestki dyni, migdały, kakao, kasza gryczana, strączki, zielone liście', 'Skurcze mają też inne przyczyny. Przy chorych nerkach suplement tylko z lekarzem.'],
  ['Potas', 'osłabienie mięśni, skurcze, zmęczenie, zaparcia, kołatanie serca', 'banany, ziemniaki, pomidory, suszone morele, fasola, awokado', 'Nie bierz tabletek z potasem na własną rękę, zwłaszcza przy chorych nerkach i lekach na serce.'],
  ['Cynk', 'częste infekcje, wolne gojenie ran, gorszy smak i węch, wypadanie włosów, zmiany skórne', 'mięso, pestki dyni, sery, jajka, strączki, kasza gryczana', 'Długie branie dużych dawek zaburza gospodarkę miedzią.'],
  ['Jod', 'powiększona tarczyca (wole), zmęczenie, uczucie zimna, przybieranie na wadze, ospałość', 'sól jodowana, ryby morskie, nabiał, jajka', 'Przy chorobach tarczycy suplement tylko po rozmowie z lekarzem.'],
  ['Selen', 'osłabienie mięśni, zmęczenie, słabsza odporność; niedobór jest rzadki', 'orzechy brazylijskie (1–2 sztuki wystarczą), ryby, jajka, mięso', 'Łatwo przesadzić: nadmiar psuje włosy i paznokcie.'],
  ['Omega-3', 'sucha skóra; objawy są niejasne i trudno po nich rozpoznać niedobór', 'łosoś, śledź, makrela, siemię lniane, chia, orzechy włoskie', 'Przy lekach rozrzedzających krew zapytaj lekarza o suplement.'],
  ['Kwas foliowy (B9)', 'zmęczenie, osłabienie, bladość, nadżerki w ustach, rozdrażnienie', 'zielone liście, strączki, brokuły, buraki, jajka', 'Ważny przed ciążą i w ciąży. Duże dawki mogą ukryć brak B12.'],
  ['Witamina A', 'gorsze widzenie o zmroku, suche oczy, sucha skóra, częstsze infekcje', 'wątróbka, jajka, marchew, dynia, bataty, jarmuż', 'Nadmiar witaminy A z suplementów jest groźny, szczególnie w ciąży.'],
  ['Witamina C', 'krwawiące dziąsła, łatwe siniaki, wolne gojenie, zmęczenie, bóle stawów', 'papryka, czarna porzeczka, natka, kiwi, truskawki, kiszona kapusta', 'Duże dawki mogą dawać biegunkę i sprzyjać kamieniom nerkowym.'],
  ['Witamina E', 'rzadki niedobór: osłabienie mięśni, drętwienie, kłopoty ze wzrokiem', 'migdały, pestki słonecznika, oleje roślinne', 'Duże dawki zwiększają ryzyko krwawień.'],
  ['Witamina K', 'łatwe siniaki, krwawienia z nosa i dziąseł', 'jarmuż, szpinak, sałata, brokuły', 'Przy lekach rozrzedzających krew (np. warfaryna) nie zmieniaj jej ilości bez lekarza.'],
  ['Witamina B1', 'zmęczenie, brak apetytu, drażliwość, mrowienie, osłabienie mięśni', 'wieprzowina, strączki, pestki słonecznika, brązowy ryż, kasza gryczana', 'Większe ryzyko przy częstym piciu alkoholu.'],
  ['Witamina B2', 'pękające kąciki ust, zaczerwieniony język, ból gardła, podrażnione oczy', 'mleko, jogurt, jajka, mięso, migdały, grzyby', 'Takie same objawy daje czasem brak żelaza lub innych witamin B.'],
  ['Witamina B3', 'zmiany skórne po słońcu, biegunka, zmęczenie, kłopoty z pamięcią; rzadkie', 'drób, ryby, orzeszki ziemne, grzyby, strączki', 'Duże dawki mogą szkodzić wątrobie.'],
  ['Witamina B6', 'pękające usta, stany zapalne skóry, obniżony nastrój, słabsza odporność', 'drób, ryby, banany, ziemniaki, ciecierzyca, pistacje', 'Za duże dawki uszkadzają nerwy (mrowienie, drętwienie).'],
  ['Biotyna (B7)', 'przerzedzone włosy, wysypka, łamliwe paznokcie; niedobór jest rzadki', 'jajka (gotowane), orzechy, nasiona, bataty, grzyby', 'Suplement potrafi zafałszować wyniki badań krwi. Powiedz o nim w laboratorium.'],
  ['Białko', 'słabsze mięśnie, częstsze infekcje, obrzęki, wolne gojenie, wypadanie włosów', 'mięso, ryby, jajka, nabiał, strączki, orzechy, komosa ryżowa', 'Przy słabym apetycie łatwo jeść go za mało.']
];
WIW.symptomCeliac = 'Przy celiakii, zwłaszcza świeżo rozpoznanej, częściej brakuje żelaza, wapnia, witaminy D, B12 i kwasu foliowego. Warto je regularnie badać.';
WIW.symptomLinks = [
  ['NIH: karty witamin i minerałów (po angielsku)', 'https://ods.od.nih.gov/factsheets/list-all/'],
  ['Narodowe Centrum Edukacji Żywieniowej', 'https://ncez.pzh.gov.pl/']
];

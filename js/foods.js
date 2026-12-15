/* Tabela produktów (na 100 g, wartości typowe, zaokrąglone) i gramatura składników przepisów.
   Kolumny: nazwa | kcal | białko | węglowodany | tłuszcz | cukry | błonnik | wit.C mg | wit.D µg | B12 µg | foliany µg | żelazo mg | wapń mg | magnez mg | typowa porcja g */
window.WIW = window.WIW || {};
WIW.nutrients = [ // nazwa, jednostka, dzienna wartość referencyjna dla dorosłego (UE 1169/2011; błonnik 25 g)
  ['Kalorie', 'kcal', 2000], ['Białko', 'g', 50], ['Węglowodany', 'g', 260], ['Tłuszcz', 'g', 70], ['w tym cukry', 'g', 90],
  ['Błonnik', 'g', 25], ['Witamina C', 'mg', 80], ['Witamina D', 'µg', 5], ['Witamina B12', 'µg', 2.5], ['Kwas foliowy', 'µg', 200],
  ['Żelazo', 'mg', 14], ['Wapń', 'mg', 800], ['Magnez', 'mg', 375]
];
WIW.foods = {};
`egg|Jajko|143|12.6|0.7|9.5|0.4|0|0|2|0.9|47|1.8|56|12|55
butter|Masło|717|0.9|0.1|81|0.1|0|0|1.5|0.17|3|0|24|2|10
milk|Mleko 2%|50|3.4|4.8|2|4.8|0|1|0|0.45|5|0|120|11|250
yogurt|Jogurt naturalny|61|3.5|4.7|3.3|4.7|0|0.5|0.1|0.4|7|0.1|121|12|150
greek|Jogurt grecki|97|9|4|5|4|0|0|0|0.75|5|0|100|11|150
quark|Twaróg|120|17|3.5|4|3.5|0|0|0.1|0.9|20|0.2|90|10|100
cream|Śmietanka 18%|195|2.7|3.6|19|3.6|0|0|0.3|0.3|4|0|100|10|30
cheese|Ser żółty|356|25|1.3|28|0.5|0|0|0.6|1.5|18|0.2|720|28|30
feta|Ser feta|264|14|4|21|4|0|0|0.4|1.7|32|0.7|490|19|50
mozza|Mozzarella|280|22|2.2|20|1|0|0|0.4|2.3|7|0.4|505|20|60
parm|Parmezan|392|36|3.2|26|0.8|0|0|0.5|1.2|7|0.8|1180|44|15
chicken|Udko z kurczaka (mięso)|180|18|0|12|0|0|0|0.1|0.4|8|0.9|11|22|150
poultry|Mięso drobiowe|150|21|0|7|0|0|0|0.1|0.4|8|0.9|12|25|120
mince|Mięso mielone|250|17|0|20|0|0|0|0.3|1.8|7|1.8|12|18|120
salmon|Łosoś|208|20|0|13|0|0|0|11|3.2|26|0.3|9|27|125
sausage|Kiełbasa bezglutenowa|300|14|2|26|1|0|0|0.4|1|3|1.1|12|16|80
rice|Ryż suchy|360|7|79|0.7|0.1|1.3|0|0|0|8|0.8|10|25|60
ricecake|Wafle ryżowe|387|8|82|2.8|0.9|4|0|0|0|21|1.5|11|130|10
ricenoodle|Makaron ryżowy|360|6|80|0.6|0|1.6|0|0|0|3|0.7|18|12|60
gfpasta|Makaron bezglutenowy|357|7|79|1.5|0.5|2|0|0|0|10|1|10|30|80
riceflour|Mąka ryżowa|366|6|80|1.4|0.1|2.4|0|0|0|4|0.4|10|35|30
riceflakes|Płatki ryżowe|360|7|79|0.8|0.1|1.3|0|0|0|8|0.8|10|25|30
buckflour|Mąka gryczana|335|12.6|71|3.1|2.6|10|0|0|0|54|4|41|251|30
buckwheat|Kasza gryczana sucha|343|13|72|3.4|0|10|0|0|0|30|2.2|18|231|60
buckstarter|Zakwas gryczany|35|1.2|7|0.3|0.5|1|0|0|0|10|0.4|6|20|100
millet|Kasza jaglana sucha|378|11|73|4.2|1.7|8.5|0|0|0|85|3|8|114|60
oats|Płatki owsiane bezglutenowe|379|13|67|6.5|1|10|0|0|0|32|4.3|52|138|40
potstarch|Mąka ziemniaczana|357|0.3|86|0.1|0|0|0|0|0|0|0.5|20|3|20
tapioca|Mąka z tapioki|358|0.2|89|0|3|0.9|0|0|0|4|1.6|20|1|20
potato|Ziemniaki|77|2|17|0.1|0.8|2.2|20|0|0|15|0.8|12|23|150
bread|Chleb bezglutenowy|250|4|47|5|4|5|0|0|0|20|1|40|25|40
popcorn|Kukurydza na popcorn (ziarno)|387|13|78|4.5|0.9|15|0|0|0|31|3.2|7|144|30
tortilla|Tortilla kukurydziana|218|5.7|45|2.9|0.9|6|0|0|0|5|1.2|81|72|30
carrot|Marchew|41|0.9|10|0.2|4.7|2.8|6|0|0|19|0.3|33|12|80
parsley|Pietruszka (korzeń)|55|2|12|0.6|3|4|17|0|0|67|0.8|50|27|60
celery|Seler|42|1.5|9|0.3|1.6|1.8|8|0|0|8|0.7|43|20|60
onion|Cebula|40|1.1|9|0.1|4.2|1.7|7|0|0|19|0.2|23|10|80
garlic|Czosnek|149|6.4|33|0.5|1|2.1|31|0|0|3|1.7|181|25|5
tomato|Pomidor|18|0.9|3.9|0.2|2.6|1.2|14|0|0|15|0.3|10|11|120
canned|Pomidory z puszki|24|1.2|4|0.3|3|1.4|10|0|0|10|0.6|30|11|200
cucumber|Ogórek|15|0.7|3.6|0.1|1.7|0.5|3|0|0|7|0.3|16|13|150
pickle|Ogórek kiszony|12|0.6|2|0.1|1|1|2|0|0|8|0.4|33|9|60
pepper|Papryka|31|1|6|0.3|4.2|2.1|128|0|0|46|0.4|7|12|150
zucchini|Cukinia|17|1.2|3.1|0.3|2.5|1|18|0|0|24|0.4|16|18|200
broccoli|Brokuł|34|2.8|7|0.4|1.7|2.6|89|0|0|63|0.7|47|21|150
spinach|Szpinak|23|2.9|3.6|0.4|0.4|2.2|28|0|0|194|2.7|99|79|50
cabbage|Kapusta|25|1.3|6|0.1|3.2|2.5|36|0|0|43|0.5|40|12|100
lettuce|Sałata|15|1.4|2.9|0.2|0.8|1.3|9|0|0|38|0.9|36|13|50
radish|Rzodkiewka|16|0.7|3.4|0.1|1.9|1.6|15|0|0|25|0.3|25|10|20
chives|Zielenina (szczypiorek, natka)|35|3|5|0.6|1.5|3|60|0|0|110|2|100|40|10
mushroom|Pieczarki|22|3.1|3.3|0.3|2|1|2|0.2|0.04|17|0.5|3|9|100
pumpkin|Dynia|26|1|6.5|0.1|2.8|0.5|9|0|0|16|0.8|21|12|200
olives|Oliwki|145|1|4|15|0|3.3|1|0|0|0|3.3|88|4|20
chickpea|Ciecierzyca (z puszki)|130|7|20|2.4|3|6|1|0|0|60|1.8|45|35|120
beans|Fasola (z puszki)|110|7|20|0.5|1|7|1|0|0|80|2|35|40|120
tahini|Tahini|595|17|21|54|0.5|9|0|0|0|98|9|426|95|15
oil|Olej / oliwa|884|0|0|100|0|0|0|0|0|0|0.1|0|0|10
coconutmilk|Mleczko kokosowe|197|2|3|21|2|0|1|0|0|14|3.3|18|46|100
coconutoil|Olej kokosowy|892|0|0|99|0|0|0|0|0|0|0|0|0|10
broth|Bulion|8|0.6|0.8|0.3|0.4|0|0|0|0|2|0.1|8|3|250
apple|Jabłko|52|0.3|14|0.2|10|2.4|5|0|0|3|0.1|6|5|180
banana|Banan|89|1.1|23|0.3|12|2.6|9|0|0|20|0.3|5|27|120
strawberry|Truskawki|32|0.7|7.7|0.3|4.9|2|59|0|0|24|0.4|16|13|150
raspberry|Maliny|52|1.2|12|0.7|4.4|6.5|26|0|0|21|0.7|25|22|100
blueberry|Borówki / jagody|57|0.7|14|0.3|10|2.4|10|0|0|6|0.3|6|6|100
orange|Pomarańcza|47|0.9|12|0.1|9|2.4|53|0|0|30|0.1|40|10|180
lemon|Sok z cytryny / limonki|22|0.4|7|0.2|2.5|0.3|39|0|0|20|0.1|6|6|20
avocado|Awokado|160|2|9|15|0.7|6.7|10|0|0|81|0.6|12|29|100
walnut|Orzechy włoskie|654|15|14|65|2.6|6.7|1|0|0|98|2.9|98|158|20
peanutbutter|Masło orzechowe|590|25|20|50|9|6|0|0|0|74|1.9|49|168|20
chia|Nasiona chia|486|17|42|31|0|34|1.6|0|0|49|7.7|631|335|15
flax|Siemię lniane|534|18|29|42|1.6|27|0.6|0|0|87|5.7|255|392|10
psyllium|Babka płesznik|200|2|85|0.5|0|78|0|0|0|0|1|200|30|10
sunflower|Słonecznik (pestki)|584|21|20|51|2.6|8.6|1|0|0|227|5.3|78|325|20
pumpkinseed|Pestki dyni|559|30|11|49|1.4|6|2|0|0|58|8.8|46|592|20
sesame|Sezam|573|18|23|50|0.3|12|0|0|0|97|14.6|975|351|10
cocoa|Kakao|228|20|58|14|1.8|33|0|0|0|32|14|128|499|10
chocolate|Czekolada gorzka bezglutenowa|546|7.8|46|31|35|10|0|0|0|12|8|56|146|20
sugar|Cukier|400|0|100|0|100|0|0|0|0|0|0|1|0|5
honey|Miód|304|0.3|82|0|82|0.2|0.5|0|0|2|0.4|6|2|12
maple|Syrop klonowy|260|0|67|0|60|0|0|0|0|0|0.1|102|21|20
juice|Sok owocowy 100%|45|0.4|11|0.1|9|0.2|30|0|0|20|0.2|11|10|250
gelatin|Żelatyna|335|86|0|0.1|0|0|0|0|0|0|1.1|55|22|5
yeast|Drożdże suche|325|40|41|7.6|0|27|0|0|0|2340|2.2|30|54|7
lentils|Soczewica czerwona sucha|350|24|60|1.5|2|11|1|0|0|200|7|40|60|50
beet|Burak|43|1.6|10|0.2|7|2.8|5|0|0|109|0.8|16|23|100
cauli|Kalafior|25|1.9|5|0.3|1.9|2|48|0|0|57|0.4|22|15|200
sauerkraut|Kapusta kiszona|19|0.9|4.3|0.1|1.8|2.9|15|0|0|24|1.5|30|13|100
corn|Kukurydza z puszki|80|3|16|1.2|4|2.4|4|0|0|40|0.5|3|20|80
peas|Groszek / kiełki|60|5|9|0.5|3|4|12|0|0|60|1.3|30|30|50
pear|Gruszka|57|0.4|15|0.1|10|3.1|4|0|0|7|0.2|9|7|170
kiwi|Kiwi|61|1.1|15|0.5|9|3|93|0|0|25|0.3|34|17|75
mango|Mango|60|0.8|15|0.4|14|1.6|36|0|0|43|0.2|11|10|200
almonds|Migdały|579|21|22|50|4.4|12.5|0|0|0|44|3.7|269|270|20
dates|Daktyle suszone|282|2.5|75|0.4|63|8|0.4|0|0|19|1|39|43|20
raisins|Rodzynki|300|3|79|0.5|59|3.7|2|0|0|5|1.9|50|32|20
coconut|Wiórki kokosowe|660|7|24|65|7|16|1|0|0|9|3.3|26|90|10
tuna|Tuńczyk z puszki|116|26|0|1|0|0|0|2|2.5|4|1.3|11|30|65
cod|Dorsz|82|18|0|0.7|0|0|1|1|1|7|0.4|16|32|150
quinoa|Komosa ryżowa sucha|368|14|64|6|3|7|0|0|0|184|4.6|47|197|50
cornflour|Mąka kukurydziana|361|7|77|3.9|0.6|7|0|0|0|25|3.5|6|127|30`.split('\n').forEach(function (line) {
  var p = line.split('|');
  WIW.foods[p[0]] = { name: p[1], v: p.slice(2, 15).map(Number), portion: Number(p[15]) };
});
/* gramy składników na CAŁY przepis */
WIW.grams = {
  s1: 'egg 220,butter 15,chives 15', s2: 'oats 40,milk 250,banana 120,walnut 15', s3: 'millet 90,milk 250,apple 180,honey 10',
  s4: 'egg 110,banana 240,buckflour 80,oil 5', s5: 'chia 36,milk 250,honey 12,raspberry 60', s6: 'egg 165,pepper 80,tomato 100,cheese 30,oil 5', s7: 'yogurt 250,banana 120,strawberry 150,honey 10',
  o1: 'chicken 600,potato 800,carrot 160,oil 25,garlic 10', o2: 'salmon 250,rice 90,broccoli 300,oil 10,lemon 20', o3: 'cabbage 1000,mince 500,buckwheat 180,onion 80,canned 400',
  o4: 'gfpasta 250,mince 300,canned 400,onion 80,garlic 10,oil 15', o5: 'chickpea 240,spinach 100,onion 80,garlic 10,coconutmilk 400,oil 10', o6: 'mince 500,egg 55,onion 80,riceflakes 30,riceflour 30,oil 30',
  o7: 'rice 190,mushroom 300,onion 80,broth 750,parm 50,butter 15', o8: 'potato 1000,egg 55,potstarch 70,riceflour 75', o9: 'tortilla 240,mince 400,beans 240,tomato 120,lettuce 100,yogurt 80',
  o10: 'sausage 250,pepper 300,zucchini 200,onion 80,canned 400,oil 10',
  z1: 'broth 1000,canned 400,carrot 160,rice 90,cream 100', z2: 'broth 1000,pickle 240,potato 450,carrot 80,parsley 60,cream 60', z3: 'pumpkin 800,onion 80,garlic 10,broth 500,coconutmilk 100,oil 10',
  z4: 'poultry 600,carrot 240,parsley 80,celery 100,onion 80,ricenoodle 150', z5: 'broccoli 500,potato 150,onion 80,garlic 5,broth 700,cream 100', z6: 'buckstarter 500,broth 700,sausage 250,egg 110,garlic 10,potato 450',
  p1: 'buckflour 390,riceflour 160,yeast 7,psyllium 20,oil 20', p2: 'sunflower 140,flax 80,pumpkinseed 70,sesame 70,psyllium 20,chia 25,oil 20', p3: 'riceflour 600,potstarch 250,tapioca 150',
  p4: 'riceflour 160,potstarch 80,egg 110,milk 250,oil 10', p5: 'riceflour 200,buckflour 100,yeast 7,psyllium 10,oil 20,canned 150,mozza 150', p6: 'riceflour 160,potstarch 80,egg 110,sugar 100,oil 70,yogurt 120,blueberry 130',
  d1: 'avocado 280,cocoa 21,maple 60,milk 45', d2: 'beans 240,egg 165,cocoa 45,maple 160,coconutoil 40,chocolate 30', d3: 'quark 1000,egg 275,sugar 150,potstarch 30,butter 100',
  d4: 'peanutbutter 260,sugar 100,egg 55', d5: 'juice 500,gelatin 9,strawberry 150,honey 15', d6: 'apple 720,walnut 40,honey 48',
  k1: 'tomato 240,cucumber 150,pepper 150,onion 40,feta 150,olives 40,oil 30', k2: 'chickpea 240,tahini 45,lemon 40,garlic 5,oil 30,carrot 160,cucumber 150',
  k3: 'carrot 240,apple 180,walnut 20,lemon 20,oil 12', k4: 'ricecake 30,quark 100,radish 50,chives 5', k5: 'popcorn 90,oil 12', k6: 'zucchini 400,egg 110,riceflour 50,cheese 50,oil 25'
};
/* wartości odżywcze przepisu na porcję: te same dane zasilają przepis i licznik */
WIW.perPortion = function (r) {
  var g = WIW.grams[r.id]; if (!g) return null;
  var sum = WIW.nutrients.map(function () { return 0; });
  g.split(',').forEach(function (x) {
    var p = x.split(' '), f = WIW.foods[p[0]], gr = Number(p[1]);
    f.v.forEach(function (v, i) { sum[i] += v * gr / 100; });
  });
  return sum.map(function (v) { return v / r.serv; });
};

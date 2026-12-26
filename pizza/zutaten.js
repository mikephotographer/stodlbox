// Hier stellst du den nächsten Pizzaabend ein.
const EVENT='2026-12-27';
const EVENT_TEXT=new Date(EVENT+'T12:00:00').toLocaleDateString('de-AT',{weekday:'long',day:'numeric',month:'long'});
// Zutaten: einfach Zeilen ergänzen oder löschen. [id, Name, Farbe, Anzahl Stücke]
const FIX=[['tomate','Tomatensauce','#c2260f',0],['fior','Fior di Latte','#fff6e0',0]];
const GROUPS=[
 ['Schinken und Käse',[['schinken','Schinken','#f0a09a',9],['prosciutto','Rohschinken','#c4545a',6],['kugeln','Mozzarellabällchen','#fffaf0',13],['parmesan','Parmesan','#f0cf7c',18]]],
 ['Gemüse',[['tomaten','Cherrytomaten','#e23a22',10],['mais','Mais','#f7c92b',40],['paprika','Paprika','#e8a412',12],['pfefferoni','Pfefferoni','#b9c93d',14]]],
 ['Obendrauf',[['basilikum','Basilikumblätter','#2c7a33',8],['oregano','Oregano','#6d7d35',90],['chili','Chiligewürz','#d2300f',70],['pinien','Pinienkerne','#ecd09a',28]]],
 ['Für den Rand',[['rand','Knoblauch-Olivenöl','#dfb52c',46]]]
];

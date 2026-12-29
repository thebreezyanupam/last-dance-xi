// Ratings are the game's own estimates. Line: name|nation|positions|overall|traits|club (blank club = retired)
const POOL_TXT=`Buffon|IT|GK|90|L
Casillas|ES|GK|89|C
Schmeichel|DK|GK|90|L
Yashin|RU|GK|92|
Čech|CZ|GK|87|
Van der Sar|NL|GK|87|M
Kahn|DE|GK|89|L
Júlio César|BR|GK|83|
Seaman|EN|GK|82|
Lehmann|DE|GK|82|H
Barthez|FR|GK|81|
Valdés|ES|GK|82|
Dida|BR|GK|81|
Chilavert|PY|GK|80|F
Given|IE|GK|78|
Howard|US|GK|77|E
Campos|MX|GK|76|S
Higuita|CO|GK|75|W
Dudek|PL|GK|75|C
James|EN|GK|74|
Gomes|BR|GK|72|
Robinson|EN|GK|72|
Foster|EN|GK|71|
Carroll|IE|GK|70|
Cafu|BR|RB|90|E
Lahm|DE|RB,LB,DM|90|M
Zanetti|AR|RB,CM|88|E
Carlos Alberto|BR|RB|90|L
Maicon|BR|RB|84|S
Thuram|FR|RB,CB|88|R
G. Neville|EN|RB|83|
Ivanović|RS|RB,CB|83|A
Srna|HR|RB|81|F
Sagnol|FR|RB|80|
Zabaleta|AR|RB|80|E
Salgado|ES|RB|79|H
Lichtsteiner|CH|RB|78|E
G. Johnson|EN|RB|75|
Arbeloa|ES|RB|75|
Finnan|IE|RB|74|
Bosingwa|PT|RB|74|S
Van der Wiel|NL|RB|73|
S. Kelly|IE|RB|72|
Hibbert|EN|RB|71|
Eboué|CI|RB,RW|71|S
Hutton|SC|RB|70|
Bardsley|SC|RB|69|
Maldini|IT|LB,CB|93|R
Roberto Carlos|BR|LB|89|FS
Facchetti|IT|LB|90|
Brehme|DE|LB|87|F
Ashley Cole|EN|LB|86|
Marcelo|BR|LB|86|W
Lizarazu|FR|LB|84|
Evra|FR|LB|84|L
Zambrotta|IT|LB,RB|84|
Abidal|FR|LB,CB|82|
Van Bronckhorst|NL|LB|80|
Riise|NO|LB|78|F
Baines|EN|LB|78|F
Heinze|AR|LB,CB|78|H
Kolarov|RS|LB|78|F
Grosso|IT|LB|77|C
Capdevila|ES|LB|77|
Clichy|FR|LB|76|S
Fábio Aurélio|BR|LB|73|F
José Enrique|ES|LB|73|
Assou-Ekotto|CM|LB|71|
Warnock|EN|LB|70|
Contento|DE|LB|69|
Konchesky|EN|LB|69|
Beckenbauer|DE|CB,DM|94|LM
Baresi|IT|CB|93|R
Nesta|IT|CB|90|R
Cannavaro|IT|CB|89|R
Desailly|FR|CB,DM|88|R
Koeman|NL|CB|88|F
Puyol|ES|CB,RB|87|L
Ferdinand|EN|CB|87|
Vidić|RS|CB|87|A
Terry|EN|CB|87|L
Stam|NL|CB|87|R
Hierro|ES|CB,DM|87|A
Kompany|BE|CB|86|L
Blanc|FR|CB|85|M
Chiellini|IT|CB|85|R
Piqué|ES|CB|85|A
T. Adams|EN|CB|84|L
Campbell|EN|CB|84|A
Lúcio|BR|CB|84|S
Pepe|PT|CB|84|H
Samuel|AR|CB|84|R
R. Carvalho|PT|CB|83|
Márquez|MX|CB,DM|82|M
Hyypiä|FI|CB|82|A
Carragher|EN|CB,RB|80|L
Mertesacker|DE|CB|79|A
Materazzi|IT|CB|79|AH
Agger|DK|CB|77|M
Škrtel|SK|CB|76|A
Lescott|EN|CB|75|
Huth|DE|CB|75|A
W. Morgan|JM|CB|74|L
Distin|FR|CB|73|
Silvestre|FR|CB,LB|72|
Upson|EN|CB|71|
Chygrynskyi|UA|CB|71|M
Djourou|CH|CB|70|
Boumsong|FR|CB|70|
Senderos|CH|CB|69|A
Bramble|EN|CB|69|A
Cygan|FR|CB|68|
Matthäus|DE|DM,CM|92|LE
Rijkaard|NL|DM,CB|90|R
Vieira|FR|DM,CM|89|R
Roy Keane|IE|DM,CM|88|LH
Busquets|ES|DM|87|M
Xabi Alonso|ES|DM,CM|87|M
Redondo|AR|DM|86|M
Makélélé|FR|DM|86|E
Davids|NL|DM,CM|86|E
Essien|GH|DM,CM|84|E
Mascherano|AR|DM,CB|84|
Deschamps|FR|DM|83|L
Dunga|BR|DM|82|L
Gattuso|IT|DM|82|EH
De Rossi|IT|DM|82|
Carrick|EN|DM,CM|81|M
Gilberto|BR|DM|81|
Van Bommel|NL|DM|80|H
Khedira|DE|DM,CM|79|
Barry|EN|DM,CM|78|
Hargreaves|EN|DM,RB|77|E
L. Diarra|FR|DM|77|
N. de Jong|NL|DM|76|H
Song|CM|DM|75|M
Flamini|FR|DM,RB|73|E
M. Sissoko|ML|DM|72|
Cattermole|EN|DM|69|H
Djemba-Djemba|CM|DM|68|
Xavi|ES|CM|91|M
Iniesta|ES|CM,AM|91|W
Pirlo|IT|CM,DM|89|MF
Kroos|DE|CM|89|M
Scholes|EN|CM|88|M
Gerrard|EN|CM,AM|88|C
Lampard|EN|CM,AM|87|E
Seedorf|NL|CM,AM|86|
Yaya Touré|CI|CM,DM|86|R
Ballack|DE|CM|86|A
Schweinsteiger|DE|CM,DM|85|
Effenberg|DE|CM|84|H
Fàbregas|ES|CM,AM|84|M
Deco|PT|CM,AM|84|W
Juninho P.|BR|CM|84|F
Rakitić|HR|CM|82|
Verón|AR|CM|82|M
Hamšík|SK|CM,AM|81|
Arteta|ES|CM|79|
Guti|ES|CM,AM|79|M
Fellaini|BE|CM,AM|77|A
Ramires|BR|CM,RW|77|E
Wilshere|EN|CM|76|V
A. Diaby|FR|CM|75|V
S. Parker|EN|CM,DM|75|E
C. Adam|SC|CM|72|F
Palacios|HN|CM|72|
Jenas|EN|CM|71|
Anderson|BR|CM|71|
Cleverley|EN|CM|71|
Nolan|EN|CM,AM|71|P
Bullard|EN|CM|70|F
Maradona|AR|AM,ST|96|W
Zidane|FR|AM,CM|94|CW
Cruyff|NL|AM,ST,LW|94|W
Platini|FR|AM|92|F
Zico|BR|AM|91|F
Kaká|BR|AM|89|S
R. Baggio|IT|AM,ST|89|W
M. Laudrup|DK|AM,LW|88|M
Sócrates|BR|AM,CM|87|M
Totti|IT|AM,ST|87|M
Riquelme|AR|AM|86|M
Hagi|RO|AM,RW|86|F
Rui Costa|PT|AM|84|M
Sneijder|NL|AM,CM|84|F
Özil|DE|AM|84|M
Gascoigne|EN|AM,CM|83|W
Okocha|NG|AM|81|W
Van der Vaart|NL|AM|80|
Rosický|CZ|AM,CM|79|V
Nasri|FR|AM,LW|79|
Arshavin|RU|AM,LW|78|C
Hleb|BY|AM,RW|76|W
Kranjčar|HR|AM,LW|74|
Michu|ES|AM,ST|73|P
S. Ireland|IE|AM,CM|72|
Best|NI|RW,LW|92|W
Garrincha|BR|RW|91|W
Figo|PT|RW,LW|90|W
Robben|NL|RW,LW|89|SV
Bale|WA|RW,LW|88|SC
Beckham|EN|RW,CM|87|FM
Finidi|NG|RW|80|S
Joaquín|ES|RW|79|
Nani|PT|RW,LW|80|
J. Navas|ES|RW,RB|79|E
Kuyt|NL|RW,ST|79|EC
Quaresma|PT|RW,LW|79|W
Walcott|EN|RW,ST|77|S
Lennon|EN|RW|74|S
Wright-Phillips|EN|RW|74|S
Bentley|EN|RW|71|F
Pennant|EN|RW|71|
Ronaldinho|BR|LW,AM|92|WF
Stoichkov|BG|LW,ST|89|H
Rivaldo|BR|LW,AM|89|F
Nedvěd|CZ|LW,CM|88|E
Ribéry|FR|LW|87|W
E. Hazard|BE|LW,AM|87|W
Pires|FR|LW,RW|85|
Overmars|NL|LW,RW|84|S
J. Barnes|EN|LW|83|W
Ginola|FR|LW|82|W
Ljungberg|SE|LW,RW|82|E
Park Ji-sung|KR|LW,CM|79|E
Kewell|AU|LW|79|V
Duff|IE|LW,RW|78|
Malouda|FR|LW|78|
M. Petrov|BG|LW|75|
Gervinho|CI|LW,RW|75|S
Babel|NL|LW,ST|74|S
Downing|EN|LW,RW|73|
Elia|NL|LW|72|S
N'Zogbia|FR|LW|71|
M. Jarvis|EN|LW|69|
Pelé|BR|ST,AM|96|PW
Ronaldo Nazário|BR|ST|94|SP
Di Stéfano|AR|ST,AM|94|E
Puskás|HU|ST,AM|93|P
Van Basten|NL|ST|92|P
Henry|FR|ST,LW|92|S
Eusébio|PT|ST|92|S
Gerd Müller|DE|ST|92|P
Romário|BR|ST|91|P
Shevchenko|UA|ST|89|C
Batistuta|AR|ST|88|P
Bergkamp|NL|ST,AM|88|W
Eto'o|CM|ST,RW|88|S
Raúl|ES|ST,AM|88|C
Weah|LR|ST|88|S
Agüero|AR|ST|88|C
Ibrahimović|SE|ST|88|A
Drogba|CI|ST|87|CA
Shearer|EN|ST|87|A
Rooney|EN|ST,AM|87|E
Van Nistelrooy|NL|ST|87|P
Del Piero|IT|ST,LW|87|F
Van Persie|NL|ST|86|F
Cantona|FR|ST,AM|86|H
Klinsmann|DE|ST|86|
David Villa|ES|ST,LW|86|P
Torres|ES|ST|85|S
Vieri|IT|ST|85|A
Trezeguet|FR|ST|84|P
F. Inzaghi|IT|ST|84|P
Crespo|AR|ST|84|P
Klose|DE|ST|84|A
Kluivert|NL|ST|83|
Owen|EN|ST|84|S
H. Larsson|SE|ST|83|P
Milito|AR|ST|82|C
Forlán|UY|ST|82|
Berbatov|BG|ST|82|W
Toni|IT|ST|81|A
Huntelaar|NL|ST|80|P
Solskjær|NO|ST|79|C
Adebayor|TG|ST|79|A
Kanu|NG|ST|78|W
Robbie Keane|IE|ST|78|
Grafite|BR|ST|77|
Defoe|EN|ST|77|P
Gilardino|IT|ST|77|
Crouch|EN|ST|76|A
P. Cissé|SN|ST|75|
Pavlyuchenko|RU|ST|74|
Heskey|EN|ST|73|A
Chamakh|MA|ST|72|A
Bendtner|DK|ST|71|
Jelavić|HR|ST|71|
Carlton Cole|EN|ST|70|
Altidore|US|ST|70|
Akinfenwa|EN|ST|68|A
Messi|AR|RW,AM|86|WFV|Inter Miami
C. Ronaldo|PT|ST|86|PV|Al-Nassr
Salah|EG|RW|84|V|Trabzonspor
Modrić|HR|CM,DM|83|MV|Milan
Lewandowski|PL|ST|84|PV|Chicago Fire
L. Suárez|UY|ST|78|PV|Inter Miami
Griezmann|FR|AM,ST|83||Orlando City
Son|KR|LW,ST|84|S|LAFC
T. Müller|DE|AM,ST|79||Vancouver
Reus|DE|AM,LW|77|V|LA Galaxy
Casemiro|BR|DM,CB|82|A|Inter Miami
De Paul|AR|CM|82|E|Inter Miami
Werner|DE|ST,LW|75|S|San Jose
Bouanga|GA|LW|79|S|LAFC
Dreyer|DK|RW|77||San Diego
Evander|BR|AM,CM|77||FC Cincinnati
Ream|US|CB|71||Charlotte
Lloris|FR|GK|78||LAFC
Bounou|MA|GK|85|C|Al-Hilal
E. Mendy|SN|GK|81||Al-Ahli
Casteels|BE|GK|81||Al-Qadsiah
Borjan|CA|GK|71||Al-Riyadh
Maignan|FR|GK|87||Milan
Vicario|IT|GK|83||Juventus
Koulibaly|SN|CB|82|A|Al-Hilal
Theo Hernández|FR|LB|84|S|Al-Hilal
R. Neves|PT|DM,CM|83|M|Al-Hilal
Martinelli|BR|LW|83|S|Al-Hilal
Watkins|EN|ST|83||Al-Hilal
Summerville|NL|LW|81|W|Al-Hilal
Mané|SN|LW,RW|80||Al-Nassr
Coman|FR|RW,LW|81|S|Al-Nassr
João Félix|PT|AM,ST|82|W|Al-Nassr
Simakan|FR|CB,RB|80|S|Al-Nassr
Demiral|TR|CB|79|A|Al-Ahli
Ibañez|SA|CB|79||Al-Ahli
Toney|EN|ST|81|A|Al-Ahli
Trincão|PT|RW,AM|82|W|Al-Ahli
D. Núñez|UY|ST|79|S|Al-Diriyah
I. Gueye|SN|DM|77|E|Al-Diriyah
Retegui|IT|ST|82|P|Al-Qadsiah
Reijnders|NL|CM|84|E|Al-Qadsiah
Weigl|DE|DM|77|M|Al-Qadsiah
Nacho|ES|CB,LB|77|L|Al-Qadsiah
Wijnaldum|NL|CM|77||Al-Ittihad
En-Nesyri|MA|ST|79|A|Al-Ittihad
Danilo Pereira|PT|DM,CB|75|A|Al-Ittihad
Carrasco|BE|LW|79||Al-Shabab
Partey|GH|DM|79||Al-Shabab
Brownhill|EN|CM|75|E|Al-Shabab
Lacazette|FR|ST|76||Neom
Benrahma|DZ|LW,RW|75|W|Neom
Batshuayi|BE|ST|74||Abha
Fekir|FR|AM,RW|76||Abha
J. King|NO|ST|71||Al-Khaleej
Trézéguet|EG|RW,LW|73||Al-Riyadh
Palmer|EN|AM,RW|86|C|Chelsea
Caicedo|EC|DM|87|E|Chelsea
R. James|EN|RB,DM|84|V|Chelsea
João Pedro|BR|ST,AM|84||Chelsea
Estêvão|BR|RW|84|W|Chelsea
Colwill|EN|CB|81||Chelsea
Yıldız|TR|LW,AM|86|W|Juventus
Bremer|BR|CB|85|R|Juventus
Kalulu|FR|RB,CB|82||Juventus
Cambiaso|IT|LB,RB|82||Juventus
McKennie|US|CM,RW|80|E|Juventus
Woltemade|DE|ST|81||Juventus
Rabiot|FR|CM|84||Milan
Pulisic|US|RW,LW|84||Milan
Pavlović|RS|CB|83|A|Milan
Tomori|EN|CB|81|S|Milan
Estupiñán|EC|LB|78|S|Milan
Loftus-Cheek|EN|CM,AM|78|A|Milan
Vlahović|RS|ST|80||Beşiktaş`;
const TRAITS={L:['Leader','Lifts the whole team a little'],C:['Clutch','Better after 75 minutes'],M:['Maestro','Better passing'],F:['Set pieces','Dangerous free kicks and corners'],S:['Speedster','Extra pace'],W:['Wizard','Better dribbling'],R:['Rock','Stronger defending'],A:['Aerial','Wins headers'],E:['Engine','Tires slowly'],P:['Poacher','Sharper in the box'],H:['Hothead','More fouls and cards'],V:['Old legs','Tires quickly']};
const NAT={IT:['#1b62c4','#fff'],ES:['#d3172b','#ffd31a'],DK:['#d11f35','#fff'],RU:['#c92a2a','#fff'],CZ:['#cf2030','#fff'],NL:['#ff7a1a','#fff'],DE:['#fff','#111'],BR:['#ffd91a','#0a8a43'],EN:['#fff','#17305f'],FR:['#1d3aa8','#fff'],PY:['#d92b3a','#fff'],IE:['#0f9a58','#fff'],US:['#fff','#b3202f'],MX:['#0a7a46','#fff'],CO:['#ffd21f','#17305f'],PL:['#fff','#d6213a'],AR:['#7cc4ee','#fff'],RS:['#c0212f','#fff'],HR:['#e0283a','#fff'],CH:['#dd2033','#fff'],PT:['#b8142b','#0a7a3f'],CI:['#ff8a1f','#fff'],SC:['#1b2c5c','#fff'],NO:['#cf2434','#fff'],CM:['#0d8a4a','#ffd31a'],BE:['#d6202f','#111'],FI:['#fff','#1f56b0'],SK:['#2358b8','#fff'],JM:['#ffd21f','#111'],UA:['#ffd91a','#1f62c9'],GH:['#fff','#111'],ML:['#ffd21f','#0a8a43'],HN:['#fff','#2a6fc9'],RO:['#ffd21f','#c9202f'],NG:['#0b9150','#fff'],BY:['#c42a35','#fff'],NI:['#0f8a4c','#fff'],WA:['#cf2030','#fff'],BG:['#fff','#0c8a4c'],KR:['#e0243c','#fff'],AU:['#ffc51f','#0a6b3d'],SE:['#ffd21f','#1c58ad'],HU:['#cf2434','#fff'],LR:['#d02336','#fff'],UY:['#73bdea','#111'],TG:['#ffd21f','#0a8a43'],SN:['#fff','#0a8a43'],MA:['#c62233','#0a7a3f'],EG:['#d3202f','#fff'],GA:['#ffd21f','#2166c0'],CA:['#d3202f','#fff'],TR:['#d9202f','#fff'],SA:['#0a8a4c','#fff'],DZ:['#fff','#0a8a43'],EC:['#ffd91a','#1c4fae']};
// name|cost|favoured formation|blurb|mods
const MANAGERS=[
['Alex Ferguson',14,'4-4-2','Late winners: a big lift after 75 minutes',{fergie:1,all:1}],
['Jürgen Klopp',12,'4-3-3','Wins the ball high, but legs go sooner',{def:3,pac:3,drain:1.12}],
['Johan Cruyff',12,'3-4-3','Beautiful passing, open at the back',{pas:5,sho:2,def:-3}],
['Arrigo Sacchi',11,'4-4-2','An organised block that is hard to split',{def:5}],
['Carlo Ancelotti',11,'4-3-3','Calm hands: everyone plays a little better',{all:2}],
['Jupp Heynckes',11,'4-2-3-1','Balanced and ruthless',{sho:3,def:2}],
['Arsène Wenger',9,'4-4-2','Passing first, defending later',{pas:4,dri:2,def:-1}],
['Fabio Capello',9,'4-4-2','Wins ugly',{def:4,phy:2,dri:-1}],
['Brian Clough',9,'4-4-2','Bargains rated 75 or lower gain 5',{clough:5}],
['Vicente del Bosque',8,'4-3-3','Keeps the ball all night',{pas:4}],
['Helenio Herrera',8,'5-3-2','Locked door: great defence, little attack',{def:7,gk:2,sho:-3}],
['Bill Shankly',7,'4-3-3','Big team spirit',{all:1,phy:2}],
['Marcelo Bielsa',7,'3-4-3','All-out running, then exhaustion',{pac:4,def:2,sho:2,drain:1.3}],
['Giovanni Trapattoni',6,'3-5-2','Protects a lead',{def:4,sho:-2}],
['Guus Hiddink',5,'4-3-3','Super fit: players tire far slower',{drain:.72}],
['Zdeněk Zeman',4,'4-3-3','Goals at both ends',{sho:6,pac:3,def:-6}],
['Claudio Ranieri',4,'4-4-2','Underdog magic against stronger teams',{under:4}],
['Kevin Keegan',3,'4-4-2','You score four, we score five',{sho:5,def:-5}],
['Neil Warnock',2,'4-4-2','Strong tackles, plain football',{phy:5,def:2,pas:-4}],
['Harry Redknapp',2,'4-4-2','Wheeler-dealer: 3 extra rerolls',{reroll:3}],
['Sam Allardyce',2,'5-3-2','Set-piece threat, long balls',{air:8,def:2,pas:-4}],
['Roy Hodgson',2,'4-4-2','Two banks of four',{def:3,sho:-1}]
].map((m,i)=>({id:i,name:m[0],cost:m[1],form:m[2],blurb:m[3],mods:m[4]}));
const F=s=>s.trim().split(' ').map(q=>{const[a,x,y]=q.split(',');return[a,+x,+y]});
const FORMS={
'4-3-3':F('GK,.04,.5 RB,.3,.87 CB,.23,.64 CB,.23,.36 LB,.3,.13 CM,.52,.72 DM,.42,.5 CM,.52,.28 RW,.76,.85 ST,.84,.5 LW,.76,.15'),
'4-2-3-1':F('GK,.04,.5 RB,.3,.87 CB,.23,.64 CB,.23,.36 LB,.3,.13 DM,.43,.64 CM,.45,.36 RW,.68,.85 AM,.65,.5 LW,.68,.15 ST,.84,.5'),
'4-4-2':F('GK,.04,.5 RB,.3,.87 CB,.23,.64 CB,.23,.36 LB,.3,.13 RW,.58,.87 CM,.47,.62 CM,.47,.38 LW,.58,.13 ST,.8,.62 ST,.8,.38'),
'4-1-2-1-2':F('GK,.04,.5 RB,.31,.88 CB,.23,.64 CB,.23,.36 LB,.31,.12 DM,.39,.5 CM,.52,.72 CM,.52,.28 AM,.65,.5 ST,.82,.63 ST,.82,.37'),
'3-5-2':F('GK,.04,.5 CB,.23,.74 CB,.21,.5 CB,.23,.26 RB,.5,.91 CM,.52,.67 DM,.41,.5 CM,.52,.33 LB,.5,.09 ST,.82,.62 ST,.82,.38'),
'3-4-3':F('GK,.04,.5 CB,.23,.74 CB,.21,.5 CB,.23,.26 RB,.5,.91 CM,.46,.62 CM,.46,.38 LB,.5,.09 RW,.76,.8 ST,.84,.5 LW,.76,.2'),
'5-3-2':F('GK,.04,.5 RB,.33,.91 CB,.22,.72 CB,.2,.5 CB,.22,.28 LB,.33,.09 CM,.5,.72 DM,.42,.5 CM,.5,.28 ST,.8,.61 ST,.8,.39')};
// name|colour|number colour|formation|tactics (mentality press tempo width line passing)|tier|coach|XI in formation order
const CLUBS_TXT=`Real Madrid|#ffffff|#1c2340|4-2-3-1|311111|A|José Mourinho|Courtois 89,Valverde 88,Konaté 85,Huijsen 85,Cucurella 85,Tchouaméni 86,Camavinga 84,Güler 86,Bellingham 89,Vinícius Jr 89,Mbappé 92
Paris SG|#15305e|#ffffff|4-3-3|322120|A|Luis Enrique|Safonov 84,Hakimi 89,Zabarnyi 84,Pacho 88,N. Mendes 90,J. Neves 88,Vitinha 91,Zaïre-Emery 86,Doué 87,Dembélé 90,Kvaratskhelia 90
Barcelona|#a3143c|#ffffff|4-2-3-1|322220|A|Hansi Flick|J. García 88,Koundé 85,Cubarsí 86,E. García 84,G. Martín 81,Rodri 88,Pedri 91,Yamal 92,Fermín 86,Raphinha 89,Gordon 84
Liverpool|#c8102e|#ffffff|4-2-3-1|322111|A|Andoni Iraola|Alisson 88,Araujo 83,Jacquet 82,Van Dijk 86,Kerkez 82,Mac Allister 85,Szoboszlai 87,Barcola 85,Wirtz 87,Ngumoha 81,Isak 87
Arsenal|#e0232e|#ffffff|4-3-3|221110|A|Mikel Arteta|Raya 88,Timber 87,Konsa 84,Gabriel 90,Calafiori 85,Ødegaard 87,Rice 90,Guimarães 87,Saka 88,Gyökeres 85,Eze 85
Man City|#7fc4ee|#14284b|4-2-3-1|321120|A|Enzo Maresca|Donnarumma 89,M. Nunes 83,Guéhi 87,Gvardiol 86,O'Reilly 86,Anderson 86,Bouaddi 82,Semenyo 85,Fernández 86,Doku 88,Haaland 92
Bayern|#d8142f|#ffffff|4-2-3-1|322120|A|Vincent Kompany|Neuer 84,Stanišić 83,Upamecano 88,Tah 86,Brown 83,Kimmich 89,Pavlović 86,Olise 91,Musiala 88,L. Díaz 88,Kane 92
Inter|#1668c7|#ffffff|3-5-2|211111|A|Cristian Chivu|J. Martínez 82,Bisseck 83,Akanji 85,Bastoni 88,Diouf 80,Barella 86,Çalhanoğlu 86,Zieliński 83,Dimarco 87,L. Martínez 88,Thuram 86
Dortmund|#1b1b1b|#ffe11a|3-4-3|212111|B|Niko Kovač|Kobel 87,Gadou 78,Mane 78,Schlotterbeck 87,Ryerson 82,Nmecha 84,Veerman 80,Bensebaini 81,Nwaneri 79,Guirassy 86,Chukwuemeka 79
Atlético|#d3243a|#ffffff|4-4-2|110101|B|Diego Simeone|Oblak 87,Llorente 84,Le Normand 82,Hancko 83,Grimaldo 84,G. Simeone 82,Barrios 84,Koke 81,Baena 83,Álvarez 88,Lookman 84
Aston Villa|#7a1f45|#a9d8f5|4-2-3-1|211121|B|Unai Emery|Suzuki 80,Cash 81,Lindelöf 78,P. Torres 82,Maatsen 80,Kamara 84,Goretzka 81,McGinn 82,Manzambi 81,Mbaye 77,Jackson 80
Man United|#c9141f|#ffffff|4-2-3-1|312111|B|Mauricio Pochettino|Lammens 83,Mazraoui 80,De Ligt 83,Maguire 80,Shaw 80,A. Santos 80,Mount 79,Mbeumo 85,B. Fernandes 88,Cunha 84,Šeško 81
Napoli|#2aa3e0|#ffffff|4-3-3|110101|B|Massimiliano Allegri|Milinković-Savić 82,Di Lorenzo 82,Rrahmani 82,Beukema 81,Spinazzola 80,McTominay 86,Gilmour 79,De Bruyne 83,Politano 81,Højlund 83,Lang 80
Como|#1f4fc0|#ffffff|4-2-3-1|321120|B|Cesc Fàbregas|Butez 80,Couto 79,Ramón 81,Kempf 77,Valle 78,Perrone 80,Da Cunha 80,Diao 79,N. Paz 86,Baturina 81,Douvikas 80
Sporting|#0a7a46|#ffffff|4-2-3-1|211111|B|Paulo Fonseca|R. Silva 79,Fresneda 78,G. Inácio 82,Ba 75,Araújo 80,Andersen 75,Altimira 78,L. Guilherme 77,Zalazar 80,Doumbia 76,Suárez 83
Real Betis|#0f9a50|#ffffff|4-2-3-1|211210|B|Manuel Pellegrini|Vallés 79,Rubial 76,D. Llorente 78,Natan 80,F. García 79,Bernal 80,Ceballos 80,Antony 82,Isco 81,Ezzalzouli 82,Parrott 78
Galatasaray|#e8611c|#5c0f16|4-2-3-1|312111|B|Okan Buruk|Çakır 81,Singo 80,Sánchez 80,Bardakcı 78,Jakobs 76,Torreira 81,Lemina 78,Akgün 79,Batrakov 78,Leão 84,Osimhen 87
Roma|#8e1f2f|#ffc02e|3-4-3|221111|B|Gian Piero Gasperini|Svilar 86,Balerdi 80,N'Dicka 83,Hermoso 80,Lulli 75,Koné 84,Cristante 80,Molina 78,Soulé 83,Malen 82,R. Mora 79
PSV|#e02a2f|#ffffff|4-3-3|321120|C|Peter Bosz|Kovář 77,Dest 79,Geertruida 78,Obispo 76,Gasiorowski 74,Til 78,Sano 77,Wanner 78,Van Bommel 74,Pepi 79,Perišić 78
Club Brugge|#1f5fbf|#ffffff|4-2-3-1|211111|C|Ivan Leko|Sommer 80,Sabbe 75,Lee 75,Mechele 77,Seys 77,Potts 74,Tsawa 73,Forbs 77,Vanaken 80,Lemaréchal 74,Tresoldi 76
Bodø/Glimt|#e9d21c|#111111|4-3-3|312120|C|Kjetil Knutsen|Haikin 77,Sjøvold 73,Bjørtuft 74,Aleesami 72,Bjørkan 76,Auklend 73,Berg 80,Brunstad Fet 76,Blomberg 75,Helmersen 74,Hauge 79
Slavia Praha|#d42336|#ffffff|3-5-2|222111|C|Jindřich Trpišovský|Markovič 73,Holeš 74,Zima 75,N'Guessan 71,Vlček 73,Nowak 72,Sadílek 74,Provod 78,Jurásek 75,Ayaosi 70,Chytil 75
AEK Athens|#f2c71a|#111111|4-4-2|111101|C|Marko Nikolić|Strakosha 75,Rota 73,Moukoudi 75,Relvas 73,Pilios 71,Majer 78,Vitális 71,Marin 75,Kutesa 73,Gaćinović 74,Jović 77
LASK|#1c1c1c|#ffffff|3-4-3|122012|C|Dietmar Kühbauer|Schützenauer 71,Mbuyamba 71,Tornich 69,Freckleton 69,Jørgensen 70,Horvath 72,Bogarde 71,Dibango 69,Usor 72,Adeniran 72,Ljubičić 72
Viking|#14233f|#ffffff|4-3-3|211111|C|Aarsheim and Jensen|Østbø 69,Heggheim 70,Stensness 69,Daland 70,Haugen 70,Bjørdal 69,Askildsen 71,Moi 68,Christiansen 69,Botheim 72,Tripić 73
Sabah|#2384c6|#ffffff|4-2-3-1|100002|C|Valdas Dambrauskas|Pokatilov 69,Zedadka 70,Solvet 70,E. Almeida 69,Puchacz 73,Rakhmonaliev 68,Lepinjica 70,Severina 70,Simić 72,Nwachukwu 68,Mickels 71
Slovan|#5fb4e6|#10253f|4-3-3|100001|C|Yaya Touré|Popović 68,Matsuoka 68,Bajrić 69,Marković 69,S. Cruz 69,Gajdoš 67,Pokorný 68,Ibrahim 69,Camara 69,Šporar 73,Marcelli 72`;
// Roles by position: key, name, what he does, traits it suits, effects. The first is the default.
// x: metres further up in attack, d: when defending, w: width, run: forward runs, ask: how often he is picked out,
// sh: shoots, car: dribbles, cr: crosses, lg: long passes, pr: metres of extra pressing reach, st: stamina use
const WINGB=[['fb','Full-back','Defends first, joins in when safe','',{}],['wb','Wing-back','Bombs forward and crosses, tires sooner','ES',{x:6,run:1.4,w:1.06,cr:1.5,st:1.3,d:6}],['iv','Inverted','Steps into midfield to help pass','M',{x:5,w:.5,ask:1.12}],['sb','Stay back','Never leaves his post','R',{x:-9,d:-2,run:0,st:.85}]],
WINGS=[['wg','Winger','Hugs the line and crosses','S',{w:1.08,cr:1.5,car:1.06}],['if','Inside forward','Cuts in to shoot','WCP',{w:.62,x:3,sh:.14,cr:.4,run:1.4}],['wp','Wide playmaker','Drifts inside to create','M',{w:.7,x:-4,ask:1.15,cr:.7,run:.6}],['ww','Hard worker','Tracks back and presses','E',{d:-6,x:-2,pr:3,st:1.12}]];
const ROLES={GK:[['gk','Goalkeeper','Stays on his line','',{}],['sk','Sweeper keeper','Comes out to help pass','M',{x:7,ask:1.1}]],RB:WINGB,LB:WINGB,
CB:[['cb','Defender','Holds the line','',{}],['bp','Ball player','Starts moves with longer passes','M',{x:2,lg:.2,ask:1.08}],['sp','Stopper','Steps out to win it early','RAH',{d:3,pr:3.5}]],
DM:[['dm','Midfielder','Balanced','',{}],['an','Anchor','Shields the defence','R',{x:-8,d:-3,run:0,st:.88}],['dp','Deep playmaker','Everything goes through him','M',{x:-2,ask:1.13,lg:.1,run:.4}],['bw','Ball winner','Hunts the ball','ERH',{pr:4,d:2,st:1.15}]],
CM:[['cm','Midfielder','Balanced','',{}],['pm','Playmaker','Everything goes through him','M',{x:1,ask:1.13,run:.8}],['bb','Box to box','Up and down all night, tires sooner','E',{x:4,d:-2,run:1.7,st:1.2}],['bw','Ball winner','Hunts the ball','RH',{pr:4,x:-3,st:1.12}],['rn','Late runner','Arrives in the box to shoot','CP',{x:6,run:2.4,sh:.12,d:1}]],
AM:[['am','Number 10','Balanced','',{}],['cr','Creator','Drops in and feeds the runners','M',{x:-4,ask:1.24,run:.5}],['ss','Second striker','Plays off the forward, looks to shoot','PCA',{x:7,run:1.9,sh:.14}],['ro','Free role','Dribbles and goes where he likes','W',{ask:1.1,car:1.14,sh:.05}]],
RW:WINGS,LW:WINGS,
ST:[['st','Striker','Balanced','',{}],['po','Poacher','Lives on the last defender','PS',{x:4,run:1.9,sh:.16,ask:.94,w:.8}],['tm','Target man','Holds it up and wins headers','A',{x:1,run:.5,ask:1.12,air:9}],['f9','False nine','Drops deep to create','MW',{x:-3,ask:1.1,run:1.3,car:1.08,sh:.1}],['pf','Pressing forward','Chases defenders down','E',{pr:4,d:4,st:1.15}]]};
const roleOf=(pos,k)=>{const r=ROLES[pos]||ROLES.CM;return r.find(q=>q[0]===k)||r[0]};
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.codePointAt(0))>>>0;return h};
const TPL={GK:[-30,-55,-14,-30,-40,-6],CB:[-8,-34,-10,-15,2,3],RB:[2,-20,-4,-4,-2,-3],LB:[2,-20,-4,-4,-2,-3],DM:[-9,-15,0,-5,1,1],CM:[-7,-8,2,0,-10,-4],AM:[-4,-2,3,3,-28,-14],RW:[4,-3,-3,3,-30,-14],LW:[4,-3,-3,3,-30,-14],ST:[0,3,-10,-1,-40,-3]};
const KEYS=['pac','sho','pas','dri','def','phy'];
function attrs(name,pos,o,tr=''){const h=hash(name),a={};KEYS.forEach((k,i)=>a[k]=o+TPL[pos][i]+((h>>(i*4))%7)-3);a.gk=pos=='GK'?o:20;
 if(tr.includes('S'))a.pac+=7;if(tr.includes('W'))a.dri+=5;if(tr.includes('M'))a.pas+=5;if(tr.includes('R')){a.def+=3;a.phy+=4}if(tr.includes('A'))a.phy+=6;if(tr.includes('P'))a.sho+=3;if(tr.includes('V'))a.pac-=9;
 for(const k in a)a[k]=Math.max(15,Math.min(99,Math.round(a[k])));return a}
const POOL=POOL_TXT.split('\n').map((l,i)=>{const[n,nat,p,o,t,c]=l.split('|');const pos=p.split(',');return{id:i,name:n,nat,pos,o:+o,tr:t||'',club:c||'',cost:Math.max(2,Math.round(2*Math.exp((o-70)*.125))),a:attrs(n,pos[0],+o,t)}});
const CLUBS=CLUBS_TXT.split('\n').map((l,i)=>{const[n,c,ink,form,t,tier,coach,xi]=l.split('|');const f=FORMS[form];
 const ps=xi.split(',').map((q,j)=>{const m=q.trim().match(/^(.*) (\d+)$/);return{name:m[1],o:+m[2],pos:[f[j][0]],tr:'',a:attrs(m[1],f[j][0],+m[2])}});
 return{id:i,name:n,c,ink,form,tac:{form,ment:+t[0],press:+t[1],tempo:+t[2],width:+t[3],line:+t[4],pass:+t[5]},tier,coach,ps,o:Math.round(ps.reduce((s,p)=>s+p.o,0)/11)}});
// Extra pools. set: r retired, a active outside the Champions League, i icon versions, c Champions League clubs, p prime teams
POOL.forEach(p=>p.set=p.club?'a':'r');
const addP=(name,nat,pos,o,tr,club,set,x={})=>{POOL.push({id:POOL.length,name,nat,pos,o,tr,club,set,cost:Math.max(2,Math.round(2*Math.exp((o-70)*.125))),a:attrs(name,pos[0],o,tr),...x});return POOL.length-1};
addP('Messi','AR',['RW','AM','ST'],98,'WFM','Icon','i');addP('C. Ronaldo','PT',['LW','ST','RW'],98,'PSA','Icon','i');
const STAR={'Mbappé':'SP','Vinícius Jr':'SW','Bellingham':'CE','Valverde':'E','Courtois':'','Hakimi':'SE','N. Mendes':'S','Vitinha':'M','Dembélé':'W','Kvaratskhelia':'W','Yamal':'W','Pedri':'M','Raphinha':'EF','Rodri':'M','Van Dijk':'RL','Szoboszlai':'EF','Wirtz':'W','Isak':'P','Gabriel':'A','Rice':'EF','Ødegaard':'ML','Saka':'C','Gyökeres':'P','Haaland':'PA','Doku':'SW','Donnarumma':'C','Kane':'PM','Olise':'W','Musiala':'W','Kimmich':'MF','L. Díaz':'E','Upamecano':'R','Bastoni':'M','Dimarco':'F','Çalhanoğlu':'MF','Barella':'E','L. Martínez':'PL','B. Fernandes':'FM','De Bruyne':'M','Osimhen':'A','Leão':'S','Álvarez':'EP','Griezmann':'','Isco':'W','Schlotterbeck':'R','Guirassy':'P','McTominay':'C','N. Paz':'W','Antony':'W','Berg':'MF','Hauge':'W'};
const ALT={DM:['CM'],CM:['DM'],RW:['LW'],LW:['RW'],AM:['CM']};
// name|season|colour|number|formation|tactics|manager|XI
const PRIME_TXT=`Real Madrid|2016-17|#ffffff|#1c2340|4-3-3|311111|Zinedine Zidane|Navas 86:C,Carvajal 86:E,Varane 87:S,Ramos 90:AC,Marcelo 88:W,Modrić 91:M,Casemiro 88:R,Kroos 90:M,Bale 88:S,Benzema 88:M,C. Ronaldo 98:PA
Barcelona|2010-11|#a3143c|#ffffff|4-3-3|322120|Pep Guardiola|Valdés 85,Dani Alves 88:E,Piqué 88:M,Mascherano 86:R,Abidal 84,Xavi 93:M,Busquets 89:M,Iniesta 92:W,Pedro 86:E,Messi 98:WF,David Villa 88:P
AC Milan|1988-89|#c4161c|#ffffff|4-4-2|222121|Arrigo Sacchi|G. Galli 82,Tassotti 85:E,Costacurta 86,Baresi 93:RL,Maldini 91:R,Colombo 82:E,Rijkaard 90:R,Ancelotti 86:M,Donadoni 87:W,Gullit 91:AC,Van Basten 92:P
Bayern|2012-13|#d8142f|#ffffff|4-2-3-1|322111|Jupp Heynckes|Neuer 89:M,Lahm 91:M,Boateng 86,Dante 84,Alaba 87:S,J. Martínez 86:R,Schweinsteiger 90:E,Robben 91:S,T. Müller 88:C,Ribéry 91:W,Mandžukić 86:A
Man United|2007-08|#c9141f|#ffffff|4-4-2|211111|Alex Ferguson|Van der Sar 88,W. Brown 82,Ferdinand 90,Vidić 90:A,Evra 86:E,C. Ronaldo 98:SA,Scholes 87:M,Carrick 85:M,Giggs 86:W,Rooney 89:E,Tevez 87:E
Paris SG|2024-25|#15305e|#ffffff|4-3-3|322120|Luis Enrique|Donnarumma 90:C,Hakimi 90:S,Marquinhos 88:L,Pacho 87,N. Mendes 90:S,J. Neves 88:E,Vitinha 91:M,Fabián Ruiz 87:M,Doué 88:W,Dembélé 92:W,Kvaratskhelia 90:W
Liverpool|2018-19|#c8102e|#ffffff|4-3-3|322121|Jürgen Klopp|Alisson 90,Alexander-Arnold 87:MF,Matip 85,Van Dijk 92:RL,Robertson 87:E,Henderson 84:L,Fabinho 87:R,Wijnaldum 85:E,Salah 90:SP,Firmino 87:M,Mané 90:S
Man City|2022-23|#7fc4ee|#14284b|4-3-3|321120|Pep Guardiola|Ederson 88:M,Walker 85:S,Stones 87:M,R. Dias 89:R,Akanji 85,De Bruyne 91:M,Rodri 91:M,Gündoğan 88:C,B. Silva 88:E,Haaland 92:PA,Grealish 85:W
Inter|2009-10|#1668c7|#ffffff|4-2-3-1|111002|José Mourinho|Júlio César 89,Maicon 89:S,Lúcio 89:S,Samuel 88:R,Chivu 83,J. Zanetti 87:EL,Cambiasso 87:R,Eto'o 88:E,Sneijder 90:FM,Pandev 82,Milito 89:PC
Arsenal|2003-04|#e0232e|#ffffff|4-4-2|311121|Arsène Wenger|Lehmann 85,Lauren 84,K. Touré 85:S,Campbell 89:A,A. Cole 88:E,Ljungberg 86:C,Vieira 91:RL,Gilberto 86,Pires 89:W,Bergkamp 88:M,Henry 94:S
Juventus|1995-96|#1c1c1c|#ffffff|4-3-3|221111|Marcello Lippi|Peruzzi 87,Torricelli 83:E,Ferrara 86,Vierchowod 85:R,Pessotto 82,A. Conte 85:L,Paulo Sousa 86:M,Deschamps 86:E,Ravanelli 85:A,Vialli 88:P,Del Piero 88:F
Ajax|1994-95|#d3172b|#ffffff|4-3-3|322120|Louis van Gaal|Van der Sar 86:M,Reiziger 83,Blind 85:ML,Rijkaard 88:R,F. de Boer 87:F,Seedorf 86,Davids 86:E,Litmanen 90:P,Finidi 86:S,Kluivert 85:C,Overmars 87:S
Chelsea|2004-05|#1f4fb8|#ffffff|4-3-3|110111|José Mourinho|Čech 90,P. Ferreira 82,R. Carvalho 87,Terry 90:L,Gallas 86,Lampard 90:EC,Makélélé 88:R,Tiago 83,Robben 88:S,Drogba 87:A,Duff 86:W
Dortmund|2012-13|#ffe11a|#1b1b1b|4-2-3-1|322121|Jürgen Klopp|Weidenfeller 84,Piszczek 85:E,Subotić 85,Hummels 88:M,Schmelzer 82,S. Bender 83:R,Gündoğan 87:M,Błaszczykowski 84:E,Götze 87:W,Reus 89:S,Lewandowski 90:P
Atlético|2013-14|#d3243a|#ffffff|4-4-2|121001|Diego Simeone|Courtois 88,Juanfran 83:E,Miranda 86,Godín 89:A,Filipe Luís 86,Koke 85:F,Gabi 84:LE,Tiago 82,Arda Turan 86:W,David Villa 84:P,Diego Costa 88:P
Porto|2003-04|#2a62c0|#ffffff|4-1-2-1-2|211111|José Mourinho|Vítor Baía 86,P. Ferreira 84,J. Costa 84:L,R. Carvalho 87,N. Valente 82,Costinha 84,P. Mendes 82,Maniche 85:C,Deco 89:M,Carlos Alberto 81,Derlei 83
Roma|2000-01|#8e1f2f|#ffc02e|3-4-3|211111|Fabio Capello|Antonioli 80,Zebina 80,Samuel 88:R,Zago 82,Cafu 89:E,Tommasi 83:E,Emerson 86:R,Candela 84,Montella 85:P,Batistuta 89:P,Totti 89:M
Napoli|2022-23|#2aa3e0|#ffffff|4-3-3|321120|Luciano Spalletti|Meret 82,Di Lorenzo 85:E,Rrahmani 83,Kim Min-jae 87:R,Mário Rui 81,Anguissa 85:R,Lobotka 86:M,Zieliński 84,Lozano 82:S,Osimhen 89:A,Kvaratskhelia 88:W
Celtic|1966-67|#0f8a4a|#ffffff|4-4-2|321111|Jock Stein|Simpson 81,Craig 80,McNeill 86:AL,Clark 81,Gemmell 84:F,Johnstone 88:W,Murdoch 86:M,Auld 84:M,Lennox 85:S,Wallace 82,Chalmers 83:C
Aston Villa|1981-82|#7a1f45|#a9d8f5|4-4-2|211112|Tony Barton|Rimmer 81,Swain 79,Evans 81,McNaught 83,G. Williams 78,Bremner 80:E,Mortimer 83:L,Cowans 84:M,Morley 83:W,Shaw 82,Withe 82:C
PSV|1987-88|#e02a2f|#ffffff|4-4-2|211111|Guus Hiddink|Van Breukelen 85:C,Gerets 84:L,R. Koeman 89:F,I. Nielsen 81,Heintze 80,Vanenburg 84:W,Linskens 80,Van Aerle 81:E,Lerby 84:L,Kieft 83:A,Gillhaus 80
Galatasaray|1999-2000|#e8611c|#5c0f16|4-1-2-1-2|221111|Fatih Terim|Taffarel 84:C,Capone 79,B. Korkmaz 82:L,Popescu 85:M,Ergün 80,Suat 79:R,Okan 81:E,Ümit Davala 81,Hagi 89:F,Hakan Şükür 86:A,Arif 82
Sporting|2023-24|#0a7a46|#ffffff|3-4-3|321111|Ruben Amorim|Adán 79,Diomande 82,Coates 82:L,G. Inácio 82,Catamo 79:S,Hjulmand 83:R,Morita 81:E,Nuno Santos 80,Trincão 82:W,Gyökeres 87:P,Pote 83:M
Real Betis|2021-22|#0f9a50|#ffffff|4-2-3-1|211110|Manuel Pellegrini|Bravo 82,Bellerín 80:S,Pezzella 81,Bartra 80,Á. Moreno 80,G. Rodríguez 82:R,W. Carvalho 82,Canales 84:M,Fekir 85:W,Juanmi 82:P,B. Iglesias 81
Leicester|2015-16|#1f4fc0|#ffffff|4-4-2|111012|Claudio Ranieri|K. Schmeichel 83,Simpson 77,W. Morgan 82:AL,Huth 81:A,Fuchs 80:F,Mahrez 86:W,Kanté 87:E,Drinkwater 81:M,Albrighton 79:E,Okazaki 78:E,Vardy 86:S
Club Brugge|1977-78|#1f5fbf|#ffffff|4-4-2|111011|Ernst Happel|B. Jensen 82,Bastijns 79,Krieger 80,Leekens 81:R,Maes 78,De Cubber 79,Cools 82:L,Vandereycken 83:M,Kü 79,Simoen 79,Sørensen 79
Bodø/Glimt|2024-25|#e9d21c|#111111|4-3-3|312120|Kjetil Knutsen|Haikin 79,Sjøvold 76,Bjørtuft 77,Gundersen 77,Bjørkan 79,Evjen 78,Berg 81:M,Saltnes 77,Blomberg 77,Høgh 79,Hauge 80:W`;
// TEAMS: this season's clubs first, then prime sides. ids point into POOL.
const TEAMS=[];
CLUBS.forEach(c=>TEAMS.push({name:c.name,year:'',c:c.c,ink:c.ink,form:c.form,tac:c.tac,boss:c.coach,o:c.o,ids:c.ps.map((p,j)=>addP(p.name,'',[p.pos[0],...(ALT[p.pos[0]]||[])],p.o,STAR[p.name]||'',c.name,'c',{k:[c.c,c.ink],cid:c.id,cj:j}))}));
PRIME_TXT.split('\n').forEach(l=>{const[name,year,c,ink,form,t,boss,xi]=l.split('|'),f=FORMS[form],ids=xi.split(',').map((q,j)=>{const m=q.match(/^(.*) (\d+)(?::(\w+))?$/);return addP(m[1],'',[f[j][0],...(ALT[f[j][0]]||[])],+m[2],m[3]||'',name+' '+year,'p',{k:[c,ink]})});
 TEAMS.push({name,year,c,ink,form,tac:{form,ment:+t[0],press:+t[1],tempo:+t[2],width:+t[3],line:+t[4],pass:+t[5]},boss,ids,o:Math.round(ids.reduce((s,i)=>s+POOL[i].o,0)/11)})});
// Benches: defender, midfielder, wide player, striker. Added after every other player so saved games keep their ids.
const BENCH_TXT=`Real Madrid|Rüdiger CB 84,Bernardo Silva CM 85,Rodrygo RW 86,Endrick ST 81
Paris SG|Marquinhos CB 86,Fabián Ruiz CM 86,Akliouche RW 83,F. Torres ST 84
Barcelona|Balde LB 83,F. de Jong CM 86,Olmo AM 85,Adeyemi ST 82
Liverpool|Frimpong RB 83,Gravenberch CM 87,Gakpo LW 84,Ekitike ST 86
Arsenal|Saliba CB 89,Zubimendi DM 86,Madueke RW 83,Havertz ST 84
Man City|R. Dias CB 88,Kovačić CM 82,Foden AM 85,I. Ndiaye ST 83
Bayern|Kim Min-jae CB 84,Laimer DM 84,Gnabry RW 84,Saibari AM 82
Inter|Pavard CB 83,C. Jones CM 82,L. Henrique RW 80,P. Esposito ST 82
Dortmund|Anton CB 82,Sabitzer CM 81,Beier RW 81,F. Silva ST 79
Atlético|C. Romero CB 86,Hjulmand DM 84,Lee Kang-in RW 81,Sørloth ST 83
Aston Villa|Wan-Bissaka RB 80,João Gomes DM 81,Garnacho LW 80,Abraham ST 79
Man United|Li. Martínez CB 84,Baleba DM 82,Amad RW 84,Rashford LW 83
Napoli|Olivera LB 80,Lobotka DM 84,Neres RW 82,Lucca ST 78
Como|Chalobah CB 81,Caqueret CM 79,Addai RW 77,Kean ST 83
Sporting|Debast CB 80,J. Simões CM 77,Catamo RW 80,Ioannidis ST 80
Real Betis|Bellerín RB 78,Fornals CM 81,R. Riquelme LW 78,C. Hernández ST 81
Galatasaray|Elmalı LB 77,Gündoğan CM 80,Sané RW 82,D. Gül ST 76
Roma|Mancini CB 82,De Roon DM 80,Pellegrini AM 80,S. Castro ST 80
PSV|Flamingo CB 78,Schouten DM 79,Man RW 78,Pléa ST 77
Club Brugge|Ordóñez CB 79,Vetlesen CM 77,Diakhon RW 74,Vermant ST 75
Bodø/Glimt|Gundersen CB 75,Evjen CM 76,Mikkelsen LW 73,Brynhildsen ST 72
Slavia Praha|Ogbu CB 75,Moses CM 72,Šturm RW 73,Chorý ST 75
Real Madrid 2016-17|Nacho CB 82,Kovačić CM 82,Isco AM 86,Morata ST 84
Barcelona 2010-11|Puyol CB 88,Keita CM 82,Afellay RW 79,Bojan ST 79
AC Milan 1988-89|F. Galli CB 81,Evani CM 82,Massaro LW 82,Virdis ST 82
Bayern 2012-13|Van Buyten CB 82,Luiz Gustavo DM 82,Shaqiri RW 82,M. Gómez ST 85
Man United 2007-08|O'Shea RB 80,Hargreaves DM 84,Nani LW 83,Saha ST 80
Paris SG 2024-25|L. Hernandez LB 82,Zaïre-Emery CM 83,Barcola LW 85,G. Ramos ST 82
Liverpool 2018-19|Gomez CB 82,Milner CM 82,Shaqiri RW 81,Origi ST 80
Man City 2022-23|Aké CB 84,K. Phillips DM 78,Foden AM 86,J. Álvarez ST 84
Inter 2009-10|Córdoba CB 82,Stanković CM 84,Quaresma RW 77,Balotelli ST 82
Arsenal 2003-04|Keown CB 82,Edu CM 82,Parlour RW 81,Kanu ST 81
Juventus 1995-96|Porrini CB 81,Jugović CM 84,Di Livio RW 82,Padovano ST 80
Ajax 1994-95|Bogarde CB 79,R. de Boer CM 86,Van Vossen LW 78,Kanu ST 82
Chelsea 2004-05|G. Johnson RB 79,Geremi CM 78,J. Cole RW 83,Gudjohnsen ST 84
Dortmund 2012-13|Santana CB 79,Kehl DM 82,Großkreutz LW 81,Schieber ST 75
Atlético 2013-14|Alderweireld CB 82,M. Suárez DM 80,R. García AM 82,Adrián ST 79
Porto 2003-04|P. Emanuel CB 80,Bosingwa RB 79,Alenichev AM 80,McCarthy ST 82
Roma 2000-01|Aldair CB 84,Assunção CM 82,Nakata AM 84,Delvecchio ST 82
Napoli 2022-23|Juan Jesus CB 79,Elmas CM 80,Politano RW 82,G. Simeone ST 79
Celtic 1966-67|O'Neill CB 78,Gallagher CM 77,Hughes LW 80,McBride ST 79
Aston Villa 1981-82|Gibson LB 78,Heard CM 75,Blair RW 76,Donovan ST 75
PSV 1987-88|Koot CB 77,Valckx CM 76,A. Janssen LW 78,Viscaal ST 76
Galatasaray 1999-2000|Fatih Akyel RB 79,Emre CM 82,Hasan Şaş LW 82,Márcio ST 77
Sporting 2023-24|St. Juste CB 79,Bragança CM 78,Edwards RW 80,Paulinho ST 79
Real Betis 2021-22|Sabaly RB 78,Guardado CM 79,Joaquín RW 79,W. José ST 79
Leicester 2015-16|Wasilewski CB 76,A. King CM 77,D. Gray LW 76,Ulloa ST 78
Club Brugge 1977-78|Volders RB 76,Verheecke CM 75,Sanders RW 75,Lambert ST 78
Bodø/Glimt 2024-25|Moe LB 74,Fet CM 76,Määttä RW 75,Helmersen ST 75`;
{const B=Object.fromEntries(BENCH_TXT.split('\n').map(l=>l.split('|')));for(const t of TEAMS){const nm=(t.name+' '+t.year).trim(),l=B[nm]?B[nm].split(',').map(q=>q.match(/^(.*) ([A-Z]+) (\d+)$/).slice(1)):['CB','CM','RW','ST'].map(p=>['Reserve '+p,p,t.o-3]);
 t.bench=l.map(([n,p,o])=>addP(n,'',[p,...(ALT[p]||[])],+o,'',nm,t.year?'p':B[nm]?'c':'x',{k:[t.c,t.ink]}))}}
const MODES={mix:['Mixed','ra','Retired greats and players outside the Champions League'],icon:['Icons only','ri','Retired greats, plus prime Messi and Ronaldo'],now:['Current only','ac','Today\'s players, Champions League stars included']};
const LINE={GK:0,RB:1,CB:1,LB:1,DM:2,CM:2,AM:3,RW:3,LW:3,ST:4};
function fit(p,pos){if(p.pos.includes(pos))return 1;const a=p.pos[0];if((a=='GK')!=(pos=='GK'))return .45;
 const near={RB:'LB CB',LB:'RB CB',CB:'RB LB DM',DM:'CM CB',CM:'DM AM',AM:'CM RW LW ST',RW:'LW AM ST',LW:'RW AM ST',ST:'AM LW RW'};
 if(near[a].split(' ').includes(pos))return .93;return Math.abs(LINE[a]-LINE[pos])>1?.78:.86}
if(typeof module!='undefined')module.exports={POOL,CLUBS,FORMS,MANAGERS,TRAITS,fit,LINE,NAT,attrs,ROLES,roleOf,TEAMS,MODES};

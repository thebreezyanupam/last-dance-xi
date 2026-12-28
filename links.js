// Who has played with whom. Each line: side|players who were there together. Names match data.js; "~c" means the current Champions League player.
const SIDES=`Milan 1987-93|Maldini,Baresi,Rijkaard,Van Basten
Milan 1995-97|Maldini,Baresi,Desailly,Weah,R. Baggio
Milan 2003-06|Dida,Cafu,Maldini,Nesta,Stam,Pirlo,Gattuso,Seedorf,Rui Costa,Kaká,Shevchenko,F. Inzaghi,Crespo
Milan 2008-09|Maldini,Zambrotta,Pirlo,Gattuso,Seedorf,Kaká,Ronaldinho,Beckham,Shevchenko,F. Inzaghi
Milan 2010-12|Nesta,Zambrotta,Pirlo,Gattuso,Seedorf,Ibrahimović,F. Inzaghi
Milan 2021-23|Maignan,Theo Hernández,Tomori,Ibrahimović,Leão
Milan 2024-25|Maignan,Theo Hernández,Tomori,Pavlović,Reijnders,Loftus-Cheek,Pulisic,Leão
Juventus 1996-99|Zidane,Deschamps,Del Piero,F. Inzaghi,Davids
Juventus 2001-04|Buffon,Thuram,Zambrotta,Davids,Nedvěd,Del Piero,Trezeguet
Juventus 2004-06|Buffon,Thuram,Cannavaro,Zambrotta,Vieira,Nedvěd,Del Piero,Trezeguet,Ibrahimović
Juventus 2011-12|Buffon,Chiellini,Lichtsteiner,Pirlo,Del Piero
Juventus 2020-21|Buffon,Chiellini,Demiral,McKennie,Rabiot,C. Ronaldo
Juventus 2023-24|Bremer,Cambiaso,McKennie,Rabiot,Yıldız,Vlahović
Inter 1988-91|Matthäus,Brehme,Klinsmann
Inter 1999-2002|Zanetti,Ronaldo Nazário,Vieri
Inter 2006-09|Júlio César,Maicon,Samuel,Materazzi,Zanetti,Vieira,Figo,Ibrahimović,Crespo
Inter 2009-10|Júlio César,Maicon,Lúcio,Samuel,Materazzi,Zanetti,Sneijder,Eto'o,Milito
Real Madrid 1958-64|Di Stéfano,Puskás
Real Madrid 1996-2000|Hierro,Roberto Carlos,Redondo,Seedorf,Raúl
Real Madrid 2001-03|Casillas,Salgado,Hierro,Roberto Carlos,Makélélé,Guti,Zidane,Figo,Raúl
Real Madrid 2003-05|Casillas,Salgado,Samuel,Roberto Carlos,Guti,Beckham,Zidane,Figo,Raúl,Ronaldo Nazário,Owen
Real Madrid 2007-09|Casillas,Salgado,Cannavaro,Pepe,Heinze,Marcelo,Guti,Sneijder,Robben,Raúl
Real Madrid 2010-13|Casillas,Arbeloa,Pepe,R. Carvalho,Marcelo,Xabi Alonso,Khedira,Özil,Kaká,C. Ronaldo
Real Madrid 2012-14|Casillas,Arbeloa,Pepe,Marcelo,Xabi Alonso,Khedira,Modrić,Bale,C. Ronaldo
Real Madrid 2014-18|Marcelo,Pepe,Nacho,Casemiro,Kroos,Modrić,Bale,C. Ronaldo
Real Madrid 2019-22|Courtois,Marcelo,Nacho,Casemiro,Kroos,Modrić,Valverde,E. Hazard,Bale,Vinícius Jr
Real Madrid 2023-24|Courtois,Rüdiger,Rodrygo,Nacho,Kroos,Modrić,Valverde,Tchouaméni,Camavinga,Güler,Bellingham,Vinícius Jr
Barcelona 1989-94|Koeman,M. Laudrup,Stoichkov
Barcelona 1993-94|Koeman,M. Laudrup,Stoichkov,Romário
Barcelona 2004-07|Valdés,Puyol,Márquez,Van Bronckhorst,Xavi,Iniesta,Deco,Messi,Ronaldinho,Eto'o
Barcelona 2007-09|Valdés,Puyol,Márquez,Abidal,Yaya Touré,Xavi,Iniesta,Messi,Henry,Eto'o
Barcelona 2009-10|Valdés,Puyol,Piqué,Márquez,Abidal,Busquets,Yaya Touré,Xavi,Iniesta,Messi,Henry,Ibrahimović
Barcelona 2010-13|Valdés,Puyol,Piqué,Mascherano,Abidal,Busquets,Xavi,Iniesta,Fàbregas,Messi,David Villa
Barcelona 2014-18|Piqué,Mascherano,Busquets,Iniesta,Rakitić,Messi,L. Suárez
Barcelona 2019-20|Piqué,Busquets,Rakitić,Messi,L. Suárez,Griezmann
Barcelona 2023-26|Koundé,Balde,F. de Jong,Cubarsí,Pedri,Fermín,Yamal,Raphinha,Lewandowski
Inter Miami 2024-25|Busquets,Messi,L. Suárez
Arsenal 1999-2000|Seaman,T. Adams,Vieira,Ljungberg,Overmars,Bergkamp,Kanu,Henry
Arsenal 2001-04|Campbell,Ashley Cole,Vieira,Ljungberg,Pires,Bergkamp,Kanu,Henry
Arsenal 2003-05|Lehmann,Campbell,Ashley Cole,Clichy,Vieira,Gilberto,Fàbregas,Ljungberg,Pires,Bergkamp,Van Persie,Henry
Arsenal 2006-07|Lehmann,Eboué,Djourou,Senderos,Clichy,Gilberto,Flamini,Song,A. Diaby,Fàbregas,Rosický,Hleb,Ljungberg,Walcott,Adebayor,Van Persie,Henry
Arsenal 2010-11|Eboué,Djourou,Clichy,Song,A. Diaby,Wilshere,Fàbregas,Rosický,Nasri,Arshavin,Walcott,Chamakh,Bendtner,Van Persie
Arsenal 2013-15|Mertesacker,Arteta,Flamini,A. Diaby,Wilshere,Rosický,Özil,Walcott
Arsenal 2021-22|Gabriel,Partey,Ødegaard,Saka,Martinelli,Lacazette
Arsenal 2023-25|Raya,Timber,Saliba,Havertz,Gabriel,Partey,Rice,Ødegaard,Saka,Martinelli
Man United 1996-97|Schmeichel,G. Neville,Roy Keane,Scholes,Beckham,Cantona,Solskjær
Man United 1998-99|Schmeichel,G. Neville,Stam,Roy Keane,Scholes,Beckham,Solskjær
Man United 2002-03|Barthez,G. Neville,Ferdinand,Blanc,Silvestre,Roy Keane,Scholes,Verón,Beckham,Solskjær,Forlán,Van Nistelrooy
Man United 2004-05|Howard,Carroll,G. Neville,Ferdinand,Silvestre,Heinze,Roy Keane,Scholes,Djemba-Djemba,C. Ronaldo,Rooney,Solskjær,Van Nistelrooy
Man United 2007-08|Van der Sar,G. Neville,Ferdinand,Vidić,Silvestre,Evra,Carrick,Hargreaves,Scholes,Anderson,Park Ji-sung,Nani,C. Ronaldo,Rooney
Man United 2008-11|Van der Sar,Ferdinand,Vidić,Evra,Carrick,Scholes,Anderson,Park Ji-sung,Nani,Rooney,Berbatov
Man United 2012-14|Ferdinand,Vidić,Evra,Carrick,Anderson,Cleverley,Nani,Rooney,Van Persie
Man United 2016-17|Carrick,Schweinsteiger,Fellaini,Shaw,Rooney,Ibrahimović
Man United 2021-22|Maguire,Shaw,B. Fernandes,C. Ronaldo
Man United 2022-26|Maguire,Shaw,Casemiro,B. Fernandes
Chelsea 2001-04|Desailly,Terry,Lampard
Chelsea 2005-06|Čech,Terry,R. Carvalho,Makélélé,Essien,Lampard,Wright-Phillips,Duff,Robben,Drogba,Crespo
Chelsea 2006-08|Čech,Terry,R. Carvalho,Ashley Cole,Makélélé,Essien,Lampard,Ballack,Wright-Phillips,Drogba,Shevchenko
Chelsea 2008-10|Čech,Bosingwa,Ivanović,Terry,R. Carvalho,Ashley Cole,Essien,Lampard,Ballack,Deco,Malouda,Drogba
Chelsea 2011-12|Čech,Bosingwa,Ivanović,Terry,Ashley Cole,Essien,Ramires,Lampard,Malouda,Torres,Drogba
Chelsea 2012-14|Čech,Ivanović,Terry,Ashley Cole,Ramires,Lampard,E. Hazard,Torres
Chelsea 2014-15|Čech,Ivanović,Terry,Ramires,Fàbregas,E. Hazard,Drogba
Chelsea 2020-22|E. Mendy,R. James,Pulisic,Werner
Liverpool 2001-04|Dudek,Hyypiä,Carragher,Riise,Gerrard,Heskey,Owen
Liverpool 2005-07|Dudek,Finnan,Hyypiä,Carragher,Agger,Riise,Xabi Alonso,M. Sissoko,Gerrard,Kewell,Crouch
Liverpool 2007-08|Finnan,Arbeloa,Hyypiä,Carragher,Agger,Škrtel,Riise,Fábio Aurélio,Mascherano,Xabi Alonso,Gerrard,Pennant,Babel,Kuyt,Crouch,Torres
Liverpool 2008-10|Hyypiä,Carragher,Agger,Škrtel,Fábio Aurélio,Mascherano,Gerrard,Babel,Kuyt,Torres
Liverpool 2010-11|Carragher,Agger,Škrtel,G. Johnson,Konchesky,Gerrard,Kuyt,Torres
Liverpool 2011-12|G. Johnson,Carragher,Agger,Škrtel,José Enrique,Gerrard,C. Adam,Downing,Kuyt,L. Suárez
Liverpool 2018-21|Alisson,Van Dijk,Wijnaldum,Salah,Mané
Liverpool 2023-25|Alisson,Van Dijk,Gravenberch,Gakpo,Mac Allister,Szoboszlai,Salah,D. Núñez
Man City 2009-10|Given,Zabaleta,Kompany,Lescott,Barry,N. de Jong,S. Ireland,Wright-Phillips,Adebayor
Man City 2011-12|Zabaleta,Kompany,Lescott,Clichy,Kolarov,Barry,N. de Jong,Yaya Touré,Nasri,Agüero
Man City 2023-25|R. Dias,Kovačić,Foden,Gvardiol,Rodri,M. Nunes,De Bruyne,Doku,Haaland
Man City 2025-26|Donnarumma,Gvardiol,M. Nunes,Rodri,Reijnders,Doku,Haaland
Tottenham 2006-08|Robinson,Assou-Ekotto,Jenas,Lennon,Robbie Keane,Defoe,Berbatov
Tottenham 2009-10|Gomes,Hutton,Assou-Ekotto,Palacios,Jenas,Modrić,Kranjčar,Bentley,Lennon,Bale,Robbie Keane,Defoe,Crouch,Pavlyuchenko
Tottenham 2010-11|Gomes,Hutton,Assou-Ekotto,Palacios,Jenas,Modrić,Van der Vaart,Lennon,Bale,Defoe,Crouch,Pavlyuchenko
Tottenham 2015-23|Lloris,Son,Kane
Tottenham 2023-25|Vicario,Son
Bayern 1965-77|Beckenbauer,Gerd Müller
Bayern 1998-2002|Kahn,Sagnol,Lizarazu,Effenberg
Bayern 2002-04|Kahn,Sagnol,Lizarazu,Ballack,Schweinsteiger
Bayern 2004-06|Kahn,Sagnol,Lúcio,Lizarazu,Ballack,Schweinsteiger,Lahm
Bayern 2007-08|Kahn,Sagnol,Lahm,Lúcio,Van Bommel,Schweinsteiger,Ribéry,Toni,Klose
Bayern 2009-11|Lahm,Contento,Van Bommel,Schweinsteiger,Robben,Ribéry,T. Müller,Klose
Bayern 2014-15|Neuer,Lahm,Xabi Alonso,Schweinsteiger,Robben,Ribéry,T. Müller,Lewandowski
Bayern 2015-17|Neuer,Lahm,Xabi Alonso,Kimmich,Robben,Ribéry,Coman,T. Müller,Lewandowski
Bayern 2021-22|Neuer,Upamecano,Kimmich,Goretzka,Musiala,Coman,T. Müller,Lewandowski
Bayern 2022-23|Neuer,Upamecano,Kimmich,Goretzka,Musiala,Coman,T. Müller,Mané
Bayern 2024-25|Neuer,Kim Min-jae,Laimer,Gnabry,Upamecano,Kimmich,Pavlović~c,Goretzka,Musiala,Olise,Coman,T. Müller,Kane
Dortmund 2012-14|Reus,Lewandowski
Dortmund 2021-22|Kobel,Bellingham,Reus,Haaland
Dortmund 2023-24|Kobel,Schlotterbeck,Nmecha,Reus
Leverkusen 2001-02|Lúcio,Ballack,Berbatov
Schalke 2010-11|Neuer,Raúl,Huntelaar
Hamburg 2006-07|Kompany,N. de Jong,Van der Vaart
Bremen 2006-07|Mertesacker,Klose
Bremen 2008-10|Mertesacker,Özil
Leipzig 2017-20|Konaté,Upamecano,Werner
Ajax 1982-83|Cruyff,Rijkaard,Van Basten
Ajax 1994-95|Van der Sar,Rijkaard,Davids,Seedorf,Finidi,Overmars,Kluivert
Ajax 2002-04|N. de Jong,Sneijder,Van der Vaart,Ibrahimović
PSV 1988-89|Koeman,Romário
PSV 1999-2001|Van Bommel,Van Nistelrooy
PSV 2003-04|Van Bommel,Park Ji-sung,Robben
Feyenoord 1983-84|Cruyff
Roma 2000-03|Cafu,Samuel,Totti,Batistuta
Roma 2002-04|Cafu,Samuel,De Rossi,Totti
Roma 2013-16|Maicon,De Rossi,Totti
Lazio 1999-2001|Nesta,Nedvěd,Verón
Parma 1996-2000|Buffon,Cannavaro,Thuram,Crespo
Parma 1998-99|Buffon,Cannavaro,Thuram,Verón,Crespo
Fiorentina 1994-2000|Rui Costa,Batistuta
Napoli 2014-19|Koulibaly,Hamšík
Napoli 2019-22|Koulibaly,Di Lorenzo,Osimhen
Atalanta 2024-25|Lookman,Retegui
Paris SG 2001-02|Heinze,Arteta,Okocha,Ronaldinho
Paris SG 2012-13|Van der Wiel,Beckham,Ibrahimović
Paris SG 2021-23|Donnarumma,Hakimi,N. Mendes,Messi,Mbappé
Monaco 1997-98|Barthez,Trezeguet,Henry
Lyon 2004-05|Abidal,Essien,Juninho P.,Malouda
Porto 2002-04|R. Carvalho,Deco
Porto 2004-07|Bosingwa,Pepe,Quaresma
Sporting 2002-03|Quaresma,C. Ronaldo
Sporting 2023-25|G. Inácio,Trincão,Gyökeres
Villarreal 2004-07|Riquelme,Forlán
Atlético 2007-11|Forlán,Agüero
Atlético 2016-18|Oblak,Koke,Partey,Griezmann,Torres
Atlético 2019-20|Oblak,Llorente,Koke,Partey,João Félix
Atlético 2021-22|Oblak,Llorente,Koke,De Paul,João Félix,Griezmann,L. Suárez
Atlético 2023-25|Oblak,Llorente,Koke,Barrios,De Paul,Griezmann
Real Betis 2019-23|Joaquín,Fekir
Leeds 2001-02|Robinson,Ferdinand,Kewell,Robbie Keane
West Ham 1997-2000|Ferdinand,Lampard
West Ham 2007-11|Upson,S. Parker,Carlton Cole
Portsmouth 2008-09|James,G. Johnson,Campbell,Distin,L. Diarra,Kranjčar,Defoe,Crouch,Kanu
Everton 2007-09|Howard,Hibbert,Lescott,Baines
Everton 2012-13|Howard,Hibbert,Distin,Baines,Fellaini,Jelavić
Aston Villa 2009-10|Downing,Heskey
Aston Villa 2010-11|Downing,Heskey,S. Ireland
Aston Villa 2024-26|Cash,Konsa,P. Torres,Maatsen,Kamara,McGinn,Watkins
Bolton 2004-05|Hierro,Nolan,Okocha
Wigan 2008-09|Palacios,Cattermole,Heskey
Newcastle 1995-97|Ginola,Shearer
Newcastle 2004-05|Given,Jenas,Kluivert,Shearer
Newcastle 2005-06|Given,N'Zogbia,Owen,Shearer
Newcastle 2022-25|Guimarães,Gordon,Isak
Brighton 2021-23|Caicedo,Mac Allister`;
// Countries for current Champions League players, used only for the smaller "same country" link
const FROM={FR:'Konaté,Tchouaméni,Camavinga,Mbappé,Zaïre-Emery,Doué,Dembélé,Koundé,Jacquet,Barcola,Bouaddi,Upamecano,Olise,Thuram~c,Koné,Kamara',ES:'Huijsen,Cucurella,J. García,Cubarsí,E. García,Rodri,Pedri,Yamal,Fermín,Raya,Llorente,Le Normand,Grimaldo,Barrios,Koke,Baena,P. Torres,Isco,Ceballos,F. García,Fresneda,D. Llorente',EN:'Bellingham,Gordon,Ngumoha,Konsa,Rice,Saka,Eze,M. Guéhi,Guéhi,O\'Reilly,Anderson~c,Kane,Nwaneri,Maguire,Shaw,Mount',BR:'Vinícius Jr,Raphinha,Alisson,Gabriel,Guimarães,Cunha,A. Santos,Antony',DE:'Wirtz,Neuer,Tah,Brown,Kimmich,Pavlović~c,Musiala,Schlotterbeck,Nmecha,Goretzka',PT:'N. Mendes,J. Neves,Vitinha,M. Nunes,B. Fernandes,Leão,G. Inácio,R. Mora,R. Silva',AR:'Mac Allister,Fernández,L. Martínez,Álvarez,G. Simeone,N. Paz,Perrone,Molina,Soulé,Balerdi',NL:'Van Dijk,Timber,De Ligt,Maatsen,Malen,Hancko~x,Til,Lang,Geertruida',IT:'Donnarumma,Calafiori,Bastoni,Barella,Dimarco,Di Lorenzo,Spinazzola,Politano,Cristante',NO:'Ødegaard,Haaland,Berg,Hauge,Bjørkan,Sjøvold,Bjørtuft,Blomberg',BE:'Courtois,Doku,Lammens,De Bruyne,Mechele,Vanaken,Seys',TR:'Güler,Çalhanoğlu,Çakır,Bardakcı,Akgün',UA:'Zabarnyi',CI:'Singo,N\'Dicka',PL:'Cash,Zieliński,Puchacz',SN:'Mane,Diao,Mbaye,Jackson,Jakobs'};
{const by={};POOL.forEach(p=>{p.g=[];p.nt=p.nat;if(p.set!='p')(by[p.name]??=[]).push(p)});
 const get=n=>{const[c,f]=n.split('~'),l=by[c]||[];const o=f?[]:l.filter(p=>p.set!='c');return o.length?o:l.filter(p=>p.set=='c')};
 globalThis.LINK_MISS=[];const SN=[];const add=(label,ps)=>{const i=SN.push(label)-1;ps.forEach(p=>p.g.push(i))};
 SIDES.split('\n').forEach(l=>{const[s,n]=l.split('|');add(s,n.split(',').flatMap(x=>{const r=get(x);if(!r.length)LINK_MISS.push(s+': '+x);return r}))});
 const clubs={};POOL.forEach(p=>{if(p.set=='a'||p.set=='c'||p.set=='x'||p.set=='p')(clubs[p.set=='p'?p.club:p.club+(p.set=='a'?'':' this season')]??=[]).push(p)});for(const k in clubs)add(k,clubs[k]);
 for(const n in FROM)FROM[n].split(',').forEach(x=>(by[x.split('~')[0]]||[]).filter(p=>p.set=='c').forEach(p=>p.nt=n));
 globalThis.SIDE_NAMES=SN}
// 2 = were teammates, 1 = same country, 0 = no link
const linkOf=(a,b)=>{const p=POOL[a],q=POOL[b];if(!p||!q||a===b)return null;const s=p.g.filter(i=>q.g.includes(i));if(s.length)return{k:2,why:SIDE_NAMES[s[0]]};return p.nt&&p.nt===q.nt?{k:1,why:'Same country'}:null};
const NEAR={};for(const f in FORMS)NEAR[f]=FORMS[f].flatMap((s,i)=>FORMS[f].map((q,j)=>[i,j,Math.hypot((s[1]-q[1])*105,(s[2]-q[2])*68)])).filter(([i,j,d])=>i<j&&d<34).map(([i,j])=>[i,j]);
// ids in formation order (null = empty). Each player collects up to 3 points from the players around him.
function chemistry(ids,form){const pts=Array(11).fill(0),lines=[];for(const[i,j]of NEAR[form]){const l=ids[i]!=null&&ids[j]!=null&&linkOf(ids[i],ids[j]);if(!l)continue;const v=l.k==2?1:.4;pts[i]+=v;pts[j]+=v;lines.push([i,j,l.k])}for(let i=0;i<11;i++)pts[i]=Math.min(3,pts[i]);const cap=i=>Math.min(3,NEAR[form].filter(n=>n.includes(i)).length);return{pts,lines,score:Math.round(pts.reduce((a,b)=>a+b,0)/pts.reduce((a,_,i)=>a+cap(i),0)*100)}}
if(typeof module!='undefined')module.exports={linkOf,chemistry,NEAR};

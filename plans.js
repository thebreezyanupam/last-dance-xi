// Ready-made styles, how styles counter each other, and match conditions.
const TKEYS=['ment','press','tempo','width','line','pass'];
const PRESETS={
bal:['Balanced','No big risks, no big gaps','211111'],
tiki:['Tiki-taka','Short passes, high press, patient build-up','321120'],
gegen:['Gegenpress','Win it back at once and attack fast. Very tiring','322121'],
play:['Press and play','High press, short passing, safer at the back','221110'],
cnt:['Counter attack','Sit off, then break quickly and directly','102102'],
wing:['Wing play','Stretch the pitch and attack down the sides','312211'],
long:['Direct','Skip midfield with early long balls','212112'],
ctrl:['Slow control','Keep the ball, wide and patient','210210'],
bus:['Park the bus','Everyone behind the ball','000002']};
const presetTac=k=>Object.fromEntries(TKEYS.map((q,i)=>[q,+PRESETS[k][2][i]]));
const presetOf=t=>Object.keys(PRESETS).find(k=>TKEYS.every((q,i)=>+t[q]===+PRESETS[k][2][i]))||'';
// How well one side's plan suits this opponent. sides: {tac, pace} -> {v:-4..5, good:[], bad:[]}
const midCount=f=>FORMS[f].filter(s=>['DM','CM','AM'].includes(s[0])).length,wideCount=f=>FORMS[f].filter(s=>['RW','LW','RB','LB'].includes(s[0])).length;
function planFit(me,op){const a=me.tac,b=op.tac,good=[],bad=[];let v=0;const g=(n,t)=>{v+=n;good.push([n,t])},w=(n,t)=>{v-=n;bad.push([n,t])};
 if(b.press==2){if(a.pass==2)g(1.6,'Direct passing goes over their press');else if(a.pass==0&&a.tempo==0)w(1.2,'Slow short passing plays into their press')}
 if(b.ment<=1&&b.line==0){if(a.width==2)g(1.3,'Width stretches their deep block');if(a.pass==0||a.tempo==0)g(.8,'Patience pulls their deep block apart');if(a.pass==2)w(1.3,'Long balls are easy for a deep defence')}
 if(b.line==2){if(a.pass==2||a.tempo==2){if(me.pace>=84)g(1.9,'Your fast forwards run in behind their high line');else g(.7,'Quick balls behind their high line, but you lack pace')}if(a.line==0&&a.ment<=1)g(.5,'You invite their high line forward')}
 if(b.ment>=3){if(a.ment<=1&&a.tempo==2)g(1.5,'Fast breaks punish their attacking plan');else if(a.ment>=3&&a.line==2)w(.8,'Both sides are wide open, and so are you')}
 if(b.width==0&&a.width==2)g(1.1,'You have space out wide');
 if(b.width==2&&a.width==0&&a.press>=1)g(.8,'You own the middle while they stay wide');
 if(b.pass==0&&b.tempo<=1){if(a.press==2)g(1.4,'Your high press rushes their short passing');else if(a.press==0)w(.6,'Sitting off lets them pass freely')}
 if(b.pass==2){if(a.line==0)g(1,'A deep line deals with their long balls');else if(a.line==2)w(1.2,'Their long balls drop behind your high line')}
 if(b.tempo==2&&a.tempo==0&&a.pass==0)g(.6,'Keeping the ball cools down their fast game');
 const m=midCount(a.form)-midCount(b.form);if(m>=1)g(Math.min(1.2,m*.6),'Extra man in midfield');else if(m<=-1)w(Math.min(1.2,-m*.6),'Outnumbered in midfield');
 const s=wideCount(a.form)-wideCount(b.form);if(s>=2&&a.width>=1)g(.6,'Two against one on the wings');
 return{v:Math.max(-4,Math.min(5,Math.round(v*10)/10)),good:good.sort((x,y)=>y[0]-x[0]).map(x=>x[1]),bad:bad.sort((x,y)=>y[0]-x[0]).map(x=>x[1])}}
// Levels the settings so that none is best on its own; the matchup decides (measured by simulation)
const LEVEL={ment:[1.2,.5,0,-1.3,-2.2],press:[.4,0,-1.4],tempo:[.6,0,.7],width:[-.4,0,.3],line:[1.2,0,-2.2],pass:[1.6,0,-.2]},FLEVEL={'4-4-2':2,'5-3-2':2.4,'3-4-3':-1,'3-5-2':-.4,'4-2-3-1':-.5};
const levelOf=t=>TKEYS.reduce((v,k)=>v+LEVEL[k][t[k]],0)+(FLEVEL[t.form]||0);
const paceOf=(ps,form)=>{const l=ps.map((p,i)=>[p,FORMS[form][i][0]]).filter(q=>q[0]&&LINE[q[1]]>=3).map(q=>q[0].a.pac);return l.length?l.reduce((a,b)=>a+b,0)/l.length:75};
const WX={clear:['Clear night','Perfect for football'],rain:['Rain','Slick pitch: more loose passes, fouls and keeper slips'],wind:['Strong wind','Long balls and crosses drift'],snow:['Snow','Slower players, heavier passes'],heat:['Hot evening','Players tire much faster']};
const WXODDS=['clear','clear','clear','rain','rain','wind','snow','heat'];
if(typeof module!='undefined')module.exports={levelOf,PRESETS,presetTac,presetOf,planFit,paceOf,WX,WXODDS,TKEYS};

// Live commentary. Writes a line for the screen and, if the phone has a voice, speaks it.
const COM=(()=>{const KEY='last-dance-xi-voice',sy=window.speechSynthesis;let on=true,voice=null,lastT=0,pr=0,used={},box=null,last=null,run=0,runT=0,shot=null,zone=0,muted=()=>false;
try{on=localStorage.getItem(KEY)!=='0'}catch(e){}
const pickVoice=()=>{if(!sy)return;const v=sy.getVoices().filter(q=>/^en/i.test(q.lang));voice=v.find(q=>/en.GB/i.test(q.lang)&&/male|daniel|arthur|george|ryan/i.test(q.name)&&!/female/i.test(q.name))||v.find(q=>/en.GB/i.test(q.lang))||v[0]||null};
if(sy){pickVoice();sy.addEventListener?.('voiceschanged',pickVoice)}
const L={
kick:['We are under way!','The whistle goes, and here we go!','And we are off. Settle in for this one.'],
half2:['Back under way for the second half.','The second half begins. Who wants it more?'],
goal:['GOAL! {p}! What a moment!','It is in! {p} scores for {t}!','{p}! Oh, that is brilliant! The net bulges!','He has done it! {p} with the goal for {t}!','GOAL! {t} score, and it had to be {p}!','Listen to that noise! {p} finds the net!'],
fkgoal:['Up and over the wall, and in! {p}! That is a sensational free kick!','You will not see many better than that! {p} straight from the free kick!'],
head:['He rises highest! {p} heads it in!','A towering header from {p}! Goal for {t}!'],
pengoal:['{p} makes no mistake from the spot!','Cool as you like. {p} scores the penalty!'],
eq:['And we are all square again.','Level! This game is alive.'],lead:['{t} are in front.','{t} take the lead.'],more:['{t} are pulling clear now.','That could be the one that settles it.'],back:['It gives them hope. Can they find another?','They are not done yet.'],
late:['And so late in the game! Incredible drama!','At the death! You could not write it!'],brace:['That is his second of the match!'],hat:['And that is a hat-trick! Take a bow!'],
assist:['Lovely assist from {a}.','{a} made that one with the pass.'],
rep:['Let us see that again.','Watch how it opens up.','Here is another look at it.','Look at this from another angle.'],
save:['What a save from {k}!','{k} keeps it out! Superb goalkeeping!','Denied by {k}!'],miss:['Oh, he should have scored! {p} will want that one back.','{p} misses! That was a huge chance.','Wide! {p} cannot believe it.'],
shoot:['{p} shoots!','{p} goes for goal!','{p}, with the shot!','Here is {p}... hits it!'],block:['Blocked!'],
corner:['Corner to {t}. {p} will take it.','{p} jogs over to take the corner.','A chance to load the box. {p} with the corner.'],
fk:['Free kick to {t}, and this is dangerous.','That is a lovely position for a free kick. {t} will fancy this.'],fkgo:['{p} runs up...','Here comes {p}...','{p} against the wall...'],
pen:['Penalty! The referee points to the spot!','It is a penalty to {t}! Huge moment!'],yel:['That is a yellow card.','Into the book he goes.'],red:['It is a red card! {t} are down to fewer men!','He is off! What has he done?'],
inj:['{p} is down, and he does not look right.','A worry here. {p} is limping.'],sub:['A change for {t}. {x} comes on for {y}.','{t} make a switch. On comes {x}.'],plan:['{t} have changed their approach. Interesting.'],
ht:['That is half-time.','The referee blows for the break.'],ft:['It is all over!','The final whistle goes!'],et:['Nothing between them. We are going to extra time.'],pens:['It will be settled by penalties. Nerves of steel needed now.'],
flow:['{t} keep the ball nicely.','Patient from {t}.','{t} are stringing the passes together.','Good spell for {t}, this.'],att:['{p} drives forward for {t}.','Here come {t}, with {p} on the ball.','{p} looks for an opening.','Danger here from {p}.'],
box:['{p} is in the box!','{p}, chance here!'],win:['{p} wins it back.','{p} steps in and takes it away.','Turnover, and {p} has it.'],names:['{b}, to {p}.','{b} finds {p}.','{p}, on the ball.','{b} gives it to {p}.'],
wx:{rain:'The rain is coming down, and that pitch is slick.',snow:'Snow on the ground tonight. Not easy out there.',wind:'The wind is swirling. Long balls could go anywhere.',heat:'It is a hot one. Legs will tire tonight.'},
long:['Still goalless. Someone needs to take a risk.','Not much between these two sides.'],end:['Into the closing stages now.','Ten minutes to go. Every touch matters.']};
const say1=k=>{const l=L[k],u=used[k]=used[k]||[];let i;do i=Math.floor(Math.random()*l.length);while(l.length>u.length&&u.includes(i));u.push(i);if(u.length>=l.length)u.splice(0,u.length-1);return l[i]};
const fill=(s,o)=>s.replace(/\{(\w)\}/g,(m,c)=>o[c]??'');
// p: 0 chatter, 1 event, 2 big moment
function speak(text,p=0,mood=0){const now=performance.now();const busy=now<lastT;if(busy&&p<=pr&&p<2)return false;if(p<pr&&busy)return false;pr=p;lastT=now+700+text.length*62;if(box&&box.isConnected){box.textContent=text;box.classList.remove('in');void box.offsetWidth;box.className=p==2?'in hot':'in'}
 if(on&&sy&&!muted()){try{if(p||sy.speaking&&busy)sy.cancel();const u=new SpeechSynthesisUtterance(text.replace('GOAL!','Goal!'));if(voice)u.voice=voice;u.lang=voice?voice.lang:'en-GB';u.rate=[1.08,1.12,1.2][p];u.pitch=[1,1.05,1.25][p]+mood*.05;u.volume=1;sy.speak(u)}catch(e){}}return true}
const score=(M,t)=>{const a=M.T[t].score,b=M.T[1-t].score;return a===b?`${a} all.`:a>b?`${a} ${b||'nil'}.`:`${b} ${a||'nil'}.`};
return{get on(){return on},toggle(){on=!on;try{localStorage.setItem(KEY,on?'1':'0')}catch(e){}if(!on)sy?.cancel();return on},prime(){if(sy&&on&&!prime.d){prime.d=1;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;sy.speak(u)}catch(e){}}},
 start(M,el,mute){box=el;muted=mute;lastT=0;pr=0;last=null;shot=null;zone=0;run=0;runT=0;this.ms={};setTimeout(()=>{if(box!==el||!el.isConnected)return;speak(say1('kick')+(L.wx[M.wx]?' '+L.wx[M.wx]:''),1)},700)},
 stop(){sy?.cancel();box=null},hush(){sy?.cancel();lastT=0},
 event(e,M,fast){const T=M.T[e.t],o={p:e.p,t:T.name,a:e.a};
  if(e.type=='goal'){const g=M.ev.filter(q=>q.type=='goal'&&q.p===e.p&&q.t===e.t).length,a=T.score,b=M.T[1-e.t].score,how=e.text;let s=fill(say1(/free kick/.test(how)?'fkgoal':/from the spot/.test(how)?'pengoal':/header/.test(how)?'head':'goal'),o);if(!fast){s+=' '+(g==3?say1('hat'):g==2?say1('brace'):M.minute()>84&&a>=b&&a-b<2?say1('late'):fill(a==b?say1('eq'):a-b==1?say1('lead'):a>b?say1('more'):say1('back'),o));s+=' '+score(M,e.t)}speak(s,2,1);return}
  if(/^Half-time:/.test(e.text))return speak(say1('ht')+' '+score(M,0),1);if(/^Full-time/.test(e.text))return speak(say1('ft')+' '+score(M,0),2);if(/^Second half/.test(e.text))return speak(say1('half2'),1);if(/^Level after/.test(e.text))return speak(say1('et'),1);if(/^Still level/.test(e.text))return speak(say1('pens'),1);
  if(e.type=='save'){o.k=e.text.split(' saves')[0];return speak(fill(say1('save'),o),1,1)}if(e.type=='miss'){o.p=e.text.split(' misses')[0];return speak(fill(say1('miss'),o),1,1)}
  if(e.type=='sub'){if(fast)return;o.x=String(e.p).split('|')[1];o.y=String(e.a).split('|')[1];return speak(fill(say1('sub'),o),1)}
  if(fast&&['yel','corner','plan','inj'].includes(e.type))return;if(L[e.type])speak(fill(say1(e.type),o),e.type=='pen'||e.type=='red'?2:1,e.type=='pen'?1:0)},
 replay(a){speak(say1('rep')+(a?' '+fill(say1('assist'),{a}):''),1)},kick(p){speak(fill(say1('fkgo'),{p}),1,1)},
 tick(M,speed,fk){if(M.wait||M.done||!box||speed>4)return;const now=performance.now(),ow=M.owner;
  if(M.fl&&M.fl.shot){if(shot!==M.fl&&!shot){shot=M.fl;const n=M.shots?M.shots.at(-1)?.p:'';if(!fk)speak(n?fill(say1('shoot'),{p:n}):'The shot comes in!',1,1)}return}shot=null;
  if(!ow||ow===last)return;const x=ow.t?105-ow.x:ow.x,same=last&&last.t===ow.t,pv=last;last=ow;run=same?run+1:0;const o={p:ow.name,b:pv?.name,t:M.T[ow.t].name},gap=now-runT,m=M.minute();
  if(x>90&&gap>2600){if(speak(fill(say1('box'),o),0,1))runT=now;return}if(gap<(speed>2?5200:3600))return;let k=null;
  if(m>80&&!this.ms.end){this.ms.end=1;k='end'}else if(m>60&&!this.ms.lg&&!M.T[0].score&&!M.T[1].score){this.ms.lg=1;k='long'}else if(!same&&pv&&Math.random()<.5)k='win';else if(x>70)k='att';else if(run>5&&Math.random()<.5)k='flow';else if(same)k='names';
  if(k&&speak(fill(say1(k),o),0))runT=now}};
function prime(){}})();

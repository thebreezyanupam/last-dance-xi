// Match engine. The pitch is 105 x 68. Team 0 attacks towards x=105, team 1 towards x=0.
// Decisions are made in each team's own frame, where it always attacks towards x=105.
const HALF=130; // seconds of play per 45 match minutes
const cl=(v,a,b)=>v<a?a:v>b?b:v,R=Math.random,pick=a=>a[Math.floor(R()*a.length)];
const nm=p=>p.name;
// Free kicks. Aim and the keeper's lean: left, right or power (centre). A right guess by the keeper hurts the chance most.
const FKA=['left','right','power','cross'],FKL=['left','right','power'],fkSkill=p=>Math.min(99,Math.round((p.a.sho+p.a.pas)/2+((p.tr||'').includes('F')?10:0)));
const fkXg=(p,d,aim,lean)=>{let v=cl(.08+(fkSkill(p)-82)*.004,.02,.17)*cl(1.55-d/45,.6,1.2);if(aim=='power')v*=d>25?1.05:.8;if((p.tr||'').includes('P')&&aim=='power')v*=1.2;return lean?v*(lean==aim?.45:1.28):v};
class Match{
 constructor(teams,opt={}){
  this.T=teams.map((t,i)=>({...t,i,tac:{...t.tac},score:0,boost:0,st:{poss:0,shots:0,sot:0,xg:0,pas:0,pc:0,corners:0,fouls:0,yel:0,red:0,tck:0,int:0},subs:0,all:[]}));
  this.T.forEach((t,i)=>{t.mor=t.mor||0;t.ps=t.ps.map((p,j)=>this.mk(p,i,j));t.all=[...t.ps]});
  this.phys=0;this.half=1;this.ev=[];this.shots=[];this.mom=Array.from({length:45},()=>[0,0]);this.done=false;this.ko=opt.ko;this.wx=opt.wx||'clear';this.home=opt.home??-1;this.smart=opt.smart;this.added=0;this.wait='';this.trail=[];
  this.ball={x:52.5,y:34,z:0};this.owner=null;this.fl=null;this.pause=0;this.heatT=0;this.first=R()<.5?0:1;this.lastPass=null;
  this.recalc();this.kickoff(this.first);this.say(0,'Kick-off.','info')}
 mk(src,t,j){const s=FORMS[this.T[t].tac.form][j];return{src,name:src.name,o:src.o,tr:src.tr||'',t,j,pos:s[0],num:src.num||j+1,a:src.a,x:0,y:0,sp:0,stam:src.cond??100,on:true,hurt:src.hurt?1:0,rk:src.role||'',think:0,cool:0,stun:0,run:0,e:{},in:this.minute?this.minute():0,
  s:{mc:0,er:0,g:0,a:0,sh:0,sot:0,xg:0,pa:0,pc:0,kp:0,dr:0,tk:0,in:0,sv:0,fl:0,y:0,r:0,km:0,tch:0,con:0},heat:new Array(96).fill(0)}}
 minute(){const h=this.half;const e=[0,0,45,90,105][h];return Math.min(e+(h>2?15:45),e+this.phys/HALF*45)}
 len(){return this.half>2?HALF/3:HALF}
 clock(){const L=this.len(),o=this.phys-L,e=[0,45,90,105,120][this.half];return o>0?e+'+'+Math.max(1,Math.ceil(o/HALF*45)):''+Math.max(1,Math.min(e,Math.ceil(this.minute())))}
 say(t,text,type,x){this.ev.push({m:Math.max(1,Math.ceil(this.minute())),l:this.clock(),t,text,type,...x})}
 fx(t,x){return t?105-x:x} fy(t,y){return t?68-y:y}
 recalc(){const m=this.minute();for(const T of this.T)T.pace=paceOf(T.ps,T.tac.form);for(const T of this.T)T.pf=planFit(T,this.T[1-T.i]);for(const T of this.T)for(const p of T.ps){const r=roleOf(p.pos,p.rk);p.fx=r[4];p.suit=[...r[3]].some(c=>p.tr.includes(c))}for(const T of this.T)if(T.chem){const ids=T.ps.map(p=>p.on?p.src.id:null),k=T.tac.form+ids;if(k!==T.ck){T.ck=k;const c=chemistry(ids,T.tac.form);T.cs=c.score;T.ps.forEach((p,i)=>{p.ch=c.pts[i];p.mates=new Set})
   for(const p of T.ps)for(const q of T.ps)if(p!==q&&p.on&&q.on&&linkOf(p.src.id,q.src.id)?.k==2)p.mates.add(q)}}
  for(const t of this.T){const d=t.mods||{},o=this.T[1-t.i];const tk=t.tk||{},cap=t.ps.find(p=>p.on&&p.src.id===tk.cap)||(tk.cap==null?this.autoCap(t):null),lead=t.ps.filter(p=>p.on&&p.tr.includes('L')).length*.5+(cap?cap.tr.includes('L')?1.2:.5:0);t.capt=cap;
  const und=d.under&&o.rate>t.rate?d.under:0;
  for(const p of t.ps){const f=fit(p.src,p.pos)*(.84+.16*p.stam/100)*(p.hurt==2?.7:p.hurt?.9:1);let add=(d.all||0)+und+Math.min(lead,2.5)+t.boost+(p.src.form||0)+t.pf.v*1.5+levelOf(t.tac)+t.mor*.9+(this.home===t.i?1.2+(m>75&&t.score<=o.score?.8:0):0);
   if(d.clough&&p.o<=75)add+=d.clough;if(d.fergie&&m>=75)add+=6;if(p.tr.includes('C')&&m>=75)add+=5;
   if(d.form&&d.form==t.tac.form)add+=1;if(p.suit)add+=1.5;add+=(p.ch||0)*.8;
   for(const k of['pac','sho','pas','dri','def','phy','gk'])p.e[k]=(79+(p.a[k]-79)*.86+add*.9+(d[k]||0))*f}}}
 autoCap(t){return t.ps.filter(p=>p.on).sort((a,b)=>b.tr.includes('L')-a.tr.includes('L')||b.o-a.o)[0]}
 taker(t,k,auto){const id=(this.T[t].tk||{})[k],p=id==null?null:this.act(t).find(q=>q.src.id===id);return p||auto}
 act(t){return this.T[t].ps.filter(p=>p.on)}
 near(t,x,y,no){let b=null,bd=1e9;for(const p of this.T[t].ps)if(p.on&&p!==no){const d=Math.hypot(p.x-x,p.y-y);if(d<bd){bd=d;b=p}}return[b,bd]}
 give(p){this.owner=p;this.fl=null;if(this.poss!==p.t)this.poss=p.t;p.think=(.26+R()*.42)*(1.2-.2*this.T[p.t].tac.tempo);p.car=0;p.s.tch++;this.ball.x=p.x;this.ball.y=p.y;this.ball.z=0}
 kickoff(t){this.owner=null;this.fl=null;this.ball={x:52.5,y:34,z:0};this.poss=t;for(const T of this.T)for(const p of T.ps)if(p.on){const s=FORMS[T.tac.form][p.j];p.set=[this.fx(T.i,Math.min(50,s[1]*62)),this.fy(T.i,s[2]*68)];if(this.phys<.1){p.x=p.set[0];p.y=p.set[1]}}
  this.stop(this.phys<.1?1.3:2.1,()=>{const f=this.act(t).sort((a,b)=>LINE[b.pos]-LINE[a.pos])[0];f.x=52.5;f.y=34;this.give(f)})}
 stop(s,fn){this.pause=s;this.after=fn}
 line(t){ // offside line for team t attacking, in its frame
  let a=0,b=0;for(const p of this.T[1-t].ps)if(p.on){const x=this.fx(t,p.x);if(x>a){b=a;a=x}else if(x>b)b=x}return Math.max(b,52)}
 xg(x,y,n){const dx=105-x,d=Math.hypot(dx,y-34);return cl(.60*Math.exp(-d/9.6)*(.3+.7*dx/(d||1))*(n<1.8?.6:n<3.5?.8:1),.004,.5)}
 step(dt){
  if(this.done||this.wait)return;this.phys+=dt;
  const L=this.len();
  if(this.phys>=L){if(!this.added){const n=this.half>2?1:this.half==1?1+Math.floor(R()*2.5):2+Math.floor(R()*3.5);this.added=n*HALF/45;this.say(0,`${n} minute${n>1?'s':''} of added time.`,'info')}
   // never blow the whistle in the middle of an attack
   const over=this.phys-L-this.added,live=this.fl&&this.fl.shot||this.pen||this.sp||this.pause<=0&&this.fx(this.poss,this.ball.x)>66;if(over>=0&&(!live||over>HALF/45*3&&!this.pen&&!(this.fl&&this.fl.shot))){this.endHalf();return}}
  this.heatT+=dt;const tick=this.heatT>=1;if(tick){this.heatT=0;this.recalc()}
  if(this.pause>0){this.pause-=dt;for(const T of this.T)for(const p of T.ps)if(p.on&&p.set)this.go(p,p.set[0],p.set[1],15,dt);
   if(this.fl)this.fly(dt);
   if(this.pause<=0){this.pause=0;this.sp=0;for(const T of this.T)for(const p of T.ps)p.set=null;const f=this.after;this.after=null;f&&f()}return}
  this.T[this.poss].st.poss+=dt;
  const bi=cl(Math.floor(this.minute()/3),0,this.mom.length-1),bx0=this.fx(this.poss,this.ball.x);if(bx0>62)this.mom[bi][this.poss]+=dt*(bx0-60)/90;
  this.move(dt,tick);
  if(this.fl)this.fly(dt);
  else if(this.owner){const p=this.owner;this.ball.x=p.x+(p.t?-.8:.8);this.ball.y=p.y;this.ball.z=0;this.challenge(p,dt);
   if(this.owner===p&&!this.pause&&!this.fl){p.think-=dt;if(p.think<=0)this.decide(p)}}
  else{const[a,da]=this.near(0,this.ball.x,this.ball.y),[b,db]=this.near(1,this.ball.x,this.ball.y);const w=da<db?a:b;if(Math.min(da,db)<1.6){this.give(w)}}}
 go(p,tx,ty,v,dt){const dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy);if(d<.15)return;const m=Math.min(d,v*dt);p.x=cl(p.x+dx/d*m,-1,106);p.y=cl(p.y+dy/d*m,-1,69);p.s.km+=m}
 move(dt,tick){
  const B=this.ball,fl=this.fl,gx=fl?fl.x1:B.x,gy=fl?fl.y1:B.y;
  for(const T of this.T){const t=T.i,tac=T.tac,inp=this.poss===t,bx=this.fx(t,gx),by=this.fy(t,gy),S=FORMS[tac.form],dr=(T.mods&&T.mods.drain)||1;
   const off=this.line(t),chase=!this.owner&&(!fl||!fl.to&&!fl.shot)?this.near(t,gx,gy)[0]:null;let pr=[];
   if(!inp&&!(fl&&fl.shot)){const lim=[56,84,105][tac.press];if(bx<lim){pr=T.ps.filter(p=>p.on&&p.pos!='GK'&&p.stun<=0).sort((a,b)=>Math.hypot(a.x-B.x,a.y-B.y)-(a.fx.pr||0)-Math.hypot(b.x-B.x,b.y-B.y)+(b.fx.pr||0)).slice(0,tac.press==2||bx<34?2:1)}}
   for(const p of T.ps){if(!p.on)continue;p.cool-=dt;p.stun-=dt;p.run-=dt;
    let[,sx,sy]=S[p.j],tx,ty,v=(4.3+p.e.pac*.041)*(p.stun>0?.35:1)*(this.wx=='snow'?.93:1);
    if(p===this.owner){ // carry
     const x=this.fx(t,p.x),y=this.fy(t,p.y);if(p.pos=='GK')continue;const[o]=this.near(1-t,p.x+(t?-3:3),p.y);const oy=this.fy(t,o.y),ox=this.fx(t,o.x);
     tx=x+6;ty=y+(x>74?(34-y)*.35:0);if(ox>x-1&&Math.hypot(ox-x,oy-y)<7)ty+=oy>y?-4:4;ty=cl(ty,3,65);if(x>99)tx=x;v*=.72}
    else if(fl&&fl.to===p){tx=this.fx(t,fl.x1);ty=this.fy(t,fl.y1);v*=1.15}
    else if(p.pos=='GK'){tx=cl(3+bx*.12+(tac.line-1)*2+(inp&&bx>30?p.fx.x||0:0),2,24);ty=34+(by-34)*(bx<35?.28:.12);if(fl&&fl.shot&&fl.t!==t){tx=2;ty=34+cl(by-34,-3.4,3.4)}}
    else if(pr.includes(p)){tx=this.fx(t,B.x)-.6;ty=this.fy(t,B.y);v*=1.04;p.stam-=dt*.03}
    else if(inp){const w=[.86,.95,1.02][tac.width];tx=sx*84+(bx-50)*.56+(tac.ment-2)*3.2+5+(p.fx.x||0);ty=34+(sy-.5)*66*w*(p.fx.w||1)+(by-34)*.14;const l=LINE[p.pos];
     if(l==1&&(p.pos=='CB'))tx=Math.min(tx,58+tac.ment*2);if(l>=3&&bx>66)ty+=(34-ty)*.28;
     if(p.run<=-2&&(l>=2||p.fx.run>1)&&R()<dt*(.16+.06*tac.ment)*(l<=2?.5:1)*(p.fx.run??1))p.run=1.4+R();
     if(p.run>0){tx+=16;ty+=(34-ty)*.25;v*=1.08}
     tx=Math.min(tx,Math.max(off-.4,bx),99+(l==4?2:0))}
    else{const l=LINE[p.pos];tx=sx*66+(bx-52)*.46+(tac.line-1)*4+(tac.ment-2)*2.6+1+(p.fx.d||0);ty=34+(sy-.5)*68*.66+(by-34)*.36;
     if(l==1)tx=cl(Math.min(tx,bx-2),5,60);else tx=Math.max(tx,9);
     if(l<=2){let q=null,qd=10;for(const o of this.T[1-t].ps)if(o.on){const d=Math.hypot(this.fx(t,o.x)-tx,this.fy(t,o.y)-ty);if(d<qd){qd=d;q=o}}
      if(q){const qx=this.fx(t,q.x),qy=this.fy(t,q.y);const k=l==1?.55:.32;tx+=(qx-1.2-tx)*k;ty+=(qy+(34-qy)*.06-ty)*k}}}
    if(p===chase){tx=this.fx(t,B.x);ty=this.fy(t,B.y)}
    this.go(p,this.fx(t,tx),this.fy(t,ty),v,dt);
    p.stam=Math.max(12,p.stam-dt*(.135+.04*tac.press+.018*tac.tempo)*.8*dr*(this.wx=='heat'?1.35:1)*(p.pos=='GK'?.25:1)*(p.tr.includes('E')?.55:p.tr.includes('V')?1.65:1)*(p.fx.st||1)*(T.fresh||1));
    if(tick){const hx=cl(Math.floor(this.fx(t,p.x)/105*12),0,11),hy=cl(Math.floor(this.fy(t,p.y)/68*8),0,7);p.heat[hx*8+hy]++}}}}
 fly(dt){const f=this.fl,B=this.ball;f.k+=dt/f.T;const k=Math.min(1,f.k);B.x=f.x0+(f.x1-f.x0)*k;B.y=f.y0+(f.y1-f.y0)*k;B.z=(f.h?4*f.h*k*(1-k):0)+(f.z1||0)*k;if(f.k>=1){this.fl=null;f.end()}}
 kick(x1,y1,sp,h,end,x={}){const B=this.ball,d=Math.hypot(x1-B.x,y1-B.y);this.owner=null;this.fl={x0:B.x,y0:B.y,x1,y1,k:0,T:Math.max(.12,d/sp),h,end,...x}}
 challenge(p){if(p.pos=='GK')return;const o=1-p.t,T=this.T[o];
  for(const q of T.ps){if(!q.on||q.cool>0||q.stun>0||q.pos=='GK')continue;if(Math.hypot(q.x-p.x,q.y-p.y)>1.9)continue;q.cool=.9;
   const own=this.fx(p.t,p.x),win=cl(.33+(q.e.def*.75+q.e.phy*.25-p.e.dri*.8-p.e.phy*.2)*.0065,.08,.72),foul=.13*(q.tr.includes('H')?1.8:1)*(own>88?.32:1)*(this.wx=='rain'?1.25:1),r=R();if(!p.hurt&&R()<.0035+(p.stam<45?.004:0))this.injure(p);
   if(r<foul){this.foul(q,p);return}
   if(r<foul+win*(1-foul)){q.s.tk++;T.st.tck++;p.stun=.7;p.s.lost=(p.s.lost||0)+1;this.loss={p,at:this.phys};this.lastPass=null;this.give(q);q.think+=.2;return}
   p.s.dr++;q.stun=.9;p.think=Math.min(p.think,.35);if(own>85&&R()<.25)p.think=0;return}}
 injure(p){if(p.pos=='GK'||this.T[p.t].ps.filter(q=>q.hurt==2).length||this.T[p.t].all.filter(q=>q.hurt==2).length>1)return;p.hurt=2;this.say(p.t,`${nm(p)} is hurt and limping.`,'inj',{p:nm(p)});this.recalc()}
 foul(q,p){if(!p.hurt&&R()<.025)this.injure(p);const o=q.t,t=p.t,x=this.fx(t,p.x),y=this.fy(t,p.y),T=this.T[o];q.s.fl++;T.st.fouls++;let card='';const hot=q.tr.includes('H')?1.6:1;
  if(R()<.012*hot)card='red';else if(R()<.2*hot)card=q.s.y?'red':'yel';
  if(card){if(card=='yel'){q.s.y++;T.st.yel++;this.say(o,`Yellow card: ${nm(q)}.`,'yel')}else{q.s.r=1;T.st.red++;q.on=false;this.say(o,`Red card! ${nm(q)} is sent off.`,'red')}}
  this.owner=null;this.ball.x=p.x;this.ball.y=p.y;this.ball.z=0;this.lastPass=null;
  if(x>88.5&&Math.abs(y-34)<20){this.say(t,`Penalty to ${this.T[t].name}! ${nm(q)} brings down ${nm(p)}.`,'pen');this.penalty(t);return}
  if(x>72&&Math.hypot(105-x,y-34)<31){const k0=this.act(t).sort((a,b)=>(b.e.sho+b.e.pas+(b.tr.includes('F')?18:0))-(a.e.sho+a.e.pas+(a.tr.includes('F')?18:0)))[0],k=this.taker(t,'fk',k0),bx=p.x,by=p.y;this.say(t,`Free kick in a good spot. ${nm(k)} stands over it.`,'fk',{p:nm(k)});
   {const gx=this.fx(t,105),L=Math.hypot(gx-bx,34-by)||1,ux=(gx-bx)/L,uy=(34-by)/L;k.set=[bx-ux*1.3+uy*1.5,by-uy*1.3-ux*1.5];const W=this.act(o).filter(z=>z.pos!='GK').sort((a,b)=>Math.hypot(a.x-bx,a.y-by)-Math.hypot(b.x-bx,b.y-by));W.slice(0,4).forEach((z,i)=>z.set=[bx+ux*8+uy*(i-1.5)*1.5,by+uy*8-ux*(i-1.5)*1.5]);W.slice(4,9).forEach((z,i)=>z.set=[this.fx(t,94+i%2*3),this.fy(t,24+i*5)]);this.act(t).filter(z=>z!==k&&LINE[z.pos]>=2).forEach((z,i)=>z.set=[this.fx(t,92+i%3*3),this.fy(t,22+i*5)])}
   const ks=this.act(t).filter(z=>z.pos!='GK').sort((a,b)=>fkSkill(b.src)-fkSkill(a.src)).slice(0,4);if(!ks.includes(k)&&k.pos!='GK')ks[3]=k;this.sp=1;this.poss=t;this.stop(1.7,()=>{this.fkd={t,k,d:Math.round(Math.hypot(105-x,y-34)),ks};if(this.inter)this.wait='fk';else this.fkResult()});return}
  this.stop(.7,()=>{p.on?this.give(p):this.give(this.near(t,this.ball.x,this.ball.y)[0])})}
 fkResult(aim,lean,id){const F=this.fkd;if(!F)return;this.wait='';this.fkd=null;const t=F.t;let k=F.k;const q=id==null?null:this.act(t).find(z=>z.src.id===id&&z.pos!='GK');if(q&&q!==k){[q.x,k.x]=[k.x,q.x];[q.y,k.y]=[k.y,q.y];k=q}if(!k.on||!this.T[t].ps.includes(k))k=this.act(t)[1];
  aim=FKA.includes(aim)?aim:R()<.35?'cross':pick(FKL);lean=FKL.includes(lean)?lean:pick(FKL);k.set=[this.ball.x,this.ball.y];this.sp=1;this.owner=null;this.stop(.5,()=>{k.x=this.ball.x;k.y=this.ball.y;this.owner=k;this.poss=t;k.s.tch++;if(aim=='cross')this.cross(k);else this.shoot(k,fkXg(k.src,F.d,aim,lean),'fk',null,aim)})}
 penResult(res){const{t,k}=this.pen;this.wait='';this.pen=null;k.x=this.ball.x;k.y=34;this.owner=k;this.poss=t;this.shoot(k,.76,'pen',res)}
 penalty(t){const k=this.taker(t,'pen',this.act(t).sort((a,b)=>b.e.sho-a.e.sho)[0]),sx=this.fx(t,94);this.ball.x=sx;this.ball.y=34;
  for(const T of this.T)for(const p of T.ps)if(p.on){const T0=T.i==t;p.set=p===k?[this.fx(t,92),34]:p.pos=='GK'&&!T0?[this.fx(t,104.5),34]:[this.fx(t,84-R()*5),12+R()*44];if(p.pos=='GK'&&T0)p.set=null}
  this.pen={t,k};this.stop(2.4,()=>{if(this.inter)this.wait='pen';else this.penResult()})}
 decide(p){const t=p.t,T=this.T[t],tac=T.tac,x=this.fx(t,p.x),y=this.fy(t,p.y),[,n]=this.near(1-t,p.x,p.y);
  const xg=p.pos=='GK'?0:this.xg(x,y,n),V=(a,b,m)=>.04+.07*(a/105)**2+.72*this.xg(a,b,m);
  let best=null,bv=-1;const off=this.line(t);
  for(const q of T.ps){if(!q.on||q===p||(q.pos=='GK'&&x>30))continue;let qx=this.fx(t,q.x),qy=this.fy(t,q.y);const lead=q.run>0?5:1.5;const tx=Math.min(qx+lead,102),d=Math.hypot(tx-x,qy-y);if(d<4||d>48)continue;
   const[,qn]=this.near(1-t,q.x,q.y);let block=0;const loft=d>24;
   for(const o of this.T[1-t].ps){if(!o.on)continue;const ox=this.fx(t,o.x),oy=this.fy(t,o.y),u=((ox-x)*(tx-x)+(oy-y)*(qy-y))/(d*d);if(u<.08||u>1.02)continue;const l=Math.hypot(x+u*(tx-x)-ox,y+u*(qy-y)-oy);if(l<3.2)block+=(loft&&u<.8?.03:.115)*(1-l/3.6)*(.4+o.e.def/115)}
   const mate=p.mates&&p.mates.has(q);const P=cl((mate?1.01:.985)-d*.0052+(p.e.pas-79)*.0042-block-(n<2?.05:0)-(qn<2?.05:0)-(this.wx=='rain'?.02:this.wx=='snow'?.035:0)-(this.wx=='wind'&&loft?.08:0),.15,.97);
   const back=tx<x-3;let val=P*V(tx,qy,qn)-(1-P)*(.03+.04*(1-x/105));
   val*=1+(back?-.12:.02)*(tac.ment-1)+(d>22?.1*(tac.pass-1)+(p.fx.lg||0):0)+(q.fx.ask||1)-1+(mate?.05:0)+(R()-.5)*.6;if(loft&&tac.pass==0)val*=.75;if(back&&d>18)val*=.7;if(q.pos=='GK'&&n>4)val*=.5;
   if(val>bv){bv=val;best={q,tx,qy,P,d,loft,qx}}}
  const eager=(LINE[p.pos]==1?(p.pos=='CB'?.45:.7):1)+(p.fx.sh||0)+(tac.ment-2)*.05+(p.tr.includes('P')&&x>88?.1:0);
  if(xg>.03&&xg*eager*1.25>bv*(.7+R()*.55)||x>99&&xg>.05){this.shoot(p,xg);return}
  const spc=n>3.5,keep=cl(spc?.95:n>2.2?.72:.5+(p.e.dri-80)*.012,.2,.97),dv=(keep*V(Math.min(x+5,101),y,Math.max(n-1,1.5))-(1-keep)*.06)*(1-.16*(p.car||0))*(p.fx.car||1)*(p.pos=='CB'?.72:1);
  if(p.pos!='GK'&&dv>bv*(1+tac.tempo*.08)&&x<99&&R()<.8){p.car=(p.car||0)+1;p.think=.32+R()*.25;return}
  if(!best){p.think=.2;return}
  if(x>78&&Math.abs(y-34)>17&&R()<.3*(p.fx.cr??1)){this.cross(p);return}
  this.pass(p,best)}
 pass(p,b){const t=p.t,T=this.T[t],q=b.q;p.s.pa++;T.st.pas++;const x1=this.fx(t,b.tx),y1=this.fy(t,b.qy),sp=b.loft?23:19+T.tac.tempo*2,h=b.loft?5:0;
  if(q.run>0&&b.qx>this.line(t)-.2&&R()<.16){this.kick(x1,y1,sp,h,()=>{T.st.off=(T.st.off||0)+1;this.lastPass=null;this.stop(.7,()=>this.give(this.near(1-t,this.ball.x,this.ball.y)[0]))},{to:q,t});return}
  if(R()<b.P){this.kick(x1,y1,sp,h,()=>{p.s.pc++;T.st.pc++;this.lastPass={p,q,at:this.phys};if(q.on&&Math.hypot(q.x-x1,q.y-y1)<2.8){this.give(q);if(this.fx(t,x1)>90)q.think=.1}},{to:q,t});return}
  this.lastPass=null;
  if(R()<.16){const ey=b.qy>34?69:-1;this.kick(x1,this.fy(t,ey),sp,h,()=>{const r0=this.near(1-t,this.ball.x,this.ball.y)[0];r0.set=[this.ball.x,cl(this.ball.y,1,67)];this.stop(1,()=>{const r=r0.on?r0:this.near(1-t,this.ball.x,this.ball.y)[0];r.x=this.ball.x;r.y=cl(this.ball.y,1,67);this.give(r)})},{t});return}
  // intercepted by the defender closest to the lane
  let w=null,wd=1e9;for(const o of this.T[1-t].ps)if(o.on){const u=cl(((o.x-p.x)*(x1-p.x)+(o.y-p.y)*(y1-p.y))/(b.d*b.d),.2,1),d=Math.hypot(p.x+u*(x1-p.x)-o.x,p.y+u*(y1-p.y)-o.y);if(d<wd){wd=d;w=[o,u]}}
  const[o,u]=w,ix=p.x+u*(x1-p.x),iy=p.y+u*(y1-p.y);this.kick(ix,iy,sp,h,()=>{o.s.in++;this.T[1-t].st.int++;this.loss={p,at:this.phys};if(o.on&&Math.hypot(o.x-ix,o.y-iy)<2.8)this.give(o);else this.poss=1-t},{to:o,t})}
 cross(p,corner){const t=p.t,T=this.T[t];p.s.pa++;T.st.pas++;const air=q=>q.e.phy+(q.tr.includes('A')?12:0)+(q.fx.air||0)+((T.mods&&T.mods.air)||0);
  const c=this.act(t).filter(q=>q!==p&&q.pos!='GK').map(q=>[q,air(q)*.5+q.e.sho*.35+R()*30-Math.hypot(this.fx(t,q.x)-97,this.fy(t,q.y)-34)*.9]).sort((a,b)=>b[1]-a[1])[0][0];
  const D0=this.act(1-t).filter(q=>q.pos!='GK').map(q=>[q,q.e.phy*.5+q.e.def*.5+(q.tr.includes('A')?10:0)+R()*26-Math.hypot(q.x-c.x,q.y-c.y)*.9]).sort((a,b)=>b[1]-a[1])[0][0];
  const P=cl(.31+(p.e.pas-80)*.006+(air(c)-D0.e.phy*.6-D0.e.def*.4)*.006,.1,.62)*(this.wx=='wind'?.82:1),cx0=this.fx(t,c.x),cy0=this.fy(t,c.y),x1=this.fx(t,cl(cx0+(96-cx0)*.55,88,100)+R()*2-1),y1=this.fy(t,cl(cy0+(34-cy0)*.4,24,44)+R()*3-1.5);
  this.sp=0;this.kick(x1,y1,20,7,()=>{const D=this.act(1-t).filter(q=>q.pos!='GK').sort((a,b)=>Math.hypot(a.x-x1,a.y-y1)-Math.hypot(b.x-x1,b.y-y1))[0];if(R()<P&&Math.hypot(c.x-x1,c.y-y1)<4.5){p.s.pc++;T.st.pc++;c.x=x1;c.y=y1;this.lastPass={p,q:c,at:this.phys};this.owner=c;this.poss=t;c.s.tch++;this.shoot(c,.055+Math.max(0,air(c)-75)*.0022+R()*.05,'head')}
   else if(R()<.3){const g=this.act(1-t).find(q=>q.pos=='GK');g.x=x1;g.y=y1;this.lastPass=null;this.give(g)}
   else{D.x=x1;D.y=y1;this.lastPass=null;this.owner=D;const cx=this.fx(t,72+R()*14),cy=8+R()*52;this.kick(cx,cy,20,5,()=>{this.poss=1-t},{t:1-t})}},{t,to:c})}
 corner(t){const T=this.T[t];T.st.corners++;const top=R()<.5,cy=top?67.5:.5;this.ball.x=this.fx(t,104.6);this.ball.y=this.fy(t,cy);this.owner=null;
  const k=this.taker(t,'cor',null)||this.act(t).filter(p=>p.pos!='GK'&&p.pos!='CB').sort((a,b)=>b.e.pas+(b.tr.includes('F')?15:0)-a.e.pas-(a.tr.includes('F')?15:0))[0]||this.act(t)[1];
  this.say(t,`Corner to ${T.name}. ${nm(k)} takes it.`,'corner',{p:nm(k)});
  let n=0;for(const p of T.ps)if(p.on){const l=LINE[p.pos];p.set=p===k?[this.ball.x,this.ball.y]:l==0?[this.fx(t,30),34]:p.pos=='RB'||p.pos=='LB'?[this.fx(t,62),this.fy(t,p.pos=='RB'?46:22)]:[this.fx(t,92+(n*3.7)%9),this.fy(t,24+(n++*5.3)%21)]}
  n=0;for(const p of this.T[1-t].ps)if(p.on)p.set=p.pos=='GK'?[this.fx(t,103.5),34]:p.pos=='ST'?[this.fx(t,66),this.fy(t,26+n*7)]:[this.fx(t,95+(n*3.1)%8),this.fy(t,23+(n++*4.7)%23)];
  this.sp=1;this.poss=t;this.stop(2.3,()=>{k.x=this.ball.x;k.y=this.ball.y;this.owner=k;k.s.tch++;this.cross(k,true)})}
 shoot(p,xg,kind='',force,aim){const t=p.t,T=this.T[t],O=this.T[1-t],gk=this.act(1-t).find(q=>q.pos=='GK');const lp=this.lastPass&&this.lastPass.q===p&&this.phys-this.lastPass.at<4?this.lastPass.p:null;
  p.s.sh++;p.s.xg+=xg;T.st.shots++;T.st.xg+=xg;if(lp){lp.s.kp++}
  const g=gk?gk.e.gk:45,fin=kind=='head'?p.e.phy*.5+p.e.sho*.5:p.e.sho;
  let pg=kind=='pen'?cl(.77+(fin-80)*.005-(g-80)*.006,.5,.92):cl(xg*1.12*Math.exp((fin-76)*.015)*Math.exp(-(g-78)*.017)*(this.wx=='rain'?1.07:1),.003,.75);
  const r=R();let res;if(r<pg)res='goal';else{const q=R();if(kind=='pen')res=q<.7?'save':'off';else res=q<.36?'save':q<.60?'block':'off';if(res=='save'&&!gk)res='off'}if(force)res=force;if(res!='goal'&&xg>.12&&kind!='pen')p.s.mc++;
  const ll=this.loss;if(ll&&ll.p.t!==t&&this.phys-ll.at<5&&this.phys>=ll.at)ll.p.s.er++;this.loss=null;
  const sx=this.fx(t,p.x),sy=this.fy(t,p.y),sh={t,x:p.x,y:p.y,xg,res,p:p.name,m:Math.ceil(this.minute())};this.shots.push(sh);
  this.mom[cl(Math.floor(this.minute()/3),0,44)][t]+=xg*2.2+.12;
  const zc=Math.floor(R()*3),za=(kind=='head'||R()<.35?0:3)+zc,zd=res=='save'?za:(R()<.45?zc:Math.floor(R()*3))+(R()<.5?0:3),sc={k:p.name,num:p.num,g:gk?gk.name:'',d:Math.round(105-sx),y:Math.round(sy-34),r:res=='block'?'save':res,a:za,v:zd,h:kind=='head'?1:kind=='fk'?2:0,x:Math.round(xg*100)};
  const sd=aim=='left'?-1:aim=='right'?1:0,yo=aim?(res=='off'?(sd?sd*(4.4+R()*2):(R()-.5)*5):sd?sd*(2.3+R()*.9):(R()-.5)*3):res=='off'?(R()<.5?-1:1)*(4.6+R()*5):(R()-.5)*6.6,z1=res=='block'?0:res=='off'?(Math.abs(yo)<3.7?4.6+R()*2:R()*3.4):za<3?2.3+R()*.5:.35;
  let bx=105,by=34+yo;let bl=null;if(res=='block'){bl=this.near(1-t,p.x+(t?-4:4),p.y)[0];bx=Math.min(sx+3,103);by=sy+(34-sy)*.2}
  if(res=='save'&&gk){bx=103.4;}
  if(res=='goal')bx=107;
  if(res=='goal'||res=='save'){p.s.sot++;T.st.sot++}
  this.kick(this.fx(t,bx),this.fy(t,by),kind=='head'?19:27,kind=='fk'?3:kind=='head'?1:.6,()=>{this.lastPass=null;
   if(res=='goal'){T.score++;p.s.g++;T.mor=cl(T.mor+.3,-1,1);O.mor=cl(O.mor-.25,-1,1);if(lp)lp.s.a++;for(const q of O.ps)if(q.on&&LINE[q.pos]<2)q.s.con++;
    const how=kind=='pen'?' from the spot':kind=='fk'?' with the free kick':kind=='head'?' with a header':xg<.05?' from distance':xg>.3?' from close range':'';
    this.say(t,`GOAL! ${nm(p)} scores${how}.${lp?` Assist: ${nm(lp)}.`:''}`,'goal',{p:p.name,a:lp?lp.name:'',s:this.T.map(q=>q.score),sc:kind=='pen'?0:sc});
    this.stop(.5,()=>this.kickoff(1-t));return}
   if(res=='save'){gk.s.sv++;gk.y=this.ball.y;gk.x=this.fx(t,103);if(xg>.12||kind=='pen')this.say(1-t,`${nm(gk)} saves from ${nm(p)}${kind=='pen'?'. Penalty saved!':''}`,'save',{sc:xg>.17&&kind!='pen'?sc:0});const z=R();
    if(z<.45)this.give(gk),gk.think=.8;else if(z<.8)this.corner(t);else this.kick(this.fx(t,94+R()*5),this.fy(t,24+R()*20),11,1,()=>{},{t});return}
   if(res=='block'){if(R()<.4)this.corner(t);else{bl.s.in++;this.poss=1-t;this.kick(cl(this.ball.x+(t?1:-1)*(4+R()*7),2,103),cl(this.ball.y+(R()-.5)*14,2,66),10,1.5,()=>{},{t:1-t})}return}
   if(xg>.15||kind=='pen')this.say(t,`${nm(p)} misses ${kind=='pen'?'the penalty':'a big chance'}.`,'miss',{sc:kind=='pen'?0:sc});
   const g1=this.act(1-t).find(q=>q.pos=='GK')||this.act(1-t)[0];g1.set=[this.fx(t,99),34];this.stop(1.4,()=>{const g2=g1;g2.x=this.fx(t,99);g2.y=34;this.give(g2);g2.think=.5})},{t,shot:true,xg,z1,fk:kind=='fk'})}
 endHalf(){const lv=this.T[0].score===this.T[1].score;this.pause=0;this.fl=null;this.owner=null;
  if(this.half==1){this.say(0,`Half-time: ${this.T[0].score}-${this.T[1].score}.`,'info');this.wait='ht'}
  else if(this.half==2){if(this.ko&&lv){this.say(0,'Level after 90 minutes. Extra time.','info');this.wait='et'}else this.finish()}
  else if(this.half==3){this.say(0,'Half-time in extra time.','info');this.next()}
  else if(lv){this.say(0,'Still level. It goes to penalties.','info');this.wait='pens'}else this.finish()}
 next(){this.wait='';this.half++;this.phys=0;this.added=0;this.sp=0;for(const T of this.T)for(const p of T.ps)p.stam=Math.min(100,p.stam+3);this.say(0,(this.half==2?'Second half.':'Extra time.')+' The teams change ends.','info');if(this.smart&&this.half==2&&this.T[0].pf.v>1.5&&R()<.6){const T=this.T[1],o=this.T[0];let b=null,bv=planFit(T,o).v-o.pf.v;for(const k in PRESETS){if(k=='bus')continue;const c={...T,tac:{...T.tac,...presetTac(k)}},v=planFit(c,o).v-planFit(o,c).v;if(v>bv+1){bv=v;b=k}}if(b){Object.assign(T.tac,presetTac(b));T.base=T.tac.ment;this.recalc();this.say(1,`${T.name} have changed their approach: ${PRESETS[b][0]}.`,'plan')}}this.kickoff(this.half%2?this.first:1-this.first)}
 finish(){this.say(0,`Full-time: ${this.T[0].score}-${this.T[1].score}.`,'info');this.done=true}
 sub(t,j,src){const T=this.T[t],o=T.ps[j],n=this.mk(src,t,j);n.x=52.5;n.y=0;(this.ghosts=this.ghosts||[]).push({x:o.x,y:o.y,num:o.num,t});o.out=this.minute();o.on=false;T.ps[j]=n;T.all.push(n);T.subs++;if(this.owner===o)this.owner=n;if(this.fl&&this.fl.to===o)this.fl.to=null;if(this.lastPass&&this.lastPass.q===o)this.lastPass=null;
  if(this.after&&this.pause>0){this.after=()=>this.give(this.near(this.poss,this.ball.x,this.ball.y)[0])}
  this.recalc();this.say(t,`Sub: ${nm(n)} on, ${nm(o)} off.`,'sub',{p:n.num+'|'+nm(n),a:o.num+'|'+nm(o)})}
 swap(t,a,b){const T=this.T[t],S=FORMS[T.tac.form],x=T.ps[a];T.ps[a]=T.ps[b];T.ps[b]=x;for(const j of[a,b]){T.ps[j].j=j;T.ps[j].pos=S[j][0]}this.recalc()}
 shape(t,form,ps){const T=this.T[t];T.tac.form=form;T.ps=ps;ps.forEach((p,j)=>{p.j=j;p.pos=FORMS[form][j][0]});this.recalc()}
 role(t,id,k){const p=this.T[t].ps.find(q=>q.src.id===id);if(p){p.rk=k;p.src.role=k;this.recalc()}}
 rating(p){const s=p.s,T=this.T[p.t],O=this.T[1-p.t],d=LINE[p.pos]<2;let r=6.1+s.g*1.05+s.a*.75+(s.sot-s.g)*.12+s.kp*.14+s.pc*.022-(s.pa-s.pc)*.05+s.tk*.14+s.in*.09+s.dr*.05+s.sv*.24-(s.lost||0)*.05-s.er*.3-s.mc*.12-s.con*(d?.28:0)-s.y*.3-s.r*1.6;
  if(d&&O.score==0&&this.minute()>60)r+=.6;if(this.done)r+=T.score>O.score?.3:T.score<O.score?-.2:0;return Math.round(cl(r,3,10)*10)/10}
 // best change for team t from this bench: who looks tired or is having a bad game, and who would do better
 advise(t,bench,skip={}){const m=this.minute();if(!bench.length)return null;const hurt=this.T[t].ps.some(p=>p.on&&p.hurt==2);if(m<50&&!hurt)return null;const eff=(p,pos,st)=>p.o*fit(p,pos)*(.84+.16*st/100);let best=null;
  for(const p of this.T[t].ps){if(!p.on||p.pos=='GK'||m-p.in<20&&p.in||skip[p.src.id]>m)continue;if(m<50&&p.hurt!=2)continue;const r=this.rating(p),s=p.s,why=[];let bad=Math.max(0,6.2-r)*2.2;if(p.hurt==2){bad+=40;why.push('he is injured')}
   if(p.stam<66)why.push(`energy is down to ${Math.round(p.stam)}%`);if(s.mc>=2){bad+=(s.mc-1)*1.6;why.push(`missed ${s.mc} good chances`)}if(s.er){bad+=s.er*1.4;why.push(s.er>1?`${s.er} mistakes led to shots`:'his mistake led to a shot')}
   if((s.lost||0)>=5){bad+=1;why.push(`lost the ball ${s.lost} times`)}if(s.y&&p.tr.includes('H')){bad+=1.5;why.push('risks a second yellow')}if(r<6)why.push(`rated only ${r.toFixed(1)}`);
   if(!why.length)continue;const cur=eff(p.src,p.pos,p.stam)-bad;
   for(const b of bench){if(b.pos[0]=='GK')continue;const g=eff(b,p.pos,b.cond??100)-cur;if(g>(m<60?3:1)&&(!best||g>best.g))best={g,p,b,why:why.slice(0,2)}}}
  return best}
 ai(t){const T=this.T[t],m=this.minute(),d=T.score-this.T[1-t].score,b=T.base||(T.base=T.tac.ment);T.tac.ment=m>65&&d<0?Math.min(4,b+1+(m>80?1:0)):m>70&&d>0?Math.max(0,b-1):b}
 run(){let g=0;while(!this.done&&g++<9e4){if(this.wait=='pens')return;if(this.wait)this.next();this.step(.1);if(g%300==0)this.ai(1)}}
}
if(typeof module!='undefined')module.exports={Match};

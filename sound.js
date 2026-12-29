// All sound is made in the browser: crowd, whistle, kicks, rain. No audio files.
const SND=(()=>{let ac=null,out,crowd,crowdF,rain,on=true,want=.05;try{on=localStorage.getItem('last-dance-xi-mute')!=='1'}catch(e){}
 const noise=s=>{const b=ac.createBuffer(1,ac.sampleRate*s,ac.sampleRate),d=b.getChannelData(0);let p=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;p=.97*p+.03*w;d[i]=p*6*.6+w*.12}return b};
 const init=()=>{if(ac){if(ac.state!='running')ac.resume().catch(()=>{});return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;try{ac=new C()}catch(e){return}out=ac.createGain();out.gain.value=on?.9:0;out.connect(ac.destination);
  const loop=(f,q,type)=>{const s=ac.createBufferSource();s.buffer=noise(4);s.loop=true;const fl=ac.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=ac.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(out);s.start();return[g,fl]};[crowd,crowdF]=loop(650,.6,'bandpass');[rain]=loop(4200,.4,'highpass')};
 const ok=()=>ac&&on&&ac.state=='running';
 const tone=(f,t,d,v,type='sine',f2)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.setValueAtTime(v,t+Math.max(.012,d-.05));g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)};
 const swell=(v,d,f)=>{const t=ac.currentTime;crowd.gain.cancelScheduledValues(t);crowd.gain.setTargetAtTime(v,t,.12);crowd.gain.setTargetAtTime(want,t+d,.9);crowdF.frequency.cancelScheduledValues(t);crowdF.frequency.setTargetAtTime(f,t,.15);crowdF.frequency.setTargetAtTime(650,t+d,.8);swell.t=t+d};
 return{init,get on(){return on},toggle(){on=!on;try{localStorage.setItem('last-dance-xi-mute',on?'0':'1')}catch(e){}init();if(out)out.gain.setTargetAtTime(on?.9:0,ac.currentTime,.05);return on},
  level(v){want=.05+v*.3;if(ok()&&ac.currentTime>(swell.t||0))crowd.gain.setTargetAtTime(want,ac.currentTime,.5)},
  rain(v){if(ac)rain.gain.setTargetAtTime(v?.05:0,ac.currentTime,.5)},quiet(){want=0;if(ac){crowd.gain.setTargetAtTime(0,ac.currentTime,.4);rain.gain.setTargetAtTime(0,ac.currentTime,.4)}},
  whistle(n=1,long){if(!ok())return;let t=ac.currentTime;for(let i=0;i<n;i++){const d=i==n-1&&long?.7:.22;for(const f of[2350,2440])tone(f,t,d,.07,'square');tone(28,t,d,.02,'square');t+=d+.13}},
  kick(v=.5){if(!ok())return;tone(170,ac.currentTime,.09,.16+v*.3,'sine',55)},
  goal(mine){if(ok()){swell(mine?.95:.6,mine?4:2.4,mine?900:520)}},ooh(){if(ok())swell(.55,.9,420)},cheer(){if(ok())swell(.5,1.2,900)},
  net(){if(ok())tone(900,ac.currentTime,.12,.03,'triangle',300)}}})();

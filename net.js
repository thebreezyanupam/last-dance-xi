/* Connects two phones. Every page talks through free public MQTT relays (plain secure websockets, which work on
   mobile data) and also tries a direct phone-to-phone link with PeerJS. Whichever works is used.
   Each side keeps one state object. Messages: {i:sender, n:number, f:1 whole state | 0 changed keys, s, h:hello, r:resend please, bye}. */
const RELAYS=window.RELAY_URLS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
window.openRoom=async()=>({join:joinRoom});
// a very small MQTT 3.1.1 client: connect, subscribe, publish, ping
function relay(url,topic,onMsg,onState){let ws=null,open=false,dead=false,ping=0,wait=1500,watch=0,heard=0;const enc=new TextEncoder,dec=new TextDecoder;let buf=new Uint8Array(0);
 const str=s=>{const b=enc.encode(s);return[b.length>>8,b.length&255,...b]},pkt=(h,b)=>{const l=[];let n=b.length;do{let d=n%128;n=Math.floor(n/128);if(n)d|=128;l.push(d)}while(n);const o=new Uint8Array(1+l.length+b.length);o[0]=h;o.set(l,1);o.set(b,1+l.length);return o};
 const lose=()=>{if(open){open=false;onState()}clearInterval(ping);clearTimeout(watch);const w=ws;ws=null;if(w){w.onclose=w.onmessage=w.onopen=w.onerror=null;try{w.close()}catch(e){}}if(!dead){setTimeout(go,wait);wait=Math.min(wait*1.6,12000)}};
 const go=()=>{if(dead||ws)return;buf=new Uint8Array(0);try{ws=new WebSocket(url,'mqtt')}catch(e){ws=null;setTimeout(go,8000);return}ws.binaryType='arraybuffer';watch=setTimeout(lose,9000);
  ws.onopen=()=>ws.send(pkt(16,[...str('MQTT'),4,2,0,40,...str('ldx'+Math.random().toString(36).slice(2,14))]));
  ws.onmessage=e=>{heard=Date.now();const a=new Uint8Array(e.data),c=new Uint8Array(buf.length+a.length);c.set(buf);c.set(a,buf.length);buf=c;for(;;){let i=1,l=0,m=1,b;if(buf.length<2)return;do{if(i>=buf.length)return;b=buf[i++];l+=(b&127)*m;m*=128}while(b&128);if(buf.length<i+l)return;const t=buf[0]>>4,p=buf.subarray(i,i+l);
    if(t==2){if(p[1]){lose();return}ws.send(pkt(130,[0,1,...str(topic),0]))}
    else if(t==9){clearTimeout(watch);open=true;wait=1500;clearInterval(ping);ping=setInterval(()=>{if(Date.now()-heard>32000){lose();return}try{ws.send(new Uint8Array([192,0]))}catch(e){}},14000);onState()}
    else if(t==3){const n=p[0]*256+p[1];try{onMsg(JSON.parse(dec.decode(p.subarray(2+n))))}catch(e){}}
    if(!ws)return;buf=buf.slice(i+l)}};
  ws.onclose=ws.onerror=lose};
 go();return{get open(){return open},send(s){if(!open||ws.bufferedAmount>90000)return false;const t=str(topic),d=enc.encode(s),b=new Uint8Array(t.length+d.length);b.set(t);b.set(d,t.length);try{ws.send(pkt(48,b));return true}catch(e){return false}},
  again(){wait=1500;if(ws){lose()}else go()},stop(){dead=true;lose()}}}
async function joinRoom(name,role){
 const host=role=='h',me=Math.random().toString(36).slice(2,10),id='lastdancexi-'+name;let mine={},sent={},n=0,over=false,timer=0,last=0,fullAt=0,hs=[],cs=[],up=null,wake=null,hidAt=0;
 const peers=new Map,direct=new Map; // sender id -> {s, n, seen}; sender id -> open PeerJS connection
 const list=()=>[{peer:'me',sameTab:true,presence:mine},...[...peers].filter(([,p])=>p.s).map(([k,p])=>({peer:k,sameTab:false,presence:p.s}))];
 const tell=()=>{const p=list();hs.forEach(h=>h({peers:p}))};
 const state=()=>{const v=relays.some(r=>r.open)||!!(pj&&pj.open)||direct.size>0;if(v!==up){up=v;cs.forEach(h=>h(v))}};
 const out=m=>{const s=JSON.stringify(m);let ok=false;const all=peers.size>0&&[...peers.keys()].every(k=>direct.has(k)&&direct.get(k).open);for(const c of direct.values())if(c.open)try{c.send(m);ok=true}catch(e){}if(!all||m.h||m.bye)for(const r of relays)ok=r.send(s)||ok;return ok};
 const flush=whole=>{timer=0;if(over)return;last=Date.now();const s={};let any=false;if(whole||last-fullAt>4000){fullAt=last;sent={};for(const k in mine)sent[k]=JSON.stringify(mine[k]);out({i:me,n:++n,f:1,s:mine});return}
  for(const k in mine){const j=JSON.stringify(mine[k]);if(j!==sent[k]){sent[k]=j;s[k]=mine[k];any=true}}for(const k in sent)if(!(k in mine)){delete sent[k];s[k]=null;any=true}if(any)out({i:me,n:++n,f:0,s})};
 const later=()=>{if(!timer)timer=setTimeout(flush,Math.max(20,85-(Date.now()-last)))};
 const gone=k=>{if(peers.delete(k)){const c=direct.get(k);direct.delete(k);try{c&&c.close()}catch(e){}tell()}};
 const got=(m,c)=>{if(over||!m||typeof m!='object'||typeof m.i!='string'||m.i===me||m.i.length>12)return;if(m.bye){gone(m.i);return}let p=peers.get(m.i);if(!p){if(peers.size>5)return;peers.set(m.i,p={s:null,n:0,seen:0});flush(true)}p.seen=Date.now();if(c&&direct.get(m.i)!==c)direct.set(m.i,c);if(m.r)flush(true);
  if(!m.s||typeof m.s!='object'||!(m.n>p.n))return;if(m.f){p.s=m.s;p.n=m.n}else if(p.s&&m.n===p.n+1){const s={...p.s};for(const k in m.s)m.s[k]===null?delete s[k]:s[k]=m.s[k];p.s=s;p.n=m.n}else{if(!p.ask||Date.now()-p.ask>600){p.ask=Date.now();out({i:me,r:1})}return}tell()};
 const relays=RELAYS.map(u=>relay(u,'lastdancexi/7/'+name,m=>got(m),()=>{state();out({i:me,h:1});flush(true)}));
 // the direct link: nice when it works, never required
 let pj=null,calling=0;const wire=c=>{c.on('open',()=>{try{c.send({i:me,n:++n,f:1,s:mine})}catch(e){}fullAt=0;later()});c.on('data',m=>got(m,c));const bad=()=>{for(const[k,q]of direct)if(q===c)direct.delete(k);fullAt=0;later()};c.on('close',bad);c.on('error',bad)};
 const call=()=>{if(host||over||direct.size||!pj||!pj.open||Date.now()-calling<12000)return;calling=Date.now();try{const c=pj.connect(id,{reliable:true,serialization:'json'});if(c)wire(c)}catch(e){}};
 const dial=()=>{if(over||!window.Peer||window.NO_DIRECT)return;const o={debug:0,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}]},...(window.PEER_OPTS||{})};let q;try{q=pj=host?new Peer(id,o):new Peer(o)}catch(e){return}q.on('open',()=>{state();call()});if(host)q.on('connection',c=>wire(c));q.on('disconnected',()=>setTimeout(()=>{if(!over&&pj===q&&!q.destroyed&&q.disconnected)try{q.reconnect()}catch(e){}},2500));q.on('error',e=>{if(pj!==q||over||e.type=='peer-unavailable'||e.type=='webrtc')return;if(!q.open){q.destroy();pj=null;setTimeout(()=>{if(!pj)dial()},9000)}state()})};
 dial();
 const beat=setInterval(()=>{const now=Date.now();for(const[k,p]of peers)if(now-p.seen>9000)gone(k);const s=JSON.stringify({i:me,h:1});for(const r of relays)r.send(s);for(const c of direct.values())if(c.open)try{c.send({i:me,h:1})}catch(e){}if(now-fullAt>4000)flush(true);call();state()},2000);
 // phones cut connections when you leave the page (for example to send the link), so start fresh on return
 const back=()=>{if(over)return;if(document.visibilityState!='visible'){hidAt=Date.now();return}awake();if(hidAt&&Date.now()-hidAt>2500){for(const p of peers.values())p.seen=Date.now();relays.forEach(r=>r.again());if(pj&&!direct.size){const q=pj;pj=null;try{q.destroy()}catch(e){}setTimeout(dial,600)}}hidAt=0};
 const awake=async()=>{try{if(!over)wake=await navigator.wakeLock?.request('screen')}catch(e){}};awake();document.addEventListener('visibilitychange',back);window.addEventListener('online',()=>relays.forEach(r=>r.open||r.again()));
 return{presence(p){mine={...mine};for(const k in p)p[k]===null?delete mine[k]:mine[k]=p[k];later();return Promise.resolve()},
  onPeers(h){hs.push(h);setTimeout(()=>h({peers:list()}));return()=>{hs=hs.filter(q=>q!==h)}},
  onConnection(h){cs.push(h);if(up!==null)setTimeout(()=>h(up));return()=>{cs=cs.filter(q=>q!==h)}},
  info:()=>({relays:relays.filter(r=>r.open).length,direct:direct.size}),
  leave(){out({i:me,bye:1});over=true;clearTimeout(timer);clearInterval(beat);wake?.release?.().catch(()=>{});document.removeEventListener('visibilitychange',back);setTimeout(()=>{relays.forEach(r=>r.stop());pj?.destroy()},250);return Promise.resolve()}}}

/* Connects two phones with PeerJS (WebRTC). The host's id is built from the 4-letter code.
   Each side keeps one state object; the newest copy is sent whenever it changes, plus a heartbeat. */
window.openRoom=async()=>window.Peer?{join:joinRoom}:null;
async function joinRoom(name,role){
 const host=role=='h',id='lastdancexi-'+name,opts={debug:0,...(window.PEER_OPTS||{})};
 let mine={},peer=null,over=false,timer=0,hs=[],cs=[],dirty=false,up=null,wake=null;const links=new Map; // connection -> {presence, seen}
 const list=()=>[{peer:'me',sameTab:true,presence:mine},...[...links].filter(([,l])=>l.presence).map(([c,l])=>({peer:c.connectionId,sameTab:false,presence:l.presence}))];
 const tell=()=>{const p=list();hs.forEach(h=>h({peers:p}))},net=v=>{if(v!==up){up=v;cs.forEach(h=>h(v))}};
 const send=(c,m)=>{if(c.open)try{c.send(m)}catch(e){}};
 const flush=()=>{timer=0;let wait=false;for(const c of links.keys()){if((c.dataChannel?.bufferedAmount||0)>60000){wait=true;continue}send(c,{s:mine})}if(wait)later()};
 const later=()=>{if(!timer)timer=setTimeout(flush,33)};
 const drop=c=>{if(links.delete(c)){try{c.close()}catch(e){}tell()}};
 const wire=c=>{c.on('open',()=>{links.set(c,{seen:Date.now()});send(c,{s:mine})});
  c.on('data',m=>{const l=links.get(c);if(!l||!m||typeof m!='object')return;l.seen=Date.now();if(m.s&&typeof m.s=='object'){l.presence=m.s;tell()}});
  c.on('close',()=>drop(c));c.on('error',()=>drop(c))};
 let calling=0;const call=()=>{if(host||over||links.size||!peer||!peer.open||Date.now()-calling<9000)return;calling=Date.now();const c=peer.connect(id,{reliable:true,serialization:'json'});if(c)wire(c)};
 const start=()=>{if(over)return;peer=host?new Peer(id,opts):new Peer(opts);const me=peer;
  peer.on('open',()=>{net(true);call()});if(host)peer.on('connection',c=>{links.size<4?wire(c):c.close()});
  peer.on('disconnected',()=>{setTimeout(()=>{if(!over&&peer===me&&!me.destroyed&&me.disconnected)me.reconnect()},2000)});
  peer.on('error',e=>{if(peer!==me||over)return;if(e.type=='peer-unavailable'){calling=Date.now()-7000;return}if(e.type=='webrtc')return;if(!links.size)net(false);if(me.destroyed||!me.open){me.destroy();peer=null;setTimeout(()=>{if(!peer)start()},3000)}})};
 start();
 const beat=setInterval(()=>{const now=Date.now();for(const[c,l]of links){if(now-l.seen>7000)drop(c);else send(c,{b:1})}call()},1500);
 const awake=async()=>{try{if(document.visibilityState=='visible'&&!over)wake=await navigator.wakeLock?.request('screen')}catch(e){}};awake();document.addEventListener('visibilitychange',awake);
 return{presence(p){for(const k in p)p[k]===null?delete mine[k]:mine[k]=p[k];mine={...mine};later();return Promise.resolve()},
  onPeers(h){hs.push(h);setTimeout(()=>h({peers:list()}));return()=>{hs=hs.filter(q=>q!==h)}},
  onConnection(h){cs.push(h);if(up!==null)setTimeout(()=>h(up));return()=>{cs=cs.filter(q=>q!==h)}},
  leave(){flush();over=true;clearInterval(beat);wake?.release?.().catch(()=>{});document.removeEventListener('visibilitychange',awake);setTimeout(()=>peer?.destroy(),200);return Promise.resolve()}}}

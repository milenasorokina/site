'use strict';
const NET=(()=>{const BR=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://mqtt.eclipseprojects.io:443/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const id=Math.random().toString(36).slice(2,10);let ownF=false,tick=()=>{},key,topic,cb,st,seq=0,cl=[],bc=null,host=false,txq=Promise.resolve(),rxq=Promise.resolve();const peers=new Map,chunks={};
const enc=new TextEncoder,dec=new TextDecoder,LOCAL=/[?&]net=local/.test(location.search),NOP2P=/[?&]nop2p/.test(location.search),LAT=+((/[?&]lat=(\d+)/.exec(location.search)||[])[1]||0),LOSS=+((/[?&]loss=(\d+)/.exec(location.search)||[])[1]||0);
async function start(code,isHost,onmsg,onstatus){cb=onmsg;st=onstatus;host=isHost;const h=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode('sprout-farm-'+code)));
 key=await crypto.subtle.importKey('raw',h,'AES-GCM',false,['encrypt','decrypt']);const h2=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode('topic-'+code)));topic='sprf/'+[...h2.slice(0,12)].map(b=>b.toString(16).padStart(2,'0')).join('');
 if(LOCAL){bc=new BroadcastChannel(topic);bc.onmessage=e=>rx(e.data,0);st('net')}
 else BR.forEach((u,i)=>{try{const c=mqtt.connect(u,{clientId:'sp_'+id+i,keepalive:20,reconnectPeriod:3000,connectTimeout:8000,clean:true});cl[i]=c;c.on('connect',()=>{c.subscribe(topic,()=>{st('net');ctl({y:'hi',h:host},i)})});c.on('message',(t,m)=>rx(new Uint8Array(m),i));c.on('error',()=>{})}catch(e){}});
 tick=()=>{ctl({y:'ping',h:host});for(const[k,p]of peers)if(Date.now()-p.last>9000){peers.delete(k);try{p.pc&&p.pc.close()}catch(e){}cb({t:'bye'},k)}}}
async function seal(s){const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(s)));const o=new Uint8Array(12+c.length);o.set(iv);o.set(c,12);return o}
function pub(b,only){if(bc){if(Math.random()*100<LOSS)return;LAT?setTimeout(()=>bc.postMessage(b),LAT+Math.random()*LAT*.3):bc.postMessage(b);return}if(only!=null){const c=cl[only];if(c&&c.connected)c.publish(topic,b);return}for(const c of cl)if(c&&c.connected)c.publish(topic,b)}
function best(){let k=-1,m=0;for(const p of peers.values())p.br.forEach((t,i)=>{if(t>m&&cl[i]&&cl[i].connected&&Date.now()-t<5500&&(k<0||i<k)){k=i}});return k<0?null:k}
const born=Date.now();function ctl(o,only){o.i=id;o.b=born;o.w=ownF;const s=JSON.stringify(o);txq=txq.then(async()=>pub(await seal(s),only)).catch(()=>{})}
function send(o,fast){const n=++seq;let s=JSON.stringify(o);const parts=[];if(s.length>12000){const N=Math.ceil(s.length/12000);for(let i=0;i<N;i++)parts.push({i:id,n:n+'.'+i,c:[n,i,N,s.slice(i*12000,i*12000+12000)]})}else parts.push({i:id,n:''+n,m:o});
 for(const p of parts){const j=JSON.stringify(p);txq=txq.then(async()=>{const b=await seal(j);let miss=peers.size==0?0:0;for(const q of peers.values()){const c=fast&&q.du&&q.du.readyState=='open'?q.du:q.dc;if(c&&c.readyState=='open'){if(fast&&c.bufferedAmount>60000)continue;try{c.send(b)}catch(e){miss=1}}else miss=1}if(miss)pub(b,best())}).catch(()=>{})}}
function rx(b,br){rxq=rxq.then(async()=>{let o;try{b=new Uint8Array(b);o=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12))))}catch(e){return}
 if(o.i==id)return;let p=peers.get(o.i);if(o.y=='gone'){if(p){peers.delete(o.i);cb({t:'bye'},o.i)}return}
 if(!p){if(!o.y)return;p={last:0,br:[0,0,0,0],seen:new Set,host:o.h};peers.set(o.i,p);ctl({y:'hi',h:host});cb({t:'peer',host:o.h,b:o.b,w:o.w},o.i);if(!host&&o.h&&(!LOCAL||/[?&]rtc/.test(location.search))&&!NOP2P)setTimeout(()=>offer(o.i,p),600)}
 p.last=Date.now();if(br>=0)p.br[br]=Date.now();
 if(o.y){if(o.h!=null)p.host=o.h;if(o.to==id){if(o.y=='of')answer(o.i,p,o.s);if(o.y=='an'&&p.pc&&p.pc.signalingState=='have-local-offer')p.pc.setRemoteDescription({type:'answer',sdp:o.s}).catch(()=>{})}return}
 if(p.seen.has(o.n))return;p.seen.add(o.n);if(p.seen.size>3000)p.seen=new Set([...p.seen].slice(-800));
 if(o.c){const k=o.i+o.c[0],a=chunks[k]=chunks[k]||[];a[o.c[1]]=o.c[3];if(a.filter(x=>x!=null).length==o.c[2]){delete chunks[k];cb(JSON.parse(a.join('')),o.i)}return}
 cb(o.m,o.i)}).catch(e=>console.error('net',e))}
const ICE={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}]};
const gather=pc=>new Promise(r=>{if(pc.iceGatheringState=='complete')return r();const t=setTimeout(r,2500);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState=='complete'){clearTimeout(t);r()}})});
function wire(p,dc){dc.binaryType='arraybuffer';if(dc.label=='u'){dc.onopen=()=>{p.du=dc};dc.onmessage=e=>rx(e.data,-1);dc.onclose=()=>{if(p.du==dc)p.du=null};return}dc.onopen=()=>{p.dc=dc;st('p2p')};dc.onmessage=e=>rx(e.data,-1);dc.onclose=()=>{if(p.dc==dc)p.dc=null;st('net')}}
async function offer(k,p){if(!peers.has(k)||p.dc)return;try{if(p.pc)p.pc.close();const pc=p.pc=new RTCPeerConnection(ICE);wire(p,pc.createDataChannel('s'));wire(p,pc.createDataChannel('u',{ordered:false,maxRetransmits:0}));await pc.setLocalDescription(await pc.createOffer());await gather(pc);ctl({y:'of',to:k,s:pc.localDescription.sdp})}catch(e){}setTimeout(()=>{if(peers.has(k)&&!p.dc)offer(k,p)},20000)}
async function answer(k,p,s){try{if(p.pc)p.pc.close();const pc=p.pc=new RTCPeerConnection(ICE);pc.ondatachannel=e=>wire(p,e.channel);await pc.setRemoteDescription({type:'offer',sdp:s});await pc.setLocalDescription(await pc.createAnswer());await gather(pc);ctl({y:'an',to:k,s:pc.localDescription.sdp})}catch(e){}}
addEventListener('pagehide',()=>{});
const bye=()=>{ctl({y:'gone'});setTimeout(()=>{tick=()=>{};cb=()=>{};if(bc)try{bc.close()}catch(e){}for(const c of cl)try{c&&c.end(true)}catch(e){}for(const p of peers.values())try{p.pc&&p.pc.close()}catch(e){}peers.clear()},350)};
return{bye,setOwn:v=>ownF=v,born,up:()=>cl.map(c=>c&&c.connected?1:0),setHost:v=>host=v,tick:()=>tick(),id,start,send,peers,mode:()=>[...peers.values()].some(p=>p.dc&&p.dc.readyState=='open')?'direct':'relay'}})();

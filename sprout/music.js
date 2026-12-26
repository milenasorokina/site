'use strict';
// A small calm orchestra. Every tune has two written melodies and a chord walk; each time it is played a little differently.
// One tune, then some quiet, then another one that fits the place, the hour, the season and the weather.
const SCL={maj:[0,2,4,5,7,9,11],mix:[0,2,4,5,7,9,10],lyd:[0,2,4,6,7,9,11],dor:[0,2,3,5,7,9,10],min:[0,2,3,5,7,8,10]};
const TUNES=[
 {n:'First light',tg:['morning'],r:60,s:'maj',b:66,p:[0,4,5,3],l:'piano',a:'arp',pad:1,A:'4:1.5 2:.5 4:1 7:1|8:2 7:1 4:1|5:1.5 4:.5 2:2|r:1 1:1 2:2',B:'9:1 8:1 7:2|6:1 7:1 4:2|5:1 6:1 5:1 4:1|2:3 r:1'},
 {n:'Dew',se:[0, 1],tg:['morning','spring'],r:55,s:'lyd',b:70,p:[0,1,0,4],l:'box',a:'pad',pad:1,A:'7:1 9:1 11:2|10:1 9:1 8:2|7:1.5 8:.5 9:2|r:2 6:1 4:1',B:'11:2 9:2|8:1 10:1 8:2|9:1 7:1 4:2|6:3 r:1'},
 {n:'Sprout',tg:['day','morning'],cart:1},
 {n:'Carrots in a row',se:[0, 1],tg:['day','spring','summer'],r:53,s:'maj',b:88,p:[0,3,0,4],l:'pluck',a:'bounce',A:'4:.5 5:.5 7:1 5:1 4:1|3:.5 4:.5 5:1 3:2|4:.5 5:.5 7:1 9:1 7:1|8:1 6:1 4:2',B:'9:1 7:.5 5:.5 7:2|8:1 5:.5 3:.5 5:2|7:.5 7:.5 5:1 4:1 2:1|1:2 r:2'},
 {n:'Lazy fence',se:[1, 2],tg:['day','summer'],r:50,s:'mix',b:74,p:[0,6,3,0],l:'flute',a:'strum',A:'4:2 5:1 7:1|6:3 4:1|5:1 3:1 5:2|4:3 r:1',B:'7:1 8:1 9:2|8:1.5 6:.5 8:2|7:1 5:1 3:2|2:1 4:3'},
 {n:'Clover',se:[0, 1],tg:['day','spring'],r:57,s:'maj',b:68,p:[0,2,3,0,5,3,1,4],l:'piano',a:'block',pad:1,A:'2:1 4:1 7:2|6:1.5 4:.5 6:2|5:1 7:1 5:1 3:1|4:3 r:1|7:1 5:1 7:2|5:1 3:1 5:2|3:1 5:1 3:2|1:2 4:2',B:'9:2 7:2|8:1 6:1 4:2|7:1.5 5:.5 3:2|2:4|5:1 7:1 9:2|7:1 5:1 7:2|8:1 5:1 3:2|4:2 r:2'},
 {n:'Hay in your hair',se:[2],tg:['day','autumn'],r:55,s:'maj',b:80,p:[0,5,3,4],w:3,l:'pluck',a:'waltz',A:'4:1 7:1 9:1|7:2 5:1|5:1 7:1 5:1|4:2 r:1',B:'9:1 8:1 7:1|9:2 7:1|5:1 3:1 5:1|6:2 4:1'},
 {n:'Long shadows',tg:['evening'],r:51,s:'maj',b:58,p:[0,5,1,4],l:'piano',a:'arp',pad:1,A:'4:3 2:1|5:2 4:1 2:1|3:3 1:1|4:4',B:'7:2 6:1 4:1|5:3 7:1|8:2 7:1 5:1|6:2 r:2'},
 {n:'Bread and smoke',tg:['evening','home','autumn'],r:58,s:'maj',b:84,p:[0,2,3,4],w:3,l:'piano',a:'waltz',A:'2:1 4:1 7:1|6:2 4:1|5:1 3:1 5:1|4:2 r:1',B:'7:2 9:1|8:1 6:1 4:1|7:1 5:1 3:1|1:2 4:1'},
 {n:'Hedgehog hour',tg:['night'],r:57,s:'dor',b:56,p:[0,3,0,6],l:'box',a:'pad',pad:1,A:'4:2 r:1 2:1|3:1 5:1 7:2|4:1.5 2:.5 0:2|1:2 r:2',B:'7:2 6:1 4:1|5:2 3:2|4:1 2:1 4:2|1:3 r:1'},
 {n:'Everyone is asleep',tg:['night','home'],r:50,s:'maj',b:46,p:[0,3,5,3],l:'piano',a:'slow',pad:1,A:'4:3 r:1|5:2 7:2|4:4|r:2 3:1 2:1',B:'9:3 7:1|5:4|7:2 4:2|3:2 r:2'},
 {n:'Far away stars',se:[1, 2, 3],tg:['night','bnight','winter'],r:52,s:'lyd',b:44,p:[0,1,5,1],l:'bell',a:'pad',pad:1,A:'4:2 r:2|8:2 6:2|r:1 7:3|4:2 r:2',B:'9:2 7:2|r:2 8:2|7:2 5:2|3:2 r:2'},
 {n:'Rain on the roof',tg:['rain'],r:59,s:'min',b:62,p:[0,5,2,6],l:'piano',a:'arp',pad:1,A:'2:1 4:1 7:2|5:2 4:1 2:1|4:1.5 2:.5 1:2|1:1 -1:1 1:2',B:'7:1 6:1 4:2|5:1 7:1 5:2|4:1 6:1 4:1 2:1|1:4'},
 {n:'Puddles',tg:['rain'],r:60,s:'dor',b:78,p:[0,3,0,4],l:'marimba',a:'bounce',A:'4:.5 r:.5 2:.5 r:.5 4:1 0:1|5:.5 r:.5 3:.5 r:.5 5:2|7:.5 r:.5 6:.5 4:.5 2:2|1:1 4:1 r:2',B:'7:1 4:.5 2:.5 4:2|5:1 3:.5 5:.5 7:2|6:.5 r:.5 4:.5 r:.5 2:2|4:1 1:1 0:2'},
 {n:'First snow',se:[3],tg:['winter','night','morning','day'],r:50,s:'maj',b:62,p:[0,4,5,3],l:'box',a:'pad',pad:1,A:'7:1 9:1 11:2|8:1 11:1 9:2|7:1.5 9:.5 7:2|5:1 7:1 r:2',B:'12:2 11:2|11:1 8:1 6:2|9:2 7:1 5:1|7:4'},
 {n:'Mittens',se:[3],tg:['winter','day','home'],r:55,s:'maj',b:82,p:[0,3,4,0],l:'pluck',a:'bounce',A:'2:1 4:1 2:1 7:1|5:1 3:1 5:2|6:.5 5:.5 4:1 6:1 8:1|7:2 r:2',B:'9:1 7:1 4:2|8:1 5:1 3:2|4:1 6:1 8:1 6:1|7:3 r:1'},
 {n:'Salt air',tg:['beach'],r:52,s:'maj',b:60,p:[0,4,3,4],l:'flute',a:'strum',pad:1,A:'4:2 7:2|8:3 6:1|7:1 5:1 3:2|4:3 r:1',B:'9:2 11:2|8:2 6:2|7:1.5 5:.5 7:2|6:2 r:2'},
 {n:'Low tide',tg:['beach','bnight','evening'],r:57,s:'maj',b:52,p:[0,5,3,1],l:'pluck',a:'slow',pad:1,A:'4:1 7:1 9:2|7:2 5:2|5:1 3:1 5:2|3:2 1:2',B:'9:1 8:1 7:2|5:1 7:1 9:2|7:2 5:2|4:4'},
 {n:'Market day',tg:['market'],r:55,s:'maj',b:104,p:[0,0,3,4],w:3,l:'marimba',a:'waltz',A:'4:1 5:1 7:1|9:1 7:1 4:1|5:1 7:1 5:1|6:2 4:1',B:'9:1 9:1 7:1|9:1 11:1 9:1|8:1 7:1 5:1|4:2 r:1'},
 {n:'Three for a dollar',tg:['market'],r:53,s:'mix',b:98,p:[0,6,3,4],l:'pluck',a:'bounce',A:'4:.5 4:.5 5:1 7:2|6:.5 6:.5 4:1 3:2|5:.5 7:.5 5:1 3:1 5:1|4:1 1:1 r:2',B:'7:1 9:1 7:1 5:1|6:1 8:1 6:2|5:1 3:1 5:.5 7:.5 5:1|4:3 r:1'},
 {n:'Slippers',tg:['home'],r:53,s:'maj',b:72,p:[0,5,1,4],l:'piano',a:'block',A:'4:1.5 5:.5 4:1 2:1|0:2 2:2|3:1.5 4:.5 3:1 1:1|4:3 r:1',B:'7:1 6:1 4:2|5:1 4:1 2:2|3:1 5:1 7:1 5:1|6:2 4:2'},
 {n:'Hold on to your hat',tg:['storm'],r:45,s:'min',b:70,p:[0,5,0,6],l:'low',a:'drone',pad:1,A:'0:2 2:2|1:3 r:1|0:1 -1:1 -2:2|-3:4',B:'4:2 2:2|3:3 r:1|2:1 1:1 0:2|-1:2 r:2'}];
const MUS=(()=>{
 const hz=m=>440*2**((m-69)/12),pit=(t,d)=>{const s=SCL[t.s],o=Math.floor(d/7);return t.r+12*o+s[((d%7)+7)%7]},line=s=>s.split('|').map(b=>b.trim().split(' ').map(x=>{const[a,c]=x.split(':');return[a=='r'?null:+a,+c]}));
 // ---- write out one performance as a list of notes
 function score(t,rnd){if(t.cart){const N=[],d=SF[16][0]/120;[0,1,2,3,0,1].forEach((p,k)=>{for(const c of PAT[p])SF[c][1].forEach(([n,w,v,fx],i)=>{if(v)N.push([(k*32+i)*d,'cart',n,d,v,w,fx])})});return{N,len:192*d}}
  const N=[],q=60/t.b,W=t.w||4,A=line(t.A),B=line(t.B),nb=t.p.length,form=rnd()<.5?['i','A','A','B','A','o']:['i','A','B','A','B','A','o'];let bar=0;
  const put=(tm,i,m,d,v)=>N.push([Math.max(0,tm+(rnd()-.5)*.018),i,m,d,v*(.9+rnd()*.2)]);
  form.forEach((f,fi)=>{const M=f=='A'?A:f=='B'?B:null,bars=M?M.length:Math.min(nb,4),up=M&&fi>2&&rnd()<.35&&t.l!='box'&&t.l!='bell'&&t.r<56?7:0,thin=fi==form.length-2?.12:.03;
   for(let b=0;b<bars;b++){const ch=t.p[b%nb],T=bar*W*q,ro=pit(t,ch-7),last=f=='o'&&b==bars-1,c=[pit(t,ch),pit(t,ch+2),pit(t,ch+4)],hi=x=>{while(x>74)x-=12;return x},lo=x=>{while(x>55)x-=12;while(x<38)x+=12;return x};
    if(t.pad)for(const x of c)put(T,'pad',hi(x),W*q*1.05,f=='i'?.30:.36);
    if(last){put(T,'bass',lo(ro),W*q*1.6,.5);c.forEach((x,i)=>put(T+i*.09,t.a=='drone'?'pad':'piano',hi(x),W*q*1.6,.34));bar++;continue}
    const ac={arp:()=>{put(T,'bass',lo(ro),W*q,.42);const S_=[lo(ro)+12,c[0],c[1],c[2],c[1],c[0],c[1],c[2]];for(let i=1;i<W*2;i++)if(rnd()>.08)put(T+i*q/2,'soft',hi(S_[i%8]),q*1.3,i%2?.17:.22)},
     block:()=>{put(T,'bass',lo(ro),W*q*.95,.45);c.forEach((x,i)=>put(T+q*(W/4)+i*.02,'soft',hi(x),q*1.8,.22));if(rnd()<.7)c.forEach((x,i)=>put(T+q*(W/4*3)+i*.02,'soft',hi(x),q*1.2,.17))},
     bounce:()=>{put(T,'bass',lo(ro),q*.8,.5);put(T+q*2,'bass',lo(pit(t,ch-3)),q*.8,.38);for(const k of[1,3])for(const x of[c[1],c[2]])put(T+q*k,'mute',hi(x),q*.4,.24)},
     waltz:()=>{put(T,'bass',lo(ro),q*1.1,.48);for(const k of[1,2])for(const x of[c[1],c[2]])put(T+q*k,'mute',hi(x),q*.6,.22)},
     strum:()=>{put(T,'bass',lo(ro),W*q*.9,.45);for(const[k,v]of[[0,.24],[1.5,.17],[2.5,.2]])if(k==0||rnd()>.15)[c[0],c[1],c[2]].forEach((x,i)=>put(T+k*q+i*.028,'pluck',hi(x),q*1.6,v))},
     pad:()=>{put(T,'bass',lo(ro),W*q*1.05,.36);if(rnd()<.5)put(T+q*(W-1),'soft',hi(c[2]),q*2,.14)},
     slow:()=>{put(T,'bass',lo(ro),W*q,.4);put(T+q,'soft',hi(c[1]),q*2.4,.2);put(T+q*2,'soft',hi(c[2]),q*2,.18)},
     drone:()=>{for(let i=0;i<W;i++)put(T+i*q,'bass',lo(ro)-(lo(ro)>45?12:0),q*.7,i?.3:.5)}}[t.a];ac&&ac();
    if(M){let x=0;for(const[d,l]of M[b]){if(d!=null&&rnd()>thin){let m=pit(t,d+up);while(m>81)m-=12;put(T+x*q,t.l,m,l*q*(t.l=='flute'?.96:1.25),.55);if(l>=2&&rnd()<.16&&t.l!='flute')put(T+(x+l-.5)*q,t.l,pit(t,d+up+(rnd()<.5?1:-1)),q*.6,.28)}x+=l}}
    bar++}});return{N,len:bar*W*q+2.5}}
 // ---- instruments
 function rig(ac,out){const bus=ac.createGain(),dry=ac.createGain(),wet=ac.createGain(),cv_=ac.createConvolver(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3600;const L=Math.floor(ac.sampleRate*2.6),ir=ac.createBuffer(2,L,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let l=0;for(let i=0;i<L;i++){const k=i/L;l+=((Math.random()*2-1)-l)*(.5-.38*k);d[i]=l*(1-k)**2.6*Math.min(1,i/300)}}cv_.buffer=ir;dry.gain.value=.8;wet.gain.value=.55;bus.connect(lp);lp.connect(dry);lp.connect(cv_);cv_.connect(wet);dry.connect(out);wet.connect(out);
  const pw=a=>ac.createPeriodicWave(new Float32Array(a.length+1),new Float32Array([0,...a]));
  return{bus,w:{piano:pw([1,.42,.16,.09,.04,.02]),soft:pw([1,.22,.06]),bell:pw([1,0,.0,.28,0,.05]),box:pw([1,.05,0,.2,0,0,.03]),pluck:pw([1,.5,.28,.14,.08,.05]),mute:pw([1,.3,.08]),marimba:pw([1,0,0,.26]),flute:pw([1,.12,.05]),bass:pw([1,.25,.05]),pad:pw([1,.35,.18,.08]),low:pw([1,.5,.22,.1])}}}
 // instrument: attack, decay time, sustain, brightness, level
 const INS={piano:[.006,1.5,0,2100,.62],soft:[.012,1.3,0,1300,.8],bell:[.004,2.6,0,2600,.42],box:[.003,1.5,0,2800,.46],pluck:[.004,.75,0,2200,.6],mute:[.004,.22,0,1400,.7],marimba:[.003,.42,0,2200,.75],flute:[.07,0,.8,1700,.46],bass:[.012,1.6,.25,700,.85],pad:[.9,0,.8,820,.2],low:[.05,0,.8,900,.5]};
 function play(ac,g,t0,e){const[tm,i,m,d,v]=e,t=t0+tm;if(i=='cart'){tone(m,e[5],v,e[6],t,d,g.bus);return}const I=INS[i],o=ac.createOscillator(),a=ac.createGain(),f=ac.createBiquadFilter();o.setPeriodicWave(g.w[i]);o.frequency.value=hz(m);f.type='lowpass';f.frequency.value=I[3];const V=v*I[4]*(m>74?.72:m>69?.86:1);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(V,t+I[0]);let end;
  if(I[2]){end=t+d+(i=='pad'?1.4:.25);a.gain.setTargetAtTime(V*I[2],t+I[0],.4);a.gain.setTargetAtTime(0,t+Math.max(I[0],d),i=='pad'?.5:.09)}else{const k=I[1]*(1.25-Math.min(.6,(m-40)/80));a.gain.setTargetAtTime(0,t+I[0],k/3.2);f.frequency.setTargetAtTime(I[3]*.45,t+I[0],k/2);if(d<k)a.gain.setTargetAtTime(0,t+d,.12);end=t+Math.max(d+.6,k*1.6)}
  if(i=='flute'){const lf=ac.createOscillator(),lg=ac.createGain();lf.frequency.value=4.6;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(hz(m)*.006,t+.5);lf.connect(lg);lg.connect(o.frequency);lf.start(t);lf.stop(end+.1)}
  if(i=='pad'){const o2=ac.createOscillator();o2.setPeriodicWave(g.w.pad);o2.frequency.value=hz(m);o2.detune.value=7;o.detune.value=-6;o2.connect(a);o2.start(t);o2.stop(end+.8)}
  o.connect(a);a.connect(f);f.connect(g.bus);o.start(t);o.stop(end+(i=='pad'?.8:.1))}
 // ---- choosing what fits
 function mood(){if(!started||!S)return['morning','day'];if(S.dis&&!INR(me.sc))return['storm'];const t=S.t,ph=t>.22&&t<.4?'morning':t>=.4&&t<.73?'day':t>=.73&&t<.86?'evening':'night';if(me.sc=='m')return['market'];if(me.sc=='c')return['market','home','home'];if(me.sc=='b')return ph=='night'?['bnight']:ph=='evening'?['beach','bnight']:['beach'];const m=[ph];if(S.wx&&S.wx.k=='rain')return['rain'];if(me.sc=='h')m.push('home','home');m.push(SEAS[season()]);return m}
 const place=()=>!started||!S?'t':S.dis&&!INR(me.sc)?'storm':me.sc=='m'||me.sc=='b'?me.sc:S.wx&&S.wx.k=='rain'?'rain':INR(me.sc)?'h':'f';
 let cur=null,next=0,pl='',last=[];
 function pickTune(){const md=mood(),ph=md[0];let c=TUNES.filter(t=>t.tg.some(x=>md.includes(x))&&(!t.se||!S||!started||t.se.includes(season())||md[0]=='bnight'));
  // a tune made only for a season must still suit the hour
  const hours=['morning','day','evening','night'];c=c.filter(t=>{const h=t.tg.filter(x=>hours.includes(x));return!h.length||!hours.includes(ph)||h.includes(ph)||md.includes('home')&&t.tg.includes('home')&&ph!='morning'&&ph!='day'});let q=c.filter(t=>!last.includes(t.n));if(!q.length)q=c.filter(t=>t.n!=last[0]);if(!q.length)q=c.length?c:TUNES;return q[Math.random()*q.length|0]}
 function begin(t,ac){const s=score(t,rng(Math.random()*1e9|0));s.N.sort((a,b)=>a[0]-b[0]);const v=ac.createGain();v.gain.value=t.cart?.75:1;v.connect(MG);cur={t,s,i:0,t0:ac.currentTime+.25,g:rig(ac,v),v};last.unshift(t.n);last=last.slice(0,3)}
 function stop(sec){if(!cur)return;const c=cur,ac=AC;cur=null;c.v.gain.cancelScheduledValues(ac.currentTime);c.v.gain.setValueAtTime(c.v.gain.value,ac.currentTime);c.v.gain.linearRampToValueAtTime(0,ac.currentTime+sec);setTimeout(()=>{try{c.v.disconnect()}catch(e){}},sec*1000+300)}
 function tick(){if(!AC||AC.state!='running'||!musicOn)return;const ac=AC,n=ac.currentTime,p=place();if(p!=pl){const was=pl;pl=p;const big=x=>['m','b','storm','rain'].includes(x);if(was&&(big(p)||big(was))){stop(p=='storm'?1.2:3.5);next=n+(p=='storm'?1.5:4+Math.random()*3)}}
  if(cur){const c=cur;while(c.i<c.s.N.length&&c.t0+c.s.N[c.i][0]<n+1.2){const e=c.s.N[c.i++];if(c.t0+e[0]>n-.05)play(ac,c.g,c.t0,e)}if(n>c.t0+c.s.len+2){try{setTimeout(()=>c.v.disconnect(),2500)}catch(e){}cur=null;next=n+(p=='m'||p=='storm'?5+Math.random()*8:14+Math.random()*26)}}
  else if(n>=next){begin(pickTune(),ac);if(MUS.onplay)MUS.onplay(cur.t.n)}}
 return{tick,score,rig,play,mood,pickTune,stop,skip(){stop(.8);next=AC?AC.currentTime+.9:0},off(){stop(.5);next=0},name:()=>cur?cur.t.n:''}})();

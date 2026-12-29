'use strict';
// ---------- horns that sound like what they are ----------
// o: wave, f: [time, frequency] points, d: length, v: volume, F: formants [frequency or points, Q, volume], a: attack, r: release, tr: [speed, depth] tremble
function hTone(t0,{w='sawtooth',f,d,v=.5,F,a=.012,r=.06,tr,lp}){const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+.02+t0;o.type=w;const set=(p,L)=>{if(!Array.isArray(L)){p.setValueAtTime(L,t);return}L.forEach(([u,x],i)=>i?p.linearRampToValueAtTime(x,t+u):p.setValueAtTime(x,t))};set(o.frequency,f);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+Math.max(a,d-r));g.gain.linearRampToValueAtTime(0,t+d);g.connect(SG);
 if(tr){const l=AC.createOscillator(),q=AC.createGain();l.frequency.value=tr[0];q.gain.value=tr[1];l.connect(q);q.connect(o.frequency);l.start(t);l.stop(t+d+.05)}
 if(F)for(const[c,Q,k]of F){const b=AC.createBiquadFilter(),z=AC.createGain();b.type='bandpass';set(b.frequency,c);b.Q.value=Q;z.gain.value=k;o.connect(b);b.connect(z);z.connect(g)}else if(lp){const b=AC.createBiquadFilter();b.type='lowpass';set(b.frequency,lp);o.connect(b);b.connect(g)}else o.connect(g);o.start(t);o.stop(t+d+.05)}
function hNoise(t0,d,v,fr,Q){const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime+.02+t0;s.buffer=AC.nb;s.loop=true;b.type='bandpass';b.frequency.value=fr;b.Q.value=Q;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.linearRampToValueAtTime(0,t+d);s.connect(b);b.connect(g);g.connect(SG);s.start(t);s.stop(t+d+.05)}
// a quack: a buzzing voice pressed through a narrow beak, it opens and shuts quickly
const hQuack=(t,p,d,v)=>{hTone(t,{f:[[0,p*.86],[d*.2,p*1.12],[d,p*.74]],d,v,a:.008,r:d*.5,tr:[62,p*.13],F:[[[[0,900],[d*.3,1350],[d,820]],5,3.2],[2500,7,1.7],[3600,8,.7]]});hNoise(t,d*.6,v*.18,2200,2)};
const HORNS=[
 ()=>{for(const[t,d]of[[0,.13],[.19,.3]])for(const f of[420,528])hTone(t,{w:'square',f,d,v:.26,lp:2600})},
 ()=>{for(const f of[146,185,220,293])hTone(0,{f:[[0,f*.96],[.08,f],[1.05,f*.99]],d:1.1,v:.3,a:.05,r:.18,lp:1500});hNoise(0,.25,.25,900,1)},
 ()=>{hQuack(0,300,.17,.9);hQuack(.25,285,.16,.85);hQuack(.48,320,.27,1)},
 ()=>{[[0,392,.1],[.13,392,.1],[.26,392,.1],[.39,523,.24],[.68,659,.24],[.97,784,.42]].forEach(([t,f,d])=>{hTone(t,{f,d,v:.3,lp:2800,r:.05});hTone(t,{w:'square',f:f/2,d,v:.14,lp:1600,r:.05})})},
 ()=>hTone(0,{f:[[0,112],[.22,150],[.85,158],[1.35,104]],d:1.4,v:.95,a:.12,r:.35,tr:[17,3.5],F:[[[[0,300],[.35,620],[.9,560],[1.35,320]],3.4,2.6],[[[0,850],[.4,1150],[1.35,800]],5,1.2],[2500,6,.25]]}),
 ()=>{for(const[t,f]of[[0,659],[.52,523]])for(const[k,v]of[[1,.62],[2.01,.16],[3.02,.1],[5.1,.04]])hTone(t,{w:'sine',f:f*k,d:1.3/Math.sqrt(k),v,a:.004,r:1.25/Math.sqrt(k)})},
 ()=>hTone(0,{f:[[0,190],[.14,250],[.3,520],[.62,540],[.82,210],[1.05,160]],d:1.1,v:.8,a:.03,r:.14,tr:[44,26],F:[[[[0,500],[.3,1300],[.7,1200],[1.05,480]],2.4,2.2],[2300,5,.6]]}),
 ()=>{for(const[t,p]of[[0,440],[.3,410]])hTone(t,{f:[[0,p*.8],[.05,p],[.16,p*1.05],[.22,p*.7]],d:.23,v:.9,a:.008,r:.07,tr:[75,30],F:[[1050,4,2.4],[1900,6,1.8],[3100,7,.6]]})},
 ()=>{for(const[t,d]of[[0,.38],[.5,.95]]){for(const f of[311,370,466,554])hTone(t,{w:'triangle',f:[[0,f*.93],[.07,f],[d*.75,f],[d,f*.95]],d,v:.24,a:.05,r:.16,tr:[6,3]});hNoise(t,d,.4,1700,1.4)}},
 ()=>{for(const t of[0,.24])hTone(t,{w:'triangle',f:[[0,900],[.05,1900],[.1,1750],[.15,1050]],d:.17,v:.75,a:.006,r:.05,tr:[90,60]})}];
function hornSnd(i){if(!AC||!sfxOn)return;(HORNS[i]||HORNS[0])()}

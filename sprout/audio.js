'use strict';
let AC=null,MG,SG,musicOn=true,sfxOn=true,amb1=null;
function audioStart(){if(AC){AC.resume();return}try{AC=new(window.AudioContext||webkitAudioContext)}catch(e){return}const c=AC.createDynamicsCompressor();c.connect(AC.destination);MG=AC.createGain();MG.gain.value=musicOn?.20:0;MG.connect(c);SG=AC.createGain();SG.gain.value=sfxOn?.32:0;SG.connect(c);
 const nb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=nb.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=l*.6+(Math.random()*2-1)*.4;d[i]=l}AC.nb=nb;
 const s=AC.createBufferSource();s.buffer=nb;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=500;const g=AC.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(c);s.start();amb1={g,f};
 schedMusic()}
const NP=s=>{const sp=parseInt(s.slice(2,4),16),a=[];for(let i=0;i<32;i++){const q=s.slice(8+i*5,13+i*5);a.push([parseInt(q.slice(0,2),16),parseInt(q[2],16),parseInt(q[3],16),parseInt(q[4],16)])}return[sp,a]},SF=SFX.map(NP);
function tone(p,w,v,fx,t,d,out){if(!v)return;const g=AC.createGain(),A=v/7*[1,.55,.42,.32,.32,.8,.7,.8][w&7];let o;if(w==6){o=AC.createBufferSource();o.buffer=AC.nb;o.loop=true;o.playbackRate.value=.3+p/40}else{o=AC.createOscillator();o.type=['triangle','triangle','sawtooth','square','square','triangle','x','triangle'][w];const f=65.41*2**(p/12);o.frequency.setValueAtTime(f,t);if(fx==3)o.frequency.exponentialRampToValueAtTime(Math.max(20,f/4),t+d)}
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(A,t+.006);if(fx==5)g.gain.linearRampToValueAtTime(0,t+d);else{g.gain.setValueAtTime(A,t+d-.008);g.gain.linearRampToValueAtTime(0,t+d)}o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)}
function sfx(n){if(!AC||!sfxOn||!SF[n])return;const[sp,a]=SF[n],d=sp/120;let t=AC.currentTime+.01;for(const[p,w,v,fx]of a){if(v)tone(p,w,v,fx,t,Math.max(d,.03),SG);t+=d}}
function beep(p,w,t,d,v){if(AC&&sfxOn)tone(p,w,v||4,5,AC.currentTime+(t||0),d||.12,SG)}
let mT=0,mP=0;const PAT=[[16,18,20],[17,19,21],[18,20],[19,21]];
function schedMusic(){if(!AC)return;setInterval(()=>{if(AC.currentTime+.8>mT){if(mT<AC.currentTime)mT=AC.currentTime+.1;const d=SF[16][0]/120;for(const c of PAT[mP%4])SF[c][1].forEach(([p,w,v,fx],i)=>{if(v)tone(p,w,v,fx,mT+i*d,d,MG)});mT+=d*32;mP++}},300)}
function setMusic(b){musicOn=b;if(MG)MG.gain.linearRampToValueAtTime(b?.20:0,AC.currentTime+.4)}function setSfx(b){sfxOn=b;if(SG)SG.gain.value=b?.32:0}
function ambient(sc,wx,t){if(!amb1)return;let v=0,f=500;if(sc=='b'){v=.10+.07*Math.sin(t*.8);f=420+200*Math.sin(t*.8)}if(wx=='rain'&&sc!='h'){v=Math.max(v,.13);f=1800}if(wx=='rain'&&sc=='h'){v=.05;f=400}if(S&&S.dis&&S.dis.k=='hurricane'){v=.25;f=600+300*Math.sin(t*2)}if(!sfxOn)v=0;amb1.g.gain.setTargetAtTime(v,AC.currentTime,.3);amb1.f.frequency.setTargetAtTime(f,AC.currentTime,.3)}

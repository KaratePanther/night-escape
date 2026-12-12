/* Sound: audio setup and sound effects */
/* audio */
let AC=null,master,bus,nbuf,heliG,curve,eng,engG;
function initAudio(){if(AC)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C();
const comp=AC.createDynamicsCompressor();master=AC.createGain();master.gain.value=.9;master.connect(comp);comp.connect(AC.destination);
bus=AC.createGain();bus.connect(master);const ei=AC.createGain(),dl=AC.createDelay(),fb=AC.createGain(),lp=AC.createBiquadFilter();ei.gain.value=.3;dl.delayTime.value=.28;fb.gain.value=.4;lp.frequency.value=1500;
bus.connect(ei);ei.connect(dl);dl.connect(lp);lp.connect(master);lp.connect(fb);fb.connect(dl);
nbuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
curve=new Float32Array(256);for(let i=0;i<256;i++)curve[i]=Math.tanh((i/128-1)*6);
const u=AC.createBufferSource();u.buffer=AC.createBuffer(1,1,22050);u.connect(AC.destination);u.start(0);
const n=AC.createBufferSource();n.buffer=nbuf;n.loop=true;const f=AC.createBiquadFilter();f.frequency.value=420;const g=AC.createGain();g.gain.value=.1;n.connect(f);f.connect(g);g.connect(master);n.start();
const lf=AC.createOscillator(),lg=AC.createGain();lf.frequency.value=.13;lg.gain.value=200;lf.connect(lg);lg.connect(f.frequency);lf.start();
const dr=AC.createOscillator(),dg=AC.createGain();dr.frequency.value=48;dg.gain.value=.05;dr.connect(dg);dg.connect(master);dr.start();
const hn=AC.createBufferSource();hn.buffer=nbuf;hn.loop=true;const hf=AC.createBiquadFilter();hf.frequency.value=500;const hg=AC.createGain();hg.gain.value=.5;
const ho=AC.createOscillator(),hog=AC.createGain();ho.frequency.value=.35;hog.gain.value=.5;ho.connect(hog);hog.connect(hg.gain);heliG=AC.createGain();heliG.gain.value=0;
hn.connect(hf);hf.connect(hg);hg.connect(heliG);heliG.connect(master);hn.start();ho.start();
eng=AC.createOscillator();eng.type='sawtooth';eng.frequency.value=40;engG=AC.createGain();engG.gain.value=0;const ef=AC.createBiquadFilter();ef.frequency.value=380;eng.connect(ef);ef.connect(engG);engG.connect(master);eng.start()}
function env(g,t,v,d){g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d)}
function sfxShot(w){if(!AC)return;const t=AC.currentTime,sn=w.snd,s=AC.createBufferSource();s.buffer=nbuf;const f=AC.createBiquadFilter();f.frequency.setValueAtTime(sn[0],t);f.frequency.exponentialRampToValueAtTime(400,t+sn[1]);
const g=AC.createGain();env(g,t,.9,sn[1]+.01);s.connect(f);f.connect(g);g.connect(bus);s.start(t,Math.random()*.5,sn[1]+.02);
const o=AC.createOscillator(),g2=AC.createGain();o.frequency.setValueAtTime(sn[2],t);o.frequency.exponentialRampToValueAtTime(40,t+sn[1]*.75);env(g2,t,sn[3],sn[1]*.8);o.connect(g2);g2.connect(bus);o.start(t);o.stop(t+sn[1]+.02)}
function sfxClick(){if(!AC)return;const t=AC.currentTime;for(const dt of[0,.5,1.1]){const s=AC.createBufferSource();s.buffer=nbuf;const f=AC.createBiquadFilter();f.type='highpass';f.frequency.value=2500;const g=AC.createGain();env(g,t+dt,.5,.04);s.connect(f);f.connect(g);g.connect(master);s.start(t+dt,0,.05)}}
function sfxSwap(){if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource();s.buffer=nbuf;const f=AC.createBiquadFilter();f.type='highpass';f.frequency.value=1800;const g=AC.createGain();env(g,t,.5,.05);s.connect(f);f.connect(g);g.connect(master);s.start(t,0,.06)}
function sfxCrash(){if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource();s.buffer=nbuf;const f=AC.createBiquadFilter();f.frequency.setValueAtTime(1800,t);f.frequency.exponentialRampToValueAtTime(150,t+.35);const g=AC.createGain();env(g,t,.9,.4);s.connect(f);f.connect(g);g.connect(bus);s.start(t,Math.random()*.5,.45);const o=AC.createOscillator(),g2=AC.createGain();o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(30,t+.2);env(g2,t,.9,.25);o.connect(g2);g2.connect(bus);o.start(t);o.stop(t+.3)}
function sfxDie(){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(240,t);o.frequency.exponentialRampToValueAtTime(45,t+1.4);f.frequency.value=700;env(g,t,.5,1.4);o.connect(f);f.connect(g);g.connect(bus);o.start(t);o.stop(t+1.5)}
function sfxScream(vol){if(!AC)return;const t=AC.currentTime,D=2.2,mix=AC.createGain(),sh=AC.createWaveShaper(),out=AC.createGain(),oscs=[];sh.curve=curve;mix.gain.value=.5;
[['sawtooth',330,820,680],['square',470,1180,980]].forEach(a=>{const o=AC.createOscillator();o.type=a[0];o.frequency.setValueAtTime(a[1],t);o.frequency.linearRampToValueAtTime(a[2],t+.35);o.frequency.linearRampToValueAtTime(a[3],t+D);o.connect(mix);oscs.push(o)});
const lf=AC.createOscillator(),lg=AC.createGain();lf.frequency.value=7;lg.gain.value=35;lf.connect(lg);oscs.forEach(o=>lg.connect(o.frequency));oscs.push(lf);
const ns=AC.createBufferSource();ns.buffer=nbuf;ns.loop=true;const ng=AC.createGain();ng.gain.value=.5;ns.connect(ng);ng.connect(mix);mix.connect(sh);
[900,2200].forEach((fr,i)=>{const f=AC.createBiquadFilter();f.type='bandpass';f.Q.value=3+i;f.frequency.setValueAtTime(fr*.8,t);f.frequency.linearRampToValueAtTime(fr*1.2,t+D);sh.connect(f);f.connect(out)});
out.gain.setValueAtTime(0,t);out.gain.linearRampToValueAtTime(vol,t+.05);out.gain.setValueAtTime(vol,t+D-.5);out.gain.linearRampToValueAtTime(0,t+D);out.connect(bus);
oscs.forEach(o=>{o.start(t);o.stop(t+D+.1)});ns.start(t);ns.stop(t+D+.1)}

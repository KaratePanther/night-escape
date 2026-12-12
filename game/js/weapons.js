/* Weapons: stats, gun models, muzzle flash, tracers, weapon select, shooting */
/* weapons: rifle, pistol, shotgun, sniper */
const WS=[
{name:'RIFLE',mag:60,rl:1.8,cd:.085,auto:true,pel:1,spr:.01,dmg:1,rng:150,kb:2.6,kick:1,mz:-.85,fs:1,snd:[5000,.12,170,.8]},
{name:'PISTOL',mag:12,rl:1.2,cd:.22,auto:false,pel:1,spr:.004,dmg:6,rng:90,kb:3,kick:1.5,mz:-.3,fs:.55,snd:[6500,.08,230,.7]},
{name:'SHOTGUN',mag:6,rl:2.4,cd:.85,auto:false,pel:8,spr:.06,dmg:4,rng:32,kb:1.2,kick:2.4,mz:-.95,fs:1.6,snd:[3200,.26,110,1]},
{name:'SNIPER',mag:5,rl:2.6,cd:1.1,auto:false,pel:1,spr:.0005,dmg:45,rng:300,kb:6,kick:2.6,mz:-1.28,fs:1.2,snd:[2400,.38,85,1]}];
const mag=i=>Math.max(1,Math.round(WS[i].mag*D.mag));
/* gun */
const gun=new T.Group(),gmat=new T.MeshPhongMaterial({color:0x22262b,shininess:30}),wmat=new T.MeshPhongMaterial({color:0x4a3220,shininess:15}),GM=[];
function gbx(g,w,h,d,x,y,z,m){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m||gmat);o.position.set(x,y,z);g.add(o);return o}
function gcy(g,r,l,x,y,z,m){const o=new T.Mesh(cy(r,r,l,6),m||gmat);o.rotation.x=Math.PI/2;o.position.set(x,y,z);g.add(o);return o}
let gg_=new T.Group();/* rifle */
gbx(gg_,.07,.1,.6,0,0,0);gbx(gg_,.05,.18,.08,0,-.13,.05).rotation.x=.2;gbx(gg_,.05,.08,.25,0,-.01,.4);gbx(gg_,.02,.04,.03,0,.07,-.2);gcy(gg_,.015,.5,0,.02,-.5);GM.push(gg_);
gg_=new T.Group();/* pistol */
gbx(gg_,.055,.07,.3,0,0,-.02);gbx(gg_,.045,.16,.07,0,-.11,.08).rotation.x=.15;gbx(gg_,.015,.025,.02,0,.05,-.15);gbx(gg_,.03,.03,.1,0,0,-.22);GM.push(gg_);
gg_=new T.Group();/* shotgun */
gbx(gg_,.07,.1,.45,0,0,.1);gcy(gg_,.022,.85,0,.03,-.45);gcy(gg_,.02,.7,0,-.03,-.4);gbx(gg_,.07,.06,.22,0,-.04,-.3,wmat);gbx(gg_,.06,.12,.4,0,-.04,.48,wmat);gbx(gg_,.05,.16,.07,0,-.12,.2).rotation.x=.2;GM.push(gg_);
gg_=new T.Group();/* sniper */
gbx(gg_,.065,.1,.8,0,0,.1);gcy(gg_,.014,1,0,.02,-.7);gcy(gg_,.028,.32,0,.115,-.05);gbx(gg_,.02,.04,.04,0,.08,-.15);gbx(gg_,.02,.04,.04,0,.08,.08);gbx(gg_,.06,.14,.4,0,-.02,.62,wmat);gbx(gg_,.045,.15,.07,0,-.12,.2).rotation.x=.2;GM.push(gg_);
GM.forEach(g=>gun.add(g));
const flash=new T.Mesh(new T.PlaneGeometry(.5,.5),new T.MeshBasicMaterial({map:new T.CanvasTexture(ft),transparent:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,fog:false}));
flash.position.set(0,.02,-.85);flash.visible=false;flash.renderOrder=10;gun.add(flash);gun.position.set(.2,-.2,-.55);cam.add(gun);
const tr=[];for(let i=0;i<12;i++){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(6),3));const l=new T.Line(g,new T.LineBasicMaterial({color:0xffdd99,fog:false}));l.visible=false;l.life=0;l.frustumCulled=false;scene.add(l);tr.push(l)}
function selW(i,q){P.w=i;P.rel=0;P.cd=q?0:.35;swT=q?0:.3;semi=true;GM.forEach((g,j)=>{g.visible=j===i});const Wp=WS[i];flash.position.set(0,.02,Wp.mz);flash.scale.set(Wp.fs,Wp.fs,1);if(!q)sfxSwap()}
/* shooting */
const D_=new T.Vector3(),O=new T.Vector3(),MZ=new T.Vector3(),BD=new T.Vector3(),SS=[[.7,1]],SA=[[2.2,.38],[1.5,.5],[.7,.5]];
function shoot(){const Wp=WS[P.w];P.am[P.w]--;sfxShot(Wp);kick=Wp.kick;fl=.05;flashL.intensity=2.4;
cam.getWorldDirection(BD);O.copy(cam.position);MZ.set(.2,-.15,-1.2);cam.localToWorld(MZ);
for(let n=0;n<Wp.pel;n++){D_.copy(BD);D_.x+=rnd(-Wp.spr,Wp.spr);D_.y+=rnd(-Wp.spr,Wp.spr);D_.z+=rnd(-Wp.spr,Wp.spr);D_.normalize();
let tw=D_.y<0?-O.y/D_.y:1e9;for(const w of W){const t=rayBox(O,D_,w);if(t<tw)tw=t}
let best=null,tb=1e9,bd=1;for(const m of mons){if(m.state===3)continue;const p=m.root.position;for(const s of(m.state===0?SS:SA)){const cx=p.x-O.x,cyy=s[0]+p.y-O.y,cz=p.z-O.z,tc=cx*D_.x+cyy*D_.y+cz*D_.z;if(tc<0)continue;const d2=cx*cx+cyy*cyy+cz*cz-tc*tc,r2=s[1]*s[1];if(d2>r2)continue;const t=tc-Math.sqrt(r2-d2);if(t<tb){tb=t;best=m;bd=s[0]>2?2:1}}}
let yh=false;if(yar.state===0){const p=yar.root.position,cx=p.x-O.x,cyy=p.y+.9-O.y,cz=p.z-O.z,tc=cx*D_.x+cyy*D_.y+cz*D_.z;if(tc>0){const d2=cx*cx+cyy*cyy+cz*cz-tc*tc;if(d2<2.1){const t=tc-Math.sqrt(2.1-d2);if(t<tb&&t<tw&&t<=Wp.rng){tb=t;yh=true}}}}
let te=Math.min(tw,60);if(yh){te=Math.min(tb,60);hitYar(Wp.dmg,Wp.kb)}else if(best&&tb<tw&&tb<=Wp.rng){te=Math.min(tb,60);hitMon(best,Wp.dmg*bd,Wp.kb)}
const l=tr[ti++%12],a=l.geometry.attributes.position;a.setXYZ(0,MZ.x,MZ.y,MZ.z);a.setXYZ(1,O.x+D_.x*te,O.y+D_.y*te,O.z+D_.z*te);a.needsUpdate=true;l.life=.05;l.visible=true}}

/* SCP monsters: model, spawn/placement, pose, hit, AI update */
/* monsters */
const skin=new T.MeshPhongMaterial({color:0xd8d0c4,emissive:0x1a1814,specular:0x111111,shininess:5}),blk=new T.MeshBasicMaterial({color:0});
const cy=(a,b,h,s)=>new T.CylinderGeometry(a,b,h,s),gT=cy(.17,.21,1,6),gL=cy(.05,.07,1.1,5),gA=cy(.035,.05,1.7,5),gH=new T.SphereGeometry(.17,8,6),gE=new T.BoxGeometry(.05,.035,.03),gM=new T.BoxGeometry(.1,.016,.03),gHd=new T.BoxGeometry(.07,.22,.04);
function mk(id){const root=new T.Group();root.rotation.order='YXZ';const body=new T.Group(),torso=new T.Group(),head=new T.Group();root.add(body);body.add(torso);
const add=(g,m,x,y,z,p)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
add(gT,skin,0,.5,0,torso);head.position.y=1.12;torso.add(head);add(gH,skin,0,.12,0,head).scale.set(.9,1.4,1);
add(gE,blk,.06,.17,.14,head);add(gE,blk,-.06,.17,.14,head);const mouth=add(gM,blk,0,.03,.155,head);
const lg=[],ar=[];for(const s of[1,-1]){const l=new T.Group();l.position.set(s*.1,0,0);body.add(l);add(gL,skin,0,-.55,0,l);lg.push(l);
const a=new T.Group();a.position.set(s*.27,1,0);torso.add(a);add(gA,skin,0,-.85,0,a);add(gHd,skin,0,-1.8,0,a);ar.push(a)}
scene.add(root);return{id,root,body,torso,head,mouth,legL:lg[0],legR:lg[1],armL:ar[0],armR:ar[1],phase:0}}
function hitMon(m,dmg,kb){if(kb===undefined)kb=2.6;m.hit=1;m.mul=.18;m.kb=Math.min(m.kb+kb,6.5);m.hp-=dmg;if(m.hp<=0){m.state=3;m.t=0;m.dy=m.root.position.y;sfxDie();return}if(m.state===0){m.state=1;m.t=0;const d=Math.hypot(P.x-m.root.position.x,P.z-m.root.position.z);sfxScream(Math.max(.3,Math.min(1,1.3-d/70)))}}
const pool=[];for(let i=0;i<27;i++)pool.push(mk(i));const mons=[];
function applyCount(){mons.length=0;const n=FO.scp?D.n:0;pool.forEach((m,i)=>{if(i<n)mons.push(m);else m.root.visible=false})}
function place(m){m.state=0;m.hp=D.hp;m.root.rotation.x=0;m.root.position.y=0;m.vy=0;m.s=0;m.t=0;m.kb=0;m.mul=1;m.hit=0;m.scr=0;m.stuck=0;m.steer=0;m.side=1;m.placed=false;m.root.rotation.y=rnd(0,6.28);let ok=false;
for(let n=0;n<80&&!ok;n++){const L=LN[(Math.random()*10)|0],al=rnd(-170,170),off=rnd(-4,4),hz=Math.random()<.5,x=hz?al:L+off,z=hz?L+off:al;
if(Math.hypot(x+171,z+171)<60||(x>140&&Math.abs(z)<25)||blocked(x,z,1.5)||mons.some(o=>o!==m&&o.placed&&Math.hypot(o.root.position.x-x,o.root.position.z-z)<20))continue;m.root.position.set(x,0,z);ok=true}
if(!ok)m.root.position.set(-19+m.id*4,0,19);m.placed=true;if(D.awake){m.state=2;m.s=1;m.t=3}}
function pose(m,dt,time){const s=m.s,sit=1-s,run=m.state===2?1:0;
if(run)m.phase+=dt*11*(.35+.65*m.mul);const sw=Math.sin(m.phase);m.scr+=((m.state===1&&m.t>1.1?1:0)-m.scr)*Math.min(1,dt*10);
m.body.position.y=.07+s*1.05;m.legL.rotation.x=-1.45*sit+sw*.9*run;m.legR.rotation.x=-1.45*sit-sw*.9*run;
const lean=1.15*sit+.2*s+.2*run+sit*Math.sin(time*1.4+m.id)*.05-m.hit*.5;m.torso.rotation.x=lean;
m.head.rotation.x=.75*sit-.7*m.scr;m.head.rotation.z=sit*Math.sin(time*.7+m.id)*.12;m.mouth.scale.y=1+Math.max(m.scr,run*.8)*8;
const fl=.15+m.scr*.8+run*.15;m.armL.rotation.x=-lean+sw*.9*run;m.armR.rotation.x=-lean-sw*.9*run;m.armL.rotation.z=fl;m.armR.rotation.z=-fl}
/* monster AI: moves every monster, climbs stairs, hurts the player */
function monstersUpdate(dt){let left=0;for(const m of mons){const p=m.root.position,TX=P.x,TZ=P.z,TY=P.y,dist=Math.hypot(TX-p.x,TZ-p.z),dx=TX-p.x,dz=TZ-p.z;m.hit=Math.max(0,m.hit-dt*5);
if(m.state===3){m.t+=dt;m.root.rotation.x=-1.5*Math.min(1,m.t/.9);m.root.position.y=m.dy+.25*Math.min(1,m.t/.9);continue}
left++;
if(m.state>0){m.t+=dt;if(m.state===1){const k=Math.min(1,m.t/1.2);m.s=k*k*(3-2*k);if(m.t>2.2)m.state=2}
const ta=Math.atan2(dx,dz);let da=ta-m.root.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));m.root.rotation.y+=da*Math.min(1,dt*(m.state===1?4:12));
if(m.state===2){m.mul+=(1-m.mul)*Math.min(1,dt*1.6);const sp=7.4*m.mul*D.spd*(1-D.ds*dayF),ox=p.x,oz=p.z;let tx=TX,tz=TZ;
if(D.climb&&TY>1.5){const s=stairFor(TX,TZ),f=s&&s.rf;if(s&&!(p.x>f.x0&&p.x<f.x1&&p.z>f.z0&&p.z<f.z1)){if(p.y<s.h-.3){if(p.y<.8&&Math.hypot(p.x-s.bx,p.z-s.bz)>1.5){tx=s.bx;tz=s.bz}else{tx=s.tx;tz=s.tz}}else{tx=s.ex;tz=s.ez}}}
const ang=Math.atan2(tx-p.x,tz-p.z)+(m.steer>0?m.side*1.2:0);m.steer-=dt;
p.x+=Math.sin(ang)*sp*dt;p.z+=Math.cos(ang)*sp*dt;push(p,.5,p.y);
if(Math.hypot(p.x-ox,p.z-oz)<sp*dt*.35&&dist>1.6)m.stuck+=dt;else m.stuck=0;if(m.stuck>.2&&m.steer<=0){m.steer=1;m.side=Math.random()<.5?-1:1;m.stuck=0}}
if(m.kb>.01){p.x-=dx/(dist||1)*m.kb*dt;p.z-=dz/(dist||1)*m.kb*dt;push(p,.5,p.y);m.kb*=Math.exp(-6*dt)}
{const g=gnd(p.x,p.z,p.y);m.vy=(m.vy||0)-20*dt;p.y+=m.vy*dt;if(p.y<=g){p.y=g;m.vy=0}}
if(m.state===2&&dist<1.5&&TY-p.y<2.6){P.hp-=45*D.dmg*dt;P.nd=0;hurt=Math.max(hurt,.6)}}}monLeft=left}

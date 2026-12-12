/* Bouncing Toyota Yaris enemy: model, spawn, hit, update */
/* bouncing Yaris enemy: the grey Toyota Yaris from the meme. It never sleeps, hops after you nonstop and respawns after it is killed. It does not count as a monster. */
function bgeo(parts){const Pp=[],Nn=[],Cc=[],Ii=[];let o=0;for(const a of parts){const m=new T.Matrix4().compose(new T.Vector3(a[1],a[2],a[3]),new T.Quaternion().setFromEuler(new T.Euler(a[8]||0,0,a[9]||0)),new T.Vector3(a[4],a[5],a[6])),gg=a[0].clone().applyMatrix4(m),p=gg.attributes.position,n=gg.attributes.normal,k=a[7];for(let i=0;i<p.count;i++){Pp.push(p.getX(i),p.getY(i),p.getZ(i));Nn.push(n.getX(i),n.getY(i),n.getZ(i));Cc.push(k[0],k[1],k[2])}gg.index.array.forEach(i=>Ii.push(i+o));o+=p.count}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(Pp,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setAttribute('color',new T.Float32BufferAttribute(Cc,3));g.setIndex(Ii);return g}
const yg=[.62,.64,.68],ygl=[.04,.07,.11],ybk=[.04,.04,.04],ych=[.55,.55,.6],ypl=[.9,.9,.85],yBody=[[cbox,0,.62,0,1.7,.64,3.6,yg],[cbox,0,.99,-1.2,1.62,.14,1.2,yg],[cbox,0,.88,-1.78,1.6,.3,.2,yg],[cbox,0,1.35,.35,1.5,.6,2.2,ygl],[cbox,0,1.2,-.85,1.5,.3,.3,ygl],[cbox,0,1.69,.35,1.58,.08,2.3,yg],[cbox,0,.45,-1.87,1.72,.26,.14,ybk],[cbox,0,.45,1.86,1.72,.26,.14,ybk],[cbox,0,.62,-1.83,.8,.14,.06,ybk],[cbox,0,.5,-1.96,.34,.12,.02,ypl],[cbox,0,.5,1.94,.34,.12,.02,ypl]],yLamp=[];
for(const s of[-1,1]){yBody.push([cbox,s*.76,1.35,-.8,.07,.62,.09,yg],[cbox,s*.77,1.35,.3,.06,.62,.09,yg],[cbox,s*.76,1.35,1.42,.08,.62,.12,yg],[cbox,s*.9,1.12,-.7,.1,.1,.18,yg],[cbox,s*.86,.85,.2,.03,.04,.18,ybk],[cbox,s*.55,1.06,-1.86,.5,.07,.1,ybk,0,s*.45]);
yLamp.push([ccyl,s*.55,.85,-1.9,.34,.06,.34,[1,.12,.06],1.5708,0],[cbox,s*.66,.9,1.82,.3,.22,.05,[.85,.05,.05]]);
for(const z of[-1.2,1.2]){yBody.push([ccyl,s*.82,.32,z,.64,.24,.64,ybk,0,1.5708],[ccyl,s*.93,.32,z,.32,.05,.32,ych,0,1.5708])}}
const yar={root:new T.Group(),b:new T.Group(),state:2,t:0,hp:1,vy:0,yaw:0,sq:0,kb:0,mul:1,hit:0,stuck:0,steer:0,side:1,cc:0};
yar.root.rotation.order='YXZ';yar.root.visible=false;yar.b.add(new T.Mesh(bgeo(yBody),cmat),new T.Mesh(bgeo(yLamp),new T.MeshBasicMaterial({vertexColors:true})));yar.root.add(yar.b);scene.add(yar.root);
function yarSpawn(){const p=yar.root.position;let ok=false;for(let n=0;n<80&&!ok;n++){const L=LN[(Math.random()*10)|0],al=rnd(-170,170),off=rnd(-3,3),hz=Math.random()<.5,x=hz?al:L+off,z=hz?L+off:al;
if(Math.hypot(x-P.x,z-P.z)<110||(x>140&&Math.abs(z)<25)||blocked(x,z,2.5))continue;p.set(x,0,z);ok=true}
if(!ok)p.set(P.x<0?171:-171,0,P.z<0?171:-171);
yar.state=0;yar.t=0;yar.hp=D.hp*2;yar.vy=0;yar.yaw=rnd(0,6.28);yar.sq=0;yar.kb=0;yar.mul=1;yar.hit=0;yar.stuck=0;yar.steer=0;yar.cc=0;yar.root.rotation.set(0,yar.yaw+Math.PI,0);yar.b.scale.set(1,1,1);yar.b.rotation.set(0,0,0);yar.root.visible=true}
function sfxBoing(vol){if(!AC||vol<.03)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(34,t+.16);env(g,t,vol,.2);o.connect(g);g.connect(bus);o.start(t);o.stop(t+.22);
const o2=AC.createOscillator(),g2=AC.createGain();o2.type='triangle';o2.frequency.setValueAtTime(180,t);o2.frequency.exponentialRampToValueAtTime(520,t+.12);env(g2,t,vol*.35,.14);o2.connect(g2);g2.connect(bus);o2.start(t);o2.stop(t+.16)}
function hitYar(dmg,kb){const Y=yar;if(Y.state!==0)return;Y.hit=1;Y.mul=.45;Y.kb=Math.min(Y.kb+kb*.4,4);Y.hp-=dmg;if(Y.hp<=0){Y.state=1;Y.t=0;sfxCrash()}}
function yarUpdate(dt){if(!FO.yaris)return;const Y=yar,p=Y.root.position;Y.hit=Math.max(0,Y.hit-dt*5);
if(Y.state===1){Y.t+=dt;const k=Math.min(1,Y.t/.9);Y.root.rotation.z=k*Math.PI;p.y=1.73*k;Y.b.scale.set(1,1,1);Y.b.rotation.set(0,0,0);if(Y.t>6){Y.state=2;Y.t=0;Y.root.visible=false;Y.root.rotation.z=0}return}
if(Y.state===2){Y.t+=dt;if(Y.t>25)yarSpawn();return}
const TX=P.x,TZ=P.z,TY=P.y,dx=TX-p.x,dz=TZ-p.z,dist=Math.hypot(dx,dz),ta=Math.atan2(dx,dz);
let da=ta-Y.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));Y.yaw+=da*Math.min(1,dt*6);Y.root.rotation.y=Y.yaw+Math.PI;
Y.mul+=(1-Y.mul)*Math.min(1,dt*1.2);const sp=6*D.spd*Y.mul*(1-D.ds*dayF*.5),ox=p.x,oz=p.z,ang=ta+(Y.steer>0?Y.side*1.2:0);Y.steer-=dt;
if(dist>1.2){p.x+=Math.sin(ang)*sp*dt;p.z+=Math.cos(ang)*sp*dt}push(p,1.1,p.y);
if(Math.hypot(p.x-ox,p.z-oz)<sp*dt*.35&&dist>2.5)Y.stuck+=dt;else Y.stuck=0;if(Y.stuck>.3&&Y.steer<=0){Y.steer=1.2;Y.side=Math.random()<.5?-1:1;Y.stuck=0}
if(Y.kb>.01){p.x-=dx/(dist||1)*Y.kb*dt;p.z-=dz/(dist||1)*Y.kb*dt;push(p,1.1,p.y);Y.kb*=Math.exp(-6*dt)}
const g=gnd(p.x,p.z,p.y);Y.vy-=22*dt;p.y+=Y.vy*dt;
if(p.y<=g){p.y=g;Y.vy=8.6+Math.random()*1.2;Y.sq=1;sfxBoing(Math.max(0,1-dist/55)*.9);if(dist<3.2&&TY-p.y<2.4){P.hp-=10*D.dmg;P.nd=0;hurt=Math.max(hurt,.5)}}
if(dist<2.4&&TY-p.y<2.6){P.hp-=30*D.dmg*dt;P.nd=0;hurt=Math.max(hurt,.6)}
Y.sq*=Math.exp(-dt*9);const st=Math.max(0,Y.vy)/9;Y.b.scale.set(1+.14*Y.sq-.05*st,1-.25*Y.sq+.08*st,1+.14*Y.sq-.05*st);Y.b.rotation.x=Y.vy*.012-Y.hit*.25}

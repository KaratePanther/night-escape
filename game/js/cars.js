/* Cars: geometry, spawning, headlights, enter/leave/drive */
const LN=[-171,-133,-95,-57,-19,19,57,95,133,171],CARS=[],PAL=[[.55,.05,.05],[.1,.2,.5],[.7,.7,.72],[.08,.08,.1],[.1,.35,.15],[.75,.55,.1]],cgc=[],cmat=new T.MeshPhongMaterial({vertexColors:true,specular:0x445566,shininess:50}),cbox=new T.BoxGeometry(1,1,1),ccyl=new T.CylinderGeometry(.5,.5,1,10);
function carGeo(ci){if(cgc[ci])return cgc[ci];const pc=PAL[ci],Pp=[],Nn=[],Cc=[],Ii=[];let o=0;
const add=(g,x,y,z,sx,sy,sz,k,rz)=>{const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,0,rz||0)),new T.Vector3(sx,sy,sz)),gg=g.clone().applyMatrix4(m),p=gg.attributes.position,n=gg.attributes.normal;for(let i=0;i<p.count;i++){Pp.push(p.getX(i),p.getY(i),p.getZ(i));Nn.push(n.getX(i),n.getY(i),n.getZ(i));Cc.push(k[0],k[1],k[2])}gg.index.array.forEach(i=>Ii.push(i+o));o+=p.count},
gl=[.04,.07,.11],bk=[.04,.04,.04],hlc=[1,.95,.75],tl=[.85,.04,.04],ch=[.5,.5,.55];
add(cbox,0,.6,0,1.9,.55,4.3,pc);add(cbox,0,.98,-1.2,1.8,.14,1.5,pc);add(cbox,0,1.12,.3,1.6,.5,2.1,gl);add(cbox,0,1.4,.3,1.7,.08,2,pc);
add(cbox,0,.42,-2.18,1.95,.2,.14,bk);add(cbox,0,.42,2.18,1.95,.2,.14,bk);add(cbox,0,.62,-2.16,.7,.14,.05,bk);
for(const s of[-1,1]){for(const z of[-.7,1.3])add(cbox,s*.82,1.12,z,.08,.5,.1,pc);add(cbox,s*.65,.74,-2.16,.4,.16,.06,hlc);add(cbox,s*.65,.76,2.16,.4,.14,.06,tl);add(cbox,s*.99,1,-.6,.1,.1,.22,pc);add(cbox,s*.96,.64,.3,.03,.45,.03,bk);add(cbox,s*.96,.64,1.2,.03,.45,.03,bk);
for(const z of[-1.35,1.35]){add(ccyl,s*.93,.34,z,.68,.24,.68,bk,1.5708);add(ccyl,s*1.03,.34,z,.34,.05,.34,ch,1.5708)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(Pp,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setAttribute('color',new T.Float32BufferAttribute(Cc,3));g.setIndex(Ii);cgc[ci]=g;return g}
function placeCar(c){c.m.position.set(c.x,0,c.z);c.m.rotation.set(0,c.yaw,0);const a=Math.abs(Math.cos(c.yaw)),s=Math.abs(Math.sin(c.yaw)),hw=a*.95+s*2.15,hd=s*.95+a*2.15;c.wb.x0=c.x-hw;c.wb.x1=c.x+hw;c.wb.z0=c.z-hd;c.wb.z1=c.z+hd;c.v=0}
function mkCar(x,z,yaw,ci){const m=new T.Mesh(carGeo(ci),cmat);scene.add(m);const c={m,x,z,yaw,ox:x,oz:z,oy:yaw,v:0,wb:{x0:0,x1:0,z0:0,z1:0,h:1.5,car:true}};W.push(c.wb);placeCar(c);CARS.push(c)}
const cones=new T.Group(),coneMat=new T.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:.1,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}),coneG=new T.ConeGeometry(2.4,13,10,1,true).rotateX(Math.PI/2).translate(0,0,-6.5);
for(const s of[-.65,.65]){const m=new T.Mesh(coneG,coneMat);m.position.set(s,.72,-2.1);cones.add(m)}
for(let k=0;k<90;k++){const L=LN[k%10],al=rnd(-170,170),off=rnd(-4,4),zs=Math.random()<.5,x=zs?L+off:al,z=zs?al:L+off;
if(Math.hypot(x+171,z+171)<16||(x>150&&Math.abs(z)<14))continue;const ci=k%6;
mkCar(x,z,zs?(Math.random()<.5?0:Math.PI):(Math.random()<.5?1.5708:-1.5708),ci)}
function enterCar(c){dc=c;c.v=0;const w=c.wb;w.x0=w.z0=1e5;w.x1=w.z1=1e5+1;c.m.add(cones);cyaw=c.yaw;jumpT=false;fireT=false;gun.visible=false;el('cross').style.display='none'}
function leaveCar(){if(!dc)return;const c=dc,rx=Math.cos(c.yaw),rz=-Math.sin(c.yaw);let ex=c.x+rx*2.6,ez=c.z+rz*2.6;for(const sd of[2.6,-2.6,3.8,-3.8]){const x=c.x+rx*sd,z=c.z+rz*sd;if(!blocked(x,z,.5)){ex=x;ez=z;break}}P.x=ex;P.z=ez;P.yaw=c.yaw;P.pitch=0;placeCar(c);c.m.remove(cones);dc=null;jumpT=false;gun.visible=true;el('cross').style.display=''}
function chase(dt){const c=dc;cyaw+=Math.atan2(Math.sin(c.yaw-cyaw),Math.cos(c.yaw-cyaw))*Math.min(1,dt*5);cam.position.set(c.x+Math.sin(cyaw)*7.5,3.6,c.z+Math.cos(cyaw)*7.5);cam.lookAt(c.x,1.3,c.z)}
function carUpdate(dt){const tap=eTap||jumpTap;eTap=jumpTap=false;
if(dc){near=null;const c=dc,th=Math.max(-1,Math.min(1,(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-jy)),s=Math.max(-1,Math.min(1,(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+jx));
c.v+=th*(th*c.v>=0?14:32)*dt;c.v-=c.v*.3*dt;if(!th)c.v-=Math.sign(c.v)*Math.min(Math.abs(c.v),4*dt);if(keys.Space)c.v*=Math.exp(-3*dt);c.v=Math.max(-8,Math.min(24,c.v));
c.yaw-=s*Math.sign(c.v)*Math.min(1,Math.abs(c.v)/5)*1.9/(1+Math.abs(c.v)/16)*dt;
const fx=-Math.sin(c.yaw),fz=-Math.cos(c.yaw);c.x+=fx*c.v*dt;c.z+=fz*c.v*dt;
const F={x:c.x+fx*1.3,z:c.z+fz*1.3},R={x:c.x-fx*1.3,z:c.z-fz*1.3};push(F,1,0);push(R,1,0);
const nx=(F.x-fx*1.3+R.x+fx*1.3)/2,nz=(F.z-fz*1.3+R.z+fz*1.3)/2,dd=Math.hypot(nx-c.x,nz-c.z),ra=Math.min(1,dd/(Math.abs(c.v)*dt+.001));c.x=nx;c.z=nz;c.sc=(c.sc||0)-dt;
if(dd>.02){c.v*=1-.6*ra;if(ra>.4&&Math.abs(c.v)>5&&c.sc<=0){sfxCrash();c.sc=.4;hurt=Math.max(hurt,.3)}}
const cs=Math.cos(c.yaw),sn=Math.sin(c.yaw);
for(const m of mons){m.cc=(m.cc||0)-dt;if(m.state===3||m.cc>0||Math.abs(c.v)<3||m.root.position.y>1.5)continue;const mx=m.root.position.x-c.x,mz=m.root.position.z-c.z,a=mx*fx+mz*fz,b=mx*cs-mz*sn;
if(Math.abs(a)<2.7&&Math.abs(b)<1.5&&a*c.v>0){hitMon(m,Math.ceil(Math.abs(c.v)*1.2));m.cc=.6;m.kb=6.5;c.v*=.8;sfxCrash()}}
yar.cc-=dt;if(yar.state===0&&yar.cc<=0&&Math.abs(c.v)>3){const yp=yar.root.position,mx=yp.x-c.x,mz=yp.z-c.z,a=mx*fx+mz*fz,b=mx*cs-mz*sn;if(yp.y<1.2&&Math.abs(a)<3.2&&Math.abs(b)<2&&a*c.v>0){hitYar(Math.ceil(Math.abs(c.v)*1.2),6);yar.cc=.6;c.v*=.7;sfxCrash()}}
c.m.position.set(c.x,0,c.z);c.m.rotation.set(0,c.yaw,-s*Math.abs(c.v)/24*.05);P.x=c.x;P.z=c.z;P.y=0;P.vy=0;P.pitch=0;
if(tap)leaveCar();
}else{let best=null,bd=3.6;for(const c of CARS){const d=Math.hypot(c.x-P.x,c.z-P.z);if(d<bd){bd=d;best=c}}near=best;if(tap&&best&&P.y<1)enterCar(best)}}

/* Game flow: reset/begin/finish, player update, main loop */
function reset(){leaveCar();applyCount();CARS.forEach(c=>{c.x=c.ox;c.z=c.oz;c.yaw=c.oy;placeCar(c)});P.x=-171;P.z=-171;P.yaw=-2.02;P.pitch=0;P.hp=100;P.am=WS.map((w,i)=>mag(i));P.rel=0;P.cd=0;selW(0,true);P.y=0;P.vy=0;P.nd=0;hurt=0;mons.forEach(m=>m.placed=false);mons.forEach(place);monLeft=mons.length;if(FO.yaris)yarSpawn();else{yar.state=2;yar.t=0;yar.root.visible=false}}
function lock(){if(!isTouch)try{rd.domElement.requestPointerLock()}catch(e){}}
function begin(){initAudio();if(AC&&AC.state==='suspended')AC.resume();el('menu').style.display='none';el('end').style.display='none';reset();state='play';lock()}
function finish(win){state='over';if(document.exitPointerLock)document.exitPointerLock();fireT=mDown=false;jx=jy=0;
el('et').textContent=win?(FO.scp?'ALL MONSTERS DEAD':'YARIS DESTROYED'):'GAME OVER';el('et').style.color=win?'#8cf':'#c33';el('es').textContent=win?(FO.scp?'The city falls silent.':'The Yaris stops bouncing.'):'It caught you.';el('end').style.display='flex'}
el('go').addEventListener('click',begin);el('tm').addEventListener('click',()=>{el('end').style.display='none';el('menu').style.display='flex'});el('rs').addEventListener('click',begin);
/* update */
function update(dt){
if(swapTap){swapTap=false;if(!dc)selW((P.w+1)%WS.length)}
let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-jy,r=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+jx;const l=Math.hypot(f,r);if(l>1){f/=l;r/=l}
const sy=Math.sin(P.yaw),cyw=Math.cos(P.yaw);P.x+=(-sy*f+cyw*r)*(dc?0:6.4)*dt;P.z+=(-cyw*f-sy*r)*(dc?0:6.4)*dt;push(P,.45,P.y);P.bob+=dt*Math.min(1,l)*9;
const g=gnd(P.x,P.z,P.y);
if(!dc&&(keys.Space||jumpT)&&P.y<=g+.01)P.vy=6.4;P.vy-=18*dt;P.y+=P.vy*dt;if(P.y<=g){P.y=g;P.vy=0}
P.cd-=dt;if(P.rel>0){P.rel-=dt;if(P.rel<=0)P.am[P.w]=mag(P.w)}
const WP=WS[P.w],held=fireT||mDown;if(!held)semi=false;
if(!dc&&held&&P.rel<=0&&P.cd<=0&&(WP.auto||!semi)){semi=true;if(P.am[P.w]>0){shoot();P.cd=WP.cd}else{P.rel=WP.rl;sfxClick()}}
carUpdate(dt);monstersUpdate(dt);yarUpdate(dt);
P.nd=(P.nd||0)+dt;if(P.nd>D.rd&&P.hp<100)P.hp=Math.min(100,P.hp+D.rr*dt);
if(P.hp<=0){P.hp=0;finish(false)}else if(FO.scp?monLeft===0:(yar.state===1&&yar.t>1.2))finish(true)}
let hf=0;
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;time+=dt;ph=(ph+dt/(300*D.day))%1;
sky();rotor.rotation.y+=dt*30;trot.rotation.x+=dt*40;beacon.visible=(time*1.5)%1<.2;
if(state==='play')update(dt);for(const m of mons)pose(m,dt,time);
const mv=Math.min(1,Math.hypot((keys.KeyW?1:0)-(keys.KeyS?1:0)-jy,(keys.KeyD?1:0)-(keys.KeyA?1:0)+jx));
camY+=(P.y-camY)*Math.min(1,dt*16);cam.position.set(P.x,1.7+camY+Math.sin(P.bob)*.04*mv*(P.vy===0?1:0),P.z);if(dc)chase(dt);else cam.rotation.set(P.pitch,P.yaw,0);cam.updateMatrixWorld();
swT=Math.max(0,swT-dt);kick=Math.max(0,kick-dt*10);gun.position.z=-.55+kick*.06;gun.rotation.x=kick*.05;gun.position.y=-.2+Math.sin(P.bob)*.005*mv-swT;
fl-=dt;flash.visible=fl>0;if(fl>0)flash.rotation.z=rnd(0,6.28);flashL.intensity*=Math.exp(-dt*40);
for(const l of tr){if(l.life>0){l.life-=dt;if(l.life<=0)l.visible=false}}
hurt=Math.max(0,hurt-dt*2.5);el('hurt').style.opacity=Math.min(1,hurt+(P.hp<35?.25:0));
coneMat.opacity=.1*(1-dayF);if(engG){const dr=dc&&state==='play';engG.gain.value=dr?.1+Math.abs(dc.v)/24*.1:0;eng.frequency.value=38+(dr?Math.abs(dc.v)*5.5:0)}
if(heliG)heliG.gain.value=Math.max(0,1-Math.max(0,182-P.x)/100)*.5;
if(++hf%5===0){jumpB.textContent=dc?'EXIT':(near?'ENTER':'JUMP');swapB.style.visibility=dc?'hidden':'';el('hint').textContent=dc?(isTouch?'Tap EXIT to leave the car':'E: leave the car'):(near?(isTouch?'Tap ENTER to drive':'E: drive'):'');el('hpfill').style.width=P.hp+'%';el('hpfill').style.background=P.hp<35?'#e22':'#c33';el('ammo').textContent=WS[P.w].name+(P.rel>0?'  RELOADING':'  '+P.am[P.w]+' / '+mag(P.w));
el('dist').textContent=FO.scp?'MONSTERS LEFT '+monLeft:'DESTROY THE YARIS';
let nm=null,nd=1e9;for(const m of mons){if(m.state===3)continue;const dd=Math.hypot(m.root.position.x-P.x,m.root.position.z-P.z);if(dd<nd){nd=dd;nm=m}}
const tp=nm?nm.root.position:(FO.yaris&&yar.state===0?yar.root.position:P),tx=tp.x-P.x,tz=tp.z-P.z,ang=Math.atan2(tx*Math.cos(P.yaw)-tz*Math.sin(P.yaw),-tx*Math.sin(P.yaw)-tz*Math.cos(P.yaw));el('arrow').style.transform='rotate('+ang+'rad)'}
for(const m of mons)m.root.visible=Math.hypot(m.root.position.x-P.x,m.root.position.z-P.z)<scene.fog.far+25;yar.root.visible=yar.state<2&&Math.hypot(yar.root.position.x-P.x,yar.root.position.z-P.z)<scene.fog.far+25;for(const c of CARS)c.m.visible=Math.hypot(c.x-P.x,c.z-P.z)<scene.fog.far+30;for(const b of BL)if(b.cx!=null)b.visible=Math.hypot(b.cx-P.x,b.cz-P.z)<scene.fog.far+45;for(const f of FC)f.visible=Math.hypot(f.fcx-P.x,f.fcz-P.z)<scene.fog.far+60;wvt.offset.y+=dt*.03;wvt.offset.x+=dt*.004;
rd.render(scene,cam)}

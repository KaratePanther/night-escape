/* Setup: renderer, scene, camera, lights, canvas textures */
const T=THREE,isTouch='ontouchstart' in window||navigator.maxTouchPoints>0,el=id=>document.getElementById(id),rnd=(a,b)=>a+Math.random()*(b-a);
if(isTouch)document.body.classList.add('touch');
el('how').textContent=(isTouch?'Left stick: move. Drag on the right: look. FIRE: shoot. SWAP: change weapon. JUMP: jump. Stand next to a car and tap ENTER to drive it (left stick steers). Tap the difficulty label at the top to change it.':'WASD: move. Mouse: look. Click: shoot. Q, 1-4 or mouse wheel: change weapon. Space: jump. R: reload. E: get in or out of a car (WASD drives, Space is the handbrake). F: change difficulty.');
const rd=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'});
rd.setPixelRatio(isTouch?1:Math.min(devicePixelRatio,1.5));rd.setSize(innerWidth,innerHeight);document.body.prepend(rd.domElement);
const scene=new T.Scene();scene.background=new T.Color(0x03040a);scene.fog=new T.Fog(0x03040a,6,90);
const cam=new T.PerspectiveCamera(70,innerWidth/innerHeight,.05,700);cam.rotation.order='YXZ';scene.add(cam);
const hemi=new T.HemisphereLight(0x5566aa,0x111118,.6);scene.add(hemi);
const ml=new T.DirectionalLight(0x8899cc,.5);ml.position.set(-.4,1,.3);scene.add(ml);
const plight=new T.PointLight(0xc8d0e8,.9,30,2);cam.add(plight);
const flashL=new T.PointLight(0xffaa55,0,25,2);flashL.position.set(.2,-.1,-1.2);cam.add(flashL);
addEventListener('resize',()=>{rd.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()});
/* textures */
function cv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function tex(c,rep){const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;if(rep)t.repeat.set(rep,rep);return t}
const wc=cv(128,128),ec=cv(128,128),wx=wc.getContext('2d'),ex=ec.getContext('2d');
wx.fillStyle='#9a9a9f';wx.fillRect(0,0,128,128);ex.fillStyle='#000';ex.fillRect(0,0,128,128);
for(let r=0;r<4;r++)for(let c=0;c<8;c++){const lit=Math.random()<.13,x=c*16+3,y=r*32+6;wx.fillStyle=lit?'#6a5a40':'#1c2230';wx.fillRect(x,y,10,20);if(lit){ex.fillStyle='rgb(255,'+(170+Math.random()*50|0)+',100)';ex.fillRect(x,y,10,20)}}
const gc=cv(64,64),gx=gc.getContext('2d');gx.fillStyle='#2a2b30';gx.fillRect(0,0,64,64);
for(let i=0;i<500;i++){const v=20+Math.random()*30|0;gx.fillStyle='rgb('+v+','+v+','+(v+4)+')';gx.fillRect(Math.random()*64,Math.random()*64,2,2)}
const ft=cv(64,64),fx=ft.getContext('2d'),gr=fx.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'#fff');gr.addColorStop(.25,'#ffd070');gr.addColorStop(.6,'#ff600040');gr.addColorStop(1,'#0000');fx.fillStyle=gr;fx.fillRect(0,0,64,64);

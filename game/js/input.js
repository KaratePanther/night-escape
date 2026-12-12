/* Input: touch controls, keyboard, mouse */
const stick=el('stick'),knob=el('knob'),fireB=el('fire'),jumpB=el('jump'),swapB=el('swap'),dfb=el('dfb');let tJ=null,tL=null,tF=null,tK=null,jumpT=false,jumpTap=false,eTap=false,dc=null,near=null,cyaw=0,lx=0,ly=0;
function joy(x,y){const r=stick.getBoundingClientRect(),dx0=x-r.left-60,dy0=y-r.top-60,l=Math.hypot(dx0,dy0),k=l>55?55/l:1,dx=dx0*k,dy=dy0*k;jx=dx/55;jy=dy/55;knob.style.transform='translate('+dx+'px,'+dy+'px)'}
addEventListener('touchstart',e=>{if(state!=='play')return;e.preventDefault();for(const t of e.changedTouches){const x=t.clientX,y=t.clientY;
if(t.target===dfb){cycleDiff();continue}
if(t.target===fireB){tF=t.identifier;fireT=true;fireB.classList.add('on')}else if(t.target===jumpB){tK=t.identifier;jumpT=true;jumpTap=true;jumpB.classList.add('on')}else if(t.target===swapB){swapTap=true}else if(x<innerWidth*.42&&y>innerHeight*.35&&tJ===null){tJ=t.identifier;joy(x,y)}else if(tL===null){tL=t.identifier;lx=x;ly=y}}},{passive:false});
addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches){if(t.identifier===tJ)joy(t.clientX,t.clientY);else if(t.identifier===tL){P.yaw-=(t.clientX-lx)*.0048;P.pitch=Math.max(-1.35,Math.min(1.35,P.pitch-(t.clientY-ly)*.0048));lx=t.clientX;ly=t.clientY}}},{passive:false});
function tend(e){for(const t of e.changedTouches){if(t.identifier===tJ){tJ=null;jx=jy=0;knob.style.transform=''}if(t.identifier===tL)tL=null;if(t.identifier===tF){tF=null;fireT=false;fireB.classList.remove('on')}if(t.identifier===tK){tK=null;jumpT=false;jumpB.classList.remove('on')}}}
addEventListener('touchend',tend);addEventListener('touchcancel',tend);addEventListener('gesturestart',e=>e.preventDefault());
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyE'&&!e.repeat)eTap=true;if(e.code==='Space')e.preventDefault();if(e.code==='KeyR'&&state==='play'&&P.rel<=0&&P.am[P.w]<mag(P.w)){P.rel=WS[P.w].rl;sfxClick()}
if(e.code==='KeyF'&&!e.repeat&&state==='play')cycleDiff();
if(state==='play'&&!e.repeat){if(e.code==='KeyQ')swapTap=true;else if(/^Digit[1-4]$/.test(e.code)&&!dc){const i=+e.code[5]-1;if(i!==P.w)selW(i)}}});
addEventListener('keyup',e=>{keys[e.code]=false});
addEventListener('mousedown',e=>{if(e.button!==0||state!=='play'||e.target===dfb)return;mDown=true;if(!document.pointerLockElement)lock()});
addEventListener('mouseup',()=>{mDown=false});
addEventListener('mousemove',e=>{if(state!=='play'||isTouch&&!document.pointerLockElement)return;if(document.pointerLockElement||mDown){P.yaw-=e.movementX*.0022;P.pitch=Math.max(-1.35,Math.min(1.35,P.pitch-e.movementY*.0022))}});
addEventListener('click',e=>{if(e.target===dfb&&state==='play')cycleDiff()});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('wheel',e=>{if(state!=='play'||dc||!e.deltaY)return;selW((P.w+(e.deltaY>0?1:WS.length-1))%WS.length)},{passive:true});

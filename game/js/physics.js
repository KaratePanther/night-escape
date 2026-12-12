/* Collision grid, player/monster push-out, raycast boxes, ground height, stairs lookup */
const GR={},GS=16,NONE=[];
function nbx(x,z){return GR[Math.floor(x/GS)+','+Math.floor(z/GS)]||NONE}
function gset(w){const a=Math.floor((w.x0-1.5)/GS),b=Math.floor((w.x1+1.5)/GS),c=Math.floor((w.z0-1.5)/GS),d=Math.floor((w.z1+1.5)/GS);for(let i=a;i<=b;i++)for(let j=c;j<=d;j++){const k=i+','+j;(GR[k]||(GR[k]=[])).push(w)}}
for(const w of W)if(!w.car)gset(w);
function bound(p,r){p.x=Math.max(-184,Math.min(262,p.x));p.z=Math.max(-184,Math.min(184,p.z));if(p.x>182){const m=5-r;if(Math.abs(p.z)>m){if(p.x<183)p.x=182;else p.z=Math.max(-m,Math.min(m,p.z))}}}
/* collisions */
let T0,T1;function sl(o,d,lo,hi){if(Math.abs(d)<1e-8)return o>=lo&&o<=hi;let a=(lo-o)/d,c=(hi-o)/d;if(a>c){const x=a;a=c;c=x}if(a>T0)T0=a;if(c<T1)T1=c;return T0<=T1}
function rayBox(o,d,w){T0=0;T1=1e9;return sl(o.x,d.x,w.x0,w.x1)&&sl(o.y,d.y,0,w.h)&&sl(o.z,d.z,w.z0,w.z1)?T0:1e9}
function pb(p,r,y,w){if(w.h<=y+.55)return;const cx=Math.max(w.x0,Math.min(p.x,w.x1)),cz=Math.max(w.z0,Math.min(p.z,w.z1)),dx=p.x-cx,dz=p.z-cz,d2=dx*dx+dz*dz;
if(d2<r*r){if(d2>1e-6){const d=Math.sqrt(d2);p.x=cx+dx/d*r;p.z=cz+dz/d*r}else p.x=w.x0-r}}
function push(p,r,y){y=y||0;const L=nbx(p.x,p.z);for(let i=0;i<L.length;i++)pb(p,r,y,L[i]);for(let i=0;i<CARS.length;i++)pb(p,r,y,CARS[i].wb);bound(p,r)}
const blocked=(x,z,r)=>W.some(w=>x>w.x0-r&&x<w.x1+r&&z>w.z0-r&&z<w.z1+r);
function gh(w,x,z,y,g){return w.h<=y+.55&&w.h>g&&x>w.x0-.3&&x<w.x1+.3&&z>w.z0-.3&&z<w.z1+.3?w.h:g}
function gnd(x,z,y){let g=0;const L=nbx(x,z);for(let i=0;i<L.length;i++)g=gh(L[i],x,z,y,g);for(let i=0;i<CARS.length;i++)g=gh(CARS[i].wb,x,z,y,g);return g}
function stairFor(x,z){for(const s of ST){if(x>s.x0-.3&&x<s.x1+.3&&z>s.z0-.3&&z<s.z1+.3)return s}return null}

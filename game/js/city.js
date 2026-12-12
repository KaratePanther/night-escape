/* City: merged building mesh, collision boxes (W), outside stairs (ST) */
/* city (one merged mesh) */
const bg=new T.BoxGeometry(1,1,1),P_=[],N_=[],U_=[],C_=[],I_=[],W=[],ST=[],BL=[],bmat=new T.MeshPhongMaterial({map:tex(wc),emissiveMap:tex(ec),emissive:0xffffff,emissiveIntensity:.9,vertexColors:true,specular:0,shininess:0});let vo=0;
function flush(cx,cz){if(!P_.length)return;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('normal',new T.Float32BufferAttribute(N_,3));g.setAttribute('uv',new T.Float32BufferAttribute(U_,2));g.setAttribute('color',new T.Float32BufferAttribute(C_,3));g.setIndex(I_);const m=new T.Mesh(g,bmat);m.cx=cx;m.cz=cz;scene.add(m);BL.push(m);P_.length=N_.length=U_.length=C_.length=I_.length=0;vo=0}
function addBox(cx,cy,cz,w,h,d,col,win){const pa=bg.attributes.position,na=bg.attributes.normal,ua=bg.attributes.uv;
for(let i=0;i<24;i++){P_.push(pa.getX(i)*w+cx,pa.getY(i)*h+cy,pa.getZ(i)*d+cz);N_.push(na.getX(i),na.getY(i),na.getZ(i));const f=(i/4)|0;let u=.01,v=.01;
if(win&&f!==2&&f!==3){u=ua.getX(i)*(f<2?d:w)/20;v=ua.getY(i)*h/16}U_.push(u,v);C_.push(col[0],col[1],col[2])}
for(let i=0;i<36;i++)I_.push(bg.index.array[i]+vo);vo+=24}
const K=4;for(let i=-K;i<=K;i++)for(let j=-K;j<=K;j++){const cx=i*38,cz=j*38;addBox(cx,.1,cz,26,.2,26,[.35,.35,.37],0);
for(let a=0;a<2;a++)for(let b=0;b<2;b++){if(Math.random()<.1)continue;const st=Math.random()<.3,w=rnd(7,10),d=rnd(7,10),h=st?rnd(5.5,8.5):rnd(9,48),x=cx+(a?6:-6),z=cz+(b?6:-6),t=rnd(.55,1);
addBox(x,h/2,z,w,h,d,[t*rnd(.85,1),t*rnd(.85,1),t*rnd(.9,1.1)],1);W.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,h});
if(st){const bb={x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2},sw=Math.random()<.5,bu=sw?z:x,bv=sw?x:z,su=sw?d:w,sv=sw?w:d,oU=sw?(b?1:-1):(a?1:-1),oV=sw?(a?1:-1):(b?1:-1),n=Math.ceil(h/.4),r=h/n,zt=bv-oV*sv/2+oV*.5,uc=bu+oU*(su/2+.9);
for(let i=0;i<n;i++){const vc=zt+oV*(n-1-i)*.5,tp=(i+1)*r,sx=sw?vc:uc,sz=sw?uc:vc,wx=sw?.5:1.8,wz=sw?1.8:.5,c=.5-(i%2)*.07;addBox(sx,tp/2,sz,wx,tp,wz,[c,c,c+.02],0);W.push({x0:sx-wx/2,x1:sx+wx/2,z0:sz-wz/2,z1:sz+wz/2,h:tp});bb.x0=Math.min(bb.x0,sx-wx/2);bb.x1=Math.max(bb.x1,sx+wx/2);bb.z0=Math.min(bb.z0,sz-wz/2);bb.z1=Math.max(bb.z1,sz+wz/2)}
const vb=zt+oV*(n-1)*.5+oV*1.2;ST.push({x0:bb.x0,x1:bb.x1,z0:bb.z0,z1:bb.z1,bx:sw?vb:uc,bz:sw?uc:vb,tx:sw?zt:uc,tz:sw?uc:zt,h,rf:{x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2},ex:sw?zt:uc-oU*2.4,ez:sw?uc-oU*2.4:zt})}}flush(cx,cz)}

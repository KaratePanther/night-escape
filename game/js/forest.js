/* Forest border around the map */
/* forest border: dense pine trees just outside the walkable area (instanced, one mesh per 60 m chunk, hidden when far away) */
const FC=[],tg=(()=>{const Pp=[],Nn=[],Cc=[],Ii=[];let o=0;const add=(g,y,k)=>{g.translate(0,y,0);const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){Pp.push(p.getX(i),p.getY(i),p.getZ(i));Nn.push(n.getX(i),n.getY(i),n.getZ(i));Cc.push(k[0],k[1],k[2])}g.index.array.forEach(i=>Ii.push(i+o));o+=p.count};
add(new T.CylinderGeometry(.22,.34,2,5,1,true),1,[.2,.12,.07]);add(new T.ConeGeometry(2.7,4,6,1,true),3.8,[.04,.15,.06]);add(new T.ConeGeometry(2.1,3.6,6,1,true),6,[.05,.18,.07]);add(new T.ConeGeometry(1.4,3,6,1,true),8,[.07,.22,.09]);
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(Pp,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setAttribute('color',new T.Float32BufferAttribute(Cc,3));g.setIndex(Ii);return g})(),
tmat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),td=new T.Object3D(),tcol=new T.Color();
function forest(x0,x1,z0,z1,skip){const CH=60,SP=6;for(let cx=x0;cx<x1;cx+=CH)for(let cz=z0;cz<z1;cz+=CH){const L=[],ex1=Math.min(cx+CH,x1),ez1=Math.min(cz+CH,z1);
for(let x=cx;x<ex1;x+=SP)for(let z=cz;z<ez1;z+=SP){const tx=x+rnd(-2.2,2.2),tz=z+rnd(-2.2,2.2);if(!skip||!skip(tx,tz))L.push(tx,tz)}
const n=L.length/2;if(!n)continue;const m=new T.InstancedMesh(tg,tmat,n);m.frustumCulled=false;
for(let i=0;i<n;i++){const s=rnd(.85,1.5);td.position.set(L[i*2],0,L[i*2+1]);td.rotation.set(0,rnd(0,6.28),0);td.scale.set(s*rnd(.85,1.15),s*rnd(.9,1.1),s*rnd(.85,1.15));td.updateMatrix();m.setMatrixAt(i,td.matrix);const v=rnd(.55,1);tcol.setRGB(v*rnd(.8,1),v,v*rnd(.8,1));m.setColorAt(i,tcol)}
m.fcx=(cx+ex1)/2;m.fcz=(cz+ez1)/2;scene.add(m);FC.push(m)}}
forest(-250,-192,-250,250);forest(-192,184,-250,-192);forest(-192,184,192,250);forest(240,294,-250,250,(x,z)=>x<266&&Math.abs(z)<7);

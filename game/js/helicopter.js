/* Helicopter and beam at the exit (scenery) */
/* helicopter */
const heli=new T.Group();
const hmat=new T.MeshPhongMaterial({color:0x30363b,specular:0x445566,shininess:30});
function hm(g,x,y,z,m,p){const o=new T.Mesh(g,m||hmat);o.position.set(x,y,z);(p||heli).add(o);return o}
hm(new T.SphereGeometry(1.4,10,8),0,1.9,0).scale.set(1,.9,1.9);hm(new T.BoxGeometry(.3,.35,4.5),0,2.3,-3.8);
hm(new T.BoxGeometry(.1,.1,3.4),1,.5,0);hm(new T.BoxGeometry(.1,.1,3.4),-1,.5,0);hm(new T.BoxGeometry(.1,1,.1),.9,1,.6);hm(new T.BoxGeometry(.1,1,.1),-.9,1,.6);
hm(new T.SphereGeometry(.9,8,6),0,2.0,1.5,new T.MeshPhongMaterial({color:0x6699bb,shininess:90,transparent:true,opacity:.8})).scale.set(1,.8,1.1);
const rotor=new T.Group();rotor.position.y=3.2;heli.add(rotor);hm(new T.BoxGeometry(10,.05,.35),0,0,0,null,rotor);hm(new T.BoxGeometry(.35,.05,10),0,0,0,null,rotor);
const trot=new T.Group();trot.position.set(.25,2.5,-6);heli.add(trot);hm(new T.BoxGeometry(.05,1.4,.12),0,0,0,null,trot);
const beacon=hm(new T.SphereGeometry(.14,6,4),0,3.35,-.2,new T.MeshBasicMaterial({color:0xff2222}));
const beam=new T.Mesh(new T.CylinderGeometry(1.2,3,80,12,1,true),new T.MeshBasicMaterial({color:0x88aaff,transparent:true,opacity:.12,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide}));beam.position.set(EX+6,40,EZ);scene.add(beam);

const hl=new T.PointLight(0xfff0cc,1.2,45);hl.position.set(EX-2,6,EZ);scene.add(hl);

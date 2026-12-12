/* World: road markings, river, bridge, water, ground */
for(const L of LN.slice(1,9)){for(let s=-170;s<=170;s+=6){addBox(L,.03,s,.25,.04,3,[.6,.55,.25],0);addBox(s,.03,L,3,.04,.25,[.6,.55,.25],0)}flush(null)}
/* river on the east edge, bridge to the exit */
const EX=252,EZ=0;
addBox(183.3,.55,97.5,2.4,1.1,185,[.3,.3,.32],0);addBox(183.3,.55,-97.5,2.4,1.1,185,[.3,.3,.32],0);
addBox(222,.125,0,80,.25,10,[.22,.22,.24],0);W.push({x0:182,x1:262,z0:-5,z1:5,h:.25});
for(const s of[-5,5])addBox(222,.7,s,80,.9,.15,[.3,.3,.32],0);
for(const x of[196,212,228])addBox(x,-.5,0,2.4,1.5,8,[.25,.25,.27],0);
for(const s of[-4.6,4.6])addBox(EX,3.25,s,.8,6.5,.8,[.8,.7,.3],0);addBox(EX,6.5,0,.8,.8,10.4,[.9,.8,.35],0);
const wvc=cv(128,128),wvx=wvc.getContext('2d');wvx.fillStyle='#0c1c2e';wvx.fillRect(0,0,128,128);for(let i=0;i<60;i++){wvx.fillStyle='rgba(120,160,200,'+(.08+Math.random()*.1)+')';wvx.fillRect(Math.random()*128,Math.random()*128,10+Math.random()*30,1.5)}
const wvt=tex(wvc),water=new T.Mesh(new T.PlaneGeometry(52,520).rotateX(-Math.PI/2),new T.MeshPhongMaterial({map:wvt,specular:0x7799bb,shininess:70}));wvt.repeat.set(6,60);water.position.set(212,.08,0);scene.add(water);
flush(null);
const gm=new T.Mesh(new T.PlaneGeometry(900,900).rotateX(-Math.PI/2),new T.MeshPhongMaterial({map:tex(gc,126),specular:0x111111,shininess:8}));scene.add(gm);

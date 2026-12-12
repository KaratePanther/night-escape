/* Moon, stars, sun and the day/night cycle */
/* sky */
const moon=new T.Mesh(new T.SphereGeometry(12,12,8),new T.MeshBasicMaterial({color:0xdfe6ff,fog:false}));moon.position.set(200,160,-350);scene.add(moon);
const sp=[];for(let i=0;i<400;i++){const a=rnd(0,6.28),e=rnd(.05,1.4);sp.push(Math.cos(a)*Math.cos(e)*450,Math.sin(e)*450,Math.sin(a)*Math.cos(e)*450)}
const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));const starM=new T.PointsMaterial({size:1.6,sizeAttenuation:false,fog:false,color:0xffffff,transparent:true});const stars=new T.Points(sg,starM);scene.add(stars);
/* day/night cycle: 5 minutes per full day on Medium (longer on Easy, shorter on Hard), starts at night */
const cN=new T.Color(0x03040a),cD=new T.Color(0x8fb4d8),cS=new T.Color(0xd9774a),cc=new T.Color(),hN=new T.Color(0x5566aa),hD=new T.Color(0xbcd4ee),lN=new T.Color(0x8899cc),lD=new T.Color(0xfff1d6),sun=new T.Mesh(new T.SphereGeometry(16,12,8),new T.MeshBasicMaterial({color:0xfff2c0,fog:false}));scene.add(sun);
let ph=.1;
function sky(){const a=ph*6.2832,h=-Math.cos(a),x=Math.sin(a),d=Math.max(0,Math.min(1,(h+.15)/.5)),tw=Math.max(0,1-Math.abs(h)*4)*.55;
dayF=d;cc.copy(cN).lerp(cD,d).lerp(cS,tw);scene.background.copy(cc);scene.fog.color.copy(cc);scene.fog.near=6+d*30;scene.fog.far=90+d*80;
hemi.color.copy(hN).lerp(hD,d);hemi.intensity=.6+d*.6;ml.color.copy(lN).lerp(lD,d);ml.intensity=.5+d*.8;
const s=h>=0?1:-1;ml.position.set(s*x,Math.abs(h)+.15,s*.3);
sun.position.set(P.x+x*420,h*420,P.z+126);sun.visible=h>-.12;moon.position.set(P.x-x*420,-h*420,P.z-126);moon.visible=h<.12;stars.position.set(P.x,0,P.z);
starM.opacity=Math.max(0,1-d*1.4);bmat.emissiveIntensity=.9*(1-d);plight.intensity=.9*(1-d*.85);beam.material.opacity=.12*(1-d*.8)}

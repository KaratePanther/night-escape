/* Difficulty levels, enemy tick-box list, difficulty menu functions */
/* difficulty: n = monster count, hp = monster HP, spd = monster speed multiplier, ds = how much daylight slows them,
   dmg = monster hit damage multiplier, rd/rr = regen delay (s) and rate (HP/s), mag = magazine size multiplier,
   climb = monsters can climb stairs, awake = monsters start awake, day = day/night cycle length multiplier */
const DIFF={easy:{n:11,hp:60,spd:.75,ds:.5,dmg:.7,rd:2,rr:3,mag:1.5,climb:false,awake:false,day:1.4},
medium:{n:18,hp:90,spd:1,ds:.4,dmg:1,rd:4,rr:1.5,mag:1,climb:true,awake:false,day:1},
hard:{n:27,hp:130,spd:1.1,ds:.2,dmg:1.3,rd:8,rr:.6,mag:.6,climb:true,awake:true,day:.8}};
let DF='medium';try{const sv=localStorage.getItem('ne_diff');if(DIFF[sv])DF=sv}catch(e){}
let D=DIFF[DF];
/* who you fight: add a new enemy type here and it shows up as a tick box in the menu */
const FOES=[{id:'scp',name:'SCPs'},{id:'yaris',name:'YARIS'}];
let FO={};try{FO=JSON.parse(localStorage.getItem('ne_foes'))||{}}catch(e){}
FOES.forEach(f=>{if(typeof FO[f.id]!=='boolean')FO[f.id]=true});if(!FOES.some(f=>FO[f.id]))FOES.forEach(f=>FO[f.id]=true);
function drawFoes(){const h=el('foes');h.innerHTML='';FOES.forEach(f=>{const l=document.createElement('label');l.className='foe'+(FO[f.id]?' on':'');const i=document.createElement('input');i.type='checkbox';i.checked=FO[f.id];const t=document.createElement('span');t.className='tick';const n=document.createElement('span');n.textContent=f.name;l.appendChild(i);l.appendChild(t);l.appendChild(n);
i.addEventListener('change',()=>{FO[f.id]=i.checked;if(!FOES.some(g=>FO[g.id])){FO[f.id]=true;i.checked=true}l.classList.toggle('on',FO[f.id]);try{localStorage.setItem('ne_foes',JSON.stringify(FO))}catch(e){}});h.appendChild(l)})}
/* difficulty selection: speed, damage, regen and magazine size apply at once; monster count, HP and wake state apply from the next game start */
const DK=['easy','medium','hard'],DC={easy:'#8d8',medium:'#dd8',hard:'#f66'},
DD={easy:'Fewer, weaker, slower monsters that cannot climb stairs. Faster healing and bigger magazines.',medium:'The standard game.',hard:'More, tougher, faster monsters, all awake from the start. Slow healing, smaller magazines, harder hits.'};
function setDiff(k){if(!DIFF[k])k='medium';DF=k;D=DIFF[k];try{localStorage.setItem('ne_diff',k)}catch(e){}P.am=P.am.map((a,i)=>Math.min(a,mag(i)));
document.querySelectorAll('.df').forEach(b=>b.classList.toggle('on',b.dataset.d===k));el('dfd').textContent=DD[k];const b=el('dfb');b.textContent=k.toUpperCase()+(isTouch?'':'  [F]');b.style.color=DC[k];b.style.borderColor=DC[k]}
function cycleDiff(){setDiff(DK[(DK.indexOf(DF)+1)%3])}
document.querySelectorAll('.df').forEach(b=>b.addEventListener('click',()=>setDiff(b.dataset.d)));

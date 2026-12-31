const K=17/15 // design coordinates to metres at a 20.4-inch cubit

const el=id=>document.getElementById(id),T=THREE,scene=new T.Scene,rig=new T.Group,cam=new T.PerspectiveCamera(58,1,.04,650),r=new T.WebGLRenderer({canvas:el('world'),antialias:true})
scene.add(rig);rig.add(cam);r.outputEncoding=T.sRGBEncoding;r.xr.enabled=true;r.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(1650000/(innerWidth*innerHeight))))
function size(){if(r.xr.isPresenting)return;r.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}onresize=size;size()
scene.background=new T.Color(0xc9d8dc);scene.fog=new T.FogExp2(0xc7d1d2,.009)
const sun=new T.DirectionalLight(0xffefda,1.36),hemi=new T.HemisphereLight(0xeef8ff,0xad9684,.86)
sun.position.set(-40,46,38);scene.add(sun,hemi)
const mesh=(g,c,x,y,z)=>{let m=new T.Mesh(g,new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);scene.add(m);return m}
let soil=mesh(new T.PlaneGeometry(600,600),0x594939,0,-.18,0);soil.rotation.x=-Math.PI/2
const canvas=document.createElement('canvas');canvas.width=canvas.height=512;const ctx=canvas.getContext('2d')
ctx.fillStyle='#eee';ctx.fillRect(0,0,512,512)
for(let i=0;i<42000;i++){ctx.fillStyle='rgba(35,22,10,'+Math.random()*.38+')';ctx.fillRect(Math.random()*512,Math.random()*512,Math.random()*6,Math.random()*3)}
const noise=new T.CanvasTexture(canvas);noise.wrapS=noise.wrapT=T.RepeatWrapping
soil.material.map=noise.clone();soil.material.map.needsUpdate=true;soil.material.map.repeat.set(68,68)
for(let i=0;i<44;i++){let a=i*2.4;if(Math.cos(a)>.68)continue;let m=mesh(new T.IcosahedronGeometry(1,1),0x536264,Math.sin(a)*180,-14,Math.cos(a)*180);m.scale.set(55,34+Math.random()*55,52)}
let shade=mesh(new T.PlaneGeometry(124,27),0x29231b,0,-.17,1);shade.rotation.x=-Math.PI/2;shade.visible=false
el('world').addEventListener('webglcontextlost',fail)
const halo=document.createElement('canvas');halo.width=halo.height=128
const hc=halo.getContext('2d'),gradient=hc.createRadialGradient(64,64,0,64,64,64)
for(const [p,a] of [[0,1],[.12,.5],[.38,.13],[1,0]])gradient.addColorStop(p,'rgba(255,255,255,'+a+')')
hc.fillStyle=gradient;hc.fillRect(0,0,128,128)
const soft=new T.CanvasTexture(halo),amber=new T.SpriteMaterial({map:soft,color:0xffac47,blending:T.AdditiveBlending,opacity:.65,depthWrite:false})
function glowAt(x,y,z){let m=new T.Sprite(amber);m.scale.setScalar(1.75);m.position.set(x,y,z);lamps.push(m);scene.add(m)}
const shadow=new T.MeshBasicMaterial({map:soft,color:0x160e09,transparent:true,opacity:.94,depthWrite:false})
function contact(x,y,z,w,d){let m=new T.Mesh(new T.PlaneGeometry(w,d),shadow);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);scene.add(m)}
for(let k of [-1,1]){
contact(8*k,4.612,1,8,4);contact(6.6*k,-.16,25,8,19)
for(let i=-21;i<=21;i+=6)contact(i,4.61,k*4,5,4)
}
contact(0,-.155,25,14,32)
for(let i=-54;i<=54;i+=9)contact(i,-.165,0,49,45)
for(let k of [-1,1])for(let a=6;a<=50;a+=4)if(a!==10&&a!==14&&!(k<0&&a>=46))contact(a*k,-.157,15,3.8,6)
const sky=new T.Mesh(new T.SphereGeometry(450,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{cloud:{value:noise}},vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform sampler2D cloud;varying vec3 dir;void main(){
vec3 d=normalize(dir);vec2 p=d.xz/(max(d.y,0.)+.15);
float c=texture2D(cloud,p*.004).r*.65+texture2D(cloud,p*.018).r*.35;
vec3 col=mix(vec3(.93,.87,.75),vec3(.29,.46,.57),smoothstep(.0,.53,d.y));
gl_FragColor=vec4(mix(col,vec3(.97,.95,.87),smoothstep(.69,.87,c)*.63)+vec3(.3,.22,.1)*pow(max(0.,dot(d,normalize(vec3(-.8,.53,-1.)))),10.),1.);}`}))
scene.add(sky)
soil.material.bumpMap=soil.material.map;soil.material.bumpScale=.075

const lamp=new T.MeshBasicMaterial({color:0xffdb85}),lamps=[]
for(let i=-24;i<=24;i+=4)for(let side of [-1,1]){
 const z=side*3.35
 mesh(new T.CylinderGeometry(.025,.025,1.1,6),0x30221b,i,8.1,z)
 mesh(new T.CylinderGeometry(.24,.13,.12,12),0x372621,i,7.5,z)
 let flame=new T.Mesh(new T.SphereGeometry(.088,9,7),lamp);flame.scale.y=1.8;flame.position.set(i,7.67,z);scene.add(flame);lamps.push(flame);glowAt(i,7.67,z)}
const lights=Array.from({length:3},()=>{let l=new T.PointLight(0xffab54,2,9,2);scene.add(l);return l})
// Generated set dressing follows the revised Blender envelope. The camera rig stays unscaled.
for(const node of scene.children)if(node!==rig&&(node.isMesh||node.isSprite)){node.position.multiplyScalar(K);node.scale.multiplyScalar(K)}
// At eye level a 1.8 m visitor, posts and rungs establish a common measure.
const pieces=[]
function part(geo,color,a,b,c,sx,sy,sz,rz=0){
 let m=new T.Mesh(geo);m.position.set(a,b,c);m.scale.set(sx,sy,sz);m.rotation.z=rz;m.updateMatrix()
 pieces.push([geo,new T.Color(color).convertSRGBToLinear(),m.matrix])
}
const ball=new T.SphereGeometry(1,12,9),coat=new T.CylinderGeometry(.69,1,1,12),pole=new T.CylinderGeometry(1,1,1,10),block=new T.BoxGeometry()
function person(a,b,robe,scarf,keeper=false){a*=K;b*=K;
 const skin=0x905235,turn=keeper?Math.PI:a<-50&&a>-53?2.67:.65
 function p(g,c,u,v,w,h,j,k,l){let m=new T.Object3D();m.position.set(a+Math.cos(turn)*u+Math.sin(turn)*w,v-(keeper?0:.18*K),b+Math.cos(turn)*w-Math.sin(turn)*u);m.rotation.set(0,turn,l||0,'YXZ');m.scale.set(h,j,k);m.updateMatrix();pieces.push([g,new T.Color(c).convertSRGBToLinear(),m.matrix])}
 for(let s of [-1,1]){
 p(ball,0x301f17,.11*s,.058,.04,.077,.058,.15)
 p(pole,skin,.11*s,.21,0,.057,.3,.057)
 p(pole,robe,.233*s,1.246,0,.078,.34,.08,s*.17)
 p(pole,skin,.274*s,.975,.024,.05,.25,.054,s*.073)
 p(ball,skin,.288*s,.835,.025,.048,.082,.062)}
 p(coat,robe,0,.643,0,.278,.81,.193)
 for(let i=0;i<16;i++){let t=i*Math.PI/8;p(ball,robe,.221*Math.cos(t),.598,.151*Math.sin(t),.026,.351,.027,-.09*Math.cos(t))}
 p(ball,skin,0,1.622,.115,.022,.034,.023)
 p(ball,0x351d19,0,1.566,.079,.085,.072,.056)
 p(ball,scarf,-.126,1.302,.132,.047,.25,.036,-.14)
 p(ball,scarf,.135,1.197,-.144,.079,.328,.037,.07)
 p(coat,robe,0,1.226,0,.245,.45,.177)
 p(ball,robe,0,1.393,0,.288,.114,.166)
 p(pole,0x39251c,0,1.033,0,.24,.064,.174)
 p(pole,skin,0,1.516,0,.078,.155,.08)
 p(ball,skin,0,1.634,.012,.104,.141,.113)
 p(ball,scarf,0,1.722,-.01,.132,.078,.143)
 p(coat,scarf,0,1.557,-.092,.148,.3,.083)
 p(ball,scarf,0,1.464,0,.194,.073,.18)
 if(keeper)return
 contact(a,-.143*K,b,2,1.2);contact(a+.3,-.142*K,b-.12,2.8,.91)
}
person(-69,12,0x8a4830,0xe4cd99);person(-65,12.6,0x3d5050,0x906342)
person(-69,1.5,0x40515b,0xd2b883);person(-45.7,14.2,0x35596a,0xe1ad68)
person(-3.45,31,0x474736,0xebd3ad);person(16,16,0x754022,0xd7bc94)
const footZ=14.28*K,headZ=11.43*K,baseY=-.18*K,topY=15.48
for(let a of [-46.9,-46.25]){
 const m=new T.Object3D()
 m.position.set(a*K,(topY+baseY)/2,(footZ+headZ)/2)
 m.rotation.x=Math.atan2(headZ-footZ,topY-baseY)
 m.scale.set(.095,Math.hypot(topY-baseY,footZ-headZ),.12)
 m.updateMatrix();pieces.push([block,new T.Color(0x634832).convertSRGBToLinear(),m.matrix])
}
for(let i=0;i<51;i++){
 const t=(i+1)/52
 part(pole,0x967350,-46.575*K,baseY+(topY-baseY)*t,footZ+(headZ-footZ)*t,.032,.84,.032,Math.PI/2)
}
for(let i=0;i<=30;i++){
 let a=-68.58+i*4.572,h=i%5===0?1.18:.49
 part(pole,0x50311b,a*K,h/2-.18*K,33*K,.072,h,.072)
 part(pole,0xf1d8a0,a*K,h-.275,33*K,.075,.13,.075)
}
for(let geo of new Set(pieces.map(p=>p[0]))){
 let parts=pieces.filter(p=>p[0]===geo),group=new T.InstancedMesh(geo,new T.MeshStandardMaterial(),parts.length)
 parts.forEach(([,color,matrix],i)=>{group.setMatrixAt(i,matrix);group.setColorAt(i,color)})
 group.frustumCulled=false;scene.add(group)
}
let pace=false
function overlook(){let d=12+132/Math.max(.47,Math.min(1.95,cam.aspect));jump(0,d,0);pitch=Math.atan2(6,d-10)}
function bow(){jump(-73,4,-1.035);pitch=.42}
function side(){jump(-46.55,22,0);pitch=.415}
function startPace(){jump(-68.58,35,-1.535);pitch=.054;pace=true}
function ramp(){auto=false;jump(0,38);pitch=.18}
function scaleGuide(){text(`<a href="height.svg" target="_blank">Compare a person with the Ark ↗</a><br><small>Genesis 6:15 · 300 × 50 × 30 cubits</small><h2>Stand beside the Ark</h2>
<p>Genesis gives the dimensions in cubits. Using the 20.4-inch royal cubit chosen by Ark Encounter gives 510 × 85 × 51 feet. The exact cubit is uncertain. This reconstruction includes the roof in the height. The figures stand 5 ft 11 in tall.</p>
<button onclick="overlook()">Full broadside</button> <button onclick="bow()">Beneath the bow</button> <button onclick="side()">51 ladder rungs</button>
<p>Walk the length of the hull in about 111 seconds at a normal walking pace. Each post marks 10 cubits. Turn your view toward the ship as you walk.</p>
<button onclick="startPace()">Walk 510 ft</button> <button onclick="ramp()">Boarding ramp</button> <button onclick="guide()">Gallery stops</button>`)}
el('scale').onclick=scaleGuide

let x=-54,z=17.8,yaw=-1.075,pitch=.21,axis=[0,0],drag,keys=new Set(),auto=false,session=null,latch=false,lit=true,done=new Set(),last=0
// One coordinate system, hull, camera and render loop for all museum stops.
// Floor tops measured in the exported bay geometry, before K.
const stops = {
 stores: [0,-4,0,-1.32,'Food stores','6.21','Who needed food?','Noah was told to gather food for his family and for the animals. Imagine carrying grain from the bins to the pens. Which supplies would you keep closest to the aisle?'],
 gallery: [1,0,2,0,'Main gallery','6.16','Three levels','Genesis describes three levels and a door in the side. Try the measuring bench on the left or the jars on the right.'],
 pens: [1,13,2.8,-.68,'Animal pens','7.14','Caring for animals','Look for the sheep. Imagine filling their trough without opening the gate. How could a keeper reach every animal safely?'],
 family: [2,-4,0,-1.17,'Family quarters','7.13','Eight aboard','Noah, his wife, his three sons and their wives entered the Ark. Find the eight sleeping mats. Where would you keep the walkway clear?'],
 door: [1,0,2,Math.PI,'The door closes','7.16','Inside the Ark','Genesis says the Lord shut Noah in. The moving doors, changing light and rain sounds are an interpretation.']
}
let level=1,closing=false,elapsed=0,doorStart=0,rainAudio=null
const floors=[.28,4.6,9.28],quiet=matchMedia('(prefers-reduced-motion: reduce)')
function stopName(){return closing?'door':level===0?'stores':level===2?'family':x>=11&&x<25&&z<3.35?'pens':'gallery'}
function tour(){
 const buttons=Object.entries(stops).map(([id,v])=>'<button class="stop" onclick="visit(\''+id+'\')"><small>'+['Lower','Middle','Upper'][v[0]]+' · Genesis '+v[5].replace('.',':')+'</small><br>'+v[4]+' →</button>').join('')
 text('<small>Scribe Museum / Genesis 6–7</small><h2>Explore the Ark</h2>'+buttons+'<p>Genesis describes three levels. The rooms, furnishings, animal placement and movement between stops are illustrative.</p><button onclick="ramp()">Boarding ramp</button><button onclick="archive()">Flood timeline & study</button>')
}
function visit(id){
 const [floor,a,b,c]=stops[id]
 jump(a,b,c);level=floor;pitch=id==='door'?.07:-.12
 if(id==='door'){closing=true;doorStart=performance.now();elapsed=0;doors.visible=true}
 positionKey=drawKey=''
}
function reflect(){
 const id=stopName(),v=stops[id],next={stores:'gallery',gallery:'pens',pens:'family',family:'door',door:'stores'}[id]
 text('<small>Genesis '+v[5].replace('.',':')+' · Reconstruction</small><h2>'+v[6]+'</h2><p>'+v[7]+'</p><a href="/#Gen.'+v[5]+'" target="_blank" rel="noopener">Read Genesis ↗</a><button onclick="toggle();el(\'panel\').close()">'+(lit?'Extinguish':'Light')+' lamps</button><button class="gold" onclick="visit(\''+next+'\')">'+stops[next][4]+' →</button>')
}
function silence(){
 if(rainAudio){rainAudio.close().catch(()=>{});rainAudio=null}
}
function rain(){
 if(rainAudio){silence();positionKey='';return}
 const Audio=window.AudioContext||window.webkitAudioContext
 if(!Audio)return
 const ac=rainAudio=new Audio(),b=ac.createBuffer(1,ac.sampleRate*5,ac.sampleRate),samples=b.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
 const source=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain()
 source.buffer=b;source.loop=true;filter.frequency.value=1250
 gain.gain.value=0;gain.gain.linearRampToValueAtTime(.15,ac.currentTime+1)
 source.connect(filter).connect(gain).connect(ac.destination);source.start();ac.resume();positionKey=''
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){silence();positionKey=''}})
const doors=new T.Group(),interiors=floors.map(y=>{
 const g=new T.Group();g.scale.setScalar(K);g.position.y=y*K;scene.add(g);return g
})
interiors[1].add(doors);doors.visible=false
const doorWood=[]
const leaves=[-1,1].map(sign=>{
 const g=new T.Group();g.position.set(sign*2.63,0,10.96);doors.add(g)
 const wood=new T.MeshStandardMaterial({color:0x975b32});doorWood.push(wood)
 for(let i=0;i<9;i++){
 const plank=new T.Mesh(new T.BoxGeometry(.293,4.52,.15),wood)
 plank.position.set(-sign*(i+.5)*.293,2.26,0);g.add(plank)}
 for(let y of [.6,2.2,3.8]){
 const bar=new T.Mesh(new T.BoxGeometry(2.61,.19,.14),new T.MeshStandardMaterial({color:0x60361e}))
 bar.position.set(-sign*1.315,y,-.13);g.add(bar)}
 return g
})
// Batch furnishings by geometry. Only moving parts need matrix updates.
const motions=[],timber=[]
function furnish(g,build){
 const jobs=new Map()
 function add(geo,color,a,b,c,w,h,d,rz=0,motion){
  const obj=new T.Object3D();obj.position.set(a,b,c);obj.scale.set(w,h,d);obj.rotation.z=rz
  if(!jobs.has(geo))jobs.set(geo,[])
  jobs.get(geo).push([obj,color,motion])
 }
 build(add)
 jobs.forEach((parts,geo)=>{
  const batch=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.93}),parts.length)
  if(geo===block)timber.push(batch.material)
  batch.frustumCulled=false;g.add(batch)
  parts.forEach(([obj,col,fn],i)=>{
   if(fn)fn(obj,0);obj.updateMatrix();batch.setMatrixAt(i,obj.matrix);batch.setColorAt(i,col.isColor?col:new T.Color(col).convertSRGBToLinear())
   if(fn)motions.push([g,t=>{fn(obj,t);obj.updateMatrix();batch.setMatrixAt(i,obj.matrix);batch.instanceMatrix.needsUpdate=true}])
  })
 })
}
furnish(interiors[0],add=>{
 for(let side of [-1,1])for(let i=-6;i<=6;i++){
  const a=i*4,c=side*2.92
  for(let j=0;j<5;j++)add(block,j%2?0x965630:0xa76940,a,.13+j*.22,c,2.9,.209,1.14)
  for(let end of [-1,1])add(block,0x643723,a+end*1.28,.62,c-side*.58,.14,1.24,.1)
  for(let j=-1;j<=1;j++){
   add(ball,0xd2a35e,a+j*.87,1.08,c,.47,.24,.52)
   add(ball,0xc49c70,a+j*.87,.52,c+side*2.25,.51,.54,.48)
   add(coat,0xb88f5c,a+j*.87,1.05,c+side*2.25,.12,.22,.12)
  }
 }
})
furnish(interiors[2],add=>{
 for(let side of [-1,1])for(let i=0;i<4;i++){
  const a=i*2.65-2,c=side*2.65
  add(block,0xc19560,a,.045,c,2.16,.09,1.18)
  add(ball,0xffe2ad,a-.82,.17,c,.24,.13,.48)
  add(block,i%2?0x38656a:0x973f2c,a+.34,.116,c,1.35,.06,1.19)
  for(let j=0;j<3;j++)add(block,0xe4b470,a-.25+j*.06,.15,c,.026,.012,1.19)
  add(pole,0xac6238,a+1.27,.29,c,.17,.58,.17)
  add(pole,0xd3905d,a+1.27,.6,c,.21,.065,.21)
 }
})
furnish(interiors[1],add=>{
 for(let a of [14,18,22]){
  for(let u of [-2,0,2])add(block,0x794624,a+u,.55,-1.65,.135,1.1,.135)
  for(let y of [.27,.68])add(block,0xb47b4b,a,y,-1.65,4,.105,.095)
  add(block,0x905635,a,.23,-1.94,3.7,.36,.37)
  add(block,0xdba849,a,.43,-1.94,3.57,.08,.31)
  for(let u of [-.98,.72]){
   const h=a+u, wool=u>0?0xf6e5c6:0xd1bb93,skin=0x493125
   for(let dx of [-.18,.18])for(let dz of [-.36,.36]){
    add(pole,skin,h+dx,.29,-2.96+dz,.061,.58,.065)
    add(ball,wool,h+dx,.51,-2.96+dz,.106,.18,.13)
   }
   add(ball,wool,h,.72,-2.96,.36,.36,.61,0,(o,t)=>o.scale.y=.36+.011*Math.sin(3*t+h))
   for(let j=0;j<7;j++)add(ball,wool,h+.17*Math.cos(j*2.7),.92,-3.33+j*.12,.18,.15,.16)
   const nod=t=>.16*Math.sin(t*1.2+h)
   function head(col,dx,y,z,w,b,d,angle=0){add(ball,col,h+dx,y,z,w,b,d,angle,(o,t)=>{o.position.y=y+nod(t)})}
   head(wool,0,.93,-2.52,.25,.27,.22)
   head(skin,0,.83,-2.34,.18,.25,.19)
   head(wool,0,1.02,-2.37,.204,.106,.19)
   for(let s of [-1,1]){
    head(skin,.22*s,.96,-2.4,.154,.057,.065,s*.28)
    head(0x16100e,.125*s,.88,-2.21,.033,.033,.03)
   }
  }
 }
})
// Reuse the shipyard figure. Pivot forearms at the elbow to tend the trough.
const keeperStart=pieces.length
person(0,0,0x406972,0xc68e52,true)
const keeper=pieces.splice(keeperStart)
furnish(interiors[1],add=>{
 keeper.forEach(([geo,color,matrix],i)=>{
  const o=new T.Object3D()
  matrix.decompose(o.position,o.quaternion,o.scale)
  const arm=[3,4,8,9].includes(i)
  function pose(part,t){
   part.quaternion.copy(o.quaternion)
   if(arm){
    const angle=1.04+.38*Math.sin(t*1.6)
    part.position.y=(1.11+(o.position.y-1.11)*Math.cos(angle))/K
    part.position.z=-1.21+(o.position.y-1.11)*Math.sin(angle)/K
    part.rotateOnWorldAxis(new T.Vector3(1,0,0),angle)
   }
  }
  add(geo,color,16.55+o.position.x/K,o.position.y/K,-1.21+o.position.z/K,o.scale.x/K,o.scale.y/K,o.scale.z/K,0,pose)
 })
})
let tick=-1
function animateDeck(ms){
 const inside=!yard()&&z<11.55
 interiors.forEach((g,i)=>g.visible=inside&&level===i)
 if(!inside)return
 if(closing){
  elapsed=quiet.matches?6:Math.min(6,Math.max(0,(ms-doorStart)/1000))
  const v=T.MathUtils.smoothstep(elapsed,.4,5.5)
  leaves.forEach((g,i)=>g.rotation.y=(i?1:-1)*(1-v)*1.49)
  hemi.intensity*=1-.67*v;sun.intensity*=1-v
  if(elapsed<6)drawKey=''
 }
 const now=quiet.matches?0:Math.floor(ms/100)
 if(level===1&&x>8&&tick!==now&&!el('panel').open&&!document.hidden){
  tick=now;for(const [group,fn] of motions)if(group.visible)fn(now*.1)
  drawKey=''
 }
}

const yard=()=>Math.abs(x)>69||z>32.4||z>16.4&&Math.abs(x)>3.1
const height=()=>level!==1?floors[level]:yard()?-.15:Math.max(-.15,Math.min(4.6,4.6-(z-11.75)*.228))
function valid(a,b){
 if(level!==1)return Math.abs(a)<25&&Math.abs(b)<1.72
 if(closing&&(b>8.2||Math.abs(a)>2.5))return false
 if(a>11.6&&a<24.4&&b<-.98)return false
 if(b>32.4)return Math.abs(a)<86&&b<296
 if(Math.abs(a)>69)return Math.abs(a)<86&&b>-.5
 if(Math.abs(a)>3.1)return b>16.4&&!(Math.abs(a)>5.4&&Math.abs(a)<8&&b>20&&b<30) || b<3.35&&Math.abs(a)<25&&b>-3.35&&!(Math.abs(Math.abs(a)-8)<1.93&&Math.abs(b-1)<1.1)
 if(b>11.55)return Math.abs(a)<2.08
 if(b>3.34)return Math.abs(a)<2.57
 return Math.abs(a)<25&&b>-3.35&&!(Math.abs(Math.abs(a)-8)<1.93&&Math.abs(b-1)<1.1)}
function move(dx,dz){if(valid(x+dx,z))x+=dx;if(valid(x,z+dz))z+=dz}
function jump(a,b,c=0){level=1;closing=false;doors.visible=false;silence();axis=[0,0];keys.clear();positionKey=drawKey="";pace=false;x=a;z=b;yaw=c;pitch=b===3?-.26:0;auto=false;el('panel').close()}
function text(h){pace=false;auto=false;keys.clear();axis=[0,0];el('content').innerHTML=h;el('panel').showModal()}
function guide(){text('<button class="gold" onclick="tour()">Explore all three decks →</button><br><small>Noah’s Ark　/　Museum 01</small><h2>Choose a stop</h2><p>Tap the Ark or an exhibit to see its hologram. In VR, squeeze a grip to show or hide a model. While it is visible, the trigger cycles exhibits.</p><button onclick="jump(-17,42,-.56)">Shipyard</button><button onclick="jump(0,31)">Ramp</button><button onclick="jump(0,6)">Threshold</button><button onclick="jump(-8,3)">Measuring bench</button><button onclick="jump(8,3)">Provision jars</button><p>Genesis specifies the dimensions, rooms, side door and three levels. This gallery, ramp, vessels and lighting are our own interpretation.</p><a href="/#Gen.6.14">Read Genesis 6</a> <button onclick="archive()">Three decks · Flood timeline · Study ↗</button>')}
const pad=el('pad')
pad.onpointerdown=e=>{pace=false;auto=false;pad.setPointerCapture(e.pointerId);pad.onpointermove(e)}
pad.onpointermove=e=>{if(!pad.hasPointerCapture(e.pointerId))return;let b=pad.getBoundingClientRect(),u=e.clientX-b.left-b.width/2,w=e.clientY-b.top-b.height/2,k=Math.max(30,Math.hypot(u,w));axis=[u/k,-w/k];el('nub').style.transform='translate('+u/k*27+'px,'+w/k*27+'px)'}
pad.onlostpointercapture=()=>{axis=[0,0];el('nub').style.transform=''}
el('world').onpointerdown=e=>{auto=false;drag=[e.clientX,e.clientY];e.target.setPointerCapture(e.pointerId)}
el('world').onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*.005;pitch=T.MathUtils.clamp(pitch+(e.clientY-drag[1])*.005,-1.28,1.28);drag=[e.clientX,e.clientY]}
el('world').onlostpointercapture=()=>drag=null
onkeydown=e=>{if(activeH()||el('panel').open)return;auto=false;if("wasd".includes(e.key.toLowerCase()))pace=false;keys.add(e.key.toLowerCase());if(e.key==='e'&&!e.repeat)el('go').click()}
onkeyup=e=>keys.delete(e.key.toLowerCase());onblur=()=>{pace=false;keys.clear();axis=[0,0];auto=false}
const exhibits={
  "cubit_rod": {
    "exhibit_id": "cubit_rod",
    "classification": "Scripture",
    "scribe_ref": "Gen.6.15",
    "narration_clip": null,
    "interactions": [
      "measure"
    ],
    "note": "Genesis gives 300 cubits for the length. Slide to compare assumed cubit lengths. Our hull uses 51.816 cm."
  },
  "pitch_pot": {
    "exhibit_id": "pitch_pot",
    "classification": "Reconstruction",
    "scribe_ref": "Gen.6.14",
    "narration_clip": null,
    "interactions": [
      "inspect"
    ],
    "note": "Genesis calls for pitch inside and out. This pot illustrates a possible container. Pour a sample to compare bare and coated joints in a conceptual demonstration."
  },
  "oil_lamp": {
    "exhibit_id": "oil_lamp",
    "classification": "Interpretation",
    "scribe_ref": "Gen.6.16",
    "narration_clip": null,
    "interactions": [
      "light"
    ],
    "note": "Genesis describes an opening. Lamps and their positions are artistic choices. Switch the lights and watch the gallery change."
  }
}

function toggle(){lit=!lit;lamps.forEach(m=>m.visible=lit)}
function artifact(id){
 const e=exhibits[id];done.add(id)
 let action=id==='cubit_rod'?'<input aria-label="Cubit" type=range min=44 max=53 step=.001 value=51.816 oninput="this.nextSibling.textContent=this.value+&quot; cm × 300 = &quot;+(3*this.value).toFixed(3)+&quot; m&quot;"><output>51.816 cm × 300 = 155.448 m</output>':id==='pitch_pot'?'<button onclick="this.nextSibling.textContent=&quot;Bare seam · Water passes through. Coated seam · Pitch closes the gap. Actual performance depends on preparation.&quot;">Apply pitch</button><p></p>':'<button onclick="toggle();this.closest(&quot;dialog&quot;).close()">Toggle lamps</button>'
 text('<small>'+e.classification+'</small><h2>'+id.replace('_',' ')+'</h2><p>'+e.note+'</p>'+action+'<button onclick="project('+({cubit_rod:5,pitch_pot:6,oil_lamp:7})[id]+')">Hologram</button><br><a target=_blank href="https://scribe.codex-hive.com/#'+e.scribe_ref.toLowerCase()+'">Read in Scribe ↗</a>')}
function desk(){return level===1&&!closing&&!yard()&& z<3.35&&Math.abs(Math.abs(x)-8)<3}
el('go').onclick=()=>{if(closing)return visit('gallery');if(level!==1||stopName()==='pens'||(!yard()&&z<3.35&&!desk()))return reflect();if(pace){pace=false;return}if(yard()&&!auto){if(z>63)return bow();if(Math.abs(x)>69&&z<10)return side();if(x<-50)return bow();if(z<32.4||Math.abs(x)>32)return ramp()}if(z>11.55)auto=!auto;else if(!desk())toggle();else if(x<0)artifact('cubit_rod');else{done.add('food');text('<small>Reconstruction · Genesis 6:21</small><h2>Provisioning</h2><p>Suppose a store holds 720 measures. How does daily use affect the supply?</p><input type=range min=2 max=24 value=6 oninput="this.nextSibling.textContent=this.value+&quot; daily · &quot;+Math.floor(720/this.value)+&quot; days&quot;"><output>6 daily · 120 days</output><p>The passage gives no daily ration or jar capacity.</p>')}}
el('extra').onclick=()=>closing?rain():yard()?ramp():desk()?artifact(x<0?'pitch_pot':'oil_lamp'):tour()
function update(){
 if(closing||level!==1||stopName()==='pens'){
 const v=stops[stopName()]
 el('room').textContent=v[4]
 el('hint').textContent='Genesis '+v[5].replace('.',':')+' · '+(closing?'Dramatization':v[6])
 el('go').textContent=closing?'End scene':'Discover'
 el('extra').hidden=closing&&!(window.AudioContext||window.webkitAudioContext)
 el('extra').textContent=closing?(rainAudio?'Mute rain':'Hear rain'):'Decks'
 return
 }
 if(yard()){
 let close=Math.abs(x)>69&&z<10
 el('room').textContent=pace?'Walking the hull':close?'Under the bow':z>63?'Bow to stern':z<32.4?'Beside the hull':'The shipyard'
 el('hint').textContent=pace?Math.floor((x+68.58)*K/.3048)+' / 510 ft · Each post marks 17 ft':close?'Look up · 51 ft from base to roof':z>63?'510 ft long · 170 yards':z<32.4?'510 ft long · 51 ft high · Drag to look up':'510 ft long · 85 ft wide · 51 ft high'
 el('go').textContent=pace||auto?'Stop':z>63?'To the bow':close?'See the ladder':x<-50?'Look up at bow':z<32.4||Math.abs(x)>32?'To the ramp':'Walk inside'
 el('extra').hidden=auto||!pace&&el('go').textContent!=='Look up at bow'&&!close
 el('extra').textContent='Skip to ramp';return}
 
 el('go').textContent=auto?'Stop':z>11.55?'Walk inside':z<3.35&&!desk()?'Discover':desk()?(x<0?'Measure the hull':'Try rationing'):lit?'Extinguish lamps':'Light lamps'
 el('room').textContent=z>32?'The shipyard':z>11.55?'The boarding ramp':desk()?(x<0?'Measure':'Stores'):'The gallery'
 el('hint').textContent=z<11.55?'← Measure   ·   '+done.size+' / 4 discoveries   ·   Provisions →':'Drag to look · Stick or WASD to move'
 el('extra').hidden=z>11.55;el('extra').textContent=!desk()?'Decks':x<0?'Pitch pot':'Oil lamp'}
let positionKey='',drawKey=''
function frame(ms){
 const paceDt=Math.min(.25,Math.max(0,(ms-last)/1000)),dt=Math.min(.05,paceDt);last=ms
 if(activeH()){drawH(dt);return}
 let f=axis[1]+keys.has('w')-keys.has('s'),s=axis[0]+keys.has('d')-keys.has('a')
 yaw+=dt*1.6*(keys.has('arrowleft')-keys.has('arrowright'))
 if(session)for(let input of session.inputSources){let a=input.gamepad?.axes;if(!a?.length)continue
 let h=a[a.length-2],v=a[a.length-1]
 if(input.handedness==='right'){if(Math.abs(h)<.25)latch=false;if(!latch&&Math.abs(h)>.7){yaw-=Math.sign(h)*Math.PI/6;latch=true}}
 else{s=Math.abs(h)>.18?h:0;f=Math.abs(v)>.18?-v:0}}
 if(pace&&!session){x=Math.min(68.58,x+paceDt*1.4/K);if(x>=68.58){pace=false;el('panel').close();text('<small>300 cubits · 155.448 m</small><h2>You walked 510 feet.</h2><p>That is the length of 170 yards. The side door is halfway back in this reconstruction.</p><button onclick="ramp()">To the ramp</button>')}}
 else if(auto){
 let tx=0,tz=Math.abs(x)>.03?z:1.5
 let dist=Math.hypot(tx-x,tz-z),k=Math.min(1,dt*1.65/K/Math.max(.001,dist))
 if(dist<.03)auto=false
 else{move((tx-x)*k,(tz-z)*k);yaw*=1-dt*2;pitch*=1-dt*2}
 }else if(!el('panel').open){
 let angle=yaw
 if(session){const d=new T.Vector3(0,0,-1).applyQuaternion(cam.quaternion);angle+=Math.atan2(-d.x,-d.z)}
 const k=dt*(session?1.3:1.65)/K/Math.max(1,Math.hypot(s,f))
 move((s*Math.cos(angle)-f*Math.sin(angle))*k,(-s*Math.sin(angle)-f*Math.cos(angle))*k)}
 rig.position.set(x,height(),z).multiplyScalar(K);rig.rotation.y=yaw
 if(!session){cam.position.set(0,1.63,0);cam.rotation.set(pitch,0,0)}
 scene.fog.density=Math.min(.009,.55/Math.max(1,z))
 let key=[level,stopName(),yard(),pace,Math.floor(x/.3048),Math.floor(x),Math.floor(z),lit,auto,done.size,desk(),z<11.55].join()
 if(positionKey!==key){update();positionKey=key}
 hemi.intensity=.37+.49*T.MathUtils.smoothstep(yard()?18:z,4,17)
 sun.intensity=.12+1.24*T.MathUtils.smoothstep(yard()?18:z,5,15)
 lights.forEach((l,i)=>{l.position.set((i-1)*8,7.13,1.1).multiplyScalar(K);l.intensity=lit?3+.12*Math.sin(ms*.007+i):0})
 animateDeck(ms)
 if(!yard()&&z<11.55)lights.forEach((l,i)=>{
  l.position.set(x+(i-1)*4,floors[level]+(level===2?2:2.48),closing?6:0).multiplyScalar(K)
  l.intensity=lit?(closing?3.5-2.86*T.MathUtils.smoothstep(elapsed,.4,5.5):3.5):0
 })
 let dk=[level,closing,elapsed,x,z,yaw,pitch,lit,innerWidth,innerHeight].join()
 if(session||dk!==drawKey){r.render(scene,cam);drawKey=dk}}
el('vr').onclick=async()=>{
 if(session)return session.end()
 if(!navigator.xr||!isSecureContext)return text('<h2>Headset mode</h2>Open this page over HTTPS in a WebXR headset browser. Left stick walks, right stick snap turns. Grip toggles a hologram. Trigger cycles exhibits, or switches lamps when the hologram is off. Use the system menu to exit.')
 try{r.xr.getController(0);r.xr.getController(1);pace=false;auto=false;session=await navigator.xr.requestSession('immersive-vr',{requiredFeatures:['local-floor']})
 session.onsqueezestart=wristProjection;session.onend=()=>{stopProjection();session=null;drawKey="";size()};session.onselect=()=>palm?nextProjection(true):toggle()
 r.xr.setReferenceSpaceType('local-floor');await r.xr.setSession(session)
 }catch(e){session?.end();session=null;text('VR unavailable. Check headset permissions and floor tracking.')}}

// The viewer reuses the walk's renderer, position and authored GLB geometry.
const catalog=[
 ['Noah’s Ark',15,'Dimensions in Scripture','300 × 50 × 30 cubits. This reconstruction assumes a 20.4-inch cubit. Turn it to compare the length with the width.',overlook],
 ['Curved hull',14,'Reconstruction','Genesis describes timber and pitch inside and out. The bow profile and reinforcing bands are design choices.',bow],
 ['Three decks',16,'Reconstruction','Lower, second and third levels are specified. This central section shows one possible arrangement of posts, braces and floors.',()=>jump(0,1.5,-1.45)],
 ['Boarding ramp',16,'Reconstruction','Genesis places a door in the side. The approach ramp, handrails and scaffold illustrate one possible entrance.',ramp],
 ['Provision jars',21,'Reconstruction','Noah was to gather food for people and animals. The rows of jars and their capacities are illustrative.',()=>jump(8,3)],
 ['Cubit rod',15,'Reconstruction','This measuring rod represents a 20.4-inch cubit. At the bench, compare how different cubit lengths change the dimensions.',()=>jump(-8,3)],
 ['Pitch pot',14,'Reconstruction','The text specifies pitch. This vessel illustrates how a worker might carry it to the hull.',()=>jump(-7.2,3)],
 ['Oil lamp',16,'Interpretation','Genesis describes an opening. The lamp is an imagined way of bringing light into the interior.',()=>jump(8,3)]
]
let modelRoot,selected=-1,contextual=false,spinning=false,dirty=true,orbitX=.31,orbitY=.42,mag=1
const displayScene=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,.01,100)
displayScene.background=new T.Color(0x031222);lens.position.z=8
const rotor=new T.Group(),model=new T.Group(),edgeCache=new Map()
rotor.add(model);displayScene.add(rotor)
const grid=new T.GridHelper(18,60,0x225774,0x103149)
grid.material.transparent=true;grid.material.opacity=.18;grid.material.depthWrite=false;grid.position.y=-1.26;grid.rotation.x=.32;displayScene.add(grid)
const glowBody=new T.ShaderMaterial({side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1,
 vertexShader:'varying vec3 N;void main(){N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 N;void main(){vec3 n=normalize(N);float rim=pow(1.-abs(n.z),2.);float shade=.5+.5*dot(n,normalize(vec3(-.3,.7,1.)));gl_FragColor=vec4(vec3(.01,.075,.145)+vec3(.025,.21,.30)*shade+rim*vec3(.10,.5,.58)+.022*sin(gl_FragCoord.y*1.6),1.);}`})
const lineMat=(color,opacity)=>new T.LineBasicMaterial({color,transparent:true,opacity,depthWrite:false})
const litEdge=lineMat(0x76eaff,.37),highlight=lineMat(0xffc978,.72),ghost=lineMat(0x559aca,.05)
const hullInk=lineMat(0x50cfe8,.107),deckInk=lineMat(0x83edff,.20),amberInk=lineMat(0xffac57,.16)
const activeH=()=>!el('viewer').hidden
const choices=el('models')
catalog.forEach(([name],i)=>choices.add(new Option(String(i+1).padStart(2,'0')+'   '+name,i)))
function entry(n){
 if(n==='hull_shell')return 1
 if(n.startsWith('bay_'))return 2
 if(n.startsWith('Ramp'))return 3
 if(n.startsWith('Stores'))return 4
 return ({cubit_rod:5,pitch_pot:6,oil_lamp:7})[n]??0
}
function buildProjection(){
 model.clear()
 const bounds=new T.Box3(),contextBounds=new T.Box3()
 for(const node of modelRoot.children){
  const id=entry(node.name),main=selected===0?(contextual?id===2:id<2||id===3):id===selected
  const nearby=selected>=5?id===4:id<=4
  if(!main&&!(contextual&&nearby))continue
  if(node.name.startsWith('Shoring')&&selected!==3)continue
  if(selected===2&&main&&node.name!=='bay_13_6m'&&!contextual)continue
  node.traverse(m=>{
   if(!m.isMesh)return
   const geo=m.geometry
   if(!edgeCache.has(geo))edgeCache.set(geo,new T.EdgesGeometry(geo,id>=5?9:24))
   const box=new T.Box3().setFromObject(m)
   if(main)bounds.union(box)
   contextBounds.union(box)
   const ink=contextual&&id<=2?amberInk:id<=1?hullInk:id===2?deckInk:id>=5?highlight:litEdge
   const lines=new T.LineSegments(edgeCache.get(geo),main?ink:ghost)
   lines.applyMatrix4(m.matrixWorld);model.add(lines)
   if(main){
    const body=new T.Mesh(geo,glowBody);body.applyMatrix4(m.matrixWorld);model.add(body)
   }
  })
 }
 const framed=contextual&&selected<5?contextBounds:bounds
 const center=framed.getCenter(new T.Vector3()),diameter=framed.getSize(new T.Vector3()).length()
 model.position.copy(center).multiplyScalar(-1)
 rotor.scale.setScalar((contextual&&selected>=5?.43:1)*2/Math.max(.001,diameter))
 dirty=true
}
function resetView(){
 orbitX=.32;orbitY=selected===5?-.32:.46
 mag=1;dirty=true
}
function spin(v){spinning=v;el('spinH').setAttribute('aria-pressed',v);dirty=true}
function chooseH(i){
 selected=(i+catalog.length)%catalog.length
 const [name,verse,kind,story]=catalog[selected]
 choices.value=selected;el('htitle').textContent=name;el('kind').textContent=kind
 el('story').textContent=story;el('verseH').href='/#Gen.6.'+verse;el('verseH').textContent='Genesis 6:'+verse+' ↗'
 el('contextH').textContent=selected===0?'Show decks':'In context'
 contextual=false;el('contextH').setAttribute('aria-pressed',false)
 resetView();buildProjection()
}
function project(i=0){silence();positionKey='';
 if(!modelRoot||session)return
 auto=pace=false;keys.clear();axis=[0,0];drag=null
 el('panel').close();el('viewer').hidden=false;document.body.classList.add('inspect')
 chooseH(i);spin(false);el('stage').focus({preventScroll:true})
}
function leaveH(){
 spin(false);points.clear();el('viewer').hidden=true;document.body.classList.remove('inspect')
 drawKey='';el('project').focus({preventScroll:true})
}
function drawH(dt){
 if(spinning){orbitY+=dt*.36;dirty=true}
 if(!dirty)return
 dirty=false
 const b=el('stage').getBoundingClientRect(),w=b.width,h=b.height
 if(w<2||h<2)return
 rotor.rotation.set(orbitX,orbitY,0,'XYZ')
 let scale=2.21/Math.min(w,h)/mag
 // Frame long objects across the available width, including on landscape displays.
 if([0,1,5].includes(selected)&&w>h)scale=2.21/Math.min(w,h*1.65)/mag
 lens.left=-(b.left+w/2)*scale;lens.right=lens.left+innerWidth*scale
 lens.top=(b.top+h/2)*scale;lens.bottom=lens.top-innerHeight*scale
 lens.updateProjectionMatrix()
 r.render(displayScene,lens)
}
new ResizeObserver(()=>dirty=true).observe(el('stage'))
el('project').onclick=()=>project(level!==1?2:desk()?(x<0?5:7):yard()?0:z>11.55?3:2)
el('backWalk').onclick=leaveH
el('visitH').onclick=()=>{leaveH();catalog[selected][4]()}
el('nextH').onclick=()=>chooseH(selected+1);el('prevH').onclick=()=>chooseH(selected-1)
choices.onchange=()=>chooseH(+choices.value)
el('spinH').onclick=()=>spin(!spinning)
el('homeH').onclick=()=>{spin(false);resetView()}
el('contextH').onclick=()=>{contextual=!contextual;el('contextH').setAttribute('aria-pressed',contextual);buildProjection();if(selected===0)el('kind').textContent=contextual?'Reconstruction':catalog[0][2];if(selected===0)el('story').textContent=contextual?'Amber shows the three deck sections inside the outline of the Ark. The spacing and beams are reconstruction choices.':catalog[0][3]}
function zoomH(k){mag=T.MathUtils.clamp(mag*k,.45,5);dirty=true}
el('zin').onclick=()=>zoomH(1.2);el('zout').onclick=()=>zoomH(1/1.2)
const stage=el('stage'),points=new Map()
stage.onwheel=e=>{e.preventDefault();zoomH(Math.exp(-e.deltaY*.0015))}
stage.onpointerdown=e=>{if(e.target!==stage)return;spin(false);points.set(e.pointerId,[e.clientX,e.clientY]);stage.setPointerCapture(e.pointerId)}
stage.onpointermove=e=>{
 const prev=points.get(e.pointerId);if(!prev)return
 const a=e.clientX,b=e.clientY
 if(points.size===1){orbitY+=(a-prev[0])*.009;orbitX=T.MathUtils.clamp(orbitX+(b-prev[1])*.009,-1.54,1.54)}
 else{const other=[...points.values()].find(p=>p!==prev);zoomH(Math.max(1,Math.hypot(a-other[0],b-other[1]))/Math.max(1,Math.hypot(prev[0]-other[0],prev[1]-other[1])))}
 points.set(e.pointerId,[a,b]);dirty=true
}
stage.onlostpointercapture=e=>points.delete(e.pointerId)
addEventListener('keydown',e=>{
 if(!activeH())return
 if(e.key==='Escape')return leaveH()
 if(e.target===choices)return
 const moveKey={ArrowLeft:()=>orbitY-=.13,ArrowRight:()=>orbitY+=.13,ArrowUp:()=>orbitX-=.13,ArrowDown:()=>orbitX+=.13,Home:resetView,'+':()=>zoomH(1.2),'=':()=>zoomH(1.2),'-':()=>zoomH(1/1.2)}[e.key]
 if(typeof moveKey==='function'){e.preventDefault();spin(false);moveKey();dirty=true}
})
let tap
el('world').addEventListener('pointerdown',e=>tap=[e.clientX,e.clientY])
el('world').addEventListener('pointerup',e=>{
 if(level!==1||stopName()==='pens'||closing){if(tap&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])<=6&&!session)reflect();return}
 if(!tap||Math.hypot(e.clientX-tap[0],e.clientY-tap[1])>6||!modelRoot||session)return
 const ray=new T.Raycaster()
 ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam)
 const hit=ray.intersectObject(modelRoot,true)[0]
 if(!hit)return
 let n=hit.object
 while(n.parent&&n.parent!==modelRoot)n=n.parent
 project(entry(n.name))
})
// In headset, grip toggles a small projection above the controller.
// The trigger changes exhibits only while a projection is active.
let palm=null,xrIndex=0
function stopProjection(){
 if(!palm)return
 palm.parent.remove(palm);displayScene.add(rotor);palm=null;rotor.rotation.set(0,0,0)
}
function wristProjection(e){
 if(palm){stopProjection();return}
 const index=[...session.inputSources].indexOf(e.inputSource)
 if(index<0)return
 const hand=r.xr.getController(index)
 if(!hand.parent)rig.add(hand)
 palm=new T.Group();palm.position.set(0,.15,-.14);palm.scale.setScalar(.18)
 hand.add(palm);palm.add(rotor);xrIndex=desk()?(x<0?5:7):2
 nextProjection(false)
}
function nextProjection(advance){
 if(advance)xrIndex=(xrIndex+1)%catalog.length
 selected=xrIndex;contextual=false;buildProjection();rotor.rotation.set(.12,.4,0)
}

// The finish belongs to the outside of the lofted shell. Keep shared deck materials unchanged.
let dryMap=null
const dryMaterials=new Map()
function applyDryFinish(){
 if(!modelRoot||!dryMap||dryMaterials.size)return
 const hull=modelRoot.getObjectByName('hull_shell')
 if(!hull)return
 hull.traverse(part=>{
  if(!part.isMesh||!part.material.map)return
  const original=part.material
  if(!dryMaterials.has(original)){
   const wood=original.clone()
   wood.roughness=.95
   wood.onBeforeCompile=shader=>{
    shader.uniforms.dryGrain={value:dryMap}
    shader.vertexShader='varying vec3 hullPos; varying float outsideFace;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     hullPos=position;
     outsideFace=step(0.001,normal.z*position.z);`)
    shader.fragmentShader='uniform sampler2D dryGrain; varying vec3 hullPos; varying float outsideFace;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
     vec3 p=hullPos;
     float run=p.x-.39*clamp(p.x*0.025,-1.,1.)*abs(p.z);
     vec2 face=vec2(run,p.y);
     vec3 large=texture2D(dryGrain,face*vec2(.066,.107)).rgb;
     vec3 worn=texture2D(dryGrain,face*vec2(.38,.47)+vec2(.36,.11)).rgb;
     vec3 split=texture2D(dryGrain,vUv*vec2(.81,.97)).rgb;
     float sunExposure=smoothstep(1.2,12.,p.y);
     float rawY=p.y/1.13333333;
     float course=(min(rawY,9.28)+max(rawY-9.28,0.)*1.677187)*3.35374745;
     float distEdge=.5-abs(fract(course)-.5);
     float edge=(1.-smoothstep(.018,.09,distEdge));
     float pitch=(1.-smoothstep(.007,.036,distEdge))*(1.-smoothstep(.018,.095,fwidth(course)));
     float dry=smoothstep(.30,.87,.55*large.r+.25*worn.r+.2*split.r+.13*sunExposure);
     float scratch=smoothstep(.58,.95,worn.g*.5+split.g*.5);
     float check=(1.-smoothstep(.025,.23,split.b))*(.32+.68*dry);
     vec3 original=diffuseColor.rgb;
     float lightness=dot(original,vec3(.30,.58,.12));
     vec3 faded=mix(original,vec3(1.16,1.03,.88)*lightness,.22+.59*dry);
     faded*=.62+.33*large.r+.43*worn.r+.37*(split.b-.5)+.24*(worn.g-.5);
     faded+=vec3(.039,.035,.029)*dry*dry*(.4+split.g);
     faded+=vec3(.12,.105,.08)*(scratch*.72+edge*split.r*.62);
     faded*=1.-.85*check;
     faded=mix(faded,vec3(.016,.008,.004),pitch*(.52+.4*worn.r));
     diffuseColor.rgb=mix(original,max(faded,vec3(.002)),outsideFace);`)
   }
   dryMaterials.set(original,wood)
  }
  part.material=dryMaterials.get(original)
 })
 drawKey=''
}
new T.TextureLoader().load('dry-grain.jpg',tex=>{
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy())
 dryMap=tex
 for(const mat of [...timber,...doorWood]){mat.map=tex;mat.needsUpdate=true}
 applyDryFinish();drawKey=''
})

new T.GLTFLoader().load('Sweep510.glb',g=>{
 g.scene.traverse(m=>{if(!m.isMesh)return
 m.material.side=T.DoubleSide
 if(m.material.map){
  m.material.map.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy())
  m.material.roughness=.86
 }
 })
 modelRoot=g.scene;applyDryFinish();scene.add(g.scene);g.scene.updateMatrixWorld(true);el('status').remove();if(Object.prototype.hasOwnProperty.call(stops,location.hash.slice(1)))visit(location.hash.slice(1));if(location.hash==='#holograms'){project(0)}else{frame(performance.now())}el('cover').hidden=true;window.removeEventListener('error',fail);r.setAnimationLoop(frame)
},undefined,fail)

function archive(){silence();positionKey='';el('panel').close();r.setAnimationLoop(null);const f=document.createElement('iframe');f.title='Ark archive';f.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:none;background:#081625';f.allow='xr-spatial-tracking';f.src='Archive510.html';document.body.append(f);let b=document.createElement('button');b.textContent='Return to yard';b.style.cssText='position:fixed;right:12px;bottom:max(12px,env(safe-area-inset-bottom))';b.onclick=()=>{f.remove();b.remove();drawKey='';r.setAnimationLoop(frame)};document.body.append(b)}
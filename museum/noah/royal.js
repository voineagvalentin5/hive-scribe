const K=17/15 // design coordinates to metres at a 20.4-inch cubit

const el=id=>document.getElementById(id),T=THREE,scene=new T.Scene,rig=new T.Group,cam=new T.PerspectiveCamera(58,1,.04,650),r=new T.WebGLRenderer({canvas:el('world'),antialias:true})
scene.add(rig);rig.add(cam);r.outputEncoding=T.sRGBEncoding;r.xr.enabled=true;r.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(1650000/(innerWidth*innerHeight))))
function size(){if(r.xr.isPresenting)return;r.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}onresize=size;size()
scene.background=new T.Color(0xc9d8dc);scene.fog=new T.FogExp2(0xc7d1d2,.009)
const sun=new T.DirectionalLight(0xffdfac,1.36),hemi=new T.HemisphereLight(0xeef8ff,0xd9a06d,.86)
sun.position.set(-40,46,38);scene.add(sun,hemi)
const mesh=(g,c,x,y,z)=>{let m=new T.Mesh(g,new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);scene.add(m);return m}
let soil=mesh(new T.PlaneGeometry(600,600),0x594939,0,-.18,0);soil.rotation.x=-Math.PI/2
const canvas=document.createElement('canvas');canvas.width=canvas.height=512;const ctx=canvas.getContext('2d')
ctx.fillStyle='#eee';ctx.fillRect(0,0,512,512)
for(let i=0;i<42000;i++){ctx.fillStyle='rgba(35,22,10,'+Math.random()*.38+')';ctx.fillRect(Math.random()*512,Math.random()*512,Math.random()*6,Math.random()*3)}
const noise=new T.CanvasTexture(canvas);noise.wrapS=noise.wrapT=T.RepeatWrapping
soil.material.map=noise.clone();soil.material.map.needsUpdate=true;soil.material.map.repeat.set(68,68)
for(let i=0;i<44;i++){let a=i*2.4;if(Math.cos(a)>.68)continue;let m=mesh(new T.IcosahedronGeometry(1,1),0x536264,Math.sin(a)*180,-14,Math.cos(a)*180);m.scale.set(55,34+Math.random()*55,52)}
let shade=mesh(new T.PlaneGeometry(124,27),0x29231b,0,-.17,1);shade.rotation.x=-Math.PI/2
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
function person(a,b,robe,scarf){a*=K;b*=K;
 const skin=0x905235,turn=a<-50&&a>-53?2.67:.65
 function p(g,c,u,v,w,h,j,k,l){let m=new T.Object3D();m.position.set(a+Math.cos(turn)*u+Math.sin(turn)*w,v-.18*K,b+Math.cos(turn)*w-Math.sin(turn)*u);m.rotation.set(0,turn,l||0,'YXZ');m.scale.set(h,j,k);m.updateMatrix();pieces.push([g,new T.Color(c).convertSRGBToLinear(),m.matrix])}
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
 contact(a,-.143*K,b,2,1.2);contact(a+.3,-.142*K,b-.12,2.8,.91)
}
person(-69,12,0x8a4830,0xe4cd99);person(-65,12.6,0x3d5050,0x906342)
person(-69,1.5,0x40515b,0xd2b883);person(-45.7,14.2,0x35596a,0xe1ad68)
person(-3.45,31,0x474736,0xebd3ad);person(16,16,0x754022,0xd7bc94)
for(let a of [-46.9,-46.25])part(pole,0x50341e,a*K,7.67,13*K,.061,15.75,.061)
for(let i=0;i<51;i++)part(block,0x9f7749,-46.575*K,.105+.3048*i,13.04*K,.83,.06,.1)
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
function side(){jump(-46.55,21,0);pitch=.415}
function startPace(){jump(-68.58,35,-1.535);pitch=.054;pace=true}
function ramp(){auto=false;jump(0,38);pitch=.18}
function scaleGuide(){text(`<a href="height.svg" target="_blank">Compare a person with the Ark ↗</a><br><small>Genesis 6:15 · 300 × 50 × 30 cubits</small><h2>Stand beside the Ark</h2>
<p>Genesis gives the dimensions in cubits. Using the 20.4-inch royal cubit chosen by Ark Encounter gives 510 × 85 × 51 feet. The exact cubit is uncertain. This reconstruction includes the roof in the height. The figures stand 5 ft 11 in tall.</p>
<button onclick="overlook()">Full broadside</button> <button onclick="bow()">Beneath the bow</button> <button onclick="side()">51 ladder rungs</button>
<p>Walk the length of the hull in about 111 seconds at a normal walking pace. Each post marks 10 cubits. Turn your view toward the ship as you walk.</p>
<button onclick="startPace()">Walk 510 ft</button> <button onclick="ramp()">Boarding ramp</button> <button onclick="guide()">Gallery stops</button>`)}
el('scale').onclick=scaleGuide

let x=-54,z=17.8,yaw=-1.075,pitch=.21,axis=[0,0],drag,keys=new Set(),auto=false,session=null,latch=false,lit=true,done=new Set(),last=0
const yard=()=>Math.abs(x)>69||z>32.4||z>16.4&&Math.abs(x)>3.1
const height=()=>yard()?-.15:Math.max(-.15,Math.min(4.6,4.6-(z-11.75)*.228))
function valid(a,b){
 if(b>32.4)return Math.abs(a)<86&&b<296
 if(Math.abs(a)>69)return Math.abs(a)<86&&b>-.5
 if(Math.abs(a)>3.1)return b>16.4&&!(Math.abs(a)>5.4&&Math.abs(a)<8&&b>20&&b<30) || b<3.35&&Math.abs(a)<25&&b>-3.35&&!(Math.abs(Math.abs(a)-8)<1.93&&Math.abs(b-1)<1.1)
 if(b>11.55)return Math.abs(a)<2.08
 if(b>3.34)return Math.abs(a)<2.57
 return Math.abs(a)<25&&b>-3.35&&!(Math.abs(Math.abs(a)-8)<1.93&&Math.abs(b-1)<1.1)}
function move(dx,dz){if(valid(x+dx,z))x+=dx;if(valid(x,z+dz))z+=dz}
function jump(a,b,c=0){pace=false;x=a;z=b;yaw=c;pitch=b===3?-.26:0;auto=false;el('panel').close()}
function text(h){pace=false;auto=false;keys.clear();axis=[0,0];el('content').innerHTML=h;el('panel').showModal()}
function guide(){text('<small>Noah’s Ark　/　Museum 01</small><h2>Choose a stop</h2><p>Walk up the ramp, then turn left or right inside. Explore both workbenches.</p><button onclick="jump(-17,42,-.56)">Shipyard</button><button onclick="jump(0,31)">Ramp</button><button onclick="jump(0,6)">Threshold</button><button onclick="jump(-8,3)">Measuring bench</button><button onclick="jump(8,3)">Provision jars</button><p>Genesis specifies the dimensions, rooms, side door and three levels. This gallery, ramp, vessels and lighting are our own interpretation.</p><a href="/#Gen.6.14">Read Genesis 6</a> <button onclick="archive()">Three decks · Flood timeline · Study ↗</button>')}
const pad=el('pad')
pad.onpointerdown=e=>{pace=false;auto=false;pad.setPointerCapture(e.pointerId);pad.onpointermove(e)}
pad.onpointermove=e=>{if(!pad.hasPointerCapture(e.pointerId))return;let b=pad.getBoundingClientRect(),u=e.clientX-b.left-b.width/2,w=e.clientY-b.top-b.height/2,k=Math.max(30,Math.hypot(u,w));axis=[u/k,-w/k];el('nub').style.transform='translate('+u/k*27+'px,'+w/k*27+'px)'}
pad.onlostpointercapture=()=>{axis=[0,0];el('nub').style.transform=''}
el('world').onpointerdown=e=>{auto=false;drag=[e.clientX,e.clientY];e.target.setPointerCapture(e.pointerId)}
el('world').onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*.005;pitch=T.MathUtils.clamp(pitch+(e.clientY-drag[1])*.005,-1.28,1.28);drag=[e.clientX,e.clientY]}
el('world').onlostpointercapture=()=>drag=null
onkeydown=e=>{if(el('panel').open)return;auto=false;if("wasd".includes(e.key.toLowerCase()))pace=false;keys.add(e.key.toLowerCase());if(e.key==='e'&&!e.repeat)el('go').click()}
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
 text('<small>'+e.classification+'</small><h2>'+id.replace('_',' ')+'</h2><p>'+e.note+'</p>'+action+'<br><a target=_blank href="https://scribe.codex-hive.com/#'+e.scribe_ref.toLowerCase()+'">Read in Scribe ↗</a>')}
function desk(){return !yard()&& z<3.35&&Math.abs(Math.abs(x)-8)<3}
el('go').onclick=()=>{if(pace){pace=false;return}if(yard()&&!auto){if(z>63)return bow();if(Math.abs(x)>69&&z<10)return side();if(x<-50)return bow();if(z<32.4||Math.abs(x)>32)return ramp()}if(z>11.55)auto=!auto;else if(!desk())toggle();else if(x<0)artifact('cubit_rod');else{done.add('food');text('<small>Reconstruction · Genesis 6:21</small><h2>Provisioning</h2><p>Suppose a store holds 720 measures. How does daily use affect the supply?</p><input type=range min=2 max=24 value=6 oninput="this.nextSibling.textContent=this.value+&quot; daily · &quot;+Math.floor(720/this.value)+&quot; days&quot;"><output>6 daily · 120 days</output><p>The passage gives no daily ration or jar capacity.</p>')}}
el('extra').onclick=()=>yard()?ramp():artifact(x<0?'pitch_pot':'oil_lamp')
function update(){
 if(yard()){
 let close=Math.abs(x)>69&&z<10
 el('room').textContent=pace?'Walking the hull':close?'Under the bow':z>63?'Bow to stern':z<32.4?'Beside the hull':'The shipyard'
 el('hint').textContent=pace?Math.floor((x+68.58)*K/.3048)+' / 510 ft · Each post marks 17 ft':close?'Look up · 51 ft from base to roof':z>63?'510 ft long · 170 yards':z<32.4?'510 ft long · 51 ft high · Drag to look up':'510 ft long · 85 ft wide · 51 ft high'
 el('go').textContent=pace||auto?'Stop':z>63?'To the bow':close?'See the ladder':x<-50?'Look up at bow':z<32.4||Math.abs(x)>32?'To the ramp':'Walk inside'
 el('extra').hidden=auto||!pace&&el('go').textContent!=='Look up at bow'&&!close
 el('extra').textContent='Skip to ramp';return}
 
 el('go').textContent=auto?'Stop':z>11.55?'Walk inside':desk()?(x<0?'Measure the hull':'Try rationing'):lit?'Extinguish lamps':'Light lamps'
 el('room').textContent=z>32?'The shipyard':z>11.55?'The boarding ramp':desk()?(x<0?'Measure':'Stores'):'The gallery'
 el('hint').textContent=z<11.55?'← Measure   ·   '+done.size+' / 4 discoveries   ·   Provisions →':'Drag to look · Stick or WASD to move'
 el('extra').hidden=!desk();el('extra').textContent=x<0?'Pitch pot':'Oil lamp'}
let positionKey='',drawKey=''
function frame(ms){
 const paceDt=Math.min(.25,Math.max(0,(ms-last)/1000)),dt=Math.min(.05,paceDt);last=ms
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
 let key=[yard(),pace,Math.floor(x/.3048),Math.floor(x),Math.floor(z),lit,auto,done.size,desk(),z<11.55].join()
 if(positionKey!==key){update();positionKey=key}
 hemi.intensity=.37+.49*T.MathUtils.smoothstep(yard()?18:z,4,17)
 sun.intensity=.12+1.24*T.MathUtils.smoothstep(yard()?18:z,5,15)
 lights.forEach((l,i)=>{l.position.set((i-1)*8,7.13,1.1).multiplyScalar(K);l.intensity=lit?3+.12*Math.sin(ms*.007+i):0})
 let dk=[x,z,yaw,pitch,lit,innerWidth,innerHeight].join()
 if(session||dk!==drawKey){r.render(scene,cam);drawKey=dk}}
el('vr').onclick=async()=>{
 if(session)return session.end()
 if(!navigator.xr||!isSecureContext)return text('<h2>Headset mode</h2>Open this page over HTTPS in a WebXR headset browser. Left stick walks, right stick snap turns. Trigger switches lamps. Use the system menu to exit.')
 try{pace=false;auto=false;session=await navigator.xr.requestSession('immersive-vr',{requiredFeatures:['local-floor']})
 session.onend=()=>{session=null;drawKey="";size()};session.onselect=toggle
 r.xr.setReferenceSpaceType('local-floor');await r.xr.setSession(session)
 }catch(e){session?.end();session=null;text('VR unavailable. Check headset permissions and floor tracking.')}}

new T.GLTFLoader().load('Ark510.glb',g=>{
 g.scene.traverse(m=>{if(!m.isMesh)return
 m.material.side=T.DoubleSide
 m.material.onBeforeCompile=shader=>{
 shader.uniforms.grain={value:noise}
 shader.vertexShader='varying vec3 pt;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npt=(modelMatrix*vec4(position,1.)).xyz;')
 shader.fragmentShader='uniform sampler2D grain;varying vec3 pt;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float q=texture2D(grain,vec2((pt.x+pt.z)*.042,pt.y*.83+pt.z*.23)).r;
 float streak=texture2D(grain,vec2(pt.x*.024+pt.z*.009,pt.y*.27+pt.z*.062+.003*sin(pt.x*1.7))).r;
 float seam=abs(fract(pt.y*2.958)-.5);
 float plank=smoothstep(.46,.5,seam)*smoothstep(10.,11.,abs(pt.z));
 diffuseColor.rgb *= (1.-.35*plank)*(1.-.28*smoothstep(0.2,1.,sin(pt.x*.8)*sin(pt.y*4.))*smoothstep(10.,11.,abs(pt.z)));
 
 diffuseColor.rgb*=clamp((q+streak-1.21)*1.65,.48,1.38);
 diffuseColor.rgb*=.58+.42*smoothstep(0.,.36,abs(pt.y-5.2247));`)}
 })
 scene.add(g.scene);el('status').remove();frame(performance.now());el('cover').hidden=true;window.removeEventListener('error',fail);r.setAnimationLoop(frame)
},undefined,fail)

function archive(){el('panel').close();r.setAnimationLoop(null);const f=document.createElement('iframe');f.title='Ark archive';f.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:none;background:#081625';f.allow='xr-spatial-tracking';f.src='Archive510.html';document.body.append(f);let b=document.createElement('button');b.textContent='Return to yard';b.style.cssText='position:fixed;right:12px;bottom:max(12px,env(safe-area-inset-bottom))';b.onclick=()=>{f.remove();b.remove();drawKey='';r.setAnimationLoop(frame)};document.body.append(b)}
// Hive Scribe r53: "The Armor of God" (Ephesians 6:10-20). Three.js armour stand: the six pieces go on in Paul's order.
// Procedural geometry and textures only (no external assets). Pieces: girdle, breastplate (lorica segmentata), caligae, scutum, helmet, gladius.
(function(){
  const INST = new WeakMap();
  const clamp=(v,a,b)=>v<a?a:v>b?b:v;
  const ease=t=>t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  function rng(seed){ let s=seed>>>0||1; return ()=>{ s^=s<<13; s>>>=0; s^=s>>17; s^=s<<5; s>>>=0; return (s%100000)/100000; }; }

  // ---------- procedural textures ----------
  function canvasTex(THREE, size, paint, srgb){
    const c=document.createElement('canvas'); c.width=c.height=size; const g=c.getContext('2d'); paint(g,size);
    const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; if(srgb && THREE.SRGBColorSpace) t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t;
  }
  function woodTex(THREE, base, dark){
    return canvasTex(THREE,512,(g,S)=>{
      g.fillStyle=base; g.fillRect(0,0,S,S); const R=rng(7);
      for(let i=0;i<140;i++){ const x=R()*S, w=0.6+R()*2.4; g.strokeStyle='rgba('+dark+','+(0.05+R()*0.16)+')'; g.lineWidth=w; g.beginPath(); let xx=x; g.moveTo(xx,0); for(let y=0;y<=S;y+=16){ xx+= (R()-0.5)*2.2; g.lineTo(xx+Math.sin(y*0.02+i)*2.5,y); } g.stroke(); }
      for(let k=0;k<5;k++){ const cx=R()*S, cy=R()*S; for(let r=2;r<22;r+=3){ g.strokeStyle='rgba('+dark+',0.12)'; g.lineWidth=1.2; g.beginPath(); g.ellipse(cx,cy,r*0.45,r*1.6,0,0,Math.PI*2); g.stroke(); } }
    },true);
  }
  function noiseTex(THREE, lo, hi, scale, seed){
    return canvasTex(THREE,256,(g,S)=>{
      const im=g.createImageData(S,S); const R=rng(seed||3);
      const grid=[]; const N=Math.max(2,Math.round(S/scale)); for(let i=0;i<(N+1)*(N+1);i++) grid.push(R());
      for(let y=0;y<S;y++) for(let x=0;x<S;x++){
        const gx=x/S*N, gy=y/S*N, xi=Math.floor(gx), yi=Math.floor(gy), xf=gx-xi, yf=gy-yi;
        const a=grid[yi*(N+1)+xi], b=grid[yi*(N+1)+xi+1], c=grid[(yi+1)*(N+1)+xi], d=grid[(yi+1)*(N+1)+xi+1];
        const u=xf*xf*(3-2*xf), v=yf*yf*(3-2*yf);
        let n=(a*(1-u)+b*u)*(1-v)+(c*(1-u)+d*u)*v; n=n*0.7+R()*0.3;
        const val=Math.round(lo+(hi-lo)*n); const p=(y*S+x)*4; im.data[p]=im.data[p+1]=im.data[p+2]=val; im.data[p+3]=255;
      }
      g.putImageData(im,0,0);
    },false);
  }
  function leatherTex(THREE){
    return canvasTex(THREE,256,(g,S)=>{ g.fillStyle='#5b3a22'; g.fillRect(0,0,S,S); const R=rng(11); for(let i=0;i<2600;i++){ g.fillStyle='rgba('+(R()<0.5?'30,16,8':'120,84,52')+','+(0.05+R()*0.12)+')'; g.fillRect(R()*S,R()*S,1+R()*2,1+R()*2); } },true);
  }
  function paintTex(THREE){
    return canvasTex(THREE,512,(g,S)=>{ g.fillStyle='#7c2016'; g.fillRect(0,0,S,S); const R=rng(19);
      for(let y=0;y<S;y+=2){ g.fillStyle='rgba(0,0,0,'+(0.02+R()*0.03)+')'; g.fillRect(0,y,S,1); }
      for(let x=0;x<S;x+=2){ g.fillStyle='rgba(255,220,200,'+(0.01+R()*0.02)+')'; g.fillRect(x,0,1,S); }
      for(let i=0;i<90;i++){ g.fillStyle='rgba(40,10,6,'+(0.08+R()*0.18)+')'; g.beginPath(); g.ellipse(R()*S,R()*S,2+R()*14,1+R()*5,R()*3,0,Math.PI*2); g.fill(); }
      for(let i=0;i<40;i++){ g.strokeStyle='rgba(220,180,150,'+(0.06+R()*0.1)+')'; g.lineWidth=0.8; g.beginPath(); const x=R()*S,y=R()*S; g.moveTo(x,y); g.lineTo(x+(R()-0.5)*40,y+(R()-0.5)*12); g.stroke(); }
    },true);
  }
  function floorTex(THREE){
    return canvasTex(THREE,512,(g,S)=>{ g.fillStyle='#2a2119'; g.fillRect(0,0,S,S); const R=rng(23);
      const w=S/4; for(let r=0;r<8;r++) for(let c=0;c<5;c++){ const off=(r%2)*w/2; const x=c*w-off, y=r*S/8; const v=40+R()*14|0; g.fillStyle='rgba('+v+','+(v-6)+','+(v-12)+',1)'; g.fillRect(x+2,y+2,w-4,S/8-4); }
      for(let i=0;i<3000;i++){ g.fillStyle='rgba(0,0,0,'+(R()*0.15)+')'; g.fillRect(R()*S,R()*S,1,1); }
    },true);
  }
  function fadeTex(THREE){
    return canvasTex(THREE,256,(g,S)=>{ const gr=g.createRadialGradient(S/2,S/2,0,S/2,S/2,S/2); gr.addColorStop(0,'#fff'); gr.addColorStop(0.55,'#fff'); gr.addColorStop(1,'#000'); g.fillStyle=gr; g.fillRect(0,0,S,S); },false);
  }
  function makeEnv(THREE, renderer){
    const pm=new THREE.PMREMGenerator(renderer); const env=new THREE.Scene(); env.background=new THREE.Color(0x0b0907);
    const add=(col,pos,sc)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(sc[0],sc[1]),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide})); m.position.set(...pos); m.lookAt(0,0,0); env.add(m); };
    env.background=new THREE.Color(0x2a221a); add(0xffe2b0,[-6,6,6],[9,8]); add(0xbfd0e6,[8,3,-4],[6,8]); add(0xfff4dc,[0,9,0],[10,6]); add(0x4a3620,[0,-6,0],[14,14]); add(0xffc070,[6,1,7],[5,4]); add(0x8a7a66,[-8,2,-6],[8,6]);
    const rt=pm.fromScene(env,0.04); pm.dispose(); return rt;
  }

  // ---------- geometry helpers ----------
  // Elliptical lathe: profile rows [y, a(half-width x), b(half-depth z)], around theta.
  function ellLathe(THREE, rows, seg, t0, tl){
    t0=t0||0; tl=tl==null?Math.PI*2:tl; const pos=[], uv=[], idx=[]; const R=rows.length;
    for(let i=0;i<R;i++){ const [y,a,b]=rows[i]; for(let j=0;j<=seg;j++){ const t=t0+tl*j/seg; pos.push(a*Math.sin(t), y, b*Math.cos(t)); uv.push(j/seg, i/(R-1)); } }
    for(let i=0;i<R-1;i++) for(let j=0;j<seg;j++){ const a=i*(seg+1)+j, b=a+seg+1; idx.push(a,b,a+1, b,b+1,a+1); }
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  // Torso size of the stand at height y (metres). Waist about 0.95, shoulders about 1.43.
  function torsoAB(y){
    const t=clamp((y-0.86)/(1.44-0.86),0,1);
    const a=0.150+0.045*Math.sin(Math.min(1,t*1.25)*Math.PI*0.5) - (t>0.86? (t-0.86)*0.55 : 0);
    const b=0.105+0.018*Math.sin(t*Math.PI) - (t>0.9? (t-0.9)*0.5:0);
    return [a,b];
  }

  let SH_X=0.368, SH_Z=0.10, SH_Y=0.9, SH_P=-0.25;
  function build(THREE, scene, M){
    const pieces=[]; const S={};
    // --- stand (plain wood, no face) ---
    const stand=new THREE.Group(); scene.add(stand);
    const legG=new THREE.BoxGeometry(0.05,0.045,0.42);
    for(let k=0;k<3;k++){ const l=new THREE.Mesh(legG,M.wood); const a=k*Math.PI*2/3+Math.PI/6; l.position.set(Math.sin(a)*0.19,0.024,Math.cos(a)*0.19); l.rotation.y=a; l.castShadow=l.receiveShadow=true; stand.add(l);
      const f=new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.026,0.02,12),M.wood); f.position.set(Math.sin(a)*0.38,0.01,Math.cos(a)*0.38); stand.add(f); }
    const hub=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.07,0.08,18),M.wood); hub.position.y=0.05; hub.castShadow=true; stand.add(hub);
    const post=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.034,0.86,16),M.wood); post.position.y=0.5; post.castShadow=true; stand.add(post);
    const rows=[]; for(let i=0;i<=22;i++){ const y=0.86+0.6*i/22; let [a,b]=torsoAB(y); if(y>1.44){ const s=Math.sqrt(Math.max(0,1-Math.pow((y-1.44)/0.02,2))); a*=s; b*=s; } rows.push([Math.min(y,1.46),a,b]); }
    rows.unshift([0.86,0.03,0.03]); for(let i=1;i<rows.length;i++){ if(rows[i][0]<0.9){ rows[i][0]=0.9; } }
    const torso=new THREE.Mesh(ellLathe(THREE,rows,48),M.woodBlock); torso.castShadow=true; torso.receiveShadow=true; stand.add(torso);
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.07,0.03,24),M.woodBlock); cap.position.y=1.455; cap.scale.z=0.75; stand.add(cap);
    const neck=new THREE.Mesh(new THREE.CylinderGeometry(0.024,0.026,0.16,14),M.wood); neck.position.y=1.54; neck.castShadow=true; stand.add(neck);
    const rest=new THREE.Mesh(new THREE.CylinderGeometry(0.046,0.048,0.05,24),M.woodBlock); rest.position.y=1.665; rest.castShadow=true; stand.add(rest);
    const restTop=new THREE.Mesh(new THREE.SphereGeometry(0.046,24,10,0,Math.PI*2,0,Math.PI/2),M.woodBlock); restTop.position.y=1.69; restTop.scale.y=0.45; stand.add(restTop);
    S.stand=stand;

    // --- 1. girdle: cingulum with bronze plates and a studded apron ---
    const girdle=new THREE.Group();
    { const y0=0.9, y1=0.975; const rr=[]; for(let i=0;i<=3;i++){ const y=y0+(y1-y0)*i/3; const [a,b]=torsoAB(y); rr.push([y,a+0.012,b+0.012]); }
      const belt=new THREE.Mesh(ellLathe(THREE,rr,64),M.leather); belt.castShadow=true; girdle.add(belt);
      const plateG=new THREE.BoxGeometry(0.042,0.044,0.006);
      for(let k=-5;k<=5;k++){ const t=k*0.27; const [a,b]=torsoAB(0.95); const p=new THREE.Mesh(plateG,M.bronze); p.position.set((a+0.017)*Math.sin(t),0.95,(b+0.017)*Math.cos(t)); p.rotation.y=Math.atan2((a+0.017)*Math.sin(t)/(a*a), (b+0.017)*Math.cos(t)/(b*b)); p.castShadow=true; girdle.add(p);
        const boss=new THREE.Mesh(new THREE.SphereGeometry(0.008,10,8),M.bronze); boss.position.copy(p.position).add(new THREE.Vector3(Math.sin(p.rotation.y)*0.004,0,Math.cos(p.rotation.y)*0.004)); girdle.add(boss); }
      const [a0,b0]=torsoAB(0.95); const fz=b0+0.02;
      const strapG=new THREE.BoxGeometry(0.02,0.3,0.004);
      for(let k=0;k<6;k++){ const x=(k-2.5)*0.026; const st=new THREE.Group(); st.position.set(x,0.925,fz+0.004); st.rotation.x=0.10; st.rotation.z=(k-2.5)*0.018;
        const s=new THREE.Mesh(strapG,M.leatherDark); s.position.y=-0.15; s.castShadow=true; st.add(s);
        for(let n=0;n<7;n++){ const d=new THREE.Mesh(new THREE.CylinderGeometry(0.0085,0.0085,0.003,14),M.bronze); d.rotation.x=Math.PI/2; d.position.set(0,-0.02-n*0.038,0.0035); st.add(d); }
        const term=new THREE.Mesh(new THREE.SphereGeometry(0.011,12,10),M.bronze); term.scale.set(0.9,1.5,0.5); term.position.set(0,-0.312,0); st.add(term);
        girdle.add(st); }
      const buckle=new THREE.Mesh(new THREE.TorusGeometry(0.014,0.003,8,20),M.bronze); buckle.position.set(0.0,0.95,fz); girdle.add(buckle);
    }
    scene.add(girdle); pieces.push({g:girdle,from:new THREE.Vector3(0,0.35,0.55),rot:0.4,focusY:0.86,viewH:0.85,name:'girdle'});

    // --- 2. breastplate: lorica segmentata ---
    const lor=new THREE.Group();
    { const N=7, yb=0.975, h=0.052, step=0.046;
      for(let i=0;i<N;i++){ const y0=yb+i*step, y1=y0+h; const rr=[]; for(let k=0;k<=4;k++){ const y=y0+(y1-y0)*k/4; const [a,b]=torsoAB(y); const fl=(1-k/4)*0.006; rr.push([y,a+0.018+fl+i*0.0005,b+0.018+fl]); }
        const band=new THREE.Mesh(ellLathe(THREE,rr,72,0.02,Math.PI*2-0.04),M.iron); band.castShadow=true; band.receiveShadow=true; lor.add(band);
        const edge=[]; for(let j=0;j<=72;j++){ const t=0.02+(Math.PI*2-0.04)*j/72; const [a,b]=torsoAB(y0); edge.push(new THREE.Vector3((a+0.025)*Math.sin(t),y0,(b+0.025)*Math.cos(t))); }
        const tube=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edge),72,0.0022,5,false),M.iron); lor.add(tube);
        for(const s of [-1,1]){ const [a,b]=torsoAB(y0+h/2); const t=s*0.11; const r=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.026,0.004),M.bronze); r.position.set((a+0.022)*Math.sin(t),y0+h/2,(b+0.022)*Math.cos(t)); r.rotation.y=t*0.6; lor.add(r); }
      }
      // upper chest and back plates
      const yc0=yb+N*step-0.004, yc1=1.395; const rr=[]; for(let k=0;k<=6;k++){ const y=yc0+(yc1-yc0)*k/6; const [a,b]=torsoAB(y); rr.push([y,a+0.02,b+0.02]); }
      for(const [t0,tl] of [[-1.15,2.3],[Math.PI-1.05,2.1]]){ const pl=new THREE.Mesh(ellLathe(THREE,rr,40,t0,tl),M.iron); pl.castShadow=true; lor.add(pl); }
      // collar plates
      const cr=[]; for(let k=0;k<=3;k++){ const y=1.395+0.04*k/3; const [a,b]=torsoAB(y); cr.push([y,a*0.82+0.02-0.03*k/3,b+0.02-0.01*k/3]); }
      for(const [t0,tl] of [[-0.9,1.8],[Math.PI-0.9,1.8]]){ const c=new THREE.Mesh(ellLathe(THREE,cr,30,t0,tl),M.iron); c.castShadow=true; lor.add(c); }
      // shoulder guards: curved lames running from the chest over the shoulder to the back, stepping out and down the upper arm
      for(const sx of [-1,1]){
        for(let k=0;k<5;k++){ const r=0.138-k*0.004, span=2.4-k*0.16; const lame=new THREE.Mesh(new THREE.CylinderGeometry(r,r,0.058,40,1,true,Math.PI/2-span/2,span),M.iron);
          lame.rotation.z=Math.PI/2; lame.castShadow=true; lame.receiveShadow=true; const g=new THREE.Group(); g.add(lame);
          const tilt=-sx*(0.22+k*0.13);
          g.position.set(sx*(0.10+k*0.03),1.47-k*0.03-r,0); g.rotation.z=tilt; lor.add(g);
          const edge=[]; for(let j=0;j<=24;j++){ const t=Math.PI/2-span/2+span*j/24; edge.push(new THREE.Vector3(-0.025,r*Math.sin(t)+0.0,r*Math.cos(t))); }
          const tb=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edge),24,0.002,4,false),M.iron); tb.rotation.z=0; const g2=new THREE.Group(); g2.add(tb); tb.position.x=0; g.add(g2); g2.rotation.y=0; g2.position.set(0,0,0); g2.children[0].position.set(sx*0.025+(-sx*0.025)+(sx>0?0.025:-0.025)*0+0.0,0,0);
          for(const zz of [-1,1]){ const rv=new THREE.Mesh(new THREE.SphereGeometry(0.0055,8,6),M.bronze); const t=Math.PI/2+zz*span*0.32; rv.position.set(0,r*Math.sin(t)+0.002,r*Math.cos(t)); g.add(rv); }
        }
        // leather strap under the lames, seen at the front and back ends
      }
      // front hinges and tie loops
      for(let i=0;i<4;i++){ const y=1.25+i*0.04; const [a,b]=torsoAB(y); for(const s of [-1,1]){ const h=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.016,0.004),M.bronze); h.position.set(s*0.05,y,b+0.024); lor.add(h); const rv=new THREE.Mesh(new THREE.SphereGeometry(0.0045,8,6),M.bronze); rv.position.set(s*0.06,y,b+0.027); lor.add(rv);} }
    }
    scene.add(lor); pieces.push({g:lor,from:new THREE.Vector3(0,0.55,0.35),rot:-0.5,focusY:1.2,viewH:0.9,name:'breastplate'});

    // --- 3. shoes: caligae with hobnails, on the floor in front of the stand ---
    const shoes=new THREE.Group();
    { const sh=new THREE.Shape(); const L=0.27, W=0.05;
      sh.moveTo(0,-L/2); sh.bezierCurveTo(W*1.05,-L/2,W*0.95,-L*0.2,W*0.8,0); sh.bezierCurveTo(W*1.1,L*0.22,W*1.15,L*0.42,0.012,L/2); sh.bezierCurveTo(-W*0.9,L*0.48,-W*1.05,L*0.25,-W*0.85,0); sh.bezierCurveTo(-W*0.9,-L*0.2,-W*0.95,-L/2,0,-L/2);
      const soleG=new THREE.ExtrudeGeometry(sh,{depth:0.02,bevelEnabled:true,bevelThickness:0.003,bevelSize:0.003,bevelSegments:2,curveSegments:24}); soleG.rotateX(-Math.PI/2); soleG.translate(0,0.004,0);
      for(const sx of [-1,1]){
        const sg=new THREE.Group(); sg.position.set(sx*0.085,0,0.5); sg.rotation.y=sx*-0.08;
        const sole=new THREE.Mesh(soleG,M.leatherDark); sole.castShadow=true; sole.receiveShadow=true; sg.add(sole);
        for(let n=0;n<16;n++){ const t=n/16*Math.PI*2; const nl=new THREE.Mesh(new THREE.SphereGeometry(0.0042,6,5),M.iron); nl.position.set(Math.sin(t)*0.038,0.003,-Math.cos(t)*0.11); sg.add(nl); }
        // upper: a lattice of leather loops across the foot, heel counter, and the thong
        for(let k=0;k<6;k++){ const z=-0.075+k*0.03; const w=0.044+Math.sin(k/5*Math.PI)*0.008 - (k>3?(k-3)*0.006:0); const loop=new THREE.Mesh(new THREE.TorusGeometry(w,0.0055,6,20,Math.PI),M.leather); loop.position.set(0,0.026,z); loop.scale.y=0.9-k*0.09; loop.rotation.y=0; loop.castShadow=true; sg.add(loop); }
        const heel=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.046,0.07,20,1,true,Math.PI*0.5,Math.PI),M.leather); heel.material.side=THREE.DoubleSide; heel.position.set(0,0.06,-0.085); heel.scale.z=0.9; heel.castShadow=true; sg.add(heel);
        const top=[]; for(let k=0;k<=10;k++){ const z=-0.1+k*0.012; top.push(new THREE.Vector3((k%2?1:-1)*0.024,0.075+0.01*Math.sin(k),z)); }
        const th=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(top),40,0.0025,5,false),M.leatherDark); sg.add(th);
        shoes.add(sg);
      }
    }
    scene.add(shoes); pieces.push({g:shoes,from:new THREE.Vector3(0,0.3,0.4),rot:0.3,focusY:0.3,viewH:0.9,name:'shoes'});

    // --- 4. shield: curved scutum leaning on the stand (wearer's left) ---
    const shield=new THREE.Group();
    { const H=1.06, R=0.44, TH=1.5; const outer=new THREE.Mesh(new THREE.CylinderGeometry(R,R,H,48,1,true,-TH/2,TH),M.paint); outer.castShadow=true; outer.receiveShadow=true;
      const inner=new THREE.Mesh(new THREE.CylinderGeometry(R-0.012,R-0.012,H,48,1,true,-TH/2,TH),M.wood); inner.material=M.woodInner;
      const sg=new THREE.Group(); sg.add(outer); sg.add(inner);
      const rimMat=M.bronze;
      for(const yy of [-H/2,H/2]){ const pts=[]; for(let j=0;j<=40;j++){ const t=-TH/2+TH*j/40; pts.push(new THREE.Vector3((R-0.006)*Math.sin(t),yy,(R-0.006)*Math.cos(t))); } sg.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),48,0.009,6,false),rimMat)); }
      for(const s of [-1,1]){ const t=s*TH/2; const e=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,H,8),rimMat); e.position.set((R-0.006)*Math.sin(t),0,(R-0.006)*Math.cos(t)); sg.add(e); }
      const spine=new THREE.Mesh(new THREE.BoxGeometry(0.034,H*0.98,0.012),M.paintDark); spine.position.set(0,0,R+0.004); sg.add(spine);
      const plate=new THREE.Mesh(new THREE.CylinderGeometry(R+0.006,R+0.006,0.19,24,1,true,-0.22,0.44),M.iron); plate.material.side=THREE.DoubleSide; sg.add(plate);
      const boss=new THREE.Mesh(new THREE.SphereGeometry(0.062,32,16,0,Math.PI*2,0,Math.PI/2),M.iron); boss.rotation.x=Math.PI/2; boss.position.set(0,0,R+0.004); boss.scale.z=0.85; boss.castShadow=true; sg.add(boss);
      for(let k=0;k<4;k++){ const a=k*Math.PI/2+Math.PI/4; const rv=new THREE.Mesh(new THREE.SphereGeometry(0.007,8,6),M.bronze); rv.position.set(Math.sin(a)*0.085,Math.cos(a)*0.085,R+0.012); sg.add(rv); }
      // place: centre of arc toward +z; move so the shield leans on the stand's left side
      sg.position.set(0,0,-R); // convex face's centre now at origin
      const holder=new THREE.Group(); holder.add(sg);
      holder.rotation.order='YXZ'; holder.rotation.set(SH_P,SH_Y,0); holder.position.set(SH_X,H/2*Math.cos(SH_P)+0.039,SH_Z);
      shield.add(holder);
    }
    scene.add(shield); pieces.push({g:shield,from:new THREE.Vector3(0.5,0.25,0.4),rot:-0.35,focusY:0.62,viewH:1.45,name:'shield'});

    // --- 5. helmet: Imperial-Gallic style on the wooden rest ---
    const helm=new THREE.Group();
    { const r=0.118; const bowl=new THREE.Mesh(new THREE.SphereGeometry(r,48,24,0,Math.PI*2,0,Math.PI*0.53),M.iron); bowl.scale.set(1,1.02,1.12); bowl.castShadow=true; helm.add(bowl);
      const brow=new THREE.Mesh(new THREE.TorusGeometry(r*1.0,0.007,8,40,Math.PI*0.9),M.bronze); brow.rotation.set(Math.PI/2,0,Math.PI*0.05+Math.PI*0.5-Math.PI*0.45); brow.position.set(0,-0.006,0.0); brow.scale.set(1,1.12,1); helm.add(brow);
      const peak=new THREE.Mesh(new THREE.CylinderGeometry(r*1.04,r*1.10,0.012,40,1,true,-0.9,1.8),M.bronze); peak.material.side=THREE.DoubleSide; peak.position.set(0,-0.012,0.006); peak.scale.z=1.12; helm.add(peak);
      const neckG=new THREE.CylinderGeometry(r*1.06,r*1.32,0.045,40,1,true,Math.PI-1.05,2.1); const ng=new THREE.Mesh(neckG,M.iron); ng.material.side=THREE.DoubleSide; ng.position.set(0,-0.028,-0.012); ng.scale.z=1.12; ng.rotation.x=0.0; ng.castShadow=true; helm.add(ng);
      for(let k=0;k<2;k++){ const rib=new THREE.Mesh(new THREE.TorusGeometry(r*(1.03+k*0.02),0.004,6,40,1.9),M.iron); rib.rotation.set(Math.PI/2,0,Math.PI*0.5+0.95+0.0); rib.rotation.z=Math.PI/2-0.95+Math.PI; rib.position.y=-0.014-k*0.004; rib.scale.y=1.12; helm.add(rib); }
      for(const sx of [-1,1]){ const cp=new THREE.Mesh(new THREE.CylinderGeometry(r*1.02,r*0.92,0.1,20,1,true,sx>0?0.55:Math.PI*2-0.55-0.8,0.8),M.iron); cp.material.side=THREE.DoubleSide; cp.position.set(0,-0.06,0.0); cp.scale.z=1.1; cp.castShadow=true; helm.add(cp);
        const ro=new THREE.Mesh(new THREE.SphereGeometry(0.009,10,8),M.bronze); ro.position.set(sx*r*0.98*Math.sin(0.95),-0.055,r*1.1*Math.cos(0.95)); helm.add(ro); }
      const knob=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.014,0.024,14),M.bronze); knob.position.y=r*1.02+0.008; helm.add(knob);
      for(let k=0;k<5;k++){ const a=-0.5+k*0.25; const rv=new THREE.Mesh(new THREE.SphereGeometry(0.0045,8,6),M.bronze); rv.position.set(Math.sin(a)*r*1.03, -0.004, Math.cos(a)*r*1.15); helm.add(rv); }
      helm.position.set(0,1.6,0.0);
    }
    scene.add(helm); pieces.push({g:helm,from:new THREE.Vector3(0,0.45,0.25),rot:0.6,focusY:1.5,viewH:0.8,name:'helmet'});

    // --- 6. sword: Pompeii-type gladius in its scabbard at the right hip ---
    const sword=new THREE.Group();
    { const L=0.5, W=0.026; const sh=new THREE.Shape(); sh.moveTo(-W,0); sh.lineTo(W,0); sh.lineTo(W,-L+0.07); sh.lineTo(0.004,-L); sh.lineTo(-0.004,-L); sh.lineTo(-W,-L+0.07); sh.lineTo(-W,0);
      const scG=new THREE.ExtrudeGeometry(sh,{depth:0.012,bevelEnabled:true,bevelThickness:0.004,bevelSize:0.004,bevelSegments:3}); scG.translate(0,0,-0.006);
      const sc=new THREE.Mesh(scG,M.leatherDark); sc.castShadow=true; sword.add(sc);
      for(const y of [-0.012,-0.08,-0.2]){ const b=new THREE.Mesh(new THREE.BoxGeometry(W*2+0.012,y===-0.012?0.022:0.012,0.024),M.bronze); b.position.y=y; sword.add(b); }
      for(const y of [-0.08,-0.2]) for(const s of [-1,1]){ const ring=new THREE.Mesh(new THREE.TorusGeometry(0.009,0.0024,6,14),M.bronze); ring.position.set(s*(W+0.012),y,0); ring.rotation.y=Math.PI/2; sword.add(ring); }
      const chape=new THREE.Mesh(new THREE.ConeGeometry(0.012,0.04,12),M.bronze); chape.rotation.z=Math.PI; chape.position.y=-L+0.006; chape.scale.z=0.7; sword.add(chape);
      const guard=new THREE.Mesh(new THREE.SphereGeometry(0.038,24,12),M.bone); guard.scale.set(1,0.38,0.62); guard.position.y=0.012; guard.castShadow=true; sword.add(guard);
      const gp=[]; for(let i=0;i<=12;i++){ const t=i/12; gp.push(new THREE.Vector2(0.0135+0.003*Math.sin(t*Math.PI*4),t*0.085)); }
      const grip=new THREE.Mesh(new THREE.LatheGeometry(gp,18),M.boneDark); grip.position.y=0.024; grip.castShadow=true; sword.add(grip);
      const pom=new THREE.Mesh(new THREE.SphereGeometry(0.03,24,14),M.bone); pom.scale.set(1,0.62,0.8); pom.position.y=0.12; pom.castShadow=true; sword.add(pom);
      const nut=new THREE.Mesh(new THREE.SphereGeometry(0.007,10,8),M.bronze); nut.position.y=0.142; sword.add(nut);
      const [a,b]=torsoAB(0.95);
      sword.position.set(-(a+0.035),0.9,0.03); sword.rotation.set(0.0,Math.PI/2-0.2,0.06);
      for(const y of [-0.08,-0.2]){ const st=new THREE.Mesh(new THREE.BoxGeometry(0.012,0.06-y*0.25,0.003),M.leatherDark); st.position.set(-(W+0.012),y+0.03-y*0.12,0.0); st.rotation.x=0; sword.add(st); }
    }
    scene.add(sword); pieces.push({g:sword,from:new THREE.Vector3(-0.45,0.3,0.4),rot:-0.6,focusY:0.86,viewH:1.0,name:'sword'});

    // finals
    pieces.forEach(p=>{ p.final={pos:p.g.position.clone(),rot:p.g.rotation.clone()}; p.a=0; p.g.visible=false; p.g.traverse(o=>{ if(o.isMesh){ o.castShadow=true; o.userData.piece=p; } }); });
    return {pieces, stand};
  }

  function mount(root, opts){
    { const tc=document.createElement("canvas"); let ok=null; try{ ok=tc.getContext("webgl2")||tc.getContext("webgl"); }catch(e){} if(!ok) throw new Error("no webgl"); try{ const lc=ok.getExtension("WEBGL_lose_context"); if(lc) lc.loseContext(); }catch(e){} }
    if(!root || !window.THREE) return null;
    if(INST.has(root)) return INST.get(root);
    const THREE=window.THREE; opts=opts||{};
    let renderer; try{ renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'}); }catch(e){ return null; }
    if(!renderer.getContext()) return null;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1, 2));
    if(THREE.SRGBColorSpace) renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.25;
    renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    const cv=renderer.domElement; cv.className='ag3d-canvas'; cv.setAttribute('aria-hidden','true'); root.appendChild(cv);
    const scene=new THREE.Scene(); const envRT=makeEnv(THREE,renderer); scene.environment=envRT.texture;
    const camera=new THREE.PerspectiveCamera(30,1,0.05,20);
    // materials
    const ironRough=noiseTex(THREE,70,150,18,5), ironBump=noiseTex(THREE,90,160,40,9);
    const M={
      wood:new THREE.MeshStandardMaterial({map:woodTex(THREE,'#5e432b','30,18,8'),roughness:0.72,metalness:0}),
      woodBlock:new THREE.MeshStandardMaterial({map:woodTex(THREE,'#6a4b30','34,20,10'),roughness:0.66,metalness:0}),
      woodInner:new THREE.MeshStandardMaterial({map:woodTex(THREE,'#5c4128','30,18,8'),roughness:0.85,metalness:0,side:THREE.DoubleSide}),
      iron:new THREE.MeshStandardMaterial({color:0xb4b8bd,metalness:0.78,roughness:0.42,roughnessMap:ironRough,bumpMap:ironBump,bumpScale:0.6,envMapIntensity:1.0,side:THREE.DoubleSide}),
      bronze:new THREE.MeshStandardMaterial({color:0xa58a5e,metalness:0.9,roughness:0.36,roughnessMap:ironRough,envMapIntensity:1.1}),
      leather:new THREE.MeshStandardMaterial({map:leatherTex(THREE),color:0xb08060,roughness:0.78,metalness:0,side:THREE.DoubleSide}),
      leatherDark:new THREE.MeshStandardMaterial({map:leatherTex(THREE),color:0x6a4a34,roughness:0.82,metalness:0,side:THREE.DoubleSide}),
      paint:new THREE.MeshStandardMaterial({map:paintTex(THREE),roughness:0.62,metalness:0.02,side:THREE.FrontSide}),
      paintDark:new THREE.MeshStandardMaterial({color:0x5a1610,roughness:0.6}),
      bone:new THREE.MeshStandardMaterial({map:woodTex(THREE,'#5e4029','26,14,6'),roughness:0.5,metalness:0}),
      boneDark:new THREE.MeshStandardMaterial({color:0xcbb894,roughness:0.55,metalness:0.02}),
      wood2:null
    };
    // floor
    const ft=floorTex(THREE); ft.repeat.set(3,3);
    const floor=new THREE.Mesh(new THREE.CircleGeometry(2.2,64),new THREE.MeshStandardMaterial({map:ft,roughness:0.92,metalness:0,alphaMap:fadeTex(THREE),transparent:true}));
    floor.rotation.x=-Math.PI/2; floor.receiveShadow=true; scene.add(floor);
    // lights
    scene.add(new THREE.HemisphereLight(0xffe9c8,0x1a120a,0.35));
    const key=new THREE.DirectionalLight(0xffe2b8,2.6); key.position.set(-1.6,3.0,2.2); key.castShadow=true; key.shadow.mapSize.set(1024,1024); key.shadow.camera.left=-1.2; key.shadow.camera.right=1.2; key.shadow.camera.top=2.2; key.shadow.camera.bottom=-0.4; key.shadow.camera.near=0.5; key.shadow.camera.far=8; key.shadow.bias=-0.0004; key.shadow.normalBias=0.02; scene.add(key);
    const rim=new THREE.DirectionalLight(0xa9c0e0,1.4); rim.position.set(1.8,2.0,-2.0); scene.add(rim);
    const lamp=new THREE.PointLight(0xffa850,1.6,4,1.6); lamp.position.set(0.9,0.7,1.0); scene.add(lamp);
    const B=build(THREE,scene,M);
    const pieces=B.pieces;
    let orbitFixed=null, focusK=0, viewH=2.05, moving=false; let W=1,H=1, target=0, shown=0, raf=0, dirty=true, reduced=!!opts.reduced, focusY=0.95, orbit=0;
    function resize(){ const r=root.getBoundingClientRect(); W=Math.max(1,r.width|0); H=Math.max(1,r.height|0); renderer.setSize(W,H,false); camera.aspect=W/H; camera.updateProjectionMatrix(); dirty=true; kick(); }
    function place(){
      // target amounts for each piece from the step value (0..7, fractional allowed)
      let any=false;
      pieces.forEach((p,i)=>{ const want=clamp(shown-i,0,1); p.a=want; const e=ease(want);
        p.g.visible=want>0.001; if(!p.g.visible) return; any=true;
        p.g.position.copy(p.final.pos).addScaledVector(p.from,1-e);
        p.g.rotation.set(p.final.rot.x,p.final.rot.y+p.rot*(1-e),p.final.rot.z);
      });
      // camera: the whole stand at the start and the end; closer on the piece being put on in between
      const fk=focusK; const full=(fk<=0||fk>=7);
      const wantY=full?0.9:pieces[fk-1].focusY, wantV=full?2.05:(pieces[fk-1].viewH||1.0);
      const kf=reduced?1:0.1; focusY+=(wantY-focusY)*kf; viewH+=(wantV-viewH)*kf;
      if(Math.abs(wantY-focusY)>0.002||Math.abs(wantV-viewH)>0.002) moving=true;
      const asp=W/H, tanH=Math.tan(camera.fov*Math.PI/360);
      const dist=Math.max((viewH/2)/tanH, (viewH*0.62/2)/(tanH*asp))+0.25;
      const az=-0.42+0.6*(shown/7)+orbit;
      if(orbitFixed){ const [a2,e2,d2,t2]=orbitFixed; camera.position.set(Math.sin(a2)*Math.cos(e2)*d2, t2+Math.sin(e2)*d2, Math.cos(a2)*Math.cos(e2)*d2); camera.lookAt(0,t2,0); return; }
      camera.position.set(Math.sin(az)*dist, focusY+viewH*0.16, Math.cos(az)*dist);
      camera.lookAt(0.05, focusY, 0);
    }
    function frame(){ raf=0; moving=false; const goal=target; const d=goal-shown; if(reduced || Math.abs(d)<0.002) shown=goal; else { shown+=d*0.12; moving=true; } place(); renderer.render(scene,camera); if(moving && !reduced) kick(); }
    function kick(){ if(!raf) raf=requestAnimationFrame(frame); }
    const ro=('ResizeObserver' in window)? new ResizeObserver(resize):null; if(ro) ro.observe(root); addEventListener('resize',resize,{passive:true});
    // tap a piece to go back to its step
    const ray=new THREE.Raycaster(), v2=new THREE.Vector2(); let down=null;
    cv.addEventListener('pointerdown',e=>{ down=[e.clientX,e.clientY]; },{passive:true});
    cv.addEventListener('pointerup',e=>{ if(!down) return; const dx=e.clientX-down[0], dy=e.clientY-down[1]; down=null; if(dx*dx+dy*dy>64) return; const r=cv.getBoundingClientRect(); v2.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1); ray.setFromCamera(v2,camera); const hits=ray.intersectObjects(pieces.filter(p=>p.g.visible).map(p=>p.g),true); if(hits.length){ let o=hits[0].object; while(o && !o.userData.piece) o=o.parent; if(o && opts.onPick) opts.onPick(pieces.indexOf(o.userData.piece)+1); } });
    resize();
    const api={
      set(v){ target=clamp(v,0,7); kick(); },
      focus(k){ focusK=k|0; kick(); },
      jump(v,k){ target=shown=clamp(v,0,7); if(k!=null){ focusK=k|0; const full=(focusK<=0||focusK>=7); focusY=full?0.9:pieces[focusK-1].focusY; viewH=full?2.05:(pieces[focusK-1].viewH||1.0); } kick(); },
      setReduced(r){ reduced=!!r; },
      view(az,el,dist,ty){ orbitFixed=[az,el,dist,ty]; kick(); },
      snapshot(){ place(); renderer.render(scene,camera); return cv.toDataURL('image/png'); },
      dispose(){ if(ro) ro.disconnect(); removeEventListener('resize',resize); cancelAnimationFrame(raf); renderer.dispose(); envRT.dispose(); cv.remove(); INST.delete(root); },
      renderer, camera, scene, pieces
    };
    INST.set(root,api); kick(); return api;
  }
  window.HS_ARMOR3D={ setShield(x,z,y,p){SH_X=x;SH_Z=z;SH_Y=y;SH_P=p;}, mount, get:el=>INST.get(el) };
})();

// Hive Scribe r43: Accurate Three.js 3D Ark of the Covenant (Exodus 25:10-22; 37:1-9)
// Starts 100% Full/Assembled (0%) and smoothly explodes on vertical scroll (0% -> 100%).
(function(){
  const INSTANCES = new WeakMap();

  function ease(t){ return t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t + 2, 2)/2; }
  function clamp(v,a,b){ return v < a ? a : v > b ? b : v; }

  // Procedural acacia / shittim wood grain texture
  function makeWoodTexture(THREE){
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#5f3a1f'; g.fillRect(0,0,256,256);
    for(let y=0; y<256; y+=2){
      const n = Math.sin(y*0.18)*10 + Math.sin(y*0.05)*14;
      const r = clamp(Math.round(92 + n), 58, 128);
      const gr = clamp(Math.round(56 + n*0.65), 34, 82);
      const b = clamp(Math.round(30 + n*0.4), 18, 48);
      g.fillStyle = 'rgb('+r+','+gr+','+b+')';
      g.fillRect(0, y, 256, 2);
    }
    g.strokeStyle = 'rgba(32,16,6,0.28)'; g.lineWidth = 1.5;
    for(let i=0; i<28; i++){
      const y0 = (i*9.3)%256;
      g.beginPath(); g.moveTo(0, y0);
      g.bezierCurveTo(80, y0+Math.sin(i)*5, 170, y0-Math.cos(i)*5, 256, y0);
      g.stroke();
    }
    const tx = new THREE.CanvasTexture(c);
    tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
    tx.repeat.set(2, 1.4);
    return tx;
  }

  // Subtle beaten-gold hammered micro-bump texture
  function makeBeatenBump(THREE){
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#808080'; g.fillRect(0,0,128,128);
    for(let i=0; i<240; i++){
      const x = (i*53)%128, y = (i*97)%128, r = 3 + (i%5);
      const grd = g.createRadialGradient(x,y,0,x,y,r);
      grd.addColorStop(0, i%2 ? '#989898' : '#6a6a6a');
      grd.addColorStop(1, 'rgba(128,128,128,0)');
      g.fillStyle = grd; g.beginPath(); g.arc(x,y,r,0,Math.PI*2); g.fill();
    }
    const tx = new THREE.CanvasTexture(c);
    tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
    tx.repeat.set(3, 3);
    return tx;
  }

  // Procedural studio environment map so gold PBR surfaces gleam cleanly
  function makeStudioEnv(THREE, renderer, isDark){
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = new THREE.Scene();
    env.background = new THREE.Color(isDark ? 0x161412 : 0xf4eee0);
    const addPanel = (color, pos, scale, rotY)=>{
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(scale[0], scale[1]),
        new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
      );
      m.position.set(pos[0], pos[1], pos[2]);
      if(rotY) m.rotation.y = rotY;
      m.lookAt(0,0,0);
      env.add(m);
    };
    // Warm overhead softbox + golden key + cool subtle fill + amber rim
    addPanel(0xfff6dd, [0, 8, 1], [10, 8]);
    addPanel(0xffdf99, [7, 4, 5], [7, 6]);
    addPanel(isDark ? 0x8ea8c8 : 0xffffff, [-8, 3, 4], [7, 6]);
    addPanel(0xe8a838, [0, 3, -8], [10, 5]);
    addPanel(isDark ? 0x3b2a14 : 0xdccaa4, [0, -6, 0], [14, 14]);
    const rt = pmrem.fromScene(env, 0.04);
    pmrem.dispose();
    return rt;
  }

  // Build one sculpted kneeling/robed winged cherubim of beaten gold (Exodus 25:18-20)
  // Positioned at local origin (0,0,0), facing +X (will be mirrored for the +X end)
  function buildCherubim(THREE, goldMat, goldBrightMat){
    const g = new THREE.Group();

    // Draped kneeling base / robe (LatheGeometry)
    const robePts = [
      new THREE.Vector2(0.001, 0.00),
      new THREE.Vector2(0.24, 0.00),
      new THREE.Vector2(0.22, 0.06),
      new THREE.Vector2(0.18, 0.16),
      new THREE.Vector2(0.13, 0.34),
      new THREE.Vector2(0.15, 0.48),
      new THREE.Vector2(0.11, 0.56),
      new THREE.Vector2(0.001, 0.57)
    ];
    const robe = new THREE.Mesh(new THREE.LatheGeometry(robePts, 20), goldMat);
    robe.scale.set(1.05, 1.0, 0.82);
    g.add(robe);

    // Slight forward-leaning upper torso & shoulders
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.125, 0.24, 16), goldMat);
    torso.position.set(0.03, 0.56, 0);
    torso.rotation.z = -0.18;
    torso.scale.set(0.85, 1, 1.15);
    g.add(torso);

    const shoulders = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 12), goldMat);
    shoulders.position.set(0.05, 0.66, 0);
    shoulders.scale.set(0.82, 0.72, 1.38);
    g.add(shoulders);

    // Bowed head looking inward & downward toward the mercy seat (Exodus 25:20)
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.052, 0.08, 12), goldMat);
    neck.position.set(0.075, 0.74, 0);
    neck.rotation.z = -0.35;
    g.add(neck);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.095, 18, 16), goldBrightMat);
    head.position.set(0.115, 0.82, 0);
    head.scale.set(1.05, 1.08, 0.92);
    g.add(head);

    // Subtle draped head-mantle / hair flow down the back of the head
    const mantle = new THREE.Mesh(new THREE.SphereGeometry(0.102, 16, 12, 0, Math.PI*2, 0, Math.PI*0.62), goldMat);
    mantle.position.set(0.095, 0.825, 0);
    mantle.rotation.z = 0.55;
    g.add(mantle);

    // Reverent arms angled forward & slightly downward over the mercy seat
    [-1, 1].forEach(side => {
      const armCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.05, 0.64, side * 0.14),
        new THREE.Vector3(0.15, 0.53, side * 0.13),
        new THREE.Vector3(0.22, 0.48, side * 0.05)
      ]);
      const arm = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 12, 0.032, 10, false), goldMat);
      g.add(arm);
    });

    // Sweeping sculpted feathered wings stretched high & arching forward over the mercy seat (Exodus 25:20)
    function makeWingShape(scaleX, scaleY){
      const s = new THREE.Shape();
      s.moveTo(0, 0);
      // Leading upper arch rising high and curving forward over the center of the mercy seat
      s.bezierCurveTo(-0.08*scaleX, 0.38*scaleY, 0.18*scaleX, 0.86*scaleY, 0.78*scaleX, 0.64*scaleY);
      // Graceful tapered wingtip
      s.bezierCurveTo(0.86*scaleX, 0.59*scaleY, 0.82*scaleX, 0.50*scaleY, 0.68*scaleX, 0.48*scaleY);
      // Scalloped feathered trailing edge returning to the shoulder
      s.bezierCurveTo(0.56*scaleX, 0.44*scaleY, 0.46*scaleX, 0.35*scaleY, 0.34*scaleX, 0.30*scaleY);
      s.bezierCurveTo(0.24*scaleX, 0.22*scaleY, 0.14*scaleX, 0.10*scaleY, 0, 0);
      return s;
    }

    const wingGeoMain = new THREE.ExtrudeGeometry(makeWingShape(1.0, 1.0), {
      depth: 0.028, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 3, curveSegments: 20
    });
    const wingGeoInner = new THREE.ExtrudeGeometry(makeWingShape(0.76, 0.72), {
      depth: 0.022, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2, curveSegments: 16
    });

    // Pair of wings (left & right shoulder) sweeping high and arching forward to overshadow the mercy seat
    [-1, 1].forEach(side => {
      const wg = new THREE.Group();
      wg.position.set(0.01, 0.62, side * 0.10);
      // Slight graceful outward splay so both wings read clearly in 3D
      wg.rotation.y = -side * 0.20;
      wg.rotation.x = side * 0.14;
      const wMain = new THREE.Mesh(wingGeoMain, goldBrightMat);
      wMain.position.z = -0.014;
      wg.add(wMain);
      const wSub = new THREE.Mesh(wingGeoInner, goldMat);
      wSub.position.set(0.02, -0.03, side * 0.018 - 0.011);
      wg.add(wSub);
      g.add(wg);
    });

    return g;
  }

  // Build the 3 covenant objects resting inside the Ark
  function buildInsideObjects(THREE, goldMat, goldBrightMat, woodMat){
    const g = new THREE.Group();

    // 1. Two Tables of Stone (Exodus 31:18; Deut 10:5)
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xc8bfa8, roughness: 0.78, metalness: 0.05 });
    const etchMat = new THREE.MeshStandardMaterial({ color: 0x7a6845, roughness: 0.6, metalness: 0.2 });
    const tabShape = new THREE.Shape();
    tabShape.moveTo(-0.16, 0); tabShape.lineTo(0.16, 0); tabShape.lineTo(0.16, 0.36);
    tabShape.absarc(0, 0.36, 0.16, 0, Math.PI, false);
    tabShape.lineTo(-0.16, 0);
    const tabGeo = new THREE.ExtrudeGeometry(tabShape, { depth: 0.055, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.008, bevelSegments: 2 });
    const tablets = new THREE.Group();
    [-0.19, 0.19].forEach((tx, idx) => {
      const tMesh = new THREE.Mesh(tabGeo, stoneMat);
      tMesh.position.set(tx, 0, -0.025);
      tMesh.rotation.y = idx === 0 ? 0.08 : -0.08;
      // Subtle horizontal inscribed commandment lines
      for(let r=0; r<5; r++){
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.012, 0.008), etchMat);
        bar.position.set(0, 0.10 + r*0.055, 0.064);
        tMesh.add(bar);
      }
      tablets.add(tMesh);
    });
    tablets.position.set(-0.56, 0.16, 0.02);
    tablets.rotation.x = -0.14;
    g.add(tablets);

    // 2. Golden Pot of Manna (Exodus 16:33; Hebrews 9:4)
    const potPts = [
      new THREE.Vector2(0.001, 0.00),
      new THREE.Vector2(0.11, 0.00),
      new THREE.Vector2(0.09, 0.04),
      new THREE.Vector2(0.17, 0.16),
      new THREE.Vector2(0.18, 0.28),
      new THREE.Vector2(0.11, 0.38),
      new THREE.Vector2(0.135, 0.43),
      new THREE.Vector2(0.10, 0.46),
      new THREE.Vector2(0.04, 0.51),
      new THREE.Vector2(0.001, 0.54)
    ];
    const pot = new THREE.Group();
    pot.add(new THREE.Mesh(new THREE.LatheGeometry(potPts, 24), goldBrightMat));
    [-1, 1].forEach(side => {
      const hCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side*0.12, 0.38, 0),
        new THREE.Vector3(side*0.23, 0.34, 0),
        new THREE.Vector3(side*0.22, 0.22, 0),
        new THREE.Vector3(side*0.16, 0.18, 0)
      ]);
      pot.add(new THREE.Mesh(new THREE.TubeGeometry(hCurve, 12, 0.016, 8, false), goldMat));
    });
    pot.position.set(0.06, 0.16, -0.02);
    g.add(pot);

    // 3. Aaron's Rod That Budded (Numbers 17:8; Hebrews 9:4)
    const rodGroup = new THREE.Group();
    const rodCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.24, 0.04, 0.18),
      new THREE.Vector3(0.00, 0.16, 0.02),
      new THREE.Vector3(0.24, 0.32, -0.14)
    ]);
    rodGroup.add(new THREE.Mesh(new THREE.TubeGeometry(rodCurve, 16, 0.024, 10, false), woodMat));
    const budMat = new THREE.MeshStandardMaterial({ color: 0xf4df9c, roughness: 0.45, metalness: 0.15 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x8da664, roughness: 0.55, metalness: 0.1 });
    [[0.08, 0.22, -0.02], [0.16, 0.29, -0.08], [0.23, 0.34, -0.14], [0.12, 0.25, -0.11]].forEach(([bx,by,bz], i) => {
      const bud = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 10), i%2 ? budMat : leafMat);
      bud.position.set(bx, by, bz);
      bud.scale.set(1.2, 0.9, 0.9);
      rodGroup.add(bud);
    });
    rodGroup.position.set(0.64, 0.18, 0.04);
    g.add(rodGroup);

    return g;
  }

  // Helper to build a hollow rectangular box (4 walls + floor)
  function buildHollowBox(THREE, L, H, W, wallT, floorT, mat){
    const g = new THREE.Group();
    const floor = new THREE.Mesh(new THREE.BoxGeometry(L, floorT, W), mat);
    floor.position.y = floorT / 2;
    g.add(floor);
    const front = new THREE.Mesh(new THREE.BoxGeometry(L, H, wallT), mat);
    front.position.set(0, H/2, W/2 - wallT/2);
    g.add(front);
    const back = new THREE.Mesh(new THREE.BoxGeometry(L, H, wallT), mat);
    back.position.set(0, H/2, -W/2 + wallT/2);
    g.add(back);
    const left = new THREE.Mesh(new THREE.BoxGeometry(wallT, H, W - wallT*2), mat);
    left.position.set(-L/2 + wallT/2, H/2, 0);
    g.add(left);
    const right = new THREE.Mesh(new THREE.BoxGeometry(wallT, H, W - wallT*2), mat);
    right.position.set(L/2 - wallT/2, H/2, 0);
    g.add(right);
    return g;
  }

  function mountArk3D(rootEl, opts){
    if(!rootEl || !window.THREE) return null;
    if(INSTANCES.has(rootEl)) return INSTANCES.get(rootEl);

    const THREE = window.THREE;
    const canvas = rootEl.querySelector('.hsx-ark-canvas');
    const stage = rootEl.querySelector('.hsx-ark-stage');
    const track = rootEl.querySelector('.hsx-ark-track');
    const sticky = rootEl.querySelector('.hsx-ark-sticky');
    if(!canvas || !stage) return null;

    let renderer;
    try{
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    }catch(e){
      return null;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    if(THREE.ACESFilmicToneMapping !== undefined){
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);

    // Theme-aware background & studio environment
    let curTheme = '';
    let envRT = null;
    function applyTheme(){
      const isDark = document.documentElement.dataset.theme === 'dark' ||
        (document.documentElement.dataset.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
      const key = isDark ? 'dark' : 'light';
      if(key === curTheme) return;
      curTheme = key;
      scene.background = new THREE.Color(isDark ? 0x12110e : 0xf4efe3);
      renderer.toneMappingExposure = isDark ? 1.14 : 0.94;
      if(envRT) envRT.dispose();
      envRT = makeStudioEnv(THREE, renderer, isDark);
      scene.environment = envRT.texture;
    }
    applyTheme();

    // Studio Lights
    const hemi = new THREE.HemisphereLight(0xfff5da, 0x2c1f10, 0.75);
    scene.add(hemi);
    const keyLight = new THREE.DirectionalLight(0xfff2cc, 2.2);
    keyLight.position.set(4.5, 7.5, 5.5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xd2dff4, 0.95);
    fillLight.position.set(-5.5, 3.5, 4.0);
    scene.add(fillLight);
    const rimLight = new THREE.DirectionalLight(0xf3b845, 1.55);
    rimLight.position.set(0.5, 4.5, -6.0);
    scene.add(rimLight);

    // Materials (one clone per layer so tapping a layer can highlight it cleanly!)
    const woodTex = makeWoodTexture(THREE);
    const beatenBump = makeBeatenBump(THREE);

    const makeGold = (hex, rough, bump) => new THREE.MeshStandardMaterial({
      color: hex, metalness: 0.88, roughness: rough,
      bumpMap: bump ? beatenBump : null, bumpScale: bump ? 0.008 : 0,
      emissive: 0x000000, emissiveIntensity: 0
    });

    const matCherub = makeGold(0xe6be5c, 0.24, true);
    const matCherubHi = makeGold(0xf2cf72, 0.20, true);
    const matMercy = makeGold(0xe2b852, 0.22, true);
    const matRings = makeGold(0xdcb046, 0.24, false);
    const matStaves = makeGold(0xd9ac44, 0.26, false);
    const matGoldShell = makeGold(0xd4a53d, 0.25, false);
    const matCrown = makeGold(0xefc862, 0.20, false);
    const matWood = new THREE.MeshStandardMaterial({
      map: woodTex, bumpMap: woodTex, bumpScale: 0.015,
      color: 0xb98b60, roughness: 0.78, metalness: 0.04,
      emissive: 0x000000, emissiveIntensity: 0
    });

    const arkRoot = new THREE.Group();
    scene.add(arkRoot);

    // Exact Exodus 25:10 proportions: 2.50 x 1.50 x 1.50 cubits
    // Layer 6 (idx 5): Shittim Wood Core (hollow 4 walls + floor)
    const woodGroup = buildHollowBox(THREE, 2.34, 1.36, 1.34, 0.09, 0.10, matWood);
    woodGroup.position.y = 0.05;
    arkRoot.add(woodGroup);

    // Layer 5 (idx 4): Pure Gold Overlay Within & Without + Crown Molding (Exod 25:11)
    const goldGroup = new THREE.Group();
    const outerShell = buildHollowBox(THREE, 2.50, 1.44, 1.50, 0.06, 0.06, matGoldShell);
    goldGroup.add(outerShell);
    // Decorative recessed panel frames on front & back faces
    [-1, 1].forEach(side => {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.96, 0.03), matCrown);
      frame.position.set(0, 0.72, side * 0.755);
      goldGroup.add(frame);
      const inset = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.78, 0.034), matGoldShell);
      inset.position.set(0, 0.72, side * 0.756);
      goldGroup.add(inset);
    });
    // Raised stepped crown molding (zer) around the entire upper perimeter (Exod 25:11)
    const addCrownRim = (yPos, h, out) => {
      const L = 2.50 + out*2, W = 1.50 + out*2, t = 0.09 + out*0.6;
      const f = new THREE.Mesh(new THREE.BoxGeometry(L, h, t), matCrown); f.position.set(0, yPos, W/2 - t/2); goldGroup.add(f);
      const b = new THREE.Mesh(new THREE.BoxGeometry(L, h, t), matCrown); b.position.set(0, yPos, -W/2 + t/2); goldGroup.add(b);
      const l = new THREE.Mesh(new THREE.BoxGeometry(t, h, W - t*2), matCrown); l.position.set(-L/2 + t/2, yPos, 0); goldGroup.add(l);
      const r = new THREE.Mesh(new THREE.BoxGeometry(t, h, W - t*2), matCrown); r.position.set(L/2 - t/2, yPos, 0); goldGroup.add(r);
    };
    addCrownRim(1.46, 0.07, 0.04);
    addCrownRim(1.53, 0.09, 0.075);
    arkRoot.add(goldGroup);

    // Layer 3 (idx 2): Four Cast Gold Rings at the Four Lower Corners / Feet (Exod 25:12)
    const ringsFront = new THREE.Group();
    const ringsBack = new THREE.Group();
    const ringGeo = new THREE.TorusGeometry(0.115, 0.032, 14, 28);
    const mountGeo = new THREE.BoxGeometry(0.11, 0.11, 0.10);
    [-1.04, 1.04].forEach(rx => {
      // Front side rings (+Z)
      const rf = new THREE.Mesh(ringGeo, matRings);
      rf.rotation.y = Math.PI / 2;
      rf.position.set(rx, 0.24, 0.84);
      ringsFront.add(rf);
      const mf = new THREE.Mesh(mountGeo, matRings);
      mf.position.set(rx, 0.24, 0.77);
      ringsFront.add(mf);
      // Back side rings (-Z)
      const rb = new THREE.Mesh(ringGeo, matRings);
      rb.rotation.y = Math.PI / 2;
      rb.position.set(rx, 0.24, -0.84);
      ringsBack.add(rb);
      const mb = new THREE.Mesh(mountGeo, matRings);
      mb.position.set(rx, 0.24, -0.77);
      ringsBack.add(mb);
    });
    arkRoot.add(ringsFront, ringsBack);

    // Layer 4 (idx 3): Two Long Staves Overlaid with Gold passing cleanly through the 4 rings (Exod 25:13-15)
    const staveFront = new THREE.Group();
    const staveBack = new THREE.Group();
    const poleGeo = new THREE.CylinderGeometry(0.052, 0.052, 4.70, 20);
    const capGeo = new THREE.SphereGeometry(0.064, 14, 12);
    [[staveFront, 0.84], [staveBack, -0.84]].forEach(([grp, zPos]) => {
      const pole = new THREE.Mesh(poleGeo, matStaves);
      pole.rotation.z = Math.PI / 2;
      pole.position.set(0, 0.24, zPos);
      grp.add(pole);
      [-2.35, 2.35].forEach(cx => {
        const cap = new THREE.Mesh(capGeo, matCrown);
        cap.position.set(cx, 0.24, zPos);
        grp.add(cap);
      });
    });
    arkRoot.add(staveFront, staveBack);

    // Inside Objects (Tables of Stone, Golden Pot of Manna, Aaron's Rod)
    const insideGroup = buildInsideObjects(THREE, matGoldShell, matCrown, matWood);
    arkRoot.add(insideGroup);

    // Layer 2 (idx 1): The Mercy Seat (kapporeth, pure gold lid 2.5 x 1.5 cubits, Exod 25:17)
    const mercyGroup = new THREE.Group();
    const lidMain = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.11, 1.48), matMercy);
    lidMain.position.y = 1.52;
    mercyGroup.add(lidMain);
    const lidTop = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.04, 1.38), matCherubHi);
    lidTop.position.y = 1.59;
    mercyGroup.add(lidTop);
    arkRoot.add(mercyGroup);

    // Layer 1 (idx 0): Two Sculpted Winged Cherubims of Beaten Gold (Exod 25:18-20)
    const cherubGroup = new THREE.Group();
    const chLeft = buildCherubim(THREE, matCherub, matCherubHi);
    chLeft.position.set(-0.84, 1.60, 0);
    cherubGroup.add(chLeft);

    const chRight = buildCherubim(THREE, matCherub, matCherubHi);
    chRight.position.set(0.84, 1.60, 0);
    chRight.rotation.y = Math.PI;
    cherubGroup.add(chRight);
    arkRoot.add(cherubGroup);

    // Subtle vertical architectural dashed alignment guides (fade in with explosion t)
    const guideMat = new THREE.LineDashedMaterial({
      color: 0xd4af37, dashSize: 0.10, gapSize: 0.09, transparent: true, opacity: 0
    });
    const guides = new THREE.Group();
    [[-1.25,-0.75],[1.25,-0.75],[1.25,0.75],[-1.25,0.75]].forEach(([gx,gz]) => {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(gx, -1.15, gz),
        new THREE.Vector3(gx, 3.45, gz)
      ]);
      const line = new THREE.Line(geo, guideMat);
      line.computeLineDistances();
      guides.add(line);
    });
    arkRoot.add(guides);

    // Map layer index -> materials to highlight when user taps a layer pill
    const layerMats = [
      [matCherub, matCherubHi], // 0: Cherubims
      [matMercy],               // 1: Mercy Seat
      [matRings],               // 2: Four Rings
      [matStaves],              // 3: Gold Staves
      [matGoldShell, matCrown], // 4: Pure Gold Overlay & Crown
      [matWood]                 // 5: Shittim Wood Frame
    ];

    let selectedLayer = opts && typeof opts.selectedLayer === 'number' ? opts.selectedLayer : 0;
    let targetT = 0;       // Starts at 0% (Full / Assembled)!
    let currentT = 0;
    let manualOverride = false;
    let userAzimuth = 0;
    let pulseClock = 0;

    function updateLayerHighlight(){
      layerMats.forEach((mats, idx) => {
        const on = idx === selectedLayer;
        mats.forEach(m => {
          m.emissive.setHex(on ? 0x6b4b08 : 0x000000);
          m.emissiveIntensity = on ? 0.32 : 0;
        });
      });
    }
    updateLayerHighlight();

    // Update UI controls to reflect explosion t (0..1)
    const pctBadge = rootEl.querySelector('.hsx-ark-badge-pct');
    const pctNum = rootEl.querySelector('.hsx-ark-pct');
    const rangeEl = rootEl.querySelector('.hsx-ark-range');
    const modeBtns = [...rootEl.querySelectorAll('[data-ark-mode]')];
    const lblFull = (opts && opts.lblFull) || 'Full';
    const lblExp = (opts && opts.lblExp) || 'Exploded';

    function syncUI(t){
      const pct = Math.round(clamp(t, 0, 1) * 100);
      if(pctNum) pctNum.textContent = pct + '%';
      if(rangeEl && document.activeElement !== rangeEl) rangeEl.value = String(pct);
      if(pctBadge){
        pctBadge.textContent = pct <= 3 ? ('0% · ' + lblFull) : pct >= 97 ? ('100% · ' + lblExp) : (pct + '%');
      }
      modeBtns.forEach(btn => {
        const m = +btn.dataset.arkMode;
        const active = (m === 0 && pct <= 5) || (m === 100 && pct >= 95);
        btn.setAttribute('aria-pressed', String(active));
      });
    }
    syncUI(0);

    // Apply explosion transforms for progress t (0 = Full/Assembled, 1 = Fully Exploded)
    function applyExplosion(t){
      const e = ease(clamp(t, 0, 1));
      // Layer 6: Shittim wood core drops cleanly below the gold shell
      woodGroup.position.y = 0.05 - 1.28 * e;
      // Layer 5: Gold overlay & crown lifts slightly so wood is clear below and objects clear above
      goldGroup.position.y = 0.14 * e;
      // Layer 3: Four corner rings slide cleanly outward along Z from the lower corners
      ringsFront.position.set(0, -0.18 * e, 0.48 * e);
      ringsBack.position.set(0, -0.18 * e, -0.48 * e);
      // Layer 4: Gold staves slide further outward along the ring axis
      staveFront.position.set(0, -0.44 * e, 0.94 * e);
      staveBack.position.set(0, -0.44 * e, -0.94 * e);
      // Inside 3 objects rise cleanly into unobstructed view between the open gold chest and the mercy seat
      insideGroup.position.y = 1.38 * e;
      // Layer 2: Mercy seat lifts cleanly above the 3 revealed covenant objects
      mercyGroup.position.y = 1.92 * e;
      // Layer 1: Cherubims lift slightly above the mercy seat so both parts are inspectable
      cherubGroup.position.y = 2.38 * e;
      // Dashed alignment guides fade in smoothly
      guideMat.opacity = e * 0.55;
      guides.visible = e > 0.02;
    }
    applyExplosion(0);

    // Resize canvas cleanly & compute sticky offset below Hive Scribe header
    function resize(){
      const hEl = document.querySelector('header.noselect');
      const hb = hEl ? Math.ceil(hEl.getBoundingClientRect().bottom) : 112;
      if(sticky) sticky.style.top = (hb + 6) + 'px';
      const w = stage.clientWidth || 340;
      const h = stage.clientHeight || 320;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();

    // Compute scroll-driven progress (0% when track reaches sticky top -> 100% at bottom of track)
    function readScrollProgress(){
      if(!track || !sticky) return targetT;
      const hEl = document.querySelector('header.noselect');
      const pinTop = (hEl ? hEl.getBoundingClientRect().bottom : 112) + 6;
      const rect = track.getBoundingClientRect();
      const maxScroll = Math.max(1, track.offsetHeight - sticky.offsetHeight);
      const scrolled = pinTop - rect.top;
      return clamp(scrolled / maxScroll, 0, 1);
    }

    let lastScrollY = window.scrollY;
    function onScroll(){
      if(Math.abs(window.scrollY - lastScrollY) > 2){
        manualOverride = false;
        lastScrollY = window.scrollY;
      }
      if(!manualOverride){
        targetT = readScrollProgress();
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize, { passive: true });

    // Horizontal pointer drag to orbit freely without trapping vertical page scroll
    let dragging = false, dragMode = null, startX = 0, startY = 0, startAz = 0;
    canvas.addEventListener('pointerdown', e => {
      dragging = true; dragMode = null;
      startX = e.clientX; startY = e.clientY; startAz = userAzimuth;
    });
    window.addEventListener('pointermove', e => {
      if(!dragging) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if(!dragMode && (Math.abs(dx) > 6 || Math.abs(dy) > 6)){
        dragMode = Math.abs(dx) >= Math.abs(dy) ? 'orbit' : 'scroll';
      }
      if(dragMode === 'orbit'){
        userAzimuth = startAz - dx * 0.011;
      }
    }, { passive: true });
    window.addEventListener('pointerup', () => { dragging = false; dragMode = null; }, { passive: true });

    // Theme observer so toggling Dark <-> Light updates WebGL backdrop & studio reflections live
    const themeObs = new MutationObserver(applyTheme);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // Animation loop (stops cleanly if element is detached from DOM)
    let rafId = 0;
    function frame(){
      if(!document.body.contains(rootEl)){
        destroy();
        return;
      }
      rafId = requestAnimationFrame(frame);
      if(!manualOverride) targetT = readScrollProgress();
      const diff = targetT - currentT;
      if(Math.abs(diff) > 0.001){
        currentT += diff * 0.18;
      } else {
        currentT = targetT;
      }
      applyExplosion(currentT);
      syncUI(currentT);

      // Gentle camera pull-back & tilt as the Ark explodes so all 6 layers + 3 objects fit cleanly
      const e = ease(currentT);
      const az = 0.54 + 0.18 * e + userAzimuth;
      const el = 0.33 + 0.11 * e;
      const rad = 7.05 + 5.20 * e;
      const lookY = 1.24 + 0.68 * e;
      camera.position.set(
        Math.sin(az) * Math.cos(el) * rad,
        lookY + Math.sin(el) * rad,
        Math.cos(az) * Math.cos(el) * rad
      );
      camera.lookAt(0, lookY, 0);

      // Subtle warm pulse on selected layer
      pulseClock += 0.04;
      const selMats = layerMats[selectedLayer];
      if(selMats){
        const intensity = 0.24 + 0.12 * Math.sin(pulseClock);
        selMats.forEach(m => { m.emissiveIntensity = intensity; });
      }

      renderer.render(scene, camera);
    }
    rafId = requestAnimationFrame(frame);

    function destroy(){
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      themeObs.disconnect();
      if(envRT) envRT.dispose();
      woodTex.dispose();
      beatenBump.dispose();
      renderer.dispose();
      INSTANCES.delete(rootEl);
    }

    const api = {
      setExplode(pct, snapAndScroll){
        const t = clamp((+pct || 0) / 100, 0, 1);
        manualOverride = true;
        targetT = t;
        currentT = t;
        applyExplosion(t);
        syncUI(t);
        if(snapAndScroll && track && sticky){
          const hEl = document.querySelector('header.noselect');
          const pinTop = (hEl ? hEl.getBoundingClientRect().bottom : 112) + 6;
          const trackTop = track.getBoundingClientRect().top + window.scrollY;
          const maxScroll = Math.max(1, track.offsetHeight - sticky.offsetHeight);
          const wantY = trackTop - pinTop + t * maxScroll;
          window.scrollTo({ top: Math.max(0, wantY), behavior: 'smooth' });
        }
      },
      setLayer(idx){
        selectedLayer = clamp(+idx || 0, 0, layerMats.length - 1);
        updateLayerHighlight();
      },
      destroy
    };
    INSTANCES.set(rootEl, api);
    return api;
  }

  window.HS_ARK3D = { mount: mountArk3D, get: el => INSTANCES.get(el) };
})();

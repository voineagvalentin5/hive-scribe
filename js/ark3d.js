// Hive Scribe r44: Museum-Grade Ultra-Realistic Three.js 3D Ark of the Covenant (Exodus 25:10-22; 37:1-9)
// Starts 0% Full (Assembled) and smoothly explodes to 100% as you scroll down.
(function(){
  const INSTANCES = new WeakMap();

  function ease(t){ return t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t + 2, 2)/2; }
  function clamp(v,a,b){ return v < a ? a : v > b ? b : v; }

  // Deterministic pseudo-noise for procedural PBR textures
  function hash2(x, y){
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  }
  function valueNoise(x, y){
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash2(xi, yi), b = hash2(xi + 1, yi);
    const c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
  }
  function fbm(x, y, oct){
    let val = 0, amp = 0.5, freq = 1;
    for(let i = 0; i < oct; i++){
      val += amp * valueNoise(x * freq, y * freq);
      freq *= 2.02; amp *= 0.5;
    }
    return val;
  }

  // Build tangent-space NormalMap + RoughnessMap from a 2D height field via Sobel filter
  function buildPBRFromHeight(THREE, size, heightArr, normalStrength, roughMin, roughMax, repeatX, repeatY){
    const nData = new Uint8Array(size * size * 4);
    const rData = new Uint8Array(size * size * 4);
    const idx = (x, y) => ((y + size) % size) * size + ((x + size) % size);
    for(let y = 0; y < size; y++){
      for(let x = 0; x < size; x++){
        const tl = heightArr[idx(x-1,y-1)], t = heightArr[idx(x,y-1)], tr = heightArr[idx(x+1,y-1)];
        const l  = heightArr[idx(x-1,y)],   c = heightArr[idx(x,y)],   r  = heightArr[idx(x+1,y)];
        const bl = heightArr[idx(x-1,y+1)], b = heightArr[idx(x,y+1)], br = heightArr[idx(x+1,y+1)];
        const dx = ((tr + 2*r + br) - (tl + 2*l + bl)) * normalStrength;
        const dy = ((bl + 2*b + br) - (tl + 2*t + tr)) * normalStrength;
        const dz = 1.0;
        const len = Math.sqrt(dx*dx + dy*dy + dz*dz) || 1;
        const p = (y * size + x) * 4;
        nData[p]   = Math.round(((-dx / len) * 0.5 + 0.5) * 255);
        nData[p+1] = Math.round(((-dy / len) * 0.5 + 0.5) * 255);
        nData[p+2] = Math.round(((dz  / len) * 0.5 + 0.5) * 255);
        nData[p+3] = 255;
        const rv = Math.round(clamp(roughMin + (1 - c) * (roughMax - roughMin), 0, 1) * 255);
        rData[p] = rData[p+1] = rData[p+2] = rv; rData[p+3] = 255;
      }
    }
    const normalMap = new THREE.DataTexture(nData, size, size, THREE.RGBAFormat);
    normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping;
    normalMap.repeat.set(repeatX, repeatY);
    normalMap.needsUpdate = true;

    const roughMap = new THREE.DataTexture(rData, size, size, THREE.RGBAFormat);
    roughMap.wrapS = roughMap.wrapT = THREE.RepeatWrapping;
    roughMap.repeat.set(repeatX, repeatY);
    roughMap.needsUpdate = true;
    return { normalMap, roughMap };
  }

  // 256x256 Hand-Beaten Gold PBR Maps (miqshah hammered dimples + fine burnish)
  function makeBeatenGoldMaps(THREE){
    const S = 256;
    const h = new Float32Array(S * S);
    for(let y = 0; y < S; y++){
      for(let x = 0; x < S; x++){
        const u = x / S, v = y / S;
        // Soft hammered dimples + micro-burnish grain
        const dimple = fbm(u * 14, v * 14, 3);
        const micro = fbm(u * 48, v * 48, 2) * 0.25;
        h[y * S + x] = clamp(dimple * 0.78 + micro, 0, 1);
      }
    }
    return buildPBRFromHeight(THREE, S, h, 1.35, 0.14, 0.30, 3, 3);
  }

  // 256x256 Embossed Gold Panel Frieze Normal + Roughness (geometric & pomegranate border relief)
  function makeGoldPanelMaps(THREE){
    const S = 256;
    const h = new Float32Array(S * S);
    for(let y = 0; y < S; y++){
      for(let x = 0; x < S; x++){
        const u = x / S, v = y / S;
        const dx = Math.min(u, 1 - u), dy = Math.min(v, 1 - v);
        const edge = Math.min(dx, dy);
        let val = 0.50 + (fbm(u * 20, v * 20, 2) - 0.5) * 0.08;
        // Subtle raised double border & repeating bead frieze along perimeter
        if(edge > 0.045 && edge < 0.075) val += 0.28;
        if(edge > 0.095 && edge < 0.145){
          const along = (dx < dy ? v : u) * 28;
          const bead = Math.pow(Math.max(0, Math.cos((along - Math.floor(along) - 0.5) * Math.PI * 2)), 1.6);
          val += 0.26 * bead;
        }
        if(edge > 0.165 && edge < 0.185) val += 0.20;
        h[y * S + x] = clamp(val, 0, 1);
      }
    }
    return buildPBRFromHeight(THREE, S, h, 2.2, 0.14, 0.32, 1, 1);
  }

  // 256x256 Shittim (Acacia) Multi-Plank Heartwood PBR Suite (Albedo + Normal + Roughness)
  function makeAcaciaWoodMaps(THREE){
    const S = 256;
    const h = new Float32Array(S * S);
    const c = document.createElement('canvas'); c.width = S; c.height = S;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(S, S);
    const planks = 4;
    for(let y = 0; y < S; y++){
      const v = y / S;
      const plankIdx = Math.floor(v * planks);
      const pv = (v * planks) - plankIdx;
      // V-groove seam between joined acacia boards
      const seam = Math.min(pv, 1 - pv);
      const seamDip = seam < 0.045 ? (1 - seam / 0.045) : 0;
      const plankTone = (plankIdx % 2 === 0 ? 1.0 : 0.90) + (hash2(plankIdx, 7) - 0.5) * 0.10;
      for(let x = 0; x < S; x++){
        const u = x / S;
        const warp = fbm(u * 4.5 + plankIdx * 3.1, v * 10, 3) * 0.14;
        const rings = Math.sin((v * 34 + warp * 18) * Math.PI);
        const grain = (rings * 0.5 + 0.5) * 0.65 + fbm(u * 26, v * 6, 2) * 0.35;
        const height = clamp(grain * (1 - seamDip * 0.85), 0, 1);
        h[y * S + x] = height;
        // Rich dark reddish-brown Sinai acacia heartwood
        const tone = (0.58 + grain * 0.42) * plankTone * (1 - seamDip * 0.65);
        const p = (y * S + x) * 4;
        img.data[p]   = clamp(Math.round(118 * tone), 22, 165);
        img.data[p+1] = clamp(Math.round(68  * tone), 14, 108);
        img.data[p+2] = clamp(Math.round(36  * tone), 8,  64);
        img.data[p+3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const map = new THREE.CanvasTexture(c);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(1.5, 1.0);
    if(THREE.SRGBColorSpace) map.colorSpace = THREE.SRGBColorSpace;
    const pbr = buildPBRFromHeight(THREE, S, h, 2.6, 0.58, 0.88, 1.5, 1.0);
    return { map, normalMap: pbr.normalMap, roughMap: pbr.roughMap };
  }

  // 128x128 Carved Limestone Tablet PBR Maps with incised paleo-Hebrew-inspired script rows
  function makeLimestoneMaps(THREE){
    const S = 128;
    const h = new Float32Array(S * S);
    const c = document.createElement('canvas'); c.width = S; c.height = S;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(S, S);
    for(let y = 0; y < S; y++){
      const v = y / S;
      for(let x = 0; x < S; x++){
        const u = x / S;
        let val = 0.72 + (fbm(u * 16, v * 16, 3) - 0.5) * 0.24;
        // 5 carved commandment rows inside margins
        if(u > 0.16 && u < 0.84 && v > 0.22 && v < 0.86){
          const row = ((v - 0.22) / 0.64) * 5;
          const rf = row - Math.floor(row);
          if(rf > 0.35 && rf < 0.62){
            const glyph = valueNoise(u * 42, Math.floor(row) * 7.3);
            if(glyph > 0.32) val -= 0.42;
          }
        }
        h[y * S + x] = clamp(val, 0, 1);
        const shade = 188 + (val - 0.5) * 65;
        const p = (y * S + x) * 4;
        img.data[p]   = clamp(Math.round(shade * 1.04), 90, 232);
        img.data[p+1] = clamp(Math.round(shade * 0.99), 85, 222);
        img.data[p+2] = clamp(Math.round(shade * 0.86), 72, 200);
        img.data[p+3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const map = new THREE.CanvasTexture(c);
    if(THREE.SRGBColorSpace) map.colorSpace = THREE.SRGBColorSpace;
    const pbr = buildPBRFromHeight(THREE, S, h, 2.4, 0.72, 0.94, 1, 1);
    return { map, normalMap: pbr.normalMap, roughMap: pbr.roughMap };
  }

  // High-contrast 6-softbox museum HDR studio environment for authentic metallic gold reflections
  function makeMuseumStudioEnv(THREE, renderer, isDark){
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = new THREE.Scene();
    // Dark negative-fill walls create rich burnished bronze-gold reflections next to bright highlights
    env.background = new THREE.Color(isDark ? 0x0c0a08 : 0x2a241c);
    const addBox = (color, pos, scale) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(scale[0], scale[1]),
        new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
      );
      m.position.set(pos[0], pos[1], pos[2]);
      m.lookAt(0, 0, 0);
      env.add(m);
    };
    // 1. Wide warm overhead museum softbox strip
    addBox(0xfff7e2, [0, 9, 1.5], [11, 5.5]);
    // 2. Bright golden-white front-right key strip
    addBox(0xffe7aa, [8, 5, 6], [6.5, 7.5]);
    // 3. Crisp cool-white left specular catchlight strip (gives museum metal depth)
    addBox(0xdde8f8, [-9, 4, 5], [5.5, 6.5]);
    // 4. Warm amber rear-rim strip (edges the cherubim feathers & crown in liquid gold)
    addBox(0xffbe4a, [0, 4.5, -9], [12, 4.5]);
    // 5. Lower warm golden bounce strip
    addBox(isDark ? 0x6b4818 : 0xc9a86a, [0, -7, 2], [14, 10]);
    // 6. Focused overhead specular glint
    addBox(0xffffff, [3.5, 8.5, -2.5], [2.4, 2.4]);

    const rt = pmrem.fromScene(env, 0.035);
    pmrem.dispose();
    return rt;
  }

  // Sculpted draped kneeling robe with real sinusoidal vertical cloth folds (custom BufferGeometry)
  function buildDrapedRobeGeo(THREE){
    const segU = 48, segV = 22;
    const positions = [];
    const uvs = [];
    const indices = [];
    // Profile radii from base (v=0) to upper waist/chest (v=1)
    const profile = [
      [0.00, 0.255], [0.04, 0.252], [0.10, 0.238], [0.18, 0.212],
      [0.28, 0.182], [0.38, 0.155], [0.46, 0.132], [0.52, 0.145], // waist sash swell
      [0.58, 0.134], [0.68, 0.138], [0.80, 0.146], [0.92, 0.128], [1.00, 0.095]
    ];
    function sampleProfile(v){
      for(let i = 0; i < profile.length - 1; i++){
        const [v0, r0] = profile[i], [v1, r1] = profile[i+1];
        if(v >= v0 && v <= v1){
          const k = (v - v0) / (v1 - v0);
          return r0 + (r1 - r0) * k;
        }
      }
      return 0.12;
    }
    const H = 0.62;
    for(let iv = 0; iv <= segV; iv++){
      const v = iv / segV;
      const y = v * H;
      const baseR = sampleProfile(v);
      // Deeper garment folds toward the lower hem, gathered smoothly at the waist
      const foldAmp = (0.016 * (1 - v * 0.65)) * (v > 0.45 && v < 0.56 ? 0.35 : 1.0);
      // Slight kneeling forward lean along +X
      const leanX = Math.pow(v, 1.5) * 0.055;
      for(let iu = 0; iu <= segU; iu++){
        const u = iu / segU;
        const th = u * Math.PI * 2;
        const pleats = Math.sin(th * 9 + v * 1.8) * 0.65 + Math.sin(th * 15 - v * 1.2) * 0.35;
        const r = baseR + foldAmp * pleats;
        // Slight oval cross-section (wider across Z shoulders/knees, slightly shallower in X)
        const sx = 1.02 - v * 0.12;
        const sz = 0.86 + v * 0.24;
        positions.push(leanX + Math.cos(th) * r * sx, y, Math.sin(th) * r * sz);
        uvs.push(u * 2, v * 2);
      }
    }
    const stride = segU + 1;
    for(let iv = 0; iv < segV; iv++){
      for(let iu = 0; iu < segU; iu++){
        const a = iv * stride + iu;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  // Build one individual sculpted 3D beveled feather blade geometry (tapered vane + central shaft ridge)
  function buildFeatherBladeGeo(THREE){
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.bezierCurveTo(0.025, 0.22, 0.042, 0.64, 0.016, 0.94);
    s.bezierCurveTo(0.008, 1.00, -0.008, 1.00, -0.016, 0.94);
    s.bezierCurveTo(-0.040, 0.64, -0.024, 0.22, 0, 0);
    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.010, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.005, bevelSegments: 2, curveSegments: 10
    });
    // Subtle graceful longitudinal camber curve along each feather
    const pos = geo.attributes.position;
    for(let i = 0; i < pos.count; i++){
      const y = pos.getY(i), z = pos.getZ(i);
      pos.setZ(i, z - y * y * 0.09);
    }
    geo.computeVertexNormals();
    return geo;
  }

  // Build one sculpted multi-tiered feathered wing (wing-bone arch + 36 individual 3D feather blades!)
  function buildFeatheredWing(THREE, featherGeo, goldMat, goldBrightMat, side){
    const wg = new THREE.Group();
    // Graceful 3D leading-edge wing arch sweeping upward behind the shoulder and arching forward over the mercy seat
    const archCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.00, 0.00, 0.00),
      new THREE.Vector3(-0.08, 0.24, side * 0.08),
      new THREE.Vector3(0.06, 0.56, side * 0.14),
      new THREE.Vector3(0.36, 0.72, side * 0.11),
      new THREE.Vector3(0.68, 0.68, side * 0.05),
      new THREE.Vector3(0.84, 0.58, side * 0.01)
    ]);
    const archMesh = new THREE.Mesh(new THREE.TubeGeometry(archCurve, 24, 0.024, 10, false), goldBrightMat);
    archMesh.castShadow = true;
    wg.add(archMesh);

    // Helper to place a tier of individual overlapping feathers along the wing arch
    function addFeatherTier(count, tStart, tEnd, lenMin, lenMax, widthScale, fanAngleStart, fanAngleEnd, zOff, mat){
      for(let i = 0; i < count; i++){
        const f = i / Math.max(1, count - 1);
        const t = tStart + (tEnd - tStart) * f;
        const pt = archCurve.getPoint(t);
        const len = lenMin + (lenMax - lenMin) * Math.sin(f * Math.PI * 0.72 + 0.25);
        const blade = new THREE.Mesh(featherGeo, mat);
        blade.position.set(pt.x, pt.y, pt.z + side * zOff);
        // Fan angle sweeps smoothly from downward-back near shoulder to gracefully horizontal-forward at wingtip
        const angleZ = fanAngleStart + (fanAngleEnd - fanAngleStart) * f;
        blade.rotation.z = angleZ;
        blade.rotation.y = -side * (0.14 + 0.18 * (1 - f));
        blade.rotation.x = side * (0.10 + 0.06 * f);
        blade.scale.set(widthScale, len, 1.0);
        blade.castShadow = true;
        wg.add(blade);
      }
    }

    // Tier 1: 14 long sweeping Primary Flight Feathers (outer silhouette)
    addFeatherTier(14, 0.18, 0.98, 0.30, 0.52, 1.15, -2.55, -1.68, 0.00, goldBrightMat);
    // Tier 2: 12 medium Secondary Feathers shingled neatly over the inner arch
    addFeatherTier(12, 0.12, 0.86, 0.22, 0.36, 1.10, -2.65, -1.85, 0.018, goldMat);
    // Tier 3: 10 smaller Covert Feathers along the shoulder ridge
    addFeatherTier(10, 0.05, 0.68, 0.14, 0.23, 1.05, -2.75, -2.05, 0.032, goldBrightMat);

    return wg;
  }

  // Build one ultra-realistic sculpted kneeling cherubim of beaten gold (Exodus 25:18-20)
  function buildUltraCherubim(THREE, robeGeo, featherGeo, goldMat, goldBrightMat){
    const g = new THREE.Group();

    // Integral fluted oval base plinth fused to the mercy seat (Exodus 25:19)
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.29, 0.045, 32), goldMat);
    plinth.position.y = 0.022;
    plinth.scale.set(1.06, 1.0, 0.88);
    plinth.castShadow = true; plinth.receiveShadow = true;
    g.add(plinth);

    // Draped kneeling robe with real cloth folds
    const robe = new THREE.Mesh(robeGeo, goldMat);
    robe.position.y = 0.038;
    robe.castShadow = true; robe.receiveShadow = true;
    g.add(robe);

    // Sculpted waist sash / girdle ring
    const sash = new THREE.Mesh(new THREE.TorusGeometry(0.142, 0.022, 12, 28), goldBrightMat);
    sash.rotation.x = Math.PI / 2;
    sash.position.set(0.022, 0.355, 0);
    sash.scale.set(0.95, 0.96, 1.0);
    g.add(sash);

    // Draped shoulder mantle & collarbone
    const mantle = new THREE.Mesh(new THREE.SphereGeometry(0.155, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.58), goldBrightMat);
    mantle.position.set(0.055, 0.625, 0);
    mantle.scale.set(0.84, 0.80, 1.24);
    mantle.castShadow = true;
    g.add(mantle);

    // Graceful neck & classical bowed head looking downward toward the mercy seat (Exodus 25:20)
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.056, 0.09, 16), goldMat);
    neck.position.set(0.088, 0.72, 0);
    neck.rotation.z = -0.40;
    g.add(neck);

    const headGroup = new THREE.Group();
    headGroup.position.set(0.132, 0.805, 0);
    headGroup.rotation.z = -0.34; // Bowed downward toward the center of the mercy seat

    // Sculpted ovoid cranium
    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.088, 22, 18), goldBrightMat);
    cranium.scale.set(1.04, 1.14, 0.90);
    cranium.castShadow = true;
    headGroup.add(cranium);

    // Subtle brow ridge & nose bridge for authentic sculptural face silhouette
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.045, 8), goldBrightMat);
    nose.position.set(0.086, -0.008, 0);
    nose.rotation.z = -Math.PI / 2 + 0.25;
    headGroup.add(nose);

    const chin = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), goldBrightMat);
    chin.position.set(0.055, -0.068, 0);
    chin.scale.set(1.0, 0.8, 0.85);
    headGroup.add(chin);

    // Swept shoulder-length ancient Near Eastern coiffure / head-mantle
    const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.096, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), goldMat);
    hairCrown.position.set(-0.012, 0.012, 0);
    hairCrown.rotation.z = 0.68;
    hairCrown.scale.set(1.08, 1.06, 0.98);
    headGroup.add(hairCrown);

    g.add(headGroup);

    // Reverent sculpted upper arms, forearms & hands extended gently toward the mercy seat
    [-1, 1].forEach(side => {
      const armCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.05, 0.64, side * 0.145),
        new THREE.Vector3(0.14, 0.54, side * 0.155),
        new THREE.Vector3(0.23, 0.48, side * 0.085),
        new THREE.Vector3(0.27, 0.46, side * 0.032)
      ]);
      const arm = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 16, 0.028, 10, false), goldMat);
      arm.castShadow = true;
      g.add(arm);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 10), goldBrightMat);
      hand.position.set(0.275, 0.46, side * 0.030);
      hand.scale.set(1.3, 0.75, 0.9);
      g.add(hand);
    });

    // Pair of individually feathered 3D wings arching high & forward to overshadow the mercy seat
    [-1, 1].forEach(side => {
      const wing = buildFeatheredWing(THREE, featherGeo, goldMat, goldBrightMat, side);
      wing.position.set(0.01, 0.62, side * 0.085);
      wing.rotation.y = -side * 0.16;
      wing.rotation.x = side * 0.08;
      g.add(wing);
    });

    return g;
  }

  // Helper: hollow rectangular box with mitered walls & floor
  function buildHollowBox(THREE, L, H, W, wallT, floorT, mat, castShad){
    const g = new THREE.Group();
    const mk = (geo, x, y, z) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      if(castShad){ m.castShadow = true; m.receiveShadow = true; }
      g.add(m);
      return m;
    };
    mk(new THREE.BoxGeometry(L, floorT, W), 0, floorT / 2, 0);
    mk(new THREE.BoxGeometry(L, H, wallT), 0, H / 2, W / 2 - wallT / 2);
    mk(new THREE.BoxGeometry(L, H, wallT), 0, H / 2, -W / 2 + wallT / 2);
    mk(new THREE.BoxGeometry(wallT, H, W - wallT * 2), -L / 2 + wallT / 2, H / 2, 0);
    mk(new THREE.BoxGeometry(wallT, H, W - wallT * 2), L / 2 - wallT / 2, H / 2, 0);
    return g;
  }

  // Helper: stepped architectural perimeter molding ring (for classical crown zer & base plinth)
  function addPerimeterTier(THREE, parent, L, W, yPos, h, thick, mat){
    const mk = (w, hh, d, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), mat);
      m.position.set(x, y, z);
      m.castShadow = true; m.receiveShadow = true;
      parent.add(m);
    };
    mk(L, h, thick, 0, yPos, W / 2 - thick / 2);
    mk(L, h, thick, 0, yPos, -W / 2 + thick / 2);
    mk(thick, h, W - thick * 2, -L / 2 + thick / 2, yPos, 0);
    mk(thick, h, W - thick * 2, L / 2 - thick / 2, yPos, 0);
  }

  // Build ultra-detailed interior covenant objects (Tablets, Fluted Pot of Manna, Blossoming Almond Rod)
  function buildUltraInsideObjects(THREE, goldMat, goldBrightMat, woodMat, stoneMaps){
    const g = new THREE.Group();

    // 1. Two Carved Stone Tablets with beveled chiseled edges & incised rows (Exod 31:18; Deut 10:5)
    const stoneMat = new THREE.MeshStandardMaterial({
      map: stoneMaps.map, normalMap: stoneMaps.normalMap, normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: stoneMaps.roughMap, roughness: 0.86, metalness: 0.04
    });
    const tabShape = new THREE.Shape();
    tabShape.moveTo(-0.165, 0); tabShape.lineTo(0.165, 0); tabShape.lineTo(0.165, 0.37);
    tabShape.absarc(0, 0.37, 0.165, 0, Math.PI, false);
    tabShape.lineTo(-0.165, 0);
    const tabGeo = new THREE.ExtrudeGeometry(tabShape, {
      depth: 0.056, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.012, bevelSegments: 3, curveSegments: 20
    });
    // Normalize UVs on extruded tablet face so the carved script rows map neatly
    const pos = tabGeo.attributes.position, uv = tabGeo.attributes.uv;
    for(let i = 0; i < pos.count; i++){
      uv.setXY(i, (pos.getX(i) + 0.175) / 0.35, pos.getY(i) / 0.55);
    }
    const tablets = new THREE.Group();
    [-0.195, 0.195].forEach((tx, idx) => {
      const m = new THREE.Mesh(tabGeo, stoneMat);
      m.position.set(tx, 0, -0.028);
      m.rotation.y = idx === 0 ? 0.10 : -0.10;
      m.castShadow = true; m.receiveShadow = true;
      tablets.add(m);
    });
    tablets.position.set(-0.56, 0.15, 0.02);
    tablets.rotation.x = -0.12;
    g.add(tablets);

    // 2. High-Segment Fluted Golden Pot of Manna (Omer Amphora with S-handles & finial lid)
    const potPts = [
      new THREE.Vector2(0.001, 0.00), new THREE.Vector2(0.125, 0.00), new THREE.Vector2(0.118, 0.028),
      new THREE.Vector2(0.082, 0.055), new THREE.Vector2(0.092, 0.095), new THREE.Vector2(0.168, 0.18),
      new THREE.Vector2(0.192, 0.27), new THREE.Vector2(0.175, 0.34), new THREE.Vector2(0.102, 0.39),
      new THREE.Vector2(0.115, 0.415), new THREE.Vector2(0.142, 0.45), new THREE.Vector2(0.120, 0.47),
      new THREE.Vector2(0.085, 0.50), new THREE.Vector2(0.032, 0.535), new THREE.Vector2(0.036, 0.56),
      new THREE.Vector2(0.001, 0.585)
    ];
    const pot = new THREE.Group();
    const potBody = new THREE.Mesh(new THREE.LatheGeometry(potPts, 36), goldBrightMat);
    potBody.castShadow = true; potBody.receiveShadow = true;
    pot.add(potBody);
    // Beaded neck collar ring
    const neckRing = new THREE.Mesh(new THREE.TorusGeometry(0.106, 0.014, 10, 28), goldMat);
    neckRing.rotation.x = Math.PI / 2;
    neckRing.position.y = 0.395;
    pot.add(neckRing);
    // Twin graceful S-curved amphora handles
    [-1, 1].forEach(side => {
      const hc = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.125, 0.435, 0),
        new THREE.Vector3(side * 0.225, 0.42, 0),
        new THREE.Vector3(side * 0.245, 0.30, 0),
        new THREE.Vector3(side * 0.182, 0.21, 0)
      ]);
      const hm = new THREE.Mesh(new THREE.TubeGeometry(hc, 18, 0.015, 10, false), goldMat);
      hm.castShadow = true;
      pot.add(hm);
    });
    pot.position.set(0.06, 0.15, -0.02);
    g.add(pot);

    // 3. Naturalistic Aaron's Rod That Budded (gnarled almond branch, side twigs, 5-petal blossoms, leaves & almond pods)
    const rodGroup = new THREE.Group();
    const mainBranch = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.28, 0.03, 0.20),
      new THREE.Vector3(-0.08, 0.11, 0.09),
      new THREE.Vector3(0.10, 0.21, -0.03),
      new THREE.Vector3(0.28, 0.34, -0.15)
    ]);
    const mainMesh = new THREE.Mesh(new THREE.TubeGeometry(mainBranch, 20, 0.022, 10, false), woodMat);
    mainMesh.castShadow = true;
    rodGroup.add(mainMesh);

    const twig1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.02, 0.16, 0.03),
      new THREE.Vector3(0.10, 0.27, 0.09),
      new THREE.Vector3(0.16, 0.33, 0.11)
    ]);
    rodGroup.add(new THREE.Mesh(new THREE.TubeGeometry(twig1, 10, 0.011, 8, false), woodMat));

    const twig2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.14, 0.24, -0.06),
      new THREE.Vector3(0.24, 0.26, -0.18)
    ]);
    rodGroup.add(new THREE.Mesh(new THREE.TubeGeometry(twig2, 8, 0.010, 8, false), woodMat));

    const petalMat = new THREE.MeshStandardMaterial({ color: 0xf7e7e0, roughness: 0.42, metalness: 0.05 });
    const stamenMat = new THREE.MeshStandardMaterial({ color: 0xe6b640, roughness: 0.35, metalness: 0.5 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x6f8e4e, roughness: 0.52, metalness: 0.05 });
    const almondMat = new THREE.MeshStandardMaterial({ color: 0xc2935a, roughness: 0.62, metalness: 0.08 });

    // Sculpted 5-petal almond blossoms
    function addBlossom(bx, by, bz, scale){
      const bg = new THREE.Group();
      bg.position.set(bx, by, bz);
      bg.scale.setScalar(scale);
      for(let k = 0; k < 5; k++){
        const a = (k / 5) * Math.PI * 2;
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), petalMat);
        p.position.set(Math.cos(a) * 0.024, 0.008, Math.sin(a) * 0.024);
        p.scale.set(1.15, 0.45, 0.85);
        p.rotation.y = -a;
        bg.add(p);
      }
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), stamenMat);
      center.position.y = 0.012;
      bg.add(center);
      rodGroup.add(bg);
    }
    addBlossom(0.16, 0.34, 0.11, 1.05);
    addBlossom(0.28, 0.35, -0.15, 1.15);
    addBlossom(0.08, 0.24, 0.06, 0.85);

    // Pointed green almond leaves
    [[0.04, 0.20, 0.05, 0.4], [0.20, 0.30, -0.09, -0.6], [0.24, 0.27, -0.18, 0.9]].forEach(([lx, ly, lz, ry]) => {
      const lf = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), leafMat);
      lf.position.set(lx, ly, lz);
      lf.scale.set(1.8, 0.28, 0.65);
      lf.rotation.set(0.3, ry, 0.4);
      rodGroup.add(lf);
    });

    // Two plump sculpted almonds
    [[0.19, 0.24, -0.12], [0.12, 0.29, 0.09]].forEach(([ax, ay, az]) => {
      const alm = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 10), almondMat);
      alm.position.set(ax, ay, az);
      alm.scale.set(1.45, 0.92, 0.85);
      rodGroup.add(alm);
    });

    rodGroup.position.set(0.62, 0.18, 0.04);
    g.add(rodGroup);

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
    if(THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
    if(THREE.ACESFilmicToneMapping !== undefined){
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
    }
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);

    // Theme-aware backdrop & 6-softbox museum HDR studio environment
    let curTheme = '';
    let envRT = null;
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.36 });
    function applyTheme(){
      const isDark = document.documentElement.dataset.theme === 'dark' ||
        (document.documentElement.dataset.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
      const key = isDark ? 'dark' : 'light';
      if(key === curTheme) return;
      curTheme = key;
      scene.background = new THREE.Color(isDark ? 0x100e0b : 0xf2ece0);
      renderer.toneMappingExposure = isDark ? 1.16 : 0.98;
      shadowMat.opacity = isDark ? 0.42 : 0.22;
      if(envRT) envRT.dispose();
      envRT = makeMuseumStudioEnv(THREE, renderer, isDark);
      scene.environment = envRT.texture;
    }
    applyTheme();

    // Museum Three-Point + Shadow-Casting Key Light
    const hemi = new THREE.HemisphereLight(0xfff4d8, 0x261a0c, 0.65);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff3d4, 2.35);
    keyLight.position.set(4.8, 8.2, 5.6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 22;
    const d = 4.2;
    keyLight.shadow.camera.left = -d; keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;   keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.025;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xcfe0f8, 0.85);
    fillLight.position.set(-5.8, 3.8, 4.2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffbe48, 1.75);
    rimLight.position.set(0.4, 5.0, -6.5);
    scene.add(rimLight);

    // Subtle grounding shadow catcher beneath the Ark
    const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.01;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // Generate Procedural PBR Texture Suites
    const beatenMaps = makeBeatenGoldMaps(THREE);
    const panelMaps = makeGoldPanelMaps(THREE);
    const woodMaps = makeAcaciaWoodMaps(THREE);
    const stoneMaps = makeLimestoneMaps(THREE);

    const makeGoldMat = (hex, rough, maps, normScale) => new THREE.MeshStandardMaterial({
      color: hex, metalness: 0.93, roughness: rough,
      normalMap: maps ? maps.normalMap : null,
      normalScale: maps ? new THREE.Vector2(normScale, normScale) : new THREE.Vector2(0, 0),
      roughnessMap: maps ? maps.roughMap : null,
      emissive: 0x000000, emissiveIntensity: 0
    });

    const matCherub = makeGoldMat(0xe5bc54, 0.24, beatenMaps, 0.28);
    const matCherubHi = makeGoldMat(0xf4d272, 0.19, beatenMaps, 0.22);
    const matMercy = makeGoldMat(0xe2b74e, 0.21, beatenMaps, 0.24);
    const matRings = makeGoldMat(0xdfb145, 0.22, beatenMaps, 0.20);
    const matStaves = makeGoldMat(0xdcad42, 0.24, beatenMaps, 0.18);
    const matGoldShell = makeGoldMat(0xd8a83c, 0.24, beatenMaps, 0.18);
    const matGoldPanel = makeGoldMat(0xe4ba52, 0.22, panelMaps, 0.55);
    const matCrown = makeGoldMat(0xf2cc64, 0.18, beatenMaps, 0.16);
    const matWood = new THREE.MeshStandardMaterial({
      map: woodMaps.map, normalMap: woodMaps.normalMap, normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: woodMaps.roughMap, roughness: 0.78, metalness: 0.04,
      emissive: 0x000000, emissiveIntensity: 0
    });

    const arkRoot = new THREE.Group();
    scene.add(arkRoot);

    // =========================================================================
    // LAYER 6 (idx 5): Shittim (Acacia) Multi-Plank Joinery Core (Exodus 25:10)
    // Exact proportions: 2.50 x 1.50 x 1.50 cubits
    // =========================================================================
    const woodGroup = buildHollowBox(THREE, 2.34, 1.36, 1.34, 0.095, 0.10, matWood, true);
    // Corner joinery tenon blocks for authentic cabinet construction
    [[-1.14,-0.64],[1.14,-0.64],[1.14,0.64],[-1.14,0.64]].forEach(([wx,wz]) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.37, 0.11), matWood);
      post.position.set(wx, 0.685, wz);
      post.castShadow = true; post.receiveShadow = true;
      woodGroup.add(post);
    });
    woodGroup.position.y = 0.05;
    arkRoot.add(woodGroup);

    // =========================================================================
    // LAYER 5 (idx 4): Pure Gold Overlay Within & Without, Pilasters, Recessed
    // Relief Panels & Classical Multi-Profile Crown Molding (zer, Exodus 25:11)
    // =========================================================================
    const goldGroup = new THREE.Group();
    const outerShell = buildHollowBox(THREE, 2.50, 1.44, 1.50, 0.065, 0.06, matGoldShell, true);
    goldGroup.add(outerShell);

    // 4 Fluted Corner Pilasters with base & capital collars
    [[-1.24,-0.74],[1.24,-0.74],[1.24,0.74],[-1.24,0.74]].forEach(([px, pz]) => {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.42, 0.12), matCrown);
      pil.position.set(px, 0.72, pz);
      pil.castShadow = true; pil.receiveShadow = true;
      goldGroup.add(pil);
      [0.14, 1.32].forEach(cy => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.05, 0.15), matCrown);
        col.position.set(px, cy, pz);
        goldGroup.add(col);
      });
    });

    // Double-stepped recessed relief panels on BOTH long sides and BOTH short ends
    [-1, 1].forEach(side => {
      const outerFrame = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.98, 0.036), matCrown);
      outerFrame.position.set(0, 0.72, side * 0.752);
      outerFrame.receiveShadow = true;
      goldGroup.add(outerFrame);
      const reliefPanel = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.82, 0.040), matGoldPanel);
      reliefPanel.position.set(0, 0.72, side * 0.756);
      reliefPanel.receiveShadow = true;
      goldGroup.add(reliefPanel);
    });
    [-1, 1].forEach(end => {
      const endFrame = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.98, 1.14), matCrown);
      endFrame.position.set(end * 1.252, 0.72, 0);
      goldGroup.add(endFrame);
      const endPanel = new THREE.Mesh(new THREE.BoxGeometry(0.040, 0.82, 0.98), matGoldPanel);
      endPanel.position.set(end * 1.256, 0.72, 0);
      goldGroup.add(endPanel);
    });

    // Matching stepped lower base plinth molding
    addPerimeterTier(THREE, goldGroup, 2.58, 1.58, 0.07, 0.08, 0.10, matCrown);
    addPerimeterTier(THREE, goldGroup, 2.64, 1.64, 0.025, 0.05, 0.12, matGoldShell);

    // Classical Multi-Profile Crown Molding (zer, Exod 25:11): cove + bead + proud cornice + lip
    addPerimeterTier(THREE, goldGroup, 2.56, 1.56, 1.42, 0.05, 0.10, matGoldShell);
    addPerimeterTier(THREE, goldGroup, 2.62, 1.62, 1.47, 0.055, 0.11, matCrown);
    addPerimeterTier(THREE, goldGroup, 2.68, 1.68, 1.535, 0.075, 0.12, matCrown);
    // Gleaming beveled inner rim lip ("within and without")
    addPerimeterTier(THREE, goldGroup, 2.40, 1.40, 1.46, 0.04, 0.04, matCrown);
    arkRoot.add(goldGroup);

    // =========================================================================
    // LAYER 3 (idx 2): Four Ornate Cast Gold Corner Foot Brackets & Rings (Exod 25:12)
    // =========================================================================
    const ringsFront = new THREE.Group();
    const ringsBack = new THREE.Group();
    const ringGeo = new THREE.TorusGeometry(0.122, 0.035, 20, 48);
    const collarGeo = new THREE.TorusGeometry(0.122, 0.042, 12, 16);
    function buildCornerRingBracket(rx, sideZ, targetGroup){
      const bg = new THREE.Group();
      // Cast architectural corner foot socket / bracket lug
      const backplate = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.06), matRings);
      backplate.position.set(rx, 0.24, sideZ * 0.77);
      backplate.castShadow = true;
      bg.add(backplate);
      const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.082, 0.09, 16), matCrown);
      boss.rotation.x = Math.PI / 2;
      boss.position.set(rx, 0.24, sideZ * 0.81);
      bg.add(boss);
      // Thick cast-gold ring oriented along X so staves pass cleanly through its center
      const ring = new THREE.Mesh(ringGeo, matRings);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(rx, 0.24, sideZ * 0.88);
      ring.castShadow = true; ring.receiveShadow = true;
      bg.add(ring);
      // Subtle cast decorative collar bead on the ring's mounting joint
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.046, 12, 10), matCrown);
      bead.position.set(rx, 0.24, sideZ * 0.82);
      bg.add(bead);
      targetGroup.add(bg);
    }
    [-1.02, 1.02].forEach(rx => {
      buildCornerRingBracket(rx, 1, ringsFront);
      buildCornerRingBracket(rx, -1, ringsBack);
    });
    arkRoot.add(ringsFront, ringsBack);

    // =========================================================================
    // LAYER 4 (idx 3): Turned Gold-Overlaid Carrying Staves with Finials (Exod 25:13-15)
    // =========================================================================
    const staveFront = new THREE.Group();
    const staveBack = new THREE.Group();
    const poleGeo = new THREE.CylinderGeometry(0.052, 0.052, 4.66, 24);
    const finialPts = [
      new THREE.Vector2(0.001, 0.00), new THREE.Vector2(0.054, 0.00), new THREE.Vector2(0.068, 0.025),
      new THREE.Vector2(0.050, 0.055), new THREE.Vector2(0.066, 0.095), new THREE.Vector2(0.042, 0.14),
      new THREE.Vector2(0.001, 0.165)
    ];
    const finialGeo = new THREE.LatheGeometry(finialPts, 24);
    const ferruleGeo = new THREE.CylinderGeometry(0.062, 0.062, 0.06, 20);
    [[staveFront, 0.88], [staveBack, -0.88]].forEach(([grp, zPos]) => {
      const pole = new THREE.Mesh(poleGeo, matStaves);
      pole.rotation.z = Math.PI / 2;
      pole.position.set(0, 0.24, zPos);
      pole.castShadow = true; pole.receiveShadow = true;
      grp.add(pole);
      // Decorative ferrule bands flanking the ring positions
      [-1.16, -0.88, 0.88, 1.16].forEach(fx => {
        const fer = new THREE.Mesh(ferruleGeo, matCrown);
        fer.rotation.z = Math.PI / 2;
        fer.position.set(fx, 0.24, zPos);
        grp.add(fer);
      });
      // Turned gold finial end-caps at both ends
      [-1, 1].forEach(dir => {
        const fin = new THREE.Mesh(finialGeo, matCrown);
        fin.rotation.z = -dir * Math.PI / 2;
        fin.position.set(dir * 2.33, 0.24, zPos);
        fin.castShadow = true;
        grp.add(fin);
      });
    });
    arkRoot.add(staveFront, staveBack);

    // =========================================================================
    // INSIDE OBJECTS: Carved Stone Tablets, Fluted Pot of Manna, Blossoming Rod
    // =========================================================================
    const insideGroup = buildUltraInsideObjects(THREE, matGoldShell, matCrown, matWood, stoneMaps);
    arkRoot.add(insideGroup);

    // =========================================================================
    // LAYER 2 (idx 1): The Mercy Seat (kapporeth, pure gold lid, Exod 25:17, 22)
    // =========================================================================
    const mercyGroup = new THREE.Group();
    const lidBase = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.10, 1.48), matMercy);
    lidBase.position.y = 1.53;
    lidBase.castShadow = true; lidBase.receiveShadow = true;
    mercyGroup.add(lidBase);
    const lidBevel = new THREE.Mesh(new THREE.BoxGeometry(2.40, 0.045, 1.40), matCherubHi);
    lidBevel.position.y = 1.595;
    lidBevel.castShadow = true; lidBevel.receiveShadow = true;
    mercyGroup.add(lidBevel);
    // Raised chased inner border frame on the mercy seat top
    addPerimeterTier(THREE, mercyGroup, 2.24, 1.24, 1.622, 0.018, 0.045, matCrown);
    arkRoot.add(mercyGroup);

    // =========================================================================
    // LAYER 1 (idx 0): Two Sculpted Winged Cherubims of Beaten Gold (Exod 25:18-20)
    // =========================================================================
    const robeGeo = buildDrapedRobeGeo(THREE);
    const featherGeo = buildFeatherBladeGeo(THREE);
    const cherubGroup = new THREE.Group();

    const chLeft = buildUltraCherubim(THREE, robeGeo, featherGeo, matCherub, matCherubHi);
    chLeft.position.set(-0.84, 1.615, 0);
    cherubGroup.add(chLeft);

    const chRight = buildUltraCherubim(THREE, robeGeo, featherGeo, matCherub, matCherubHi);
    chRight.position.set(0.84, 1.615, 0);
    chRight.rotation.y = Math.PI;
    cherubGroup.add(chRight);
    arkRoot.add(cherubGroup);

    // Subtle vertical dashed architectural alignment guides (fade in with explosion t)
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

    // Layer highlight mapping
    const layerMats = [
      [matCherub, matCherubHi],            // 0: Cherubims
      [matMercy],                          // 1: Mercy Seat
      [matRings],                          // 2: Four Rings
      [matStaves],                         // 3: Gold Staves
      [matGoldShell, matGoldPanel, matCrown], // 4: Pure Gold Overlay & Crown
      [matWood]                            // 5: Shittim Wood Frame
    ];

    let selectedLayer = opts && typeof opts.selectedLayer === 'number' ? opts.selectedLayer : 0;
    let targetT = 0; // Starts 0% Full / Assembled!
    let currentT = 0;
    let manualOverride = false;
    let userAzimuth = 0;
    let pulseClock = 0;

    function updateLayerHighlight(){
      layerMats.forEach((mats, idx) => {
        const on = idx === selectedLayer;
        mats.forEach(m => {
          m.emissive.setHex(on ? 0x5c3f06 : 0x000000);
          m.emissiveIntensity = on ? 0.24 : 0;
        });
      });
    }
    updateLayerHighlight();

    const pctBadge = rootEl.querySelector('.hsx-ark-badge-pct');
    const pctNum = rootEl.querySelector('.hsx-ark-pct');
    const rangeEl = rootEl.querySelector('.hsx-ark-range');
    const modeBtns = [...rootEl.querySelectorAll('[data-ark-mode]')];
    const lblFull = (opts && opts.lblFull) || 'Assembled';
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

    function applyExplosion(t){
      const e = ease(clamp(t, 0, 1));
      woodGroup.position.y = 0.05 - 1.28 * e;
      goldGroup.position.y = 0.14 * e;
      ringsFront.position.set(0, -0.18 * e, 0.48 * e);
      ringsBack.position.set(0, -0.18 * e, -0.48 * e);
      staveFront.position.set(0, -0.44 * e, 0.94 * e);
      staveBack.position.set(0, -0.44 * e, -0.94 * e);
      insideGroup.position.y = 1.38 * e;
      mercyGroup.position.y = 1.92 * e;
      cherubGroup.position.y = 2.38 * e;
      shadowPlane.position.y = -0.01 - 1.28 * e;
      guideMat.opacity = e * 0.55;
      guides.visible = e > 0.02;
    }
    applyExplosion(0);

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

    // Horizontal pointer drag to orbit freely without trapping mobile vertical scroll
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

    const themeObs = new MutationObserver(applyTheme);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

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

      pulseClock += 0.04;
      const selMats = layerMats[selectedLayer];
      if(selMats){
        const intensity = 0.18 + 0.10 * Math.sin(pulseClock);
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
      beatenMaps.normalMap.dispose(); beatenMaps.roughMap.dispose();
      panelMaps.normalMap.dispose(); panelMaps.roughMap.dispose();
      woodMaps.map.dispose(); woodMaps.normalMap.dispose(); woodMaps.roughMap.dispose();
      stoneMaps.map.dispose(); stoneMaps.normalMap.dispose(); stoneMaps.roughMap.dispose();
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

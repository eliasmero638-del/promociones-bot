// Puente de Tacoma Narrows (1940). Variante V: 0 enganche, 4 galope con autos, 10 empieza la torsión,
// 14 Coatsworth se arrastra, 17 el profesor y el carro, 21 colapso con el carro.
const V = __V__;
export async function montar({ THREE, M, K, W, H, renderer, scene: sc, cam, texto, dur }) {
  cam.far = 4000;
  const vert = H > W;
  const L = 420, N = 84, SEG = L / N, ANCHO = 12, Y0 = 60, TORRE = 135;
  // cielo nublado de noviembre, niebla
  M.cielo(sc, '#7d8a96', '#c9cfd2'); sc.fog = new THREE.Fog(0xb9c1c6, 180, 1400);
  sc.add(new THREE.HemisphereLight(0xdfe6ee, 0x4a5a4a, 1.25));
  const sol = new THREE.DirectionalLight(0xfff2e0, 1.6); sol.position.set(-120, 220, 160); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -120, right: 120, top: 120, bottom: -120, near: 10, far: 900 }); sc.add(sol);
  // agua (con oleaje leve) y orillas con bosque
  const aguaGeo = new THREE.PlaneGeometry(6000, 6000, 120, 120);
  const agua = new THREE.Mesh(aguaGeo, new THREE.MeshStandardMaterial({ color: 0x2f4c56, roughness: 0.32, metalness: 0.35 }));
  agua.rotation.x = -Math.PI / 2; agua.receiveShadow = true; sc.add(agua);
  const pos0 = aguaGeo.attributes.position.array.slice();
  const olas = t => { const p = aguaGeo.attributes.position.array; for (let i = 0; i < p.length; i += 3) p[i + 2] = Math.sin(pos0[i] * 0.05 + t * 1.6) * 0.5 + Math.cos(pos0[i + 1] * 0.07 + t * 1.2) * 0.4; aguaGeo.attributes.position.needsUpdate = true; };
  const verde = M.mat(0x3b4a33, { roughness: 1 }), pino = M.mat(0x22331f, { roughness: 1 }), roca = M.matTex(M.TEX.roca(), [8, 8], 0x6d665c);
  let s = 11; const az = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (const lado of [-1, 1]) {
    const cerro = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), verde);
    cerro.scale.set(260, 95, 900); cerro.position.set(lado * (L / 2 + 230), 0, 0); cerro.receiveShadow = true; sc.add(cerro);
    const acant = new THREE.Mesh(new THREE.CylinderGeometry(140, 175, 60, 24, 1), roca); acant.position.set(lado * (L / 2 + 120), 22, 0); acant.scale.set(1, 1, 3.5); sc.add(acant);
    for (let i = 0; i < 260; i++) {
      const x = lado * (L / 2 + 60 + az() * 420), z = (az() - 0.5) * 1400; const h = 14 + az() * 16;
      const dx = Math.abs(x) - (L / 2 + 230); const base = Math.max(0, 95 * Math.sqrt(Math.max(0, 1 - (dx / 260) ** 2 - (z / 900) ** 2)));
      const pi = new THREE.Mesh(new THREE.ConeGeometry(h * 0.3, h, 7), pino); pi.position.set(x, base + h / 2 - 1, z); sc.add(pi);
    }
  }
  // torres (verdes como las originales) y cables
  const acero = M.mat(0x5f6f62, { metalness: 0.5, roughness: 0.55 }), cableM = M.mat(0x3d4440, { metalness: 0.6, roughness: 0.4 });
  for (const xt of [-L / 2, L / 2]) {
    for (const zt of [-ANCHO / 2 - 0.6, ANCHO / 2 + 0.6]) M.caja(sc, 3.2, TORRE, 3.2, xt, TORRE / 2, zt, acero);
    for (const y of [Y0 - 6, 95, TORRE - 3]) M.caja(sc, 2.4, 3, ANCHO + 2, xt, y, 0, acero);
    for (const zt of [-ANCHO / 2 - 0.6, ANCHO / 2 + 0.6]) M.caja(sc, 9, 4, 9, xt, 2, zt, M.mat(0x8a877f));
  }
  const cab = x => { const u = x / (L / 2); return Y0 + 4 + (TORRE - Y0 - 4) * u * u; };
  for (const zc of [-ANCHO / 2 - 0.6, ANCHO / 2 + 0.6]) {
    const pts = []; for (let i = 0; i <= 80; i++) { const x = -L / 2 + L * i / 80; pts.push(new THREE.Vector3(x, cab(x), zc)); }
    sc.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.45, 8), cableM));
    for (const sg of [-1, 1]) { // tramos laterales hasta los anclajes
      const a = new THREE.Vector3(sg * L / 2, TORRE, zc), b = new THREE.Vector3(sg * (L / 2 + 170), Y0 + 8, zc);
      const c2 = new THREE.LineCurve3(a, b); sc.add(new THREE.Mesh(new THREE.TubeGeometry(c2, 4, 0.45, 8), cableM));
    }
  }
  // tablero en tramos (cada tramo es un grupo que sube/baja y gira)
  const asfalto = M.mat(0x4b4b4b, { roughness: 0.9 }), viga = M.mat(0x6b7a6c, { metalness: 0.4, roughness: 0.6 }), lin = K.emis(0xe9e2c8, 0.25);
  const tramos = [];
  for (let i = 0; i < N; i++) {
    const g = new THREE.Group(); g.position.set(-L / 2 + SEG * (i + 0.5), Y0, 0);
    const add = (w, h, d, x, y, z, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; g.add(b); return b; };
    add(SEG + 0.05, 0.35, ANCHO, 0, 0, 0, asfalto);
    add(SEG + 0.05, 2.4, 0.35, 0, -0.9, ANCHO / 2, viga); add(SEG + 0.05, 2.4, 0.35, 0, -0.9, -ANCHO / 2, viga);   // vigas macizas de 2,4 m
    if (i % 2 === 0) add(SEG * 0.5, 0.02, 0.18, 0, 0.19, 0, lin);
    add(SEG + 0.05, 0.9, 0.12, 0, 0.6, ANCHO / 2 - 0.4, M.mat(0x8c8c86)); add(SEG + 0.05, 0.9, 0.12, 0, 0.6, -ANCHO / 2 + 0.4, M.mat(0x8c8c86));
    sc.add(g); tramos.push(g);
  }
  // tirantes verticales (líneas que se actualizan)
  const tir = new THREE.BufferGeometry(); const tirP = new Float32Array(N * 2 * 2 * 3); tir.setAttribute('position', new THREE.BufferAttribute(tirP, 3));
  sc.add(new THREE.LineSegments(tir, new THREE.LineBasicMaterial({ color: 0x2c312e })));
  const tmp = new THREE.Vector3();
  // movimiento: modo galope (sube y baja) y torsión (con nodo al centro)
  let A = 0, TH = 0, rot = null; // rot = tramos sueltos (colapso)
  const caidos = new Map();
  const mover = t => {
    tramos.forEach((g, i) => {
      if (caidos.has(i)) return;
      const x = g.position.x, u = (x + L / 2) / L;
      const y = Y0 + A * Math.sin(Math.PI * 3 * u) * Math.sin(t * 2.4);
      const th = TH * Math.sin(Math.PI * 2 * u) * Math.sin(t * 2 * Math.PI / 4.2);
      g.position.y = y; g.rotation.x = th;
      const dy = A * Math.PI * 3 / L * Math.cos(Math.PI * 3 * u) * Math.sin(t * 2.4); g.rotation.z = Math.atan(dy);
    });
    let k = 0;
    tramos.forEach((g, i) => { for (const sg of [-1, 1]) {
      const zc = sg * (ANCHO / 2 + 0.6); tmp.set(0, 0.6, sg * (ANCHO / 2)); g.localToWorld(tmp);
      const x = g.position.x; const top = caidos.has(i) ? [x, cab(x), zc] : [x, cab(x), zc];
      tirP.set(top, k); tirP.set(caidos.has(i) ? top : [tmp.x, tmp.y, tmp.z], k + 3); k += 6; } });
    tir.attributes.position.needsUpdate = true;
  };
  // en un tramo: posición local (x a lo largo, z a lo ancho) → pegar al tablero
  const tramoDe = x => tramos[Math.max(0, Math.min(N - 1, Math.floor((x + L / 2) / SEG)))];
  const sobre = (obj, x, z) => { const g = tramoDe(x); g.add(obj); obj.position.set(x - g.position.x, 0.18, z); return g; };
  // autos de 1940 (sedán oscuro)
  const autoViejo = color => { const g = new THREE.Group(); const m = M.mat(color, { roughness: 0.4, metalness: 0.4 });
    const add = (w, h, d, x, y, z, mm) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm); b.position.set(x, y, z); b.castShadow = true; g.add(b); return b; };
    add(4.8, 0.75, 1.75, 0, 0.75, 0, m); add(2.4, 0.75, 1.6, -0.4, 1.45, 0, m); add(2.0, 0.5, 1.62, -0.4, 1.45, 0, M.mat(0x1a2026, { roughness: 0.1, metalness: 0.7 }));
    add(1.3, 0.55, 1.9, 1.6, 0.6, 0, m); for (const [x, z] of [[1.55, 0.88], [1.55, -0.88], [-1.55, 0.88], [-1.55, -0.88]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 16), M.mat(0x111111)); r.rotation.x = Math.PI / 2; r.position.set(x, 0.42, z); g.add(r); }
    add(0.1, 0.25, 0.25, 2.42, 0.9, 0.55, K.emis(0xfff0c8, 1.5)); add(0.1, 0.25, 0.25, 2.42, 0.9, -0.55, K.emis(0xfff0c8, 1.5)); return g; };
  // viento: partículas que cruzan
  const vto = new THREE.Group(); sc.add(vto); const rayas = [];
  for (let i = 0; i < 220; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(6 + az() * 8, 0.05, 0.05), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18 + az() * 0.15, depthWrite: false }));
    r.rotation.y = Math.PI / 2; r.userData = { x: (az() - 0.5) * 400, y: Y0 - 30 + az() * 80, z: (az() - 0.5) * 200, v: 30 + az() * 25 }; vto.add(r); rayas.push(r); }
  const viento = (t, op = 1) => rayas.forEach(r => { const u = r.userData; r.position.set(u.x, u.y, ((u.z + t * u.v + 100) % 200) - 100); r.material.opacity = op * 0.25; });
  const salpica = K.nubePolvo(sc, -65, 2, 0, 50, 30);
  const tex = (f, t, s2) => texto({ f, t, s: s2 });
  const sacude = (k) => [Math.sin(k * 37) * 0.25, Math.cos(k * 29) * 0.2];
  // personajes y escena por variante
  let prota = null, carro = null, perro = null, autos = [];
  if (V === 0 || V === 10 || V === 14 || V === 17 || V === 21) {
    carro = autoViejo(0x2a2e33); sobre(carro, -L / 4 + 6, -2.6); carro.rotation.y = 0.12;
  }
  if (V === 4) for (let i = 0; i < 7; i++) { const a = autoViejo([0x2a2e33, 0x5a2420, 0x24384a, 0x3a3a30][i % 4]); sc.add(a); a.userData = { x0: -150 + i * 26, z: i % 2 ? 2.8 : -2.8, dir: i % 2 ? -1 : 1 }; if (a.userData.dir < 0) a.rotation.y = Math.PI; autos.push(a); }
  if (V === 14) { prota = await K.persona(sc, 'Male_Adult_04', 'm_crouch_idle.max.fbx', 0, 0, 90); }
  if (V === 17) { prota = await K.persona(sc, 'Business_Male_02', K.AX + 'm_walk_neutral_01.max.fbx', 0, 0, -90); }
  const retro = V === 17 ? await K.clip('m_idle_nervous_02.max.fbx') : null;
  await K.esperar(sc);
  let cambio = false;
  return t => {
    const k = t / dur; olas(t);
    if (V === 0) {               // ENGANCHE: el puente se retuerce; la cámara entra rápido con sacudida
      A = 0.4; TH = 0.42 + 0.12 * Math.sin(t); mover(t); viento(t, 1);
      if (k < 0.5) { const q = K.ease(k / 0.5); cam.fov = vert ? 58 : 40;
        cam.position.set(K.lerp(-60, -110, q), K.lerp(140, 85, q), K.lerp(520, 190, q)); cam.lookAt(K.lerp(-20, -80, q), Y0, 0); }
      else { const q = K.ease((k - 0.5) / 0.5), [sx, sy] = sacude(t); cam.fov = vert ? 62 : 44;
        cam.position.set(-L / 4 + 36 + sx, Y0 + 9 + sy + Math.sin(t * 2 * Math.PI / 4.2) * 1.4, K.lerp(18, 10, q)); cam.lookAt(-L / 4 - 10, Y0 + 2, -1); }
      tex('7 de noviembre de 1940', 'EL PUENTE QUE BAILÓ', 'Tacoma Narrows · Washington, EE. UU.');
    } else if (V === 4) {        // galope: olas en la carretera, los autos suben y bajan
      A = 2.6; TH = 0; mover(t); viento(t, 0.5);
      autos.forEach(a => { const u = a.userData, x = u.x0 + u.dir * t * 14; const xx = ((x + L / 2) % L + L) % L - L / 2;
        const g = tramoDe(xx); a.position.set(xx, g.position.y + 0.18, u.z); a.rotation.z = (u.dir > 0 ? 1 : -1) * g.rotation.z; });
      cam.fov = vert ? 50 : 34; cam.position.set(K.lerp(-110, -60, K.ease(k)), Y0 + 7, 48); cam.lookAt(K.lerp(-70, -20, k), Y0 - 1, 0);
      tex('Julio a noviembre de 1940', 'GERTIE LA GALOPANTE', 'La carretera subía y bajaba como una ola');
    } else if (V === 10) {       // 10 a. m.: deja de subir y bajar y empieza a torcerse
      const q = Math.min(1, Math.max(0, (k - 0.25) / 0.55)); A = 1.6 * (1 - q); TH = 0.5 * q; mover(t); viento(t, 1);
      cam.fov = vert ? 54 : 36; cam.position.set(-L / 2 + 6, TORRE - 20 + K.lerp(0, -18, k), 14); cam.lookAt(-L / 2 + 140, Y0, 0);
      tex('7 de noviembre · 10:00 a. m.', 'EMPIEZA A TORCERSE', 'Un lado sube, el otro se hunde');
    } else if (V === 14) {       // Coatsworth se arrastra de rodillas sobre el tablero que se inclina
      A = 0.3; TH = 0.36; mover(t);
      const x = -L / 4 + 2 - k * 7; const g = tramoDe(x); if (prota.parent !== g) g.add(prota);
      prota.position.set(x - g.position.x, 0.18, 0.6); prota.userData.mixer.setTime(t * 0.8); prota.rotation.set(0, -Math.PI / 2, 0);
      const ref = new THREE.Vector3(); prota.getWorldPosition(ref); const [sx, sy] = sacude(t * 0.3);
      cam.fov = vert ? 48 : 34; cam.position.set(ref.x - 5 + sx, ref.y + 2.0 + sy, ref.z + 3.2); cam.lookAt(ref.x + 1, ref.y + 0.5, ref.z - 0.5); viento(t, 0.7);
      tex('Leonard Coatsworth', 'SE ARRASTRÓ DE RODILLAS', 'Dejó su carro en medio del puente');
    } else if (V === 17) {       // el profesor camina hacia el carro para sacar al perro… y retrocede
      A = 0.3; TH = 0.32; mover(t);
      const kk = Math.min(1, k / 0.6); const x = -L / 4 + 20 - kk * 9; const g = tramoDe(x); if (prota.parent !== g) g.add(prota);
      prota.position.set(x - g.position.x, 0.18, -1.2); prota.rotation.y = -Math.PI / 2;
      if (k > 0.6 && !cambio) { cambio = true; K.cambiarClip(prota, retro); }
      prota.userData.mixer.setTime(cambio ? (t - 0.6 * dur) + 0.5 : t);
      const ref = new THREE.Vector3(); prota.getWorldPosition(ref);
      cam.fov = vert ? 44 : 30; cam.position.set(ref.x - 9, ref.y + 2.4, ref.z + 7); cam.lookAt(ref.x - 1.5, ref.y + 1.1, ref.z - 1); viento(t, 0.6);
      tex('Frederick Farquharson', 'QUISO SALVAR A TUBBY', 'Profesor de ingeniería');
    } else if (V === 21) {       // 11:02: el tramo central se rompe y cae al agua con el carro
      A = 0.2; TH = 0.4; const tc = dur * 0.28;
      if (t > tc) for (let i = 18; i < 40; i++) if (!caidos.has(i)) caidos.set(i, { v: 0, w: (Math.random() - 0.5) * 0.4, d: (i - 18) * 0.02 });
      mover(t);
      caidos.forEach((c, i) => { const g = tramos[i]; const tt = Math.max(0, t - tc - c.d);
        g.position.y = Math.max(-3, Y0 - 4.9 * tt * tt); g.rotation.x += c.w * 0.02; if (g.position.y < 2 && !c.sp) { c.sp = t; } });
      const primero = [...caidos.values()].map(c => c.sp).filter(Boolean)[0]; salpica.poner(primero ? (t - primero) * 1.4 : -1);
      const [sx, sy] = t > tc ? sacude(t) : [0, 0];
      cam.fov = vert ? 56 : 38; cam.position.set(-L / 4 + 30 + sx, 48 + sy, 150); cam.lookAt(-L / 4 + 10, K.lerp(Y0 - 5, 25, Math.min(1, Math.max(0, (t - tc) / 2.5))), 0); viento(t, 0.8);
      tex('7 de noviembre · 11:02 a. m.', 'SE DESPLOMÓ', 'Casi 200 metros cayeron al agua');
    }
    renderer.render(sc, cam);
  };
}

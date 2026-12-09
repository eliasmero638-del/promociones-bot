// Hindenburg (Lakehurst, 1937). V: 0 enganche (arde en el aire), 4 salón de pasajeros, 6 corte: hidrógeno,
// 11 la llama en la cola, 14 equipo de tierra corre, 23 esqueleto en el suelo.
const V = __V__;
export async function montar({ THREE, M, K, W, H, renderer, scene: sc, cam, texto, dur }) {
  cam.far = 5000; const vert = H > W;
  const LARGO = 245, R = 20.5, N = 30;
  const tarde = () => {
    M.cielo(sc, '#3a4660', '#d99a6a'); sc.fog = new THREE.Fog(0x9a8a80, 300, 2200);
    sc.add(new THREE.HemisphereLight(0xb8c4dc, 0x4a4030, 1.1));
    const sol = new THREE.DirectionalLight(0xffc89a, 1.4); sol.position.set(-300, 200, 250); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
    Object.assign(sol.shadow.camera, { left: -200, right: 200, top: 200, bottom: -200, near: 10, far: 1200 }); sc.add(sol);
    const suelo = new THREE.Mesh(new THREE.PlaneGeometry(8000, 8000), M.mat(0x4d5a36, { roughness: 1 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; sc.add(suelo);
    const arena = new THREE.Mesh(new THREE.CircleGeometry(140, 40), M.mat(0x8a7f68, { roughness: 1 })); arena.rotation.x = -Math.PI / 2; arena.position.y = 0.05; sc.add(arena);
    // hangar gigante al fondo
    const hg = new THREE.Mesh(new THREE.CylinderGeometry(50, 50, 300, 24, 1, false, 0, Math.PI), M.mat(0x8a8a86, { roughness: 0.8 })); hg.rotation.set(0, 0, Math.PI / 2); hg.rotation.order = 'ZXY'; hg.position.set(-420, 0, -520); sc.add(hg);
    hg.rotation.set(Math.PI / 2, 0, Math.PI / 2);
    // torre de amarre (mástil)
    const ac = M.mat(0x6a6a66, { metalness: 0.5, roughness: 0.5 });
    for (const [x, z] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.5, 50, 0.5), ac); p.position.set(150 + x * 0.6, 25, z * 0.6); p.rotation.z = -x * 0.02; p.rotation.x = z * 0.02; sc.add(p); }
    for (let y = 5; y < 50; y += 5) M.caja(sc, 4.5 - y * 0.03, 0.3, 4.5 - y * 0.03, 150, y, 0, ac, false);
    M.caja(sc, 3, 2, 3, 150, 51, 0, ac);
    // nubes de tormenta
    for (let i = 0; i < 40; i++) { const n = new THREE.Mesh(new THREE.SphereGeometry(60 + Math.random() * 80, 10, 8), new THREE.MeshLambertMaterial({ color: 0x5a6070, transparent: true, opacity: 0.55 }));
      n.position.set((Math.random() - 0.5) * 3000, 500 + Math.random() * 200, -1200 - Math.random() * 800); n.scale.y = 0.4; sc.add(n); }
  };
  // ---------- dirigible por rebanadas ----------
  const nave = new THREE.Group(); const piel = [], fuegos = [], anillos = [];
  const radio = x => { const u = x / (LARGO / 2); return R * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(u), 2.2))) * (u > 0 ? 1 : 1 - 0.15 * Math.abs(u)); };
  const tela = new THREE.MeshStandardMaterial({ color: 0xb8bab6, roughness: 0.55, metalness: 0.25 });
  const metal = M.mat(0x4a4038, { metalness: 0.6, roughness: 0.5 });
  const corte = V === 6;
  for (let i = 0; i < N; i++) {
    const x0 = -LARGO / 2 + LARGO * i / N, x1 = x0 + LARGO / N, r0 = Math.max(0.3, radio(x0)), r1 = Math.max(0.3, radio(x1));
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, x1 - x0, 32, 1, true), corte ? new THREE.MeshStandardMaterial({ color: 0xb8bab6, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false }) : tela);
    m.rotation.z = -Math.PI / 2; m.position.x = (x0 + x1) / 2; m.castShadow = !corte; nave.add(m); piel.push(m);
    const a = new THREE.Mesh(new THREE.TorusGeometry(r0, 0.35, 6, 32), metal); a.rotation.y = Math.PI / 2; a.position.x = x0; nave.add(a); anillos.push(a);
  }
  for (let j = 0; j < 12; j++) { const ang = j / 12 * Math.PI * 2; const pts = []; for (let i = 0; i <= 40; i++) { const x = -LARGO / 2 + LARGO * i / 40; const r = radio(x) * 0.98; pts.push(new THREE.Vector3(x, Math.cos(ang) * r, Math.sin(ang) * r)); }
    nave.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.3, 5), metal)); }
  // nariz y aletas con la cruz
  const aleta = (rx) => { const f = new THREE.Mesh(new THREE.BoxGeometry(32, 0.8, 16), tela); f.position.set(-LARGO / 2 + 26, 0, 0); f.rotation.x = rx; f.translateZ(R * 0.55 + 6); nave.add(f); return f; };
  [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach(aleta);
  // góndola y ventanas del pasajero
  M.caja(nave, 14, 3, 4, LARGO * 0.32, -R - 1, 0, M.mat(0x9a9a94));
  for (let i = 0; i < 12; i++) M.caja(nave, 1.6, 0.9, 0.2, 30 + i * 2.2, -R * 0.82, R * 0.55, K.emis(0xffd89a, 1.2), false);
  // celdas de gas (para el corte)
  const celdas = [];
  if (corte) for (let i = 1; i < 15; i++) { const x = -LARGO / 2 + LARGO * (i + 0.5) / 16; const r = radio(x) * 0.9;
    const c = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshStandardMaterial({ color: 0xff9a3a, emissive: 0xff7a1a, emissiveIntensity: 0.7, transparent: true, opacity: 0.8, roughness: 0.4 }));
    c.scale.set(LARGO / 16 * 0.46, r, r); c.position.x = x; nave.add(c); celdas.push(c); }
  sc.add(nave);
  for (let i = 0; i < 160; i++) { const f = K.brilloSprite(i % 4 ? '#ff7a1a' : '#ffd060', 30, 0.9); f.visible = false; f.userData = { i: i % N, a: Math.random() * Math.PI * 2, r: Math.random(), s: Math.random() }; sc.add(f); fuegos.push(f); }
  
  const luzF = new THREE.PointLight(0xff8a3a, 0, 600, 1.5); sc.add(luzF);
  // fuego: frente f (0 = cola, 1 = nariz); caída
  const v = new THREE.Vector3();
  const arder = (t, f, intensidad = 1) => {
    nave.updateMatrixWorld(true);
    piel.forEach((m, i) => { m.visible = corte || i / N > f; });
    fuegos.forEach((sp, j) => { const u = sp.userData; const fi = u.i / N; const on = fi < f + 0.04 && intensidad > 0;
      sp.visible = on; if (!on) return; const x = -LARGO / 2 + LARGO * (u.i + 0.5) / N, r = radio(x) * (0.6 + 0.6 * u.r);
      v.set(x, Math.cos(u.a) * r, Math.sin(u.a) * r); nave.localToWorld(v); sp.position.copy(v); sp.position.y += u.s * 18 + Math.sin(t * 9 + j) * 3;
      const viejo = f - fi; sp.scale.setScalar((26 + u.s * 30) * Math.min(1, (viejo + 0.06) * 6) * (viejo > 0.6 ? 0.55 : 1) * (0.85 + 0.3 * Math.sin(t * 13 + j)));
      sp.material.opacity = 0.85 * intensidad; });
    v.set(-LARGO / 2 + LARGO * Math.min(1, f) * 0.8, 0, 0); nave.localToWorld(v); luzF.position.copy(v); luzF.intensity = f > 0 ? 2.5e4 * intensidad : 0;
    
  };
  let gente = [];
  if (V === 0 || V === 11 || V === 14 || V === 23) tarde();
  if (V === 14) for (let i = 0; i < 7; i++) { const p = await K.persona(sc, i % 2 ? 'Military_Male_01' : 'Military_Male_02', K.AX + 'm_run_fast_01.max.fbx', 0, 0, 90); p.userData.z = -20 + i * 6; p.userData.x0 = 40 + i * 3; gente.push(p); }
  if (V === 6) { M.cielo(sc, '#3a5a8a', '#c8d8e8'); sc.add(new THREE.HemisphereLight(0xffffff, 0x8090a0, 1.4)); const d = new THREE.DirectionalLight(0xffffff, 1.4); d.position.set(100, 200, 300); sc.add(d); }
  // ---------- salón de pasajeros ----------
  if (V === 4) {
    sc.background = new THREE.Color(0x1a1c22); sc.add(new THREE.HemisphereLight(0xfff0d8, 0x40362a, 0.7));
    const piso = M.mat(0x6a4a30, { roughness: 0.6 }), pared = M.mat(0xd8cdb0, { roughness: 0.8 });
    M.caja(sc, 16, 0.1, 6, 0, -0.05, 0, piso); M.caja(sc, 16, 3, 0.1, 0, 1.5, -3, pared); M.caja(sc, 16, 0.1, 6, 0, 3, 0, pared);
    // ventanales inclinados con el cielo y el océano de fondo
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const g = cv.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#8fb8e0'); gr.addColorStop(0.55, '#e8eef2'); gr.addColorStop(0.6, '#3a6a8a'); gr.addColorStop(1, '#1c3a52'); g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(Math.random() * 512, 60 + Math.random() * 70, 30 + Math.random() * 40, 8, 0, 0, 7); g.fill(); }
    const cielo = new THREE.Mesh(new THREE.PlaneGeometry(40, 16), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv) })); cielo.position.set(0, 0, 8); cielo.rotation.y = Math.PI; sc.add(cielo);
    for (let x = -7; x <= 7; x += 1.6) M.caja(sc, 0.1, 1.8, 0.1, x, 1.5, 3, M.mat(0x8a7a60), false);
    M.caja(sc, 16, 0.12, 0.6, 0, 0.6, 3.1, M.mat(0x8a7a60));
    const luz = new THREE.DirectionalLight(0xfff4e0, 2); luz.position.set(2, 3, 10); luz.castShadow = true; sc.add(luz);
    for (const [x, q, a, gi] of [[-3, 'Business_Male_01', 'm_sit_table_idle_neutral_01', 160], [-1.6, 'Business_Female_01', 'f_sit_table_idle_neutral_01', 200], [2, 'Male_Adult_08', 'm_sit_table_idle_look_around', 150], [3.3, 'Female_Adult_02', 'f_sit_table_idle_neutral_01', 210]]) {
      const p = await K.persona(sc, q, a + '.max.fbx', x, 0.6, gi); gente.push(p); M.caja(sc, 0.5, 0.08, 0.5, x, 0.44, 0.6, M.mat(0x7a2a22)); M.caja(sc, 0.5, 0.44, 0.06, x, 0.22, 0.6, M.mat(0x3a2a1a)); }
    for (const x of [-2.3, 2.7]) { M.caja(sc, 0.9, 0.05, 0.9, x, 0.75, 1.5, M.mat(0xf2efe6)); M.caja(sc, 0.08, 0.75, 0.08, x, 0.37, 1.5, M.mat(0x3a2a1a)); }
    for (const x of [-4, 0.5, 5]) { const p = await K.persona(sc, ['Male_Adult_03', 'Female_Adult_04', 'Male_Adult_11'][Math.abs(x) % 3 | 0], 'm_idle_look_around_01.max.fbx', x, 2.3, 0); gente.push(p); }
  }
  await K.esperar(sc);
  return t => {
    const k = t / dur;
    gente.forEach((p, i) => p.userData.mixer.setTime(t + i * 0.6));
    if (V === 0) {   // enganche: llega al mástil y estalla en llamas; la cola cae, la nariz apunta al cielo
      const t0 = dur * 0.22, b = Math.max(0, t - t0), f = Math.min(1.05, b / (dur - t0) * 1.25);
      const caida = Math.min(1, b / (dur - t0));
      nave.position.set(60, 60 - 48 * caida * caida, 0); nave.rotation.z = 0.5 * Math.sin(Math.min(1, caida * 1.3) * Math.PI / 2) * (1 - 0.4 * caida);
      arder(t, t > t0 ? f : -1);
      const [sx, sy] = t > t0 ? [Math.sin(t * 41) * 1.2, Math.cos(t * 33) * 1] : [0, 0];
      cam.fov = vert ? 56 : 40; cam.position.set(K.lerp(-60, 10, K.ease(k)) + sx, K.lerp(12, 8, k) + sy, K.lerp(360, 300, K.ease(k))); cam.lookAt(50, 55 - 25 * caida, 0);
      texto({ f: '6 de mayo de 1937', t: 'HINDENBURG', s: 'Lakehurst · Nueva Jersey, EE. UU.' });
    } else if (V === 4) {
      cam.fov = vert ? 52 : 38; cam.position.set(K.lerp(-6, -3.5, K.ease(k)), 1.7, K.lerp(-2, -1.4, k)); cam.lookAt(K.lerp(1, 2, k), 1.0, 2.5);
      texto({ f: 'Un hotel de lujo que volaba', t: '97 PERSONAS A BORDO', s: '36 pasajeros · 61 tripulantes' });
    } else if (V === 6) {
      nave.position.set(0, 0, 0); nave.rotation.set(0, 0, 0); celdas.forEach((c, i) => c.material.emissiveIntensity = 0.3 + 0.15 * Math.sin(t * 3 + i));
      cam.fov = vert ? 60 : 40; cam.position.set(K.lerp(-150, -50, K.ease(k)), K.lerp(30, 10, k), K.lerp(170, 120, K.ease(k))); cam.lookAt(K.lerp(-20, 20, k), 0, 0);
      texto({ f: 'Lo que tenía adentro', t: 'HIDRÓGENO', s: 'Liviano… y muy inflamable' });
    } else if (V === 11) {   // la primera llama cerca de la cola
      nave.position.set(140 - LARGO / 2 - 10, 60, 0); nave.rotation.set(0, 0, 0);
      const f = k < 0.35 ? -1 : (k - 0.35) * 0.18; arder(t, f, 1);
      cam.fov = vert ? 46 : 32; cam.position.set(nave.position.x - LARGO / 2 + K.lerp(-40, 0, K.ease(k)), 40, K.lerp(150, 110, K.ease(k))); cam.lookAt(nave.position.x - LARGO / 2 + 30, 62, 0);
      texto({ f: '7:25 de la noche', t: 'UNA LLAMA EN LA COLA', s: 'Lakehurst · Nueva Jersey' });
    } else if (V === 14) {   // el equipo de tierra corre mientras la nave en llamas cae detrás
      const caida = Math.min(1, 0.55 + k * 0.45); nave.position.set(40, 60 - 48 * caida * caida, -40); nave.rotation.z = 0.45 * (1 - 0.4 * caida); arder(t, 0.6 + k * 0.4, 1);
      gente.forEach(p => { p.position.set(p.userData.x0 + t * 6.5, 0, p.userData.z); });
      cam.fov = vert ? 54 : 38; cam.position.set(70 + t * 6.5, 1.7, 8); cam.lookAt(42 + t * 6.5, 7, -14);
      texto({ f: 'Equipos de tierra', t: 'CORRIERON POR SUS VIDAS', s: 'La nave caía sobre ellos' });
    } else if (V === 23) {   // esqueleto en el suelo humeando
      nave.position.set(40, 14, 0); nave.rotation.set(0, 0, 0.05); arder(t, 1.0, 0.35 + 0.1 * Math.sin(t * 5));
      cam.fov = vert ? 52 : 36; cam.position.set(K.lerp(220, 170, K.ease(k)), K.lerp(26, 20, k), 170); cam.lookAt(30, 14, 0);
      texto({ f: 'En menos de un minuto', t: '62 SOBREVIVIENTES', s: 'Murieron 36 personas' });
    }
    renderer.render(sc, cam);
  };
}

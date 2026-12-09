// Banco 2026-01-15 · b5 Tyson Steele (Skwentna, Alaska, 2019-2020): su cabaña se quema y sobrevive 23 días; escribe SOS en la nieve.
const CAB = { f: 'Diciembre de 2019', t: 'Skwentna', s: 'Alaska · Estados Unidos' };

function bosqueNieve(THREE, M, s, noche) {
  M.cielo(s, noche ? '#050914' : '#8aa4c4', noche ? '#1a2640' : '#e4ecf4');
  s.fog = new THREE.FogExp2(noche ? 0x0e1626 : 0xc8d4e2, noche ? 0.035 : 0.02);
  s.add(new THREE.HemisphereLight(noche ? 0x6a80b0 : 0xe8f0ff, noche ? 0x101420 : 0x8090a0, noche ? 0.55 : 1.0));
  const l = new THREE.DirectionalLight(noche ? 0x8aa0d8 : 0xfff4e4, noche ? 0.7 : 1.8); l.position.set(-20, 30, 15); l.castShadow = true; l.shadow.mapSize.set(2048, 2048);
  Object.assign(l.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25, near: 1, far: 100 }); s.add(l);
  const nieve = M.mat(0xe8eef6, { roughness: 0.95 });
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(300, 300, 60, 60), nieve); piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true;
  const pa = piso.geometry.attributes.position; for (let i = 0; i < pa.count; i++) pa.setZ(i, Math.sin(pa.getX(i) * 0.2) * 0.15 + Math.cos(pa.getY(i) * 0.17) * 0.15); piso.geometry.computeVertexNormals(); s.add(piso);
  let x = 3; const az = () => (x = (x * 9301 + 49297) % 233280) / 233280;
  const verde = M.mat(0x18301f, { roughness: 1, flatShading: true }), nv = M.mat(0xdfe6ee, { roughness: 1, flatShading: true });
  for (let i = 0; i < 180; i++) { const px = (az() - 0.5) * 120, pz = (az() - 0.5) * 120; if (Math.hypot(px, pz + 2) < 14) continue; const h = 6 + az() * 8;
    const c = new THREE.Mesh(new THREE.ConeGeometry(h * 0.22, h, 7), verde); c.position.set(px, h / 2, pz); c.castShadow = true; s.add(c);
    const cn = new THREE.Mesh(new THREE.ConeGeometry(h * 0.16, h * 0.35, 7), nv); cn.position.set(px, h * 0.82, pz); s.add(cn); }
  return { piso };
}
function cabana(THREE, M, s) {
  const g = new THREE.Group(), tr = M.mat(0x5a3e2a, { roughness: 1 });
  for (let i = 0; i < 8; i++) for (const [w, x, z, ry] of [[5, 0, -2, 0], [5, 0, 2, 0], [4, -2.5, 0, Math.PI / 2], [4, 2.5, 0, Math.PI / 2]]) {
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, w + 0.3, 8), tr); l.rotation.z = Math.PI / 2; l.rotation.y = ry; l.position.set(x, 0.15 + i * 0.29, z); l.castShadow = true; g.add(l); }
  const techo = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 3.4, 1.6, 4, 1), M.mat(0x2f3a44, { roughness: 0.4 })); techo.rotation.y = Math.PI / 4; techo.scale.set(1.15, 1, 0.9); techo.position.set(0, 3.1, 0); techo.castShadow = true; g.add(techo);
  const nieveT = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 3.3, 1.5, 4, 1), M.mat(0xe6ecf2)); nieveT.rotation.y = Math.PI / 4; nieveT.scale.set(1.12, 1, 0.88); nieveT.position.set(0, 3.2, 0); g.add(nieveT);
  const chim = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.6, 10), M.mat(0x3a3a3a, { metalness: 0.6 })); chim.position.set(1.0, 3.8, 0.4); g.add(chim);
  const ven = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.7), K_emis(THREE, 0xffb060, 1.5)); ven.position.set(0.9, 1.3, 2.17); g.add(ven);
  const puerta = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.8), M.mat(0x2a1a10)); puerta.position.set(-1.0, 0.9, 2.17); g.add(puerta);
  s.add(g); return { g, techo, nieveT, chim, ven };
}
function K_emis(THREE, c, i) { return new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i }); }
function fuego(THREE, K, s, n = 18) {
  const g = new THREE.Group(), sp = []; s.add(g);
  for (let i = 0; i < n; i++) { const f = K.brilloSprite(i % 3 ? '#ff7a20' : '#ffd060', 2, 0.9); f.userData.o = [(Math.random() - 0.5) * 5, Math.random() * 2, (Math.random() - 0.5) * 4, Math.random() * 6]; g.add(f); sp.push(f); }
  const luz = new THREE.PointLight(0xff7a30, 0, 40, 1.3); luz.position.set(0, 3, 3); g.add(luz);
  return { g, mover(t, k) { sp.forEach((f, i) => { const [x, y, z, ph] = f.userData.o; f.visible = k > i / n * 0.8; f.position.set(x * k, 2.2 + y * k + ((t * 2 + ph) % 2) * k, z * k); f.scale.setScalar((1.5 + Math.sin(t * 9 + ph) * 0.5) * (0.6 + k * 1.8)); }); luz.intensity = 400 * k * (0.85 + 0.15 * Math.sin(t * 17)); } };
}

export async function escena(ctx, v) {
  const { THREE, M, K, W, H, renderer, scene: s, cam, texto, dur } = ctx;
  const vert = H > W;
  const noche = !['carpa', 'sos', 'helicoptero'].includes(v);
  bosqueNieve(THREE, M, s, noche);
  const cab = cabana(THREE, M, s); cab.g.position.set(0, 0, -4);
  const fu = fuego(THREE, K, s); fu.g.position.set(0, 0, -4);
  const humo = K.columnaHumo(s, { n: 26, alto: 14, ancho: 2.5, color: '60,60,62', op: 0.6 }); humo.g.position.set(0, 3, -4);
  const anim = { gancho: K.AX + 'm_run_fast_01.max.fbx', solo: 'm_idle_nervous_01.max.fbx', estufa: 'm_crouch_idle.max.fbx', brasa: 'm_idle_look_around_01.max.fbx', sale: K.AX + 'm_run_fast_01.max.fbx',
    cueva: 'm_sit_chair_idle_nervous_01.max.fbx', carpa: 'm_work_table.max.fbx', sos: K.AX + 'm_walk_neutral_01.max.fbx', helicoptero: 'm_wave_01.max.fbx' }[v];
  const p = await K.persona(s, 'Male_Adult_11', anim, 0, 2, 0);
  let brasa = null, carpaG = null, letras = [], h = null, cuevaN = null, estufa = null;
  if (v === 'brasa') { brasa = K.brilloSprite('#ffb040', 0.6, 1); s.add(brasa); }
  if (v === 'carpa' || v === 'sos' || v === 'helicoptero') {   // cabaña quemada + carpa con lonas
    cab.g.visible = false; const neg = M.mat(0x1a1612, { roughness: 1 });
    if (v === 'carpa') for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 2 + Math.random() * 3, 7), neg); l.position.set((Math.random() - 0.5) * 5, 0.2, -4 + (Math.random() - 0.5) * 4); l.rotation.set(Math.PI / 2, Math.random() * 3, 0.2); s.add(l); }
    carpaG = K.carpa(s, 4.5, -1.5, 0x5a7a9a); carpaG.scale.setScalar(1.6); carpaG.rotation.y = -0.6;
  }
  if (v === 'sos' || v === 'helicoptero') {
    const mt = M.mat(0x4a4038, { roughness: 1 }); const seg = (x, z, w, d) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, d), mt); m.position.set(x, 0.05, z); s.add(m); letras.push(m); };
    const L = (ox, oz, c) => { const a = 3.2, b = 1.8;   // letra de 3.2 m de alto
      if (c === 'S') { seg(ox, oz - a / 2, b, 0.35); seg(ox, oz, b, 0.35); seg(ox, oz + a / 2, b, 0.35); seg(ox - b / 2, oz - a / 4, 0.35, a / 2); seg(ox + b / 2, oz + a / 4, 0.35, a / 2); }
      else { seg(ox, oz - a / 2, b, 0.35); seg(ox, oz + a / 2, b, 0.35); seg(ox - b / 2, oz, 0.35, a); seg(ox + b / 2, oz, 0.35, a); } };
    L(-3.2, 6, 'S'); L(0, 6, 'O'); L(3.2, 6, 'S');
  }
  if (v === 'helicoptero') { h = M.helicoptero(0x1f3a5f); h.scale.setScalar(1.5); s.add(h); }
  if (v === 'cueva') { cuevaN = new THREE.Mesh(new THREE.SphereGeometry(1.6, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.mat(0x8a98ac, { side: THREE.DoubleSide, roughness: 1 })); cuevaN.scale.set(1.2, 0.8, 1.0); cuevaN.position.set(0, 0, 2.2); s.add(cuevaN);
    const ab = new THREE.Mesh(new THREE.CircleGeometry(0.75, 16), M.mat(0x0a0e18)); ab.position.set(0, 0.55, 3.79); s.add(ab);
    const l = new THREE.PointLight(0xffc890, 3, 5, 1.3); l.position.set(0.3, 1.0, 2.6); s.add(l); }
  if (v === 'estufa') { // interior: estufa de leña
    cab.g.visible = false; fu.g.visible = false; humo.g.visible = false;
    const pared = M.mat(0x6a4a32, { roughness: 1 }); M.caja(s, 6, 3, 0.2, 0, 1.5, -1.2, pared); M.caja(s, 0.2, 3, 6, -2.5, 1.5, 1.5, pared); M.caja(s, 6, 0.1, 6, 0, 2.9, 1.5, pared);
    estufa = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7, 0.6), M.mat(0x161616, { metalness: 0.5, roughness: 0.6 })); estufa.position.set(0.4, 0.35, -0.6); s.add(estufa);
    const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.3, 10), M.mat(0x222222, { metalness: 0.6 })); tubo.position.set(0.4, 1.8, -0.7); s.add(tubo);
    const boca = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.3), K_emis(THREE, 0xff8a30, 2.5)); boca.position.set(0.4, 0.35, -0.29); s.add(boca);
    const lf = new THREE.PointLight(0xff8a30, 8, 6, 1.4); lf.position.set(0.4, 0.5, 0.1); s.add(lf); estufa.userData.lf = lf;
    const carton = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.02, 0.25), M.mat(0xb08a5a)); carton.position.set(0.35, 0.25, -0.15); s.add(carton);
  }
  await K.esperar(s);
  return t => {
    const k = t / dur; humo.mover(t); p.userData.mixer.setTime(1 + t);
    let kf = 0;
    if (v === 'gancho') { kf = Math.min(1, 0.35 + k); p.position.set(K.lerp(-1.6, 0.4, k), 0, 0.5 + t * 1.5); p.rotation.y = 0.3;
      cam.fov = vert ? 58 : 42; cam.position.set(K.lerp(5, 2.2, K.ease(k)), K.lerp(6, 1.6, K.ease(k)), K.lerp(16, 10, K.ease(k))); cam.lookAt(0, 2.2, -2);
      cam.position.x += Math.sin(t * 40) * 0.03; texto(CAB); }
    else if (v === 'solo') { kf = 0.25; p.position.set(-0.6, 0, 5.0); p.rotation.y = Math.PI * 0.85;
      cam.fov = vert ? 52 : 38; cam.position.set(K.lerp(-2.0, -1.4, k), 1.7, K.lerp(10.5, 9.5, k)); cam.lookAt(-0.3, 1.5, 1.5); texto({ f: 'Sin teléfono · sin vecinos', t: 'Solo', s: 'en el invierno de Alaska' }); }
    else if (v === 'estufa') { p.position.set(0.15, 0, 0.35); p.rotation.y = Math.PI; estufa.userData.lf.intensity = 8 + Math.sin(t * 13) * 2 + k * 6;
      cam.fov = vert ? 52 : 38; cam.position.set(K.lerp(1.9, 1.5, k), 1.5, K.lerp(2.4, 2.0, k)); cam.lookAt(0.3, 0.5, -0.4); texto({ f: 'Una noche helada', t: 'La estufa de leña', s: 'y un pedazo de cartón' }); }
    else if (v === 'brasa') { const C = dur * 0.45; kf = t < C ? 0 : Math.min(1, (t - C) / (dur - C) * 1.3);
      const q = Math.min(1, t / C); brasa.position.set(1.0 - q * 0.9, -4 + 4.7 + Math.sin(q * Math.PI) * 1.2 - q * 1.4, 0.4 - q * 0.2).add(new THREE.Vector3(0, 0, -4)); brasa.position.y = 4.7 + Math.sin(q * Math.PI) * 1.2 - q * 1.6; brasa.visible = t < C * 1.1;
      p.visible = false; cam.fov = vert ? 52 : 38; cam.position.set(K.lerp(4, 3, k), 4.5, 6); cam.lookAt(0.3, 3.3, -4); texto({ f: 'Una brasa', t: 'El techo arde', s: 'en segundos' }); }
    else if (v === 'sale') { kf = 1; p.position.set(-1.0, 0, -1.6 + t * 2.6); p.rotation.y = 0;
      cam.fov = vert ? 55 : 40; cam.position.set(3.2, 1.6, 10); cam.lookAt(-0.5, 1.6, p.position.z - 1); texto({ f: 'Logra salir a la nieve', t: 'Lo pierde todo', s: 'teléfono · radio · comida' }); }
    else if (v === 'cueva') { kf = 0; cab.g.visible = false; p.position.set(0, -0.42, 1.3); p.rotation.y = 0;
      cam.fov = vert ? 60 : 44; cam.position.set(K.lerp(0.5, 0.3, k), 0.95, K.lerp(3.4, 3.1, k)); cam.lookAt(0, 0.6, 1.4); texto({ f: 'Paso 1', t: 'Cueva en la nieve', s: 'para no congelarse' }); }
    else if (v === 'carpa') { p.position.set(3.0, 0, 0.2); p.rotation.y = 1.9;
      cam.fov = vert ? 55 : 40; cam.position.set(K.lerp(1.0, 0.2, k), 2.0, K.lerp(6.5, 5.6, k)); cam.lookAt(3.8, 1.0, -1.2); texto({ f: 'Paso 2 · seis días', t: 'Un refugio', s: 'con lonas y madera' }); }
    else if (v === 'sos') { const sh = Math.min(1, k * 1.3); letras.forEach((l, i) => l.visible = i < Math.ceil(sh * letras.length)); p.position.set(K.lerp(-3.2, 3.2, sh), 0, 6.5); p.rotation.y = Math.PI / 2;
      cam.fov = vert ? 55 : 42; cam.position.set(0, K.lerp(10, 17, K.ease(k)), K.lerp(14, 11, k)); cam.lookAt(0, 0, 6.2); texto({ f: 'Paso 4', t: 'S O S', s: 'letras gigantes en la nieve' }); }
    else { const k2 = Math.min(1, t / (dur * 0.7)); h.position.set(K.lerp(-25, 3, k2), K.lerp(16, 7.5, k2), -9); h.rotation.y = 0; h.userData.rotor.rotation.y = t * 40; h.userData.rc.rotation.x = t * 50;
      p.position.set(0.6, 0, 4.0); p.rotation.y = Math.PI; K.mirarArriba(p, 35);
      cam.fov = vert ? 62 : 45; cam.position.set(1.8, 1.1, 9.0); cam.lookAt(1.5, 4.2, -4); texto({ f: '9 de enero de 2020', t: 'Lo vieron', s: 'Policía estatal de Alaska' }); }
    fu.mover(t, kf); humo.g.visible = kf > 0.05 || v === 'solo'; cab.techo.visible = !(kf > 0.9 && v === 'solo');
    if (cab.ven) cab.ven.material.emissiveIntensity = 1.5 + kf * 3;
    renderer.render(s, cam);
  };
}

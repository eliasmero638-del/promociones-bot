// Banco 2026-01-15 · b4 James Scott (43 días perdido en el Himalaya, 1991-1992).
const CAB = { f: 'Diciembre de 1991', t: 'Himalaya', s: 'Langtang · Nepal' };

function rocaCueva(THREE, M, s) {
  const roca = M.mat(0x4a4642, { roughness: 1, flatShading: true }), nieve = M.mat(0xe6eaf0, { roughness: 0.9, flatShading: true });
  const g = new THREE.Group();
  const techo = new THREE.Mesh(new THREE.DodecahedronGeometry(2.2, 1), roca); techo.scale.set(1.6, 0.55, 1.1); techo.position.set(0, 2.15, -0.9); techo.castShadow = true; g.add(techo);
  const cap = new THREE.Mesh(new THREE.DodecahedronGeometry(2.0, 1), nieve); cap.scale.set(1.5, 0.25, 1.0); cap.position.set(0, 2.7, -1.0); g.add(cap);
  for (const x of [-2.6, 2.4]) { const p = new THREE.Mesh(new THREE.DodecahedronGeometry(1.1, 0), roca); p.position.set(x, 0.6, -0.8); p.castShadow = true; g.add(p); }
  const fondo = new THREE.Mesh(new THREE.DodecahedronGeometry(1.6, 0), roca); fondo.position.set(0, 0.6, -2.4); g.add(fondo);
  // pinos al lado
  for (const [x, z, h] of [[3.8, -1.5, 5], [4.6, 0.6, 4], [-4.2, -1.8, 5.5]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.1, h, 7), M.mat(0x1f3a2a, { roughness: 1 })); c.position.set(x, h / 2, z); c.castShadow = true; g.add(c);
    const cn = new THREE.Mesh(new THREE.ConeGeometry(0.9, h * 0.4, 7), nieve); cn.position.set(x, h * 0.78, z); g.add(cn); }
  s.add(g); return g;
}
function saco(THREE, M) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 1.2, 6, 12), M.mat(0x2a50b8, { roughness: 0.7 })); m.castShadow = true; return m; }
function chocolate(THREE, M, s) {
  const g = new THREE.Group();
  for (let i = 0; i < 2; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.07), M.mat(i ? 0x7a1a1a : 0x6a3a12, { roughness: 0.5 })); b.position.set(i * 0.05 - 0.02, 0.012 + i * 0.022, i * 0.04); b.rotation.y = i * 0.5; g.add(b);
    const f = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.021, 0.071), M.mat(0xd8c070, { metalness: 0.6, roughness: 0.3 })); f.position.copy(b.position); f.position.x += 0.045; f.rotation.y = b.rotation.y; g.add(f); }
  s.add(g); return g;
}

export async function escena(ctx, v) {
  const { THREE, M, K, W, H, renderer, scene: s, cam, texto, dur } = ctx;
  const vert = H > W;
  const tormenta = v === 'gancho' || v === 'tormenta' || v === 'separa';
  const and = K.andesNieve(s, { dia: tormenta ? 'tormenta' : 'tarde', semilla: 5 });
  if (tormenta) { s.fog = new THREE.FogExp2(0x8a929c, v === 'tormenta' ? 0.08 : 0.045); M.cielo(s, '#5a626e', '#9aa2ac'); }
  const anim = { gancho: K.AX + 'm_walk_neutral_01.max.fbx', tormenta: K.AX + 'm_walk_neutral_01.max.fbx', separa: 'm_idle_look_around_02.max.fbx', refugio: 'm_crouch_idle.max.fbx',
    consume: 'm_sit_chair_idle_nervous_01.max.fbx', helicoptero: 'm_idle_look_around_01.max.fbx', saco: 'm_wave_02.max.fbx', dias: 'm_sit_chair_idle_neutral_01.max.fbx' }[v];
  const p = await K.persona(s, 'Male_Adult_04', anim, 0, 0, 180);
  let amigo = null, cueva = null, sc = null, h = null, choc = null, huellas = [];
  if (v === 'tormenta') amigo = await K.persona(s, 'Male_Adult_02', K.AX + 'm_walk_neutral_01.max.fbx', 0.9, -2.2, 180);
  if (v === 'refugio' || v === 'consume' || v === 'dias') { cueva = rocaCueva(THREE, M, s); cueva.position.set(0, 0, -0.6); }
  if (v === 'consume' || v === 'dias') { sc = saco(THREE, M); s.add(sc); }
  if (cueva) { const l = new THREE.PointLight(0xffe0c0, 6, 8, 1.2); l.position.set(0.6, 1.0, 1.6); s.add(l); }
  if (v === 'saco') { sc = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.6, 8, 8), M.mat(0x2a50b8, { side: THREE.DoubleSide, roughness: 0.7 })); s.add(sc); }
  if (v === 'helicoptero' || v === 'saco') { h = M.helicoptero(0xc8202a); h.scale.setScalar(1.4); s.add(h); }
  if (v === 'gancho') choc = chocolate(THREE, M, s);
  if (v === 'separa') for (let i = 0; i < 14; i++) { const f = new THREE.Mesh(new THREE.CircleGeometry(0.09, 8), M.mat(0xa8b0bc)); f.rotation.x = -Math.PI / 2; f.position.set((i % 2) * 0.25 - 0.1, 0.05, -1 - i * 0.6); s.add(f); huellas.push(f); }
  await K.esperar(s);
  const nubeC = new THREE.Vector3();
  return t => {
    const k = t / dur; and.nubes(t, cam.position);
    p.userData.mixer.setTime(1 + t);
    if (v === 'gancho') {
      const C = dur * 0.4; p.position.z = -6 - t * 0.6;
      choc.position.set(0.2, 0.15, 0.8);
      if (t < C) { cam.fov = vert ? 40 : 30; cam.position.set(0.25, K.lerp(0.45, 0.6, t / C), 1.25); cam.lookAt(0.2, 0.15, 0.78); }
      else { const q = K.ease((t - C) / (dur - C)); cam.fov = vert ? 58 : 42; cam.position.set(K.lerp(0.25, 1.2, q), K.lerp(0.6, 2.4, q), K.lerp(1.25, 3.5, q)); cam.lookAt(0, K.lerp(0.2, 1.2, q), K.lerp(0.8, p.position.z, q)); }
      texto(CAB);
    } else if (v === 'tormenta') {
      p.position.z = 1 - t * 0.7; amigo.position.z = -2.2 - t * 0.7; amigo.userData.mixer.setTime(t);
      cam.fov = vert ? 55 : 40; cam.position.set(K.lerp(-1.5, -0.8, k), 1.7, p.position.z + 4.5); cam.lookAt(0.3, 1.3, p.position.z - 2);
      texto({ f: 'Paso de Gosainkunda', t: 'Tormenta de nieve', s: 'todo se vuelve blanco' });
    } else if (v === 'separa') {
      huellas.forEach((f, i) => f.material.opacity = 1);
      cam.fov = vert ? 55 : 40; cam.position.set(K.lerp(3, 1.5, k), K.lerp(3.2, 1.9, k), K.lerp(5, 3.4, k)); cam.lookAt(0, 1.2, -1.5);
      texto({ f: 'Perdió a su amigo', t: 'Solo', s: 'sin mapa ni comida' });
    } else if (v === 'refugio') {
      p.position.set(K.lerp(1.6, 0.2, Math.min(1, k * 1.4)), 0, K.lerp(2.0, -0.3, Math.min(1, k * 1.4))); p.rotation.y = Math.PI * 0.9;
      cam.fov = vert ? 55 : 40; cam.position.set(K.lerp(3.2, 2.4, k), 1.0, K.lerp(4.6, 3.6, k)); cam.lookAt(0, 0.7, -0.6);
      texto({ f: 'Paso 1', t: 'Refugio', s: 'bajo una roca enorme' });
    } else if (v === 'consume' || v === 'dias') {
      p.position.set(0, -0.42, -0.4); p.rotation.y = 0;
      sc.position.set(0, 0.18, 0.2); sc.rotation.x = Math.PI / 2; sc.scale.set(0.9, 0.7, 0.6);
      cam.fov = vert ? 50 : 36; cam.position.set(K.lerp(1.0, 0.6, k), K.lerp(1.35, 1.2, k), K.lerp(2.8, 2.3, k)); cam.lookAt(0, 0.75, -0.4);
      texto(v === 'dias' ? { f: '2 barras de chocolate', t: '43 días', s: 'en el invierno del Himalaya' } : { f: 'Día tras día', t: 'Su cuerpo se consume', s: 'duerme para no gastar energía' });
    } else {
      const k2 = Math.min(1, t / (dur * 0.8)); h.position.set(K.lerp(-30, -6, k2), K.lerp(16, 9, k2), -24); h.rotation.y = 0.3; h.userData.rotor.rotation.y = t * 40; h.userData.rc.rotation.x = t * 50;
      K.mirarArriba(p, 30);
      if (v === 'saco') { const mano = p.getObjectByName('Bip01_R_Hand'); if (mano) { mano.getWorldPosition(nubeC); sc.position.set(nubeC.x + 0.35, nubeC.y - 0.75, nubeC.z + 0.1); sc.rotation.set(0, Math.sin(t * 8) * 0.5, Math.sin(t * 6) * 0.25); const pa = sc.geometry.attributes.position; for (let i = 0; i < pa.count; i++) pa.setZ(i, Math.sin(pa.getX(i) * 5 + pa.getY(i) * 3 + t * 12) * 0.09); pa.needsUpdate = true; sc.geometry.computeVertexNormals(); } }
      cam.fov = vert ? 55 : 40; cam.position.set(1.6, 1.3, 3.8); cam.lookAt(-1.5, 3.2, -8);
      texto(v === 'saco' ? { f: 'Su única oportunidad', t: 'El saco azul', s: 'agitado con sus últimas fuerzas' } : { f: 'Día 43', t: 'Un helicóptero', s: 'sobre las montañas' });
    }
    renderer.render(s, cam);
  };
}

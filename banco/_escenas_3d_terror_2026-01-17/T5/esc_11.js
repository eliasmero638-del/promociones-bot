// ===== T5 · La bruja de Guadalupe (2004): biblioteca de sets y tomas (se antepone a cada esc_N.js) =====
let THREE, M, K, G; const OJO = [0.09, 0.104];
const rnd = s => () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
const RELOJ = (txt, sub = '') => `<div style="position:absolute;left:0;right:0;top:calc(var(--h)*.205);text-align:center;font-family:Osw;font-weight:700;color:#ff2b2b;font-size:calc(var(--k)*62px);letter-spacing:6px;text-shadow:0 0 18px rgba(255,0,0,.75),0 0 4px #000">${txt}${sub ? `<div style="font-size:calc(var(--k)*22px);letter-spacing:3px;color:#ffd9d9;font-weight:600">${sub}</div>` : ''}</div>`;
const RECRE = `<div style="position:absolute;right:4%;top:calc(var(--h)*.03);font-family:Osw;font-size:calc(var(--k)*16px);letter-spacing:2px;color:rgba(255,255,255,.75)">RECREACIÓN</div>`;

function arbol(sc, x, z, h, az) {
  const tr = M.caja(sc, 0.25, h * 0.45, 0.25, x, h * 0.22, z, M.mat(0x2a2018));
  const mh = M.mat(0x16241a, { roughness: 1 });
  for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(h * (0.18 + az() * 0.1), 10, 8), mh); b.position.set(x + (az() - 0.5) * h * 0.4, h * (0.55 + az() * 0.3), z + (az() - 0.5) * h * 0.4); b.castShadow = true; sc.add(b); }
}
/** Calle de colonia mexicana de noche a lo largo de X (z≈0). Casas de 1-2 pisos a ambos lados (z<-6 y z>6), árboles en la banqueta. */
function colonia(sc, semilla = 5) {
  const az = rnd(semilla);
  M.cielo(sc, '#03050b', '#121a2a'); sc.fog = new THREE.FogExp2(0x0a0f18, 0.035);
  sc.add(new THREE.HemisphereLight(0x5068a0, 0x0c0c10, 0.85));
  const luna = new THREE.DirectionalLight(0x7f98e0, 0.9); luna.position.set(-12, 22, 10); luna.castShadow = true; luna.shadow.mapSize.set(2048, 2048);
  Object.assign(luna.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30 }); sc.add(luna);
  M.caja(sc, 160, 0.2, 60, 0, -0.1, 0, M.matTex(M.TEX.concreto(), [40, 15], 0x2c2c30));
  for (const z of [-5.2, 5.2]) M.caja(sc, 160, 0.25, 2.6, 0, 0.05, z, M.matTex(M.TEX.concreto(), [40, 1], 0x6a665e));
  const colores = [0xc9b48a, 0x8fa7b5, 0xb57a6a, 0xd8d0c0, 0x9aa57a, 0xc28f5a];
  for (const lado of [-1, 1]) for (let x = -50; x < 50;) {
    const w = 6 + az() * 3, h = 3 + (az() < 0.35 ? 3 : 0), z = lado * 10;
    M.caja(sc, w - 0.2, h, 7, x + w / 2, h / 2, z, M.matTex(M.TEX.concreto(), [2, 1], colores[Math.floor(az() * colores.length)]));
    M.caja(sc, w - 0.2, 1.4, 0.15, x + w / 2, 0.7, lado * 6.6, M.mat(0x3a3a3a, { metalness: 0.5, roughness: 0.5 }));   // barda/reja
    const fz = z - lado * 3.52;
    M.caja(sc, 1.0, 2.0, 0.06, x + w * 0.3, 1.0, fz, M.mat(0x2a1e16));
    const prende = az() < 0.25;
    M.caja(sc, 1.3, 1.0, 0.06, x + w * 0.7, 1.6, fz, prende ? K.emis(0xffa850, 0.7) : M.mat(0x07080c, { roughness: 0.2 }), false);
    if (h > 4) M.caja(sc, 1.3, 1.0, 0.06, x + w * 0.5, 4.6, fz, M.mat(0x07080c, { roughness: 0.2 }), false);
    x += w;
  }
  for (let x = -44; x < 46; x += 7 + az() * 3) { arbol(sc, x, -5.6, 5 + az() * 2.5, az); if (az() < 0.5) arbol(sc, x + 3, 5.6, 4.5 + az() * 2, az); }
  for (const x of [-24, 6, 30]) {
    M.caja(sc, 0.14, 7, 0.14, x, 3.5, -4.4, M.mat(0x3a3a3a));
    M.caja(sc, 0.5, 0.08, 0.25, x, 6.9, -3.9, K.emis(0xffa040, 2.5), false);
    K.cono(sc, x, 6.85, -3.9, 6.8, 3.0, 0xff9a40, 0.05);
    const l = new THREE.SpotLight(0xff9a48, 90, 16, 0.75, 0.6, 1.4); l.position.set(x, 6.8, -3.9); const tg = new THREE.Object3D(); tg.position.set(x, 0, -1); sc.add(tg); l.target = tg; sc.add(l);
  }
  // cables
  for (const z of [-4.4]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 120, 4), M.mat(0x111111)); c.rotation.z = Math.PI / 2; c.position.set(0, 6.6, z); sc.add(c); }
  // estrellas
  const est = new THREE.Group(); const az2 = rnd(77); for (let i = 0; i < 200; i++) { const e = K.brilloSprite('#cfe0ff', 0.15 + az2() * 0.25, 0.7); e.position.set((az2() - 0.5) * 200, 30 + az2() * 50, -70 - az2() * 20); est.add(e); } sc.add(est);
}
/** Patrulla blanca y negra con torreta (frente hacia +X). pat.torreta(t, on) */
function patrulla(sc) {
  const g = K.carro(sc, 0xe8e8ea, false, true);
  M.caja(g, 2.2, 0.36, 1.84, -0.2, 0.62, 0, M.mat(0x0d1a3a, { roughness: 0.4, metalness: 0.4 }));           // franja azul marino abajo
  const r = M.caja(g, 0.22, 0.14, 1.1, -0.3, 1.62, 0, M.mat(0x222222));
  const rojo = K.emis(0xff1a1a, 0.4), azul = K.emis(0x1a4dff, 0.4);
  const br = M.caja(g, 0.2, 0.12, 0.5, -0.3, 1.74, 0.28, rojo, false), bb = M.caja(g, 0.2, 0.12, 0.5, -0.3, 1.74, -0.28, azul, false);
  const lr = new THREE.PointLight(0xff2020, 0, 14, 1.6); lr.position.set(-0.3, 2, 0.5); g.add(lr);
  const lb = new THREE.PointLight(0x2050ff, 0, 14, 1.6); lb.position.set(-0.3, 2, -0.5); g.add(lb);
  // letrero POLICÍA en las puertas
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; const c = cv.getContext('2d'); c.font = '700 90px Osw'; c.fillStyle = '#0d1a3a'; c.textAlign = 'center'; c.fillText('POLICÍA', 256, 100);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.37), new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false })); p.position.set(-0.2, 1.0, s * 0.905); if (s < 0) p.rotation.y = Math.PI; g.add(p); }
  g.torreta = (t, on = true) => { const f = Math.floor(t * 6) % 2; br.material.emissiveIntensity = on && f ? 4 : 0.3; bb.material.emissiveIntensity = on && !f ? 4 : 0.3; lr.intensity = on && f ? 40 : 0; lb.intensity = on && !f ? 40 : 0; };
  return g;
}
/** La figura negra flotando (mujer con túnica y capa negras, ojos negros). fig.poner(x,y,z,giro,t) */
async function figura(sc, x = 0, z = 0) {
  const p = await K.persona(sc, 'Female_Adult_03', 'f_idle_neutral_01.max.fbx', x, z, 0);
  K.tono(p, 0x8a8a90);
  const tu = K.tunica(sc, p, { color: 0x060608, capa: 0x040405, largo: 1.0 });
  // ojos negros: hijos del hueso de la cabeza (siguen cada giro de la cara)
  const mo = new THREE.MeshBasicMaterial({ color: 0x000000 }), hd = K.huesoDe(p, 'Bip01_Head'); p.userData.mixer.setTime(0); p.updateMatrixWorld(true);
  const ws = new THREE.Vector3(); hd.getWorldScale(ws); const hq = new THREE.Quaternion(); hd.getWorldQuaternion(hq); const hp = new THREE.Vector3(); hd.getWorldPosition(hp);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.0175, 14, 10), mo);
    const w = new THREE.Vector3(s * 0.030, OJO[0], OJO[1]).applyQuaternion(p.quaternion).add(hp); hd.worldToLocal(w); e.position.copy(w);
    e.quaternion.copy(hq.clone().invert().multiply(p.quaternion)); e.scale.set(1.15 / ws.x, 0.85 / ws.y, 0.45 / ws.z); hd.add(e); }
  const pe = { seguir() {} };
  // capucha/velo oscuro
  const ca = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 16, Math.PI * 0.3, Math.PI * 1.4), new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 1, side: THREE.DoubleSide }));
  ca.rotation.y = Math.PI / 2; ca.scale.set(1.0, 1.25, 1.1); const ga = new THREE.Group(); ga.add(ca); const pc = K.pegado(sc, p, 'Bip01_Head', ga, [0, 0.07, -0.005]);
  return {
    p, poner(xx, yy, zz, giro, t) { p.position.set(xx, yy + Math.sin(t * 1.7) * 0.06, zz); p.rotation.y = giro * Math.PI / 180; p.userData.mixer.setTime(1 + t * 0.6); tu.seguir(); pe.seguir(); pc.seguir(); },
  };
}
/** Interior de la patrulla (el conductor mira a +X). Asiento en (0,0,0). Devuelve {tablero, radio}. */
function interior(sc) {
  sc.add(new THREE.HemisphereLight(0x3a4a70, 0x050505, 0.25));
  const neg = M.mat(0x15161a, { roughness: 0.7 }), gris = M.mat(0x2a2c30, { roughness: 0.8 });
  M.caja(sc, 0.6, 0.12, 0.55, 0, 0.42, 0, gris); M.caja(sc, 0.12, 0.8, 0.55, -0.32, 0.8, 0, gris);              // asiento
  M.caja(sc, 0.6, 0.12, 0.55, 0, 0.42, -0.85, gris); M.caja(sc, 0.12, 0.8, 0.55, -0.32, 0.8, -0.85, gris);
  M.caja(sc, 0.5, 0.45, 1.7, 0.95, 0.75, -0.42, neg);                                                          // tablero
  const vol = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.022, 10, 30), neg); vol.position.set(0.62, 0.9, 0); vol.rotation.y = Math.PI / 2; vol.rotation.x = 0.0; vol.rotation.z = 0.45; sc.add(vol);
  M.caja(sc, 0.04, 0.06, 0.25, 0.71, 1.0, 0, K.emis(0x3aa0ff, 0.8), false);
  M.caja(sc, 0.04, 0.07, 0.18, 0.72, 0.86, -0.5, K.emis(0x40ff80, 0.6), false);                                 // radio
  M.caja(sc, 0.05, 1.2, 0.08, 0.88, 1.5, 0.45, neg); M.caja(sc, 0.05, 1.2, 0.08, 0.88, 1.5, -1.3, neg);       // postes
  M.caja(sc, 1.6, 0.06, 1.9, 0.1, 1.78, -0.42, neg);                                                             // techo
  M.caja(sc, 0.08, 1.1, 0.05, 0.1, 1.25, 0.5, M.mat(0x0a0a0c, { transparent: true, opacity: 0.3 }), false);
  const vid = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.85), new THREE.MeshStandardMaterial({ color: 0x8aa0c0, transparent: true, opacity: 0.08, roughness: 0.05, metalness: 0.6 }));
  vid.position.set(1.02, 1.35, -0.42); vid.rotation.y = -Math.PI / 2; vid.rotation.x = 0; sc.add(vid);
  const tab = new THREE.PointLight(0x4a90ff, 1.2, 1.6, 1.5); tab.position.set(0.7, 1.05, 0); sc.add(tab);
  return { vidrio: vid };
}
/** Rayones en el parabrisas (líneas claras que aparecen con k 0..1). */
function rayones(sc, x, y, z) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const tex = new THREE.CanvasTexture(cv);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.8), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  m.position.set(x, y, z); m.rotation.y = -Math.PI / 2; sc.add(m);
  const az = rnd(9), L = []; for (let i = 0; i < 9; i++) { const x0 = 80 + az() * 350, y0 = 80 + az() * 200; L.push([x0, y0, x0 + (az() - 0.5) * 120, y0 + 120 + az() * 150]); }
  return k => { const g = cv.getContext('2d'); g.clearRect(0, 0, 512, 512); g.strokeStyle = 'rgba(230,235,245,.8)'; g.lineWidth = 3;
    L.forEach(([a, b, c, d], i) => { const kk = Math.min(1, Math.max(0, k * 9 - i)); if (kk <= 0) return; g.beginPath(); g.moveTo(a, b); g.lineTo(a + (c - a) * kk, b + (d - b) * kk); g.stroke(); }); tex.needsUpdate = true; };
}
// ---------- utilidades de montaje ----------
const plano = (t, dur, cortes) => { let a = 0; for (let i = 0; i < cortes.length; i++) { const b = cortes[i] * dur; if (t < b) return [i, (t - a) / (b - a)]; a = b; } return [cortes.length, Math.min(1, (t - a) / Math.max(0.01, dur - a))]; };
const sacudir = (cam, amp, t) => { cam.position.x += Math.sin(t * 37) * amp; cam.position.y += Math.sin(t * 53 + 1) * amp; cam.rotation.z += Math.sin(t * 29) * amp * 0.5; };
/** Rama que se sacude (grupo de esferas oscuras) en (x,y,z). r.mover(fuerza, t) */
function rama(sc, x, y, z) {
  const g = new THREE.Group(), mh = M.mat(0x18281c, { roughness: 1 }), az = rnd(31);
  for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.6 + az() * 0.5, 10, 8), mh); b.position.set((az() - 0.5) * 3, (az() - 0.5) * 1.2, (az() - 0.5) * 2); g.add(b); }
  g.position.set(x, y, z); sc.add(g);
  return { g, mover(f, t) { g.rotation.z = Math.sin(t * 19) * 0.06 * f; g.rotation.x = Math.sin(t * 23 + 1) * 0.05 * f; g.position.y = y + Math.sin(t * 31) * 0.05 * f; } };
}
/** Cuarto del reportero de noche: mesa con radio escáner (pantalla verde), lámpara, ventana azul. Silla en (0,0,0.55) mirando a -Z. */
function cuartoReportero(sc) {
  sc.background = new THREE.Color(0x040508); sc.add(new THREE.HemisphereLight(0x405070, 0x101014, 0.25));
  const pared = M.matTex(M.TEX.concreto(), [3, 2], 0x7a6f62), piso = M.matTex(M.TEX.concreto(), [4, 4], 0x4a3a2e);
  M.caja(sc, 8, 0.1, 8, 0, -0.05, 0, piso); M.caja(sc, 8, 3, 0.1, 0, 1.5, -1.2, pared); M.caja(sc, 0.1, 3, 8, -2.4, 1.5, 0, pared);
  M.caja(sc, 1.1, 1.0, 0.05, -1.2, 1.8, -1.14, K.emis(0x1f3558, 0.7), false);
  const mad = M.mat(0x4a3424, { roughness: 0.7 }); M.caja(sc, 1.6, 0.05, 0.8, 0, 0.75, -0.6, mad);
  for (const [x, z] of [[-0.75, -0.95], [0.75, -0.95], [-0.75, -0.25], [0.75, -0.25]]) M.caja(sc, 0.05, 0.75, 0.05, x, 0.375, z, mad);
  M.caja(sc, 0.42, 0.14, 0.26, 0.15, 0.85, -0.75, M.mat(0x1a1a1c, { metalness: 0.4, roughness: 0.5 }));
  const pan = M.caja(sc, 0.2, 0.06, 0.01, 0.1, 0.87, -0.615, K.emis(0x60ff90, 1.2), false);
  const an = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.4, 6), M.mat(0x222222)); an.position.set(0.32, 1.1, -0.8); sc.add(an);
  const lg = new THREE.PointLight(0x60ff90, 0.9, 2, 1.5); lg.position.set(0.1, 0.95, -0.4); sc.add(lg);
  M.caja(sc, 0.04, 0.5, 0.04, -0.6, 1.0, -0.8, M.mat(0x222222)); const pn = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.15, 0.16, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xf0e2c0, emissive: 0xffb060, emissiveIntensity: 1, side: THREE.DoubleSide })); pn.position.set(-0.6, 1.28, -0.8); sc.add(pn);
  const lu = new THREE.PointLight(0xffb070, 4, 5, 1.6); lu.position.set(-0.6, 1.2, -0.6); lu.castShadow = true; sc.add(lu);
  M.caja(sc, 0.45, 0.05, 0.45, 0, 0.47, 0.25, M.mat(0x222226)); M.caja(sc, 0.45, 0.55, 0.05, 0, 0.75, 0.47, M.mat(0x222226));
  return { pan, mover(t) { pan.material.emissiveIntensity = 0.8 + (Math.sin(t * 13) > 0 ? 0.6 : 0); } };
}
/** Ambulancia blanca con torreta roja (frente hacia +X). amb.luces(t) */
function ambulancia(sc) {
  const g = K.furgon(sc, 0xf2f2f0, true);
  M.caja(g, 3.6, 0.25, 2.12, -0.8, 1.2, 0, M.mat(0xc81e1e));
  const r1 = M.caja(g, 0.25, 0.15, 0.5, 0.8, 2.05, 0.5, K.emis(0xff2020, 0.5), false), r2 = M.caja(g, 0.25, 0.15, 0.5, 0.8, 2.05, -0.5, K.emis(0xff2020, 0.5), false);
  const l = new THREE.PointLight(0xff2a2a, 0, 16, 1.5); l.position.set(0.8, 2.6, 0); g.add(l);
  g.luces = t => { const f = Math.floor(t * 5) % 2; r1.material.emissiveIntensity = f ? 4 : 0.3; r2.material.emissiveIntensity = f ? 0.3 : 4; l.intensity = 25 + (f ? 15 : 0); };
  return g;
}
/** Caseta de vigilancia (casilla con ventana iluminada) en (0,0,0), frente hacia +Z. */
function caseta(sc) {
  const g = new THREE.Group(); sc.add(g); const pa = M.matTex(M.TEX.concreto(), [1, 1], 0xd8d0c0);
  M.caja(g, 2.2, 2.4, 2.2, 0, 1.2, 0, pa); M.caja(g, 2.6, 0.15, 2.6, 0, 2.47, 0, M.mat(0x3a3a3a));
  M.caja(g, 1.4, 0.8, 0.05, 0, 1.45, 1.11, K.emis(0xfff0c0, 0.9), false); M.caja(g, 0.05, 0.8, 1.2, 1.11, 1.45, 0, K.emis(0xfff0c0, 0.9), false);
  const l = new THREE.PointLight(0xfff0c0, 8, 6, 1.5); l.position.set(0, 1.8, 0.4); g.add(l); return g;
}
/** Cerro de la Silla (silueta con dos jorobas) al fondo -Z y luces de ciudad abajo. */
function cerroSilla(sc, z = -120) {
  const sh = new THREE.Shape(); sh.moveTo(-160, 0); const P = [[-120, 10], [-80, 30], [-40, 62], [-25, 70], [-10, 48], [0, 44], [12, 52], [30, 78], [45, 66], [80, 38], [120, 14], [160, 0]];
  for (const [x, y] of P) sh.lineTo(x, y); sh.lineTo(160, -5); sh.lineTo(-160, -5);
  const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: 0x0b0f18, fog: false })); m.position.set(0, -2, z); sc.add(m);
  const az = rnd(13), luces = new THREE.Group(); for (let i = 0; i < 260; i++) { const e = K.brilloSprite(az() < 0.7 ? '#ffb060' : '#e8f0ff', 0.25 + az() * 0.3, 0.9); e.position.set((az() - 0.5) * 220, -1 + az() * 3, z * (0.3 + az() * 0.6)); luces.add(e); } sc.add(luces);
}

export async function montar(ctx) {
  ({ THREE, M, K, G } = ctx); const { W, H, renderer, scene: s0, cam, texto, dur } = ctx;
  const sI = new THREE.Scene(); colonia(sI); interior(sI); const poli = await K.persona(sI, 'Police_Male_01', 'm_sit_chair_idle_nervous_01.max.fbx', 0, 0, 90); K.uniformar(poli, { color: [40, 62, 125] }); const radioC = await K.clip('m_cell_phone_talk_01.max.fbx'); let rc = false;colonia(s0); const pat = patrulla(s0); const poste = M.caja(s0, 0.2, 7, 0.2, 6, 3.5, -3.9, M.mat(0x3a3a3a));
  for (const o of [s0, typeof sI !== 'undefined' ? sI : null, typeof sR !== 'undefined' ? sR : null, typeof sA !== 'undefined' ? sA : null, typeof sH !== 'undefined' ? sH : null, typeof sC !== 'undefined' ? sC : null, typeof sS !== 'undefined' ? sS : null, typeof sZ !== 'undefined' ? sZ : null]) if (o) await K.esperar(o);
  return t => { let sc = s0; renderer.toneMappingExposure = 1.2; 
const [p, q] = plano(t, dur, [0.42, 0.75]);
if (p === 0) { sc = sI; if (!rc) { rc = true; K.cambiarClip(poli, radioC); } poli.userData.mixer.setTime(1 + t); cam.fov = 52; cam.position.set(0.85, 1.35, -0.5); cam.lookAt(0, 1.3, 0); sacudir(cam, 0.012, t); }
else if (p === 1) { sc = s0; pat.torreta(t, true); const kk = K.ease(q); pat.position.set(K.lerp(-2, 4.6, kk), 0, K.lerp(1.4, -2.6, kk)); pat.rotation.y = 0.5 * kk; cam.fov = 50; cam.position.set(0, 2, 7); cam.lookAt(pat.position.x, 1, pat.position.z); if (q > 0.85) sacudir(cam, 0.08, t); }
else { sc = sI; poli.userData.mixer.setTime(2); cam.fov = 44; cam.position.set(0.8, 1.25, -0.3); cam.lookAt(0, 1.2, 0); renderer.toneMappingExposure = K.lerp(1.2, 0.05, q); }
if (p < 2) renderer.toneMappingExposure = 1.2;
texto({"f": "Pidió refuerzos", "t": "y todo se apagó"}, '', RECRE);
    renderer.render(sc, cam); };
}

// ===== T6 · Los guardias del antiguo Hospital Militar de Quito: biblioteca de sets y tomas (se antepone a cada esc_N.js) =====
let THREE, M, K, G; const OJO = [0.09, 0.104];
const rnd = s => () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
const RELOJ = (txt, sub = '') => `<div style="position:absolute;left:0;right:0;top:calc(var(--h)*.205);text-align:center;font-family:Osw;font-weight:700;color:#ff2b2b;font-size:calc(var(--k)*62px);letter-spacing:6px;text-shadow:0 0 18px rgba(255,0,0,.75),0 0 4px #000">${txt}${sub ? `<div style="font-size:calc(var(--k)*22px);letter-spacing:3px;color:#ffd9d9;font-weight:600">${sub}</div>` : ''}</div>`;
const RECRE = `<div style="position:absolute;right:4%;top:calc(var(--h)*.03);font-family:Osw;font-size:calc(var(--k)*16px);letter-spacing:2px;color:rgba(255,255,255,.75)">RECREACIÓN</div>`;

// ---------- utilidades de montaje ----------
const plano = (t, dur, cortes) => { let a = 0; for (let i = 0; i < cortes.length; i++) { const b = cortes[i] * dur; if (t < b) return [i, (t - a) / (b - a)]; a = b; } return [cortes.length, Math.min(1, (t - a) / Math.max(0.01, dur - a))]; };
const sacudir = (cam, amp, t) => { cam.position.x += Math.sin(t * 37) * amp; cam.position.y += Math.sin(t * 53 + 1) * amp; cam.rotation.z += Math.sin(t * 29) * amp * 0.5; };
const letrero = (sc, txt, x, y, z, ry = 0, w = 1.0, col = '#1a1a1a', fondo = '#d8d2c0') => {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = fondo; g.fillRect(0, 0, 512, 128); g.font = '700 78px Osw'; g.fillStyle = col; g.textAlign = 'center'; g.fillText(txt, 256, 98);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 })); m.position.set(x, y, z); m.rotation.y = ry; sc.add(m); return m; };
/** Exterior del antiguo hospital de noche: fachada larga de 2 pisos, paredes claras, ventanas con arco, portal al centro, loma y ciudad abajo.
 *  Fachada en z=-12 a lo largo de X (de -30 a 30). ed.ventana(on) prende la ventana especial (x=8, piso 2). */
function edificio(sc) {
  M.cielo(sc, '#04060c', '#18223a'); sc.fog = new THREE.FogExp2(0x0b1120, 0.012);
  sc.add(new THREE.HemisphereLight(0x6a80b0, 0x101014, 1.2));
  const lu = new THREE.DirectionalLight(0x8aa4e8, 0.9); lu.position.set(-10, 25, 15); lu.castShadow = true; lu.shadow.mapSize.set(2048, 2048); Object.assign(lu.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40 }); sc.add(lu);
  M.caja(sc, 200, 0.2, 120, 0, -0.1, 0, M.matTex(M.TEX.concreto(), [40, 30], 0x3a3a3c));
  const pa = M.matTex(M.TEX.concreto(), [12, 2], 0xd8d2c2), zoc = M.mat(0x6a6458), osc = M.mat(0x06070a, { roughness: 0.3 });
  M.caja(sc, 60, 9, 12, 0, 4.5, -18, pa); M.caja(sc, 60.4, 1.0, 12.4, 0, 0.5, -18, zoc); M.caja(sc, 61, 0.5, 12.6, 0, 9.2, -18, M.mat(0x8a3a2a));
  M.caja(sc, 10, 12, 13, 0, 6, -18, pa); const fr = M.caja(sc, 10.6, 1.4, 0.4, 0, 12.4, -11.4, pa);
  let especial = null;
  for (let x = -28; x <= 28; x += 3.2) for (const y of [2.6, 6.6]) {
    if (Math.abs(x) < 4.5 && y < 4) continue;
    const es = Math.abs(x - 7.2) < 0.5 && y > 5;
    const v = M.caja(sc, 1.3, 2.0, 0.1, x, y, -11.95, es ? K.emis(0xfff0c0, 0.05) : osc, false);
    const ar = new THREE.Mesh(new THREE.CircleGeometry(0.65, 16, 0, Math.PI), es ? v.material : osc); ar.position.set(x, y + 1.0, -11.94); sc.add(ar);
    M.caja(sc, 1.6, 0.12, 0.3, x, y - 1.05, -11.85, M.mat(0xbab4a6));
    if (es) especial = v;
  }
  M.caja(sc, 3.0, 4.0, 0.1, 0, 2.0, -11.45, M.mat(0x2a1e14)); const ar = new THREE.Mesh(new THREE.CircleGeometry(1.5, 20, 0, Math.PI), M.mat(0x2a1e14)); ar.position.set(0, 4.0, -11.44); sc.add(ar);
  const pl = new THREE.PointLight(0xfff0c0, 0, 9, 1.5); pl.position.set(7.2, 6.6, -10.5); sc.add(pl);
  for (const x of [-20, -8, 12, 24]) { M.caja(sc, 0.15, 5, 0.15, x, 2.5, -6, M.mat(0x2a2a2a)); M.caja(sc, 0.35, 0.35, 0.35, x, 5.1, -6, K.emis(0xffc070, 2), false);
    const l = new THREE.PointLight(0xffb060, 18, 14, 1.6); l.position.set(x, 4.8, -5.6); sc.add(l); }
  const est = new THREE.Group(); const az2 = rnd(71); for (let i = 0; i < 220; i++) { const e = K.brilloSprite('#cfe0ff', 0.15 + az2() * 0.25, 0.7); e.position.set((az2() - 0.5) * 220, 30 + az2() * 60, -90 - az2() * 20); est.add(e); } sc.add(est);
  const az = rnd(5), ci = new THREE.Group(); for (let i = 0; i < 400; i++) { const e = K.brilloSprite(az() < 0.75 ? '#ffb060' : '#e8f0ff', 0.3 + az() * 0.3, 0.9); e.position.set((az() - 0.5) * 300, -6 - az() * 10, 30 + az() * 120); ci.add(e); } sc.add(ci);
  return { ventana(on) { especial.material.emissiveIntensity = on ? 1.4 : 0.05; pl.intensity = on ? 12 : 0; } };
}
/** Corredor antiguo a lo largo de -Z (de z=8 a z=-30), ancho 3.4 (x de -1.7 a 1.7), alto 4. Arcos a la derecha (patio oscuro), puertas a la izquierda.
 *  focos titilan con co.mover(t). luz = intensidad base. */
function corredor(sc, { luz = 1, letreros = [] } = {}) {
  sc.background = new THREE.Color(0x020306); sc.fog = new THREE.FogExp2(0x020306, 0.06);
  sc.add(new THREE.HemisphereLight(0x8090b0, 0x101010, 0.18 * luz));
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d');
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#8a7f70' : '#3a3530'; g.fillRect(i * 32, j * 32, 32, 32); }
  const tp = new THREE.CanvasTexture(cv); tp.wrapS = tp.wrapT = THREE.RepeatWrapping; tp.repeat.set(2, 20); tp.colorSpace = THREE.SRGBColorSpace;
  M.caja(sc, 3.4, 0.1, 40, 0, -0.05, -11, new THREE.MeshStandardMaterial({ map: tp, roughness: 0.35 }));
  const pa = M.matTex(M.TEX.concreto(), [8, 1], 0xcfc6b2);
  M.caja(sc, 0.2, 4, 40, -1.8, 2, -11, pa); M.caja(sc, 3.8, 0.2, 40, 0, 4.1, -11, pa);
  M.caja(sc, 0.25, 1.2, 40, -1.66, 0.6, -11, M.mat(0x4a5a4a));
  for (let z = 6; z > -30; z -= 3) { M.caja(sc, 0.4, 4, 0.5, 1.8, 2, z, pa); const ar = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.2, 6, 20, Math.PI), pa); ar.rotation.y = Math.PI / 2; ar.position.set(1.8, 2.75, z - 1.5); sc.add(ar); }
  const az = rnd(3);
  for (let z = 4.5; z > -30; z -= 6) { M.caja(sc, 0.08, 2.4, 1.1, -1.68, 1.2, z, M.mat(0x3a2a1c)); M.caja(sc, 0.04, 0.05, 0.05, -1.62, 1.15, z + 0.4, M.mat(0xc0a050, { metalness: 0.8 })); }
  letreros.forEach(([txt, z]) => letrero(sc, txt, -1.67, 2.75, z, Math.PI / 2, 1.0));
  const focos = [];
  for (let z = 3; z > -30; z -= 6) { const b = M.caja(sc, 0.3, 0.12, 0.3, 0, 3.95, z, K.emis(0xffe8c0, 2), false); const l = new THREE.PointLight(0xffdcae, 5 * luz, 7, 1.6); l.position.set(0, 3.6, z); l.castShadow = z === 3; sc.add(l); focos.push([l, b]); }
  return { mover(t) { focos.forEach(([l, b], i) => { const k = (i === 1 && Math.sin(t * 17) > 0.6) || (i === 3 && Math.sin(t * 9 + 1) > 0.8) ? 0.15 : 1; l.intensity = 5 * luz * k; b.material.emissiveIntensity = 2 * k; }); } };
}
/** Oficina de noche: 4 escritorios con monitores (mon[i].on(k) prende), sillas vacías, ventana azul. Centro (0,0), pared del fondo z=-3. */
function oficinaNoche(sc) {
  sc.background = new THREE.Color(0x020306); sc.add(new THREE.HemisphereLight(0x405070, 0x08080a, 0.22));
  M.caja(sc, 10, 0.1, 10, 0, -0.05, 0, M.matTex(M.TEX.concreto(), [4, 4], 0x4a4644)); const pa = M.matTex(M.TEX.concreto(), [3, 1], 0xbab2a2);
  M.caja(sc, 10, 3.6, 0.2, 0, 1.8, -3.1, pa); M.caja(sc, 0.2, 3.6, 10, -4, 1.8, 0, pa); M.caja(sc, 0.2, 3.6, 10, 4, 1.8, 0, pa);
  M.caja(sc, 1.6, 1.6, 0.05, -2.5, 2.0, -2.99, K.emis(0x1a2e50, 0.6), false); for (const x of [-3.3, -2.5, -1.7]) M.caja(sc, 0.06, 1.7, 0.06, x, 2.0, -2.95, M.mat(0xd8d8d4));
  const lu = new THREE.DirectionalLight(0x6a88d0, 0.6); lu.position.set(-2.5, 2.5, -2.5); lu.target.position.set(0, 0, 1); sc.add(lu, lu.target);
  const mad = M.mat(0x5a4632, { roughness: 0.6 }), neg = M.mat(0x18181a, { roughness: 0.5 }), mon = [];
  for (const [x, z] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.0], [1.5, 1.0]]) {
    M.caja(sc, 1.6, 0.05, 0.8, x, 0.76, z, mad); for (const dx of [-0.75, 0.75]) M.caja(sc, 0.05, 0.76, 0.75, x + dx, 0.38, z, mad);
    M.caja(sc, 0.55, 0.4, 0.05, x, 1.08, z - 0.2, neg); M.caja(sc, 0.06, 0.2, 0.06, x, 0.86, z - 0.22, neg);
    const pan = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.34), new THREE.MeshBasicMaterial({ color: 0x050608 })); pan.position.set(x, 1.08, z - 0.172); sc.add(pan);
    M.caja(sc, 0.45, 0.02, 0.15, x, 0.79, z + 0.05, M.mat(0x2a2a2c));
    M.caja(sc, 0.48, 0.06, 0.48, x, 0.48, z + 0.6, neg); M.caja(sc, 0.48, 0.55, 0.06, x, 0.78, z + 0.85, neg);
    const l = new THREE.PointLight(0x9ac8ff, 0, 2.6, 1.6); l.position.set(x, 1.1, z + 0.2); sc.add(l);
    mon.push({ on(k) { pan.material.color.setRGB(0.02 + 0.45 * k, 0.03 + 0.62 * k, 0.05 + 0.9 * k); l.intensity = 3 * k; } });
  }
  return { mon };
}
/** Sala de museo (de día, luz blanca): paredes blancas con cuadros, banca al centro. Pared del fondo z=-4. */
function salaMuseo(sc, { noche = false } = {}) {
  sc.background = new THREE.Color(noche ? 0x030305 : 0xe8e6e0); sc.add(new THREE.HemisphereLight(0xffffff, 0x9a9690, noche ? 0.12 : 1.1));
  if (!noche) { const s = new THREE.DirectionalLight(0xfff8ec, 1.3); s.position.set(3, 7, 5); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); sc.add(s); }
  M.caja(sc, 14, 0.1, 12, 0, -0.05, 0, M.mat(0x9a8a74, { roughness: 0.4 })); const pa = M.mat(noche ? 0x8a8884 : 0xf2f0ea);
  M.caja(sc, 14, 4.5, 0.2, 0, 2.25, -4.1, pa); M.caja(sc, 0.2, 4.5, 12, -5, 2.25, 0, pa); M.caja(sc, 0.2, 4.5, 12, 5, 2.25, 0, pa);
  const cols = [0xc8402a, 0x2a5a8a, 0xe0b030, 0x3a7a4a, 0x8a3a7a, 0x1a1a1a]; let k = 0;
  for (const x of [-3, 0, 3]) { M.caja(sc, 1.6, 1.2, 0.06, x, 1.9, -3.97, M.mat(0x111111)); M.caja(sc, 1.45, 1.05, 0.02, x, 1.9, -3.93, M.mat(cols[k++ % 6])); }
  for (const z of [-1.5, 1.5]) { M.caja(sc, 0.06, 1.2, 1.6, -4.87, 1.9, z, M.mat(0x111111)); M.caja(sc, 0.02, 1.05, 1.45, -4.83, 1.9, z, M.mat(cols[k++ % 6])); }
  M.caja(sc, 2.0, 0.08, 0.5, 0, 0.45, 0.5, M.mat(0x5a4632)); for (const x of [-0.9, 0.9]) M.caja(sc, 0.08, 0.45, 0.45, x, 0.22, 0.5, M.mat(0x2a2a2a));
}
/** Sala de enfermos antigua: camas de hierro en dos filas con sábanas, ventanas altas, luz de luna. Pasillo central a lo largo de Z. */
function salaCamas(sc) {
  sc.background = new THREE.Color(0x020306); sc.fog = new THREE.FogExp2(0x020306, 0.04); sc.add(new THREE.HemisphereLight(0x6070a0, 0x101010, 0.7));
  M.caja(sc, 8, 0.1, 30, 0, -0.05, -8, M.matTex(M.TEX.concreto(), [3, 10], 0x6a6050)); const pa = M.matTex(M.TEX.concreto(), [8, 1], 0xc8c0ae);
  M.caja(sc, 0.2, 5, 30, -4, 2.5, -8, pa); M.caja(sc, 0.2, 5, 30, 4, 2.5, -8, pa); M.caja(sc, 8, 0.2, 30, 0, 5, -8, pa);
  const hi = M.mat(0x2a2c30, { metalness: 0.7, roughness: 0.4 }), sa = M.mat(0xd8d4c8, { roughness: 1 });
  for (let z = 2; z > -22; z -= 2.4) for (const s of [-1, 1]) { const x = s * 2.7;
    M.caja(sc, 1.9, 0.18, 0.95, x, 0.6, z, sa); M.caja(sc, 0.05, 0.9, 0.95, x - s * 0.97, 0.45, z, hi); M.caja(sc, 0.05, 0.6, 0.95, x + s * 0.97, 0.3, z, hi); M.caja(sc, 0.4, 0.1, 0.6, x - s * 0.7, 0.75, z, sa);
    if (s < 0) { M.caja(sc, 0.1, 1.8, 0.7, -3.92, 3.4, z + 1.2, K.emis(0x24406a, 0.5), false); } }
  const lu = new THREE.SpotLight(0x8aa4ff, 80, 30, 0.8, 0.8, 1.2); lu.position.set(-3.5, 4.5, -4); lu.target.position.set(1, 0, -6); lu.castShadow = true; sc.add(lu, lu.target);
}
/** Persona tenue/transparente (fantasma). op = opacidad. */
function fantasma(p, op = 0.45, color = null) { p.traverse(o => { if (!o.isMesh) return; const ms = Array.isArray(o.material) ? o.material : [o.material]; const n = ms.map(m => { const c = m.clone(); c.transparent = true; c.opacity = op; c.depthWrite = false; if (color) c.color = new THREE.Color(color); return c; }); o.material = Array.isArray(o.material) ? n : n[0]; }); return p; }
/** Monja (mujer con hábito negro, toca blanca), opcionalmente transparente. */
async function monja(sc, x = 0, z = 0, op = 0.5) {
  const p = await K.persona(sc, 'Female_Adult_02', 'f_idle_neutral_01.max.fbx', x, z, 0); K.tono(p, 0xb0b4bc);
  const tu = K.tunica(sc, p, { color: 0x0c0c10, largo: 1.0 });
  const ca = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 16, Math.PI * 0.3, Math.PI * 1.4), new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 1, side: THREE.DoubleSide }));
  ca.rotation.y = Math.PI / 2; ca.scale.set(1.0, 1.25, 1.1); const ga = new THREE.Group(); ga.add(ca);
  const bl = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 8, 30, Math.PI * 1.2), M.mat(0xeeeeea)); bl.rotation.z = -Math.PI * 0.1; bl.position.set(0, 0.03, 0.05); ga.add(bl);
  const pc = K.pegado(sc, p, 'Bip01_Head', ga, [0, 0.07, -0.005]);
  const fl = new THREE.PointLight(0xb0c8ff, 3, 4, 1.5); sc.add(fl);
  return { p, async transparente() { fantasma(p, op); fantasma(tu.g, op); fantasma(ga, op); }, poner(xx, yy, zz, giro, t) { p.position.set(xx, yy, zz); p.rotation.y = giro * Math.PI / 180; p.userData.mixer.setTime(1 + t * 0.5); tu.seguir(); pc.seguir(); fl.position.set(xx, 2.0, zz + 1.0); } };
}
/** Sombra negra (silueta humana negra sin rasgos). */
async function sombra(sc, x = 0, z = 0) { const p = await K.persona(sc, 'Male_Adult_03', 'all_animations_max_motextr_xy/m_walk_slow_01.max.fbx', x, z, 90); const mb = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.92, depthWrite: false }); p.traverse(o => { if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map(() => mb) : mb; }); return p; }
/** Guardia con linterna (gris). */
async function guardia(sc, anim, x = 0, z = 0, giro = 0, quien = 'Security_Male_01') { const p = await K.persona(sc, quien, anim, x, z, giro); if (quien !== 'Security_Male_01') K.uniformar(p, { color: [70, 74, 82] }); return p; }
/** Ascensor: pared con puertas que se abren (as.abrir(k)), cabina iluminada. Puertas en z=0 mirando a +Z, centro x=0. */
function ascensor(sc) {
  sc.background = new THREE.Color(0x030305); sc.add(new THREE.HemisphereLight(0x8090a0, 0x101010, 0.25));
  M.caja(sc, 10, 0.1, 10, 0, -0.05, 3, M.mat(0x6a5a48, { roughness: 0.3 })); M.caja(sc, 10, 4, 0.2, 0, 2, -0.1, M.mat(0xb8a888));
  M.caja(sc, 1.6, 2.4, 1.6, 0, 1.2, -1.0, M.mat(0xc8b890, { metalness: 0.5, roughness: 0.4, side: THREE.BackSide }));
  const li = new THREE.PointLight(0xfff0d0, 0, 3, 1.5); li.position.set(0, 2.2, -1.0); sc.add(li);
  const ac = M.mat(0x9a9a98, { metalness: 0.9, roughness: 0.3 }); const p1 = M.caja(sc, 0.62, 2.2, 0.06, -0.31, 1.1, 0.02, ac), p2 = M.caja(sc, 0.62, 2.2, 0.06, 0.31, 1.1, 0.02, ac);
  M.caja(sc, 1.5, 0.12, 0.08, 0, 2.3, 0.05, M.mat(0x6a5a3a, { metalness: 0.6 })); const ind = M.caja(sc, 0.3, 0.12, 0.03, 0, 2.55, 0.06, K.emis(0xff8020, 1), false);
  const pl = new THREE.PointLight(0xffd8a0, 5, 8, 1.6); pl.position.set(1.5, 3, 2.5); sc.add(pl);
  return { abrir(k) { p1.position.x = -0.31 - 0.6 * k; p2.position.x = 0.31 + 0.6 * k; li.intensity = 4 * k + 0.2; } };
}
/** Onda de audio y palabra (HTML, mitad de arriba). */
const ONDA = (k, palabra = '') => { let b = ''; for (let i = 0; i < 40; i++) { const h = 6 + Math.abs(Math.sin(i * 1.7 + k * 30) * Math.sin(i * 0.31)) * (palabra ? 70 : 18); b += `<div style="width:calc(var(--k)*7px);height:calc(var(--k)*${h.toFixed(0)}px);background:#ff3b3b;border-radius:3px"></div>`; }
  return `<div style="position:absolute;left:8%;right:8%;top:calc(var(--h)*.30);display:flex;gap:calc(var(--k)*4px);align-items:center;justify-content:center">${b}</div>` + (palabra ? `<div style="position:absolute;left:0;right:0;top:calc(var(--h)*.38);text-align:center;font-family:Osw;font-weight:700;color:#fff;font-size:calc(var(--k)*70px);text-shadow:0 0 20px rgba(255,0,0,.8)">${palabra}</div>` : ''); };

export async function montar(ctx) {
  ({ THREE, M, K, G } = ctx); const { W, H, renderer, scene: s0, cam, texto, dur } = ctx;
  const sK = new THREE.Scene(); const co = corredor(sK, { letreros: [['CAPILLA', -7.5], ['MORGUE', -19.5]] });const vs = []; for (let i = 0; i < 5; i++) vs.push(await K.persona(sK, ['Male_Adult_01', 'Female_Adult_01', 'Male_Adult_04', 'Female_Adult_05', 'Male_Adult_10'][i], i % 2 ? 'f_idle_look_around_01.max.fbx' : 'm_idle_look_around_0' + (1 + i % 3) + '.max.fbx', (i % 2 ? 0.6 : -0.5), -2 - i * 0.9, 180)); const lv = [K.linterna(sK, vs[0], 9), K.linterna(sK, vs[2], 9)];
  for (const o of [typeof s0 !== 'undefined' ? s0 : null, typeof sO !== 'undefined' ? sO : null, typeof sK !== 'undefined' ? sK : null, typeof sW !== 'undefined' ? sW : null, typeof sM !== 'undefined' ? sM : null, typeof sN !== 'undefined' ? sN : null, typeof sR !== 'undefined' ? sR : null, typeof sE !== 'undefined' ? sE : null, typeof sV !== 'undefined' ? sV : null]) if (o) await K.esperar(o);
  return t => { let sc = s0; renderer.toneMappingExposure = 1.2; 
const [p, q] = plano(t, dur, [0.5]); sc = sK; co.mover(t); vs.forEach((v, i) => { v.userData.mixer.setTime(t + i); v.position.z = -2 - i * 0.9 - t * 0.25; }); lv.forEach(l => l.seguir(0.25));
if (p === 0) { cam.fov = 46; cam.position.set(0.2, 1.7, -9.5 - t * 0.25); cam.lookAt(0, 1.4, -2); }
else { cam.fov = 40; cam.position.set(1.2, 2.2, 1 - t * 0.25); cam.lookAt(0, 1.2, -6); }
texto({"f": "2016", "t": "Ecos de un Edificio", "s": "Recorridos de noche"}, '', RECRE);
    renderer.render(sc, cam); };
}

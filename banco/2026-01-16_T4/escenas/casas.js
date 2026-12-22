// Casas embrujadas (terror real, 22-dic): casa inglesa de noche, cuarto de niños, sala años 70, edificio de Madrid
// con lluvia, piso con armario/crucifijo/pasillo, aula con ouija, oficina de policía de noche, HUD con hora roja.
import * as THREE from 'three';
import * as M from './motor.js';
import * as G from './gente.js';
import * as K from './kit.js';

export const az = (s0 = 11) => { let s = s0; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; };
const emis = K.emis;
function texCanvas(w, h, dib, rep = null) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; dib(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t;
}
export const papel = (base = '#8a6a3c', dibujo = 'rgba(60,30,10,0.35)', rep = [5, 2]) => texCanvas(128, 128, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 128, 128); g.fillStyle = dibujo;
  for (let y = 0; y < 128; y += 32) for (let x = (y / 32 % 2) * 16; x < 128; x += 32) { g.beginPath(); g.ellipse(x + 8, y + 8, 6, 9, 0, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(255,240,200,0.08)'; for (let x = 0; x < 128; x += 16) g.fillRect(x, 0, 2, 128);
}, rep);
export const madera = (rep = [4, 4], base = '#5a3a22') => texCanvas(128, 128, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 128, 128); const r = az(4);
  for (let y = 0; y < 128; y += 16) { g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, y, 128, 1.5); for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(255,220,170,${0.04 + r() * 0.05})`; g.fillRect(r() * 128, y + r() * 14, 30 + r() * 60, 1); } }
}, rep);
const box = (sc, w, h, d, x, y, z, m, s = true) => M.caja(sc, w, h, d, x, y, z, m, s);

// ---------------------------------------------------------------- HUD estilo "tras.de.ti": hora roja grande + lugar
/** HTML extra para texto(): hora en rojo (arriba a la izquierda), fecha/lugar en blanco y aviso RECREACIÓN. */
export function hud({ hora = null, fecha = null, lugar = null, recre = true, parpadeo = 0 } = {}) {
  let h = '<div style="position:absolute;left:7%;top:calc(var(--h)*0.075);font-family:Osw;text-shadow:0 3px 14px rgba(0,0,0,.9)">';
  if (hora) h += `<div style="color:#ff2a2a;font-weight:700;font-size:calc(var(--k)*92px);line-height:1;letter-spacing:3px;text-shadow:0 0 18px rgba(255,0,0,.55),0 3px 10px #000">${parpadeo ? hora.replace(':', '<span style="opacity:.25">:</span>') : hora}</div>`;
  if (fecha) h += `<div style="color:#fff;font-weight:600;font-size:calc(var(--k)*26px);letter-spacing:2px;text-transform:uppercase;margin-top:6px">${fecha}</div>`;
  if (lugar) h += `<div style="color:#d9d9d9;font-weight:400;font-size:calc(var(--k)*22px);letter-spacing:1px;text-transform:uppercase">${lugar}</div>`;
  h += '</div>';
  if (recre) h += '<div style="position:absolute;right:6%;top:calc(var(--h)*0.08);font-family:Osw;color:rgba(255,255,255,.55);font-size:calc(var(--k)*17px);letter-spacing:2px">RECREACIÓN</div>';
  return h;
}
/** Texto grande en pantalla (mitad de arriba, nunca en la franja de subtítulos). */
export function cartel(txt, { y = 0.30, color = '#ff2a2a', tam = 64 } = {}) {
  return `<div style="position:absolute;left:5%;right:5%;top:calc(var(--h)*${y});text-align:center;font-family:Osw;font-weight:700;font-size:calc(var(--k)*${tam}px);line-height:1.05;color:${color};text-transform:uppercase;text-shadow:0 0 20px rgba(0,0,0,.9),0 3px 8px #000">${txt}</div>`;
}
/** Planos: lista de pesos → devuelve {i, k} (plano actual y avance 0..1) para el tiempo t. */
export function plano(pesos, t, dur) {
  const tot = pesos.reduce((a, b) => a + b, 0); let acc = 0;
  for (let i = 0; i < pesos.length; i++) { const d = pesos[i] / tot * dur; if (t < acc + d || i === pesos.length - 1) return { i, k: Math.min(1, (t - acc) / d), t0: acc, d }; acc += d; }
}
export const sac = (t, f = 1) => [Math.sin(t * 37) * 0.01 * f, Math.sin(t * 29 + 1) * 0.008 * f];   // temblor de cámara

// ---------------------------------------------------------------- personas
export async function nino(sc, quien, anim, x, z, giro) { return K.personaNino(sc, quien, anim, x, z, giro); }
/** Silueta negra (aparición): persona teñida de negro, semitransparente. */
export function sombra(p, op = 0.85) {
  p.traverse(o => { if (!o.isMesh) return; const m = new THREE.MeshBasicMaterial({ color: 0x020203, transparent: true, opacity: op, depthWrite: op > 0.6 }); o.material = Array.isArray(o.material) ? o.material.map(() => m) : m; });
  p.userData.op = (v) => p.traverse(o => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach(mm => mm.opacity = v); });
  return p;
}

// ---------------------------------------------------------------- reloj digital rojo 3D (radio-reloj)
export function relojDigital(sc, x, y, z, giro = 0) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = giro; sc.add(g);
  box(g, 0.26, 0.11, 0.12, 0, 0.055, 0, M.mat(0x1a1612, { roughness: 0.4 }));
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 96; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.075), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); pan.position.set(0, 0.058, 0.061); g.add(pan);
  const l = new THREE.PointLight(0xff2020, 0.6, 1.2, 1.5); l.position.set(0, 0.07, 0.15); g.add(l);
  let ult = '';
  return { g, poner(txt) { if (txt === ult) return; ult = txt; const c = cv.getContext('2d'); c.fillStyle = '#0a0202'; c.fillRect(0, 0, 256, 96); c.font = '700 78px Osw'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#ff0000'; c.shadowBlur = 16; c.fillStyle = '#ff2a1a'; c.fillText(txt, 128, 52); tex.needsUpdate = true; } };
}

// ---------------------------------------------------------------- 1. casa inglesa de noche (Enfield)
/** Casa pareada de ladrillo de dos pisos (años 30) de noche, frente hacia +Z, centro (0,0,-6). Calle en z≈4.
 *  Devuelve {ventana(i, on)} i: 0 = arriba izq (cuarto de los niños), 1 = arriba der, 2 = abajo izq (sala), 3 = abajo der; vecino: 4. */
export function casaInglesa(sc, { lluvia = false } = {}) {
  M.cielo(sc, '#03050c', '#18213a'); sc.fog = new THREE.FogExp2(0x0a0f1c, 0.03);
  sc.add(new THREE.HemisphereLight(0x5a72a8, 0x141418, 0.55));
  const luna = new THREE.DirectionalLight(0x8aa4ff, 1.1); luna.position.set(-12, 20, 14); luna.castShadow = true; luna.shadow.mapSize.set(2048, 2048);
  Object.assign(luna.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20 }); sc.add(luna);
  box(sc, 120, 0.2, 80, 0, -0.1, 0, M.matTex(M.TEX.arena(), [40, 30], 0x2a3424));
  box(sc, 120, 0.05, 7, 0, 0.02, 5, M.matTex(M.TEX.concreto(), [30, 2], 0x2c2c30));
  box(sc, 120, 0.15, 2, 0, 0.07, 1.2, M.matTex(M.TEX.concreto(), [40, 1], 0x5a5852));
  const lad = M.matTex(M.TEX.ladrillo(), [4, 3], 0x8a5a48), lad2 = M.matTex(M.TEX.ladrillo(), [4, 3], 0x7a5446), techo = M.mat(0x2a2422, { roughness: 0.9 });
  const ventanas = [];
  for (const [x0, m, esV] of [[-4.5, lad, false], [4.5, lad2, true]]) {
    box(sc, 9, 6, 7, x0, 3, -6, m);
    const r = new THREE.Mesh(new THREE.ConeGeometry(6.6, 3, 4, 1), techo); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, 0.78); r.position.set(x0, 7.5, -6); r.castShadow = true; sc.add(r);
    box(sc, 0.7, 1.4, 0.7, x0 + (esV ? 2.5 : -2.5), 8.6, -6.5, lad);
    // ventanas: arriba (y 4.4) y abajo (y 1.6) con marco blanco
    for (const [xx, yy] of [[x0 - 2.2, 4.4], [x0 + 2.0, 4.4], [x0 - 2.2, 1.6], [x0 + 1.6, 1.6]]) {
      box(sc, 1.9, 1.5, 0.1, xx, yy, -2.48, M.mat(0xf0ece2), false);
      const vid = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.3), new THREE.MeshStandardMaterial({ color: 0x0a0c12, emissive: 0xffa848, emissiveIntensity: 0, roughness: 0.2 }));
      vid.position.set(xx, yy, -2.42); sc.add(vid);
      box(sc, 0.06, 1.3, 0.04, xx, yy, -2.4, M.mat(0xf0ece2), false); box(sc, 1.7, 0.06, 0.04, xx, yy + 0.2, -2.4, M.mat(0xf0ece2), false);
      const pl = new THREE.PointLight(0xffa848, 0, 7, 1.6); pl.position.set(xx, yy, -1.6); sc.add(pl);
      ventanas.push({ vid, pl });
    }
    // puerta y porche
    box(sc, 1.0, 2.1, 0.08, x0 + (esV ? 3.6 : -0.2) - (esV ? 0 : 0), 1.05, -2.44, M.mat(esV ? 0x2a3a2a : 0x5a1e1a, { roughness: 0.5 }), false);
    box(sc, 1.6, 0.12, 1.0, x0 + (esV ? 3.6 : -0.2), 2.4, -2.0, M.mat(0xe8e4da));
  }
  // cerco bajo y portón
  box(sc, 18, 0.6, 0.2, 0, 0.3, 0.2, M.matTex(M.TEX.ladrillo(), [8, 1], 0x6a4438));
  // poste de luz naranja
  for (const x of [-9, 10]) {
    box(sc, 0.14, 5.5, 0.14, x, 2.75, 2.1, M.mat(0x2a2a2a)); box(sc, 0.5, 0.15, 0.3, x, 5.5, 2.5, emis(0xffa040, 3), false);
    K.cono(sc, x, 5.45, 2.5, 5.4, 2.8, 0xffa050, 0.06);
    const l = new THREE.SpotLight(0xffa85a, 90, 16, 0.75, 0.6, 1.4); l.position.set(x, 5.4, 2.5); const tg = new THREE.Object3D(); tg.position.set(x, 0, 2); sc.add(tg); l.target = tg; sc.add(l);
  }
  const arb = az(3);
  for (let i = 0; i < 14; i++) { const x = (arb() - 0.5) * 70, z = -16 - arb() * 25; const h = 6 + arb() * 6;
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.25, h, 6), M.mat(0x1e1814)); tr.position.set(x, h / 2, z); sc.add(tr);
    const co = new THREE.Mesh(new THREE.SphereGeometry(2 + arb() * 1.5, 8, 6), M.mat(0x111a12)); co.position.set(x, h, z); sc.add(co); }
  for (const x of [-18, 18]) { box(sc, 9, 6, 7, x, 3, -6, M.matTex(M.TEX.ladrillo(), [4, 3], 0x5a4038)); const r = new THREE.Mesh(new THREE.ConeGeometry(6.6, 3, 4, 1), techo); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, 0.78); r.position.set(x, 7.5, -6); sc.add(r); }
  const ll = lluvia ? K.lluvia(sc, { n: 2500, ancho: 30, alto: 16, op: 0.35 }) : null;
  return {
    ventana(i, on) { const v = ventanas[i]; if (!v) return; v.vid.material.emissiveIntensity = on ? 0.9 * on : 0; v.pl.intensity = on ? 5 * on : 0; },
    lluvia(t) { ll && ll.mover(t, { x: 0, y: 0, z: 0 }); },
  };
}

// ---------------------------------------------------------------- 2. cuarto de los niños (camas, cómoda que se mueve)
/** Cuarto 4.4 x 4 (x -2.2..2.2, z -2..2), puerta en la pared derecha (x=2.2, z≈1), ventana izquierda con luna.
 *  Camas: izq (x -1.4) y der (x 1.4) con la cabecera contra la pared del fondo. Cómoda en el fondo (x 0, z -1.75).
 *  Devuelve {comoda (grupo; muévelo en z), luz(on), reloj}. */
export function cuartoNinos(sc) {
  sc.background = new THREE.Color(0x020204);
  const hemi = new THREE.HemisphereLight(0x6a7ab0, 0x181410, 0.45); sc.add(hemi);
  const pared = new THREE.MeshStandardMaterial({ map: papel('#7a8a6a', 'rgba(40,50,30,0.35)', [4, 2]), roughness: 0.9 });
  const piso = new THREE.MeshStandardMaterial({ map: madera([3, 3], '#4a3020'), roughness: 0.7 });
  box(sc, 4.4, 0.1, 4.4, 0, -0.05, 0, piso); box(sc, 4.4, 2.6, 0.1, 0, 1.3, -2.1, pared);
  box(sc, 0.1, 2.6, 4.4, -2.2, 1.3, 0, pared); box(sc, 0.1, 2.6, 4.4, 2.2, 1.3, 0, pared); box(sc, 4.4, 0.1, 4.4, 0, 2.6, 0, M.mat(0xd8d2c4));
  // ventana izquierda con luna y cortinas
  box(sc, 0.05, 1.1, 1.2, -2.16, 1.55, 0.4, emis(0x1c2848, 0.7), false);
  box(sc, 0.06, 1.25, 0.06, -2.13, 1.55, 0.4, M.mat(0xe8e4da), false); box(sc, 0.06, 0.06, 1.3, -2.13, 1.55, 0.4, M.mat(0xe8e4da), false);
  for (const z of [-0.35, 1.15]) box(sc, 0.06, 1.6, 0.35, -2.1, 1.45, z, M.mat(0x6a2a28, { roughness: 1 }));
  const luna = new THREE.SpotLight(0x7f9cff, 45, 9, 0.6, 0.7, 1.2); luna.position.set(-2.6, 2.1, 0.4); const tl = new THREE.Object3D(); tl.position.set(0.6, 0, -0.2); sc.add(tl); luna.target = tl; luna.castShadow = true; sc.add(luna);
  // puerta (entreabierta, luz del pasillo)
  box(sc, 0.06, 2.05, 0.9, 2.16, 1.02, 1.2, M.mat(0x6a4a30, { roughness: 0.6 }));
  const pas = new THREE.PointLight(0xffc890, 0, 4, 1.6); pas.position.set(2.0, 1.9, 1.2); sc.add(pas);
  // camas
  const colcha = [M.mat(0x8a3a3a, { roughness: 1 }), M.mat(0x3a4a7a, { roughness: 1 })];
  [-1.45, 1.45].forEach((x, i) => {
    box(sc, 0.95, 0.35, 1.95, x, 0.25, -0.95, M.mat(0x5a3a22)); box(sc, 0.9, 0.16, 1.9, x, 0.5, -0.95, M.mat(0xe8e2d4, { roughness: 1 }));
    box(sc, 0.98, 0.1, 1.5, x, 0.6, -0.7, colcha[i]); box(sc, 0.6, 0.12, 0.35, x, 0.62, -1.7, M.mat(0xf2eee4, { roughness: 1 }));
    box(sc, 1.0, 0.9, 0.08, x, 0.55, -1.95, M.mat(0x4a2e1a));
  });
  // cómoda (grupo) en el fondo, entre las camas
  const comoda = new THREE.Group(); comoda.position.set(0, 0, -1.78); sc.add(comoda);
  const md = new THREE.MeshStandardMaterial({ map: madera([1, 1], '#6a4428'), roughness: 0.55 });
  box(comoda, 0.85, 1.05, 0.48, 0, 0.525, 0, md);
  for (let i = 0; i < 3; i++) { box(comoda, 0.75, 0.26, 0.02, 0, 0.22 + i * 0.32, 0.245, M.mat(0x7a5030, { roughness: 0.5 })); for (const x of [-0.2, 0.2]) box(comoda, 0.08, 0.03, 0.03, x, 0.22 + i * 0.32, 0.27, M.mat(0xc8a858, { metalness: 0.7, roughness: 0.3 }), false); }
  box(comoda, 0.12, 0.25, 0.12, -0.25, 1.17, 0, M.mat(0xd8c8a0)); // figura
  const reloj = relojDigital(comoda, 0.2, 1.05, 0.05);
  // lámpara de techo
  const foco = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8), new THREE.MeshStandardMaterial({ color: 0xf4ead0, emissive: 0xffd8a0, emissiveIntensity: 0 })); foco.position.set(0, 2.35, 0); sc.add(foco);
  const lt = new THREE.PointLight(0xffd8a0, 0, 7, 1.4); lt.position.set(0, 2.2, 0); lt.castShadow = true; sc.add(lt);
  // juguetes en el piso
  const r = az(9); const piezas = [];
  for (let i = 0; i < 10; i++) { const c = [0xd8261e, 0x1e5ad8, 0xf2c21e, 0x2aa84a][i % 4]; const p = box(sc, 0.06, 0.04, 0.12, -1 + r() * 2, 0.02, 0.4 + r() * 1.2, M.mat(c, { roughness: 0.4 }), false); p.rotation.y = r() * 3; piezas.push(p); }
  return { comoda, reloj, piezas, luz(on) { lt.intensity = on ? 7 : 0; foco.material.emissiveIntensity = on ? 1.5 : 0; hemi.intensity = on ? 0.6 : 0.45; }, pasillo(on) { pas.intensity = on ? 5 : 0; } };
}

// ---------------------------------------------------------------- 3. sala inglesa años 70 (silla que se desliza)
/** Sala 6 x 5 (x -3..3, z -2.5..2.5). Puerta a la cocina en la pared del fondo (x 1.8). Sillón en la esquina (x -2.3, z -1.9).
 *  Silla de cocina movible (grupo) que empieza en (0.4, 0.6). Sofá contra la pared izquierda. Devuelve {silla, sillon, luz(k)}. */
export function salaInglesa(sc) {
  sc.background = new THREE.Color(0x030303);
  const hemi = new THREE.HemisphereLight(0xffe0b0, 0x201810, 0.3); sc.add(hemi);
  const pared = new THREE.MeshStandardMaterial({ map: papel('#8a5a2a', 'rgba(70,30,0,0.4)', [6, 2]), roughness: 0.9 });
  box(sc, 6, 0.1, 5, 0, -0.05, 0, M.mat(0x5a3a2a, { roughness: 1 }));
  box(sc, 5, 0.02, 3.4, 0, 0.01, 0, M.mat(0x7a2e22, { roughness: 1 }), false); // alfombra
  box(sc, 6, 2.6, 0.1, 0, 1.3, -2.5, pared); box(sc, 0.1, 2.6, 5, -3, 1.3, 0, pared); box(sc, 0.1, 2.6, 5, 3, 1.3, 0, pared); box(sc, 6, 0.1, 5, 0, 2.6, 0, M.mat(0xd8d0c0));
  // vano a la cocina (negro, con luz tenue)
  box(sc, 1.0, 2.05, 0.12, 1.8, 1.02, -2.46, M.mat(0x050505), false);
  const coc = new THREE.PointLight(0x9ab0d0, 1.2, 3, 1.6); coc.position.set(1.8, 1.4, -3.2); sc.add(coc);
  // sillón en la esquina (el de "Bill")
  const sillon = new THREE.Group(); sillon.position.set(-2.25, 0, -1.85); sillon.rotation.y = Math.PI / 4; sc.add(sillon);
  const tela = M.mat(0x5a6a3a, { roughness: 1 });
  box(sillon, 0.85, 0.42, 0.8, 0, 0.21, 0, tela); box(sillon, 0.85, 0.65, 0.2, 0, 0.72, -0.32, tela); for (const x of [-0.42, 0.42]) box(sillon, 0.16, 0.6, 0.8, x, 0.3, 0, tela);
  // sofá
  const so = M.mat(0x8a6a3a, { roughness: 1 });
  box(sc, 0.85, 0.42, 2.2, -2.5, 0.21, 0.6, so); box(sc, 0.22, 0.75, 2.2, -2.85, 0.6, 0.6, so);
  // televisor 70s sobre mueble
  box(sc, 1.0, 0.55, 0.45, 2.3, 0.28, 0.4, M.mat(0x4a2e1a)); box(sc, 0.75, 0.55, 0.5, 2.3, 0.83, 0.4, M.mat(0x3a2a1e)); box(sc, 0.02, 0.4, 0.5, 2.04, 0.84, 0.4, M.mat(0x1a2020, { roughness: 0.15, metalness: 0.4 }));
  // lámpara de pie
  box(sc, 0.04, 1.5, 0.04, -2.6, 0.75, -0.8, M.mat(0x8a7040, { metalness: 0.6 }));
  const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 0.3, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xf0e2c0, emissive: 0xffc880, emissiveIntensity: 0.5, side: THREE.DoubleSide })); pan.position.set(-2.6, 1.55, -0.8); sc.add(pan);
  const lp = new THREE.PointLight(0xffc880, 3.2, 6, 1.5); lp.position.set(-2.6, 1.5, -0.8); lp.castShadow = true; sc.add(lp);
  // cuadro y reloj de pared
  box(sc, 0.8, 0.55, 0.04, 0, 1.7, -2.43, M.mat(0x4a3220)); box(sc, 0.68, 0.43, 0.02, 0, 1.7, -2.4, M.mat(0x6a7a6a));
  // silla de cocina (grupo)
  const silla = new THREE.Group(); silla.position.set(0.4, 0, 0.6); sc.add(silla);
  const ms = new THREE.MeshStandardMaterial({ map: madera([1, 1], '#7a5030'), roughness: 0.6 });
  box(silla, 0.44, 0.05, 0.44, 0, 0.46, 0, ms); for (const [x, z] of [[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]]) box(silla, 0.04, 0.46, 0.04, x, 0.23, z, ms);
  box(silla, 0.44, 0.5, 0.04, 0, 0.73, -0.2, ms);
  // mesa
  box(sc, 1.1, 0.05, 0.7, 0.6, 0.72, -1.2, ms); for (const [x, z] of [[0.1, -1.5], [1.1, -1.5], [0.1, -0.9], [1.1, -0.9]]) box(sc, 0.05, 0.72, 0.05, x, 0.36, z, ms);
  return { silla, sillon, luz(k) { lp.intensity = 3.2 * k; pan.material.emissiveIntensity = 0.5 * k; hemi.intensity = 0.12 + 0.18 * k; } };
}

// ---------------------------------------------------------------- 4. magnetófono (investigadores)
export function grabadora(sc, x, y, z) {
  const g = new THREE.Group(); g.position.set(x, y, z); sc.add(g);
  box(g, 0.45, 0.12, 0.32, 0, 0.06, 0, M.mat(0x2a2a2e, { roughness: 0.4 }));
  const ruedas = [];
  for (const xx of [-0.11, 0.11]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.015, 24), M.mat(0x8a8a90, { metalness: 0.7, roughness: 0.3 })); r.position.set(xx, 0.13, -0.03); g.add(r);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 24), M.mat(0x3a2a1a)); c.position.set(xx, 0.14, -0.03); g.add(c); ruedas.push(r, c); }
  box(g, 0.05, 0.02, 0.02, 0.15, 0.13, 0.11, emis(0xff2020, 1.5), false);
  return { girar(t) { ruedas.forEach(r => r.rotation.y = t * 3); } };
}

// ---------------------------------------------------------------- 5. edificio de Madrid de noche con lluvia (Vallecas)
/** Bloque de pisos de ladrillo (años 60-70) de 6 plantas con terrazas, calle mojada, farolas. Fachada en z = -6, calle z 0..6.
 *  Devuelve {lluvia(t), patrulla (grupo coche con luces), luces(t)}. */
export function edificioMadrid(sc) {
  M.cielo(sc, '#04060b', '#1a1f2c'); sc.fog = new THREE.FogExp2(0x0b0e16, 0.035);
  sc.add(new THREE.HemisphereLight(0x5a6a8a, 0x141416, 0.5));
  const luna = new THREE.DirectionalLight(0x8a9ccf, 0.7); luna.position.set(-10, 20, 12); luna.castShadow = true; luna.shadow.mapSize.set(2048, 2048);
  Object.assign(luna.shadow.camera, { left: -20, right: 20, top: 25, bottom: -10 }); sc.add(luna);
  box(sc, 120, 0.2, 60, 0, -0.1, 0, M.mat(0x16171a, { roughness: 0.15, metalness: 0.4 }));     // asfalto mojado
  box(sc, 120, 0.18, 3, 0, 0.09, -4.5, M.matTex(M.TEX.concreto(), [40, 1], 0x4a4844, { roughness: 0.3 }));
  const lad = M.matTex(M.TEX.ladrillo(), [8, 9], 0x9a6448), lad2 = M.matTex(M.TEX.ladrillo(), [8, 9], 0x7a5a48);
  const r = az(5), vents = [];
  for (const [x0, m] of [[0, lad], [-17, lad2], [17, lad2]]) {
    box(sc, 16, 19, 10, x0, 9.5, -11, m);
    for (let p = 0; p < 6; p++) for (let c = 0; c < 5; c++) {
      const x = x0 - 6.4 + c * 3.2, y = 1.8 + p * 3.1, on = r() < 0.18;
      const v = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.5), new THREE.MeshStandardMaterial({ color: 0x08090c, emissive: 0xffb060, emissiveIntensity: on ? 0.6 : 0, roughness: 0.2 }));
      v.position.set(x, y, -5.94); sc.add(v); if (x0 === 0) vents.push(v);
      if (p > 0) { box(sc, 2.2, 0.12, 0.9, x, y - 0.95, -5.5, M.mat(0x8a8680)); box(sc, 2.2, 0.8, 0.05, x, y - 0.5, -5.06, M.mat(0x3a3a3a, { metalness: 0.5 })); }
    }
  }
  box(sc, 2.0, 2.4, 0.1, 0, 1.2, -5.9, M.mat(0x3a2a1a)); box(sc, 1.6, 2.0, 0.05, 0, 1.1, -5.84, emis(0xffd8a0, 0.35), false); // portal
  const pl = new THREE.PointLight(0xffd8a0, 4, 6, 1.6); pl.position.set(0, 2.2, -4.6); sc.add(pl);
  for (const x of [-11, 11]) {
    box(sc, 0.14, 5.5, 0.14, x, 2.75, -3.4, M.mat(0x2a2a2a)); box(sc, 0.5, 0.15, 0.3, x, 5.5, -3.0, emis(0xffa040, 3), false);
    K.cono(sc, x, 5.45, -3.0, 5.4, 2.8, 0xffa050, 0.05);
    const l = new THREE.SpotLight(0xffa85a, 80, 16, 0.75, 0.6, 1.4); l.position.set(x, 5.4, -3.0); const tg = new THREE.Object3D(); tg.position.set(x, 0, -2); sc.add(tg); l.target = tg; sc.add(l);
  }
  // coche patrulla (blanco con franja azul) y luces azules
  const patrulla = K.carro(sc, 0xe8e8ea, false, true); patrulla.position.set(-4, 0, 2.2);
  box(patrulla, 4.62, 0.14, 1.82, 0, 0.62, 0, M.mat(0x1a3a9a), false);
  const barra = box(patrulla, 0.9, 0.12, 0.3, -0.2, 1.62, 0, M.mat(0x222222), false);
  const az1 = box(patrulla, 0.3, 0.12, 0.28, -0.45, 1.7, 0, emis(0x2060ff, 3), false), az2 = box(patrulla, 0.3, 0.12, 0.28, 0.05, 1.7, 0, emis(0x2060ff, 3), false);
  const lA = new THREE.PointLight(0x2a6aff, 30, 14, 1.4); lA.position.set(-0.2, 2.2, 0); patrulla.add(lA);
  const ll = K.lluvia(sc, { n: 3000, ancho: 30, alto: 18, op: 0.4 });
  return {
    patrulla,
    lluvia(t, c) { ll.mover(t, c || { x: 0, y: 0, z: 0 }); },
    luces(t) { const a = Math.floor(t * 6) % 2; az1.material.emissiveIntensity = a ? 4 : 0.2; az2.material.emissiveIntensity = a ? 0.2 : 4; lA.intensity = 10 + 30 * Math.abs(Math.sin(t * 9)); },
    ventana(i, k) { if (vents[i]) vents[i].material.emissiveIntensity = k; },
  };
}

// ---------------------------------------------------------------- 6. piso de Madrid: dormitorio, salón con terraza, pasillo
/** Tres ambientes en la misma escena:
 *  DORMITORIO en el origen (x -2..2, z -2..2): armario en la pared del fondo (x 0.6, z -1.75) con puerta que gira, crucifijo en la
 *  pared izquierda (x -1.95, y 1.7, z -0.4), cama a la derecha.
 *  SALÓN en x+10 (x 8..12): mesa baja de vidrio (10, 0) con mancha, puerta de terraza al fondo (z -2) con lluvia, crucifijo (10.8, 1.7, -1.95).
 *  PASILLO en x+20: largo hacia -Z (z 2..-8), foco tenue; figura al fondo (z -6.5).
 *  Devuelve {puerta(k 0..1), cristo(k), mancha(k), golpe(k), lluvia(t)}. */
export function pisoMadrid(sc) {
  sc.background = new THREE.Color(0x020203);
  const hemi = new THREE.HemisphereLight(0x8a9ab8, 0x141210, 0.32); sc.add(hemi);
  const pared = new THREE.MeshStandardMaterial({ map: papel('#b8ae94', 'rgba(110,90,60,0.25)', [4, 2]), roughness: 0.9 });
  const terrazo = M.matTex(M.TEX.concreto(), [4, 4], 0x9a9488, { roughness: 0.4 });
  // DORMITORIO
  box(sc, 4, 0.1, 4, 0, -0.05, 0, terrazo); box(sc, 4, 2.6, 0.1, 0, 1.3, -2, pared); box(sc, 0.1, 2.6, 4, -2, 1.3, 0, pared); box(sc, 0.1, 2.6, 4, 2, 1.3, 0, pared); box(sc, 4, 0.1, 4, 0, 2.6, 0, M.mat(0xe0dccf));
  const md = new THREE.MeshStandardMaterial({ map: madera([1, 2], '#5a3a24'), roughness: 0.5 });
  box(sc, 1.5, 2.2, 0.6, 0.6, 1.1, -1.68, md);
  const bis = new THREE.Group(); bis.position.set(0.6 + 0.73, 0, -1.37); sc.add(bis);      // bisagra derecha
  const hoja = box(bis, 0.72, 2.1, 0.03, -0.36, 1.1, 0, new THREE.MeshStandardMaterial({ map: madera([1, 2], '#6a4428'), roughness: 0.5 }));
  box(bis, 0.03, 0.12, 0.04, -0.66, 1.1, 0.03, M.mat(0xc8a858, { metalness: 0.8, roughness: 0.3 }), false);
  box(sc, 0.72, 2.1, 0.03, 0.6 - 0.36, 1.1, -1.37, new THREE.MeshStandardMaterial({ map: madera([1, 2], '#6a4428'), roughness: 0.5 }));
  box(sc, 1.4, 2.0, 0.02, 0.6, 1.1, -1.6, M.mat(0x050403), false);     // interior oscuro
  for (let i = 0; i < 4; i++) box(sc, 0.25, 0.7, 0.04, 0.2 + i * 0.3, 1.5, -1.55, M.mat([0x3a4a6a, 0x6a3a3a, 0x8a8a7a, 0x2a2a2a][i]), false);
  // crucifijo dormitorio
  const cruz = new THREE.Group(); cruz.position.set(-1.93, 1.7, -0.4); sc.add(cruz);
  box(cruz, 0.03, 0.5, 0.06, 0, 0, 0, M.mat(0x3a2414)); box(cruz, 0.03, 0.06, 0.32, 0, 0.1, 0, M.mat(0x3a2414));
  const cristo = new THREE.Group(); cristo.position.set(0.03, 0.02, 0); cruz.add(cristo);
  const oro = M.mat(0xd8c8a0, { metalness: 0.4, roughness: 0.4 });
  box(cristo, 0.02, 0.2, 0.04, 0, 0, 0, oro); box(cristo, 0.02, 0.03, 0.24, 0, 0.08, 0, oro); box(cristo, 0.02, 0.05, 0.05, 0, 0.13, 0, oro);
  // cama y mesita
  box(sc, 1.0, 0.45, 1.95, 1.4, 0.23, 0.3, M.mat(0x5a3a22)); box(sc, 1.0, 0.12, 1.5, 1.4, 0.5, 0.5, M.mat(0x7a6a9a, { roughness: 1 }));
  box(sc, 0.45, 0.5, 0.4, 1.6, 0.25, -1.0, md);
  const vela = new THREE.PointLight(0xffa850, 1.6, 4, 1.5); vela.position.set(1.6, 0.9, -1.0); sc.add(vela);
  box(sc, 0.04, 0.12, 0.04, 1.6, 0.56, -1.0, M.mat(0xf2ecd8), false); box(sc, 0.02, 0.03, 0.02, 1.6, 0.64, -1.0, emis(0xffb050, 3), false);
  // luz de linterna (la mueven los planos)
  const lin = new THREE.SpotLight(0xf4f0e0, 0, 12, 0.32, 0.5, 1.2); lin.castShadow = true; sc.add(lin); sc.add(lin.target);
  const ventD = box(sc, 0.05, 1.1, 1.0, 1.97, 1.5, 0.5, emis(0x1a2234, 0.6), false);
  // SALÓN (x+10)
  const X = 10;
  box(sc, 4.6, 0.1, 4.4, X, -0.05, 0, terrazo); box(sc, 0.1, 2.6, 4.4, X - 2.3, 1.3, 0, pared); box(sc, 0.1, 2.6, 4.4, X + 2.3, 1.3, 0, pared); box(sc, 4.6, 0.1, 4.4, X, 2.6, 0, M.mat(0xe0dccf));
  box(sc, 1.4, 2.6, 0.1, X - 1.6, 1.3, -2.2, pared); box(sc, 1.4, 2.6, 0.1, X + 1.6, 1.3, -2.2, pared); box(sc, 1.8, 0.4, 0.1, X, 2.4, -2.2, pared);
  box(sc, 1.8, 2.2, 0.02, X, 1.1, -2.22, new THREE.MeshStandardMaterial({ color: 0x0e1420, roughness: 0.05, metalness: 0.6, transparent: true, opacity: 0.55 }), false);
  box(sc, 0.05, 2.2, 0.06, X, 1.1, -2.2, M.mat(0xc8c8c0), false);
  box(sc, 4, 0.1, 3, X, -0.05, -3.8, M.matTex(M.TEX.concreto(), [2, 2], 0x6a6660)); box(sc, 4, 0.9, 0.08, X, 0.45, -5.2, M.mat(0x3a3a3a, { metalness: 0.5 }));
  const piedra = new THREE.Mesh(new THREE.DodecahedronGeometry(0.06, 0), M.mat(0x6a6460)); piedra.position.set(X + 0.6, 0.06, -3.4); sc.add(piedra);
  const fuera = new THREE.PointLight(0x7a8ab8, 2.5, 6, 1.5); fuera.position.set(X, 2.0, -4.2); sc.add(fuera);
  const llS = K.lluvia(sc, { n: 1200, ancho: 6, alto: 6, op: 0.45 });
  // mesa baja de vidrio + mancha
  const vidrio = new THREE.MeshStandardMaterial({ color: 0x9ab8b8, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.35 });
  box(sc, 1.2, 0.03, 0.7, X, 0.45, 0, vidrio, false); for (const [x, z] of [[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]]) box(sc, 0.03, 0.45, 0.03, X + x, 0.22, z, M.mat(0xc8c8c8, { metalness: 0.8, roughness: 0.3 }));
  const mtex = texCanvas(256, 256, (g) => { const r = az(7); g.clearRect(0, 0, 256, 256); for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(92,58,22,${0.35 + r() * 0.4})`; g.beginPath(); g.ellipse(128 + (r() - 0.5) * 80, 128 + (r() - 0.5) * 50, 20 + r() * 40, 12 + r() * 26, r() * 3, 0, 7); g.fill(); } });
  const mancha = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshStandardMaterial({ map: mtex, transparent: true, opacity: 0, roughness: 0.2, depthWrite: false }));
  mancha.rotation.x = -Math.PI / 2; mancha.position.set(X + 0.15, 0.47, 0.05); sc.add(mancha);
  // sofá, aparador, cuadro y crucifijo del salón
  const so = M.mat(0x6a4a3a, { roughness: 1 }); box(sc, 2.2, 0.42, 0.85, X, 0.21, 1.6, so); box(sc, 2.2, 0.75, 0.22, X, 0.6, 1.95, so);
  box(sc, 0.45, 0.9, 1.6, X - 2.0, 0.45, 0.2, md);
  const cruz2 = new THREE.Group(); cruz2.position.set(X + 2.23, 1.7, -0.6); cruz2.rotation.y = Math.PI; sc.add(cruz2);
  box(cruz2, 0.03, 0.5, 0.06, 0, 0, 0, M.mat(0x3a2414)); box(cruz2, 0.03, 0.06, 0.32, 0, 0.1, 0, M.mat(0x3a2414));
  const lampS = new THREE.PointLight(0xffd8a0, 0, 6, 1.4); lampS.position.set(X, 2.3, 0); lampS.castShadow = true; sc.add(lampS);
  // PASILLO (x+20)
  const Z = 20;
  box(sc, 1.6, 0.1, 11, Z, -0.05, -3, terrazo); box(sc, 0.1, 2.6, 11, Z - 0.8, 1.3, -3, pared); box(sc, 0.1, 2.6, 11, Z + 0.8, 1.3, -3, pared); box(sc, 1.6, 0.1, 11, Z, 2.6, -3, M.mat(0xe0dccf)); box(sc, 1.6, 2.6, 0.1, Z, 1.3, -8.5, pared);
  for (const z of [-1.5, -4.5]) { box(sc, 0.06, 2.05, 0.85, Z - 0.77, 1.02, z, M.mat(0x6a4a30, { roughness: 0.6 })); box(sc, 0.06, 2.05, 0.85, Z + 0.77, 1.02, z - 1, M.mat(0x6a4a30, { roughness: 0.6 })); }
  const fp = new THREE.PointLight(0xffe0b0, 1.2, 5, 1.6); fp.position.set(Z, 2.4, 0.5); sc.add(fp);
  const fondo = new THREE.PointLight(0x6a7aa8, 0.6, 5, 1.6); fondo.position.set(Z, 2.0, -7.5); sc.add(fondo);
  return {
    linterna: lin, lampS, X, Z,
    puerta(k) { bis.rotation.y = -1.75 * k; },
    cristo(k) { // k 0 = en la cruz; 1 = en el suelo
      if (k <= 0) { cristo.position.set(0.03, 0.02, 0); cristo.rotation.set(0, 0, 0); return; }
      const kk = Math.min(1, k); cristo.position.set(0.03 + 0.3 * kk, 0.02 - 1.62 * kk * kk, 0.05 * kk); cristo.rotation.set(kk * 2.4, 0, kk * 1.57); },
    mancha(k) { mancha.material.opacity = 0.85 * Math.min(1, Math.max(0, k)); },
    lluvia(t) { llS.mover(t, { x: X, y: 0, z: -3.8 }); },
  };
}

// ---------------------------------------------------------------- 7. aula de colegio (ouija)
/** Aula: pupitres en filas mirando a -Z, pizarra al fondo (z -3.5), ventanas a la derecha (x 3.5). Pupitre de la ouija en (0, 0).
 *  Devuelve {humo(k), vaso (mesh), tablero(roto k)}. */
export function aula(sc) {
  sc.background = new THREE.Color(0x0a0b0e);
  sc.add(new THREE.HemisphereLight(0xc8d0e0, 0x2a261e, 0.35));
  const pared = M.matTex(M.TEX.concreto(), [3, 1], 0xc8c0a8);
  box(sc, 8, 0.1, 9, 0, -0.05, 0, M.matTex(M.TEX.concreto(), [5, 5], 0x7a6a5a)); box(sc, 8, 3, 0.1, 0, 1.5, -3.6, pared); box(sc, 0.1, 3, 9, -3.5, 1.5, 0, pared);
  box(sc, 0.1, 3, 9, 3.5, 1.5, 0, pared); box(sc, 8, 0.1, 9, 0, 3, 0, M.mat(0xe8e4d8));
  box(sc, 3.6, 1.2, 0.05, 0, 1.6, -3.53, M.mat(0x1e3a2a, { roughness: 0.9 })); box(sc, 3.7, 0.06, 0.12, 0, 0.98, -3.5, M.mat(0x6a4a30));
  for (const z of [-1.5, 1.5]) { box(sc, 0.05, 1.4, 1.8, 3.46, 1.7, z, emis(0x8a9ab8, 0.5), false); const l = new THREE.SpotLight(0xb8c4dc, 14, 9, 0.6, 0.7, 1.3); l.position.set(4.2, 2.3, z); const tg = new THREE.Object3D(); tg.position.set(0, 0, z); sc.add(tg); l.target = tg; l.castShadow = true; sc.add(l); }
  const mt = new THREE.MeshStandardMaterial({ map: madera([1, 1], '#8a6a44'), roughness: 0.6 });
  for (let f = 0; f < 3; f++) for (let c = 0; c < 3; c++) { const x = -2 + c * 2, z = -1.8 + f * 1.6; if (x === 0 && z === -0.2) continue;
    box(sc, 1.1, 0.04, 0.6, x, 0.74, z, mt); box(sc, 0.04, 0.72, 0.5, x - 0.5, 0.36, z, M.mat(0x3a3a3a, { metalness: 0.5 })); box(sc, 0.04, 0.72, 0.5, x + 0.5, 0.36, z, M.mat(0x3a3a3a, { metalness: 0.5 })); }
  // mesa de la ouija (más grande, juntaron dos)
  box(sc, 1.4, 0.04, 1.0, 0, 0.74, -0.2, mt); for (const [x, z] of [[-0.65, -0.65], [0.65, -0.65], [-0.65, 0.25], [0.65, 0.25]]) box(sc, 0.04, 0.72, 0.04, x, 0.36, z, M.mat(0x3a3a3a, { metalness: 0.5 }));
  const ttex = texCanvas(512, 340, (g) => { g.fillStyle = '#c8a870'; g.fillRect(0, 0, 512, 340); g.strokeStyle = '#3a2412'; g.lineWidth = 6; g.strokeRect(10, 10, 492, 320);
    g.fillStyle = '#2a1608'; g.font = '700 34px serif'; g.textAlign = 'center'; g.fillText('SÍ', 80, 60); g.fillText('NO', 432, 60);
    g.font = '700 30px serif'; const a = 'ABCDEFGHIJKLM', b = 'NOPQRSTUVWXYZ'; for (let i = 0; i < 13; i++) { g.fillText(a[i], 50 + i * 34.5, 150); g.fillText(b[i], 50 + i * 34.5, 200); }
    g.fillText('1 2 3 4 5 6 7 8 9 0', 256, 255); g.font = '700 28px serif'; g.fillText('ADIÓS', 256, 310); });
  const mitad = [];
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.39, 0.52), new THREE.MeshStandardMaterial({ map: ttex.clone(), roughness: 0.7 }));
    p.material.map.offset.set(s < 0 ? 0 : 0.5, 0); p.material.map.repeat.set(0.5, 1); p.material.map.needsUpdate = true;
    p.rotation.x = -Math.PI / 2; p.position.set(s * 0.195, 0.765, -0.2); sc.add(p); mitad.push(p); }
  const vaso = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.028, 0.08, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xd8e8e8, transparent: true, opacity: 0.5, roughness: 0.05, side: THREE.DoubleSide }));
  vaso.position.set(0, 0.805, -0.2); sc.add(vaso);
  const humo = K.nubePolvo(sc, 0, 0.9, -0.2, 26, 0.5); sc.children.slice(-26).forEach(o => { if (o.material) o.material.color.setHex(0x0a0a0a); });
  const vela = new THREE.PointLight(0xffa850, 2.2, 3, 1.5); vela.position.set(0.5, 0.95, -0.55); sc.add(vela);
  box(sc, 0.04, 0.12, 0.04, 0.5, 0.82, -0.55, M.mat(0xf2ecd8), false); box(sc, 0.02, 0.03, 0.02, 0.5, 0.9, -0.55, emis(0xffb050, 3), false);
  return { vaso, humo(k) { humo.poner(k > 0 ? k : -1); },
    romper(k) { mitad[0].position.set(-0.195 - 0.35 * k, 0.765 + 0.5 * Math.sin(Math.min(1, k) * Math.PI) * 0.6, -0.2 + 0.2 * k); mitad[0].rotation.set(-Math.PI / 2 + k * 1.2, 0, k * 0.8);
      mitad[1].position.set(0.195 + 0.25 * k, 0.765 + 0.3 * Math.sin(Math.min(1, k) * Math.PI) * 0.6, -0.2); mitad[1].rotation.set(-Math.PI / 2 - k * 0.6, 0, -k * 0.5); } };
}

// ---------------------------------------------------------------- 8. comisaría de noche (máquina de escribir, informe)
/** Despacho: escritorio en (0,0) mirando a +Z con máquina de escribir y hoja "INFORME", lámpara de mesa, archivadores, ventana nocturna.
 *  Silla en (0, 0.65). Devuelve {hoja(k)} (k = cuánto texto está escrito). */
export function comisaria(sc, { titulo = 'INFORME', lineas = [] } = {}) {
  sc.background = new THREE.Color(0x040405); sc.add(new THREE.HemisphereLight(0xb8c4d8, 0x1a1814, 0.18));
  const pared = M.matTex(M.TEX.concreto(), [3, 1], 0x8a9088);
  box(sc, 7, 0.1, 7, 0, -0.05, 0, M.matTex(M.TEX.concreto(), [4, 4], 0x5a564e)); box(sc, 7, 3, 0.1, 0, 1.5, -1.6, pared); box(sc, 0.1, 3, 7, -2.5, 1.5, 0, pared);
  box(sc, 1.4, 1.0, 0.05, 1.3, 1.8, -1.56, emis(0x18223a, 0.6), false); for (let i = 0; i < 8; i++) box(sc, 1.45, 0.04, 0.06, 1.3, 1.35 + i * 0.12, -1.53, M.mat(0x9a9a92), false);
  const mt = M.mat(0x5a4a3a, { roughness: 0.6 });
  box(sc, 1.6, 0.05, 0.8, 0, 0.75, 0, mt); box(sc, 0.05, 0.75, 0.8, -0.78, 0.375, 0, mt); box(sc, 0.05, 0.75, 0.8, 0.78, 0.375, 0, mt); box(sc, 1.6, 0.6, 0.04, 0, 0.45, -0.38, mt);
  for (let i = 0; i < 3; i++) box(sc, 0.5, 1.4, 0.6, -2.1 + i * 0.52, 0.7, -1.2, M.mat(0x5a6a6a, { metalness: 0.5, roughness: 0.5 }));
  // máquina de escribir
  box(sc, 0.42, 0.1, 0.32, 0.05, 0.82, 0.08, M.mat(0x1a1a1c, { roughness: 0.4 })); box(sc, 0.44, 0.08, 0.08, 0.05, 0.9, -0.04, M.mat(0x1a1a1c, { roughness: 0.4 }));
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) box(sc, 0.022, 0.012, 0.022, -0.12 + c * 0.035, 0.875 + r * 0.004, 0.2 - r * 0.035, M.mat(0xd8d2c0), false);
  const cv = document.createElement('canvas'); cv.width = 400; cv.height = 520; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const hoja = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.28), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 })); hoja.position.set(0.05, 1.02, -0.02); hoja.rotation.x = -0.35; sc.add(hoja);
  const hoja2 = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.28), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 })); hoja2.rotation.x = -Math.PI / 2; hoja2.position.set(-0.45, 0.78, 0.1); hoja2.rotation.z = 0.15; sc.add(hoja2);
  // lámpara
  box(sc, 0.12, 0.02, 0.12, 0.55, 0.785, -0.15, M.mat(0x2a4a2a, { metalness: 0.5 })); box(sc, 0.02, 0.35, 0.02, 0.55, 0.95, -0.15, M.mat(0x2a4a2a, { metalness: 0.5 }));
  const pan = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.12, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0x2a5a2a, emissive: 0xffe0a0, emissiveIntensity: 0.15, side: THREE.DoubleSide })); pan.position.set(0.5, 1.12, -0.1); sc.add(pan);
  const lm = new THREE.SpotLight(0xffe0b0, 14, 4, 0.8, 0.6, 1.4); lm.position.set(0.48, 1.08, -0.08); lm.target.position.set(0.05, 0.75, 0.15); lm.castShadow = true; sc.add(lm); sc.add(lm.target);
  box(sc, 0.48, 0.05, 0.48, 0, 0.46, 0.7, M.mat(0x2a2a2e)); box(sc, 0.48, 0.55, 0.05, 0, 0.75, 0.94, M.mat(0x2a2a2e));
  let ult = -1;
  return { hoja(k) { const n = Math.floor(k * 400); if (n === ult) return; ult = n; const g = cv.getContext('2d'); g.fillStyle = '#f2eee2'; g.fillRect(0, 0, 400, 520);
    g.fillStyle = '#1a1a2a'; g.font = '700 30px monospace'; g.textAlign = 'center'; g.fillText(titulo, 200, 60); g.textAlign = 'left'; g.font = '19px monospace';
    let quedan = n, y = 110; for (const l of lineas) { if (quedan <= 0) break; g.fillText(l.slice(0, quedan), 24, y); quedan -= l.length; y += 30; }
    tex.needsUpdate = true; } };
}

// ---------------------------------------------------------------- 9. pasillo de hospital (urgencias, de noche)
export function hospital(sc) {
  sc.background = new THREE.Color(0x040506); sc.add(new THREE.HemisphereLight(0xd8f0f0, 0x202424, 0.3));
  const pared = M.matTex(M.TEX.concreto(), [3, 1], 0xb8c8c0);
  box(sc, 3, 0.1, 16, 0, -0.05, -4, M.mat(0x8a9a94, { roughness: 0.25, metalness: 0.2 })); box(sc, 0.1, 3, 16, -1.5, 1.5, -4, pared); box(sc, 0.1, 3, 16, 1.5, 1.5, -4, pared); box(sc, 3, 0.1, 16, 0, 3, -4, M.mat(0xd8d8d0));
  for (const z of [1, -3, -7, -11]) { box(sc, 0.5, 0.04, 1.2, 0, 2.96, z, emis(0xeefcff, 1.6), false); const l = new THREE.PointLight(0xe8fcff, 4, 6, 1.5); l.position.set(0, 2.7, z); sc.add(l); }
  K.letrero3d(sc, 'URGENCIAS', 0, 2.55, -10, 0.32, '#ffffff', '#b81e1e');
  box(sc, 0.06, 2.1, 1.4, 1.46, 1.05, -6, M.mat(0x6a8a8a)); box(sc, 0.06, 2.1, 1.4, -1.46, 1.05, -2.5, M.mat(0x6a8a8a));
  for (let i = 0; i < 4; i++) box(sc, 0.45, 0.45, 0.45, -1.2, 0.23, 0.5 - i * 0.55, M.mat(0x3a5a8a));
}

// ---------------------------------------------------------------- 10. foto quemada (retrato genérico, no es la persona real)
export function fotoQuemada(sc, x, y, z) {
  const g = new THREE.Group(); g.position.set(x, y, z); sc.add(g);
  box(g, 0.26, 0.34, 0.03, 0, 0, 0, M.mat(0x8a6a30, { metalness: 0.6, roughness: 0.35 }));
  const t = texCanvas(220, 300, (c) => { const gr = c.createLinearGradient(0, 0, 0, 300); gr.addColorStop(0, '#6a7a8a'); gr.addColorStop(1, '#3a3a40'); c.fillStyle = gr; c.fillRect(0, 0, 220, 300);
    c.fillStyle = '#2a2420'; c.beginPath(); c.ellipse(110, 300, 90, 80, 0, 0, 7); c.fill(); c.fillStyle = '#c8a088'; c.beginPath(); c.ellipse(110, 135, 48, 60, 0, 0, 7); c.fill(); c.fillStyle = '#3a2418'; c.beginPath(); c.ellipse(110, 100, 58, 50, 0, Math.PI, 0); c.fill();
    const q = c.createRadialGradient(110, 140, 10, 110, 140, 78); q.addColorStop(0, '#000'); q.addColorStop(0.55, '#140a04'); q.addColorStop(0.8, 'rgba(120,60,10,0.9)'); q.addColorStop(1, 'rgba(120,60,10,0)'); c.fillStyle = q; c.beginPath(); c.arc(110, 140, 78, 0, 7); c.fill(); });
  const f = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.29), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 })); f.position.z = 0.017; g.add(f);
  return g;
}

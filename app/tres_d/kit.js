// Kit de escenarios 3D reutilizables para las escenas de Ridmer. Cada función arma un escenario en una THREE.Scene.
// Agrega aquí los escenarios nuevos que armes (cada uno que sirva para otras historias).
import * as THREE from 'three';
import * as M from './motor.js';
import * as G from './gente.js';

export const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
export const lerp = (a, b, k) => a + (b - a) * k;
export const A = 'all_animations_max_motextr_static/', AX = 'all_animations_max_motextr_xy/';
export const emis = (c, i = 1) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i });

/** Persona realista con una animación. Devuelve el objeto; muévela con p.userData.mixer.setTime(seg). */
export async function persona(sc, quien, anim, x = 0, z = 0, giro = 0) {
  const p = await G.cargar(quien); p.position.set(x, 0, z); p.rotation.y = giro * Math.PI / 180; sc.add(p);
  const clip = await G.animacion(anim.includes('/') ? anim : A + anim);
  G.enPose(p, clip, 0); p.userData.clip = clip; return p;
}
/** Cambia la animación de una persona (por ejemplo de mirar a correr). */
export async function cambiar(p, anim) {
  const clip = await G.animacion(anim.includes('/') ? anim : A + anim);
  p.userData.mixer?.stopAllAction(); G.enPose(p, clip, 0); p.userData.clip = clip; return clip;
}
/** Carga una animación para usarla después con cambiarClip (sin esperar dentro de frame). */
export const clip = anim => G.animacion(anim.includes('/') ? anim : A + anim);
export function cambiarClip(p, c) { p.userData.mixer?.stopAllAction(); G.enPose(p, c, 0); p.userData.clip = c; }
/** Hace que mire hacia arriba (grados) después de setTime. */
export function mirarArriba(p, grados) {
  p.updateMatrixWorld(true); G.girar(p, 'Bip01_Neck', 0, 0, -grados * 0.4); G.girar(p, 'Bip01_Head', 0, 0, -grados * 0.6);
}
/** Haz de luz visible (postes, faros, linternas). */
export function cono(sc, x, y, z, alto, radio, color, op = 0.08, rot = null) {
  const g = new THREE.ConeGeometry(radio, alto, 32, 1, true); g.translate(0, -alto / 2, 0);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  m.position.set(x, y, z); if (rot) m.rotation.set(...rot); sc.add(m); return m;
}

/** Carro sedán (frente hacia +X). antena=true → carro del FBI que rastrea. */
export function carro(sc, color = 0x1d2329, antena = false, faros = true) {
  const g = new THREE.Group(); const m = M.mat(color, { roughness: 0.35, metalness: 0.5 }), v = M.mat(0x0b0d12, { roughness: 0.1, metalness: 0.8 });
  const add = (w, h, d, x, y, z, mm) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; g.add(b); return b; };
  add(4.6, 0.7, 1.8, 0, 0.6, 0, m); add(2.4, 0.6, 1.6, -0.2, 1.2, 0, v); add(2.3, 0.08, 1.62, -0.2, 1.52, 0, m);
  for (const [x, z] of [[1.45, 0.85], [1.45, -0.85], [-1.45, 0.85], [-1.45, -0.85]]) {
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.25, 20), M.mat(0x111111)); r.rotation.x = Math.PI / 2; r.position.set(x, 0.36, z); g.add(r); }
  add(0.05, 0.18, 0.4, 2.31, 0.75, 0.6, emis(0xfff4d0, 3)); add(0.05, 0.18, 0.4, 2.31, 0.75, -0.6, emis(0xfff4d0, 3));
  add(0.05, 0.14, 0.35, -2.31, 0.75, 0.6, emis(0xff2a1a, 2)); add(0.05, 0.14, 0.35, -2.31, 0.75, -0.6, emis(0xff2a1a, 2));
  if (antena) { add(0.5, 0.06, 0.35, -0.9, 1.57, 0, M.mat(0x222222)); const a = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.1, 6), M.mat(0x222222)); a.position.set(-0.9, 2.1, 0); g.add(a); }
  if (faros) for (const z of [0.6, -0.6]) { cono(g, 2.3, 0.75, z, 9, 1.6, 0xfff2d0, 0.05, [0, 0, Math.PI / 2 - 0.08]);
    const l = new THREE.SpotLight(0xfff0cc, 60, 30, 0.45, 0.5, 1.2); l.position.set(2.3, 0.75, z); const tg = new THREE.Object3D(); tg.position.set(12, 0, z); g.add(tg); l.target = tg; g.add(l); }
  sc.add(g); return g;
}

/** Cárcel de día: patio con cancha, edificio de celdas con barrotes, muros con alambre, torres. Patio centrado en 0,0. */
export function carcel(scene) {
  const con = M.TEX.concreto(), lad = M.TEX.ladrillo();
  M.cielo(scene, '#7d8fa6', '#d9c9b0'); scene.fog = new THREE.Fog(0xcfc4b2, 45, 120);
  M.caja(scene, 60, 0.2, 60, 0, -0.1, 0, M.matTex(con, [10, 10], 0x9b968c));
  M.caja(scene, 34, 11, 6, 0, 5.5, -13, M.matTex(lad, [9, 3], 0xb8a89a));
  const negro = M.mat(0x16171a), barra = M.mat(0x6f6f6f, { metalness: 0.6, roughness: 0.4 });
  for (let f = 0; f < 3; f++) for (let c = 0; c < 12; c++) {
    const x = -14.5 + c * 2.65, y = 2.4 + f * 3.1;
    M.caja(scene, 1.0, 1.4, 0.1, x, y, -9.95, negro, false);
    for (let b = 0; b < 4; b++) M.caja(scene, 0.06, 1.4, 0.08, x - 0.36 + b * 0.24, y, -9.88, barra, false);
  }
  M.caja(scene, 35, 0.6, 7, 0, 11.3, -13, M.mat(0x4a4642));
  for (const x of [-14, 14]) {
    M.caja(scene, 0.8, 6, 24, x, 3, 0, M.matTex(con, [6, 2], 0xa8a39a));
    for (let z = -11; z < 12; z += 0.9) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.025, 6, 16), barra); r.position.set(x, 6.4, z); r.rotation.y = Math.PI / 2; scene.add(r); }
  }
  for (const x of [-14, 14]) { const z = -10;
    M.caja(scene, 2, 9, 2, x, 4.5, z, M.matTex(con, [1, 4], 0x8f8a82)); M.caja(scene, 2.8, 1.8, 2.8, x, 9.9, z, M.mat(0x3b3936));
    M.caja(scene, 2.5, 0.8, 0.05, x, 10, z + 1.42, M.mat(0xfbe3a0, { emissive: 0x6a5a30 }), false); M.caja(scene, 3.4, 0.25, 3.4, x, 10.9, z, M.mat(0x2a2826)); }
  const linea = M.mat(0xe8e4da);
  M.caja(scene, 0.12, 0.02, 14, 0, 0.01, 0, linea, false); M.caja(scene, 16, 0.02, 0.12, 0, 0.01, 7, linea, false); M.caja(scene, 16, 0.02, 0.12, 0, 0.01, -7, linea, false);
  M.luces(scene, { dir: [10, 16, 8], sol: 3.2 });
}

/** Calle de ciudad de noche: edificios de departamentos con ventanas prendidas, postes con luz, carros estacionados.
 *  La calle va a lo largo de X (z≈0..3); los edificios atrás en z≈-13. Devuelve {ventanaEspecial: [x,y,z]}. */
export function calleNoche(sA) {
  M.cielo(sA, '#05070d', '#1b2233'); sA.fog = new THREE.FogExp2(0x0d121c, 0.025);
  sA.add(new THREE.HemisphereLight(0x6f86b8, 0x1a1a22, 0.9));
  const luna = new THREE.DirectionalLight(0x8aa4ff, 1.4); luna.position.set(-10, 20, 8); luna.castShadow = true; luna.shadow.mapSize.set(2048, 2048);
  Object.assign(luna.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30 }); sA.add(luna);
  M.caja(sA, 120, 0.2, 40, 0, -0.1, 0, M.matTex(M.TEX.concreto(), [30, 10], 0x3a3a3e));
  M.caja(sA, 120, 0.3, 4, 0, 0.05, -6, M.matTex(M.TEX.concreto(), [30, 1], 0x77736c));
  for (let x = -40; x < 40; x += 4) M.caja(sA, 2, 0.02, 0.15, x, 0.01, 0, emis(0xcfc6a0, 0.15), false);
  const lad = M.TEX.ladrillo(); let especial = null; let semilla = 3;
  const azar = () => { semilla = (semilla * 9301 + 49297) % 233280; return semilla / 233280; };
  for (const [x0, ancho, pisos] of [[-22, 14, 3], [-7, 13, 3], [8, 15, 4], [24, 12, 3]]) {
    M.caja(sA, ancho, pisos * 3.2, 9, x0, pisos * 1.6, -13, M.matTex(lad, [ancho / 3, pisos], 0x9a7f70));
    for (let p = 0; p < pisos; p++) for (let c = 0; c < Math.floor(ancho / 2.6); c++) {
      const x = x0 - ancho / 2 + 1.6 + c * 2.6, y = 1.7 + p * 3.2;
      const es = (x0 === -7 && p === 1 && c === 2), prende = azar() < 0.5;
      M.caja(sA, 1.2, 1.5, 0.1, x, y, -8.45, es ? emis(0x7fd6ff, 0.9) : prende ? emis(0xffb465, 0.55) : M.mat(0x0c0e14, { roughness: 0.2 }), false);
      if (es) { const l = new THREE.PointLight(0x7fd6ff, 6, 8); l.position.set(x, y, -7.6); sA.add(l); especial = [x, y, -8.4]; }
    }
  }
  for (let x = -30; x <= 30; x += 12) {
    M.caja(sA, 0.15, 6, 0.15, x, 3, -4.6, M.mat(0x2a2a2a)); M.caja(sA, 1.2, 0.12, 0.25, x, 6, -4.1, M.mat(0x2a2a2a));
    M.caja(sA, 0.5, 0.06, 0.25, x + 0.3, 5.93, -3.7, emis(0xffb35c, 3), false);
    cono(sA, x + 0.3, 5.9, -3.7, 5.9, 3.2, 0xffa050, 0.07);
    const l = new THREE.SpotLight(0xffa85a, 120, 18, 0.7, 0.6, 1.4); l.position.set(x + 0.3, 5.9, -3.7); const tg = new THREE.Object3D(); tg.position.set(x + 0.3, 0, -2); sA.add(tg); l.target = tg; sA.add(l);
  }
  for (const [x, c] of [[-16, 0x5a1c1c], [3, 0x2a3540], [15, 0x6b6b6b]]) carro(sA, c, false, false).position.set(x, 0, -3.2);
  return { ventanaEspecial: especial };
}

/** Cuarto oscuro con escritorio y computadora de tubo (pantalla verde que corre), ventana con persianas y luz de luna.
 *  La silla está en (0.2, -0.95) mirando a -Z. Llama a cuarto.pantalla(t) en cada cuadro. */
export function cuartoComputadora(sB) {
  sB.background = new THREE.Color(0x05060a);
  sB.add(new THREE.HemisphereLight(0x405070, 0x101014, 0.25));
  const pared = M.matTex(M.TEX.concreto(), [3, 2], 0x6d6a66), piso = M.matTex(M.TEX.concreto(), [4, 4], 0x4a3f36);
  M.caja(sB, 8, 0.1, 8, 0, -0.05, 0, piso); M.caja(sB, 8, 3, 0.1, 0, 1.5, -2.2, pared); M.caja(sB, 0.1, 3, 8, -3, 1.5, 0, pared);
  M.caja(sB, 0.05, 1.4, 1.6, -2.94, 1.7, 0.6, emis(0x22324d, 0.6), false);
  for (let i = 0; i < 12; i++) M.caja(sB, 0.06, 0.06, 1.65, -2.9, 1.05 + i * 0.115, 0.6, M.mat(0xbfbab0), false);
  const luna = new THREE.SpotLight(0x7f9cff, 25, 10, 0.5, 0.7, 1.3); luna.position.set(-2.6, 2.2, 0.6); const tl = new THREE.Object3D(); tl.position.set(0.5, 0, 0.3); sB.add(tl); luna.target = tl; luna.castShadow = true; sB.add(luna);
  const madera = M.mat(0x4a3424, { roughness: 0.7 });
  M.caja(sB, 1.8, 0.05, 0.8, 0.2, 0.75, -1.6, madera); for (const [x, z] of [[-0.6, -1.9], [1.0, -1.9], [-0.6, -1.3], [1.0, -1.3]]) M.caja(sB, 0.05, 0.75, 0.05, x, 0.375, z, madera);
  M.caja(sB, 0.5, 0.42, 0.45, 0.2, 1.0, -1.75, M.mat(0xcfc8b6, { roughness: 0.5 })); M.caja(sB, 0.42, 0.34, 0.3, 0.2, 1.0, -1.98, M.mat(0xbfb8a6));
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 384;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.31), new THREE.MeshBasicMaterial({ map: tex })); scr.position.set(0.2, 1.0, -1.522); sB.add(scr);
  const b1 = new THREE.PointLight(0x5cff9a, 1.6, 3.5, 1.6); b1.position.set(0.2, 1.05, -1.3); sB.add(b1);
  const b2 = new THREE.SpotLight(0x8affb6, 3.2, 3, 0.9, 0.8, 1.5); b2.position.set(0.2, 1.05, -1.45); const tb = new THREE.Object3D(); tb.position.set(0.2, 1.2, 0.5); sB.add(tb); b2.target = tb; sB.add(b2);
  M.caja(sB, 0.45, 0.03, 0.16, 0.2, 0.79, -1.35, M.mat(0xd8d2c0)); M.caja(sB, 0.06, 0.03, 0.18, 0.75, 0.79, -1.4, M.mat(0x1a1a1a));
  M.caja(sB, 0.06, 0.12, 0.02, 0.75, 0.86, -1.48, M.mat(0x1a1a1a));
  for (let i = 0; i < 4; i++) M.caja(sB, 0.3, 0.02, 0.22, -0.4 + i * 0.03, 0.79 + i * 0.022, -1.65, M.mat(0xe8e2d0), false);
  M.caja(sB, 0.5, 0.05, 0.5, 0.2, 0.47, -0.95, M.mat(0x222226)); M.caja(sB, 0.5, 0.6, 0.06, 0.2, 0.8, -0.68, M.mat(0x222226));
  return {
    pantalla(t, mensaje = null, k = 1) {   // letras verdes al azar que corren (no es código real); mensaje = texto que se escribe
      const g = cv.getContext('2d'); g.fillStyle = '#031a08'; g.fillRect(0, 0, 512, 384); g.font = '18px monospace';
      if (mensaje) {
        const lineas = mensaje.split('\n'), total = mensaje.replace(/\n/g, '').length; let n = Math.floor(total * Math.min(1, k)), y = 70;
        g.font = 'bold 34px monospace'; g.fillStyle = '#7dffa8';
        for (const l of lineas) { const parte = l.slice(0, Math.max(0, n)); n -= l.length; g.fillText(parte + (n < 0 && Math.floor(t * 3) % 2 ? '_' : ''), 24, y); y += 48; }
        g.fillStyle = 'rgba(0,0,0,0.25)'; for (let y2 = 0; y2 < 384; y2 += 3) g.fillRect(0, y2, 512, 1); tex.needsUpdate = true; return;
      }
      const r = Math.floor(t * 9);
      const al = k => { let s = '', x = Math.sin(k * 12.9898) * 43758.5453; for (let i = 0; i < 40; i++) { x = Math.sin(x) * 10000; s += '01ABCDEF><:/.#$%'[Math.floor((x - Math.floor(x)) * 16)]; } return s; };
      for (let i = 0; i < 18; i++) { g.fillStyle = i === 17 ? '#b8ffc8' : '#36e070'; g.fillText(al(r + i).slice(0, 10 + (r + i) * 7 % 30), 14, 26 + i * 20); }
      g.fillStyle = 'rgba(0,0,0,0.25)'; for (let y = 0; y < 384; y += 3) g.fillRect(0, y, 512, 1); tex.needsUpdate = true;
    },
  };
}

/** Pasillo de edificio con focos y una puerta en la pared izquierda (x=-1.44, z=-1). */
export function pasillo(sC) {
  sC.background = new THREE.Color(0x0a0a0c); sC.add(new THREE.HemisphereLight(0xfff0d8, 0x202020, 0.35));
  const pared = M.matTex(M.TEX.concreto(), [3, 1], 0x8c8576), piso = M.matTex(M.TEX.concreto(), [2, 8], 0x5a4c3e);
  M.caja(sC, 3, 0.1, 14, 0, -0.05, 0, piso); M.caja(sC, 0.1, 3, 14, -1.5, 1.5, 0, pared); M.caja(sC, 0.1, 3, 14, 1.5, 1.5, 0, pared); M.caja(sC, 3, 0.1, 14, 0, 3, 0, pared);
  M.caja(sC, 0.08, 2.1, 0.95, -1.44, 1.05, -1, M.mat(0x5b3a24, { roughness: 0.6 }));
  M.caja(sC, 0.05, 0.06, 0.06, -1.39, 1.0, -0.65, M.mat(0xc9a64a, { metalness: 0.8, roughness: 0.3 }));
  for (const z of [-4, 1, 5]) { M.caja(sC, 0.4, 0.05, 0.4, 0, 2.95, z, emis(0xfff1d0, 2), false); const l = new THREE.PointLight(0xffe2b8, 8, 7, 1.5); l.position.set(0, 2.7, z); l.castShadow = z === 1; sC.add(l); }
}

/** Espera a que carguen las texturas de una escena (llamar antes de devolver frame). */
export const esperar = sc => G.esperarTexturas(sc);

/** Bosque de pinos de noche (invierno, algo de nieve). Claro en el centro (0,0). Linternas: usa linterna(). */
export function bosqueNoche(sc, { luna = 1.0, semilla = 7, claro = 5 } = {}) {
  M.cielo(sc, '#03050b', '#121a2b'); sc.fog = new THREE.FogExp2(0x0b1018, 0.045);
  sc.add(new THREE.HemisphereLight(0x5a6f99, 0x15141a, 0.55 * luna));
  const l = new THREE.DirectionalLight(0x8fa8ff, 1.1 * luna); l.position.set(-12, 22, 6); l.castShadow = true; l.shadow.mapSize.set(2048, 2048);
  Object.assign(l.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30 }); sc.add(l);
  M.caja(sc, 140, 0.2, 140, 0, -0.1, 0, M.matTex(M.TEX.arena(), [40, 40], 0x6c6a72));
  const nieve = M.mat(0x8d95a6, { roughness: 1 });
  let s = semilla; const az = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 140; i++) { const r = new THREE.Mesh(new THREE.CircleGeometry(0.3 + az() * 0.9, 7), nieve); r.rotation.x = -Math.PI / 2; r.position.set((az() - 0.5) * 70, 0.012 + i * 0.0001, (az() - 0.5) * 70); sc.add(r); }
  const tronco = M.mat(0x2b2018, { roughness: 1 }), hoja = M.mat(0x14261c, { roughness: 1 }), hoja2 = M.mat(0x1b3326, { roughness: 1 });
  const arboles = [];
  for (let i = 0; i < 260; i++) {
    const x = (az() - 0.5) * 80, z = (az() - 0.5) * 80; if (Math.hypot(x, z) < claro) continue;
    const h = 6 + az() * 8, g = new THREE.Group();
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.25, h, 7), tronco); t.position.y = h / 2; t.castShadow = true; g.add(t);
    for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.9 - k * 0.38, 2.6, 9), k % 2 ? hoja : hoja2); c.position.y = h * 0.35 + k * 1.5; c.castShadow = true; g.add(c); }
    g.position.set(x, 0, z); g.rotation.y = az() * 6; sc.add(g); arboles.push(g);
  }
  return { arboles };
}

/** Linterna en la mano de una persona (haz visible). Llama a lin.seguir() después de setTime. */
export function linterna(sc, p, alcance = 14) {
  const l = new THREE.SpotLight(0xfff1cf, 40, alcance, 0.32, 0.5, 1.3); const tg = new THREE.Object3D(); sc.add(tg); l.target = tg; sc.add(l);
  const haz = cono(sc, 0, 0, 0, alcance * 0.7, alcance * 0.18, 0xfff1cf, 0.05);
  const v = new THREE.Vector3(), d = new THREE.Vector3();
  return {
    seguir(baja = 0.25) {
      p.updateMatrixWorld(true); const mano = p.getObjectByName('Bip01_R_Hand') || p; mano.getWorldPosition(v);
      d.set(0, 0, 1).applyQuaternion(p.quaternion); d.y = -baja; d.normalize();
      l.position.copy(v); tg.position.copy(v).addScaledVector(d, 10);
      haz.position.copy(v); haz.lookAt(tg.position); haz.rotateX(-Math.PI / 2);
    },
  };
}

/** Brillo suave (sprite con degradado radial): fuego, faros, explosiones. */
export function brilloSprite(color = '#ffb060', tam = 4, op = 1) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, color);
  gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  sp.scale.setScalar(tam); return sp;
}

/** Bola de fuego con estela (meteoro). b.poner(pos, dir, brillo): dir = hacia dónde viaja. */
export function bolaFuego(sc, largo = 16) {
  const g = new THREE.Group(); sc.add(g);
  const nucleo = brilloSprite('#fff2c0', 3.2), halo = brilloSprite('#ff8a2a', 9, 0.8); g.add(halo); g.add(nucleo);
  const cola = []; for (let i = 0; i < 26; i++) { const sp = brilloSprite(i < 8 ? '#ffc060' : i < 16 ? '#ff7a20' : '#a03010', 2.6 - i * 0.07, 0.75 - i * 0.025); sc.add(sp); cola.push(sp); }
  const luz = new THREE.PointLight(0xff9a40, 300, 80, 1.6); g.add(luz);
  return { g, luz, poner(pos, dir, brillo = 1) {
    g.position.copy(pos); const d = dir.clone().normalize();
    cola.forEach((sp, i) => { sp.position.copy(pos).addScaledVector(d, -(i + 1) * largo / cola.length); sp.position.x += Math.sin(i * 1.7) * 0.15; sp.visible = brillo > 0.01; });
    luz.intensity = 300 * brillo; halo.scale.setScalar(8 + Math.random() * 1.5); g.visible = brillo > 0.01; } };
}

/** Objeto en forma de bellota (Kecksburg 1965): metal cobrizo con un anillo de símbolos raros en la base. */
export function bellota(sc, x = 0, z = 0) {
  const g = new THREE.Group(), met = M.mat(0x8a5a2b, { metalness: 0.75, roughness: 0.38 });
  const cuerpo = new THREE.Mesh(new THREE.SphereGeometry(1.25, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.62), met); cuerpo.scale.set(1, 1.35, 1); cuerpo.position.y = 0.9; g.add(cuerpo);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.0, 0.6, 32), M.mat(0x6e4520, { metalness: 0.8, roughness: 0.35 })); base.position.y = 0.55; g.add(base);
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 64; const c2 = cv.getContext('2d');
  c2.fillStyle = '#4a2c12'; c2.fillRect(0, 0, 1024, 64); c2.strokeStyle = '#e8c27a'; c2.lineWidth = 4;
  for (let i = 0; i < 26; i++) { const x0 = 14 + i * 39; c2.beginPath(); const k = (i * 7) % 5;
    if (k === 0) { c2.arc(x0 + 14, 32, 12, 0, Math.PI * 1.5); } else if (k === 1) { c2.moveTo(x0, 50); c2.lineTo(x0 + 14, 14); c2.lineTo(x0 + 28, 50); }
    else if (k === 2) { c2.moveTo(x0, 14); c2.lineTo(x0 + 28, 14); c2.moveTo(x0 + 14, 14); c2.lineTo(x0 + 14, 50); c2.arc(x0 + 14, 50, 4, 0, 6.3); }
    else if (k === 3) { c2.moveTo(x0, 32); c2.lineTo(x0 + 28, 32); c2.moveTo(x0 + 6, 16); c2.lineTo(x0 + 22, 48); }
    else { c2.rect(x0 + 4, 18, 20, 28); } c2.stroke(); }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const anillo = new THREE.Mesh(new THREE.CylinderGeometry(1.21, 1.21, 0.42, 48, 1, true), new THREE.MeshStandardMaterial({ map: tx, metalness: 0.6, roughness: 0.4, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.45 }));
  anillo.position.y = 0.55; g.add(anillo);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.position.set(x, -0.25, z); g.rotation.z = 0.18; sc.add(g); return g;
}

/** Camión militar verde con la carga tapada por una lona (frente hacia +X). */
export function camionMilitar(sc, carga = true) {
  const g = new THREE.Group(), verde = M.mat(0x3b4a2a, { roughness: 0.8 }), lona = M.mat(0x4f5236, { roughness: 1 });
  const add = (w, h, d, x, y, z, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; g.add(b); return b; };
  add(7, 0.35, 2.3, 0, 1.0, 0, M.mat(0x1d1f18)); add(1.9, 1.6, 2.3, 2.6, 2.0, 0, verde); add(0.05, 0.6, 1.9, 3.56, 2.3, 0, M.mat(0x0b0d10, { metalness: 0.7, roughness: 0.1 }));
  add(4.6, 0.6, 2.4, -1.0, 1.45, 0, verde);
  if (carga) { const t = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), lona); t.scale.set(2.1, 1.0, 1.1); t.position.set(-1.0, 1.9, 0); t.castShadow = true; g.add(t);
    for (const x of [-2.6, -1.0, 0.6]) add(0.06, 0.06, 2.45, x, 2.2, 0, M.mat(0x2a2a1e)); }
  for (const [x, z] of [[2.6, 1.1], [2.6, -1.1], [-0.6, 1.1], [-0.6, -1.1], [-2.4, 1.1], [-2.4, -1.1]]) {
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.4, 18), M.mat(0x111111)); r.rotation.x = Math.PI / 2; r.position.set(x, 0.52, z); g.add(r); }
  for (const z of [0.85, -0.85]) { add(0.05, 0.25, 0.25, 3.56, 1.5, z, emis(0xfff4d0, 3));
    cono(g, 3.6, 1.5, z, 12, 2.2, 0xfff2d0, 0.05, [0, 0, Math.PI / 2 - 0.06]);
    const l = new THREE.SpotLight(0xfff0cc, 80, 35, 0.45, 0.5, 1.2); l.position.set(3.6, 1.5, z); const tg = new THREE.Object3D(); tg.position.set(15, 0, z); g.add(tg); l.target = tg; g.add(l); }
  add(0.05, 0.18, 0.3, -3.52, 1.3, 0.9, emis(0xff2a1a, 2)); add(0.05, 0.18, 0.3, -3.52, 1.3, -0.9, emis(0xff2a1a, 2));
  sc.add(g); return g;
}

/** Calle de Brooklyn de día (nublado): vereda, casas de ladrillo vecinas, terreno con EXCAVACIÓN a la derecha (x≈7..15).
 *  Devuelve {hueco: [x, z]}. El edificio que cae va con edificioQueCae() en x≈0. */
export function calleBrooklyn(sc, { hueco = true } = {}) {
  M.cielo(sc, '#9aa6b4', '#d9dde2'); sc.fog = new THREE.Fog(0xc9ced4, 40, 140);
  M.luces(sc, { sol: 1.6, cielo_: 1.4, dir: [-10, 18, 14], color: 0xf2f0ea });
  const con = M.TEX.concreto(), lad = M.TEX.ladrillo();
  M.caja(sc, 160, 0.2, 60, 0, -0.1, 10, M.matTex(con, [40, 15], 0x5c5c60));
  M.caja(sc, 160, 0.25, 4, 0, 0.02, 7, M.matTex(con, [40, 1], 0x9a968e));
  for (let x = -60; x < 60; x += 4) M.caja(sc, 2, 0.02, 0.15, x, 0.01, 13, M.mat(0xe8e0b0), false);
  for (const [x, w, h, c] of [[-9, 6, 9, 0xa7705a], [-15.5, 7, 12, 0x8a5d4a], [-22, 6, 9, 0xb08a70], [21, 8, 12, 0x93664f], [28, 6, 9, 0xa87a62]]) {
    M.caja(sc, w, h, 10, x, h / 2, -1, M.matTex(lad, [w / 2, h / 2], c));
    for (let p = 0; p < h / 3 - 0.5; p++) for (let k = 0; k < Math.floor(w / 1.8); k++)
      M.caja(sc, 0.9, 1.4, 0.1, x - w / 2 + 1.1 + k * 1.8, 1.8 + p * 3, 4.02, M.mat(0x1b2028, { roughness: 0.2, metalness: 0.4 }), false);
  }
  if (hueco) {                                   // terreno de al lado con un hueco excavado y tierra amontonada
    const tierra = M.matTex(M.TEX.arena(), [4, 4], 0x7a6248);
    M.caja(sc, 10, 0.25, 10, 12, -0.1, -1, M.mat(0x3a2e22));        // fondo oscuro del hueco (se ve hundido por las paredes)
    M.caja(sc, 10, 0.05, 10, 12, -3.0, -1, tierra);
    for (const [x, z, w, d] of [[7.05, -1, 0.1, 10], [16.95, -1, 0.1, 10], [12, -6, 10, 0.1]]) M.caja(sc, w, 3, d, x, -1.5, z, tierra);
    for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(1.2 + i * 0.2, 1.4, 8), tierra); m.position.set(13 + (i % 3) * 1.6, 0.6, -5 + Math.floor(i / 3) * 1.4); sc.add(m); }
    const valla = M.mat(0x2f6b3a); for (let x = 7.5; x < 17; x += 1.2) M.caja(sc, 1.1, 2, 0.05, x, 1, 4.2, valla);
  }
  return { hueco: [12, -1] };
}

/** Polvo (nube gris que crece). p.poner(t) con t = segundos desde el derrumbe. */
export function nubePolvo(sc, x, y, z, n = 40, tam = 6) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(190,180,165,0.9)'); gr.addColorStop(1, 'rgba(190,180,165,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const tx = new THREE.CanvasTexture(c);
  const ps = []; let s = 9; const az = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < n; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0 }));
    sp.userData = { dx: (az() - 0.5) * 2, dy: az() * 0.8 + 0.2, dz: (az() - 0.2) * 1.6, r: 0.6 + az() }; sc.add(sp); ps.push(sp); }
  return { poner(t) { ps.forEach(sp => { const u = sp.userData, k = Math.max(0, t); sp.visible = t > 0;
    sp.position.set(x + u.dx * k * 2.2, y + u.dy * k * 2.5 + 0.5, z + u.dz * k * 2.2); sp.scale.setScalar(tam * u.r * (0.4 + k * 0.6));
    sp.material.opacity = Math.min(0.85, k * 2) * Math.max(0, 1 - k / 9); }); } };
}

/** Edificio de ladrillo de 3 pisos hecho de pedazos que se desploman hacia el lado del hueco (+X).
 *  e.poner(t): t = segundos desde que empieza a caer (negativo = de pie). */
export function edificioQueCae(sc, x0 = 0, z0 = -1, ancho = 7, alto = 9.6, fondo = 10) {
  const lad = M.TEX.ladrillo(), m1 = M.matTex(lad, [1, 1], 0xa9654a), vid = M.mat(0x1b2028, { roughness: 0.2, metalness: 0.4 }), los = M.mat(0x8f8a84);
  const piezas = []; let s = 5; const az = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const pw = 1.4, ph = 1.6, nx = Math.round(ancho / pw), ny = Math.round(alto / ph);
  const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; sc.add(m);
    m.userData = { p0: m.position.clone(), r: [az() - 0.5, az() - 0.5, az() - 0.5], d: 0 }; piezas.push(m); return m; };
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {         // fachada
    const x = x0 - ancho / 2 + pw / 2 + i * pw, y = ph / 2 + j * ph;
    const p = add(new THREE.BoxGeometry(pw, ph, 0.35), m1, x, y, z0 + fondo / 2);
    if (j % 2 === 1 && i % 2 === 0) { const v = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.0, 0.06), vid); v.position.set(0, 0, 0.19); p.add(v); }
  }
  for (const lado of [-1, 1]) for (let k = 0; k < Math.round(fondo / pw); k++) for (let j = 0; j < ny; j++)   // costados
    add(new THREE.BoxGeometry(0.35, ph, pw), m1, x0 + lado * ancho / 2, ph / 2 + j * ph, z0 - fondo / 2 + pw / 2 + k * pw);
  for (let j = 1; j <= 3; j++) for (let i = 0; i < 3; i++) add(new THREE.BoxGeometry(ancho / 3, 0.3, fondo), los, x0 - ancho / 3 + i * ancho / 3, j * 3.2, z0);   // losas
  const xm = x0 + ancho / 2;
  piezas.forEach(p => { const u = p.userData; u.d = (xm - u.p0.x) * 0.12 + (alto - u.p0.y) * 0.03 + az() * 0.35; u.v = 1.5 + az() * 2.5; u.fin = 0.4 + az() * 1.6; });
  return { piezas, poner(t) { piezas.forEach(p => { const u = p.userData, k = t - u.d;
    if (k <= 0) { p.position.copy(u.p0); p.rotation.set(0, 0, 0); return; }
    const y = Math.max(u.fin * (u.p0.y / alto) + 0.2, u.p0.y - 4.9 * k * k);
    p.position.set(u.p0.x + u.v * k * (1 + (u.p0.y / alto)), y, u.p0.z + u.r[2] * k * 1.5);
    const gir = Math.min(1, k * 0.8); p.rotation.set(u.r[0] * 2 * gir, u.r[1] * gir, -u.r[2] * 2.5 * gir - gir * 0.6); }); } };
}

/** Excavadora amarilla sencilla (cabina + brazo). ex.mover(k) baja y sube el brazo (k 0..1). */
export function excavadora(sc, x, z, giro = 0) {
  const g = new THREE.Group(), am = M.mat(0xe0a020, { roughness: 0.5 }), ne = M.mat(0x1a1a1a);
  const add = (w, h, d, x_, y_, z_, m, padre = g) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x_, y_, z_); b.castShadow = true; padre.add(b); return b; };
  add(3.2, 0.7, 2.4, 0, 0.35, 0, ne); add(2.6, 1.0, 2.2, 0, 1.2, 0, am); add(1.1, 1.1, 1.0, 0.6, 2.2, 0.55, am);
  const brazo = new THREE.Group(); brazo.position.set(1.2, 1.6, -0.3); g.add(brazo);
  add(3.2, 0.4, 0.4, 1.6, 0, 0, am, brazo); const ant = new THREE.Group(); ant.position.set(3.2, 0, 0); brazo.add(ant);
  add(0.35, 2.4, 0.35, 0, -1.2, 0, am, ant); add(0.8, 0.6, 0.9, 0.2, -2.4, 0, ne, ant);
  g.position.set(x, 0, z); g.rotation.y = giro; sc.add(g);
  return { g, mover(k) { brazo.rotation.z = -0.5 + Math.sin(k * Math.PI * 2) * 0.35; ant.rotation.z = 0.3 + Math.cos(k * Math.PI * 2) * 0.3; } };
}

// ======================= 14-nov: selva y río, balsa, bote, sala de computadoras, posada con vela, celda, oficina =======================
function _azar(s0 = 11) { let s = s0; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
function _texAgua(base = '#5b4a33', vetas = 'rgba(230,220,190,0.35)') {
  const c = document.createElement('canvas'); c.width = 256; c.height = 512; const g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, 256, 512); const az = _azar(5);
  for (let i = 0; i < 260; i++) { g.strokeStyle = vetas; g.lineWidth = 1 + az() * 2.5; g.beginPath(); const x = az() * 256, y = az() * 512, l = 20 + az() * 70;
    g.moveTo(x, y); g.bezierCurveTo(x + 6, y + l * 0.3, x - 6, y + l * 0.6, x + (az() - 0.5) * 10, y + l); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** Árbol de selva (tronco alto + copas redondas). */
export function arbolSelva(sc, x, z, h = 12, az = Math.random) {
  const g = new THREE.Group(), tr = M.mat(0x4a3a2a, { roughness: 1 });
  const t = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.35, h, 7), tr); t.position.y = h / 2; t.castShadow = true; g.add(t);
  const verdes = [0x2f5a24, 0x3d6b2a, 0x264a1d, 0x4c7a32, 0x1f3d18];
  for (let k = 0; k < 5; k++) { const r = 1.6 + az() * 2.2, m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), M.mat(verdes[Math.floor(az() * 5)], { roughness: 1, flatShading: true }));
    m.position.set((az() - 0.5) * 3, h - 0.5 + (az() - 0.3) * 2.5, (az() - 0.5) * 3); m.scale.y = 0.7; m.castShadow = true; g.add(m); }
  g.position.set(x, 0, z); sc.add(g); return g;
}
/** Río en la selva (de día, nublado). El agua corre hacia +Z, el cauce va de x=-ancho/2 a ancho/2.
 *  caida = z donde termina el río en una cascada (null = sin cascada). Llama a rio.mover(t) cada cuadro. */
export function rioSelva(sc, { ancho = 14, caida = null, semilla = 3, rapidos = true, dia = 1 } = {}) {
  M.cielo(sc, '#8fa3a8', '#d4d8c8'); sc.fog = new THREE.Fog(0xb7bfae, 25, 110);
  M.luces(sc, { sol: 2.2 * dia, cielo_: 1.3 * dia, dir: [-12, 20, 8], color: 0xfff3dc });
  const az = _azar(semilla), largo = 200, zfin = caida ?? 100;
  const tex = _texAgua('#7d6d50', 'rgba(235,228,205,0.22)'); tex.repeat.set(3, 12);
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(ancho + 6, largo), new THREE.MeshStandardMaterial({ map: tex, color: 0xd8c8a4, roughness: 0.15, metalness: 0.25 }));
  agua.rotation.x = -Math.PI / 2; agua.position.set(0, 0, zfin - largo / 2); agua.receiveShadow = true; sc.add(agua);
  const tierra = M.matTex(M.TEX.arena(), [20, 40], 0x5e5236);
  for (const lado of [-1, 1]) {
    M.caja(sc, 60, 1.2, caida != null ? largo + 1 : largo + 60, lado * (ancho / 2 + 30), 0.2, caida != null ? zfin - largo / 2 + 0.5 : zfin - largo / 2, tierra);
    const roca = M.matTex(M.TEX.roca(), [6, 2], 0x8a7a66);
    for (let z = zfin - 4; z > zfin - 140; z -= 6 + az() * 6) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1.2 + az() * 1.8, 0), roca);
      r.position.set(lado * (ancho / 2 + 0.6 + az()), 0.3, z); r.rotation.set(az(), az(), az()); r.castShadow = true; sc.add(r); }
    for (let i = 0; i < 70; i++) { const z = zfin - (caida != null ? 2 : -8) - az() * 150, x = lado * (ancho / 2 + 2.5 + az() * 22); arbolSelva(sc, x, z, 9 + az() * 10, az); }
    for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.8 + az() * 1.2, 0), M.mat(az() < 0.5 ? 0x3a6a28 : 0x2c5220, { flatShading: true }));
      m.position.set(lado * (ancho / 2 + 1.2 + az() * 4), 0.7, zfin - (caida != null ? 1.5 : -6) - az() * 140); m.scale.y = 0.6; sc.add(m); }
  }
  const espuma = [], rocas = [];
  const mEsp = new THREE.MeshBasicMaterial({ color: 0xf2efe6, transparent: true, opacity: 0.6, depthWrite: false });
  if (rapidos) for (let i = 0; i < 26; i++) {
    const x = (az() - 0.5) * (ancho - 2), z = zfin - 3 - az() * 40;
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.4 + az() * 0.7, 0), M.matTex(M.TEX.roca(), [1, 1], 0x6a6258)); r.position.set(x, 0.05, z); r.castShadow = true; sc.add(r); rocas.push(r);
    for (let k = 0; k < 3; k++) { const e = new THREE.Mesh(new THREE.CircleGeometry(0.5 + az() * 0.8, 10), mEsp); e.rotation.x = -Math.PI / 2; e.position.set(x + (az() - 0.5) * 1.5, 0.03 + k * 0.002, z + 0.8 + k * 0.7); sc.add(e); espuma.push(e); }
  }
  let cascada = null, bruma = [];
  if (caida != null) {                      // cascada: el agua cae 8 m después de zfin a una poza
    const tc = _texAgua('#b9c2bf', 'rgba(255,255,255,0.75)'); tc.repeat.set(4, 2);
    cascada = new THREE.Mesh(new THREE.PlaneGeometry(ancho + 6, 9), new THREE.MeshStandardMaterial({ map: tc, color: 0xffffff, roughness: 0.3, transparent: true, opacity: 0.8 }));
    cascada.position.set(0, -4.4, zfin + 0.6); cascada.rotation.x = -0.12; sc.add(cascada);
    M.caja(sc, 220, 0.5, 90, 0, -9.3, zfin + 46, tierra);
    for (let i = 0; i < 40; i++) { const lado = az() < 0.5 ? -1 : 1; arbolSelva(sc, lado * (ancho / 2 + 6 + az() * 30), zfin + 6 + az() * 40, 9 + az() * 8, az).position.y = -9; }
    const poza = new THREE.Mesh(new THREE.PlaneGeometry(ancho + 8, 60), new THREE.MeshStandardMaterial({ map: tex, color: 0x7f735a, roughness: 0.3 }));
    poza.rotation.x = -Math.PI / 2; poza.position.set(0, -8.8, zfin + 20); sc.add(poza);
    M.caja(sc, 60, 9, 2, -(ancho / 2 + 30), -4.4, zfin + 1, M.matTex(M.TEX.roca(), [10, 2], 0x6e665c));
    M.caja(sc, 60, 9, 2, (ancho / 2 + 30), -4.4, zfin + 1, M.matTex(M.TEX.roca(), [10, 2], 0x6e665c));
    for (let i = 0; i < 30; i++) { const b = brilloSprite('#e8eee8', 4 + az() * 4, 0.1); b.material.blending = THREE.NormalBlending; b.position.set((az() - 0.5) * ancho, -7 + az() * 3, zfin + 1.5 + az() * 3); sc.add(b); bruma.push(b); }
  }
  return { agua, tex, espuma, cascada, bruma, zfin, mover(t, vel = 1) {
    tex.offset.y = -t * 0.35 * vel; if (cascada) cascada.material.map.offset.y = t * 1.6;
    espuma.forEach((e, i) => { e.material.opacity = 0.45 + 0.25 * Math.sin(t * 6 + i); e.scale.setScalar(1 + 0.15 * Math.sin(t * 5 + i * 2)); });
    bruma.forEach((b, i) => { b.position.y += Math.sin(t * 2 + i) * 0.01; }); } };
}
/** Balsa de troncos (frente hacia +Z). */
export function balsa(sc) {
  const g = new THREE.Group(), m = M.mat(0x6b5133, { roughness: 1 }), soga = M.mat(0xb59a6a);
  for (let i = 0; i < 7; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 3.4, 10), m); l.rotation.x = Math.PI / 2; l.position.set(-0.78 + i * 0.26, 0.12, 0); l.castShadow = true; l.receiveShadow = true; g.add(l); }
  for (const z of [-1.2, 0, 1.2]) { const s = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.06, 0.08), soga); s.position.set(0, 0.25, z); g.add(s); }
  const mo = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 0.4), M.mat(0x5a6a3a)); mo.position.set(0.4, 0.42, -1.1); mo.castShadow = true; g.add(mo);
  sc.add(g); return g;
}
/** Bote de madera con motor fuera de borda (frente hacia +X). */
export function bote(sc, color = 0x7a5a3a) {
  const g = new THREE.Group(), m = M.mat(color, { roughness: 0.8 });
  const add = (w, h, d, x, y, z, mm = m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm); b.position.set(x, y, z); b.castShadow = true; g.add(b); return b; };
  add(5, 0.12, 1.4, 0, 0.1, 0); add(5, 0.6, 0.1, 0, 0.4, 0.7); add(5, 0.6, 0.1, 0, 0.4, -0.7); add(0.1, 0.6, 1.4, -2.5, 0.4, 0);
  const proa = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.4, 4), m); proa.rotation.z = -Math.PI / 2; proa.rotation.x = Math.PI / 4; proa.position.set(3.1, 0.4, 0); g.add(proa);
  add(0.4, 0.6, 0.35, -2.75, 0.75, 0, M.mat(0x222222)); add(0.12, 0.8, 0.12, -2.8, 0.1, 0, M.mat(0x333333));
  sc.add(g); return g;
}
/** Sala de computadoras de universidad de noche (filas de escritorios con monitores). sala.pantallas(k): 0..1 cuántas se encienden. */
export function salaComputadoras(sc, filas = 4, cols = 6) {
  sc.background = new THREE.Color(0x05070b); sc.add(new THREE.HemisphereLight(0x3a4a66, 0x0a0a0c, 0.35));
  const piso = M.matTex(M.TEX.concreto(), [6, 6], 0x3d3a40), pared = M.matTex(M.TEX.concreto(), [4, 1], 0x5a5a62);
  M.caja(sc, 20, 0.1, 20, 0, -0.05, 0, piso); M.caja(sc, 20, 4, 0.2, 0, 2, -7, pared); M.caja(sc, 0.2, 4, 20, -8, 2, 0, pared);
  for (let i = 0; i < 4; i++) M.caja(sc, 0.06, 1.4, 1.8, -7.9, 2.0, -4 + i * 3, emis(0x1d2c4a, 0.5), false);
  const madera = M.mat(0x6a5a48), pantallas = [], az = _azar(17);
  for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) {
    const x = -5 + c * 2.0, z = -5 + f * 2.4;
    M.caja(sc, 1.6, 0.05, 0.8, x, 0.75, z, madera); M.caja(sc, 0.05, 0.75, 0.7, x - 0.75, 0.375, z, madera); M.caja(sc, 0.05, 0.75, 0.7, x + 0.75, 0.375, z, madera);
    M.caja(sc, 0.5, 0.42, 0.42, x, 1.0, z - 0.15, M.mat(0xcfc8b6, { roughness: 0.5 }));
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.31), new THREE.MeshBasicMaterial({ color: 0x0b0f0b })); scr.position.set(x, 1.0, z + 0.065); sc.add(scr);
    const l = new THREE.PointLight(0x4cff88, 0, 2.2, 1.6); l.position.set(x, 1.05, z + 0.4); sc.add(l);
    M.caja(sc, 0.45, 0.03, 0.16, x, 0.79, z + 0.25, M.mat(0xd8d2c0));
    pantallas.push({ scr, l, orden: az() });
  }
  pantallas.sort((a, b) => a.orden - b.orden);
  return { pantallas(k, t = 0, color = 0x3cff7a) { pantallas.forEach((p, i) => { const on = i / pantallas.length < k;
    const parp = on ? 0.75 + 0.25 * Math.sin(t * 20 + i * 3) : 0; p.scr.material.color.setHex(on ? color : 0x0b0f0b); p.scr.material.color.multiplyScalar(on ? parp : 1);
    p.l.color.setHex(color); p.l.intensity = on ? 1.4 * parp : 0; }); } };
}
/** Caja de hierro con tapa que se abre (tapa.rotation.x). Devuelve {g, abrir(k)}. */
export function cajaHierro(sc, x = 0, y = 0, z = 0, tam = 0.5) {
  const g = new THREE.Group(), hi = M.mat(0x3a3530, { metalness: 0.7, roughness: 0.55 }), rem = M.mat(0x6a5a40, { metalness: 0.8, roughness: 0.4 });
  const cu = new THREE.Mesh(new THREE.BoxGeometry(tam * 1.4, tam * 0.7, tam), hi); cu.position.y = tam * 0.35; cu.castShadow = true; g.add(cu);
  for (const xx of [-0.5, 0.5]) { const b = new THREE.Mesh(new THREE.BoxGeometry(tam * 0.08, tam * 0.72, tam * 1.02), rem); b.position.set(xx * tam, tam * 0.35, 0); g.add(b); }
  const piv = new THREE.Group(); piv.position.set(0, tam * 0.7, -tam / 2); g.add(piv);
  const tapa = new THREE.Mesh(new THREE.BoxGeometry(tam * 1.42, tam * 0.12, tam * 1.02), hi); tapa.position.set(0, tam * 0.06, tam / 2); tapa.castShadow = true; piv.add(tapa);
  const cand = new THREE.Mesh(new THREE.BoxGeometry(tam * 0.18, tam * 0.2, tam * 0.05), rem); cand.position.set(0, tam * 0.55, tam * 0.52); g.add(cand);
  g.position.set(x, y, z); sc.add(g); return { g, abrir(k) { piv.rotation.x = -ease(k) * 1.9; } };
}
/** Hoja de papel viejo llena de números (como los papeles de Beale). */
export function hojaNumeros(sc, x, y, z, semilla = 1, ancho = 0.42) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 660; const g = c.getContext('2d');
  g.fillStyle = '#d9c9a0'; g.fillRect(0, 0, 512, 660); const az = _azar(semilla * 7 + 3);
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(120,90,40,${az() * 0.08})`; g.beginPath(); g.arc(az() * 512, az() * 660, 4 + az() * 30, 0, 6.3); g.fill(); }
  g.fillStyle = '#2a1e12'; g.font = 'italic 25px Georgia, serif';
  for (let l = 0; l < 20; l++) { let s = ''; for (let k = 0; k < 9; k++) s += Math.floor(1 + az() * 980) + ', '; g.fillText(s, 22, 50 + l * 30); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(ancho, ancho * 1.29), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; sc.add(m); return m;
}
/** Cuarto de posada antigua de noche, iluminado por una vela sobre la mesa (mesa en 0,0; cara de lectura hacia +Z). vela.mover(t) titila. */
export function posadaVela(sc) {
  sc.background = new THREE.Color(0x070504); sc.add(new THREE.HemisphereLight(0x5a4630, 0x0c0806, 0.25));
  const tabla = M.mat(0x5a3e26, { roughness: 0.9 }), pared = M.matTex(M.TEX.concreto(), [3, 2], 0x7a6a56);
  M.caja(sc, 10, 0.1, 10, 0, -0.05, 0, M.matTex(M.TEX.arena(), [4, 4], 0x5a4632)); M.caja(sc, 10, 3.2, 0.2, 0, 1.6, -2.6, pared); M.caja(sc, 0.2, 3.2, 10, -3.2, 1.6, 0, pared);
  for (let i = 0; i < 6; i++) M.caja(sc, 10, 0.18, 0.18, 0, 3.0, -2.4 + i * 1.2, tabla);
  M.caja(sc, 1.8, 0.08, 1.0, 0, 0.78, 0, tabla); for (const [x, z] of [[-0.8, -0.42], [0.8, -0.42], [-0.8, 0.42], [0.8, 0.42]]) M.caja(sc, 0.08, 0.78, 0.08, x, 0.39, z, tabla);
  M.caja(sc, 0.6, 1.8, 0.4, -2.6, 0.9, -2.2, tabla); M.caja(sc, 0.8, 0.05, 0.3, -2.0, 1.6, -2.45, tabla);
  const vela = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 12), M.mat(0xefe6cf)); vela.position.set(-0.55, 0.93, -0.2); sc.add(vela);
  const llama = brilloSprite('#ffb04a', 0.18); llama.position.set(-0.55, 1.08, -0.2); sc.add(llama);
  const halo = brilloSprite('#ff9a30', 1.4, 0.35); halo.position.copy(llama.position); sc.add(halo);
  const luz = new THREE.PointLight(0xffa34a, 6, 7, 1.6); luz.position.set(-0.55, 1.15, -0.2); luz.castShadow = true; luz.shadow.mapSize.set(1024, 1024); sc.add(luz);
  return { mover(t) { const f = 0.85 + 0.1 * Math.sin(t * 13) + 0.05 * Math.sin(t * 31); luz.intensity = 6 * f; llama.scale.set(0.12, 0.2 * f, 1); } };
}
/** Celda de prisión pequeña: catre, inodoro, foco arriba y puerta de barrotes en z=+1.6 (el preso adentro, mirando a +Z). */
export function celda(sc) {
  sc.background = new THREE.Color(0x050506); sc.add(new THREE.HemisphereLight(0xc8d0d8, 0x101010, 0.3));
  const con = M.matTex(M.TEX.concreto(), [2, 1], 0x8c8a86);
  M.caja(sc, 8, 0.1, 8, 0, -0.05, 0, M.matTex(M.TEX.concreto(), [3, 3], 0x5f5d5a));
  M.caja(sc, 0.2, 3, 3.4, -1.3, 1.5, 0, con); M.caja(sc, 0.2, 3, 3.4, 1.3, 1.5, 0, con); M.caja(sc, 2.8, 3, 0.2, 0, 1.5, -1.6, con); M.caja(sc, 2.8, 0.2, 3.4, 0, 3, 0, con);
  M.caja(sc, 0.8, 0.12, 2.0, -0.8, 0.45, -0.4, M.mat(0x6a6a6a, { metalness: 0.5 })); M.caja(sc, 0.75, 0.12, 1.9, -0.8, 0.56, -0.4, M.mat(0x8a8f96));
  M.caja(sc, 0.4, 0.45, 0.5, 0.95, 0.22, -1.2, M.mat(0xb8b8b8, { metalness: 0.7, roughness: 0.3 }));
  const barra = M.mat(0x4f4f4f, { metalness: 0.7, roughness: 0.4 });
  for (let x = -1.15; x <= 1.16; x += 0.16) M.caja(sc, 0.04, 3, 0.04, x, 1.5, 1.6, barra, false);
  M.caja(sc, 2.6, 0.08, 0.08, 0, 1.0, 1.6, barra, false); M.caja(sc, 2.6, 0.08, 0.08, 0, 2.2, 1.6, barra, false);
  M.caja(sc, 0.3, 0.05, 0.3, 0, 2.93, 0, emis(0xf4f0e0, 2), false);
  const l = new THREE.SpotLight(0xf0ecdc, 18, 6, 0.9, 0.6, 1.4); l.position.set(0, 2.9, 0); const tg = new THREE.Object3D(); tg.position.set(0, 0, 0); sc.add(tg); l.target = tg; l.castShadow = true; sc.add(l);
  M.caja(sc, 8, 3, 0.2, 0, 1.5, 4.5, M.matTex(M.TEX.concreto(), [3, 1], 0x4a4846));
}
/** Oficina de empresa de los 80 (luz de tubo, escritorios con teléfonos). El escritorio principal está en (0, 0) mirando a +Z. */
export function oficina(sc) {
  sc.background = new THREE.Color(0x15171a); sc.add(new THREE.HemisphereLight(0xe8f0ff, 0x30302c, 0.7));
  M.caja(sc, 16, 0.1, 16, 0, -0.05, 0, M.matTex(M.TEX.arena(), [6, 6], 0x6a6a5e)); M.caja(sc, 16, 3, 0.2, 0, 1.5, -3, M.matTex(M.TEX.concreto(), [4, 1], 0xb8b2a2));
  M.caja(sc, 0.2, 3, 16, -5, 1.5, 0, M.matTex(M.TEX.concreto(), [4, 1], 0xb8b2a2));
  for (const [x, z] of [[-2, -1.5], [1.5, 2.5], [0, 5], [3.5, 0]]) { M.caja(sc, 2.0, 1.4, 0.06, x, 0.7, z - 0.8, M.mat(0x5a6e7a)); }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { M.caja(sc, 1.6, 0.06, 0.2, -2 + i * 3, 2.95, -1 + j * 3, emis(0xf6faff, 2.2), false);
    const l = new THREE.PointLight(0xeef4ff, 5, 7, 1.5); l.position.set(-2 + i * 3, 2.7, -1 + j * 3); sc.add(l); }
  const esc = (x, z) => { M.caja(sc, 1.6, 0.05, 0.8, x, 0.75, z, M.mat(0x8a7a62)); M.caja(sc, 1.6, 0.7, 0.05, x, 0.37, z - 0.38, M.mat(0x6a5e4c));
    M.caja(sc, 0.22, 0.08, 0.18, x + 0.5, 0.82, z, M.mat(0x1d1d1d)); M.caja(sc, 0.06, 0.05, 0.2, x + 0.5, 0.89, z, M.mat(0x1d1d1d));
    for (let k = 0; k < 3; k++) M.caja(sc, 0.3, 0.01, 0.22, x - 0.3 + k * 0.02, 0.79 + k * 0.012, z + 0.05, M.mat(0xece6d6), false); };
  esc(0, 0); esc(-2, -1.5); esc(3.5, 0); esc(1.5, 2.5);
}
/** Teléfono en la mano derecha (auricular). Llama a tel.seguir() después de setTime. */
export function telefonoMano(sc, p, color = 0x1d1d1d) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.2, 0.06), M.mat(color, { roughness: 0.5 })); sc.add(m);
  const v = new THREE.Vector3(), q = new THREE.Quaternion();
  return { seguir() { p.updateMatrixWorld(true); const mano = p.getObjectByName('Bip01_R_Hand') || p; mano.getWorldPosition(v); mano.getWorldQuaternion(q); m.position.copy(v); m.quaternion.copy(q); } };
}

// ===================== 15-nov: mar de noche, remolcador, cabina hundida, desierto, luces en V, máquina de refrescos =====================
/** Mar abierto de noche con olas que se mueven (tormenta opcional: lluvia + relámpagos). mar.mover(t); mar.relampago(k 0..1). */
export function marNoche(sc, { tormenta = true, olas = 1 } = {}) {
  M.cielo(sc, '#03060c', '#162130'); sc.fog = new THREE.FogExp2(0x0a1220, 0.022);
  const hemi = new THREE.HemisphereLight(0x7a90b8, 0x0a0c12, 0.9); sc.add(hemi);
  const luna = new THREE.DirectionalLight(0x9db4ff, 0.9); luna.position.set(-20, 30, 10); sc.add(luna);
  const geo = new THREE.PlaneGeometry(240, 240, 120, 120); geo.rotateX(-Math.PI / 2);
  const base = geo.attributes.position.array.slice();
  const agua = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x0d2233, roughness: 0.25, metalness: 0.45, flatShading: true })); sc.add(agua);
  const flash = new THREE.DirectionalLight(0xdfe8ff, 0); flash.position.set(15, 40, -30); sc.add(flash);
  let lluvia = null;
  if (tormenta) { const n = 2500, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - 0.5) * 60; p[i * 3 + 1] = Math.random() * 30; p[i * 3 + 2] = (Math.random() - 0.5) * 60; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    lluvia = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xaab8d0, size: 0.06, transparent: true, opacity: 0.55 })); sc.add(lluvia); }
  const alto = (x, z, t) => olas * (0.55 * Math.sin(x * 0.18 + t * 1.3) + 0.35 * Math.sin(z * 0.23 - t * 1.1) + 0.18 * Math.sin((x + z) * 0.5 + t * 2.2));
  return { agua, alto, flash, mover(t) {
      const a = geo.attributes.position.array;
      for (let i = 0; i < a.length; i += 3) a[i + 1] = alto(base[i], base[i + 2], t);
      geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
      if (lluvia) { const q = lluvia.geometry.attributes.position.array; for (let i = 1; i < q.length; i += 3) { q[i] -= 0.9; if (q[i] < 0) q[i] += 30; } lluvia.geometry.attributes.position.needsUpdate = true; }
    },
    relampago(k) { flash.intensity = 7 * k; hemi.intensity = 0.9 + 2.2 * k; } };
}
/** Remolcador de altamar (casco rojo y negro, puente blanco con ventanas encendidas, mástil con luces). Frente hacia +X, largo ~14 m. */
export function remolcador(sc) {
  const g = new THREE.Group(); const add = (w, h, d, x, y, z, mm) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm); b.position.set(x, y, z); b.castShadow = true; g.add(b); return b; };
  const rojo = M.mat(0x8a1e18, { roughness: 0.6 }), negro = M.mat(0x16181b, { roughness: 0.5 }), blanco = M.mat(0xd9d6cc, { roughness: 0.6 });
  add(13, 1.6, 4.6, 0, -0.4, 0, rojo); add(13.2, 1.3, 4.8, 0, 1.0, 0, negro);
  const proa = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.3, 2.9, 3, 1, false), negro); proa.rotation.y = Math.PI / 6; proa.scale.set(1.2, 1, 1); proa.position.set(6.7, 0.3, 0); g.add(proa);
  add(13, 0.15, 4.6, 0, 1.72, 0, M.mat(0x4d4a44));
  add(5, 2.2, 3.6, 1.8, 2.9, 0, blanco); add(3.4, 1.6, 3.2, 2.4, 4.8, 0, blanco); add(3.6, 0.15, 3.4, 2.4, 5.65, 0, M.mat(0x3a3a3a));
  for (let i = 0; i < 4; i++) { add(0.05, 0.6, 0.55, 4.12, 4.9, -1.2 + i * 0.8, emis(0xffd18a, 1.2)); add(0.55, 0.6, 0.05, 1.2 + i * 0.8, 4.9, 1.62, emis(0xffd18a, 1.0)); }
  for (let i = 0; i < 5; i++) add(0.5, 0.5, 0.05, -0.2 + i * 0.9, 2.9, 1.82, emis(0xffc070, 0.7));
  add(0.2, 4, 0.2, 2.4, 7.6, 0, M.mat(0x2a2a2a)); add(1.4, 0.12, 0.12, 2.4, 8.4, 0, M.mat(0x2a2a2a));
  add(0.9, 1.4, 0.9, 0.2, 4.2, 0, M.mat(0xc8b820));
  add(0.15, 0.15, 0.15, 2.4, 9.6, 0, emis(0xffffff, 4)); add(0.15, 0.15, 0.15, 3.1, 8.4, 0.1, emis(0xff2020, 3)); add(0.15, 0.15, 0.15, 1.7, 8.4, -0.1, emis(0x20ff40, 3));
  for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.16, 8, 14), M.mat(0x111111)); r.position.set(-5 + i * 2, 0.9, 2.45); g.add(r); }
  add(3, 0.8, 0.5, -4.5, 2.1, 0, M.mat(0x6b4a2a));
  const l = new THREE.PointLight(0xffc880, 25, 14, 1.6); l.position.set(2, 4, 2.5); g.add(l);
  const l2 = new THREE.PointLight(0xffe0b0, 30, 18, 1.6); l2.position.set(-3, 3.5, 0); g.add(l2);
  sc.add(g); return g;
}
/** Cabina de barco hundido y volteado (al revés: la cama y la mesa quedan en el techo). Agua oscura hasta y=agua.
 *  Persona de pie en (0, 0) con la cabeza afuera del agua. cab.mover(t) mueve la superficie; cab.buzo(k) prende una linterna que entra por la puerta (x=-2). */
export function cabinaHundida(sc, { nivel = 1.45 } = {}) {
  sc.background = new THREE.Color(0x010204); sc.fog = new THREE.FogExp2(0x02060a, 0.12);
  sc.add(new THREE.HemisphereLight(0x3a5a70, 0x05080a, 0.25));
  const pared = M.matTex(M.TEX.concreto(), [2, 1], 0x5c6a6a), metal = M.mat(0x3d4442, { roughness: 0.7, metalness: 0.4 });
  M.caja(sc, 5, 0.1, 5, 0, -0.05, 0, metal); M.caja(sc, 5, 0.1, 5, 0, 2.55, 0, pared);
  M.caja(sc, 0.1, 2.6, 5, -2.5, 1.25, 0, pared); M.caja(sc, 0.1, 2.6, 5, 2.5, 1.25, 0, pared); M.caja(sc, 5, 2.6, 0.1, 0, 1.25, -2.5, pared); M.caja(sc, 5, 2.6, 0.1, 0, 1.25, 2.5, pared);
  // muebles al revés colgando del "techo" (que antes era el piso)
  M.caja(sc, 1.9, 0.35, 0.9, 1.3, 2.3, -1.9, M.mat(0x5a4a3a)); M.caja(sc, 1.8, 0.18, 0.85, 1.3, 2.05, -1.9, M.mat(0x8a8e88));
  M.caja(sc, 1.0, 0.05, 0.7, -1.4, 1.85, -1.6, M.mat(0x4a3424)); for (const [x, z] of [[-1.85, -1.9], [-0.95, -1.9], [-1.85, -1.3], [-0.95, -1.3]]) M.caja(sc, 0.05, 0.65, 0.05, x, 2.2, z, M.mat(0x4a3424));
  M.caja(sc, 0.1, 1.9, 0.9, -2.44, 1.3, 1.2, M.mat(0x2a3030)); // puerta
  const tex = _texAgua('#06202a', 'rgba(140,200,210,0.25)'); tex.repeat.set(2, 2);
  const sup = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), new THREE.MeshStandardMaterial({ map: tex, color: 0x5a9aa8, roughness: 0.1, metalness: 0.3, transparent: true, opacity: 0.82 }));
  sup.rotation.x = -Math.PI / 2; sup.position.y = nivel; sc.add(sup);
  const vol = new THREE.Mesh(new THREE.BoxGeometry(4.9, nivel, 4.9), new THREE.MeshBasicMaterial({ color: 0x041a22, transparent: true, opacity: 0.9, depthWrite: false })); vol.position.y = nivel / 2; sc.add(vol);
  const tenue = new THREE.PointLight(0x6aa8c8, 7, 6, 1.4); tenue.position.set(0.7, 2.3, 1.4); sc.add(tenue);
  const lin = new THREE.SpotLight(0xe8fbff, 0, 9, 0.35, 0.5, 1.2); lin.position.set(-2.4, 1.0, 1.2); const tg = new THREE.Object3D(); tg.position.set(0, 1.2, 0); sc.add(tg); lin.target = tg; sc.add(lin);
  const haz = cono(sc, -2.4, 1.0, 1.2, 3.2, 0.7, 0xcff4ff, 0); haz.lookAt(0, 1.2, 0); haz.rotateX(-Math.PI / 2);
  const burb = []; for (let i = 0; i < 25; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.02 + Math.random() * 0.03, 6, 6), new THREE.MeshBasicMaterial({ color: 0x9fd8e8, transparent: true, opacity: 0.6 })); b.userData.o = [(Math.random() - 0.5) * 4, Math.random() * nivel, (Math.random() - 0.5) * 4, 0.2 + Math.random() * 0.4]; sc.add(b); burb.push(b); }
  return { sup, lin, tg, mover(t) { tex.offset.set(Math.sin(t * 0.7) * 0.05, t * 0.02); sup.position.y = nivel + Math.sin(t * 1.3) * 0.02;
      burb.forEach(b => { const [x, y, z, v] = b.userData.o; b.position.set(x, (y + t * v) % nivel, z); }); },
    buzo(k) { lin.intensity = 60 * k; haz.material.opacity = 0.055 * k; } };
}
/** Desierto de Arizona de noche: arena, cerros oscuros, saguaros, carretera y casas con luces; resplandor de ciudad al fondo (-Z). */
export function desiertoNoche(sc, { semilla = 4, ciudad = true } = {}) {
  M.cielo(sc, '#04060f', '#1d2238'); sc.fog = new THREE.FogExp2(0x0c1020, 0.012);
  sc.add(new THREE.HemisphereLight(0x5f6f9a, 0x1a140e, 0.6));
  const luna = new THREE.DirectionalLight(0x9aaeff, 0.9); luna.position.set(-15, 25, 12); luna.castShadow = true; luna.shadow.mapSize.set(2048, 2048);
  Object.assign(luna.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25 }); sc.add(luna);
  M.caja(sc, 400, 0.2, 400, 0, -0.1, 0, M.matTex(M.TEX.arena(), [60, 60], 0x6e6050));
  M.caja(sc, 400, 0.02, 6, 0, 0.01, 6, M.mat(0x26262a)); for (let x = -100; x < 100; x += 5) M.caja(sc, 2, 0.02, 0.15, x, 0.03, 6, emis(0xd8c070, 0.2), false);
  const az = _azar(semilla), cerro = M.mat(0x141620, { roughness: 1, flatShading: true });
  for (let i = 0; i < 18; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(14 + az() * 22, 8 + az() * 14, 6), cerro); c.position.set(-160 + i * 19 + az() * 8, 3, -110 - az() * 40); sc.add(c); }
  const verde = M.mat(0x2a3a26, { roughness: 1 });
  const saguaro = (x, z, h) => { const s = new THREE.Group(); const t = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, h, 8), verde); t.position.y = h / 2; t.castShadow = true; s.add(t);
    for (const l of [-1, 1]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, h * 0.35, 8), verde); b.position.set(l * 0.55, h * 0.55, 0); s.add(b);
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.6, 8), verde); c.rotation.z = Math.PI / 2; c.position.set(l * 0.33, h * 0.4, 0); s.add(c); }
    s.position.set(x, 0, z); s.rotation.y = az() * 6; sc.add(s); };
  for (let i = 0; i < 40; i++) { const x = (az() - 0.5) * 120, z = -4 - az() * 70; if (Math.abs(x) < 4 && z > -12) continue; saguaro(x, z, 3 + az() * 3); }
  for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3 + az() * 0.5, 0), M.mat(0x3a3a28, { flatShading: true })); m.position.set((az() - 0.5) * 100, 0.15, 12 - az() * 80); m.scale.y = 0.5; sc.add(m); }
  if (ciudad) { for (let i = 0; i < 260; i++) { const c = [0xffc070, 0xffe0a0, 0xfff2d0][i % 3]; M.caja(sc, 0.5, 0.3, 0.1, -120 + az() * 240, 0.3 + az() * 1.5, -85 - az() * 15, emis(c, 1.5), false); }
    const r = brilloSprite('#ff9a40', 1, 0.25); r.scale.set(260, 40, 1); r.position.set(0, 2, -100); sc.add(r); }
  return { saguaro };
}
/** Formación de luces en forma de V (5 luces ámbar) con una silueta oscura casi invisible. Abre hacia +X (punta hacia -X por defecto). v.g = grupo. */
export function lucesV(sc, { n = 5, ancho = 40, silueta = true } = {}) {
  const g = new THREE.Group(); const lz = [];
  const pos = []; const m = Math.floor(n / 2);
  for (let i = 0; i < n; i++) { const k = i - m; pos.push([Math.abs(k) * ancho / n, 0, k * ancho / n]); }
  for (const [x, y, z] of pos) { const s = brilloSprite('#ffb050', 5.5, 1); s.position.set(x, y, z); g.add(s); lz.push(s);
    const c = brilloSprite('#fff4d8', 1.6, 1); c.position.set(x, y, z); g.add(c); }
  if (silueta) { const sh = new THREE.Shape(); const a = pos[0], b = pos[m], c = pos[n - 1];
    sh.moveTo(b[0] - 3, b[2]); sh.lineTo(a[0] + 3, a[2] - 3); sh.lineTo(a[0] - 3, a[2] + 4); sh.lineTo(b[0] + 6, b[2]); sh.lineTo(c[0] - 3, c[2] - 4); sh.lineTo(c[0] + 3, c[2] + 3); sh.lineTo(b[0] - 3, b[2]);
    const mm = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: 0x07080c, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
    mm.rotation.x = Math.PI / 2; mm.position.y = 0.4; g.add(mm); }
  const luz = new THREE.PointLight(0xffb060, 0, 200, 1.2); g.add(luz);
  sc.add(g); return { g, lz, luz, pulso(t) { lz.forEach((s, i) => s.scale.setScalar(5.5 + Math.sin(t * 3 + i) * 0.5)); } };
}
/** Máquina de refrescos vieja (roja, años 70) con 6 botones amarillos "?" y ranura de latas. Frente hacia +Z, base en (x,0,z).
 *  maq.lata(k): una lata cae por la ranura (0..1). maq.luz(on). */
export function maquinaRefrescos(sc, x = 0, z = 0, giro = 0) {
  const g = new THREE.Group();
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512; const c = cv.getContext('2d');
  c.fillStyle = '#b3161a'; c.fillRect(0, 0, 256, 512);
  const gr = c.createLinearGradient(0, 0, 256, 0); gr.addColorStop(0, 'rgba(0,0,0,0.25)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.08)'); gr.addColorStop(1, 'rgba(0,0,0,0.3)');
  c.fillStyle = '#e8e2d4'; c.fillRect(14, 40, 228, 150); c.fillStyle = '#b3161a'; c.fillRect(22, 48, 212, 134);
  c.strokeStyle = '#f4efe6'; c.lineWidth = 10; c.beginPath(); c.moveTo(24, 150); c.bezierCurveTo(90, 90, 160, 170, 232, 100); c.stroke();
  c.fillStyle = '#f4efe6'; c.font = 'bold 54px serif'; c.textAlign = 'center'; c.fillText('SODA', 128, 120);
  c.fillStyle = '#1b1b1b'; c.fillRect(14, 210, 228, 150);
  for (let i = 0; i < 6; i++) { const bx = 26 + (i % 3) * 72, by = 224 + Math.floor(i / 3) * 66; c.fillStyle = '#f2d43a'; c.fillRect(bx, by, 60, 50);
    c.fillStyle = '#c0281e'; c.font = 'bold 11px sans-serif'; c.fillText('MYSTERY', bx + 30, by + 18); c.fillStyle = '#2050c0'; c.font = 'bold 26px sans-serif'; c.fillText('?', bx + 30, by + 44); }
  c.fillStyle = '#d8d0c0'; c.fillRect(190, 372, 46, 26); c.fillStyle = '#111'; c.font = 'bold 18px sans-serif'; c.fillText('75¢', 213, 391);
  c.fillStyle = '#0b0b0b'; c.fillRect(40, 420, 120, 60);
  c.fillStyle = gr; c.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(${Math.random() < 0.5 ? '0,0,0' : '255,240,220'},${Math.random() * 0.12})`; c.fillRect(Math.random() * 256, Math.random() * 512, 2 + Math.random() * 6, 1 + Math.random() * 3); }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const cuerpo = M.mat(0x9a1418, { roughness: 0.55, metalness: 0.2 });
  const caja = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.85, 0.8), cuerpo); caja.position.y = 0.95; caja.castShadow = true; caja.receiveShadow = true; g.add(caja);
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.8), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.5, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.35 })); fr.position.set(0, 0.95, 0.401); g.add(fr);
  const luzF = new THREE.PointLight(0xffd8c0, 3.5, 3.2, 1.6); luzF.position.set(0, 1.4, 0.6); g.add(luzF);
  const lata = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.12, 14), M.mat(0x2a7a3a, { metalness: 0.7, roughness: 0.3 })); lata.rotation.z = Math.PI / 2; lata.visible = false; g.add(lata);
  g.position.set(x, 0, z); g.rotation.y = giro * Math.PI / 180; sc.add(g);
  return { g, luzF, fr, lata(k) { lata.visible = k > 0; lata.position.set(-0.12 + 0.05 * k, 0.32 - 0.12 * Math.min(1, k * 1.6), 0.36 + 0.04 * k); },
    luz(on) { luzF.intensity = on ? 3.5 : 0; fr.material.emissiveIntensity = on ? 0.35 : 0.05; } };
}
/** Papel blanco amarrado a un tubo con texto escrito (nota). Devuelve el grupo. */
export function notaEnTubo(sc, x, z, texto = 'Went for a walk.') {
  const g = new THREE.Group(); const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.1, 10), M.mat(0x777b7e, { metalness: 0.7, roughness: 0.35 })); tubo.position.y = 0.55; g.add(tubo);
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 180; const c = cv.getContext('2d'); c.fillStyle = '#f1ede2'; c.fillRect(0, 0, 256, 180);
  c.fillStyle = '#1a1a40'; c.font = 'italic 34px serif'; c.textAlign = 'center'; const p = texto.split(' '); c.fillText(p.slice(0, 2).join(' '), 128, 78); c.fillText(p.slice(2).join(' '), 128, 122);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const hoja = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.2), new THREE.MeshStandardMaterial({ map: tx, side: THREE.DoubleSide, roughness: 0.9 })); hoja.position.set(0, 0.8, 0.04); g.add(hoja);
  g.position.set(x, 0, z); sc.add(g); return g;
}
/** Celular en la oreja (se pone entre la mano derecha y la cabeza, sirve para hombres y mujeres). Llama a tel.seguir() después de setTime. */
export function telefonoOreja(sc, p, color = 0x3a3f46) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.14, 0.012), M.mat(color, { roughness: 0.4, metalness: 0.3 })); sc.add(m);
  const a = new THREE.Vector3(), b = new THREE.Vector3();
  return { m, seguir() { p.updateMatrixWorld(true); (p.getObjectByName('Bip01_R_Hand') || p).getWorldPosition(a); (p.getObjectByName('Bip01_Head') || p).getWorldPosition(b);
    m.position.copy(a).lerp(b, 0.22); m.position.y += 0.07; m.rotation.set(0, p.rotation.y + Math.PI / 2, 0.25); m.visible = a.distanceTo(b) < 0.5; } };
}
/** Fachada de tienda a pie de calle (para calleNoche: vereda en z≈-6, edificios desde z=-8.5). Vitrina iluminada, puerta y letrero. */
export function fachadaTienda(sc, x = 0, letrero = 'LOCKSMITH', zf = -8.42) {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 96; const c = cv.getContext('2d');
  c.fillStyle = '#1d2a3a'; c.fillRect(0, 0, 512, 96); c.fillStyle = '#ffe2a0'; c.font = 'bold 58px sans-serif'; c.textAlign = 'center'; c.fillText(letrero, 256, 70);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const l = new THREE.Mesh(new THREE.PlaneGeometry(4, 0.75), new THREE.MeshStandardMaterial({ map: tx, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.7 })); l.position.set(x, 3.0, zf + 0.05); sc.add(l);
  M.caja(sc, 2.4, 1.7, 0.06, x - 0.9, 1.35, zf, emis(0xffc98a, 0.5), false); M.caja(sc, 1.0, 2.2, 0.08, x + 1.35, 1.1, zf, M.mat(0x2a1c14));
  M.caja(sc, 5.2, 0.15, 0.6, x, 3.5, zf + 0.3, M.mat(0x3a2a20));
  const luz = new THREE.PointLight(0xffc98a, 10, 6, 1.5); luz.position.set(x - 0.9, 1.6, zf + 1.0); sc.add(luz);
  return { luz };
}
/** Camioneta de reparto (furgón cerrado, frente hacia +X). */
export function furgon(sc, color = 0xd8d4c8, faros = true) {
  const g = new THREE.Group(); const m = M.mat(color, { roughness: 0.5, metalness: 0.2 }), v = M.mat(0x0b0d12, { roughness: 0.1, metalness: 0.8 });
  const add = (w, h, d, x, y, z, mm) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm); b.position.set(x, y, z); b.castShadow = true; g.add(b); return b; };
  add(3.6, 2.3, 2.1, -0.8, 1.55, 0, m); add(1.5, 1.5, 2.0, 1.75, 1.15, 0, m); add(0.05, 0.7, 1.7, 2.51, 1.55, 0, v); add(0.8, 0.6, 0.05, 1.8, 1.55, 1.01, v); add(0.8, 0.6, 0.05, 1.8, 1.55, -1.01, v);
  for (const [x, z] of [[1.6, 0.95], [1.6, -0.95], [-1.7, 0.95], [-1.7, -0.95]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.28, 20), M.mat(0x111111)); r.rotation.x = Math.PI / 2; r.position.set(x, 0.38, z); g.add(r); }
  add(0.05, 0.18, 0.35, 2.51, 0.85, 0.7, emis(0xfff4d0, 3)); add(0.05, 0.18, 0.35, 2.51, 0.85, -0.7, emis(0xfff4d0, 3));
  if (faros) for (const z of [0.7, -0.7]) { cono(g, 2.5, 0.85, z, 8, 1.4, 0xfff2d0, 0.04, [0, 0, Math.PI / 2 - 0.08]); }
  sc.add(g); return g;
}

// ===================== 16-nov: base aérea en el desierto, caza a reacción, esfera ovni, túnel de mina con canastilla, estudio de radio, deportivo, supermercado =====================
/** Base aérea en el desierto al amanecer (tipo La Joya, Arequipa): pista a lo largo de X en z≈0, hangares y torre atrás (z≈-25),
 *  volcanes al fondo (-Z). cielo: 'amanecer' | 'dia' | 'alto' (estratosfera azul oscuro, sin suelo cerca). */
export function baseAereaDesierto(sc, { cielo = 'amanecer', semilla = 6 } = {}) {
  const az = _azar(semilla);
  if (cielo === 'alto') { M.cielo(sc, '#020a24', '#4d7fc4'); M.luces(sc, { sol: 3.0, cielo_: 1.1, dir: [20, 10, 10], color: 0xfff4e4 }); return {}; }
  if (cielo === 'amanecer') { M.cielo(sc, '#5d7fae', '#f2c49a'); sc.fog = new THREE.Fog(0xe7c7a6, 60, 420); M.luces(sc, { sol: 2.6, cielo_: 1.1, dir: [30, 9, 14], color: 0xffd9b0 }); }
  else { M.cielo(sc, '#6f9fd8', '#dfe6ee'); sc.fog = new THREE.Fog(0xdde2e6, 80, 500); M.luces(sc, { sol: 3, cielo_: 1.2, dir: [10, 20, 8] }); }
  const arena = M.matTex(M.TEX.arena(), [60, 60], 0xc7a27a);
  M.caja(sc, 1200, 0.2, 1200, 0, -0.1, 0, arena);
  M.caja(sc, 400, 0.04, 22, 0, 0.02, 0, M.matTex(M.TEX.concreto(), [80, 4], 0x6c6b68), false);
  for (let x = -190; x < 190; x += 12) M.caja(sc, 6, 0.02, 0.5, x, 0.05, 0, M.mat(0xe8e4d8), false);
  M.caja(sc, 400, 0.02, 0.4, 0, 0.05, 10, M.mat(0xe8e4d8), false); M.caja(sc, 400, 0.02, 0.4, 0, 0.05, -10, M.mat(0xe8e4d8), false);
  const gris = M.matTex(M.TEX.concreto(), [4, 2], 0xb5b0a6);
  for (const x of [-60, -30, 0, 30]) { M.caja(sc, 22, 9, 18, x, 4.5, -38, gris);
    const techo = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 18, 32), M.mat(0x8f8d88, { metalness: 0.4, roughness: 0.5 }));
    techo.rotation.x = Math.PI / 2; techo.scale.set(1, 1, 0.35); techo.position.set(x, 9, -38); techo.castShadow = true; sc.add(techo);
    M.caja(sc, 16, 7, 0.2, x, 3.5, -28.9, M.mat(0x3a3a3c)); }
  M.caja(sc, 4, 16, 4, 55, 8, -32, gris); M.caja(sc, 7, 3, 7, 55, 17.5, -32, M.mat(0x2d3a44, { metalness: 0.5, roughness: 0.2 })); M.caja(sc, 7.6, 0.4, 7.6, 55, 19.2, -32, M.mat(0x555555));
  const cerro = M.matTex(M.TEX.roca(), [6, 3], 0x9c7f66);
  for (let i = 0; i < 14; i++) { const h = 30 + az() * 60, r = 60 + az() * 90, m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 9), cerro);
    m.position.set(-500 + i * 75 + az() * 30, h / 2 - 2, -260 - az() * 120); sc.add(m); }
  const misti = new THREE.Mesh(new THREE.ConeGeometry(230, 220, 24), M.matTex(M.TEX.roca(), [8, 4], 0x8a7462)); misti.position.set(-80, 108, -520); sc.add(misti);
  const nieve = new THREE.Mesh(new THREE.ConeGeometry(48, 46, 24), M.mat(0xf4f1ee)); nieve.position.set(-80, 196, -520); sc.add(nieve);
  return {};
}
/** Caza a reacción de los 80 tipo Sukhoi 22 (alas en flecha, toma de aire en la nariz). Frente hacia +X, ~19 m de largo.
 *  c.g = grupo; c.fuego(k) = brillo de la tobera (0..1). */
export function cazaReaccion(sc, { camuflaje = true } = {}) {
  const g = new THREE.Group(), c1 = M.mat(camuflaje ? 0x9aa58f : 0xa0a4a8, { roughness: 0.55, metalness: 0.35 }), c2 = M.mat(0x5d6e52, { roughness: 0.6, metalness: 0.3 });
  const osc = M.mat(0x2a2c2e, { roughness: 0.4, metalness: 0.6 });
  const fus = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.75, 15, 20), c1); fus.rotation.z = Math.PI / 2; g.add(fus);
  const nariz = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.85, 2.4, 20, 1, true), c1); nariz.rotation.z = -Math.PI / 2; nariz.position.x = 8.7; g.add(nariz);
  const toma = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.1, 20), osc); toma.rotation.z = Math.PI / 2; toma.position.x = 9.9; g.add(toma);
  const cono = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.9, 16), M.mat(0xb0281e, { roughness: 0.4 })); cono.rotation.z = -Math.PI / 2; cono.position.x = 10.2; g.add(cono);
  const cab = new THREE.Mesh(new THREE.SphereGeometry(0.62, 20, 14), new THREE.MeshStandardMaterial({ color: 0x1b2a38, roughness: 0.05, metalness: 0.9 }));
  cab.scale.set(2.4, 0.9, 0.8); cab.position.set(5.0, 0.85, 0); g.add(cab);
  const lomo = new THREE.Mesh(new THREE.BoxGeometry(7, 0.5, 0.7), c1); lomo.position.set(0.5, 0.8, 0); g.add(lomo);
  const ala = (lado) => { const s = new THREE.Shape(); s.moveTo(2.2, 0); s.lineTo(-3.2, 5.6 * lado); s.lineTo(-4.6, 5.6 * lado); s.lineTo(-3.4, 0); s.lineTo(2.2, 0);
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: false }), lado > 0 ? c2 : c1); m.rotation.x = -Math.PI / 2; m.position.set(0, -0.15, 0); g.add(m); };
  ala(1); ala(-1);
  const deriva = new THREE.Shape(); deriva.moveTo(-4.0, 0); deriva.lineTo(-6.8, 3.6); deriva.lineTo(-7.8, 3.6); deriva.lineTo(-7.4, 0); deriva.lineTo(-4.0, 0);
  const dv = new THREE.Mesh(new THREE.ExtrudeGeometry(deriva, { depth: 0.14, bevelEnabled: false }), c2); dv.position.set(0, 0.6, -0.07); g.add(dv);
  for (const lado of [1, -1]) { const s = new THREE.Shape(); s.moveTo(-5.4, 0); s.lineTo(-7.4, 2.6 * lado); s.lineTo(-8.0, 2.6 * lado); s.lineTo(-7.6, 0); s.lineTo(-5.4, 0);
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: false }), c1); m.rotation.x = -Math.PI / 2; m.position.y = 0; g.add(m); }
  const tob = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.55, 0.6, 20), osc); tob.rotation.z = Math.PI / 2; tob.position.x = -7.8; g.add(tob);
  const llama = brilloSprite('#ff9a40', 2.4, 0.95), halo = brilloSprite('#ffd27a', 1.2, 1); llama.position.x = -8.6; halo.position.x = -8.3; g.add(llama); g.add(halo);
  const luz = new THREE.PointLight(0xff9a40, 0, 12, 1.6); luz.position.x = -9; g.add(luz);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  sc.add(g);
  return { g, fuego(k) { llama.scale.setScalar(1.2 + 3.2 * k + Math.random() * 0.3); llama.material.opacity = 0.3 + 0.65 * k; halo.material.opacity = k; luz.intensity = 30 * k; } };
}
/** Objeto plateado redondo (relato de La Joya 1980): esfera de metal pulido con cúpula color crema arriba y base ancha de metal.
 *  Sin alas, ventanas ni motores. o.g = grupo; o.brillo(k) = resplandor. Diámetro ~10 m con escala 1. */
export function esferaOvni(sc, escala = 1) {
  const g = new THREE.Group();
  const plata = new THREE.MeshStandardMaterial({ color: 0xd4d8de, metalness: 0.75, roughness: 0.26, emissive: 0x6a7280, emissiveIntensity: 0.35 });
  const cuerpo = new THREE.Mesh(new THREE.SphereGeometry(4.2, 48, 32), plata); cuerpo.scale.y = 0.78; g.add(cuerpo);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(5.0, 3.4, 1.2, 48), plata); base.position.y = -2.2; g.add(base);
  const anillo = new THREE.Mesh(new THREE.TorusGeometry(4.95, 0.18, 12, 64), plata); anillo.rotation.x = Math.PI / 2; anillo.position.y = -1.65; g.add(anillo);
  const cup = new THREE.Mesh(new THREE.SphereGeometry(2.2, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xf1e2bc, metalness: 0.2, roughness: 0.08, emissive: 0x6d5a30, emissiveIntensity: 0.5, transparent: true, opacity: 0.92 }));
  cup.position.y = 2.9; g.add(cup);
  const halo = brilloSprite('#fff4dc', 19, 0.3); g.add(halo);
  g.scale.setScalar(escala); g.traverse(o => { if (o.isMesh) { o.castShadow = true; } }); sc.add(g);
  return { g, brillo(k) { halo.material.opacity = 0.1 + 0.3 * k; plata.emissiveIntensity = 0.25 + 0.3 * k; } };
}
/** Avión que pasa: estela de vapor blanca detrás de un punto (k 0..1 de largo). */
export function estela(sc, n = 30) {
  const ps = []; for (let i = 0; i < n; i++) { const s = brilloSprite('#ffffff', 2, 0.25); s.material.blending = THREE.NormalBlending; sc.add(s); ps.push(s); }
  return { poner(pos, dir, largo = 30) { const d = dir.clone().normalize(); ps.forEach((s, i) => { s.position.copy(pos).addScaledVector(d, -(i + 1) * largo / n); s.scale.setScalar(2.6 + i * 0.2); s.material.opacity = 0.3 * (1 - i / n); }); } };
}
/** Nubes bajas (alfombra de nubes vista desde arriba, a la altura y). */
export function marNubes(sc, y = -40, n = 120, semilla = 3) {
  const az = _azar(semilla), c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const tx = new THREE.CanvasTexture(c); const g = new THREE.Group();
  for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0.85, fog: false }));
    s.position.set((az() - 0.5) * 900, y + az() * 10, (az() - 0.5) * 900 - 150); s.scale.setScalar(80 + az() * 120); g.add(s); }
  sc.add(g); return g;
}

/** Túnel de mina subterránea de roca dura (a casi 1 km), de noche total: galería a lo largo de Z (de z=-30 a 10), ancho 5, alto 4.5.
 *  Malla de acero en el techo, tubo de ventilación, luces débiles. Devuelve {caerRocas(t), polvo}. */
export function minaTunel(sc, { luz = 0.6 } = {}) {
  sc.background = new THREE.Color(0x020202); sc.fog = new THREE.FogExp2(0x0b0907, 0.06);
  sc.add(new THREE.HemisphereLight(0x8a7e70, 0x0c0a08, 0.18 * luz));
  const roca = M.matTex(M.TEX.roca(), [8, 2], 0x7a7068), az = _azar(21);
  M.caja(sc, 6, 0.3, 50, 0, -0.15, -10, M.matTex(M.TEX.arena(), [3, 20], 0x5a5048));
  for (let z = -34; z < 12; z += 1.6) for (const lado of [-1, 1]) {
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4 + az() * 0.6, 1), roca); r.position.set(lado * (3.0 + az() * 0.5), 1.0 + az() * 2.6, z); r.scale.set(1, 1.6, 1.2); r.receiveShadow = true; r.castShadow = true; sc.add(r);
    const t = new THREE.Mesh(new THREE.DodecahedronGeometry(1.5 + az() * 0.5, 1), roca); t.position.set(lado * (1.2 + az()), 5.0 + az() * 0.4, z); t.receiveShadow = true; sc.add(t); }
  const malla = M.mat(0x6a6a66, { metalness: 0.7, roughness: 0.5 });
  for (let z = -34; z < 12; z += 2.2) { M.caja(sc, 4.8, 0.06, 0.06, 0, 4.15, z, malla, false); }
  for (let x = -2.2; x <= 2.2; x += 0.55) M.caja(sc, 0.04, 0.04, 46, x, 4.12, -11, malla, false);
  const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 46, 16), M.mat(0xc9b23a, { roughness: 0.7 })); tubo.rotation.x = Math.PI / 2; tubo.position.set(1.9, 3.6, -11); sc.add(tubo);
  for (const z of [-24, -12, 2]) { M.caja(sc, 0.25, 0.12, 0.25, -2.1, 3.4, z, emis(0xffd890, 1.6), false); const l = new THREE.PointLight(0xffc880, 3 * luz, 9, 1.6); l.position.set(-2.0, 3.2, z); sc.add(l); }
  const caidas = []; for (let i = 0; i < 26; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2 + az() * 0.7, 0), roca); r.castShadow = true;
    r.userData = { x: (az() - 0.5) * 4.4, z: -3.2 + (az() - 0.5) * 2.4, d: az() * 0.8, v: 0.5 + az(), r: [az() * 4, az() * 4] }; r.visible = false; sc.add(r); caidas.push(r); }
  const n0 = sc.children.length, polvo = nubePolvo(sc, 0, 3.0, -3.5, 26, 2.6);
  sc.children.slice(n0).forEach(o => { if (o.material) { o.material.color.setHex(0x6a6052); } });
  return { caerRocas(t) { caidas.forEach(r => { const u = r.userData, k = t - u.d; r.visible = k > 0; if (k <= 0) return;
      const y = Math.max(0.25, 4.2 - 4.9 * k * k * u.v); r.position.set(u.x, y, u.z); r.rotation.set(u.r[0] * k, u.r[1] * k, 0); }); polvo.poner(t > 0 ? t * 0.9 : -1); } };
}
/** Canastilla metálica (jaula de 1,2 m de alto) en la punta del brazo de un manipulador telescópico. Base en (x,0,z). */
export function canastilla(sc, x = 0, z = 0, { brazo = true } = {}) {
  const g = new THREE.Group(), ac = M.mat(0xd9a521, { metalness: 0.4, roughness: 0.5 }), gr = M.mat(0x5d5f60, { metalness: 0.7, roughness: 0.4 });
  M.caja(g, 2.2, 0.08, 1.4, 0, 0.04, 0, gr);
  for (const [px, pz] of [[-1.05, -0.65], [1.05, -0.65], [-1.05, 0.65], [1.05, 0.65]]) M.caja(g, 0.07, 1.2, 0.07, px, 0.6, pz, ac);
  for (const y of [0.6, 1.2]) { M.caja(g, 2.2, 0.06, 0.06, 0, y, -0.65, ac); M.caja(g, 2.2, 0.06, 0.06, 0, y, 0.65, ac); M.caja(g, 0.06, 0.06, 1.4, -1.05, y, 0, ac); M.caja(g, 0.06, 0.06, 1.4, 1.05, y, 0, ac); }
  for (let i = -1; i <= 1; i += 0.25) { M.caja(g, 0.025, 1.15, 0.025, i, 0.6, -0.65, gr, false); }
  if (brazo) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 6), ac); b.position.set(0, 0.9, -3.6); b.rotation.x = -0.12; b.castShadow = true; g.add(b); }
  g.position.set(x, 0, z); sc.add(g); return g;
}
/** Linterna de casco minero en una persona realista (casco amarillo + foco). l.seguir() después de setTime. */
export function cascoMinero(sc, p, { color = 0xf2c230, potencia = 30 } = {}) {
  const casco = new THREE.Mesh(new THREE.SphereGeometry(0.135, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.mat(color ?? 0xf2c230, { roughness: 0.4 }));
  const ala = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.012, 24), M.mat(color ?? 0xf2c230, { roughness: 0.4 })); casco.add(ala);
  const foco = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff6d8 })); foco.position.set(0, 0.06, 0.13); casco.add(foco);
  sc.add(casco); if (color === null) { casco.material.visible = false; ala.material.visible = false; }
  const l = new THREE.SpotLight(0xfff1cf, potencia, 12, 0.42, 0.5, 1.4); l.castShadow = true; l.shadow.mapSize.set(512, 512); sc.add(l); const tg = new THREE.Object3D(); sc.add(tg); l.target = tg;
  const haz = cono(sc, 0, 0, 0, 5, 1.0, 0xfff1cf, 0.035);
  const v = new THREE.Vector3(), q = new THREE.Quaternion(), d = new THREE.Vector3();
  return { seguir() { p.updateMatrixWorld(true); const h = p.getObjectByName('Bip01_Head') || p; h.getWorldPosition(v); h.getWorldQuaternion(q);
    casco.position.copy(v).add(new THREE.Vector3(0, 0.1, 0)); d.set(0, 0, 1).applyQuaternion(p.quaternion); d.y = -0.2; d.normalize();
    casco.rotation.set(0, p.rotation.y, 0); l.position.copy(casco.position).addScaledVector(d, 0.15); l.position.y += 0.06; tg.position.copy(l.position).addScaledVector(d, 8);
    haz.position.copy(l.position); haz.lookAt(tg.position); haz.rotateX(-Math.PI / 2); } };
}
/** Estudio de radio de 1990 de noche: consola con perillas, micrófono en brazo, letrero ON AIR rojo, tablero de líneas telefónicas
 *  con focos (tab.lineas(k, t, especial) → k = cuántas prenden). Locutor en (0, -0.9) mirando a +Z hacia la cámara. */
export function estudioRadio(sc, { letrero = 'ON AIR' } = {}) {
  sc.background = new THREE.Color(0x07070a); sc.add(new THREE.HemisphereLight(0x8090b0, 0x141018, 0.4));
  const pared = M.matTex(M.TEX.concreto(), [4, 2], 0x3f3a48), piso = M.matTex(M.TEX.arena(), [4, 4], 0x3a3036);
  M.caja(sc, 10, 0.1, 10, 0, -0.05, 0, piso); M.caja(sc, 10, 3.2, 0.2, 0, 1.6, -2.6, pared); M.caja(sc, 0.2, 3.2, 10, -3.6, 1.6, 0, pared);
  for (let i = 0; i < 18; i++) for (let j = 0; j < 6; j++) M.caja(sc, 0.45, 0.45, 0.12, -4 + i * 0.5, 0.6 + j * 0.5, -2.45, M.mat(j % 2 === i % 2 ? 0x2a2630 : 0x34303c, { roughness: 1 }), false);
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 96; const c2 = cv.getContext('2d');
  c2.fillStyle = '#300'; c2.fillRect(0, 0, 256, 96); c2.fillStyle = '#ff3a2a'; c2.font = 'bold 56px Arial'; c2.textAlign = 'center'; c2.fillText(letrero, 128, 68);
  const tl = new THREE.CanvasTexture(cv); tl.colorSpace = THREE.SRGBColorSpace;
  const onair = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.38), new THREE.MeshBasicMaterial({ map: tl })); onair.position.set(0.9, 2.55, -2.38); sc.add(onair);
  const lr = new THREE.PointLight(0xff3020, 3, 4, 1.6); lr.position.set(0.9, 2.5, -2.0); sc.add(lr);
  const consola = M.mat(0x2b2c30, { roughness: 0.5, metalness: 0.3 });
  M.caja(sc, 2.6, 0.12, 1.0, 0, 0.82, -0.1, consola); M.caja(sc, 2.6, 0.8, 0.1, 0, 0.42, 0.38, consola);
  const tabla = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.08, 0.55), M.mat(0x3a3c42, { metalness: 0.4 })); tabla.position.set(0, 0.92, -0.2); tabla.rotation.x = 0.25; sc.add(tabla);
  for (let i = 0; i < 12; i++) { M.caja(sc, 0.05, 0.03, 0.18, -1.0 + i * 0.18, 0.98, -0.18 + (i % 3) * 0.02, M.mat(0xdcdcdc), false); M.caja(sc, 0.04, 0.04, 0.04, -1.0 + i * 0.18, 1.0, -0.36, emis(i % 4 ? 0x4cff7a : 0xffb030, 1.2), false); }
  const brazoM = M.mat(0x161616, { metalness: 0.6 });
  M.caja(sc, 0.04, 0.6, 0.04, -0.55, 1.2, -0.25, brazoM); const bm = M.caja(sc, 0.04, 0.04, 0.55, -0.42, 1.48, -0.5, brazoM); bm.rotation.y = -0.5;
  const mic = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.22, 16), M.mat(0x222222, { metalness: 0.6, roughness: 0.4 })); mic.rotation.x = Math.PI / 2.4; mic.position.set(-0.25, 1.46, -0.72); sc.add(mic);
  const lc = document.createElement('canvas'); lc.width = 512; lc.height = 256; const lg = lc.getContext('2d');
  const lt = new THREE.CanvasTexture(lc); lt.colorSpace = THREE.SRGBColorSpace;
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.55), new THREE.MeshBasicMaterial({ map: lt })); panel.position.set(-1.7, 1.75, -2.36); sc.add(panel);
  const lp = new THREE.PointLight(0xff5a3a, 0, 3, 1.6); lp.position.set(-1.7, 1.75, -1.9); sc.add(lp);
  for (const x of [-1.6, 1.6]) { const l = new THREE.SpotLight(0xffe6c0, 14, 7, 0.6, 0.7, 1.4); l.position.set(x, 3, 1.2); const tg = new THREE.Object3D(); tg.position.set(0, 1, -1); sc.add(tg); l.target = tg; l.castShadow = x < 0; sc.add(l); }
  const telefono = new THREE.Group(); M.caja(telefono, 0.3, 0.1, 0.22, 0, 0, 0, M.mat(0xdedad0)); M.caja(telefono, 0.32, 0.06, 0.07, 0, 0.08, 0, M.mat(0xdedad0)); telefono.position.set(0.95, 0.93, -0.25); sc.add(telefono);
  return { lineas(k, t, especial = null) {
    lg.fillStyle = '#121214'; lg.fillRect(0, 0, 512, 256); lg.font = 'bold 26px Arial'; lg.fillStyle = '#bbb'; lg.fillText('LÍNEAS', 18, 34);
    for (let i = 0; i < 10; i++) { const x = 40 + (i % 5) * 96, y = 100 + Math.floor(i / 5) * 90, on = i / 10 < k;
      const parp = on && Math.sin(t * 14 + i * 2.3) > -0.2; lg.fillStyle = parp ? '#ff3a22' : '#401010'; lg.beginPath(); lg.arc(x, y, 26, 0, 6.3); lg.fill();
      lg.fillStyle = '#888'; lg.font = '18px Arial'; lg.fillText(String(i + 1), x - 6, y + 50); }
    if (especial) { lg.fillStyle = 'rgba(0,0,0,0.75)'; lg.fillRect(0, 0, 512, 256); lg.fillStyle = '#4cff7a'; lg.font = 'bold 92px Arial'; lg.textAlign = 'center'; lg.fillText(especial, 256, 160); lg.textAlign = 'left'; }
    lt.needsUpdate = true; lp.intensity = k > 0 ? 2 + Math.sin(t * 14) : 0; } };
}
/** Deportivo de los 80 en cuña (tipo Porsche 944), frente hacia +X, rojo por defecto. */
export function deportivo(sc, color = 0xc4161c) {
  const g = new THREE.Group(), m = M.mat(color, { roughness: 0.22, metalness: 0.55 }), v = M.mat(0x3a4a5c, { roughness: 0.12, metalness: 0.3 });
  const add = (geo, mm, x, y, z) => { const b = new THREE.Mesh(geo, mm); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; g.add(b); return b; };
  add(new THREE.BoxGeometry(4.2, 0.55, 1.75), m, 0, 0.55, 0);
  add(new THREE.BoxGeometry(1.7, 0.1, 1.7), m, 1.3, 0.86, 0);
  add(new THREE.BoxGeometry(1.9, 0.5, 1.5), v, -0.45, 1.05, 0);
  const vid = add(new THREE.BoxGeometry(0.9, 0.06, 1.5), v, 0.75, 1.02, 0); vid.rotation.z = -0.55;
  add(new THREE.BoxGeometry(1.4, 0.06, 1.52), m, -0.5, 1.31, 0); const tr = add(new THREE.BoxGeometry(1.0, 0.06, 1.5), v, -1.4, 1.08, 0); tr.rotation.z = 0.4;
  for (const [x, z] of [[1.35, 0.82], [1.35, -0.82], [-1.3, 0.82], [-1.3, -0.82]]) { const r = add(new THREE.CylinderGeometry(0.33, 0.33, 0.26, 22), M.mat(0x121212), x, 0.33, z); r.rotation.x = Math.PI / 2;
    const l = add(new THREE.CylinderGeometry(0.2, 0.2, 0.27, 12), M.mat(0x9a9a9a, { metalness: 0.9, roughness: 0.3 }), x, 0.33, z); l.rotation.x = Math.PI / 2; }
  add(new THREE.BoxGeometry(0.05, 0.12, 1.5), emis(0xff2a1a, 1.5), -2.11, 0.68, 0); add(new THREE.BoxGeometry(0.05, 0.1, 0.35), emis(0xfff4d0, 2), 2.11, 0.62, 0.6); add(new THREE.BoxGeometry(0.05, 0.1, 0.35), emis(0xfff4d0, 2), 2.11, 0.62, -0.6);
  sc.add(g); return g;
}
/** Pasillo de supermercado (luz de tubo blanca): estantes con cajas de colores a ambos lados de X=±1.6, a lo largo de Z. */
export function supermercado(sc) {
  sc.background = new THREE.Color(0xdfe3e6); sc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a84, 1.1));
  M.caja(sc, 30, 0.1, 40, 0, -0.05, 0, M.matTex(M.TEX.concreto(), [8, 10], 0xd8d4cc)); M.caja(sc, 30, 0.1, 40, 0, 3.6, 0, M.mat(0xe8e8e4));
  const az = _azar(8), cols = [0xd12b2b, 0xf0b417, 0x2a6fd1, 0x2fa04a, 0xf07a1a, 0xffffff, 0x8a3fb0];
  for (const x of [-1.8, 1.8]) { M.caja(sc, 0.3, 2.4, 24, x + Math.sign(x) * 0.3, 1.2, -6, M.mat(0xc7c9cc, { metalness: 0.3 }));
    for (let n = 0; n < 5; n++) M.caja(sc, 0.5, 0.04, 24, x + Math.sign(x) * 0.05, 0.28 + n * 0.55, -6, M.mat(0xb8bcc0, { metalness: 0.4 }), false);
    for (let n = 0; n < 4; n++) for (let z = -17.5; z < 5.5; z += 0.32) { const h = 0.22 + az() * 0.18;
      M.caja(sc, 0.25, h, 0.28, x, 0.3 + n * 0.55 + h / 2, z, M.mat(cols[Math.floor(az() * cols.length)], { roughness: 0.6 }), false); } }
  for (let z = -16; z < 6; z += 4) { M.caja(sc, 0.3, 0.05, 2.4, 0, 3.52, z, emis(0xffffff, 2), false); const l = new THREE.PointLight(0xffffff, 6, 8, 1.4); l.position.set(0, 3.2, z); sc.add(l); }
  const carrito = new THREE.Group(), ac = M.mat(0xb0b4b8, { metalness: 0.8, roughness: 0.3 });
  M.caja(carrito, 0.55, 0.45, 0.85, 0, 0.75, 0, M.mat(0x9aa0a6, { metalness: 0.7, roughness: 0.35, transparent: true, opacity: 0.7 })); M.caja(carrito, 0.04, 0.6, 0.04, -0.25, 0.35, 0.35, ac); M.caja(carrito, 0.04, 0.6, 0.04, 0.25, 0.35, 0.35, ac);
  M.caja(carrito, 0.04, 0.6, 0.04, -0.25, 0.35, -0.35, ac); M.caja(carrito, 0.04, 0.6, 0.04, 0.25, 0.35, -0.35, ac); M.caja(carrito, 0.6, 0.04, 0.04, 0, 1.1, 0.5, ac);
  sc.add(carrito); return { carrito };
}

// ===================== 17-nov: carretera en bosque de pinos (Texas), objeto diamante con fuego, helicóptero Chinook, granja al atardecer (Oregón),
// platillo de McMinnville, cajero automático de noche, laptop con pantalla, patio de casa de noche con barril enterrado =====================
/** Carretera de dos carriles a lo largo de X (z≈0) entre pinos densos (este de Texas), de noche y mojada. Los árboles empiezan en |z|>4.5. */
export function carreteraBosque(sc, { semilla = 21, luna = 1 } = {}) {
  M.cielo(sc, '#04060c', '#141b2a'); sc.fog = new THREE.FogExp2(0x0a0f18, 0.03);
  sc.add(new THREE.HemisphereLight(0x5a6f99, 0x15141a, 0.5 * luna));
  const l = new THREE.DirectionalLight(0x8fa8ff, 0.9 * luna); l.position.set(-10, 22, 8); l.castShadow = true; l.shadow.mapSize.set(2048, 2048);
  Object.assign(l.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30 }); sc.add(l);
  M.caja(sc, 200, 0.2, 140, 0, -0.12, 0, M.matTex(M.TEX.arena(), [50, 40], 0x2c2a22));
  M.caja(sc, 200, 0.05, 6.4, 0, 0.0, 0, M.matTex(M.TEX.concreto(), [50, 2], 0x2a2b2e, { roughness: 0.35, metalness: 0.15 }));
  for (let x = -100; x < 100; x += 5) M.caja(sc, 2.4, 0.02, 0.12, x, 0.03, 0, emis(0xd6b04a, 0.12), false);
  for (const z of [3.0, -3.0]) M.caja(sc, 200, 0.02, 0.1, 0, 0.03, z, M.mat(0xbdb8a8), false);
  const az = _azar(semilla), tronco = M.mat(0x2b2018, { roughness: 1 }), h1 = M.mat(0x16281c, { roughness: 1 }), h2 = M.mat(0x1d3424, { roughness: 1 });
  for (let i = 0; i < 380; i++) {
    const lado = az() < 0.5 ? -1 : 1, z = lado * (4.8 + az() * 40), x = (az() - 0.5) * 160, h = 9 + az() * 10, g = new THREE.Group();
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.28, h, 7), tronco); t.position.y = h / 2; t.castShadow = true; g.add(t);
    for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.7 - k * 0.4, 2.8, 8), k % 2 ? h1 : h2); c.position.y = h * 0.55 + k * 1.6; c.castShadow = true; g.add(c); }
    g.position.set(x, 0, z); g.rotation.y = az() * 6; sc.add(g);
  }
}
/** Objeto plateado gigante con forma de diamante (Cash-Landrum 1980): puntas cortadas, luces azules en el centro y llamas por debajo.
 *  d.mover(t, fuego 0..1). d.g = grupo (alto ≈ 9 m). La luz de las llamas ilumina el suelo. */
export function diamante(sc, escala = 1) {
  const g = new THREE.Group(); sc.add(g);
  const met = M.mat(0xb8bcc4, { metalness: 0.45, roughness: 0.35, emissive: 0x1a1e26, flatShading: true });
  const arr = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 4.2, 4.0, 4, 1), met); arr.position.y = 2.0; g.add(arr);
  const aba = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 1.0, 4.4, 4, 1), met); aba.position.y = -2.2; g.add(aba);
  const luces = [];
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = 3.0 * (Math.abs(Math.cos(a)) + Math.abs(Math.sin(a))) ** -1 * 1.42;
    const sp = brilloSprite('#5aa8ff', 0.9, 1); sp.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); g.add(sp); luces.push(sp); }
  const llama = []; for (let i = 0; i < 18; i++) { const sp = brilloSprite(i < 6 ? '#fff0b0' : i < 12 ? '#ff9a30' : '#ff4a10', 3.2 - i * 0.08, 0.9 - i * 0.03); g.add(sp); llama.push(sp); }
  const luz = new THREE.PointLight(0xff8a3a, 0, 90, 1.3); luz.position.set(0, -10, 0); g.add(luz);
  const plata = new THREE.PointLight(0xc8d4ff, 40, 14, 1.2); plata.position.set(6, 1, 6); g.add(plata);
  const azul = new THREE.PointLight(0x7ab0ff, 60, 40, 1.5); g.add(azul);
  g.rotation.y = Math.PI / 4; g.scale.setScalar(escala);
  return { g, mover(t, fuego = 1) {
    llama.forEach((sp, i) => { const k = i / llama.length; sp.visible = fuego > 0.02;
      sp.position.set(Math.sin(t * 17 + i) * 0.25 * k, -4.6 - k * 7 * fuego, Math.cos(t * 13 + i * 2) * 0.25 * k);
      sp.scale.setScalar((3.6 - k * 1.6) * (0.6 + fuego * 0.6) * (0.9 + 0.15 * Math.sin(t * 25 + i))); });
    luz.intensity = 1100 * fuego * (0.85 + 0.15 * Math.sin(t * 30));
    luces.forEach((sp, i) => sp.material.opacity = 0.5 + 0.5 * Math.sin(t * 6 + i * 0.8)); } };
}
/** Helicóptero militar de doble hélice tipo Chinook (verde oliva), frente hacia +X, ~15 m. h.userData.mover(t) gira las hélices. */
export function chinook(sc, { foco = true } = {}) {
  const g = new THREE.Group(), olivo = M.mat(0x3d4430, { roughness: 0.7 }), osc = M.mat(0x1c1e18);
  const add = (geo, m, x, y, z, p = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; p.add(o); return o; };
  const cu = add(new THREE.BoxGeometry(11, 2.6, 2.5), olivo, 0, 2.2, 0);
  add(new THREE.CylinderGeometry(1.3, 1.3, 2.5, 16, 1, false, 0, Math.PI), olivo, 5.5, 2.2, 0).rotation.x = Math.PI / 2;
  add(new THREE.BoxGeometry(1.4, 0.9, 2.3), M.mat(0x0b0d10, { metalness: 0.7, roughness: 0.15 }), 5.9, 2.9, 0);
  add(new THREE.BoxGeometry(2.2, 4.4, 1.0), olivo, -5.2, 3.6, 0); add(new THREE.BoxGeometry(2.0, 1.4, 2.0), olivo, 4.6, 3.8, 0);
  for (const z of [1.3, -1.3]) add(new THREE.BoxGeometry(7, 1.2, 0.5), olivo, -0.5, 1.4, z);
  for (const [x, z] of [[3.5, 1.2], [3.5, -1.2], [-3.5, 1.3], [-3.5, -1.3]]) { add(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 14), osc, x, 0.4, z).rotation.x = Math.PI / 2; }
  const rotores = [];
  for (const [x, y] of [[4.6, 4.7], [-5.2, 6.0]]) { const r = new THREE.Group(); r.position.set(x, y, 0); g.add(r); rotores.push(r);
    for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.06, 0.5), osc); p.position.x = 4.5; const gg = new THREE.Group(); gg.rotation.y = i * 2 * Math.PI / 3; gg.add(p); r.add(gg); }
    const d = new THREE.Mesh(new THREE.CircleGeometry(9, 40), new THREE.MeshBasicMaterial({ color: 0x0a0a0a, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false })); d.rotation.x = -Math.PI / 2; r.add(d); }
  add(new THREE.BoxGeometry(0.1, 0.1, 0.1), emis(0xff2a1a, 4), -5.3, 5.9, 0); add(new THREE.BoxGeometry(0.15, 0.15, 0.15), emis(0x30ff60, 3), 0, 2.2, 1.3);
  add(new THREE.BoxGeometry(0.15, 0.15, 0.15), emis(0xff3020, 3), 0, 2.2, -1.3);
  const parp = brilloSprite('#ffffff', 3.5, 1); parp.position.set(0, 3.7, 0); g.add(parp);
  const roja = brilloSprite('#ff3020', 1.6, 0.9); roja.position.set(-5.3, 6.1, 0); g.add(roja);
  if (foco) { const l = new THREE.SpotLight(0xfff2d8, 300, 60, 0.25, 0.4, 1.2); l.position.set(5, 0.9, 0); const tg = new THREE.Object3D(); tg.position.set(14, -20, 0); g.add(tg); l.target = tg; g.add(l);
    cono(g, 5, 0.9, 0, 30, 4, 0xfff2d8, 0.035, [0, 0, 0.45]); }
  g.userData.mover = t => { rotores[0].rotation.y = t * 22; rotores[1].rotation.y = -t * 22; parp.visible = Math.floor(t * 2.5) % 2 === 0; };
  sc.add(g); return g;
}
/** Granja en el campo al atardecer (Oregón 1950): pasto, galpón con tanque de agua, casa de madera, poste de teléfono con cables y cerros.
 *  La casa está en (0, -14), el galpón con tanque en (-8, -6), el poste en (9, -8). Devuelve {cables: [y alto]}. */
export function granja(sc, { semilla = 5 } = {}) {
  M.cielo(sc, '#6f7f96', '#e8c9a0'); sc.fog = new THREE.Fog(0xcfb79a, 40, 170);
  M.luces(sc, { sol: 1.6, cielo_: 1.1, dir: [-20, 10, -12], color: 0xffd6a0 });
  M.caja(sc, 300, 0.2, 300, 0, -0.1, 0, M.matTex(M.TEX.arena(), [60, 60], 0x6c7244));
  const az = _azar(semilla), mad = M.matTex(M.TEX.ladrillo(), [3, 2], 0x8a7a64), techo = M.mat(0x3a302a, { roughness: 0.9 });
  M.caja(sc, 8, 4, 6, 0, 2, -16, M.mat(0xd8d0c0)); const t1 = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 4.6, 2.2, 4, 1), techo); t1.rotation.y = Math.PI / 4; t1.scale.set(1.25, 1, 0.95); t1.position.set(0, 5.1, -16); sc.add(t1);
  for (const x of [-2.2, 0, 2.2]) M.caja(sc, 0.9, 1.1, 0.06, x, 2.2, -12.95, emis(0xffc070, 0.45), false);
  M.caja(sc, 6, 3.4, 5, -8, 1.7, -7, M.mat(0x7a5236, { roughness: 0.95 })); M.caja(sc, 6.4, 0.3, 5.6, -8, 3.5, -7, techo);
  const tq = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 2.6, 20), M.mat(0x9a9890, { metalness: 0.5, roughness: 0.5 })); tq.rotation.z = Math.PI / 2; tq.position.set(-7.6, 1.4, -3.8); tq.castShadow = true; sc.add(tq);
  const poste = M.mat(0x3a2c20); M.caja(sc, 0.25, 9, 0.25, 9, 4.5, -8, poste); M.caja(sc, 2.2, 0.15, 0.15, 9, 8.4, -8, poste);
  const cab = M.mat(0x1a1a1a);
  for (const [dz, y] of [[-0.9, 8.5], [0.9, 8.5]]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 60, 4), cab); c.rotation.z = Math.PI / 2; c.rotation.y = 0.35; c.position.set(-15, y - 0.4, -8 + dz - 8); sc.add(c); }
  for (let i = 0; i < 8; i++) { const r = 30 + az() * 30, c = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.mat(0x48503a, { roughness: 1 }));
    c.scale.y = 0.18 + az() * 0.1; c.position.set(-140 + i * 40 + az() * 20, -1, -120 - az() * 30); sc.add(c); }
  for (let i = 0; i < 40; i++) { const x = (az() - 0.5) * 120, z = -25 - az() * 60; if (Math.abs(x) < 6) continue; const h = 5 + az() * 7, gg = new THREE.Group();
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.25, h, 6), M.mat(0x3a2c20)); tr.position.y = h / 2; gg.add(tr);
    const co = new THREE.Mesh(new THREE.ConeGeometry(1.8, h * 0.8, 8), M.mat(0x2e4024)); co.position.y = h * 0.75; gg.add(co); gg.position.set(x, 0, z); sc.add(gg); }
  for (let x = -20; x < 20; x += 2.5) { M.caja(sc, 0.12, 1.2, 0.12, x, 0.6, 3, M.mat(0x6a5440)); }
  M.caja(sc, 40, 0.08, 0.06, 0, 1.0, 3, M.mat(0x6a5440)); M.caja(sc, 40, 0.08, 0.06, 0, 0.6, 3, M.mat(0x6a5440));
  return {};
}
/** Platillo metálico de McMinnville: disco plano con una torre pequeña desplazada arriba (diámetro 2*r). Devuelve el grupo. */
export function platillo(sc, r = 4) {
  const g = new THREE.Group(), met = M.mat(0x9a9ea6, { metalness: 0.85, roughness: 0.28 });
  const d = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 16), met); d.scale.y = 0.16; g.add(d);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.55, r * 0.75, r * 0.12, 32), M.mat(0x5a5e66, { metalness: 0.8, roughness: 0.4 })); b.position.y = -r * 0.08; g.add(b);
  const to = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.06, r * 0.1, r * 0.35, 10), met); to.position.set(r * 0.12, r * 0.28, 0); g.add(to);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); sc.add(g); return g;
}
/** Laptop abierta (pantalla hacia +Z). lap.pantalla(t, texto) dibuja texto que se escribe (no es código real). lap.g = grupo. */
export function laptop(sc, x = 0, y = 0, z = 0, giro = 0) {
  const g = new THREE.Group(), neg = M.mat(0x1d1f24, { roughness: 0.4, metalness: 0.4 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.02, 0.25), neg); base.position.y = 0.01; g.add(base);
  const piv = new THREE.Group(); piv.position.set(0, 0.02, -0.12); piv.rotation.x = -0.25; g.add(piv);
  const tapa = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.012), neg); tapa.position.y = 0.12; piv.add(tapa);
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 320; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.21), new THREE.MeshBasicMaterial({ map: tx })); scr.position.set(0, 0.12, 0.007); piv.add(scr);
  const luz = new THREE.PointLight(0x7fb8ff, 1.6, 2.2, 1.6); luz.position.set(0, 0.2, 0.25); g.add(luz);
  g.position.set(x, y, z); g.rotation.y = giro; sc.add(g);
  return { g, luz, pantalla(t, texto = 'BUSCANDO REDES...', color = '#7fd0ff') {
    const c = cv.getContext('2d'); c.fillStyle = '#06101c'; c.fillRect(0, 0, 512, 320); c.fillStyle = color; c.font = 'bold 30px monospace';
    c.fillText(texto.slice(0, Math.floor(t * 14)) + (Math.floor(t * 3) % 2 ? '_' : ''), 24, 60);
    for (let i = 0; i < 6; i++) { const w = 120 + ((Math.sin(i * 7.1 + Math.floor(t * 2)) + 1) * 150); c.fillStyle = 'rgba(127,208,255,0.35)'; c.fillRect(24, 100 + i * 34, w, 18); }
    tx.needsUpdate = true; } };
}
/** Vestíbulo de cajeros automáticos de noche (Manhattan 2003): 3 cajeros en la pared del fondo (z=-2), vidriera a la calle en z=+2.5.
 *  Los cajeros están en x = -1.4, 0, 1.4 (pantalla a y≈1.35). Afuera, calle de noche. */
export function cajeros(sc) {
  sc.background = new THREE.Color(0x06080d); sc.add(new THREE.HemisphereLight(0xdfe8ff, 0x202024, 0.45));
  const piso = M.matTex(M.TEX.concreto(), [3, 3], 0x8a8478, { roughness: 0.4 }), pared = M.matTex(M.TEX.concreto(), [2, 1], 0xc8c2b4);
  M.caja(sc, 30, 0.1, 30, 0, -0.05, 0, piso); M.caja(sc, 5, 3, 0.2, 0, 1.5, -2.2, pared); M.caja(sc, 0.2, 3, 4.6, -2.5, 1.5, 0.1, pared); M.caja(sc, 0.2, 3, 4.6, 2.5, 1.5, 0.1, pared);
  M.caja(sc, 5, 0.1, 4.6, 0, 3, 0.1, M.mat(0xe8e6e0));
  for (const x of [-1.2, 1.2]) { M.caja(sc, 1.6, 0.05, 0.25, x, 2.95, 0, emis(0xf2f6ff, 2.5), false); const l = new THREE.PointLight(0xeef4ff, 7, 7, 1.5); l.position.set(x, 2.7, 0.2); sc.add(l); }
  const cvs = [];
  for (const x of [-1.4, 0, 1.4]) { M.caja(sc, 0.9, 1.9, 0.5, x, 0.95, -1.9, M.mat(0x4a4e56, { metalness: 0.6, roughness: 0.4 }));
    M.caja(sc, 0.9, 0.35, 0.06, x, 2.05, -1.66, emis(0x2a5aa8, 0.9), false);
    M.caja(sc, 0.42, 0.32, 0.03, x, 1.38, -1.64, emis(0x4a9aff, 1.1), false); M.caja(sc, 0.35, 0.08, 0.2, x, 1.05, -1.55, M.mat(0x2a2d33));
    M.caja(sc, 0.18, 0.02, 0.04, x + 0.25, 1.2, -1.64, M.mat(0x111111), false); }
  const vid = new THREE.MeshStandardMaterial({ color: 0x9fb4c8, transparent: true, opacity: 0.18, roughness: 0.05, metalness: 0.3 });
  M.caja(sc, 5, 3, 0.05, 0, 1.5, 2.4, vid, false); M.caja(sc, 5, 0.12, 0.12, 0, 3, 2.4, M.mat(0x2a2a2a)); M.caja(sc, 0.1, 3, 0.12, 0.6, 1.5, 2.4, M.mat(0x2a2a2a));
  M.caja(sc, 60, 0.05, 20, 0, -0.02, 14, M.matTex(M.TEX.concreto(), [20, 6], 0x2a2a2e));
  for (let i = 0; i < 6; i++) { M.caja(sc, 6, 10 + (i % 3) * 3, 4, -15 + i * 6, 5, 22, M.mat(0x1a1c22)); for (let j = 0; j < 8; j++) M.caja(sc, 0.8, 1.0, 0.05, -17 + i * 6 + (j % 3) * 1.8, 2 + Math.floor(j / 3) * 3, 19.95, emis(j % 2 ? 0xffb465 : 0x2a3040, 0.6), false); }
  for (const x of [-8, 6]) { const l = new THREE.SpotLight(0xffa85a, 80, 16, 0.7, 0.6, 1.4); l.position.set(x, 6, 8); const tg = new THREE.Object3D(); tg.position.set(x, 0, 8); sc.add(tg); l.target = tg; sc.add(l); }
}
/** Patio trasero de una casa de Miami de noche: pasto, cerca de madera, pared con ventana encendida, palmera, un hueco con tierra y un barril azul.
 *  El hueco está en (0, 0); b.subir(k) saca el barril del hueco (k 0..1). */
export function patioBarril(sc) {
  M.cielo(sc, '#04060c', '#1a2236'); sc.fog = new THREE.FogExp2(0x0b0f18, 0.03);
  sc.add(new THREE.HemisphereLight(0x6f86b8, 0x1a1a14, 0.55));
  const luna = new THREE.DirectionalLight(0x9ab0ff, 1.0); luna.position.set(-8, 18, 6); luna.castShadow = true; luna.shadow.mapSize.set(2048, 2048);
  Object.assign(luna.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15 }); sc.add(luna);
  M.caja(sc, 60, 0.2, 60, 0, -0.1, 0, M.matTex(M.TEX.arena(), [20, 20], 0x34482a));
  M.caja(sc, 14, 3.2, 0.3, 0, 1.6, -6, M.matTex(M.TEX.concreto(), [4, 1], 0xd8cdb8)); M.caja(sc, 14.6, 0.3, 2.0, 0, 3.25, -5.4, M.mat(0x6a4a3a));
  M.caja(sc, 1.4, 1.1, 0.06, -3, 1.7, -5.83, emis(0xffc070, 0.7), false); M.caja(sc, 1.0, 2.1, 0.06, 2.5, 1.05, -5.83, M.mat(0x4a3a2a));
  const lv = new THREE.PointLight(0xffb060, 10, 9, 1.6); lv.position.set(-3, 1.8, -4.8); sc.add(lv);
  const mad = M.mat(0x6a5038, { roughness: 1 }); for (let x = -9; x <= 9; x += 0.32) M.caja(sc, 0.28, 1.9, 0.05, x, 0.95, 7, mad);
  for (const z of [-6, 7]) for (const s of [-1, 1]) {}
  for (let z = -6; z <= 7; z += 0.32) { M.caja(sc, 0.05, 1.9, 0.28, -9, 0.95, z, mad); M.caja(sc, 0.05, 1.9, 0.28, 9, 0.95, z, mad); }
  const pal = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 7, 8), M.mat(0x6a5a44)); tr.position.y = 3.5; pal.add(tr);
  for (let i = 0; i < 8; i++) { const h = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.04, 0.5), M.mat(0x2e4a24)); h.position.set(1.4, 0, 0); const gg = new THREE.Group(); gg.add(h); gg.rotation.set(0, i * Math.PI / 4, -0.45); gg.position.y = 7; pal.add(gg); }
  pal.position.set(6, 0, -3); pal.traverse(o => { if (o.isMesh) o.castShadow = true; }); sc.add(pal);
  const tierra = M.matTex(M.TEX.arena(), [2, 2], 0x5a4632);
  M.caja(sc, 1.6, 0.04, 1.6, 0, 0.005, 0, M.mat(0x140e08), false);
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(0.7 + i * 0.1, 0.6, 8), tierra); m.position.set(1.4 + (i % 2) * 0.6, 0.25, -0.6 + i * 0.4); m.castShadow = true; sc.add(m); }
  const bar = new THREE.Group(); const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.0, 24), M.mat(0x1f4fa8, { roughness: 0.5 })); cuerpo.position.y = 0.5; cuerpo.castShadow = true; bar.add(cuerpo);
  for (const y of [0.25, 0.75]) { const a = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.025, 6, 24), M.mat(0x173c80)); a.rotation.x = Math.PI / 2; a.position.y = y; bar.add(a); }
  const tapa = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.04, 24), M.mat(0x173c80)); tapa.position.y = 1.01; bar.add(tapa);
  bar.position.set(0, -1.05, 0); sc.add(bar);
  return { barril: bar, tapa, subir(k) { bar.position.y = K_lerp(-1.05, 0.02, k); } };
}
const K_lerp = (a, b, k) => a + (b - a) * Math.max(0, Math.min(1, k));
/** Pala en las manos (se pone en la mano derecha, apuntando abajo). pa.seguir() después de setTime. */
export function pala(sc, p) {
  const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 6), M.mat(0x7a5a3a)); m.position.y = -0.5; g.add(m);
  const h = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.02), M.mat(0x6a6a6a, { metalness: 0.7 })); h.position.y = -1.2; g.add(h); sc.add(g);
  const v = new THREE.Vector3();
  return { seguir() { p.updateMatrixWorld(true); (p.getObjectByName('Bip01_R_Hand') || p).getWorldPosition(v); g.position.copy(v); g.rotation.set(0.35, p.rotation.y, 0.2); } };
}
/** Letrero de número de puerta (placa dorada). */
export function numeroPuerta(sc, texto, x, y, z, giroY = Math.PI / 2) {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 96; const c = cv.getContext('2d');
  c.fillStyle = '#b8964a'; c.fillRect(0, 0, 256, 96); c.fillStyle = '#1a1208'; c.font = 'bold 70px serif'; c.textAlign = 'center'; c.fillText(texto, 128, 74);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.11), new THREE.MeshStandardMaterial({ map: tx, metalness: 0.6, roughness: 0.35 })); m.position.set(x, y, z); m.rotation.y = giroY; sc.add(m); return m;
}

// ===================== 18-nov: avioneta monomotor, cabina de avioneta, sala de casa de los años 50 con techo que se rompe,
// casa de pueblo de madera, pila de escombros de concreto y hueco entre escombros =====================
/** Avioneta monomotor de 6 plazas tipo Piper Malibu (blanca con franja azul, ala baja). Nariz hacia +X, largo ~8,7 m.
 *  av.mover(t) gira la hélice y hace parpadear las luces. */
export function avioneta(sc, { franja = 0x1f4fa8 } = {}) {
  const g = new THREE.Group(), bl = M.mat(0xf2f2ee, { roughness: 0.35, metalness: 0.2 }), az = M.mat(franja, { roughness: 0.4 }), vi = M.mat(0x0d1520, { roughness: 0.08, metalness: 0.8 });
  const fus = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.22, 8, 20), bl); fus.rotation.z = Math.PI / 2; fus.position.x = -0.4; fus.scale.z = 1.0; g.add(fus);
  const nariz = new THREE.Mesh(new THREE.SphereGeometry(0.62, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), bl); nariz.rotation.z = -Math.PI / 2; nariz.position.x = 3.6; nariz.scale.set(1, 1.4, 1); g.add(nariz);
  const fr = new THREE.Mesh(new THREE.CylinderGeometry(0.635, 0.3, 6.8, 20, 1, true), az); fr.rotation.z = Math.PI / 2; fr.position.set(-0.1, -0.12, 0); fr.scale.set(1, 1, 1); fr.material.side = THREE.DoubleSide; g.add(fr);
  const tapa = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.31, 6.8, 20, 1, true, Math.PI * 0.25, Math.PI * 1.5), bl); tapa.rotation.z = Math.PI / 2; tapa.position.set(-0.1, 0, 0); g.add(tapa);
  for (let i = 0; i < 4; i++) for (const s of [1, -1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.3, 0.04), vi); w.position.set(1.2 - i * 0.62, 0.22, s * 0.6); g.add(w); }
  const pb = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.35, 1.0), vi); pb.position.set(2.45, 0.38, 0); pb.rotation.z = -0.5; g.add(pb);
  const ala = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 13), bl); ala.position.set(0.6, -0.45, 0); g.add(ala);
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.13, 0.25), az); p.position.set(0.6, -0.45, s * 6.4); g.add(p); }
  const est = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 4.2), bl); est.position.set(-4.1, 0.1, 0); g.add(est);
  const der = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.5, 0.08), bl); der.position.set(-4.1, 0.85, 0); der.rotation.z = 0.35; g.add(der);
  const der2 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.09), az); der2.position.set(-4.35, 1.3, 0); der2.rotation.z = 0.35; g.add(der2);
  const helice = new THREE.Group(); helice.position.set(4.25, 0, 0); g.add(helice);
  const cubo = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.4, 14), M.mat(0x2a2a2a)); cubo.rotation.z = -Math.PI / 2; helice.add(cubo);
  for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.0, 0.14), M.mat(0x1a1a1a)); p.position.y = 0.5; const h = new THREE.Group(); h.rotation.x = i * Math.PI * 2 / 3; h.add(p); helice.add(h); }
  const disco = new THREE.Mesh(new THREE.CircleGeometry(1.0, 32), new THREE.MeshBasicMaterial({ color: 0x9aa0a8, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false })); disco.rotation.y = Math.PI / 2; disco.position.x = 0.05; helice.add(disco);
  const lr = emis(0xff2020, 4), lv = emis(0x20ff50, 4), lb = emis(0xffffff, 6);
  const nl = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), lr); nl.position.set(0.6, -0.45, -6.55); g.add(nl);
  const nv = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), lv); nv.position.set(0.6, -0.45, 6.55); g.add(nv);
  const st = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), lb); st.position.set(-4.5, 1.6, 0); g.add(st);
  const luzR = new THREE.PointLight(0xff3030, 3, 6), luzB = new THREE.PointLight(0xffffff, 0, 14); luzR.position.copy(nl.position); luzB.position.copy(st.position); g.add(luzR); g.add(luzB);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  sc.add(g);
  return { g, helice, mover(t) { helice.rotation.x = t * 60; const on = (t % 1.2) < 0.08; st.visible = on; luzB.intensity = on ? 40 : 0; } };
}
/** Interior de avioneta de noche (cabina estrecha, techo a 1,45 m). Pasajero sentado en (-1.15, 0, ±0.32) mirando a +X; cabina de mando adelante (+X)
 *  con instrumentos que brillan. ca.relampago(k) ilumina las ventanas; ca.gas(k) llena la cabina de una bruma gris (0..1); ca.mover(t). */
export function cabinaAvioneta(sc) {
  sc.background = new THREE.Color(0x020306);
  sc.add(new THREE.HemisphereLight(0x5d6a88, 0x0a0a0c, 0.35));
  const tap = M.mat(0x5a5650, { roughness: 0.9 }), cuero = M.mat(0x3b2f27, { roughness: 0.6 }), vi = new THREE.MeshStandardMaterial({ color: 0x0a1424, roughness: 0.05, metalness: 0.6, emissive: 0x1a2a48, emissiveIntensity: 0.3 });
  M.caja(sc, 5, 0.06, 1.3, 0.5, -0.03, 0, M.mat(0x2a2622));
  M.caja(sc, 5, 0.06, 1.3, 0.5, 1.48, 0, tap);
  for (const s of [1, -1]) { M.caja(sc, 5, 1.5, 0.06, 0.5, 0.72, s * 0.68, tap);
    for (let i = 0; i < 3; i++) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.3, 0.02), vi); w.position.set(-0.9 + i * 0.75, 1.05, s * 0.64); sc.add(w); } }
  M.caja(sc, 0.06, 1.5, 1.3, -1.9, 0.72, 0, tap);
  for (const [x, z] of [[1.15, 0.32], [1.15, -0.32], [-1.2, 0.32], [-1.2, -0.32]]) {   // asientos (respaldo hacia -X); fila del medio vacía para la cámara
    M.caja(sc, 0.5, 0.12, 0.48, x + 0.1, 0.45, z, cuero); M.caja(sc, 0.12, 0.75, 0.48, x - 0.15, 0.85, z, cuero); }
  M.caja(sc, 0.3, 0.55, 1.2, 2.25, 0.85, 0, M.mat(0x16181a));                           // tablero
  for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.CircleGeometry(0.05, 16), emis(i % 2 ? 0x40ff90 : 0xffa040, 1.2)); c.position.set(2.09, 0.9 + (i % 2) * 0.13, -0.4 + Math.floor(i / 2) * 0.22); c.rotation.y = -Math.PI / 2; sc.add(c); }
  const pv = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.45, 1.1), vi); pv.position.set(2.3, 1.25, 0); pv.rotation.z = 0.5; sc.add(pv);
  const tab = new THREE.PointLight(0xffb070, 1.6, 3, 1.5); tab.position.set(1.9, 1.0, 0); sc.add(tab);
  const dom = new THREE.PointLight(0xffe2b0, 0.9, 3, 1.6); dom.position.set(0.2, 1.38, 0); sc.add(dom);
  const flash = new THREE.PointLight(0xc8d8ff, 0, 6, 1.2); flash.position.set(0, 1.1, 1.3); sc.add(flash);
  const c = document.createElement('canvas'); c.width = c.height = 128; const gx = c.getContext('2d');
  const gr = gx.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(170,170,165,0.8)'); gr.addColorStop(1, 'rgba(170,170,165,0)'); gx.fillStyle = gr; gx.fillRect(0, 0, 128, 128);
  const tx = new THREE.CanvasTexture(c), bruma = [];
  for (let i = 0; i < 30; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, opacity: 0, depthWrite: false }));
    sp.userData.o = [-1.6 + Math.random() * 3.6, 0.3 + Math.random() * 1.0, (Math.random() - 0.5) * 1.0, Math.random() * 6]; sp.scale.setScalar(0.8 + Math.random() * 0.8); sc.add(sp); bruma.push(sp); }
  let kg = 0;
  return { relampago(k) { flash.intensity = 25 * k; vi.emissiveIntensity = 0.3 + 3 * k; }, gas(k) { kg = k; },
    mover(t) { bruma.forEach(sp => { const [x, y, z, f] = sp.userData.o; sp.position.set(x + Math.sin(t * 0.4 + f) * 0.2, y + Math.sin(t * 0.3 + f) * 0.08, z); sp.material.opacity = 0.22 * kg; }); } };
}
/** Sala de una casa de los años 50 de día: piso de madera, papel tapiz, ventana con luz, sofá con cobija (asiento en x≈0, z≈-1.2, mirando a +Z),
 *  radio de consola de madera a la derecha (x≈1.6, z≈-1.3), lámpara y cuadro. Techo a 2,6 m con un pedazo que se rompe sobre el sofá.
 *  sala.caer(t): t = segundos desde que la roca rompe el techo (negativo = todo intacto). Devuelve también la roca. */
export function salaCasa50(sc) {
  sc.background = new THREE.Color(0x0e0c0a);
  sc.add(new THREE.HemisphereLight(0xfff0d8, 0x3a2c20, 0.75));
  const pap = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#c9b48a'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = 'rgba(120,80,50,0.25)'; for (let y = 0; y < 128; y += 32) for (let x = (y / 32 % 2) * 16; x < 128; x += 32) { g.beginPath(); g.arc(x + 8, y + 8, 5, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,0.12)'; for (let x = 0; x < 128; x += 16) g.fillRect(x, 0, 3, 128);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const pared = M.matTex(pap, [6, 3], 0xffffff), mad = M.matTex(M.TEX.ladrillo(), [10, 2], 0x7a5434), techoM = M.mat(0xe8e2d4, { roughness: 0.95 });
  M.caja(sc, 7, 0.1, 6, 0, -0.05, 0, M.mat(0x6b4a2e, { roughness: 0.6 }));
  M.caja(sc, 7, 2.6, 0.1, 0, 1.3, -2.0, pared); M.caja(sc, 0.1, 2.6, 6, -3.5, 1.3, 1, pared); M.caja(sc, 0.1, 2.6, 6, 3.5, 1.3, 1, pared);
  M.caja(sc, 7, 0.12, 0.05, 0, 0.06, -1.94, M.mat(0x4a3220));
  // techo en piezas: el pedazo sobre el sofá (x -0.2..0.6, z -1.5..-0.7) se rompe
  M.caja(sc, 7, 0.12, 4.5, 0, 2.66, 1.95, techoM); M.caja(sc, 3.3, 0.12, 1.5, -1.85, 2.66, -1.25, techoM); M.caja(sc, 2.9, 0.12, 1.5, 2.05, 2.66, -1.25, techoM);
  const tapa = M.caja(sc, 0.8, 0.12, 0.8, 0.2, 2.66, -1.1, techoM);
  M.caja(sc, 0.8, 0.12, 0.35, 0.2, 2.66, -1.8, techoM); M.caja(sc, 0.8, 0.12, 0.0, 0.2, 2.66, -0.7, techoM);
  // ventana con luz de mediodía
  M.caja(sc, 0.05, 1.2, 1.4, -3.44, 1.5, 0.3, emis(0xfff4dc, 1.4), false);
  for (const z of [-0.42, 1.02]) M.caja(sc, 0.08, 1.3, 0.08, -3.42, 1.5, z, M.mat(0xf2efe6));
  M.caja(sc, 0.08, 0.08, 1.5, -3.42, 1.5, 0.3, M.mat(0xf2efe6));
  const sol = new THREE.SpotLight(0xfff0d0, 50, 12, 0.5, 0.6, 1.2); sol.position.set(-4.5, 2.6, 0.3); sol.target.position.set(0, 0, -0.5); sc.add(sol); sc.add(sol.target); sol.castShadow = true;
  // sofá (respaldo contra la pared del fondo) con cobija
  const tela = M.mat(0x6f8a6a, { roughness: 0.9 });
  M.caja(sc, 2.2, 0.42, 0.85, 0.1, 0.21, -1.45, tela); M.caja(sc, 2.2, 0.75, 0.22, 0.1, 0.7, -1.85, tela);
  for (const x of [-1.05, 1.25]) M.caja(sc, 0.22, 0.62, 0.85, x, 0.31, -1.45, tela);
  M.caja(sc, 0.9, 0.06, 0.8, 0.45, 0.47, -1.35, M.mat(0xb03a30, { roughness: 1 }));
  // radio de consola
  const rad = new THREE.Group(); rad.position.set(1.85, 0, -1.55); sc.add(rad);
  M.caja(rad, 0.95, 0.95, 0.45, 0, 0.475, 0, M.mat(0x6a3e1e, { roughness: 0.45 }));
  M.caja(rad, 0.7, 0.4, 0.02, 0, 0.42, 0.23, M.mat(0xb8a27a, { roughness: 1 }));
  M.caja(rad, 0.5, 0.12, 0.02, 0, 0.78, 0.23, emis(0xffc070, 0.6));
  for (const x of [-0.2, 0.2]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.04, 12), M.mat(0x2a1a0a)); p.rotation.x = Math.PI / 2; p.position.set(x, 0.62, 0.24); rad.add(p); }
  // mesita, lámpara y cuadro
  M.caja(sc, 0.5, 0.55, 0.5, -1.55, 0.275, -1.5, M.mat(0x5a3a22));
  const pie = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.08, 0.45, 10), M.mat(0x8a7040, { metalness: 0.6 })); pie.position.set(-1.55, 0.78, -1.5); sc.add(pie);
  const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.25, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xf0e2c0, emissive: 0xffd8a0, emissiveIntensity: 0.4, side: THREE.DoubleSide })); pan.position.set(-1.55, 1.1, -1.5); sc.add(pan);
  M.caja(sc, 0.8, 0.6, 0.04, 0.1, 1.75, -1.93, M.mat(0x4a3220)); M.caja(sc, 0.68, 0.48, 0.02, 0.1, 1.75, -1.9, M.mat(0x7a8c9a));
  // roca, escombros, haz de luz por el hueco y polvo
  const roca = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 1), M.mat(0x1c1a18, { roughness: 0.95 })); roca.scale.set(1.2, 0.9, 1); roca.castShadow = true; roca.visible = false; sc.add(roca);
  const brillo = brilloSprite('#ff8a30', 0.9, 0.9); roca.add(brillo);
  const yeso = []; for (let i = 0; i < 22; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.05 + Math.random() * 0.12, 0.03, 0.05 + Math.random() * 0.12), techoM); m.castShadow = true;
    m.userData = { x: 0.2 + (Math.random() - 0.5) * 0.7, z: -1.1 + (Math.random() - 0.5) * 0.7, d: Math.random() * 0.25, r: Math.random() * 6, f: 0.48 + Math.random() * 0.1 }; m.visible = false; sc.add(m); yeso.push(m); }
  const haz = cono(sc, 0.2, 3.6, -1.1, 3.6, 0.55, 0xfff2d0, 0); haz.rotation.z = -0.15;
  const luzH = new THREE.SpotLight(0xfff2d8, 0, 8, 0.4, 0.5, 1); luzH.position.set(0.4, 4.5, -1.1); luzH.target.position.set(0.1, 0, -1.2); sc.add(luzH); sc.add(luzH.target);
  const polvo = nubePolvo(sc, 0.2, 1.2, -1.1, 24, 1.1);
  sc.children.slice(-24).forEach(o => { if (o.material) o.material.color.setHex(0xe8e0d0); });
  // trayectoria de la roca: hueco del techo → radio (rebote) → cadera de la persona en el sofá
  const P0 = new THREE.Vector3(0.25, 2.9, -1.1), P1 = new THREE.Vector3(1.75, 0.98, -1.5), P2 = new THREE.Vector3(0.65, 0.62, -1.25);
  return { roca, tapa, P0, P1, P2, caer(t) {
    const rota = t >= 0; tapa.visible = !rota; haz.material.opacity = rota ? 0.06 : 0; luzH.intensity = rota ? 40 : 0;
    yeso.forEach(m => { const u = m.userData, k = t - u.d; m.visible = k > 0; if (k <= 0) return; m.position.set(u.x, Math.max(u.f, 2.6 - 4.9 * k * k), u.z); m.rotation.set(u.r * k, u.r * 0.5 * k, 0); });
    polvo.poner(rota ? t * 0.8 : -1);
    roca.visible = rota; if (!rota) return;
    if (t < 0.28) { const k = t / 0.28; roca.position.lerpVectors(P0, P1, k); roca.position.y = K_lerp(P0.y, P1.y, k * k); }
    else if (t < 0.62) { const k = (t - 0.28) / 0.34; roca.position.lerpVectors(P1, P2, k); roca.position.y += Math.sin(k * Math.PI) * 0.45; }
    else roca.position.copy(P2);
    roca.rotation.set(t * 9, t * 6, 0); brillo.material.opacity = Math.max(0, 0.9 - t * 1.5); } };
}
/** Casa de pueblo de madera (años 50), blanca con porche y techo a dos aguas; pasto, árboles, calle de tierra y cielo de mediodía.
 *  La casa está centrada en (0,0,-6) con el frente hacia +Z. Devuelve {techo} (grupo del techo). */
export function casaPueblo(sc, { semilla = 8 } = {}) {
  M.cielo(sc, '#5d86c0', '#d8e4ee'); sc.fog = new THREE.Fog(0xcfdce6, 50, 180);
  M.luces(sc, { sol: 2.2, cielo_: 1.1, dir: [12, 22, 10], color: 0xfff4e0 });
  M.caja(sc, 300, 0.2, 300, 0, -0.1, 0, M.matTex(M.TEX.arena(), [60, 60], 0x6f8a48));
  M.caja(sc, 300, 0.05, 6, 0, 0.01, 6, M.matTex(M.TEX.arena(), [60, 2], 0xa08a6a));
  const tabla = (() => { const cv = document.createElement('canvas'); cv.width = 64; cv.height = 64; const g = cv.getContext('2d'); g.fillStyle = '#eceae2'; g.fillRect(0, 0, 64, 64);
    g.fillStyle = 'rgba(0,0,0,0.13)'; for (let y = 0; y < 64; y += 8) g.fillRect(0, y, 64, 1.5); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; })();
  M.caja(sc, 9, 3.2, 7, 0, 1.6, -6, M.matTex(tabla, [4, 3], 0xffffff));
  const techo = new THREE.Group(); techo.position.set(0, 3.2, -6); sc.add(techo);
  const tm = M.mat(0x4a3a34, { roughness: 0.9 });
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.15, 4.4), tm); p.position.set(0, 1.1, s * 1.85); p.rotation.x = s * 0.55; p.castShadow = true; techo.add(p); }
  const tri = new THREE.Shape(); tri.moveTo(-3.6, 0); tri.lineTo(3.6, 0); tri.lineTo(0, 2.2); tri.lineTo(-3.6, 0);
  for (const x of [-4.5, 4.5]) { const m = new THREE.Mesh(new THREE.ShapeGeometry(tri), M.matTex(tabla, [3, 1])); m.rotation.y = Math.PI / 2; m.position.set(x, 0, 0); m.material.side = THREE.DoubleSide; techo.add(m); }
  M.caja(sc, 0.5, 1.6, 0.5, 2.5, 4.3, -6.5, M.matTex(M.TEX.ladrillo(), [1, 2], 0x9a5a44));
  M.caja(sc, 9, 0.2, 2.2, 0, 0.3, -1.4, M.mat(0x8a7a6a)); M.caja(sc, 9, 0.1, 2.4, 0, 2.9, -1.4, M.mat(0xe8e6de));
  for (const x of [-4.3, -1.5, 1.5, 4.3]) M.caja(sc, 0.15, 2.6, 0.15, x, 1.6, -0.4, M.mat(0xf2f0ea));
  M.caja(sc, 1.0, 2.1, 0.06, 0, 1.25, -2.48, M.mat(0x3a4a5a));
  for (const x of [-2.8, 2.8]) { M.caja(sc, 1.4, 1.2, 0.06, x, 1.7, -2.48, M.mat(0x1a2430, { roughness: 0.1, metalness: 0.5 })); M.caja(sc, 0.3, 1.3, 0.08, x - 0.9, 1.7, -2.46, M.mat(0x2f4a3a)); M.caja(sc, 0.3, 1.3, 0.08, x + 0.9, 1.7, -2.46, M.mat(0x2f4a3a)); }
  const az = _azar(semilla);
  for (let i = 0; i < 26; i++) { const x = (az() - 0.5) * 90, z = -14 - az() * 50; if (Math.abs(x) < 7 && z > -20) continue; arbolPino(sc, x, z, 7 + az() * 7, az); }
  for (const [x, z] of [[-9, -3], [10, -4], [-14, -10]]) arbolPino(sc, x, z, 8, az);
  for (let i = 0; i < 4; i++) { const xx = -40 + i * 26 + (i > 1 ? 14 : 0); M.caja(sc, 7, 3, 6, xx, 1.5, -18, M.mat([0xd8cfc0, 0xb8c4c8, 0xe0d8b8, 0xc8b8a8][i])); M.caja(sc, 7.4, 0.3, 6.4, xx, 3.2, -18, tm); }
  return { techo };
}
function arbolPino(sc, x, z, h, az) {
  const gg = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.25, h, 6), M.mat(0x4a3424)); tr.position.y = h / 2; gg.add(tr);
  const co = new THREE.Mesh(new THREE.ConeGeometry(1.6 + az(), h * 0.75, 8), M.mat(0x2e4a28)); co.position.y = h * 0.7; co.castShadow = true; gg.add(co); gg.position.set(x, 0, z); sc.add(gg);
}
/** Pila de escombros de concreto (losas inclinadas con varillas) centrada en (x,z), radio r. */
export function pilaEscombros(sc, x = 0, z = 0, { r = 4, n = 40, semilla = 3, alto = 2.5 } = {}) {
  const az = _azar(semilla), con = M.matTex(M.TEX.concreto(), [1, 1], 0xa49d92), var_ = M.mat(0x5a3a2a, { metalness: 0.5, roughness: 0.6 });
  for (let i = 0; i < n; i++) { const a = az() * Math.PI * 2, d = Math.sqrt(az()) * r, y = (1 - d / r) * alto * az();
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.6 + az() * 2.2, 0.18 + az() * 0.15, 0.6 + az() * 1.8), con);
    s.position.set(x + Math.cos(a) * d, y + 0.1, z + Math.sin(a) * d); s.rotation.set((az() - 0.5) * 1.2, az() * 3, (az() - 0.5) * 1.2); s.castShadow = true; s.receiveShadow = true; sc.add(s);
    if (az() < 0.4) for (let k = 0; k < 3; k++) { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.8 + az(), 4), var_); v.position.copy(s.position); v.position.y += 0.3; v.rotation.set(az() * 1.5, 0, az() * 1.5); sc.add(v); } }
}
/** Hueco estrecho entre escombros (túnel de ~1,2 m de alto que avanza hacia -Z), oscuro, con losas inclinadas encima. Entrada en z≈2. */
export function huecoEscombros(sc, { largo = 10, semilla = 5 } = {}) {
  sc.background = new THREE.Color(0x020202); sc.fog = new THREE.FogExp2(0x0a0908, 0.16);
  sc.add(new THREE.HemisphereLight(0x8a8478, 0x0c0a08, 0.12));
  const az = _azar(semilla), con = M.matTex(M.TEX.concreto(), [2, 2], 0x8f897e), var_ = M.mat(0x5a3a2a, { metalness: 0.5, roughness: 0.6 });
  M.caja(sc, 4, 0.2, largo + 4, 0, -0.1, -largo / 2, M.matTex(M.TEX.arena(), [2, 6], 0x6a6258));
  for (let z = 2; z > -largo; z -= 0.9) { const h = 1.2 + az() * 0.2, inc = (az() - 0.5) * 0.3;
    const t = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.25, 1.0), con); t.position.set((az() - 0.5) * 0.3, h + 0.12, z); t.rotation.set((az() - 0.5) * 0.15, 0, inc); t.castShadow = true; t.receiveShadow = true; sc.add(t);
    for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.6, h + 0.3, 1.0), con); p.position.set(s * (0.75 + az() * 0.2), h / 2, z); p.rotation.set(0, 0, s * (0.1 + az() * 0.2)); p.receiveShadow = true; sc.add(p); }
    if (az() < 0.5) { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.9, 4), var_); v.position.set((az() < 0.5 ? -1 : 1) * (0.6 + az() * 0.12), h - 0.35, z); v.rotation.set(az() * 0.4, 0, az() * 0.4); sc.add(v); } }
  for (let i = 0; i < 40; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.06 + az() * 0.12, 0), con); r.position.set((az() - 0.5) * 1.2, 0.05, 2 - az() * largo); sc.add(r); }
}

// ===================== 19-nov: avión jet de 4 motores (tipo Avro RJ85/BAe 146), cerros de noche con lluvia,
// lago con ciudad mexica (Tenochtitlan), monolito redondo tallado, outback australiano con árbol DIG, taller de pintor con caballete y horno,
// cuadro con marco (imagen o pintura hecha a mano) =====================
/** Avión jet de pasajeros de ala alta con 4 motores bajo el ala y cola en T (tipo Avro RJ85). Nariz hacia +X, largo ~28 m.
 *  jet.motores(k): 1 = motores encendidos (brillo), 0 = apagados. jet.mover(t) hace parpadear las luces. */
export function avionJet(sc, { franja = 0x1f8a5a, franja2 = 0xc8202a } = {}) {
  const g = new THREE.Group(), bl = M.mat(0xf0f0ec, { roughness: 0.35, metalness: 0.25 }), vi = M.mat(0x0d1520, { roughness: 0.08, metalness: 0.8 });
  const fus = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 22, 28), bl); fus.rotation.z = Math.PI / 2; g.add(fus);
  const nariz = new THREE.Mesh(new THREE.SphereGeometry(1.75, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), bl); nariz.rotation.z = -Math.PI / 2; nariz.position.x = 11; nariz.scale.set(1, 1.6, 1); g.add(nariz);
  const cola = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 0.45, 6, 28), bl); cola.rotation.z = -Math.PI / 2; cola.position.x = -14; cola.position.y = 0.45; g.add(cola);
  for (const [c, y] of [[franja, -0.55], [franja2, -0.95]]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(1.77, 1.77, 21.5, 28, 1, true, Math.PI * 0.62, Math.PI * 0.12), M.mat(c, { roughness: 0.4 }));
    f.rotation.z = Math.PI / 2; f.position.set(0, y + 0.55, 0); g.add(f); const f2 = f.clone(); f2.rotation.x = Math.PI; f2.rotation.z = Math.PI / 2; g.add(f2); }
  const ventanas = [];
  for (let i = 0; i < 16; i++) for (const s of [1, -1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.36, 0.05), emis(0xffe2a8, 0.8)); w.position.set(7.5 - i * 1.1, 0.45, s * 1.72); g.add(w); ventanas.push(w); }
  const pb = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.6, 2.6), vi); pb.position.set(11.6, 0.75, 0); pb.rotation.z = -0.55; g.add(pb);
  const ala = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.3, 26), bl); ala.position.set(1.0, 1.7, 0); ala.rotation.y = 0; g.add(ala);
  const motores = [];
  for (const z of [-8.5, -4.6, 4.6, 8.5]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.55, 2.6, 18), M.mat(0xdedcd6, { roughness: 0.4, metalness: 0.4 })); m.rotation.z = Math.PI / 2; m.position.set(2.6, 0.75, z); g.add(m);
    const pil = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.8, 0.2), bl); pil.position.set(2.2, 1.3, z); g.add(pil);
    const boca = new THREE.Mesh(new THREE.CircleGeometry(0.5, 18), M.mat(0x111111)); boca.rotation.y = Math.PI / 2; boca.position.set(3.92, 0.75, z); g.add(boca);
    const esc = new THREE.Mesh(new THREE.CircleGeometry(0.45, 18), emis(0xff9a40, 2)); esc.rotation.y = -Math.PI / 2; esc.position.set(1.28, 0.75, z); g.add(esc); motores.push(esc);
    const b = brilloSprite('#ff8a30', 3.2, 0.9); b.position.set(0.9, 0.75, z); g.add(b); esc.userData.b = b; }
  const deriva = new THREE.Mesh(new THREE.BoxGeometry(3.6, 5.2, 0.3), bl); deriva.position.set(-14.6, 3.3, 0); deriva.rotation.z = 0.45; g.add(deriva);
  const dc = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.6, 0.32), M.mat(franja, { roughness: 0.4 })); dc.position.set(-14.4, 3.2, 0); dc.rotation.z = 0.45; g.add(dc);
  const hz = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 10), bl); hz.position.set(-16.2, 5.8, 0); g.add(hz);
  const lr = emis(0xff2020, 4), lv = emis(0x20ff50, 4), lb = emis(0xffffff, 6);
  const nl = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), lr); nl.position.set(1, 1.7, -13.1); g.add(nl);
  const nv = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), lv); nv.position.set(1, 1.7, 13.1); g.add(nv);
  const st = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), lb); st.position.set(-17, 6, 0); g.add(st);
  const luzB = new THREE.PointLight(0xffffff, 0, 30); luzB.position.copy(st.position); g.add(luzB);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  sc.add(g);
  return { g, motores(k) { motores.forEach(m => { m.material.emissiveIntensity = 2 * k; m.userData.b.material.opacity = 0.9 * k; }); },
    cabina(k) { ventanas.forEach(w => { w.material.emissiveIntensity = 0.8 * k; }); },
    mover(t) { const on = (t % 1.3) < 0.09; st.visible = on; luzB.intensity = on ? 120 : 0; } };
}
/** Cerros oscuros con selva de noche (Andes colombianos): cerro principal en (0,0,-40). Lluvia opcional: ce.llover(t). */
export function cerrosNoche(sc, { semilla = 9, lluvia = true } = {}) {
  M.cielo(sc, '#02030a', '#11182a'); sc.fog = new THREE.FogExp2(0x0a0f1a, 0.012);
  sc.add(new THREE.HemisphereLight(0x4a5a80, 0x0a0a0c, 0.5));
  const l = new THREE.DirectionalLight(0x8094c8, 0.7); l.position.set(-20, 40, 20); sc.add(l);
  const az = _azar(semilla), verde = M.mat(0x0e1a12, { roughness: 1, flatShading: true }), verde2 = M.mat(0x14231a, { roughness: 1, flatShading: true });
  for (let i = 0; i < 26; i++) { const r = 18 + az() * 30, h = 14 + az() * 26, c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), i % 2 ? verde : verde2);
    c.position.set(-160 + i * 13 + az() * 10, h / 2 - 4, -40 - az() * 120); c.rotation.y = az() * 3; sc.add(c); }
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), verde); piso.rotation.x = -Math.PI / 2; piso.position.y = -4; sc.add(piso);
  for (let i = 0; i < 160; i++) { const c = [0xffc070, 0xffe0a0][i % 2]; M.caja(sc, 0.6, 0.4, 0.1, -200 + az() * 400, -3.5 + az() * 1, -240 - az() * 40, emis(c, 1.4), false); }
  let gotas = null;
  if (lluvia) { const n = 2500, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = (az() - 0.5) * 80; pos[i * 3 + 1] = az() * 40; pos[i * 3 + 2] = (az() - 0.5) * 80; }
    const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    gotas = new THREE.Points(gg, new THREE.PointsMaterial({ color: 0x9fb2d8, size: 0.12, transparent: true, opacity: 0.55, depthWrite: false })); sc.add(gotas); }
  return { gotas, llover(t, centro = new THREE.Vector3()) { if (!gotas) return; gotas.position.set(centro.x, centro.y - ((t * 28) % 40) + 10, centro.z); } };
}
/** Lluvia que se puede pegar a cualquier escena (alrededor de un centro). ll.mover(t, centro). */
export function lluvia(sc, { n = 2000, ancho = 30, alto = 20, op = 0.5 } = {}) {
  const az = _azar(5), pos = new Float32Array(n * 6);
  for (let i = 0; i < n; i++) { const x = (az() - 0.5) * ancho, y = az() * alto, z = (az() - 0.5) * ancho; pos.set([x, y, z, x + 0.02, y - 0.45, z], i * 6); }
  const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.LineSegments(gg, new THREE.LineBasicMaterial({ color: 0xaabbdd, transparent: true, opacity: op, depthWrite: false })); sc.add(l);
  return { mover(t, c = { x: 0, y: 0, z: 0 }) { l.position.set(c.x, c.y - ((t * 14) % (alto / 2)), c.z); } };
}
/** Pedazos blancos de fuselaje regados (restos de un avión) alrededor de (x, z). Sin nada gráfico. */
export function restosFuselaje(sc, x = 0, z = 0, { n = 14, r = 6, semilla = 4 } = {}) {
  const az = _azar(semilla), bl = M.mat(0xe8e8e2, { roughness: 0.5, metalness: 0.3 }), gr = M.mat(0x1f8a5a, { roughness: 0.5 });
  for (let i = 0; i < n; i++) { const a = az() * 6.28, d = az() * r, w = 0.6 + az() * 2.6;
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, w * 0.6, 12, 1, true, 0, 0.8 + az() * 1.5), i % 5 ? bl : gr); s.material.side = THREE.DoubleSide;
    s.position.set(x + Math.cos(a) * d, 0.3 + az() * 0.6, z + Math.sin(a) * d); s.rotation.set(az() * 3, az() * 3, az() * 3); s.castShadow = true; sc.add(s); }
}
/** Disco de piedra tallado (tipo monolito de la Coyolxauhqui, sin copiar el relieve: figuras geométricas). Acostado en el piso. */
export function monolitoRedondo(sc, x = 0, y = 0, z = 0, r = 1.6) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const g = cv.getContext('2d');
  g.fillStyle = '#7e6c5c'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${60 + Math.random() * 60},${50 + Math.random() * 40},40,0.15)`; g.fillRect(Math.random() * 512, Math.random() * 512, 3, 3); }
  g.strokeStyle = 'rgba(28,20,16,0.85)'; g.lineWidth = 9; g.lineCap = 'round';
  g.beginPath(); g.arc(256, 256, 240, 0, 7); g.stroke();
  for (let i = 0; i < 9; i++) { const a = i * 0.7, rr = 60 + (i % 3) * 55; g.beginPath(); g.arc(256 + Math.cos(a) * rr, 256 + Math.sin(a) * rr, 28 + (i % 2) * 18, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(256 + Math.cos(a) * (rr - 50), 256 + Math.sin(a) * (rr - 50)); g.quadraticCurveTo(256 + Math.cos(a + 0.4) * (rr + 30), 256 + Math.sin(a + 0.4) * (rr + 30), 256 + Math.cos(a + 0.8) * rr, 256 + Math.sin(a + 0.8) * rr); g.stroke(); }
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.28; g.beginPath(); g.arc(256 + Math.cos(a) * 215, 256 + Math.sin(a) * 215, 9, 0, 7); g.stroke(); }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const lado = M.matTex(M.TEX.roca(), [3, 1], 0x9c8a78);
  const d = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.3, 48), [lado, new THREE.MeshStandardMaterial({ map: tx, color: 0x9a8878, roughness: 0.95, bumpMap: tx, bumpScale: 3 }), lado]);
  d.position.set(x, y + 0.15, z); d.castShadow = true; d.receiveShadow = true; sc.add(d); return d;
}
/** Zanja de obra en una calle de noche con lámpara de obra (para hallazgos al cavar). Zanja centrada en (0,0), 6x4 m, 1,2 m de hondo. */
export function zanjaObra(sc) {
  const con = M.matTex(M.TEX.concreto(), [8, 8], 0x55524c), tierra = M.matTex(M.TEX.arena(), [3, 3], 0x5c4632);
  for (const [w, d, x, z] of [[40, 18, 0, -11], [40, 18, 0, 11], [17, 4, -11.5, 0], [17, 4, 11.5, 0]]) M.caja(sc, w, 0.3, d, x, -0.15, z, con);
  M.caja(sc, 6, 0.2, 4, 0, -1.3, 0, tierra);
  for (const [w, d, x, z] of [[6, 0.2, 0, -2], [6, 0.2, 0, 2], [0.2, 4, -3, 0], [0.2, 4, 3, 0]]) M.caja(sc, w, 1.2, d, x, -0.7, z, tierra);
  const az = _azar(12); for (let i = 0; i < 18; i++) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.3 + az() * 0.4, 0), M.mat(0x4e3c2a, { flatShading: true })); m.position.set((az() - 0.5) * 7, 0.1, 2.6 + az() * 1.5); m.scale.y = 0.5; sc.add(m); }
  for (const [x, z] of [[-3.2, -2.2], [3.2, -2.2], [-3.2, 2.2], [3.2, 2.2]]) { M.caja(sc, 0.08, 1, 0.08, x, 0.5, z, M.mat(0xff7a1a));
    M.caja(sc, 0.4, 0.06, 0.06, x, 0.9, z, emis(0xff7a1a, 0.6), false); }
  const poste = M.caja(sc, 0.1, 3.5, 0.1, -3.6, 1.75, -2.8, M.mat(0x333333)); M.caja(sc, 0.6, 0.4, 0.3, -3.3, 3.4, -2.6, emis(0xfff4d8, 3), false);
  const f = new THREE.SpotLight(0xfff0d0, 110, 22, 0.75, 0.5, 1.2); f.position.set(-3.2, 3.4, -2.5); const tg = new THREE.Object3D(); tg.position.set(0.5, -1.2, 0.3); sc.add(tg); f.target = tg; f.castShadow = true; sc.add(f);
  cono(sc, -3.2, 3.4, -2.5, 5, 3, 0xfff0d0, 0.05, [0.5, 0, -0.5]);
}
/** Lago con ciudad mexica sobre una isla: pirámide doble (Templo Mayor) en (0,0), casas blancas, canales, chinampas con milpas,
 *  calzada hacia +X, volcanes al fondo y canoas. hora: 'amanecer' | 'dia'. la.mover(t) mueve canoas y agua. */
export function lagoTenochtitlan(sc, { hora = 'amanecer', semilla = 3 } = {}) {
  if (hora === 'amanecer') { M.cielo(sc, '#3a5a8c', '#f2b27a'); sc.fog = new THREE.Fog(0xe0b590, 80, 420); }
  else { M.cielo(sc, '#5b8ccf', '#d6e4f0'); sc.fog = new THREE.Fog(0xcfdce8, 90, 450); }
  sc.add(new THREE.HemisphereLight(0xdfe8ff, 0x4a5a4a, 0.9));
  const sol = new THREE.DirectionalLight(hora === 'amanecer' ? 0xffc89a : 0xfff4e0, 2.6); sol.position.set(60, 50, 40); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, far: 300 }); sc.add(sol);
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(1200, 1200), new THREE.MeshStandardMaterial({ color: 0x3f6f78, roughness: 0.15, metalness: 0.55 })); agua.rotation.x = -Math.PI / 2; sc.add(agua);
  const az = _azar(semilla), cal = M.mat(0xe9e2d2, { roughness: 0.8 }), piedra = M.matTex(M.TEX.concreto(), [4, 4], 0xd8cdb8), tierra = M.mat(0x5d4a32, { roughness: 1 });
  const isla = new THREE.Mesh(new THREE.CylinderGeometry(55, 58, 1, 40), M.mat(0xb9a98c, { roughness: 1 })); isla.position.y = 0.2; isla.receiveShadow = true; sc.add(isla);
  // recinto y pirámide doble
  M.caja(sc, 46, 0.5, 46, 0, 0.9, 0, piedra);
  for (let k = 0; k < 5; k++) { const w = 22 - k * 3.6; M.caja(sc, w, 2.4, w * 0.9, 0, 1.15 + 1.2 + k * 2.4, -4, piedra); }
  M.caja(sc, 4.5, 12.5, 2.0, 0, 7.4, 4.5, M.mat(0xcbbca2));
  for (const [x, c] of [[-3.2, 0xb8322a], [3.2, 0x2d5fa8]]) { M.caja(sc, 4.6, 3.4, 4.2, x, 15.8, -4.5, M.mat(0xf2ead8)); M.caja(sc, 4.8, 1.2, 4.4, x, 18.1, -4.5, M.mat(c)); }
  for (const [x, z, s] of [[-15, 12, 4], [15, 12, 4], [-16, -16, 5], [16, -14, 3]]) for (let k = 0; k < s; k++) M.caja(sc, 6 - k * 1.2, 1.4, 6 - k * 1.2, x, 1.3 + k * 1.4, z, piedra);
  // casas
  for (let i = 0; i < 260; i++) { const a = az() * 6.28, d = 25 + az() * 28, x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (Math.abs(z) < 3 && x > 0) continue; const w = 2 + az() * 3, h = 1.6 + az() * 1.6; const c = M.caja(sc, w, h, w * (0.8 + az() * 0.4), x, 0.7 + h / 2, z, cal); c.rotation.y = az() * 0.3;
    if (az() < 0.3) { const t = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.2, w * 0.7), M.mat(0x2f6b3a)); t.position.set(x, 0.8 + h, z); sc.add(t); } }
  // canales (franjas de agua sobre la isla)
  const aguaC = new THREE.MeshStandardMaterial({ color: 0x3f6f78, roughness: 0.15, metalness: 0.55 });
  for (const a of [0.4, 1.9, 3.3, 4.6]) { const c = new THREE.Mesh(new THREE.PlaneGeometry(30, 2.2), aguaC); c.rotation.x = -Math.PI / 2; c.rotation.z = a; c.position.set(Math.cos(a) * 40, 0.72, -Math.sin(a) * 40); sc.add(c); }
  // calzada hacia +X
  M.caja(sc, 180, 0.8, 4.5, 145, 0.3, 0, piedra);
  // chinampas (fuera de la isla, hacia +Z) con milpas
  const milpa = M.mat(0x4f7a2e, { roughness: 1 }), milpa2 = M.mat(0x6b8f34, { roughness: 1 });
  const chin = [];
  for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) { const x = -40 + i * 13, z = 66 + j * 9; const b = M.caja(sc, 10, 0.6, 6, x, 0.25, z, tierra); chin.push(b);
    for (let k = 0; k < 18; k++) { const p = new THREE.Mesh(new THREE.ConeGeometry(0.25, 1.6 + az(), 5), k % 2 ? milpa : milpa2); p.position.set(x - 4.2 + (k % 6) * 1.7, 1.3, z - 2 + Math.floor(k / 6) * 2); sc.add(p); }
    for (const s of [-1, 1]) { const ar = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.25, 6, 6), M.mat(0x5a4630)); ar.position.set(x + s * 4.6, 3, z - 2.6); sc.add(ar);
      const co = new THREE.Mesh(new THREE.ConeGeometry(0.9, 4.5, 7), M.mat(0x2e5a2a)); co.position.set(x + s * 4.6, 6.5, z - 2.6); sc.add(co); } }
  // volcanes
  for (const [x, z, r, h, nieve] of [[-220, -330, 90, 110, true], [-60, -360, 80, 95, true], [180, -340, 70, 45, false], [320, -260, 60, 40, false]]) {
    const v = new THREE.Mesh(new THREE.ConeGeometry(r, h, 24), M.mat(0x5d6a7a, { roughness: 1 })); v.position.set(x, h / 2 - 2, z); sc.add(v);
    if (nieve) { const n = new THREE.Mesh(new THREE.ConeGeometry(r * 0.28, h * 0.28, 24), M.mat(0xf4f4f4)); n.position.set(x, h - 2 - h * 0.14 + 0.5, z); sc.add(n); } }
  // canoas
  const canoas = []; const madera = M.mat(0x6a4a2a, { roughness: 0.8 });
  for (let i = 0; i < 14; i++) { const c = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(5, 0.45, 1.0), madera); b.position.y = 0.2; c.add(b);
    const rem = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.1, 0.4), M.mat(0xe8dcc0)); rem.position.set(-1.6, 0.9, 0); c.add(rem);
    const cab = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), M.mat(0x4a3020)); cab.position.set(-1.6, 1.6, 0); c.add(cab);
    for (let k = 0; k < 3; k++) { const bulto = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), M.mat([0xd8b040, 0x8a5a2a, 0x4f7a2e][k])); bulto.position.set(0.5 + k * 0.7, 0.55, 0); c.add(bulto); }
    const a = az() * 6.28, d = 62 + az() * 30; c.position.set(Math.cos(a) * d, 0, Math.sin(a) * d); c.rotation.y = -a; c.userData.v = 1 + az(); c.userData.a = a; c.userData.d = d; sc.add(c); canoas.push(c); }
  return { canoas, chin, mover(t) { canoas.forEach(c => { const a = c.userData.a + t * 0.004 * c.userData.v; c.position.set(Math.cos(a) * c.userData.d, Math.sin(t * 2 + a) * 0.05, Math.sin(a) * c.userData.d); c.rotation.y = -a; }); } };
}
/** Canoa sola con remero de pie (persona realista) — pon la persona tú; devuelve el grupo de la canoa (largo 5 m, eje X). */
export function canoa(sc, x = 0, z = 0) {
  const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(5, 0.45, 1.0), M.mat(0x6a4a2a, { roughness: 0.8 })); b.position.y = 0.2; b.castShadow = true; g.add(b);
  for (let k = 0; k < 4; k++) { const bulto = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), M.mat([0xd8b040, 0x8a5a2a, 0x4f7a2e, 0xc04a2a][k])); bulto.position.set(0.6 + k * 0.5, 0.55, (k % 2 - 0.5) * 0.3); g.add(bulto); }
  g.position.set(x, 0, z); sc.add(g); return g;
}
/** Outback australiano al atardecer (o de día): tierra roja, arroyo seco con agua quieta, eucaliptos (coolibah). Árbol grande en (0,0,-2).
 *  hora: 'tarde' | 'manana'. Devuelve {arbol, tallar(k)}: tallar(0..1) hace aparecer las letras DIG en el tronco. */
export function outback(sc, { hora = 'tarde', semilla = 6, letras = 'DIG' } = {}) {
  if (hora === 'tarde') { M.cielo(sc, '#2c3d6a', '#f08a4a'); sc.fog = new THREE.Fog(0xd48a5a, 25, 140); }
  else { M.cielo(sc, '#7fa8d8', '#f4e2c4'); sc.fog = new THREE.Fog(0xead6b8, 30, 160); }
  sc.add(new THREE.HemisphereLight(0xffe8d0, 0x5a3a24, hora === 'tarde' ? 0.7 : 1.0));
  const sol = new THREE.DirectionalLight(hora === 'tarde' ? 0xffa060 : 0xfff2dc, hora === 'tarde' ? 2.4 : 2.8);
  sol.position.set(hora === 'tarde' ? -30 : 20, hora === 'tarde' ? 10 : 30, -20); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25 }); sc.add(sol);
  M.caja(sc, 400, 0.2, 400, 0, -0.1, 0, M.matTex(M.TEX.arena(), [60, 60], 0xb0623a));
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(200, 7), new THREE.MeshStandardMaterial({ color: 0x6a5a42, roughness: 0.2, metalness: 0.5 })); agua.rotation.x = -Math.PI / 2; agua.position.set(0, 0.02, -9); sc.add(agua);
  const az = _azar(semilla), tronco = M.mat(0xcfc6b8, { roughness: 0.9 }), hoja = M.mat(0x56653e, { roughness: 1 }), hoja2 = M.mat(0x6d7a48, { roughness: 1 });
  const eucalipto = (x, z, h, grueso = 0.35) => { const g = new THREE.Group();
    const t = new THREE.Mesh(new THREE.CylinderGeometry(grueso * 0.6, grueso, h * 0.55, 9), tronco); t.position.y = h * 0.27; t.castShadow = true; g.add(t);
    for (let k = 0; k < 4; k++) { const ra = new THREE.Mesh(new THREE.CylinderGeometry(grueso * 0.2, grueso * 0.35, h * 0.45, 6), tronco); const a = k * 1.6 + az();
      ra.position.set(Math.cos(a) * h * 0.12, h * 0.6, Math.sin(a) * h * 0.12); ra.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6); g.add(ra);
      for (let j = 0; j < 3; j++) { const c = new THREE.Mesh(new THREE.IcosahedronGeometry(h * 0.16 + az() * h * 0.06, 1), j % 2 ? hoja : hoja2); c.position.set(Math.cos(a) * h * 0.25 + (az() - 0.5) * 2, h * 0.82 + (az() - 0.5) * 1.5, Math.sin(a) * h * 0.25 + (az() - 0.5) * 2); c.scale.y = 0.6; c.castShadow = true; g.add(c); } }
    g.position.set(x, 0, z); sc.add(g); return g; };
  const arbol = eucalipto(0, -2, 11, 0.75);
  for (let i = 0; i < 40; i++) { const x = (az() - 0.5) * 150, z = -6 - az() * 60; if (Math.abs(x) < 6 && z > -12) continue; eucalipto(x, z, 6 + az() * 7); }
  for (let i = 0; i < 12; i++) { const x = (az() - 0.5) * 80, z = 8 + az() * 40; eucalipto(x, z, 5 + az() * 5); }
  for (let i = 0; i < 80; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.25 + az() * 0.4, 0), M.mat(0x7a6a3a, { flatShading: true })); m.position.set((az() - 0.5) * 80, 0.12, (az() - 0.5) * 60); m.scale.y = 0.6; sc.add(m); }
  // letras talladas en el tronco (lado +Z)
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 })); pl.position.set(0, 1.55, -2 + 0.69); sc.add(pl);
  const tallar = k => { const g = cv.getContext('2d'); g.clearRect(0, 0, 256, 256); g.font = 'bold 120px serif'; g.textAlign = 'center';
    const n = Math.ceil(letras.length * Math.min(1, Math.max(0, k))); const s = letras.slice(0, n);
    g.fillStyle = 'rgba(120,70,40,0.95)'; g.fillText(s, 128, 170); g.fillStyle = 'rgba(60,30,15,0.6)'; g.fillText(s, 124, 166); tx.needsUpdate = true; };
  tallar(0);
  // fogata apagada / campamento: cerco de palos y restos
  for (let i = 0; i < 10; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.4, 5), M.mat(0x5a4330)); p.position.set(4 + i * 0.6, 0.7, 2); sc.add(p); }
  M.caja(sc, 6, 0.08, 0.08, 6.7, 1.1, 2, M.mat(0x5a4330));
  for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.8, 5), M.mat(0x2a2018)); p.position.set(-3 + Math.cos(i) * 0.3, 0.05, 3 + Math.sin(i) * 0.3); p.rotation.z = Math.PI / 2; p.rotation.y = i; sc.add(p); }
  return { arbol, tallar, eucalipto };
}
/** Montoncito de tierra removida (donde se enterró algo). */
export function montonTierra(sc, x, z, r = 0.8) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.mat(0x7a4a2a, { roughness: 1 })); m.scale.y = 0.35; m.position.set(x, 0, z); m.receiveShadow = true; sc.add(m); return m;
}
/** Pintura hecha a mano estilo maestro holandés (fondo oscuro, figuras con luz) o una imagen (url relativa a la página). */
export function texturaCuadro(url = null, { estado = 'nuevo' } = {}) {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 400; const g = cv.getContext('2d');
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const pintar = est => {
    g.fillStyle = '#2a1e14'; g.fillRect(0, 0, 512, 400);
    if (est === 'blanco') { g.fillStyle = '#d8ccb0'; g.fillRect(0, 0, 512, 400); }
    else if (est === 'raspado') { g.fillStyle = '#8a7a60'; g.fillRect(0, 0, 512, 400); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(40,28,18,${Math.random() * 0.4})`; g.fillRect(Math.random() * 512, Math.random() * 400, 30 + Math.random() * 60, 4 + Math.random() * 8); } }
    else { const gr = g.createRadialGradient(250, 180, 10, 250, 180, 300); gr.addColorStop(0, '#9a7448'); gr.addColorStop(1, '#1a120c'); g.fillStyle = gr; g.fillRect(0, 0, 512, 400);
      g.fillStyle = '#e8e0cc'; g.fillRect(90, 250, 330, 90);
      const fig = (x, y, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y + 70, 48, 80, 0, 0, 7); g.fill(); g.fillStyle = '#d9b48c'; g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill(); };
      fig(130, 150, '#5a6a3a'); fig(256, 130, '#2f4f8a'); fig(380, 150, '#a8803a'); g.fillStyle = '#c89a5a'; g.beginPath(); g.arc(256, 270, 16, 0, 7); g.fill(); }
    if (est === 'viejo' || est === 'nuevo') { g.strokeStyle = est === 'viejo' ? 'rgba(10,6,2,0.55)' : 'rgba(0,0,0,0)'; g.lineWidth = 1;
      for (let i = 0; i < 260; i++) { let x = Math.random() * 512, y = Math.random() * 400; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (Math.random() - 0.5) * 30; y += (Math.random() - 0.5) * 30; g.lineTo(x, y); } g.stroke(); } }
    tx.needsUpdate = true; };
  let img = null; if (url) { img = new Image(); img.onload = () => { g.drawImage(img, 0, 0, 512, 400); tx.needsUpdate = true; }; img.src = url; } else pintar(estado);
  return { tx, pintar, imagen: () => img && img.complete && (g.drawImage(img, 0, 0, 512, 400), tx.needsUpdate = true) };
}
/** Cuadro con marco dorado colgado o sobre caballete. tex = THREE.Texture. Devuelve el grupo (cara hacia +Z). */
export function cuadroMarco(sc, tex, ancho = 1.2, alto = 0.95, { marco = true } = {}) {
  const g = new THREE.Group(); const lien = new THREE.Mesh(new THREE.PlaneGeometry(ancho, alto), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75 })); lien.position.z = 0.02; g.add(lien);
  if (marco) { const oro = M.mat(0xb08a3a, { metalness: 0.7, roughness: 0.35 }); const e = 0.09;
    for (const [w, h, x, y] of [[ancho + 2 * e, e, 0, alto / 2 + e / 2], [ancho + 2 * e, e, 0, -alto / 2 - e / 2], [e, alto, -ancho / 2 - e / 2, 0], [e, alto, ancho / 2 + e / 2, 0]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.07), oro); b.position.set(x, y, 0.02); b.castShadow = true; g.add(b); } }
  else { const b = new THREE.Mesh(new THREE.BoxGeometry(ancho, alto, 0.03), M.mat(0x8a7350)); b.position.z = -0.0; g.add(b); }
  sc.add(g); return g;
}
/** Taller de pintor de los años 30–40: piso de madera, ventana con luz, mesa con frascos de pigmento, caballete en (0, 0, -0.6) con el cuadro
 *  mirando a +Z (pintor parado en z≈0.1 mirando a -Z), horno en (2.4, 0, -1.4) con puerta que brilla (ta.horno(k)), rodillo en la mesa. */
export function tallerPintor(sc, tex) {
  sc.background = new THREE.Color(0x0c0907); sc.add(new THREE.HemisphereLight(0xffe8c8, 0x2a2018, 0.55));
  const pared = M.matTex(M.TEX.concreto(), [3, 1.5], 0x8a7c66), piso = M.matTex(M.TEX.ladrillo(), [8, 6], 0x6b4a2e);
  M.caja(sc, 9, 0.1, 8, 0, -0.05, 0, piso); M.caja(sc, 9, 3.4, 0.1, 0, 1.7, -2.5, pared); M.caja(sc, 0.1, 3.4, 8, -3.5, 1.7, 0, pared); M.caja(sc, 0.1, 3.4, 8, 3.6, 1.7, 0, pared);
  M.caja(sc, 0.05, 1.7, 1.4, -3.44, 1.9, -0.6, emis(0xdfe8ff, 0.9), false);
  for (const y of [1.3, 1.9, 2.5]) M.caja(sc, 0.06, 0.06, 1.5, -3.4, y, -0.6, M.mat(0x3a2a1a), false);
  const v = new THREE.SpotLight(0xfff2dc, 70, 12, 0.7, 0.6, 1.2); v.position.set(-3.3, 2.4, -0.6); const tv = new THREE.Object3D(); tv.position.set(0, 0.8, -0.4); sc.add(tv); v.target = tv; v.castShadow = true; sc.add(v);
  const madera = M.mat(0x4a3424, { roughness: 0.7 });
  // caballete
  const cab = new THREE.Group(); cab.position.set(0, 0, -0.6); sc.add(cab);
  for (const x of [-0.45, 0.45]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.1, 0.06), madera); p.position.set(x, 1.0, 0); p.rotation.z = x > 0 ? -0.08 : 0.08; cab.add(p); }
  const pt = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.0, 0.06), madera); pt.position.set(0, 0.95, -0.45); pt.rotation.x = -0.25; cab.add(pt);
  const rep = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.05, 0.12), madera); rep.position.set(0, 0.85, 0.05); cab.add(rep);
  const cuadro = cuadroMarco(sc, tex, 1.1, 0.86, { marco: false }); cuadro.position.set(0, 1.32, -0.55); cuadro.rotation.x = -0.08;
  // mesa con frascos y rodillo
  M.caja(sc, 1.8, 0.05, 0.8, -1.9, 0.8, -1.6, madera); for (const [x, z] of [[-2.7, -1.9], [-1.1, -1.9], [-2.7, -1.3], [-1.1, -1.3]]) M.caja(sc, 0.05, 0.8, 0.05, x, 0.4, z, madera);
  const cols = [0x1f3c8a, 0xd8b030, 0x8a2a1a, 0xe8e0cc, 0x2a1a10, 0x4a6a3a];
  for (let i = 0; i < 9; i++) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.14 + (i % 3) * 0.05, 10), new THREE.MeshStandardMaterial({ color: cols[i % 6], roughness: 0.2, transparent: true, opacity: 0.9 })); f.position.set(-2.6 + i * 0.16, 0.9, -1.75 + (i % 2) * 0.15); sc.add(f); }
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.9, 16), M.mat(0x7a6a52)); rod.rotation.z = Math.PI / 2; rod.position.set(-1.7, 0.95, -1.35); sc.add(rod);
  const paleta = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 16), madera); paleta.position.set(-1.3, 0.84, -1.45); sc.add(paleta);
  // horno
  M.caja(sc, 1.2, 1.3, 0.9, 2.4, 0.65, -1.6, M.mat(0x2a2a2c, { metalness: 0.6, roughness: 0.4 }));
  const puerta = M.caja(sc, 0.9, 0.7, 0.04, 2.4, 0.75, -1.13, new THREE.MeshStandardMaterial({ color: 0x1a0a04, emissive: 0xff6a1a, emissiveIntensity: 0.0 }), false);
  const brasa = new THREE.PointLight(0xff7a2a, 0, 4, 1.4); brasa.position.set(2.4, 0.8, -0.9); sc.add(brasa);
  M.caja(sc, 0.15, 0.6, 0.15, 2.7, 1.6, -1.8, M.mat(0x2a2a2c)); 
  const foco = new THREE.PointLight(0xffd9a0, 4, 6, 1.5); foco.position.set(0.6, 2.8, 0.6); sc.add(foco);
  M.caja(sc, 0.25, 0.08, 0.25, 0.6, 3.0, 0.6, emis(0xfff0c8, 2), false);
  return { cuadro, rodillo: rod, horno(k) { puerta.material.emissiveIntensity = 1.2 * k; brasa.intensity = 6 * k; } };
}
/** Sala de museo: pared oscura con un cuadro iluminado por un foco (cuadro en (0, 1.6, -2.4) mirando a +Z), piso de madera y banca. */
export function salaMuseo(sc, tex, { ancho = 1.6, alto = 1.25 } = {}) {
  sc.background = new THREE.Color(0x0a0a0c); sc.add(new THREE.HemisphereLight(0xfff0e0, 0x201812, 0.35));
  M.caja(sc, 14, 0.1, 10, 0, -0.05, 0, M.matTex(M.TEX.ladrillo(), [10, 8], 0x6a4a30)); M.caja(sc, 14, 4.2, 0.1, 0, 2.1, -2.5, M.mat(0x5a1e22, { roughness: 0.95 }));
  M.caja(sc, 0.1, 4.2, 10, -5, 2.1, 0, M.mat(0x5a1e22, { roughness: 0.95 }));
  const c = cuadroMarco(sc, tex, ancho, alto); c.position.set(0, 1.65, -2.42);
  const f = new THREE.SpotLight(0xfff0d8, 90, 8, 0.45, 0.5, 1.3); f.position.set(0, 3.6, -0.8); const tg = new THREE.Object3D(); tg.position.set(0, 1.6, -2.4); sc.add(tg); f.target = tg; f.castShadow = true; sc.add(f);
  for (const x of [-3.2, 3.2]) { const c2 = cuadroMarco(sc, texturaCuadro(null, { estado: 'viejo' }).tx, 0.9, 1.1); c2.position.set(x, 1.7, -2.42); }
  M.caja(sc, 2.0, 0.08, 0.5, 0, 0.45, 1.4, M.mat(0x2a1a10)); for (const x of [-0.8, 0.8]) M.caja(sc, 0.08, 0.45, 0.4, x, 0.22, 1.4, M.mat(0x2a1a10));
  return { cuadro: c };
}

// ======================= 20-nov: lancha de pescador, isla tropical, cabaña de troncos, tortuga marina =======================
/** Lancha de pescador de fibra (7 m, blanca) con hielera grande. Frente hacia +X. Pon a la gente con lancha.add(p) (piso en y=0.16).
 *  Para que flote: flotarEnMar(mar, lancha, x, z, t). */
export function lanchaPescador(sc, { hielera = true } = {}) {
  const g = bote(sc, 0xdcd8cc);
  if (hielera) { const h = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.75, 0.9), M.mat(0xf2f2ee, { roughness: 0.5 })); h.position.set(-1.3, 0.5, 0); h.castShadow = true; g.add(h); }
  return g;
}
/** Hace flotar un grupo sobre marNoche() siguiendo las olas (inclina según la pendiente). */
export function flotarEnMar(mar, g, x, z, t, fuerza = 1, hundir = 0.36) {
  const h = mar.alto(x, z, t), hx = mar.alto(x + 2, z, t) - mar.alto(x - 2, z, t), hz = mar.alto(x, z + 0.8, t) - mar.alto(x, z - 0.8, t);
  g.position.set(x, h * 0.85 - hundir, z); g.rotation.z = Math.atan2(hx, 4) * fuerza; g.rotation.x = -Math.atan2(hz, 1.6) * fuerza * 0.6;
}
/** Isla tropical de arena blanca con palmeras (atolón), centro en (0,0,-48), radio ~40. Úsala con marNoche({tormenta:false}) en colores de día. */
export function islaTropical(sc, { semilla = 3, palmeras = 26 } = {}) {
  const arena = M.mat(0xe9dcb4, { roughness: 1 });
  const isla = new THREE.Mesh(new THREE.CylinderGeometry(40, 46, 2, 48), arena); isla.position.set(0, -0.6, -48); isla.receiveShadow = true; sc.add(isla);
  const az = _azar(semilla), tronco = M.mat(0x7a5e40, { roughness: 1 }), hoja = M.mat(0x2f7a2a, { roughness: 0.9, side: THREE.DoubleSide });
  for (let i = 0; i < palmeras; i++) { const g = new THREE.Group(), h = 6 + az() * 5;
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.25, h, 7), tronco); t.position.y = h / 2; t.rotation.z = (az() - 0.5) * 0.3; t.castShadow = true; g.add(t);
    for (let k = 0; k < 7; k++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.7), hoja); f.position.set(Math.cos(k) * 1.4, h - 0.2, Math.sin(k) * 1.4); f.rotation.set(-0.5, -k, 0.4); f.castShadow = true; g.add(f); }
    g.position.set((az() - 0.5) * 60, 0.4, -14 - az() * 40); sc.add(g); }
  return isla;
}
/** Cabaña de troncos (Siberia, pueblo de 1900) con banca adelante. Pared de troncos en z=-2.2 (mira a +Z), banca en (-0.6, 1.35). */
export function cabanaTroncos(sc) {
  const tr = M.mat(0x6a4a32, { roughness: 1 });
  for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 6, 10), tr); l.rotation.z = Math.PI / 2; l.position.set(0, 0.16 + i * 0.3, -2.2); l.castShadow = true; l.receiveShadow = true; sc.add(l); }
  M.caja(sc, 1.0, 1.2, 0.05, 1.4, 1.5, -1.95, M.mat(0x1c1c22), false);
  const techo = new THREE.Mesh(new THREE.ConeGeometry(4.6, 1.8, 4), M.mat(0x3a2a20)); techo.rotation.y = Math.PI / 4; techo.scale.z = 0.7; techo.position.set(0, 3.6, -3.6); sc.add(techo);
  M.caja(sc, 6, 2.8, 3, 0, 1.4, -3.6, tr);
  M.caja(sc, 1.8, 0.08, 0.45, -0.6, 0.5, 1.35, M.mat(0x7a5a3e)); for (const x of [-1.3, 0.1]) M.caja(sc, 0.08, 0.5, 0.4, x, 0.25, 1.35, M.mat(0x7a5a3e));
}
/** Tortuga marina sencilla (caparazón, cabeza y aletas). Cabeza hacia +X. */
export function tortugaMarina(sc) {
  const g = new THREE.Group(), cv = M.mat(0x4a5a2c, { roughness: 0.7 }), pi = M.mat(0x7a7a52, { roughness: 0.8 });
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.45, 20, 12), cv); cap.scale.set(1.2, 0.35, 0.9); g.add(cap);
  const cab = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), pi); cab.position.set(0.6, 0, 0); g.add(cab);
  for (const [x, z, r] of [[0.25, 0.42, 0.5], [0.25, -0.42, -0.5], [-0.35, 0.3, 0.3], [-0.35, -0.3, -0.3]]) { const a = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.04, 0.16), pi); a.position.set(x, -0.02, z); a.rotation.y = r; g.add(a); }
  sc.add(g); return g;
}

// ======================= 21-nov: crucero de guerra 1945, náufragos con chaleco, mar de día, banco de arena con torre de piedras y humo,
// galeón, espacio (estrellas, Tierra, Luna), nave Apolo (módulo de mando + servicio + lunar), cabina de cápsula, avión de 4 hélices (Lancastrian),
// glaciar de los Andes, motor de avión viejo =======================
/** Colores de día para marNoche() (llamar justo después): cielo celeste, agua azul, sol fuerte. */
export function marDia(sc, mar, { sol = 2.2 } = {}) {
  M.cielo(sc, '#5d8fc4', '#cfe0ec'); sc.fog = new THREE.FogExp2(0xbcd2e2, 0.006);
  mar.agua.material.color.setHex(0x1d5a7a); mar.agua.material.roughness = 0.35;
  const s = new THREE.DirectionalLight(0xfff4e0, sol); s.position.set(30, 60, 20); sc.add(s);
  sc.add(new THREE.HemisphereLight(0xdfefff, 0x2a4a5a, 1.0)); return s;
}
/** Crucero pesado de la Segunda Guerra (gris, 2 chimeneas, torres de cañones). Proa hacia +X, largo ~60 m.
 *  cr.fuego(k) enciende el incendio del costado; cr.mover(t) mueve llamas y humo. Inclínalo/húndelo con cr.g. */
export function crucero(sc) {
  const g = new THREE.Group(), gr = M.mat(0x6c7277, { roughness: 0.7, metalness: 0.2 }), gr2 = M.mat(0x585e63, { roughness: 0.7 }), os = M.mat(0x2b2f33, { roughness: 0.8 });
  const add = (w, h, d, x, y, z, mm) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm); b.position.set(x, y, z); b.castShadow = true; g.add(b); return b; };
  add(50, 5, 6.4, -3, 0, 0, gr); add(50, 1.2, 6.4, -3, -2.6, 0, os);
  const proa = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 3.2, 12, 4, 1), gr); proa.rotation.z = -Math.PI / 2; proa.rotation.x = Math.PI / 4; proa.scale.set(1, 1, 0.42 / 0.42); proa.position.set(28, 0, 0); g.add(proa);
  const popa = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 5, 16, 1, false, 0, Math.PI), gr); popa.rotation.x = Math.PI / 2; popa.rotation.z = Math.PI / 2; popa.position.set(-28, 0, 0); popa.scale.set(1, 1, 0.99); g.add(popa);
  add(62, 0.3, 6.5, 0, 2.6, 0, gr2);
  add(10, 4, 4.4, 8, 4.7, 0, gr); add(6, 3, 3.6, 8.6, 8.2, 0, gr); add(3, 2, 3, 9, 10.7, 0, gr2); add(6.2, 0.6, 1, 9.2, 8.6, 1.9, os);
  add(8, 3.4, 4, -6, 4.4, 0, gr); add(4, 2.2, 3, -6.5, 7.2, 0, gr);
  for (const x of [1, -3]) { const ch = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 7, 16), gr); ch.position.set(x, 7, 0); ch.rotation.z = 0.08; g.add(ch); const tp = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.5, 16), os); tp.position.set(x + 0.28, 10.4, 0); g.add(tp); }
  const mastil = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 12, 8), os); mastil.position.set(7, 15, 0); g.add(mastil); add(0.2, 0.2, 5, 7, 18, 0, os);
  for (const [x, s] of [[19, 1], [14, 1], [-15, -1]]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(2, 2.2, 1.6, 18), gr); t.position.set(x, 3.6, 0); g.add(t);
    for (const z of [-0.6, 0, 0.6]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 7, 8), os); c.rotation.z = Math.PI / 2; c.position.set(x + s * 4.5, 3.8, z); g.add(c); } }
  for (let i = 0; i < 14; i++) for (const s of [1, -1]) add(0.5, 0.4, 0.05, -20 + i * 3, 1.2, s * 3.22, emis(0xffd59a, 0.25));
  const llamas = [], humo = [];
  for (let i = 0; i < 14; i++) { const b = brilloSprite(i % 3 ? '#ff7a20' : '#ffd060', 4 + (i % 4), 0.9); b.userData.o = [14 + (i % 5) * 1.6, 1 + (i % 4) * 1.1, 3.6]; g.add(b); llamas.push(b); }
  const c = document.createElement('canvas'); c.width = c.height = 128; const gx = c.getContext('2d'); const grd = gx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(40,36,34,0.9)'); grd.addColorStop(1, 'rgba(40,36,34,0)'); gx.fillStyle = grd; gx.fillRect(0, 0, 128, 128); const tx = new THREE.CanvasTexture(c);
  for (let i = 0; i < 26; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, opacity: 0, depthWrite: false })); sp.userData.f = i / 26; g.add(sp); humo.push(sp); }
  const luz = new THREE.PointLight(0xff8a30, 0, 90, 1.4); luz.position.set(16, 4, 6); g.add(luz);
  g.traverse(o => { if (o.isMesh) o.receiveShadow = true; }); sc.add(g);
  let kf = 0;
  return { g, fuego(k) { kf = k; }, mover(t) {
    llamas.forEach((b, i) => { const [x, y, z] = b.userData.o; b.position.set(x + Math.sin(t * 5 + i) * 0.3, y + kf * (1 + Math.abs(Math.sin(t * 7 + i * 2))), z); b.material.opacity = 0.9 * kf; b.visible = kf > 0.01; });
    humo.forEach((sp, i) => { const f = (sp.userData.f + t * 0.12) % 1; sp.position.set(16 - f * 14, 4 + f * 22, 3 + f * 3); sp.scale.setScalar(4 + f * 16); sp.material.opacity = 0.75 * kf * (1 - f); });
    luz.intensity = kf * (900 + 300 * Math.sin(t * 17)); } };
}
/** Persona flotando en el mar con chaleco salvavidas de corcho (kapok). Devuelve la persona; muévela con flotar(mar, p, x, z, t). */
export async function naufrago(sc, quien, anim = 'm_idle_nervous_01.max.fbx', giro = 0, color = 0xa8945e) {
  const p = await persona(sc, quien, anim, 0, 0, giro);
  const ch = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.11, 10, 20), M.mat(color, { roughness: 0.9 })); ch.rotation.x = Math.PI / 2; ch.scale.set(1.15, 0.85, 1.6); ch.position.y = 1.22; p.add(ch);
  const ch2 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.3, 0.26), M.mat(color, { roughness: 0.9 })); ch2.position.y = 1.32; p.add(ch2);
  return p;
}
/** Hace flotar a un náufrago: la superficie del mar le queda a la altura del pecho (hundir ~1.15). */
export function flotar(mar, p, x, z, t, hundir = 1.12) { p.position.set(x, mar.alto(x, z, t) - hundir, z); p.rotation.z = Math.sin(t * 1.3 + x) * 0.06; }
/** Columna de humo (señales, incendios). h.mover(t); h.g se puede mover. color oscuro o claro. */
export function columnaHumo(sc, { n = 30, alto = 14, ancho = 3, color = '200,200,195', op = 0.6 } = {}) {
  const g = new THREE.Group(); sc.add(g);
  const [r, gg, bb] = color.split(',').map(Number), col = new THREE.Color(r / 255, gg / 255, bb / 255);
  const geo = new THREE.IcosahedronGeometry(1, 2);
  const ps = []; for (let i = 0; i < n; i++) { const sp = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: col, transparent: true, opacity: 0, depthWrite: false })); sp.userData.f = i / n; g.add(sp); ps.push(sp); }
  return { g, mover(t, k = 1) { ps.forEach((sp, i) => { const f = (sp.userData.f + t * 0.1) % 1; sp.position.set(Math.sin(i * 2.1) * 0.3 + f * ancho * 0.6, f * alto, Math.cos(i * 1.7) * 0.3);
    sp.scale.setScalar(0.4 + f * ancho * 0.8); sp.material.opacity = op * 0.55 * k * Math.min(1, f * 6) * (1 - f); }); } };
}
/** Banco de arena casi a ras del mar (sin árboles), centro en (0,0,0), ~30 x 12 m. Con restos de madera, caparazones y piedras. */
export function bancoArena(sc, { semilla = 4 } = {}) {
  const az = _azar(semilla), arena = M.matTex(M.TEX.arena(), [6, 3], 0xf0e2bc);
  const b = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 16), arena); b.scale.set(16, 0.9, 6); b.position.y = -0.45; b.receiveShadow = true; sc.add(b);
  const madera = M.mat(0x6b5038, { roughness: 1 });
  for (let i = 0; i < 9; i++) { const t = new THREE.Mesh(new THREE.BoxGeometry(1.5 + az() * 2.5, 0.12, 0.25), madera); t.position.set(-10 + az() * 20, 0.42, -3 + az() * 6); t.rotation.y = az() * 3; t.castShadow = true; sc.add(t); }
  const roca = M.matTex(M.TEX.roca(), [1, 1], 0xb8b0a0);
  for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2 + az() * 0.3), roca); r.position.set(-12 + az() * 24, 0.4, -4 + az() * 8); r.castShadow = true; sc.add(r); }
  return b;
}
/** Caparazón de tortuga boca arriba (sirve de depósito de agua). */
export function caparazon(sc, x, z, y = 0.42, r = 0.45) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.mat(0x5a4a2a, { roughness: 0.6, side: THREE.DoubleSide }));
  m.scale.set(1.2, 0.5, 1); m.position.set(x, y + r * 0.5, z); m.castShadow = true; sc.add(m);
  const agua = new THREE.Mesh(new THREE.CircleGeometry(r * 0.95, 20), M.mat(0x6a9ab0, { roughness: 0.1, metalness: 0.3 })); agua.rotation.x = -Math.PI / 2; agua.scale.set(1.2, 1, 1); agua.position.set(x, y + r * 0.35, z); sc.add(agua);
  return { m, agua, nivel(k) { agua.position.y = y + r * (0.05 + 0.4 * k); agua.visible = k > 0.02; } };
}
/** Torre de piedras y corales (refugio de náufragos), alto ~2.6 m, en (x, z). */
export function torrePiedras(sc, x = 0, z = 0, { alto = 2.6, semilla = 9 } = {}) {
  const az = _azar(semilla), m1 = M.matTex(M.TEX.roca(), [1, 1], 0xcfc6b0), m2 = M.matTex(M.TEX.roca(), [1, 1], 0xe0d6c4);
  for (let y = 0; y < alto; y += 0.32) { const r = 1.3 - y * 0.25, n = Math.max(5, Math.round(r * 9));
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + y; if (y > 0.6 && Math.abs(Math.sin(a * 0.5 - 0.9)) < 0.15) continue;
      const p = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2 + az() * 0.12), az() > 0.5 ? m1 : m2); p.position.set(x + Math.cos(a) * r, 0.45 + y, z + Math.sin(a) * r); p.rotation.set(az() * 3, az() * 3, 0); p.castShadow = true; p.receiveShadow = true; sc.add(p); } }
}
/** Galeón español del siglo XVI (casco de madera, 3 mástiles con velas). Proa hacia +X, largo ~30 m. */
export function galeon(sc) {
  const g = new THREE.Group(), ma = M.mat(0x5a3a22, { roughness: 0.9 }), ma2 = M.mat(0x3a2414, { roughness: 0.9 }), vela = M.mat(0xe8dfc8, { roughness: 1, side: THREE.DoubleSide });
  const add = (w, h, d, x, y, z, mm) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm); b.position.set(x, y, z); b.castShadow = true; g.add(b); return b; };
  add(22, 4, 7, 0, 1, 0, ma); add(22, 1, 7.2, 0, -0.8, 0, ma2); add(7, 4, 7, -9, 4.5, 0, ma); add(4, 2.5, 6, 9, 3.6, 0, ma);
  const proa = new THREE.Mesh(new THREE.ConeGeometry(3.6, 7, 4), ma); proa.rotation.z = -Math.PI / 2; proa.rotation.x = Math.PI / 4; proa.position.set(14, 1.4, 0); g.add(proa);
  for (const [x, h, w] of [[6, 18, 9], [-1, 21, 11], [-8, 15, 7]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, h, 8), ma2); m.position.set(x, 2 + h / 2, 0); g.add(m);
    for (const [y, k] of [[0.45, 1], [0.78, 0.7]]) { const v = new THREE.Mesh(new THREE.PlaneGeometry(w * k * 0.75, h * 0.28, 6, 4), vela); const pa = v.geometry.attributes.position; for (let i = 0; i < pa.count; i++) pa.setZ(i, Math.cos(pa.getX(i) / (w * k * 0.4)) * 0.8);
      v.rotation.y = Math.PI / 2; v.position.set(x + 0.4, 2 + h * y, 0); g.add(v); } }
  sc.add(g); return g;
}
/** Fondo de espacio: estrellas + Tierra + Luna. Devuelve {tierra, luna}. Tierra con océanos, nubes y lado de noche (luz del sol desde +X). */
export function espacio(sc, { tierra = [0, 0, -400], rT = 60, luna = null, rL = 16 } = {}) {
  sc.background = new THREE.Color(0x000000);
  const n = 3000, p = new Float32Array(n * 3), az = _azar(3);
  for (let i = 0; i < n; i++) { const u = az() * 2 - 1, a = az() * 6.283, r = 900; p.set([Math.sqrt(1 - u * u) * Math.cos(a) * r, u * r, Math.sqrt(1 - u * u) * Math.sin(a) * r], i * 3); }
  const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(p, 3));
  sc.add(new THREE.Points(gg, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, fog: false })));
  const sol = new THREE.DirectionalLight(0xfff6e8, 3.2); sol.position.set(300, 80, 120); sc.add(sol); sc.add(new THREE.AmbientLight(0x404a58, 0.6));
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d');
  g.fillStyle = '#1b4a8a'; g.fillRect(0, 0, 1024, 512); const a2 = _azar(8);
  for (let i = 0; i < 26; i++) { g.fillStyle = ['#5a7a3a', '#8a7a4a', '#4a6a34'][i % 3]; g.beginPath(); const cx = a2() * 1024, cy = 90 + a2() * 330; for (let k = 0; k < 12; k++) { const an = k / 12 * 6.283, rr = 30 + a2() * 70; g.lineTo(cx + Math.cos(an) * rr * 1.4, cy + Math.sin(an) * rr); } g.fill(); }
  g.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 160; i++) { g.beginPath(); g.ellipse(a2() * 1024, a2() * 512, 10 + a2() * 60, 4 + a2() * 10, a2() * 0.6, 0, 6.283); g.fill(); }
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 1024, 30); g.fillRect(0, 482, 1024, 30);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  const T = new THREE.Mesh(new THREE.SphereGeometry(rT, 64, 40), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.7 })); T.position.set(...tierra); sc.add(T);
  const at = new THREE.Mesh(new THREE.SphereGeometry(rT * 1.025, 64, 40), new THREE.MeshBasicMaterial({ color: 0x6fb0ff, transparent: true, opacity: 0.18, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false })); at.position.copy(T.position); sc.add(at);
  let L = null;
  if (luna) { const cl = document.createElement('canvas'); cl.width = 512; cl.height = 256; const gl = cl.getContext('2d'); gl.fillStyle = '#9a968e'; gl.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 220; i++) { gl.fillStyle = `rgba(${a2() > 0.5 ? '60,58,55' : '190,186,178'},${0.2 + a2() * 0.3})`; gl.beginPath(); gl.arc(a2() * 512, a2() * 256, 2 + a2() * 18, 0, 6.283); gl.fill(); }
    const tl = new THREE.CanvasTexture(cl); tl.colorSpace = THREE.SRGBColorSpace; L = new THREE.Mesh(new THREE.SphereGeometry(rL, 48, 32), new THREE.MeshStandardMaterial({ map: tl, roughness: 1 })); L.position.set(...luna); sc.add(L); }
  return { tierra: T, luna: L, sol };
}
/** Nave Apolo: módulo de mando (cono), módulo de servicio (cilindro con motor) y módulo lunar acoplado en la punta. Eje hacia +X (punta del cono +X).
 *  nave.explotar(k): 0..1 arranca un panel del módulo de servicio con chispas y una nube de gas que se escapa; nave.mover(t). */
export function naveApolo(sc, { lunar = true } = {}) {
  const g = new THREE.Group(), pl = M.mat(0xe4e4e0, { roughness: 0.35, metalness: 0.35 }), bl = M.mat(0xf2f2ee, { roughness: 0.55, metalness: 0.1 }), os = M.mat(0x2a2a2a, { roughness: 0.6 });
  const cm = new THREE.Mesh(new THREE.ConeGeometry(1.95, 3.4, 40), pl); cm.rotation.z = -Math.PI / 2; cm.position.x = 1.7; g.add(cm);
  for (const z of [0.9, -0.9]) { const v = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.25, 0.05), M.mat(0x0a1018, { metalness: 0.9, roughness: 0.1 })); v.position.set(1.2, 0.55, z * 1.0); v.lookAt(new THREE.Vector3(5, 3, z * 4)); g.add(v); }
  const sm = new THREE.Mesh(new THREE.CylinderGeometry(1.95, 1.95, 7.4, 40), bl); sm.rotation.z = Math.PI / 2; sm.position.x = -3.7; g.add(sm);
  for (let i = 0; i < 6; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.04, 0.06), M.mat(0xb8b8b4)); const a = i / 6 * Math.PI * 2; f.position.set(-3.7, Math.cos(a) * 1.96, Math.sin(a) * 1.96); f.rotation.x = a; g.add(f); }
  const tob = new THREE.Mesh(new THREE.ConeGeometry(1.25, 3.4, 30, 1, true), M.mat(0x3a3a3a, { side: THREE.DoubleSide, metalness: 0.6, roughness: 0.4 })); tob.rotation.z = -Math.PI / 2; tob.position.x = -8.9; g.add(tob);
  const ant = new THREE.Group(); ant.position.set(-7, -2.2, 0); g.add(ant); for (let i = 0; i < 4; i++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.06, 16), bl); d.rotation.z = Math.PI / 2; d.position.set(0, -0.6, (i - 1.5) * 0.8); ant.add(d); }
  const panel = new THREE.Mesh(new THREE.CylinderGeometry(1.98, 1.98, 3, 20, 1, true, -0.5, 1.0), bl); panel.material = bl.clone(); panel.material.side = THREE.DoubleSide; panel.rotation.z = Math.PI / 2; panel.position.x = -3.7; g.add(panel);
  const hueco = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 2.9, 20, 1, true, -0.5, 1.0), M.mat(0x1a1410, { side: THREE.DoubleSide, roughness: 1 })); hueco.rotation.z = Math.PI / 2; hueco.position.x = -3.7; g.add(hueco);
  if (lunar) { const lm = new THREE.Group(); lm.position.set(3.7, 0, 0); g.add(lm);
    const oro = M.mat(0xd8b048, { roughness: 0.4, metalness: 0.4 }), gris = M.mat(0xb8b8b2, { roughness: 0.6, metalness: 0.2 });
    const asc = new THREE.Mesh(new THREE.DodecahedronGeometry(1.6, 0), gris); asc.scale.set(0.8, 1, 1.1); asc.position.x = 0.8; lm.add(asc);
    const des = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 1.8, 8), oro); des.rotation.z = Math.PI / 2; des.position.x = 2.9; lm.add(des);
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; const pata = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 3.2, 6), oro); pata.position.set(3.6, Math.cos(a) * 2.4, Math.sin(a) * 2.4); pata.rotation.set(a, 0, Math.PI / 2 - 0.5 * Math.sign(Math.cos(a) || 1) * 0); lm.add(pata);
      const pie = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.08, 12), oro); pie.position.set(5.1, Math.cos(a) * 2.9, Math.sin(a) * 2.9); pie.rotation.z = Math.PI / 2; lm.add(pie); } }
  const c = document.createElement('canvas'); c.width = c.height = 128; const gx = c.getContext('2d'); const grd = gx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(235,240,255,0.95)'); grd.addColorStop(1, 'rgba(235,240,255,0)'); gx.fillStyle = grd; gx.fillRect(0, 0, 128, 128); const tx = new THREE.CanvasTexture(c);
  const gas = []; for (let i = 0; i < 70; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, opacity: 0, depthWrite: false, fog: false })); sp.userData.o = [Math.random(), (Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 1.6, Math.random() * 2 - 1]; sc.add(sp); gas.push(sp); }
  const chispa = brilloSprite('#ffd8a0', 6, 1); chispa.visible = false; g.add(chispa); chispa.position.set(-3.7, 2.2, 0.2);
  const luz = new THREE.PointLight(0xffc890, 0, 40, 1.4); luz.position.set(-3.7, 3, 0); g.add(luz);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); sc.add(g);
  let ke = 0, t0 = 0;
  return { g, explotar(k) { ke = k; },
    mover(t) { const v = new THREE.Vector3(-3.7, 2.1, 0); g.localToWorld(v); const up = new THREE.Vector3(0, 1, 0).applyQuaternion(g.quaternion);
      panel.visible = ke < 0.15; if (ke >= 0.15) { panel.position.set(-3.7 + 0, 2 + (ke - 0.15) * 10, 0); panel.visible = true; panel.rotation.x = (ke - 0.15) * 4; panel.material.transparent = true; panel.material.opacity = Math.max(0, 1 - (ke - 0.15) * 1.4); }
      chispa.visible = ke > 0.1 && ke < 0.4; chispa.scale.setScalar(4 + 10 * Math.max(0, 0.4 - ke)); luz.intensity = (ke > 0.1 && ke < 0.45) ? 900 * (0.45 - ke) : 0;
      gas.forEach((sp, i) => { const [f0, a, b, d] = sp.userData.o; const f = ke > 0.12 ? ((f0 + t * 0.25) % 1) : 0;
        sp.position.copy(v).addScaledVector(up, f * 14).add(new THREE.Vector3(a * f * 6 + d * f * 3, 0, b * f * 6)); sp.scale.setScalar(0.6 + f * 6); sp.material.opacity = ke > 0.12 ? 0.55 * (1 - f) * Math.min(1, (ke - 0.12) * 5) : 0; }); } };
}
/** Interior de cápsula espacial apretada (paneles grises con luces, 3 asientos). Asientos en z = -0.7, 0, 0.7 mirando a +X (al tablero en x≈1.3).
 *  ca.alarma(k) prende luces rojas; ca.temblor(t, k) sacude la cámara (devuelve un offset). ca.mover(t) parpadea los indicadores. */
export function capsula(sc) {
  sc.background = new THREE.Color(0x020203); sc.add(new THREE.HemisphereLight(0xb8c4d8, 0x101014, 0.45));
  const gris = M.mat(0x8a8c88, { roughness: 0.6 }), osc = M.mat(0x2e3034, { roughness: 0.5 });
  M.caja(sc, 4, 0.06, 3, 0, -0.03, 0, osc); M.caja(sc, 0.06, 2.6, 3, -1.4, 1.3, 0, gris); M.caja(sc, 4, 2.6, 0.06, 0, 1.3, -1.45, gris); M.caja(sc, 4, 2.6, 0.06, 0, 1.3, 1.45, gris);
  const tab = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.1, 2.8), osc); tab.position.set(1.35, 1.55, 0); tab.rotation.z = 0.35; sc.add(tab);
  const ind = [], az = _azar(12);
  for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.05, 0.07), emis([0xffffff, 0x60ff80, 0xffb040, 0xff3030][i % 4], 0.8)); const y = 1.12 + az() * 0.85, z = -1.3 + az() * 2.6;
    m.position.set(1.2 - (y - 1.1) * 0.37 + 0.02, y, z); m.rotation.z = 0.35; sc.add(m); ind.push(m); }
  for (let i = 0; i < 18; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 14), M.mat(0x111111)); r.rotation.z = Math.PI / 2 + 0.35; const y = 1.2 + (i % 3) * 0.25, z = -1.1 + Math.floor(i / 3) * 0.44; r.position.set(1.2 - (y - 1.1) * 0.37 + 0.03, y, z); sc.add(r); }
  const vent = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.3, 0.35), emis(0x112244, 0.6)); vent.position.set(0.9, 2.3, -0.9); vent.rotation.z = 0.8; sc.add(vent);
  for (const z of [-0.7, 0, 0.7]) { M.caja(sc, 0.9, 0.1, 0.55, -0.35, 0.42, z, M.mat(0x4a4f56)); M.caja(sc, 0.1, 0.9, 0.55, -0.85, 0.85, z, M.mat(0x4a4f56)); }
  const luz = new THREE.PointLight(0xfff2dc, 3, 5, 1.5); luz.position.set(0.3, 2.3, 0); sc.add(luz);
  const roja = new THREE.PointLight(0xff2010, 0, 6, 1.3); roja.position.set(0.8, 2.0, 0); sc.add(roja);
  let ka = 0;
  return { alarma(k) { ka = k; }, mover(t) { ind.forEach((m, i) => { m.material.emissiveIntensity = 0.5 + 0.5 * Math.sin(t * (2 + i % 5) + i) + (i % 4 === 3 ? ka * 2 * (Math.sin(t * 12) > 0 ? 1 : 0) : 0); });
      roja.intensity = ka * (Math.sin(t * 9) > 0 ? 9 : 1.5); luz.intensity = 3 * (1 - ka * 0.6) * (ka > 0 && Math.sin(t * 23) > 0.85 ? 0.3 : 1); },
    temblor(t, k) { return new THREE.Vector3(Math.sin(t * 47) * 0.04 * k, Math.sin(t * 61) * 0.035 * k, Math.sin(t * 53) * 0.04 * k); } };
}
/** Avión de pasajeros de 4 hélices de los años 40 (tipo Avro Lancastrian: ala media, doble deriva, plateado). Nariz +X, largo ~23 m.
 *  av.mover(t) gira las hélices y parpadea la luz. */
export function avionHelices(sc) {
  const g = new THREE.Group(), pl = M.mat(0xc8ccd0, { roughness: 0.3, metalness: 0.8 }), os = M.mat(0x1a1a1a);
  const fus = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.45, 20, 24), pl); fus.rotation.z = Math.PI / 2; fus.position.x = -1; g.add(fus);
  const nariz = new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), pl); nariz.rotation.z = -Math.PI / 2; nariz.position.x = 9; nariz.scale.set(1, 1.8, 1); g.add(nariz);
  const vid = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.4, 1.2), M.mat(0x0b1220, { metalness: 0.8, roughness: 0.1 })); vid.position.set(8.2, 0.85, 0); vid.rotation.z = -0.3; g.add(vid);
  for (let i = 0; i < 8; i++) for (const s of [1, -1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.04), emis(0xffe2a8, 0.6)); w.position.set(4 - i * 1.3, 0.25, s * 1.06); g.add(w); }
  const ala = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.28, 31), pl); ala.position.set(1.8, -0.1, 0); g.add(ala);
  const hel = [];
  for (const z of [-9.5, -4.6, 4.6, 9.5]) { const n = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.45, 3.6, 16), pl); n.rotation.z = Math.PI / 2; n.position.set(3.4, -0.1, z); g.add(n);
    const h = new THREE.Group(); h.position.set(5.3, -0.1, z); g.add(h); for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.6, 0.22), os); p.position.y = 0.8; const q = new THREE.Group(); q.rotation.x = i * 2.094; q.add(p); h.add(q); }
    const d = new THREE.Mesh(new THREE.CircleGeometry(1.6, 28), new THREE.MeshBasicMaterial({ color: 0xaaaaaa, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false })); d.rotation.y = Math.PI / 2; h.add(d); hel.push(h); }
  const est = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.15, 9), pl); est.position.set(-10, 0.3, 0); g.add(est);
  for (const z of [4.5, -4.5]) { const d = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.6, 0.15), pl); d.position.set(-10.2, 1.2, z); g.add(d); }
  const st = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), emis(0xff2020, 5)); st.position.set(1.8, -0.1, -15.6); g.add(st);
  const st2 = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), emis(0x20ff40, 5)); st2.position.set(1.8, -0.1, 15.6); g.add(st2);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); sc.add(g);
  return { g, mover(t) { hel.forEach((h, i) => { h.rotation.x = t * 50 + i; }); } };
}
/** Montañas nevadas de los Andes (picos blancos con roca) y nubes; valle/glaciar en y=0 alrededor de (0,0). an.nubes(t) mueve las nubes.
 *  dia: 'tarde' (luz cálida) | 'tormenta' (gris oscuro, nieve que cae). */
export function andesNieve(sc, { dia = 'tarde', semilla = 5 } = {}) {
  const tor = dia === 'tormenta';
  M.cielo(sc, tor ? '#3a4250' : '#6f8fb8', tor ? '#9aa4b0' : '#f2d4b0'); sc.fog = new THREE.FogExp2(tor ? 0x7d8692 : 0xd8d8e0, tor ? 0.0035 : 0.0025);
  sc.add(new THREE.HemisphereLight(0xe8f0ff, 0x4a4a50, tor ? 0.6 : 0.55));
  const s = new THREE.DirectionalLight(tor ? 0xd0d8e8 : 0xffe2c0, tor ? 1.2 : 1.5); s.position.set(-60, 80, 40); s.castShadow = true; s.shadow.mapSize.set(2048, 2048);
  Object.assign(s.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 300 }); sc.add(s);
  const az = _azar(semilla), nieve = M.mat(0xd6dce4, { roughness: 0.9, flatShading: true }), roca = M.mat(0x4a4642, { roughness: 1, flatShading: true });
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(800, 800, 80, 80), nieve); piso.rotation.x = -Math.PI / 2;
  const pa = piso.geometry.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); const d = Math.hypot(x, y); pa.setZ(i, d < 25 ? Math.sin(x * 0.3) * 0.25 + Math.cos(y * 0.25) * 0.2 : (d - 25) * 0.25 * (0.6 + 0.4 * Math.sin(x * 0.05 + y * 0.07))); }
  piso.geometry.computeVertexNormals(); piso.receiveShadow = true; sc.add(piso);
  for (let i = 0; i < 40; i++) { const a = az() * 6.283, r = 70 + az() * 220, h = 40 + az() * 110, rad = 25 + az() * 45;
    const c = new THREE.Mesh(new THREE.ConeGeometry(rad, h, 6 + Math.floor(az() * 3)), az() > 0.35 ? nieve : roca); c.position.set(Math.cos(a) * r, h / 2 - 6, Math.sin(a) * r); c.rotation.y = az() * 3; sc.add(c);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(rad * 0.45, h * 0.45, 6), nieve); cap.position.set(c.position.x, h * 0.77 - 6, c.position.z); cap.rotation.y = c.rotation.y; sc.add(cap); }
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const gx = cv.getContext('2d'); const grd = gx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, tor ? 'rgba(200,205,212,0.9)' : 'rgba(255,255,255,0.9)'); grd.addColorStop(1, 'rgba(255,255,255,0)'); gx.fillStyle = grd; gx.fillRect(0, 0, 128, 128); const tx = new THREE.CanvasTexture(cv);
  const nubes = []; for (let i = 0; i < 90; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, opacity: 0.55, depthWrite: false })); sp.userData.o = [(az() - 0.5) * 500, 20 + az() * 60, (az() - 0.5) * 500]; sp.scale.setScalar(40 + az() * 60); sc.add(sp); nubes.push(sp); }
  let copos = null;
  if (tor) { const n = 3000, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) p.set([(az() - 0.5) * 60, az() * 40, (az() - 0.5) * 60], i * 3);
    const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(p, 3)); copos = new THREE.Points(gg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.18, transparent: true, opacity: 0.8, depthWrite: false })); sc.add(copos); }
  return { piso, nubes(t, c = { x: 0, y: 0, z: 0 }) { nubes.forEach((sp, i) => { const [x, y, z] = sp.userData.o; sp.position.set(x + t * (6 + i % 5), y, z); });
      if (copos) copos.position.set(c.x + Math.sin(t) * 2, c.y - ((t * 4) % 20), c.z); } };
}
/** Motor de avión viejo semienterrado en la nieve (bloque en V con cilindros, hélice doblada). */
export function motorViejo(sc, x = 0, z = 0, giro = 0) {
  const g = new THREE.Group(), met = M.mat(0x4a4038, { roughness: 0.8, metalness: 0.6 }), oxi = M.mat(0x6a4a30, { roughness: 1, metalness: 0.3 });
  const b = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.6, 0.7), met); b.position.y = 0.3; g.add(b);
  for (const s of [1, -1]) { const v = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.4, 0.3), oxi); v.position.set(0, 0.6, s * 0.25); v.rotation.x = s * 0.5; g.add(v); for (let i = 0; i < 6; i++) { const e = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.25, 6), met); e.position.set(-0.7 + i * 0.28, 0.82, s * 0.38); g.add(e); } }
  const cubo = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.5, 14), met); cubo.rotation.z = Math.PI / 2; cubo.position.set(1.1, 0.3, 0); g.add(cubo);
  for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.3, 0.22), oxi); const q = new THREE.Group(); q.position.set(1.35, 0.3, 0); q.rotation.x = i * 2.094; p.position.y = 0.6; p.rotation.z = i === 1 ? 0.7 : 0.15; q.add(p); g.add(q); }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.position.set(x, -0.15, z); g.rotation.set(0.25, giro, 0.12); sc.add(g); return g;
}

// ======================= 22-nov: cueva inundada, avión ATR turbohélice, cabina de pilotos, carretera de campo de noche, huevo de luz =======================
/** Textura de agua oscura con ondas (para ríos subterráneos, cuevas, charcos). */
function _texOndas(base = '#0e2a2c', luz = 'rgba(160,220,210,0.10)') {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  const az = _azar(13); for (let i = 0; i < 120; i++) { g.strokeStyle = luz; g.lineWidth = 1 + az() * 2; g.beginPath(); const x = az() * 256, y = az() * 256, r = 6 + az() * 26;
    g.ellipse(x, y, r, r * 0.35, 0, 0, Math.PI * 2); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** Cueva de roca caliza inundada (tipo Tham Luang): galería a lo largo de Z (z=-40..12), ancho ~5, techo bajo con estalactitas,
 *  agua turbia que sube (cu.agua(nivel, t)) y una roca seca/lodo en la zona z∈[-30,-24] (repisa en x≈-1, y≈0.6). Oscuridad total:
 *  la luz la ponen las linternas (K.linterna) o cu.luz (luz cálida de apoyo, intensidad). */
export function cuevaInundada(sc, { semilla = 17, apoyo = 1 } = {}) {
  sc.background = new THREE.Color(0x010202); sc.fog = new THREE.FogExp2(0x060807, 0.075);
  sc.add(new THREE.HemisphereLight(0x8a9a90, 0x0c0a08, 0.12 * apoyo));
  const roca = M.matTex(M.TEX.roca(), [3, 2], 0x8a7c66), lodo = M.matTex(M.TEX.arena(), [6, 18], 0x5c4a36), az = _azar(semilla);
  M.caja(sc, 8, 0.3, 60, 0, -1.2, -14, lodo);
  for (let z = -42; z < 14; z += 1.4) for (const lado of [-1, 1]) {
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1.5 + az() * 0.7, 1), roca); r.position.set(lado * (3.0 + az() * 0.6), 0.6 + az() * 2.2, z); r.scale.set(1, 1.7, 1.2); r.receiveShadow = true; r.castShadow = true; sc.add(r);
    const t = new THREE.Mesh(new THREE.DodecahedronGeometry(1.7 + az() * 0.6, 1), roca); t.position.set(lado * (1.0 + az() * 1.2), 4.1 + az() * 0.5, z); t.receiveShadow = true; sc.add(t); }
  for (let i = 0; i < 70; i++) { const h = 0.2 + az() * 0.7, e = new THREE.Mesh(new THREE.ConeGeometry(0.05 + az() * 0.08, h, 6), roca); e.rotation.x = Math.PI; e.position.set((az() - 0.5) * 4, 3.3 - h / 2 + az() * 0.3, -40 + az() * 52); sc.add(e); }
  for (let i = 0; i < 9; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.8 + az() * 0.5, 1), lodo); r.scale.set(1.7, 0.32, 1.4); r.position.set(-1.0 + (az() - 0.5) * 2.0, -0.05, -27 + (az() - 0.5) * 4); r.receiveShadow = true; r.castShadow = true; sc.add(r); }
  const tx = _texOndas(); tx.repeat.set(3, 20);
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(8, 60), new THREE.MeshStandardMaterial({ map: tx, color: 0x7f9a8e, emissive: 0x0d2624, emissiveMap: tx, emissiveIntensity: 1.6, roughness: 0.12, metalness: 0.45, transparent: true, opacity: 0.95 }));
  agua.rotation.x = -Math.PI / 2; agua.position.set(0, -0.6, -14); agua.receiveShadow = true; sc.add(agua);
  const luz = new THREE.PointLight(0xffc890, 0, 12, 1.4); luz.position.set(0.5, 2.4, -24.5); sc.add(luz);
  const gotas = []; for (let i = 0; i < 40; i++) { const g = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 4), M.mat(0xbfd8d0, { roughness: 0.1, metalness: 0.4 })); g.userData = { x: (az() - 0.5) * 3.6, z: -38 + az() * 48, f: az() * 3 }; sc.add(g); gotas.push(g); }
  return { agua: agua, luz, poner(nivel, t) { agua.position.y = nivel; tx.offset.set(Math.sin(t * 0.3) * 0.05, -t * 0.08);
      gotas.forEach(g => { const u = g.userData, k = ((t + u.f) % 1.2) / 1.2; g.position.set(u.x, 3.2 - k * (3.2 - nivel), u.z); }); } };
}
/** Avión turbohélice regional de ala alta y dos motores (tipo ATR 42), blanco con cola azul. Nariz +X, largo ~22 m.
 *  a.userData.mover(t) gira las hélices. */
export function atr42(sc, { cola = 0x1f3f9a } = {}) {
  const g = new THREE.Group(), bl = M.mat(0xf2f2f0, { roughness: 0.35, metalness: 0.25 }), az_ = M.mat(cola, { roughness: 0.4, metalness: 0.2 }), gr = M.mat(0x2a2d33, { roughness: 0.4 });
  const vid = M.mat(0x0b0f16, { roughness: 0.05, metalness: 0.8 });
  const fus = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 15, 28), bl); fus.rotation.z = Math.PI / 2; g.add(fus);
  const nariz = new THREE.Mesh(new THREE.SphereGeometry(1.35, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2), bl); nariz.scale.set(1, 2.0, 1); nariz.rotation.z = -Math.PI / 2; nariz.position.x = 7.5; g.add(nariz);
  const colaF = new THREE.Mesh(new THREE.ConeGeometry(1.35, 6, 28), bl); colaF.rotation.z = Math.PI / 2; colaF.position.set(-10.4, 0.45, 0); colaF.scale.set(1, 1, 0.9); g.add(colaF);
  for (const z of [1, -1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.42, 0.05), vid); p.position.set(9.0, 0.55, z * 0.82); p.rotation.y = z * -0.35; g.add(p); }
  for (let i = 0; i < 14; i++) for (const z of [1.34, -1.34]) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.32, 0.03), vid); w.position.set(5.2 - i * 0.82, 0.35, z); g.add(w); }
  const ala = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.28, 24.5), bl); ala.position.set(1.2, 1.55, 0); g.add(ala);
  const deriva = new THREE.Mesh(new THREE.BoxGeometry(3.2, 4.2, 0.22), az_); deriva.position.set(-11.2, 2.9, 0); deriva.rotation.z = 0.35; g.add(deriva);
  const estab = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.14, 7.2), bl); estab.position.set(-12.2, 4.9, 0); g.add(estab);
  const franja = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.18, 2.74), az_); franja.position.set(-0.2, -0.25, 0); g.add(franja);
  const helices = [];
  for (const z of [4.1, -4.1]) { const n = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.45, 4.6, 18), bl); n.rotation.z = Math.PI / 2; n.position.set(1.6, 1.05, z); g.add(n);
    const cono_ = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.8, 16), gr); cono_.rotation.z = -Math.PI / 2; cono_.position.set(4.3, 1.05, z); g.add(cono_);
    const h = new THREE.Group(); h.position.set(4.05, 1.05, z); g.add(h); helices.push(h);
    for (let k = 0; k < 4; k++) { const pa = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.9, 0.22), gr); pa.position.y = 0.95; const piv = new THREE.Group(); piv.rotation.x = k * Math.PI / 2; piv.add(pa); h.add(piv); }
    const disco = new THREE.Mesh(new THREE.CircleGeometry(1.95, 32), new THREE.MeshBasicMaterial({ color: 0x9aa0a8, transparent: true, opacity: 0.14, depthWrite: false, side: THREE.DoubleSide })); disco.rotation.y = Math.PI / 2; h.add(disco); }
  for (const [x, z] of [[1.0, 1.2], [1.0, -1.2], [7, 0]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.25, 14), M.mat(0x111111)); r.rotation.x = Math.PI / 2; r.position.set(x, -1.55, z); g.add(r); }
  const luzRoja = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), emis(0xff2a1a, 3)); luzRoja.position.set(1.2, 1.6, 12.3); g.add(luzRoja);
  const luzVerde = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), emis(0x2aff6a, 3)); luzVerde.position.set(1.2, 1.6, -12.3); g.add(luzVerde);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.userData.mover = t => helices.forEach(h => { h.rotation.x = t * 37; });
  sc.add(g); return g;
}
/** Cabina de pilotos de avión regional (dos asientos mirando a +X, piloto en z=-0.45 y copiloto en z=+0.45, asiento en x=0).
 *  Tablero en x≈0.95 con 4 pantallas; parabrisas con niebla/cielo. ca.pantallas(t, modo): 'negro' (sin datos, rayas), 'ok' (horizonte), 'alerta'. */
export function cabinaPilotos(sc, { afuera = '#9aa3ad' } = {}) {
  sc.background = new THREE.Color(0x05060a); sc.add(new THREE.HemisphereLight(0x9aa8c0, 0x141416, 0.35));
  const gris = M.mat(0x2b2e33, { roughness: 0.7 }), asiento = M.mat(0x1d2230, { roughness: 0.8 });
  M.caja(sc, 3.2, 0.06, 2.0, 0, -0.03, 0, M.mat(0x1a1b1e)); M.caja(sc, 3.2, 0.06, 2.0, 0, 1.95, 0, gris);
  for (const s of [1, -1]) M.caja(sc, 3.2, 2.0, 0.06, 0, 0.97, s * 1.0, gris);
  M.caja(sc, 0.5, 0.75, 1.9, 1.05, 0.75, 0, M.mat(0x17191c)); M.caja(sc, 0.6, 0.12, 0.35, 0.55, 0.75, 0, M.mat(0x22252a));
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.4), new THREE.MeshBasicMaterial({ map: tx })); pan.position.set(0.79, 0.93, 0); pan.rotation.y = -Math.PI / 2; pan.rotation.x = 0; sc.add(pan);
  const brillo = new THREE.PointLight(0x9fc8ff, 1.2, 2.2, 1.5); brillo.position.set(0.6, 1.0, 0); sc.add(brillo);
  for (const z of [-0.45, 0.45]) { M.caja(sc, 0.5, 0.12, 0.5, 0.0, 0.48, z, asiento); M.caja(sc, 0.12, 0.85, 0.5, -0.28, 0.92, z, asiento);
    M.caja(sc, 0.05, 0.35, 0.05, 0.45, 0.62, z, M.mat(0x111111)); M.caja(sc, 0.06, 0.06, 0.28, 0.47, 0.8, z, M.mat(0x111111)); }
  const c2 = document.createElement('canvas'); c2.width = 4; c2.height = 128; const g2 = c2.getContext('2d'); const gr = g2.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#d7dde4'); gr.addColorStop(1, afuera); g2.fillStyle = gr; g2.fillRect(0, 0, 4, 128);
  const tc = new THREE.CanvasTexture(c2); tc.colorSpace = THREE.SRGBColorSpace;
  const vidrio = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.8), new THREE.MeshBasicMaterial({ map: tc })); vidrio.position.set(1.35, 1.5, 0); vidrio.rotation.y = -Math.PI / 2; vidrio.rotation.z = 0; sc.add(vidrio);
  M.caja(sc, 0.06, 0.06, 1.9, 1.33, 1.5, 0, M.mat(0x111214)); M.caja(sc, 0.06, 0.82, 0.06, 1.33, 1.5, 0, M.mat(0x111214));
  const dia = new THREE.DirectionalLight(0xdfe6f0, 1.4); dia.position.set(3, 2.5, 0.3); sc.add(dia);
  return { vidrio: tc, pantallas(t, modo = 'negro') {
    const g = cv.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 512, 128);
    for (let i = 0; i < 4; i++) { const x = 8 + i * 126; g.fillStyle = '#05070a'; g.fillRect(x, 8, 118, 112); g.strokeStyle = '#3a3f46'; g.lineWidth = 3; g.strokeRect(x, 8, 118, 112);
      if (modo === 'ok' && i < 2) { g.fillStyle = '#2f7fd8'; g.fillRect(x + 3, 11, 112, 52); g.fillStyle = '#8a5a2a'; g.fillRect(x + 3, 63, 112, 54); g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(x + 40, 63); g.lineTo(x + 78, 63); g.stroke(); }
      else if (i < 2) { g.strokeStyle = modo === 'alerta' ? '#ff4030' : '#c83226'; g.lineWidth = 5; g.beginPath(); g.moveTo(x + 14, 22); g.lineTo(x + 104, 106); g.moveTo(x + 104, 22); g.lineTo(x + 14, 106); g.stroke();
        if (Math.floor(t * 3) % 2) { g.fillStyle = '#ffb020'; g.font = 'bold 22px monospace'; g.fillText('ATT', x + 38, 70); } }
      else { g.fillStyle = '#1fd060'; g.font = '16px monospace'; for (let k = 0; k < 5; k++) g.fillText('--- ' + (k % 2 ? '- -' : '---'), x + 14, 32 + k * 19); } }
    tx.needsUpdate = true; } };
}
/** Carretera recta de dos carriles a lo largo de X (z≈0) en campo plano de noche (oeste de Texas, años 50): surcos de algodón,
 *  postes de teléfono con cables, cielo con nubes de tormenta. ca.relampago(k 0..1) ilumina el horizonte. */
export function carreteraCampo(sc, { semilla = 8, luna = 1 } = {}) {
  M.cielo(sc, '#04060c', '#1a2030'); sc.fog = new THREE.FogExp2(0x0b0f18, 0.018);
  const hemi = new THREE.HemisphereLight(0x5a6c94, 0x141210, 0.5 * luna); sc.add(hemi);
  const l = new THREE.DirectionalLight(0x8ea4d8, 0.9 * luna); l.position.set(-20, 30, 15); l.castShadow = true; l.shadow.mapSize.set(2048, 2048);
  Object.assign(l.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30 }); sc.add(l);
  const az = _azar(semilla);
  M.caja(sc, 300, 0.2, 300, 0, -0.1, 0, M.matTex(M.TEX.arena(), [60, 60], 0x5a4c3c));
  M.caja(sc, 300, 0.04, 7, 0, 0.02, 0, M.matTex(M.TEX.concreto(), [60, 2], 0x34343a));
  for (let x = -150; x < 150; x += 5) M.caja(sc, 2.6, 0.02, 0.14, x, 0.05, 0, M.mat(0xcfc07a, { roughness: 0.6 }), false);
  const surco = M.mat(0x3d3226, { roughness: 1 }), algodon = M.mat(0xb8b4aa, { roughness: 1 });
  for (const lado of [-1, 1]) for (let i = 0; i < 26; i++) { const z = lado * (5.5 + i * 1.3);
    M.caja(sc, 300, 0.25, 0.5, 0, 0.1, z, surco, false);
    for (let k = 0; k < 40; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.12 + az() * 0.1, 6, 4), algodon); b.position.set(-100 + az() * 200, 0.3, z + (az() - 0.5) * 0.3); sc.add(b); } }
  const madera = M.mat(0x3a2c20, { roughness: 1 });
  for (let x = -120; x <= 120; x += 22) { M.caja(sc, 0.25, 8, 0.25, x, 4, -5, madera); M.caja(sc, 2.4, 0.15, 0.15, x, 7.6, -5, madera); }
  for (const dz of [-1.0, 0, 1.0]) { const cab = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 240, 4), M.mat(0x111111)); cab.rotation.z = Math.PI / 2; cab.position.set(0, 7.45, -5 + dz * 0.01); cab.position.x = 0; cab.position.z = -5; cab.translateY(0); cab.position.y = 7.5 + dz * 0.0; cab.position.z = -5 + dz; sc.add(cab); }
  const casa = (x, z) => { M.caja(sc, 6, 3, 5, x, 1.5, z, M.mat(0x5e5548)); M.caja(sc, 1, 1, 0.1, x + 1, 1.6, z + 2.52, emis(0xffb460, 0.8), false); };
  casa(-60, -40); casa(45, 50); casa(90, -70);
  const fl = new THREE.PointLight(0xbfd0ff, 0, 400, 0.5); fl.position.set(40, 30, -120); sc.add(fl);
  return { relampago(k) { fl.intensity = 30000 * k; hemi.intensity = 0.5 * luna + 1.4 * k; } };
}
/** Objeto de luz en forma de huevo (relatos de Levelland 1957): óvalo brillante anaranjado-blanco con halo y luz que ilumina el piso.
 *  h.brillo(k) 0..1 (k=0 apagado). h.g = grupo (largo `largo` a lo largo de X). */
export function huevoLuz(sc, largo = 30, color = 0xffb060) {
  const g = new THREE.Group(); sc.add(g);
  const cuerpo = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.55), transparent: true, fog: false }));
  cuerpo.scale.set(largo / 2, largo / 7, largo / 5.5); g.add(cuerpo);
  const nucleo = brilloSprite('#ffe0a0', largo * 1.25, 0.9), halo = brilloSprite('#ff8a3a', largo * 2.4, 0.55); g.add(halo); g.add(nucleo);
  const luz = new THREE.PointLight(color, 4000, largo * 4, 1.4); luz.position.y = -largo / 8; g.add(luz);
  return { g, brillo(k) { cuerpo.material.opacity = Math.min(1, k * 1.2); cuerpo.visible = k > 0.02; nucleo.material.opacity = 0.9 * k; halo.material.opacity = 0.55 * k * (0.9 + Math.random() * 0.1); luz.intensity = 4000 * k; } };
}

// ======================= 23-nov: bergantín (Mary Celeste), camarote de barco, isla-cárcel de noche, balsa de impermeables,
// barrio japonés de los años 40, destello, selva tropical densa, choza/campamento con lámpara, volantes que caen =======================
/** Bergantín del siglo XIX (casco negro con franja, 2 mástiles; trinquete con velas cuadradas, mayor con cangreja). Proa hacia +X, largo ~30 m.
 *  Cubierta en y≈2.1 (local). velas: 0..1 cuánto están desplegadas (1/2 = a medio desplegar). b.timon = rueda (gírala con rotation.x). */
export function bergantin(sc, { velas = 0.5, rasgadas = true } = {}) {
  const g = new THREE.Group(), ne = M.mat(0x16181b, { roughness: 0.6 }), fr = M.mat(0xd9d2bd, { roughness: 0.8 }), cu = M.mat(0x8a6a48, { roughness: 0.9 }),
    ma = M.mat(0x5a3e26, { roughness: 0.9 }), ve = M.mat(0xe6dcc2, { roughness: 1, side: THREE.DoubleSide });
  const add = (w, h, d, x, y, z, mm, padre = g) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; padre.add(b); return b; };
  // casco: varias rebanadas que se angostan hacia proa y popa
  for (let i = 0; i < 14; i++) { const x = -13 + i * 2, k = Math.min(1, (14 - Math.abs(x + 1)) / 6), w = 7.6 * (0.45 + 0.55 * Math.sqrt(Math.max(0, k)));
    add(2.05, 2.6, w, x, 0.6, 0, ne); add(2.05, 0.28, w + 0.04, x, 1.7, 0, fr); add(2.05, 0.1, w - 0.3, x, 2.05, 0, cu); }
  const proa = new THREE.Mesh(new THREE.ConeGeometry(2.4, 4.5, 4), ne); proa.rotation.z = -Math.PI / 2; proa.rotation.x = Math.PI / 4; proa.scale.set(1, 1, 0.8); proa.position.set(16.2, 1.0, 0); g.add(proa);
  const baup = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 9, 8), ma); baup.rotation.z = -Math.PI / 2 + 0.25; baup.position.set(19, 3.2, 0); g.add(baup);
  for (const z of [-1, 1]) for (let i = 0; i < 13; i++) add(0.12, 0.7, 0.12, -12.5 + i * 2.1, 2.45, z * (3.1 - Math.max(0, i - 9) * 0.5), ma);
  for (const z of [-1, 1]) add(27, 0.1, 0.16, 0, 2.8, z * 3.05, ma);
  add(5, 1.6, 3.6, -7.5, 2.9, 0, cu); add(5.2, 0.12, 3.8, -7.5, 3.75, 0, ma);   // camarote en popa
  for (const z of [-1.81, 1.81]) for (const x of [-9, -6]) add(0.5, 0.4, 0.04, x, 3.1, z, M.mat(0x2a3138, { metalness: 0.5, roughness: 0.2 }), g);
  add(2.4, 0.35, 2, 2, 2.25, 0, ma); add(2.2, 0.06, 1.8, 2, 2.44, 0, M.mat(0x3a2a1a));   // escotilla de carga
  const timon = new THREE.Group(); timon.position.set(-11.3, 3.2, 0); g.add(timon);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.05, 6, 20), ma); aro.rotation.y = Math.PI / 2; timon.add(aro);
  for (let i = 0; i < 8; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 5), ma); r.rotation.x = i * Math.PI / 8; timon.add(r); }
  add(0.3, 1.1, 0.3, -11.3, 2.6, 0, ma);
  const velasG = [];
  for (const [x, h, cuadradas] of [[7, 20, true], [-3, 22, false]]) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, h, 8), ma); m.position.set(x, 2 + h / 2, 0); m.castShadow = true; g.add(m);
    if (cuadradas) for (const [y, w] of [[0.32, 10], [0.55, 8.4], [0.75, 6.8], [0.9, 5]]) {
      const ver = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, w, 6), ma); ver.rotation.x = Math.PI / 2; ver.position.set(x + 0.3, 2 + h * y + 2.2, 0); g.add(ver);
      const alto = h * 0.2 * (y < 0.7 ? velas : 0.15), v = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.92, Math.max(0.3, alto), 8, 4), ve);
      const pa = v.geometry.attributes.position; for (let i = 0; i < pa.count; i++) pa.setZ(i, Math.cos(pa.getX(i) / (w * 0.5)) * 0.6 + (rasgadas && y < 0.4 ? Math.sin(pa.getX(i) * 3) * 0.15 : 0));
      v.rotation.y = Math.PI / 2; v.position.set(x + 0.45, 2 + h * y + 2.2 - Math.max(0.3, alto) / 2, 0); v.castShadow = true; g.add(v); velasG.push(v);
    } else {
      const bo = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 9, 6), ma); bo.rotation.z = Math.PI / 2; bo.position.set(x - 4.5, 4.2, 0); g.add(bo);
      const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(-8.5, 0); sh.lineTo(-7.5, h * 0.45 * (0.4 + velas * 0.6)); sh.lineTo(0, h * 0.55 * (0.4 + velas * 0.6)); sh.closePath();
      const v = new THREE.Mesh(new THREE.ShapeGeometry(sh), ve); v.position.set(x - 0.2, 4.3, 0.05); v.castShadow = true; g.add(v); velasG.push(v);
    }
  }
  for (const [a, b] of [[[7, 22, 0], [18.5, 4.3, 0]], [[7, 22, 0], [-3, 24, 0]], [[-3, 24, 0], [-13, 3, 0]], [[7, 20, 0], [7, 2.5, 3.3]], [[7, 20, 0], [7, 2.5, -3.3]], [[-3, 22, 0], [-3, 2.5, 3.3]], [[-3, 22, 0], [-3, 2.5, -3.3]]]) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), c = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, A.distanceTo(B), 4), M.mat(0x2a2418));
    c.position.copy(A).add(B).multiplyScalar(0.5); c.lookAt(B); c.rotateX(Math.PI / 2); g.add(c); }
  g.userData.timon = timon; g.userData.velas = velasG; sc.add(g); return g;
}
/** Camarote del capitán de un barco de vela (madera, ojo de buey con luz de día, mesa con platos y tazas, litera, baúl, mapa).
 *  Mesa en (0, 0) con la cara hacia +Z; la puerta en (1.6, z=1.8). Devuelve {mover(t)} (el cuarto se mece con el mar). */
export function camarote(sc) {
  sc.background = new THREE.Color(0x0b0806); sc.add(new THREE.HemisphereLight(0xd8c8a8, 0x1a120a, 0.45));
  const g = new THREE.Group(); sc.add(g);
  const tab = M.mat(0x6b4a2c, { roughness: 0.85 }), tab2 = M.mat(0x4a3220, { roughness: 0.9 });
  const add = (w, h, d, x, y, z, mm) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; g.add(b); return b; };
  add(7, 0.1, 6, 0, -0.05, 0, tab2); add(7, 2.4, 0.15, 0, 1.2, -2.2, tab); add(0.15, 2.4, 6, -2.6, 1.2, 0, tab); add(0.15, 2.4, 6, 2.6, 1.2, 0, tab); add(7, 0.12, 6, 0, 2.4, 0, tab2);
  for (let i = 0; i < 7; i++) add(7, 0.12, 0.14, 0, 2.3, -2.2 + i * 0.75, tab2);
  for (let i = 0; i < 9; i++) add(0.02, 2.4, 0.02, -2.5, 1.2, -2 + i * 0.6, tab2);
  const ojo = new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), emis(0xdfe9f2, 1.6)); ojo.position.set(-0.6, 1.6, -2.12); g.add(ojo);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 8, 24), M.mat(0xb08a3a, { metalness: 0.8, roughness: 0.3 })); aro.position.set(-0.6, 1.6, -2.1); g.add(aro);
  const sol = new THREE.SpotLight(0xfff0d8, 30, 8, 0.35, 0.6, 1.2); sol.position.set(-0.6, 1.6, -2.0); const tg = new THREE.Object3D(); tg.position.set(0.2, 0.7, 0.6); g.add(tg); sol.target = tg; sol.castShadow = true; g.add(sol);
  add(1.6, 0.07, 0.9, 0, 0.76, 0, tab); for (const [x, z] of [[-0.7, -0.38], [0.7, -0.38], [-0.7, 0.38], [0.7, 0.38]]) add(0.07, 0.76, 0.07, x, 0.38, z, tab2);
  const loza = M.mat(0xece6d8, { roughness: 0.4 });
  for (const [x, z] of [[-0.45, 0.2], [0.4, 0.2], [0, -0.25]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.025, 20), loza); p.position.set(x, 0.81, z); g.add(p);
    const tz = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.08, 12), loza); tz.position.set(x + 0.18, 0.84, z - 0.05); g.add(tz); }
  const pan = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), M.mat(0xb07a3a)); pan.scale.y = 0.6; pan.position.set(0.05, 0.84, 0.05); g.add(pan);
  add(0.45, 0.02, 0.32, -0.3, 0.8, -0.2, M.mat(0xd8c9a0)); // mapa
  add(0.9, 0.5, 1.9, -2.1, 0.75, -0.6, tab); add(0.8, 0.12, 1.8, -2.1, 1.05, -0.6, M.mat(0x8a2a22)); add(0.6, 0.12, 0.35, -2.1, 1.17, -1.3, M.mat(0xe8e0d0));
  add(0.8, 0.5, 0.45, 1.8, 0.25, -1.7, tab2); add(0.82, 0.06, 0.47, 1.8, 0.52, -1.7, M.mat(0x2a2016)); // baúl
  add(0.05, 0.4, 0.5, 2.5, 1.5, -0.8, M.mat(0x2a2016)); add(0.06, 0.32, 0.42, 2.49, 1.5, -0.8, M.mat(0xc8b890)); // cuadro
  for (const x of [-0.5, 0.5]) { add(0.4, 0.05, 0.4, x, 0.46, 0.75, tab2); add(0.4, 0.5, 0.05, x, 0.72, 0.95, tab2); }
  const lamp = brilloSprite('#ffcf8a', 0.25, 0.6); lamp.position.set(0.9, 2.0, -0.4); g.add(lamp);
  return { g, mover(t) { g.rotation.z = Math.sin(t * 0.9) * 0.03; g.rotation.x = Math.sin(t * 0.7 + 1) * 0.015; } };
}
/** Isla-cárcel de noche (tipo Alcatraz): roca oscura, bloque de celdas largo con ventanitas encendidas, torre de agua y faro con haz que gira.
 *  Centro en (0,0,-60). Úsala con marNoche({tormenta:false}). Devuelve {mover(t)}. */
export function islaCarcel(sc, { z0 = -60 } = {}) {
  const g = new THREE.Group(); g.position.z = z0; sc.add(g);
  const roca = M.matTex(M.TEX.roca(), [6, 2], 0x4a4640), con = M.matTex(M.TEX.concreto(), [6, 2], 0x9a958a);
  const add = (w, h, d, x, y, z, mm, s = true) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm); b.position.set(x, y, z); b.castShadow = s; b.receiveShadow = true; g.add(b); return b; };
  const az = _azar(13);
  for (let i = 0; i < 26; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(6 + az() * 6, 0), roca); r.position.set((az() - 0.5) * 60, -2 + az() * 3, (az() - 0.5) * 18); r.scale.y = 0.55; g.add(r); }
  add(56, 5, 18, 0, 1.5, 0, roca);
  add(34, 9, 9, 2, 8.5, 0, con); add(35, 0.6, 9.6, 2, 13.2, 0, M.mat(0x3a3a3a));
  for (let p = 0; p < 2; p++) for (let i = 0; i < 16; i++) add(0.7, 1.6, 0.1, -13 + i * 2, 7 + p * 3.2, 4.56, az() < 0.35 ? emis(0xffd08a, 1.4) : M.mat(0x111317), false);
  add(10, 6, 7, -20, 6, 2, con); add(3, 12, 3, 20, 10, -2, con);
  const tq = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 3, 16), M.mat(0x6a645a)); tq.position.set(24, 15, 4); g.add(tq);
  for (const [x, z] of [[22.5, 2.5], [25.5, 2.5], [22.5, 5.5], [25.5, 5.5]]) add(0.2, 13, 0.2, x, 7.5, z, M.mat(0x4a4a4a));
  add(1.6, 14, 1.6, -26, 9, -3, M.mat(0xd8d4cc)); add(2.2, 1.6, 2.2, -26, 16.8, -3, emis(0xfff0c8, 2.5));
  const haz = cono(g, -26, 16.8, -3, 70, 7, 0xfff3d0, 0.06, [0, 0, Math.PI / 2]);
  const luz = new THREE.PointLight(0xfff0c8, 200, 60, 1.5); luz.position.set(-26, 17, -3); g.add(luz);
  return { g, mover(t) { haz.rotation.set(0, t * 0.9, Math.PI / 2); } };
}
/** Balsa inflable improvisada con impermeables (gris oscura, bordes como salchichas). Frente hacia +X, ~3 x 1.8 m. */
export function balsaImpermeables(sc) {
  const g = new THREE.Group(), m = M.mat(0x3c3f3a, { roughness: 0.55, metalness: 0.05 });
  for (const z of [-0.8, 0.8]) { const t = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 2.7, 6, 12), m); t.rotation.z = Math.PI / 2; t.position.set(0, 0.22, z); t.castShadow = true; g.add(t); }
  for (const x of [-1.5, 1.5]) { const t = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 1.3, 6, 12), m); t.rotation.x = Math.PI / 2; t.position.set(x, 0.2, 0); g.add(t); }
  const piso = new THREE.Mesh(new THREE.BoxGeometry(3, 0.06, 1.6), m); piso.position.y = 0.05; g.add(piso);
  sc.add(g); return g;
}
/** Barrio japonés de los años 40 de día: calle de tierra a lo largo de X (z≈0), casas bajas de madera con techos de teja oscura,
 *  postes de luz con cables y un cerro al fondo. Devuelve {sol, hemi} para poder hacer el destello. */
export function barrioJapones(sc, { semilla = 4 } = {}) {
  M.cielo(sc, '#7fa6cf', '#e6ecef'); sc.fog = new THREE.Fog(0xd8e0e6, 40, 160);
  const sol = M.luces(sc, { sol: 2.4, cielo_: 1.1, dir: [12, 20, 10] }); const hemi = sc.children.find(o => o.isHemisphereLight);
  M.caja(sc, 200, 0.2, 80, 0, -0.1, 0, M.matTex(M.TEX.arena(), [40, 16], 0x9a8a70));
  const az = _azar(semilla), mad = [0x5a4632, 0x6b5640, 0x4a3a2a], teja = M.mat(0x2a2c30, { roughness: 0.7 });
  for (const lado of [-1, 1]) for (let x = -60; x < 60; x += 7 + az() * 2) {
    const w = 5 + az() * 1.5, d = 5 + az() * 2, h = 2.8 + (az() < 0.3 ? 2.8 : 0), z = lado * (5 + d / 2);
    M.caja(sc, w, h, d, x, h / 2, z, M.mat(mad[Math.floor(az() * 3)], { roughness: 0.9 }));
    M.caja(sc, w * 0.8, 1.2, 0.06, x, 1.2, z - lado * (d / 2 + 0.03), M.mat(0xe8e0cc, { roughness: 1 }), false);   // shoji
    const r = new THREE.Mesh(new THREE.ConeGeometry(Math.hypot(w, d) * 0.62, 1.6, 4), teja); r.rotation.y = Math.PI / 4; r.scale.set(w / Math.hypot(w, d) * 1.45, 1, d / Math.hypot(w, d) * 1.45); r.position.set(x, h + 0.8, z); r.castShadow = true; sc.add(r);
  }
  for (let x = -50; x < 60; x += 14) { M.caja(sc, 0.2, 7, 0.2, x, 3.5, -3.6, M.mat(0x3a2e22)); M.caja(sc, 1.4, 0.1, 0.1, x, 6.6, -3.6, M.mat(0x3a2e22)); }
  for (const y of [6.5, 6.2]) M.caja(sc, 110, 0.02, 0.02, 0, y, -3.6, M.mat(0x111111), false);
  const cerro = new THREE.Mesh(new THREE.SphereGeometry(60, 20, 12), M.mat(0x4a6a44, { flatShading: true })); cerro.scale.y = 0.35; cerro.position.set(10, -6, -120); sc.add(cerro);
  return { sol, hemi };
}
/** Destello enorme de luz blanca (para explosiones lejanas): d.poner(k) con k 0..1 (0 apagado). Pon un plano blanco delante de la cámara. */
export function destello(sc, cam) {
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false }));
  pl.renderOrder = 999; sc.add(pl); const luz = new THREE.PointLight(0xfff6e8, 0, 0, 0.5); sc.add(luz);
  const v = new THREE.Vector3();
  return { poner(k, fuente = null) { cam.updateMatrixWorld(); cam.getWorldDirection(v); pl.position.copy(cam.position).addScaledVector(v, 0.5); pl.quaternion.copy(cam.quaternion);
    pl.material.opacity = Math.min(1, k); pl.visible = k > 0.001; if (fuente) { luz.position.copy(fuente); luz.intensity = 40000 * k; } } };
}
/** Selva tropical densa de día (Filipinas): suelo de hojas, árboles altos, palmeras, helechos y arbustos; claro en (0,0) de radio `claro`.
 *  noche=true la oscurece (luna). */
export function selvaTropical(sc, { claro = 6, semilla = 12, noche = false, n = 160 } = {}) {
  if (noche) { M.cielo(sc, '#03060a', '#0e1a14'); sc.fog = new THREE.FogExp2(0x07100b, 0.05); sc.add(new THREE.HemisphereLight(0x5a7a6a, 0x0a0c0a, 0.35)); }
  else { M.cielo(sc, '#9fb4a6', '#dfe6d2'); sc.fog = new THREE.Fog(0xa9b8a2, 12, 70); M.luces(sc, { sol: 2.0, cielo_: 1.2, dir: [-8, 22, 6], color: 0xfff1d4 }); }
  M.caja(sc, 200, 0.2, 200, 0, -0.1, 0, M.matTex(M.TEX.arena(), [50, 50], noche ? 0x2a2a1c : 0x5a5030));
  const az = _azar(semilla), arbs = [];
  for (let i = 0; i < n; i++) { const x = (az() - 0.5) * 90, z = (az() - 0.5) * 90; if (Math.hypot(x, z) < claro) continue;
    if (az() < 0.35) { arbs.push(palmera(sc, x, z, 7 + az() * 6, az)); } else arbs.push(arbolSelva(sc, x, z, 10 + az() * 10, az)); }
  const ver = [0x2f5a24, 0x3d6b2a, 0x264a1d, 0x4c7a32];
  for (let i = 0; i < 220; i++) { const x = (az() - 0.5) * 70, z = (az() - 0.5) * 70; if (Math.hypot(x, z) < claro * 0.7) continue;
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5 + az() * 1.1, 0), M.mat(ver[Math.floor(az() * 4)], { flatShading: true, roughness: 1 })); m.position.set(x, 0.4, z); m.scale.y = 0.65; m.castShadow = true; sc.add(m); }
  return { arbs };
}
/** Palmera (tronco curvo + hojas). */
export function palmera(sc, x, z, h = 9, az = Math.random) {
  const g = new THREE.Group(), tr = M.mat(0x6a5a44, { roughness: 1 }), ho = M.mat(0x3d6b2a, { roughness: 1, side: THREE.DoubleSide });
  for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, h / 6 + 0.05, 7), tr); s.position.set(Math.sin(i / 6) * 0.8 * (i / 6), h / 12 + i * h / 6, 0); s.rotation.z = -0.08 * i / 6; g.add(s); }
  for (let k = 0; k < 8; k++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(4, 0.8), ho); f.position.set(0.8, h, 0); f.rotation.set(Math.PI / 2 + 0.4, 0, k * Math.PI / 4); f.translateX(1.8); f.castShadow = true; g.add(f); }
  g.position.set(x, 0, z); g.rotation.y = az() * 6; sc.add(g); return g;
}
/** Volantes de papel que caen del cielo dando vueltas (n hojas alrededor de (x,z) en un radio r). v.mover(t). */
export function volantes(sc, { n = 60, x = 0, z = 0, r = 12, alto = 30, semilla = 5 } = {}) {
  const az = _azar(semilla), m = new THREE.MeshStandardMaterial({ color: 0xf4f0e4, roughness: 0.9, side: THREE.DoubleSide }), hs = [];
  for (let i = 0; i < n; i++) { const h = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.3), m); h.userData = { x: x + (az() - 0.5) * 2 * r, z: z + (az() - 0.5) * 2 * r, y0: alto * (0.3 + az()), v: 1.2 + az() * 0.8, f: az() * 6 };
    h.castShadow = true; sc.add(h); hs.push(h); }
  return { hs, mover(t) { hs.forEach(h => { const u = h.userData, y = Math.max(0.02, u.y0 - u.v * t);
    h.position.set(u.x + Math.sin(t * 1.3 + u.f) * 0.6, y, u.z + Math.cos(t * 1.1 + u.f) * 0.6);
    if (y > 0.03) h.rotation.set(t * 2 + u.f, t * 1.4 + u.f, Math.sin(t * 3 + u.f)); else h.rotation.set(-Math.PI / 2, 0, u.f); }); } };
}
/** Choza de campaña de madera y hojas de palma (sin pared adelante, +Z), con lámpara de aceite colgada. Centro (x,z). l.mover(t) titila. */
export function chozaLampara(sc, x = 0, z = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); sc.add(g); const ma = M.mat(0x5a4430, { roughness: 1 }), pa = M.mat(0x8a7a4a, { roughness: 1, side: THREE.DoubleSide });
  const add = (w, h, d, x_, y_, z_, mm) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm); b.position.set(x_, y_, z_); b.castShadow = true; b.receiveShadow = true; g.add(b); return b; };
  for (const [a, b] of [[-2, -1.6], [2, -1.6], [-2, 1.6], [2, 1.6]]) add(0.15, 2.6, 0.15, a, 1.3, b, ma);
  add(4.2, 2.6, 0.08, 0, 1.3, -1.6, pa); add(0.08, 2.6, 3.2, -2, 1.3, 0, pa); add(0.08, 2.6, 3.2, 2, 1.3, 0, pa);
  for (const s of [-1, 1]) { const t = add(4.6, 0.1, 2.3, 0, 3.0, s * 0.85, pa); t.rotation.x = s * 0.45; }
  add(1.2, 0.06, 0.7, 0.8, 0.75, -0.9, ma); for (const [a, b] of [[0.3, -1.15], [1.3, -1.15], [0.3, -0.65], [1.3, -0.65]]) add(0.06, 0.75, 0.06, a, 0.37, b, ma);
  const ll = brilloSprite('#ffb04a', 0.5); ll.position.set(0.8, 2.1, -0.3); g.add(ll);
  add(0.12, 0.2, 0.12, 0.8, 2.0, -0.3, M.mat(0x3a3020, { metalness: 0.4 }));
  const luz = new THREE.PointLight(0xffa850, 10, 9, 1.4); luz.position.set(0.8, 2.0, -0.3); g.add(luz);
  return { g, mover(t) { const f = 0.85 + 0.1 * Math.sin(t * 11) + 0.05 * Math.sin(t * 27); luz.intensity = 10 * f; } };
}
/** Fogata (troncos + llama con brillo y luz). f.mover(t). */
export function fogata(sc, x = 0, z = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); sc.add(g);
  for (let i = 0; i < 5; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.8, 6), M.mat(0x3a2a1a)); l.rotation.set(Math.PI / 2 - 0.3, i * 1.25, 0); l.position.y = 0.12; g.add(l); }
  const fl = [brilloSprite('#ffd070', 0.9), brilloSprite('#ff8a30', 1.6, 0.7), brilloSprite('#ff6020', 2.6, 0.35)]; fl.forEach((f, i) => { f.position.y = 0.35 + i * 0.1; g.add(f); });
  const luz = new THREE.PointLight(0xff9a40, 14, 14, 1.3); luz.position.y = 0.7; luz.castShadow = true; luz.shadow.mapSize.set(1024, 1024); g.add(luz);
  return { g, mover(t) { const f = 0.8 + 0.15 * Math.sin(t * 12) + 0.08 * Math.sin(t * 29); luz.intensity = 14 * f; fl.forEach((s, i) => s.scale.setScalar((0.9 + i * 0.8) * f)); } };
}
/** Carpa de campaña pequeña (triangular) frente hacia +Z. */
export function carpa(sc, x = 0, z = 0, color = 0xc8701e) {
  const g = new THREE.Group(); g.position.set(x, 0, z); sc.add(g);
  const sh = new THREE.Shape(); sh.moveTo(-1.1, 0); sh.lineTo(1.1, 0); sh.lineTo(0, 1.3); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 2.2, bevelEnabled: false }); geo.translate(0, 0, -1.1);
  const m = new THREE.Mesh(geo, M.mat(color, { roughness: 0.8 })); m.castShadow = true; m.receiveShadow = true; g.add(m);
  const boca = new THREE.Mesh(new THREE.ShapeGeometry((() => { const s = new THREE.Shape(); s.moveTo(-0.5, 0); s.lineTo(0.5, 0); s.lineTo(0, 0.8); s.closePath(); return s; })()), M.mat(0x120c08));
  boca.position.set(0, 0.01, 1.11); g.add(boca); return g;
}
/** Viste a una persona con uniforme de un solo color (cambia el color de la ropa de su textura y deja la piel).
 *  Sirve para soldados de otra época (p. ej. japonés de 1944 → caqui oliva). Llamar ANTES de esperar(). */
export function uniformar(p, { color = [118, 112, 72], claro = 1.0 } = {}) {
  p.traverse(o => { if (!o.isMesh) return; (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => {
    const mp = m.map; if (!mp || !/body/i.test(m.name + ' ' + (mp.name || '') + ' ' + (mp.image?.src || ''))) return;
    const pinta = () => { const im = mp.image; if (!im || !im.width) return false;
      const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
      const d = g.getImageData(0, 0, c.width, c.height), a = d.data;
      for (let i = 0; i < a.length; i += 4) { const r = a[i], gg = a[i + 1], b = a[i + 2], mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), s = mx ? (mx - mn) / mx : 0;
        let h = 0; if (mx !== mn) { if (mx === r) h = 60 * (((gg - b) / (mx - mn)) % 6); else if (mx === gg) h = 60 * ((b - r) / (mx - mn) + 2); else h = 60 * ((r - gg) / (mx - mn) + 4); } if (h < 0) h += 360;
        const piel = r > gg && gg > b && h < 45 && s > 0.18 && s < 0.68 && mx > 70 && (r - b) > 25;
        if (piel) continue; const l = Math.min(1.4, (0.3 * r + 0.59 * gg + 0.11 * b) / 255 * 1.6 + 0.25) * claro;
        a[i] = Math.min(255, color[0] * l); a[i + 1] = Math.min(255, color[1] * l); a[i + 2] = Math.min(255, color[2] * l); }
      g.putImageData(d, 0, 0); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.flipY = mp.flipY; m.map = tx; m.needsUpdate = true; return true; };
    if (!pinta()) { const iv = setInterval(() => { if (pinta()) clearInterval(iv); }, 100); }
  }); });
  return p;
}
/** Gorra militar de campaña (con visera corta) en la cabeza. g.seguir() después de setTime. */
export function gorraMilitar(sc, p, color = 0x6a6440) {
  const g = new THREE.Group(), m = M.mat(color, { roughness: 0.9 });
  const cop = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.11, 0.09, 18), m); g.add(cop);
  const vis = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.012, 18, 1, false, -Math.PI / 2.4, Math.PI / 1.2), M.mat(0x2a2618)); vis.position.set(0, -0.04, 0.04); vis.scale.set(1, 1, 1.5); g.add(vis);
  sc.add(g); const v = new THREE.Vector3(), q = new THREE.Quaternion();
  return { g, seguir(dy = 0.135) { p.updateMatrixWorld(true); const h = p.getObjectByName('Bip01_Head'); h.getWorldPosition(v);
    g.position.copy(v); g.position.y += dy; g.rotation.set(0, p.rotation.y, 0); } };
}

// ======================= 24-nov: faro en isla rocosa (Flannan 1900), cuarto de guardián con reloj y percheros =======================
/** Isla rocosa con acantilados (sale del mar en y=0, meseta arriba en y=alto) y FARO blanco con casa de guardianes.
 *  Centro de la meseta en (0, alto, 0). f.lampara(k 0..1, t) enciende/apaga la luz (con haz que gira). f.puerta = posición de la puerta. */
export function faroIsla(sc, { alto = 22, semilla = 7, r = 26 } = {}) {
  const az = _azar(semilla), roca = M.mat(0x2e2c2a, { roughness: 1, flatShading: true }), pasto = M.mat(0x2f3a24, { roughness: 1, flatShading: true });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.25, alto + 6, 11, 3), roca); base.position.y = alto / 2 - 3;
  const pa = base.geometry.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), z = pa.getZ(i), d = Math.hypot(x, z); if (d > 1) { const f = 1 + (az() - 0.5) * 0.18; pa.setX(i, x * f); pa.setZ(i, z * f); } }
  base.geometry.computeVertexNormals(); base.castShadow = base.receiveShadow = true; sc.add(base);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.97, r, 0.8, 11), pasto); top.position.y = alto + 0.2; top.receiveShadow = true; sc.add(top);
  for (let i = 0; i < 26; i++) { const a = az() * 6.283, b = new THREE.Mesh(new THREE.DodecahedronGeometry(2 + az() * 5), roca); b.position.set(Math.cos(a) * (r + az() * 3), az() * alto * 0.7, Math.sin(a) * (r + az() * 3)); b.rotation.set(az(), az(), az()); b.castShadow = true; sc.add(b); }
  const g = new THREE.Group(); g.position.set(0, alto + 0.6, 0); sc.add(g);
  const blanco = M.mat(0xe8e4da, { roughness: 0.7 }), gris = M.mat(0x3a3d40, { roughness: 0.5, metalness: 0.4 });
  const torre = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.9, 16, 24), blanco); torre.position.y = 8; torre.castShadow = true; g.add(torre);
  const balcon = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 0.3, 24), gris); balcon.position.y = 16.1; g.add(balcon);
  const baranda = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 0.8, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0x2a2c2e, wireframe: true })); baranda.position.y = 16.6; g.add(baranda);
  const vidrioM = new THREE.MeshStandardMaterial({ color: 0x1a2228, roughness: 0.1, metalness: 0.6, emissive: 0xffe0a0, emissiveIntensity: 0 });
  const linterna = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 2.2, 16), vidrioM); linterna.position.y = 17.4; g.add(linterna);
  const cupula = new THREE.Mesh(new THREE.SphereGeometry(1.4, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), gris); cupula.position.y = 18.5; g.add(cupula);
  const casa = new THREE.Mesh(new THREE.BoxGeometry(9, 3.6, 6), blanco); casa.position.set(-6, 1.8, 0); casa.castShadow = casa.receiveShadow = true; g.add(casa);
  const techo = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.4, 6.4), gris); techo.position.set(-6, 3.75, 0); g.add(techo);
  for (let i = 0; i < 3; i++) { const v = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.0, 0.05), M.mat(0x101418)); v.position.set(-9 + i * 2.6, 2.1, 3.03); g.add(v); }
  const puerta = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.1, 0.05), M.mat(0x2a3a4a)); puerta.position.set(-1.8, 1.05, 3.03); g.add(puerta);
  const muro = M.mat(0x8a8680, { roughness: 1 }); for (const [w, x, z, ry] of [[20, -4, 7, 0], [20, -4, -7, 0], [14, -14, 0, Math.PI / 2], [14, 6, 0, Math.PI / 2]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 1.1, 0.4), muro); m.position.set(x, 0.55, z); m.rotation.y = ry; m.castShadow = true; g.add(m); }
  const mastil = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 7, 6), gris); mastil.position.set(3.5, 3.5, 5); g.add(mastil);
  const luz = new THREE.PointLight(0xffe0a0, 0, 60, 1.4); luz.position.y = 17.4; g.add(luz);
  const haz = cono(g, 0, 17.4, 0, 60, 7, 0xfff0c0, 0.12, [0, 0, Math.PI / 2]); haz.visible = false;
  return { g, alto, puerta: new THREE.Vector3(-1.8, alto + 0.6, 3.2),
    lampara(k, t = 0) { vidrioM.emissiveIntensity = 3 * k; luz.intensity = 400 * k; haz.visible = k > 0.05; haz.material.opacity = 0.12 * k; haz.parent.rotation.y = 0; haz.rotation.set(0, t * 1.2, Math.PI / 2); } };
}
/** Cuarto de los guardianes de un faro de 1900 (cocina): paredes encaladas, mesa con sillas, chimenea apagada, reloj de pared
 *  (manecillas quietas), 3 ganchos junto a la puerta con UN solo impermeable amarillo. Puerta en x=-3, reloj en (0, 2.1, -2.95). */
export function cuartoFaro(sc, { abrigos = 1 } = {}) {
  sc.background = new THREE.Color(0x0b0c0e);
  const cal = M.mat(0xcfc8b8, { roughness: 1 }), mad = M.mat(0x6a4a30, { roughness: 0.9 }), piedra = M.mat(0x5a5650, { roughness: 1 });
  M.caja(sc, 6.2, 0.1, 6, 0, -0.05, 0, M.mat(0x5a4a3a)); M.caja(sc, 6.2, 0.1, 6, 0, 3.05, 0, cal);
  M.caja(sc, 6.2, 3.1, 0.1, 0, 1.5, -3, cal); M.caja(sc, 0.1, 3.1, 6, -3.1, 1.5, 0, cal); M.caja(sc, 0.1, 3.1, 6, 3.1, 1.5, 0, cal);
  M.caja(sc, 1.6, 0.08, 0.9, 0.3, 0.78, -0.6, mad); for (const [x, z] of [[-0.4, -0.95], [1.0, -0.95], [-0.4, -0.25], [1.0, -0.25]]) M.caja(sc, 0.07, 0.78, 0.07, x, 0.39, z, mad);
  for (const [x, z] of [[-0.8, -0.6], [1.4, -0.6]]) { M.caja(sc, 0.42, 0.06, 0.42, x, 0.46, z, mad); M.caja(sc, 0.06, 0.5, 0.42, x + (x < 0 ? -0.2 : 0.2), 0.72, z, mad); }
  M.caja(sc, 1.6, 1.4, 0.5, 2.0, 0.7, -2.75, piedra); M.caja(sc, 0.9, 0.8, 0.1, 2.0, 0.45, -2.5, M.mat(0x0a0a0a)); M.caja(sc, 1.8, 0.12, 0.6, 2.0, 1.45, -2.72, mad);
  const reloj = new THREE.Group(); reloj.position.set(-0.6, 2.15, -2.93); sc.add(reloj);
  const cara = new THREE.Mesh(new THREE.CircleGeometry(0.28, 32), M.mat(0xf2ead8)); reloj.add(cara);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.035, 8, 32), mad); reloj.add(aro);
  for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.05, 0.01), M.mat(0x111111)); const a = i / 12 * Math.PI * 2; m.position.set(Math.sin(a) * 0.23, Math.cos(a) * 0.23, 0.01); m.rotation.z = -a; reloj.add(m); }
  const mano = (l, a) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.018, l, 0.01), M.mat(0x111111)); m.geometry.translate(0, l / 2, 0); m.position.z = 0.02; m.rotation.z = -a; reloj.add(m); };
  mano(0.14, 2.4); mano(0.21, 5.6); reloj.children.slice(-2).forEach(m => m.position.z = 0.025);
  M.caja(sc, 0.1, 2.2, 1.0, -3.04, 1.1, 1.6, M.mat(0x2a3a4a));
  M.caja(sc, 0.05, 0.08, 1.4, -3.03, 1.75, 0.0, mad);
  for (let i = 0; i < 3; i++) { const z = -0.5 + i * 0.5; M.caja(sc, 0.14, 0.03, 0.03, -2.97, 1.72, z, M.mat(0x222222));
    if (i < abrigos) { const ab = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.24, 1.0, 10), M.mat(0xd8b020, { roughness: 0.35 })); ab.position.set(-2.86, 1.2, z); ab.castShadow = true; sc.add(ab);
      const hom = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), M.mat(0xd8b020, { roughness: 0.35 })); hom.scale.set(1, 0.5, 1.2); hom.position.set(-2.86, 1.68, z); sc.add(hom); } }
  const vent = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.9), new THREE.MeshBasicMaterial({ color: 0x8aa0b4 })); vent.position.set(3.04, 1.8, 0.4); vent.rotation.y = -Math.PI / 2; sc.add(vent);
  sc.add(new THREE.HemisphereLight(0xc8d4e0, 0x2a2420, 0.7));
  const dia = new THREE.SpotLight(0xc8d8ea, 40, 12, 0.9, 0.6, 1.2); dia.position.set(3.0, 2.0, 0.4); dia.target.position.set(-2, 0.5, -0.5); dia.castShadow = true; sc.add(dia); sc.add(dia.target);
  return { reloj, puerta: new THREE.Vector3(-3, 0, 1.6) };
}

// ===================== 25-nov: Boeing 777, sala de radar, satélite, playa de rocas, robot submarino, velero, carguero, hoja impresa =====================
/** Avión de pasajeros de fuselaje ancho, ala baja y DOS motores grandes (tipo Boeing 777), blanco con franja azul y roja genérica (sin logos).
 *  Nariz hacia +X, largo ~63 m (escala 1 = metros reales). a.mover(t) hace titilar las luces; a.cabina(k) prende las ventanas. */
export function avion777(sc, { franja = 0x1b3f8a, franja2 = 0xc0222a } = {}) {
  const g = new THREE.Group(), bl = M.mat(0xf2f2ee, { roughness: 0.35, metalness: 0.25 }), gr = M.mat(0xb8bcc2, { roughness: 0.4, metalness: 0.4 });
  const R = 3.1, L = 46;
  const fus = new THREE.Mesh(new THREE.CylinderGeometry(R, R, L, 32), bl); fus.rotation.z = Math.PI / 2; g.add(fus);
  const nariz = new THREE.Mesh(new THREE.SphereGeometry(R, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), bl); nariz.rotation.z = -Math.PI / 2; nariz.position.x = L / 2; nariz.scale.set(1, 2.2, 1); g.add(nariz);
  const cola = new THREE.Mesh(new THREE.CylinderGeometry(R, 0.6, 13, 32), bl); cola.rotation.z = -Math.PI / 2; cola.position.set(-L / 2 - 6.5, 1.2, 0); g.add(cola);
  const panza = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.01, R * 1.01, L, 32, 1, true, Math.PI * 0.75, Math.PI * 0.5), gr); panza.rotation.z = Math.PI / 2; g.add(panza);
  for (const [c, a0] of [[franja, 0.30], [franja2, 0.27]]) for (const s of [1, -1]) {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.012, R * 1.012, L - 2, 32, 1, true, Math.PI * (s > 0 ? a0 : 2 - a0 - 0.03), Math.PI * 0.03), M.mat(c, { roughness: 0.4 }));
    f.rotation.z = Math.PI / 2; g.add(f); }
  const vi = M.mat(0x0d1520, { roughness: 0.08, metalness: 0.8 });
  const pb = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.9, 3.6), vi); pb.position.set(L / 2 + 3.2, 1.35, 0); pb.rotation.z = -0.5; g.add(pb);
  const ventanas = [];
  for (let i = 0; i < 34; i++) for (const s of [1, -1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.5, 0.06), emis(0xffe2a8, 0.8)); w.position.set(L / 2 - 2 - i * 1.25, 0.9, s * (R - 0.02)); g.add(w); ventanas.push(w); }
  // alas en flecha (ala baja)
  for (const s of [1, -1]) { const sh = new THREE.Shape(); sh.moveTo(6, 0); sh.lineTo(-4, 0); sh.lineTo(-16, s * 30); sh.lineTo(-12, s * 30); sh.closePath();
    const ala = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.5, bevelEnabled: false }), bl); ala.rotation.x = Math.PI / 2; ala.position.set(2, -1.6, 0); g.add(ala);
    const e = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.5, 7, 24), M.mat(0xdedcd6, { roughness: 0.4, metalness: 0.4 })); e.rotation.z = Math.PI / 2; e.position.set(5, -3.4, s * 9.8); g.add(e);
    const boca = new THREE.Mesh(new THREE.CircleGeometry(1.5, 24), M.mat(0x111111)); boca.rotation.y = Math.PI / 2; boca.position.set(8.55, -3.4, s * 9.8); g.add(boca);
    const pil = new THREE.Mesh(new THREE.BoxGeometry(4, 1.6, 0.4), bl); pil.position.set(3.5, -2.3, s * 9.8); g.add(pil); }
  const deriva = new THREE.Shape(); deriva.moveTo(0, 0); deriva.lineTo(-9, 0); deriva.lineTo(-11, 11); deriva.lineTo(-7, 11); deriva.closePath();
  const dv = new THREE.Mesh(new THREE.ExtrudeGeometry(deriva, { depth: 0.4, bevelEnabled: false }), bl); dv.position.set(-L / 2 - 2, 2.2, -0.2); g.add(dv);
  for (const s of [1, -1]) { const hz = new THREE.Shape(); hz.moveTo(0, 0); hz.lineTo(-5, 0); hz.lineTo(-9, s * 10); hz.lineTo(-7, s * 10); hz.closePath();
    const h = new THREE.Mesh(new THREE.ExtrudeGeometry(hz, { depth: 0.3, bevelEnabled: false }), bl); h.rotation.x = Math.PI / 2; h.position.set(-L / 2 - 3, 1.6, 0); g.add(h); }
  const lr = emis(0xff2020, 5), lv = emis(0x20ff50, 5), lb = emis(0xffffff, 8);
  const nl = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 8), lr); nl.position.set(-12, -1.6, -30); g.add(nl);
  const nv = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 8), lv); nv.position.set(-12, -1.6, 30); g.add(nv);
  const bal = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), lr); bal.position.set(0, R + 0.2, 0); g.add(bal);
  const st = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), lb); st.position.set(-L / 2 - 13, 1.2, 0); g.add(st);
  const hr = brilloSprite('#ff3030', 5, 0.9); hr.position.copy(nl.position); g.add(hr);
  const hv = brilloSprite('#30ff60', 5, 0.9); hv.position.copy(nv.position); g.add(hv);
  const hb = brilloSprite('#ff2020', 6, 0.9); hb.position.copy(bal.position); g.add(hb);
  const luzB = new THREE.PointLight(0xff3030, 0, 40); luzB.position.copy(bal.position); g.add(luzB);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  sc.add(g);
  return { g, cabina(k) { ventanas.forEach(w => { w.material.emissiveIntensity = 0.8 * k; }); },
    luces(on = true) { for (const o of [nl, nv, hr, hv]) o.visible = on; },
    mover(t) { const on = (t % 1.2) < 0.12; bal.visible = hb.visible = on; luzB.intensity = on ? 300 : 0; st.visible = (t % 1.5) < 0.08; } };
}
/** Pantalla de radar de control aéreo (canvas). r.dibujar(t, {k: 0..1 avance del avión, visible, etiqueta}) ; r.mesh = plano. */
export function pantallaRadar(sc, ancho = 1.2, alto = 1.2) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(ancho, alto), new THREE.MeshBasicMaterial({ map: tx })); sc.add(mesh);
  const otros = [[120, 140, 'SIA22'], [380, 110, 'CPA715'], [400, 380, 'TGW8'], [150, 400, 'AXM50']];
  return { mesh, dibujar(t, { k = 0, visible = true, etiqueta = 'MAS370', perdido = false } = {}) {
    const g = cv.getContext('2d'); g.fillStyle = '#020a06'; g.fillRect(0, 0, 512, 512);
    g.strokeStyle = 'rgba(40,200,110,0.35)'; g.lineWidth = 1.5; for (const r of [60, 120, 180, 240]) { g.beginPath(); g.arc(256, 256, r, 0, 6.3); g.stroke(); }
    g.beginPath(); g.moveTo(256, 0); g.lineTo(256, 512); g.moveTo(0, 256); g.lineTo(512, 256); g.stroke();
    g.fillStyle = 'rgba(80,160,120,0.25)'; g.beginPath(); g.moveTo(20, 470); g.bezierCurveTo(120, 380, 160, 300, 140, 200); g.lineTo(60, 120); g.lineTo(10, 160); g.closePath(); g.fill();
    const a = t * 2.2; const gr = g.createConicGradient ? g.createConicGradient(a - 0.8, 256, 256) : null;
    if (gr) { gr.addColorStop(0, 'rgba(60,255,140,0)'); gr.addColorStop(0.12, 'rgba(60,255,140,0.28)'); gr.addColorStop(0.125, 'rgba(60,255,140,0)'); g.fillStyle = gr; g.beginPath(); g.arc(256, 256, 250, 0, 6.3); g.fill(); }
    g.font = 'bold 18px monospace';
    for (const [x, y, n] of otros) { g.fillStyle = '#4cff98'; g.fillRect(x - 4, y - 4, 8, 8); g.fillText(n, x + 10, y - 6); }
    const x = 200 + k * 90, y = 330 - k * 110;
    if (visible) { g.fillStyle = '#ffe14a'; g.fillRect(x - 6, y - 6, 12, 12); g.fillText(etiqueta, x + 12, y - 10); g.fillText('FL350', x + 12, y + 12);
      g.strokeStyle = '#ffe14a'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30, y - 36); g.stroke(); }
    else if (perdido && Math.floor(t * 3) % 2) { g.strokeStyle = '#ff4a3a'; g.lineWidth = 3; g.strokeRect(x - 22, y - 22, 44, 44); g.fillStyle = '#ff4a3a'; g.fillText('SIN SEÑAL', x - 50, y + 46); }
    tx.needsUpdate = true; } };
}
/** Sala de control de tráfico aéreo de noche: escritorio largo con 3 pantallas de radar (centro en x=0, z=-0.6, cara hacia +Z), luz azulada.
 *  Silla del controlador en (0, 0, 0.35). Devuelve {radar (la pantalla del centro), lados:[...]}. */
export function salaRadar(sc) {
  sc.background = new THREE.Color(0x03050a); sc.add(new THREE.HemisphereLight(0x46608a, 0x08080a, 0.35));
  M.caja(sc, 14, 0.1, 10, 0, -0.05, 0, M.mat(0x1d2026)); M.caja(sc, 14, 3.2, 0.2, 0, 1.6, -2.2, M.mat(0x22262e));
  M.caja(sc, 4.6, 0.08, 1.0, 0, 0.78, -0.75, M.mat(0x2e3138, { roughness: 0.5 })); M.caja(sc, 4.6, 0.75, 0.9, 0, 0.38, -0.8, M.mat(0x23262c));
  const radar = pantallaRadar(sc, 0.95, 0.95); radar.mesh.position.set(0, 1.35, -1.18); radar.mesh.rotation.x = -0.12;
  const lados = [-1.3, 1.3].map(x => { const r = pantallaRadar(sc, 0.85, 0.85); r.mesh.position.set(x, 1.3, -1.12); r.mesh.rotation.set(-0.12, -x * 0.3, 0); return r; });
  for (const x of [-1.3, 0, 1.3]) M.caja(sc, 1.0, 1.0, 0.08, x, 1.33, -1.24, M.mat(0x111317));
  const l = new THREE.PointLight(0x5cff9a, 3, 3.5, 1.5); l.position.set(0, 1.35, -0.5); sc.add(l);
  M.caja(sc, 0.5, 0.08, 0.5, 0, 0.48, 0.35, M.mat(0x15171b)); M.caja(sc, 0.5, 0.6, 0.08, 0, 0.82, 0.62, M.mat(0x15171b));
  for (let i = 0; i < 4; i++) M.caja(sc, 0.9, 0.04, 0.3, -1.5 + i * 1.0, 0.83, -0.4, M.mat(0x0e0f12));
  return { radar, lados };
}
/** Satélite de comunicaciones (cuerpo dorado, 2 paneles solares y antena parabólica que mira a -Y). Centro en el origen del grupo. */
export function satelite(sc, escala = 1) {
  const g = new THREE.Group(), oro = M.mat(0xc8a040, { metalness: 0.8, roughness: 0.35 }), panel = M.mat(0x1a2a6a, { metalness: 0.5, roughness: 0.3, emissive: 0x0a1a4a, emissiveIntensity: 0.4 });
  const c = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.6, 2.2), oro); g.add(c);
  for (const s of [1, -1]) { const brazo = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2, 6), M.mat(0xaaaaaa)); brazo.rotation.x = Math.PI / 2; brazo.position.z = s * 2; g.add(brazo);
    for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.06, 2.6), panel); p.position.set(0, 0, s * (4 + i * 2.7)); g.add(p);
      const marco = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.04, 0.08), M.mat(0xcccccc)); marco.position.set(0, 0.04, s * (4 + i * 2.7 + 1.3)); g.add(marco); } }
  const plato = new THREE.Mesh(new THREE.SphereGeometry(1.6, 24, 12, 0, Math.PI * 2, 0, 0.9), M.mat(0xe8e8e8, { side: THREE.DoubleSide, roughness: 0.4 })); plato.rotation.x = Math.PI; plato.position.y = -2.4; g.add(plato);
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.2, 6), M.mat(0xcccccc)); ant.position.y = -1.7; g.add(ant);
  g.scale.setScalar(escala); sc.add(g); return g;
}
/** Anillo de señal (onda que se expande): s.poner(pos, k 0..1, color). */
export function ondaSenal(sc, color = 0x5cffb0) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.04, 6, 64), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  sc.add(m); return { m, poner(pos, k, escala = 30) { m.position.copy(pos); m.scale.setScalar(0.1 + k * escala); m.material.opacity = k <= 0 || k >= 1 ? 0 : (1 - k) * 0.9; } };
}
/** Playa de piedras volcánicas oscuras con arena gris (tipo isla de La Reunión), mar a -Z (usa marNoche + marDia). Orilla en z≈-4. */
export function playaRocas(sc, { semilla = 9, n = 140 } = {}) {
  const arena = M.matTex(M.TEX.arena(), [10, 10], 0x77736a);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(120, 40, 60, 20), arena); p.rotation.x = -Math.PI / 2; p.position.set(0, 0.05, 14);
  p.position.y = 0; p.receiveShadow = true; sc.add(p);
  const az = _azar(semilla), roca = M.matTex(M.TEX.roca(), [1, 1], 0x3a3836);
  for (let i = 0; i < n; i++) { const r = 0.15 + az() * 0.55, m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), roca);
    m.position.set((az() - 0.5) * 50, r * 0.4, -3 + az() * 22); m.rotation.set(az() * 3, az() * 3, az() * 3); m.scale.y = 0.6; m.castShadow = true; m.receiveShadow = true; sc.add(m); }
  for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(4 + az() * 4, 1), roca); m.position.set(-60 + i * 16, 2, 34 + az() * 8); sc.add(m); }
  return p;
}
/** Pieza de ala (flaperón) blanca y sucia, ~2,5 x 1 m, con lapas. Acostada en el piso, centro en (x, z). */
export function flaperon(sc, x = 0, z = 0, giro = 0) {
  const g = new THREE.Group(), bl = M.mat(0xd8d4c6, { roughness: 0.8 });
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(2.6, 0); sh.lineTo(2.4, 0.95); sh.lineTo(0.15, 1.05); sh.closePath();
  const pz = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.18, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 }), bl); pz.rotation.x = -Math.PI / 2 + 0.12; pz.position.set(-1.3, 0.15, 0.5); pz.castShadow = true; g.add(pz);
  const az = _azar(4); for (let i = 0; i < 60; i++) { const l = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.05, 5), M.mat(0x6a6058)); l.position.set(-1.2 + az() * 2.4, 0.36, -0.4 + az() * 0.9); g.add(l); }
  g.position.set(x, 0, z); g.rotation.y = giro; sc.add(g); return g;
}
/** Fondo marino profundo y oscuro (barro con rocas) + robot submarino amarillo con focos que barre el fondo. r.mover(t, x) ; sonar visible. */
export function fondoMarino(sc, { semilla = 5 } = {}) {
  sc.background = new THREE.Color(0x00060c); sc.fog = new THREE.FogExp2(0x001018, 0.06); sc.add(new THREE.HemisphereLight(0x1a3a55, 0x000000, 0.25));
  const geo = new THREE.PlaneGeometry(200, 200, 80, 80); geo.rotateX(-Math.PI / 2); const a = geo.attributes.position, az = _azar(semilla);
  for (let i = 0; i < a.count; i++) a.setY(i, Math.sin(a.getX(i) * 0.15) * 0.4 + Math.sin(a.getZ(i) * 0.21) * 0.5 + az() * 0.15); geo.computeVertexNormals();
  const piso = new THREE.Mesh(geo, M.matTex(M.TEX.arena(), [30, 30], 0x5a5a50)); piso.receiveShadow = true; sc.add(piso);
  for (let i = 0; i < 60; i++) { const r = 0.2 + az() * 1.2, m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), M.matTex(M.TEX.roca(), [1, 1], 0x4a4842)); m.position.set((az() - 0.5) * 80, 0.1, (az() - 0.5) * 80); m.castShadow = true; sc.add(m); }
  const g = new THREE.Group(), am = M.mat(0xf2c21a, { roughness: 0.4, metalness: 0.2 });
  const cu = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 3.6, 8, 16), am); cu.rotation.z = Math.PI / 2; cu.castShadow = true; g.add(cu);
  const aleta = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.9, 0.06), M.mat(0x222222)); aleta.position.set(-2.1, 0.4, 0); g.add(aleta);
  const helice = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.12), M.mat(0x333333)); helice.position.set(-2.5, 0, 0); g.add(helice);
  const foco = new THREE.SpotLight(0xdfefff, 220, 22, 0.55, 0.5, 1.2); foco.position.set(2.1, -0.2, 0); const tg = new THREE.Object3D(); tg.position.set(8, -6, 0); g.add(tg); foco.target = tg; foco.castShadow = true; g.add(foco);
  cono(g, 2.1, -0.2, 0, 9, 3.2, 0xbfe0ff, 0.06, [0, 0, Math.PI / 2 + 0.6]);
  const brillo = brilloSprite('#e8f4ff', 1.2, 0.95); brillo.position.set(2.3, -0.2, 0); g.add(brillo);
  const pl = new THREE.PointLight(0xfff0c0, 8, 6, 1.5); pl.position.set(0, 1.5, 2); g.add(pl);
  const son = new THREE.Mesh(new THREE.PlaneGeometry(1, 30), new THREE.MeshBasicMaterial({ color: 0x40ffb0, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  son.rotation.x = -Math.PI / 2; son.position.y = 0.15; sc.add(son);
  sc.add(g);
  return { robot: g, mover(t, x = 0, z = 0) { g.position.set(x, 4 + Math.sin(t * 0.8) * 0.15, z); helice.rotation.x = t * 30; son.position.set(x - 1, 0.15, z); son.material.opacity = 0.12 + 0.1 * Math.abs(Math.sin(t * 4)); } };
}
/** Velero pequeño de un mástil (sloop de ~6,5 m, casco blanco, vela mayor y foque). Proa hacia +X. v.escorar(rad). */
export function velero(sc, { color = 0xf2f0ea } = {}) {
  const g = new THREE.Group(), bl = M.mat(color, { roughness: 0.5 }), ma = M.mat(0x9a9a9a, { metalness: 0.6, roughness: 0.4 }), ve = M.mat(0xf0ece0, { roughness: 1, side: THREE.DoubleSide });
  const casco = new THREE.Shape(); casco.moveTo(-3.2, 0.9); casco.lineTo(3.4, 0.9); casco.quadraticCurveTo(3.2, -0.1, 2.2, -0.4); casco.lineTo(-2.8, -0.4); casco.lineTo(-3.2, 0.9);
  for (const s of [1, -1]) { const c = new THREE.Mesh(new THREE.ExtrudeGeometry(casco, { depth: 0.05, bevelEnabled: false }), bl); c.position.z = s * 1.1; c.castShadow = true; g.add(c); }
  const fondo = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.1, 2.1), bl); fondo.position.set(-0.3, -0.35, 0); g.add(fondo);
  const cub = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.08, 2.2), M.mat(0xc9b48a, { roughness: 0.8 })); cub.position.set(0, 0.88, 0); g.add(cub);
  const proa = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.3, 2.2), bl); proa.position.set(3.35, 0.25, 0); g.add(proa);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.55, 1.5), bl); cab.position.set(0.2, 1.2, 0); g.add(cab);
  const mastil = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 9, 8), ma); mastil.position.set(1.0, 5.4, 0); g.add(mastil);
  const botav = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.6, 6), ma); botav.rotation.z = Math.PI / 2; botav.position.set(-0.8, 1.9, 0); g.add(botav);
  const m1 = new THREE.Shape(); m1.moveTo(0, 0); m1.lineTo(-3.5, 0); m1.lineTo(0, 7.6); m1.closePath();
  const vm = new THREE.Mesh(new THREE.ShapeGeometry(m1), ve); vm.position.set(0.95, 1.95, 0.02); vm.castShadow = true; g.add(vm);
  const f1 = new THREE.Shape(); f1.moveTo(0, 0); f1.lineTo(2.6, 0); f1.lineTo(0, 7.2); f1.closePath();
  const fq = new THREE.Mesh(new THREE.ShapeGeometry(f1), ve); fq.position.set(1.1, 1.6, 0.02); g.add(fq);
  const luz = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), emis(0xffffff, 6)); luz.position.set(1.0, 9.9, 0); g.add(luz);
  sc.add(g); return g;
}
/** Barco carguero grande lejano (casco oscuro, contenedores de colores, puente blanco a popa con luces). Proa +X, largo ~120 m. */
export function carguero(sc) {
  const g = new THREE.Group(), add = (w, h, d, x, y, z, mm) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm); b.position.set(x, y, z); b.castShadow = true; g.add(b); return b; };
  add(120, 9, 18, 0, 0, 0, M.mat(0x1f2a33, { roughness: 0.6 })); add(120, 2, 18.2, 0, -3.5, 0, M.mat(0x7a1e1a));
  const proa = new THREE.Mesh(new THREE.ConeGeometry(9, 14, 3), M.mat(0x1f2a33)); proa.rotation.z = -Math.PI / 2; proa.position.set(66, 0.5, 0); g.add(proa);
  const cols = [0xb23a2a, 0x2a5aa0, 0xd8a030, 0x3a8a4a, 0x8a8a8a, 0xe06a20], az = _azar(12);
  for (let i = 0; i < 16; i++) for (let k = 0; k < 3; k++) add(5.6, 2.5, 16, 50 - i * 6, 5.8 + k * 2.6, 0, M.mat(cols[Math.floor(az() * cols.length)], { roughness: 0.7 }));
  add(10, 14, 16, -52, 11, 0, M.mat(0xe8e6de)); for (let k = 0; k < 4; k++) add(10.2, 0.8, 16.2, -52, 7 + k * 3, 0, emis(0xffe8b0, 0.6));
  sc.add(g); return g;
}
/** Hoja de impresora de computadora de los 70 (papel pautado) con columnas de letras y números; marca opcional en rojo "6EQUJ5" encerrado.
 *  h.circulo(k 0..1) dibuja el círculo y la palabra a mano. Acostada (cara arriba) en (x,y,z). */
export function hojaImpresa(sc, x = 0, y = 0.8, z = 0, { ancho = 0.5, marca = '6EQUJ5', palabra = 'Wow!' } = {}) {
  const c = document.createElement('canvas'); c.width = 600; c.height = 800; const g = c.getContext('2d'); const az = _azar(21);
  g.fillStyle = '#f2f0e4'; g.fillRect(0, 0, 600, 800); for (let i = 0; i < 800; i += 40) { g.fillStyle = '#dfe9d6'; g.fillRect(0, i, 600, 20); }
  for (let i = 0; i < 800; i += 30) { g.fillStyle = '#bbb'; g.beginPath(); g.arc(12, i + 15, 5, 0, 6.3); g.fill(); g.beginPath(); g.arc(588, i + 15, 5, 0, 6.3); g.fill(); }
  g.fillStyle = '#222'; g.font = 'bold 24px monospace'; const cx = 300, cy = 400;
  for (let l = 0; l < 32; l++) for (let k = 0; k < 10; k++) { const yy = 40 + l * 24, xx = 50 + k * 50;
    if (k === 4 && l >= 12 && l <= 17) continue;
    const v = az(); g.fillText(v < 0.55 ? '1' : v < 0.75 ? '2' : v < 0.85 ? '3' : ' ', xx, yy); }
  g.font = 'bold 26px monospace'; marca.split('').forEach((ch, i) => g.fillText(ch, 250, 40 + (12 + i) * 24));
  const img = g.getImageData(0, 0, 600, 800);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(ancho, ancho * 4 / 3), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; sc.add(m);
  const ex = 258, ey = 40 + 14.5 * 24 - 8;
  return { m, circulo(k) { g.putImageData(img, 0, 0);
      if (k > 0) { g.strokeStyle = '#c0161c'; g.lineWidth = 6; g.beginPath(); g.ellipse(ex, ey, 26, 86, 0.03, -1.2, -1.2 + Math.min(1, k * 1.4) * 6.5); g.stroke(); }
      if (k > 0.7) { g.fillStyle = '#c0161c'; g.font = 'italic bold 60px Georgia, serif'; const n = Math.ceil(palabra.length * Math.min(1, (k - 0.7) / 0.3)); g.save(); g.translate(150, ey + 40); g.rotate(-0.25); g.fillText(palabra.slice(0, n), -110, 0); g.restore(); }
      t.needsUpdate = true; } };
}
/** Balsa salvavidas redonda inflable (tubos negros, piso, toldo naranja abierto adelante), diámetro ~1,9 m. Centro en el origen; piso en y≈0.1. */
export function balsaRedonda(sc, { toldo = true } = {}) {
  const g = new THREE.Group(), ne = M.mat(0x1c1d1f, { roughness: 0.5 }), na = M.mat(0xe0601a, { roughness: 0.8, side: THREE.DoubleSide });
  for (const [y, r] of [[0.18, 0.95], [0.48, 0.95]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.16, 12, 40), ne); t.rotation.x = Math.PI / 2; t.position.y = y; t.castShadow = true; g.add(t); }
  const piso = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.05, 32), ne); piso.position.y = 0.05; g.add(piso);
  if (toldo) { const d = new THREE.Mesh(new THREE.SphereGeometry(1.0, 24, 12, Math.PI * 0.35, Math.PI * 1.3, 0, Math.PI / 2), na); d.position.y = 0.55; d.scale.y = 1.15; d.castShadow = true; g.add(d);
    const arco = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.05, 8, 24, Math.PI), ne); arco.position.y = 0.55; arco.rotation.y = Math.PI * 0.35 + Math.PI / 2; g.add(arco); }
  sc.add(g); return g;
}
/** Ballena (silueta oscura simple, cola con aletas). Nariz hacia +X, largo ~12 m. b.userData.cola = pivote de la cola (rotation.z). */
export function ballena(sc) {
  const g = new THREE.Group(), m = M.mat(0x3a4650, { roughness: 0.5 });
  const c = new THREE.Mesh(new THREE.SphereGeometry(1.6, 24, 16), m); c.scale.set(4, 1, 1.1); g.add(c);
  const piv = new THREE.Group(); piv.position.x = -6; g.add(piv);
  const pe = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.35, 3, 12), m); pe.rotation.z = Math.PI / 2; pe.position.x = -1.5; piv.add(pe);
  const al = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.15, 4.2), m); al.position.x = -3.2; piv.add(al);
  for (const s of [1, -1]) { const a = new THREE.Mesh(new THREE.BoxGeometry(2, 0.12, 0.8), m); a.position.set(1.5, -0.8, s * 1.6); a.rotation.y = s * 0.5; g.add(a); }
  g.userData.cola = piv; g.traverse(o => { if (o.isMesh) o.castShadow = true; }); sc.add(g); return g;
}

// ======================= 26-nov: molino de viento de granja (1890), nave en forma de puro (1897), estallido de fuego y humo =======================
/** Molino de viento de granja (tipo americano de 1890: torre de madera de 4 patas, rueda de aspas y cola), ~9 m.
 *  Devuelve {g, rueda, cabeza, mover(t, vel), romper(k)}: romper(0..1) hace caer la cabeza y la rueda. */
export function molinoViento(sc, x = 0, z = 0, { alto = 9 } = {}) {
  const g = new THREE.Group(), mad = M.mat(0x6a5238, { roughness: 0.95 }), met = M.mat(0x5a5a58, { metalness: 0.6, roughness: 0.5 });
  const b = 1.4, a = 0.35;
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.14, alto, 0.14), mad); p.position.set(sx * (b + a) / 2, alto / 2, sz * (b + a) / 2);
    p.rotation.set(-sz * Math.atan((b - a) / 2 / alto), 0, sx * Math.atan((b - a) / 2 / alto)); g.add(p);
  }
  for (let i = 1; i < 5; i++) { const y = i * alto / 5, w = b - (b - a) * (y / alto); for (const r of [0, Math.PI / 2]) for (const sg of [1, -1]) {
    const tr = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.08, 0.08), mad); tr.position.set(r ? sg * w / 2 : 0, y, r ? 0 : sg * w / 2); tr.rotation.y = r; g.add(tr); } }
  const cabeza = new THREE.Group(); cabeza.position.set(0, alto + 0.2, 0); g.add(cabeza);
  const caja = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.45, 0.45), met); cabeza.add(caja);
  const cola = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.9, 0.04), M.mat(0x8a3020, { roughness: 0.8 })); cola.position.set(-1.6, 0.2, 0); cabeza.add(cola);
  const brazo = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 0.06), met); brazo.position.set(-0.8, 0.1, 0); cabeza.add(brazo);
  const rueda = new THREE.Group(); rueda.position.set(0.6, 0, 0); cabeza.add(rueda);
  for (let i = 0; i < 18; i++) { const as = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.4, 0.32), M.mat(0x9a9a92, { metalness: 0.4, roughness: 0.6 }));
    const q = new THREE.Group(); q.rotation.x = i / 18 * Math.PI * 2; as.position.y = 1.0; as.rotation.y = 0.5; q.add(as); rueda.add(q); }
  const aro = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.03, 6, 40), met); aro.rotation.y = Math.PI / 2; rueda.add(aro);
  const bomba = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, alto, 6), met); bomba.position.y = alto / 2; g.add(bomba);
  const pozo = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.75, 0.6, 18), M.matTex(M.TEX.ladrillo(), [2, 1], 0x9a8a78)); pozo.position.y = 0.3; g.add(pozo);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  g.position.set(x, 0, z); sc.add(g);
  return { g, rueda, cabeza, mover(t, vel = 1) { rueda.rotation.x = t * vel; },
    romper(k) { const c = Math.min(1, k); cabeza.position.set(c * 2.2, alto + 0.2 - (alto - 0.4) * c * c, c * 0.8); cabeza.rotation.set(c * 1.6, 0, -c * 2.4); } };
}
/** Nave en forma de puro (cigarro) de los relatos de 1897: casco metálico, góndola debajo y luces. Frente hacia +X, ~10 m. */
export function naveCigarro(sc, escala = 1) {
  const g = new THREE.Group(), met = M.mat(0x8f8f88, { metalness: 0.7, roughness: 0.35 });
  const c = new THREE.Mesh(new THREE.SphereGeometry(1.2, 28, 16), met); c.scale.set(4.2, 1, 1); g.add(c);
  const gon = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.6, 0.8), M.mat(0x3a3430, { metalness: 0.4, roughness: 0.6 })); gon.position.y = -1.25; g.add(gon);
  for (const x of [-0.9, 0, 0.9]) { const v = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.25, 0.82), emis(0xffd890, 2)); v.position.set(x, -1.25, 0); g.add(v); }
  for (const s of [1, -1]) { const al = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.05, 1.6), met); al.position.set(-4.2, 0, s * 0.9); g.add(al);
    const al2 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.6, 0.05), met); al2.position.set(-4.2, s * 0.9, 0); g.add(al2); }
  const luz = brilloSprite('#ffe6a0', 3, 0.9); luz.position.set(5.1, 0, 0); g.add(luz);
  const foco = new THREE.PointLight(0xffd890, 60, 25, 1.5); foco.position.set(0, -1.6, 0); g.add(foco);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.scale.setScalar(escala); sc.add(g); return g;
}
/** Explosión de fuego y humo en un punto: e.poner(k) con k = segundos desde el estallido (negativo = nada). */
export function estallido(sc, x, y, z, { tam = 6, n = 26 } = {}) {
  const fu = []; let s = 5; const az = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < n; i++) { const sp = brilloSprite(i % 3 ? '#ff8a2a' : '#fff0c0', 1, 1); sp.userData = { d: new THREE.Vector3(az() - 0.5, az() * 0.8, az() - 0.5).normalize(), v: 0.5 + az() }; sc.add(sp); fu.push(sp); }
  const humo = nubePolvo(sc, x, y - 0.5, z, 30, tam);
  const luz = new THREE.PointLight(0xff8a3a, 0, 60, 1.4); luz.position.set(x, y, z); sc.add(luz);
  return { poner(k) { fu.forEach(sp => { const u = sp.userData; sp.visible = k > 0 && k < 1.6;
      sp.position.set(x + u.d.x * k * tam * u.v, y + u.d.y * k * tam * u.v, z + u.d.z * k * tam * u.v); sp.scale.setScalar(tam * (0.3 + k) * u.v); sp.material.opacity = Math.max(0, 1 - k / 1.6); });
    luz.intensity = k > 0 ? 900 * Math.max(0, 1 - k / 1.2) : 0; humo.poner(k > 0 ? k * 0.9 : -1); } };
}

// ======================= 27-nov: aldea africana de chozas redondas (Camerún), lago en cráter, nube de gas que baja pegada al suelo =======================
/** Aldea de chozas redondas de barro con techo de paja cónico, en un valle con cerros verdes. noche=true: cielo oscuro y ventanas cálidas.
 *  Centro (0,0); las chozas quedan a los lados de un camino de tierra a lo largo de Z. Devuelve {chozas}. */
export function aldeaAfricana(sc, { noche = true, semilla = 6, n = 12 } = {}) {
  if (noche) { M.cielo(sc, '#04060e', '#1c2640'); sc.fog = new THREE.FogExp2(0x0e1424, 0.022);
    sc.add(new THREE.HemisphereLight(0x6a7ab0, 0x141210, 0.7)); const l = new THREE.DirectionalLight(0x9fb2ff, 0.9); l.position.set(-15, 25, 10); l.castShadow = true; l.shadow.mapSize.set(2048, 2048);
    Object.assign(l.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30 }); sc.add(l); }
  else { M.cielo(sc, '#9aa8b4', '#e4e2da'); sc.fog = new THREE.Fog(0xd6d6d0, 20, 120); M.luces(sc, { sol: 1.4, cielo_: 1.1, dir: [10, 20, 8], color: 0xfff0dc }); }
  M.caja(sc, 300, 0.2, 300, 0, -0.1, 0, M.matTex(M.TEX.arena(), [60, 60], noche ? 0x3a4a2a : 0x6a7a44));
  M.caja(sc, 4, 0.03, 300, 0, 0.01, 0, M.matTex(M.TEX.arena(), [2, 60], noche ? 0x5a4a38 : 0xa08060));
  const az = _azar(semilla), barro = M.mat(0x8a5a3a, { roughness: 1 }), paja = M.mat(0x9a8050, { roughness: 1, flatShading: true }), chozas = [];
  for (let i = 0; i < n; i++) { const lado = i % 2 ? 1 : -1, x = lado * (5 + az() * 6), z = 8 - Math.floor(i / 2) * 7 - az() * 2, r = 1.6 + az() * 0.6, g = new THREE.Group();
    const p = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 2.2, 18), barro); p.position.y = 1.1; p.castShadow = true; p.receiveShadow = true; g.add(p);
    const t = new THREE.Mesh(new THREE.ConeGeometry(r * 1.35, 2.2, 18), paja); t.position.y = 3.2; t.castShadow = true; g.add(t);
    const pu = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.5), noche && az() < 0.6 ? emis(0xffa040, 1.4) : M.mat(0x1a120c)); pu.position.set(0, 0.75, r + 0.01); g.add(pu);
    g.position.set(x, 0, z); g.rotation.y = lado > 0 ? -Math.PI / 2 : Math.PI / 2; sc.add(g); chozas.push(g); }
  for (let i = 0; i < 12; i++) { const a = az() * 6.28, R = 70 + az() * 40, h = 25 + az() * 30; const c = new THREE.Mesh(new THREE.SphereGeometry(h, 14, 10), M.mat(noche ? 0x1c2a1c : 0x4a6a3a, { flatShading: true })); c.scale.y = 0.45; c.position.set(Math.cos(a) * R, -h * 0.1, Math.sin(a) * R); sc.add(c); }
  return { chozas };
}
/** Nube de gas blanquecina que baja pegada al suelo como un río (dirección -Z por defecto). n.mover(t): t = segundos desde que llega.
 *  Avanza desde (x, z0) hacia z0 - vel*t, con ancho a. */
export function neblinaRasante(sc, { x = 0, z0 = 30, vel = 6, ancho = 16, n = 90, color = 'rgba(220,226,232,0.85)', op = 0.55 } = {}) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, color); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const tx = new THREE.CanvasTexture(c), az = _azar(11), ps = [];
  for (let i = 0; i < n; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0 }));
    sp.userData = { dx: (az() - 0.5) * ancho, dz: az() * 18, y: 0.4 + az() * 1.6, s: 3 + az() * 4, w: az() * 6 }; sc.add(sp); ps.push(sp); }
  return { mover(t) { const frente = z0 - vel * t; ps.forEach(sp => { const u = sp.userData, z = frente + u.dz;
    sp.position.set(x + u.dx + Math.sin(t * 0.7 + u.w) * 0.6, u.y + Math.sin(t + u.w) * 0.15, z); sp.scale.setScalar(u.s * (1 + 0.1 * Math.sin(t + u.w)));
    sp.material.opacity = op * Math.min(1, Math.max(0, (z0 + 4 - z) / 6)); }); } };
}
/** Lago redondo dentro de un cráter (paredes empinadas), de noche o de día. Centro (0,0), radio r. l.burbujas(t, k): el agua se agita (k 0..1). */
export function lagoCrater(sc, { r = 30, noche = true, color = 0x1a3a4a } = {}) {
  if (noche) { M.cielo(sc, '#03050c', '#1a2238'); sc.fog = new THREE.FogExp2(0x0c1222, 0.01); sc.add(new THREE.HemisphereLight(0x7080b0, 0x121010, 0.8));
    const l = new THREE.DirectionalLight(0xa0b4ff, 1.1); l.position.set(-30, 40, 20); sc.add(l); }
  else { M.cielo(sc, '#8aa6c4', '#e2e6e2'); sc.fog = new THREE.Fog(0xd0d8dc, 40, 220); M.luces(sc, { sol: 1.8, cielo_: 1.1, dir: [20, 30, 10] }); }
  const geo = new THREE.CircleGeometry(r, 64, 0, Math.PI * 2); geo.rotateX(-Math.PI / 2);
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(r * 2.2, r * 2.2, 70, 70).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color, roughness: 0.2, metalness: 0.4, flatShading: true })); sc.add(agua);
  const base = agua.geometry.attributes.position.array.slice();
  const pared = new THREE.Mesh(new THREE.CylinderGeometry(r * 2.2, r * 1.02, r * 0.6, 48, 4, true), M.mat(noche ? 0x24301e : 0x4a6a34, { side: THREE.DoubleSide, flatShading: true, roughness: 1 }));
  const pp = pared.geometry.attributes.position; const az = _azar(4); for (let i = 0; i < pp.count; i++) { pp.setX(i, pp.getX(i) * (1 + (az() - 0.5) * 0.06)); pp.setZ(i, pp.getZ(i) * (1 + (az() - 0.5) * 0.06)); }
  pared.geometry.computeVertexNormals(); pared.position.y = r * 0.3 - 0.2; sc.add(pared);
  return { agua, burbujas(t, k = 0) { const a = agua.geometry.attributes.position.array;
    for (let i = 0; i < a.length; i += 3) { const x = base[i], z = base[i + 2], d = Math.hypot(x, z); a[i + 1] = 0.08 * Math.sin(x * 0.3 + t) + k * Math.max(0, 1 - d / (r * 0.6)) * (0.9 * Math.sin(d * 0.8 - t * 6) + 0.4 * Math.sin(x * 1.3 + t * 9)); }
    agua.geometry.attributes.position.needsUpdate = true; agua.geometry.computeVertexNormals(); } };
}

// ======================= 27-nov: paso Diátlov — ladera nevada con pendiente, carpa larga de lona (con cortes), cedro grande =======================
/** Ladera nevada de montaña (sube hacia -Z con `incl` grados), con un escalón plano cavado en (0,0) para la carpa y el bosque abajo (+Z).
 *  noche=true: luna azul; 'dia': cielo gris claro. Devuelve {nieve(t)} (copos con viento) y la función alto(z) de la ladera. */
export function laderaNevada(sc, { noche = true, incl = 16, bosque = 34, viento = 1, semilla = 8 } = {}) {
  if (noche) { M.cielo(sc, '#03050c', '#1a2236'); sc.fog = new THREE.FogExp2(0x101828, 0.03);
    sc.add(new THREE.HemisphereLight(0x8ea4d8, 0x1a1c22, 0.9)); }
  else { M.cielo(sc, '#8a96a6', '#dfe3e8'); sc.fog = new THREE.FogExp2(0xc8ced6, 0.018); sc.add(new THREE.HemisphereLight(0xeef2ff, 0x6a6a70, 1.0)); }
  const l = new THREE.DirectionalLight(noche ? 0x9fb4ff : 0xfff4e8, noche ? 1.3 : 1.6); l.position.set(-14, 26, 10); l.castShadow = true; l.shadow.mapSize.set(2048, 2048);
  Object.assign(l.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25, near: 1, far: 90 }); sc.add(l);
  const nv = M.mat(noche ? 0xb8c4d8 : 0xe8ecf2, { roughness: 0.95, flatShading: true }), tg = Math.tan(incl * Math.PI / 180);
  const alto = z => (z < -1.6 ? (-1.6 - z) * tg + 0.0 : z > 1.6 ? -(z - 1.6) * tg : 0);
  const geo = new THREE.PlaneGeometry(120, 140, 90, 110); geo.rotateX(-Math.PI / 2);
  const pa = geo.attributes.position, az = _azar(semilla);
  for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), z = pa.getZ(i); const cerca = Math.abs(x) < 2.8 && Math.abs(z) < 2.2;
    pa.setY(i, (cerca ? 0 : alto(z)) + (cerca ? 0 : Math.sin(x * 0.4) * 0.12 + Math.cos(z * 0.5 + x * 0.2) * 0.1 + (az() - 0.5) * 0.06)); }
  geo.computeVertexNormals(); const piso = new THREE.Mesh(geo, nv); piso.receiveShadow = true; sc.add(piso);
  const tr = M.mat(0x1e1a16, { roughness: 1 }), ho = M.mat(noche ? 0x14221a : 0x24362a, { roughness: 1 });
  for (let i = 0; i < 160; i++) { const x = (az() - 0.5) * 110, z = bosque + az() * 50, h = 7 + az() * 8, g = new THREE.Group();
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.3, h, 6), tr); t.position.y = h / 2; g.add(t);
    for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(2 - k * 0.5, 3, 8), ho); c.position.y = h * 0.4 + k * 1.6; c.castShadow = true; g.add(c); }
    g.position.set(x, alto(z) - 0.2, z); sc.add(g); }
  const n = 2500, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) p.set([(az() - 0.5) * 40, az() * 14, (az() - 0.5) * 40], i * 3);
  const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const copos = new THREE.Points(gg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.06, transparent: true, opacity: 0.8 * viento, depthWrite: false })); sc.add(copos);
  return { alto, piso, nieve(t) { copos.position.set(((t * 6 * viento) % 20) - 10, -((t * 2) % 7), 0); } };
}
/** Carpa larga de lona (tipo carpa de expedición de los años 50), cumbrera a lo largo de X, largo ~4 m. cortes: n tajos negros en el
 *  costado que mira a +Z; hundida 0..1: el techo cede y queda cubierta de nieve. Devuelve el grupo. */
export function carpaLarga(sc, x = 0, z = 0, { largo = 4.2, cortes = 0, hundida = 0, color = 0xb8a888, noche = true } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); sc.add(g);
  const alto = 1.25 * (1 - 0.55 * hundida), sh = new THREE.Shape(); sh.moveTo(-1.0, 0); sh.lineTo(1.0, 0); sh.lineTo(0.1 * hundida, alto); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: largo, bevelEnabled: false }); geo.translate(0, 0, -largo / 2); geo.rotateY(Math.PI / 2);
  const lona = new THREE.Mesh(geo, M.mat(color, { roughness: 1, side: THREE.DoubleSide })); lona.castShadow = true; lona.receiveShadow = true; g.add(lona);
  for (const xx of [-largo / 2 - 0.05, largo / 2 + 0.05]) { const pal = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, alto + 0.3, 6), M.mat(0x5a4632)); pal.position.set(xx, (alto + 0.3) / 2, 0); g.add(pal); }
  const negro = M.mat(0x050505);
  const nz = alto, ny = 1, nl = Math.hypot(nz, ny);
  for (let i = 0; i < cortes; i++) { const c = new THREE.Mesh(new THREE.PlaneGeometry(0.06 + (i % 2) * 0.05, 0.45 + (i % 3) * 0.12), negro);
    const xx = -largo / 2 + 0.6 + i * (largo - 1.2) / Math.max(1, cortes - 1), y = alto * 0.45, zz = 1 - 0.45;
    c.position.set(xx, y + ny / nl * 0.012, zz + nz / nl * 0.012); c.lookAt(xx, y + ny / nl, zz + nz / nl); c.rotateZ((i % 2 ? 0.25 : -0.2)); g.add(c); }
  if (hundida > 0) { const nm = M.mat(noche ? 0xb8c4d8 : 0xf0f2f6, { roughness: 1, flatShading: true });
    for (let i = 0; i < 7; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 6), nm); c.scale.set(1.3, 0.35 * hundida + 0.1, 0.9);
      c.position.set(-largo / 2 + 0.4 + i * (largo - 0.8) / 6, alto * (0.55 + 0.25 * Math.sin(i * 2.3)), -0.35 + 0.3 * Math.cos(i * 1.7)); c.castShadow = true; g.add(c); }
    const banco = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 8), nm); banco.scale.set(largo * 0.6, 0.35, 0.8); banco.position.set(0, 0.05, -1.2); g.add(banco); }
  return g;
}
/** Cedro siberiano grande (tronco grueso, ramas bajas quebradas). */
export function cedroGrande(sc, x = 0, z = 0, { h = 16 } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); sc.add(g);
  const tr = M.mat(0x3a2c22, { roughness: 1 }), ho = M.mat(0x1a2a1e, { roughness: 1 });
  const t = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.6, h, 10), tr); t.position.y = h / 2; t.castShadow = true; g.add(t);
  for (let k = 0; k < 6; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(3.4 - k * 0.45, 3.2, 10), ho); c.position.y = 6 + k * 1.8; c.castShadow = true; g.add(c); }
  for (let k = 0; k < 7; k++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.07, 0.9 + (k % 3) * 0.3, 5), tr); r.position.set(Math.cos(k * 1.7) * 0.5, 1.6 + k * 0.5, Math.sin(k * 1.7) * 0.5);
    r.rotation.set(Math.sin(k) * 0.8, k, 1.2); g.add(r); }
  return g;
}

// ======================= 28-nov: nave cohete tipo SpaceShipTwo, morrión español, cerro árido mexicano =======================
/** Nave cohete blanca tipo SpaceShipTwo (frente hacia +X): fuselaje con ventanillas, ala y dos colas que se "emplumen"
 *  (n.colas[i].rotation.z = 0..1.1). n.motor(encendido, t) pone el fuego y el humo detrás (llamar después de mover la nave). */
export function naveCohete(sc) {
  const blanco = M.mat(0xf2f2f0, { roughness: 0.35, metalness: 0.1 }), oscuro = M.mat(0x1a1f2a, { roughness: 0.2, metalness: 0.5 }), azulV = M.mat(0x2a3a8a, { roughness: 0.4 });
  const nave = new THREE.Group(); sc.add(nave);
  const fus = new THREE.Mesh(new THREE.CapsuleGeometry(0.75, 6.5, 8, 18), blanco); fus.rotation.z = Math.PI / 2; fus.castShadow = true; nave.add(fus);
  const nariz = new THREE.Mesh(new THREE.ConeGeometry(0.72, 1.6, 18), blanco); nariz.rotation.z = -Math.PI / 2; nariz.position.x = 4.3; nave.add(nariz);
  for (let i = 0; i < 6; i++) { const v = new THREE.Mesh(new THREE.CircleGeometry(0.17, 14), oscuro); v.position.set(2.2 - i * 0.85, 0.15, 0.74); nave.add(v); const v2 = v.clone(); v2.position.z = -0.74; v2.rotation.y = Math.PI; nave.add(v2); }
  const franja = new THREE.Mesh(new THREE.BoxGeometry(5, 0.12, 1.52), azulV); franja.position.set(-0.5, -0.25, 0); nave.add(franja);
  const ala = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 8.2), blanco); ala.position.set(-1.9, -0.35, 0); ala.castShadow = true; nave.add(ala);
  const colas = [];
  for (const sz of [1, -1]) { const piv = new THREE.Group(); piv.position.set(-2.8, -0.3, sz * 3.6); nave.add(piv);
    const bo = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.3, 0.32), blanco); bo.position.set(-1.6, 0, 0); piv.add(bo);
    const al = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.2, 0.12), blanco); al.position.set(-3.2, 0.9, 0); piv.add(al);
    const est = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 1.0), blanco); est.position.set(-3.3, -0.05, -sz * 0.4); piv.add(est); colas.push(piv); }
  const tobera = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.55, 0.6, 16), oscuro); tobera.rotation.z = Math.PI / 2; tobera.position.x = -4.1; nave.add(tobera);
  const fuego = []; for (let i = 0; i < 14; i++) { const f = brilloSprite(i < 3 ? '#fff4d0' : i < 7 ? '#ff9a30' : '#ff5a10', 1.6 + i * 0.25, 1.0 - i * 0.05); sc.add(f); fuego.push(f); }
  const humo = []; for (let i = 0; i < 26; i++) { const h = brilloSprite('#e8e4dc', 2.5 + i * 0.35, 0.22); h.material.blending = THREE.NormalBlending; sc.add(h); humo.push(h); }
  return { nave, colas, blanco, azulV, motor(on, t) { nave.updateMatrixWorld(true); const d = new THREE.Vector3(-1, 0, 0).applyQuaternion(nave.quaternion), p0 = new THREE.Vector3(-4.4, 0, 0).applyMatrix4(nave.matrixWorld);
    fuego.forEach((f, i) => { f.visible = on; f.position.copy(p0).addScaledVector(d, i * 0.55); f.scale.setScalar((1.6 + i * 0.25) * (0.9 + 0.15 * Math.sin(t * 40 + i))); });
    humo.forEach((h, i) => { h.visible = on; h.position.copy(p0).addScaledVector(d, 8 + i * 2.2); h.position.y += Math.sin(i) * 0.4; }); } };
}
/** Morrión (casco español del siglo XVI) de metal sobre la cabeza de una persona. m.seguir() después de setTime. */
export function morrion(sc, p, escala = 0.78) {
  const metal = M.mat(0x9a9a94, { metalness: 0.85, roughness: 0.35 }), g = new THREE.Group(); g.scale.setScalar(escala);
  const cu = new THREE.Mesh(new THREE.SphereGeometry(0.12, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), metal); cu.scale.set(0.95, 1.15, 1.1); g.add(cu);
  const al = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.025, 6, 24), metal); al.rotation.x = Math.PI / 2; al.scale.set(0.9, 1.25, 1); g.add(al);
  const cr = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.06, 0.2), metal); cr.position.y = 0.13; g.add(cr); sc.add(g);
  const v = new THREE.Vector3();
  return { g, seguir(dy = 0.13) { p.updateMatrixWorld(true); p.getObjectByName('Bip01_Head').getWorldPosition(v); g.position.set(v.x, v.y + dy, v.z); g.rotation.y = p.rotation.y; } };
}
/** Cerro árido mexicano al amanecer (tierra seca, piedras, nopales y magueyes), con un cerro grande al fondo (-Z) y otro detrás (+Z).
 *  Deja libre un camino a lo largo de Z en x≈0. Útil para el Tepeyac, el desierto de Sonora, etc. */
export function cerroArido(sc, { semilla = 7 } = {}) {
  M.cielo(sc, '#40527e', '#f6b27a'); sc.fog = new THREE.Fog(0xe8b08a, 18, 120);
  sc.add(new THREE.HemisphereLight(0xffe2c4, 0x5a4030, 0.75));
  const sol = new THREE.DirectionalLight(0xffb27a, 2.4); sol.position.set(-25, 9, -12); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); sc.add(sol);
  M.caja(sc, 300, 0.2, 300, 0, -0.1, 0, M.matTex(M.TEX.arena(), [60, 60], 0x9a7a52));
  const az = _azar(semilla);
  const cerro = new THREE.Mesh(new THREE.SphereGeometry(30, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), M.matTex(M.TEX.arena(), [12, 6], 0x8f6e48)); cerro.scale.set(1, 0.32, 1); cerro.position.set(4, -0.2, -38); cerro.receiveShadow = true; sc.add(cerro);
  const c2 = cerro.clone(); c2.position.set(-6, -0.2, 46); sc.add(c2);
  const piedra = M.mat(0x6e6256, { flatShading: true, roughness: 1 }), verde = M.mat(0x4f6a3a, { flatShading: true, roughness: 1 }), maguey = M.mat(0x6f8a6a, { flatShading: true, roughness: 0.9 });
  for (let i = 0; i < 120; i++) { const x = (az() - 0.5) * 50, z = 6 - az() * 40; if (Math.abs(x) < 1.6 && z > -14) continue;
    const r = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1 + az() * 0.45, 0), piedra); r.position.set(x, 0.05, z); r.scale.y = 0.6; r.castShadow = true; sc.add(r); }
  const nopal = (x, z) => { const g = new THREE.Group(); for (let k = 0; k < 5; k++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), verde); p.scale.set(1, 1.3, 0.25); p.position.set((k % 3 - 1) * 0.22, 0.25 + Math.floor(k / 3) * 0.38 + (k % 2) * 0.05, 0); p.rotation.z = (k % 3 - 1) * 0.4; p.castShadow = true; g.add(p); } g.position.set(x, 0, z); g.rotation.y = az() * 6; sc.add(g); return g; };
  const mag = (x, z) => { const g = new THREE.Group(); for (let k = 0; k < 12; k++) { const h = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.9, 4), maguey); const a = k / 12 * Math.PI * 2; h.position.set(Math.cos(a) * 0.18, 0.38, Math.sin(a) * 0.18); h.rotation.set(Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7); h.castShadow = true; g.add(h); } g.position.set(x, 0, z); sc.add(g); return g; };
  for (let i = 0; i < 26; i++) { const x = (az() - 0.5) * 30, z = 4 - az() * 30; if (Math.abs(x) < 2) continue; (i % 2 ? nopal : mag)(x, z); }
  for (let i = 0; i < 16; i++) (i % 2 ? nopal : mag)((az() - 0.5) * 26, 9 + az() * 14);
  return { sol, nopal, maguey: mag };
}

// ======================= 29-nov: calle de pueblo latinoamericano (Guatemala), =======================
// Calle de pueblo de Guatemala (de día): calle de tierra a lo largo de Z (x≈0, de z=-60 a 15), casas de un piso de adobe
// pintadas de colores con techo de lámina, banqueta, postes de luz con cables y cerros verdes al fondo.
export function callePueblo(sc, { semilla = 3, nublado = true } = {}) {
  let s = semilla; const az = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  M.cielo(sc, nublado ? '#9fb0bf' : '#5d86c0', '#e3e8ea'); sc.fog = new THREE.Fog(0xd5dde2, 35, 140);
  M.luces(sc, { sol: nublado ? 1.6 : 2.3, cielo_: 1.3, dir: [10, 22, 8] });
  M.caja(sc, 200, 0.2, 200, 0, -0.1, 0, M.matTex(M.TEX.arena(), [50, 50], 0x8a7a62));
  M.caja(sc, 7, 0.04, 90, 0, 0.0, -20, M.matTex(M.TEX.arena(), [3, 30], 0x9a8a70));
  const colores = [0x2f6fb5, 0xe2c34a, 0xd77a8f, 0x5aa06a, 0xe8e2d4, 0xc8643a, 0x7fb8c9, 0xf0a040];
  const lamina = M.mat(0x8a8f94, { roughness: 0.5, metalness: 0.6 }), oxido = M.mat(0x7a5a44, { roughness: 0.8, metalness: 0.3 });
  const casas = [];
  for (const lado of [-1, 1]) for (let z = 12; z > -60; z -= 0) {
    const w = 5 + az() * 3, h = 3 + az() * 0.8, d = 6, x = lado * (4.6 + d / 2);
    const g = new THREE.Group(); g.position.set(x, 0, z - w / 2); sc.add(g);
    const pared = M.matTex(M.TEX.concreto(), [1, 1], colores[Math.floor(az() * colores.length)]);
    const add = (W_, H_, D_, x_, y_, z_, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(W_, H_, D_), m); b.position.set(x_, y_, z_); b.castShadow = true; b.receiveShadow = true; g.add(b); return b; };
    add(d, h, w - 0.1, 0, h / 2, 0, pared);
    add(d + 0.3, 0.25, w + 0.1, 0, h + 0.1, 0, M.mat(0xddd8cc));
    const t = add(d + 1.6, 0.06, w + 0.3, -lado * 0.5, h + 0.45, 0, az() < 0.4 ? oxido : lamina); t.rotation.z = lado * 0.12;
    const fx = -lado * (d / 2 + 0.03);
    add(0.08, 2.1, 1.1, fx, 1.05, (az() - 0.5) * (w - 2.5), M.mat([0x3a2a1e, 0x2a4a6a, 0x5a2a22][Math.floor(az() * 3)]));
    if (w > 6) add(0.08, 1.1, 1.3, fx, 1.8, w / 2 - 1.2, M.mat(0x1c2430, { roughness: 0.2, metalness: 0.4 }));
    add(1.0, 0.18, w, -lado * (d / 2 + 0.5), 0.09, 0, M.mat(0xa8a49a));          // banqueta
    casas.push(g); z -= w;
  }
  for (let z = 10; z > -60; z -= 16) { M.caja(sc, 0.22, 7.5, 0.22, 3.9, 3.75, z, M.mat(0x6a6a66)); M.caja(sc, 1.2, 0.1, 0.1, 3.5, 7.1, z, M.mat(0x6a6a66)); }
  for (const y of [7.0, 6.7, 6.4]) { const c = M.caja(sc, 0.025, 0.025, 72, 3.9, y, -24, M.mat(0x111111), false); }
  for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(40 + az() * 30, 16, 10), M.mat(0x4a7a48, { flatShading: true })); c.scale.y = 0.45; c.position.set(-80 + i * 32, -8, -150 - az() * 30); sc.add(c); }
  return { casas };
}
/** Cárcel panóptico (tipo Lecumberri, 1900): rotonda central poligonal con torre de vigilancia de 35 m en (0,0), galerías largas
 *  en forma de estrella (n brazos) con ventanitas, patios entre brazos y muro perimetral. De día nublado. p.reflector(t) mueve el haz de la torre. */
export function carcelPanoptico(sc, { n = 7, largo = 46, semilla = 4 } = {}) {
  M.cielo(sc, '#8f9aa6', '#d9dde0'); sc.fog = new THREE.Fog(0xcdd3d8, 80, 320);
  M.luces(sc, { sol: 1.8, cielo_: 1.2, dir: [30, 60, 20] });
  const piedra = M.matTex(M.TEX.concreto(), [4, 2], 0x7a746c), piedra2 = M.matTex(M.TEX.ladrillo(), [6, 2], 0x8a7666), techo = M.mat(0x4a4a4c, { roughness: 0.8 });
  M.caja(sc, 400, 0.2, 400, 0, -0.1, 0, M.matTex(M.TEX.arena(), [80, 80], 0x8a8270));
  const rot = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 10, 8), piedra); rot.position.y = 5; rot.castShadow = true; rot.receiveShadow = true; sc.add(rot);
  const rt = new THREE.Mesh(new THREE.ConeGeometry(12, 3, 8), techo); rt.position.y = 11.5; sc.add(rt);
  const torre = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.4, 35, 12), piedra); torre.position.y = 17.5; torre.castShadow = true; sc.add(torre);
  const garita = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.0, 2.6, 12), M.mat(0x5a5650)); garita.position.y = 36.3; sc.add(garita);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; M.caja(sc, 1.0, 1.0, 0.1, Math.cos(a) * 3.02, 36.5, Math.sin(a) * 3.02, emis(0xffe8b0, 0.8), false).rotation.y = -a + Math.PI / 2; }
  const gt = new THREE.Mesh(new THREE.ConeGeometry(3.6, 2.2, 12), techo); gt.position.y = 38.7; sc.add(gt);
  const brazos = [];
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, g = new THREE.Group(); g.rotation.y = -a; sc.add(g);
    const b = new THREE.Mesh(new THREE.BoxGeometry(largo, 9, 8), piedra2); b.position.set(10 + largo / 2, 4.5, 0); b.castShadow = true; b.receiveShadow = true; g.add(b);
    const tt = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 5.2, 2.4, 4, 1), techo); tt.rotation.set(0, Math.PI / 4, 0); tt.scale.set(1, 1, 1); 
    const tch = new THREE.Mesh(new THREE.BoxGeometry(largo, 0.5, 8.6), techo); tch.position.set(10 + largo / 2, 9.25, 0); g.add(tch);
    for (let k = 0; k < largo / 2.2 - 1; k++) for (const z of [4.02, -4.02]) for (const y of [3, 6.5]) {
      const v = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.8, 0.06), M.mat(0x14161a)); v.position.set(12 + k * 2.2, y, z); g.add(v); }
    brazos.push(g);
  }
  const R = 10 + largo + 8;
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, a2 = (i + 1) / 16 * Math.PI * 2;
    const x = (Math.cos(a) + Math.cos(a2)) / 2 * R, z = (Math.sin(a) + Math.sin(a2)) / 2 * R, L = 2 * R * Math.sin(Math.PI / 16) + 0.5;
    const m = M.caja(sc, L, 7, 1.2, x, 3.5, z, piedra); m.rotation.y = -(a + a2) / 2 + Math.PI / 2; }
  const haz = cono(sc, 0, 36.5, 0, 46, 6, 0xfff1cf, 0.06);
  return { brazos, torre, reflector(t) { haz.rotation.set(1.15, t * 0.9, 0, 'YXZ'); } };
}
/** Ola de tsunami: pared de agua oscura con cresta de espuma blanca, ancha a lo largo de X, que avanza hacia +Z.
 *  o.poner(z, alto, t): frente de la ola en z, altura en metros; detrás queda agua alta (inundación). */
export function olaTsunami(sc, { ancho = 260 } = {}) {
  const g = new THREE.Group(); sc.add(g);
  const agua = new THREE.MeshStandardMaterial({ color: 0x23404a, roughness: 0.35, metalness: 0.2 }), sucia = new THREE.MeshStandardMaterial({ color: 0x4a4a3a, roughness: 0.6 });
  const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(ancho, 1, 1), agua); g.add(cuerpo);
  const cresta = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, ancho, 24, 1, false, 0, Math.PI * 1.2), agua); cresta.rotation.z = Math.PI / 2; g.add(cresta);
  const frente = new THREE.Mesh(new THREE.BoxGeometry(ancho, 1, 0.4), sucia); g.add(frente);
  const atras = new THREE.Mesh(new THREE.PlaneGeometry(ancho, 400), new THREE.MeshStandardMaterial({ color: 0x2c4650, roughness: 0.3, metalness: 0.3 })); atras.rotation.x = -Math.PI / 2; g.add(atras);
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); const tx = new THREE.CanvasTexture(c);
  const esp = []; for (let i = 0; i < 160; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0.8 })); sp.userData = { x: (Math.random() - 0.5) * ancho, f: Math.random() * 6, r: Math.random() }; g.add(sp); esp.push(sp); }
  return { g, poner(z, h, t = 0) {
    cuerpo.scale.set(1, h, 14); cuerpo.position.set(0, h / 2, z - 7);
    cresta.scale.set(h * 0.9, 1, h * 0.9); cresta.position.set(0, h * 0.95, z - 0.2); cresta.rotation.x = -0.6;
    frente.scale.set(1, h * 0.35, 1); frente.position.set(0, h * 0.17, z + 0.1);
    atras.position.set(0, h * 0.7, z - 214);
    esp.forEach(sp => { const u = sp.userData; sp.position.set(u.x, h * (0.85 + 0.35 * u.r) + Math.sin(t * 4 + u.f) * 0.3, z + 0.3 * u.r); sp.scale.setScalar(2 + h * 0.25 * (0.5 + u.r)); });
  } };
}
/** Mar con nivel (y) para pegar a cualquier escena costera: plano azul que se puede subir (inundación). m.nivel(y). */
export function marCosta(sc, { z0 = -60, ancho = 400, fondo = 300, color = 0x2a5a6e } = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(ancho, fondo), new THREE.MeshStandardMaterial({ color, roughness: 0.3, metalness: 0.3 }));
  m.rotation.x = -Math.PI / 2; m.position.set(0, 0.05, z0 - fondo / 2); sc.add(m); return { m, nivel(y) { m.position.y = y; } };
}

// ======================= 30-nov: niños que SÍ se mueven, gong de plaza, engranajes de bronce =======================
/** Las animaciones de Rocketbox son del esqueleto adulto (Bip01); Male_Child_01/Female_Child_01 usan Bip02 y son más bajos.
 *  Esto renombra las pistas y acorta la cadera (k) para que el niño camine/corra sin quedar en pose de T. */
export function clipNino(clip, k = 0.72) {
  const c = clip.clone();
  c.tracks = c.tracks.map(t => { const t2 = t.clone(); t2.name = t.name.replace(/^Bip01/, 'Bip02');
    if (t.name === 'Bip01.position') for (let i = 0; i < t2.values.length; i++) t2.values[i] *= k; return t2; });
  return c;
}
/** Igual que persona() pero para niños (Female_Child_01 / Male_Child_01). Para cambiar de movimiento: cambiarClip(p, clipNino(await clip(...))). */
export async function personaNino(sc, quien, anim, x = 0, z = 0, giro = 0) {
  const p = await G.cargar(quien); p.position.set(x, 0, z); p.rotation.y = giro * Math.PI / 180; sc.add(p);
  const c = clipNino(await clip(anim)); G.enPose(p, c, 0); p.userData.clip = c; return p;
}
/** Gong de bronce colgado de un marco de madera (alarma de pueblo). g.sonar(k): k = segundos desde el golpe (vibra y salen ondas). */
export function gong(sc, x = 0, z = 0, giro = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = giro; sc.add(g);
  const mad = M.mat(0x4a3220, { roughness: 0.9 });
  for (const xx of [-0.9, 0.9]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.6, 0.14), mad); p.position.set(xx, 1.3, 0); p.castShadow = true; g.add(p); }
  const v = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.16, 0.16), mad); v.position.set(0, 2.6, 0); g.add(v);
  const col = new THREE.Group(); col.position.set(0, 1.75, 0); g.add(col);
  const disco = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.05, 40), new THREE.MeshStandardMaterial({ color: 0xc09040, metalness: 0.9, roughness: 0.3 })); disco.rotation.x = Math.PI / 2; col.add(disco);
  const centro = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 10), new THREE.MeshStandardMaterial({ color: 0xa07030, metalness: 0.9, roughness: 0.3 })); centro.scale.z = 0.4; centro.position.z = 0.03; col.add(centro);
  for (const xx of [-0.35, 0.35]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.6, 4), M.mat(0x222222)); c.position.set(xx, 2.25, 0); g.add(c); }
  const ondas = []; for (let i = 0; i < 3; i++) { const o = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.66, 48), new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); o.position.set(0, 1.75, 0.05); g.add(o); ondas.push(o); }
  return { g, sonar(k) { col.rotation.x = k > 0 ? Math.sin(k * 30) * 0.12 * Math.exp(-k * 1.5) : 0;
    ondas.forEach((o, i) => { const q = k - i * 0.25; if (q <= 0) { o.material.opacity = 0; return; } const f = (q % 0.9) / 0.9; o.scale.setScalar(1 + f * 5); o.material.opacity = 0.7 * (1 - f); }); } };
}
/** Rueda dentada (radio r, n dientes) extruida, con agujeros. */
export function engranaje(r, n, grosor, mat) {
  const sh = new THREE.Shape(), d = r * 0.09, P = (a, rr) => [Math.cos(a) * rr, Math.sin(a) * rr];
  for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + 0.25) / n * Math.PI * 2, a2 = (i + 0.5) / n * Math.PI * 2, a3 = (i + 0.75) / n * Math.PI * 2;
    if (i === 0) sh.moveTo(...P(a0, r)); else sh.lineTo(...P(a0, r));
    sh.lineTo(...P(a1, r)); sh.lineTo(...P(a1 + 0.02, r + d)); sh.lineTo(...P(a2, r + d)); sh.lineTo(...P(a3 - 0.02, r)); sh.lineTo(...P(a3, r)); }
  const h0 = new THREE.Path(); h0.absarc(0, 0, r * 0.12, 0, Math.PI * 2, true); sh.holes.push(h0);
  for (let k = 0; k < 4; k++) { const h = new THREE.Path(), a = k / 4 * Math.PI * 2 + 0.4; h.absarc(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.22, 0, Math.PI * 2, true); sh.holes.push(h); }
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: grosor, bevelEnabled: false, curveSegments: 6 }), mat); m.castShadow = true; m.receiveShadow = true; return m;
}
/** Bronce brillante (patina 0) o verde de mar (patina 1). */
export const bronce = (patina = 0) => new THREE.MeshStandardMaterial({ color: new THREE.Color(0xc0904a).lerp(new THREE.Color(0x3f6a52), patina), metalness: 0.85 - patina * 0.6, roughness: 0.35 + patina * 0.5 });
/** Tren de 5 engranajes que engranan (radio mayor 1 m; escálalo con t.g.scale). t.girar(seg). Sirve para máquinas antiguas, relojes, mecanismos. */
export function trenEngranajes(sc, patina = 0) {
  const g = new THREE.Group(); sc.add(g); const mat = bronce(patina);
  const defs = [[1.0, 48, 0, 0, 1], [0.45, 22, 1.47, 0.1, -48 / 22], [0.6, 30, -0.4, -1.62, -48 / 30], [0.32, 16, 1.6, -0.88, -48 / 16], [0.28, 14, -1.25, 0.82, -48 / 14]];
  const gs = defs.map(([r, n, x, y, v], i) => { const e = engranaje(r, n, 0.06, mat); e.position.set(x, y, i % 2 ? 0.07 : 0); e.userData.v = v; g.add(e); return e; });
  return { g, girar(t) { gs.forEach(e => e.rotation.z = t * 0.6 * e.userData.v); } };
}

// ===================== 1-dic: laboratorio antiguo (Haffkine, Bombay 1896) =====================
/** Laboratorio de fines del siglo XIX de noche: cuarto largo (pasillo) de paredes de cal, mesas de madera con frascos de vidrio,
 *  tubos de ensayo, microscopio de bronce y lámparas de queroseno. Mesa principal en (0,0) a lo largo de X, el que trabaja va en z≈-0.75.
 *  largo = largo del cuarto en X (pasillo largo si es > 10). lab.mover(t) hace titilar las lámparas. lab.jeringa(p) pone una jeringa en la mano derecha. */
export function laboratorio(sc, { largo = 9, mesas = 1, noche = true } = {}) {
  sc.background = new THREE.Color(noche ? 0x0b0907 : 0x8a8070); sc.add(new THREE.HemisphereLight(0xe8d8b8, 0x1a140e, noche ? 0.35 : 0.9));
  const pared = M.matTex(M.TEX.concreto(), [largo / 3, 1], 0xd8ccb0), mad = M.mat(0x5a3a22, { roughness: 0.8 });
  M.caja(sc, largo, 0.1, 6, 0, -0.05, 0, M.matTex(M.TEX.arena(), [largo / 2, 2], 0x8a7a62));
  M.caja(sc, largo, 3.4, 0.2, 0, 1.7, -2.4, pared); M.caja(sc, largo, 0.25, 0.25, 0, 3.3, -2.3, mad);
  for (let i = 0; i < Math.floor(largo / 3); i++) { const x = -largo / 2 + 1.5 + i * 3;      // ventanas de arco oscuras
    M.caja(sc, 1.1, 1.6, 0.05, x, 1.9, -2.28, M.mat(noche ? 0x10161f : 0xbfd0e0)); M.caja(sc, 1.2, 0.08, 0.1, x, 1.1, -2.25, mad); }
  const vid = new THREE.MeshPhysicalMaterial({ color: 0xcfe8e0, roughness: 0.05, transmission: 0.6, transparent: true, opacity: 0.45, thickness: 0.1 });
  const liq = [0xc8a040, 0x9ac0a0, 0xd8d0b0, 0xa05030];
  const luces = [];
  for (let m = 0; m < mesas; m++) {
    const x0 = (m - (mesas - 1) / 2) * 3.2;
    M.caja(sc, 2.4, 0.08, 0.9, x0, 0.92, 0, mad); for (const [dx, dz] of [[-1.1, -0.38], [1.1, -0.38], [-1.1, 0.38], [1.1, 0.38]]) M.caja(sc, 0.07, 0.9, 0.07, x0 + dx, 0.45, dz, mad);
    for (let i = 0; i < 7; i++) {                                  // frascos y matraces
      const x = x0 - 0.9 + i * 0.28 + Math.sin(i * 7.1) * 0.05, z = 0.18 + Math.cos(i * 3.3) * 0.12, h = 0.14 + (i % 3) * 0.07;
      const f = new THREE.Mesh(new THREE.CylinderGeometry(0.04 + (i % 2) * 0.02, 0.06 + (i % 2) * 0.03, h, 14), vid); f.position.set(x, 0.96 + h / 2, z); sc.add(f);
      const l = new THREE.Mesh(new THREE.CylinderGeometry(0.035 + (i % 2) * 0.02, 0.055 + (i % 2) * 0.028, h * 0.5, 14), M.mat(liq[i % 4], { roughness: 0.3 })); l.position.set(x, 0.96 + h * 0.25, z); sc.add(l); }
    const rack = M.caja(sc, 0.45, 0.04, 0.12, x0 + 0.55, 1.0, -0.25, mad);           // gradilla con tubos de ensayo
    for (let i = 0; i < 6; i++) { const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 8), vid); tb.position.set(x0 + 0.36 + i * 0.075, 1.08, -0.25); sc.add(tb); }
    const br = M.mat(0xb08a3a, { roughness: 0.35, metalness: 0.8 });             // microscopio de bronce
    M.caja(sc, 0.16, 0.03, 0.12, x0 - 0.55, 0.975, -0.2, M.mat(0x222222)); const col = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.28, 10), br); col.position.set(x0 - 0.58, 1.12, -0.22); col.rotation.z = 0.25; sc.add(col);
    const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.18, 12), br); tubo.position.set(x0 - 0.52, 1.24, -0.2); tubo.rotation.z = 0.25; sc.add(tubo);
    const lamp = new THREE.Group(); lamp.position.set(x0 - 0.15, 0.96, 0.25); sc.add(lamp);   // lámpara de queroseno
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.1, 14), br); base.position.y = 0.05; lamp.add(base);
    const chim = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.2, 14), vid); chim.position.y = 0.2; lamp.add(chim);
    const llama = brilloSprite('#ffb050', 0.35, 0.9); llama.position.y = 0.18; lamp.add(llama);
    const luz = new THREE.PointLight(0xffb060, noche ? 3.2 : 1.2, 7, 1.4); luz.position.set(x0 - 0.15, 1.3, 0.25); luz.castShadow = true; sc.add(luz); luces.push(luz);
  }
  const jeringa = () => { const g = new THREE.Group();
    const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.11, 10), vid); g.add(cuerpo);
    const liq2 = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.06, 10), M.mat(0xd8c880)); liq2.position.y = -0.015; g.add(liq2);
    const emb = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.06, 6), M.mat(0x888888, { metalness: 0.9 })); emb.position.y = 0.08; g.add(emb);
    const ag = new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.04, 4), M.mat(0xdddddd, { metalness: 1 })); ag.position.y = -0.075; g.add(ag); return g; };
  return { luces,
    mover(t) { luces.forEach((l, i) => { l.intensity = (noche ? 3.2 : 1.2) * (0.88 + 0.08 * Math.sin(t * 11 + i) + 0.04 * Math.sin(t * 29 + i)); }); },
    jeringa(p, enMesa = null) { const j = jeringa();
      if (enMesa) { j.position.set(...enMesa); j.rotation.z = Math.PI / 2; sc.add(j); return j; }
      let mano = null; p.traverse(o => { if (!mano && /R_Hand$/.test(o.name)) mano = o; });
      if (mano) { p.updateMatrixWorld(true); const ws = new THREE.Vector3(); mano.getWorldScale(ws); const u = 1 / (ws.x || 1); j.scale.setScalar(u); mano.add(j); j.position.set(0.09 * u, 0.0, 0.02 * u); j.rotation.z = Math.PI / 2; } else sc.add(j); return j; } };
}

// ===================== 1-dic: Antártida (Shackleton y el Endurance) =====================
/** Mar congelado de la Antártida (mar de Weddell): placas de hielo blancas con grietas de agua negra, bloques sueltos y
 *  témpanos al fondo; cielo polar pálido. hora: 'dia' | 'atardecer'. Devuelve {placas, bloques}: bloques[i] son cubos de hielo
 *  que se pueden levantar (por ejemplo, contra el casco de un barco). */
export function campoHielo(sc, { semilla = 4, hora = 'atardecer', n = 70 } = {}) {
  const atar = hora === 'atardecer';
  M.cielo(sc, atar ? '#55688a' : '#8fa8c8', atar ? '#f0c8a8' : '#e8eef4'); sc.fog = new THREE.Fog(atar ? 0xd8c0b0 : 0xdde6ee, 60, 420);
  sc.add(new THREE.HemisphereLight(0xeaf2ff, 0x5a6878, 0.9));
  const sol = new THREE.DirectionalLight(atar ? 0xffd0a8 : 0xfff6ea, atar ? 1.8 : 2.2); sol.position.set(-60, atar ? 18 : 50, -40); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, near: 1, far: 300 }); sc.add(sol);
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(2000, 2000), M.mat(0x0b1a24, { roughness: 0.2, metalness: 0.4 })); agua.rotation.x = -Math.PI / 2; agua.position.y = -0.15; sc.add(agua);
  const az = _azar(semilla), hielo = M.mat(0xeef3f8, { roughness: 0.75, flatShading: true }), hielo2 = M.mat(0xd8e4ee, { roughness: 0.8, flatShading: true });
  const placas = [];
  for (let i = 0; i < n; i++) { const r = 6 + az() * 16, lados = 5 + Math.floor(az() * 4);
    const g = new THREE.CylinderGeometry(r, r * 1.05, 0.5 + az() * 0.4, lados); const m = new THREE.Mesh(g, i % 3 ? hielo : hielo2);
    const a = az() * 6.283, d = i < 8 ? az() * 25 : 15 + az() * 230; m.position.set(Math.cos(a) * d, 0.05, Math.sin(a) * d); m.rotation.y = az() * 3; m.receiveShadow = true; m.castShadow = true; sc.add(m); placas.push(m); }
  for (let i = 0; i < 14; i++) { const h = 6 + az() * 18, w = 12 + az() * 40;               // témpanos altos al fondo
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 8 + az() * 20), hielo2); const a = az() * 6.283, d = 200 + az() * 150; m.position.set(Math.cos(a) * d, h / 2 - 1, Math.sin(a) * d); m.rotation.y = az() * 3; sc.add(m); }
  const bloques = [];
  for (let i = 0; i < 40; i++) { const s = 0.6 + az() * 1.6; const b = new THREE.Mesh(new THREE.BoxGeometry(s * 1.6, s * 0.6, s), az() > 0.5 ? hielo : hielo2);
    b.position.set((az() - 0.5) * 40, 0.4, (az() - 0.5) * 40); b.rotation.set(az() * 0.4, az() * 3, az() * 0.4); b.castShadow = true; sc.add(b); bloques.push(b); }
  return { placas, bloques, agua };
}
/** Bote salvavidas de madera de 7 m con un mástil corto y vela (como el James Caird), proa hacia +X. Cubierta improvisada de lona. */
export function boteVela(sc, { vela = true } = {}) {
  const g = new THREE.Group(), m = M.mat(0x6a4a2e, { roughness: 0.85 }), lona = M.mat(0xb8ae94, { roughness: 1, side: THREE.DoubleSide });
  const add = (w, h, d, x, y, z, mm = m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm); b.position.set(x, y, z); b.castShadow = true; g.add(b); return b; };
  add(6.2, 0.15, 1.6, 0, 0.1, 0); add(6.2, 0.8, 0.12, 0, 0.5, 0.8); add(6.2, 0.8, 0.12, 0, 0.5, -0.8); add(0.12, 0.8, 1.6, -3.1, 0.5, 0);
  const proa = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.4, 4), m); proa.rotation.z = -Math.PI / 2; proa.rotation.x = Math.PI / 4; proa.position.set(3.7, 0.5, 0); proa.scale.set(1, 1, 0.75); g.add(proa);
  add(4.0, 0.06, 1.62, 0.8, 0.92, 0, lona);
  if (vela) { add(0.12, 3.6, 0.12, 0.6, 2.7, 0); const v = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.6), lona); v.position.set(-0.3, 2.6, 0.05); g.add(v); }
  sc.add(g); return g;
}

// ===================== 2-dic: lago seco agrietado (Racetrack Playa) con rocas que dejan surco; dunas del Sahara; santuario de cúpula =====================
/** Lago seco del desierto (Racetrack Playa, Valle de la Muerte): suelo agrietado en polígonos, cerros alrededor.
 *  noche=true lo oscurece. Devuelve {roca(x, z, r, ang, largo)}: roca con surco detrás; r.poner(k) la avanza k metros (el surco crece). */
export function lagoSeco(sc, { noche = false, semilla = 9 } = {}) {
  let s = semilla; const az = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  M.cielo(sc, noche ? '#0a1024' : '#6f9ccc', noche ? '#3a4a6a' : '#f3dcc0'); sc.fog = new THREE.Fog(noche ? 0x2a3550 : 0xe6d6c0, 80, 700);
  sc.add(new THREE.HemisphereLight(noche ? 0x8090c0 : 0xfff4e6, 0x6a5a48, noche ? 0.5 : 1.0));
  const sol = new THREE.DirectionalLight(noche ? 0x9fb4ff : 0xffe2bc, noche ? 0.8 : 2.4); sol.position.set(-60, noche ? 50 : 22, -30); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 200 }); sc.add(sol);
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const g = cv.getContext('2d');
  g.fillStyle = '#cdbf9f'; g.fillRect(0, 0, 1024, 1024); g.strokeStyle = 'rgba(95,80,60,0.75)'; g.lineWidth = 2.2;
  const P = 64, n = 1024 / P + 1, pts = []; for (let y = 0; y <= 1024; y += P) for (let x = 0; x <= 1024; x += P) pts.push([x + (az() - 0.5) * 40, y + (az() - 0.5) * 40]);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const a = pts[r * n + c];
    if (c < n - 1) { const b = pts[r * n + c + 1]; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    if (r < n - 1 && az() > 0.15) { const b = pts[(r + 1) * n + c]; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
  const tex = new THREE.CanvasTexture(cv); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(110, 110); tex.colorSpace = THREE.SRGBColorSpace;
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), new THREE.MeshStandardMaterial({ map: tex, roughness: 1 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; sc.add(suelo);
  const cer = M.mat(noche ? 0x2a2630 : 0x7a5e48, { flatShading: true, roughness: 1 }), cer2 = M.mat(noche ? 0x1d1a22 : 0x5e4a3c, { flatShading: true, roughness: 1 });
  for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283 + az() * 0.2, d = 330 + az() * 120, h = 25 + az() * 60;
    const c = new THREE.Mesh(new THREE.ConeGeometry(70 + az() * 90, h, 7), i % 2 ? cer : cer2); c.position.set(Math.cos(a) * d, h / 2 - 2, Math.sin(a) * d); c.rotation.y = az() * 3; sc.add(c); }
  const roca = (x, z, r, ang, largo) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), M.mat(0x4a3f36, { flatShading: true, roughness: 0.9 }));
    m.scale.set(1.2, 0.75, 1); m.castShadow = true; sc.add(m);
    const surco = new THREE.Mesh(new THREE.BoxGeometry(1, 0.02, r * 1.25), M.mat(0x8f7f62, { roughness: 1 })); surco.receiveShadow = true; sc.add(surco);
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(1, 0.035, 0.05), M.mat(0xd9cba9)); sc.add(b1); const b2 = b1.clone(); sc.add(b2);
    const d = new THREE.Vector3(Math.cos(ang), 0, -Math.sin(ang)), o = new THREE.Vector3(x, 0, z).addScaledVector(d, -largo);
    return { m, poner(k) { const L = largo + k, p = o.clone().addScaledVector(d, L); m.position.set(p.x, r * 0.55, p.z); m.rotation.y = ang;
      for (const [b, off] of [[surco, 0], [b1, r * 0.65], [b2, -r * 0.65]]) { const c = o.clone().addScaledVector(d, L / 2), pe = new THREE.Vector3(-d.z, 0, d.x).multiplyScalar(off);
        b.position.set(c.x + pe.x, 0.012, c.z + pe.z); b.scale.x = Math.max(0.01, L); b.rotation.y = ang; } } }; };
  return { roca, sol, suelo };
}
/** Dunas del Sahara (terreno ondulado de arena). hora: 'dia' | 'tarde' | 'tormenta'. Devuelve {alto(x, z)} para pararse sobre la arena. */
export function dunasSahara(sc, { hora = 'dia' } = {}) {
  const tarde = hora === 'tarde', tormenta = hora === 'tormenta';
  M.cielo(sc, tormenta ? '#b07a48' : tarde ? '#3a4a7a' : '#5f93c8', tormenta ? '#e0a868' : tarde ? '#f0a060' : '#f4e2c4');
  sc.fog = tormenta ? new THREE.FogExp2(0xc89058, 0.045) : new THREE.Fog(tarde ? 0xe0a070 : 0xf0dcc0, 60, 520);
  sc.add(new THREE.HemisphereLight(tormenta ? 0xffd0a0 : 0xfff2e0, 0x8a6a48, tormenta ? 0.9 : 0.8));
  const sol = new THREE.DirectionalLight(tarde ? 0xffa060 : 0xfff0d8, tormenta ? 0.8 : tarde ? 1.8 : 2.6); sol.position.set(-40, tarde ? 10 : 45, -20); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 200 }); sc.add(sol);
  const h = (x, z) => 3.2 * Math.sin(x * 0.045 + z * 0.02) * Math.sin(z * 0.06) + 1.8 * Math.sin(x * 0.11 - z * 0.035 + 1.3) + 0.4 * Math.sin(x * 0.4 + z * 0.3);
  const geo = new THREE.PlaneGeometry(700, 700, 260, 260); geo.rotateX(-Math.PI / 2);
  const a = geo.attributes.position.array; for (let i = 0; i < a.length; i += 3) a[i + 1] = h(a[i], a[i + 2]) - h(0, 0); geo.computeVertexNormals();
  const arena = new THREE.Mesh(geo, M.matTex(M.TEX.arena(), [90, 90], 0xe0b07a)); arena.receiveShadow = true; sc.add(arena);
  return { alto: (x, z) => h(x, z) - h(0, 0), sol };
}
/** Santuario blanco de cúpula (morabito) en el desierto, puerta hacia +Z. Base en (x, y, z). */
export function santuarioCupula(sc, x = 0, y = 0, z = 0) {
  const blanco = M.mat(0xe8dcc4, { roughness: 0.95 }), casa = new THREE.Group(); casa.position.set(x, y, z); sc.add(casa);
  const muro = (w, d, mx, mz) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 2.8, d), blanco); m.position.set(mx, 1.4, mz); m.castShadow = m.receiveShadow = true; casa.add(m); };
  muro(4, 0.3, 0, -2); muro(0.3, 4, -2, 0); muro(0.3, 4, 2, 0); muro(1.4, 0.3, -1.3, 2); muro(1.4, 0.3, 1.3, 2);
  const cup = new THREE.Mesh(new THREE.SphereGeometry(2.1, 24, 12, 0, 6.283, 0, Math.PI / 2), blanco); cup.position.y = 2.8; cup.castShadow = true; casa.add(cup);
  const puerta = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.0), M.mat(0x120c08)); puerta.position.set(0, 1.0, 2.16); casa.add(puerta);
  return casa;
}

// ===================== 3-dic: precipicio de hielo en tormenta (alpinismo), cuerda roja, cordillera de canal (estrecho), aurora roja, mapa digital =====================
/** Precipicio de hielo de noche en tormenta: meseta de nieve arriba (y=0, z<0) y pared de hielo que cae ~30 m en z=0. Devuelve nieve(t) (copos). */
export function precipicioHielo(sc) {
  M.cielo(sc, '#05070d', '#1d2638'); sc.fog = new THREE.FogExp2(0x1a2232, 0.035);
  sc.add(new THREE.HemisphereLight(0x9ab0dd, 0x141822, 0.9));
  const l = new THREE.DirectionalLight(0xb8c8ff, 1.6); l.position.set(-10, 20, 14); l.castShadow = true; l.shadow.mapSize.set(2048, 2048);
  Object.assign(l.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 80 }); sc.add(l);
  const nv = M.mat(0xc6d2e6, { roughness: 0.9, flatShading: true }), hi = M.mat(0x8fb0c8, { roughness: 0.3, metalness: 0.1, flatShading: true });
  const g = new THREE.PlaneGeometry(60, 40, 40, 30); g.rotateX(-Math.PI / 2); g.translate(0, 0, -20);
  const pa = g.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), z = pa.getZ(i); pa.setY(i, (z < -1 ? (-1 - z) * 0.35 : 0) + Math.sin(x * 0.7 + z) * 0.08); }
  g.computeVertexNormals(); const piso = new THREE.Mesh(g, nv); piso.receiveShadow = true; sc.add(piso);
  const az = _azar(5);
  for (let i = 0; i < 26; i++) { const w = 1.5 + az() * 2.5, h = 30, d = 0.6 + az() * 1.2;
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), hi); b.position.set(-24 + i * 1.9, -h / 2 + 0.05, -d / 2 + 0.2 + az() * 0.25); b.rotation.y = (az() - 0.5) * 0.3; b.castShadow = b.receiveShadow = true; sc.add(b); }
  const n = 3500, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) p.set([(az() - 0.5) * 30, -14 + az() * 24, -8 + az() * 18], i * 3);
  const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const copos = new THREE.Points(gg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, transparent: true, opacity: 0.85, depthWrite: false })); sc.add(copos);
  return { nieve(t) { copos.position.set(((t * 7) % 12) - 6, -((t * 2.5) % 6), 0); } };
}
/** Cuerda (cilindro fino) entre dos puntos: c.poner(A, B) con THREE.Vector3. Para atarla a una persona usa el hueso 'Bip01_Spine2'. */
export function cuerda(sc, color = 0xd8462a, r = 0.018) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 6), new THREE.MeshStandardMaterial({ color, roughness: 0.7 })); sc.add(m);
  m.poner = (A, B) => { const L = A.distanceTo(B); m.scale.set(1, Math.max(0.001, L), 1); m.position.copy(A).add(B).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); };
  return m;
}
/** Fila de montañas con cumbres nevadas a lo largo de X, a una distancia z del centro (lado 1 = +Z, -1 = -Z). Dos filas = un canal/estrecho. */
export function cordillera(sc, { z = 60, lado = 1, nieve = 0xe4e8ee, roca = 0x3a3c40, n = 16, semilla = 3, x0 = -160, paso = 22 } = {}) {
  const az = _azar(semilla);
  for (let i = 0; i < n; i++) { const h = 25 + az() * 45, r = 18 + az() * 20, x = x0 + i * paso + az() * 8, zz = lado * (z + az() * 25);
    const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), M.mat(roca, { flatShading: true })); c.position.set(x, h / 2 - 4, zz); c.rotation.y = az() * 3; sc.add(c);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.45, h * 0.45, 6), M.mat(nieve, { flatShading: true })); cap.position.set(x, h * 0.77 - 4, zz); cap.rotation.y = c.rotation.y; sc.add(cap); }
}
/** Aurora (cortinas de luz roja y verde que ondulan) en el cielo hacia -Z. Devuelve mover(t). Ej.: tormenta solar de 1859. */
export function aurora(sc, { n = 5, z = -60, rojo = 1 } = {}) {
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 256; const g = cv.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, 'rgba(200,30,60,0)'); gr.addColorStop(0.25, `rgba(200,20,50,${0.7 * rojo})`); gr.addColorStop(0.65, 'rgba(220,40,70,0.6)'); gr.addColorStop(0.85, 'rgba(80,255,140,0.75)'); gr.addColorStop(1, 'rgba(80,255,140,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 256); const tx = new THREE.CanvasTexture(cv);
  const cortinas = [];
  for (let i = 0; i < n; i++) {
    const geo = new THREE.PlaneGeometry(140, 50, 60, 1); const base = geo.attributes.position.array.slice();
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    m.position.set((i - n / 2) * 30, 34 + (i % 3) * 6, z - i * 9); m.rotation.y = (i % 2 ? 0.25 : -0.2); sc.add(m); cortinas.push({ m, base, f: i * 1.7 });
  }
  return t => cortinas.forEach(({ m, base, f }) => { const a = m.geometry.attributes.position.array;
    for (let k = 0; k < a.length; k += 3) a[k + 2] = base[k + 2] + Math.sin(base[k] * 0.06 + t * 0.9 + f) * 6 + Math.sin(base[k] * 0.17 - t * 1.6 + f) * 2;
    m.geometry.attributes.position.needsUpdate = true; m.material.opacity = 0.16 + 0.06 * Math.sin(t * 2 + f); });
}

// ===================== 5-dic: pueblo minero de EE. UU. en invierno (Centralia), grieta con humo, hoyo que se abre con vapor,
// agua que sube en un túnel de mina, chorro de agua, torre de perforación, boca de pozo, cápsula de rescate (Fénix / Quecreek),
// refugio de mina con bancas y broca que atraviesa el techo =====================
function _texAsfalto() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#2b2b2d'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4000; i++) { const v = 30 + Math.random() * 40; g.fillStyle = `rgb(${v},${v},${v + 2})`; g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** Calle de un pueblo minero de Pensilvania en invierno (años 60-80): asfalto a lo largo de Z (x≈0, z de -70 a 15), casas de madera de 2 pisos
 *  pegadas (row homes) a ambos lados, postes con cables, árboles sin hojas, cerros con bosque y cielo gris. noche=true → atardecer frío. */
export function calleMinera(sc, { semilla = 5, noche = false } = {}) {
  const az = _azar(semilla);
  M.cielo(sc, noche ? '#2a3140' : '#8d96a0', noche ? '#b89a86' : '#d8d8d4'); sc.fog = new THREE.Fog(noche ? 0x5a5a66 : 0xc8c8c6, 30, 130);
  M.luces(sc, { sol: noche ? 0.9 : 1.6, cielo_: noche ? 0.6 : 1.2, dir: [-12, 18, 10], color: noche ? 0xffc8a0 : 0xf4f0ea });
  M.caja(sc, 220, 0.2, 220, 0, -0.1, 0, M.matTex(M.TEX.arena(), [50, 50], 0x6f6a58));
  M.caja(sc, 8, 0.05, 100, 0, 0.0, -25, M.matTex(_texAsfalto(), [3, 40], 0xffffff));
  for (let z = 12; z > -70; z -= 4) M.caja(sc, 0.15, 0.06, 2, 0, 0.03, z, M.mat(0xd8c860), false);
  const colores = [0xe8e2d4, 0x8a9aa6, 0xb59a72, 0x9a5a48, 0xd8d0b8, 0x6a7a68, 0xc8c0a8];
  const casas = [];
  for (const lado of [-1, 1]) for (let z = 10; z > -66;) {
    const w = 4.2 + az() * 1.6, h = 6 + az() * 0.6, d = 8, x = lado * (6.5 + d / 2);
    const g = new THREE.Group(); g.position.set(x, 0, z - w / 2); sc.add(g);
    const add = (W_, H_, D_, x_, y_, z_, m, s = true) => { const b = new THREE.Mesh(new THREE.BoxGeometry(W_, H_, D_), m); b.position.set(x_, y_, z_); b.castShadow = s; b.receiveShadow = true; g.add(b); return b; };
    const pared = M.matTex(M.TEX.concreto(), [1, 1], colores[Math.floor(az() * colores.length)]);
    add(d, h, w - 0.08, 0, h / 2, 0, pared);
    const t1 = add(d * 0.62, 0.12, w + 0.2, -lado * 0.1, h + 1.0, 0, M.mat(0x3a3a3e)); t1.rotation.z = lado * 0.45;
    const fx = -lado * (d / 2 + 0.03);
    for (const y of [1.3, 4.2]) for (const zz of [-w / 4, w / 4]) { add(0.06, 1.3, 0.8, fx, y + 0.6, zz, M.mat(0x1d2430, { roughness: 0.15, metalness: 0.5 }), false); add(0.07, 1.45, 0.95, fx - lado * 0.01, y + 0.6, zz, M.mat(0xf0ece0), false); }
    add(1.6, 0.15, w, fx - lado * 0.8, 2.8, 0, M.mat(0xf0ece0)); for (const zz of [-w / 2 + 0.2, w / 2 - 0.2]) add(0.12, 2.8, 0.12, fx - lado * 1.5, 1.4, zz, M.mat(0xf0ece0));
    add(1.8, 0.2, w, fx - lado * 0.9, 0.1, 0, M.mat(0x8a8478));
    casas.push(g); z -= w;
  }
  for (let z = 8; z > -66; z -= 14) { M.caja(sc, 0.22, 8, 0.22, 4.6, 4, z, M.mat(0x5a4a3a)); M.caja(sc, 1.4, 0.1, 0.1, 4.3, 7.6, z, M.mat(0x5a4a3a)); }
  for (const y of [7.5, 7.2]) M.caja(sc, 0.025, 0.025, 80, 4.6, y, -28, M.mat(0x111111), false);
  const ramaM = M.mat(0x3a3028);
  for (let i = 0; i < 14; i++) { const x = (az() < 0.5 ? -1 : 1) * (5.2 + az() * 0.6), z = 8 - i * 6 - az() * 2;
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 5, 6), ramaM); tr.position.set(x, 2.5, z); tr.castShadow = true; sc.add(tr);
    for (let j = 0; j < 6; j++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.05, 2.2, 4), ramaM); r.position.set(x, 3.6 + j * 0.25, z); r.rotation.set(az() * 1.2 - 0.6, az() * 6, az() * 1.4 - 0.7); r.translateY(0.9); sc.add(r); } }
  for (let i = 0; i < 7; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(45 + az() * 25, 16, 10), M.mat(0x3c4236, { flatShading: true })); c.scale.y = 0.4; c.position.set(-110 + i * 36, -8, -150 - az() * 30); sc.add(c); }
  return { casas };
}
/** Grieta en el suelo con brillo naranja abajo y vapor/humo blanco que sale (incendio subterráneo). gr.mover(t, k) k = intensidad 0..1. */
export function grietaHumeante(sc, x = 0, z = 0, { largo = 3, giro = 0, alto = 6, semilla = 3 } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0.035, z); g.rotation.y = giro; sc.add(g); const az = _azar(semilla);
  const brasa = emis(0xff5a10, 2.2), negro = M.mat(0x0a0806);
  let px = -largo / 2; for (let i = 0; i < 9; i++) { const l = largo / 9, w = 0.06 + az() * 0.1;
    const b = new THREE.Mesh(new THREE.BoxGeometry(l * 1.1, 0.02, w + 0.08), negro); b.position.set(px + l / 2, 0, (az() - 0.5) * 0.25); b.rotation.y = (az() - 0.5) * 0.5; g.add(b);
    const f = new THREE.Mesh(new THREE.BoxGeometry(l * 1.05, 0.03, w), brasa); f.position.copy(b.position); f.position.y = 0.005; f.rotation.y = b.rotation.y; g.add(f); px += l; }
  const luz = new THREE.PointLight(0xff6a20, 6, 5, 1.6); luz.position.set(0, 0.3, 0); g.add(luz);
  const humo = columnaHumo(g, { n: 34, alto, ancho: 2.8, color: '215,215,212', op: 0.32 });
  return { g, mover(t, k = 1) { humo.mover(t, k); luz.intensity = (4 + Math.sin(t * 7) * 1.5) * k; brasa.emissiveIntensity = 1.4 + Math.sin(t * 5 + 1) * 0.6; } };
}
/** Hoyo que se abre en el suelo (hundimiento) con vapor y brillo abajo. h.abrir(k 0..1) agranda el hoyo; h.mover(t). Radio final r. */
export function hoyoVapor(sc, x = 0, z = 0, { r = 1.2, hondo = 6 } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); sc.add(g);
  const pozo = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.8, hondo, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0x2a1e14, roughness: 1, side: THREE.BackSide }));
  pozo.position.y = -hondo / 2; g.add(pozo);
  const fondo = new THREE.Mesh(new THREE.CircleGeometry(0.8, 20), emis(0xff4a10, 1.5)); fondo.rotation.x = -Math.PI / 2; fondo.position.y = -hondo + 0.05; g.add(fondo);
  const cb = document.createElement('canvas'); cb.width = cb.height = 128; const gb = cb.getContext('2d'); const rb = gb.createRadialGradient(64, 64, 0, 64, 64, 64);
  rb.addColorStop(0, '#ff6a20'); rb.addColorStop(0.18, '#5a1c08'); rb.addColorStop(0.45, '#0a0503'); rb.addColorStop(1, '#1a120a'); gb.fillStyle = rb; gb.fillRect(0, 0, 128, 128);
  const boca = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cb), fog: false })); boca.rotation.x = -Math.PI / 2; boca.position.y = 0.09; g.add(boca);
  const borde = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.07, 6, 28), M.mat(0x3a2c1c)); borde.rotation.x = Math.PI / 2; borde.position.y = 0.09; g.add(borde);
  const luz = new THREE.PointLight(0xff7030, 0, 8, 1.4); luz.position.y = 0.6; g.add(luz);
  const humo = columnaHumo(g, { n: 30, alto: 8, ancho: 2.6, color: '230,230,228', op: 0.42 });
  const terr = []; for (let i = 0; i < 18; i++) { const b = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12 + Math.random() * 0.15, 0), M.mat(0x5a4630)); b.userData.a = Math.random() * 6.28; b.userData.v = Math.random(); g.add(b); terr.push(b); }
  let ka = 0;
  return { g, abrir(k) { ka = Math.max(0.001, k); const s = r * ka; pozo.scale.set(s, 1, s); boca.scale.setScalar(s); borde.scale.set(s, s, 1); fondo.scale.setScalar(s); pozo.visible = boca.visible = borde.visible = k > 0.01; luz.intensity = 12 * ka;
      terr.forEach(b => { const kk = Math.min(1, k * 1.5); b.position.set(Math.cos(b.userData.a) * s * 0.9, 0.05 - kk * kk * (1 + b.userData.v * 3), Math.sin(b.userData.a) * s * 0.9); b.visible = k > 0.02 && k < 0.9; }); },
    mover(t) { humo.mover(t, Math.min(1, ka * 1.4)); } };
}
/** Agua oscura que sube dentro de un túnel (inundación). a.nivel(y) pone la altura; a.mover(t) mueve las ondas. Ancho x de -ancho/2 a ancho/2. */
export function aguaSube(sc, { ancho = 6.5, largo = 50, z = -10, color = 0x5a7a74, lodo = false } = {}) {
  const tex = lodo ? _texOndas('#8a6a48', 'rgba(235,215,180,0.13)') : _texOndas('#2a3e3a', 'rgba(200,225,215,0.35)'); tex.repeat.set(lodo ? ancho / 5 : 3, lodo ? largo / 5 : 18);
  const m = new THREE.MeshStandardMaterial({ map: tex, color, roughness: 0.12, metalness: 0.3, transparent: true, opacity: 0.97, emissive: lodo ? 0x2a1e12 : 0x0c1614, emissiveIntensity: 1 }); if (lodo) { m.metalness = 0.05; m.roughness = 0.35; }
  const p = new THREE.Mesh(new THREE.PlaneGeometry(ancho, largo, 1, 1), m); p.rotation.x = -Math.PI / 2; p.position.set(0, 0.05, z); p.receiveShadow = true; sc.add(p);
  return { p, nivel(y) { p.position.y = y; p.visible = y > 0.02; }, mover(t) { tex.offset.set(Math.sin(t * 0.7) * 0.05, -t * 0.12); } };
}
/** Chorro de agua a presión que sale de una pared (partículas). c.mover(t, k) k = fuerza 0..1. Sale desde (x,y,z) hacia dir [dx,dy,dz]. */
export function chorroAgua(sc, x, y, z, dir = [1, 0, 0], { n = 220, vel = 9, ancho = 0.5 } = {}) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g2 = c.getContext('2d');
  const gr = g2.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(215,230,235,0.95)'); gr.addColorStop(1, 'rgba(160,190,200,0)'); g2.fillStyle = gr; g2.fillRect(0, 0, 64, 64);
  const tx = new THREE.CanvasTexture(c), d = new THREE.Vector3(...dir).normalize(), ps = [];
  for (let i = 0; i < n; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0.8 }));
    sp.userData = { f: Math.random(), dy: (Math.random() - 0.5) * ancho, dz: (Math.random() - 0.5) * ancho, v: 0.8 + Math.random() * 0.4 }; sp.visible = false; sc.add(sp); ps.push(sp); }
  return { mover(t, k = 1) { ps.forEach(sp => { const u = sp.userData, f = (u.f + t * 0.9 * u.v) % 1, s = f * vel * 0.7 * Math.max(0.2, k);
      sp.visible = k > 0.02; sp.position.set(x + d.x * s, y + d.y * s + u.dy * (1 + f * 2) - 4.9 * (f * 0.7) ** 2, z + d.z * s + u.dz * (1 + f * 3));
      sp.scale.setScalar((0.25 + f * 1.1) * (0.5 + k * 0.5)); sp.material.opacity = 0.55 * (1 - f * 0.6) * Math.min(1, k * 2); }); } };
}
/** Torre de perforación de rescate (estructura roja con luces de trabajo) en (x,0,z), ~16 m de alto. t.mover(t) gira la barra. */
export function torrePerforacion(sc, x = 0, z = 0, { color = 0xb8321e, alto = 16 } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); sc.add(g); const ac = M.mat(color, { roughness: 0.5, metalness: 0.4 }), gr = M.mat(0x3a3c3e, { metalness: 0.6 });
  M.caja(g, 7, 1.2, 3.2, -1.5, 0.6, 0, M.mat(0xd8a020, { metalness: 0.3 })); M.caja(g, 2.4, 2.2, 3.2, -4, 1.7, 0, M.mat(0xd8a020, { metalness: 0.3 }));
  for (const [px, pz] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, alto, 0.18), ac); p.position.set(px * (1 - 0.0), alto / 2 + 1.2, pz); p.castShadow = true; g.add(p); }
  for (let y = 2.5; y < alto; y += 1.6) { M.caja(g, 1.6, 0.08, 0.08, 0, y, -0.7, ac, false); M.caja(g, 1.6, 0.08, 0.08, 0, y, 0.7, ac, false); M.caja(g, 0.08, 0.08, 1.6, -0.7, y, 0, ac, false); M.caja(g, 0.08, 0.08, 1.6, 0.7, y, 0, ac, false); }
  const barra = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, alto - 2, 12), gr); barra.position.set(0, alto / 2 + 1, 0); g.add(barra);
  const marcas = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.5, 0.06), M.mat(0xeeeeee)); marcas.position.set(0, 3, 0.16); barra.add(marcas); marcas.position.set(0, 0, 0.16);
  for (const y of [alto + 1, alto * 0.55]) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.2), emis(0xfff2c8, 3)); f.position.set(0.9, y, 0.9); g.add(f);
    const l = new THREE.SpotLight(0xfff0d0, 120, 40, 0.8, 0.6, 1.3); l.position.set(0.9, y, 0.9); const tg = new THREE.Object3D(); tg.position.set(4, 0, 6); g.add(tg); l.target = tg; g.add(l); }
  return { g, mover(t) { barra.rotation.y = t * 6; } };
}
/** Boca del pozo de rescate: tubo de acero que sale del suelo, castillete (marco) con polea arriba y cable. Centro en (x,0,z).
 *  Úsalo con capsulaRescate: pon la cápsula en (x, y, z) y súbela. */
export function bocaPozo(sc, x = 0, z = 0, { alto = 7, color = 0xc8c8c4 } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); sc.add(g); const ac = M.mat(color, { metalness: 0.6, roughness: 0.35 });
  const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.6, 24, 1, true), M.mat(0x6a6c6e, { metalness: 0.7, side: THREE.DoubleSide })); tubo.position.y = 0.3; g.add(tubo);
  const hueco = new THREE.Mesh(new THREE.CircleGeometry(0.53, 24), new THREE.MeshBasicMaterial({ color: 0x020202 })); hueco.rotation.x = -Math.PI / 2; hueco.position.y = 0.32; g.add(hueco);
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, alto, 0.22), ac); p.position.set(s * 1.4, alto / 2, 0); p.rotation.z = -s * 0.12; p.castShadow = true; g.add(p); }
  M.caja(g, 2.6, 0.25, 0.3, 0, alto - 0.1, 0, ac);
  const rueda = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.08, 8, 24), M.mat(0xd83a1e, { metalness: 0.4 })); rueda.position.set(0, alto + 0.3, 0); g.add(rueda);
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 6), M.mat(0x222222)); g.add(cable);
  return { g, rueda, cable(yTop) { const h = Math.max(0.05, alto - yTop); cable.scale.y = h; cable.position.set(0, yTop + h / 2, 0); }, mover(t) { rueda.rotation.z = -t * 3; } };
}
/** Cápsula de rescate cilíndrica (Fénix 2 de Chile: blanca con franjas rojas y azules; o amarilla como la de Quecreek). Alto ~3,9 m, la base en y=0
 *  del grupo. c.g = grupo; c.luz(k) prende la baliza de arriba. tipo: 'fenix' | 'amarilla'. */
export function capsulaRescate(sc, { tipo = 'fenix' } = {}) {
  const g = new THREE.Group(); sc.add(g); const blanco = M.mat(tipo === 'fenix' ? 0xf2f2ee : 0xe8b820, { roughness: 0.35, metalness: 0.35 });
  const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 2.9, 28), blanco); cuerpo.position.y = 1.75; cuerpo.castShadow = true; g.add(cuerpo);
  if (tipo === 'fenix') { const rojo = M.mat(0xc8202a, { roughness: 0.4, metalness: 0.3 }), azul = M.mat(0x1f3f9a, { roughness: 0.4, metalness: 0.3 });
    for (const [y, m] of [[0.75, azul], [2.75, rojo], [3.05, azul]]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.22, 28), m); f.position.y = y; g.add(f); } }
  const reja = M.mat(0x4a4c4e, { metalness: 0.7 });
  for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 6), reja); const a = i / 6 * Math.PI * 2; r.position.set(Math.cos(a) * 0.29, 1.5, Math.sin(a) * 0.29); g.add(r); }
  const ventana = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.9, 0.3), M.mat(0x0c1218, { roughness: 0.1, metalness: 0.8 })); ventana.position.set(0.25, 1.5, 0); g.add(ventana);
  const tapa = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.29, 0.25, 24), reja); tapa.position.y = 3.3; g.add(tapa);
  const arg = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.03, 6, 16), reja); arg.position.y = 3.5; g.add(arg);
  for (const s of [-1, 1]) { const rd = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 12), M.mat(0x111111)); rd.rotation.x = Math.PI / 2; rd.position.set(0, 2.9, s * 0.3); g.add(rd); }
  const bal = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), emis(0xff3020, 3)); bal.position.y = 3.62; g.add(bal); const lb = new THREE.PointLight(0xff4020, 0, 5); lb.position.y = 3.65; g.add(lb);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.2, 0.3, 24), reja); base.position.y = 0.15; g.add(base);
  return { g, luz(k) { bal.visible = k > 0.5; lb.intensity = k > 0.5 ? 4 : 0; } };
}
/** Refugio de una mina (cuarto pequeño en la roca, 6 x 5 m, techo a 3 m): bancas de madera a los lados (asiento a y≈0.45 en x=±1.9),
 *  botiquín blanco con cruz, tanques de oxígeno, cajas, latas sobre una mesita en (0,0,-1.2), una lámpara débil. Entrada hacia +Z. */
export function refugioMina(sc, { luz = 1 } = {}) {
  sc.background = new THREE.Color(0x030303); sc.fog = new THREE.FogExp2(0x0a0806, 0.05);
  sc.add(new THREE.HemisphereLight(0x8a7a68, 0x0c0a08, 0.22 * luz));
  const roca = M.matTex(M.TEX.roca(), [4, 2], 0x7a6e62), az = _azar(7);
  M.caja(sc, 8, 0.3, 9, 0, -0.15, -1, M.matTex(M.TEX.arena(), [3, 3], 0x5a5046));
  for (let i = 0; i < 40; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1.1 + az() * 0.7, 1), roca); const a = az();
    if (i < 14) r.position.set(-3.4 - az() * 0.4, az() * 3, -5 + az() * 9); else if (i < 28) r.position.set(3.4 + az() * 0.4, az() * 3, -5 + az() * 9); else r.position.set(-3 + az() * 6, 3.4 + az() * 0.4, -5 + az() * 9);
    r.receiveShadow = true; sc.add(r); }
  for (let x = -3; x <= 3; x += 1.2) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4, 1), roca); r.position.set(x, 1.2 + az() * 1.4, -4.6); sc.add(r); }
  const mad = M.mat(0x6a4a2e, { roughness: 0.9 });
  for (const s of [-1, 1]) { M.caja(sc, 0.55, 0.08, 6, s * 1.9, 0.45, -1, mad); for (const zz of [-3.6, -1, 1.6]) M.caja(sc, 0.08, 0.45, 0.08, s * 1.9, 0.22, zz, mad); }
  M.caja(sc, 0.9, 0.06, 0.6, 0, 0.6, -1.2, mad); for (const [px, pz] of [[-0.4, -0.25], [0.4, -0.25], [-0.4, 0.25], [0.4, 0.25]]) M.caja(sc, 0.05, 0.6, 0.05, px, 0.3, -1.2 + pz, mad, false);
  const lata = M.mat(0xb8bcc0, { metalness: 0.8, roughness: 0.3 }), etiqueta = M.mat(0x2a6ab0);
  for (let i = 0; i < 5; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.05, 14), lata); l.position.set(-0.3 + i * 0.13, 0.655, -1.25 + (i % 2) * 0.12); sc.add(l);
    const e = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.025, 14), etiqueta); e.position.copy(l.position); sc.add(e); }
  const caja = M.caja(sc, 0.6, 0.45, 0.25, 2.6, 1.6, -3.9, M.mat(0xf0f0ea)); const cr = M.mat(0xd02020);
  M.caja(sc, 0.3, 0.08, 0.02, 2.6, 1.6, -3.76, cr, false); M.caja(sc, 0.08, 0.3, 0.02, 2.6, 1.6, -3.76, cr, false);
  for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.1, 14), M.mat(0x2a7a3a, { metalness: 0.4, roughness: 0.4 })); t.position.set(-2.7 + i * 0.25, 0.55, -3.9); t.castShadow = true; sc.add(t); }
  for (let i = 0; i < 3; i++) M.caja(sc, 0.5, 0.4, 0.4, 2.7, 0.2 + i * 0.41, 1.8, M.mat(0x7a6a50));
  const foco = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), emis(0xffd890, 2)); foco.position.set(0, 2.75, -1); sc.add(foco);
  const l = new THREE.PointLight(0xffc880, 5 * luz, 7, 1.5); l.position.set(0, 2.6, -1); l.castShadow = true; l.shadow.mapSize.set(512, 512); sc.add(l);
  return { foco: l };
}
/** Broca de acero que atraviesa el techo de roca (sonda de rescate). b.bajar(y) pone la punta a esa altura (y=3.2 → todavía no sale);
 *  b.mover(t) la hace girar y suelta polvito. Centro en (x, z). */
export function brocaTecho(sc, x = 0, z = 0, { techo = 3.3 } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); sc.add(g);
  const barra = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 6, 12), M.mat(0x8a8c8e, { metalness: 0.8, roughness: 0.3 })); g.add(barra);
  const punta = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 10), M.mat(0x6a6050, { metalness: 0.9, roughness: 0.35 })); punta.rotation.x = Math.PI; g.add(punta);
  const tierra = []; for (let i = 0; i < 40; i++) { const p = new THREE.Mesh(new THREE.DodecahedronGeometry(0.025 + Math.random() * 0.04, 0), M.mat(0x6a5a48)); p.userData = { f: Math.random(), a: Math.random() * 6.3, r: Math.random() * 0.4 }; g.add(p); tierra.push(p); }
  let yp = techo + 0.5;
  const res = { g, bajar(y) { yp = y; punta.position.y = y; barra.position.y = y + 3.15; },
    mover(t) { barra.rotation.y = t * 8; punta.rotation.y = t * 8; const sale = yp < techo;
      tierra.forEach(p => { const f = (p.userData.f + t * 0.8) % 1; p.visible = sale; p.position.set(Math.cos(p.userData.a) * (0.1 + p.userData.r * f), techo - f * f * 3.2, Math.sin(p.userData.a) * (0.1 + p.userData.r * f)); }); } };
  res.bajar(yp); return res;
}
/** Nave alargada oscura con 4 luces blancas y una luz verde (relato de Valentich, 1978). Largo ~14 m a lo largo de X. n.g; n.pulso(t). */
export function naveCuatroLuces(sc, escala = 1) {
  const g = new THREE.Group(); sc.add(g);
  const cuerpo = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 16), M.mat(0x2a2e34, { metalness: 0.9, roughness: 0.25 })); cuerpo.scale.set(7, 1.1, 2.4); g.add(cuerpo);
  const lz = []; for (const x of [-5, -1.7, 1.7, 5]) { const s = brilloSprite('#ffffff', 4, 1); s.position.set(x, -0.9, 0); g.add(s); lz.push(s); const c = brilloSprite('#dfe8ff', 1.2, 1); c.position.set(x, -0.95, 0); g.add(c); }
  const v = brilloSprite('#40ff70', 5, 1); v.position.set(0, 0.6, 0); g.add(v);
  const luz = new THREE.PointLight(0xccffdd, 0, 60, 1.3); g.add(luz);
  g.scale.setScalar(escala);
  return { g, luz, pulso(t) { lz.forEach((s, i) => s.scale.setScalar(4 + Math.sin(t * 6 + i * 1.7) * 0.8)); v.scale.setScalar(5 + Math.sin(t * 4) * 1.2); } };
}
/** Desierto de Atacama (Chile) de día: tierra café sin plantas, cerros pelados alrededor, cielo limpio. Boca de mina con marco de madera
 *  en el cerro del fondo (portal en (0, 0, -18), mirando a +Z). noche=true → cielo de noche con estrellas (para el rescate). */
export function desiertoAtacama(sc, { noche = false, semilla = 5 } = {}) {
  const az = _azar(semilla);
  if (noche) { M.cielo(sc, '#03050c', '#1a2236'); sc.fog = new THREE.Fog(0x141a28, 40, 160); sc.add(new THREE.HemisphereLight(0x5a6a90, 0x1a1410, 0.5)); }
  else { M.cielo(sc, '#3f74c4', '#d6e2ee'); sc.fog = new THREE.Fog(0xd8d4c8, 50, 220); M.luces(sc, { sol: 2.8, cielo_: 1.0, dir: [14, 22, 10], color: 0xfff2dc }); }
  M.caja(sc, 400, 0.2, 400, 0, -0.1, 0, M.matTex(M.TEX.arena(), [80, 80], 0xa07c58));
  const tierra = M.matTex(M.TEX.arena(), [10, 5], 0x8e6a48);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + az() * 0.3, d = 60 + az() * 50, r = 25 + az() * 25;
    const c = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), tierra); c.scale.y = 0.35 + az() * 0.25; c.position.set(Math.cos(a) * d, -0.5, Math.sin(a) * d - 20); sc.add(c); }
  const cerro = new THREE.Mesh(new THREE.SphereGeometry(22, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), tierra); cerro.scale.set(1.2, 0.55, 1); cerro.position.set(0, -0.3, -38); sc.add(cerro);
  const mad = M.mat(0x5a4632, { roughness: 0.9 });
  M.caja(sc, 6, 6, 4, 0, 3, -19.5, M.mat(0x7e5e40)); M.caja(sc, 4, 4.2, 0.3, 0, 2.1, -17.4, new THREE.MeshBasicMaterial({ color: 0x050403 }));
  M.caja(sc, 0.4, 4.6, 0.4, -2.2, 2.3, -17.3, mad); M.caja(sc, 0.4, 4.6, 0.4, 2.2, 2.3, -17.3, mad); M.caja(sc, 5, 0.45, 0.45, 0, 4.6, -17.3, mad);
  const cart = document.createElement('canvas'); cart.width = 512; cart.height = 128; const g = cart.getContext('2d'); g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#3a2a18'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.fillText('MINA SAN JOSÉ', 256, 86);
  const tc = new THREE.CanvasTexture(cart); tc.colorSpace = THREE.SRGBColorSpace; const letrero = new THREE.Mesh(new THREE.PlaneGeometry(4, 1), new THREE.MeshStandardMaterial({ map: tc })); letrero.position.set(0, 5.5, -17.05); sc.add(letrero);
  for (let i = 0; i < 40; i++) { const r = new THREE.Mesh(new THREE.IcosahedronGeometry(0.15 + az() * 0.5, 0), M.mat(0x6e5a48, { flatShading: true })); r.position.set((az() - 0.5) * 40, 0.05, 10 - az() * 28); if (Math.abs(r.position.x) < 3) continue; r.castShadow = true; sc.add(r); }
  if (noche) { const n = 900, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = az() * 6.28, b = az() * 1.2 + 0.15; p[i * 3] = Math.cos(a) * Math.cos(b) * 150; p[i * 3 + 1] = Math.sin(b) * 150; p[i * 3 + 2] = Math.sin(a) * Math.cos(b) * 150; }
    const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(p, 3)); sc.add(new THREE.Points(gg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.6, sizeAttenuation: true, fog: false }))); }
  return { letrero };
}
/** Bandera de Chile en un mástil (x,z), alto ~4 m. b.mover(t) la hace ondear. */
export function banderaChile(sc, x = 0, z = 0, { alto = 4, giro = 0 } = {}) {
  const c = document.createElement('canvas'); c.width = 300; c.height = 200; const g = c.getContext('2d');
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 300, 100); g.fillStyle = '#d52b1e'; g.fillRect(0, 100, 300, 100); g.fillStyle = '#0039a6'; g.fillRect(0, 0, 100, 100);
  g.fillStyle = '#ffffff'; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 12 : 30, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(50 + Math.cos(a) * r, 50 + Math.sin(a) * r); } g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.PlaneGeometry(1.5, 1, 16, 4), base = geo.attributes.position.array.slice();
  const tela = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.8 }));
  const gr = new THREE.Group(); gr.position.set(x, 0, z); gr.rotation.y = giro * Math.PI / 180; sc.add(gr);
  const palo = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, alto, 6), M.mat(0x8a8a8a)); palo.position.y = alto / 2; gr.add(palo);
  tela.position.set(0.77, alto - 0.55, 0); gr.add(tela);
  return { g: gr, mover(tt) { const a = geo.attributes.position.array; for (let i = 0; i < a.length; i += 3) { const xx = base[i] + 0.75; a[i + 2] = Math.sin(xx * 4 - tt * 5) * 0.1 * xx; } geo.attributes.position.needsUpdate = true; } };
}

// ======================= 6-dic: arroyo helado en ladera nevada (Anna Bågenholm, Narvik 1999) =======================
/** Arroyo congelado en una ladera nevada de día: franja de hielo a lo largo de X (z≈0.2), cascada helada al fondo, hueco con agua
 *  negra y dos esquís que salen del hielo (g.visible = hueco). Devuelve {lad, g, agua, pedazos, sk, tira}. */
export function arroyoHelado(s, { hueco = true, esquis = true } = {}) {
  const lad = laderaNevada(s, { noche: false, incl: 18, bosque: 14, viento: 0.5 }); s.fog = new THREE.FogExp2(0xc8ced6, 0.007);
  cordillera(s, { z: 70, lado: -1, nieve: 0xf2f4f8, roca: 0x5a5e66, n: 18, semilla: 6, x0: -170, paso: 20 });
  for (let i = 0; i < 40; i++) { const h = 4 + (i % 4); const c = new THREE.Mesh(new THREE.ConeGeometry(1.2, h, 7), M.mat(0x26382c, { roughness: 1 })); const z = -14 - (i % 5) * 3; c.position.set(-30 + i * 1.6 + (i % 3), h / 2 + lad.alto(z) - 0.3, z); c.castShadow = true; s.add(c); }
  const hielo = M.mat(0xbcd6e4, { roughness: 0.25, metalness: 0.1 });
  const tira = new THREE.Mesh(new THREE.PlaneGeometry(60, 2.4), hielo); tira.rotation.x = -Math.PI / 2; tira.position.set(0, 0.025, 0.2); tira.receiveShadow = true; s.add(tira);
  // rocas a los lados del arroyo
  for (let i = 0; i < 26; i++) { const r = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12 + (i % 5) * 0.05, 0), M.mat(0x4a4a50, { flatShading: true }));
    r.position.set(-14 + i * 1.15, 0.08, (i % 2 ? 1.5 : -1.1) + Math.sin(i) * 0.2); r.scale.y = 0.55; r.castShadow = true; s.add(r); }
  // cascada congelada al fondo (columnas de hielo)
  for (let i = 0; i < 9; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.45, 5 + (i % 3), 7), M.mat(0xd8eaf2, { roughness: 0.2, flatShading: true }));
    c.position.set(-9 + i * 0.5, lad.alto(-5.2) + (5 + (i % 3)) / 2 - 0.4, -5.2 + Math.sin(i) * 0.2); s.add(c); }
  const g = new THREE.Group(); s.add(g);
  const agua = new THREE.Mesh(new THREE.CircleGeometry(0.75, 28), new THREE.MeshStandardMaterial({ color: 0x050b12, roughness: 0.05, metalness: 0.6 }));
  agua.rotation.x = -Math.PI / 2; agua.position.set(0, 0.03, 0.2); g.add(agua);
  const pedazos = [];
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28, b = new THREE.Mesh(new THREE.BoxGeometry(0.35 + (i % 3) * 0.1, 0.18, 0.3), hielo);
    b.position.set(Math.cos(a) * 0.85, 0.06, 0.2 + Math.sin(a) * 0.85); b.rotation.set(0.25 * Math.sin(i * 3), a, 0.2 * Math.cos(i)); b.castShadow = true; g.add(b); pedazos.push(b); }
  const sk = [];
  if (esquis) for (const dx of [-0.13, 0.13]) { const e = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.7, 0.02), M.mat(0xc81e28, { roughness: 0.4 }));
    e.position.set(dx, 0.72, 0.42); e.rotation.set(0.35, 0, dx * 0.25); e.castShadow = true; g.add(e); sk.push(e);
    const bota = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.2, 0.26), M.mat(0x3a4250, { roughness: 0.6 })); bota.position.set(dx, 0.12, 0.2); bota.rotation.x = 0.35; g.add(bota); }
  g.visible = hueco;
  return { lad, g, agua, pedazos, sk, tira };
}

// ======================= 6-dic: cielo nocturno sobre una ciudad vista desde el aire + luz de colores (OVNI de Teherán, 1976) =======================
/** Noche vista desde un avión: cielo con estrellas, suelo negro con miles de luces de ciudad (centro en (0,0), radio r) y cerros
 *  oscuros al norte (-Z). El avión vuela a la altura que quieras (ej. y=60). Devuelve {estrellas}. */
export function ciudadDesdeAire(sc, { r = 900, n = 9000, semilla = 11, cerros = true } = {}) {
  M.cielo(sc, '#010208', '#0d1428'); sc.fog = new THREE.FogExp2(0x060a16, 0.0016);
  sc.add(new THREE.HemisphereLight(0x5060a0, 0x0a0806, 0.5));
  const lu = new THREE.DirectionalLight(0x8fa0ff, 0.6); lu.position.set(-30, 60, 20); sc.add(lu);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), M.mat(0x05060a, { roughness: 1 })); piso.rotation.x = -Math.PI / 2; sc.add(piso);
  const az = _azar(semilla), p = new Float32Array(n * 3), c = new Float32Array(n * 3);
  const cols = [[1, 0.75, 0.4], [1, 0.9, 0.65], [0.9, 0.95, 1], [1, 0.6, 0.25]];
  for (let i = 0; i < n; i++) { const a = az() * 6.283, d = Math.pow(az(), 0.6) * r; p.set([Math.cos(a) * d + (az() - 0.5) * 30, 0.5, Math.sin(a) * d * 0.8], i * 3);
    const k = cols[i % 4], b = 0.5 + az() * 0.5; c.set([k[0] * b, k[1] * b, k[2] * b], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  sc.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 2.2, vertexColors: true, sizeAttenuation: true, fog: false })));
  const ns = 1500, ps = new Float32Array(ns * 3); for (let i = 0; i < ns; i++) { const a = az() * 6.283, e = 0.05 + az() * 1.4; ps.set([Math.cos(a) * Math.cos(e) * 2500, Math.sin(e) * 2500, Math.sin(a) * Math.cos(e) * 2500], i * 3); }
  const gs = new THREE.BufferGeometry(); gs.setAttribute('position', new THREE.BufferAttribute(ps, 3));
  const estrellas = new THREE.Points(gs, new THREE.PointsMaterial({ color: 0xffffff, size: 2.5, sizeAttenuation: false, fog: false })); sc.add(estrellas);
  if (cerros) for (let i = 0; i < 20; i++) { const h = 120 + az() * 200, m = new THREE.Mesh(new THREE.ConeGeometry(220 + az() * 200, h, 6), M.mat(0x07080c, { flatShading: true }));
    m.position.set(-1600 + i * 170, h / 2 - 10, -1100 - az() * 300); sc.add(m); }
  return { estrellas };
}
/** Luz enorme que cambia de color (rojo, verde, naranja, azul) tan brillante que no se ve el cuerpo; o.g = grupo, o.pulso(t).
 *  o.bola = esfera brillante pequeña que puede salir de ella (o.bola.position relativo al mundo; o.bola.visible). */
export function luzColores(sc, escala = 1) {
  const g = new THREE.Group(); sc.add(g);
  const nuc = brilloSprite('#ffffff', 10, 1); g.add(nuc);
  const cs = ['#ff3030', '#30ff60', '#ff9a20', '#3080ff'], ls = cs.map((c, i) => { const s = brilloSprite(c, 26, 0.85); s.position.set(Math.cos(i * 1.57) * 4, Math.sin(i * 1.57) * 2, 0); g.add(s); return s; });
  const halo = brilloSprite('#c8d8ff', 70, 0.35); g.add(halo);
  const luz = new THREE.PointLight(0xffffff, 0, 400, 1.2); g.add(luz);
  const bola = new THREE.Group(); bola.add(brilloSprite('#ffffff', 4, 1)); bola.add(brilloSprite('#ffd890', 11, 0.7)); bola.visible = false; sc.add(bola);
  g.scale.setScalar(escala);
  return { g, bola, luz, pulso(t) { ls.forEach((s, i) => { const k = 0.5 + 0.5 * Math.sin(t * 7 + i * 1.6); s.material.opacity = 0.35 + 0.65 * k; s.scale.setScalar(22 + 10 * k); });
    nuc.scale.setScalar(9 + Math.sin(t * 13) * 1.5); luz.color.setHSL((t * 0.8) % 1, 1, 0.6); luz.intensity = 4000; } };
}

// ======================= 6-dic: cohete de pruebas Athena (1970), tren de carga y tambores (Zona del Silencio, Mapimí) =======================
/** Cohete/misil de pruebas blanco de ~9 m (frente hacia +Y), con aletas negras y fuego en la cola. c.g = grupo; c.motor(on, t).
 *  Inclínalo con c.g.rotation.z. */
export function cohetePrueba(sc, { largo = 9 } = {}) {
  const g = new THREE.Group(), bl = M.mat(0xf0efe8, { roughness: 0.4, metalness: 0.2 }), ng = M.mat(0x1a1a1c, { roughness: 0.5 });
  const cu = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, largo, 20), bl); g.add(cu);
  const pu = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.8, 20), bl); pu.position.y = largo / 2 + 0.9; g.add(pu);
  for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.51, 0.51, 0.18, 20), ng); b.position.y = -largo / 2 + 1.5 + k * 2.6; g.add(b); }
  for (let i = 0; i < 4; i++) { const a = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.4, 1.0), ng); const r = i * Math.PI / 2; a.position.set(Math.cos(r) * 0.85, -largo / 2 + 0.7, Math.sin(r) * 0.85); a.rotation.y = -r; g.add(a); }
  const fu = []; for (let i = 0; i < 12; i++) { const f = brilloSprite(i < 3 ? '#fff6d8' : i < 7 ? '#ffa040' : '#ff5010', 1.4 + i * 0.3, 1 - i * 0.06); g.add(f); fu.push(f); }
  const luz = new THREE.PointLight(0xffa050, 0, 120, 1.4); luz.position.y = -largo / 2 - 1; g.add(luz);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); sc.add(g);
  return { g, motor(on, t) { fu.forEach((f, i) => { f.visible = on; f.position.set(Math.sin(t * 30 + i) * 0.05, -largo / 2 - 0.4 - i * 0.55, 0); f.scale.setScalar((1.4 + i * 0.3) * (0.9 + 0.2 * Math.sin(t * 40 + i))); }); luz.intensity = on ? 400 : 0; } };
}
/** Tren de carga de los años 70 sobre una vía a lo largo de X (en z=0): locomotora diésel + n vagones (furgones, plataformas, tanques).
 *  Devuelve {g, vagones}. Mueve g.position.x para que avance. */
export function trenCarga(sc, { n = 6, semilla = 4 } = {}) {
  const g = new THREE.Group(); sc.add(g); const az = _azar(semilla);
  const riel = M.mat(0x5a5650, { metalness: 0.6, roughness: 0.5 }), dur = M.mat(0x4a3a2a, { roughness: 1 });
  for (const z of [-0.72, 0.72]) M.caja(sc, 400, 0.12, 0.08, 0, 0.18, z, riel);
  for (let x = -200; x < 200; x += 0.9) M.caja(sc, 0.25, 0.1, 2.4, x, 0.06, 0, dur, false);
  const loco = new THREE.Group(); g.add(loco);
  const ama = M.mat(0xd8a020, { roughness: 0.6 }), neg = M.mat(0x1c1c1e, { roughness: 0.7 });
  const b1 = new THREE.Mesh(new THREE.BoxGeometry(14, 2.6, 2.9), ama); b1.position.y = 2.4; loco.add(b1);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(3, 1.2, 2.9), ama); cab.position.set(4.5, 4.3, 0); loco.add(cab);
  const ven = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.6, 2.4), M.mat(0x2a3a48, { metalness: 0.8, roughness: 0.1 })); ven.position.set(6.02, 4.4, 0); loco.add(ven);
  const ch = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.5, 3), neg); ch.position.y = 0.9; loco.add(ch);
  const vagones = [loco]; let x = -15.5;
  for (let i = 0; i < n; i++) { const v = new THREE.Group(); v.position.x = x; g.add(v); const tipo = i % 3;
    const base = new THREE.Mesh(new THREE.BoxGeometry(13, 0.4, 2.9), neg); base.position.y = 1.0; v.add(base);
    if (tipo === 0) { const c = new THREE.Mesh(new THREE.BoxGeometry(13, 3, 2.9), M.mat([0x7a3a24, 0x5a4a3a, 0x6a2a20][i % 3], { roughness: 0.9 })); c.position.y = 2.7; v.add(c); }
    else if (tipo === 2) { const c = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 12, 18), M.mat(0x2a2a2c, { roughness: 0.6 })); c.rotation.z = Math.PI / 2; c.position.y = 2.5; v.add(c); }
    for (const xx of [-4.5, 4.5]) for (const z of [-0.72, 0.72]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.15, 14), neg); r.rotation.x = Math.PI / 2; r.position.set(xx, 0.5, z); v.add(r); }
    vagones.push(v); x -= 13.6; }
  for (const xx of [-4.5, 4.5]) for (const z of [-0.72, 0.72]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.15, 14), neg); r.rotation.x = Math.PI / 2; r.position.set(xx, 0.5, z); loco.add(r); }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { g, vagones };
}
/** Tambor metálico de 200 litros (amarillo con banda negra) en (x, y, z). */
export function tambor(sc, x = 0, y = 0, z = 0, color = 0xd8b020) {
  const g = new THREE.Group(); g.position.set(x, y, z); sc.add(g);
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.88, 18), M.mat(color, { roughness: 0.5, metalness: 0.4 })); c.position.y = 0.44; c.castShadow = true; g.add(c);
  for (const y of [0.3, 0.6]) { const b = new THREE.Mesh(new THREE.TorusGeometry(0.305, 0.015, 6, 24), M.mat(0x222222)); b.rotation.x = Math.PI / 2; b.position.y = y; g.add(b); }
  return g;
}

// ======================= 16-dic: hangar militar de noche, camilla tapada, bombardero de 8 motores, pradera con cerca, virus, prueba rápida,
// vía respiratoria por dentro, sala moderna, consultorio, playa patagónica, ballena franca, gaviota =======================
/** Hangar militar de noche por dentro: piso de concreto, paredes de lámina con costillas, portón al fondo (z=-9), focos colgados y una luz fría
 *  en el centro (0,0). h.titilar(t) hace parpadear un poco la luz. */
export function hangarNoche(sc, { color = 0xcfe4ff } = {}) {
  sc.background = new THREE.Color(0x05070a); sc.fog = new THREE.FogExp2(0x070a0f, 0.035);
  sc.add(new THREE.HemisphereLight(0xa8bcd8, 0x2a2620, 0.95));
  M.caja(sc, 26, 0.1, 30, 0, -0.05, 0, M.matTex(M.TEX.concreto(), [7, 8], 0x6b6d6e, { roughness: 0.6 }));
  const lam = M.mat(0x46524e, { roughness: 0.6, metalness: 0.45 }), cost = M.mat(0x2c3330, { roughness: 0.6, metalness: 0.5 });
  M.caja(sc, 26, 8, 0.2, 0, 4, -9, lam); for (const s of [-1, 1]) M.caja(sc, 0.2, 8, 30, s * 10, 4, 0, lam);
  for (let z = -8; z < 14; z += 2.4) for (const s of [-1, 1]) { M.caja(sc, 0.3, 8, 0.3, s * 9.8, 4, z, cost); const v = M.caja(sc, 10.6, 0.25, 0.25, s * 4.9, 8.6, z, cost); v.rotation.z = -s * 0.2; }
  for (let x = -9; x <= 9; x += 1.5) M.caja(sc, 0.08, 7.6, 0.08, x, 3.8, -8.85, cost);
  M.caja(sc, 8, 5.6, 0.12, 0, 2.8, -8.8, M.mat(0x59645f, { metalness: 0.5, roughness: 0.55 })); M.caja(sc, 0.06, 5.6, 0.14, 0, 2.8, -8.74, M.mat(0x111111));
  const caja_ = M.mat(0x4a4f34, { roughness: 0.9 });
  for (const [x, z, w, h] of [[-7.5, -6.5, 1.6, 1.2], [-7.4, -6.4, 1.0, 2.1], [-5.6, -7.3, 1.3, 0.9], [7.2, -6.9, 1.8, 1.4], [8, -4.6, 1.2, 1.0], [-8.2, -3.6, 1.1, 1.3]]) M.caja(sc, w, h, 1.1, x, h / 2, z, caja_);
  const focos = [];
  for (const [x, z, i] of [[0, 0, 95], [-5, -5, 26], [5, -5, 26]]) {
    const p = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.32, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0x22302a, side: THREE.DoubleSide })); p.position.set(x, 4.9, z); sc.add(p);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), emis(color, 5)); b.position.set(x, 4.8, z); sc.add(b); M.caja(sc, 0.03, 3.6, 0.03, x, 6.8, z, M.mat(0x111111), false);
    const l = new THREE.SpotLight(color, i, 16, 0.62, 0.6, 1.3); l.position.set(x, 4.8, z); const tg = new THREE.Object3D(); tg.position.set(x, 0, z); sc.add(tg); l.target = tg;
    if (!focos.length) { l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -0.001; l.shadow.normalBias = 0.05; } sc.add(l); focos.push([l, i]);
    cono(sc, x, 4.8, z, 4.8, 2.8, color, i > 50 ? 0.05 : 0.025); }
  return { focos, titilar(t) { const k = Math.sin(t * 23) > 0.93 ? 0.45 : 1; focos[0][0].intensity = focos[0][1] * k; } };
}
/** Camilla metálica con un bulto tapado por una sábana (nada gráfico: solo tela). Eje largo en X, centro (x,z). largo del bulto en metros. */
export function camillaTapada(sc, x = 0, z = 0, { largo = 1.35, giro = 0 } = {}) {
  const g = new THREE.Group(), met = M.mat(0xaab0b6, { metalness: 0.85, roughness: 0.3 }); g.position.set(x, 0, z); g.rotation.y = giro; sc.add(g);
  M.caja(g, 2.1, 0.06, 0.66, 0, 0.78, 0, met);
  for (const a of [-0.9, 0.9]) for (const b of [-0.3, 0.3]) { M.caja(g, 0.04, 0.76, 0.04, a, 0.42, b, met); const r = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 12), M.mat(0x111111)); r.rotation.x = Math.PI / 2; r.position.set(a, 0.06, b); g.add(r); }
  const n = 90, m = 44, geo = new THREE.PlaneGeometry(2.3, 1.25, n, m); geo.rotateX(-Math.PI / 2); const a = geo.attributes.position, L = largo / 2;
  const bulto = (px, pz, cx, rx, rz, h) => h * Math.exp(-Math.pow((px - cx) / rx, 4) - Math.pow(pz / rz, 4));
  for (let i = 0; i < a.count; i++) { const px = a.getX(i), pz = a.getZ(i);
    let y = Math.max(bulto(px, pz, -L + 0.14, 0.19, 0.17, 0.27), bulto(px, pz, -L * 0.1, L * 0.62, 0.19, 0.17), bulto(px, pz, L * 0.66, L * 0.36, 0.13, 0.11), bulto(px, pz, L - 0.04, 0.08, 0.12, 0.19));
    y += 0.008 * Math.sin(px * 21 + pz * 9) + 0.006 * Math.sin(pz * 34 - px * 6); const f = Math.max(0, Math.abs(pz) - 0.37); if (f > 0) { y -= f * 2.0 - 0.02 * Math.sin(px * 16); a.setZ(i, Math.sign(pz) * (0.38 + f * 0.14 + 0.02 * Math.sin(px * 16))); }
    a.setY(i, 0.87 + y); }
  geo.computeVertexNormals(); const s = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x7f878c, roughness: 1, side: THREE.DoubleSide })); s.castShadow = true; s.receiveShadow = true; g.add(s); return g;
}
/** Soldado de los años 60: uniforme verde oliva y gorra del mismo color. Devuelve la persona con p.userData.vestir() (llamar después de setTime). */
export async function soldado60(sc, anim, x = 0, z = 0, giro = 0) {
  const p = await persona(sc, 'Military_Male_02', anim, x, z, giro); uniformar(p, { color: [84, 86, 56] });
  p.traverse(o => { if (!o.isMesh) return; (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { const mp = m.map; if (!mp || !/head/i.test(m.name + ' ' + (mp.name || '') + ' ' + (mp.image?.src || ''))) return;
    const pinta = () => { const im = mp.image; if (!im || !im.width) return false; const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, c.width, c.height), a = d.data;
      for (let i = 0; i < a.length; i += 4) { const mx = Math.max(a[i], a[i + 1], a[i + 2]), mn = Math.min(a[i], a[i + 1], a[i + 2]); if (mx < 70 || mx > 205 || (mx - mn) / mx > 0.2) continue; const l = 0.45 + mx / 255 * 0.9; a[i] = 84 * l; a[i + 1] = 86 * l; a[i + 2] = 56 * l; }
      g.putImageData(d, 0, 0); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.flipY = mp.flipY; m.map = tx; m.needsUpdate = true; return true; };
    if (!pinta()) { const iv = setInterval(() => { if (pinta()) clearInterval(iv); }, 100); } }); }); return p;
}
/** Fusil al hombro (silueta simple) para soldados de guardia: se pega a la espalda. f.seguir() después de setTime. */
export function fusilEspalda(sc, p) {
  const g = new THREE.Group(), n = M.mat(0x1a1a1a, { roughness: 0.4, metalness: 0.6 }), w = M.mat(0x3c2616); sc.add(g);
  M.caja(g, 0.04, 0.75, 0.05, 0, 0.12, 0, n); M.caja(g, 0.045, 0.3, 0.1, 0, -0.35, 0.01, w); const v = new THREE.Vector3(), d = new THREE.Vector3();
  return { g, seguir() { p.updateMatrixWorld(true); (p.getObjectByName('Bip01_Spine2') || p).getWorldPosition(v); d.set(0, 0, -1).applyQuaternion(p.quaternion); g.position.copy(v).addScaledVector(d, 0.19); g.quaternion.copy(p.quaternion); g.rotateZ(0.45); } };
}
/** Bombardero de 8 motores de los 60 (tipo B-52): fuselaje largo gris, alas en flecha, 4 góndolas dobles, cola alta. Nariz +X, ~48 m. b.mover(t): luces. */
export function bombardero(sc) {
  const g = new THREE.Group(), gr = M.mat(0x77808a, { roughness: 0.45, metalness: 0.45 }), os = M.mat(0x3a4148, { roughness: 0.5, metalness: 0.4 }); sc.add(g);
  const fus = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 34, 24), gr); fus.rotation.z = Math.PI / 2; fus.scale.set(1, 1, 0.85); g.add(fus);
  const nz = new THREE.Mesh(new THREE.SphereGeometry(1.7, 24, 16), gr); nz.scale.set(2.2, 1, 0.85); nz.position.x = 17; g.add(nz);
  const co = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 0.7, 9, 24), gr); co.rotation.z = -Math.PI / 2; co.position.x = -21.4; co.position.y = 0.3; g.add(co);
  const vi = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.5, 2.1), emis(0x86b8d8, 0.5)); vi.position.set(18, 1.05, 0); vi.rotation.z = -0.4; g.add(vi);
  const ala = s => { const sh = new THREE.Shape(); sh.moveTo(6, 0); sh.lineTo(-9, 27); sh.lineTo(-12, 27); sh.lineTo(-3.5, 0); const ge = new THREE.ExtrudeGeometry(sh, { depth: 0.35, bevelEnabled: false }); ge.rotateX(Math.PI / 2); const m = new THREE.Mesh(ge, gr); m.scale.z = s; m.material = gr.clone(); m.material.side = THREE.DoubleSide; m.position.y = 1.2; g.add(m); };
  ala(1); ala(-1);
  const ls = []; for (const s of [1, -1]) for (const [x, z] of [[2.4, 9], [-2.6, 17]]) { for (const d of [-0.65, 0.65]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.5, 3.6, 16), os); m.rotation.z = -Math.PI / 2; m.position.set(x + 1.2, -0.2, s * z + d); g.add(m); const e = brilloSprite('#ff9a50', 1.6, 0.7); e.position.set(x - 0.9, -0.2, s * z + d); g.add(e); }
    const pl = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.3, 0.2), os); pl.position.set(x, 0.55, s * z); g.add(pl); }
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(-6, 9); sh.lineTo(-8.6, 9); sh.lineTo(-7, 0); const dv = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.35, bevelEnabled: false }), gr); dv.position.set(-17, 1.2, -0.17); g.add(dv);
  for (const s of [1, -1]) { const h = new THREE.Shape(); h.moveTo(0, 0); h.lineTo(-4, 8); h.lineTo(-6, 8); h.lineTo(-5, 0); const ge = new THREE.ExtrudeGeometry(h, { depth: 0.25, bevelEnabled: false }); ge.rotateX(Math.PI / 2); const m = new THREE.Mesh(ge, gr.clone()); m.material.side = THREE.DoubleSide; m.scale.z = s; m.position.set(-19, 1.2, 0); g.add(m); }
  for (const [c, z] of [['#ff3020', -27], ['#30ff60', 27]]) { const l = brilloSprite(c, 2.2, 1); l.position.set(-10, 1.2, z); g.add(l); ls.push(l); } const st = brilloSprite('#ffffff', 4, 1); st.position.set(-2, 2.4, 0); g.add(st);
  return { g, mover(t) { st.visible = (t % 1.2) < 0.12; } };
}
/** Pradera plana de noche (Dakota del Norte): pasto seco, cerca de alambre, granja lejana con luz, estrellas. */
export function praderaNoche(sc, { semilla = 5, luna = 1 } = {}) {
  M.cielo(sc, '#040814', '#22304a'); sc.fog = new THREE.FogExp2(0x101a2c, 0.010); let sem = semilla * 7919; const az = () => { sem = (sem + 0x6D2B79F5) | 0; let t = Math.imul(sem ^ (sem >>> 15), 1 | sem); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  sc.add(new THREE.HemisphereLight(0x6a80b0, 0x18140e, 0.7 * luna)); const l = new THREE.DirectionalLight(0xa8bcf0, 1.1 * luna); l.position.set(-20, 30, 15); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30 }); sc.add(l);
  M.caja(sc, 500, 0.2, 500, 0, -0.1, 0, M.matTex(M.TEX.arena(), [90, 90], 0x5a5238));
  const n = 42000, im = new THREE.InstancedMesh(new THREE.ConeGeometry(0.014, 0.42, 3), M.mat(0x4e4830, { roughness: 1 }), n), o = new THREE.Object3D();
  for (let i = 0; i < n; i++) { o.position.set((az() - 0.5) * 90, 0.2, (az() - 0.5) * 90); o.rotation.set((az() - 0.5) * 0.7, az() * 3, (az() - 0.5) * 0.7); o.scale.setScalar(0.6 + az()); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } sc.add(im);
  const est = new Float32Array(900 * 3); for (let i = 0; i < 900; i++) { const a = az() * 6.28, e = 0.06 + az() * 1.3; est[i * 3] = Math.cos(a) * Math.cos(e) * 240; est[i * 3 + 1] = Math.sin(e) * 240; est[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 240; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(est, 3)); sc.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xdfe8ff, size: 1.1, fog: false, transparent: true, opacity: 0.85 })));
  const m = M.mat(0x3c3226, { roughness: 1 }); for (let x = -60; x <= 60; x += 3.5) M.caja(sc, 0.12, 1.2, 0.12, x, 0.6, -14, m); for (const y of [0.5, 0.85, 1.12]) M.caja(sc, 125, 0.02, 0.02, 0, y, -14, M.mat(0x777777), false);
  M.caja(sc, 7, 4, 6, -34, 2, -70, M.mat(0x4a2a24)); M.caja(sc, 1, 1, 0.1, -34, 1.8, -66.9, emis(0xffb460, 1.2), false); return { az };
}
/** Partícula de virus con picos. tipo: 'vsr' (verde), 'rino' (azul, rugosa), 'adeno' (morado, 20 caras con antenas), 'covid' (rojo, corona), 'flu' (naranja).
 *  Devuelve el grupo (radio ~r). Gíralo con rotation. */
export function virus(sc, tipo = 'vsr', r = 1) {
  const C = { vsr: [0x3f9a5a, 0x9ff0b0], rino: [0x2f6fc0, 0x8fd0ff], adeno: [0x7a3fb0, 0xd8a8ff], covid: [0x8f8a8c, 0xe03a2a], flu: [0xc8742a, 0xffd080] }[tipo] || [0x888888, 0xffffff];
  const g = new THREE.Group(), cu = M.mat(C[0], { roughness: 0.45, emissive: C[0], emissiveIntensity: 0.18 }), pi = M.mat(C[1], { roughness: 0.4, emissive: C[1], emissiveIntensity: 0.25 }); sc.add(g);
  const base = tipo === 'adeno' ? new THREE.IcosahedronGeometry(r * 0.95, 0) : new THREE.IcosahedronGeometry(r * 0.82, 5);
  if (tipo !== 'adeno') { const a = base.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const u = v.clone().normalize(); v.multiplyScalar(1 + 0.035 * (Math.sin(u.x * 13) + Math.sin(u.y * 15) + Math.sin(u.z * 14))); a.setXYZ(i, v.x, v.y, v.z); } base.computeVertexNormals(); }
  const c = new THREE.Mesh(base, cu); if (tipo === 'adeno') cu.flatShading = true; c.castShadow = true; g.add(c);
  const n = { vsr: 60, rino: 90, adeno: 12, covid: 38, flu: 90 }[tipo] || 50, up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < n; i++) { let d; if (tipo === 'adeno') { const p = new THREE.IcosahedronGeometry(1, 0).attributes.position, vs = []; for (let j = 0; j < p.count; j++) { const q = new THREE.Vector3().fromBufferAttribute(p, j); if (!vs.some(w => w.distanceTo(q) < 0.01)) vs.push(q); } d = vs[i]; if (!d) continue; d.normalize(); }
    else { const y = 1 - 2 * (i + 0.5) / n, a = i * 2.39996, q = Math.sqrt(1 - y * y); d = new THREE.Vector3(Math.cos(a) * q, y, Math.sin(a) * q); }
    const s = new THREE.Group(); s.quaternion.setFromUnitVectors(up, d); s.position.copy(d).multiplyScalar(r * (tipo === 'adeno' ? 0.92 : 0.8)); g.add(s);
    if (tipo === 'rino') { const b = new THREE.Mesh(new THREE.SphereGeometry(r * 0.12, 10, 8), pi); b.position.y = r * 0.02; s.add(b); }
    else { const h = { vsr: 0.22, adeno: 0.42, covid: 0.26, flu: 0.17 }[tipo] * r, t = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.02, r * 0.025, h, 6), pi); t.position.y = h / 2; s.add(t);
      const b = new THREE.Mesh(new THREE.SphereGeometry(r * { vsr: 0.06, adeno: 0.08, covid: 0.1, flu: 0.045 }[tipo], 10, 8), pi); b.position.y = h; b.scale.y = tipo === 'covid' ? 0.7 : 1; s.add(b); } }
  return g;
}
/** Prueba rápida (cartucho blanco con ventanita). Acostada: largo en X, la cara hacia +Y, 1 unidad = 1 m de largo si esc=1.
 *  p.lineas(c, t): opacidad 0..1 de la línea C (control) y T (positiva). nombre = texto impreso ("COVID-19"). */
export function pruebaRapida(sc, { esc = 1, nombre = 'COVID-19' } = {}) {
  const g = new THREE.Group(); g.scale.setScalar(esc); sc.add(g); const bl = M.mat(0xf2f3f4, { roughness: 0.35 });
  M.caja(g, 1, 0.06, 0.32, 0, 0.03, 0, bl); for (const x of [-0.5, 0.5]) { const e = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.06, 24), bl); e.position.set(x, 0.03, 0); e.castShadow = true; g.add(e); }
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 300; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.3), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.5 })); pl.rotation.x = -Math.PI / 2; pl.position.y = 0.062; g.add(pl); let u = '';
  const p = { g, lineas(c, t) { const k = c.toFixed(2) + t.toFixed(2); if (k === u) return; u = k; const x = cv.getContext('2d'); x.fillStyle = '#f2f3f4'; x.fillRect(0, 0, 1024, 300);
    x.fillStyle = '#c9ced3'; x.beginPath(); x.roundRect(356, 82, 330, 136, 40); x.fill(); x.fillStyle = '#fbf6f4'; x.beginPath(); x.roundRect(368, 94, 306, 112, 30); x.fill();
    x.fillStyle = `rgba(200,30,70,${c})`; x.fillRect(445, 96, 18, 108); x.fillStyle = `rgba(200,30,70,${t})`; x.fillRect(570, 96, 18, 108);
    x.fillStyle = '#4a5058'; x.font = 'bold 44px sans-serif'; x.fillText('C', 438, 72); x.fillText('T', 566, 72); x.font = 'bold 46px sans-serif'; x.fillText(nombre, 70, 168);
    x.fillStyle = '#c9ced3'; x.beginPath(); x.ellipse(850, 150, 72, 52, 0, 0, 7); x.fill(); x.fillStyle = '#e9ebee'; x.beginPath(); x.ellipse(850, 150, 56, 38, 0, 0, 7); x.fill(); tx.needsUpdate = true; } };
  p.lineas(1, 0); return p;
}
/** Vía respiratoria por dentro: túnel rosado a lo largo de Z (de z=6 a z=-40), radio ~4, con pliegues y pelitos que se mueven. v.mover(t, irritada 0..1). */
export function viaRespiratoria(sc, { r = 4 } = {}) {
  sc.background = new THREE.Color(0x2a0a0c); sc.fog = new THREE.FogExp2(0x3a1012, 0.045); sc.add(new THREE.HemisphereLight(0xffd8d0, 0x50201c, 1.2));
  const l = new THREE.PointLight(0xfff0e8, 90, 40, 1.4); l.position.set(0, 1.5, 4); sc.add(l); const l2 = new THREE.PointLight(0xff9080, 60, 30, 1.4); l2.position.set(0, 0, -16); sc.add(l2);
  const ge = new THREE.CylinderGeometry(r, r, 60, 64, 140, true); ge.rotateX(Math.PI / 2); ge.translate(0, 0, -20); const a = ge.attributes.position;
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), an = Math.atan2(y, x), k = 1 - 0.07 * (0.5 + 0.5 * Math.sin(z * 2.4)) - 0.03 * Math.sin(an * 5 + z * 0.6); a.setXYZ(i, x * k, y * k, z); } ge.computeVertexNormals();
  const ma = new THREE.MeshStandardMaterial({ color: 0xd07a74, roughness: 0.35, side: THREE.DoubleSide }); const tu = new THREE.Mesh(ge, ma); tu.receiveShadow = true; sc.add(tu);
  const n = 2600, im = new THREE.InstancedMesh(new THREE.ConeGeometry(0.03, 0.5, 4), M.mat(0xf0b0a4, { roughness: 0.6 }), n), o = new THREE.Object3D(), ps = [], az = Math.random; for (let i = 0; i < n; i++) ps.push([az() * 6.283, 5 - az() * 34]); sc.add(im);
  return { tubo: tu, mover(t, irr = 0) { ma.color.setHex(0xd07a74).lerp(new THREE.Color(0xc01818), irr); tu.scale.x = tu.scale.y = 1 - irr * 0.12;
    ps.forEach(([an, z], i) => { const rr = r * 0.93 * tu.scale.x; o.position.set(Math.cos(an) * rr, Math.sin(an) * rr, z); o.rotation.set(0, 0, an + Math.PI / 2 + 0.25 * Math.sin(t * 5 + z)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true; } };
}
/** Sala moderna de noche: sofá gris contra la pared del fondo (asiento en z≈-1.25, y≈0.45), lámpara cálida, mesita adelante (0,0,0.0) y ventana azul. */
export function salaModerna(sc) {
  sc.background = new THREE.Color(0x0c0e12); sc.add(new THREE.HemisphereLight(0xbfd0ec, 0x3a3028, 0.65));
  M.caja(sc, 9, 0.1, 9, 0, -0.05, 1, M.mat(0x7a5c40, { roughness: 0.6 })); const pa = M.mat(0x8c98a0, { roughness: 0.95 }); M.caja(sc, 9, 5, 0.1, 0, 2.5, -2, pa); M.caja(sc, 0.1, 5, 9, -3.4, 2.5, 1, pa); M.caja(sc, 0.1, 5, 9, 3.4, 2.5, 1, pa);
  M.caja(sc, 3.6, 0.03, 2.4, 0, 0.01, 0.2, M.mat(0x39465a, { roughness: 1 }));
  const te = M.mat(0x56606c, { roughness: 0.95 }), co = M.mat(0x6b7684, { roughness: 0.95 }); M.caja(sc, 2.5, 0.4, 0.95, 0, 0.22, -1.35, te); M.caja(sc, 2.5, 0.8, 0.25, 0, 0.75, -1.8, te); for (const x of [-1.35, 1.35]) M.caja(sc, 0.24, 0.65, 0.95, x, 0.33, -1.35, te);
  for (const x of [-0.6, 0.6]) M.caja(sc, 1.12, 0.06, 0.8, x, 0.44, -1.3, co); const cj = M.caja(sc, 0.45, 0.42, 0.16, 0.95, 0.72, -1.55, M.mat(0xc98a3a, { roughness: 1 })); cj.rotation.set(-0.25, 0.2, 0.2);
  M.caja(sc, 1.2, 0.05, 0.6, 0, 0.42, 0, M.mat(0x4a3626, { roughness: 0.5 })); for (const x of [-0.52, 0.52]) for (const z of [-0.22, 0.22]) M.caja(sc, 0.05, 0.4, 0.05, x, 0.2, z, M.mat(0x2a2018));
  M.caja(sc, 1.5, 1.2, 0.05, -1.5, 1.75, -1.93, emis(0x24406a, 0.8), false); for (const x of [-2.27, -1.5, -0.73]) M.caja(sc, 0.06, 1.3, 0.08, x, 1.75, -1.9, M.mat(0xe8e8e6)); for (const y of [1.12, 2.38]) M.caja(sc, 1.6, 0.06, 0.08, -1.5, y, -1.9, M.mat(0xe8e8e6));
  M.caja(sc, 0.9, 0.65, 0.04, 1.2, 1.8, -1.93, M.mat(0x2c2f33)); M.caja(sc, 0.78, 0.53, 0.02, 1.2, 1.8, -1.9, M.mat(0xb89a6a));
  M.caja(sc, 0.04, 1.5, 0.04, 1.95, 0.75, -1.5, M.mat(0x222222)); const pn = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.32, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0xf0e2c0, emissive: 0xffd090, emissiveIntensity: 0.9, side: THREE.DoubleSide })); pn.position.set(1.95, 1.6, -1.5); sc.add(pn);
  const lu = new THREE.PointLight(0xffc88a, 9, 7, 1.5); lu.position.set(1.8, 1.6, -1.2); lu.castShadow = true; sc.add(lu); const fr = new THREE.DirectionalLight(0xc8d8ff, 0.9); fr.position.set(-2, 4, 5); sc.add(fr);
  return { luz: lu };
}
/** Consultorio o laboratorio moderno claro: pared blanca, mueble con frascos, camilla, pantalla, mesa blanca en (0,0) con microscopio y tubos (mesa=true). */
export function consultorio(sc, { mesa = false } = {}) {
  sc.background = new THREE.Color(0xc8d4da); sc.add(new THREE.HemisphereLight(0xffffff, 0x8a949a, 1.1)); const s = new THREE.DirectionalLight(0xffffff, 1.6); s.position.set(3, 6, 5); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); Object.assign(s.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); sc.add(s);
  M.caja(sc, 10, 0.1, 10, 0, -0.05, 1, M.mat(0xaab6bc, { roughness: 0.4 })); M.caja(sc, 10, 3.2, 0.1, 0, 1.6, -2.4, M.mat(0xdfe8ea)); M.caja(sc, 10, 0.5, 0.12, 0, 1.1, -2.39, M.mat(0x4f9aa8)); for (const x of [-3.6, 3.6]) M.caja(sc, 0.1, 3.2, 10, x, 1.6, 1, M.mat(0xd5dfe2));
  const bl = M.mat(0xf4f6f7, { roughness: 0.4 }), vi = M.mat(0x9ad0d8, { roughness: 0.15 }); M.caja(sc, 2.2, 0.9, 0.5, 2.1, 0.45, -2.1, bl); M.caja(sc, 2.2, 0.7, 0.3, 2.1, 2.2, -2.2, bl);
  for (let i = 0; i < 8; i++) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.16 + (i % 3) * 0.05, 12), i % 2 ? vi : M.mat(0xd8a060)); f.position.set(1.2 + i * 0.25, 1.0, -2.05); sc.add(f); }
  if (mesa) { M.caja(sc, 2.6, 0.06, 0.9, 0, 0.9, 0, bl); for (const x of [-1.2, 1.2]) M.caja(sc, 0.06, 0.9, 0.8, x, 0.45, 0, M.mat(0x8a949a)); const n = M.mat(0x2a2e33, { roughness: 0.4 });
    const mi = new THREE.Group(); mi.position.set(-0.35, 0.93, 0.05); sc.add(mi); M.caja(mi, 0.22, 0.04, 0.28, 0, 0.02, 0, n); M.caja(mi, 0.06, 0.34, 0.07, 0, 0.2, 0.1, bl); M.caja(mi, 0.18, 0.02, 0.16, 0, 0.15, -0.02, n); const tu = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.24, 14), bl); tu.position.set(0, 0.34, 0); tu.rotation.x = -0.45; mi.add(tu); M.caja(mi, 0.1, 0.1, 0.14, 0, 0.36, 0.04, bl);
    M.caja(sc, 0.5, 0.06, 0.14, 0.5, 0.96, 0.1, M.mat(0x4f9aa8)); for (let i = 0; i < 7; i++) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.17, 10), M.mat([0xa02a2a, 0xd8c060, 0x7a9a4a][i % 3], { roughness: 0.2 })); t.position.set(0.3 + i * 0.066, 1.06, 0.1); sc.add(t); } }
  else { M.caja(sc, 1.9, 0.12, 0.75, -1.4, 0.72, -1.5, M.mat(0x3f7f8c)); M.caja(sc, 1.8, 0.66, 0.6, -1.4, 0.33, -1.5, bl); }
}
/** Playa de la Patagonia (arena gris y canto rodado, acantilado claro al fondo +Z, mar hacia -Z con olas y espuma). Orilla en z≈marea (por defecto -4).
 *  pl.mover(t, marea): marea = z de la orilla (más grande = el agua sube). hora: 'amanecer' | 'dia'. */
export function playaPatagonia(sc, { hora = 'amanecer', semilla = 6, lluvia: llu = false } = {}) {
  const am = hora === 'amanecer'; M.cielo(sc, am ? '#4a5c78' : '#7fa0bc', am ? '#d8b494' : '#dfe6ea'); sc.fog = new THREE.FogExp2(am ? 0xb8a494 : 0xccd6dc, 0.008); let sem = semilla * 7919; const az = () => { sem = (sem + 0x6D2B79F5) | 0; let t = Math.imul(sem ^ (sem >>> 15), 1 | sem); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  sc.add(new THREE.HemisphereLight(am ? 0xc8d0e4 : 0xe8f0f8, 0x6a5c4a, 0.95)); const s = new THREE.DirectionalLight(am ? 0xffc08a : 0xfff2e0, am ? 1.9 : 2.2); s.position.set(-24, am ? 14 : 30, -16); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); Object.assign(s.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22 }); s.shadow.bias = -0.0005; sc.add(s);
  const ga = new THREE.PlaneGeometry(220, 70, 110, 60); ga.rotateX(-Math.PI / 2); ga.translate(0, 0, 14); const a = ga.attributes.position; const alto = z => z < -2 ? (z + 2) * 0.075 : (z + 2) * 0.03;
  for (let i = 0; i < a.count; i++) a.setY(i, alto(a.getZ(i)) + 0.03 * Math.sin(a.getX(i) * 1.3 + a.getZ(i) * 0.9)); ga.computeVertexNormals(); const ar = new THREE.Mesh(ga, M.matTex(M.TEX.arena(), [26, 9], 0xb0a48e)); ar.receiveShadow = true; sc.add(ar);
  const im = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), M.matTex(M.TEX.roca(), [1, 1], 0x9a9288), 700), o = new THREE.Object3D(); for (let i = 0; i < 700; i++) { const z = 3 + az() * 22, r = 0.04 + az() * az() * 0.3; o.position.set((az() - 0.5) * 80, alto(z) + r * 0.2, z); o.rotation.set(az() * 3, az() * 3, 0); o.scale.set(r, r * 0.55, r); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } im.receiveShadow = true; sc.add(im);
  const ac = M.matTex(M.TEX.arena(), [3, 2], 0xc2ab88); for (let i = 0; i < 26; i++) { const h = 9 + az() * 6, m = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 1), ac); m.scale.set(9 + az() * 5, h, 7); m.position.set(-120 + i * 9.6, h * 0.25, 40 + az() * 5); sc.add(m); }
  for (const l of [-1, 1]) for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 1), ac); const h = 10 - i * 1.2; m.scale.set(16, h, 14); m.position.set(l * (70 + i * 12), h * 0.2, 26 - i * 17); sc.add(m); }
  const gw = new THREE.PlaneGeometry(260, 160, 130, 90); gw.rotateX(-Math.PI / 2); const b0 = gw.attributes.position.array.slice(); const ag = new THREE.Mesh(gw, new THREE.MeshStandardMaterial({ color: am ? 0x4a6470 : 0x2f6478, roughness: 0.22, metalness: 0.35, transparent: true, opacity: 0.94 })); sc.add(ag);
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; const g = cv.getContext('2d'); for (let i = 0; i < 2600; i++) { const y = 64 + (az() - 0.5) * 90 * az(); g.fillStyle = `rgba(255,255,255,${0.1 + az() * 0.4})`; g.beginPath(); g.arc(az() * 1024, y, 1 + az() * 6, 0, 7); g.fill(); } const te = new THREE.CanvasTexture(cv); te.wrapS = THREE.RepeatWrapping; te.repeat.x = 10;
  const es = [0, 1, 2].map(i => { const ge = new THREE.PlaneGeometry(220, 1.8); ge.rotateX(-Math.PI / 2); const m = new THREE.Mesh(ge, new THREE.MeshBasicMaterial({ map: te.clone(), transparent: true, depthWrite: false, fog: true })); m.material.map.needsUpdate = true; m.material.map.offset.x = i * 0.31; sc.add(m); return m; });
  let ll = null; if (llu) ll = lluvia(sc, { n: 1500, op: 0.35 });
  return { alto, agua: ag, arena: ar, mover(t, marea = -4) { const nv = alto(marea); ag.position.set(0, nv, marea - 80 + 2); const q = gw.attributes.position.array; for (let i = 0; i < q.length; i += 3) { const z = b0[i + 2], f = Math.min(1, Math.max(0, (78 - z) / 30)); q[i + 1] = f * (0.35 * Math.sin(b0[i] * 0.16 + t) + 0.45 * Math.sin(z * 0.3 + t * 1.3)) + 0.03 * Math.sin(b0[i] * 0.9 + t * 2); } gw.attributes.position.needsUpdate = true; gw.computeVertexNormals();
    es.forEach((m, i) => { const z = marea + (i === 0 ? 0.5 * Math.sin(t * 0.9) : -2.8 * i + ((t * 0.7) % 2.8)); m.position.set(0, Math.max(nv, alto(z)) + 0.07 + i * 0.05, z); m.material.opacity = i === 0 ? 0.95 : 0.7; }); if (ll) ll.mover(t, new THREE.Vector3(0, 0, 0)); } };
}
/** Ballena franca austral: cuerpo gordo y oscuro sin aleta en el lomo, cabeza grande con callosidades blancas, boca curva, aletas anchas y cola.
 *  Cabeza hacia +X, largo ~`largo` m, centro en el origen (panza en y≈-0.13*largo). b.userData.cola = pivote (rotation.z). */
export function ballenaFranca(sc, { largo = 11, color = 0x2c3238 } = {}) {
  const g = new THREE.Group(), q = new THREE.Group(); q.scale.setScalar(largo / 10); g.add(q); sc.add(g); const m = M.mat(color, { roughness: 0.42, metalness: 0.05 });
  const pf = [[-4.2, 0.2], [-3.4, 0.34], [-2.2, 0.75], [-1, 1.15], [0.4, 1.38], [1.6, 1.36], [2.6, 1.15], [3.6, 0.86], [4.4, 0.52], [4.85, 0.22], [4.95, 0.01]].map(([x, r]) => new THREE.Vector2(r, x));
  const ge = new THREE.LatheGeometry(new THREE.SplineCurve(pf).getPoints(60), 40); ge.rotateZ(-Math.PI / 2); const a = ge.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); if (x > 1.8) a.setY(i, y * (y > 0 ? 0.82 : 1.05) - (x - 1.8) * 0.05); } ge.computeVertexNormals();
  const c = new THREE.Mesh(ge, m); q.add(c);
  const cal = M.mat(0xc9c2ae, { roughness: 1 }); const pon = (x, y, z, r) => { const b = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), cal); b.scale.y = 0.45; b.position.set(x, y, z); q.add(b); };
  for (const [x, y, z, r] of [[4.55, 0.2, 0, 0.22], [4.2, 0.42, 0.05, 0.2], [3.8, 0.6, -0.04, 0.17], [3.4, 0.74, 0.06, 0.13], [3.0, 0.83, 0, 0.1]]) pon(x, y, z, r); for (const s of [1, -1]) { for (const [x, y, z, r] of [[2.3, 0.35, 1.13, 0.12], [3.4, -0.65, 0.62, 0.12], [3.9, -0.6, 0.44, 0.12], [4.3, -0.5, 0.25, 0.1]]) pon(x, y, s * z, r);
    const cu = new THREE.CatmullRomCurve3([[4.75, 0.05, 0.18], [4.1, 0.28, 0.62], [3.3, 0.32, 0.92], [2.7, 0.0, 1.13], [2.35, -0.35, 1.18]].map(p => new THREE.Vector3(p[0], p[1], s * p[2]))); q.add(new THREE.Mesh(new THREE.TubeGeometry(cu, 30, 0.035, 6), M.mat(0x0c0e10)));
    const oj = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), M.mat(0x050505, { roughness: 0.1 })); oj.position.set(2.2, -0.15, s * 1.21); q.add(oj);
    const sh = new THREE.Shape(); sh.moveTo(0.55, 0); sh.quadraticCurveTo(0.6, 1.2, 0.1, 1.9); sh.quadraticCurveTo(-0.7, 2.0, -0.95, 1.4); sh.quadraticCurveTo(-0.7, 0.6, -0.45, 0); const al = new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 }); al.rotateX(Math.PI / 2); const ma = m.clone(); ma.side = THREE.DoubleSide; const w = new THREE.Mesh(al, ma); w.scale.z = s; w.position.set(1.2, -0.6, s * 0.95); w.rotation.x = s * 0.35; q.add(w); }
  const pv = new THREE.Group(); pv.position.x = -4.0; q.add(pv); const un = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.13, 1.0, 14), m); un.rotation.z = -Math.PI / 2; un.position.x = -0.4; pv.add(un);
  const sh = new THREE.Shape(); sh.moveTo(0.35, 0); sh.quadraticCurveTo(0.1, 0.9, -0.75, 1.9); sh.quadraticCurveTo(-0.75, 1.0, -0.5, 0.12); sh.lineTo(-0.42, 0); sh.lineTo(-0.5, -0.12); sh.quadraticCurveTo(-0.75, -1.0, -0.75, -1.9); sh.quadraticCurveTo(0.1, -0.9, 0.35, 0);
  const fl = new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 }); fl.rotateX(-Math.PI / 2); const f = new THREE.Mesh(fl, m); f.position.x = -0.85; pv.add(f);
  g.userData.cola = pv; g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g;
}
/** Gaviota cocinera (blanca con lomo negro), cabeza hacia +X, ~1,2 m de ala a ala. g.volar(t): aletea; g.posada(): alas cerradas. */
export function gaviota(sc, esc = 1) {
  const g = new THREE.Group(), bl = M.mat(0xf2f2ee), ne = M.mat(0x23262a, { side: THREE.DoubleSide }), am = M.mat(0xe8b020); g.scale.setScalar(esc); sc.add(g);
  const c = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 10), bl); c.scale.set(2.1, 0.95, 0.95); g.add(c); const h = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), bl); h.position.set(0.22, 0.09, 0); g.add(h); const p = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.11, 8), am); p.rotation.z = -Math.PI / 2 - 0.15; p.position.set(0.33, 0.08, 0); g.add(p);
  const t = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.015, 0.12), bl); t.position.set(-0.25, 0.01, 0); g.add(t); const al = [1, -1].map(s => { const v = new THREE.Group(); v.position.set(0.02, 0.05, s * 0.06); const sh = new THREE.Shape(); sh.moveTo(0.1, 0); sh.quadraticCurveTo(0.16, 0.32, -0.06, 0.68); sh.quadraticCurveTo(-0.1, 0.3, -0.12, 0); const ge = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false }); ge.rotateX(Math.PI / 2); const w = new THREE.Mesh(ge, ne); w.scale.z = s; v.add(w); g.add(v); return v; });
  const pa = new THREE.Group(); for (const z of [-0.04, 0.04]) M.caja(pa, 0.012, 0.13, 0.012, 0, -0.14, z, am); g.add(pa); g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  g.volar = k => { al[0].rotation.x = -Math.sin(k * 8) * 0.6; al[1].rotation.x = Math.sin(k * 8) * 0.6; pa.visible = false; }; g.posada = () => { al.forEach((v, i) => { v.rotation.set(0, (i ? -1 : 1) * 1.35, 0); v.scale.setScalar(0.62); }); pa.visible = true; }; return g;
}

// ---------- 17-dic: El Niño, Baba Vanga, cenote de Uxpanapa y tumba de Alejandro Magno ----------
/** Hueso de una persona por nombre (Bip01_Head, Bip01_R_Hand…). */
export const huesoDe = (p, n) => { let h = null; p.traverse(o => { if (!h && o.name === n) h = o; }); return h; };
/** Pega un objeto a un hueso con medidas en metros; se actualiza con .seguir() después de setTime. off = desplazamiento en ejes de la persona. */
export function pegado(sc, p, hueso, obj, off = [0, 0, 0]) {
  const h = huesoDe(p, hueso), v = new THREE.Vector3(), o = new THREE.Vector3(); sc.add(obj);
  return { obj, seguir() { p.updateMatrixWorld(true); h.getWorldPosition(v); o.set(...off).applyQuaternion(p.quaternion); obj.position.copy(v).add(o); obj.quaternion.copy(p.quaternion); } };
}
/** Ataúd de madera sencillo. */
export function ataud(sc, color = 0x5a3420) {
  const s = new THREE.Shape(); s.moveTo(-0.22, -0.95); s.lineTo(0.22, -0.95); s.lineTo(0.36, 0.45); s.lineTo(0.24, 0.95); s.lineTo(-0.24, 0.95); s.lineTo(-0.36, 0.45); s.closePath();
  const g = new THREE.Group(), m = M.mat(color, { roughness: 0.5 });
  const c = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.42, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }), m); c.rotation.x = -Math.PI / 2; c.position.y = -0.2; c.castShadow = true; c.receiveShadow = true; g.add(c);
  const br = M.mat(0xb08a3a, { metalness: 0.8, roughness: 0.35 }); M.caja(g, 0.06, 0.03, 0.7, 0, 0.27, -0.25, br); M.caja(g, 0.34, 0.03, 0.06, 0, 0.27, -0.42, br);
  for (const x of [-0.36, 0.36]) for (const z of [-0.5, 0.3]) M.caja(g, 0.05, 0.04, 0.25, x, 0.0, z, br);
  sc.add(g); return g;
}
/** Cementerio costero (bóvedas blancas con nichos, cruces, palmeras) con agua y lluvia. r.mover(t, nivel). */
export function cementerioInundado(sc, { semilla = 6 } = {}) {
  const az = _azar(semilla); M.cielo(sc, '#39434f', '#8b959a'); sc.fog = new THREE.FogExp2(0x7a858b, 0.028);
  sc.add(new THREE.HemisphereLight(0xc2d0dc, 0x4a4234, 1.0)); const d = new THREE.DirectionalLight(0xdfe8f2, 1.1); d.position.set(-8, 16, 10); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16 }); d.shadow.normalBias = 0.03; sc.add(d);
  M.caja(sc, 120, 0.2, 120, 0, -0.1, 0, M.matTex(M.TEX.arena(), [30, 30], 0x5a4a36));
  const cal = M.matTex(M.TEX.concreto(), [2, 1], 0xf0ece2), cal2 = M.matTex(M.TEX.concreto(), [1, 1], 0xb8d0d4), osc = M.mat(0x141210), lap = M.mat(0x8a8a88, { roughness: 0.5 });
  for (const lado of [-1, 1]) for (let i = 0; i < 4; i++) { const z = 1 - i * 6.2, x = lado * 5.2, g = new THREE.Group(); g.position.set(x, 0, z); sc.add(g);   // bóvedas de nichos
    M.caja(g, 2.4, 3.2, 5.2, 0, 1.6, 0, i % 2 ? cal : cal2); M.caja(g, 2.8, 0.18, 5.6, 0, 3.28, 0, cal);
    for (let f = 0; f < 3; f++) for (let c = 0; c < 4; c++) { const roto = az() < 0.28; M.caja(g, 0.06, 0.72, 0.95, -lado * 1.2, 0.58 + f * 0.95, -1.85 + c * 1.23, roto ? osc : lap);
      if (!roto) { M.caja(g, 0.03, 0.26, 0.04, -lado * 1.25, 0.68 + f * 0.95, -1.85 + c * 1.23, osc, false); M.caja(g, 0.03, 0.04, 0.16, -lado * 1.25, 0.72 + f * 0.95, -1.85 + c * 1.23, osc, false); } } }
  for (let i = 0; i < 16; i++) { const x = (az() - 0.5) * 6.4, z = -3 - az() * 22, g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.set((az() - 0.5) * 0.25, 0, (az() - 0.5) * 0.4); sc.add(g); M.caja(g, 0.9, 0.5, 1.7, 0, 0.2, 0.9, cal); M.caja(g, 0.11, 1.5, 0.11, 0, 1.0, 0, cal); M.caja(g, 0.75, 0.11, 0.11, 0, 1.35, 0, cal); }
  for (let i = 0; i < 9; i++) palmera(sc, (az() < 0.5 ? -1 : 1) * (8 + az() * 10), -6 - az() * 24, 8 + az() * 4, az);
  const agua = aguaSube(sc, { ancho: 90, largo: 90, z: -20, color: 0xd8c8b0, lodo: true }); const ll = lluvia(sc, { n: 2600, ancho: 26, alto: 18, op: 0.42 });
  const ramas = []; for (let i = 0; i < 26; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.03 + az() * 0.05, 0.05, 0.8 + az() * 1.6, 6), M.mat(0x3a2a1c)); r.rotation.set(Math.PI / 2, 0, az() * 3); r.userData = { x: (az() - 0.5) * 8, z: -16 + az() * 22, v: 0.4 + az() * 0.5 }; sc.add(r); ramas.push(r); }
  return { agua, mover(t, nivel = 0.5) { agua.nivel(nivel); agua.mover(t * 2.2); ll.mover(t, { x: 0, y: 0, z: 2 }); ramas.forEach(r => { const u = r.userData; r.position.set(u.x + Math.sin(t + u.z) * 0.1, nivel + 0.02, ((u.z + t * u.v * 2 + 22) % 30) - 22); }); } };
}
function _letrero(sc, txt, x, y, z, alto = 1, color = '#ffffff', fondo = null) {
  const c = document.createElement('canvas'), g = c.getContext('2d'); g.font = '700 120px Osw'; const w = g.measureText(txt).width + 50; c.width = w; c.height = 160; if (fondo) { g.fillStyle = fondo; g.fillRect(0, 0, w, 160); }
  g.font = '700 120px Osw'; g.fillStyle = color; g.textBaseline = 'middle'; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = fondo ? 0 : 14; g.fillText(txt, 25, 86);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false, fog: false, toneMapped: false })); s.scale.set(alto * w / 160, alto, 1); s.position.set(x, y, z); s.renderOrder = 10; sc.add(s); return s;
}
export const letrero3d = _letrero;
/** Corte del océano Pacífico como maqueta: agua fría azul, capa caliente roja deformable, costas a los lados, viento, vapor y lluvia.
 *  o.capa(f): f(x de -6 a 6) = grosor de la capa caliente. o.viento(t, fuerza), o.frio(t, k), o.vapor(t, k), o.lluvia(t, k). */
export function corteOceano(sc, { izq = 'ASIA', der = 'SUDAMÉRICA' } = {}) {
  M.cielo(sc, '#0d1c30', '#36597a'); sc.add(new THREE.HemisphereLight(0xe8f2ff, 0x303848, 1.3)); const d = new THREE.DirectionalLight(0xfff0dc, 2.0); d.position.set(5, 12, 9); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -12, right: 12, top: 10, bottom: -10 }); sc.add(d);
  const FO = 4, frio = new THREE.Mesh(new THREE.BoxGeometry(12, 12, FO), new THREE.MeshStandardMaterial({ color: 0x14508a, roughness: 0.25, metalness: 0.15 })); frio.position.y = -6.2; frio.receiveShadow = true; sc.add(frio);
  const N = 120, geo = new THREE.BoxGeometry(12, 1, FO + 0.06, N, 1, 1), a = geo.attributes.position, b0 = a.array.slice();
  const cv = document.createElement('canvas'); cv.width = 8; cv.height = 128; const g = cv.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#ff3a16'); gr.addColorStop(0.55, '#ff8a1e'); gr.addColorStop(1, '#ffd04a'); g.fillStyle = gr; g.fillRect(0, 0, 8, 128);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; const cal = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tx, emissive: 0xff5a1a, emissiveIntensity: 0.25, roughness: 0.3 })); sc.add(cal);
  const roca = M.matTex(M.TEX.roca(), [2, 2], 0x8a6a4a), verde = M.mat(0x5a8a3a), az = _azar(4);
  for (const s of [-1, 1]) { M.caja(sc, 3, 13, FO, s * 7.45, -5.55, 0, roca); M.caja(sc, 3, 0.16, FO + 0.02, s * 7.45, 1.0, 0, verde);
    if (s > 0) for (let i = 0; i < 5; i++) { const h = 1.2 + az() * 1.1, c = new THREE.Mesh(new THREE.ConeGeometry(0.8, h, 7), M.mat(0x7a6a58, { flatShading: true })); c.position.set(7.9 + az() * 0.9, 1 + h / 2, -1.6 + i * 0.8); c.castShadow = true; sc.add(c); const n = new THREE.Mesh(new THREE.ConeGeometry(0.26, h * 0.33, 7), M.mat(0xf4f6f8, { flatShading: true })); n.position.set(c.position.x, 1 + h * 0.84, c.position.z); sc.add(n); }
    for (let i = 0; i < 7; i++) { const w = 0.22 + az() * 0.2, h = 0.25 + az() * 0.5; M.caja(sc, w, h, w, s * (6.25 + az() * 0.5), 1.08 + h / 2, -1.6 + i * 0.55, M.mat([0xe8dcc8, 0xd89a6a, 0xb8c8d0][i % 3])); } }
  const letras = [_letrero(sc, izq, -6.3, 2.5, 2.2, 0.55), _letrero(sc, der, 5.4, 2.5, 2.2, 0.55)];
  const fl = []; for (let i = 0; i < 12; i++) { const f = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }); const c = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.05, 0.05), m), p = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.32, 10), m); p.rotation.z = Math.PI / 2; p.position.x = -0.55; f.add(c, p); f.userData = { x: az() * 11, y: 1.5 + az() * 1.0, z: -1.6 + az() * 3.2, m }; sc.add(f); fl.push(f); }
  const fr = []; for (let i = 0; i < 8; i++) { const m = new THREE.MeshBasicMaterial({ color: 0x8fdcff, transparent: true, opacity: 0.9 }), f = new THREE.Group(), c = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.6, 0.07), m), p = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 10), m); p.position.y = 0.45; f.add(c, p); f.userData = { f: i / 8, x: 3.6 + az() * 2.1, m }; f.position.z = 2.15; sc.add(f); fr.push(f); }
  const hum = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); for (let i = 0; i < 26; i++) { const a = az() * 6.28, r = az() * 30, gx = x.createRadialGradient(64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 0, 64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 30); gx.addColorStop(0, 'rgba(255,255,255,0.22)'); gx.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gx; x.fillRect(0, 0, 128, 128); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const puff = []; for (let i = 0; i < 70; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: hum, transparent: true, opacity: 0, depthWrite: false })); s.material.rotation = az() * 6; s.userData = { f: az(), x: -1 + az() * 6, z: -1.6 + az() * 3.2 }; sc.add(s); puff.push(s); }
  const nub = new THREE.Group(); for (let i = 0; i < 46; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: hum, color: [0x3a424c, 0x58626e, 0x78828e][i % 3], transparent: true, opacity: 0, depthWrite: false })); s.material.rotation = az() * 6; s.position.set(3.4 + az() * 4.6, 3.5 + az() * 0.9, -1.6 + az() * 3.4); s.scale.setScalar(1.7 + az() * 1.3); nub.add(s); } sc.add(nub); nub.visible = false;
  const gotas = []; const mg = new THREE.MeshBasicMaterial({ color: 0xa8d8ff }); for (let i = 0; i < 130; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.3, 0.025), mg); m.userData = { x: 4.6 + az() * 3.6, z: -1.8 + az() * 3.6, f: az() }; m.visible = false; sc.add(m); gotas.push(m); }
  return { frio, cal, letras, capa(f, alto = () => 0) { for (let i = 0; i < a.count; i++) { const x = b0[i * 3], arriba = b0[i * 3 + 1] > 0; a.setY(i, arriba ? alto(x) : alto(x) - f(x)); } a.needsUpdate = true; geo.computeVertexNormals(); },
    viento(t, k) { fl.forEach(f => { const u = f.userData; f.position.set(5.5 - ((u.x + t * 4.2 * k) % 11), u.y, u.z); u.m.opacity = 0.85 * Math.min(1, k * 1.2); f.visible = k > 0.03; }); },
    suben(t, k) { fr.forEach(f => { const u = f.userData, q = (u.f + t * 0.35) % 1; f.position.set(u.x, -3.4 + q * 3.0, 2.15); u.m.opacity = 0.9 * k * Math.sin(q * Math.PI); f.visible = k > 0.03; }); },
    vapor(t, k) { puff.forEach(s => { const u = s.userData, q = (u.f + t * 0.22) % 1; s.position.set(u.x + q * 2.2, 0.1 + q * 3.5, u.z); s.scale.setScalar(0.5 + q * 1.5); s.material.opacity = 0.75 * k * Math.sin(q * Math.PI); }); },
    lluvia(t, k) { nub.visible = k > 0.02; nub.scale.setScalar(1); nub.position.y = (1 - k) * 1.6; nub.children.forEach(c => { c.material.transparent = true; c.material.opacity = k; }); gotas.forEach(m => { const u = m.userData, q = (u.f + t * 1.6) % 1; m.visible = k > 0.5; m.position.set(u.x, 3.5 - q * 2.4, u.z); }); } };
}
/** Mochila de emergencia sobre algo. */
export function mochila(sc, x, y, z, color = 0xc8341e) {
  const g = new THREE.Group(), m = M.mat(color, { roughness: 0.9 }), o = M.mat(0x20242a, { roughness: 0.9 }); g.position.set(x, y, z); sc.add(g);
  const bl = (w, h, d, x_, y_, z_, mm, rad = 0.05) => { const sh = new THREE.Shape(), a = w / 2 - rad, b = h / 2 - rad; sh.absarc(a, b, rad, 0, Math.PI / 2); sh.absarc(-a, b, rad, Math.PI / 2, Math.PI); sh.absarc(-a, -b, rad, Math.PI, Math.PI * 1.5); sh.absarc(a, -b, rad, Math.PI * 1.5, Math.PI * 2); const e = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: d - 0.04, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 4 }), mm); e.position.set(x_, y_, z_ - d / 2 + 0.02); e.castShadow = true; g.add(e); return e; };
  bl(0.36, 0.5, 0.22, 0, 0.27, 0, m, 0.1); bl(0.28, 0.2, 0.08, 0, 0.17, 0.13, o); bl(0.3, 0.1, 0.06, 0, 0.42, 0.11, o, 0.04); for (const x_ of [-0.1, 0.1]) M.caja(g, 0.03, 0.42, 0.01, x_, 0.3, 0.175, M.mat(0xd8d8d8)); M.caja(g, 0.2, 0.008, 0.01, 0, 0.2, 0.18, M.mat(0xd8d8d8));
  const t = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 8, 16, Math.PI), o); t.position.y = 0.54; g.add(t); return g;
}
/** Pañuelo en la cabeza (mujer de campo). r.seguir() tras setTime. */
export function panuelo(sc, p, color = 0x2a2a30) {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color, roughness: 0.95, side: THREE.DoubleSide });
  const c = new THREE.Mesh(new THREE.SphereGeometry(0.142, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.62), m); c.scale.set(0.95, 1.18, 1.12); c.rotation.x = -0.62; c.position.set(0, 0.09, -0.005); c.castShadow = true; g.add(c);
  const n = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.3, 20, 1, true), m); n.position.set(0, -0.07, -0.045); n.scale.z = 0.85; n.castShadow = true; g.add(n);
  return pegado(sc, p, 'Bip01_Head', g, [0, 0.03, 0.0]);
}
/** Cámara de aire dentro de una cueva inundada: agua en primer plano y un banco de lodo al fondo. r.mover(t). Banco en z -1…-4, y = 0.25. */
export function camaraAire(sc, { semilla = 8, luz = 1 } = {}) {
  sc.background = new THREE.Color(0x010203); sc.fog = new THREE.FogExp2(0x03070a, 0.07); sc.add(new THREE.HemisphereLight(0x6a8aa0, 0x0a0c0c, 0.22 * luz));
  const roca = M.matTex(M.TEX.roca(), [3, 2], 0x9a8a72), lodo = M.matTex(M.TEX.arena(), [5, 3], 0x6a563e), az = _azar(semilla);
  const bg = new THREE.PlaneGeometry(9, 5, 40, 24); bg.rotateX(-Math.PI / 2); const a = bg.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i); a.setY(i, 0.22 + 0.06 * Math.sin(x * 2.3) * Math.cos(z * 3.1) - Math.max(0, z - 1.2) * 0.75 + (az() - 0.5) * 0.04); } bg.computeVertexNormals();
  const ban = new THREE.Mesh(bg, lodo); ban.position.z = -2.5; ban.receiveShadow = true; sc.add(ban);
  for (let i = 0; i < 46; i++) { const f = i / 46 * Math.PI, r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.9 + az() * 0.6, 1), roca); r.position.set(Math.cos(f) * (3.6 + az() * 0.5), 0.4 + Math.sin(f) * 2.6 + az() * 0.2, -4.9 + az() * 0.8); r.rotation.set(az() * 3, az() * 3, 0); r.castShadow = true; r.receiveShadow = true; sc.add(r); }
  for (let z = -4.4; z < 6; z += 1.1) for (let i = 0; i < 12; i++) { const f = i / 11 * Math.PI, r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75 + az() * 0.5, 1), roca); r.position.set(Math.cos(f) * (3.7 + az() * 0.4), 0.0 + Math.sin(f) * (3.3 + az() * 0.3), z); r.rotation.set(az() * 3, az() * 3, 0); r.receiveShadow = true; r.castShadow = true; sc.add(r); }
  M.caja(sc, 9, 5, 0.4, 0, 2, -5.8, roca);
  for (let i = 0; i < 40; i++) { const h = 0.15 + az() * 0.6, e = new THREE.Mesh(new THREE.ConeGeometry(0.04 + az() * 0.06, h, 7), roca); e.rotation.x = Math.PI; e.position.set((az() - 0.5) * 4.6, 2.75 - h / 2, -4 + az() * 6); sc.add(e); }
  const tx = _texOndas('#08262c', 'rgba(170,225,220,0.16)'); tx.repeat.set(3, 4);
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshStandardMaterial({ map: tx, color: 0x9ac4c8, roughness: 0.08, metalness: 0.5, transparent: true, opacity: 0.86 })); agua.rotation.x = -Math.PI / 2; agua.position.set(0, 0.06, 2.6); agua.receiveShadow = true; sc.add(agua);
  const gotas = []; for (let i = 0; i < 12; i++) { const g = new THREE.Mesh(new THREE.SphereGeometry(0.006, 6, 4), M.mat(0xcfe8f0, { roughness: 0.1, emissive: 0x335566 })); g.userData = { x: (az() - 0.5) * 4, z: -2 + az() * 5, f: az() * 2 }; sc.add(g); gotas.push(g); }
  return { agua, mover(t) { tx.offset.set(Math.sin(t * 0.5) * 0.04, t * 0.02); agua.position.y = 0.06 + Math.sin(t * 1.1) * 0.012; gotas.forEach(g => { const u = g.userData, k = ((t + u.f) % 1.6) / 1.6; g.position.set(u.x, 2.6 - k * k * 2.5, u.z); }); } };
}
/** Túnel de cueva lleno de agua (todo bajo el agua). Eje Z, de z 12 a -40. r.mover(t). */
export function tunelSumergido(sc, { semilla = 13, radio = 2.3 } = {}) {
  sc.background = new THREE.Color(0x021018); sc.fog = new THREE.FogExp2(0x04202a, 0.085); sc.add(new THREE.HemisphereLight(0x5aa8b8, 0x0a1a1c, 0.5));
  const roca = M.matTex(M.TEX.roca(), [2, 2], 0x8a9488), az = _azar(semilla);
  for (let z = -40; z < 14; z += 1.5) for (let i = 0; i < 11; i++) { const f = (i + az() * 0.5) / 11 * Math.PI * 2, r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.9 + az() * 0.6, 1), roca); r.position.set(Math.cos(f) * (radio + 0.7 + az() * 0.5) + Math.sin(z * 0.16) * 1.1, 1.5 + Math.sin(f) * (radio + 0.5 + az() * 0.4), z); r.rotation.set(az() * 3, az() * 3, 0); r.castShadow = true; r.receiveShadow = true; sc.add(r); }
  const part = []; const gm = new THREE.SphereGeometry(0.012, 5, 4), pm = new THREE.MeshBasicMaterial({ color: 0xbfe8e8, transparent: true, opacity: 0.5 }); for (let i = 0; i < 260; i++) { const m = new THREE.Mesh(gm, pm); m.userData = { x: (az() - 0.5) * 4.4, y: az() * 3.4, z: -30 + az() * 40, f: az() * 6 }; sc.add(m); part.push(m); }
  return { centro: z => Math.sin(z * 0.16) * 1.1, mover(t) { part.forEach(m => { const u = m.userData; m.position.set(u.x + Math.sin(u.z * 0.16) * 1.1 + Math.sin(t * 0.6 + u.f) * 0.12, u.y + Math.sin(t * 0.4 + u.f) * 0.1, u.z); }); } };
}
/** Burbujas que suben de un punto. b.mover(t, [x,y,z], k). */
export function burbujas(sc, n = 26) {
  const az = _azar(21), g = new THREE.SphereGeometry(1, 10, 8), m = new THREE.MeshPhysicalMaterial({ color: 0xdff6ff, transparent: true, opacity: 0.55, roughness: 0.05, emissive: 0x3a6a78 }), L = [];
  for (let i = 0; i < n; i++) { const b = new THREE.Mesh(g, m); b.userData = { f: az(), x: (az() - 0.5) * 0.35, z: (az() - 0.5) * 0.35, r: 0.015 + az() * 0.035 }; sc.add(b); L.push(b); }
  return { mover(t, o, k = 1, alto = 1.6) { L.forEach(b => { const u = b.userData, q = (u.f + t * 0.45) % 1; b.visible = k > 0.02; b.position.set(o[0] + u.x * (0.3 + q) + Math.sin(t * 5 + u.f * 9) * 0.03, o[1] + q * alto, o[2] + u.z * (0.3 + q)); b.scale.setScalar(u.r * (0.5 + q) * k); }); } };
}
/** Pez (robalo). Frente hacia +Z. r.mover(t). */
export function pez(sc, largo = 0.7, color = 0x9aa8a0) {
  const g = new THREE.Group(), m = M.mat(color, { roughness: 0.3, metalness: 0.55 }), c = new THREE.Mesh(new THREE.SphereGeometry(0.5, 22, 14), m); c.scale.set(0.2 * largo, 0.36 * largo, largo); c.castShadow = true; g.add(c);
  const l = new THREE.Mesh(new THREE.BoxGeometry(0.205 * largo, 0.012, largo * 0.8), M.mat(0x1c2220)); l.position.y = 0.02; g.add(l);
  const cola = new THREE.Group(); cola.position.z = -largo * 0.46; g.add(cola); const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(0.26 * largo, 0.2 * largo); s.lineTo(0.18 * largo, 0); s.lineTo(0.26 * largo, -0.2 * largo); s.closePath(); const cm = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshStandardMaterial({ color: 0xb8a860, side: THREE.DoubleSide, roughness: 0.5 })); cm.rotation.y = Math.PI / 2; cola.add(cm);
  const al = new THREE.Mesh(new THREE.ConeGeometry(0.09 * largo, 0.22 * largo, 4), M.mat(0xb8a860)); al.position.set(0, 0.2 * largo, -0.05); al.scale.x = 0.15; g.add(al);
  for (const x of [-1, 1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.022 * largo / 0.7, 10, 8), M.mat(0x050505, { roughness: 0.1 })); o.position.set(x * 0.068 * largo, 0.05 * largo, 0.36 * largo); g.add(o); }
  sc.add(g); return { g, mover(t) { cola.rotation.y = Math.sin(t * 14) * 0.5; } };
}
/** Equipo de buzo sobre una persona: máscara, tanque(s), lámpara. r.seguir(). Funciona con la persona girada (nadando). */
export function equipoBuzo(sc, p, { tanque = true, mascara = true, lampara = true, potencia = 40 } = {}) {
  const r = { partes: [] }, poner = (hueso, obj, off) => { const h = huesoDe(p, hueso), v = new THREE.Vector3(), o = new THREE.Vector3(), q = new THREE.Quaternion(); sc.add(obj); r.partes.push(() => { h.getWorldPosition(v); p.getWorldQuaternion(q); o.set(...off).applyQuaternion(q); obj.position.copy(v).add(o); obj.quaternion.copy(q); }); return obj; };
  if (tanque) { const g = new THREE.Group(), m = M.mat(0xd8b020, { roughness: 0.4, metalness: 0.4 }); const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.42, 8, 18), m); c.castShadow = true; g.add(c); const v = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.1, 10), M.mat(0x888888, { metalness: 0.9 })); v.position.y = 0.33; g.add(v); M.caja(g, 0.2, 0.04, 0.04, 0, 0.1, 0.07, M.mat(0x111111)); r.tanque = poner('Bip01_Spine2', g, [0, -0.08, -0.22]); }
  if (mascara) { const g = new THREE.Group(); const vd = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.08, 0.05), new THREE.MeshPhysicalMaterial({ color: 0x6ab0c8, roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.7 })); g.add(vd); const ma = M.mat(0x101214); for (const [w, h, x, y] of [[0.18, 0.02, 0, 0.045], [0.18, 0.02, 0, -0.045], [0.02, 0.1, 0.085, 0], [0.02, 0.1, -0.085, 0]]) M.caja(g, w, h, 0.07, x, y, 0, ma); M.caja(g, 0.2, 0.03, 0.2, 0, 0, -0.09, ma); const rg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 14), ma); rg.rotation.x = Math.PI / 2; rg.position.set(0, -0.1, 0.01); g.add(rg); r.mascara = poner('Bip01_Head', g, [0, 0.085, 0.115]); }
  if (lampara) { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.025, 0.1, 12), M.mat(0x222222)); c.rotation.x = Math.PI / 2; g.add(c); const b = brilloSprite('#e8fbff', 0.24, 0.9); b.position.z = 0.07; g.add(b); const l = new THREE.SpotLight(0xe6f8ff, potencia, 16, 0.42, 0.5, 1.2), tg = new THREE.Object3D(); l.position.z = 0.06; tg.position.z = 8; g.add(tg); l.target = tg; l.castShadow = true; g.add(l); const hz = cono(g, 0, 0, 0.08, 5, 1.3, 0xbfeaff, 0.05, [-Math.PI / 2, 0, 0]); r.luz = l; r.haz = hz; r.brillo = b; r.lampara = poner('Bip01_Head', g, [0.0, 0.18, 0.17]); }
  r.seguir = (nadando = false) => { p.updateMatrixWorld(true); r.partes.forEach(f => f()); if (nadando && r.lampara) r.lampara.rotateX(-Math.PI / 2); }; return r;
}
/** Viste a una persona con túnica antigua (larga) y capa opcional. r.seguir(). Úsala con poses de pie. */
export function tunica(sc, p, { color = 0xe8e0cc, capa = null, largo = 1.0, corona = false } = {}) {
  uniformar(p, { color: [(color >> 16) & 255, (color >> 8) & 255, color & 255], claro: 0.9 });
  const PF = [[0.075, 0.03], [0.1, 0], [0.16, -0.035], [0.196, -0.09], [0.196, -0.2], [0.19, -0.4], [0.192, -0.46], [0.212, -0.66], [0.232, -0.9], [0.262, -1.28]], LM = -1.28 * largo, pts = [];
  for (let i = 0; i < PF.length - 1; i++) for (let q = 0; q < 3; q++) { const a = PF[i], b = PF[i + 1], k = q / 3, y = a[1] + (b[1] - a[1]) * k; if (y < LM) break; pts.push(new THREE.Vector2(a[0] + (b[0] - a[0]) * k, y)); } pts.push(new THREE.Vector2(0.17 + 0.09 * largo, LM));
  const geo = new THREE.LatheGeometry(pts, 56), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i), y = a.getY(i), an = Math.atan2(z, x), k = Math.max(0, -y / 1.28 - 0.12), w = 1 + 0.09 * k * Math.sin(an * 13) + 0.04 * k * Math.sin(an * 29 + 2); a.setXYZ(i, x * w * 1.16, y, z * w * 1.0 + 0.012); } geo.computeVertexNormals();
  const g = new THREE.Group(), m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 1, side: THREE.DoubleSide })); m.castShadow = true; m.receiveShadow = true; g.add(m);
  const ci = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.016, 8, 36), M.mat(0x6a4420)); ci.rotation.x = Math.PI / 2; ci.scale.set(1.16, 1.0, 1); ci.position.y = -0.42; g.add(ci);
  if (capa != null) { const cg = new THREE.CylinderGeometry(0.2, 0.42, 1.3, 40, 12, true, Math.PI * 0.55, Math.PI * 0.9), c = cg.attributes.position; for (let i = 0; i < c.count; i++) { const an = Math.atan2(c.getZ(i), c.getX(i)), k = 0.5 - c.getY(i) / 1.3; const w = 1 + 0.09 * k * Math.sin(an * 11); c.setX(i, c.getX(i) * w); c.setZ(i, c.getZ(i) * w); } cg.computeVertexNormals(); const cm = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ color: capa, roughness: 0.95, side: THREE.DoubleSide })); cm.position.y = -0.66; cm.scale.x = 1.15; cm.castShadow = true; g.add(cm); }
  sc.add(g); let co = null; if (corona) { const l = new THREE.Group(); for (let i = 0; i < 18; i++) { const h = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), M.mat(0xd8a828, { metalness: 0.85, roughness: 0.3 })); const an = i / 18 * Math.PI * 2; h.scale.set(0.6, 1.5, 0.5); h.position.set(Math.cos(an) * 0.105, Math.abs(Math.cos(an)) * 0.01, Math.sin(an) * 0.125); h.rotation.set(0.4, -an, 0.5); l.add(h); } co = pegado(sc, p, 'Bip01_Head', l, [0, 0.14, 0.01]); }
  const cu = huesoDe(p, 'Bip01_Neck'), v = new THREE.Vector3();
  return { g, seguir() { p.updateMatrixWorld(true); cu.getWorldPosition(v); g.position.set(v.x, v.y - 0.03, v.z); g.quaternion.copy(p.quaternion); co?.seguir(); } };
}
/** Antorcha de pared encendida (devuelve función mover(t)). */
export function antorcha(sc, x, y, z, { fuerza = 14, sombra = false } = {}) {
  M.caja(sc, 0.06, 0.5, 0.06, x, y - 0.3, z, M.mat(0x3a2414)); const b = brilloSprite('#ff9a30', 0.7), h = brilloSprite('#ff7a20', 2.4, 0.3); b.position.set(x, y + 0.08, z); h.position.copy(b.position); sc.add(b, h); const l = new THREE.PointLight(0xff9a44, fuerza, 12, 1.4); l.position.set(x, y + 0.15, z); l.castShadow = sombra; if (sombra) { l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -0.002; } sc.add(l);
  const f0 = x * 3 + z; return t => { const f = 0.85 + 0.1 * Math.sin(t * 12 + f0) + 0.06 * Math.sin(t * 27 + f0 * 2); l.intensity = fuerza * f; b.scale.set(0.5 * f, 0.85 * f, 1); };
}
/** Interior del mausoleo de Alejandro: columnas, antorchas y sarcófago de oro abierto con el cuerpo envuelto. Sarcófago en 0,0 (largo en X). */
export function tumbaReal(sc, { momia = true, luz = 1 } = {}) {
  sc.background = new THREE.Color(0x060403); sc.fog = new THREE.FogExp2(0x0c0805, 0.05); sc.add(new THREE.HemisphereLight(0xd8b890, 0x1a1008, 0.4 * luz));
  const pi = M.matTex(M.TEX.ladrillo(), [5, 2], 0xc8a878), pl = M.matTex(M.TEX.concreto(), [6, 6], 0xa08a68), oro = M.mat(0xd8a020, { metalness: 0.9, roughness: 0.28, emissive: 0x3a2400, emissiveIntensity: 0.6 }), mar = M.matTex(M.TEX.concreto(), [1, 1], 0xe8dcc4);
  M.caja(sc, 18, 0.2, 18, 0, -0.1, 0, pl); M.caja(sc, 18, 6, 0.4, 0, 3, -5.4, pi); for (const s of [-1, 1]) M.caja(sc, 0.4, 6, 18, s * 7, 3, 0, pi); M.caja(sc, 18, 0.4, 18, 0, 6.1, 0, pl);
  for (const x of [-5, -2.6, 2.6, 5]) for (const z of [-4.2]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.4, 5, 24), mar); c.position.set(x, 2.5, z); c.castShadow = true; c.receiveShadow = true; sc.add(c); M.caja(sc, 1.0, 0.3, 1.0, x, 0.15, z, mar); M.caja(sc, 1.05, 0.35, 1.05, x, 5.1, z, oro); }
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(s * 3.8, 0, -4.9); sc.add(g); }
  M.caja(sc, 3.4, 0.35, 2.0, 0, 0.17, 0, mar); M.caja(sc, 2.9, 0.3, 1.5, 0, 0.48, 0, mar);
  const L = 2.3, A = 0.84, b = 0.62; M.caja(sc, L, 0.08, A, 0, b + 0.04, 0, oro); for (const s of [-1, 1]) { M.caja(sc, L, 0.46, 0.07, 0, b + 0.27, s * A / 2, oro); M.caja(sc, 0.07, 0.46, A + 0.07, s * L / 2, b + 0.27, 0, oro); for (let i = 0; i < 7; i++) M.caja(sc, 0.05, 0.36, 0.03, -0.96 + i * 0.32, b + 0.27, s * (A / 2 + 0.045), M.mat(0x2a4a8a, { roughness: 0.4 })); }
  const cu = new THREE.Group(); if (momia) { const li = M.matTex(M.TEX.arena(), [4, 1], 0xcbb48c); const t = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 1.1, 10, 24), li); t.rotation.z = Math.PI / 2; t.scale.set(0.82, 1, 1.15); t.position.set(0.12, b + 0.26, 0); t.castShadow = true; cu.add(t); for (let i = 0; i < 12; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.186, 0.012, 6, 26), M.mat(0xa08a64)); r.rotation.y = Math.PI / 2 + (i % 2 ? 0.2 : -0.2); r.scale.set(1.2, 0.9, 1); r.position.set(-0.42 + i * 0.1, b + 0.26, 0); cu.add(r); }
    const ca = new THREE.Mesh(new THREE.SphereGeometry(0.135, 28, 22), M.mat(0xd8a83a, { metalness: 0.75, roughness: 0.35, emissive: 0x2a1800 })); ca.scale.set(1.2, 0.95, 0.9); ca.position.set(-0.82, b + 0.34, 0); ca.castShadow = true; cu.add(ca); const na = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.09, 10), ca.material); na.position.set(-0.8, b + 0.485, 0); na.rotation.z = 0.5; cu.add(na); for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.02, 10, 8), M.mat(0x1a1208)); o.scale.set(0.5, 0.35, 1.3); o.position.set(-0.87, b + 0.462, s * 0.045); cu.add(o); } const bo = M.caja(cu, 0.012, 0.012, 0.06, -0.735, b + 0.455, 0, M.mat(0x5a3010)); for (let i = 0; i < 40; i++) { const an = i * 2.4, ra = 0.05 + (i % 5) * 0.024, h = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), M.mat(0xb07a1c, { metalness: 0.7, roughness: 0.4 })); h.position.set(-0.93 - 0.05 * Math.cos(i), b + 0.35 + ra * Math.sin(an) * 0.95, ra * Math.cos(an) * 1.05); cu.add(h); } cu.userData.nariz = na; } sc.add(cu);
  const A1 = [antorcha(sc, -3.8, 2.5, -4.6, { fuerza: 16 * luz }), antorcha(sc, 3.8, 2.5, -4.6, { fuerza: 16 * luz }), antorcha(sc, -6.4, 2.5, 1.2, { fuerza: 12 * luz }), antorcha(sc, 6.4, 2.5, 1.2, { fuerza: 12 * luz })];
  const f = new THREE.SpotLight(0xffd8a0, 60 * luz, 9, 0.6, 0.7, 1.3); f.position.set(0.6, 5.2, 1.6); const tg = new THREE.Object3D(); tg.position.set(-0.2, 0.8, 0); sc.add(tg); f.target = tg; f.castShadow = true; f.shadow.mapSize.set(2048, 2048); f.shadow.bias = -0.0008; sc.add(f);
  return { cuerpo: cu, oro, mover(t) { A1.forEach(m => m(t)); } };
}
/** Mula (frente hacia +X). m.andar(t). */
export function mula(sc, color = 0x5a4636) {
  const g = new THREE.Group(), m = M.mat(color, { roughness: 0.95 }), o = M.mat(0x2a201a); const cap = (r, l, x, y, z, rz, mm = m, pad = g) => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 6, 14), mm); c.position.set(x, y, z); c.rotation.z = rz; c.castShadow = true; pad.add(c); return c; };
  cap(0.27, 0.85, 0, 1.05, 0, Math.PI / 2); cap(0.14, 0.5, 0.75, 1.42, 0, -0.75); cap(0.1, 0.28, 1.07, 1.58, 0, -1.95); for (const z of [-0.07, 0.07]) { const e = cap(0.025, 0.16, 0.93, 1.83, z, 0.15, o); } cap(0.03, 0.5, -0.7, 0.95, 0, 0.12, o); M.caja(g, 0.5, 0.04, 0.56, -0.05, 1.33, 0, M.mat(0x8a2a1e)); cap(0.04, 0.4, 0.62, 1.62, 0, -0.75, o);
  const pa = []; for (const [x, z, f] of [[0.42, 0.14, 0], [0.42, -0.14, Math.PI], [-0.42, 0.14, Math.PI], [-0.42, -0.14, 0]]) { const p = new THREE.Group(); p.position.set(x, 0.95, z); g.add(p); cap(0.065, 0.72, 0, -0.45, 0, 0, m, p); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.1, 10), o); c.position.y = -0.9; p.add(c); pa.push([p, f]); }
  sc.add(g); return { g, andar(t) { pa.forEach(([p, f]) => { p.rotation.z = Math.sin(t * 5 + f) * 0.38; }); g.children[0].position.y = 1.05 + Math.abs(Math.sin(t * 5)) * 0.02; } };
}
/** Carruaje funerario de Alejandro (templo dorado sobre ruedas). Frente hacia +X. c.rodar(t). */
export function carroFunerario(sc) {
  const g = new THREE.Group(), oro = M.mat(0xe0a828, { metalness: 0.85, roughness: 0.3, emissive: 0x3a2200, emissiveIntensity: 0.5 }), mad = M.mat(0x5a3420), pur = M.mat(0x6a1e3a, { roughness: 1 });
  M.caja(g, 6, 0.4, 3.6, 0, 1.4, 0, mad); M.caja(g, 6.2, 0.14, 3.8, 0, 1.65, 0, oro); for (const x of [-2.7, -0.9, 0.9, 2.7]) for (const z of [-1.6, 1.6]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 2.5, 16), oro); c.position.set(x, 2.95, z); c.castShadow = true; g.add(c); M.caja(g, 0.4, 0.14, 0.4, x, 4.22, z, oro); }
  M.caja(g, 6.3, 0.3, 3.9, 0, 4.4, 0, oro); const R = 2.1; const te = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 6.3, 32, 1, false, 0, Math.PI), oro); te.rotation.z = Math.PI / 2; te.rotation.y = 0; te.scale.set(0.62, 1, 0.92); te.rotation.set(0, 0, Math.PI / 2); te.position.y = 4.5; te.castShadow = true; g.add(te);
  M.caja(g, 2.4, 0.9, 1.1, 0, 2.2, 0, oro); M.caja(g, 2.5, 0.12, 1.2, 0, 2.72, 0, pur); for (const z of [-1.62, 1.62]) M.caja(g, 5.4, 0.5, 0.03, 0, 4.0, z, pur);
  const ru = []; for (const x of [-2.1, 2.1]) for (const z of [-2.1, 2.1]) { const r = new THREE.Group(); r.position.set(x, 1.0, z); g.add(r); const a = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.1, 10, 40), mad); a.castShadow = true; r.add(a); const a2 = new THREE.Mesh(new THREE.TorusGeometry(0.99, 0.035, 8, 40), oro); r.add(a2); for (let i = 0; i < 8; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.8, 0.07), oro); b.rotation.z = i * Math.PI / 8; r.add(b); } const c = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.3, 16), oro); c.rotation.x = Math.PI / 2; r.add(c); ru.push(r); }
  sc.add(g); return { g, rodar(t, v = 1) { ru.forEach(r => { r.rotation.z = -t * v; }); } };
}
/** Lanza y escudo para un soldado antiguo. r.seguir(). */
export function armasAntiguas(sc, p, { escudo = true } = {}) {
  const l = new THREE.Group(); const v = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 2.6, 8), M.mat(0x6a4a2a)); v.position.y = 0.25; v.castShadow = true; l.add(v); const pu = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.26, 4), M.mat(0xc8ccd0, { metalness: 0.9, roughness: 0.25 })); pu.position.y = 1.66; l.add(pu); const a = pegado(sc, p, 'Bip01_R_Hand', l, [0, 0.1, 0.04]); let b = null;
  if (escudo) { const e = new THREE.Group(); const d = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 14, 0, Math.PI * 2, 0, 0.75), M.mat(0xb8862a, { metalness: 0.75, roughness: 0.35, side: THREE.DoubleSide })); d.rotation.x = Math.PI / 2; d.position.z = -0.45; d.castShadow = true; e.add(d); b = pegado(sc, p, 'Bip01_L_Hand', e, [0.02, 0.12, 0.1]); }
  const h = new THREE.Group(); const c = new THREE.Mesh(new THREE.SphereGeometry(0.135, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), M.mat(0xb8862a, { metalness: 0.8, roughness: 0.3 })); c.scale.set(0.95, 1.1, 1.1); h.add(c); const cr = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.03, 8, 20, Math.PI), M.mat(0x8a1e1e, { roughness: 1 })); cr.rotation.y = Math.PI / 2; cr.position.y = 0.04; h.add(cr); const k = pegado(sc, p, 'Bip01_Head', h, [0, 0.11, 0.0]);
  return { seguir() { a.seguir(); b?.seguir(); k.seguir(); } };
}
/** Fosa de excavación arqueológica en un parque, con muros antiguos de piedra y una pieza de mármol. Fondo en y 0, borde en y 3. m.estatua = bloque de mármol; m.tapa(k) = tierra que la cubre. */
export function fosaArqueologica(sc, { estatua = true } = {}) {
  M.cielo(sc, '#6f9ac8', '#e8dcc0'); sc.fog = new THREE.Fog(0xdccfb0, 40, 150); M.luces(sc, { sol: 2.4, cielo_: 1.0, dir: [7, 16, 9], color: 0xffe8c4 });
  const ti = M.matTex(M.TEX.arena(), [5, 5], 0x8a6a48), bl = M.matTex(M.TEX.concreto(), [0.5, 0.4], 0xe8d0a0), az = _azar(9);
  M.caja(sc, 14, 0.4, 12, 0, -0.2, 0, ti); for (const [w, d, x, z] of [[14, 0.6, 0, -6], [0.6, 12, -7, 0], [0.6, 12, 7, 0]]) M.caja(sc, w, 3, d, x, 1.5, z, M.matTex(M.TEX.arena(), [4, 1], 0x7a5a3c)); M.caja(sc, 80, 0.4, 40, 0, 2.95, -26, M.mat(0x5a8a3a)); for (const s of [-1, 1]) M.caja(sc, 30, 0.4, 30, s * 22, 2.95, 4, M.mat(0x5a8a3a));
  for (let f = 0; f < 2; f++) for (let i = 0; i < 9; i++) if (az() > 0.12 * f) M.caja(sc, 1.25, 0.6, 0.9, -5.3 + i * 1.3 + f * 0.5, 0.3 + f * 0.62, -4.6, bl); for (let i = 0; i < 5; i++) M.caja(sc, 0.9, 0.6, 1.25, -5.6, 0.3, -3.3 + i * 1.3, bl);
  for (let i = 0; i < 16; i++) { const x = (az() - 0.5) * 60, z = -10 - az() * 24; palmera(sc, x, z, 7 + az() * 4, az); const u = sc.children[sc.children.length - 1]; u.position.y += 3; } for (let i = 0; i < 7; i++) M.caja(sc, 7, 10 + az() * 10, 6, -33 + i * 11, 8, -48, M.mat([0xd8cdb8, 0xc8b8a0, 0xe0d8c8][i % 3]));
  const esc = M.mat(0xa88a4a); for (const x of [5.2, 5.8]) { const b = M.caja(sc, 0.07, 3.8, 0.07, x, 1.7, -5.0, esc); b.rotation.x = -0.25; } for (let i = 0; i < 9; i++) M.caja(sc, 0.6, 0.05, 0.05, 5.5, 0.3 + i * 0.4, -4.63 - i * 0.1, esc);
  for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.26, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0x1c1c1c, side: THREE.DoubleSide })); c.position.set(-3 + az() * 7, 0.13, -2.6 + az() * 1.2); sc.add(c); }
  let es = null, mo = null; if (estatua) { es = new THREE.Group(); const mm = new THREE.MeshStandardMaterial({ color: 0xb8b2a6, roughness: 0.55 }); const add = (geo, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, rz = 0) => { const o = new THREE.Mesh(geo, mm); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.set(rx, 0, rz); o.castShadow = true; o.receiveShadow = true; es.add(o); return o; };
    add(new THREE.SphereGeometry(0.15, 28, 22), -0.62, 0.1, 0, 1.15, 0.98, 0.9); add(new THREE.ConeGeometry(0.03, 0.08, 8), -0.6, 0.26, 0, 1, 1, 1, 0, 0.5); for (let i = 0; i < 30; i++) { const an = i * 2.4; add(new THREE.SphereGeometry(0.045, 8, 6), -0.72 - 0.07 * Math.cos(i), 0.12 + 0.12 * Math.sin(an), 0.14 * Math.cos(an)); } add(new THREE.CylinderGeometry(0.07, 0.085, 0.2, 18), -0.42, 0.06, 0, 1, 1, 1, 0, Math.PI / 2); add(new THREE.CapsuleGeometry(0.21, 0.42, 10, 24), 0.02, 0.06, 0, 0.8, 1, 1.15, 0, Math.PI / 2); for (const s of [-1, 1]) { add(new THREE.SphereGeometry(0.11, 16, 12), -0.2, 0.08, s * 0.25); add(new THREE.CapsuleGeometry(0.105, 0.45, 8, 16), 0.62, 0.03, s * 0.12, 1, 1, 1, 0, Math.PI / 2); }
    es.position.set(0, 0.08, 0); sc.add(es); mo = new THREE.Group(); for (let i = 0; i < 80; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.06 + az() * 0.1, 0), M.mat(0x5e4630, { flatShading: true })); r.userData = { x: -0.95 + az() * 1.95, z: (az() - 0.5) * 0.85, y: 0.16 + az() * 0.14 }; mo.add(r); } sc.add(mo); }
  return { estatua: es, tapa(k) { mo?.children.forEach((r, i) => { const u = r.userData, q = Math.max(0, Math.min(1, (1 - k) * 1.6 - (i % 10) * 0.06)); r.position.set(u.x * (1 + q * 0.5), Math.max(0.05, u.y - q * 0.2), u.z + Math.sign(u.z || 1) * q * 0.75); }); } };
}
/** Corte del subsuelo: parque y ciudad arriba, y debajo el edificio enterrado (casi cuadrado) con un vacío central de muros dobles. r.quitar(k): levanta la tierra; r.centro(k): enciende el vacío. */
export function mausoleoEnterrado(sc) {
  M.cielo(sc, '#16243a', '#5a7a98'); sc.add(new THREE.HemisphereLight(0xe8f0ff, 0x4a3c2c, 1.0)); const d = new THREE.DirectionalLight(0xfff0d8, 2.4); d.position.set(8, 18, 12); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14 }); d.shadow.normalBias = 0.03; sc.add(d);
  const ti = M.matTex(M.TEX.arena(), [5, 5], 0x7a5a3c), bl = M.matTex(M.TEX.concreto(), [0.4, 0.4], 0xf4dca8), az = _azar(7); M.caja(sc, 16, 1, 15, 0, -0.5, 0, ti);
  const muro = (w, d_, x, z, h = 1.0) => { const nx = Math.max(1, Math.round(w / 0.8)), nz = Math.max(1, Math.round(d_ / 0.8)); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const hh = h * (0.78 + az() * 0.3); M.caja(sc, w / nx - 0.03, hh, d_ / nz - 0.03, x - w / 2 + (i + 0.5) * w / nx, hh / 2, z - d_ / 2 + (j + 0.5) * d_ / nz, bl); } };
  muro(10.2, 1.4, 0, -4.0); muro(10.2, 1.4, 0, 4.0); muro(1.4, 6.6, -4.4, 0); muro(1.4, 6.6, 4.4, 0); muro(4.6, 0.5, 0, -1.9, 1.25); muro(4.6, 0.5, 0, 1.9, 1.25); muro(0.5, 3.3, -2.05, 0, 1.25); muro(0.5, 3.3, 2.05, 0, 1.25); muro(3.2, 0.4, 0, -1.2, 1.1); muro(3.2, 0.4, 0, 1.2, 1.1); muro(0.4, 2.0, -1.4, 0, 1.1); muro(0.4, 2.0, 1.4, 0, 1.1);
  const br = new THREE.PointLight(0xffb040, 0, 7, 1.2); br.position.set(0, 0.9, 0); sc.add(br); const ha = cono(sc, 0, 6.5, 0, 6.5, 1.5, 0xffc060, 0); const pi = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.0), new THREE.MeshBasicMaterial({ color: 0xffa830, transparent: true, opacity: 0 })); pi.rotation.x = -Math.PI / 2; pi.position.y = 0.03; sc.add(pi);
  const t = new THREE.Group(); sc.add(t); M.caja(t, 16, 3.2, 15, 0, 3.2, 0, ti); M.caja(t, 16, 0.25, 15, 0, 4.9, 0, M.mat(0x4e8a38)); M.caja(t, 16, 0.04, 1.4, 0, 5.04, 2.4, M.mat(0xc8b890)); M.caja(t, 1.4, 0.04, 15, -3, 5.04, 0, M.mat(0xc8b890));
  for (let i = 0; i < 30; i++) { const x = (az() - 0.5) * 15, z = (az() - 0.5) * 14; if (Math.abs(z - 2.4) < 1.1 || Math.abs(x + 3) < 1.1) continue; const h = 0.8 + az() * 0.6; M.caja(t, 0.1, h, 0.1, x, 5 + h / 2, z, M.mat(0x5a4028)); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5 + az() * 0.3, 1), M.mat(0x2f6a2c, { flatShading: true })); c.position.set(x, 5.1 + h, z); c.castShadow = true; t.add(c); }
  for (const [x, z] of [[-1, 2.2], [2.5, 2.6], [5, 2.3], [-3.1, -2], [-2.8, 5]]) { const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.26, 4, 10), M.mat([0xd84a3a, 0x3a6ad8, 0xf0f0e8][Math.floor(az() * 3)])); c.position.set(x, 5.25, z); c.castShadow = true; t.add(c); }
  return { quitar(k) { t.position.y = k * 9; t.position.z = -k * 5; t.visible = k < 0.98; }, centro(k) { br.intensity = 40 * k; ha.material.opacity = 0; pi.material.opacity = 0.7 * k; } };
}
/** Paseo marítimo antiguo con columnas y faro al fondo (para tsunami antiguo). Mar hacia -Z. */
export function puertoAntiguo(sc) {
  M.cielo(sc, '#4a5a6e', '#b8b4a4'); sc.fog = new THREE.FogExp2(0x8a9498, 0.0045); M.luces(sc, { sol: 1.5, cielo_: 1.0, dir: [10, 18, 12], color: 0xffeed0 });
  const pl = M.matTex(M.TEX.ladrillo(), [14, 10], 0xcbb890), mar = M.matTex(M.TEX.concreto(), [1, 2], 0xeadfc8); M.caja(sc, 90, 0.4, 40, 0, -0.2, 8, pl); for (let x = -27; x <= 27; x += 4.5) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 6, 20), mar); c.position.set(x, 3, -7); c.castShadow = true; sc.add(c); M.caja(sc, 1.3, 0.35, 1.3, x, 0.17, -7, mar); M.caja(sc, 1.3, 0.4, 1.3, x, 6.1, -7, mar); } M.caja(sc, 58, 0.7, 1.4, 0, 6.6, -7, mar);
  const f = new THREE.Group(); f.position.set(16, 0, -80); sc.add(f); M.caja(f, 14, 4, 14, 0, 2, 0, mar); M.caja(f, 9, 18, 9, 0, 12, 0, mar); const o = new THREE.Mesh(new THREE.CylinderGeometry(3, 3.6, 10, 8), mar); o.position.y = 26; f.add(o); const ci = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2, 5, 16), mar); ci.position.y = 33; f.add(ci); const br = brilloSprite('#ffb040', 9, 0.9); br.position.y = 36.5; f.add(br); return { faro: f };
}
/** Oscurece un poco la piel y la ropa (tono) de una persona. */
export function tono(p, color = 0xd8b090) { const vistos = new Set(); p.traverse(o => { if (!o.isMesh) return; const ms = Array.isArray(o.material) ? o.material : [o.material]; const n = ms.map(m => { const c = m.clone(); c.color.multiply(new THREE.Color(color)); return c; }); o.material = Array.isArray(o.material) ? n : n[0]; }); return p; }
/** Pone en el sarcófago de tumbaReal un cuerpo con rostro dorado realista (acostado, cabeza hacia -X). Llamar antes de K.esperar. */
export async function cuerpoDorado(sc, tu, quien = 'Male_Adult_06') {
  const c = tu.cuerpo; [...c.children].forEach((o, i) => { if (o.geometry?.type !== 'CapsuleGeometry' && o.geometry?.type !== 'TorusGeometry') c.remove(o); else { o.scale.z *= 1.5; if (o.geometry.type === 'TorusGeometry') { o.rotation.y = Math.PI / 2; o.scale.set(1.75, 0.95, 1); } } });
  const p = await persona(sc, quien, 'm_idle_neutral_01.max.fbx', 0, 0, 0); uniformar(p, { color: [205, 180, 130] }); const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 1, 0)); p.quaternion.setFromRotationMatrix(m); p.position.set(0.86, 0.79, 0);
  tono(p, 0xffc040); p.traverse(o => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach(q => { q.metalness = 0.45; q.roughness = 0.35; q.emissive = new THREE.Color(0x2a1800); }); }); return p;
}
/** Le da textura de agua a la ola de olaTsunami. */
export function espumar(ola) { const cv = document.createElement('canvas'); cv.width = cv.height = 512; const g = cv.getContext('2d'), az = _azar(3), gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#7fa6a8'); gr.addColorStop(0.25, '#2f626c'); gr.addColorStop(1, '#173a44'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 420; i++) { const x = az() * 512, y = az() * 420 - 40, l = 30 + az() * 190; g.strokeStyle = az() < 0.6 ? `rgba(225,240,240,${0.05 + az() * 0.16})` : `rgba(8,30,38,${0.08 + az() * 0.2})`; g.lineWidth = 1 + az() * 5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (az() - 0.5) * 30, y + l / 2, x + (az() - 0.5) * 40, y + l); g.stroke(); }
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(14, 1); const m = ola.g.children[0]; m.material = new THREE.MeshStandardMaterial({ map: t, color: 0xffffff, roughness: 0.35 }); ola.g.children[1].material = m.material; ola.g.children[2].visible = false; return x => { t.offset.x = Math.sin(x * 0.7) * 0.02; }; }

// ======================= 19-dic: observatorio SOHO, Sol brillante, cañón del desierto (Arizona) =======================
/** Observatorio solar SOHO (NASA/ESA): cuerpo con lámina dorada, dos paneles solares azules a los lados (eje X) y la cara de
 *  instrumentos mirando a +Z (hacia el Sol). Centro en el origen. ~ 4,3 m de alto, 9,5 m con paneles (escala 1). */
export function soho(sc, escala = 1) {
  const g = new THREE.Group(), oro = M.mat(0xd6a63a, { metalness: 0.85, roughness: 0.32 }), plata = M.mat(0xcfd3d8, { metalness: 0.8, roughness: 0.3 });
  const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.0, 2.4), oro); g.add(cuerpo);
  const mod = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.3, 2.0), plata); mod.position.y = -2.1; g.add(mod);
  const panel = M.mat(0x1b2f7a, { metalness: 0.55, roughness: 0.28, emissive: 0x0a1648, emissiveIntensity: 0.35 });
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.06, 1.9), panel); p.position.set(s * 3.1, -2.1, 0); g.add(p);
    for (let i = -1; i <= 1; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.08, 1.9), plata); r.position.set(s * 3.1 + i * 1.2, -2.07, 0); g.add(r); } }
  for (const [x, y, r, l] of [[0.6, 0.6, 0.22, 0.9], [-0.5, 0.8, 0.28, 0.7], [0.1, -0.5, 0.18, 1.1]]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 16), plata); c.rotation.x = Math.PI / 2; c.position.set(x, y, 1.2 + l / 2); g.add(c); }
  const ant = new THREE.Mesh(new THREE.SphereGeometry(0.6, 20, 10, 0, Math.PI * 2, 0, 0.9), M.mat(0xeeeeee, { side: THREE.DoubleSide })); ant.position.set(0, -2.9, -0.6); ant.rotation.x = Math.PI; g.add(ant);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); g.scale.setScalar(escala); sc.add(g); return g;
}
/** Sol brillante lejano: esfera emisiva + halo grande + rayos de corona (sprites). pos [x,y,z], r radio. Devuelve {g, latir(t)}. */
export function solBrillante(sc, pos = [0, 0, -300], r = 30) {
  const g = new THREE.Group(); g.position.set(...pos); sc.add(g);
  g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), new THREE.MeshBasicMaterial({ color: 0xfff3c8, fog: false })));
  const h1 = brilloSprite('#ffb040', r * 5, 0.9), h2 = brilloSprite('#ff7a20', r * 11, 0.45); g.add(h1); g.add(h2);
  const luz = new THREE.PointLight(0xfff0d0, 4, 0, 0); g.add(luz);
  return { g, latir(t) { h1.material.opacity = 0.82 + 0.08 * Math.sin(t * 3); h2.scale.setScalar(r * (11 + 0.6 * Math.sin(t * 1.7))); } };
}
/** Imagen tipo coronógrafo LASCO C3 en un canvas (disco que tapa el Sol, corona, estrellas, y un punto brillante en (ox,oy) 0..1).
 *  Devuelve {tex, dibujar(t, ox, oy, rastro=[])} para usar en pantallas. */
export function imagenCoronografo(w = 512, h = 512) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const az = _azar(21), est = Array.from({ length: 160 }, () => [az() * w, az() * h, az()]);
  return { tex, dibujar(t, ox = -1, oy = -1, rastro = []) {
    const g = cv.getContext('2d'); g.fillStyle = '#0a1f3a'; g.fillRect(0, 0, w, h);
    const gr = g.createRadialGradient(w / 2, h / 2, w * 0.04, w / 2, h / 2, w * 0.5); gr.addColorStop(0, 'rgba(255,240,200,0.95)'); gr.addColorStop(0.25, 'rgba(240,200,120,0.55)'); gr.addColorStop(1, 'rgba(10,31,58,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + 0.3; g.strokeStyle = 'rgba(255,230,170,0.07)'; g.lineWidth = 9; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 + Math.cos(a) * w * 0.45, h / 2 + Math.sin(a) * h * 0.45); g.stroke(); }
    for (const [x, y, b] of est) { g.fillStyle = `rgba(255,255,255,${0.3 + 0.5 * b})`; g.fillRect(x, y, 2, 2); }
    g.fillStyle = '#1a1a1e'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.085, 0, 6.283); g.fill();
    g.strokeStyle = '#2c2c30'; g.lineWidth = 6; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w * 0.15, h * 0.9); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 2; g.beginPath(); g.arc(w / 2, h / 2, w * 0.03, 0, 6.283); g.stroke();
    rastro.forEach(([x, y], i) => { g.fillStyle = `rgba(255,255,255,${0.1 + 0.4 * i / rastro.length})`; g.beginPath(); g.arc(x * w, y * h, 3, 0, 6.283); g.fill(); });
    if (ox >= 0) { const b = g.createRadialGradient(ox * w, oy * h, 0, ox * w, oy * h, w * 0.035); b.addColorStop(0, 'rgba(255,255,255,1)'); b.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = b; g.beginPath(); g.arc(ox * w, oy * h, w * 0.035, 0, 6.283); g.fill(); }
    g.fillStyle = '#e8e8e8'; g.font = `bold ${Math.round(w * 0.04)}px monospace`; g.fillText('SOHO/LASCO C3', w * 0.03, h * 0.96); tex.needsUpdate = true; } };
}
/** Cañón del desierto de Arizona: fondo plano con arroyo (a lo largo de Z en x≈0), paredes de roca rojiza a los lados (x≈±7),
 *  rocas, arbustos y saguaros arriba. noche = luna azul y estrellas; dia = sol de tarde. Devuelve {agua, mover(t)}. */
export function canonDesierto(sc, { noche = false, semilla = 12, ancho = 7 } = {}) {
  const az = _azar(semilla);
  if (noche) { M.cielo(sc, '#03050c', '#121a30'); sc.fog = new THREE.FogExp2(0x0a0f1c, 0.02); sc.add(new THREE.HemisphereLight(0x5a6a98, 0x120e0a, 0.5));
    const l = new THREE.DirectionalLight(0x9aaeff, 0.7); l.position.set(-10, 30, 8); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20 }); sc.add(l);
    const est = new Float32Array(1500 * 3); for (let i = 0; i < 1500; i++) { const a = az() * 6.28, e = 0.15 + az() * 1.3; est.set([Math.cos(a) * Math.cos(e) * 300, Math.sin(e) * 300, Math.sin(a) * Math.cos(e) * 300], i * 3); }
    const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(est, 3)); sc.add(new THREE.Points(gg, new THREE.PointsMaterial({ color: 0xffffff, size: 1.3, sizeAttenuation: false, fog: false })));
  } else { M.cielo(sc, '#5a86c4', '#f2c89a'); sc.fog = new THREE.Fog(0xe8c8a0, 30, 160); sc.add(new THREE.HemisphereLight(0xffe8cc, 0x6a4a30, 0.8));
    const l = new THREE.DirectionalLight(0xffcf9a, 2.4); l.position.set(-14, 22, -6); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20 }); sc.add(l); }
  M.caja(sc, 200, 0.2, 200, 0, -0.1, 0, M.matTex(M.TEX.arena(), [40, 40], noche ? 0x5a4a3c : 0xa07a56));
  const roca = M.matTex(M.TEX.roca(), [2, 2], noche ? 0x5a4034 : 0xa25a3a, { flatShading: true });
  for (const s of [-1, 1]) for (let i = 0; i < 26; i++) { const h = 6 + az() * 7, m = new THREE.Mesh(new THREE.DodecahedronGeometry(4 + az() * 3, 1), roca);
    m.scale.set(1, h / 6, 1.3); m.position.set(s * (ancho + 3.5 + az() * 2.5), h * 0.45, 20 - i * 4.2 - az() * 2); m.rotation.y = az() * 3; m.castShadow = true; m.receiveShadow = true; sc.add(m); }
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 140, 8, 140), new THREE.MeshStandardMaterial({ color: noche ? 0x24384a : 0x5a8a9a, roughness: 0.12, metalness: 0.3, transparent: true, opacity: 0.9 }));
  agua.rotation.x = -Math.PI / 2; agua.position.set(0, 0.03, -40); sc.add(agua);
  const piedra = M.mat(noche ? 0x4a4038 : 0x8a7260, { flatShading: true }), arb = M.mat(noche ? 0x2a3424 : 0x6a7a44, { flatShading: true, roughness: 1 });
  for (let i = 0; i < 160; i++) { const x = (az() - 0.5) * ancho * 2, z = 18 - az() * 90; if (Math.abs(x) < 1.0) continue; const r = 0.1 + az() * 0.5, m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), piedra); m.position.set(x, r * 0.3, z); m.scale.y = 0.6; m.castShadow = true; sc.add(m); }
  for (let i = 0; i < 60; i++) { const x = (az() - 0.5) * ancho * 1.8, z = 16 - az() * 80; if (Math.abs(x) < 1.3) continue; const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.35 + az() * 0.5, 0), arb); m.position.set(x, 0.3, z); m.scale.y = 0.7; m.castShadow = true; sc.add(m); }
  return { agua, mover(t) { agua.material.color.offsetHSL(0, 0, 0); agua.position.y = 0.03 + Math.sin(t * 2) * 0.004; } };
}
/** Arbusto grande del desierto (ramas oscuras + hojas) para refugios. Devuelve el grupo. */
export function arbustoDesierto(sc, x = 0, z = 0, { r = 1.1, noche = false, semilla = 4 } = {}) {
  const g = new THREE.Group(), az = _azar(semilla), hoja = M.mat(noche ? 0x283222 : 0x5a6a3a, { flatShading: true, roughness: 1 }), rama = M.mat(0x3a2a1e);
  for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r * (0.35 + az() * 0.3), 0), hoja); const a = az() * 6.28, d = az() * r * 0.7; m.position.set(Math.cos(a) * d, r * (0.4 + az() * 0.6), Math.sin(a) * d); m.castShadow = true; g.add(m); }
  for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.04, r * 1.2, 5), rama); m.position.set((az() - 0.5) * r, r * 0.45, (az() - 0.5) * r); m.rotation.set((az() - 0.5) * 1.2, 0, (az() - 0.5) * 1.2); g.add(m); }
  g.position.set(x, 0, z); sc.add(g); return g;
}

// ===================== 23-dic: cancha de fútbol bajo tormenta, rayo, luna gigante, túnel de hielo (Camp Century) =====================
/** Cancha de fútbol de pueblo bajo tormenta (tarde oscura): pasto con barro y charcos que brillan, líneas, dos arcos, casas y
 *  palmeras alrededor (Java / Latinoamérica), cielo de tormenta, lluvia. Centro de la cancha en (0,0), largo en X (±24), ancho en Z (±15).
 *  c.llover(t, centro); c.relampago(k 0..1) ilumina todo. c.balon = pelota. */
export function canchaLluvia(sc, { semilla = 6, casas = true } = {}) {
  const az = _azar(semilla);
  M.cielo(sc, '#1a1f28', '#4a5260'); sc.fog = new THREE.Fog(0x3a414c, 25, 120);
  const hemi = new THREE.HemisphereLight(0x8a96a8, 0x2a2a22, 0.9); sc.add(hemi);
  const sol = new THREE.DirectionalLight(0xb8c4d8, 0.9); sol.position.set(-15, 30, 10); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 90 }); sc.add(sol);
  const fl = new THREE.DirectionalLight(0xe8f0ff, 0); fl.position.set(5, 40, -10); sc.add(fl);
  // pasto con manchas de barro
  const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d');
  g.fillStyle = '#3f5a2c'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${40 + az() * 30},${70 + az() * 40},${25 + az() * 20},0.5)`; g.fillRect(az() * 1024, az() * 1024, 2 + az() * 8, 2 + az() * 8); }
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${95 + az() * 30},${72 + az() * 20},${48},${0.35 + az() * 0.4})`; g.beginPath(); g.ellipse(az() * 1024, az() * 1024, 20 + az() * 70, 10 + az() * 40, az() * 3, 0, 6.283); g.fill(); }
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(3, 2);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.75 })); piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; sc.add(piso);
  const blanco = M.mat(0xe8e8e0, { roughness: 0.6 }), L = (w, d, x, z) => M.caja(sc, w, 0.02, d, x, 0.012, z, blanco, false);
  L(48, 0.12, 0, 15); L(48, 0.12, 0, -15); L(0.12, 30, 24, 0); L(0.12, 30, -24, 0); L(0.12, 30, 0, 0);
  const circ = new THREE.Mesh(new THREE.RingGeometry(4.4, 4.55, 48), new THREE.MeshBasicMaterial({ color: 0xe0e0d8 })); circ.rotation.x = -Math.PI / 2; circ.position.y = 0.015; sc.add(circ);
  for (const s of [-1, 1]) { L(0.12, 14, s * 18, 0); L(6, 0.12, s * 21, 7); L(6, 0.12, s * 21, -7);
    const poste = M.mat(0xf2f2ee, { roughness: 0.4 }); M.caja(sc, 0.12, 2.4, 0.12, s * 24, 1.2, 3.6, poste); M.caja(sc, 0.12, 2.4, 0.12, s * 24, 1.2, -3.6, poste); M.caja(sc, 0.12, 0.12, 7.3, s * 24, 2.4, 0, poste);
    const red = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 2.4), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, side: THREE.DoubleSide })); red.position.set(s * 25, 1.2, 0); red.rotation.y = Math.PI / 2; sc.add(red); }
  // charcos que reflejan (brillan con el relámpago)
  const agua = new THREE.MeshStandardMaterial({ color: 0x7a8490, roughness: 0.15, metalness: 0.35, transparent: true, opacity: 0.6 }), charcos = [];
  for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.8 + az() * 2.2, 20), agua); m.scale.set(1, 0.5 + az() * 0.6, 1); m.rotation.x = -Math.PI / 2; m.rotation.z = az() * 3; m.position.set((az() - 0.5) * 44, 0.02, (az() - 0.5) * 26); sc.add(m); charcos.push(m); }
  if (casas) {
    const col = [0xd8c8a8, 0xb8c8c0, 0xe0d0b0, 0xc8a890, 0xa8b8c8], techo = M.mat(0x8a3a28, { roughness: 0.8 });
    for (let i = 0; i < 12; i++) { const lado = i % 2 ? 1 : -1, x = -40 + (i >> 1) * 15 + az() * 4, z = lado * (24 + az() * 6);
      const w = 6 + az() * 3; M.caja(sc, w, 3.2, 5, x, 1.6, z, M.mat(col[i % col.length]));
      const t = new THREE.Mesh(new THREE.ConeGeometry(w * 0.8, 2.2, 4), techo); t.rotation.y = Math.PI / 4; t.scale.z = 0.7; t.position.set(x, 4.3, z); t.castShadow = true; sc.add(t);
      M.caja(sc, 1.2, 0.9, 0.05, x - 1.2, 1.9, z - lado * 2.53, emis(0xffd890, 0.9), false); }
    for (let i = 0; i < 18; i++) palmera(sc, -60 + az() * 120, (az() > 0.5 ? 1 : -1) * (32 + az() * 20), 7 + az() * 5, az);
  }
  const balon = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), M.mat(0xf4f4f0, { roughness: 0.5 })); balon.position.set(0, 0.11, 0); balon.castShadow = true; sc.add(balon);
  const ll = lluvia(sc, { n: 3500, ancho: 40, alto: 22, op: 0.45 });
  return { balon, charcos, llover(t, centro = { x: 0, y: 0, z: 0 }) { ll.mover(t, centro); },
    relampago(k) { fl.intensity = 9 * k; hemi.intensity = 0.9 + 3 * k; agua.emissive = new THREE.Color(0x8890a0).multiplyScalar(k); } };
}
/** Rayo: línea quebrada blanca-azul con ramas y brillo, de (x, alto, z) hasta el suelo en (x, 0, z). r.poner(k 0..1) lo muestra
 *  (k = intensidad); r.nuevo(semilla) cambia la forma. Incluye una luz puntual fuerte en el punto de impacto. */
export function rayoBolt(sc, x = 0, z = 0, { alto = 60, semilla = 3 } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); sc.add(g);
  const mN = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 1, fog: false });
  const mG = new THREE.MeshBasicMaterial({ color: 0x9ab8ff, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const luz = new THREE.PointLight(0xdfe8ff, 0, 80, 1.2); luz.position.set(0, 1.5, 0); g.add(luz);
  const tramo = (a, b, r) => { const d = new THREE.Vector3().subVectors(b, a), L = d.length();
    for (const [m, rr] of [[mN, r], [mG, r * 3]]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(rr, rr, L, 6), m); c.position.copy(a).addScaledVector(d, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); g.add(c); } };
  const hacer = s => { while (g.children.length > 1) g.remove(g.children[1]); const az = _azar(s);
    let p = new THREE.Vector3((az() - 0.5) * 8, alto, (az() - 0.5) * 4); const n = 22;
    for (let i = 1; i <= n; i++) { const q = new THREE.Vector3(p.x * 0.8 + (az() - 0.5) * 3.2, alto * (1 - i / n), p.z * 0.8 + (az() - 0.5) * 2); if (i === n) q.set(0, 0, 0);
      tramo(p, q, 0.06); if (az() < 0.28 && i < n - 3) { let b = q.clone(); for (let k = 0; k < 4; k++) { const b2 = b.clone().add(new THREE.Vector3((az() - 0.3) * 3, -2 - az() * 2, (az() - 0.5) * 2)); tramo(b, b2, 0.04); b = b2; } } p = q; } };
  hacer(semilla);
  return { g, luz, nuevo: hacer, poner(k) { g.visible = k > 0.02; mN.opacity = Math.min(1, k); mG.opacity = 0.35 * k; luz.intensity = 3000 * k; } };
}
/** Luna llena enorme con cráteres y halo (sprite + esfera emisiva). pos [x,y,z], r radio. Devuelve {g, halo}. */
export function lunaGigante(sc, pos = [0, 20, -200], r = 18, { color = 0xfff4dc, halo = 1 } = {}) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const gx = c.getContext('2d'); const az = _azar(21);
  gx.fillStyle = '#e8e2d2'; gx.fillRect(0, 0, 1024, 512);
  for (const [x, y, rx, ry] of [[300, 180, 150, 90], [420, 260, 110, 70], [560, 200, 90, 60], [250, 300, 80, 60], [640, 300, 70, 50], [470, 140, 60, 40]]) { gx.fillStyle = 'rgba(120,118,112,0.55)'; gx.beginPath(); gx.ellipse(x, y, rx, ry, 0.3, 0, 6.283); gx.fill(); }
  for (let i = 0; i < 260; i++) { const x = az() * 1024, y = az() * 512, rr = 2 + az() * 14; gx.fillStyle = `rgba(90,88,82,${0.15 + az() * 0.25})`; gx.beginPath(); gx.arc(x, y, rr, 0, 6.283); gx.fill(); gx.strokeStyle = 'rgba(255,255,250,0.25)'; gx.beginPath(); gx.arc(x - 1, y - 1, rr, 0, 6.283); gx.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const g = new THREE.Group(); g.position.set(...pos); sc.add(g);
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 64, 40), new THREE.MeshBasicMaterial({ map: t, color, fog: false })); m.rotation.y = -1.9; g.add(m);
  const hc = document.createElement('canvas'); hc.width = hc.height = 256; const hg = hc.getContext('2d'); const gr = hg.createRadialGradient(128, 128, 40, 128, 128, 128);
  gr.addColorStop(0, 'rgba(255,245,220,0.55)'); gr.addColorStop(0.5, 'rgba(255,235,200,0.15)'); gr.addColorStop(1, 'rgba(255,235,200,0)'); hg.fillStyle = gr; hg.fillRect(0, 0, 256, 256);
  const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(hc), transparent: true, opacity: halo, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); h.scale.set(r * 5, r * 5, 1); g.add(h);
  return { g, esfera: m, halo: h };
}
/** Persona tendida boca arriba en el suelo (cabeza hacia -X), en (x, z). giro gira el cuerpo en el suelo (grados). */
export async function tendido(sc, quien, x = 0, z = 0, giro = 0, nino = false) {
  const p = nino ? await personaNino(sc, quien, 'm_idle_neutral_01.max.fbx') : await persona(sc, quien, 'm_idle_neutral_01.max.fbx');
  const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 1, 0));
  const q = new THREE.Quaternion().setFromRotationMatrix(m); p.quaternion.copy(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), giro * Math.PI / 180).multiply(q));
  p.position.set(x, 0.1, z); return p;
}
/** Túnel de Camp Century: zanja cavada en el hielo con techo en arco (nieve compacta), piso de tablas, barracas prefabricadas
 *  de madera adentro con ventanas encendidas, focos colgantes, cables. Eje del túnel en Z (de +10 a -largo). t.apretar(k 0..1) cierra las
 *  paredes y baja el techo (el hielo aplasta el túnel). */
export function tunelHielo(sc, { largo = 60, ancho = 8, alto = 7, barracas = true } = {}) {
  sc.background = new THREE.Color(0x0a0e14); sc.fog = new THREE.Fog(0x1a2230, 8, largo * 0.9);
  sc.add(new THREE.HemisphereLight(0xcfe0ff, 0x302a24, 0.6));
  const nieve = M.matTex(M.TEX.concreto(), [6, 2], 0xf4f8ff, { roughness: 0.95, emissive: new THREE.Color(0x1a2430) });
  const arco = new THREE.Mesh(new THREE.CylinderGeometry(ancho / 2, ancho / 2, largo, 32, 1, true), nieve.clone());
  arco.material.side = THREE.BackSide; arco.rotation.x = Math.PI / 2; arco.position.set(0, alto - ancho / 2, -largo / 2 + 10); arco.receiveShadow = true;
  const paredes = new THREE.Group(); sc.add(paredes);
  const pi = M.caja(paredes, 0.6, alto - ancho / 2, largo, -ancho / 2 - 0.3, (alto - ancho / 2) / 2, -largo / 2 + 10, nieve), pd = M.caja(paredes, 0.6, alto - ancho / 2, largo, ancho / 2 + 0.3, (alto - ancho / 2) / 2, -largo / 2 + 10, nieve);
  const techo = new THREE.Group(); techo.add(arco); sc.add(techo);
  M.caja(sc, ancho + 2, 0.1, largo, 0, 0.05, -largo / 2 + 10, M.matTex(M.TEX.concreto(), [2, 20], 0x5a5048));
  const focos = [];
  for (let z = 6; z > -largo + 10; z -= 7) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), emis(0xffe2a8, 4)); b.position.set(0, alto - 0.6, z); sc.add(b);
    const l = new THREE.PointLight(0xfff0dc, 18, 14, 1.4); l.position.set(0, alto - 0.8, z); sc.add(l); focos.push(l); M.caja(sc, 0.02, 0.5, 0.02, 0, alto - 0.3, z, M.mat(0x222222), false); }
  M.caja(sc, 0.05, 0.05, largo, ancho / 2 - 0.4, alto - 1.6, -largo / 2 + 10, M.mat(0x1a1a1a), false); M.caja(sc, 0.05, 0.05, largo, ancho / 2 - 0.45, alto - 1.75, -largo / 2 + 10, M.mat(0x3a2a1a), false);
  if (barracas) { const madera = M.mat(0x6a4a2e, { roughness: 0.8 }), verde = M.mat(0x4a5a3a, { roughness: 0.8 });
    for (let z = 2; z > -largo + 14; z -= 11) { const lado = -1; const x = lado * (ancho / 2 - 1.6);
      M.caja(sc, 2.6, 2.8, 8, x, 1.4, z, (z / 11) % 2 ? madera : verde); M.caja(sc, 2.8, 0.15, 8.2, x, 2.85, z, M.mat(0x3a3a3a));
      for (const dz of [-2.4, 0, 2.4]) M.caja(sc, 0.04, 0.6, 0.9, x + 1.31, 1.7, z + dz, emis(0xffd890, 1.3), false);
      M.caja(sc, 0.05, 2, 0.9, x + 1.31, 1, z + 3.4, M.mat(0x2a1e14), false); } }
  const P0 = paredes.position.clone();
  return { focos, techo, paredes: [pi, pd], apretar(k) { pi.position.x = -ancho / 2 - 0.3 + k * 1.6; pd.position.x = ancho / 2 + 0.3 - k * 1.6; techo.position.y = -k * 0.9; techo.scale.x = 1 - k * 0.15; } };
}
/** Misil tipo "Iceman" acostado en un carro de riel (para túneles): cuerpo blanco con punta negra, sobre plataforma con ruedas.
 *  Eje en Z. Devuelve el grupo. */
export function misilRiel(sc, x = 0, z = 0, { largo = 10 } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); sc.add(g);
  const b = M.mat(0xe8e8e4, { roughness: 0.4, metalness: 0.3 }), n = M.mat(0x1a1a1a, { roughness: 0.5 });
  const cu = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, largo, 24), b); cu.rotation.x = Math.PI / 2; cu.position.set(0, 1.3, 0); cu.castShadow = true; g.add(cu);
  const pu = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.8, 24), n); pu.rotation.x = -Math.PI / 2; pu.position.set(0, 1.3, -largo / 2 - 0.9); g.add(pu);
  for (let i = 0; i < 4; i++) { const al = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.0, 1.0), n); const a = i * Math.PI / 2; al.position.set(Math.cos(a) * 0.75, 1.3 + Math.sin(a) * 0.75, largo / 2 - 0.5); al.rotation.z = a; g.add(al); }
  M.caja(g, 1.6, 0.3, largo + 1, 0, 0.55, 0, M.mat(0x3a3f44, { metalness: 0.6, roughness: 0.4 }));
  for (const zz of [-largo / 2 + 0.5, largo / 2 - 0.5]) for (const xx of [-0.7, 0.7]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.15, 16), M.mat(0x222222)); r.rotation.z = Math.PI / 2; r.position.set(xx, 0.3, zz); g.add(r); }
  for (const xx of [-0.7, 0.7]) M.caja(sc, 0.08, 0.08, 120, x + xx, 0.06, z - 40, M.mat(0x6a6a6a, { metalness: 0.7 }), false);
  return g;
}

// ======================= 24-dic: Estación Espacial Internacional (viga, paneles solares, radiadores, módulos, bomba), astronauta con traje =======================
/** Estación espacial tipo ISS (genérica, sin logos). Viga a lo largo de X (~44 m), módulos presurizados a lo largo de Z debajo del centro.
 *  e.bomba = caja del módulo de bomba (lado izquierdo de la viga), e.alarma(t, on) = luz roja que parpadea, e.radiadores = paneles blancos. */
export function estacionEspacial(sc, { escala = 1 } = {}) {
  const g = new THREE.Group(); g.scale.setScalar(escala); sc.add(g);
  const gris = M.mat(0xb8bcc2, { roughness: 0.5, metalness: 0.6 }), blanco = M.mat(0xeeeeea, { roughness: 0.6, metalness: 0.1 }), oscuro = M.mat(0x3a3c40, { roughness: 0.6, metalness: 0.5 });
  const box = (w, h, d, x, y, z, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; g.add(b); return b; };
  // viga en celosía (cuatro largueros + travesaños)
  for (const [y, z] of [[0.6, 0.6], [0.6, -0.6], [-0.6, 0.6], [-0.6, -0.6]]) box(44, 0.12, 0.12, 0, y, z, gris);
  for (let x = -22; x <= 22; x += 1.2) { box(0.08, 1.3, 0.08, x, 0, 0.6, gris); box(0.08, 1.3, 0.08, x, 0, -0.6, gris); box(0.08, 0.08, 1.3, x, 0.6, 0, gris); box(0.08, 0.08, 1.3, x, -0.6, 0, gris); }
  box(10, 1.2, 1.2, 0, 0, 0, oscuro);
  // paneles solares (pares en cada extremo, color oro/azul con rejilla)
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 1024; const c = cv.getContext('2d');
  c.fillStyle = '#5a4a20'; c.fillRect(0, 0, 256, 1024); for (let y = 0; y < 1024; y += 16) for (let x = 0; x < 256; x += 16) { c.fillStyle = (x / 16 + y / 16) % 2 ? '#7a6228' : '#6a5422'; c.fillRect(x + 1, y + 1, 14, 14); }
  c.fillStyle = '#c0c0c0'; c.fillRect(124, 0, 8, 1024);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const pm = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.35, metalness: 0.7, side: THREE.DoubleSide });
  for (const x of [-20, -15.5, 15.5, 20]) for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 15), pm); p.rotation.x = Math.PI / 2; p.position.set(x, 0, s * 8.2); p.castShadow = true; g.add(p); box(0.15, 0.15, 16, x, 0, s * 8.2, gris); }
  // radiadores blancos (bajan de la viga)
  const radiadores = [];
  for (const x of [-7, -5.2, 5.2, 7]) { const r = box(1.6, 7, 0.06, x, -4.3, 0, blanco); radiadores.push(r); box(0.1, 7.2, 0.1, x, -4.3, 0.05, gris); }
  // módulos presurizados a lo largo de Z (cilindros blancos)
  const cil = (r, l, x, y, z, rot = 'z') => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 28), blanco); m.position.set(x, y, z); if (rot === 'z') m.rotation.x = Math.PI / 2; else m.rotation.z = Math.PI / 2; m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  cil(2.1, 8.5, 0, -2.4, 0); cil(2.1, 7, 0, -2.4, 8); cil(2.0, 6, 0, -2.4, -7.5); cil(2.1, 6, -5.2, -2.4, 8, 'x'); cil(2.1, 6, 5.2, -2.4, 8, 'x'); cil(1.6, 5, 0, -2.4, -13);
  for (const z of [-16, -18.5]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(10, 2.2), pm); p.position.set(0, -2.4, z); p.rotation.x = -Math.PI / 2; g.add(p); }
  // bomba (lado izquierdo, encima de la viga) con luz de alarma
  const bomba = box(1.4, 0.8, 1.0, -4.0, 1.1, 0.0, M.mat(0xd8d8d0, { roughness: 0.5, metalness: 0.3 }));
  box(1.5, 0.08, 1.1, -4.0, 0.7, 0, gris);
  const luz = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), emis(0xff2020, 3)); luz.position.set(-3.4, 1.55, 0.4); g.add(luz);
  const halo = brilloSprite('#ff2a2a', 1.6, 0); halo.position.copy(luz.position); g.add(halo);
  const repuesto = box(1.4, 0.8, 1.0, 4.0, 1.1, 0.0, M.mat(0xd8d8d0, { roughness: 0.5, metalness: 0.3 }));
  return { g, bomba, repuesto, radiadores, alarma(t, on = true) { const v = on && Math.floor(t * 2.5) % 2 === 0; luz.visible = on; halo.material.opacity = v ? 0.9 : 0.15; luz.material.emissiveIntensity = v ? 4 : 0.6; } };
}
/** Astronauta con traje blanco, casco con visor dorado y mochila (persona realista con la ropa repintada). Usa a.seguir() en cada cuadro. */
export async function astronauta(sc, anim = 'm_idle_neutral_01.max.fbx', x = 0, z = 0, giro = 0, { franja = null, quien = 'Male_Adult_04' } = {}) {
  const p = await persona(sc, quien, anim, x, z, giro);
  const traje = new THREE.MeshStandardMaterial({ color: 0xf1f0ea, roughness: 0.8 });
  p.traverse(o => { if (o.isMesh) { o.material = Array.isArray(o.material) ? o.material.map(() => traje) : traje; o.castShadow = true; } });
  p.scale.set(p.scale.x * 1.1, p.scale.y, p.scale.z * 1.1);
  const casco = new THREE.Group();
  casco.add(new THREE.Mesh(new THREE.SphereGeometry(0.215, 24, 18), new THREE.MeshStandardMaterial({ color: 0xf4f4f0, roughness: 0.4 })));
  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 18, Math.PI * 0.18, Math.PI * 0.64, Math.PI * 0.28, Math.PI * 0.38), new THREE.MeshStandardMaterial({ color: 0xd8a434, roughness: 0.18, metalness: 0.35, emissive: 0x4a3008, emissiveIntensity: 0.6 }));
  visor.rotation.y = Math.PI / 2; visor.rotation.y = 0; casco.add(visor);
  const mochila = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.55, 0.2), new THREE.MeshStandardMaterial({ color: 0xe8e8e2, roughness: 0.7 }));
  const gc = new THREE.Group(); gc.add(casco); visor.position.set(0, 0, 0); 
  const gm = new THREE.Group(); mochila.position.set(0, 0.02, -0.24); gm.add(mochila);
  if (franja) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.6, 0.27), M.mat(franja)); f.position.set(0.18, 0, 0); gm.add(f); }
  const a1 = pegado(sc, p, 'Bip01_Head', gc, [0, 0.07, 0.02]), a2 = pegado(sc, p, 'Bip01_Spine2', gm, [0, 0, 0]);
  p.userData.seguir = () => { a1.seguir(); a2.seguir(); };
  return p;
}

// ======================= 25-dic: olas gigantes (Nazaré), moto acuática, pozo y sarcófago egipcio, escáner de aeropuerto, cabeza de piedra =======================
function _manchaTx() { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.55, 'rgba(240,246,248,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); }
/** Mar de tormenta de día (gris verdoso, cielo nublado) con oleaje fuerte. Devuelve lo mismo que marNoche: {agua, alto(x,z,t), mover(t)}. */
export function marTormentaDia(sc, { olas = 1.4, color = 0x24555e } = {}) {
  const m = marNoche(sc, { tormenta: false, olas });
  M.cielo(sc, '#7f8d99', '#cfd6d9'); sc.fog = new THREE.FogExp2(0xaab6bc, 0.011);
  m.agua.material.color.setHex(color); m.agua.material.roughness = 0.28; m.agua.material.metalness = 0.25;
  const s = new THREE.DirectionalLight(0xfff0dc, 1.7); s.position.set(30, 50, 25); sc.add(s); sc.add(new THREE.HemisphereLight(0xdfe8ef, 0x2a3a40, 1.1));
  return m;
}
/** Ola gigante tipo Nazaré: pared de agua curva (frente hacia +Z, a lo largo de X) con labio que revienta y avalancha de espuma.
 *  o.poner(z, h, k, t): z = pie de la ola, h = alto en metros, k = 0..1 cuánto ha reventado (espuma), t = segundos. */
export function olaGigante(sc, { ancho = 170, semilla = 5 } = {}) {
  const g = new THREE.Group(); sc.add(g);
  const sh = new THREE.Shape(); sh.moveTo(-4.0, 0); sh.bezierCurveTo(-1.8, 0.12, -0.7, 0.55, -0.18, 0.98);
  sh.bezierCurveTo(0.02, 1.1, 0.38, 1.04, 0.56, 0.86); sh.bezierCurveTo(0.42, 0.8, 0.18, 0.76, 0.14, 0.6);
  sh.bezierCurveTo(0.12, 0.34, 0.32, 0.12, 0.7, 0); sh.lineTo(-4.0, 0);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 1, bevelEnabled: false, curveSegments: 40, steps: 1 }); geo.translate(0, 0, -0.5);
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3), c1 = new THREE.Color(0x0b3540), c2 = new THREE.Color(0x3c9aa2), bl = new THREE.Color(0xe8f2f2), tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) { const y = pos.getY(i), x = pos.getX(i); tmp.copy(c1).lerp(c2, Math.min(1, y * 1.1)); if (y > 0.84 && x > -0.3) tmp.lerp(bl, Math.min(1, (y - 0.84) * 7)); if (y < 0.08 && x > 0.3) tmp.lerp(bl, 0.6); col.set([tmp.r, tmp.g, tmp.b], i * 3); }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const pared = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.22, metalness: 0.2, side: THREE.DoubleSide })); pared.rotation.y = -Math.PI / 2; g.add(pared);
  const tx = _manchaTx(), az = _azar(semilla), esp = [];
  for (let i = 0; i < 260; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0 })); sp.userData = { x: (az() - 0.5), f: az(), r: az(), tipo: i < 120 ? 'cae' : i < 220 ? 'base' : 'spray' }; g.add(sp); esp.push(sp); }
  return { g, pared, poner(z, h, k = 0, t = 0) {
    pared.scale.set(h, h, ancho); pared.position.set(0, 0, z);
    esp.forEach(sp => { const u = sp.userData, x = u.x * ancho * 0.92; let y, zz, s, o;
      if (u.tipo === 'cae') { const f = (u.f + t * 0.55) % 1; zz = z + h * (0.5 + 0.55 * f); y = h * 0.86 * Math.pow(1 - f, 1.6); s = 2 + h * 0.22 * (0.4 + u.r) * (0.5 + f); o = 0.9 * k; }
      else if (u.tipo === 'base') { const f = (u.f + t * 0.3) % 1; zz = z + h * (0.4 + 1.3 * k * (0.3 + 0.7 * u.r)) + f * 2; y = h * 0.16 * u.r * (0.5 + k) + 0.5; s = 3 + h * 0.35 * (0.5 + u.r) * (0.4 + k); o = 0.25 + 0.7 * k; }
      else { const f = (u.f + t * 0.8) % 1; zz = z - h * 0.1 - f * h * 0.6; y = h * (1.02 + 0.25 * f); s = 2 + h * 0.12 * f; o = 0.35 * (1 - f); }
      sp.position.set(x, y, zz); sp.scale.setScalar(s); sp.material.opacity = o; }); } };
}
/** Moto acuática de rescate (jet ski) con trineo amarillo atrás. Frente hacia +X, largo ~3,4 m. Sube a la gente con j.g.add(p) (asiento en y≈0.62).
 *  j.estela(t, vel): espuma detrás según la velocidad (0..1). */
export function motoAcuatica(sc, { color = 0xd8202a } = {}) {
  const g = new THREE.Group(), cb = M.mat(color, { roughness: 0.3, metalness: 0.25 }), bl = M.mat(0xf4f4f2, { roughness: 0.35 }), ne = M.mat(0x141414, { roughness: 0.6 });
  const add = (geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
  add(new THREE.BoxGeometry(2.3, 0.42, 1.12), bl, -0.25, 0.24, 0);
  const proa = add(new THREE.CylinderGeometry(0.02, 0.62, 1.2, 4, 1), bl, 1.48, 0.26, 0, 0, Math.PI / 4, -Math.PI / 2); proa.scale.set(1, 1, 0.78);
  add(new THREE.BoxGeometry(1.5, 0.26, 0.98), cb, 0.35, 0.56, 0); add(new THREE.BoxGeometry(1.15, 0.2, 0.46), ne, -0.6, 0.62, 0);
  add(new THREE.CylinderGeometry(0.05, 0.05, 0.45, 8), ne, 0.42, 0.85, 0, 0, 0, -0.5); add(new THREE.CylinderGeometry(0.028, 0.028, 0.8, 8), ne, 0.32, 1.05, 0, Math.PI / 2);
  const tri = add(new THREE.BoxGeometry(1.5, 0.12, 1.25), M.mat(0xf2c414, { roughness: 0.5 }), -2.25, 0.14, 0); for (const z of [0.55, -0.55]) add(new THREE.BoxGeometry(1.4, 0.06, 0.06), ne, -2.25, 0.25, z);
  sc.add(g);
  const tx = _manchaTx(), est = []; for (let i = 0; i < 40; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0 })); sp.userData = { f: Math.random(), r: Math.random() - 0.5 }; sc.add(sp); est.push(sp); }
  return { g, trineo: tri, estela(t, vel = 1) { const dir = new THREE.Vector3(-1, 0, 0).applyQuaternion(g.quaternion), lat = new THREE.Vector3(0, 0, 1).applyQuaternion(g.quaternion);
    est.forEach(sp => { const u = sp.userData, f = (u.f + t * 1.4) % 1; sp.position.copy(g.position).addScaledVector(dir, 2.6 + f * 9 * vel).addScaledVector(lat, u.r * (0.6 + f * 3)); sp.position.y = g.position.y + 0.3 + f * 0.4;
      sp.scale.setScalar(0.8 + f * 2.5); sp.material.opacity = vel * 0.75 * (1 - f); }); } };
}
/** Persona con traje de neopreno negro (surfista / piloto de moto acuática). Usa uniformar con color casi negro. */
export async function surfista(sc, quien, anim, x = 0, z = 0, giro = 0, color = [26, 28, 32]) {
  const p = await persona(sc, quien, anim, x, z, giro); uniformar(p, { color, claro: 0.9 }); return p;
}
/** Tabla de surf larga (de arrastre, con correas). Largo en X. */
export function tablaSurf(sc, color = 0xf4f0e6) {
  const t = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 1.6, 6, 16), M.mat(color, { roughness: 0.35 })); t.rotation.z = Math.PI / 2; t.scale.set(1, 1, 0.22);
  const g = new THREE.Group(); g.add(t); const f = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.02, 0.06), M.mat(0xd8202a)); f.position.y = 0.055; g.add(f); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); sc.add(g); return g;
}
/** Promontorio de Nazaré: acantilado de roca con el fuerte (muros ocres) y el faro rojo encima. Borde del acantilado hacia +Z en z=0, meseta en y=alto. */
export function promontorioFaro(sc, { alto = 30 } = {}) {
  const roca = M.matTex(M.TEX.roca(), [6, 4], 0x9a8c78), muro = M.matTex(M.TEX.concreto(), [4, 2], 0xd8c49a), rojo = M.mat(0xc8281e, { roughness: 0.5 });
  M.caja(sc, 80, alto, 40, 0, alto / 2, -20, roca);
  const az = _azar(4); for (let i = 0; i < 26; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(2 + az() * 4, 0), roca); r.position.set((az() - 0.5) * 70, az() * alto * 0.6, 1 + az() * 3); r.castShadow = true; r.receiveShadow = true; sc.add(r); }
  M.caja(sc, 22, 4, 14, 2, alto + 2, -9, muro); M.caja(sc, 23, 0.6, 15, 2, alto + 4.2, -9, M.mat(0xbfae88));
  const torre = new THREE.Mesh(new THREE.BoxGeometry(3.2, 6, 3.2), rojo); torre.position.set(6, alto + 7, -6); torre.castShadow = true; sc.add(torre);
  M.caja(sc, 4, 0.4, 4, 6, alto + 10.2, -6, M.mat(0x333333)); const lin = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 1.6, 16), M.mat(0xe8f0f0, { emissive: 0xfff4c0, emissiveIntensity: 0.6 })); lin.position.set(6, alto + 11.2, -6); sc.add(lin);
  const cup = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1, 16), rojo); cup.position.set(6, alto + 12.5, -6); sc.add(cup);
  return { alto };
}
/** Pozo funerario egipcio en corte: boca en la arena (y=0) y tiro vertical de `hondo` m hasta un pasillo inclinado y una cámara (centro en (0,-hondo,-6)).
 *  Devuelve {hondo, camara:{x,y,z}, puerta (bloques de la cámara sellada en z=-10), abrir(k)}. Ilumina tú con linternas/antorchas. */
export function pozoEgipcio(sc, { hondo = 11, semilla = 6, corte = false, luz = 1 } = {}) {
  const pie = M.matTex(M.TEX.roca(), [3, 6], 0xb89a70), pis = M.matTex(M.TEX.arena(), [4, 4], 0xc2a67a), lad = M.matTex(M.TEX.concreto(), [2, 2], 0xc8b08a);
  sc.add(new THREE.HemisphereLight(0xffe6c0, 0x2a1a0c, 0.25));
  // paredes del tiro (2,4 x 2,4)
  // (corte = true quita las paredes del lado +X para ver el pozo, el pasillo y la cámara como maqueta)
  M.caja(sc, 2.8, hondo - 2.4, 0.4, 0, -(hondo - 2.4) / 2, -1.4, pie);
  for (const [w, d, x, z] of [[2.8, 0.4, 0, 1.4], [0.4, 2.8, -1.4, 0]].concat(corte ? [] : [[0.4, 2.8, 1.4, 0]])) M.caja(sc, w, hondo, d, x, -hondo / 2, z, pie);
  if (corte) { const tierra = M.matTex(M.TEX.arena(), [3, 3], 0x9a7a52); M.caja(sc, 0.4, 0.6, 30, 1.6, 0.1, -10, tierra); }
  M.caja(sc, 30, 0.4, 30, 0, 0.2, -16, pis); M.caja(sc, 30, 0.4, 13.6, 0, 0.2, 8.2, pis); M.caja(sc, 13.6, 0.4, 2.4, -8.2, 0.2, 0, pis); M.caja(sc, 13.6, 0.4, 2.4, 8.2, 0.2, 0, pis);
  // escalera de cuerda / madera
  for (let i = 0; i < hondo / 0.45; i++) M.caja(sc, 0.7, 0.05, 0.06, 0, -i * 0.45 - 0.2, -1.12, M.mat(0x6a4a2a));
  for (const x of [-0.35, 0.35]) M.caja(sc, 0.05, hondo, 0.05, x, -hondo / 2, -1.12, M.mat(0x5a3a1a));
  // pasillo inclinado hacia -Z y cámara
  const y0 = -hondo; M.caja(sc, 2.6, 0.3, 6, 0, y0 - 0.15, -4, lad); M.caja(sc, 2.6, 0.3, 6, 0, y0 + 2.2, -4, pie); for (const x of corte ? [-1.3] : [-1.3, 1.3]) M.caja(sc, 0.3, 2.4, 6, x, y0 + 1.05, -4, pie);
  M.caja(sc, 7, 0.3, 7, 0, y0 - 0.15, -8.5, lad); M.caja(sc, 7, 0.3, 7, 0, y0 + 3.2, -8.5, pie); for (const x of corte ? [-3.5] : [-3.5, 3.5]) M.caja(sc, 0.3, 3.4, 7, x, y0 + 1.5, -8.5, pie);
  if (luz) for (const [x, z] of [[-2.4, -6.2], [2.2, -10.8], [0, -3]]) { const l = new THREE.PointLight(0xffd9a8, 18 * luz, 9, 1.3); l.position.set(x, y0 + 2.5, z); sc.add(l); const b = brilloSprite('#ffcf90', 0.5, 0.9); b.position.copy(l.position); sc.add(b); }
  // pared del fondo con el hueco de la puerta sellada (x -1..1, alto 2,6)
  M.caja(sc, 2.5, 3.4, 0.3, -2.25, y0 + 1.5, -12, pie); M.caja(sc, 2.5, 3.4, 0.3, 2.25, y0 + 1.5, -12, pie); M.caja(sc, 2.0, 0.8, 0.3, 0, y0 + 3.0, -12, pie);
  if (corte) { const tierra = M.matTex(M.TEX.roca(), [6, 4], 0x6a5038); M.caja(sc, 2, hondo + 4, 40, -4.6, -(hondo + 4) / 2 + 0.2, -8, tierra); M.caja(sc, 12, 1, 40, 0, y0 - 0.8, -8, tierra); }
  const az = _azar(semilla); for (let i = 0; i < 40; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12 + az() * 0.3, 0), lad); r.position.set((az() - 0.5) * 6, y0 + az() * 0.25, -6 - az() * 5.5); r.castShadow = true; sc.add(r); }
  // puerta sellada (bloques) en la pared del fondo izquierdo
  const bloques = []; for (let f = 0; f < 4; f++) for (let c = 0; c < 3; c++) { const b = M.caja(sc, 0.62, 0.55, 0.4, -0.65 + c * 0.65, y0 + 0.3 + f * 0.57, -11.7, M.matTex(M.TEX.concreto(), [1, 1], 0xb49870)); b.userData.p = b.position.clone(); bloques.push(b); }
  return { hondo, camara: { x: 0, y: y0, z: -8.5 }, bloques, abrir(k) { bloques.forEach((b, i) => { const kk = Math.max(0, Math.min(1, k * 3 - (i % 3) * 0.3 - Math.floor(i / 3) * 0.15)); b.position.set(b.userData.p.x, b.userData.p.y - kk * 0.2 * (1 + i % 2), b.userData.p.z + kk * 0.9); b.visible = kk < 0.98; }); } };
}
/** Sarcófago egipcio de granito rosado (tapa con jeroglíficos y cartucho). Largo en X (~2,6 m). Devuelve el grupo. */
export function sarcofagoGranito(sc, x = 0, y = 0, z = 0, { color = 0xb87a6e, giro = 0 } = {}) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const gx = c.getContext('2d'); gx.fillStyle = '#b07468'; gx.fillRect(0, 0, 512, 256);
  const az = _azar(9); for (let i = 0; i < 2500; i++) { gx.fillStyle = az() > 0.5 ? 'rgba(40,30,30,0.5)' : 'rgba(240,210,200,0.5)'; gx.fillRect(az() * 512, az() * 256, 2, 2); }
  gx.strokeStyle = 'rgba(50,30,25,0.75)'; gx.lineWidth = 3; for (let col = 0; col < 5; col++) { const x0 = 70 + col * 85; gx.strokeRect(x0, 30, 60, 196); for (let k = 0; k < 6; k++) { gx.beginPath(); const yy = 45 + k * 30; if (k % 3 === 0) gx.arc(x0 + 30, yy + 8, 9, 0, 6.28); else if (k % 3 === 1) { gx.moveTo(x0 + 12, yy + 14); gx.lineTo(x0 + 30, yy); gx.lineTo(x0 + 48, yy + 14); } else { gx.moveTo(x0 + 14, yy + 6); gx.lineTo(x0 + 46, yy + 6); gx.moveTo(x0 + 30, yy); gx.lineTo(x0 + 30, yy + 16); } gx.stroke(); } }
  gx.beginPath(); gx.ellipse(40, 128, 22, 80, 0, 0, 6.28); gx.stroke();
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ map: tx, color: 0xffffff, roughness: 0.5, metalness: 0.05 }), m2 = M.mat(color, { roughness: 0.55 });
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = giro; sc.add(g);
  const caja = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.0, 1.15), m2); caja.position.y = 0.5; g.add(caja);
  const tapa = new THREE.Mesh(new THREE.BoxGeometry(2.66, 0.22, 1.2), [m2, m2, m, m2, m2, m2]); tapa.position.y = 1.11; g.add(tapa);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g;
}
/** Vasijas de alabastro y amuletos azules (turquesa/fayenza) alrededor de (x,y,z). */
export function ajuarEgipcio(sc, x = 0, y = 0, z = 0) {
  const al = M.mat(0xece2cc, { roughness: 0.35 }), tu = M.mat(0x2fb0a8, { roughness: 0.3, emissive: 0x0a3030, emissiveIntensity: 0.4 }), az = _azar(3);
  for (let i = 0; i < 6; i++) { const v = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [0.12, 0.02], [0.16, 0.15], [0.1, 0.32], [0.07, 0.36], [0.09, 0.4]].map(p => new THREE.Vector2(p[0], p[1])), 18), al); v.position.set(x + (az() - 0.5) * 2, y, z + (az() - 0.5) * 1.2); v.scale.setScalar(0.8 + az() * 0.8); v.castShadow = true; sc.add(v); }
  for (let i = 0; i < 12; i++) { const a = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), tu); a.scale.set(1, 1.4, 0.6); a.position.set(x + (az() - 0.5) * 1.6, y + 0.03, z + (az() - 0.5) * 1.0); sc.add(a); }
}
/** Pirámide escalonada (tipo Djoser) para el fondo del desierto. */
export function piramideEscalonada(sc, x = 0, z = -120, { escala = 1 } = {}) {
  const m = M.matTex(M.TEX.arena(), [3, 1], 0xc8ab7c); for (let i = 0; i < 6; i++) { const w = (60 - i * 8.5) * escala, h = 9 * escala; M.caja(sc, w * 1.2, h, w, x, h / 2 + i * h, z, m); }
}
/** Escáner de rayos X de aeropuerto: banda, túnel gris y monitor con la imagen de la maleta (canvas). Banda a lo largo de X (entra por -X), monitor a la derecha en (1.6, 1.3, 1.0) mirando a -X+Z.
 *  e.monitor(k, objeto): k 0..1 cuánto se ve la imagen; objeto = true dibuja la silueta de la cabeza de piedra. Devuelve también {banda: y de la banda}. */
export function escanerAeropuerto(sc) {
  sc.background = new THREE.Color(0x1a1d22); sc.add(new THREE.HemisphereLight(0xe8eef8, 0x202428, 0.9));
  M.caja(sc, 30, 0.1, 20, 0, -0.05, 0, M.mat(0x9aa0a6, { roughness: 0.4 })); M.caja(sc, 30, 5, 0.2, 0, 2.5, -4, M.mat(0xc8ccd0));
  const gris = M.mat(0xb8bcc0, { roughness: 0.4, metalness: 0.3 }), neg = M.mat(0x1e2024, { roughness: 0.5 });
  M.caja(sc, 7, 0.08, 0.9, 0, 0.82, 0, neg); M.caja(sc, 7, 0.75, 0.95, 0, 0.4, 0, gris);
  M.caja(sc, 1.8, 1.7, 1.3, 0, 1.6, 0, gris); M.caja(sc, 1.82, 0.9, 1.0, 0, 1.3, 0, M.mat(0x050505));
  for (let i = 0; i < 8; i++) M.caja(sc, 0.08, 0.6, 0.9, -0.95, 1.2, -0.45 + i * 0.13 * 0 + 0, M.mat(0x2a2a2a, { transparent: true, opacity: 0.7 }));
  M.caja(sc, 0.6, 0.05, 0.4, 0, 2.48, 0.35, M.emis ? M.mat(0xff8800) : emis(0xff8800, 1.2));
  const c = document.createElement('canvas'); c.width = 512; c.height = 320; const gx = c.getContext('2d'); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  const mon = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.56), new THREE.MeshBasicMaterial({ map: tx })); mon.position.set(1.7, 1.35, 0.95); mon.rotation.y = -0.6; sc.add(mon);
  M.caja(sc, 0.98, 0.64, 0.05, 1.7 + Math.sin(0.6) * 0.03, 1.35, 0.95 - Math.cos(0.6) * 0.03, neg).rotation.y = -0.6; M.caja(sc, 0.8, 1.0, 0.6, 1.8, 0.5, 1.1, gris);
  const l = new THREE.PointLight(0x9fd8ff, 1.6, 3, 1.5); l.position.set(1.4, 1.5, 1.3); sc.add(l);
  const dibujar = (k, obj) => { gx.fillStyle = '#0a0f1a'; gx.fillRect(0, 0, 512, 320); gx.globalAlpha = k;
    gx.fillStyle = '#2a6fd8'; gx.fillRect(60, 60, 390, 200); gx.fillStyle = '#5aa0ff'; gx.fillRect(80, 80, 350, 160);
    gx.fillStyle = '#e8a040'; for (let i = 0; i < 6; i++) { gx.beginPath(); gx.ellipse(130 + i * 50, 120 + (i % 2) * 60, 40, 22, i, 0, 6.28); gx.fill(); }
    gx.fillStyle = '#26ff9a'; gx.fillRect(370, 90, 40, 18);
    if (obj) { gx.fillStyle = '#16207a'; gx.beginPath(); [[262, 130], [282, 112], [318, 110], [340, 128], [346, 170], [334, 205], [300, 216], [268, 204], [256, 170]].forEach(([x, y], i) => i ? gx.lineTo(x, y) : gx.moveTo(x, y)); gx.closePath(); gx.fill();
      gx.fillStyle = 'rgba(5,8,40,0.8)'; gx.beginPath(); gx.ellipse(300, 160, 30, 34, 0.3, 0, 6.28); gx.fill(); gx.fillStyle = 'rgba(60,80,200,0.6)'; gx.beginPath(); gx.ellipse(288, 135, 10, 6, 0.2, 0, 6.28); gx.fill();
      gx.strokeStyle = '#ff3030'; gx.lineWidth = 4; gx.strokeRect(245, 105, 110, 120); }
    gx.globalAlpha = 1; gx.fillStyle = '#ffffff'; gx.font = 'bold 20px sans-serif'; gx.fillText('X-RAY  L2', 14, 28); tx.needsUpdate = true; };
  dibujar(0, false);
  return { banda: 0.86, monitor: dibujar, pantalla: mon };
}
/** Maleta (con tapa que se abre: m.abrir(k)). Largo en X. Dentro hay ropa; pon objetos con m.dentro.add(...). */
export function maleta(sc, color = 0x1f2a3a) {
  const g = new THREE.Group(), m = M.mat(color, { roughness: 0.45 }), r = M.mat(0x8a8e94, { roughness: 0.8 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.13, 0.5), m); base.position.y = 0.065; g.add(base);
  const ropa = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.44), M.mat(0x6a5a4a, { roughness: 1 })); ropa.position.y = 0.12; g.add(ropa);
  const piv = new THREE.Group(); piv.position.set(0, 0.13, -0.25); g.add(piv); const tapa = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.12, 0.5), m); tapa.position.set(0, 0.06, 0.25); piv.add(tapa);
  const asa = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 12, Math.PI), r); asa.position.set(0, 0.07, 0.27); asa.rotation.x = -Math.PI / 2; g.add(asa);
  const dentro = new THREE.Group(); dentro.position.y = 0.15; g.add(dentro);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); sc.add(g);
  return { g, dentro, abrir(k) { piv.rotation.x = -k * 1.9; } };
}
/** Cabeza de piedra antigua (demonio genérico mesopotámico): cara ancha, ojos saltones, cejas, boca abierta con dientes, orejas. Alto ~0.11 * escala m.
 *  Es una figura GENÉRICA (no copia ninguna película). */
export function cabezaPiedra(sc, escala = 1, color = 0x6a604f) {
  const p = M.matTex(M.TEX.roca(), [0.6, 0.6], color, { roughness: 1 }), o = M.mat(0x1c1812, { roughness: 1 }), g = new THREE.Group();
  const cr = new THREE.Mesh(new THREE.SphereGeometry(0.05, 22, 18), p); cr.scale.set(1.05, 1.1, 0.95); cr.position.y = 0.055; g.add(cr);
  const hoc = new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 12), p); hoc.scale.set(1.25, 0.8, 0.9); hoc.position.set(0, 0.035, 0.03); g.add(hoc);
  for (const s of [-1, 1]) { const oj = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 10), p); oj.position.set(s * 0.019, 0.07, 0.045); g.add(oj); const pu = new THREE.Mesh(new THREE.SphereGeometry(0.005, 8, 6), o); pu.position.set(s * 0.019, 0.07, 0.056); g.add(pu);
    const ce = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.007, 0.012), p); ce.position.set(s * 0.02, 0.085, 0.045); ce.rotation.z = s * 0.35; g.add(ce);
    const or = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.03, 8), p); or.position.set(s * 0.05, 0.095, 0); or.rotation.z = -s * 0.5; g.add(or);
    for (let k = 0; k < 3; k++) { const ar = new THREE.Mesh(new THREE.TorusGeometry(0.018 + k * 0.006, 0.003, 6, 12, Math.PI), p); ar.position.set(s * 0.036, 0.07 - k * 0.008, 0.03); ar.rotation.y = s * 1.2; g.add(ar); } }
  const boca = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.016, 0.02), o); boca.position.set(0, 0.03, 0.06); g.add(boca);
  for (let i = 0; i < 6; i++) { const d = new THREE.Mesh(new THREE.ConeGeometry(0.003, 0.008, 5), p); d.position.set(-0.015 + i * 0.006, 0.036, 0.066); d.rotation.x = Math.PI; g.add(d); }
  const cu = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.02, 14), p); cu.position.y = 0.0; g.add(cu);
  g.scale.setScalar(escala); g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); sc.add(g); return g;
}
/** Cabina de pasajeros de un avión de pasillo único (tipo A320), de día: pasillo a lo largo de Z (x=0), filas 3+3 cada 0,8 m
 *  de z=+6 a z=-10 (frente del avión hacia -Z), compartimentos de equipaje arriba a ambos lados (abiertos con c.abrir(fila, lado)),
 *  ventanillas con luz. Asientos: c.asiento(fila, col) → [x, z] (col 0..5, 2 y 3 junto al pasillo); los pasajeros se sientan mirando a -Z
 *  (giro 180). Humo y fuego en un compartimento: c.humo(t, k, fila, lado) (k = 0..1 fuerza), c.fuego(t, k). */
export function cabinaPasajeros(sc, { filas = 20, semilla = 4 } = {}) {
  sc.background = new THREE.Color(0x9aa4ae);
  sc.add(new THREE.HemisphereLight(0xf4f2ee, 0x5a5650, 0.4));
  { const d = new THREE.DirectionalLight(0xfff2e0, 0.6); d.position.set(3, 6, 2); sc.add(d); }
  const techoL = new THREE.PointLight(0xfff4e4, 0, 0); sc.add(techoL);
  const az = _azar(semilla), z0 = 6, paso = 0.82, ancho = 3.6;
  const piso = M.mat(0x4a4e5a, { roughness: 0.95 }), pared = M.mat(0xd6d6d0, { roughness: 0.7 }), tela = M.mat(0x1f3f7a, { roughness: 0.9 }), tela2 = M.mat(0x2a2e36, { roughness: 0.9 });
  M.caja(sc, ancho + 0.4, 0.1, filas * paso + 6, 0, -0.05, z0 - filas * paso / 2, piso);
  const alfombra = M.caja(sc, 0.5, 0.012, filas * paso + 6, 0, 0.006, z0 - filas * paso / 2, M.mat(0x6a2a2a, { roughness: 1 }), false);
  const L = filas * paso + 6, zc = z0 - filas * paso / 2;
  for (const s of [-1, 1]) {   // paredes curvas con ventanillas
    const w = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, L, 24, 1, true, s > 0 ? 0.15 : Math.PI + 0.15, Math.PI - 0.3), M.mat(0xb8b8b2, { side: THREE.BackSide, roughness: 0.9 }));
    w.rotation.x = Math.PI / 2; w.position.set(0, 1.25, zc); w.receiveShadow = true; sc.add(w);
  }
  M.caja(sc, ancho, 0.05, L, 0, 2.38, zc, pared, false);
  const luzTira = M.caja(sc, 0.25, 0.02, L, 0, 2.35, zc, emis(0xfff6e8, 0.7), false);
  const vent = [];
  for (let i = 0; i < filas; i++) for (const s of [-1, 1]) { const z = z0 - i * paso; const v = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.34), emis(0xcfe6ff, 1.6)); v.position.set(s * 1.86, 1.25, z - 0.1); v.rotation.y = -s * Math.PI / 2; sc.add(v); vent.push(v); }
  const bins = [];
  for (let i = 0; i < filas; i += 2) for (const s of [-1, 1]) { const z = z0 - i * paso - paso / 2;
    const b = M.caja(sc, 0.9, 0.5, paso * 2 - 0.04, s * 1.28, 2.02, z, M.mat(0xc4c6c8, { roughness: 0.6 })); M.caja(sc, 0.06, 0.03, paso * 2 - 0.04, s * 0.84, 1.78, z, M.mat(0x2a2c30), false); M.caja(sc, 0.05, 0.5, 0.02, s * 0.83, 2.02, z + paso - 0.03, M.mat(0x3a3c40), false); const tapa = new THREE.Group(); tapa.position.set(s * 0.83, 2.27, z); sc.add(tapa);
    const tp = M.caja(tapa, 0.04, 0.5, paso * 2 - 0.06, 0, -0.25, 0, M.mat(0xf8f8f4, { roughness: 0.5 })); bins.push({ b, tapa, z, s, fila: i }); }
  const asientos = [];
  const xs = [-1.4, -0.95, -0.5, 0.5, 0.95, 1.4];
  for (let i = 0; i < filas; i++) { const z = z0 - i * paso; for (let c = 0; c < 6; c++) { const x = xs[c];
    M.caja(sc, 0.44, 0.12, 0.45, x, 0.45, z, tela2); const r = M.caja(sc, 0.44, 0.75, 0.1, x, 0.86, z + 0.24, az() < 0.5 ? tela : tela); r.rotation.x = -0.12;
    M.caja(sc, 0.4, 0.16, 0.11, x, 1.3, z + 0.27, M.mat(0xbfc4c8)); } }
  // humo y fuego
  const humos = []; for (let i = 0; i < 70; i++) { const h = brilloSprite(i % 3 ? '#6a6a6e' : '#3a3a3e', 0.6, 0.0); h.material.blending = THREE.NormalBlending; h.userData = { f: az(), a: az() * 6.28, v: 0.6 + az() * 0.8 }; sc.add(h); humos.push(h); }
  const fuegos = []; for (let i = 0; i < 18; i++) { const f = brilloSprite(i < 5 ? '#fff0c0' : i < 11 ? '#ff9a30' : '#ff4a10', 0.25, 0); f.userData = { f: az(), x: (az() - 0.5) * 0.5 }; sc.add(f); fuegos.push(f); }
  const luzF = new THREE.PointLight(0xff8a30, 0, 6, 1.6); sc.add(luzF);
  let foco = [0, 2.0, 0];
  const res = { bins, asientos, z0, paso,
    asiento(fila, col) { return [xs[col], z0 - fila * paso]; },
    abrir(fila, lado, k = 1) { const b = bins.find(o => o.fila === fila - (fila % 2) && o.s === lado); if (b) b.tapa.rotation.z = -lado * k * 1.2; return b; },
    humo(t, k, fila, lado) { const b = bins.find(o => o.fila === fila - (fila % 2) && o.s === lado) || bins[0]; foco = [b.s * 0.85, 1.85, b.z];
      humos.forEach(h => { const u = h.userData, q = (u.f + t * 0.25 * u.v) % 1; h.visible = k > 0.01;
        const r = q * 1.4 * (0.5 + k); h.position.set(foco[0] - b.s * q * 0.8 + Math.cos(u.a) * 0.12, foco[1] + 0.1 + Math.min(0.35, q * 1.0), foco[2] + Math.sin(u.a) * r);
        h.scale.setScalar(0.25 + q * 1.1 * (0.4 + k)); h.material.opacity = 0.38 * k * (1 - q * 0.8); }); },
    fuego(t, k) { fuegos.forEach((f, i) => { const u = f.userData, q = (u.f + t * 1.6) % 1; f.visible = k > 0.01;
        f.position.set(foco[0] - 0.05 * Math.sign(foco[0]) + u.x * 0.5, foco[1] - 0.12 + q * 0.4, foco[2] + u.x * 1.2); f.scale.setScalar((0.5 - q * 0.28) * (0.5 + k) * (0.9 + 0.2 * Math.sin(t * 30 + i))); f.material.opacity = k * (1 - q); });
      luzF.position.set(foco[0] * 0.8, foco[1] - 0.2, foco[2]); luzF.intensity = k * (30 + 10 * Math.sin(t * 37)); } };
  return res;
}
/** Starbase (Texas) al atardecer: torre de lanzamiento de celosía (~145 m) con los dos brazos "palillos" (s.brazos(k): 0 abiertos, 1 cerrados,
 *  s.altura(y) sube/baja el carro), plataforma, playa y mar al fondo. Torre en (0,0,0); los brazos apuntan hacia +X. Escala en metros. */
export function starbase(sc, { hora = 'atardecer' } = {}) {
  M.cielo(sc, hora === 'dia' ? '#7aa8d8' : '#3a4a78', hora === 'dia' ? '#e8eef4' : '#f2a868');
  sc.fog = new THREE.Fog(hora === 'dia' ? 0xdfe6ee : 0xd89a70, 300, 2200);
  sc.add(new THREE.HemisphereLight(0xffe2c4, 0x5a4a3a, 0.9));
  const sol = new THREE.DirectionalLight(hora === 'dia' ? 0xffffff : 0xffc890, 2.4); sol.position.set(-300, 140, 200); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -150, right: 150, top: 200, bottom: -50, near: 10, far: 900 }); sc.add(sol);
  const arena = M.matTex(M.TEX.arena(), [60, 60], 0xc8b494); const suelo = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), arena); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; sc.add(suelo);
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(6000, 3000), new THREE.MeshStandardMaterial({ color: 0x3a6a80, roughness: 0.25, metalness: 0.4 })); mar.rotation.x = -Math.PI / 2; mar.position.set(0, 0.3, -1900); sc.add(mar);
  const gris = M.mat(0x4a4c50, { metalness: 0.6, roughness: 0.5 }), oscuro = M.mat(0x2a2c30, { metalness: 0.6, roughness: 0.5 });
  const torre = new THREE.Group(); sc.add(torre); const A = 12, Ht = 145;
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) M.caja(torre, 1.4, Ht, 1.4, x * A / 2, Ht / 2, z * A / 2, gris);
  for (let y = 6; y < Ht; y += 9) { for (const [w, d, x, z] of [[A, 0.8, 0, -A / 2], [A, 0.8, 0, A / 2], [0.8, A, -A / 2, 0], [0.8, A, A / 2, 0]]) M.caja(torre, w, 0.8, d, x, y, z, gris, false);
    for (const s of [-1, 1]) { const d1 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 12.7, 0.5), oscuro); d1.position.set(s * A / 2, y + 4.5, 0); d1.rotation.x = 0.75 * (Math.round(y / 9) % 2 ? 1 : -1); torre.add(d1);
      const d2 = d1.clone(); d2.position.set(0, y + 4.5, s * A / 2); d2.rotation.set(0, 0, 0.75 * (Math.round(y / 9) % 2 ? 1 : -1)); torre.add(d2); } }
  M.caja(torre, 16, 4, 16, 0, Ht + 2, 0, gris); const rayo = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.6, 18, 8), gris); rayo.position.y = Ht + 13; torre.add(rayo);
  const luzRoja = new THREE.Mesh(new THREE.SphereGeometry(0.8, 10, 8), emis(0xff2020, 3)); luzRoja.position.y = Ht + 22; torre.add(luzRoja);
  // carro y palillos
  const carro = new THREE.Group(); carro.position.set(A / 2 + 2, 100, 0); torre.add(carro); M.caja(carro, 5, 9, 15, 0, 0, 0, oscuro);
  const brazos = [];
  for (const s of [-1, 1]) { const piv = new THREE.Group(); piv.position.set(0, 0, s * 6.5); carro.add(piv);
    const b = M.caja(piv, 34, 4.5, 2.6, 17, 0, 0, M.mat(0x6a6c70, { metalness: 0.6, roughness: 0.45 }));
    for (let i = 0; i < 6; i++) M.caja(piv, 0.4, 3.6, 2.7, 4 + i * 5.2, 0, 0, oscuro, false);
    M.caja(piv, 6, 1.2, 3.2, 28, 2.8, -s * 0.6, M.mat(0xe8e8e2), false); brazos.push({ piv, s }); }
  // plataforma de lanzamiento (OLM) al lado
  const olm = new THREE.Group(); olm.position.set(A / 2 + 22, 0, 0); sc.add(olm);
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) M.caja(olm, 3, 20, 3, x * 9, 10, z * 9, M.mat(0x8a8c88, { roughness: 0.7 }));
  const anillo = new THREE.Mesh(new THREE.TorusGeometry(8, 1.6, 10, 32), M.mat(0x6a6c6e, { metalness: 0.5 })); anillo.rotation.x = Math.PI / 2; anillo.position.y = 21; olm.add(anillo);
  // tanques al fondo
  for (let i = 0; i < 8; i++) { const t = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 30, 18), M.mat(0xd8d8d2, { metalness: 0.5, roughness: 0.4 })); t.position.set(-80 + i * 12, 15, -90); t.castShadow = true; sc.add(t); }
  return { torre, carro, olm, sol, xBrazos: A / 2 + 2, ladoOLM: A / 2 + 22,
    brazos(k) { brazos.forEach(({ piv, s }) => { piv.rotation.y = s * (1 - k) * 0.55; }); },
    altura(y) { carro.position.y = y; }, mover(t) { luzRoja.visible = (t % 1.2) < 0.6; } };
}
/** Etapa de Starship de acero inoxidable. tipo 'booster' (Super Heavy, 71 m, rejillas arriba) o 'nave' (52 m, punta, aletas y escudo negro).
 *  Base en y=0 del grupo, eje vertical; r.motor(on, t, fuerza) enciende las llamas abajo; r.plasma(k) brillo de reentrada (solo nave). */
export function etapaStarship(sc, tipo = 'booster') {
  const g = new THREE.Group(); sc.add(g); const R = 4.5, L = tipo === 'booster' ? 71 : 50;
  const acero = new THREE.MeshStandardMaterial({ color: 0xd4d7dc, metalness: 0.55, roughness: 0.32 }), negro = M.mat(0x141416, { roughness: 0.6 });
  const cu = new THREE.Mesh(new THREE.CylinderGeometry(R, R, L, 40), acero); cu.position.y = L / 2; cu.castShadow = true; g.add(cu);
  for (let y = 4; y < L; y += 6) { const an = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.03, R + 0.03, 0.12, 40), M.mat(0x9a9ea4, { metalness: 0.9, roughness: 0.4 })); an.position.y = y; g.add(an); }
  if (tipo === 'booster') { for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, f = M.caja(g, 0.5, 4, 6, Math.cos(a) * (R + 2.6), L - 4, Math.sin(a) * (R + 2.6), M.mat(0x3a3a3c, { metalness: 0.7 })); f.rotation.y = -a; }
    M.caja(g, 3, 1.5, 1, R + 0.4, L - 8, 0, negro); M.caja(g, 3, 1.5, 1, -R - 0.4, L - 8, 0, negro); }
  else { const nar = new THREE.Mesh(new THREE.SphereGeometry(R, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), acero); nar.scale.y = 2.6; nar.position.y = L; g.add(nar);
    const esc = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.05, R + 0.05, L, 40, 1, true, Math.PI * 0.5, Math.PI), negro); esc.position.y = L / 2; g.add(esc);
    const escN = new THREE.Mesh(new THREE.SphereGeometry(R + 0.05, 40, 20, Math.PI * 0.5, Math.PI, 0, Math.PI / 2), negro); escN.scale.y = 2.6; escN.position.y = L; g.add(escN);
    for (const [y, w, h] of [[L + 4, 3, 7], [8, 5, 12]]) for (const s of [-1, 1]) M.caja(g, 0.4, h, w, 0, y, s * (R + w / 2), negro); }
  const fu = []; for (let i = 0; i < 16; i++) { const f = brilloSprite(i < 4 ? '#fff4dc' : i < 9 ? '#ffb060' : '#ff6a20', 6 + i * 1.4, 1 - i * 0.05); f.visible = false; g.add(f); fu.push(f); }
  const luz = new THREE.PointLight(0xffa860, 0, 400, 1.2); luz.position.y = -6; g.add(luz);
  const pl = []; if (tipo !== 'booster') for (let i = 0; i < 26; i++) { const p = brilloSprite(i % 2 ? '#ff7a30' : '#ffd0a0', 9 + (i % 5) * 3, 0); p.visible = false; g.add(p); pl.push(p); }
  return { g, L,
    motor(on, t, k = 1) { fu.forEach((f, i) => { f.visible = on; f.position.set(Math.sin(t * 30 + i) * 0.3, -2 - i * 2.4 * k, 0); f.scale.setScalar((6 + i * 1.4) * (0.6 + 0.4 * k) * (0.9 + 0.2 * Math.sin(t * 40 + i))); }); luz.intensity = on ? 3000 * k : 0; },
    plasma(k, t = 0) { pl.forEach((p, i) => { p.visible = k > 0.01; const a = i / pl.length; p.position.set(-R - 1 - Math.sin(t * 20 + i) * 0.8, a * (L + 8), Math.sin(i * 2.1) * R * 0.6); p.material.opacity = k * (0.5 + 0.5 * Math.sin(t * 13 + i)); }); } };
}

// ======================= 28-dic: año viejo (monigote de paja ecuatoriano) y torre con reloj de plaza =======================
/** Monigote de "año viejo" (Ecuador): muñeco de paja con careta pintada y sombrero, sentado en una silla. Frente hacia +Z, en (0,0). */
export function monigote(sc, { camisa = 0x2f5fa8, pantalon = 0x3a3a40 } = {}) {
  const g = new THREE.Group(); sc.add(g);
  const paja = M.mat(0xc9a45a, { roughness: 1 }), cam = M.mat(camisa), pan = M.mat(pantalon);
  const add = (geo, m, x, y, z, rx = 0, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, 0, rz); o.castShadow = true; g.add(o); return o; };
  add(new THREE.BoxGeometry(0.9, 0.08, 0.8), M.mat(0x6a4a2a), 0, 0.5, 0);                        // silla
  for (const [x, z] of [[-0.4, -0.35], [0.4, -0.35], [-0.4, 0.35], [0.4, 0.35]]) add(new THREE.BoxGeometry(0.06, 0.5, 0.06), M.mat(0x5a3a20), x, 0.25, z);
  add(new THREE.BoxGeometry(0.9, 0.9, 0.06), M.mat(0x6a4a2a), 0, 0.95, -0.38);
  add(new THREE.CylinderGeometry(0.3, 0.34, 0.75, 12), cam, 0, 0.95, -0.05);                     // torso
  for (const s of [-1, 1]) { add(new THREE.CylinderGeometry(0.1, 0.1, 0.6, 8), pan, s * 0.16, 0.6, 0.25, Math.PI / 2); add(new THREE.CylinderGeometry(0.1, 0.1, 0.5, 8), pan, s * 0.16, 0.3, 0.55);
    add(new THREE.CylinderGeometry(0.08, 0.08, 0.6, 8), cam, s * 0.38, 0.95, 0.05, 0, s * 0.4); add(new THREE.SphereGeometry(0.09, 8, 6), paja, s * 0.5, 0.7, 0.08); }
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#f0d2a8'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#111'; x.beginPath(); x.ellipse(85, 110, 22, 14, 0, 0, 6.3); x.ellipse(171, 110, 22, 14, 0, 0, 6.3); x.fill();
  x.strokeStyle = '#7a1a1a'; x.lineWidth = 10; x.beginPath(); x.arc(128, 160, 50, 0.2, Math.PI - 0.2); x.stroke(); x.fillStyle = '#d8846a'; x.beginPath(); x.arc(60, 150, 18, 0, 6.3); x.arc(196, 150, 18, 0, 6.3); x.fill();
  x.strokeStyle = '#222'; x.lineWidth = 8; x.beginPath(); x.moveTo(55, 75); x.lineTo(110, 85); x.moveTo(146, 85); x.lineTo(201, 75); x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const cabeza = add(new THREE.SphereGeometry(0.24, 24, 16), [paja], 0, 1.55, -0.02);
  const cara = add(new THREE.CircleGeometry(0.22, 24), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }), 0, 1.56, 0.215);
  add(new THREE.CylinderGeometry(0.42, 0.42, 0.03, 20), paja, 0, 1.74, 0); add(new THREE.CylinderGeometry(0.2, 0.24, 0.18, 16), paja, 0, 1.84, 0);
  for (let i = 0; i < 14; i++) add(new THREE.ConeGeometry(0.025, 0.18, 4), paja, Math.cos(i) * 0.3, 1.25 + (i % 3) * 0.05, Math.sin(i) * 0.15 + 0.15, 0, i);
  cabeza.material = paja; return g;
}

/** Fachada de plaza antigua con torre y reloj (tipo Casa de Correos, Puerta del Sol). Frente hacia +Z en z0. r.agujas(t) mueve el minutero cerca de las 12. */
export function torreReloj(sc, { z0 = -14, noche = true } = {}) {
  const pared = M.matTex(M.TEX.concreto(), [6, 3], 0xc8b49a), oscuro = M.mat(0x2a2420);
  M.caja(sc, 34, 12, 4, 0, 6, z0 - 2, pared);
  for (let p = 0; p < 3; p++) for (let c = 0; c < 11; c++) { const x = -15 + c * 3, y = 2.2 + p * 3.4;
    M.caja(sc, 1.3, 2.2, 0.1, x, y, z0 + 0.02, noche && (c + p) % 3 === 0 ? emis(0xffc070, 0.7) : oscuro, false); }
  M.caja(sc, 6, 8, 3.6, 0, 16, z0 - 2, pared); M.caja(sc, 6.6, 0.5, 4.2, 0, 12.2, z0 - 2, M.mat(0xe8e0d0));
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
  g.fillStyle = '#f4efe2'; g.beginPath(); g.arc(256, 256, 250, 0, 6.3); g.fill(); g.strokeStyle = '#222'; g.lineWidth = 14; g.stroke();
  g.fillStyle = '#222'; g.font = 'bold 54px serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].forEach((n, i) => { const a = i / 12 * 6.283 - Math.PI / 2; g.fillText(n, 256 + Math.cos(a) * 190, 256 + Math.sin(a) * 190); });
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  const cara = new THREE.Mesh(new THREE.CircleGeometry(2.1, 48), new THREE.MeshStandardMaterial({ map: tx, emissive: 0xfff0d0, emissiveIntensity: noche ? 0.35 : 0, emissiveMap: tx })); cara.position.set(0, 16, z0 - 0.15); sc.add(cara);
  const aguja = (largo, ancho) => { const m = new THREE.Mesh(new THREE.BoxGeometry(ancho, largo, 0.05), M.mat(0x111111)); m.geometry.translate(0, largo / 2, 0); m.position.set(0, 16, z0 - 0.08); sc.add(m); return m; };
  const hor = aguja(1.1, 0.14), min = aguja(1.7, 0.09);
  M.caja(sc, 2.2, 2.6, 2.2, 0, 21.3, z0 - 2, M.mat(0x6a6a70)); const bola = new THREE.Mesh(new THREE.SphereGeometry(0.9, 20, 14), emis(0xffd060, noche ? 1.4 : 0.3)); bola.position.set(0, 23.4, z0 - 2); sc.add(bola);
  M.caja(sc, 60, 0.2, 40, 0, -0.1, z0 + 14, M.matTex(M.TEX.concreto(), [15, 10], 0x6a645c));
  return { agujas(t) { min.rotation.z = -(55 + t * 0.9) / 60 * 6.283; hor.rotation.z = -((11 + (55 + t * 0.9) / 60) / 12) * 6.283; }, bola };
}

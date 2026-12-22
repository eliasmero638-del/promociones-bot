// T3 · Poltergeist de Enfield (1977). Una escena por segmento: import { seg } from './t3.js'; export const montar = c => seg(c, N);
import * as C from './casas.js';
import * as K from './kit.js';

const L = { f1: '31 de agosto de 1977', f2: '1 de septiembre de 1977', lu: '284 Green Street · Enfield, Londres' };
const camara = (cam, p, m, fov = 50, s = null) => { cam.fov = fov; cam.position.set(p[0] + (s ? s[0] : 0), p[1] + (s ? s[1] : 0), p[2]); cam.lookAt(...m); };
const mix = (p, t) => p.userData.mixer && p.userData.mixer.setTime(t);
const lerp3 = (a, b, k) => [K.lerp(a[0], b[0], k), K.lerp(a[1], b[1], k), K.lerp(a[2], b[2], k)];

export async function seg(ctx, n) {
  const { THREE, W, H, renderer, cam, texto, dur } = ctx;
  const nueva = () => new THREE.Scene();
  const hud = (o, extra = '') => texto(null, null, C.hud(Object.assign({ lugar: L.lu }, o)) + extra);
  const esperar = async (...ss) => { for (const s of ss) await K.esperar(s); };
  let f;
  // ---------- escenarios que usan varios segmentos
  async function sala(opts = {}) {
    const s = nueva(); const sa = C.salaInglesa(s); return { s, sa };
  }
  async function cuarto() { const s = nueva(); const cu = C.cuartoNinos(s); return { s, cu }; }
  async function casa(lluvia = false) { const s = nueva(); const ca = C.casaInglesa(s, { lluvia }); return { s, ca }; }

  if (n === 0) {            // GANCHO: la silla se mueve sola frente a la policía
    const { s, sa } = await sala(); sa.luz(0.8);
    const pol = await K.persona(s, 'Business_Female_01', 'f_idle_nervous_01.max.fbx', 1.7, 1.7, -140);
    const lc = new THREE.PointLight(0xffd8b0, 3, 3, 1.5); lc.position.set(1.0, 1.9, 1.0); s.add(lc);
    await esperar(s);
    f = t => { const P = C.plano([1.2, 1, 1], t, dur), k = P.k;
      const mov = Math.min(1, Math.max(0, (t - 0.25 * dur) / (0.7 * dur)));
      sa.silla.position.set(K.lerp(0.4, 1.3, K.ease(mov)), 0, K.lerp(0.6, -1.0, K.ease(mov))); sa.silla.rotation.y = mov * 0.2 + Math.sin(t * 40) * 0.01 * (mov < 1 ? 1 : 0);
      mix(pol, 1 + t);
      if (P.i === 0) camara(cam, [K.lerp(0.2, 0.0, k), 0.35, 1.9], [0.7, 0.3, 0.0], 55);
      else if (P.i === 1) camara(cam, [0.6, 1.62, 0.3], [1.7, 1.6, 1.7], 38);
      else camara(cam, [-1.6, 1.9, 2.2], [0.8, 0.4, -0.3], 58);
      hud({ hora: '1:00 AM', fecha: L.f2 }); renderer.render(s, cam); };
  } else if (n === 1) {     // exterior de la casa, 21:30
    const { s, ca } = await casa(); ca.ventana(0, 1); ca.ventana(2, 0.7); ca.ventana(4, 0.5);
    await esperar(s);
    f = t => { const P = C.plano([1.3, 1], t, dur), k = K.ease(P.k);
      if (P.i === 0) camara(cam, [K.lerp(10, 3, k), K.lerp(1.7, 2.4, k), K.lerp(14, 9, k)], [K.lerp(2, -3, k), 3.2, -5], 52);
      else camara(cam, [-3.6, K.lerp(3.2, 3.9, k), K.lerp(4.5, 2.2, k)], [-6.7, 4.4, -2.5], 40);
      hud({ hora: '21:30', fecha: L.f1, parpadeo: Math.floor(t * 2) % 2 }); renderer.render(s, cam); };
  } else if (n === 2) {     // madre sola con cuatro hijos en la sala
    const { s, sa } = await sala(); sa.luz(1);
    const pe = await K.persona(s, 'Female_Adult_04', 'f_idle_neutral_01.max.fbx', -0.4, 0.2, 30);
    const ni = await C.nino(s, 'Female_Child_01', 'f_idle_look_around_01.max.fbx', 0.4, 0.9, -20);
    const ni2 = await C.nino(s, 'Male_Child_01', 'm_idle_neutral_01.max.fbx', -1.2, 0.9, 20);
    const ma = await K.persona(s, 'Female_Adult_02', 'f_sit_chair_idle_neutral_01.max.fbx', -2.45, 0.9, 90);
    await esperar(s);
    f = t => { const P = C.plano([1, 1], t, dur), k = K.ease(P.k);
      [pe, ni, ni2, ma].forEach((p, i) => mix(p, 1 + t + i));
      if (P.i === 0) camara(cam, [K.lerp(1.8, 1.4, k), 1.55, K.lerp(2.4, 2.0, k)], [-0.6, 1.0, -0.2], 55);
      else camara(cam, [0.3, 1.55, 1.6], [-0.4, 1.5, 0.2], 34);
      hud({ hora: '21:30', fecha: L.f1 }); renderer.render(s, cam); };
  } else if (n === 3) {     // cuarto de los niños: escuchan el arrastre
    const { s, cu } = await cuarto(); cu.reloj.poner('21:30');
    const ja = await C.nino(s, 'Female_Child_01', 'f_sit_chair_idle_neutral_01.max.fbx', -1.18, -1.0, 90); ja.position.y = 0.16;
    const jo = await C.nino(s, 'Male_Child_01', 'm_sit_chair_idle_nervous_01.max.fbx', 1.18, -1.0, -90); jo.position.y = 0.16;
    await esperar(s);
    f = t => { const P = C.plano([1, 1.2, 1], t, dur), k = K.ease(P.k);
      mix(ja, 1 + t); mix(jo, 2 + t);
      const tr = P.i === 2 ? Math.sin(t * 30) * 0.008 : 0; cu.comoda.position.x = tr;
      if (P.i === 0) camara(cam, [K.lerp(0.5, 0.35, k), 1.25, -0.6], [0.2, 1.1, -1.7], 40);
      else if (P.i === 1) camara(cam, [K.lerp(0.3, 0.0, k), 1.6, 2.1], [0, 0.7, -1.0], 66);
      else camara(cam, [-0.3, 0.6, K.lerp(0.2, -0.3, k)], [0, 0.6, -1.8], 52, C.sac(t, 1));
      hud({ hora: '21:30', fecha: L.f1 }); renderer.render(s, cam); };
  } else if (n === 4) {     // "Mamá, la cómoda se está moviendo" — Peggy entra
    const { s, cu } = await cuarto(); cu.reloj.poner('21:34'); cu.pasillo(true);
    const ja = await C.nino(s, 'Female_Child_01', 'f_gestic_talk_nervous_01.max.fbx', -0.9, -0.2, 60);
    const pe = await K.persona(s, 'Female_Adult_04', K.AX + 'f_walk_neutral_01.max.fbx', 1.9, 1.2, -90);
    const peQ = await K.clip('f_idle_neutral_01.max.fbx');
    await esperar(s);
    let quieta = false;
    f = t => { const P = C.plano([1, 1.3], t, dur), k = K.ease(P.k);
      mix(ja, 1 + t);
      if (P.i === 0) { cu.luz(false); camara(cam, [-0.1, 1.15, 0.9], [-0.9, 1.0, -0.2], 38); hud({ hora: '21:34', fecha: L.f1 }, C.cartel('—MAMÁ, LA CÓMODA<br>SE ESTÁ MOVIENDO', { y: 0.28, color: '#ffffff', tam: 50 })); }
      else { cu.luz(P.k > 0.35);
        const kk = Math.min(1, P.k / 0.6); if (kk < 1) { pe.position.x = K.lerp(1.9, 0.9, kk); mix(pe, t); } else { if (!quieta) { quieta = true; K.cambiarClip(pe, peQ); } pe.position.x = 0.9; mix(pe, t); pe.rotation.y = -2.1; }
        camara(cam, [-1.5, 1.5, 1.6], [0.9, 1.2, 0.6], 55); hud({ hora: '21:34', fecha: L.f1 }); }
      renderer.render(s, cam); };
  } else if (n === 5) {     // apaga la luz y la cómoda avanza sola
    const { s, cu } = await cuarto(); cu.reloj.poner('21:35');
    await esperar(s);
    f = t => { const P = C.plano([0.7, 1.4], t, dur), k = K.ease(P.k);
      cu.luz(P.i === 0 && P.k < 0.5); cu.pasillo(true);
      const m = P.i === 1 ? K.ease(Math.min(1, P.k * 1.2)) : 0; cu.comoda.position.z = -1.78 + 0.45 * m; cu.comoda.position.x = Math.sin(t * 50) * 0.006 * (m > 0 && m < 1);
      if (P.i === 0) camara(cam, [1.6, 1.6, 1.7], [0, 1.0, -1.4], 55);
      else camara(cam, [0.15, 0.25, K.lerp(0.4, 0.1, k)], [0, 0.5, -1.7], 50, C.sac(t, m > 0 && m < 1 ? 1.5 : 0));
      hud({ hora: '21:35', fecha: L.f1 }, P.i === 1 && P.k > 0.6 ? C.cartel('CASI MEDIO METRO', { y: 0.3 }) : ''); renderer.render(s, cam); };
  } else if (n === 6) {     // Peggy la empuja de vuelta… y vuelve a avanzar
    const { s, cu } = await cuarto(); cu.reloj.poner('21:36'); cu.pasillo(true);
    const pe = await K.persona(s, 'Female_Adult_04', 'f_idle_nervous_01.max.fbx', 0.15, -0.55, 180);
    await esperar(s);
    f = t => { const P = C.plano([1, 1, 1.1], t, dur), k = K.ease(P.k); mix(pe, 1 + t * 0.8);
      let z; if (P.i === 0) z = K.lerp(-1.33, -1.78, k); else if (P.i === 1) z = K.lerp(-1.78, -1.33, K.ease(Math.min(1, P.k * 1.4))); else z = -1.33;
      cu.comoda.position.z = z; pe.position.z = z + 0.75;
      if (P.i === 0) camara(cam, [1.3, 1.4, 0.9], [0, 0.9, -1.3], 52);
      else if (P.i === 1) camara(cam, [-0.6, 0.45, 0.6], [0, 0.6, -1.6], 50, C.sac(t, 1));
      else camara(cam, [-1.0, 1.55, K.lerp(-0.9, -0.7, k)], [0.15, 1.5, -0.55], 36);
      hud({ hora: '21:36', fecha: L.f1 }, P.i === 2 ? C.cartel('“SIMPLEMENTE NO<br>PODÍA CREERLO”', { y: 0.27, color: '#ffffff', tam: 54 }) : ''); renderer.render(s, cam); };
  } else if (n === 7) {     // golpes en la pared y salen corriendo a los vecinos
    const { s, cu } = await cuarto(); cu.reloj.poner('21:41'); cu.luz(true);
    const { s: s2, ca } = await casa(); ca.ventana(0, 1); ca.ventana(2, 1); ca.ventana(4, 0.6);
    const pe = await K.persona(s2, 'Female_Adult_04', K.AX + 'f_run_fast_01.max.fbx', -0.2, -1.2, 90);
    const ja = await C.nino(s2, 'Female_Child_01', K.AX + 'f_run_fast_01.max.fbx', -1.2, -0.6, 90);
    const jo = await C.nino(s2, 'Male_Child_01', K.AX + 'm_run_fast_01.max.fbx', -1.9, -1.4, 90);
    await esperar(s, s2);
    f = t => { const P = C.plano([1.2, 1], t, dur), k = P.k;
      if (P.i === 0) { const golpe = (t * 2.2) % 1 < 0.12; camara(cam, [-1.0, 1.4, -1.0], [-2.2, 1.3, -1.6], 48, C.sac(t, golpe ? 4 : 0));
        hud({ hora: '21:41', fecha: L.f1 }, C.cartel('TOC… TOC… TOC…', { y: 0.32, tam: 70 })); renderer.render(s, cam); }
      else { [pe, ja, jo].forEach((p, i) => { p.position.x = [-0.2, -1.2, -1.9][i] + k * 4.2; mix(p, t + i * 0.2); });
        camara(cam, [6, 1.6, 7], [1.5, 1.0, -1.3], 50); hud({ hora: '21:42', fecha: L.f1 }); renderer.render(s2, cam); } };
  } else if (n === 8) {     // el vecino revisa la casa y llama a la policía
    const { s, sa } = await sala(); sa.luz(1);
    const vic = await K.persona(s, 'Male_Adult_04', 'm_idle_look_around_02.max.fbx', 0.6, 0.6, 200);
    const s2 = s; const vicT = await K.persona(s2, 'Male_Adult_04', 'm_cell_phone_talk_01.max.fbx', -1.6, -1.2, 60); vicT.visible = false;
    const tel = K.telefonoOreja(s, vicT, 0x2a2a2a);
    await esperar(s);
    f = t => { const P = C.plano([1, 1, 1], t, dur), k = K.ease(P.k);
      vic.visible = P.i < 2; vicT.visible = P.i === 2; mix(vic, 1 + t); mix(vicT, 1 + t); tel.seguir(); tel.m.visible = tel.m.visible && vicT.visible;
      if (P.i === 0) camara(cam, [2.4, 1.6, 2.2], [0.4, 1.2, 0], 52);
      else if (P.i === 1) camara(cam, [1.5, 1.2, -2.2], [-2.9, 1.3, -1.0], 48, C.sac(t, (t * 2) % 1 < 0.1 ? 3 : 0));
      else camara(cam, [-0.5, 1.6, -0.2], [-1.6, 1.55, -1.2], 36);
      hud({ hora: '22:10', fecha: L.f1 }); renderer.render(s, cam); };
  } else if (n === 9) {     // 1:00 AM, llega la policía
    const { s: s2, ca } = await casa(); ca.ventana(0, 1); ca.ventana(2, 1); ca.ventana(1, 0.6);
    const patr = K.carro(s2, 0xe8e8ea, false, true); patr.position.set(14, 0, 4.2); patr.rotation.y = Math.PI;
    const az1 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.15, 0.3), K.emis(0x2a6aff, 3)); az1.position.set(-0.2, 1.65, 0); patr.add(az1);
    const lA = new THREE.PointLight(0x2a6aff, 20, 12); lA.position.set(0, 2.2, 0); patr.add(lA);
    const { s, sa } = await sala(); sa.luz(0.8);
    const pol = await K.persona(s, 'Business_Female_01', 'f_idle_look_around_01.max.fbx', 0.9, 1.5, -150);
    const po2 = await K.persona(s, 'Police_Male_03', 'm_idle_look_around_03.max.fbx', -0.9, -1.6, 90);
    await esperar(s, s2);
    f = t => { const P = C.plano([1, 1.2], t, dur), k = K.ease(P.k);
      if (P.i === 0) { patr.position.x = K.lerp(16, 3, K.ease(Math.min(1, P.k * 1.3))); az1.material.emissiveIntensity = Math.floor(t * 5) % 2 ? 4 : 0.3; lA.intensity = 5 + 20 * Math.abs(Math.sin(t * 8));
        camara(cam, [-4, 2.2, 14], [3, 1.5, 0], 50); hud({ hora: '1:00 AM', fecha: L.f2, parpadeo: Math.floor(t * 2) % 2 }); renderer.render(s2, cam); }
      else { mix(pol, t); mix(po2, t + 1); camara(cam, [K.lerp(2.5, 1.8, k), 1.6, 2.4], [-0.5, 1.2, -0.8], 55); hud({ hora: '1:04 AM', fecha: L.f2 }); renderer.render(s, cam); } };
  } else if (n === 10) {    // la silla tiembla y se desliza
    const { s, sa } = await sala(); sa.luz(0.7);
    const pol = await K.persona(s, 'Business_Female_01', 'f_idle_nervous_01.max.fbx', 1.7, 1.7, -140);
    const po2 = await K.persona(s, 'Police_Male_03', 'm_idle_nervous_02.max.fbx', 2.3, 0.9, -110);
    await esperar(s);
    f = t => { const P = C.plano([1, 0.8, 1.3, 1], t, dur), k = K.ease(P.k);
      const tiembla = P.i === 0 ? 1 : 0, mov = P.i < 2 ? 0 : P.i === 2 ? K.ease(P.k) : 1;
      sa.silla.position.set(K.lerp(0.4, 1.3, mov) + (tiembla ? Math.sin(t * 60) * 0.012 : 0), 0, K.lerp(0.6, -1.0, mov)); sa.silla.rotation.y = mov * 0.2 + (tiembla ? Math.sin(t * 47) * 0.03 : 0);
      mix(pol, 1 + t); mix(po2, 2 + t);
      if (P.i === 0) camara(cam, [0.0, 0.45, 1.5], [0.4, 0.4, 0.5], 46);
      else if (P.i === 1) camara(cam, [0.5, 1.62, 0.5], [1.7, 1.58, 1.7], 34);
      else if (P.i === 2) camara(cam, [-1.4, 1.1, 2.1], [K.lerp(0.4, 1.3, mov), 0.4, K.lerp(0.6, -1.0, mov)], 52);
      else camara(cam, [-0.8, 1.9, 1.9], [1.3, 0.3, -1.0], 55);
      hud({ hora: '1:12 AM', fecha: L.f2 }, P.i === 3 ? C.cartel('MÁS DE UN METRO', { y: 0.3 }) : ''); renderer.render(s, cam); };
  } else if (n === 11) {    // "¿Usted vio eso?" "Lo vi" + declaración firmada + revisa la silla
    const { s, sa } = await sala(); sa.luz(0.8); sa.silla.position.set(1.3, 0, -1.0); sa.silla.rotation.y = 0.2;
    const pol = await K.persona(s, 'Business_Female_01', 'f_gestic_talk_nervous_01.max.fbx', 0.3, 1.0, -60);
    const po2 = await K.persona(s, 'Police_Male_03', 'm_gestic_talk_neutral_01.max.fbx', -0.7, 1.4, 110);
    const ag = await K.persona(s, 'Business_Female_01', 'f_crouch_idle.max.fbx', 1.0, -0.45, 180); ag.visible = false;
    const s3 = new THREE.Scene(); const co = C.comisaria(s3, { titulo: 'DECLARACIÓN', lineas: ['1 de septiembre de 1977, 1:00 a. m.', 'Vi la silla deslizarse por el', 'suelo hacia la pared de la cocina.', 'Unos 3-4 pies.', 'Revisé la silla: no había cables', 'ni nada que la moviera.', '', '      Firma: C. Heeps (agente)'] });
    await esperar(s, s3);
    f = t => { const P = C.plano([0.8, 0.8, 1.4, 1], t, dur), k = K.ease(P.k);
      pol.visible = P.i < 2; po2.visible = P.i < 2; ag.visible = P.i === 3; mix(pol, 1 + t); mix(po2, 1 + t); mix(ag, 1 + t);
      if (P.i === 0) { camara(cam, [0.5, 1.6, 2.6], [-0.7, 1.55, 1.4], 34); hud({ hora: '1:14 AM', fecha: L.f2 }, C.cartel('—¿USTED VIO ESO?', { y: 0.28, color: '#fff', tam: 52 })); renderer.render(s, cam); }
      else if (P.i === 1) { camara(cam, [-0.5, 1.6, 2.2], [0.3, 1.58, 1.0], 34); hud({ hora: '1:14 AM', fecha: L.f2 }, C.cartel('—LO VI.', { y: 0.28, color: '#fff', tam: 60 })); renderer.render(s, cam); }
      else if (P.i === 2) { co.hoja(K.ease(Math.min(1, P.k * 1.3))); camara(cam, [0.05, K.lerp(1.65, 1.55, k), K.lerp(0.95, 0.8, k)], [0.05, 1.0, -0.02], 30); hud({ fecha: 'Declaración de la agente', lugar: 'Policía Metropolitana · Enfield' }); renderer.render(s3, cam); }
      else { camara(cam, [K.lerp(-0.2, 0.1, k), 1.0, 0.4], [1.2, 0.5, -0.9], 50); hud({ hora: '1:20 AM', fecha: L.f2 }); renderer.render(s, cam); } };
  } else if (n === 12) {    // Lego volando y el fotógrafo
    const { s, cu } = await cuarto(); cu.luz(true); cu.reloj.poner('17:20');
    const fo = await K.persona(s, 'Male_Adult_07', 'm_take_picture.max.fbx', 0.3, 1.2, 180);
    const pz = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.12), new THREE.MeshStandardMaterial({ color: [0xd8261e, 0x1e5ad8, 0xf2c21e, 0x2aa84a][i % 4], roughness: 0.4 })); s.add(m); pz.push(m); }
    const fl = new THREE.PointLight(0xffffff, 0, 8); fl.position.set(0.3, 1.8, 0.9); s.add(fl);
    await esperar(s);
    f = t => { const P = C.plano([1, 1, 1.1], t, dur), k = P.k; mix(fo, 1 + t * 0.9);
      pz.forEach((m, i) => { const u = ((t * 0.7 + i * 0.137) % 1); m.position.set(K.lerp(-2, 2, u), 0.6 + Math.sin(u * Math.PI) * 1.4 + (i % 3) * 0.2, -1.2 + (i % 5) * 0.4); m.rotation.set(t * 5 + i, t * 3, 0); });
      fl.intensity = (t * 1.3) % 1 < 0.06 ? 40 : 0;
      if (P.i === 0) camara(cam, [1.9, 1.5, 1.8], [-0.3, 1.0, -0.6], 56);
      else if (P.i === 1) camara(cam, [0.3, 1.65, -0.4], [0.3, 1.55, 1.2], 40, C.sac(t, P.k > 0.6 ? 3 : 0));
      else camara(cam, [-0.8, 1.4, 0.2], [0.3, 1.6, 1.2], 38);
      hud({ fecha: 'Septiembre de 1977', lugar: 'Periódico Daily Mirror' }, P.i === 2 ? C.cartel('EL MORETÓN LE DURÓ<br>VARIOS DÍAS', { y: 0.28, color: '#fff', tam: 48 }) : ''); renderer.render(s, cam); };
  } else if (n === 13) {    // investigadores con la grabadora; estruendo; cita de la BBC
    const { s, sa } = await sala(); sa.luz(0.55);
    const gr = await K.persona(s, 'Business_Male_03', 'm_sit_table_idle_neutral_01.max.fbx', 0.6, -0.55, 180);
    const pl = await K.persona(s, 'Business_Male_02', 'm_sit_chair_idle_look_around.max.fbx', -0.4, -1.2, 90);
    const rec = C.grabadora(s, 0.75, 0.745, -1.2);
    await esperar(s);
    f = t => { const P = C.plano([1, 0.9, 1.2], t, dur), k = K.ease(P.k); mix(gr, 1 + t); mix(pl, 1 + t); rec.girar(t);
      const golpe = P.i === 1 && P.k > 0.3 && P.k < 0.5;
      if (P.i === 0) camara(cam, [2.2, 1.6, 1.8], [0.3, 0.9, -1.0], 52);
      else if (P.i === 1) camara(cam, [1.6, 1.3, -0.2], [0.75, 0.85, -1.2], 44, C.sac(t, golpe ? 5 : 0));
      else camara(cam, [-1.6, 1.4, 1.4], [0.4, 1.0, -0.9], 50);
      hud({ fecha: 'Septiembre de 1977 · 3:00 AM', lugar: 'Investigación de la SPR' }, P.i === 2 ? C.cartel('“SOLO SÉ QUE ALGO MUY<br>RARO ESTABA PASANDO”', { y: 0.27, color: '#fff', tam: 46 }) : ''); renderer.render(s, cam); };
  } else if (n === 14 || n === 15 || n === 16) {  // la voz de Janet
    const { s, cu } = await cuarto(); cu.luz(false); cu.reloj.poner(n === 14 ? '23:50' : '0:12');
    const ro = new THREE.PointLight(0xff2a1a, 3.5, 6, 1.4); ro.position.set(0.5, 1.4, 0.4); s.add(ro);
    const ja = await C.nino(s, 'Female_Child_01', 'f_sit_chair_idle_neutral_01.max.fbx', -1.18, -1.0, 90); ja.position.y = 0.16;
    const gr = await K.persona(s, 'Business_Male_03', 'm_gestic_listen_sad_01.max.fbx', 0.6, -0.3, -100);
    const cinta = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.018, 0.012), new THREE.MeshStandardMaterial({ color: 0xe8e4d8 })); s.add(cinta); cinta.visible = n === 16;
    const rec = C.grabadora(s, 0.2, 1.05, -1.6);
    let s2 = null, sa = null, som = null;
    if (n === 15) { ({ s: s2, sa } = await sala()); sa.luz(0.25); som = C.sombra(await K.persona(s2, 'Male_Adult_06', 'm_sit_chair_idle_neutral_01.max.fbx', -2.2, -1.8, 45), 0); }
    await esperar(s); if (s2) await esperar(s2);
    const cab = K.huesoDe(ja, 'Bip02_Head') || K.huesoDe(ja, 'Bip01_Head');
    const v = new THREE.Vector3();
    f = t => { mix(ja, 1 + t * 0.3); mix(gr, 1 + t); rec.girar(t);
      if (cinta.visible && cab) { ja.updateMatrixWorld(true); cab.getWorldPosition(v); cinta.position.set(v.x + 0.085, v.y - 0.035, v.z); cinta.rotation.y = Math.PI / 2; }
      if (n === 14) { const P = C.plano([1, 1.2], t, dur), k = K.ease(P.k);
        if (P.i === 0) camara(cam, [1.0, 1.4, 1.4], [-1.0, 0.9, -1.0], 52);
        else camara(cam, [K.lerp(-0.15, -0.35, k), 1.22, -0.95], [-1.15, 1.18, -1.0], 36);
        hud({ fecha: 'Diciembre de 1977', lugar: L.lu }); renderer.render(s, cam); }
      else if (n === 15) { const P = C.plano([1, 1, 1.4], t, dur), k = K.ease(P.k);
        if (P.i === 0) { camara(cam, [-0.3, 1.22, -0.95], [-1.15, 1.18, -1.0], 36); hud({ fecha: 'Diciembre de 1977' }, C.cartel('—¿QUIÉN ERES?', { y: 0.28, color: '#fff', tam: 56 })); renderer.render(s, cam); }
        else if (P.i === 1) { camara(cam, [-0.75, 1.2, -0.25], [-1.15, 1.15, -1.0], 34, C.sac(t, 0.5)); hud({ fecha: 'Diciembre de 1977' }, C.cartel('“BILL”', { y: 0.28, color: '#ff2a2a', tam: 60 })); renderer.render(s, cam); }
        else { som.userData.op(Math.max(0, (P.k - 0.45) * 1.1)); mix(som, 1); camara(cam, [K.lerp(0.6, -0.4, k), 1.3, K.lerp(1.6, 0.4, k)], [-2.2, 0.7, -1.8], 46);
          hud({ fecha: 'La sala, abajo' }, C.cartel('“MORÍ EN UNA SILLA,<br>EN LA ESQUINA, ABAJO”', { y: 0.26, color: '#ff2a2a', tam: 48 })); renderer.render(s2, cam); } }
      else { const P = C.plano([1, 1], t, dur), k = K.ease(P.k);
        if (P.i === 0) camara(cam, [-0.35, 1.22, -0.9], [-1.15, 1.18, -1.0], 34); else camara(cam, [1.6, 1.5, 0.8], [-0.6, 1.0, -0.9], 50);
        hud({ fecha: 'Diciembre de 1977' }, P.i === 1 ? C.cartel('NADIE PUDO IMITAR LA VOZ', { y: 0.3, tam: 52 }) : ''); renderer.render(s, cam); } };
  } else if (n === 17) {    // abajo estaba la sala: el sillón de la esquina y la silla
    const { s, sa } = await sala(); sa.luz(0.6); sa.silla.position.set(1.3, 0, -1.0);
    await esperar(s);
    f = t => { const P = C.plano([1, 1], t, dur), k = K.ease(P.k);
      if (P.i === 0) camara(cam, [K.lerp(2.6, 1.2, k), K.lerp(2.3, 1.5, k), K.lerp(2.3, 1.0, k)], [-1.5, 0.6, -1.4], 52);
      else camara(cam, [K.lerp(-0.6, -0.2, k), 1.3, 1.2], [1.3, 0.5, -1.0], 46);
      hud({ hora: '1:00 AM', fecha: 'La misma sala' }); renderer.render(s, cam); };
  } else if (n === 18) {    // escépticos y Janet adulta: "dos por ciento"
    const s = nueva(); s.background = new THREE.Color(0x060606); s.add(new THREE.HemisphereLight(0xffffff, 0x202020, 0.4));
    const pared = new THREE.Mesh(new THREE.PlaneGeometry(8, 4), new THREE.MeshStandardMaterial({ map: C.papel('#3a3a40', 'rgba(0,0,0,0.25)', [6, 3]) })); pared.position.set(0, 2, -1.5); s.add(pared);
    const piso = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshStandardMaterial({ color: 0x2a2420 })); piso.rotation.x = -Math.PI / 2; s.add(piso);
    const sil = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 0.5), new THREE.MeshStandardMaterial({ color: 0x2a2a2a })); sil.position.set(0, 0.22, -0.4); s.add(sil);
    const sp = new THREE.SpotLight(0xffe8c8, 30, 8, 0.5, 0.6, 1.3); sp.position.set(1.5, 3, 2); sp.target.position.set(0, 1, -0.3); s.add(sp); s.add(sp.target); sp.castShadow = true;
    const ja = await K.persona(s, 'Female_Adult_01', 'f_sit_chair_idle_neutral_01.max.fbx', 0, -0.4, 0);
    await esperar(s);
    f = t => { const P = C.plano([1, 1], t, dur), k = K.ease(P.k); mix(ja, 1 + t);
      if (P.i === 0) camara(cam, [K.lerp(0.9, 0.6, k), 1.3, 2.4], [0, 1.0, -0.4], 46); else camara(cam, [0.3, 1.25, 0.9], [0, 1.2, -0.4], 34);
      hud({ fecha: 'Años después', lugar: 'Janet Hodgson, ya adulta' }, P.i === 1 ? C.cartel('“COMO UN 2 %<br>DEL TIEMPO”', { y: 0.27, color: '#fff', tam: 56 }) : ''); renderer.render(s, cam); };
  } else {                  // final: la casa de noche
    const { s, ca } = await casa(true); ca.ventana(4, 0.4);
    const som = C.sombra(await K.persona(s, 'Male_Adult_06', 'm_idle_neutral_01.max.fbx', -6.7, -2.9, 0), 0.9); som.position.set(-6.7, 3.15, -2.36); som.visible = false; ctx.renderer.localClippingEnabled = true; const pc = new THREE.Plane(new THREE.Vector3(0, 1, 0), -3.7); som.traverse(o => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.clippingPlanes = [pc]); });
    await esperar(s);
    f = t => { const P = C.plano([1, 1, 0.8], t, dur), k = K.ease(P.k); ca.lluvia(t);
      const parp = Math.sin(t * 13) > 0.6 ? 0 : 1; ca.ventana(0, P.i === 2 ? 0.5 : parp); ca.ventana(2, 0.6);
      som.visible = P.i === 2; mix(som, 1);
      if (P.i === 0) camara(cam, [K.lerp(1, 5, k), 1.7, K.lerp(12, 15, k)], [-1, 3.5, -5], 50);
      else if (P.i === 1) camara(cam, [-3.0, 3.6, K.lerp(3.5, 2.0, k)], [-6.7, 4.3, -2.5], 42);
      else camara(cam, [-5.8, 4.2, K.lerp(1.0, 0.3, k)], [-6.7, 4.4, -2.5], 34);
      hud({ fecha: 'Enfield, Londres', lugar: 'Hoy' }, P.i === 2 ? C.cartel('SÍGUENOS PARA MÁS<br>HISTORIAS REALES DE TERROR', { y: 0.3, color: '#fff', tam: 42 }) : ''); renderer.render(s, cam); };
  }
  return f;
}

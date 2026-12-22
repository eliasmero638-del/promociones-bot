// T4 · Caso Vallecas (Madrid, 1992). import { seg } from './t4.js'; export const montar = c => seg(c, N);
import * as C from './casas.js';
import * as K from './kit.js';

const L = { f: '27 de noviembre de 1992', lu: 'Calle Luis Marín · Vallecas, Madrid' };
const camara = (cam, p, m, fov = 50, s = null) => { cam.fov = fov; cam.position.set(p[0] + (s ? s[0] : 0), p[1] + (s ? s[1] : 0), p[2]); cam.lookAt(...m); };
const mix = (p, t) => p.userData.mixer && p.userData.mixer.setTime(t);
const AG = ['Police_Male_03', 'Security_Male_01', 'Police_Male_03'];

export async function seg(ctx, n) {
  const { THREE, renderer, cam, texto, dur } = ctx;
  const nueva = () => new THREE.Scene();
  const hud = (o, extra = '') => texto(null, null, C.hud(Object.assign({ lugar: L.lu }, o)) + extra);
  const esperar = async (...ss) => { for (const s of ss) await K.esperar(s); };
  const MAD = { hora: 'MADRUGADA', fecha: L.f };
  let f;
  async function piso() { const s = nueva(); const pi = C.pisoMadrid(s); return { s, pi }; }
  async function agentes(s, pos, anim = 'm_idle_look_around_01.max.fbx', luz = true) {
    const ps = [], ls = [];
    for (let i = 0; i < pos.length; i++) { const p = await K.persona(s, i === 0 ? 'Business_Male_01' : AG[i % 3], anim, pos[i][0], pos[i][1], pos[i][2]); ps.push(p); if (luz && i > 0) ls.push(K.linterna(s, p, 10)); }
    return { ps, mover(t) { ps.forEach((p, i) => mix(p, 1 + t + i * 0.7)); ls.forEach(l => l.seguir(0.3)); } };
  }

  if (n === 0) {            // GANCHO: los policías en el pasillo con linternas
    const { s, pi } = await piso(); const Z = pi.Z;
    const ag = await agentes(s, [[Z - 0.3, 1.2, 180], [Z + 0.35, 0.4, 180], [Z - 0.35, -0.3, 180], [Z + 0.3, -1.0, 180]], 'm_idle_look_around_02.max.fbx');
    const fig = C.sombra(await K.persona(s, 'Male_Adult_05', 'm_idle_neutral_01.max.fbx', Z, -7.2, 0), 0.9);
    await esperar(s);
    f = t => { const P = C.plano([1.3, 1], t, dur), k = K.ease(P.k); ag.mover(t); fig.visible = P.i === 0 && P.k > 0.55 && P.k < 0.85;
      if (P.i === 0) camara(cam, [Z + 0.2, 1.7, K.lerp(2.6, 2.1, k)], [Z, 1.3, -6], 52);
      else camara(cam, [Z - 0.1, 1.6, K.lerp(-2.6, -2.3, k)], [Z + 0.3, 1.5, 0.4], 36);
      hud(MAD); renderer.render(s, cam); };
  } else if (n === 1 || n === 2 || n === 3 || n === 9 || n === 16) {    // exterior del edificio con lluvia
    const s = nueva(); const ed = C.edificioMadrid(s); ed.ventana(7, 0.9);
    const fam = [];
    for (const [q, a, x, z, g] of [['Male_Adult_02', 'm_idle_nervous_01.max.fbx', -0.6, -3.0, 5], ['Female_Adult_05', 'f_idle_nervous_01.max.fbx', 0.2, -3.2, -15], ['Female_Adult_01', 'f_idle_look_around_01.max.fbx', 1.0, -3.6, -30], ['Male_Adult_09', 'm_idle_nervous_03.max.fbx', -1.4, -3.5, 25]])
      fam.push(await K.persona(s, q, n === 3 && q === 'Male_Adult_02' ? 'm_gestic_talk_excited_01.max.fbx' : a, x, z, g));
    let neg = null, ag2 = [];
    if (n >= 2) { neg = await K.persona(s, 'Business_Male_01', n === 3 ? 'm_gestic_talk_neutral_01.max.fbx' : 'm_idle_look_around_01.max.fbx', -0.5, -1.7, n === 3 ? 180 : 0);
      for (let i = 0; i < 3; i++) ag2.push(await K.persona(s, AG[i], 'm_idle_look_around_0' + (i + 1) + '.max.fbx', -2.8 + i * 0.7, -1.2 - i * 0.2, 30)); }
    if (n === 16) { fam.forEach(p => p.visible = false); }
    await esperar(s);
    f = t => { ed.lluvia(t); ed.luces(t); fam.forEach((p, i) => mix(p, 1 + t + i)); neg && mix(neg, 1 + t); ag2.forEach((p, i) => mix(p, 2 + t + i));
      if (n === 1) { const P = C.plano([1.2, 1, 1], t, dur), k = K.ease(P.k); ed.patrulla.visible = false;
        if (P.i === 0) camara(cam, [K.lerp(3, 1, k), K.lerp(14, 3, k), 14], [0, K.lerp(10, 3, k), -6], 55);
        else if (P.i === 1) camara(cam, [1.8, 1.6, 0.6], [-0.2, 1.4, -3.2], 46);
        else camara(cam, [-0.5, 1.6, K.lerp(-0.6, -1.2, k)], [0.2, 1.6, -3.2], 34);
        hud(MAD); }
      else if (n === 2) { const P = C.plano([1, 1, 1], t, dur), k = K.ease(P.k);
        const llega = Math.min(1, t / (dur * 0.33)); ed.patrulla.position.x = K.lerp(-16, -4, K.ease(llega));
        neg.visible = P.i > 0; ag2.forEach(p => p.visible = P.i > 0);
        if (P.i === 0) camara(cam, [5, 2.6, 15], [-6, 1.2, 0], 48);
        else if (P.i === 1) camara(cam, [0.5, 1.6, 2.6], [-1.5, 1.2, -1.5], 52);
        else camara(cam, [-0.4, 1.68, -0.6], [-0.5, 1.62, -1.7], 34);
        hud(MAD, P.i === 2 ? C.cartel('INSPECTOR JEFE<br>JOSÉ PEDRO NEGRI', { y: 0.3, color: '#fff', tam: 44 }) : ''); }
      else if (n === 3) { const P = C.plano([1, 1, 1.3], t, dur);
        if (P.i === 0) { camara(cam, [-0.3, 1.66, -2.6], [-0.5, 1.62, -1.7], 34); hud(MAD, C.cartel('—¿QUÉ PASA AQUÍ?', { y: 0.28, color: '#fff', tam: 54 })); }
        else if (P.i === 1) { camara(cam, [-0.15, 1.66, -1.95], [-0.6, 1.62, -3.0], 34); hud(MAD, C.cartel('—HAY ALGO DENTRO<br>DE LA CASA', { y: 0.27, color: '#fff', tam: 52 })); }
        else { camara(cam, [1.6, 1.5, -0.6], [-0.6, 1.4, -2.6], 46); hud(MAD, C.cartel('“LOS CRUCIFIJOS SE MUEVEN”', { y: 0.29, color: '#ff2a2a', tam: 46 })); } }
      else if (n === 9) { const P = C.plano([1, 1], t, dur), k = K.ease(P.k);
        [neg, ...ag2].forEach((p, i) => { if (i < 3) p.position.z = K.lerp(-1.5, -5.4, P.i === 0 ? k : 1); p.visible = !(P.i === 1 && i < 3); });
        if (P.i === 0) camara(cam, [2.5, 1.6, 3], [0, 1.4, -5], 52); else camara(cam, [-1.2, 1.7, 1.2], [-1.4, 1.5, -1.6], 40);
        hud(MAD, P.i === 1 ? C.cartel('ALGUNOS SE QUEDARON<br>AFUERA', { y: 0.29, color: '#fff', tam: 46 }) : ''); }
      else { const P = C.plano([1, 1], t, dur), k = K.ease(P.k); neg.visible = false; ag2.forEach(p => p.visible = false);
        ed.patrulla.position.x = K.lerp(-4, 14, P.i === 0 ? K.ease(P.k) : 1);
        if (P.i === 0) camara(cam, [3, 2, 12], [0, 2.5, -5], 52); else camara(cam, [0, K.lerp(3, 7, k), K.lerp(6, 2, k)], [0, 7.6, -6], 46);
        hud({ fecha: 'Vallecas, Madrid', lugar: 'Calle Luis Marín, 8' }, P.i === 1 ? C.cartel('SÍGUENOS PARA MÁS<br>HISTORIAS REALES DE TERROR', { y: 0.3, color: '#fff', tam: 42 }) : ''); }
      renderer.render(s, cam); };
  } else if (n === 4 || n === 5) {    // el aula y la ouija
    const s = nueva(); const au = C.aula(s);
    const es = await K.persona(s, 'Female_Adult_03', 'f_sit_table_idle_neutral_01.max.fbx', 0, 0.45, 180);
    const a1 = await K.persona(s, 'Female_Adult_01', 'f_sit_table_idle_neutral_01.max.fbx', -0.65, -0.2, 90);
    const a2 = await K.persona(s, 'Female_Adult_02', 'f_sit_table_idle_neutral_01.max.fbx', 0.65, -0.2, -90);
    const pr = await K.persona(s, 'Male_Adult_06', K.AX + 'm_walk_fast_01.max.fbx', 2.6, 2.5, -120);
    await esperar(s);
    f = t => { [es, a1, a2].forEach((p, i) => mix(p, 1 + t * 0.6 + i)); mix(pr, t);
      if (n === 4) { const P = C.plano([1, 1], t, dur), k = K.ease(P.k); pr.visible = false; au.vaso.position.x = Math.sin(t * 1.3) * 0.08;
        if (P.i === 0) camara(cam, [K.lerp(2.8, 2.2, k), 2.2, 3.2], [0, 0.8, -0.3], 52); else camara(cam, [0.8, 1.4, 1.4], [0, 0.9, -0.2], 44);
        hud({ fecha: 'Madrid, 1990', lugar: 'Un colegio de Vallecas' }); }
      else { const P = C.plano([1, 1, 1, 1.2], t, dur), k = K.ease(P.k);
        au.vaso.position.set(P.i === 0 ? Math.sin(t * 1.7) * 0.12 : 0.05, 0.805, -0.2 + (P.i === 0 ? Math.cos(t * 1.2) * 0.08 : 0));
        pr.visible = P.i === 2; if (P.i === 2) { pr.position.x = K.lerp(2.6, 0.9, Math.min(1, P.k * 1.6)); pr.position.z = K.lerp(2.5, 0.6, Math.min(1, P.k * 1.6)); }
        au.romper(P.i === 3 ? Math.min(1, P.k * 3) : 0); au.humo(P.i === 3 ? P.k * 1.2 : -1);
        if (P.i === 0) camara(cam, [0.05, 1.35, 0.15], [0, 0.76, -0.2], 44);
        else if (P.i === 1) camara(cam, [0.4, 1.3, -0.9], [0, 1.15, 0.45], 36);
        else if (P.i === 2) camara(cam, [-1.4, 1.6, 1.8], [0.6, 1.0, 0], 52);
        else camara(cam, [0.35, 1.25, -0.8], [0, 1.0, 0.1], 44);
        hud({ fecha: 'Madrid, 1990', lugar: 'Según contaron sus amigas' }); }
      renderer.render(s, cam); };
  } else if (n === 6) {     // en casa: convulsiones, voces; la madre
    const { s, pi } = await piso();
    const es = await K.persona(s, 'Female_Adult_03', 'f_idle_nervous_01.max.fbx', 1.3, -0.5, -70);
    const ma = await K.persona(s, 'Female_Adult_05', 'f_idle_nervous_01.max.fbx', -1.2, 1.4, 140);
    await esperar(s);
    f = t => { const P = C.plano([1, 1, 1.1], t, dur), k = K.ease(P.k); pi.lluvia(t); mix(es, 1 + t); mix(ma, 2 + t);
      if (P.i === 0) camara(cam, [-1.3, 1.7, 1.7], [1.0, 1.1, -0.6], 54);
      else if (P.i === 1) camara(cam, [K.lerp(0.4, 0.55, k), 1.62, 0.1], [1.3, 1.55, -0.5], 36, C.sac(t, 0.6));
      else camara(cam, [-0.4, 1.6, 0.6], [-1.2, 1.55, 1.4], 36);
      hud({ fecha: '1990 - 1991', lugar: L.lu }, P.i === 2 ? C.cartel('“MI HIJA HA SIDO<br>POSEÍDA”', { y: 0.27, color: '#ff2a2a', tam: 54 }) : ''); renderer.render(s, cam); };
  } else if (n === 7) {     // hospital, agosto de 1991
    const s = nueva(); C.hospital(s);
    const pa = await K.persona(s, 'Male_Adult_02', K.AX + 'm_walk_fast_01.max.fbx', -0.3, 1, 180);
    const ma = await K.persona(s, 'Female_Adult_05', K.AX + 'f_walk_neutral_01.max.fbx', 0.35, 1.5, 180);
    const sen = await K.persona(s, 'Female_Adult_01', 'f_sit_chair_idle_neutral_01.max.fbx', -1.2, -0.6, 90); sen.position.y = 0;
    await esperar(s);
    f = t => { const P = C.plano([1.2, 1], t, dur), k = K.ease(P.k);
      pa.position.z = 1 - t * 1.2; ma.position.z = 1.5 - t * 1.1; mix(pa, t); mix(ma, t + 0.3); mix(sen, 1 + t); pa.visible = ma.visible = P.i === 0; sen.visible = P.i === 1;
      if (P.i === 0) camara(cam, [0.2, 1.6, 3.6], [0, 1.3, -6], 50);
      else camara(cam, [K.lerp(0.6, 0.3, k), 1.3, 0.6], [-1.2, 1.0, -0.6], 44);
      hud({ fecha: 'Agosto de 1991', lugar: 'Hospital Gregorio Marañón · Madrid' }); renderer.render(s, cam); };
  } else if (n === 8 || n === 10 || n === 11 || n === 12) {    // fenómenos en el piso / la visita policial
    const { s, pi } = await piso(); const X = pi.X, Z = pi.Z;
    let ag = null, fig = null;
    if (n === 8) fig = C.sombra(await K.persona(s, 'Male_Adult_05', 'm_idle_neutral_01.max.fbx', Z, -6.8, 0), 0.92);
    if (n === 10 || n === 11) ag = await agentes(s, [[-0.6, 1.2, 160], [0.4, 1.4, 200], [-1.2, 0.6, 140]], 'm_idle_look_around_03.max.fbx');
    if (n === 12) ag = await agentes(s, [[X - 0.9, 0.9, 130], [X + 0.9, 0.8, -130], [X + 0.1, 1.2, 180]], 'm_idle_nervous_01.max.fbx', false);
    if (n === 12) pi.lampS.intensity = 4;
    await esperar(s);
    f = t => { pi.lluvia(t); ag && ag.mover(t);
      if (n === 8) { const P = C.plano([1, 1, 1, 1.2], t, dur), k = K.ease(P.k);
        pi.puerta(P.i === 0 ? K.ease(P.k) * 0.5 : 0); pi.cristo(P.i === 2 ? Math.min(1, P.k * 1.5) : 0);
        if (P.i === 0) camara(cam, [-0.6, 1.4, 1.2], [0.8, 1.1, -1.5], 50);
        else if (P.i === 1) camara(cam, [X, 1.4, 1.2], [X, 0.6, -3.5], 50, C.sac(t, P.k > 0.3 && P.k < 0.5 ? 5 : 0));
        else if (P.i === 2) camara(cam, [-1.2, 1.5, 0.2], [-1.93, 1.4, -0.4], 46);
        else { fig.visible = P.k > 0.3; camara(cam, [Z, 1.6, K.lerp(1.8, 0.8, k)], [Z, 1.2, -6.8], 48); }
        hud({ fecha: '1991 - 1992', lugar: 'Según la familia' }, ['PUERTAS QUE SE ABRÍAN', 'GOLPES EN LA TERRAZA', 'CRUCIFIJOS ARRANCADOS', 'UNA SOMBRA EN EL PASILLO'][P.i] ? C.cartel(['PUERTAS QUE SE ABRÍAN', 'GOLPES EN LA TERRAZA', 'CRUCIFIJOS ARRANCADOS', 'UNA SOMBRA EN EL PASILLO'][P.i], { y: 0.3, tam: 50 }) : ''); }
      else if (n === 10) { const P = C.plano([1, 0.8, 1, 1], t, dur), k = K.ease(P.k);
        const ab = P.i < 2 ? 0 : P.i === 2 ? Math.min(1, P.k * 4) : 1; pi.puerta(K.ease(ab) * (1 + 0.04 * Math.sin(t * 20) * (ab < 1)));
        if (P.i === 0) camara(cam, [-0.9, 1.7, 1.9], [0.6, 1.1, -1.6], 50);
        else if (P.i === 1) camara(cam, [0.6, 1.3, 0.2], [1.0, 1.2, -1.4], 44);
        else if (P.i === 2) camara(cam, [-0.4, 1.4, 0.9], [0.9, 1.1, -1.4], 48, C.sac(t, P.k < 0.4 ? 4 : 0));
        else camara(cam, [0.3, 1.6, -0.2], [-0.4, 1.6, 1.3], 40);
        hud(MAD, P.i === 3 ? C.cartel('“DE FORMA BRUSCA Y<br>TOTALMENTE ANTINATURAL”', { y: 0.27, color: '#fff', tam: 44 }) : ''); pi.linterna.intensity = 0; }
      else if (n === 11) { const P = C.plano([0.8, 0.8, 1, 1], t, dur), k = K.ease(P.k); pi.puerta(1); pi.cristo(P.i === 2 ? Math.min(1, P.k * 1.6) : P.i > 2 ? 1 : 0);
        if (P.i === 0) { camara(cam, [0.0, 1.66, 0.2], [0.4, 1.62, 1.4], 36); hud(MAD, C.cartel('—¿LO HA VISTO, INSPECTOR?', { y: 0.28, color: '#fff', tam: 46 })); }
        else if (P.i === 1) { camara(cam, [0.0, 1.66, 2.4], [-0.6, 1.62, 1.2], 36); hud(MAD, C.cartel('—LO HE VISTO.', { y: 0.28, color: '#fff', tam: 58 })); }
        else if (P.i === 2) { camara(cam, [-1.0, 1.45, 0.5], [-1.93, 1.15, -0.4], 58); hud(MAD); }
        else { camara(cam, [X, 1.3, 1.0], [X, 0.6, -3.5], 50, C.sac(t, (t * 2) % 1 < 0.12 ? 5 : 0)); hud(MAD, C.cartel('GOLPES EN LA TERRAZA', { y: 0.3, tam: 50 })); } }
      else { const P = C.plano([1.2, 1, 1], t, dur), k = K.ease(P.k); pi.mancha(P.i === 0 ? P.k * 1.4 : 1);
        if (P.i === 0) camara(cam, [X + 0.15, 1.5, 0.35], [X + 0.15, 0.45, 0.0], 44);
        else if (P.i === 1) camara(cam, [X - 0.2, 1.62, -0.6], [X - 0.9, 1.6, 0.9], 36);
        else camara(cam, [X + 1.6, 1.7, -1.6], [X, 0.8, 0.5], 52);
        hud(MAD, P.i === 0 && P.k > 0.5 ? C.cartel('UNA MANCHA MARRÓN', { y: 0.3, tam: 50 }) : P.i === 1 ? C.cartel('—¿QUÉ PONEMOS<br>EN EL INFORME?', { y: 0.27, color: '#fff', tam: 48 }) : P.i === 2 ? C.cartel('—LA VERDAD.', { y: 0.28, color: '#fff', tam: 56 }) : ''); }
      renderer.render(s, cam); };
  } else if (n === 13) {    // el informe en la comisaría
    const s = nueva(); const co = C.comisaria(s, { titulo: 'INFORME', lineas: ['27 de noviembre de 1992.', 'Domicilio: calle Luis Marín, 8.', 'Puerta de armario que se abre', 'de forma brusca y antinatural.', 'Crucifijo desprendido.', 'Golpes en la terraza.', 'Mancha marrón sobre la mesa.', 'Situación de misterio y rareza.'] });
    const ne = await K.persona(s, 'Business_Male_01', 'm_work_table.max.fbx', 0, 0.62, 180);
    await esperar(s);
    f = t => { const P = C.plano([1, 1.3, 1], t, dur), k = K.ease(P.k); mix(ne, 1 + t); co.hoja(Math.min(1, t / (dur * 0.85)));
      if (P.i === 0) camara(cam, [1.6, 1.6, 1.8], [0, 1.0, 0.2], 50);
      else if (P.i === 1) camara(cam, [K.lerp(0.5, 0.42, k), 1.55, 0.5], [0.05, 1.0, -0.02], 36);
      else camara(cam, [-0.9, 1.5, -0.6], [0, 1.4, 0.6], 40);
      hud({ hora: 'MADRUGADA', fecha: L.f, lugar: 'Comisaría de Vallecas' }, P.i === 2 ? C.cartel('“SITUACIÓN DE MISTERIO<br>Y RAREZA”', { y: 0.27, color: '#fff', tam: 46 }) : ''); renderer.render(s, cam); };
  } else if (n === 14) {    // la foto quemada (1 de noviembre)
    const { s, pi } = await piso(); const X = pi.X;
    const ft = C.fotoQuemada(s, X - 1.9, 1.07, 0.2); ft.rotation.y = Math.PI / 2; ft.rotation.x = -0.12;
    const v1 = new THREE.PointLight(0xffa850, 2.5, 3, 1.5); v1.position.set(X - 1.85, 1.15, 0.6); s.add(v1);
    for (const z of [0.55, -0.2]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.12), new THREE.MeshStandardMaterial({ color: 0xf2ecd8 })); c.position.set(X - 1.9, 0.96, z); s.add(c);
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.012), K.emis(0xffb050, 3)); l.position.set(X - 1.9, 1.04, z); s.add(l); }
    await esperar(s);
    f = t => { const P = C.plano([1, 1.2], t, dur), k = K.ease(P.k); pi.lluvia(t); v1.intensity = 2.2 + Math.sin(t * 17) * 0.4;
      if (P.i === 0) camara(cam, [X + 0.5, 1.5, 1.6], [X - 1.9, 1.0, 0.2], 46);
      else camara(cam, [X - 1.05 + k * 0.15, 1.15, 0.25], [X - 1.9, 1.07, 0.2], 40);
      hud({ fecha: '1 de noviembre', lugar: 'Día de Todos los Santos' }, P.i === 1 && P.k > 0.4 ? C.cartel('QUEMADA SOLO EN LA CARA', { y: 0.3, tam: 50 }) : ''); renderer.render(s, cam); };
  } else {                  // 15: Negri en televisión + el hermano y la piedra
    const s = nueva(); s.background = new THREE.Color(0x05070c); s.add(new THREE.HemisphereLight(0xffffff, 0x202020, 0.35));
    const fondo = new THREE.Mesh(new THREE.PlaneGeometry(8, 4), new THREE.MeshStandardMaterial({ color: 0x1a2a4a, emissive: 0x0a1a3a, emissiveIntensity: 0.6 })); fondo.position.set(0, 2, -1.6); s.add(fondo);
    const piso_ = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshStandardMaterial({ color: 0x1a1a1e })); piso_.rotation.x = -Math.PI / 2; s.add(piso_);
    const sil = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 0.5), new THREE.MeshStandardMaterial({ color: 0x2a2a2a })); sil.position.set(0, 0.22, -0.4); s.add(sil);
    const sp = new THREE.SpotLight(0xfff0e0, 35, 8, 0.5, 0.6, 1.3); sp.position.set(1.5, 3, 2); sp.target.position.set(0, 1, -0.3); s.add(sp); s.add(sp.target);
    const ne = await K.persona(s, 'Business_Male_01', 'm_sit_chair_idle_neutral_01.max.fbx', 0, -0.4, 0);
    const s2 = nueva(); const ed = C.edificioMadrid(s2); ed.patrulla.visible = false;
    const ri = await K.persona(s2, 'Male_Adult_09', 'm_wave_01.max.fbx', 3.2, -5.4, -90); ri.position.y = 7.11; const lb = new THREE.PointLight(0xffc890, 6, 5, 1.5); lb.position.set(3.0, 8.6, -4.4); s2.add(lb); const lb2 = new THREE.PointLight(0xffc890, 3, 4, 1.5); lb2.position.set(0.3, 8.4, -4.6); s2.add(lb2);
    const pie = new THREE.Mesh(new THREE.DodecahedronGeometry(0.06), new THREE.MeshStandardMaterial({ color: 0x8a8480 })); s2.add(pie);
    await esperar(s, s2);
    f = t => { const P = C.plano([1, 1, 1.2, 1], t, dur), k = K.ease(P.k); mix(ne, 1 + t); mix(ri, 1 + (P.i >= 2 ? P.k * 2 : 0)); ed.lluvia(t); ed.ventana(7, 0.9);
      if (P.i < 2) { if (P.i === 0) camara(cam, [K.lerp(0.9, 0.6, k), 1.3, 2.4], [0, 1.0, -0.4], 46); else camara(cam, [0.3, 1.25, 0.9], [0, 1.2, -0.4], 34);
        hud({ fecha: '4 de octubre de 1993', lugar: 'Programa Código Uno · TVE' }, P.i === 1 ? C.cartel('“PODÍA TENER VEINTE<br>MIL EXPLICACIONES”', { y: 0.27, color: '#fff', tam: 48 }) : ''); renderer.render(s, cam); }
      else { const u = P.i === 2 ? Math.max(0, (P.k - 0.4) / 0.6) : 1; pie.position.set(K.lerp(2.9, 0.3, u), 8.4 + Math.sin(u * Math.PI) * 0.8 - u * 1.2, -5.4); pie.visible = P.i === 2 && P.k > 0.4;
        if (P.i === 2) camara(cam, [2.2, 8.3, -1.0], [1.8, 7.9, -5.4], 50); else camara(cam, [0.6, 8.0, -1.8], [0.2, 7.3, -5.4], 44, C.sac(t, P.k < 0.15 ? 4 : 0));
        hud({ fecha: '2017', lugar: 'Lo que contó su hermano Ricardo' }, P.i === 3 ? C.cartel('“TIRÉ UNA PIEDRA<br>A LA TERRAZA”', { y: 0.27, color: '#fff', tam: 50 }) : ''); renderer.render(s2, cam); } };
  }
  return f;
}

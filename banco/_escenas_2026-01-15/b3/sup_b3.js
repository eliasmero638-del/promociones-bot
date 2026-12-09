// Banco 2026-01-15 · b3 Maurice y Maralyn Bailey (1973): una ballena hunde su velero y pasan 117 días en una balsa.
const CAB = { f: '4 de marzo de 1973', t: 'Océano Pacífico', s: 'rumbo a las islas Galápagos' };

async function pareja(K, s, sentados) {
  const a = sentados ? ['m_sit_chair_idle_nervous_01.max.fbx', 'f_sit_chair_idle_neutral_01.max.fbx'] : ['m_idle_nervous_01.max.fbx', 'f_idle_nervous_01.max.fbx'];
  const el = await K.persona(s, 'Male_Adult_06', a[0], 0, 0, 0), ella = await K.persona(s, 'Female_Adult_03', a[1], 0, 0, 0);
  return [el, ella];
}

export async function escena(ctx, v) {
  const { THREE, M, K, W, H, renderer, scene: s, cam, texto, dur } = ctx;
  const vert = H > W;
  const mar = K.marNoche(s, { tormenta: false, olas: v === 'deriva' ? 0.7 : 0.9 });
  K.marDia(s, mar, { sol: 2.4 });
  if (v === 'gancho' || v === 'golpe') M.cielo(s, '#6d86b0', '#f2c49a');     // amanecer
  const velero = K.velero(s); velero.scale.setScalar(1.5);
  const ball = K.ballena(s);
  const balsa = K.balsaRedonda(s, { toldo: false }); balsa.scale.setScalar(1.7);
  const espuma = []; for (let i = 0; i < 40; i++) { const e = K.brilloSprite('#ffffff', 1.2, 0.0); e.material.blending = THREE.NormalBlending; s.add(e); espuma.push(e); }
  const enBalsa = v === 'deriva' || v === 'hunde' || v === 'barco' || v === 'pesquero';
  const [el, ella] = await pareja(K, s, enBalsa);
  let otro = null, bengala = null;
  if (v === 'barco') { otro = K.carguero(s); otro.scale.setScalar(0.6); bengala = K.brilloSprite('#ff3020', 3, 1); s.add(bengala);
    const lb = new THREE.PointLight(0xff3020, 30, 12); bengala.add(lb); }
  if (v === 'pesquero') { otro = K.remolcador(s); otro.g ? null : null; }
  const og = otro && otro.isObject3D ? otro : otro && otro.g;
  await K.esperar(s);
  const vibra = a => (Math.random() - 0.5) * a;
  const salp = (x, z, t, k) => espuma.forEach((e, i) => { const a = i * 2.4, r = 0.5 + (i % 5) * 0.5 * k; e.position.set(x + Math.cos(a) * r, 0.3 + k * 2.5 * ((i * 7) % 5) / 5 - k * k * 2, z + Math.sin(a) * r); e.material.opacity = 0.75 * (1 - k); e.scale.setScalar(0.6 + k * 1.2); });
  return t => {
    const k = t / dur; mar.mover(t);
    el.userData.mixer.setTime(1 + t); ella.userData.mixer.setTime(2 + t);
    if (v === 'gancho' || v === 'golpe' || v === 'agua' || v === 'balsa') {
      const tc = v === 'gancho' ? dur * 0.55 : v === 'golpe' ? dur * 0.25 : -1;
      const hund = v === 'agua' ? 0.4 + k * 0.5 : v === 'balsa' ? 1.0 : 0;
      K.flotarEnMar(mar, velero, 0, 0, t, 1, 0.36 + hund); velero.rotation.z += v === 'agua' || v === 'balsa' ? 0.12 : 0;
      const golpe = tc > 0 && t > tc ? Math.max(0, 1 - (t - tc) * 1.5) : 0;
      if (tc > 0) { velero.rotation.x += golpe * 0.25 * Math.sin(t * 30); }
      // ballena: llega bajo el agua y golpea el casco
      if (tc > 0) { const q = Math.min(1, t / tc); ball.position.set(K.lerp(-2, -1.0, q), K.lerp(-2.6, -0.9, q) - (t > tc ? (t - tc) * 0.8 : 0), K.lerp(16, 3.4, q)); ball.rotation.y = Math.PI / 2; ball.userData.cola.rotation.z = Math.sin(t * 3) * 0.3;
        if (t > tc) salp(0, 1.9, t, Math.min(1, (t - tc) / 1.2)); else espuma.forEach(e => e.material.opacity = 0); }
      else { ball.visible = false; espuma.forEach(e => e.material.opacity = 0); }
      for (const [p, x, z] of [[el, 0.9, 0.5], [ella, -1.9, 0.3]]) { const w = new THREE.Vector3(x, 1.7, z); velero.localToWorld(w.multiplyScalar(1)); p.position.set(w.x, w.y - 0.2 + (v === 'agua' ? 0 : 0), w.z); p.rotation.y = Math.PI / 2 + (p === ella ? 0.6 : -0.3); }
      if (v === 'balsa') { K.flotarEnMar(mar, balsa, 0.5, 6.0, t, 1, 0.15); el.position.set(0.3, balsa.position.y + 0.2, 4.6); el.rotation.y = 0; ella.position.set(1.4, balsa.position.y + 0.2, 4.9); ella.rotation.y = -0.6; }
      else balsa.visible = false;
      if (v === 'gancho') {
        if (t < tc) { cam.fov = vert ? 58 : 42; cam.position.set(K.lerp(-14, -8, k), K.lerp(6, 3, k), K.lerp(12, 10, k)); cam.lookAt(0, 2.5, 1); }
        else { cam.fov = vert ? 50 : 38; cam.position.set(-6 + vibra(0.2 * golpe), 2.4 + vibra(0.2 * golpe), 8); cam.lookAt(0, 1.5, 1.5); }
        texto(CAB);
      } else if (v === 'golpe') {
        cam.fov = vert ? 52 : 38; cam.position.set(-7.5 + vibra(0.15 * golpe), 3.4 + vibra(0.15 * golpe), 7.5); cam.lookAt(0, 1.6, 0.5);
        texto({ f: 'Al amanecer', t: 'Una ballena', s: 'chocó contra el casco' });
      } else if (v === 'agua') {
        cam.fov = vert ? 52 : 38; cam.position.set(K.lerp(-7, -5, k), 2.6, K.lerp(6, 5, k)); cam.lookAt(0, 1.2, 0);
        texto({ f: 'Paso 1', t: 'Se hunden', s: 'salvar lo que puedan' });
      } else {
        cam.fov = vert ? 55 : 40; cam.position.set(K.lerp(-5, -3.5, k), 3.0, K.lerp(11, 10, k)); cam.lookAt(0.5, 1.0, 3.5);
        texto({ f: 'Una balsa y un bote', t: 'Latas · agua · brújula', s: 'y algunos libros' });
      }
    } else {
      // balsa a la deriva
      K.flotarEnMar(mar, balsa, 0, 0, t, 1, 0.15);
      el.position.set(-0.35, balsa.position.y - 0.05, 0.1); el.rotation.y = v === 'hunde' ? Math.PI : 0.5;
      ella.position.set(0.45, balsa.position.y - 0.05, -0.15); ella.rotation.y = v === 'hunde' ? Math.PI : -0.4;
      ball.visible = false; espuma.forEach(e => e.material.opacity = 0);
      if (v === 'hunde') { velero.visible = true; const q = K.ease(k); K.flotarEnMar(mar, velero, 0, -14, t, 1, 0.5 + q * 7); velero.rotation.z = 0.2 + q * 0.5; }
      else velero.visible = false;
      if (og) { og.position.set(v === 'barco' ? K.lerp(-60, 30, k) : K.lerp(-30, -10, k), v === 'barco' ? -1 : 0, v === 'barco' ? -120 : -40); og.rotation.y = v === 'pesquero' ? (k > 0.6 ? (k - 0.6) * 3 : 0) : 0; }
      if (bengala) { bengala.position.set(-1.4, 1.8 + Math.min(1, t / 1.5) * 1.8, 0); bengala.scale.setScalar(2.5 + Math.sin(t * 25) * 0.4); }
      if (v === 'deriva') { cam.fov = vert ? 55 : 40; cam.position.set(Math.sin(t * 0.2) * 3, K.lerp(22, 8, K.ease(k)), K.lerp(9, 5, k)); cam.lookAt(0, 0, 0); texto({ f: '1973', t: '117 días', s: 'a la deriva en el Pacífico' }); }
      else if (v === 'hunde') { cam.fov = vert ? 50 : 36; cam.position.set(1.6, 3.4, 6.5); cam.lookAt(0, 1.0, -14); texto({ f: '4 de marzo de 1973', t: 'El Auralyn se hunde', s: 'para siempre' }); }
      else if (v === 'barco') { cam.fov = vert ? 55 : 40; cam.position.set(1.8, 3.2, 6.5); cam.lookAt(-0.5, 2.0, -20); texto({ f: 'Un barco a lo lejos', t: 'Bengalas', s: 'pero nadie los vio' }); }
      else { cam.fov = vert ? 55 : 40; cam.position.set(1.8, 3.2, 6.5); cam.lookAt(-6, 1.5, -30); texto({ f: '30 de junio de 1973', t: 'Weolmi 306', s: 'pesquero coreano' }); }
    }
    renderer.render(s, cam);
  };
}

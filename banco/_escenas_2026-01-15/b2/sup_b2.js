// Banco 2026-01-15 · b2 Aron Ralston (cañón Blue John, Utah, 2003). Cañón estrecho de arenisca con la roca encajada.
const CAB = { f: '26 de abril de 2003', t: 'Cañón Blue John', s: 'Utah · Estados Unidos' };

function canon(THREE, M, K, s, { noche = false, ancho = 1.3, largo = 60, alto = 18 } = {}) {
  M.cielo(s, noche ? '#04070f' : '#7fb2e0', noche ? '#0b1020' : '#f3d6a8');
  s.add(new THREE.HemisphereLight(noche ? 0x40507a : 0xffe8c8, noche ? 0x080604 : 0x6a3a20, noche ? 0.35 : 0.9));
  const sol = new THREE.DirectionalLight(noche ? 0x8090c0 : 0xfff0d0, noche ? 0.4 : 2.4); sol.position.set(4, 30, 6); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -12, right: 12, top: 20, bottom: -20, near: 1, far: 80 }); s.add(sol);
  const roca = M.matTex(M.TEX.roca(), [12, 4], 0xd88a50, { side: THREE.DoubleSide });
  for (const lado of [-1, 1]) {
    const g = new THREE.PlaneGeometry(largo, alto, 120, 40), pa = g.attributes.position;
    for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i) + alto / 2;
      pa.setZ(i, Math.sin(x * 0.45 + lado) * 0.35 + Math.sin(x * 1.7 + y * 0.8) * 0.08 + Math.sin(y * 2.2) * 0.06 + y * 0.025 + Math.max(0, 1.2 - y) * 0.15); }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, roca); m.rotation.y = -lado * Math.PI / 2; m.position.set(lado * ancho / 2 + lado * 0.0, alto / 2, 0);
    m.receiveShadow = true; m.castShadow = true; s.add(m);
  }
  M.caja(s, 8, 0.4, largo, 0, -0.2, 0, M.matTex(M.TEX.arena(), [4, 20], 0xb88a5a));
  const luzR = new THREE.PointLight(0xffb070, noche ? 0 : 6, 14, 1.5); luzR.position.set(0, 3, 0); s.add(luzR);   // rebote cálido
  return { sol, roca };
}
function piedra(THREE, M, roca) { const g = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 1), roca); g.scale.set(1.1, 0.95, 1.0); g.castShadow = true; return g; }

export async function escena(ctx, v) {
  const { THREE, M, K, W, H, renderer, scene: s, cam, texto, dur } = ctx;
  const vert = H > W;
  const noche = v === 'camara' || v === 'dia5';
  if (v === 'bajada') {
    K.desiertoNoche ? null : null;
    M.cielo(s, '#7fb2e0', '#f6dcb0'); s.fog = new THREE.Fog(0xf0d8b0, 30, 160);
    s.add(new THREE.HemisphereLight(0xffeedd, 0x8a5a30, 1.0)); const sol = new THREE.DirectionalLight(0xfff0d0, 2.6); sol.position.set(20, 40, 10); sol.castShadow = true; s.add(sol);
    M.caja(s, 300, 0.4, 300, 0, -0.2, 0, M.matTex(M.TEX.arena(), [60, 60], 0xc89a68));
    const roca = M.matTex(M.TEX.roca(), [8, 4], 0xc06a36, { flatShading: true });
    M.caja(s, 40, 20, 4, 0, 10, -4, roca);                              // pared de 20 m
    const cu = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 6), M.mat(0xd8462a)); s.add(cu);
    const p = await K.persona(s, 'Male_Adult_08', 'm_idle_nervous_01.max.fbx', 0, -1.6, 180);
    const camina = await K.clip(K.AX + 'm_walk_neutral_01.max.fbx'); let ca = false;
    const C = dur * 0.55;
    await K.esperar(s);
    return t => {
      if (t < C) { const k = t / C; p.position.set(0, K.lerp(14, 0, K.ease(k)), -1.6); p.userData.mixer.setTime(1 + t);
        const yb = p.position.y + 1.6; cu.scale.y = 20 - yb; cu.position.set(0.05, (20 + yb) / 2, -1.75);
        cam.fov = vert ? 58 : 42; cam.position.set(5, K.lerp(12, 3, k), 9); cam.lookAt(0, p.position.y + 1, -2);
        texto({ f: 'Paso 4', t: 'Con una sola mano', s: 'bajó una pared de 20 metros' });
      } else { if (!ca) { ca = true; K.cambiarClip(p, camina); p.rotation.y = 0; }
        const q = (t - C) / (dur - C); p.userData.mixer.setTime((t - C) * 1.0); p.position.set(0, 0, -1.6 + (t - C) * 0.9);
        cam.fov = vert ? 60 : 45; cam.position.set(K.lerp(3, 2, q), 1.6, p.position.z + 6); cam.lookAt(0, 1.2, p.position.z);
        texto({ f: 'Bajo el sol', t: 'Más de 10 km', s: 'débil y sin agua' });
      }
      renderer.render(s, cam);
    };
  }
  const { sol, roca } = canon(THREE, M, K, s, { noche });
  const anim = v === 'solo' ? K.AX + 'm_walk_neutral_01.max.fbx' : v === 'camara' ? 'm_take_picture.max.fbx' : 'm_knock_door.max.fbx';
  const p = await K.persona(s, 'Male_Adult_08', anim, 0, 0, v === 'solo' ? 180 : 90);
  // mochila
  const pie = piedra(THREE, M, roca); s.add(pie);
  const POS = new THREE.Vector3(0.62, 1.55, 0.35);                   // donde queda encajada (a la altura de la mano)
  pie.position.copy(POS);
  const polvo = M.polvo ? M.polvo(s, 50, 0xd8a878) : null;
  let cuerda = null;
  if (v === 'poleas') { cuerda = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 6, 6), M.mat(0x2a7ad8)); cuerda.position.set(0.55, 4.6, 0.35); s.add(cuerda);
    const anc = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.1, 0.1), M.mat(0x9a9a9a, { metalness: 0.7 })); anc.position.set(0.55, 7.6, 0.35); s.add(anc); }
  let luzCam = null, cami = null;
  if (v === 'camara') { cami = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.06), M.mat(0x151515)); s.add(cami); luzCam = new THREE.PointLight(0xff3030, 1.2, 2); s.add(luzCam);
    const luna = new THREE.PointLight(0x9aaad8, 6, 20, 1.2); luna.position.set(-1, 8, 2); s.add(luna); }
  if (v === 'dia5') { const al = new THREE.PointLight(0xffa070, 8, 16, 1.4); al.position.set(0.5, 10, -3); s.add(al); }
  await K.esperar(s);
  const vibra = a => (Math.random() - 0.5) * a;
  return t => {
    const k = t / dur;
    if (v === 'gancho' || v === 'roca') {
      // baja apoyándose; la roca se suelta, rueda y le atrapa la mano contra la pared
      const tc = dur * (v === 'gancho' ? 0.45 : 0.55);
      p.userData.mixer.setTime(Math.min(3.0, 1.2 + t * (1.8 / tc)));
      const q = Math.min(1, Math.max(0, (t - tc * 0.5) / (tc * 0.5)));
      pie.position.set(POS.x + K.lerp(0.4, 0, q), POS.y + K.lerp(1.1, 0, q * q), POS.z); pie.rotation.z = q * 1.4;
      const golpe = t > tc ? Math.max(0, 1 - (t - tc) * 2.5) : 0;
      if (polvo && M.moverPolvo) M.moverPolvo(polvo, POS.x, POS.z, golpe * 2, t);
      if (t < tc) { cam.fov = vert ? 55 : 40; cam.position.set(-0.3, K.lerp(5.5, 2.4, K.ease(t / tc)), K.lerp(-5, -3.2, t / tc)); cam.lookAt(0.3, 1.4, 0.2); }
      else { cam.fov = vert ? 40 : 30; cam.position.set(-0.35 + vibra(0.08 * golpe), 1.75 + vibra(0.08 * golpe), -1.5); cam.lookAt(0.55, 1.45, 0.3); }
      texto(v === 'gancho' ? CAB : { f: 'Una roca de 360 kilos', t: 'Se movió', s: 'y le atrapó la mano' });
    } else if (v === 'solo') {
      p.userData.mixer.setTime(t); p.position.z = 6 - t * 0.9; pie.position.set(0.3, 1.6, -6);
      cam.fov = vert ? 50 : 38; cam.position.set(0, K.lerp(17, 12, k), K.lerp(12, 8, k)); cam.lookAt(0, 0.5, p.position.z - 2);
      texto({ f: 'Nadie sabía dónde estaba', t: '127 horas', s: 'Cañón Blue John · Utah' });
    } else if (v === 'aplasta' || v === 'navaja' || v === 'poleas') {
      p.userData.mixer.setTime(3.0 + Math.sin(t * (v === 'aplasta' ? 9 : 5)) * 0.05);
      p.position.x = (v === 'aplasta' ? Math.sin(t * 7) * 0.03 : 0);
      if (polvo && M.moverPolvo) M.moverPolvo(polvo, POS.x, POS.z, v === 'navaja' ? 0.6 + 0.4 * Math.sin(t * 12) : 0.1, t);
      if (cuerda) { cuerda.scale.y = 1; pie.position.y = POS.y + Math.max(0, Math.sin(t * 3)) * 0.01; }
      const cams = { aplasta: [[-0.35, 1.7, -2.2], [-0.3, 1.65, -1.7]], navaja: [[-0.25, 1.75, -1.3], [-0.2, 1.65, -0.9]], poleas: [[-0.4, 0.9, -2.6], [-0.35, 1.1, -2.2]] }[v];
      cam.fov = vert ? (v === 'poleas' ? 62 : 50) : 36; const a = cams[0], b = cams[1];
      cam.position.set(K.lerp(a[0], b[0], k), K.lerp(a[1], b[1], k), K.lerp(a[2], b[2], k)); cam.lookAt(0.35, v === 'poleas' ? 3.0 : 1.5, 0.3);
      texto({ aplasta: { f: 'Empuja · tira · grita', t: 'No se mueve', s: 'ni un centímetro' }, navaja: { f: 'Paso 2', t: 'Picar la roca', s: 'con una navaja barata' }, poleas: { f: 'Paso 3', t: 'Cuerdas y poleas', s: 'con su equipo de escalada' } }[v]);
    } else if (v === 'camara') {
      p.userData.mixer.setTime(1.0 + Math.min(t, 1.2));
      const mano = p.getObjectByName('Bip01_R_Hand'); if (mano) { mano.getWorldPosition(cami.position); cami.position.y += 0.05; luzCam.position.copy(cami.position); }
      luzCam.intensity = (t % 1) < 0.5 ? 1.5 : 0;
      cam.fov = vert ? 48 : 34; cam.position.set(-0.4, 1.7, K.lerp(-2.0, -1.6, k)); cam.lookAt(0.2, 1.5, 0.2);
      texto({ f: 'De noche, a oscuras', t: 'Mensajes de despedida', s: 'grabados para su familia' });
    } else {   // dia5
      p.userData.mixer.setTime(3.0); K.mirarArriba(p, -25);
      cam.fov = vert ? 50 : 36; cam.position.set(-0.4, K.lerp(2.9, 2.3, k), K.lerp(-2.2, -1.6, k)); cam.lookAt(0.3, 1.3, 0.2);
      texto({ f: 'Quinto día', t: 'Una decisión terrible', s: 'para salvar su vida' });
    }
    renderer.render(s, cam);
  };
}

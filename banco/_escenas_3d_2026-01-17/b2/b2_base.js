// Rescate de Jessica McClure (Midland, Texas, 1987). V: 0 enganche, 4 corte 7 m, 8 plan pozo+túnel, 10 roca dura,
// 19 O'Donnell en el túnel, 21 la sacan (multitud).
const V = __V__;
export async function montar({ THREE, M, K, W, H, renderer, scene: sc, cam, texto, dur }) {
  const vert = H > W;
  const noche = V === 0 || V === 21 || V === 10;
  const tierra = M.matTex(M.TEX.arena(), [12, 12], 0x8a7a62), pasto = M.mat(0x6b6a45, { roughness: 1 });
  // ---------- patio de noche (o tarde) ----------
  const patio = () => {
    if (noche) { M.cielo(sc, '#04060c', '#1a2030'); sc.fog = new THREE.FogExp2(0x0b0f18, 0.022); sc.add(new THREE.HemisphereLight(0x6070a0, 0x201810, 0.5)); }
    else { M.cielo(sc, '#8fb0d0', '#e8d8b8'); sc.fog = new THREE.Fog(0xd8cdb8, 40, 160); M.luces(sc, { sol: 2.4, dir: [10, 16, 6] }); }
    M.caja(sc, 120, 0.2, 120, 0, -0.1, 0, tierra);
    for (let i = 0; i < 30; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(1 + Math.random() * 2, 10), pasto); m.rotation.x = -Math.PI / 2; m.position.set((Math.random() - 0.5) * 40, 0.01, (Math.random() - 0.5) * 40); sc.add(m); }
    // casa sencilla de un piso
    M.caja(sc, 14, 3.2, 9, -2, 1.6, -14, M.mat(0xc8b89a)); const techo = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 8.5, 2.2, 4, 1), M.mat(0x5a4a3c)); techo.rotation.y = Math.PI / 4; techo.scale.set(1.25, 1, 0.85); techo.position.set(-2, 4.3, -14); sc.add(techo);
    for (const x of [-6, -2, 2]) M.caja(sc, 1.4, 1.2, 0.1, x, 1.8, -9.45, noche ? K.emis(0xffc070, 0.8) : M.mat(0x2a3440));
    for (let x = -20; x <= 20; x += 2.5) M.caja(sc, 0.08, 1.3, 0.08, x, 0.65, 9, M.mat(0x888888, { metalness: 0.6 }));
    M.caja(sc, 40, 0.05, 0.05, 0, 1.3, 9, M.mat(0x888888, { metalness: 0.6 }), false);
    // boca del pozo (20 cm) y pozo paralelo con la torre
    const boca = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.12, 20), M.mat(0x5a5a58, { metalness: 0.5 })); boca.position.set(0, 0.06, 0); sc.add(boca);
    const h = new THREE.Mesh(new THREE.CircleGeometry(0.1, 20), new THREE.MeshBasicMaterial({ color: 0x000000 })); h.rotation.x = -Math.PI / 2; h.position.y = 0.125; sc.add(h);
    const rig = K.torrePerforacion(sc, 3, -0.6, { alto: 11 }); rig.g.traverse(o => { if (o.isMesh && o.material.color && o.material.color.getHex() === 0xd8a020) o.visible = false; }); if (V === 21) rig.g.visible = false;
    const hoyo = new THREE.Mesh(new THREE.CircleGeometry(0.45, 20), new THREE.MeshBasicMaterial({ color: 0x050403 })); hoyo.rotation.x = -Math.PI / 2; hoyo.position.set(3, 0.02, -0.6); sc.add(hoyo);
    for (let i = 0; i < 20; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2 + Math.random() * 0.4, 0), M.mat(0x7a6a55)); r.position.set(-4 - Math.random() * 3, 0.1, -3 + Math.random() * 3); sc.add(r); }
    // reflectores
    if (noche) for (const [x, z] of [[-6, 5], [7, 4], [-5, -6]]) {
      M.caja(sc, 0.12, 4, 0.12, x, 2, z, M.mat(0x333333)); M.caja(sc, 0.8, 0.5, 0.3, x, 4, z, K.emis(0xfff4d8, 3), false);
      const l = new THREE.SpotLight(0xfff0d8, 70, 40, 0.75, 0.6, 1.3); l.position.set(x, 4, z); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); const tg = new THREE.Object3D(); tg.position.set(0.8, 0, -0.3); sc.add(tg); l.target = tg; sc.add(l);
      K.cono(sc, x, 4, z, 6, 2.4, 0xfff0d0, 0.04, [0, 0, 0]);
    }
    return rig;
  };
  // ---------- corte de la tierra (vista de lado) ----------
  const corte = () => {
    M.cielo(sc, '#0d1016', '#1c2230'); sc.add(new THREE.HemisphereLight(0xc8c0b0, 0x403020, 1.1));
    const d = new THREE.DirectionalLight(0xfff2e0, 1.4); d.position.set(3, 10, 10); sc.add(d);
    const capas = [[0, 1.2, 0x8a6a48], [1.2, 3.5, 0xa88a62], [3.5, 6.0, 0x9c8a70], [6.0, 14, 0x7d766c]];
    for (const [a, b, c] of capas) M.caja(sc, 40, b - a, 6, 0, -(a + b) / 2, -3, M.matTex(c === 0x7d766c ? M.TEX.roca() : M.TEX.arena(), [8, 2], c));
    M.caja(sc, 40, 0.15, 30, 0, 0.07, -18, M.mat(0x6b6a45));
    const negro = new THREE.MeshBasicMaterial({ color: 0x060504 });
    const pozo = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 7), negro); pozo.position.set(0, -3.5, 0.02); sc.add(pozo);
    const luz = K.brilloSprite('#ffd890', 0.9, 0.9); luz.position.set(0, -6.8, 0.1); sc.add(luz);
    const paralelo = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1), negro); paralelo.position.set(2.2, -0.5, 0.02); sc.add(paralelo);
    const tunel = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.7), negro); tunel.position.set(1.1, -7, 0.025); sc.add(tunel);
    // regla de profundidad
    const marca = new THREE.Group(); sc.add(marca);
    M.caja(marca, 0.04, 7, 0.02, -0.9, -3.5, 0.05, K.emis(0xff8a1e, 1.2), false);
    for (let y = 0; y <= 7; y++) M.caja(marca, 0.22, 0.03, 0.02, -0.9, -y, 0.05, K.emis(0xff8a1e, 1.2), false);
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#ff8a1e'; g.font = 'bold 90px sans-serif'; g.fillText('7 m', 20, 100);
    const etq = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true })); etq.position.set(-1.8, -3.5, 0.06); marca.add(etq);
    return { paralelo, tunel, luz, pozo, marca };
  };
  let rig = null, cc = null, gente = [], prota = null, casco = null, bulto = null;
  if (V === 0 || V === 10 || V === 21) rig = patio();
  if (V === 4 || V === 8) cc = corte();
  if (V === 0) {
    for (const [q, x, z, gi, a] of [['Fire_Male_01', -0.8, 0.5, 120, 'm_crouch_idle.max.fbx'], ['Medical_Male_01', 1.3, -1.4, 250, 'm_idle_nervous_01.max.fbx'],
      ['Police_Male_02', -1.6, -1.0, 70, 'm_idle_look_around_01.max.fbx'], ['Construction_Male_01', 4.4, 1.2, 230, 'm_work_mid.max.fbx'], ['Female_Adult_03', -3, 2.4, 140, 'f_idle_nervous_01.max.fbx']])
      gente.push(await K.persona(sc, q, a, x, z, gi));
  }
  if (V === 10) for (const [q, x, z, gi, a] of [['Construction_Male_01', 1.9, 0.4, 110, 'm_work_mid.max.fbx'], ['Construction_Male_02', 4.2, 0.9, 220, 'm_idle_look_around_02.max.fbx'], ['Fire_Male_01', 0.2, 2.2, 160, 'm_idle_nervous_02.max.fbx']])
    gente.push(await K.persona(sc, q, a, x, z, gi));
  if (V === 21) {
    let i = 0; for (const [q, a] of [['Male_Adult_02', 'm_cheer_01'], ['Female_Adult_01', 'f_cheer_01'], ['Fire_Male_01', 'm_claphands_01'], ['Police_Male_01', 'm_cheer_01'], ['Female_Adult_05', 'f_claphands_01'],
      ['Construction_Male_02', 'm_cheer_01'], ['Male_Adult_07', 'm_claphands_01'], ['Medical_Female_01', 'f_cheer_01'], ['Construction_Male_01', 'm_cheer_01']]) {
      const ang = -1.5 + i * 0.37, r = 4.2 + (i % 2) * 1.4; gente.push(await K.persona(sc, q, a + '.max.fbx', 3 + Math.sin(ang) * r, -0.6 - Math.cos(ang) * r, -ang * 180 / Math.PI)); i++; }
    prota = await K.persona(sc, 'Medical_Male_01', 'm_idle_neutral_01.max.fbx', 3, -0.6, 0);
    bulto = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.28, 6, 12), M.mat(0xeeeeea)); bulto.rotation.z = Math.PI / 2; sc.add(bulto);
  }
  if (V === 19) { // túnel horizontal estrecho, iluminado por la linterna
    sc.background = new THREE.Color(0x020202); sc.fog = new THREE.FogExp2(0x0a0806, 0.06); sc.add(new THREE.HemisphereLight(0x8a7e70, 0x0c0a08, 1.0)); const lc = new THREE.PointLight(0xffd8a0, 25, 8, 1.2); lc.position.set(0.3, 1.2, 1.2); sc.add(lc);
    const roca = M.matTex(M.TEX.roca(), [6, 2], 0x8a7a68);
    const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 14, 18, 1, true), M.mat(0x9a8670, { roughness: 1 })); tubo.material.side = THREE.BackSide; tubo.rotation.x = Math.PI / 2; tubo.position.set(0, 0.8, -4); sc.add(tubo);
    prota = await K.persona(sc, 'Medical_Male_01', 'm_crouch_idle.max.fbx', 0, 0, 180);
    casco = K.cascoMinero(sc, prota, { color: 0xe8e8e8, potencia: 40 });
    const fin = K.brilloSprite('#ffd27a', 1.0, 0.7); fin.position.set(0, 0.5, -10); sc.add(fin);
  }
  await K.esperar(sc);
  return t => {
    const k = t / dur; rig?.mover(t);
    gente.forEach((p, i) => p.userData.mixer.setTime(t + i * 0.7));
    if (V === 0) {
      if (k < 0.62) { const q = K.ease(k / 0.62); cam.fov = vert ? 52 : 38;
        cam.position.set(K.lerp(-9, -2.6, q), K.lerp(7, 2.4, q), K.lerp(12, 4.2, q)); cam.lookAt(0.6, 0.6, -0.4);
      } else { const q = K.ease((k - 0.62) / 0.38); cam.fov = vert ? 40 : 30; cam.position.set(K.lerp(0.9, 0.5, q), K.lerp(1.3, 0.8, q), K.lerp(2.6, 1.7, q)); cam.lookAt(-0.1, 0.2, 0); }
      texto({ f: '14 de octubre de 1987', t: 'ATRAPADA EN UN POZO', s: 'Midland · Texas, EE. UU.' });
    } else if (V === 4) {
      cam.fov = vert ? 50 : 36; cam.position.set(-0.6, K.lerp(0.5, -3.4, K.ease(k)), K.lerp(7, 13, K.ease(k))); cam.lookAt(-0.6, K.lerp(-1, -3.8, K.ease(k)), 0);
      cc.luz.material.opacity = 0.6 + 0.3 * Math.sin(t * 3);
      texto({ f: 'Un hueco de 20 centímetros', t: '7 METROS BAJO TIERRA', s: 'Ningún adulto cabía' });
    } else if (V === 8) {
      const p = Math.min(1, k / 0.6), q = Math.max(0, (k - 0.6) / 0.35); const prof = 0.5 + 7.3 * p;
      cc.paralelo.scale.y = prof; cc.paralelo.position.y = -prof / 2; cc.tunel.visible = q > 0; cc.tunel.scale.x = Math.max(0.01, Math.min(1, q) * 2.2); cc.tunel.position.x = 2.2 - Math.min(1, q) * 1.1;
      cc.marca.visible = false; cam.fov = vert ? 52 : 38; cam.position.set(1.1, -3.6, 11); cam.lookAt(1.1, -3.8, 0);
      texto({ f: 'El plan de los rescatistas', t: 'POZO PARALELO + TÚNEL', s: 'Cavar al lado y entrar de costado' });
    } else if (V === 10) {
      cam.fov = vert ? 48 : 34; const q = K.ease(k);
      cam.position.set(K.lerp(-3.5, -2.0, q) + Math.sin(t * 40) * 0.02, K.lerp(2.6, 1.8, q), K.lerp(6, 4, q)); cam.lookAt(3, K.lerp(2.2, 0.6, q), -0.6);
      texto({ f: 'Debajo del patio', t: 'ROCA DURA', s: 'Avanzaban centímetros por hora' });
    } else if (V === 19) {
      const z = K.lerp(0, -3.2, k); prota.position.set(0, 0, z); prota.userData.mixer.setTime(t * 0.6); casco.seguir();
      cam.fov = vert ? 56 : 40; cam.position.set(0.25, 0.75, z + 2.2); cam.lookAt(0, 0.45, z - 1.5);
      texto({ f: "Robert O'Donnell · paramédico", t: 'SE ARRASTRÓ POR EL TÚNEL', s: 'Casi a oscuras, sin espacio para girar' });
    } else if (V === 21) {
      const sube = K.ease(Math.min(1, k / 0.45)); prota.position.set(3, K.lerp(-1.7, 0.05, sube), -0.6); prota.userData.mixer.setTime(t);
      const mano = prota.getObjectByName('Bip01_R_Hand'); prota.updateMatrixWorld(true);
      const v = new THREE.Vector3(); (prota.getObjectByName('Bip01_Spine2') || prota).getWorldPosition(v); bulto.position.set(v.x, v.y - 0.05, v.z + 0.28);
      cam.fov = vert ? 50 : 36; cam.position.set(K.lerp(3.4, 4.0, k), K.lerp(2.6, 3.0, k), K.lerp(5.6, 6.8, k)); cam.lookAt(3, 0.9, -0.6);
      texto({ f: '16 de octubre · 58 horas después', t: 'LA SACARON VIVA', s: 'Midland · Texas' });
    }
    renderer.render(sc, cam);
  };
}

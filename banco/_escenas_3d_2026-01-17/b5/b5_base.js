// WannaCry y Marcus Hutchins (12 de mayo de 2017). V: 0 enganche (pantallas se ponen rojas en un hospital),
// 4 la pantalla del rescate, 9 médicos escriben a mano, 11 Marcus en su cuarto, 15 compra la dirección, 17 globo: contagios se frenan.
const V = __V__;
export async function montar({ THREE, M, K, W, H, renderer, scene: sc, cam, texto, dur }) {
  const vert = H > W;
  // pantalla con lienzo
  const pantalla = (par, w, h, x, y, z, giro = 0) => {
    const cv = document.createElement('canvas'); cv.width = 640; cv.height = Math.round(640 * h / w); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
    const marco = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, h + 0.04, 0.03), M.mat(0x111214, { roughness: 0.4 })); marco.position.set(x, y, z); marco.rotation.y = giro; par.add(marco);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); m.position.set(0, 0, 0.017); marco.add(m);
    const pie = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.25, 0.06), M.mat(0x111214)); pie.position.set(0, -h / 2 - 0.12, -0.03); marco.add(pie);
    const luz = new THREE.PointLight(0x88aaff, 0.8, 2.5, 1.6); luz.position.set(0, 0, 0.35); marco.add(luz);
    return { cv, g: cv.getContext('2d'), tx, luz, W: cv.width, H: cv.height };
  };
  const rojo = (p, t, k = 1, grande = false) => {   // pantalla de rescate genérica (texto inventado, sin datos reales)
    const g = p.g, w = p.W, h = p.H; g.fillStyle = '#8a0b0b'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#b51414'; g.fillRect(0, 0, w, h * 0.16); g.fillStyle = '#fff'; g.font = `bold ${Math.round(h * 0.09)}px sans-serif`; g.fillText('¡Tus archivos están bloqueados!', w * 0.04, h * 0.11);
    g.fillStyle = '#ffd84a'; g.font = `bold ${Math.round(h * 0.075)}px sans-serif`; g.fillText('Paga $300 en bitcoin', w * 0.38, h * 0.32);
    g.fillStyle = '#fff'; g.font = `${Math.round(h * 0.045)}px sans-serif`;
    ['El pago sube en 3 días.', 'En 7 días tus archivos', 'se perderán para siempre.'].forEach((l, i) => g.fillText(l, w * 0.38, h * (0.45 + i * 0.08)));
    // candado y cuenta regresiva
    g.strokeStyle = '#fff'; g.lineWidth = h * 0.025; g.beginPath(); g.arc(w * 0.18, h * 0.4, h * 0.09, Math.PI, 0); g.stroke(); g.fillStyle = '#ffd84a'; g.fillRect(w * 0.1, h * 0.4, w * 0.16, h * 0.2);
    const s = Math.max(0, 259199 - Math.floor(t)); const hh = Math.floor(s / 3600), mm = Math.floor(s / 60) % 60, ss = s % 60;
    g.fillStyle = '#000'; g.fillRect(w * 0.05, h * 0.7, w * 0.26, h * 0.12); g.fillStyle = '#ff5050'; g.font = `bold ${Math.round(h * 0.07)}px monospace`;
    g.fillText(`${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, w * 0.065, h * 0.79);
    p.tx.needsUpdate = true; p.luz.color.setHex(0xff3030); p.luz.intensity = 1.6;
  };
  const normal = (p, t, i = 0) => { const g = p.g; g.fillStyle = '#e8eef4'; g.fillRect(0, 0, p.W, p.H); g.fillStyle = '#1d5aa0'; g.fillRect(0, 0, p.W, p.H * 0.12);
    for (let j = 0; j < 8; j++) { g.fillStyle = j % 2 ? '#c8d4e0' : '#dde5ee'; g.fillRect(p.W * 0.05, p.H * (0.2 + j * 0.09), p.W * (0.5 + 0.4 * Math.abs(Math.sin(j + i))), p.H * 0.06); }
    p.tx.needsUpdate = true; p.luz.color.setHex(0xbfd8ff); p.luz.intensity = 0.8; };
  let gente = [], pant = [], prota = null;
  // ---------- hospital (oficina de admisión) ----------
  if (V === 0 || V === 4 || V === 9) {
    sc.background = new THREE.Color(0x1a1d22); sc.add(new THREE.HemisphereLight(0xeef4ff, 0x40403a, 0.45));
    M.caja(sc, 18, 0.1, 14, 0, -0.05, 0, M.mat(0xb8c2c0, { roughness: 0.4 })); M.caja(sc, 18, 3, 0.2, 0, 1.5, -3.5, M.mat(0xd8e4e0)); M.caja(sc, 0.2, 3, 14, -6, 1.5, 0, M.mat(0xc8d8d4));
    M.caja(sc, 18, 0.4, 0.22, 0, 1.0, -3.38, M.mat(0x3a8a7a));
    for (let i = 0; i < 3; i++) { M.caja(sc, 1.6, 0.06, 0.4, -3 + i * 3, 2.95, 0, K.emis(0xf6faff, 2), false); const l = new THREE.PointLight(0xeef4ff, 2.5, 8, 1.4); l.position.set(-3 + i * 3, 2.6, 0); sc.add(l); }
    const madera = M.mat(0xd8d0c0);
    for (let i = 0; i < 4; i++) { const x = -4.2 + i * 2.2; M.caja(sc, 1.8, 0.05, 0.8, x, 0.75, -2.4, madera); M.caja(sc, 1.8, 0.72, 0.05, x, 0.37, -2.78, M.mat(0xa8a090));
      pant.push(pantalla(sc, 0.55, 0.34, x, 1.15, -2.55)); }
    // letrero de urgencias
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 96; const g = cv.getContext('2d'); g.fillStyle = '#1d5aa0'; g.fillRect(0, 0, 512, 96); g.fillStyle = '#fff'; g.font = 'bold 54px sans-serif'; g.fillText('URGENCIAS', 110, 68);
    const le = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.45), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv) })); le.position.set(0.5, 2.45, -3.38); sc.add(le);
    if (V === 0) for (const [q, a, x, z, gi] of [['Medical_Female_01', 'f_idle_nervous_01', -4.0, -1.5, 180], ['Medical_Male_01', 'm_idle_scratch_head_01', 0.5, -1.4, 170], ['Business_Female_02', 'f_gestic_talk_nervous_01', 2.6, -0.6, 220], ['Male_Adult_10', 'm_cell_phone_talk_01', -1.8, 0.8, 140]])
      gente.push(await K.persona(sc, q, a + '.max.fbx', x, z, gi));
    if (V === 9) { for (const [q, a, x, gi] of [['Medical_Female_01', 'f_sit_table_idle_neutral_01', -2.1, 180], ['Medical_Male_01', 'm_work_table', 0.1, 180]]) {
        gente.push(await K.persona(sc, q, a + '.max.fbx', x, -1.6, gi)); M.caja(sc, 0.5, 0.08, 0.5, x, 0.44, -1.6, M.mat(0x2a4a6a)); }
      for (const x of [-2.1, 0.1]) for (let k2 = 0; k2 < 3; k2++) M.caja(sc, 0.3, 0.01, 0.22, x - 0.1 + k2 * 0.03, 0.79 + k2 * 0.012, -2.15, M.mat(0xf6f2e8), false);
      const lap = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.16, 6), M.mat(0xf0c020)); lap.rotation.z = 1.2; lap.position.set(-2.0, 0.8, -2.1); sc.add(lap);
    }
  }
  // ---------- cuarto de Marcus ----------
  if (V === 11 || V === 15) {
    sc.background = new THREE.Color(0x07080c); sc.add(new THREE.HemisphereLight(0x5a6a90, 0x101014, 0.35));
    M.caja(sc, 8, 0.1, 8, 0, -0.05, 0, M.mat(0x5a4a3c)); M.caja(sc, 8, 3, 0.1, 0, 1.5, -2.2, M.mat(0x6a7080)); M.caja(sc, 0.1, 3, 8, -3, 1.5, 0, M.mat(0x626a78));
    M.caja(sc, 0.05, 1.2, 1.4, -2.94, 1.8, 0.6, K.emis(0xc8d8f0, 0.6), false); // ventana de día nublado
    M.caja(sc, 2.4, 0.05, 0.8, 0.2, 0.75, -1.65, M.mat(0x222226)); for (const x of [-0.9, 1.3]) M.caja(sc, 0.05, 0.75, 0.7, x, 0.375, -1.65, M.mat(0x222226));
    pant.push(pantalla(sc, 0.62, 0.36, -0.45, 1.2, -1.85, 0.35), pantalla(sc, 0.62, 0.36, 0.2, 1.2, -1.95), pantalla(sc, 0.62, 0.36, 0.85, 1.2, -1.85, -0.35));
    M.caja(sc, 0.45, 0.03, 0.15, 0.2, 0.79, -1.35, M.mat(0x1a1a1a)); M.caja(sc, 2, 0.5, 1.0, 2.6, 0.25, 1.0, M.mat(0x3a4a6a)); // cama
    prota = await K.persona(sc, 'Male_Adult_09', V === 15 ? 'm_sit_table_idle_look_around.max.fbx' : 'm_sit_table_idle_neutral_01.max.fbx', 0.2, -0.95, 180);
    M.caja(sc, 0.5, 0.05, 0.5, 0.2, 0.47, -0.95, M.mat(0x222226)); M.caja(sc, 0.5, 0.6, 0.06, 0.2, 0.8, -0.68, M.mat(0x222226));
  }
  // ---------- globo terrestre con contagios ----------
  let puntos = [];
  if (V === 17) {
    sc.background = new THREE.Color(0x02040a); sc.add(new THREE.HemisphereLight(0x8090c0, 0x101018, 0.7)); const d = new THREE.DirectionalLight(0xffffff, 1.6); d.position.set(5, 3, 6); sc.add(d);
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512; const g = cv.getContext('2d'); g.fillStyle = '#0d2a4a'; g.fillRect(0, 0, 1024, 512);
    g.fillStyle = '#2a5a3a';   // continentes simplificados (manchas)
    for (const [x, y, rx, ry] of [[250, 150, 120, 70], [300, 330, 60, 110], [520, 130, 70, 50], [560, 270, 70, 110], [720, 150, 170, 80], [830, 360, 60, 40], [470, 120, 30, 25]]) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }
    const globo = new THREE.Mesh(new THREE.SphereGeometry(2, 64, 32), new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(cv), roughness: 0.7 })); sc.add(globo); globo.userData.esGlobo = true;
    let s = 3; const az = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    const cont = [[250, 150, 120, 70], [300, 330, 60, 110], [520, 130, 70, 50], [560, 270, 70, 110], [720, 150, 170, 80], [830, 360, 60, 40], [470, 120, 30, 25]];
    for (let i = 0; i < 260; i++) { const c = cont[Math.floor(az() * cont.length)]; const a = az() * 6.28, r = Math.sqrt(az());
      const u = (c[0] + Math.cos(a) * c[2] * r) / 1024, v = (c[1] + Math.sin(a) * c[3] * r) / 512; const lon = u * Math.PI * 2, lat = Math.PI / 2 - v * Math.PI;
      const sp = K.brilloSprite('#ff3030', 0.18, 0.9); const p = new THREE.Vector3(-Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)).multiplyScalar(2.02);
      sp.position.copy(p); sp.userData = { orden: az() }; globo.add(sp); puntos.push(sp); }
    puntos.globo = globo;
  }
  await K.esperar(sc);
  return t => {
    const k = t / dur; gente.forEach((p, i) => p.userData.mixer.setTime(t + i * 0.8)); prota?.userData.mixer.setTime(t);
    if (V === 0) {
      pant.forEach((p, i) => (t > dur * (0.15 + i * 0.12) ? rojo(p, t) : normal(p, t, i)));
      const q = K.ease(k); const sh = t > dur * 0.15 ? 0.015 : 0;
      cam.fov = vert ? 50 : 36; cam.position.set(K.lerp(3.2, 1.4, q) + Math.sin(t * 31) * sh, K.lerp(2.1, 1.55, q), K.lerp(2.6, 0.4, q)); cam.lookAt(K.lerp(-1, -1.2, q), 1.1, -2.4);
      texto({ f: '12 de mayo de 2017', t: 'PANTALLAS EN ROJO', s: 'Hospitales del Reino Unido' });
    } else if (V === 4) {
      pant.forEach((p, i) => rojo(p, t + i * 7));
      const q = K.ease(k); cam.fov = vert ? 40 : 28; cam.position.set(K.lerp(0.55, 0.3, q), 1.2, K.lerp(-1.0, -1.7, q)); cam.lookAt(0.2, 1.15, -2.55);
      texto({ f: 'El mensaje', t: '300 DÓLARES EN BITCOIN', s: 'O pierdes todos tus archivos' });
    } else if (V === 9) {
      pant.forEach((p, i) => rojo(p, t + i * 9));
      const q = K.ease(k); cam.fov = vert ? 46 : 32; cam.position.set(K.lerp(-3.4, -2.6, q), K.lerp(2.0, 1.75, q), K.lerp(0.4, -0.3, q)); cam.lookAt(-1.4, 0.85, -2.0);
      texto({ f: 'Sin computadoras', t: 'A MANO, CON PAPEL Y LÁPIZ', s: 'Operaciones canceladas · ambulancias desviadas' });
    } else if (V === 11) {
      pant.forEach((p, i) => { const g = p.g; g.fillStyle = '#0a0f18'; g.fillRect(0, 0, p.W, p.H); g.fillStyle = ['#5ac8ff', '#7dffa8', '#ffb050'][i];
        for (let j = 0; j < 9; j++) g.fillRect(p.W * 0.05, p.H * (0.08 + j * 0.1), p.W * (0.25 + 0.6 * Math.abs(Math.sin(j * 3.1 + i + Math.floor(t * 3)))), p.H * 0.04); p.tx.needsUpdate = true; p.luz.color.setHex(0x7fb8ff); });
      const q = K.ease(k); cam.fov = vert ? 44 : 30; cam.position.set(K.lerp(-1.8, -1.2, q), K.lerp(1.9, 1.5, q), K.lerp(1.6, 0.6, q)); cam.lookAt(0.2, 1.05, -1.4);
      texto({ f: 'Marcus Hutchins · 22 años', t: 'DESDE SU HABITACIÓN', s: 'Ilfracombe · Inglaterra' });
    } else if (V === 15) {
      const ok = k > 0.45;
      pant.forEach((p, i) => { const g = p.g; g.fillStyle = '#0a0f18'; g.fillRect(0, 0, p.W, p.H);
        if (i === 1) { g.fillStyle = ok ? '#2aa85a' : '#1d4a80'; g.fillRect(p.W * 0.1, p.H * 0.3, p.W * 0.8, p.H * 0.4); g.fillStyle = '#fff'; g.font = `bold ${Math.round(p.H * 0.1)}px sans-serif`;
          g.fillText(ok ? 'DIRECCIÓN REGISTRADA ✓' : 'Registrando dirección…', p.W * 0.14, p.H * 0.48); g.font = `${Math.round(p.H * 0.08)}px sans-serif`; g.fillText('Costo: unos 10 dólares', p.W * 0.14, p.H * 0.62); }
        else { g.fillStyle = '#5ac8ff'; for (let j = 0; j < 9; j++) g.fillRect(p.W * 0.05, p.H * (0.08 + j * 0.1), p.W * (0.3 + 0.5 * Math.abs(Math.sin(j * 2.3 + i))), p.H * 0.04); }
        p.tx.needsUpdate = true; });
      const q = K.ease(k); cam.fov = vert ? 40 : 28; cam.position.set(K.lerp(1.2, 0.7, q), K.lerp(1.55, 1.4, q), K.lerp(0.2, -0.4, q)); cam.lookAt(0.15, 1.15, -1.9);
      texto({ f: 'Solo quería medir el virus', t: 'LA COMPRÓ POR 10 DÓLARES', s: 'Una dirección de internet sin sentido' });
    } else if (V === 17) {
      puntos.globo.rotation.y = -1.2 + t * 0.12;
      const crece = Math.min(1, k / 0.55) * 0.85, apaga = Math.max(0, (k - 0.55) / 0.4);
      puntos.forEach(sp => { const on = sp.userData.orden < crece; sp.visible = on; sp.material.opacity = apaga > 0 ? 0.55 : 0.9; sp.scale.setScalar(apaga > 0 ? 0.16 : 0.18 + 0.06 * Math.sin(t * 8 + sp.userData.orden * 20)); });
      cam.fov = vert ? 48 : 34; cam.position.set(0, 0.6, K.lerp(9.5, 8, K.ease(k))); cam.lookAt(0, 0, 0);
      texto({ f: apaga > 0 ? 'Sin saberlo, lo había apagado' : 'Más de 150 países', t: apaga > 0 ? 'EL VIRUS SE DETUVO' : 'SE EXTENDÍA SOLO', s: apaga > 0 ? 'Un interruptor de apagado escondido' : 'Miles de computadoras por minuto' });
    }
    renderer.render(sc, cam);
  };
}

// Monte Santa Helena (18 de mayo de 1980). V: 0 enganche (la montaña explota de lado), 4 el abultamiento crece,
// 6 Harry Truman en su hostería, 8 David Johnston vigila, 9 terremoto y deslizamiento, 13 la nube avanza hacia Coldwater.
const V = __V__;
export async function montar({ THREE, M, K, W, H, renderer, scene: sc, cam, texto, dur }) {
  cam.far = 9000; cam.near = 0.5; const vert = H > W;
  M.cielo(sc, '#5d86c0', '#dfe8f0'); sc.fog = new THREE.Fog(0xcfd8e2, 400, 5200);
  sc.add(new THREE.HemisphereLight(0xe8f0ff, 0x4a5040, 1.1));
  const sol = new THREE.DirectionalLight(0xfff4e4, 2.2); sol.position.set(-600, 900, 700); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -900, right: 900, top: 900, bottom: -900, near: 10, far: 3000 }); sc.add(sol);
  // volcán (unidades ≈ 10 m): cono con nieve, el lado norte mira a +Z
  const perfil = []; for (let i = 0; i <= 30; i++) { const u = i / 30; perfil.push(new THREE.Vector2(Math.max(18, 520 * Math.pow(1 - u, 1.35)), 255 * u)); }
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 256; const g = cv.getContext('2d');
  const gr = g.createLinearGradient(0, 256, 0, 0); gr.addColorStop(0, '#4d5a42'); gr.addColorStop(0.35, '#6b6458'); gr.addColorStop(0.55, '#d8dde4'); gr.addColorStop(1, '#ffffff'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
  const texV = new THREE.CanvasTexture(cv); texV.colorSpace = THREE.SRGBColorSpace;
  const volcan = new THREE.Mesh(new THREE.LatheGeometry(perfil, 64), new THREE.MeshStandardMaterial({ map: texV, roughness: 0.9, flatShading: true })); volcan.castShadow = true; volcan.receiveShadow = true; sc.add(volcan);
  // abultamiento y ladera norte (se desprende)
  const ladera = new THREE.Group(); sc.add(ladera);
  const bulto = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.MeshStandardMaterial({ color: 0xa8a49c, roughness: 0.95, flatShading: true })); bulto.castShadow = true; ladera.add(bulto);
  const ponerBulto = s => { bulto.scale.set(150, 50, 45 + 35 * s); bulto.position.set(0, 140, 150 + 25 * s); };
  ponerBulto(1);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(20000, 20000), M.mat(0x3f4c35, { roughness: 1 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; sc.add(suelo);
  // lago Spirit al norte
  const lago = new THREE.Mesh(new THREE.CircleGeometry(220, 40), new THREE.MeshStandardMaterial({ color: 0x2a5a78, roughness: 0.25, metalness: 0.3 })); lago.rotation.x = -Math.PI / 2; lago.position.set(-120, 0.5, 620); lago.scale.set(1.6, 1, 1); sc.add(lago);
  // bosque (pinos) que la onda tumba
  const pino = M.mat(0x23361f, { roughness: 1 }), tronco = M.mat(0x4a3424);
  const arboles = []; let s = 7; const az = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const geoA = new THREE.ConeGeometry(4, 22, 6); geoA.translate(0, 11, 0);
  for (let i = 0; i < 1400; i++) { const a = (az() - 0.5) * 2.4, r = 600 + az() * 1900; const x = Math.sin(a) * r, z = Math.cos(a) * r; if (Math.hypot(x + 120, z - 620) < 250 || Math.hypot(x + 150, z - 900) < 70 || Math.hypot(x - 30, z - 1400) < 90) continue;
    const m = new THREE.Mesh(geoA, pino); m.position.set(x, 0, z); m.scale.setScalar(0.8 + az() * 0.8); m.userData = { d: Math.hypot(x, z), a: Math.atan2(x, z) }; sc.add(m); arboles.push(m); }
  // nube lateral (ceniza y roca) que avanza pegada al suelo hacia +Z, y columna vertical
  const humoMat = () => new THREE.MeshLambertMaterial({ color: 0x5c5650, transparent: true, opacity: 0, depthWrite: false });
  const geoN = new THREE.IcosahedronGeometry(1, 2);
  const nube = []; for (let i = 0; i < 160; i++) { const m = new THREE.Mesh(geoN, humoMat()); m.userData = { a: (az() - 0.5) * 2.2, f: az(), y: az(), r: 0.6 + az() * 0.7 }; sc.add(m); nube.push(m); }
  const col = []; for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(geoN, humoMat()); m.material.color.setHex(0x8a847c); m.userData = { f: i / 70, x: (az() - 0.5), z: (az() - 0.5), r: 0.6 + az() * 0.6 }; sc.add(m); col.push(m); }
  const explotar = b => {   // b = segundos desde la explosión (≤ 0 = nada)
    const frente = b > 0 ? 120 + b * 260 : 0;   // radio del frente (acelerado para la escena)
    nube.forEach(m => { const u = m.userData; const r = frente * (0.35 + 0.65 * u.f); const on = b > 0;
      m.visible = on; if (!on) return; m.position.set(Math.sin(u.a) * r, 30 + u.y * (60 + r * 0.12), 200 + Math.cos(u.a) * r);
      m.scale.setScalar((40 + r * 0.12) * u.r); m.material.opacity = Math.min(0.95, b * 1.5) * 0.9; });
    col.forEach(m => { const u = m.userData; const on = b > 0.4; m.visible = on; if (!on) return; const h = Math.min(1, (b - 0.4) * 0.35) * 1600 * u.f;
      m.position.set(u.x * 60, 255 + h, 60 + u.z * 60); m.scale.setScalar((50 + h * 0.18) * u.r); m.material.opacity = 0.85; });
    arboles.forEach(m => { const caido = b > 0 && m.userData.d < frente && Math.abs(m.userData.a) < 1.15; m.rotation.set(caido ? Math.PI / 2 * 0.95 : 0, 0, 0); m.rotation.order = 'YXZ'; m.rotation.y = m.userData.a; });
  };
  const deslizar = d => { ladera.position.set(0, -140 * d, 380 * d); ladera.rotation.x = 0.4 * d; };
  // ---------- variantes con personas ----------
  let prota = null, extra = null;
  if (V === 6) {
    const cab = new THREE.Group(); sc.add(cab); K.cabanaTroncos(cab); cab.position.set(-150, 0, 900); cab.rotation.y = Math.PI;
    prota = await K.persona(sc, 'Male_Adult_06', 'm_idle_look_around_02.max.fbx', -150 + 4, 900 + 6, 200);
  }
  if (V === 8 || V === 13) {
    // puesto de observación: remolque blanco en una loma, a ~10 km al norte (acercado para la escena)
    M.caja(sc, 8, 3, 3, 30, 1.9, 1400, M.mat(0xe8e4d8)); M.caja(sc, 8.2, 0.2, 3.2, 30, 3.5, 1400, M.mat(0x9a9a94));
    M.caja(sc, 1.2, 0.8, 0.1, 28, 2.2, 1398.45, K.emis(0x8ab0d0, 0.3));
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 6, 6), M.mat(0x333333)); ant.position.set(33, 6.5, 1400); sc.add(ant);
    const loma = new THREE.Mesh(new THREE.SphereGeometry(120, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M.mat(0x5a6a42, { roughness: 1 })); loma.scale.y = 0.0001 + 0.003; loma.position.set(30, 0, 1400); sc.add(loma);
    prota = await K.persona(sc, 'Male_Adult_05', V === 13 ? 'm_cell_phone_talk_01.max.fbx' : 'm_take_picture.max.fbx', 34, 1394, 180);
  }
  await K.esperar(sc);
  return t => {
    const k = t / dur; prota?.userData.mixer.setTime(t);
    if (V === 0) {
      const t0 = dur * 0.18, b = t - t0; deslizar(Math.max(0, Math.min(1, b / 1.6))); explotar(b > 0.2 ? b - 0.2 : -1);
      const [sx, sy] = b > 0 ? [Math.sin(t * 43) * 6, Math.cos(t * 37) * 5] : [0, 0];
      cam.fov = vert ? 56 : 40; cam.position.set(K.lerp(-500, -380, k) + sx, K.lerp(120, 90, k) + sy, K.lerp(2600, 2300, K.ease(k))); cam.lookAt(0, K.lerp(180, 260, k), 0);
      texto({ f: '18 de mayo de 1980', t: 'LA MONTAÑA EXPLOTÓ', s: 'Monte Santa Helena · Washington, EE. UU.' });
    } else if (V === 4) {
      ponerBulto(K.ease(k)); explotar(-1);
      cam.fov = vert ? 50 : 34; cam.position.set(K.lerp(900, 700, k), 160, K.lerp(1500, 1300, k)); cam.lookAt(0, 150, 100);
      texto({ f: 'Abril y mayo de 1980', t: 'EL LADO NORTE SE INFLABA', s: 'Como un globo, día tras día' });
    } else if (V === 6) {
      explotar(-1); const q = K.ease(k);
      cam.fov = vert ? 46 : 32; cam.position.set(-150 + K.lerp(1, 4, q), K.lerp(1.6, 2.6, q), 900 + K.lerp(11, 15, q)); cam.lookAt(-146, K.lerp(1.2, 3, q), K.lerp(906, 880, q));
      texto({ f: 'Harry Truman · 83 años', t: 'NO QUISO IRSE', s: 'Su hostería junto al lago Spirit' });
    } else if (V === 8) {
      explotar(-1); const q = K.ease(k);
      cam.fov = vert ? 44 : 30; cam.position.set(K.lerp(34.4, 34.2, q), 2.1, K.lerp(1399.4, 1398.4, q)); cam.lookAt(K.lerp(33.2, 20, q), K.lerp(1.4, 60, q), K.lerp(1394, 800, q));
      texto({ f: 'David Johnston · vulcanólogo', t: 'VIGILABA EL VOLCÁN', s: 'Puesto Coldwater II · a 10 km' });
    } else if (V === 9) {
      const tq = dur * 0.15, b = t - tq; const amp = b > 0 ? Math.min(1, b) * 8 : 0; deslizar(Math.max(0, Math.min(1, (b - dur * 0.35) / 2.0)) * 0.7); explotar(-1);
      cam.fov = vert ? 52 : 36; cam.position.set(-700 + Math.sin(t * 47) * amp, 140 + Math.cos(t * 39) * amp, 1700); cam.lookAt(0, 160, 0);
      texto({ f: 'Domingo 18 de mayo · 8:32 a. m.', t: 'TERREMOTO DE 5,1', s: 'Y la ladera norte se desprendió' });
    } else if (V === 13) {
      deslizar(1); explotar(1.0 + t * 0.3);
      cam.fov = vert ? 48 : 34; cam.position.set(34.3 + Math.sin(t * 30) * 0.03, 2.0, 1398.4); cam.lookAt(K.lerp(31, 10, K.ease(k)), K.lerp(8, 60, K.ease(k)), K.lerp(1300, 700, K.ease(k)));
      texto({ f: 'Su último mensaje por radio', t: '«¡VANCOUVER! ¡ESTO ES!»', s: 'David Johnston · 8:32 a. m.' });
    }
    renderer.render(sc, cam);
  };
}

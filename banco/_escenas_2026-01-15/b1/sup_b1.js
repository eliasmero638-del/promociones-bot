// Banco 2026-01-15 · b1 Operación Esperanza (4 niños en la selva de Colombia, 2023). Escenas 3D, una por variante.
const CAB = { f: '1 de mayo de 2023', t: 'Selva del Guaviare', s: 'Amazonas · Colombia' };

async function ninos(THREE, K, sc, anim = 'f_idle_neutral_01.max.fbx', pos = [[0, 0], [0.8, 0.5], [-0.7, 0.6]], giro = 180) {
  const quien = ['Female_Child_01', 'Female_Child_01', 'Male_Child_01'], esc = [1.12, 0.95, 0.8], out = [];
  for (let i = 0; i < pos.length; i++) {
    const p = await K.personaNino(sc, quien[i % 3], anim, pos[i][0], pos[i][1], giro); p.scale.multiplyScalar(esc[i % 3]); out.push(p);
  }
  for (const p of out) p.traverse(o => { if (o.isMesh) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach(m => m.color && m.color.multiply(new THREE.Color(0xb89070))); } });
  return out;
}

export async function escena(ctx, v) {
  const { THREE, M, K, W, H, renderer, scene: s, cam, texto, dur } = ctx;
  const vert = H > W;
  if (v === 'gancho' || v === 'hermanos' || v === 'refugio' || v === 'encuentro') {
    const noche = false;
    const selva = K.selvaTropical(s, { claro: 7, semilla: v === 'refugio' ? 21 : 12, noche });
    s.fog = new THREE.Fog(0x8fa294, 6, 38);
    const lluvia = (v === 'refugio' || v === 'hermanos') ? K.lluvia(s, { n: 2500, ancho: 16, alto: 12, op: 0.35 }) : null;
    const anim = v === 'gancho' ? K.AX + 'f_walk_neutral_01.max.fbx' : (v === 'encuentro' ? 'f_idle_nervous_01.max.fbx' : 'f_idle_look_around_01.max.fbx');
    const kids = await ninos(THREE, K, s, anim, v === 'gancho' ? [[0, 0], [0.9, 1.0], [-0.8, 1.3]] : [[0, 0], [0.75, 0.35], [-0.7, 0.45]], 180);
    let ref = null, resc = [];
    if (v === 'refugio') {               // refugio de palos y hojas
      ref = new THREE.Group(); const palo = M.mat(0x5a4028, { roughness: 1 }), hoja = M.mat(0x3f6e2a, { roughness: 1, side: THREE.DoubleSide, flatShading: true });
      for (let i = 0; i < 7; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 2.4, 6), palo); p.position.set(-1.2 + i * 0.4, 0.75, -0.5); p.rotation.x = 0.75; ref.add(p); }
      const vig = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3, 6), palo); vig.rotation.z = Math.PI / 2; vig.position.set(0, 1.45, -0.05); ref.add(vig);
      for (let i = 0; i < 26; i++) { const h = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.35), hoja); h.position.set(-1.3 + (i % 7) * 0.42, 0.4 + Math.floor(i / 7) * 0.32, -0.95 + Math.floor(i / 7) * 0.26); h.rotation.set(-0.8, 0, (i % 3 - 1) * 0.3); h.castShadow = true; ref.add(h); }
      ref.position.set(0, 0, -0.9); s.add(ref);
      kids.forEach((k, i) => { k.position.set([-0.2, 0.55, -0.75][i], 0, [-0.1, 0.1, 0.15][i]); k.rotation.y = 0; });
    }
    if (v === 'encuentro') {
      for (const [q, x, z, g] of [['Male_Adult_05', -1.0, -5.2, 10], ['Male_Adult_08', 1.1, -5.6, -10]]) resc.push(await K.persona(s, q, K.AX + 'm_walk_neutral_01.max.fbx', x, z, g));
    }
    await K.esperar(s);
    return t => {
      kids.forEach((k, i) => k.userData.mixer.setTime(1 + t + i * 0.7));
      if (lluvia) lluvia.mover(t);
      if (v === 'gancho') {
        const z = -t * 0.35; kids.forEach((k, i) => k.position.z = [0, 1.0, 1.3][i] + z);
        const k = Math.min(1, t / dur);
        cam.fov = vert ? 58 : 42;
        cam.position.set(K.lerp(-1.8, -0.7, K.ease(k)), K.lerp(4.2, 1.3, K.ease(k)), z - K.lerp(5.0, 2.8, K.ease(k)));
        cam.lookAt(0, 0.95, z + 0.6);
        texto(CAB);
      } else if (v === 'hermanos') {
        const k = t / dur; cam.fov = vert ? 50 : 36;
        cam.position.set(K.lerp(1.6, 0.6, k), 1.3, K.lerp(-3.8, -3.0, k)); cam.lookAt(0, 1.05, 0.3);
        texto({ f: 'Lesly · Soleiny · Tien · Cristin', t: '4 hermanos', s: '13 · 9 · 4 años y 11 meses' });
      } else if (v === 'refugio') {
        const k = t / dur; cam.fov = vert ? 50 : 36;
        cam.position.set(K.lerp(-2.4, -1.2, k), K.lerp(1.6, 1.15, k), K.lerp(3.4, 2.4, k)); cam.lookAt(0.1, 0.7, -0.8);
        texto({ f: 'Paso 2', t: 'Refugios de hojas', s: 'para la lluvia de cada día' });
      } else {
        const k = t / dur; resc.forEach((r, i) => { r.userData.mixer.setTime(t + i); r.position.z = [-5.2, -5.6][i] + Math.min(t, dur * 0.6) * 0.55; });
        cam.fov = vert ? 52 : 38;
        cam.position.set(K.lerp(1.4, 0.8, k), 1.55, K.lerp(3.4, 2.8, k)); cam.lookAt(0, 1.0, -2.4);
        texto({ f: '9 de junio de 2023', t: 'Día 40', s: 'Guaviare · Colombia' });
      }
      renderer.render(s, cam);
    };
  }
  if (v === 'falla' || v === 'restos') {
    const selva = K.selvaTropical(s, { claro: v === 'restos' ? 6 : 0, semilla: 5, n: v === 'falla' ? 420 : 200 });
    const av = K.avioneta(s, { franja: 0xc8202a });
    const humo = K.columnaHumo(s, { n: 30, alto: 10, ancho: 1.5, color: '70,70,70', op: 0.55 });
    let kids = [];
    if (v === 'restos') {
      av.g.position.set(0.5, 1.6, -3); av.g.rotation.set(0.25, 0.6, -0.55);
      humo.g.position.set(2.5, 1.5, -3.2);
      kids = await ninos(THREE, K, s, 'f_idle_nervous_01.max.fbx', [[-0.6, 1.6], [0.3, 2.1], [-1.4, 2.2]], 180);
    }
    await K.esperar(s);
    return t => {
      const k = t / dur;
      humo.mover(t);
      if (v === 'falla') {
        av.mover(t); av.helice.rotation.x = t * (k < 0.4 ? 60 : 18);
        av.g.position.set(K.lerp(-30, 25, k), K.lerp(34, 20, k * k), -12); av.g.rotation.set(Math.sin(t * 3) * 0.08, 0, -0.08 - 0.18 * k);
        humo.g.position.set(av.g.position.x + 3.3, av.g.position.y - 0.5, -12); humo.g.visible = k > 0.25;
        cam.fov = vert ? 55 : 40; cam.position.set(K.lerp(-6, 4, k), 26, 10); cam.lookAt(av.g.position);
        texto({ f: '1 de mayo de 2023', t: 'Falla en el motor', s: 'Cessna 206 · 7 personas a bordo' });
      } else {
        kids.forEach((p, i) => p.userData.mixer.setTime(1 + t + i));
        cam.fov = vert ? 52 : 38; cam.position.set(K.lerp(-3.5, -2.2, k), K.lerp(2.4, 1.5, k), K.lerp(6.5, 5.2, k)); cam.lookAt(-0.2, 1.1, 0.6);
        texto({ f: 'Entre los restos', t: 'Los 4 niños, vivos', s: 'en plena selva' });
      }
      renderer.render(s, cam);
    };
  }
  if (v === 'fariña') {
    K.selvaTropical(s, { claro: 6, semilla: 33 });
    s.fog = new THREE.Fog(0x8fa294, 6, 34);
    const kids = await ninos(THREE, K, s, 'f_crouch_idle.max.fbx', [[0, 0], [0.7, 0.2], [-0.65, 0.3]], 180).catch(() => ninos(THREE, K, s, 'f_idle_neutral_01.max.fbx', [[0, 0], [0.7, 0.2], [-0.65, 0.3]], 180));
    const bolsa = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.32, 12), M.mat(0xe8dcc0, { roughness: 1 })); bolsa.position.set(0.15, 0.16, 0.5); s.add(bolsa);
    const harina = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 8, 0, 6.3, 0, 1.4), M.mat(0xf2e4b0, { roughness: 1 })); harina.position.set(0.15, 0.31, 0.5); s.add(harina);
    await K.esperar(s);
    return t => {
      const k = t / dur; kids.forEach((p, i) => p.userData.mixer.setTime(1 + t + i));
      cam.fov = vert ? 50 : 36; cam.position.set(K.lerp(1.2, 0.5, k), K.lerp(1.9, 1.5, k), K.lerp(-3.6, -3.0, k)); cam.lookAt(0.1, 0.5, 0.4);
      texto({ f: 'Paso 1', t: 'Lesly toma el mando', s: 'fariña racionada' });
      renderer.render(s, cam);
    };
  }
  if (v === 'helicoptero') {
    K.selvaTropical(s, { claro: 0, semilla: 8, n: 420 });
    const h = M.helicoptero(0x4a5a3a); h.scale.setScalar(1.6); s.add(h);
    const cajas = []; for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 0.4), M.mat(0xb08a50)); s.add(c); cajas.push(c); }
    const ondas = []; for (let i = 0; i < 4; i++) { const o = new THREE.Mesh(new THREE.TorusGeometry(1, 0.04, 6, 40), new THREE.MeshBasicMaterial({ color: 0xffb060, transparent: true, opacity: 0.6 })); o.rotation.x = Math.PI / 2; s.add(o); ondas.push(o); }
    await K.esperar(s);
    return t => {
      const k = t / dur; h.position.set(K.lerp(-8, 4, k), 34, -6); h.rotation.y = 0; h.userData.rotor.rotation.y = t * 40; h.userData.rc.rotation.x = t * 50;
      cajas.forEach((c, i) => { const t0 = dur * (0.25 + i * 0.18); const dt = Math.max(0, t - t0); c.visible = t > t0; c.position.set(h.position.x - 1 - dt * 1.2, Math.max(0.2, 33 - 4.9 * dt * dt), -6 + i * 0.6); c.rotation.set(dt, dt * 0.7, 0); });
      ondas.forEach((o, i) => { const q = ((t * 0.7 + i / 4) % 1); o.position.set(h.position.x, 32 - q * 10, -6); o.scale.setScalar(1 + q * 12); o.material.opacity = 0.5 * (1 - q); });
      cam.fov = vert ? 60 : 45; cam.position.set(K.lerp(-2, 3, k), 27, 16); cam.lookAt(h.position.x, 31, -6);
      texto({ f: 'Operación Esperanza', t: 'Comida desde el aire', s: 'y la voz de su abuela' });
      renderer.render(s, cam);
    };
  }
  throw new Error('variante desconocida ' + v);
}

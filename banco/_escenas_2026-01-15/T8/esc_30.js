const PLANO = "interior"; const OP = {"izq": true, "quien": "Male_Adult_06", "vel": 6, "texto": {"f": "1986", "t": "Jerry Palus", "s": "repitió su relato ante una cámara"}, "campo": true};
// ===== Biblioteca de planos 3D para los videos de terror de carreteras (T1 Blue Bell Hill, T2 Resurrection Mary) =====
// Este texto va precedido por:  const PLANO = '...'; const OP = {...};
export async function montar(ctx) {
  const { THREE, M, K, G, W, H, renderer, scene: sc, cam, texto, dur } = ctx;
  const vert = H > W;
  const R = Math.PI / 180;
  const T = (OP.texto || null);                       // cabecera {f, t, s}
  // ---------- capa HTML: reloj rojo + destello + negro ----------
  const reloj = (t) => {
    if (!OP.hora) return '';
    const [hh, mm] = OP.hora.split(':').map(Number);
    const sumar = OP.horaCorre ? Math.floor(t / Math.max(1, dur) * (OP.horaCorre || 0)) : 0;
    const m2 = (mm + sumar) % 60, h2 = (hh + Math.floor((mm + sumar) / 60)) % 24;
    const dos = Math.floor(t * 2) % 2 ? ' ' : ':';
    const txt = `${String(h2).padStart(2, '0')}<span style="opacity:${dos === ':' ? 1 : 0.15}">:</span>${String(m2).padStart(2, '0')}`;
    return `<div style="position:absolute;left:0;right:0;top:calc(var(--h) * ${T ? 0.235 : 0.12});text-align:center;font-family:Osw;font-weight:700;` +
      `font-size:calc(var(--k) * 86px);color:#ff1e1e;letter-spacing:6px;text-shadow:0 0 18px rgba(255,0,0,.85),0 0 40px rgba(255,0,0,.5),0 4px 10px #000">${txt}</div>`;
  };
  const capaColor = (color, op) => op > 0.001 ? `<div style="position:absolute;inset:0;background:${color};opacity:${op.toFixed(3)}"></div>` : '';
  const letreroAbajo = (s) => s ? `<div style="position:absolute;left:0;right:0;top:calc(var(--h) * 0.50);text-align:center;font-family:Osw;font-weight:700;font-size:calc(var(--k) * 40px);color:#fff;letter-spacing:3px;text-shadow:0 3px 12px #000">${s}</div>` : '';
  let flash = 0, negro = 0;
  const pintar = (t) => texto(T, null, reloj(t) + letreroAbajo(OP.rotulo || '') + capaColor('#fff', flash) + capaColor('#000', negro));
  const sacudir = (amp, t) => { cam.position.x += Math.sin(t * 61) * amp; cam.position.y += Math.sin(t * 47 + 1) * amp; };

  // ---------- utilidades ----------
  const fantasma = (p, op = 0.9, brillo = 0.35) => {
    p.traverse(o => { if (!o.isMesh) return; const ms = Array.isArray(o.material) ? o.material : [o.material];
      const n = ms.map(m => { const c = m.clone(); c.color.lerp(new THREE.Color(0xe8eef8), 0.7); c.emissive = new THREE.Color(0xa8c0e8); c.emissiveIntensity = brillo; c.transparent = true; c.opacity = op; c.depthWrite = op > 0.6; return c; });
      o.material = Array.isArray(o.material) ? n : n[0]; o.castShadow = false; });
    p.userData.op = (v) => p.traverse(o => { if (o.isMesh) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach(m => { m.opacity = v; m.depthWrite = v > 0.6; }); o.visible = v > 0.01; } });
    return p;
  };
  const bruma = (escena, n = 40, cx = 0, cz = 0, r = 14, op = 0.25, alto = 1.2) => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(200,210,225,0.9)'); gr.addColorStop(1, 'rgba(200,210,225,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    const tx = new THREE.CanvasTexture(c), L = [];
    for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, opacity: op * (0.4 + Math.random() * 0.6), depthWrite: false, fog: false }));
      s.userData.o = [cx + (Math.random() - 0.5) * r * 2, 0.3 + Math.random() * alto, cz + (Math.random() - 0.5) * r * 2, Math.random() * 6]; const k = 3 + Math.random() * 4; s.scale.set(k, k * 0.5, 1); escena.add(s); L.push(s); }
    return t => L.forEach(s => { const [x, y, z, f] = s.userData.o; s.position.set(x + Math.sin(t * 0.25 + f) * 1.2, y, z + Math.cos(t * 0.2 + f) * 0.6); });
  };
  const nieve = (escena, n = 1500) => {
    const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) p[i] = (Math.random() - 0.5) * 30;
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 0.06, transparent: true, opacity: 0.8 })); escena.add(pts);
    const b = p.slice(); return (t, c) => { for (let i = 0; i < n; i++) { p[i * 3] = c.x + ((b[i * 3] + Math.sin(t + i) * 0.5) % 30); p[i * 3 + 1] = ((b[i * 3 + 1] + 15 - t * 1.5) % 30 + 30) % 30 - 5; p[i * 3 + 2] = c.z + b[i * 3 + 2]; } g.attributes.position.needsUpdate = true; };
  };
  // interior de carro (frente hacia +X). Conductor en (0,0,zc) sentado; parabrisas en x≈0.95.
  const interior = (grupo, zc = -0.38) => {
    const tap = M.mat(0x2a2624, { roughness: 0.9 }), cuero = M.mat(0x3a2a22, { roughness: 0.6 }), neg = M.mat(0x101012, { roughness: 0.5 });
    const add = (w, h, d, x, y, z, m) => M.caja(grupo, w, h, d, x, y, z, m);
    add(0.55, 0.35, 1.7, 1.05, 0.85, 0, neg);                       // tablero
    add(0.08, 0.04, 1.6, 0.78, 1.04, 0, M.mat(0x1c1c1e));
    for (const z of [0.82, -0.82]) { add(0.07, 0.75, 0.07, 0.95, 1.4, z, tap); add(0.07, 0.75, 0.07, -0.85, 1.4, z, tap); add(2.2, 0.55, 0.05, 0, 0.55, z * 1.02, tap); }
    add(2.2, 0.06, 1.75, 0, 1.78, 0, tap);                          // techo
    add(3.0, 0.05, 1.7, 0, 0.06, 0, M.mat(0x18161a));               // piso
    for (const z of [zc, -zc]) { add(0.5, 0.12, 0.5, 0, 0.42, z, cuero); add(0.1, 0.7, 0.5, -0.28, 0.82, z, cuero); }
    add(0.55, 0.12, 1.5, -1.0, 0.42, 0, cuero); add(0.1, 0.7, 1.5, -1.3, 0.82, 0, cuero);   // asiento de atrás
    const vol = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.022, 10, 32), M.mat(0x141414, { roughness: 0.4 }));
    vol.position.set(0.52, 0.98, zc); vol.rotation.y = Math.PI / 2; vol.rotation.x = 0; vol.rotateX(0); vol.rotation.z = 0; vol.rotateY(0); grupo.add(vol);
    vol.rotation.set(0, Math.PI / 2, 0); vol.rotateX(-0.45);
    const eje = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.4, 8), neg); eje.rotation.z = Math.PI / 2 - 0.45; eje.position.set(0.7, 0.92, zc); grupo.add(eje);
    for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.CircleGeometry(0.045, 16), K.emis(i % 2 ? 0x46ff8a : 0x5ab8ff, 0.9)); c.position.set(0.775, 0.98, zc - 0.12 + i * 0.08); c.rotation.y = -Math.PI / 2; grupo.add(c); }
    const luzT = new THREE.PointLight(0x5ab8ff, 0.9, 1.6, 1.4); luzT.position.set(0.7, 1.0, zc); grupo.add(luzT);
    // espejo retrovisor
    add(0.03, 0.07, 0.24, 0.85, 1.6, 0, M.mat(0x0a0a0a));
    const luna = new THREE.PointLight(0x7f9cff, 0.6, 4, 1.5); luna.position.set(0, 1.6, 0); grupo.add(luna);
    return { vol, luna };
  };
  const policiaLuces = (escena, x, y, z) => {
    const r = new THREE.PointLight(0xff2020, 0, 18, 1.4), b = new THREE.PointLight(0x2050ff, 0, 18, 1.4); r.position.set(x, y, z - 0.4); b.position.set(x, y, z + 0.4); escena.add(r); escena.add(b);
    const mr = K.emis(0xff2020, 0.2), mb = K.emis(0x2050ff, 0.2);
    M.caja(escena, 0.3, 0.12, 0.35, x, y - 0.05, z - 0.3, mr, false); M.caja(escena, 0.3, 0.12, 0.35, x, y - 0.05, z + 0.3, mb, false);
    return t => { const a = Math.floor(t * 6) % 2; r.intensity = a ? 40 : 2; b.intensity = a ? 2 : 40; mr.emissiveIntensity = a ? 4 : 0.2; mb.emissiveIntensity = a ? 0.2 : 4; };
  };
  const rejas = (escena, z0 = -6) => {         // reja de cementerio a lo largo de X en z=z0, portón en x=0
    const hierro = M.mat(0x121212, { roughness: 0.5, metalness: 0.6 }), piedra = M.matTex(M.TEX.concreto(), [1, 2], 0x8a8680);
    for (let x = -30; x <= 30; x += 0.18) { if (Math.abs(x) < 1.7) continue; M.caja(escena, 0.03, 2.2, 0.03, x, 1.1, z0, hierro, false); }
    for (const y of [0.25, 1.9]) M.caja(escena, 60, 0.05, 0.05, 0, y, z0, hierro, false);
    for (const x of [-1.9, 1.9]) { M.caja(escena, 0.55, 3.2, 0.55, x, 1.6, z0, piedra); M.caja(escena, 0.7, 0.2, 0.7, x, 3.3, z0, piedra); }
    const puerta = new THREE.Group(); puerta.position.set(-1.6, 0, z0); escena.add(puerta);
    for (let x = 0; x <= 3.2; x += 0.16) M.caja(puerta, 0.03, 2.6, 0.03, x, 1.3, 0, hierro, false);
    for (const y of [0.3, 1.3, 2.5]) M.caja(puerta, 3.2, 0.05, 0.05, 1.6, y, 0, hierro, false);
    // lápidas y cruces detrás
    const az = (() => { let s = 5; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; })();
    for (let i = 0; i < 70; i++) { const x = (az() - 0.5) * 50, z = z0 - 2 - az() * 25; if (Math.abs(x) < 1.5 && z > z0 - 5) continue;
      if (az() < 0.7) { const l = M.caja(escena, 0.6, 0.8 + az() * 0.4, 0.15, x, 0.45, z, piedra); l.rotation.z = (az() - 0.5) * 0.12; }
      else { M.caja(escena, 0.12, 1.4, 0.12, x, 0.7, z, piedra); M.caja(escena, 0.6, 0.12, 0.12, x, 1.05, z, piedra); } }
    return puerta;
  };
  const salon = (escena) => {                    // salón de baile de 1939
    escena.background = new THREE.Color(0x0c0806); escena.fog = new THREE.Fog(0x0c0806, 8, 22);
    escena.add(new THREE.HemisphereLight(0xffd8a0, 0x2a1a10, 0.55));
    M.caja(escena, 20, 0.1, 16, 0, -0.05, 0, M.matTex(M.TEX.ladrillo(), [14, 10], 0x8a5a34, { roughness: 0.35 }));
    M.caja(escena, 20, 5, 0.2, 0, 2.5, -6, M.mat(0x5a2a22)); M.caja(escena, 0.2, 5, 16, -8, 2.5, 0, M.mat(0x5a2a22)); M.caja(escena, 0.2, 5, 16, 8, 2.5, 0, M.mat(0x5a2a22));
    M.caja(escena, 6, 0.6, 2.5, 0, 0.3, -4.7, M.mat(0x4a2a1a));       // escenario de la orquesta
    for (let i = 0; i < 7; i++) { const x = -2.5 + i * 0.85; M.caja(escena, 0.05, 1.0, 0.05, x, 1.1, -4.5, M.mat(0x2a2a2a)); M.caja(escena, 0.35, 0.25, 0.02, x, 1.6, -4.48, M.mat(0xe8e0c8)); }
    const focos = [];
    for (let i = 0; i < 26; i++) { const x = -7 + i * 0.56; const f = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), K.emis(0xffc070, 2.5)); f.position.set(x, 3.6 + Math.sin(i * 0.8) * 0.25, -1 + Math.sin(i) * 3); escena.add(f); focos.push(f); }
    for (const [x, z] of [[-3, -2], [3, -2], [0, 1.5], [-4, 2.5], [4, 2.5]]) { const l = new THREE.PointLight(0xffb060, 6, 9, 1.6); l.position.set(x, 3.3, z); escena.add(l); }
    const s = new THREE.SpotLight(0xffe0b0, 40, 14, 0.5, 0.6, 1.2); s.position.set(0, 4.8, 3); s.target.position.set(0, 0, 0); escena.add(s); escena.add(s.target); s.castShadow = true;
    return focos;
  };

  // ---------- planos ----------
  const P = PLANO;
  let frame;

  if (P === 'auto') {                          // carro de noche por la carretera
    if (OP.campo) K.carreteraCampo(sc, { luna: 0.9 }); else K.carreteraBosque(sc, { luna: 0.85 });
    const auto = K.carro(sc, OP.color || 0x5a1a1a, false, true);
    const luzC = new THREE.PointLight(0xa8b8ff, 14, 12, 1.2); luzC.position.set(0, 4, 2); auto.add(luzC);
    const nv = OP.nieve ? nieve(sc) : null; const br = OP.niebla ? bruma(sc, 50, 0, 0, 30, 0.18) : null;
    await K.esperar(sc);
    frame = t => {
      const k = t / dur, x = -18 + t * (OP.vel || 9);
      auto.position.set(x, 0, -1.6);
      if (OP.cam === 'frente') { cam.fov = vert ? 52 : 34; cam.position.set(x + 14 - k * 4, 1.0, -1.0); cam.lookAt(x, 0.9, -1.6); }
      else if (OP.cam === 'alto') { cam.fov = vert ? 58 : 38; cam.position.set(x - 7, 8 - k * 1.5, 2.5); cam.lookAt(x + 3, 0, -1.6); }
      else if (OP.cam === 'atras') { cam.fov = vert ? 55 : 36; cam.position.set(x - 7, 2.2, -1.2); cam.lookAt(x + 6, 1.0, -1.6); }
      else { cam.fov = vert ? 55 : 36; cam.position.set(x + 7 - k * 5, 1.6, 4.3); cam.lookAt(x + 0.5, 0.8, -1.6); }
      if (nv) nv(t, cam.position); if (br) br(t);
      pintar(t); renderer.render(sc, cam);
    };
  }

  else if (P === 'interior' || P === 'parabrisas' || P === 'asiento') {
    if (OP.campo) K.carreteraCampo(sc, { luna: 0.9 }); else K.carreteraBosque(sc, { luna: 0.85 });
    const g = new THREE.Group(); sc.add(g);
    const zc = OP.izq ? 0.38 : -0.38;           // conductor (Inglaterra: a la derecha = -Z mirando +X)
    const it = interior(g, zc);
    const faro = new THREE.SpotLight(0xfff0cc, 70, 40, 0.5, 0.5, 1.2); faro.position.set(2.2, 0.8, 0); const tf = new THREE.Object3D(); tf.position.set(20, 0, 0); g.add(tf); faro.target = tf; g.add(faro);
    const cond = await K.persona(g, OP.quien || 'Male_Adult_04', OP.anim || 'm_sit_chair_idle_neutral_01.max.fbx', -0.05, zc, 90);
    let pas = null; if (OP.pasajera) { pas = await K.persona(g, OP.pasajera, 'f_sit_chair_idle_neutral_01.max.fbx', -0.05, -zc, 90); if (OP.pasFantasma) fantasma(pas, 1, 0.12); }
    let atras = null; if (OP.atras) { atras = await K.persona(g, OP.atras, 'f_sit_chair_idle_neutral_01.max.fbx', -1.0, -zc * 0.75, 90); fantasma(atras, 0.0, 0.5); }
    let mujer = null; if (OP.mujer) { mujer = await K.persona(sc, OP.mujer, 'f_idle_neutral_01.max.fbx', 0, -1.6, -90); fantasma(mujer, 1, 0.15); }
    const nv = OP.nieve ? nieve(sc) : null;
    if (P === 'asiento') { const la = new THREE.PointLight(0x9fb0e0, 3.5, 3.5, 1.3); la.position.set(-0.4, 1.6, 0); g.add(la); }
    await K.esperar(sc);
    const v0 = OP.vel ?? 12;
    frame = t => {
      const k = t / dur;
      // posición del carro (frena si OP.frena)
      let x;
      if (OP.frena) { const tb = dur * 0.55; x = t < tb ? v0 * t : v0 * tb + v0 * (t - tb) * Math.max(0, 1 - (t - tb) / (dur - tb)) * 0.6; }
      else x = v0 * t;
      g.position.set(-20 + x, 0, -1.6);
      cond.userData.mixer.setTime(1 + t);
      if (pas) pas.userData.mixer.setTime(2 + t * 0.8);
      it.luna.intensity = 0.5 + 0.35 * Math.max(0, Math.sin(t * 3.1)) * Math.max(0, Math.sin(t * 1.7));
      if (mujer) mujer.position.set(-20 + v0 * dur * (OP.mujerK || 0.95) + 6, 0, -1.6 - (zc < 0 ? 0.3 : -0.3)), mujer.userData.mixer.setTime(1 + t * 0.5);
      if (atras) { const a = OP.aparece !== undefined ? (k > OP.aparece && k < OP.aparece + 0.22 ? 0.85 : 0) : 0; atras.userData.op(a); atras.userData.mixer.setTime(1); }
      const gx = g.position.x;
      if (P === 'interior' && pas) {       // conductor y pasajera: desde el asiento de atrás o de cerca a ella
        if (OP.cerca) { cam.fov = vert ? 40 : 28; cam.position.set(gx + 0.6, 1.3, -1.6 + zc * 0.35); cam.lookAt(gx - 0.05, 1.22, -1.6 - zc); }
        else { cam.fov = vert ? 62 : 42; cam.position.set(gx - 1.0, 1.38, -1.6); cam.lookAt(gx + 0.6, 1.1, -1.6); }
      } else if (P === 'interior') {              // cara del conductor desde el asiento del pasajero
        const cerca = OP.cerca ? 1 : 0;
        cam.fov = vert ? 46 - cerca * 12 : 30;
        cam.position.set(gx + 0.55 - cerca * 0.05, 1.25, -1.6 - zc * 1.2 + zc * cerca * 0.5 + (zc < 0 ? 0 : 0));
        cam.position.z = -1.6 + (zc < 0 ? 0.42 - cerca * 0.08 : -0.42 + cerca * 0.08);
        cam.lookAt(gx + 0.05, 1.2, -1.6 + zc);
      } else if (P === 'parabrisas') {     // por encima del hombro, la carretera adelante
        cam.fov = vert ? 58 : 40;
        cam.position.set(gx - 0.55, 1.32, -1.6 + zc * 0.55); cam.lookAt(gx + 6, 0.9, -1.6 + zc * 0.2);
      } else {                             // mirando hacia el asiento de atrás desde el tablero
        cam.fov = vert ? 55 : 38;
        cam.position.set(gx + 0.55, 1.35, -1.6 - zc * 0.55); cam.lookAt(gx - 1.1, 0.95, -1.6 - zc * 0.6);
      }
      if (OP.temblor) sacudir(0.006, t);
      flash = OP.golpe && k > OP.golpe ? Math.max(0, 1 - (k - OP.golpe) * dur * 2.2) : 0;
      if (OP.golpe && k > OP.golpe) sacudir(0.05 * Math.max(0, 1 - (k - OP.golpe) * dur), t);
      negro = OP.negroFin && k > 0.86 ? (k - 0.86) / 0.14 : 0;
      if (nv) nv(t, cam.position);
      pintar(t); renderer.render(sc, cam);
    };
  }

  else if (P === 'mujer') {                      // la muchacha parada en el camino, vista desde el carro que se acerca
    if (OP.campo) K.carreteraCampo(sc, { luna: 0.9 }); else K.carreteraBosque(sc, { luna: 0.85 });
    const m = await K.persona(sc, OP.mujer || 'Female_Adult_02', OP.anim || 'f_idle_neutral_01.max.fbx', 0, -1.6, 90); fantasma(m, 1, OP.cara ? 0.08 : 0.15);
    const faro = new THREE.SpotLight(0xfff0cc, 90, 50, 0.42, 0.5, 1.2); sc.add(faro); sc.add(faro.target);
    const br = bruma(sc, 50, 0, -1.6, 12, 0.2, 1.0);
    await K.esperar(sc);
    frame = t => {
      const k = t / dur; m.userData.mixer.setTime(1 + t * 0.4);
      const d = OP.cara ? K.lerp(3.2, 1.6, K.ease(k)) : K.lerp(OP.d0 || 26, OP.d1 || 9, k);
      cam.fov = OP.cara ? (vert ? 26 : 18) : (vert ? 50 : 34);
      cam.position.set(d, OP.cara ? 1.55 : 1.15, -1.6 + (OP.cara ? 0.05 : 0.35)); cam.lookAt(0, OP.cara ? 1.52 : 1.0, -1.6);
      faro.position.set(d + 1.5, 0.8, -1.6); faro.target.position.set(0, 0.6, -1.6);
      if (OP.temblor) sacudir(0.008, t);
      br(t); flash = OP.golpe && k > OP.golpe ? Math.max(0, 1 - (k - OP.golpe) * dur * 2) : 0;
      negro = OP.negroFin && k > 0.85 ? (k - 0.85) / 0.15 : 0;
      if (OP.desaparece) m.userData.op(k < OP.desaparece ? 1 : Math.max(0, 1 - (k - OP.desaparece) * dur * 1.5));
      pintar(t); renderer.render(sc, cam);
    };
  }

  else if (P === 'frena') {                      // vista exterior: el carro frena frente a la muchacha
    if (OP.campo) K.carreteraCampo(sc, { luna: 0.9 }); else K.carreteraBosque(sc, { luna: 0.85 });
    const auto = K.carro(sc, OP.color || 0x5a1a1a, false, true);
    const luzC = new THREE.PointLight(0xa8b8ff, 10, 12, 1.2); luzC.position.set(0, 4, 2); auto.add(luzC);
    const m = await K.persona(sc, OP.mujer || 'Female_Adult_02', 'f_idle_neutral_01.max.fbx', 4, -1.6, -90); fantasma(m, 1, 0.15);
    const br = bruma(sc, 40, 2, -1.6, 12, 0.18, 1.0);
    await K.esperar(sc);
    frame = t => {
      const k = t / dur, tb = OP.tb || 0.75;
      const x = k < tb ? K.lerp(-22, 0.3, 1 - Math.pow(1 - k / tb, 1.6)) : 0.3;
      auto.position.set(x, 0, -1.6); m.userData.mixer.setTime(1 + t * 0.4);
      cam.fov = vert ? 48 : 32; cam.position.set(8, 1.3, 5.5 - k); cam.lookAt(1.5, 0.9, -1.6);
      if (OP.desaparece) m.userData.op(k < tb ? 1 : 0); else m.visible = k < tb;
      flash = k > tb ? Math.max(0, 1 - (k - tb) * dur * 2.2) : 0;
      if (k > tb) sacudir(0.05 * Math.max(0, 1 - (k - tb) * dur), t);
      br(t); pintar(t); renderer.render(sc, cam);
    };
  }

  else if (P === 'afuera') {                     // carro detenido, el conductor afuera (mira, se arrodilla, busca con linterna)
    if (OP.campo) K.carreteraCampo(sc, { luna: 0.9 }); else K.carreteraBosque(sc, { luna: 0.85 });
    const auto = K.carro(sc, OP.color || 0x5a1a1a, false, true); auto.position.set(0, 0, -1.6);
    const puerta = M.caja(sc, 1.1, 0.7, 0.05, 0, 0.9, -0.62, M.mat(OP.color || 0x5a1a1a, { roughness: 0.35, metalness: 0.5 })); puerta.rotation.y = 0.9; puerta.position.set(-0.1, 0.9, -0.4);
    const modo = OP.modo || 'mira';
    const anims = { mira: 'm_idle_look_around_01.max.fbx', grita: 'm_gestic_talk_excited_01.max.fbx', arrodilla: 'm_crouch_idle.max.fbx', busca: K.AX + 'm_walk_slow_01.max.fbx', nervioso: 'm_idle_nervous_01.max.fbx' };
    const pos = { mira: [1.2, -0.2, 90], grita: [1.5, -0.1, 60], arrodilla: [2.9, -0.35, 180], busca: [4.5, 3.6, 70], nervioso: [1.6, -0.1, 120] }[modo];
    const hombre = await K.persona(sc, OP.quien || 'Male_Adult_04', anims[modo], pos[0], pos[1], pos[2]);
    const lin = (modo === 'busca' || modo === 'arrodilla' || OP.linterna) ? K.linterna(sc, hombre, 14) : null;
    const relleno = new THREE.PointLight(0x8090c0, 3, 10, 1.2); relleno.position.set(3, 2.5, 2); sc.add(relleno);
    let poli = null, luces = null, auto2 = null;
    if (OP.policia) {
      auto2 = K.carro(sc, 0xe8e8e8, false, true); auto2.position.set(-9, 0, -1.6);
      M.caja(sc, 4.6, 0.12, 0.02, -9, 0.75, -0.69, M.mat(0x1840c0), false);
      luces = policiaLuces(sc, -9.2, 1.65, -1.6);
      poli = await K.persona(sc, 'Police_Male_01', K.AX + 'm_walk_slow_01.max.fbx', 0, 4, 80); K.linterna(sc, poli, 14);
      poli.userData.lin = K.linterna(sc, poli, 14);
      if (OP.policia === 2) { const p2 = await K.persona(sc, 'Police_Male_02', 'm_idle_look_around_02.max.fbx', -5, 2.2, 140); poli.userData.p2 = p2; poli.userData.lin2 = K.linterna(sc, p2, 14); }
    }
    const br = bruma(sc, 40, 2, 0, 16, 0.16, 1.0);
    await K.esperar(sc);
    frame = t => {
      const k = t / dur;
      hombre.userData.mixer.setTime(1 + t);
      if (modo === 'busca') hombre.position.set(3.5 + t * 0.45, 0, 3.8 + Math.sin(t * 0.4) * 0.3);
      if (lin) lin.seguir(modo === 'arrodilla' ? 0.9 : 0.35);
      if (poli) { poli.userData.mixer.setTime(t); poli.position.set(-3 + t * 0.4, 0, 4.6); poli.userData.lin.seguir(0.4); if (poli.userData.p2) { poli.userData.p2.userData.mixer.setTime(1 + t); poli.userData.lin2.seguir(0.3); } luces(t); }
      const c = OP.cam || 'medio';
      if (c === 'bajo') { cam.fov = vert ? 55 : 38; cam.position.set(5.2, 0.3, -2.8); cam.lookAt(1.2, 0.3, -1.3); }         // debajo del carro
      else if (c === 'cara') { const p = hombre.position; if (modo === 'arrodilla') { cam.fov = vert ? 38 : 26; cam.position.set(p.x + 1.4 - k * 0.2, 1.0, p.z - 1.0); cam.lookAt(p.x, 0.85, p.z); } else { cam.fov = vert ? 30 : 20; cam.position.set(p.x + 1.6 - k * 0.3, 1.55, p.z + 1.4); cam.lookAt(p.x, 1.6, p.z); } }
      else if (c === 'lejos') { cam.fov = vert ? 52 : 34; cam.position.set(-14 + k * 2, 3.2, 10); cam.lookAt(0, 0.8, 0); }
      else if (c === 'arbustos') { cam.fov = vert ? 50 : 34; cam.position.set(9 + k, 1.4, 8.5); cam.lookAt(4.5, 1.0, 3.8); }
      else { cam.fov = vert ? 48 : 32; cam.position.set(5.5 - k * 1.5, 1.6, 4.2); cam.lookAt(1, 1.0, -0.6); }
      br(t); pintar(t); renderer.render(sc, cam);
    };
  }

  else if (P === 'anos65') {                     // 1965: dos pares de faros que se acercan en la colina, corte a negro
    K.carreteraBosque(sc, { luna: 0.7 });
    const a = K.carro(sc, 0x6a2a24, false, true), b = K.carro(sc, 0x2a3a50, false, true); b.rotation.y = Math.PI;
    await K.esperar(sc);
    frame = t => {
      const k = t / dur; a.position.set(K.lerp(-30, -3, k), 0, -1.6); b.position.set(K.lerp(30, 3, k), 0, 1.6);
      cam.fov = vert ? 58 : 38; cam.position.set(-4, 5 - k, 4); cam.lookAt(6, 0.3, 0);
      negro = k > 0.8 ? Math.min(1, (k - 0.8) / 0.12) : 0; pintar(t); renderer.render(sc, cam);
    };
  }

  else if (P === 'novia') {                      // la muchacha pálida al borde del camino, entre la niebla
    if (OP.campo) K.carreteraCampo(sc, { luna: 0.9 }); else K.carreteraBosque(sc, { luna: 0.8 });
    const m = await K.persona(sc, OP.mujer || 'Female_Adult_02', OP.anim || 'f_idle_neutral_01.max.fbx', 0, -4.2, OP.giro ?? 0); fantasma(m, 0.85, 0.45);
    const luz = new THREE.PointLight(0xb8c8ff, 6, 6, 1.4); luz.position.set(0, 2, -2.5); sc.add(luz);
    const br = bruma(sc, 60, 0, -3, 12, 0.24, 1.2);
    await K.esperar(sc);
    frame = t => {
      const k = t / dur; m.userData.mixer.setTime(1 + t * 0.3);
      cam.fov = vert ? (OP.cerca ? 30 : 46) : 30; cam.position.set(K.lerp(OP.cerca ? 2.4 : 8, OP.cerca ? 1.8 : 4.5, k), OP.cerca ? 1.55 : 1.3, 3.5); cam.lookAt(0, OP.cerca ? 1.5 : 1.1, -4.2);
      m.userData.op(OP.parpadea ? (Math.sin(t * 13) > 0.6 && k > 0.5 ? 0.15 : 0.85) : 0.85);
      if (OP.desaparece) m.userData.op(k < OP.desaparece ? 0.85 : 0);
      br(t); pintar(t); renderer.render(sc, cam);
    };
  }

  else if (P === 'salon') {                      // salón de baile Liberty Grove, 1939
    salon(sc);
    const jerry = await K.persona(sc, OP.quien || 'Male_Adult_06', 'm_idle_neutral_01.max.fbx', 0.35, 0, -90);
    const mary = await K.persona(sc, OP.mary || 'Female_Adult_01', OP.maryAnim || 'f_idle_neutral_01.max.fbx', -0.35, 0, 90);
    const otros = [];
    const gente = [['Male_Adult_02', 'Female_Adult_01'], ['Male_Adult_08', 'Female_Adult_05'], ['Male_Adult_11', 'Female_Adult_03'], ['Male_Adult_05', 'Female_Adult_06']];
    const lugares = [[-2.8, -1.5], [2.6, -1.2], [-2.2, 2.0], [2.9, 1.8]];
    for (let i = 0; i < (OP.parejas ?? 4); i++) { const [x, z] = lugares[i];
      otros.push(await K.persona(sc, gente[i][0], 'm_idle_neutral_01.max.fbx', x + 0.35, z, -90)); otros.push(await K.persona(sc, gente[i][1], 'f_idle_neutral_01.max.fbx', x - 0.35, z, 90)); }
    if (OP.frio) { const l = new THREE.PointLight(0x7fa8ff, 0, 3, 1.4); l.position.set(0, 1.5, 1); sc.add(l); jerry.userData.frio = l; fantasma(mary, 1, 0.15); }
    await K.esperar(sc);
    frame = t => {
      const k = t / dur, giro = t * 0.6;
      // la pareja gira despacio (baile)
      const cx = 0, cz = 0, r = 0.33;
      jerry.position.set(cx + Math.cos(giro) * r, 0, cz + Math.sin(giro) * r); jerry.rotation.y = -giro - Math.PI / 2;
      mary.position.set(cx - Math.cos(giro) * r, 0, cz - Math.sin(giro) * r); mary.rotation.y = -giro + Math.PI / 2;
      jerry.userData.mixer.setTime(1 + t); mary.userData.mixer.setTime(1.5 + t);
      otros.forEach((p, i) => { p.userData.mixer.setTime(t + i); const par = Math.floor(i / 2), g2 = t * 0.5 + par, [x, z] = lugares[par], s = i % 2 ? -1 : 1;
        p.position.set(x + s * Math.cos(g2) * r, 0, z + s * Math.sin(g2) * r); p.rotation.y = -g2 + (s > 0 ? -Math.PI / 2 : Math.PI / 2); });
      if (jerry.userData.frio) jerry.userData.frio.intensity = k > 0.3 ? 8 * Math.min(1, (k - 0.3) * 3) : 0;
      if (OP.cam === 'cerca') { cam.fov = vert ? 32 : 22; cam.position.set(Math.cos(t * 0.15) * 2.4, 1.65, 2.2); cam.lookAt(0, 1.5, 0); }
      else if (OP.cam === 'mary') { cam.fov = vert ? 24 : 16; cam.position.set(mary.position.x - Math.cos(giro) * 1.7, 1.6, mary.position.z - Math.sin(giro) * 1.7); cam.lookAt(mary.position.x, 1.55, mary.position.z); }
      else { cam.fov = vert ? 55 : 38; cam.position.set(K.lerp(-3, 3, k), 2.6, 7.5); cam.lookAt(0, 1.2, -0.5); }
      pintar(t); renderer.render(sc, cam);
    };
  }

  else if (P === 'reja') {                       // cementerio Resurrección: el carro se detiene, ella camina a la reja y desaparece
    K.carreteraCampo(sc, { luna: 0.9 });
    sc.fog = new THREE.FogExp2(0x0b0f18, 0.04);
    rejas(sc, -6);
    const auto = K.carro(sc, OP.color || 0x2a2420, false, true); auto.position.set(-2.5, 0, -1.6);
    const fase = OP.fase || 'camina';
    const mary = await K.persona(sc, OP.mary || 'Female_Adult_01', K.AX + 'f_walk_neutral_01.max.fbx', -1.3, -2.6, 180); fantasma(mary, 1, OP.brilla ? 0.9 : 0.2);
    let jerry = null; if (OP.jerry) jerry = await K.persona(sc, OP.quien || 'Male_Adult_06', 'm_idle_look_around_01.max.fbx', -3.2, -0.5, 200);
    const l = new THREE.PointLight(0xa8b8ff, OP.brilla ? 8 : 2, 6, 1.4); sc.add(l);
    const br = bruma(sc, 60, 0, -6, 14, 0.24, 1.0);
    await K.esperar(sc);
    frame = t => {
      const k = t / dur;
      if (fase === 'camina') { mary.position.set(K.lerp(-1.3, 0, k), 0, K.lerp(-2.6, -5.6, k)); mary.rotation.y = Math.PI - 0.4; mary.userData.mixer.setTime(t);
        mary.userData.op(k < (OP.vanish || 0.7) ? 1 : Math.max(0, 1 - (k - (OP.vanish || 0.7)) * dur * 0.9)); }
      else if (fase === 'brilla') { mary.position.set(K.lerp(-8, 6, k), 0, -4.8); mary.rotation.y = Math.PI / 2; mary.userData.mixer.setTime(t); mary.userData.op(k < 0.75 ? 0.75 : 0); }
      else mary.visible = false;
      l.position.set(mary.position.x, 1.8, mary.position.z + 0.6); l.intensity = mary.visible ? (OP.brilla ? 8 : 2) : 0;
      if (jerry) jerry.userData.mixer.setTime(1 + t);
      if (OP.cam === 'carro') { cam.fov = vert ? 50 : 34; cam.position.set(-3.6, 1.3, -1.1); cam.lookAt(0, 1.2, -6); }
      else if (OP.cam === 'lejos') { cam.fov = vert ? 52 : 34; cam.position.set(K.lerp(-12, -8, k), 2.0, 7); cam.lookAt(-1, 1.2, -4); }
      else { cam.fov = vert ? 46 : 30; cam.position.set(K.lerp(4.5, 3.2, k), 1.5, 3); cam.lookAt(-0.4, 1.2, -4.5); }
      br(t); pintar(t); renderer.render(sc, cam);
    };
  }

  else if (P === 'puerta') {                     // casa de South Damen: tocan la puerta, abre una señora
    K.casaPueblo(sc, {});
    const jerry = await K.persona(sc, OP.quien || 'Male_Adult_06', 'm_knock_door.max.fbx', OP.jx ?? 0.1, OP.jz ?? -1.85, 180); jerry.position.y = 0.4;
    await K.esperar(sc);
    frame = t => { jerry.userData.mixer.setTime(Math.min(4.3, 1.5 + t));
      cam.fov = vert ? 46 : 30; cam.position.set(1.8 - t * 0.1, 1.9, 1.6); cam.lookAt(0, 1.5, -2.3);
      pintar(t); renderer.render(sc, cam); };
  }

  else if (P === 'sala') {                       // sala de la señora con la foto enmarcada
    const sala = K.salaCasa50(sc); sala.caer(-1);
    // retrato en el cuadro de la pared (0.1, 1.75, -1.9)
    const cv = document.createElement('canvas'); cv.width = 340; cv.height = 240; const g = cv.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 240); gr.addColorStop(0, '#b8a07a'); gr.addColorStop(1, '#6a5638'); g.fillStyle = gr; g.fillRect(0, 0, 340, 240);
    g.fillStyle = '#3a2c1c'; g.beginPath(); g.ellipse(170, 95, 46, 56, 0, 0, 7); g.fill();               // pelo
    g.fillStyle = '#e8d6b4'; g.beginPath(); g.ellipse(170, 102, 34, 44, 0, 0, 7); g.fill();               // cara
    g.fillStyle = '#d8c8a8'; g.beginPath(); g.ellipse(170, 230, 95, 70, 0, 0, 7); g.fill();               // hombros, vestido claro
    g.fillStyle = '#3a2c1c'; g.beginPath(); g.ellipse(170, 70, 44, 26, 0, Math.PI, 0); g.fill();
    g.fillStyle = '#2a2018'; for (const x of [156, 184]) { g.beginPath(); g.ellipse(x, 98, 4, 3, 0, 0, 7); g.fill(); }
    g.strokeStyle = '#8a5040'; g.lineWidth = 2; g.beginPath(); g.arc(170, 118, 9, 0.2, Math.PI - 0.2); g.stroke();
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
    const foto = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.48), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.15 })); foto.position.set(0.1, 1.75, -1.885); sc.add(foto);
    sc.children.filter(o => o.isSpotLight).forEach(s => s.intensity *= 0.6);
    const senora = await K.persona(sc, OP.senora || 'Business_Female_02', 'f_idle_nervous_01.max.fbx', -1.0, 0.4, 40);
    const jerry = await K.persona(sc, OP.quien || 'Male_Adult_06', 'm_idle_look_around_02.max.fbx', 1.4, 1.2, 200);
    const lz = new THREE.SpotLight(0xfff0d0, 8, 4, 0.35, 0.5, 1.2); lz.position.set(0.1, 2.5, -0.2); lz.target = foto; sc.add(lz);
    await K.esperar(sc);
    frame = t => { const k = t / dur; senora.userData.mixer.setTime(1 + t); jerry.userData.mixer.setTime(1 + t);
      if (OP.cam === 'foto') { cam.fov = vert ? 30 : 20; cam.position.set(0.1, 1.72, K.lerp(1.6, 0.0, K.ease(k))); cam.lookAt(0.1, 1.75, -1.9); }
      else if (OP.cam === 'senora') { cam.fov = vert ? 30 : 20; cam.position.set(0.6, 1.6, 2.4); cam.lookAt(-1.0, 1.55, 0.4); }
      else { cam.fov = vert ? 52 : 36; cam.position.set(K.lerp(2.4, 1.8, k), 1.6, 3.0); cam.lookAt(-0.2, 1.3, -0.6); }
      pintar(t); renderer.render(sc, cam); };
  }

  else if (P === 'titulo') {                     // cierre: carretera vacía de noche, se apaga
    if (OP.campo) K.carreteraCampo(sc, { luna: 0.8 }); else K.carreteraBosque(sc, { luna: 0.8 });
    const br = bruma(sc, 60, 0, 0, 20, 0.22, 1.0);
    let m = null; if (OP.mujer) { m = await K.persona(sc, OP.mujer, 'f_idle_neutral_01.max.fbx', -14, -1.6, 90); fantasma(m, 0.7, 0.5); }
    await K.esperar(sc);
    frame = t => { const k = t / dur; cam.fov = vert ? 50 : 34; cam.position.set(6 - k * 3, 1.3, -1.2); cam.lookAt(-20, 0.9, -1.6); br(t);
      if (m) { m.userData.mixer.setTime(1); m.userData.op(k > 0.45 && k < 0.8 ? 0.7 : 0); }
      negro = OP.sinNegro ? 0 : (k > 0.88 ? (k - 0.88) / 0.12 : 0); pintar(t); renderer.render(sc, cam); };
  }
  return frame;
}

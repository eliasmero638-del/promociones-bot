import os, json
D = os.path.dirname(os.path.abspath(__file__))
LIB = open(os.path.join(D, 'base.js')).read()
def cab(f='', t='', s=''): return json.dumps({k: v for k, v in (('f', f), ('t', t), ('s', s)) if v}, ensure_ascii=False)
X = 'RECRE'
OF = "const sO = new THREE.Scene(); const of = oficinaNoche(sO);"
CO = "const sK = new THREE.Scene(); const co = corredor(sK, { letreros: [['CAPILLA', -7.5], ['MORGUE', -19.5]] });"
ED = "edificio(s0);"
SEG = {}
SEG[0] = (OF + "const gu = await guardia(sO, 'm_idle_look_around_02.max.fbx', 3.2, 3.4, -140); const lin = K.linterna(sO, gu, 9);", f"""
const [p, q] = plano(t, dur, [0.55]); sc = sO; gu.userData.mixer.setTime(t); lin.seguir(0.2);
of.mon.forEach((m, i) => m.on(t > 0.4 + i * 0.5 ? 1 : 0));
if (p === 0) {{ gu.visible = false; cam.fov = 50; cam.position.set(0.2, 1.4, 3.6); cam.lookAt(-0.3, 1.0, -1.2); }}
else {{ gu.visible = true; cam.fov = 44; cam.position.set(-2.6, 1.5, -2.2); cam.lookAt(2.6, 1.4, 3.0); }}
texto({cab('Quito · Ecuador', 'Nadie en el edificio')}, '', {X});""")
SEG[1] = (ED + "const ed = edificio(s0);".replace("const ed = edificio(s0);", ""), f"""
const [p, q] = plano(t, dur, [0.5]); sc = s0;
if (p === 0) {{ cam.fov = 50; cam.position.set(K.lerp(-40, -20, q), 30, 45); cam.lookAt(0, 2, -18); }}
else {{ cam.fov = 50; cam.position.set(K.lerp(14, 10, q), 2, 10); cam.lookAt(0, 5, -12); }}
texto({cab('Barrio San Juan', 'Quito', 'Centro histórico')}, '', {X});""")
SEG[2] = ("const ed = edificio(s0);", f"""
const [p, q] = plano(t, dur, [0.5]); sc = s0; ed.ventana(false);
if (p === 0) {{ cam.fov = 40; cam.position.set(-24, 1.6, 2); cam.lookAt(K.lerp(-8, 8, q), 4.5, -12); }}
else {{ cam.fov = 46; cam.position.set(0, 2.2, K.lerp(14, 9, q)); cam.lookAt(0, 6, -12); }}
texto({cab('Alrededor de 1900', 'Sanatorio', 'Luego cuartel y Hospital Militar')}, '', {X});""")
SEG[3] = ("const sW = new THREE.Scene(); salaCamas(sW);", f"""
const [p, q] = plano(t, dur, [0.5]); sc = sW;
if (p === 0) {{ cam.fov = 50; cam.position.set(0, 1.6, K.lerp(4, 0, q)); cam.lookAt(0, 1.0, -14); }}
else {{ cam.fov = 40; cam.position.set(1.2, 1.0, -4); cam.lookAt(-2.7, 0.7, K.lerp(-6, -9, q)); }}
texto({cab('Fiebre amarilla · tuberculosis', 'Gripe española')}, '', {X});""")
SEG[4] = (CO, f"""
const [p, q] = plano(t, dur, [0.5]); sc = sK; co.mover(t);
if (p === 0) {{ cam.fov = 48; cam.position.set(0.3, 1.6, K.lerp(6, 2, q)); cam.lookAt(0, 1.5, -20); }}
else {{ cam.fov = 40; cam.position.set(0.9, 1.7, K.lerp(-15, -17, q)); cam.lookAt(-1.67, 2.5, -19.5); }}
texto({cab('El pasillo', 'Capilla · morgue')}, '', {X});""")
SEG[5] = ("const sM = new THREE.Scene(); salaMuseo(sM); const nn = []; for (const [x, z, g] of [[-1.5, 1.5, 180], [-0.5, 1.8, 170], [1.2, 1.2, 200]]) nn.push(await K.personaNino(sM, x < 0 ? 'Male_Child_01' : 'Female_Child_01', 'm_idle_look_around_01.max.fbx', x, z, g));"
          "const sN = new THREE.Scene(); salaMuseo(sN, { noche: true }); const gn = await guardia(sN, 'm_idle_look_around_01.max.fbx', 0, 2.5, 180); const lnn = K.linterna(sN, gn, 8);", f"""
const [p, q] = plano(t, dur, [0.5]);
if (p === 0) {{ sc = sM; nn.forEach(n => n.userData.mixer.setTime(t)); cam.fov = 50; cam.position.set(3, 1.6, 5); cam.lookAt(-0.5, 1.4, -2); }}
else {{ sc = sN; gn.userData.mixer.setTime(t); lnn.seguir(0.15); cam.fov = 46; cam.position.set(-3, 1.5, 4.5); cam.lookAt(0, 1.4, 0); }}
texto({cab('Desde 2008', 'Museo de arte')}, '', {X});""")
SEG[6] = (CO + "const gs = []; for (const [q, x, z, g] of [['Security_Male_01', -0.8, -1, 20], ['Male_Adult_08', 0.6, -1.4, -15], ['Male_Adult_11', -0.3, -2.6, 5], ['Police_Male_03', 0.9, -3.0, -25]]) gs.push(await guardia(sK, 'm_idle_look_around_0' + (1 + gs.length % 3) + '.max.fbx', x, z, g, q)); const l1 = K.linterna(sK, gs[0], 9), l2 = K.linterna(sK, gs[1], 9);", f"""
const [p, q] = plano(t, dur, [0.5]); sc = sK; co.mover(t); gs.forEach((g, i) => g.userData.mixer.setTime(t + i)); l1.seguir(0.3); l2.seguir(0.3);
if (p === 0) {{ cam.fov = 44; cam.position.set(0, 1.5, K.lerp(4.5, 3.5, q)); cam.lookAt(0, 1.3, -2); }}
else {{ cam.fov = 30; cam.position.set(-1.0, 1.6, 1.2); cam.lookAt(0.6, 1.6, -1.4); }}
texto({cab('Cuatro guardias', 'El turno de noche')}, '', {X});""")
SEG[7] = (OF, f"""
const [p, q] = plano(t, dur, [0.4, 0.7]); sc = sO; of.mon.forEach((m, i) => m.on(p === 0 ? (q > 0.3 + i * 0.15 ? 1 : 0) : 1));
if (p === 0) {{ cam.fov = 48; cam.position.set(2.8, 1.6, 3.6); cam.lookAt(-0.5, 0.9, -1); }}
else if (p === 1) {{ cam.fov = 30; cam.position.set(-1.5, 1.1, 0.0); cam.lookAt(-1.5, 1.0, -1.7); }}
else {{ cam.fov = 34; cam.position.set(2.6, 1.3, 2.6); cam.lookAt(1.5, 0.9, 0.9); }}
texto({cab('Salas vacías', 'Un teclado que suena')}, '', {X});""")
SEG[8] = (CO + "const gr = await guardia(sK, 'm_cell_phone_talk_01.max.fbx', 0, 0, 180); const lr = K.linterna(sK, gr, 10); const sO = new THREE.Scene(); const of = oficinaNoche(sO);", f"""
const [p, q] = plano(t, dur, [0.45]); co.mover(t);
if (p === 0) {{ sc = sK; gr.position.z = K.lerp(1, -1.5, q); gr.userData.mixer.setTime(1 + t); lr.seguir(0.3); cam.fov = 44; cam.position.set(0.3, 1.6, gr.position.z - 2.6); cam.lookAt(0, 1.5, gr.position.z); }}
else {{ sc = sO; of.mon.forEach(m => m.on(1)); cam.fov = 60; cam.position.set(0.0, 1.6, 3.8); cam.lookAt(-1.2, 1.0, -1.2); }}
texto({cab('«¿Quién está en la oficina?»', '«Nadie»')}, '', RELOJ('00:47') + {X});""")
SEG[9] = (CO + "const sb = await sombra(sK, -1.2, -9);", f"""
const [p, q] = plano(t, dur, [0.5]); sc = sK; co.mover(t); sb.userData.mixer.setTime(t);
sb.position.set(K.lerp(-1.4, 2.2, t / dur), 0, -9);
if (p === 0) {{ cam.fov = 40; cam.position.set(0.2, 1.6, 2); cam.lookAt(0, 1.4, -10); }}
else {{ cam.fov = 26; cam.position.set(-0.4, 1.5, -2); cam.lookAt(sb.position.x, 1.3, -9); }}
texto({cab('Una sombra', 'que no era de nadie')}, '', {X});""")
SEG[10] = (CO + "const mj = await monja(sK, 0.6, -8, 1);", f"""
const [p, q] = plano(t, dur, [0.5]); sc = sK; co.mover(t); mj.poner(0.6, 0, K.lerp(-8, -7.2, t / dur), 0, t);
if (p === 0) {{ cam.fov = 44; cam.position.set(-0.3, 1.6, 1); cam.lookAt(0.4, 1.4, -8); }}
else {{ cam.fov = 22; cam.position.set(0.3, 1.6, -4.0); cam.lookAt(0.6, 1.5, -7.6); }}
texto({cab('Según los visitantes', 'Una monja')}, '', {X});""")
SEG[11] = ("const sR = new THREE.Scene(); const co = corredor(sR, { luz: 0.4 }); const inv = await K.persona(sR, 'Male_Adult_07', 'm_cell_phone_textmessage.max.fbx', 0, -3, 180); const lnv = K.linterna(sR, inv, 6);", f"""
const [p, q] = plano(t, dur, [0.55]); sc = sR; co.mover(t); inv.userData.mixer.setTime(t); lnv.seguir(0.4);
if (p === 0) {{ cam.fov = 44; cam.position.set(0.5, 1.5, -5.2); cam.lookAt(0, 1.4, -3); }}
else {{ cam.fov = 30; cam.position.set(-0.3, 1.45, -4.3); cam.lookAt(0, 1.35, -3); }}
texto({cab('2008 · Ricardo Mera', 'La grabación')}, '', ONDA(t, p === 1 && q > 0.25 ? '«MÍRAME»' : '') + {X});""")
SEG[12] = ("const ed = edificio(s0); const ta = M.caja(s0, 2.2, 3.0, 0.3, -12, 1.5, -11.8, M.matTex(M.TEX.ladrillo(), [2, 3], 0x9a8070)); for (const [x, c] of [[-10.3, 0x6a5a40], [-9.6, 0x3a4a5a]]) M.caja(s0, 1.4, 0.35, 0.7, x, 0.18, -10.8, M.mat(c));", f"""
const [p, q] = plano(t, dur, [0.5]); sc = s0;
if (p === 0) {{ cam.fov = 44; cam.position.set(-4, 1.5, -2); cam.lookAt(-12, 1.5, -11.5); }}
else {{ cam.fov = 32; cam.position.set(K.lerp(-11, -11.6, q), 1.4, -7.5); cam.lookAt(-12, 1.6, -11.8); }}
texto({cab('Taparon la entrada', '«La voz no se callaba»')}, '', {X});""")
MUS = "const sM = new THREE.Scene(); salaMuseo(sM); const ni = await K.personaNino(sM, 'Male_Child_01', 'm_gestic_talk_neutral_01.max.fbx', 1.0, -1.8, -30); const jo = await K.persona(sM, 'Male_Adult_02', 'all_animations_max_motextr_xy/m_walk_slow_01.max.fbx', -3, 2, 135);"
SEG[13] = (MUS, f"""
const [p, q] = plano(t, dur, [0.5]); sc = sM; ni.userData.mixer.setTime(t); jo.userData.mixer.setTime(t);
jo.position.set(K.lerp(-3.4, -0.6, t / dur), 0, K.lerp(2.6, 0.0, t / dur));
if (p === 0) {{ cam.fov = 46; cam.position.set(3.5, 1.6, 4); cam.lookAt(0, 1.0, -1); }}
else {{ cam.fov = 30; cam.position.set(-1.5, 1.2, 1.5); cam.lookAt(1.0, 0.9, -1.8); }}
texto({cab('Una visita escolar', 'José Jiménez', 'Equipo educativo del museo')}, '', {X});""")
SEG[14] = (MUS, f"""
const [p, q] = plano(t, dur, [0.55]); sc = sM; ni.userData.mixer.setTime(t); jo.position.set(-0.6, 0, 0); jo.visible = false;
if (p === 0) {{ cam.fov = 34; cam.position.set(0.0, 1.2, 1.2); cam.lookAt(1.0, 1.05, -1.8); }}
else {{ cam.fov = 40; cam.position.set(3.0, 1.2, 0.6); cam.lookAt(0.4, 0.9, -2.2); }}
texto({cab('«Estoy jugando', 'con mi amigo»')}, '', {X});""")
SEG[15] = (CO + "const vs = []; for (let i = 0; i < 5; i++) vs.push(await K.persona(sK, ['Male_Adult_01', 'Female_Adult_01', 'Male_Adult_04', 'Female_Adult_05', 'Male_Adult_10'][i], i % 2 ? 'f_idle_look_around_01.max.fbx' : 'm_idle_look_around_0' + (1 + i % 3) + '.max.fbx', (i % 2 ? 0.6 : -0.5), -2 - i * 0.9, 180)); const lv = [K.linterna(sK, vs[0], 9), K.linterna(sK, vs[2], 9)];", f"""
const [p, q] = plano(t, dur, [0.5]); sc = sK; co.mover(t); vs.forEach((v, i) => {{ v.userData.mixer.setTime(t + i); v.position.z = -2 - i * 0.9 - t * 0.25; }}); lv.forEach(l => l.seguir(0.25));
if (p === 0) {{ cam.fov = 46; cam.position.set(0.2, 1.7, -9.5 - t * 0.25); cam.lookAt(0, 1.4, -2); }}
else {{ cam.fov = 40; cam.position.set(1.2, 2.2, 1 - t * 0.25); cam.lookAt(0, 1.2, -6); }}
texto({cab('2016', 'Ecos de un Edificio', 'Recorridos de noche')}, '', {X});""")
SEG[16] = ("const sE = new THREE.Scene(); salaMuseo(sE, { noche: true }); for (const x of [-3, 0, 3]) M.caja(sE, 1.6, 2.6, 0.05, x, 1.6, -3.95, M.mat(0xb8c4cc, { metalness: 1, roughness: 0.05 })); const vi = M.caja(sE, 0.35, 0.35, 5, 0.6, 0.18, -1, M.mat(0x5a4632)); vi.rotation.y = 0.6; vi.rotation.z = 0.1;"
           "const lz = new THREE.SpotLight(0xfff0d0, 40, 14, 0.4, 0.6, 1.2); lz.position.set(2, 2.5, 5); lz.target.position.set(0, 0.5, -2); sE.add(lz, lz.target); for (const y of [1.0, 1.5]) { const c = M.caja(sE, 3.4, 0.08, 0.02, 0, y, 4.0, M.mat(0xf2c200)); c.rotation.z = y > 1.2 ? 0.12 : -0.1; }", f"""
const [p, q] = plano(t, dur, [0.5]); sc = sE;
if (p === 0) {{ cam.fov = 44; cam.position.set(0.3, 1.5, 6); cam.lookAt(0, 1.2, -2); }}
else {{ cam.fov = 36; cam.position.set(2.5, 0.9, 2); cam.lookAt(0.4, 0.3, -1.5); }}
texto({cab('2019', 'La sala de los espejos', 'Sigue cerrada')}, '', {X});""")
SEG[17] = ("const sV = new THREE.Scene(); const as = ascensor(sV); const re = await K.persona(sV, 'Business_Male_02', 'm_idle_waiting_01.max.fbx', 0.9, 2.0, 200);", f"""
const [p, q] = plano(t, dur, [0.4]); sc = sV; re.userData.mixer.setTime(t);
as.abrir(p === 0 ? 0 : K.ease(Math.min(1, q * 1.6)));
if (p === 0) {{ cam.fov = 40; cam.position.set(2.6, 1.6, 4.6); cam.lookAt(0.2, 1.4, 0); }}
else {{ cam.fov = 46; cam.position.set(0.6, 1.6, 4.6); cam.lookAt(0, 1.3, -0.6); }}
texto({cab('1997 · Palacio de Carondelet', 'René Zurita')}, '', {X});""")
SEG[18] = (CO.replace("letreros: [['CAPILLA', -7.5], ['MORGUE', -19.5]]", "luz: 0.5") + "const d1 = await K.persona(sK, 'Medical_Female_01', 'f_idle_look_around_01.max.fbx', -0.4, -2, 180); const d2 = await K.persona(sK, 'Business_Female_01', 'f_idle_nervous_01.max.fbx', 0.5, -2.4, 160);", f"""
const [p, q] = plano(t, dur, [0.5]); sc = sK; co.mover(t); d1.userData.mixer.setTime(t); d2.userData.mixer.setTime(t);
if (p === 0) {{ cam.fov = 40; cam.position.set(0.2, 1.6, -5.5); cam.lookAt(0, 1.5, -2); }}
else {{ cam.fov = 44; cam.position.set(0.0, 1.6, -1.0); cam.lookAt(0, 1.5, -14); }}
texto({cab('Centro de Salud N.º 1', 'Una voz en el pasillo')}, '', {X});""")
SEG[19] = (CO + "const gr = await guardia(sK, 'all_animations_max_motextr_xy/m_walk_slow_01.max.fbx', 0, 0, 180); const lr = K.linterna(sK, gr, 10);" + OF, f"""
const [p, q] = plano(t, dur, [0.5]); co.mover(t);
if (p === 0) {{ sc = sK; gr.position.z = K.lerp(2, -2, q); gr.userData.mixer.setTime(t); lr.seguir(0.3); cam.fov = 46; cam.position.set(-0.4, 1.4, gr.position.z - 3); cam.lookAt(0, 1.3, gr.position.z); }}
else {{ sc = sO; of.mon.forEach((m, i) => m.on(i === 2 ? (Math.sin(t * 7) > 0 ? 1 : 0.6) : 1)); cam.fov = K.lerp(50, 40, q); cam.position.set(2.5, 1.6, 4); cam.lookAt(-0.5, 1, -1); }}
texto({cab('Cada noche', 'Pantallas encendidas')}, '', {X});""")
SEG[20] = ("const ed = edificio(s0);", f"""
const [p, q] = plano(t, dur, [0.45]); sc = s0; ed.ventana(t > dur * 0.2);
if (p === 0) {{ cam.fov = 46; cam.position.set(4, 1.6, 6); cam.lookAt(4, 5, -12); }}
else {{ cam.fov = K.lerp(30, 12, K.ease(q)); cam.position.set(5.2, 1.7, 2); cam.lookAt(7.2, 7.0, -12); }}
texto({cab('Barrio San Juan · Quito', 'No te quedes mirando')}, '', {X});""")
SCN = ['s0', 'sO', 'sK', 'sW', 'sM', 'sN', 'sR', 'sE', 'sV']
TPL = """
export async function montar(ctx) {
  ({ THREE, M, K, G } = ctx); const { W, H, renderer, scene: s0, cam, texto, dur } = ctx;
  %s
  for (const o of [%s]) if (o) await K.esperar(o);
  return t => { let sc = s0; renderer.toneMappingExposure = 1.2; %s
    renderer.render(sc, cam); };
}
"""
if __name__ == '__main__':
    lst = ', '.join(f"typeof {n} !== 'undefined' ? {n} : null" for n in SCN)
    for i, (setup, frame) in SEG.items():
        open(os.path.join(D, 'esc', f'esc_{i}.js'), 'w').write(LIB + TPL % (setup, lst, frame))
    print(len(SEG))

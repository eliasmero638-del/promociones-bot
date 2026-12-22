import os
D = os.path.dirname(os.path.abspath(__file__))
LIB = open(os.path.join(D, 'lib.js')).read()
CALLE = "colonia(s0); const pat = patrulla(s0); const fig = await figura(s0, 9, 0.6); const ra = rama(s0, 9.6, 5.5, -0.8); arbol(s0, 10.2, -5.6, 7.5, rnd(4));"
INT = "const sI = new THREE.Scene(); colonia(sI); interior(sI); const poli = await K.persona(sI, 'Police_Male_01', 'm_sit_chair_idle_nervous_01.max.fbx', 0, 0, 90); K.uniformar(poli, { color: [40, 62, 125] }); const figI = await figura(sI, 3.4, 0.2);"
REP = "const sR = new THREE.Scene(); const cr = cuartoReportero(sR); const rep = await K.persona(sR, 'Male_Adult_05', 'm_sit_table_idle_nervous_01.max.fbx', 0, 0.25, 180);"
AMB = ("const sA = new THREE.Scene(); colonia(sA, 9); const patA = patrulla(sA); patA.position.set(4.2, 0, -2.6); patA.rotation.y = 0.5; const amb = ambulancia(sA); amb.position.set(-3.5, 0, 1.6);"
       "const poliA = await K.persona(sA, 'Police_Male_01', 'm_sit_chair_idle_nervous_01.max.fbx', 1.0, -3.95, 15); poliA.position.y = -0.22; K.uniformar(poliA, { color: [40, 62, 125] });"
       "const med1 = await K.persona(sA, 'Medical_Male_01', 'm_crouch_idle.max.fbx', 1.55, -3.2, -120); const med2 = await K.persona(sA, 'Medical_Female_01', 'f_idle_nervous_01.max.fbx', 0.2, -2.9, 150);"
       "const repA = await K.persona(sA, 'Male_Adult_05', 'm_take_picture.max.fbx', -1.6, -1.2, 120);")
HOS = "const sH = new THREE.Scene(); K.consultorio(sH); const poliH = await K.persona(sH, 'Police_Male_01', 'm_sit_chair_idle_neutral_01.max.fbx', -1.4, -1.6, 0); poliH.position.y = 0.33; K.uniformar(poliH, { color: [40, 62, 125] }); const doc = await K.persona(sH, 'Medical_Male_01', 'm_documents_check.max.fbx', -0.2, -0.7, -100);"
CAS = ("const sC = new THREE.Scene(); colonia(sC, 21); cerroSilla(sC); const cas = caseta(sC); cas.position.set(-3, 0, 2.6); const guar = await K.persona(sC, 'Security_Male_01', 'm_idle_look_around_02.max.fbx', -1.2, 4.2, 200);"
       "const b1 = await figura(sC, 16, -1); const b2 = await figura(sC, 18, 0.8);")
SIF = "const sS = new THREE.Scene(); colonia(sS, 33); cerroSilla(sS); const poliS = await K.persona(sS, 'Police_Male_03', 'm_idle_look_around_01.max.fbx', 0, 3.5, 160); const patS = patrulla(sS); patS.position.set(-3, 0, 1.4); const vuela = await figura(sS, 0, -6);"
REC = "const sZ = new THREE.Scene(); K.salaModerna(sZ); const ex = await K.persona(sZ, 'Police_Male_01', 'm_sit_chair_idle_nervous_01.max.fbx', 0.45, -1.3, 0); K.uniformar(ex, { color: [62, 60, 58] });"
X = "RECRE"
def cab(f='', t='', s=''):
    import json
    return json.dumps({k: v for k, v in (('f', f), ('t', t), ('s', s)) if v}, ensure_ascii=False)

SEG = {}
# 0 gancho: cae del árbol y flota
SEG[0] = (CALLE + INT, f"""
const [p, q] = plano(t, dur, [0.5]); pat.torreta(t, false);
if (p === 0) {{ sc = s0; pat.position.set(K.lerp(-6, -4.5, q), 0, 1.4); ra.mover(3, t); fig.poner(9, K.lerp(5.6, 0.6, K.ease(Math.min(1, q * 1.7))), 0.6, -90, t);
  cam.fov = 55; cam.position.set(4.5, 0.6, 5.5); cam.lookAt(9, K.lerp(4.5, 1.6, K.ease(q)), 0); sacudir(cam, q < 0.6 ? 0.02 : 0, t); }}
else {{ sc = sI; poli.userData.mixer.setTime(t); figI.poner(3.6, 0.55, 0.2, -90, t);
  cam.fov = K.lerp(62, 50, q); cam.position.set(-0.55, 1.45, 0.25); cam.lookAt(2.5, 1.35, 0.1); }}
texto({cab('Historia real', 'Nuevo León, 2004')}, '', {X});""")
# 1 fecha / lugar
SEG[1] = ("colonia(s0); cerroSilla(s0); const pat = patrulla(s0);", f"""
const [p, q] = plano(t, dur, [0.5]); sc = s0; pat.torreta(t, false);
s0.fog.density = p === 0 ? 0.006 : 0.035; if (p === 0) {{ pat.position.set(-30, 0, 1.4); cam.fov = 50; cam.position.set(K.lerp(-20, -8, q), 22, 26); cam.lookAt(K.lerp(-10, 0, q), 0, -10); }}
else {{ pat.position.set(K.lerp(-14, -2, q), 0, 1.4); cam.fov = 44; cam.position.set(2, 1.2, 6); cam.lookAt(pat.position.x, 0.9, 1.4); }}
texto({cab('16 de enero de 2004', 'Guadalupe', 'Nuevo León · México')}, '', RELOJ('MADRUGADA') + {X});""")
# 2 Leonardo en la ronda
SEG[2] = ("colonia(s0); const pat = patrulla(s0);" + INT.replace("const figI = await figura(sI, 3.4, 0.2);", ""), f"""
const [p, q] = plano(t, dur, [0.38, 0.72]); pat.torreta(t, false);
if (p === 1) {{ sc = sI; poli.userData.mixer.setTime(t); cam.fov = 46; cam.position.set(0.8, 1.25, -0.35); cam.lookAt(0, K.lerp(1.25, 1.2, q), 0); }}
else {{ sc = s0; const x0 = p === 0 ? -16 : 0; pat.position.set(x0 + q * 9, 0, 1.4);
  if (p === 0) {{ cam.fov = 48; cam.position.set(x0 - 3, 4.2, 5.4); cam.lookAt(pat.position.x + 3, 0.6, 0); }} else {{ cam.fov = 50; cam.position.set(pat.position.x - 7, 2.2, 1.4); cam.lookAt(pat.position.x + 4, 1.2, 1.4); }} }}
texto({cab('Turno de noche', 'Leonardo Samaniego', 'Policía de Guadalupe')}, '', {X});""")
# 3 calle oscura, radio, dobla por la calle de árboles
SEG[3] = (CALLE + INT.replace("const figI = await figura(sI, 3.4, 0.2);", ""), f"""
const [p, q] = plano(t, dur, [0.3, 0.6]); pat.torreta(t, false); fig.p.visible = false;
if (p === 0) {{ sc = s0; pat.position.set(-30, 0, 1.4); cam.fov = 45; cam.position.set(K.lerp(-12, -9, q), 1.6, 3.5); cam.lookAt(K.lerp(-6, -2, q), 1.8, -8); }}
else if (p === 1) {{ sc = sI; poli.userData.mixer.setTime(t); cam.fov = 30; cam.position.set(0.2, 1.05, -0.35); cam.lookAt(0.72, 0.86, -0.5); }}
else {{ sc = s0; pat.position.set(K.lerp(-6, 1, q), 0, 1.4); cam.fov = 52; cam.position.set(4, 4.5, 6); cam.lookAt(K.lerp(-2, 6, q), 1, 0); }}
texto({cab('Ni un alma en la calle', 'Solo la radio')}, '', RELOJ('MADRUGADA') + {X});""")
# 4 cae algo pesado de las ramas
SEG[4] = (CALLE, f"""
const [p, q] = plano(t, dur, [0.4]); sc = s0; pat.torreta(t, false); pat.position.set(1.5, 0, 1.4);
if (p === 0) {{ ra.mover(1 + q * 3, t); fig.p.visible = false; cam.fov = 40; cam.position.set(7, 1.2, 4); cam.lookAt(9.6, 5.2, -0.8); }}
else {{ fig.p.visible = true; ra.mover(2.5 * (1 - q), t); fig.poner(9, K.lerp(5.4, 0.6, K.ease(Math.min(1, q * 2))), 0.6, -90, t);
  cam.fov = 50; cam.position.set(4.6, 1.5, 3.2); cam.lookAt(9, K.lerp(4, 1.5, K.ease(q)), 0.6); }}
texto({cab('Algo cayó', 'desde las ramas')}, '', {X});""")
# 5 flotando
SEG[5] = (CALLE, f"""
const [p, q] = plano(t, dur, [0.5]); sc = s0; pat.torreta(t, false); pat.position.set(1.5, 0, 1.4); fig.poner(9, 0.6, 0.6, -90, t);
if (p === 0) {{ cam.fov = 38; cam.position.set(K.lerp(6.5, 7.2, q), 0.15, 2.2); cam.lookAt(9, 0.5, 0.6); }}
else {{ cam.fov = 45; cam.position.set(K.lerp(-2.0, 0.0, q), 2.4, 1.4); cam.lookAt(9, 1.4, 0.6); }}
texto({cab('No tocó el suelo', 'Flotando')}, '', {X});""")
# 6 luces: frena, prende las altas, ella se esconde de la luz (ojos cerrados = sin ojos negros)
SEG[6] = (CALLE + INT, f"""
const [p, q] = plano(t, dur, [0.3, 0.62]); pat.torreta(t, false);
if (p === 0) {{ sc = sI; poli.userData.mixer.setTime(t); figI.poner(3.6, 0.55, 0.2, -90, t); cam.fov = 46; cam.position.set(0.8, 1.25, -0.35); cam.lookAt(0, 1.2, 0); }}
else if (p === 1) {{ sc = s0; pat.position.set(1.5, 0, 1.4); fig.poner(9, 0.6, 0.6, -90, t); cam.fov = 48; cam.position.set(-3, 1.3, 2.6); cam.lookAt(9, 1.4, 0.8); }}
else {{ sc = s0; pat.position.set(1.5, 0, 1.4); fig.poner(9, 0.6, 0.6, -90, t); fig.p.rotation.y = (-90 + 35 * K.ease(q)) * Math.PI / 180;
  cam.fov = 24; cam.position.set(6.2, 1.85, 0.9); cam.lookAt(9, 2.15, 0.6); }}
texto({cab('Le apuntó con las luces', 'y ella se escondía')}, '', {X});""")
# 7 cita: ojos negros
SEG[7] = (CALLE, f"""
const [p, q] = plano(t, dur, [0.5]); sc = s0; pat.position.set(1.5, 0, 1.4); pat.torreta(t, false); fig.poner(9, 0.6, 0.6, -90, t);
if (p === 0) {{ cam.fov = 22; cam.position.set(K.lerp(5.6, 6.3, q), 2.15, 0.62); cam.lookAt(9, 2.2, 0.6); }}
else {{ cam.fov = K.lerp(16, 11, q); cam.position.set(6.4, 2.18, 0.7); cam.lookAt(9, 2.22, 0.6); }}
texto({cab('Su testimonio', '«Ojos negros»')}, '', {X});""")
# 8 sin pupilas (primerísimo plano + plano general amenazante)
SEG[8] = (CALLE, f"""
const [p, q] = plano(t, dur, [0.55]); sc = s0; pat.position.set(1.5, 0, 1.4); pat.torreta(t, false); fig.poner(9, 0.6, 0.6, -90, t);
if (p === 0) {{ cam.fov = K.lerp(12, 8, q); cam.position.set(6.6, 2.2, 0.62); cam.lookAt(9, 2.23, 0.6); }}
else {{ cam.fov = 40; cam.position.set(12.5, 0.4, 3.5); cam.lookAt(7, 2.4, 0.6); }}
texto({cab('«Sin pupilas»', 'Completamente negros')}, '', {X});""")
# 9 se acerca, reversa
SEG[9] = (CALLE + INT, f"""
const [p, q] = plano(t, dur, [0.36, 0.7]); pat.torreta(t, false);
if (p === 0) {{ sc = s0; pat.position.set(1.5, 0, 1.4); fig.poner(K.lerp(9, 6.5, q), 0.6, K.lerp(0.6, 1.2, q), -90, t); cam.fov = 44; cam.position.set(12, 1.4, 4); cam.lookAt(5, 1.4, 0.8); }}
else if (p === 1) {{ sc = sI; poli.userData.mixer.setTime(t * 1.6); figI.poner(K.lerp(4.5, 2.6, q), 0.55, 0.1, -90, t); cam.fov = 58; cam.position.set(-0.55, 1.45, 0.25); cam.lookAt(2.5, 1.3, 0); sacudir(cam, 0.01, t); }}
else {{ sc = s0; pat.position.set(K.lerp(1.5, -3.5, q), 0, 1.4); fig.poner(K.lerp(6.5, 2.2, q), 0.6, 1.2, -90, t); cam.fov = 50; cam.position.set(pat.position.x - 6, 3.2, 5.5); cam.lookAt(pat.position.x + 2, 1, 1.2); }}
texto({cab('Metió reversa', 'pero ella lo seguía')}, '', {X});""")
# 10 manos en el parabrisas, rayones, sacudida
SEG[10] = (INT.replace("await figura(sI, 3.4, 0.2)", "await figura(sI, 1.75, -0.05)") + "const ray = rayones(sI, 1.0, 1.35, -0.3);", f"""
const [p, q] = plano(t, dur, [0.35, 0.7]); sc = sI; poli.userData.mixer.setTime(1 + t * 2); figI.poner(1.75, 0.25, -0.05, -90, t);
ray(p === 0 ? 0 : p === 1 ? q * 0.6 : 0.6 + q * 0.4);
if (p === 0) {{ cam.fov = 60; cam.position.set(-0.55, 1.45, 0.25); cam.lookAt(2, 1.5, -0.1); }}
else if (p === 1) {{ cam.fov = 48; cam.position.set(0.5, 1.35, -0.1); cam.lookAt(1.8, 1.55, -0.1); }}
else {{ cam.fov = 50; cam.position.set(0.85, 1.25, -0.4); cam.lookAt(0, 1.2, 0); }}
sacudir(cam, 0.025, t);
texto({cab('Las manos', 'sobre el parabrisas')}, '', {X});""")
# 11 radio, choque, pierde el conocimiento
SEG[11] = (INT.replace("const figI = await figura(sI, 3.4, 0.2);", "") + "const radioC = await K.clip('m_cell_phone_talk_01.max.fbx'); let rc = false;" + "colonia(s0); const pat = patrulla(s0); const poste = M.caja(s0, 0.2, 7, 0.2, 6, 3.5, -3.9, M.mat(0x3a3a3a));", f"""
const [p, q] = plano(t, dur, [0.42, 0.75]);
if (p === 0) {{ sc = sI; if (!rc) {{ rc = true; K.cambiarClip(poli, radioC); }} poli.userData.mixer.setTime(1 + t); cam.fov = 52; cam.position.set(0.85, 1.35, -0.5); cam.lookAt(0, 1.3, 0); sacudir(cam, 0.012, t); }}
else if (p === 1) {{ sc = s0; pat.torreta(t, true); const kk = K.ease(q); pat.position.set(K.lerp(-2, 4.6, kk), 0, K.lerp(1.4, -2.6, kk)); pat.rotation.y = 0.5 * kk; cam.fov = 50; cam.position.set(0, 2, 7); cam.lookAt(pat.position.x, 1, pat.position.z); if (q > 0.85) sacudir(cam, 0.08, t); }}
else {{ sc = sI; poli.userData.mixer.setTime(2); cam.fov = 44; cam.position.set(0.8, 1.25, -0.3); cam.lookAt(0, 1.2, 0); renderer.toneMappingExposure = K.lerp(1.2, 0.05, q); }}
if (p < 2) renderer.toneMappingExposure = 1.2;
texto({cab('Pidió refuerzos', 'y todo se apagó')}, '', {X});""")
# 12 reportero escucha la frecuencia
SEG[12] = (REP, f"""
const [p, q] = plano(t, dur, [0.4, 0.75]); sc = sR; cr.mover(t); rep.userData.mixer.setTime(t);
if (p === 0) {{ cam.fov = 45; cam.position.set(1.6, 1.5, 1.6); cam.lookAt(0, 1.0, -0.5); }}
else if (p === 1) {{ cam.fov = 36; cam.position.set(0.8, 1.2, 0.2); cam.lookAt(0.12, 0.87, -0.7); }}
else {{ cam.fov = 34; cam.position.set(0.15, 1.35, -0.95); cam.lookAt(0, 1.25, 0.25); }}
texto({cab('Esa misma madrugada', 'La frecuencia')}, '', RELOJ('MADRUGADA') + {X});""")
# 13 "vio a una bruja"
SEG[13] = (REP + "const pc = await K.clip('m_idle_nervous_02.max.fbx'); let cc = false;", f"""
const [p, q] = plano(t, dur, [0.5]); sc = sR; cr.mover(t);
if (p === 0) {{ rep.userData.mixer.setTime(t); cam.fov = 34; cam.position.set(0.75, 1.15, 0.15); cam.lookAt(0.1, 0.88, -0.7); }}
else {{ if (!cc) {{ cc = true; K.cambiarClip(rep, pc); rep.position.set(-0.3, 0, 0.5); }} rep.userData.mixer.setTime(t); cam.fov = 40; cam.position.set(1.3, 1.6, -0.4); cam.lookAt(-0.3, 1.5, 0.5); }}
texto({cab('Por la radio', '«Vio a una bruja»')}, '', {X});""")
# 14 paramédicos, piel pálida
SEG[14] = (AMB, f"""
const [p, q] = plano(t, dur, [0.4]); sc = sA; amb.luces(t); patA.torreta(t, true);
for (const a of [poliA, med1, med2, repA]) a.userData.mixer.setTime(t);
if (p === 0) {{ cam.fov = 50; cam.position.set(K.lerp(7, 5.5, q), 2.8, 4.5); cam.lookAt(0, 0.8, -2.5); }}
else {{ cam.fov = 42; cam.position.set(0.65, 1.0, -3.2); cam.lookAt(1.0, 1.0, -3.95); }}
texto({cab('Llegó el reportero', 'Pálido y temblando')}, '', {X});""")
# 15 "Una persona cayó encima de mí"
SEG[15] = (AMB + "const ha = await K.clip('m_gestic_talk_neutral_01.max.fbx');", f"""
const [p, q] = plano(t, dur, [0.5]); sc = sA; amb.luces(t); patA.torreta(t, true);
for (const a of [poliA, med1, med2, repA]) a.userData.mixer.setTime(t);
if (p === 0) {{ cam.fov = 26; cam.position.set(1.35, 1.05, -2.0); cam.lookAt(1.0, 0.95, -3.9); }}
else {{ cam.fov = 42; cam.position.set(3.6, 1.6, -0.8); cam.lookAt(0.6, 0.9, -3.4); }}
texto({cab('Lo primero que dijo', '«Me siguió»')}, '', {X});""")
# 16 botas desamarradas, cinturón y chaleco
SEG[16] = (INT.replace("const figI = await figura(sI, 3.4, 0.2);", "") + "const desm = await K.clip('m_sit_chair_idle_neutral_01.max.fbx'); K.cambiarClip(poli, desm); const lz = new THREE.SpotLight(0xfff0d0, 30, 4, 0.6, 0.5, 1); lz.position.set(0.9, 1.4, -0.6); lz.target.position.set(0.3, 0.3, 0); sI.add(lz, lz.target);", f"""
const [p, q] = plano(t, dur, [1.0]); sc = sI; poli.userData.mixer.setTime(0.5);
if (p === 0) {{ cam.fov = 45; cam.position.set(0.85, 1.3, -0.45); cam.lookAt(0, K.lerp(1.25, 0.9, K.ease(q)), 0); }}
else {{ cam.fov = 50; cam.position.set(1.0, 0.95, 0.5); cam.lookAt(0.3, K.lerp(0.6, 0.3, K.ease(q)), 0); }}
texto({cab('Cinturón y chaleco puestos', 'Las botas desamarradas')}, '', {X});""")
# 17 hueco en la memoria: calle vacía, la figura ya no está
SEG[17] = (CALLE, f"""
const [p, q] = plano(t, dur, [0.5]); sc = s0; pat.position.set(4.6, 0, -2.6); pat.rotation.y = 0.5; pat.torreta(t, true); fig.p.visible = false;
if (p === 0) {{ cam.fov = 40; cam.position.set(K.lerp(12, 10, q), 1.2, 4); cam.lookAt(5, 1, -2); }}
else {{ cam.fov = 50; cam.position.set(9, 1.4, 3.5); cam.lookAt(9.6, K.lerp(2, 5.2, K.ease(q)), -0.8); ra.mover(0.3, t); }}
texto({cab('Minutos', 'que no recuerda')}, '', RELOJ('??:??') + {X});""")
# 18 hospital, exámenes normales
SEG[18] = (HOS, f"""
const [p, q] = plano(t, dur, [0.5]); sc = sH; poliH.userData.mixer.setTime(t); doc.userData.mixer.setTime(t);
if (p === 0) {{ cam.fov = 45; cam.position.set(1.6, 1.6, 2.2); cam.lookAt(-1.0, 1.1, -1.3); }}
else {{ cam.fov = 30; cam.position.set(-1.1, 1.35, 0.3); cam.lookAt(-1.4, 1.25, -1.5); }}
texto({cab('En el hospital', 'Todo salió normal')}, '', {X});""")
# 19 Manuel Sifuentes, 5 de enero, alguien volando
SEG[19] = (SIF, f"""
const [p, q] = plano(t, dur, [0.45]); sc = sS; patS.torreta(t, false); poliS.userData.mixer.setTime(t); K.mirarArriba(poliS, 30);
vuela.poner(K.lerp(-14, 14, (t / dur)), 7, -4, 90, t);
if (p === 0) {{ cam.fov = 44; cam.position.set(1.2, 1.4, 5.8); cam.lookAt(0, 1.6, 3.5); }}
else {{ cam.fov = 55; cam.position.set(0.3, 1.5, 4.6); cam.lookAt(vuela.p.position.x * 0.8, 7.5, -4); }}
texto({cab('5 de enero de 2004', 'Manuel Sifuentes', 'Otro policía de Guadalupe')}, '', {X});""")
# 20 caseta, dos mujeres de negro, cerros
SEG[20] = (CAS, f"""
const [p, q] = plano(t, dur, [0.4]); sc = sC; guar.userData.mixer.setTime(t);
b1.poner(16, 0.4, -1, -80, t); b2.poner(18, 0.4, 0.8, -100, t + 2);
if (p === 0) {{ cam.fov = 48; cam.position.set(2.5, 1.6, 5.6); cam.lookAt(-2, 1.5, 3.4); }}
else {{ cam.fov = 30; cam.position.set(-1.0, 1.7, 4.4); cam.lookAt(17, 1.6, 0); }}
texto({cab('Gerardo Garza', 'Guardia de una caseta')}, '', {X});""")
# 21 el caso dio la vuelta a México
SEG[21] = ("colonia(s0, 40); cerroSilla(s0, -90); const pat = patrulla(s0); pat.position.set(-4, 0, 1.4);", f"""
const [p, q] = plano(t, dur, [0.5]); sc = s0; pat.torreta(t, true);
s0.fog.density = p === 0 ? 0.006 : 0.035; if (p === 0) {{ cam.fov = 50; cam.position.set(K.lerp(-30, 10, q), 30, 30); cam.lookAt(K.lerp(-20, 10, q), 2, -30); }}
else {{ cam.fov = 40; cam.position.set(2, 0.8, 6); cam.lookAt(-4, 1.2, 1.4); }}
texto({cab('Nuevo León · 2004', 'El caso', 'dio la vuelta a México')}, '', {X});""")
# 22 dejó la policía, sigue soñando con esos ojos
SEG[22] = (REC + "const fz = await figura(sZ, -1.2, -0.5);", f"""
const [p, q] = plano(t, dur, [0.5]); sc = sZ; ex.userData.mixer.setTime(t);
if (p === 0) {{ fz.p.visible = false; cam.fov = 40; cam.position.set(1.6, 1.4, 2.5); cam.lookAt(0.3, 1.0, -1.3); }}
else {{ fz.p.visible = true; fz.poner(-1.2, 0, K.lerp(-0.8, -0.2, q), 60, t); cam.fov = 34; cam.position.set(1.4, 1.4, 1.0); cam.lookAt(-0.9, 1.5, -0.5); }} renderer.toneMappingExposure = 0.55;
texto({cab('Años después', '«Esos ojos»')}, '', {X});""")
# 23 final: la figura se acerca en la oscuridad
SEG[23] = (CALLE, f"""
const [p, q] = plano(t, dur, [0.55]); sc = s0; pat.position.set(-30, 0, 1.4);
if (p === 0) {{ fig.poner(K.lerp(9, 7.5, q), 0.6, 0.6, -90, t); cam.fov = 40; cam.position.set(2, 1.6, 0.8); cam.lookAt(9, 1.8, 0.6); }}
else {{ fig.poner(9, 0.6, 0.6, -90, t); cam.fov = K.lerp(22, 9, K.ease(q)); cam.position.set(5.8, 2.18, 0.62); cam.lookAt(9, 2.22, 0.6); }}
texto({cab('Guadalupe, Nuevo León', '¿Qué vio?')}, '', {X});""")

TPL = """
export async function montar(ctx) {
  ({ THREE, M, K, G } = ctx); const { W, H, renderer, scene: s0, cam, texto, dur } = ctx;
  %s
  for (const o of [s0, typeof sI !== 'undefined' ? sI : null, typeof sR !== 'undefined' ? sR : null, typeof sA !== 'undefined' ? sA : null, typeof sH !== 'undefined' ? sH : null, typeof sC !== 'undefined' ? sC : null, typeof sS !== 'undefined' ? sS : null, typeof sZ !== 'undefined' ? sZ : null]) if (o) await K.esperar(o);
  return t => { let sc = s0; renderer.toneMappingExposure = 1.2; %s
    renderer.render(sc, cam); };
}
"""
if __name__ == '__main__':
    for i, (setup, frame) in SEG.items():
        js = LIB + TPL % (setup, frame)
        # esperar texturas de todas las escenas creadas
        open(os.path.join(D, 'esc', f'esc_{i}.js'), 'w').write(js)
    print(len(SEG), 'escenas')

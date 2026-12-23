def tomas(S, at, T):
    import re, unicodedata
    nz = lambda w: re.sub(r'[^a-z0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    W = [(s['t0'] + a, nz(w)) for s in S for a, b, w in s['words']]
    ult = [0.0]
    def en(frase):
        f = [nz(x) for x in frase.split()]
        for i in range(len(W) - len(f) + 1):
            if W[i][0] >= ult[0] and all(W[i + j][1].startswith(f[j]) for j in range(len(f))):
                ult[0] = W[i][0]; return round(W[i][0] - 0.05, 3)
        raise SystemExit('no hallé: ' + frase)
    seg = lambda spk, n=0: [s for s in S if s['spk'] == spk][n]['t0'] - 0.05
    L = [
        dict(t=0, n='gancho', hora='3:07 AM'),
        dict(t=en('Hospital Saint'), n='ext', cab=['HOSPITAL ST. BARNABAS', 'LIBODE · SUDÁFRICA · MARZO 2011']),
        dict(t=en('Es un hospital'), n='pasillo'),
        dict(t=en('De noche solo'), n='guardia', hora='11:30 PM'),
        dict(t=en('Todo empezó'), n='estudiantes', hora='2:40 AM', cab=['TRES SEMANAS ANTES', 'PABELLÓN DE ESTUDIANTES']),
        dict(t=en('alguien golpeó'), n='puerta', hora='2:41 AM'),
        dict(t=seg('S'), n='est_habla'),
        dict(t=en('Nadie respondió'), n='abren'),
        dict(t=en('El pasillo estaba'), n='pasillo'),
        dict(t=en('Los estudiantes avisaron'), n='estudiantes2'),
        dict(t=en('Pero entonces'), n='rumores'),
        dict(t=en('En la unidad'), n='uci', hora='3:15 AM', cab=['CUIDADOS INTENSIVOS', 'TURNO DE NOCHE']),
        dict(t=en('Una enfermera contó'), n='enf_uci'),
        dict(t=seg('E'), n='enf_habla'),
        dict(t=en('Lo intentaban'), n='monitores'),
        dict(t=en('Las máquinas se apagaban'), n='reinicia'),
        dict(t=en('Después vino'), n='maternidad', hora='1:20 AM', cab=['MATERNIDAD', 'SAINT BARNABAS']),
        dict(t=en('se le acercó'), n='fant_cama'),
        dict(t=seg('F'), n='fant_habla'),
        dict(t=en('La paciente obedeció'), n='pac'),
        dict(t=en('Cuando la enfermera'), n='pac_pregunta'),
        dict(t=en('Y luego está'), n='ext_trab', hora='10:50 PM'),
        dict(t=en('se cruzó'), n='ext_fant'),
        dict(t=seg('F', 1), n='fant2_habla'),
        dict(t=en('Él contó'), n='desaparece'),
        dict(t=en('frente a sus'), n='trab_rostro'),
        dict(t=en('Los testimonios'), n='cansancio'),
        dict(t=en('El miedo llegó'), n='oficina', cab=['SIZWE KUPELO', 'PORTAVOZ · DEPARTAMENTO DE SALUD']),
        dict(t=seg('K'), n='kup_habla'),
        dict(t=en('Y había otra'), n='quirofano'),
        dict(t=en('Imagina'), n='camina', hora='3:00 AM'),
        dict(t=en('Escuchas'), n='pasos', hora='3:00 AM'),
        dict(t=seg('E', 1), n='enf_habla2', hora='3:01 AM'),
        dict(t=en('Silencio'), n='pasillo_vacio', hora='3:01 AM'),
        dict(t=en('Qué pasó'), n='ext_final'),
        dict(t=en('Pero hay otras'), n='reinicia'),
        dict(t=en('El cansancio'), n='cansancio'),
        dict(t=en('Y la mujer'), n='pac'),
        dict(t=en('Hasta hoy'), n='periodico'),
        dict(t=en('Lo único'), n='pasillo_fin', hora='3:07 AM'),
        dict(t=en('Síguenos'), n='ext_final2'),
    ]
    return L

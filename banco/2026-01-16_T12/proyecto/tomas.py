def tomas(S, at, T):
    import unicodedata, re
    nz = lambda x: re.sub(r'[^a-z0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', x.lower()) if unicodedata.category(c) != 'Mn'))
    W = [(s['t0'] + a, nz(w), s['spk']) for s in S for a, b, w in s['words']]
    def w(frase, n=1):
        f = [nz(x) for x in frase.split()]
        c = 0
        for i in range(len(W) - len(f) + 1):
            if all(W[i + j][1].startswith(f[j]) for j in range(len(f))):
                c += 1
                if c == n: return round(W[i][0] - 0.05, 3)
        raise SystemExit('no hallé: ' + frase)
    def spk(letra, n=1):
        c = 0
        for s in S:
            if s['spk'] == letra:
                c += 1
                if c == n: return round(s['t0'] - 0.1, 3)
        raise SystemExit('sin segmento ' + letra)
    tt = [
        dict(t=0, n='gancho', cab=['LA ISLA DE LAS MUÑECAS', 'XOCHIMILCO · MÉXICO']),
        dict(t=w('Decía'), n='munecas'),
        dict(t=w('Xochimilco Ciudad'), n='canales', cab=['XOCHIMILCO', 'CIUDAD DE MÉXICO']),
        dict(t=w('En los años cincuenta'), n='julian_llega', hora='AÑOS 50', cant=0),
        dict(t=w('Sembraba'), n='julian_cara', hora='AÑOS 50', cant=0),
        dict(t=w('Era un lugar'), n='canal_noche', cant=0),
        dict(t=w('Según lo que'), n='lirios', cant=0),
        dict(t=w('Era una niña'), n='grito', cant=0),
        dict(t=w('Se había ahogado'), n='agua', cant=0),
        dict(t=w('Poco después'), n='muneca_agua', cant=0),
        dict(t=w('la sacó'), n='cuelga', cant=0),
        dict(t=spk('J', 1), n='julian_habla', cant=0),
        dict(t=w('Pero desde esa noche'), n='noche', hora='11:48 PM', cant=0),
        dict(t=w('Escuchaba'), n='pasos', hora='11:52 PM', cant=0),
        dict(t=w('Y una vocecita'), n='voz', hora='11:53 PM', cant=0),
        dict(t=spk('J', 2), n='julian_quien', hora='11:53 PM', cant=0),
        dict(t=w('Nadie respondía'), n='canal_noche', hora='11:54 PM', cant=0),
        dict(t=w('Cuando sus cosechas'), n='cosecha', cant=0.02),
        dict(t=w('Y empezó a buscar'), n='basura'),
        dict(t=w('Las colgaba'), n='cuelga2'),
        dict(t=w('Sin cabeza'), n='munecas2', cant=0.6),
        dict(t=w('Primero fueron'), n='isla_crece'),
        dict(t=w('Los remeros'), n='trajinera', hora='10:20 PM'),
        dict(t=spk('T', 1), n='turista_pregunta'),
        dict(t=spk('R', 1), n='remero_habla'),
        dict(t=w('Hay quien'), n='munecas_giran', hora='3:00 AM'),
        dict(t=w('Llegó el año'), n='pesca', hora='2001', cab=['XOCHIMILCO', 'AÑO 2001']),
        dict(t=w('De pronto'), n='julian_mira', hora='2001'),
        dict(t=spk('A', 1), n='anastasio_habla', hora='2001'),
        dict(t=spk('J', 3), n='julian_llaman', hora='2001'),
        dict(t=w('Según contó después'), n='agua_sirenas', hora='2001'),
        dict(t=w('Anastasio se alejó'), n='vacio', hora='2001'),
        dict(t=w('La caña'), n='sombrero', hora='2001'),
        dict(t=w('Lo encontró'), n='anastasio_miedo', hora='2001'),
        dict(t=w('Según la familia'), n='isla_noche'),
        dict(t=w('Después de su muerte'), n='turistas', hora='HOY'),
        dict(t=w('Y hay visitantes'), n='munecas_giran', hora='HOY'),
        dict(t=w('Los escépticos'), n='viento'),
        dict(t=w('Pero las muñecas siguen'), n='final'),
        dict(t=w('Si algún día'), n='munecas_giran'),
        dict(t=w('Síguenos'), n='final'),
    ]
    return tt

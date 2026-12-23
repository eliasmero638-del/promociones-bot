import re, unicodedata
def tomas(S, at, T):
    norm = lambda w: re.sub(r'[^a-z0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    W = [(s['t0'] + a, norm(w)) for s in S for a, b, w in s['words']]
    usado = [0]
    def w(frase):
        f = [norm(x) for x in frase.split() if norm(x)]
        for i in range(usado[0], len(W) - len(f) + 1):
            if [x for _, x in W[i:i + len(f)]] == f:
                usado[0] = i + 1; return round(W[i][0] - 0.05, 3)
        raise SystemExit('no hallé: ' + frase)
    L = [
        ("De madrugada, dentro", 'pal_ext', 'DE MADRUGADA', ["PALACIO DE CARONDELET", "QUITO · ECUADOR"]),
        ("un ascensor empezó", 'asc_sube', 'DE MADRUGADA', None),
        ("Cuando las puertas se abrieron", 'asc_abre', 'DE MADRUGADA', None),
        ("El hombre que lo vio", 'rene_cerca', '', None),
        ("Se llama René", 'rene_presenta', '', ["RENÉ ZURITA", "19 AÑOS EN LA PRESIDENCIA"]),
        ("En mil novecientos noventa", 'pal_ext2', '1997', ["RESIDENCIA PRESIDENCIAL", "ÁREA DE SERVICIO"]),
        ("Esa noche el Palacio", 'pasillo', '1997', None),
        ("Y entonces escuchó", 'rene_oye', '1997', None),
        ("El ascensor venía subiendo", 'asc_sube', '1997', None),
        ("René se quedó quieto", 'rene_espera', '1997', None),
        ("Sonó la campanilla", 'ding', '1997', None),
        ("Las puertas se abrieron despacio", 'asc_abre', '1997', None, {'rene': 1}),
        ("Hay alguien ahí", 'rene_habla', '1997', None),
        ("Nadie respondió", 'asc_vacio', '1997', None),
        ("Años después, se lo", 'nota', '', None),
        ("Se me heló", 'rene_habla2', '', None),
        ("René no es el único", 'guardias', 'RONDA NOCTURNA', None),
        ("voces en salones", 'guardias_miedo', 'RONDA NOCTURNA', None),
        ("luces que se encienden", 'luces', 'RONDA NOCTURNA', None),
        ("Dicen que incluso", 'pal_ext3', '', None),
        ("Pero el palacio es solo", 'calle', '', ["HOSPICIO SAN LÁZARO", "CALLE AMBATO · QUITO"]),
        ("Funcionó más de trescientos", 'hospicio_fachada', '', None),
        ("A comienzos de los noventa", 'puerta', 'AÑOS 90', None),
        ("Adriana Hidrobo vive", 'adriana', '', ["ADRIANA HIDROBO", "VECINA DEL HOSPICIO"]),
        ("una noche se encontró", 'monja', 'DE NOCHE', None),
        ("La reconoció", 'adriana_miedo', '', None),
        ("No me dio miedo", 'adriana_habla', '', None),
        ("Leonidas Tacuri", 'leonidas', 'DE NOCHE', ["LEONIDAS TACURI", "VECINO DE SAN ROQUE"]),
        ("escuchó gritos", 'leonidas_oye', 'DE NOCHE', None),
        ("Carmen Ibarra", 'carmen', '', ["CARMEN IBARRA", "TIENDA EN LA CALLE"]),
        ("Y las personas que duermen", 'durmientes', 'DE MADRUGADA', None),
        ("y que se escuchan golpes", 'golpes', 'DE MADRUGADA', None),
        ("Y luego están los hospitales", 'hosp', 'MADRUGADA', ["HOSPITAL EUGENIO ESPEJO", "QUITO"]),
        ("una niña se le acercó", 'nina_llega', 'MADRUGADA', None),
        ("Doctora, cuál es", 'nina_habla', 'MADRUGADA', None),
        ("La doctora se dio vuelta", 'doctora_gira', 'MADRUGADA', None),
        ("Otros trabajadores", 'hosp_vacio', 'MADRUGADA', None),
        ("En el Centro de Salud", 'centro', 'DE NOCHE', ["CENTRO DE SALUD N.º 1", "QUITO"]),
        ("Una voz llamó", 'corredor_fondo', 'DE NOCHE', None),
        ("Se miraron", 'medicas', 'DE NOCHE', None),
        ("Tú escuchaste eso", 'medica_habla', 'DE NOCHE', None),
        ("Lo escuché", 'doctora2_habla', 'DE NOCHE', None),
        ("No había nadie más", 'corredor_fondo', 'DE NOCHE', None),
        ("Un cuidador del lugar", 'tercer_piso', 'DE NOCHE', None),
        ("Qué hay detrás", 'pal_ext', '', None),
        ("maderas que crujen", 'pasillo', '', None),
        ("ascensores viejos", 'asc_sube', '', None),
        ("Pero René Zurita sigue", 'rene_cerca', '', None),
        ("aquella noche, el ascensor", 'asc_abre', '', None),
        ("Y tú, harías", 'final', '', None),
    ]
    out = []
    for x in L:
        d = dict(t=0.0 if not out else w(x[0]), n=x[1], hora=x[2])
        if not out: w(x[0])
        if x[3]: d['cab'] = x[3]
        if len(x) > 4: d.update(x[4])
        out.append(d)
    return out

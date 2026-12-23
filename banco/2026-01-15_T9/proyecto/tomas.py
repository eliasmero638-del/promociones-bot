import re, unicodedata
def tomas(S, at, T):
    nm = lambda w: re.sub(r'[^a-z0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    W = [(s['t0'] + a, nm(w)) for s in S for a, b, w in s['words']]
    pos = [0]
    def en(frase):
        f = [nm(x) for x in frase.split() if nm(x)]
        for i in range(pos[0], len(W) - len(f) + 1):
            if [w for _, w in W[i:i + len(f)]] == f:
                pos[0] = i + len(f); return round(W[i][0] - 0.05, 3)
        raise SystemExit('no hallé: ' + frase)
    L = []
    def x(frase, n, **kw):
        d = dict(t=en(frase) if frase else 0, n=n); d.update(kw)
        if 'golpe' in d: d['golpe'] = en(d['golpe']) + 0.05
        L.append(d)
    x(None, 'gancho', hora='11:52 PM', cab=['COLINA DE BLUE BELL', 'KENT, INGLATERRA'])
    x('Porque eso hizo', 'maneja')
    x('Inglaterra, condado de Kent', 'paisaje', cab=['KENT, INGLATERRA', 'JULIO DE 1974'])
    x('Maurice era albañil', 'maneja')
    x('La carretera que baja', 'viaje')
    x('Era casi medianoche', 'cansado', hora='11:58 PM')
    x('Y de pronto', 'aparece')
    x('Maurice pisó el freno', 'freno', golpe='Sintió el golpe')
    x('Se bajó temblando', 'se_baja')
    x('Pelo castaño', 'nina')
    x('Me escuchas', 'pregunta')
    x('La niña no contestó', 'nina_mira')
    x('Maurice la levantó', 'manta')
    x('Intentó parar', 'pide_ayuda')
    x('Espérame aquí', 'esperame')
    x('Manejó lo más rápido', 'rapido', hora='12:20 AM')
    x('policía de Rochester', 'comisaria', cab=['ROCHESTER', 'ESTACIÓN DE POLICÍA'])
    x('Atropellé a una niña', 'declara')
    x('Tranquilo, señor', 'tranquilo')
    x('Los agentes subieron', 'suben')
    x('Iluminaron la orilla', 'linternas')
    x('La manta seguía', 'manta_vacia', golpe='ya no estaba')
    x('Aquí la dejé', 'la_deje')
    x('Señor… aquí no hay', 'no_hay')
    x('Los policías se miraron', 'se_miran')
    x('Al amanecer', 'perros', alba=1, hora='5:40 AM')
    x('No encontraron sangre', 'sin_sangre', alba=1)
    x('Y lo más extraño', 'informe')
    x('Maurice nunca cambió', 'maurice_piensa')
    x('En noviembre de', 'ian', cab=['IAN SHARPE', 'NOVIEMBRE DE 1992'])
    x('una mujer joven salió', 'mujer_aparece')
    x('Frenó, se bajó', 'arrodilla')
    x('Hola', 'hola')
    x('No había nadie', 'debajo')
    x('Semanas después', 'chris', cab=['CHRIS DAWKINS', 'SEMANAS DESPUÉS'])
    x('sintió el golpe en el capó', 'freno_ian', golpe='al bajarse')
    x('Llamó a su padre', 'buscan')
    x('En Kent mucha gente', 'novia', cab=['LA NOVIA DE 1965', 'COLINA DE BLUE BELL'])
    x('Para algunos', 'novia_lejos')
    x('Pero nadie ha podido', 'nadie_explica')
    x('Así que si alguna vez', 'figura_final')
    x('Síguenos para más', 'final')
    return L

def tomas(S, at, T):
    import re
    def A(frag, n=1, desde=0):
        c = 0
        for i in range(desde, len(S)):
            for a, b, w in S[i]['words']:
                if w.lower().strip('¿¡.,:;!?…"—').startswith(frag.lower()):
                    c += 1
                    if c == n: return round(S[i]['t0'] + a - 0.05, 3)
        raise SystemExit('no hallé ' + frag)
    def seg(spk, n=1):
        c = 0
        for s in S:
            if s['spk'] == spk:
                c += 1
                if c == n: return round(s['t0'] - 0.1, 3)
        raise SystemExit('no hallé seg ' + spk)
    L = [
        dict(t=0, n='gancho', hora='00:12'),
        dict(t=A('Esto'), n='ext', cab=['COVENT GARDEN', 'LONDRES · NOV 1955']),
        dict(t=A('capataz'), n='cierra', hora='00:14'),
        dict(t=seg('H', 1), n='h_ext'),
        dict(t=seg('B', 1), n='b_ext'),
        dict(t=A('Bill', 2), n='escalera'),
        dict(t=A('nadie'), n='esc_vacia'),
        dict(t=A('Cuatro'), n='cuarto', hora='12:40', cab=['CUARTO DE DESCANSO', '24 · 11 · 1955']),
        dict(t=A('Levantó'), n='fant_puerta'),
        dict(t=seg('H', 2), n='h_mess'),
        dict(t=A('contestó'), n='desaparece'),
        dict(t=A('Hayden', 3), n='te', hora='12:00', cab=['ROSE RING', '28 · 11 · 1955']),
        dict(t=A('escucharon'), n='grito'),
        dict(t=A('corriendo') - 0.7, n='entra'),
        dict(t=seg('L', 1), n='l_mess'),
        dict(t=seg('R', 1), n='r_mess'),
        dict(t=seg('L', 2), n='l_mess'),
        dict(t=A('escalofrío') - 0.9, n='h_piensa'),
        dict(t=A('llamó', 2), n='telefono'),
        dict(t=A('Eric'), n='davey', cab=['ERIC DAVEY', 'CAPATAZ Y ESPIRITISTA']),
        dict(t=A('organizó'), n='sesion'),
        dict(t=A('Solo'), n='tunel'),
        dict(t=A('pronto'), n='grito2'),
        dict(t=seg('L', 3), n='l_sesion'),
        dict(t=A('cerrados') - 1.0, n='d_trance'),
        dict(t=seg('D', 1), n='d_habla'),
        dict(t=A('dibujó'), n='dibujo'),
        dict(t=A('después', 2), n='fotos'),
        dict(t=A('Adelphi') - 1.5, n='calles', hora='DIC 1897'),
        dict(t=A('trasladaran') - 1.5, n='traslado'),
        dict(t=A('quedó') - 1.5, n='h_anden', cab=['PETER UNDERWOOD', 'HAUNTED LONDON']),
        dict(t=A('pared') - 2.5, n='pared'),
        dict(t=seg('H', 3), n='h_cuenta'),
        dict(t=A('última'), n='esc_fant', hora='NOV 1964'),
        dict(t=A('dejó') - 2.0, n='adios', hora='1965'),
        dict(t=A('historia'), n='cuarto72', hora='MARZO 1972', cab=['ANDREW GREEN', 'OUR HAUNTED KINGDOM']),
        dict(t=A('mozo'), n='pasos'),
        dict(t=A('operador'), n='ascensor'),
        dict(t=A('vuelta'), n='vuelta'),
        dict(t=A('Cuando', 1, 10), n='fotos72'),
        dict(t=seg('O', 1), n='o_habla'),
        dict(t=A('escépticos') - 0.6, n='esceptico'),
        dict(t=A('trabajaron') - 0.8, n='esc_ext'),
        dict(t=A('alguna'), n='bajar'),
        dict(t=A('Síguenos'), n='final'),
    ]
    return L

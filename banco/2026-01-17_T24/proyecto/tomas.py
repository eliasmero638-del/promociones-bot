import re, unicodedata
def _n(w): return re.sub(r'[^a-z0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
def tomas(S, at, T):
    W = [(s['t0'] + a, _n(w)) for s in S for a, b, w in s['words']]
    pos = [0]
    def f(frase):
        q = [_n(x) for x in frase.split()]
        for i in range(pos[0], len(W) - len(q) + 1):
            if all(W[i + j][1] == q[j] for j in range(len(q))):
                pos[0] = i + 1; return round(W[i][0] - 0.05, 3)
        raise SystemExit('no hallé: ' + frase)
    seg = lambda i: round(S[i]['t0'] - 0.05, 3)
    H1, H2 = '11:40 PM', '1:15 AM'
    L = [
     dict(t=0, n='mujer', hora=H1),
     dict(t=f('Esto no es una'), n='periodico'),
     dict(t=f('Ishinomaki prefectura de'), n='ciudad', cab=['ISHINOMAKI, MIYAGI', 'JAPÓN']),
     dict(t=f('El 11 de marzo'), n='ola', hora='11 · 03 · 2011'),
     dict(t=f('Barrios enteros'), n='ruinas'),
     dict(t=f('A muchas personas'), n='ruinas2'),
     dict(t=f('Unos meses después'), n='calle', hora='VERANO 2011'),
     dict(t=f('Y los taxistas'), n='taxista_noche'),
     dict(t=f('Yuka Kudo estudiaba'), n='kudo_uni', cab=['UNIVERSIDAD TOHOKU GAKUIN', 'SENDAI, JAPÓN']),
     dict(t=f('fue a Ishinomaki'), n='entrevista'),
     dict(t=f('Habló con más'), n='fila'),
     dict(t=f('Pero siete'), n='kudo_cara'),
     dict(t=f('El primero era'), n='taxista1', hora=H1),
     dict(t=f('esperaba clientes'), n='estacion', hora=H1),
     dict(t=f('Una mujer joven se'), n='sube', hora=H1),
     dict(t=f('Llevaba un abrigo'), n='mujer', hora=H1),
     dict(t=f('Ella dijo una'), n='espejo', hora='11:42 PM'),
     dict(t=f('El conductor la miró'), n='conductor', hora='11:42 PM'),
     dict(t=f('Minamihama ya no'), n='ruinas'),
     dict(t=seg(1), n='conductor_habla', hora='11:43 PM'),
     dict(t=f('Hubo un silencio'), n='espejo', hora='11:43 PM'),
     dict(t=f('Y entonces ella'), n='mujer', hora='11:43 PM'),
     dict(t=seg(3), n='mujer_habla', hora='11:43 PM'),
     dict(t=f('El taxista se dio'), n='giro', hora='11:43 PM'),
     dict(t=f('El asiento de atrás'), n='vacio', hora='11:43 PM'),
     dict(t=f('Nadie había abierto'), n='vacio2', hora='11:43 PM'),
     dict(t=f('Y el taxímetro'), n='taximetro', hora='11:44 PM'),
     dict(t=f('El segundo testimonio'), n='taxista2', hora=H2),
     dict(t=f('un muchacho de'), n='joven', hora=H2),
     dict(t=f('Solo señalaba'), n='senala', hora=H2),
     dict(t=seg(5), n='taxista2_habla', hora=H2),
     dict(t=seg(6), n='joven_habla', hora=H2),
     dict(t=f('Hiyoriyama es una'), n='colina', cab=['HIYORIYAMA', 'ISHINOMAKI']),
     dict(t=f('El día del tsunami'), n='ola2', hora='11 · 03 · 2011'),
     dict(t=f('El taxista manejó'), n='llega', hora='1:31 AM'),
     dict(t=f('Cuando llegó y'), n='vacio_j', hora='1:31 AM'),
     dict(t=f('Lo más extraño'), n='taxista_noche'),
     dict(t=f('Según Kudo'), n='entrevista'),
     dict(t=f('como quien recuerda'), n='taxista2'),
     dict(t=f('Y había algo'), n='taximetro'),
     dict(t=f('Algunos le mostraron'), n='registro'),
     dict(t=f('Kudo notó otro'), n='kudo_uni'),
     dict(t=f('Casi todos los'), n='joven'),
     dict(t=f('Su idea era'), n='interior'),
     dict(t=f('La historia salió'), n='periodico'),
     dict(t=f('En toda la costa'), n='costa_noche'),
     dict(t=f('Hay una explicación'), n='hara', cab=['DR. KEIZO HARA', 'PSIQUIATRA · ISHINOMAKI']),
     dict(t=f('Los especialistas en'), n='hara2'),
     dict(t=f('Y los folcloristas'), n='carretera'),
     dict(t=f('Pero hay algo'), n='taximetro'),
     dict(t=f('Siete hombres contaron'), n='fila'),
     dict(t=f('Tú te habrías'), n='vacio'),
     dict(t=f('Síguenos para'), n='final'),
    ]
    return L

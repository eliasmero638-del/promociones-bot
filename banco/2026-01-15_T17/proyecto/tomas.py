def tomas(S, at, T):
    # buscador secuencial: cada palabra se busca después de la anterior (no depende de cómo se partieron los segmentos)
    W = [(s['t0'] + a, w) for s in S for a, b, w in s['words']]
    W.sort()
    cur = [0.0]
    def aw(frag):
        f = frag.lower()
        for t, w in W:
            if t >= cur[0] and w.lower().strip('¿¡.,:;!?…"—').startswith(f):
                cur[0] = t + 0.01
                return round(t - 0.05, 3)
        raise SystemExit('no hallé ' + frag)
    def spk(letra, n=1):
        k = 0
        for s in S:
            if s['spk'] == letra and s['t0'] >= cur[0] - 0.5:
                k += 1
                if k == n:
                    cur[0] = s['t0'] + 0.01
                    return round(s['t0'] - 0.15, 3)
        raise SystemExit('no hallé segmento ' + letra)
    CR, MX, GT = '9 JUN 2024', 'OCT 2021', 'NOV 2015'
    return [
        dict(t=0, n='entra', hora='5:12 PM'),
        dict(t=spk('G'), n='nina_habla', hora='5:14 PM'),
        dict(t=aw('Esto'), n='cemgen', cab=['SEPULTUREROS', 'TESTIMONIOS REALES']),
        dict(t=aw('Gente'), n='trio'),
        dict(t=aw('Empecemos'), n='uruca', cab=['LA URUCA, SAN JOSÉ', 'COSTA RICA']),
        dict(t=aw('Ahí'), n='alex', cab=['ALEXANDER JIMÉNEZ BARAHONA', 'PANTEONERO']),
        dict(t=aw('Empezó'), n='cava'),
        dict(t=aw('junio'), n='diario', hora=CR),
        dict(t=aw('tarde'), n='entra2', hora='5:10 PM'),
        dict(t=aw('acercó'), n='nina_cerca', hora='5:13 PM'),
        dict(t=aw('pronto'), n='nina_mira', hora='5:14 PM'),
        dict(t=spk('G'), n='nina_habla', hora='5:14 PM'),
        dict(t=aw('compañero'), n='comp', hora='5:15 PM'),
        dict(t=spk('C'), n='comp_habla'),
        dict(t=spk('A'), n='alex_habla'),
        dict(t=aw('Cerraron'), n='candado', hora='5:35 PM'),
        dict(t=aw('Recorrieron'), n='ronda', hora='5:40 PM'),
        dict(t=aw('niña'), n='vacio', hora='6:20 PM'),
        dict(t=aw('Alexander'), n='alex_serio'),
        dict(t=aw('Pero'), n='nichos'),
        dict(t=aw('Cuando'), n='desaparece'),
        dict(t=aw('visitantes'), n='caseta'),
        dict(t=spk('V'), n='visit_habla'),
        dict(t=spk('A'), n='alex_habla'),
        dict(t=aw('buscan'), n='ronda'),
        dict(t=aw('raro'), n='alex_triste'),
        dict(t=aw('dolor'), n='nichos_vacio'),
        dict(t=aw('Ahora'), n='xoclan', cab=['CEMENTERIO DE XOCLÁN', 'MÉRIDA, YUCATÁN · MÉXICO']),
        dict(t=aw('octubre'), n='enemias', hora=MX, cab=['ENEMÍAS LARA DAMIÁN', 'SEPULTURERO']),
        dict(t=aw('cinco'), n='trabaja', hora='5:00 PM'),
        dict(t=aw('piedra'), n='piedra', hora='5:02 PM'),
        dict(t=aw('Miró'), n='enemias_mira', hora='5:02 PM'),
        dict(t=aw('historia'), n='enemias'),
        dict(t=aw('guardia'), n='puerta', hora='2020'),
        dict(t=aw('señora'), n='senora_llega', hora='2020'),
        dict(t=spk('U'), n='guardia_habla'),
        dict(t=spk('S'), n='senora_habla'),
        dict(t=aw('señaló'), n='nina_rosa'),
        dict(t=aw('señora'), n='senora_gira'),
        dict(t=aw('respondió'), n='senora2'),
        dict(t=aw('enterrada'), n='tumbita'),
        dict(t=aw('Enemías'), n='enemias'),
        dict(t=spk('E'), n='enemias_habla'),
        dict(t=aw('terminamos'), n='guate', cab=['CEMENTERIO GENERAL', 'CIUDAD DE GUATEMALA']),
        dict(t=aw('Prensa'), n='vicente', hora=GT, cab=['VICENTE PINEDA', 'SEPULTURERO']),
        dict(t=aw('agua'), n='agua'),
        dict(t=aw('golpe'), n='golpe'),
        dict(t=aw('había'), n='mausoleo'),
        dict(t=aw('también'), n='vicente'),
        dict(t=aw('muchacha'), n='tumba_ruido'),
        dict(t=aw('bomberos'), n='bomberos'),
        dict(t=aw('ecos'), n='ecos'),
        dict(t=aw('cara'), n='niebla'),
        dict(t=aw('Ninguno'), n='cemgen'),
        dict(t=aw('Alexander'), n='final', hora='5:30 PM'),
        dict(t=aw('Síguenos'), n='portonfin'),
    ]

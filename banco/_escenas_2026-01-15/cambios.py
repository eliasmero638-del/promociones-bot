import json,sys
V={
 'b1':dict(musica='suspenso',d={0:'gancho',1:'hermanos',5:'falla',7:'restos',8:'farina',10:'refugio',15:'helicoptero',19:'encuentro'},
     sfx={0:'impacto',5:'riser',6:'boom',7:'drama',10:'lluvia',15:'dron',19:'corazon',20:'drama'},corr={}),
 'b2':dict(musica='misterio',d={0:'gancho',1:'solo',6:'roca',7:'aplasta',10:'navaja',11:'poleas',14:'camara',16:'dia5',19:'bajada'},
     sfx={0:'impacto',6:'riser',7:'golpe',13:'reloj',14:'susurro',16:'corazon',17:'drama',19:'viento'},corr={}),
 'b3':dict(musica='epico',d={0:'gancho',1:'deriva',6:'golpe',7:'agua',8:'balsa',9:'hunde',17:'barco',22:'pesquero'},
     sfx={0:'impacto',6:'boom',9:'drama',17:'subida',18:'reloj',19:'trueno',23:'drama'},corr={}),
 'b4':dict(musica='triste',d={0:'gancho',1:'dias',5:'tormenta',6:'separa',8:'refugio',14:'consume',19:'helicoptero',20:'saco'},
     sfx={0:'viento',5:'ventarron',6:'susurro',14:'reloj',18:'corazon',19:'riser',20:'drama'},corr={}),
 'b5':dict(musica='suspenso',d={0:'gancho',1:'solo',5:'estufa',6:'brasa',7:'sale',10:'cueva',11:'carpa',14:'sos',18:'helicoptero'},
     sfx={0:'fuego',6:'fuego',7:'drama',10:'viento',13:'reloj',17:'riser',18:'drama'},corr={}),
}
e=sys.argv[1]; v=V[e]
c={"titulo_video":" ","musica":v['musica'],"intro":False,
   "dibujo":{str(k):{"tres_d":f"esc_{n}.js","textos":"cabecera"} for k,n in v['d'].items()},
   "sfx":{str(k):x for k,x in v['sfx'].items()},"corregir":{"Rhythmert":"Ridmer","Ritmer":"Ridmer","Rimer":"Ridmer"}}
c.update(json.loads(sys.argv[2]) if len(sys.argv)>2 else {})
json.dump(c,open(f'/home/claude/sal/{e}/cambios.json','w'),ensure_ascii=False,indent=1)

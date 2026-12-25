/* Prácticas 21 a 24 de IonNom: metales alcalinos con agua, desplazamiento de metales, identificación de
   aniones y anfoterismo. Mismo formato que lab3d-practicas.js. */
(function(){
'use strict';
var U=LAB3D.util,P=U.P,az=U.az,red=U.red,al=U.al,EPP=U.EPP,calculo=U.calculo,c=LAB3D.coma;
Object.assign(U.REF,{alcalinos:['','10.3 (distribución electrónica y comportamiento químico)','uso la tabla periódica para determinar propiedades físicas y químicas de los elementos','10.°, propiedades periódicas y reactividad'],
 desplazamiento:['','10.3 (óxido-reducción)','cambios químicos en la vida cotidiana y el ambiente; cálculos cuantitativos (estequiometría)','10.°, mecanismos de reacción (redox)'],
 aniones:['','10.3 (precipitación)','cambios químicos en la vida cotidiana y el ambiente; cálculos cuantitativos (estequiometría)','10.°, mecanismos de reacción'],
 anfoteros:['Profundización de 10.°','sin DBA directo; apoya 10.3 y repasa 9.2 (modelos ácido-base)','cambios químicos en la vida cotidiana y el ambiente, desde diferentes modelos; cálculos cuantitativos (estequiometría)','10.°, acidez y basicidad; mecanismos de reacción']});
function tubos(L,n,nom,op){L.pon('Gradilla','Gradilla',0,-.3,{n:'Gradilla',fijo:1,adorno:1,e:1.7});for(var i=0;i<n;i++){var q=op(i);L.pon('T_'+(i+1),'Tubo_Ensayo',(-.8+.32*i)*1.7,-.3,{n:(i+1)+' · '+nom(i),y:.21,e:1.7,vol:5,col:q[0]||'#e8f2f8',alfa:q[0]?.6:.4});}}

/* ───────────── 21. Metales alcalinos con agua ───────────── */
var AL={Li:['Litio','sin llama','no explota','#d5dade'],Na:['Sodio','llama amarilla','explota','#cfd4d9'],K:['Potasio','llama violeta','explota','#c3c9d3']};
var FL=['sin llama','llama amarilla','llama violeta'];
P({id:'alcalinos',res:1,titulo:'Sodio y agua: ¿por qué explotan los metales alcalinos?',tema:'Tabla periódica',min:15,
 residuos:'Los vasos quedan con hidróxidos, que queman la piel: el docente los neutraliza antes de botarlos.',
 meta:'la llama, la explosión y el color del agua con cada metal, y cuál es el metal X',
 resumen:'Deja caer litio, sodio y potasio en agua, mira y escucha qué pasa, y descubre cuál es el metal X.',
 pregunta:'¿Cómo cambia la reactividad de los metales alcalinos al bajar por el grupo 1 de la tabla periódica?',
 objetivo:'Comparar la reacción del litio, el sodio y el potasio con el agua, identificar sus productos y explicar la tendencia con la configuración electrónica.',
 fundamento:'<p>Los metales alcalinos (grupo 1) tienen <b>un solo electrón de valencia</b>. Se lo ceden con facilidad al agua y forman un <b>hidróxido</b> e hidrógeno:</p><p><b>2 Na(s) + 2 H₂O(l) → 2 NaOH(aq) + H₂(g)</b></p><p>La reacción libera mucho calor. Si el metal se calienta lo suficiente, el hidrógeno se enciende y puede haber una <b>explosión</b>. En 2015, con cámaras muy rápidas, se vio algo más en una aleación líquida de sodio y potasio: el metal pierde electrones tan rápido que sus iones positivos se repelen y el metal derretido se rompe en puntas. Así toca más agua y reacciona de golpe.</p><p>El agua del vaso tiene <b>fenolftaleína</b>, que se pone rosada en medio básico.</p>',
 materiales:'Trozos de litio, sodio y potasio del mismo tamaño (como una arveja) y un metal alcalino X, guardados en aceite mineral; cuatro vasos con agua y fenolftaleína.',
 seguridad:['<b>Esta práctica solo se hace en el simulador o en video.</b> Con trozos de este tamaño, el sodio y el potasio explotan y lanzan metal encendido e hidróxido caliente.','Si el docente hace una demostración real, usa trozos mucho más pequeños que un grano de arroz, detrás de una pantalla de seguridad, con el grupo lejos.','Un metal alcalino encendido no se apaga con agua ni con extintor de CO₂: se cubre con un extintor clase D, ceniza de soda (Na₂CO₃) seca, sal seca o grafito en polvo. La arena común solo sirve como último recurso, porque el metal fundido reacciona con ella.','Los metales alcalinos se guardan en aceite mineral porque reaccionan con el aire y con su humedad.'],
 enlaces:[['tabla.html','Tabla periódica'],['configuracion.html','Configuración electrónica'],['funciones.html','Funciones químicas']],
 nota:'La animación muestra lo que suele pasar con trozos de este tamaño. En la realidad varía: el litio a veces se enciende y el sodio a veces se consume sin explotar. Ojo: el litio es el que más fácilmente cede su electrón en solución (su potencial es el más negativo de todos), pero reacciona con el agua con menos violencia porque no alcanza a fundirse y el LiOH, poco soluble, lo recubre: violencia no es lo mismo que potencial.',
 hipotesis:'¿cuál de los tres metales reaccionará con más violencia? Explica con su posición en la tabla.',
 tabla:[['m','Metal'],['ll','Llama'],['ex','¿Explota?'],['co','Color del agua al final']],grafica:null,camara:{d:9.8,el:.4,t:[0,.95,.2]},
 escena:function(L,s){s.h={};s.x=al(['Li','Na','K']);s.m=red(az(.2,.4),2);
  ['Li','Na','K','X'].forEach(function(k,i){L.pon('V_'+k,'Vaso_250mL',-2.7+1.8*i,-.35,{n:'Agua con fenolftaleína · vaso '+(i+1),vol:150,col:'#e4f2fa',alfa:.45,e:1.15});
   L.pon('M_'+k,'Trozo',-2.7+1.8*i,1.45,{n:k==='X'?'metal X':AL[k][0].toLowerCase()+', '+k,tinte:k==='X'?'#ccd1d6':AL[k][3],metal:1,e:1.25});});},
 eppPos:[-.6,2.5],
 pasos:[EPP,
  {id:'STATE_02_LITIO',t:'Lleva el <b>litio</b> al <b>vaso 1</b> y observa.',ev:'El litio flota y burbujea sin encenderse; el agua se pone rosada.',er:'—',haz:['M_Li>V_Li'],ok:function(s){return s.h.Li;}},
  {id:'STATE_03_SODIO',t:'Lleva el <b>sodio</b> al <b>vaso 2</b>. Sube el volumen.',ev:'El sodio se derrite en una bolita, corre por el agua, se enciende con llama amarilla y explota.',er:'Echarlo en un vaso usado: ya no se sabe qué metal tiñó el agua.',haz:['M_Na>V_Na'],ok:function(s){return s.h.Na;}},
  {id:'STATE_04_POTASIO',t:'Lleva el <b>potasio</b> al <b>vaso 3</b>.',ev:'Se enciende apenas toca el agua, con llama violeta, y explota.',er:'—',haz:['M_K>V_K'],ok:function(s){return s.h.K;}},
  {id:'STATE_05_X',t:'Lleva el <b>metal X</b> al <b>vaso 4</b> y observa.',ev:'Se comporta como uno de los tres metales.',er:'—',haz:['M_X>V_X'],ok:function(s){return s.h.X;}},
  calculo(1)],
 acc:(function(){var a={},ps={Li:'STATE_02_LITIO',Na:'STATE_03_SODIO',K:'STATE_04_POTASIO',X:'STATE_05_X'};
  Object.keys(ps).forEach(function(k){a['M_'+k+'>*']={p:ps[k],f:async function(s,L,x,b){
   if(!/^V_/.test(b)){L.aviso('El metal va en un vaso con agua.','info');return L.casa(x);}
   if(b!=='V_'+k){L.error('Usa el vaso '+({Li:1,Na:2,K:3,X:4})[k]+': cada metal necesita agua limpia para comparar el color.',3);return L.casa(x);}
   var r=k==='X'?s.x:k;await alcali(L,x,b,r);
   await L.medir({t:(k==='X'?'Metal X':AL[k][0])+' en agua',foco:b,dist:4.6,dy:.9,mas:{m:k==='X'?'metal X':AL[k][0].toLowerCase()+' ('+k+')'},campos:[{c:'ll',rot:'¿Qué llama viste?',op:FL,real:AL[r][1]},{c:'ex',rot:'¿Explotó?',op:['no explota','explota'],real:AL[r][2]},{c:'co',rot:'Color del agua al final',op:['rosado','azul','sin color'],real:'rosado'}].concat(k==='X'?[{c:'x',res:1,rot:'El metal X es…',op:['litio','sodio','potasio'],real:AL[s.x][0].toLowerCase(),mal:'Compara la llama y la explosión con las filas de tu tabla.'}]:[])});
   s.h[k]=1;}};});return a;})(),
 clave:function(s){return [['El metal X es',AL[s.x][0].toLowerCase()],['H₂ del cálculo',LAB3D.sig(s.m/22.99/2*24.5*1000,2)+' mL']];},
 calculos:[{cs:2,q:function(s){return 'Si reaccionan por completo <b>'+c(s.m,2)+' g</b> de sodio, ¿cuántos <b>mililitros</b> de H₂ se forman, medidos a 25 °C y 1 atm? (Na = 22,99 g/mol; volumen molar en esas condiciones: 24,5 L/mol)';},r:function(s){return s.m/22.99/2*24500;},u:'mL',tol:.03,pista:'Calcula los moles de sodio. Luego mira los coeficientes: 2 mol de Na dan 1 mol de H₂.',pista2:'Divide los gramos entre 22,99, luego entre 2, y multiplica por 24 500 mL/mol.',sol:function(s){return c(s.m,2)+' ÷ 22,99 = '+LAB3D.sig(s.m/22.99,3)+' mol de Na; ÷ 2 = '+LAB3D.sig(s.m/22.99/2,3)+' mol de H₂; × 24 500 mL/mol = '+LAB3D.sig(s.m/22.99/2*24500,2)+' mL.';}}],
 analisis:['Ordena los tres metales del menos al más reactivo. ¿Qué observaciones usaste?','Escribe las configuraciones electrónicas del Li, el Na y el K. ¿Por qué es más fácil quitarle el electrón externo al potasio?','¿Qué evidencia muestra que se formó un hidróxido? Escribe y balancea la ecuación del potasio con el agua y nombra el producto.','¿De dónde sale el gas que se enciende? ¿Por qué el agua no sirve para apagar sodio encendido?']});
async function alcali(L,x,b,r){var o=L.O[b],m=L.O[x],X=o.g.position.x,Z=o.g.position.z,R=.3,e0=m.esc,t0=Math.random()*6;
 L.enfoca(b,5.2,.95);await L.sobre(x,b,{dy:.45});await L.lleva(x,[X,L.nivel(b)-.03,Z],{arco:0,t:.28});L.son('cae');
 L.emite(b,'burbujas',r==='Li'?26:40);L.emite(b,'vapor',r==='Li'?5:10,'#f4f7f9');L.fondo('siseo','siseo',r==='Li'?.55:1);L.color(b,'#f06ab0',{alfa:.62},r==='Li'?3.6:3);
 /* flota y corre por la superficie; el sodio y el potasio se funden en una bolita */
 if(r!=='Li'){L.ver(x,false);m.adorno=true;x=x+'_bola';m=L.pon(x,'Perla',m.g.position.x,m.g.position.z,{y:m.g.position.y,adorno:1,tinte:'#dfe4e8',metal:1,e:1.5});e0=1.5;}
 function corre(seg,v,k0,k1){return L.anim(seg,function(k){var a=t0+k*seg*v,q=R*(.55+.45*Math.sin(k*seg*2.3)),z=k0+(k1-k0)*k;m.g.position.set(X+Math.cos(a)*q,L.nivel(b)-.02,Z+Math.sin(a)*q);m.g.rotation.y=a;m.g.scale.set(e0*z,e0*z*(r==='Li'?1:1.15),e0*z);},true).then(function(){t0+=seg*v;});}
 if(r==='Li')await corre(4.2,2.2,.9,.12);
 else if(r==='Na'){await corre(2.3,5,.85,.68);L.llama(x,true,{c:'#ffb300',c2:'#fff0b0',h:.75,r:.15,o:.85});L.emite(b,'humo',12,'#f3f4f6');await corre(1.3,6.5,.68,.6);}
 else{await corre(.35,6,.85,.8);L.llama(x,true,{c:'#a86bff',c2:'#ead9ff',h:.7,r:.15,o:.85});L.emite(b,'humo',12,'#f3f4f6');await corre(1.5,8,.8,.6);}
 L.llama(x,false);L.ver(x,false);m.adorno=true;L.fondo('siseo',null,0);L.emite(b,'burbujas',0);L.emite(b,'vapor',0);L.emite(b,'humo',0);
 if(r!=='Li'){L.vol(b,o.vol*.86,.2);await L.estalla(b,r==='Na'?{f:1.3,c:'#ffab2e',luz:'#ffd27a',dx:m.g.position.x-X,dz:m.g.position.z-Z,agua:'#f7b6d6',t:2}:{f:1.1,c:'#b98cff',luz:'#d8bcff',dx:m.g.position.x-X,dz:m.g.position.z-Z,agua:'#f7b6d6',t:2});}
 await L.espera(.5);}

/* ───────────── 22. Desplazamiento de metales ───────────── */
var SD={CuSO4:['CuSO₄','#3f8fe0'],AgNO3:['AgNO₃',null],ZnSO4:['ZnSO₄',null]};
/* tubo: metal, solución, ¿reacciona?, lo que se ve, color del depósito, color final de la solución */
var DP=[['Zn','CuSO4',1,'sólido rojizo; el azul se aclara','#7a3520','#d6e8f3'],['Cu','AgNO3',1,'cristales grises; la solución se pone azul','#a9b0b8','#9cc9ee'],['Cu','ZnSO4',0,'sin cambio'],['Fe','CuSO4',1,'sólido rojizo; el azul se aclara','#8a4426','#cfe3d6'],['X','CuSO4'],['X','ZnSO4']];
var XD={Mg:['magnesio','más activo que el zinc'],Fe:['hierro','entre el zinc y el cobre'],Ag:['plata','menos activo que el cobre']};
var OD=['sólido rojizo; el azul se aclara','cristales grises; la solución se pone azul','sólido gris oscuro y algunas burbujas','sin cambio'];
var MT={Zn:['zinc','#aab4bd'],Cu:['cobre','#b8683a'],Fe:['hierro','#7f868d'],X:['metal X','#b4bac1']};
P({id:'desplazamiento',res:1,titulo:'Un metal que saca a otro: reacciones de desplazamiento',tema:'Óxido-reducción',min:15,
 residuos:'Recoge las soluciones de cobre, plata y zinc en el recipiente de metales pesados; nunca al desagüe.',
 meta:'lo que se observa en los seis tubos y el lugar del metal X en la serie de actividad',
 resumen:'Mete metales en soluciones de otros metales, mira cuáles se recubren y ubica un metal desconocido en la serie de actividad.',
 pregunta:'¿Cómo saber qué metal es más activo mezclándolo con la sal de otro metal?',
 objetivo:'Predecir y comprobar reacciones de desplazamiento entre metales, reconocer qué especie se oxida y cuál se reduce, y calcular la masa de metal depositado.',
 fundamento:'<p>Un metal <b>más activo</b> le cede electrones al ion de un metal <b>menos activo</b>. El ion se convierte en metal sólido y se deposita:</p><p><b>Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)</b></p><p>El Zn pierde 2 electrones (se <b>oxida</b>) y el Cu²⁺ los gana (se <b>reduce</b>). El ion sulfato no cambia: es un ion espectador.</p><p><b>Serie de actividad</b> (del más al menos activo): Li · K · Ca · Na · Mg · Al · Zn · Fe · Ni · Sn · Pb · (H) · Cu · Ag · Au. Un metal desplaza de sus sales a los iones de los metales que están después de él.</p>',
 materiales:'Gradilla con 6 tubos: tres con CuSO₄, dos con ZnSO₄ y uno con AgNO₃, todos cerca de 0,1 M. Trozos lijados de zinc, cobre, hierro y un metal X.',
 seguridad:['El AgNO₃ mancha la piel y es corrosivo: usa guantes.','El CuSO₄ y el ZnSO₄ son dañinos si se tragan y muy tóxicos para los organismos del agua.','Lija los metales antes de usarlos: el óxido de la superficie frena la reacción.'],
 enlaces:[['electroquimica.html','Electroquímica'],['reacciones.html','Reacciones químicas'],['tabla.html','Tabla periódica']],
 nota:'El simulador muestra en segundos lo que en el laboratorio tarda entre unos minutos y media hora.',
 hipotesis:'usa la serie de actividad: ¿en cuáles de los tubos 1 a 4 habrá reacción?',
 tabla:[['t','Tubo'],['mz','Mezcla'],['o','Lo que se observa'],['r','¿Hay reacción?']],camara:{d:8.8,t:[0,.95,.2]},
 escena:function(L,s){s.h={};s.x=al(['Mg','Fe','Ag']);s.m=Math.round(az(120,240));tubos(L,6,function(i){return SD[DP[i][1]][0];},function(i){return [SD[DP[i][1]][1]];});
  DP.forEach(function(q,i){L.pon('M_'+(i+1),'Trozo',-2.5+i*1,1.45,{n:MT[q[0]][0],tinte:MT[q[0]][1],metal:1,e:1.2});});},
 pasos:[EPP,
  {id:'STATE_02_CONOCIDOS',t:'Pon <b>zinc</b> en el <b>tubo 1</b>, <b>cobre</b> en los <b>tubos 2 y 3</b> y <b>hierro</b> en el <b>tubo 4</b>. Registra cada uno.',ev:'Se forman depósitos en los tubos 1, 2 y 4; el 3 no cambia.',er:'Poner el metal en otro tubo: la comparación ya no sirve.',haz:['M_1>T_1','M_2>T_2','M_3>T_3','M_4>T_4'],ok:function(s){return s.h[1]&&s.h[2]&&s.h[3]&&s.h[4];}},
  {id:'STATE_03_X',t:'Pon el <b>metal X</b> en el <b>tubo 5</b> (CuSO₄) y en el <b>tubo 6</b> (ZnSO₄).',ev:'Según el metal, reacciona en los dos tubos, solo en el 5 o en ninguno.',er:'—',haz:['M_5>T_5','M_6>T_6'],ok:function(s){return s.h[5]&&s.h[6];}},
  calculo(1)],
 acc:(function(){var a={};DP.forEach(function(q,i){var n=i+1;a['M_'+n+'>*']={p:n<5?'STATE_02_CONOCIDOS':'STATE_03_X',f:async function(s,L,x,b){
   if(!/^T_/.test(b)){L.aviso('Pon el metal en un tubo.','info');return L.casa(x);}
   var j=+b.slice(2),d=DP[j-1];if(d[0]!==q[0]){L.error('El '+MT[q[0]][0]+' no va en ese tubo. Mira el número del tubo en el paso.',3);return L.casa(x);}
   if(s.h[j]){L.aviso('Ese tubo ya está registrado.','info');return L.casa(x);}
   if(j===6&&!s.h[5]){L.aviso('Empieza por el tubo 5.','info');return L.casa(x);}
   var y=d;if(q[0]==='X')y=s.x==='Mg'?(j===5?['X',0,1,OD[0],'#7a3520','#d6e8f3']:['X',0,1,OD[2],'#59616a','#e8f2f8']):s.x==='Fe'&&j===5?['X',0,1,OD[0],'#8a4426','#cfe3d6']:['X',0,0,OD[3]];
   var o=L.O[b];await L.sobre(x,b,{dy:.3});L.O[x].g.scale.setScalar(.75);await L.lleva(x,[o.g.position.x,o.g.position.y+.08,o.g.position.z],{arco:0,t:.5});L.son('cae');L.O[x].adorno=true;L.O[x].g.remove(L.O[x].hit);
   L.enfoca(b,3.6,.8);if(y[2]){L.O[x].tin.forEach(function(t){t.material.metalness=.25;t.material.roughness=.9;});L.tinta(x,y[4],2.6);if(s.x==='Mg'&&q[0]==='X'&&j===6)L.emite(b,'burbujas',5);L.color(b,y[5],{alfa:.45},2.8);await L.anim(2.8,function(k){L.O[x].g.scale.setScalar(.75+.18*k);});}else await L.espera(1.6);
   await L.medir({t:'Tubo '+j+': '+MT[q[0]][0]+' en '+SD[d[1]][0],foco:b,dist:3.4,dy:.8,mas:{t:j,mz:MT[q[0]][0]+' + '+SD[d[1]][0]},campos:[{c:'o',rot:'¿Qué ves?',op:OD,real:y[3]},{c:'r',res:1,rot:'¿Hay reacción?',op:['sí','no'],real:y[2]?'sí':'no'}].concat(j===6?[{c:'x',res:1,rot:'En la serie, el metal X es…',op:Object.keys(XD).map(function(k){return XD[k][1];}),real:XD[s.x][1],mal:'Si desplaza al cobre, es más activo que el cobre. Si también desplaza al zinc, es más activo que el zinc.'}]:[])});L.emite(b,'burbujas',0);s.h[j]=1;}};});return a;})(),
 clave:function(s){return [['El metal X es',XD[s.x][0]+': '+XD[s.x][1]],['Cobre del cálculo',LAB3D.sig(s.m*63.55/65.38,3)+' mg']];},
 calculos:[{cs:3,q:function(s){return 'Si se consumen <b>'+s.m+' mg</b> de zinc con CuSO₄ en exceso, ¿cuántos <b>miligramos</b> de cobre se depositan? (Zn = 65,38 g/mol; Cu = 63,55 g/mol)';},r:function(s){return s.m*63.55/65.38;},u:'mg',tol:.02,pista:'La relación entre Zn y Cu es 1 a 1 en moles, no en gramos.',pista2:'Divide los miligramos de zinc entre 65,38 y multiplica por 63,55.',sol:function(s){return s.m+' ÷ 65,38 = '+LAB3D.sig(s.m/65.38,3)+' mmol de Zn, iguales a los de Cu; × 63,55 = '+LAB3D.sig(s.m*63.55/65.38,3)+' mg.';}}],
 analisis:['Escribe la ecuación balanceada de cada tubo en que hubo reacción. Señala qué se oxida y qué se reduce.','¿Por qué la solución del tubo 2 se puso azul si al inicio no tenía color?','¿Se puede guardar una solución de CuSO₄ en un recipiente de hierro? Usa tus datos.','En algunas minas se recupera cobre de aguas ácidas con chatarra de hierro. ¿Cuál tubo de tu tabla lo explica?']});

/* ───────────── 23. ¿Qué anión hay? ───────────── */
var AN={cl:['Cl⁻, cloruro','NaCl',0,0,'sólido blanco'],so:['SO₄²⁻, sulfato','Na₂SO₄',0,1,'sin cambio'],co:['CO₃²⁻, carbonato','Na₂CO₃',1,1,'sólido amarillo'],yo:['I⁻, yoduro','KI',0,0,'sólido amarillo'],no:['NO₃⁻, nitrato','KNO₃',0,0,'sin cambio']};
var RA={HCl:'HCl 3 M',BaCl2:'BaCl₂ 0,5 M',AgNO3:'AgNO₃ 0,1 M'};
P({id:'aniones',res:1,titulo:'Muestra misteriosa: ¿qué anión hay en la solución?',tema:'Reacciones químicas',min:20,
 residuos:'Vacía los tubos con plata y con bario en sus recipientes rotulados, sin mezclarlos.',
 meta:'los resultados de las tres pruebas en las muestras A y B, y el anión de cada una',
 resumen:'Dos soluciones incoloras e iguales a la vista esconden aniones distintos. Descúbrelos con tres reactivos, como en un laboratorio de análisis de aguas.',
 pregunta:'¿Cómo se identifica el anión de una sal disuelta si todas las soluciones son incoloras?',
 objetivo:'Identificar dos aniones desconocidos con pruebas de gas y de precipitación, y justificar por qué una sola prueba no basta.',
 fundamento:'<p>Cada anión responde distinto a los mismos reactivos. Compara tus tubos con esta tabla:</p><div class="l3-tw"><table class="l3-t"><tr><th>Anión</th><th>HCl</th><th>BaCl₂</th><th>AgNO₃</th></tr><tr><td>Cloruro, Cl⁻</td><td>—</td><td>—</td><td>sólido blanco, AgCl</td></tr><tr><td>Yoduro, I⁻</td><td>—</td><td>—</td><td>sólido amarillo, AgI</td></tr><tr><td>Sulfato, SO₄²⁻</td><td>—</td><td>sólido blanco, BaSO₄</td><td>—</td></tr><tr><td>Carbonato, CO₃²⁻</td><td>burbujas de CO₂</td><td>sólido blanco, BaCO₃</td><td>sólido amarillo, Ag₂CO₃ (se ve casi igual que el del yoduro)</td></tr><tr><td>Nitrato, NO₃⁻</td><td>—</td><td>—</td><td>—</td></tr></table></div><p>El guion (—) quiere decir «sin cambio». Con el carbonato, el ácido forma un gas: <b>CO₃²⁻(aq) + 2 H⁺(aq) → CO₂(g) + H₂O(l)</b>. El gas se confirma pasándolo por agua de cal, que se enturbia: <b>Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s) + H₂O(l)</b>. En las otras pruebas se forma una sal insoluble, por ejemplo <b>Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)</b>.</p>',
 materiales:'Gradilla con 6 tubos: tres con la muestra A y tres con la muestra B (sales de sodio o potasio cerca de 0,2 M), goteros con HCl 3 M, BaCl₂ 0,5 M y AgNO₃ 0,1 M.',
 seguridad:['El HCl 3 M es corrosivo: usa gafas y guantes.','El BaCl₂ es tóxico si se traga: lávate las manos al terminar.','El AgNO₃ mancha la piel y la ropa.','No tapes un tubo que burbujea.'],
 enlaces:[['reacciones.html','Reacciones químicas'],['funciones.html','Funciones químicas']],
 nota:'Con AgNO₃, el Ag₂CO₃ se ve amarillo muy pálido y puede confundirse con el blanco del AgCl; el Ag₂SO₄ es poco soluble y, con sulfato concentrado y bastante plata, también enturbia (con las gotas de esta práctica, no). Por eso el carbonato se confirma siempre con el ácido, no con la plata.',
 hipotesis:'si una muestra da un sólido blanco con BaCl₂, ¿ya puedes decir qué anión tiene? Explica.',
 tabla:[['m','Muestra'],['r','Reactivo'],['o','Lo que se observa']],camara:{d:8.8,t:[0,.95,.2]},
 escena:function(L,s){s.h={};var k=['cl','so','co','yo','no'];s.A=k.splice(Math.floor(LAB3D.azar()*5),1)[0];s.B=al(k);s.m=Math.round(az(40,90));tubos(L,6,function(i){return 'muestra '+(i<3?'A':'B');},function(){return [];});
  Object.keys(RA).forEach(function(k,i){L.pon('G_'+k,'Gotero',[-2.7,-1.9,2.7][i],[.3,1.9,.9][i],{n:RA[k],et:RA[k].replace(' ','\n'),vol:25,e:1.2,etc:'#b91c1c'});});},
 eppPos:[0,2.3],
 pasos:[EPP,
  {id:'STATE_02_ACIDO',t:'Agrega 6 gotas de <b>HCl</b> al <b>tubo 1</b> (muestra A) y al <b>tubo 4</b> (muestra B).',ev:'Salen burbujas solo si hay carbonato.',er:'Poner dos reactivos en el mismo tubo: no se sabe cuál produjo el cambio.',haz:['G_HCl>T_1','G_HCl>T_4'],ok:function(s){return s.h[1]&&s.h[4];}},
  {id:'STATE_03_BARIO',t:'Agrega 4 gotas de <b>BaCl₂</b> al <b>tubo 2</b> (A) y al <b>tubo 5</b> (B).',ev:'Sólido blanco con sulfato o con carbonato.',er:'—',haz:['G_BaCl2>T_2','G_BaCl2>T_5'],ok:function(s){return s.h[2]&&s.h[5];}},
  {id:'STATE_04_PLATA',t:'Agrega 10 gotas de <b>AgNO₃</b> al <b>tubo 3</b> (A) y al <b>tubo 6</b> (B).',ev:'Sólido blanco con cloruro; amarillo con yoduro o carbonato.',er:'—',haz:['G_AgNO3>T_3','G_AgNO3>T_6'],ok:function(s){return s.h[3]&&s.h[6];}},
  calculo(1)],
 acc:(function(){var a={},I={HCl:['STATE_02_ACIDO',0],BaCl2:['STATE_03_BARIO',1],AgNO3:['STATE_04_PLATA',2]};Object.keys(I).forEach(function(k){a['G_'+k+'>*']={p:I[k][0],f:async function(s,L,x,b){
   if(!/^T_/.test(b)){L.aviso('El reactivo va en los tubos.','info');return L.casa(x);}
   var n=+b.slice(2),M=n<4?'A':'B',q=AN[s[M]];if((n-1)%3!==I[k][1]){L.error('Ese tubo va con otro reactivo: si los mezclas, no sabrás cuál produjo el cambio.',3);return L.casa(x);}if(s.h[n]){L.aviso('Ese tubo ya está registrado.','info');return L.casa(x);}
   var ob=k==='HCl'?(q[2]?'burbujas':'sin cambio'):k==='BaCl2'?(q[3]?'sólido blanco':'sin cambio'):q[4],co=/amarillo/.test(ob)?'#f3eab0':'#f5f7f8';
   await L.gotear(x,b,k==='AgNO3'?10:k==='HCl'?6:4,{ml:.05,col:'#e8f2f8'});
   if(ob==='burbujas'){L.emite(b,'burbujas',45);await L.espera(2);}else if(/sólido/.test(ob)){await L.color(b,co,{alfa:.88},.9);L.ppt(b,co,1.6,1.8);await L.color(b,'#e8f2f8',{alfa:.5},1.8);}else await L.espera(1);
   await L.medir({t:'Tubo '+n+': muestra '+M+' con '+RA[k],foco:b,dist:3.4,dy:.8,mas:{m:M,r:RA[k]},campos:[{c:'o',rot:'¿Qué ves?',op:['burbujas','sólido blanco','sólido amarillo','sin cambio'],real:ob}].concat(k==='AgNO3'?[{c:'x',res:1,rot:'La muestra '+M+' tiene…',op:Object.keys(AN).map(function(z){return AN[z][0];}),real:q[0],mal:'Mira las tres filas de la muestra '+M+' en tu tabla y búscalas juntas en la tabla de la guía.'}]:[])});
   L.emite(b,'burbujas',0);s.h[n]=1;}};});return a;})(),
 clave:function(s){return [['Muestra A',AN[s.A][1]+' ('+AN[s.A][0]+')'],['Muestra B',AN[s.B][1]+' ('+AN[s.B][0]+')'],['Cloruro del cálculo',LAB3D.sig(s.m*35.45/143.32,2)+' mg']];},
 calculos:[{cs:2,q:function(s){return 'Para medir el cloruro de un agua se agregó AgNO₃ en exceso y se formaron <b>'+s.m+' mg</b> de AgCl seco. ¿Cuántos <b>miligramos</b> de Cl⁻ tenía la muestra? (AgCl = 143,32 g/mol; Cl = 35,45 g/mol)';},r:function(s){return s.m*35.45/143.32;},u:'mg',tol:.03,pista:'En cada mol de AgCl hay un mol de Cl⁻.',pista2:'Divide los miligramos de AgCl entre 143,32 y multiplica por 35,45.',sol:function(s){return s.m+' ÷ 143,32 × 35,45 = '+LAB3D.sig(s.m*35.45/143.32,3)+' mg de Cl⁻.';}}],
 analisis:['¿Qué prueba fue decisiva para cada muestra? ¿Qué aniones descartaste con cada tubo?','Escribe la ecuación iónica neta de una reacción que hayas visto.','Si una muestra no reacciona con ningún reactivo, ¿puedes asegurar que tiene nitrato? ¿Qué otra evidencia pedirías?','¿Por qué no sirve usar el HCl antes del AgNO₃ en el mismo tubo para buscar cloruros?','Las burbujas, por sí solas, ¿bastan para decir que el gas es CO₂? ¿Qué prueba añadirías?']});

/* ───────────── 24. Hidróxidos anfóteros ───────────── */
var IA={Al:['AlCl₃','Al(OH)₃',1],Mg:['MgCl₂','Mg(OH)₂',0],Zn:['ZnCl₂','Zn(OH)₂',1]};
P({id:'anfoteros',res:1,titulo:'Hidróxidos que reaccionan con ácidos y con bases',tema:'Funciones químicas',min:15,
 residuos:'Neutraliza los tubos antes de desocuparlos y recoge los de zinc en el recipiente de metales pesados; nunca al desagüe.',
 meta:'cuál de los hidróxidos se disuelve solo con el ácido y cuál también con la base en exceso, y la clasificación del hidróxido X',
 resumen:'Forma hidróxidos de aluminio y de magnesio, agrégales ácido y base, y descubre si el hidróxido X es anfótero.',
 pregunta:'¿Todos los hidróxidos se comportan solo como bases?',
 objetivo:'Distinguir un hidróxido básico de uno anfótero por su reacción con un ácido y con una base fuerte.',
 fundamento:'<p>Al agregar un poco de NaOH a la sal de un metal cuyo hidróxido es insoluble (aluminio, magnesio, zinc…) se forma ese hidróxido como sólido:</p><p><b>AlCl₃(aq) + 3 NaOH(aq) → Al(OH)₃(s) + 3 NaCl(aq)</b></p><p>Los hidróxidos metálicos reaccionan con un ácido fuerte y forman sal y agua:</p><p><b>Al(OH)₃(s) + 3 HCl(aq) → AlCl₃(aq) + 3 H₂O(l)</b></p><p>Algunos, llamados <b>anfóteros</b>, reaccionan también con un exceso de base fuerte y se disuelven:</p><p><b>Al(OH)₃(s) + NaOH(aq) → Na[Al(OH)₄](aq)</b></p><p><b>Zn(OH)₂(s) + 2 NaOH(aq) → Na₂[Zn(OH)₄](aq)</b></p><p>Son anfóteros los hidróxidos de aluminio, zinc y plomo (II), entre otros.</p>',
 materiales:'Gradilla con 6 tubos, cada uno con 2 mL de solución: dos con AlCl₃, dos con MgCl₂ y dos con la sal del metal X, todas cerca de 0,1 M; goteros con NaOH 1 M (para formar los hidróxidos), NaOH 6 M (para el exceso) y HCl 6 M.',
 seguridad:['El NaOH 6 M y el HCl 6 M causan quemaduras graves: usa bata, gafas y guantes.','Agrega las gotas despacio: la neutralización libera calor.','Si te salpicas, lava con agua abundante durante 15 minutos y avisa al docente.'],
 enlaces:[['funciones.html','Funciones químicas'],['ph.html','Ácidos, bases y pH']],
 hipotesis:'¿el hidróxido de magnesio se disolverá en más NaOH? ¿Y el de aluminio?',
 tabla:[['h','Hidróxido'],['r','Se agregó'],['o','Lo que se observa']],camara:{d:8.8,t:[0,.95,.2]},
 escena:function(L,s){s.p={};s.h={};s.x=al(['Zn','Mg']);s.m=Math.round(az(200,400)/10)*10;s.K=['Al','Al','Mg','Mg','X','X'];tubos(L,6,function(i){return s.K[i]==='X'?'sal del metal X':IA[s.K[i]][0];},function(){return [];});
  L.pon('G_NaOHd','Gotero',-2.7,.4,{n:'NaOH 1 M',et:'NaOH\n1 M',vol:25,e:1.2});L.pon('G_NaOH','Gotero',-2.7,1.7,{n:'NaOH 6 M',et:'NaOH\n6 M',vol:25,e:1.2,etc:'#b91c1c'});L.pon('G_HCl','Gotero',2.7,.4,{n:'HCl 6 M',et:'HCl\n6 M',vol:25,e:1.2,etc:'#b91c1c'});},
 eppPos:[0,2.1],
 pasos:[EPP,
  {id:'STATE_02_FORMAR',t:'Agrega <b>NaOH 1 M</b>, gota a gota, a los <b>seis tubos</b>: con unas seis gotas aparece el hidróxido.',ev:'En todos aparece un sólido blanco gelatinoso.',er:'Agregar ácido primero: no se forma el hidróxido.',haz:[1,2,3,4,5,6].map(function(n){return 'G_NaOHd>T_'+n;}),ok:function(s){return Object.keys(s.p).length>=6;}},
  {id:'STATE_03_ACIDO',t:'Agrega <b>HCl</b> a los tubos <b>1</b>, <b>3</b> y <b>5</b>.',ev:'El sólido se disuelve en los tres.',er:'Agregar ácido a los tubos pares: se reservan para la base.',haz:['G_HCl>T_1','G_HCl>T_3','G_HCl>T_5'],ok:function(s){return s.h[1]&&s.h[3]&&s.h[5];}},
  {id:'STATE_04_BASE',t:'Agrega <b>NaOH 6 M</b>, en exceso, a los tubos <b>2</b>, <b>4</b> y <b>6</b>. Deja el 6 para el final.',ev:'El hidróxido de aluminio se disuelve; el de magnesio no. El X depende de la muestra.',er:'—',haz:['G_NaOH>T_2','G_NaOH>T_4','G_NaOH>T_6'],ok:function(s){return s.h[2]&&s.h[4]&&s.h[6];}},
  calculo(1)],
 acc:{'G_NaOHd>*':{p:'STATE_02_FORMAR',f:async function(s,L,x,b){if(!/^T_/.test(b)){L.aviso('La base va en los tubos.','info');return L.casa(x);}var n=+b.slice(2);
    if(s.p[n]){L.aviso('Ese tubo ya tiene su hidróxido.','info');return L.casa(x);}
    await L.gotear(x,b,6,{ml:.05});await L.color(b,'#f3f6f8',{alfa:.85},.7);L.ppt(b,'#f7f9fa',2.2,1);await L.color(b,'#e8f2f8',{alfa:.5},.8);s.p[n]=1;}},
  'G_NaOH>*':{p:'STATE_04_BASE',f:async function(s,L,x,b){if(!/^T_/.test(b)){L.aviso('La base va en los tubos.','info');return L.casa(x);}var n=+b.slice(2);
    if(!s.p[n]||Object.keys(s.p).length<6){L.aviso('Forma primero los hidróxidos con el NaOH 1 M.','info');return L.casa(x);}
    if(n%2){L.aviso('Ese tubo ya recibió el ácido. La base en exceso va en los tubos 2, 4 y 6.','info');return L.casa(x);}if(s.h[n]){L.aviso('Ese tubo ya está registrado.','info');return L.casa(x);}if(n===6&&!(s.h[2]&&s.h[4])){L.aviso('Prueba primero los tubos 2 y 4: son tu patrón de comparación.','info');return L.casa(x);}
    return disuelve(s,L,x,b,n,'NaOH');}},
  'G_HCl>*':{p:'STATE_03_ACIDO',f:async function(s,L,x,b){if(!/^T_/.test(b)){L.aviso('El ácido va en los tubos.','info');return L.casa(x);}var n=+b.slice(2);if(!(n%2)){L.error('Ese tubo está reservado para la base en exceso. El ácido va en los tubos 1, 3 y 5.',3);return L.casa(x);}if(s.h[n]){L.aviso('Ese tubo ya está registrado.','info');return L.casa(x);}return disuelve(s,L,x,b,n,'HCl');}}},
 clave:function(s){return [['La sal X es',IA[s.x][0]+'; su hidróxido, '+IA[s.x][1]+', es '+(IA[s.x][2]?'anfótero':'básico, no anfótero')],['HCl del cálculo',LAB3D.sig(3*s.m/78,3)+' mmol']];},
 calculos:[{cs:3,q:function(s){return 'Una tableta antiácida tiene <b>'+s.m+' mg</b> de Al(OH)₃ (78,00 g/mol). ¿Cuántos <b>milimoles</b> de HCl puede neutralizar?';},r:function(s){return 3*s.m/78;},u:'mmol',tol:.02,pista:'Cada mol de Al(OH)₃ tiene 3 mol de OH⁻.',pista2:'Divide los miligramos entre 78,00 y multiplica por 3.',sol:function(s){return s.m+' ÷ 78,00 = '+LAB3D.sig(s.m/78,3)+' mmol de Al(OH)₃; × 3 = '+LAB3D.sig(3*s.m/78,3)+' mmol de HCl.';}}],
 analisis:['Clasifica los tres hidróxidos como básicos o anfóteros. ¿Qué tubo es la evidencia de cada uno?','¿Por qué el tubo 1 no basta para saber si un hidróxido es anfótero?','Las ollas de aluminio se dañan si se lavan con limpiahornos, que tiene NaOH. Explícalo con tus resultados, recordando que el metal está cubierto de Al₂O₃.','Nombra Al(OH)₃ y Mg(OH)₂ en los tres sistemas. ¿Por qué en los dos sobra el número romano del sistema Stock?']});
async function disuelve(s,L,x,b,n,r){var k=s.K[n-1],q=IA[k==='X'?s.x:k],si=r==='HCl'||q[2];await L.gotear(x,b,10,{ml:.05});await L.agita(b,1.2,4);if(si){L.color(b,'#e8f2f8',{alfa:.4},1.4);await L.ppt(b,null,0,1.6);}else await L.espera(1);
 await L.medir({t:'Tubo '+n+': hidróxido '+(k==='X'?'X':q[1])+' con '+(r==='HCl'?'HCl':'NaOH en exceso'),foco:b,dist:3.4,dy:.8,mas:{h:k==='X'?'hidróxido X':q[1],r:r==='HCl'?'HCl':'NaOH en exceso'},campos:[{c:'o',rot:'¿Qué ves?',op:['el sólido se disuelve','el sólido no se disuelve'],real:si?'el sólido se disuelve':'el sólido no se disuelve'}].concat(n===6?[{c:'x',res:1,rot:'El hidróxido X es…',op:['anfótero','básico, no anfótero'],real:q[2]?'anfótero':'básico, no anfótero',mal:'Compara el tubo 6 con el 2 (aluminio) y el 4 (magnesio).'}]:[])});s.h[n]=1;}
})();

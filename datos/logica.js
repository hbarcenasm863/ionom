/* Preguntas tipo Saber de los tres temas de la SED para 10.° (modelos,
   acidobase, industria): se toman de las preguntas de opción múltiple de
   BANCO_MODELOS, BANCO_PH y BANCO_INDUSTRIA (banco.js, que docente.html
   carga antes que este archivo). La primera opción es la correcta, como en
   el resto de SABER; c = subtema y k = Q o CTS (contexto de salud,
   ambiente o industria). */
(function(){
  var D=window.DOCENTE_DATOS;if(!D)return;
  var fuentes=[['gases',typeof BANCO_GASES!=='undefined'?BANCO_GASES:[]],['soluciones',typeof BANCO_SOLUCIONES!=='undefined'?BANCO_SOLUCIONES:[]],['modelos',typeof BANCO_MODELOS!=='undefined'?BANCO_MODELOS:[]],['acidobase',typeof BANCO_PH!=='undefined'?BANCO_PH:[]],['industria',typeof BANCO_INDUSTRIA!=='undefined'?BANCO_INDUSTRIA:[]],['cinetica',typeof BANCO_CINETICA!=='undefined'?BANCO_CINETICA:[]],['equilibrio',typeof BANCO_EQUILIBRIO!=='undefined'?BANCO_EQUILIBRIO:[]],['termoquimica',typeof BANCO_TERMO!=='undefined'?BANCO_TERMO:[]],['electroquimica',typeof BANCO_ELECTRO!=='undefined'?BANCO_ELECTRO:[]],['materia',typeof BANCO_MATERIA!=='undefined'?BANCO_MATERIA:[]],['laboratorio',typeof BANCO_LABO!=='undefined'?BANCO_LABO:[]]];
  var CTS={cuerpo:1,ambiente:1,procesos:1,dalton:1,residuos:1,agua:1};
  fuentes.forEach(function(f){f[1].forEach(function(q){if(q.tipo&&q.tipo!=='mc')return;
    var o={tema:f[0],c:q.c||q.tema,k:(CTS[q.tema]||q.af==='E3')?'CTS':'Q',ctx:q.ctx||'',q:q.q,o:[q.ok].concat(q.d)};
    if(q.af){o.af=q.af;o.nd=q.nd;o.exp=q.x;}
    if(q.tabla)o.tabla=q.tabla;if(q.graf)o.graf=q.graf;
    var a=(D.AJUSTES||{})[f[0]+'|'+o.ctx+'|'+o.q];for(var z in a)o[z]=a[z];   // afirmación y explicación revisadas (datos/ajustes.json)
    D.SABER.push(o);});});
  delete D.AJUSTES;
})();

/* Cazar errores escritos: viven en banco.js (BANCO_CAZAR) porque los usan
   el Juego y el generador docente; aquí solo se enlazan. */
window.DOCENTE_DATOS.CAZAR=(typeof BANCO_CAZAR!=='undefined')?BANCO_CAZAR:{};

/* ════════════════════════════════════════════════════════════════════════
   docente.html — lógica (sin contenido; el contenido vive en docente-datos.js)
   Puerto a IonNom del generador de guías/talleres/evaluaciones de ChromaNom
   (ver LOGICA_DOCENTE.md). Principios que se mantienen igual:
   - No copiar bancos: se lee BANCO (banco.js, ya incluido directo en
     docente.html -- es un archivo compartido independiente, a diferencia de
     ChromaNom donde el banco vive dentro de generador.html) y se leen
     ELEMENTS/REACT_CHAINS/GROUP_LABELS/STUDY_TIPS/getOxidationStates/
     parseFormula de juego.html vía un iframe oculto (esos sí viven solo
     dentro del <script> de esa página). Las funciones de armado de HTML de
     ejercicios de nomenclatura (generateFormulaToName/generateNameToFormula/
     generateTableComplete/generateOxidationState) se reutilizan igual, vía
     un segundo iframe oculto a generador.html -- son funciones puras (reciben
     un arreglo de compuestos y devuelven un string HTML, no tocan el DOM de
     su propia página), así que se pueden llamar desde aquí con la selección
     YA hecha por nuestro propio RNG con semilla (ChromaNom no necesita este
     paso porque allá el banco y el armado de HTML viven en el mismo sitio).
   - reaccion/balanceo/mol-masa SÍ tienen su propio armador en generador.html
     (_buildReaccionHTML/_buildBalanceoHTML/_buildMolMasaHTML), pero eligen
     sus compuestos con Math.random() sin semilla -- llamarlos rompería la
     reproducibilidad de las versiones. Por eso para esos 3 grupos se arma
     el HTML aquí mismo (mismo estilo visual, selección con semilla propia).
   - Semilla y versiones reproducibles, sin clave de respuestas impresa,
     hojas llenas (cuadrícula que se estira para no dejar huecos grandes).
   ════════════════════════════════════════════════════════════════════════ */
(function(){
'use strict';

/* ───────────────────────── 1. RNG con semilla ───────────────────────── */
// Hash FNV-1a (string -> entero de 32 bits) + mulberry32 (PRNG rápido y
// determinista) -- mismo idioma que ya usa ChromaNom (ver LOGICA_DOCENTE.md
// sección 5.1). IonNom no tenía ningún PRNG sembrado: todo generador.html usa
// Math.random() directo (confirmado), así que esto es nuevo para el sitio.
function fnv1a(str){
  let h = 0x811c9dc5;
  for(let i=0;i<str.length;i++){
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}
function mulberry32(seed){
  let a = seed >>> 0;
  return function(){
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function rng(semilla){ return mulberry32(fnv1a(String(semilla))); }
function barajar(arr, rngFn){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(rngFn()*(i+1));
    const tmp=a[i]; a[i]=a[j]; a[j]=tmp;
  }
  return a;
}
// Elige n elementos de src sin repetir (si src>=n) o rellenando por rondas
// barajadas sin repetir el inmediatamente anterior (si hace falta repetir
// porque src<n) -- mismo comportamiento que _pickN de generador.html, pero
// con nuestra semilla en vez de Math.random().
function elegirN(src, n, rngFn, clave){
  clave = clave || (x => x.formula || x.id || x.ecuacion || JSON.stringify(x));
  if(!src.length) return []; // sin fuente no hay nada que elegir (ej. temas sin compuestos en BANCO)
  if(src.length >= n) return barajar(src, rngFn).slice(0, n);
  const out = []; let bolsa = [];
  while(out.length < n){
    if(!bolsa.length) bolsa = barajar(src, rngFn);
    const ultima = out.length ? clave(out[out.length-1]) : '';
    let idx = bolsa.findIndex(c => clave(c) !== ultima);
    if(idx < 0) idx = 0;
    out.push(bolsa.splice(idx,1)[0]);
  }
  return out;
}

/* ───────────────────────── 2. Carga de bancos ───────────────────────── */
// B.estado: 'cargando' | 'ok' | 'error' por fuente, igual patrón que
// ChromaNom para mostrarle al docente "✅ Juego: 1338 preguntas".
const B = {
  estado: { banco:'cargando', juego:'cargando', generador:'cargando' },
  BANCO: null,
  ELEMENTS: null, REACT_CHAINS: null, GROUP_LABELS: null, STUDY_TIPS: null,
  getOxidationStates: null, parseFormula: null,
  gen: {} // generateFormulaToName / generateNameToFormula / generateTableComplete / generateOxidationState
};

function initBancos(onListo){
  // BANCO (banco.js) es un "const" de nivel superior en SU PROPIO <script>,
  // no una propiedad de window -- en JS, const/let de nivel superior crean
  // un global accesible como identificador suelto entre <script> del mismo
  // documento, pero NO cuelgan de window. Por eso se referencia tal cual
  // (no window.BANCO) y se envuelve en try/catch por si ese <script> aún no
  // se incluyó en la página.
  try{
    B.BANCO = BANCO;
    B.estado.banco = 'ok';
  }catch(e){
    B.estado.banco = 'error';
  }

  let pendientes = 2;
  function unoListo(){ pendientes--; if(pendientes===0) onListo(); }

  const ifrJuego = document.createElement('iframe');
  ifrJuego.style.display = 'none';
  ifrJuego.setAttribute('aria-hidden','true');
  ifrJuego.src = 'juego.html';
  ifrJuego.addEventListener('load', function(){
    try{
      const w = ifrJuego.contentWindow;
      B.ELEMENTS = w.eval('ELEMENTS');
      B.REACT_CHAINS = w.eval('REACT_CHAINS');
      B.GROUP_LABELS = w.eval('GROUP_LABELS');
      B.STUDY_TIPS = w.eval('STUDY_TIPS');
      B.getOxidationStates = w.eval('getOxidationStates');
      B.parseFormula = w.eval('parseFormula');
      B.estado.juego = 'ok';
    }catch(e){
      B.estado.juego = 'error';
      console.error('docente-app: no se pudo leer juego.html', e);
    }
    unoListo();
  });
  ifrJuego.addEventListener('error', function(){ B.estado.juego='error'; unoListo(); });
  document.body.appendChild(ifrJuego);

  const ifrGen = document.createElement('iframe');
  ifrGen.style.display = 'none';
  ifrGen.setAttribute('aria-hidden','true');
  ifrGen.src = 'generador.html';
  ifrGen.addEventListener('load', function(){
    try{
      const w = ifrGen.contentWindow;
      B.gen.generateFormulaToName = w.generateFormulaToName;
      B.gen.generateNameToFormula = w.generateNameToFormula;
      B.gen.generateTableComplete = w.generateTableComplete;
      B.gen.generateOxidationState = w.generateOxidationState;
      B.estado.generador = 'ok';
    }catch(e){
      B.estado.generador = 'error';
      console.error('docente-app: no se pudo leer generador.html', e);
    }
    unoListo();
  });
  ifrGen.addEventListener('error', function(){ B.estado.generador='error'; unoListo(); });
  document.body.appendChild(ifrGen);
}

/* ───────────────────────── 3. Selección de ejercicios ───────────────────────── */
// Pool por grupo (tema), sin repetidos dentro del documento completo (todas
// las versiones comparten el mismo "ya usado" por fórmula/ecuación para no
// repetir el mismo compuesto dos veces en la misma guía).
function poolPorGrupo(grupos){
  const set = new Set(grupos);
  return (B.BANCO||[]).filter(c => set.has(c.group));
}

// Cuántos ejercicios/preguntas hay disponibles de verdad para un tema dado,
// para mostrarlo en vivo junto a su casilla (igual idea que ChromaNom:
// "153 ejercicios · 20 preguntas tipo Saber"). 'elemento'/'reactividad' no
// viven en BANCO, se cuentan aparte desde ELEMENTS/REACT_CHAINS.
function contarDisponiblesTema(id){
  let nEj = 0;
  if(id==='reactividad') nEj = (B.REACT_CHAINS||[]).length;
  // 'estequiometria' no es un group real de BANCO (no existe tal valor) --
  // sus ejercicios reutilizan las ecuaciones ya balanceadas del group
  // 'balanceo' (ver tarjetaEstequiometria). Sin este caso especial,
  // poolPorGrupo(['estequiometria']) siempre da 0 y el contador de la
  // Sección 2 mostraba "0 ejercicios" aunque sí hubiera 50 disponibles.
  else if(id==='estequiometria') nEj = poolPorGrupo(['balanceo']).length;
  else if(id==='atomo') nEj = ESPECIES_ATOMO.length;
  else if(id==='config-e') nEj = poolConfig().length * 2; // configuración + números cuánticos
  else if(id==='elemento') nEj = PARES_TABLA.length;
  else if(id==='enlace') nEj = PARES_ENLACE.length;
  else if(BANCO_SED[id]) nEj = BANCO_SED[id]().length;
  else nEj = poolPorGrupo([id]).length;
  const nSaber = bancoSaber().filter(q=>q.tema===id).length;
  return {nEj, nSaber};
}

// Cuántos ejercicios de cada TIPO (A/B/C/estado-ox/reacción/balanceo/
// mol-masa/errores) hay disponibles dado el conjunto de temas marcados en
// este momento -- se recalcula cada vez que cambia la selección de temas,
// igual que los "(N disponibles)" de ChromaNom.
const TEMAS_SIN_COMPUESTOS = ['reaccion','balanceo','mol-masa','elemento','reactividad','estequiometria','atomo','config-e','enlace','modelos','acidobase','industria','gases','soluciones','cinetica','equilibrio','termoquimica','electroquimica','materia','laboratorio'];
// Mapa tema→tipo de ejercicio "D" que le corresponde. Se usa para
// auto-marcar el tipo de ejercicio apenas se marca su tema (ver
// actualizarDisponibilidad) -- evita la trampa de seleccionar p.ej.
// "Balanceo de ecuaciones" como tema y terminar con "0 ejercicios" en
// Trabajo práctico porque su casilla "D Balanceo" seguía sin marcar.
const TEMA_A_TIPO_D = {modelos:'d-sed', acidobase:'d-sed', industria:'d-sed', gases:'d-sed', soluciones:'d-sed', cinetica:'d-sed', equilibrio:'d-sed', termoquimica:'d-sed', electroquimica:'d-sed', materia:'d-sed', laboratorio:'d-sed', reaccion:'d-reaccion', balanceo:'d-balanceo', 'mol-masa':'d-molmasa', estequiometria:'d-estequiometria', atomo:'d-atomo', 'config-e':['d-config','d-cuanticos'], enlace:'d-enlace', elemento:'d-tabla'};

// Región «El átomo» (atomo / config-e): no viven en banco.js.
// ESPECIES_ATOMO: isótopos e iones reales [Z, A, carga] para el ejercicio
// "partículas subatómicas" (solo isótopos que existen; los radiactivos
// usados en clase -- ³H, ¹⁴C, ²³⁵U -- también son reales).
const ESPECIES_ATOMO = [
  [1,1,0],[1,2,0],[1,3,0],[2,4,0],[3,7,1],[4,9,2],[5,11,0],[6,12,0],[6,13,0],[6,14,0],
  [7,14,-3],[7,15,0],[8,16,-2],[8,18,0],[9,19,-1],[10,20,0],[11,23,1],[12,24,2],[12,26,0],[13,27,3],
  [14,28,0],[15,31,-3],[16,32,-2],[17,35,-1],[17,37,-1],[18,40,0],[19,39,1],[20,40,2],[26,56,2],[26,56,3],
  [29,63,2],[30,64,2],[35,79,-1],[47,107,1],[53,127,-1],[92,235,0],[92,238,0]
];
// config-e: elementos con Z = 1–36 que siguen la regla de Moeller (sin las
// excepciones Cr y Cu, para que el ejercicio tenga una sola respuesta).
function poolConfig(){
  const out = [];
  for(let z=1; z<=36; z++) if(z!==24 && z!==29 && B.ELEMENTS && B.ELEMENTS[z]) out.push(z);
  return out;
}
// enlace: parejas de elementos [símbolo, EN, símbolo, EN] con la EN de
// Pauling de tabla.html. Se evitan los casos dudosos cerca de los límites
// (ΔEN ≈ 0,4 o ≈ 1,7, como N–O o H–F) para que la clasificación sea única.
const PARES_ENLACE = [
  ['Na',0.93,'Cl',3.16],['K',0.82,'Br',2.96],['Li',0.98,'F',3.98],['Mg',1.31,'O',3.44],['Ca',1.00,'Cl',3.16],
  ['Na',0.93,'O',3.44],['K',0.82,'Cl',3.16],['Ca',1.00,'O',3.44],['Mg',1.31,'F',3.98],['Ca',1.00,'F',3.98],
  ['H',2.20,'Cl',3.16],['H',2.20,'O',3.44],['N',3.04,'H',2.20],['C',2.55,'O',3.44],['C',2.55,'Cl',3.16],
  ['P',2.19,'Cl',3.16],['H',2.20,'Br',2.96],['S',2.58,'O',3.44],['C',2.55,'F',3.98],
  ['Cl',3.16,'Cl',3.16],['O',3.44,'O',3.44],['N',3.04,'N',3.04],['H',2.20,'H',2.20],['C',2.55,'H',2.20],['C',2.55,'S',2.58],
  ['Cu',1.90,'Cu',1.90],['Fe',1.83,'Fe',1.83],['Al',1.61,'Al',1.61]
];
// elemento (tabla periódica): parejas [Z, Z] del mismo periodo o del mismo
// grupo, elementos representativos, para comparar radio, energía de
// ionización y electronegatividad. Se dejaron fuera las parejas donde el
// dato real rompe la tendencia (Be/B, N/O, Mg/Al, P/S, Al/Ga) y los gases
// nobles, para que la comparación tenga una sola respuesta.
const PARES_TABLA = [
  [3,9],[11,17],[19,35],[37,53],[12,16],[13,17],[20,34],[11,15],[6,9],[14,17],[3,6],[19,33],[12,17],[11,14],[4,8],
  [3,19],[11,55],[9,53],[17,35],[8,16],[12,38],[4,20],[7,15],[6,14],[35,53],[16,34],[5,13]
];
function contarDisponiblesTipo(temasMarcados){
  const gruposCompuestos = temasMarcados.filter(t => !TEMAS_SIN_COMPUESTOS.includes(t));
  const nCompuestos = poolPorGrupo(gruposCompuestos).length;
  return {
    'a-nombrar': nCompuestos, 'b-formula': nCompuestos, 'c-tabla': nCompuestos, 'ox-estado': nCompuestos,
    'm-partes': poolMdec(gruposCompuestos).length, 'm-armar': poolMdec(gruposCompuestos).length,
    'x-errores': poolPorGrupo(gruposCompuestos).filter(c => introducirError(c, ()=>0)).length + temasMarcados.reduce((n,t)=>n+erroresTema(t, TEMAS_SIN_COMPUESTOS.includes(t)).length,0),
    'd-reaccion': temasMarcados.includes('reaccion') ? poolPorGrupo(['reaccion']).length : 0,
    'd-balanceo': temasMarcados.includes('balanceo') ? poolPorGrupo(['balanceo']).length : 0,
    'd-molmasa': temasMarcados.includes('mol-masa') ? poolPorGrupo(['mol-masa']).length : 0,
    'd-estequiometria': temasMarcados.includes('estequiometria') ? poolPorGrupo(['balanceo']).length : 0,
    'd-atomo': temasMarcados.includes('atomo') ? ESPECIES_ATOMO.length : 0,
    'd-config': temasMarcados.includes('config-e') ? poolConfig().length : 0,
    'd-cuanticos': temasMarcados.includes('config-e') ? poolConfig().length : 0,
    'd-tabla': temasMarcados.includes('elemento') ? PARES_TABLA.length : 0,
    'd-enlace': temasMarcados.includes('enlace') ? PARES_ENLACE.length : 0,
    'd-sed': poolSed(temasMarcados).length
  };
}

// Reparte un total de ejercicios en ronda entre los tipos marcados (uno de
// cada tipo por vuelta, en el orden en que aparecen en el formulario), sin
// pasarse de lo "disponible" de cada tipo -- así el docente marca QUÉ tipos
// quiere (clic, no un número por tipo) y un solo total decide cuántos salen
// en conjunto, igual que ChromaNom.
function distribuirEjercicios(tiposActivos, disponibles, total){
  const asignado = {};
  tiposActivos.forEach(t => asignado[t] = 0);
  let restante = Math.max(0, total|0);
  let i = 0, vueltasSinAsignar = 0;
  while(restante > 0 && tiposActivos.length){
    const tipo = tiposActivos[i % tiposActivos.length];
    if(asignado[tipo] < (disponibles[tipo]||0)){
      asignado[tipo]++;
      restante--;
      vueltasSinAsignar = 0;
    } else {
      vueltasSinAsignar++;
      if(vueltasSinAsignar >= tiposActivos.length) break; // ningún tipo marcado tiene más capacidad
    }
    i++;
  }
  return asignado;
}

const TIPO_ROTULO = {
  'a-nombrar':'Nombrar (fórmula → nombre)',
  'b-formula':'De nombre a fórmula',
  'c-tabla':'Completar tabla',
  'd-reaccion':'Tipos de reacción',
  'd-balanceo':'Balanceo de ecuaciones',
  'd-molmasa':'Mol y masa molar',
  'd-atomo':'Partículas subatómicas',
  'd-config':'Configuración electrónica',
  'd-cuanticos':'Números cuánticos',
  'd-tabla':'Ubicación y propiedades periódicas',
  'd-enlace':'Tipo de enlace (ΔEN)',
  'd-sed':'Preguntas y problemas (modelos, pH, industria, gases, soluciones, velocidad, equilibrio, termoquímica, electroquímica, materia, laboratorio)',
  'x-errores':'Cazar errores',
  'ox-estado':'Estado de oxidación',
  'm-partes':'Partes del compuesto: iones (MDEC)',
  'm-armar':'Armar la fórmula con los iones (MDEC)'
};

// "Cazar errores": toma una entrada real del banco y le introduce un error
// plausible (no absurdo) a propósito -- cruce de cargas mal hecho en la
// fórmula, o sufijo -oso/-ico invertido en el nombre tradicional. No existe
// nada parecido en generador.html/juego.html, es nuevo de docente-app.js.
function introducirError(c, rngFn){
  const variantes = [];
  if(c.trad && c.trad[0]){
    const n = c.trad[0];
    // La palabra con el sufijo cambiado se toma con la ortografía exacta que
    // tiene en el banco (férrico, cromoso…), para que el ejercicio tenga un
    // solo error -- el del sufijo -- y no también uno de tilde.
    const sinTilde = w => w.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    if(!introducirError._palabras){
      const m = {};
      (B.BANCO||[]).forEach(x => ((x.trad||[]).join(' ').match(/[a-záéíóúñ]+(?:oso|ico)\b/g)||[]).forEach(w => { m[sinTilde(w)] = w; }));
      introducirError._palabras = m;
    }
    const mw = n.match(/([a-záéíóúñ]+)(oso|ico)\b/);
    if(mw){
      const otra = introducirError._palabras[sinTilde(mw[1])+(mw[2]==='oso'?'ico':'oso')];
      if(otra) variantes.push({texto:n.replace(mw[0], otra), motivo:'sufijo -oso/-ico invertido'});
    }
  }
  // cruce de cargas mal hecho: duplica o quita un subíndice del final de la fórmula
  const m = c.formula.match(/^(.*?)([₀-₉]+)?$/);
  // Solo si de verdad cambia: una fórmula sin subíndice final (HCl, NaOH)
  // quedaría igual y el «error» sería la fórmula correcta.
  const sinSub = c.formula.replace(/(\d|[₀-₉])$/,'');
  if(c.formula.length>1 && sinSub!==c.formula){
    variantes.push({texto:sinSub, motivo:'le falta el subíndice del cruce de cargas'});
  }
  if(!variantes.length) return null;
  const elegido = variantes[Math.floor(rngFn()*variantes.length)];
  return {formulaOriginal:c.formula, nombreOriginal:c.trad&&c.trad[0], version:elegido.texto, motivo:elegido.motivo, group:c.group};
}


/* ── Cazar errores para los temas sin compuestos que nombrar ──────────────
   Dos fuentes, siempre con UN solo error por ejercicio:
   1) Afirmaciones escritas a mano (DOCENTE_DATOS.CAZAR) para modelos, pH,
      industria, gases y soluciones.
   2) Errores generados a partir de los datos reales del sitio (especies
      del átomo, configuraciones, pares de enlace, pares de la tabla, masas
      molares, ecuaciones de balanceo y reacción, cadenas de reactividad):
      se calcula primero la respuesta correcta y luego se cambia un solo
      dato, así que el error siempre es real y la corrección es única. */
const SUPd = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sup = n => String(n).split('').map(d=>SUPd[d]||d).join('');
const coma = (x,d) => (Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d).replace('.',',');
const ORDEN_MOELLER = [['1s',2],['2s',2],['2p',6],['3s',2],['3p',6],['4s',2],['3d',10],['4p',6]];
function configDe(z){ const out=[]; let r=z; for(const [o,c] of ORDEN_MOELLER){ if(r<=0)break; const k=Math.min(c,r); out.push([o,k]); r-=k; } return out; }
const txtConfig = cf => cf.map(([o,k])=>o+sup(k)).join(' ');
const NOMBRE_RX = {sintesis:'síntesis', descomposicion:'descomposición', 'sus-simple':'sustitución simple', 'sus-doble':'doble sustitución', combustion:'combustión', neutralizacion:'neutralización'};
const METALES_ENLACE = new Set(['Na','K','Li','Mg','Ca','Cu','Fe','Al']);
function tipoEnlace(p){
  if(METALES_ENLACE.has(p[0]) && METALES_ENLACE.has(p[2])) return 'metálico';
  const d = Math.abs(p[1]-p[3]);
  if(METALES_ENLACE.has(p[0]) || METALES_ENLACE.has(p[2])) return d>=1.7 ? 'iónico' : 'covalente polar';
  return d<0.4 ? 'covalente apolar' : 'covalente polar';
}
function erroresGenerados(tema){
  const E = B.ELEMENTS||{}, out = [];
  const add = (texto, motivo) => out.push({texto, motivo});
  if(tema==='atomo'){
    ESPECIES_ATOMO.forEach(([z,a,q],i)=>{
      const el = E[z]; if(!el) return;
      const sim = sup(a)+el.sym+(q?(Math.abs(q)>1?sup(Math.abs(q)):'')+(q>0?'⁺':'⁻'):'');
      const n = a-z, e = z-q;
      const v = [[z, a, e, 'Los neutrones son A − Z, no A.'], [z, n, z+q, 'Los electrones son Z − carga: un catión pierde electrones y un anión los gana.'], [a, n, e, 'Los protones son Z, no A.']];
      let k = i%3; if(k===1 && q===0) k = 0;
      const [pp,nn,ee,mot] = v[k];
      if(pp===z && nn===n && ee===e) return;
      const pl = (x,u,us) => x+' '+(x===1?u:us);
      add('Para '+el.name.toLowerCase()+' '+sim+' (Z = '+z+', A = '+a+'): '+pl(pp,'protón','protones')+', '+pl(nn,'neutrón','neutrones')+' y '+pl(ee,'electrón','electrones')+'.', mot);
    });
  } else if(tema==='config-e'){
    poolConfig().forEach((z,i)=>{
      const el = E[z]; if(!el) return;
      const cf = configDe(z); let malo = null, mot = '';
      const k = i%3;
      if(k===0 && z>=20 && z<=30){ // 3d antes que 4s
        const sin4s = cf.filter(x=>x[0]!=='4s'), n4s = (cf.find(x=>x[0]==='4s')||[0,0])[1];
        const d = sin4s.find(x=>x[0]==='3d'); if(d){ d[1]+=n4s; if(d[1]<=10){ malo = sin4s; mot = 'Según el diagrama de Moeller el 4s se llena antes que el 3d.'; } }
      }
      if(!malo && k!==2){ const c2 = cf.map(x=>x.slice()); c2[c2.length-1][1] += 1;
        if(c2[c2.length-1][1] <= ORDEN_MOELLER.find(o=>o[0]===c2[c2.length-1][0])[1]){ malo = c2; mot = 'La suma de los superíndices debe ser igual a Z = '+z+'.'; } }
      if(!malo && cf.length>=2){ const c3 = cf.map(x=>x.slice()); const j = c3.findIndex(x=>x[0].endsWith('s') && x[1]===2 && x[0]!=='1s');
        if(j>0 && c3[j-1][0].endsWith('p') ){ c3[j-1][1]-=1; c3[j][1]+=1; malo = c3; mot = 'Un subnivel s admite como máximo 2 electrones (principio de Pauli).'; } }
      if(!malo){ const c4 = cf.map(x=>x.slice()); c4[c4.length-1][1] -= 1; if(c4[c4.length-1][1]===0) c4.pop(); malo = c4; mot = 'La suma de los superíndices debe ser igual a Z = '+z+'.'; }
      add('Configuración electrónica del '+el.name.toLowerCase()+' (Z = '+z+'): '+txtConfig(malo), mot);
    });
  } else if(tema==='enlace'){
    const TIPOS = ['iónico','covalente polar','covalente apolar','metálico'];
    PARES_ENLACE.forEach((p,i)=>{
      const ok = tipoEnlace(p), d = Math.abs(p[1]-p[3]);
      if(i%2===0 && ok!=='metálico'){
        add('Enlace '+p[0]+'−'+p[2]+' (EN '+coma(p[1],2)+' y '+coma(p[3],2)+'): ΔEN = '+coma(p[1]+p[3],2)+', así que el enlace es '+(p[1]+p[3]>=1.7?'iónico':'covalente polar')+'.', 'ΔEN es la resta de las electronegatividades, no la suma: '+coma(d,2)+' → '+ok+'.');
      } else {
        const malo = ok==='iónico' ? 'covalente polar' : ok==='covalente polar' ? (METALES_ENLACE.has(p[0])||METALES_ENLACE.has(p[2]) ? 'iónico' : 'covalente apolar') : ok==='covalente apolar' ? 'covalente polar' : 'iónico';
        add('Enlace '+p[0]+'−'+p[2]+' (EN '+coma(p[1],2)+' y '+coma(p[3],2)+'): ΔEN = '+coma(d,2)+', así que el enlace es '+malo+'.', 'Con esos átomos y ese ΔEN el enlace es '+ok+'.');
      }
    });
  } else if(tema==='elemento'){
    const PROP = [['mayor radio atómico','radio'],['mayor energía de ionización','ei'],['mayor electronegatividad','en']];
    PARES_TABLA.forEach((par,i)=>{
      const a = E[par[0]], b = E[par[1]]; if(!a||!b) return;
      const mismoPeriodo = a.period===b.period;
      // Mismo periodo: a la derecha (mayor Z) menor radio, mayor EI y mayor EN.
      // Mismo grupo: hacia abajo (mayor Z) mayor radio, menor EI y menor EN.
      const [txt,k] = PROP[i%3];
      const mayorZ = par[0]>par[1] ? a : b, menorZ = par[0]>par[1] ? b : a;
      let gana = mismoPeriodo ? (k==='radio' ? menorZ : mayorZ) : (k==='radio' ? mayorZ : menorZ);
      const pierde = gana===a ? b : a;
      const razon = mismoPeriodo ? (pierde===menorZ ? 'está más a la izquierda del periodo' : 'está más a la derecha del periodo') : (pierde===mayorZ ? 'está más abajo en el grupo' : 'está más arriba en el grupo');
      add('El '+pierde.name.toLowerCase()+' ('+pierde.sym+') tiene '+txt+' que el '+gana.name.toLowerCase()+' ('+gana.sym+') porque '+razon+'.', 'Es al revés: el '+gana.sym+' tiene '+txt+' (tendencia '+(mismoPeriodo?'en el periodo':'en el grupo')+').');
    });
  } else if(tema==='mol-masa'){
    poolPorGrupo(['mol-masa']).forEach((m,i)=>{
      const M = m.masa_molar; if(!M) return;
      if(i%2===0){
        const ign = masaMolarDe(String(m.formula).replace(/[₀-₉]/g,''));
        if(Math.abs(ign-M)>0.5){ add('La masa molar de '+m.formula+' es '+coma(ign,2)+' g/mol.', 'Hay que multiplicar cada masa atómica por su subíndice: '+coma(M,2)+' g/mol.'); return; }
      }
      add('En 2,5 mol de '+m.formula+' (M = '+coma(M,2)+' g/mol) hay '+coma(2.5/M,3)+' g.', 'm = n × M = 2,5 × '+coma(M,2)+' = '+coma(2.5*M,1)+' g; se dividió en vez de multiplicar.');
    });
  } else if(tema==='balanceo'){
    poolPorGrupo(['balanceo']).forEach((b,i)=>{
      const c = b.coeficientes.slice();
      if(i%3===2){ const mal = Object.assign({}, b, {coeficientes:c.map(x=>x*2)}); add('Ecuación balanceada: '+construirEcuacionBalanceada(mal), 'Está balanceada pero no con los mínimos enteros: hay que dividir todo entre 2.'); return; }
      const j = i % c.length; c[j] += 1;
      add('Ecuación balanceada: '+construirEcuacionBalanceada(Object.assign({}, b, {coeficientes:c})), 'El coeficiente de '+b.especies[j]+' debe ser '+b.coeficientes[j]+': cuenta los átomos a cada lado.');
    });
  } else if(tema==='estequiometria'){
    poolPorGrupo(['balanceo']).forEach((b,i)=>{
      const n = b.especies.length, nIzq = b.ecuacion_sin_coef.split('→')[0].split('+').length;
      for(let r=0;r<nIzq;r++) for(let p=nIzq;p<n;p++){
        if(b.coeficientes[r]===b.coeficientes[p]) continue;
        const x = 2 + (i%3);
        add('Según '+construirEcuacionBalanceada(b)+', con '+x+' mol de '+b.especies[r]+' se forman '+x+' mol de '+b.especies[p]+'.', 'La razón molar es '+b.coeficientes[r]+' : '+b.coeficientes[p]+': se forman '+coma(x*b.coeficientes[p]/b.coeficientes[r],2)+' mol.');
        return;
      }
    });
  } else if(tema==='reaccion'){
    const tipos = Object.keys(NOMBRE_RX);
    poolPorGrupo(['reaccion']).forEach((r,i)=>{
      if(!NOMBRE_RX[r.tipo_rx]) return;
      const otros = tipos.filter(t=>t!==r.tipo_rx);
      const malo = otros[i % otros.length];
      add('La reacción '+r.ecuacion+' es de '+NOMBRE_RX[malo]+'.', 'Es de '+NOMBRE_RX[r.tipo_rx]+'.');
    });
  } else if(tema==='reactividad'){
    (B.REACT_CHAINS||[]).forEach((c,i)=>{
      const sal = (c.salts||[])[i % Math.max(1,(c.salts||[]).length)];
      const cand = [['oxide',c.oxide],['hydroxide',c.hydroxide],['sal',sal&&sal.formula]].filter(x=>x[1] && /[₀-₉]/.test(x[1]));
      if(!cand.length) return;
      const [k,f] = cand[i % cand.length];
      const malo = f.replace(/[₀-₉]+(?!.*[₀-₉])/, '');
      if(malo===f) return;
      const cadena = [c.metal, k==='oxide'?malo:c.oxide, k==='hydroxide'?malo:c.hydroxide, (k==='sal'?malo:(sal&&sal.formula))+(sal?' (con '+sal.acid+')':'')].join(' → ');
      add('Cadena de reactividad del '+c.metal+' (estado de oxidación '+c.eo+'): '+cadena, 'La fórmula '+malo+' está mal: le falta un subíndice del cruce de cargas; lo correcto es '+f+'.');
    });
  }
  return out;
}
// Afirmaciones escritas del tema y, si se pide, los errores generados de
// sus datos (solo para los temas sin compuestos que nombrar).
function erroresTema(tema, conGenerados){
  const escritos = ((window.DOCENTE_DATOS||{}).CAZAR||{})[tema] || [];
  const out = escritos.map(c=>({texto:c[0], motivo:c[1], escrito:true}));
  return conGenerados===false ? out : out.concat(erroresGenerados(tema));
}
// Expuesto solo para revisar el banco desde la consola o las pruebas.
window.ionomErroresTema = erroresTema;

// Bloques de «cazar errores» para los temas marcados: compuestos con un
// error de nomenclatura y errores escritos o generados de los demás temas,
// mezclados y sin repetir lo ya usado en el documento. Lo usan el taller
// (trabajo práctico) y la evaluación.
function armarBloquesCazar(temas, cantidad, rngFn, usados, numIni){
  if(!cantidad) return [];
  let numero = numIni || 1;
  const gruposCompuestos = temas.filter(t => !TEMAS_SIN_COMPUESTOS.includes(t));
  const pool = poolPorGrupo(gruposCompuestos).filter(c => !usados.has(c.formula) && introducirError(c, ()=>0));
  const errTemas = temas.reduce((a,t)=>a.concat(erroresTema(t, TEMAS_SIN_COMPUESTOS.includes(t)).map(e=>({e}))),[]).filter(x=>!usados.has('err-'+x.e.texto));
  const mixto = pool.map(c=>({c})).concat(errTemas);
  const out = [];
  elegirN(mixto, Math.min(cantidad, mixto.length||cantidad), rngFn, x=>x.c?x.c.formula:x.e.texto).forEach(x=>{
    if(x.e){ usados.add('err-'+x.e.texto); out.push({html:tarjetaErrorTexto(x.e, numero++), esMultiple:false}); return; }
    usados.add(x.c.formula);
    const err = introducirError(x.c, rngFn);
    if(err) out.push({html:tarjetaError(err, numero++), esMultiple:false});
  });
  return out;
}
function tarjetaErrorTexto(e, numero){
  return '<div class="exercise-card" style="border-left:4px solid var(--err)">'
    +'<div class="ex-num">Ejercicio '+numero+'</div>'
    +'<p style="font-size:.88rem;margin:4px 0 8px">'+(e.escrito?'Un compañero escribió:':'Un compañero resolvió así:')+'</p>'
    +'<div style="font-size:.95rem;font-weight:700;color:var(--err-t);background:var(--err-b);padding:8px 14px;border-radius:var(--rm);margin-bottom:8px">'+e.texto+'</div>'
    +'<p style="font-size:.84rem;margin:4px 0">Tiene <strong>un</strong> error. Encuéntralo, explica por qué está mal y escribe la versión correcta.</p>'
    +'<div style="margin:6px 0;font-size:.88rem"><strong>¿Qué está mal?</strong></div>'
    +'<div class="cuad" style="height:37.8px"></div>'
    +'<div style="margin:8px 0;font-size:.88rem"><strong>Versión correcta:</strong></div>'
    +'<div class="cuad" style="height:37.8px"></div>'
    +'</div>';
}

/* ───────────────────────── 4. Construcción de bloques HTML ───────────────────────── */
function tarjetaReaccion(r, numero){
  return '<div class="exercise-card">'
    +'<div class="ex-num">Ejercicio '+numero+'</div>'
    +'<div style="font-family:var(--mono);font-size:1rem;font-weight:700;color:var(--cat-t);background:var(--cat-b);border-radius:8px;padding:10px 14px;margin:10px 0">'+r.ecuacion+'</div>'
    +'<p style="font-size:.88rem;margin:8px 0">Clasifica el tipo de reacción y justifica tu respuesta.</p>'
    +'<div style="margin:8px 0;font-size:.88rem"><strong>Tipo de reacción:</strong> _________________________</div>'
    +'<div class="cuad" style="height:56.7px"></div>'
    +'</div>';
}
function tarjetaBalanceo(b, numero){
  return '<div class="exercise-card">'
    +'<div class="ex-num">Ejercicio '+numero+'</div>'
    +'<div style="font-family:var(--mono);font-size:1rem;font-weight:700;color:var(--an-t);background:var(--an-b);border-radius:8px;padding:10px 14px;margin:10px 0">'+b.ecuacion_sin_coef+'</div>'
    +'<p style="font-size:.88rem;margin:6px 0">Completa los coeficientes para balancear la ecuación (usa mínimos enteros).</p>'
    +'<div class="cuad" style="height:56.7px"></div>'
    +'</div>';
}
/* ── Método MDEC (modelo propio del docente; no se enlaza a DBA ni estándar) ──
   assets/mdec-compuestos.js trae cada compuesto iónico separado en sus iones con su carga. */
function poolMdec(grupos){ return (window.MDEC_COMP||[]).filter(c => grupos.includes(c.g)); }
const MDEC_PARTE = {cat:'Catión', an:'Anión', oh:'Hidróxido (OH⁻)', ox:'Oxoanión'};
function chipIon(t, cls){ return '<span style="font-family:var(--mono);font-weight:700;padding:2px 8px;border-radius:6px;margin-right:6px;border:1.5px solid var(--'+cls+');background:var(--'+cls+'-b);color:var(--'+cls+'-t)">'+t+'</span>'; }
function tarjetaMdecPartes(c, numero){
  const fila = (cls) => '<tr><td style="border:1px solid #999;padding:4px 8px;color:var(--'+cls+'-t);font-weight:700;white-space:nowrap">'+MDEC_PARTE[cls]+'</td><td style="border:1px solid #999;width:34%"></td><td style="border:1px solid #999;width:26%"></td></tr>';
  return '<div class="exercise-card">'
    +'<div class="ex-num">Ejercicio '+numero+'</div>'
    +'<p style="font-size:.88rem;margin:8px 0">Separa <strong style="font-family:var(--mono)">'+c.f+'</strong> en sus iones: escribe cada ion con su carga y cuántos hay en la fórmula.</p>'
    +'<table style="border-collapse:collapse;width:100%;font-size:.85rem"><thead><tr><th style="border:1px solid #999;padding:3px">Parte</th><th style="border:1px solid #999;padding:3px">Ion con su carga</th><th style="border:1px solid #999;padding:3px">¿Cuántos hay?</th></tr></thead><tbody>'
    +fila('cat')+fila(c.an[3])+'</tbody></table>'
    +'</div>';
}
function tarjetaMdecArmar(c, numero, sistema){
  const sis = sistema==='stock' ? 'Stock' : sistema==='sist' ? 'sistemático' : sistema==='trad' ? 'tradicional' : 'que prefieras';
  return '<div class="exercise-card">'
    +'<div class="ex-num">Ejercicio '+numero+'</div>'
    +'<p style="font-size:.88rem;margin:8px 0">Con estos iones arma la fórmula del compuesto neutro (cruza las cargas y simplifica si se puede) y escribe su nombre en el sistema '+sis+'.</p>'
    +'<div style="margin:6px 0">'+chipIon(c.cat[0],'cat')+chipIon(c.an[0],c.an[3])+'</div>'
    +'<div style="font-size:.85rem;margin-top:6px">Fórmula: ____________________ &nbsp; Nombre: ________________________________________</div>'
    +'</div>';
}
function tarjetaMolMasa(m, numero){
  return '<div class="exercise-card">'
    +'<div class="ex-num">Ejercicio '+numero+'</div>'
    +'<p style="font-size:.88rem;margin:8px 0">Calcula la masa molar de <strong style="font-family:var(--mono)">'+m.formula+'</strong> y determina cuántos gramos hay en <strong>2.5 mol</strong>.</p>'
    +'<div class="cuad" style="height:75.6px"></div>'
    +'</div>';
}
// Masa molar de una fórmula real (soporta paréntesis, ej. Fe₂(SO₄)₃),
// calculada con las masas atómicas reales de ELEMENTS (juego.html) -- no
// depende de que esa fórmula exacta tenga ya una entrada en el grupo
// mol-masa de banco.js, así que sirve para CUALQUIER especie que aparezca
// en una ecuación de balanceo real.
function masaMolarDe(formula){
  if(!masaMolarDe._porSimbolo){
    const m = {};
    Object.values(B.ELEMENTS||{}).forEach(e=>{ m[e.sym]=e.mass; });
    masaMolarDe._porSimbolo = m;
  }
  const porSimbolo = masaMolarDe._porSimbolo;
  const SUB = {'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9'};
  const f = String(formula).replace(/[₀-₉]/g, d=>SUB[d]||'');
  function procesar(str){
    let i=0, suma=0;
    while(i<str.length){
      if(str[i]==='('){
        let depth=1, j=i+1;
        while(j<str.length && depth>0){ if(str[j]==='(')depth++; else if(str[j]===')')depth--; j++; }
        const dentro = str.slice(i+1, j-1);
        let k=j, num='';
        while(k<str.length && /[0-9]/.test(str[k])){ num+=str[k]; k++; }
        suma += procesar(dentro) * (num?parseInt(num,10):1);
        i=k;
      } else if(/[A-Z]/.test(str[i])){
        let sym = str[i]; i++;
        while(i<str.length && /[a-z]/.test(str[i])){ sym+=str[i]; i++; }
        let num='';
        while(i<str.length && /[0-9]/.test(str[i])){ num+=str[i]; i++; }
        suma += (porSimbolo[sym]||0) * (num?parseInt(num,10):1);
      } else { i++; }
    }
    return suma;
  }
  return Math.round(procesar(f)*1000)/1000;
}

// Reconstruye la ecuación CON coeficientes (banco.js solo guarda
// ecuacion_sin_coef + coeficientes/especies por separado).
function construirEcuacionBalanceada(bal){
  const nIzq = bal.ecuacion_sin_coef.split('→')[0].split('+').length;
  const fmt = idx => (bal.coeficientes[idx]>1 ? bal.coeficientes[idx] : '') + bal.especies[idx];
  const izq = bal.especies.slice(0, nIzq).map((_,i)=>fmt(i)).join(' + ');
  const der = bal.especies.slice(nIzq).map((_,i)=>fmt(i+nIzq)).join(' + ');
  return izq+' → '+der;
}

// Tarjeta de estequiometría: toma una ecuación YA balanceada real de
// banco.js (grupo 'balanceo') y arma un problema de factor-unitario real
// (gramos del primer reactivo -> gramos del último producto), con masas
// molares calculadas de verdad -- no son valores inventados.
function tarjetaEstequiometria(bal, rngFn, numero){
  const datoIdx = 0, pedidoIdx = bal.especies.length - 1;
  const dato = bal.especies[datoIdx], pedido = bal.especies[pedidoIdx];
  const mmDato = masaMolarDe(dato), mmPedido = masaMolarDe(pedido);
  const factor = 1 + Math.floor(rngFn()*3);
  const gramosDato = Math.round(mmDato*factor*100)/100;
  return '<div class="exercise-card">'
    +'<div class="ex-num">Ejercicio '+numero+'</div>'
    +'<div style="font-family:var(--mono);font-size:1rem;font-weight:700;color:var(--cat-t);background:var(--cat-b);border-radius:8px;padding:10px 14px;margin:10px 0">'+construirEcuacionBalanceada(bal)+'</div>'
    +'<p style="font-size:.9rem;margin:8px 0">A partir de <strong>'+gramosDato+' g</strong> de <strong style="font-family:var(--mono)">'+dato+'</strong> (MM='+mmDato+' g/mol), ¿cuántos gramos de <strong style="font-family:var(--mono)">'+pedido+'</strong> (MM='+mmPedido+' g/mol) se producen?</p>'
    +'<div class="cuad" style="height:75.6px"></div>'
    +'</div>';
}

// Partículas subatómicas: notación ᴬ_Z X^carga y tabla para completar.
function tarjetaParticulas(esp, numero){
  const z = esp[0], a = esp[1], q = esp[2], el = (B.ELEMENTS||{})[z] || {sym:'?'};
  const SUP = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻'};
  const carga = q===0 ? '' : String(Math.abs(q)>1?Math.abs(q):'').split('').map(d=>SUP[d]).join('') + (q>0?'⁺':'⁻');
  const notacion = '<span style="display:inline-flex;flex-direction:column;align-items:flex-end;font-size:.62em;line-height:1.05;vertical-align:middle;margin-right:2px"><span>'+a+'</span><span>'+z+'</span></span>'+el.sym+carga;
  const celda = '<td style="border:1px solid var(--brd2);height:30px;min-width:56px"></td>';
  return '<div class="exercise-card">'
    +'<div class="ex-num">Ejercicio '+numero+'</div>'
    +'<p style="font-size:.88rem;margin:4px 0 8px">Completa la tabla para la especie <strong style="font-family:var(--mono);font-size:1.25rem">'+notacion+'</strong></p>'
    +'<table style="width:100%;border-collapse:collapse;font-size:.78rem;text-align:center"><tr>'
    +['Protones','Neutrones','Electrones','¿Átomo neutro, catión o anión?'].map(t=>'<th style="border:1px solid var(--brd2);padding:4px;background:var(--an-b);color:var(--an-t)">'+t+'</th>').join('')
    +'</tr><tr>'+celda+celda+celda+celda+'</tr></table>'
    +'</div>';
}
// Configuración electrónica de un elemento (Z = 1–36, sin excepciones).
function tarjetaConfig(z, numero){
  const el = (B.ELEMENTS||{})[z] || {sym:'?', name:'?'};
  const linea = '<span style="display:inline-block;border-bottom:1px solid var(--tx2);min-width:70px;margin:0 6px 0 4px">&nbsp;</span>';
  return '<div class="exercise-card">'
    +'<div class="ex-num">Ejercicio '+numero+'</div>'
    +'<p style="font-size:.9rem;margin:4px 0 6px">Para el <strong>'+el.name+' ('+el.sym+', Z = '+z+')</strong>:</p>'
    +'<p style="font-size:.84rem;margin:4px 0">a) Configuración electrónica completa:</p><div class="cuad" style="height:37.8px"></div>'
    +'<p style="font-size:.84rem;margin:6px 0 4px">b) Configuración abreviada (con gas noble) y diagrama de orbitales del último nivel:</p><div class="cuad" style="height:37.8px"></div>'
    +'<p style="font-size:.84rem;margin:8px 0 0">c) Periodo'+linea+'Grupo'+linea+'Bloque'+linea+'e⁻ de valencia'+linea+'</p>'
    +'</div>';
}

// Números cuánticos: electrón diferencial de un elemento (Z = 1–36, sin
// excepciones) y un conjunto (n, l, mₗ, mₛ) para juzgar si es posible.
function tarjetaCuanticos(z, rngFn, numero){
  const el = (B.ELEMENTS||{})[z] || {sym:'?', name:'?'};
  const linea = '<span style="display:inline-block;border-bottom:1px solid var(--tx2);min-width:46px;margin:0 6px 0 4px">&nbsp;</span>';
  const r = () => rngFn();
  const n = 1 + Math.floor(r()*4);
  let l = Math.floor(r()*n), ml = Math.floor(r()*(2*l+1)) - l, ms = r() < .5 ? '+½' : '−½';
  const malo = Math.floor(r()*4);   // 0: válido · 1: l ≥ n · 2: |mₗ| > l · 3: mₛ imposible
  if(malo === 1){ l = n; ml = 0; }
  else if(malo === 2){ ml = (r() < .5 ? -1 : 1) * (l + 1); }
  else if(malo === 3){ ms = '+1'; }
  const fmt = x => x > 0 ? '+' + x : String(x).replace('-', '−');
  const conjunto = '('+n+', '+l+', '+fmt(ml)+', '+ms+')';
  return '<div class="exercise-card">'
    +'<div class="ex-num">Ejercicio '+numero+'</div>'
    +'<p style="font-size:.9rem;margin:4px 0 6px">Para el último electrón (electrón diferencial) del <strong>'+el.name+' ('+el.sym+', Z = '+z+')</strong>:</p>'
    +'<p style="font-size:.84rem;margin:4px 0">a) Configuración electrónica y casillas del último subnivel (llena de mₗ = −l a +l, empezando con ↑):</p><div class="cuad" style="height:37.8px"></div>'
    +'<p style="font-size:.84rem;margin:8px 0 0">b) n ='+linea+'l ='+linea+'mₗ ='+linea+'mₛ ='+linea+'</p>'
    +'<p style="font-size:.84rem;margin:8px 0 4px">c) ¿Es posible el conjunto <strong style="font-family:var(--mono)">'+conjunto+'</strong>? Si lo es, ¿en qué subnivel está ese electrón? Si no, ¿qué regla incumple?</p><div class="cuad" style="height:37.8px"></div>'
    +'</div>';
}
// Tabla periódica: ubicar un elemento y compararlo con otro del mismo
// periodo o grupo (radio, energía de ionización, electronegatividad).
function tarjetaTabla(par, numero){
  const E = B.ELEMENTS||{}, a = E[par[0]] || {sym:'?', name:'?'}, b = E[par[1]] || {sym:'?', name:'?'};
  const linea = '<span style="display:inline-block;border-bottom:1px solid var(--tx2);min-width:56px;margin:0 6px 0 4px">&nbsp;</span>';
  return '<div class="exercise-card">'
    +'<div class="ex-num">Ejercicio '+numero+'</div>'
    +'<p style="font-size:.9rem;margin:4px 0 6px">Para el <strong>'+a.name+' ('+a.sym+', Z = '+par[0]+')</strong>:</p>'
    +'<p style="font-size:.84rem;margin:4px 0">a) Configuración abreviada:</p><div class="cuad" style="height:18.9px"></div>'
    +'<p style="font-size:.84rem;margin:8px 0 0">b) Periodo'+linea+'Grupo IUPAC'+linea+'Grupo A/B'+linea+'Bloque'+linea+'</p>'
    +'<p style="font-size:.84rem;margin:8px 0 0">c) ¿Metal, no metal o metaloide?<span style="display:inline-block;border-bottom:1px solid var(--tx2);min-width:150px;margin:0 6px 0 4px">&nbsp;</span></p>'
    +'<p style="font-size:.84rem;margin:8px 0 4px">d) Compáralo con el <strong>'+b.name+' ('+b.sym+', Z = '+par[1]+')</strong>: ¿cuál tiene mayor radio atómico, mayor energía de ionización y mayor electronegatividad? Justifica con su posición en la tabla.</p><div class="cuad" style="height:56.7px"></div>'
    +'</div>';
}

// Temas de la SED para 10.° (modelos, acidobase, industria): el trabajo
// práctico toma las preguntas de BANCO_MODELOS, BANCO_PH y BANCO_INDUSTRIA
// (banco.js). Opción múltiple, problemas para calcular (con espacio para el
// procedimiento), ordenar, relacionar, completar y respuesta corta.
const BANCO_SED = {
  modelos: () => (typeof BANCO_MODELOS!=='undefined' ? BANCO_MODELOS : []),
  acidobase: () => (typeof BANCO_PH!=='undefined' ? BANCO_PH : []),
  industria: () => (typeof BANCO_INDUSTRIA!=='undefined' ? BANCO_INDUSTRIA : []),
  gases: () => (typeof BANCO_GASES!=='undefined' ? BANCO_GASES : []),
  soluciones: () => (typeof BANCO_SOLUCIONES!=='undefined' ? BANCO_SOLUCIONES : []),
  cinetica: () => (typeof BANCO_CINETICA!=='undefined' ? BANCO_CINETICA : []),
  equilibrio: () => (typeof BANCO_EQUILIBRIO!=='undefined' ? BANCO_EQUILIBRIO : []),
  termoquimica: () => (typeof BANCO_TERMO!=='undefined' ? BANCO_TERMO : []),
  electroquimica: () => (typeof BANCO_ELECTRO!=='undefined' ? BANCO_ELECTRO : []),
  materia: () => (typeof BANCO_MATERIA!=='undefined' ? BANCO_MATERIA : []),
  laboratorio: () => (typeof BANCO_LABO!=='undefined' ? BANCO_LABO : [])
};
function poolSed(temas){ return temas.filter(t => BANCO_SED[t]).reduce((a,t) => a.concat(BANCO_SED[t]()), []); }
function tarjetaSed(q, numero, rngFn){
  const linea = '<span style="display:inline-block;border-bottom:1px solid var(--tx2);min-width:120px;margin:0 6px">&nbsp;</span>';
  const letras = ['a','b','c','d'];
  let cuerpo = '';
  if(!q.tipo || q.tipo==='mc'){
    const op = barajar([q.ok].concat(q.d), rngFn);
    cuerpo = (q.af?(q.ctx?'<p style="font-size:.88rem;margin:4px 0">'+q.ctx+'</p>':'')+(window.SABER_ICFES?SABER_ICFES.extraHTML(q):''):'')+'<p style="font-size:.9rem;margin:4px 0 8px">'+q.q+'</p>'+op.map((o,i)=>'<p style="font-size:.84rem;margin:2px 0 2px 10px">'+letras[i]+') '+o+'</p>').join('')
      +'<p style="font-size:.82rem;margin:8px 0 4px">Explica por qué escogiste esa opción:</p><div class="cuad" style="height:37.8px"></div>';
  } else if(q.tipo==='calcular'){
    cuerpo = '<p style="font-size:.9rem;margin:4px 0 6px">'+q.q+'</p><p style="font-size:.82rem;margin:4px 0">Procedimiento (con unidades):</p><div class="cuad" style="height:94.5px"></div><p style="font-size:.84rem;margin:6px 0">Resultado:'+linea+'</p>';
  } else if(q.tipo==='ordenar'){
    cuerpo = '<p style="font-size:.9rem;margin:4px 0 6px">'+q.q+'</p>'+barajar(q.items, rngFn).map(x=>'<p style="font-size:.84rem;margin:3px 0 3px 10px">( &nbsp;&nbsp; ) '+x+'</p>').join('');
  } else if(q.tipo==='relacionar'){
    const der = barajar(q.pares.map(p=>p[1]), rngFn);
    cuerpo = '<p style="font-size:.9rem;margin:4px 0 6px">'+q.q+' Escribe la letra que corresponde.</p><table style="width:100%;font-size:.84rem;border-collapse:collapse">'
      +q.pares.map((p,i)=>'<tr><td style="padding:3px 6px">( &nbsp;&nbsp; ) '+p[0]+'</td><td style="padding:3px 6px">'+letras[i]+') '+der[i]+'</td></tr>').join('')+'</table>';
  } else if(q.tipo==='completar'){
    const banco = barajar([].concat(q.ok).concat(q.d||[]), rngFn);
    cuerpo = '<p style="font-size:.9rem;margin:4px 0 6px">'+q.q.split('____').join(linea)+'</p><p style="font-size:.8rem;margin:4px 0;color:var(--tx2)">Palabras: '+banco.join(' · ')+'</p>';
  } else {
    cuerpo = '<p style="font-size:.9rem;margin:4px 0 6px">'+q.q+'</p><p style="font-size:.84rem;margin:6px 0">Respuesta:'+linea+'</p>';
  }
  return '<div class="exercise-card"><div class="ex-num">Ejercicio '+numero+'</div>'+cuerpo+'</div>';
}

// Tipo de enlace: con las EN dadas, calcular ΔEN, clasificar y representar.
function tarjetaEnlace(par, numero){
  const en = x => x.toFixed(2).replace('.', ',');
  const linea = '<span style="display:inline-block;border-bottom:1px solid var(--tx2);min-width:70px;margin:0 6px 0 4px">&nbsp;</span>';
  return '<div class="exercise-card">'
    +'<div class="ex-num">Ejercicio '+numero+'</div>'
    +'<p style="font-size:.9rem;margin:4px 0 6px">Enlace entre <strong style="font-family:var(--mono)">'+par[0]+'</strong> (EN = '+en(par[1])+') y <strong style="font-family:var(--mono)">'+par[2]+'</strong> (EN = '+en(par[3])+'):</p>'
    +'<p style="font-size:.84rem;margin:4px 0">a) ¿Metal o no metal?'+linea+'y'+linea+' ΔEN ='+linea+'</p>'
    +'<p style="font-size:.84rem;margin:6px 0 4px">b) Tipo de enlace (iónico, covalente polar, covalente apolar o metálico) y por qué:</p><div class="cuad" style="height:37.8px"></div>'
    +'<p style="font-size:.84rem;margin:6px 0 4px">c) Representa el enlace (Lewis, transferencia de electrones o mar de electrones) y escribe la fórmula:</p><div class="cuad" style="height:75.6px"></div>'
    +'</div>';
}

function tarjetaError(e, numero){
  return '<div class="exercise-card" style="border-left:4px solid var(--err)">'
    +'<div class="ex-num">Ejercicio '+numero+'</div>'
    +'<p style="font-size:.88rem;margin:4px 0 10px">La siguiente '+(e.motivo.includes('fórmula')||e.motivo.includes('subíndice')?'fórmula':'forma')+' tiene un error. Encuéntralo, explica por qué está mal y escribe la versión correcta.</p>'
    +'<div style="font-size:1.3rem;font-weight:700;font-family:var(--mono);color:var(--err-t);background:var(--err-b);display:inline-block;padding:6px 16px;border-radius:var(--rm);margin-bottom:10px">'+e.version+'</div>'
    +'<div style="margin:8px 0;font-size:.88rem"><strong>¿Qué está mal?</strong></div>'
    +'<div class="cuad" style="height:37.8px"></div>'
    +'<div style="margin:8px 0;font-size:.88rem"><strong>Versión correcta:</strong> _________________________</div>'
    +'</div>';
}

function armarBloquesPractica(F, rngFn, usados){
  const bloques = [];
  let numero = 1;
  const temas = F.temas;
  const sistema = F.sistema || 'all';

  const disponibles = contarDisponiblesTipo(temas);
  const asignado = distribuirEjercicios(F.tiposEjercicioActivos||[], disponibles, F.numEjercicios||0);

  Object.keys(asignado).forEach(function(tipo){
    const cantidad = asignado[tipo];
    if(!cantidad) return;

    if(tipo==='a-nombrar' || tipo==='b-formula' || tipo==='c-tabla' || tipo==='ox-estado'){
      const gruposCompuestos = temas.filter(t => !TEMAS_SIN_COMPUESTOS.includes(t));
      let pool = poolPorGrupo(gruposCompuestos).filter(c => !usados.has(c.formula));
      const elegidos = elegirN(pool, Math.min(cantidad, pool.length||cantidad), rngFn);
      elegidos.forEach(c => usados.add(c.formula));
      let html = '';
      if(elegidos.length && B.gen.generateFormulaToName && tipo==='a-nombrar') html = B.gen.generateFormulaToName(elegidos, sistema);
      else if(elegidos.length && B.gen.generateNameToFormula && tipo==='b-formula') html = B.gen.generateNameToFormula(elegidos, sistema);
      else if(elegidos.length && B.gen.generateTableComplete && tipo==='c-tabla') html = B.gen.generateTableComplete(elegidos, sistema);
      else if(elegidos.length && B.gen.generateOxidationState && tipo==='ox-estado') html = B.gen.generateOxidationState(elegidos);
      // generateFormulaToName/generateNameToFormula/generateTableComplete devuelven
      // VARIOS <div class="exercise-card"> hermanos concatenados en un solo string
      // (sin contenedor envolvente) -- si se empuja como un solo bloque, paginar()
      // solo conserva wrap.firstElementChild y descarta en silencio el resto. Por
      // eso se separa aquí en un bloque por tarjeta, para que cada una pagine bien.
      if(html){
        const tmp = document.createElement('div');
        tmp.innerHTML = html;
        Array.from(tmp.children).forEach(function(card){
          bloques.push({html: card.outerHTML, esMultiple:false});
        });
      }
    } else if(tipo==='m-partes' || tipo==='m-armar'){
      const gruposCompuestos = temas.filter(t => !TEMAS_SIN_COMPUESTOS.includes(t));
      const pool = poolMdec(gruposCompuestos).filter(c => !usados.has(c.f));
      elegirN(pool, Math.min(cantidad, pool.length||cantidad), rngFn, x=>x.f).forEach(c=>{
        usados.add(c.f);
        bloques.push({html: tipo==='m-partes' ? tarjetaMdecPartes(c, numero++) : tarjetaMdecArmar(c, numero++, sistema), esMultiple:false});
      });
    } else if(tipo==='d-reaccion'){
      let pool = poolPorGrupo(['reaccion']).filter(c => !usados.has(c.id));
      elegirN(pool, Math.min(cantidad, pool.length||cantidad), rngFn, x=>x.id).forEach(r=>{
        usados.add(r.id);
        bloques.push({html:tarjetaReaccion(r, numero++), esMultiple:false});
      });
    } else if(tipo==='d-balanceo'){
      let pool = poolPorGrupo(['balanceo']).filter(c => !usados.has(c.id));
      elegirN(pool, Math.min(cantidad, pool.length||cantidad), rngFn, x=>x.id).forEach(b=>{
        usados.add(b.id);
        bloques.push({html:tarjetaBalanceo(b, numero++), esMultiple:false});
      });
    } else if(tipo==='d-molmasa'){
      let pool = poolPorGrupo(['mol-masa']).filter(c => !usados.has(c.formula));
      elegirN(pool, Math.min(cantidad, pool.length||cantidad), rngFn).forEach(m=>{
        usados.add(m.formula);
        bloques.push({html:tarjetaMolMasa(m, numero++), esMultiple:false});
      });
    } else if(tipo==='d-estequiometria'){
      let pool = poolPorGrupo(['balanceo']).filter(c => !usados.has(c.id));
      elegirN(pool, Math.min(cantidad, pool.length||cantidad), rngFn, x=>x.id).forEach(b=>{
        usados.add(b.id);
        bloques.push({html:tarjetaEstequiometria(b, rngFn, numero++), esMultiple:false});
      });
    } else if(tipo==='d-atomo'){
      let pool = ESPECIES_ATOMO.filter(e => !usados.has('esp-'+e.join('|')));
      elegirN(pool, Math.min(cantidad, pool.length||cantidad), rngFn, x=>x.join('|')).forEach(e=>{
        usados.add('esp-'+e.join('|'));
        bloques.push({html:tarjetaParticulas(e, numero++), esMultiple:false});
      });
    } else if(tipo==='d-config'){
      let pool = poolConfig().filter(z => !usados.has('cfg-'+z));
      elegirN(pool, Math.min(cantidad, pool.length||cantidad), rngFn, x=>String(x)).forEach(z=>{
        usados.add('cfg-'+z);
        bloques.push({html:tarjetaConfig(z, numero++), esMultiple:false});
      });
    } else if(tipo==='d-cuanticos'){
      let pool = poolConfig().filter(z => !usados.has('qn-'+z));
      elegirN(pool, Math.min(cantidad, pool.length||cantidad), rngFn, x=>String(x)).forEach(z=>{
        usados.add('qn-'+z);
        bloques.push({html:tarjetaCuanticos(z, rngFn, numero++), esMultiple:false});
      });
    } else if(tipo==='d-tabla'){
      let pool = PARES_TABLA.filter(p => !usados.has('tp-'+p.join('|')));
      elegirN(pool, Math.min(cantidad, pool.length||cantidad), rngFn, x=>x.join('|')).forEach(p=>{
        usados.add('tp-'+p.join('|'));
        bloques.push({html:tarjetaTabla(p, numero++), esMultiple:false});
      });
    } else if(tipo==='d-enlace'){
      let pool = PARES_ENLACE.filter(e => !usados.has('enl-'+e.join('|')));
      elegirN(pool, Math.min(cantidad, pool.length||cantidad), rngFn, x=>x.join('|')).forEach(e=>{
        usados.add('enl-'+e.join('|'));
        bloques.push({html:tarjetaEnlace(e, numero++), esMultiple:false});
      });
    } else if(tipo==='d-sed'){
      let pool = poolSed(temas).filter(q => !usados.has('sed-'+q.q));
      elegirN(pool, Math.min(cantidad, pool.length||cantidad), rngFn, x=>x.q).forEach(q=>{
        usados.add('sed-'+q.q);
        bloques.push({html:tarjetaSed(q, numero++, rngFn), esMultiple:false});
      });
    } else if(tipo==='x-errores'){
      armarBloquesCazar(temas, cantidad, rngFn, usados, numero).forEach(b=>{ bloques.push(b); numero++; });
    }
  });

  return bloques;
}

/* ───────────────────────── 5. Saber 11 y abiertas ───────────────────────── */
function tarjetaSaber(q, idxLocal, rngFn){
  const SI = window.SABER_ICFES;
  const letras = ['A','B','C','D'];
  // Las preguntas oficiales del Icfes (q.fijo) no barajan sus opciones; si
  // las opciones son dibujos (q.imgOps), se muestra la figura con A-D.
  const opciones = q.o.map((texto,i)=>({texto, correcta:q.fijo?i===q.r:i===0}));
  const barajadas = q.fijo ? opciones : barajar(opciones, rngFn);
  return '<div class="sq" data-k="'+(idxLocal-1)+'">'
    +'<div class="sq-ctx">'+(q.ctx||'')+'</div>'
    +(SI?SI.extraHTML(q):'')
    +'<div class="sq-q"><strong class="sq-n">'+(idxLocal)+'.</strong> '+q.q+(q.f?' <span style="font-family:var(--mono);font-weight:700">'+q.f+'</span>':'')+'</div>'
    +((q.imgOps||q.opsGraf)&&SI ? SI.opsImgHTML(q)
      : '<div class="sq-opts">'+barajadas.map((o,i)=>'<div class="sq-opt">'+letras[i]+') '+o.texto+'</div>').join('')+'</div>')
    +(SI?SI.creditoHTML(q):'')
    +'</div>';
}

// Banco tipo Saber de IonNom + preguntas oficiales del Icfes (icfes-datos.js).
function bancoSaber(){
  const base = (window.DOCENTE_DATOS && window.DOCENTE_DATOS.SABER) || [];
  return base.concat(window.SABER_ICFES ? SABER_ICFES.preguntas() : []);
}
function armarBloquesSaber(F, rngFn){
  const pool = bancoSaber().filter(q => F.temas.includes(q.tema));
  // Repartidas entre las tres competencias de la prueba Saber 11
  // (saber-icfes.js), primero las oficiales y las que tienen contexto.
  const elegidos = window.SABER_ICFES
    ? SABER_ICFES.elegir(pool, F.saberCant, rngFn, {prioIcfes: F.prioIcfes!==false})
    : elegirN(pool, Math.min(F.saberCant, pool.length||F.saberCant), rngFn, x=>x.q);
  armarBloquesSaber.ultimas = elegidos;
  return elegidos.map((q,i)=>({html:tarjetaSaber(q, i+1, rngFn), cols2:true}));
}

function tarjetaAbierta(q, numero){
  const alto = q.t==='mdec' ? 94.5 : 113.4; // 5 / 6 cuadros
  // Fichas neutras. Si la pregunta trae fórmula (q.f), sus q.partes son la
  // respuesta (catión/anión con carga, δ+/δ−...) y NO se muestran: solo la
  // fórmula. Si no trae fórmula, q.partes es el dato del enunciado
  // (partículas, subniveles de una configuración) y sí se muestra.
  const ficha = t => '<span style="font-family:var(--mono);font-weight:700;color:#0d2d42;background:#eef2f6;padding:2px 8px;border-radius:6px;margin-right:4px">'+t+'</span>';
  const fChip = q.f ? ficha(q.f) : (q.partes ? q.partes.map(p => ficha(p[0])).join('') : '');
  return '<div class="exercise-card">'
    +'<div class="ex-num">Pregunta '+numero+'</div>'
    +'<div style="font-size:.9rem;margin-bottom:10px">'+q.q+(fChip?' '+fChip:'')+(q.n?' <span style="font-style:italic;font-weight:700">'+q.n+'</span>':'')+'</div>'
    +'<div class="cuad" style="height:'+alto+'px"></div>'
    +'</div>';
}

function armarBloquesAbiertas(F, rngFn, excluirEjemplo){
  const banco = (window.DOCENTE_DATOS && window.DOCENTE_DATOS.ABIERTAS) || [];
  // en ronda entre los 3 tipos (rx -> nom -> mdec), igual que el documento base
  const porTipo = {rx:[], nom:[], mdec:[]};
  banco.forEach(q=>{ if(F.temas.includes(q.tema) && porTipo[q.t]) porTipo[q.t].push(q); });
  ['rx','nom','mdec'].forEach(t=>{ porTipo[t] = barajar(porTipo[t], rngFn).filter(q => !excluirEjemplo || !excluirEjemplo.has(q.q)); });
  const elegidos = [];
  let i=0;
  while(elegidos.length < F.abiertasCant){
    const tipo = ['rx','nom','mdec'][i%3];
    if(porTipo[tipo].length){ elegidos.push(porTipo[tipo].shift()); }
    i++;
    if(i>300) break; // no hay suficientes preguntas en el banco para este pedido
  }
  return elegidos.map((q,idx)=>({html:tarjetaAbierta(q, idx+1), esMultiple:false}));
}

/* ───────────────────────── 6. Construcción del documento ───────────────────────── */
function construirVersion(F, numVersion, totalVersiones){
  const semilla = [F.variante||'', numVersion, F.tipoDoc, F.temas.join(',')].join('|');
  const rngEj = rng(semilla+'|ej');
  const rngSaber = rng(semilla+'|saber');
  const rngAbiertas = rng(semilla+'|abiertas');
  const usados = new Set();

  const bloques = [];
  // 'guia' = lectura+práctica sin evaluación: lo produce la pestaña «Guías»
  // y también construirTodas para la primera pasada de una "Guía completa".
  const incluyeLectura = F.tipoDoc==='completa' || F.tipoDoc==='guia';
  const incluyeGuia = incluyeLectura || F.tipoDoc==='taller';
  const incluyeEval = F.tipoDoc==='completa' || F.tipoDoc==='evaluacion';

  if(incluyeLectura){
    bloques.push.apply(bloques, bloqueSesionPrevios(F, rngEj));
    bloques.push.apply(bloques, bloqueSesionInfo(F));
  }
  if(incluyeGuia){
    const practicaBloques = armarBloquesPractica(F, rngEj, usados);
    if(practicaBloques.length){
      bloques.push({html:'<h2 class="sec-tit">'+(incluyeLectura ? 'Sesión 3 · Trabajo práctico' : 'Ejercicios')+'</h2>', esTitulo:true});
      bloques.push.apply(bloques, practicaBloques);
    }
    bloques.push.apply(bloques, bloquesActividades(F, numVersion));
  }
  let numSaberReal = 0;
  if(incluyeEval){
    bloques.push({html:'<h2 class="sec-tit">Evaluación</h2>', esTitulo:true});
    const saberBloques = armarBloquesSaber(F, rngSaber);
    numSaberReal = saberBloques.length;
    if(saberBloques.length) bloques.push.apply(bloques, saberBloques);
    var saberElegidas = armarBloquesSaber.ultimas || [];
    // Crédito de las preguntas oficiales del Icfes, justo después de ellas.
    if(window.SABER_ICFES){ const cr = SABER_ICFES.citaHTML(saberElegidas); if(cr) bloques.push({html:'<div>'+cr+'</div>', esMultiple:false}); }
    // La hoja de respuestas (burbujas) va AQUÍ, como bloques normales del
    // mismo documento -- no como un documento aparte con su propia primera
    // hoja (ver nota en construirTodas). Así fluye en lo que quede de
    // espacio al final de la Parte I, igual que en el modelo de referencia
    // (hoja de respuestas + inicio de la Parte II comparten página), en vez
    // de abrir casi siempre una página nueva que queda medio vacía.
    if(F.incluirHojaResp && numSaberReal>0){
      bloques.push.apply(bloques, bloquesHojaRespuestas(numSaberReal));
    }
    const abiertasBloques = armarBloquesAbiertas(F, rngAbiertas);
    if(abiertasBloques.length){
      bloques.push({html:'<h2 class="sec-tit">Preguntas abiertas</h2>', esTitulo:true});
      bloques.push.apply(bloques, abiertasBloques);
    }
    // Cazar errores también en la evaluación (y en la «Guía completa»):
    // mismo banco que el taller, sin repetir lo que ya salió en la práctica.
    const cazarBloques = armarBloquesCazar(F.temas, F.cazarCant||0, rng(semilla+'|cazar'), usados);
    if(cazarBloques.length){
      bloques.push({html:'<h2 class="sec-tit">Cazar errores</h2>', esTitulo:true});
      bloques.push.apply(bloques, cazarBloques);
    }
  }

  return {
    clase: F.tipoDoc,
    etiqueta: (totalVersiones>1 ? 'Versión '+numVersion+' de '+totalVersiones : ''),
    bloques: bloques,
    numSaberReal: numSaberReal,
    reordenar: numSaberReal>0,
    saberElegidas: (typeof saberElegidas!=='undefined') ? saberElegidas : []
  };
}

/* ───────────── 6b. Hoja de respuestas (burbujas) y rúbrica ───────────── */
// Hoja de respuestas tipo "ICFES": una fila por pregunta Saber 11, con 4
// círculos A-D para que el estudiante rellene a mano -- separada de las
// preguntas (que no llevan marcada la opción correcta en ningún lado, ver
// principio "sin clave de respuestas impresa"). Devuelve bloques sueltos
// (no un documento aparte) para que construirVersion() los inserte en el
// mismo flujo de paginación que la Parte I/II -- ver nota ahí.
function bloquesHojaRespuestas(numPreguntas){
  let filas = '';
  for(let i=1;i<=numPreguntas;i++){
    filas += '<div class="hr-row"><span class="hr-num">'+i+'.</span>'
      + ['A','B','C','D'].map(l=>'<span class="hr-bub">'+l+'</span>').join('')
      + '</div>';
  }
  const html = '<div class="hoja-resp">'
    + '<h2 class="sec-tit">Hoja de respuestas</h2>'
    + '<div class="hr-meta">Nombre: <span class="hr-linea"></span> Fecha: <span class="hr-linea" style="max-width:140px"></span></div>'
    + '<p class="hr-instr">Rellena por completo el círculo de tu respuesta para cada pregunta.</p>'
    + '<div class="hr-grid">'+filas+'</div>'
    + '</div>';
  return [{html: html, esMultiple:false}];
}

// Rúbrica de evaluación: anexo fijo y genérico (no depende del tema ni de la
// versión) para calificar las preguntas abiertas, con la escala de
// desempeño del MEN (Superior/Alto/Básico/Bajo) ya usada en los colegios
// colombianos -- se arma una sola vez por generación, no una por versión.
function construirRubrica(F){
  const CRITERIOS = [
    ['Fórmula o ecuación química',
      'Escribe la fórmula o ecuación completamente correcta, con las cargas bien cruzadas y, si aplica, balanceada con los coeficientes mínimos.',
      'Escribe la fórmula o ecuación correcta con un error menor (ej. olvida simplificar subíndices) que no afecta la identidad del compuesto.',
      'Escribe una fórmula o ecuación con errores que afectan la carga o el balance, pero muestra que entendió el procedimiento general.',
      'No logra construir una fórmula o ecuación coherente con la información dada.'],
    ['Nomenclatura',
      'Nombra el compuesto correctamente en el o los sistemas pedidos, sin errores de sufijo, prefijo o número de oxidación.',
      'Nombra el compuesto correctamente en al menos un sistema, con un error menor en otro (ej. sufijo -oso/-ico invertido).',
      'Identifica el tipo de compuesto pero comete errores de nomenclatura en todos los sistemas pedidos.',
      'No logra nombrar el compuesto en ningún sistema.'],
    ['Identificación de iones (código de 4 colores)',
      'Separa correctamente catión, anión, hidróxido u oxoanión (según corresponda) e indica la carga correcta de cada uno.',
      'Separa correctamente las partes del compuesto, con un error menor en una carga.',
      'Identifica alguna de las partes del compuesto, pero confunde el tipo de ion o su carga.',
      'No logra separar el compuesto en sus partes.'],
    ['Procedimiento y justificación',
      'Explica con claridad el razonamiento químico detrás de su respuesta, paso a paso.',
      'Explica el razonamiento general, aunque con algún paso poco claro.',
      'Da una respuesta sin explicar el razonamiento, o con una justificación incompleta.',
      'No presenta ningún razonamiento o justificación.']
  ];
  let filas = CRITERIOS.map(function(c){
    return '<tr><td class="rub-crit">'+esc(c[0])+'</td><td>'+esc(c[1])+'</td><td>'+esc(c[2])+'</td><td>'+esc(c[3])+'</td><td>'+esc(c[4])+'</td></tr>';
  }).join('');
  const html = '<div class="rubrica">'
    + '<h2 class="sec-tit">Rúbrica de evaluación (preguntas abiertas)</h2>'
    + '<p class="rub-nota">Escala de desempeño según el Ministerio de Educación Nacional. Úsala como referencia para calificar las preguntas abiertas de cualquiera de las versiones generadas.</p>'
    + '<div class="table-wrapper"><table class="rub-tabla"><thead><tr><th>Criterio</th><th>Superior</th><th>Alto</th><th>Básico</th><th>Bajo</th></tr></thead><tbody>'+filas+'</tbody></table></div>'
    + '</div>';
  return {
    clase: 'rubrica',
    etiqueta: '',
    bloques: [{html:html, esMultiple:false}]
  };
}

function bloqueSesionPrevios(F, rngFn){
  const temasData = (window.DOCENTE_DATOS && window.DOCENTE_DATOS.TEMAS) || [];
  const out = [{html:'<h2 class="sec-tit">Sesión 1 · Aprendizajes previos</h2>', esTitulo:true}];
  F.temas.forEach(function(tid){
    const t = temasData.find(x=>x.id===tid);
    if(!t || !t.previos) return;
    const p = t.previos;
    // Antes se armaba un solo bloque gigante por tema (título + las 4
    // piezas pegadas, ~300px) -- con varios temas marcados, ese bloque no
    // cabía dos veces completo en lo que quedaba de hoja y el relleno
    // elástico tapaba el sobrante con una cuadrícula de Notas grande en
    // vez de dejar fluir ahí la pieza del siguiente tema (el bug
    // reportado). Ahora cada pieza (curioso/contexto/cotidiano/
    // activación) es su propio bloque, igual que ya hace
    // bloqueSesionInfo() con la lectura de la Sesión 2.
    const piezas = [];
    if(p.curiosos && p.curiosos.length) piezas.push('<p class="curioso">💡 <strong>¿Sabías que…?</strong> '+p.curiosos[Math.floor(rngFn()*p.curiosos.length)]+'</p>');
    if(p.contexto && p.contexto.length){
      const c = p.contexto[Math.floor(rngFn()*p.contexto.length)];
      piezas.push('<p class="contexto"><strong>Contexto '+c.amb+':</strong> '+c.t+'</p>');
    }
    if(p.cotidianos && p.cotidianos.length) piezas.push('<p>'+p.cotidianos[Math.floor(rngFn()*p.cotidianos.length)]+'</p>');
    if(p.activacion && p.activacion.length) piezas.push('<p class="activacion"><strong>Antes de empezar:</strong> '+p.activacion[Math.floor(rngFn()*p.activacion.length)]+'</p>');
    if(!piezas.length) piezas.push('');
    piezas.forEach(function(pieza, i){
      const html = '<div class="sect-previos">'+(i===0?'<h3>'+t.titulo+'</h3>':'')+pieza+'</div>';
      out.push({html:html, esMultiple:false});
    });
  });
  return out;
}

function bloqueSesionInfo(F){
  const temasData = (window.DOCENTE_DATOS && window.DOCENTE_DATOS.TEMAS) || [];
  const out = [{html:'<h2 class="sec-tit">Sesión 2 · Información</h2>', esTitulo:true}];
  F.temas.forEach(function(tid){
    const t = temasData.find(x=>x.id===tid);
    if(!t || !t.info) return;
    // Antes se armaba un solo bloque gigante por tema (título + TODA la
    // lectura + esquema + ejemplo) -- un tema con lectura larga no cabía
    // entero en ninguna hoja y el paginador lo sacaba íntegro a una hoja
    // nueva, dejando la anterior vacía (solo rellenada con la cuadrícula
    // de Notas). Ahora cada párrafo/esquema/ejemplo es su PROPIO bloque
    // (solo el título va pegado al primero, para no dejarlo huérfano al
    // final de una hoja), igual que recomienda la nota de ChromaNom.
    const piezas = [];
    (t.info.lectura||[]).forEach(p => piezas.push('<p>'+p+'</p>'));
    if(t.info.esquema){
      let esq = '<div class="esquema"><strong>'+t.info.esquema.raiz+'</strong><ul>';
      (t.info.esquema.ramas||[]).forEach(r=>{ esq += '<li><strong>'+r.t+':</strong> '+(r.items||[]).join(', ')+'</li>'; });
      esq += '</ul></div>';
      piezas.push(esq);
    }
    if(t.ejemplo){
      // Cada parte usa el mismo código de 4 colores MDEC del juego (cat/an/oh/ox)
      // -- se renderiza como chip de color + explicación, no solo texto plano.
      const chips = (t.ejemplo.partes||[]).map(function(p){
        const rol = p[1];
        return '<div style="margin-top:4px"><span style="font-family:var(--mono);font-weight:700;color:var(--'+rol+'-t);background:var(--'+rol+'-b);padding:2px 8px;border-radius:6px;margin-right:6px">'+esc(p[0])+'</span>'+esc(p[2])+'</div>';
      }).join('');
      piezas.push('<div class="ejemplo-resuelto"><strong>Ejemplo resuelto:</strong> <span style="font-family:var(--mono);font-weight:700">'+esc(t.ejemplo.f)+'</span>'+chips+'</div>');
    }
    if(!piezas.length) piezas.push('');
    piezas.forEach(function(pieza, i){
      const html = '<div class="sect-info">'+(i===0?'<h3>'+t.titulo+'</h3>':'')+pieza+'</div>';
      out.push({html:html, esMultiple:false});
    });
  });
  return out;
}

/* ───────────────────────── 7. Paginación tamaño carta ───────────────────────── */
const HOJA_CSS_W = 816, HOJA_CSS_H = 1056;
const CUADRO = 18.9;

// Título del documento (ej. "Taller de ejercicios: Óxidos básicos · Anhídridos
// — Versión 2 de 3"), igual idea que ChromaNom: identifica de un vistazo qué
// hoja es y cuál versión, sin tener que ir a buscar el pie de página.
const TITULO_TIPODOC = {
  completa:'Guía completa', guia:'Guía de estudio', taller:'Taller de ejercicios',
  evaluacion:'Evaluación', 'hoja-respuestas':'Hoja de respuestas', rubrica:'Rúbrica de evaluación',
  matriz:'Matriz de competencias (para el docente)'
};
function tituloDocumento(doc){
  let titulo = TITULO_TIPODOC[doc.clase] || 'Documento';
  // En guía/taller, listar los temas marcados es información útil para el
  // estudiante (le dice qué va a practicar). En una evaluación, con varios
  // temas marcados ese listado vuelve el título 2-3 líneas largas justo en
  // la hoja con menos espacio de sobra (la primera, con el encabezado
  // completo) -- el tema ya se ve en cada pregunta, así que aquí se omite.
  if(doc.clase!=='hoja-respuestas' && doc.clase!=='rubrica' && doc.clase!=='matriz' && doc.clase!=='evaluacion'){
    const temasData = (window.DOCENTE_DATOS && window.DOCENTE_DATOS.TEMAS) || [];
    const nombres = (doc.F.temas||[]).map(id=>{ const t=temasData.find(x=>x.id===id); return t?t.titulo:id; }).join(' · ');
    if(nombres) titulo += ': '+nombres;
  }
  if(doc.etiqueta) titulo += ' — '+doc.etiqueta;
  return titulo;
}

function crearHoja(doc, esPrimera){
  const hoja = document.createElement('div');
  hoja.className = 'hoja';
  hoja.innerHTML =
    // Imagen de marca en TODAS las hojas: marca de agua del logo (absoluta,
    // fuera del flujo: no cambia la paginación) + logo en la esquina.
    '<img class="hoja-wm" src="assets/marca-ionom.png" alt="" aria-hidden="true">'
    + '<div class="hoja-enc'+(esPrimera?' hoja-enc-completo':'')+'">'
      + (esPrimera
        ? '<div class="hoja-enc-top">'
          + '<div>'
            + '<div class="hoja-subtitulo">Química inorgánica'+(doc.F.curso?' · '+esc(doc.F.curso):'')+'</div>'
            + '<div class="hoja-titulo-doc">'+esc(tituloDocumento(doc))+'</div>'
            + '<div class="hoja-datos-row">'+[['Institución',doc.F.colegio],['Docente',doc.F.docente],['Área',doc.F.area]].filter(p=>p[1]).map(p=>'<span>'+p[0]+' <b>'+esc(p[1])+'</b></span>').join('')+'</div>'
            + '<div class="hoja-datos-row">'+[['Grado/curso',doc.F.curso],['Periodo',doc.F.periodo],['Fecha',doc.F.fecha]].filter(p=>p[1]).map(p=>'<span>'+p[0]+' <b>'+esc(p[1])+'</b></span>').join('')+'</div>'
          + '</div>'
          + '<img class="hoja-enc-logo" src="assets/logo-ionom-hoja.png" alt="IonNom">'
          + '</div>'
          + '<div class="hoja-nombre-row">Nombre del estudiante <span class="hr-linea"></span> Curso <span class="hr-linea" style="min-width:110px"></span></div>'
        : '<div class="hoja-enc-corto"><span>'+esc(tituloDocumento(doc))+' · '+esc(doc.F.colegio||'')+'</span><img class="hoja-enc-logo-sm" src="assets/logo-ionom-hoja.png" alt="IonNom"></div>')
    + '</div>'
    + '<div class="hoja-cuerpo"></div>'
    + '<div class="hoja-pie"><span class="hoja-marca">Ion<b>Nom</b> · Nombra con precisión</span><span class="hoja-lic">© 2026 Harvey Bárcenas Morales · Licencia CC BY-NC 4.0</span><span class="hoja-pagina"></span></div>';
  return hoja;
}
function esc(s){ return String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

function paginar(doc){
  const medidor = document.getElementById('medidor');
  medidor.innerHTML = '';
  let hoja = crearHoja(doc, true);
  medidor.appendChild(hoja);
  let cuerpo = hoja.querySelector('.hoja-cuerpo');
  let cols2 = null;

  if(typeof doc.bloques==='function') doc.bloques = doc.bloques();
  const BL = doc.bloques;
  for(let bi=0; bi<BL.length; bi++){
    const blk = BL[bi];
    // Preguntas tipo Saber seguidas: dos columnas reales que se llenan en
    // orden (izquierda y luego derecha) con SABER_ICFES.colocar, para que una
    // pregunta larga (tabla, figura) no deje la otra columna en blanco.
    if(blk.cols2 && window.SABER_ICFES && !blk.nuevaHoja){
      const nodos = [];
      let bj = bi;
      for(; bj<BL.length && BL[bj].cols2 && !BL[bj].nuevaHoja; bj++){
        const w = document.createElement('div'); w.innerHTML = BL[bj].html; nodos.push(w.firstElementChild || w);
      }
      let pos = 0;
      while(pos < nodos.length){
        const r = SABER_ICFES.colocar(cuerpo, nodos, pos, !cuerpo.children.length, {reordenar: !!doc.reordenar});
        if(!r){ hoja = crearHoja(doc, false); medidor.appendChild(hoja); cuerpo = hoja.querySelector('.hoja-cuerpo'); continue; }
        pos += r;
        if(pos < nodos.length){ hoja = crearHoja(doc, false); medidor.appendChild(hoja); cuerpo = hoja.querySelector('.hoja-cuerpo'); }
      }
      cols2 = null;
      bi = bj - 1;
      continue;
    }
    if(blk.nuevaHoja && cuerpo.children.length){
      hoja = crearHoja(doc, false);
      medidor.appendChild(hoja);
      cuerpo = hoja.querySelector('.hoja-cuerpo');
      cols2 = null;
    }
    let destino = cuerpo;
    if(blk.cols2){
      if(!cols2){ cols2 = document.createElement('div'); cols2.className='cols2'; cuerpo.appendChild(cols2); }
      destino = cols2;
    } else {
      cols2 = null;
    }
    const wrap = document.createElement('div');
    wrap.innerHTML = blk.html;
    const el = wrap.firstElementChild || wrap;
    destino.appendChild(el);

    if(cuerpo.scrollHeight > cuerpo.clientHeight + 1){
      destino.removeChild(el);
      hoja = crearHoja(doc, false);
      medidor.appendChild(hoja);
      cuerpo = hoja.querySelector('.hoja-cuerpo');
      cols2 = null;
      let destino2 = cuerpo;
      if(blk.cols2){ cols2 = document.createElement('div'); cols2.className='cols2'; cuerpo.appendChild(cols2); destino2 = cols2; }
      destino2.appendChild(el);
    }
  }

  // Red de seguridad: el paginado por bloque de arriba puede dejar un
  // desborde residual de pocos px (ej. por una variante de fuente que
  // termina de cargar justo después de medir). Antes de estirar las
  // cuadrículas, se corrige cualquier hoja que aún desborde moviendo su(s)
  // último(s) elemento(s) a una hoja de continuación recién creada.
  let hojas = Array.from(medidor.querySelectorAll('.hoja'));
  for(let idx=0; idx<hojas.length; idx++){
    let intentos = 0;
    while(intentos < 50){
      const cuerpo = hojas[idx].querySelector('.hoja-cuerpo');
      if(cuerpo.scrollHeight <= cuerpo.clientHeight + 1 || !cuerpo.lastElementChild) break;
      const sobrante = cuerpo.lastElementChild;
      cuerpo.removeChild(sobrante);
      const continuacion = crearHoja(doc, false);
      medidor.insertBefore(continuacion, hojas[idx].nextSibling);
      continuacion.querySelector('.hoja-cuerpo').appendChild(sobrante);
      hojas.splice(idx+1, 0, continuacion);
      intentos++;
    }
    // Si "hojas[idx]" tenía un solo hijo y ERA el que desbordaba, al
    // sacarlo queda con 0 hijos -- alturaContenido() devuelve 0 para una
    // hoja vacía, así que llenarHoja() (más abajo) la interpreta como
    // "toda la hoja está libre" y la llena entera con una cuadrícula de
    // Notas gigante: la página casi en blanco reportada. Se elimina en
    // vez de dejarla así, salvo que sea la portada del documento (con el
    // encabezado institucional completo, que se perdería con ella).
    if(!hojas[idx].querySelector('.hoja-cuerpo').children.length && !hojas[idx].querySelector('.hoja-enc-completo')){
      hojas[idx].remove();
      hojas.splice(idx, 1);
      idx--;
    }
  }

  // Si se adelantaron preguntas cortas para llenar huecos de las columnas,
  // se renumeran en el orden en que quedaron (la matriz usa doc.orden).
  if(doc.reordenar && window.SABER_ICFES) doc.orden = SABER_ICFES.renumerar(medidor, '.sq[data-k]', '.sq-n', n=>n+'.');

  // El relleno (cuadrícula elástica / Notas) NO se hace aquí -- se hace al
  // final de generar(), sobre #vista y DESPUÉS de "subir" todo el
  // contenido que quepa de la hoja siguiente (ver compactarDocumento()).
  // Si se rellenara aquí, cada hoja de #medidor ya saldría "llena" antes
  // de que exista la oportunidad de hacer fluir el contenido entre hojas,
  // y el resultado sería justo lo que no se quiere: una cuadrícula
  // gigante en vez de que la siguiente pregunta continúe.
  hojas.forEach(function(h, i){
    h.dataset.etiqueta = doc.etiqueta || '';
    const pie = h.querySelector('.hoja-pagina');
    if(pie) pie.textContent = (doc.etiqueta?doc.etiqueta+' — ':'')+'página '+(i+1)+' de '+hojas.length;
  });
  return hojas;
}

// Reparte el espacio libre al final de la hoja entre sus cuadrículas de
// respuesta (.cuad), en incrementos de CUADRO, hasta un tope razonable.
// Si la hoja no tiene ninguna cuadrícula, agrega un bloque de notas.
// scrollHeight NUNCA puede ser menor que clientHeight (es max(contenido,
// caja) por definición del DOM) -- en .hoja-cuerpo (flex:1, estirado al
// alto disponible de la hoja) eso significa que scrollHeight==clientHeight
// siempre que el contenido NO desborde, sin importar cuánto espacio libre
// quede de verdad debajo del último elemento. Para saber cuánto espacio
// libre hay realmente (y poder rellenarlo) hay que medir el borde inferior
// real del último elemento, no scrollHeight.
function alturaContenido(cuerpo){
  // offsetTop es relativo al ancestro posicionado más cercano, que NO
  // necesariamente es cuerpo (puede ser #vista o más arriba) -- con varias
  // hojas apiladas, eso acumula el offset de las hojas anteriores. Medir
  // con getBoundingClientRect() da la posición real en pantalla de cada
  // elemento, así que la resta sí es relativa a cuerpo sin importar su
  // ancestro posicionado.
  const ultimo = cuerpo.lastElementChild;
  if(!ultimo) return 0;
  // getBoundingClientRect() da el borde de la caja, pero NO el margen --
  // los bloques (.exercise-card, .sect-info, .sect-previos) se separan con
  // margin-bottom, no con padding interno, así que ese margen "se escapa"
  // de la medición: "libre" salía más grande de lo real por esos px, y
  // llenarHoja() terminaba agregando más cuadrícula de la que de verdad
  // cabía (la causa real detrás de los desbordes que las redes de
  // seguridad tenían que corregir después).
  const mb = parseFloat(getComputedStyle(ultimo).marginBottom) || 0;
  return ultimo.getBoundingClientRect().bottom - cuerpo.getBoundingClientRect().top + mb;
}

function llenarHoja(hoja){
  const cuerpo = hoja.querySelector('.hoja-cuerpo');
  const cuadros = Array.from(cuerpo.querySelectorAll('.cuad'));
  const libre = cuerpo.clientHeight - alturaContenido(cuerpo);
  if(libre < CUADRO){ return; }
  if(!cuadros.length){
    // El bloque de notas trae su propio rótulo ("Notas") además del cuadro,
    // una altura que "libre" no presupuesta -- por eso se inserta con el
    // mínimo (2 cuadros) y se mide de verdad, en vez de confiar en el
    // cálculo estático, igual que hace paginar() con sus bloques normales.
    const nota = document.createElement('div');
    nota.className = 'notas-finales';
    nota.innerHTML = '<div class="ex-num">Notas</div><div class="cuad" style="height:'+(CUADRO*2)+'px"></div>';
    cuerpo.appendChild(nota);
    // Mismo criterio de desborde que usa el resto del código
    // (cuerpo.scrollHeight, no alturaContenido): un desajuste aquí dejaba
    // crecer esta cuadrícula más de lo que después confirmaban como válido
    // paginar() y la red de seguridad, que SÍ miden con scrollHeight --
    // esas desalojaban la cuadrícula entera a una hoja nueva casi vacía en
    // cuanto detectaban el desborde que este chequeo no había visto venir.
    if(cuerpo.scrollHeight > cuerpo.clientHeight + 1){
      cuerpo.removeChild(nota);
      return;
    }
    const cuad = nota.querySelector('.cuad');
    let restante = Math.min(Math.floor((cuerpo.clientHeight - alturaContenido(cuerpo))/CUADRO), 24);
    while(restante > 0){
      const alturaActual = parseFloat(cuad.style.height)||0;
      if(alturaActual >= CUADRO*26) break;
      cuad.style.height = (alturaActual + CUADRO) + 'px';
      if(cuerpo.scrollHeight > cuerpo.clientHeight + 1){
        cuad.style.height = alturaActual + 'px';
        break;
      }
      restante--;
    }
    return;
  }
  // El tope de 26 cuadros por fila evita que una cuadrícula crezca
  // "absurda" cuando comparte la hoja con otras filas -- pero si hay una
  // sola cuadrícula (un ejercicio solo en su hoja, típicamente una
  // continuación), no hay nada más con qué compararla: aplicar el mismo
  // tope ahí solo deja un hueco en blanco enorme debajo sin ninguna razón
  // visual (el bug reportado), así que en ese caso se deja crecer hasta
  // llenar todo el espacio libre real.
  const topeCuadros = cuadros.length === 1 ? Infinity : 26;
  let restante = Math.min(Math.floor(libre/CUADRO), topeCuadros*cuadros.length);
  let i = 0;
  while(restante > 0){
    const c = cuadros[i % cuadros.length];
    const alturaActual = parseFloat(c.style.height)||0;
    if(alturaActual < CUADRO*topeCuadros){
      c.style.height = (alturaActual + CUADRO) + 'px';
      // Verificación en vivo (igual que el bloque de Notas): estirar un
      // .cuad desplaza todo lo que viene después de él, así que el
      // presupuesto inicial ("libre") puede quedarse corto por
      // redondeos -- si el estiramiento desborda la hoja, se revierte
      // ese último incremento y se detiene, en vez de confiar a ciegas
      // en la aritmética de arriba.
      if(cuerpo.scrollHeight > cuerpo.clientHeight + 1){
        c.style.height = alturaActual + 'px';
        break;
      }
      restante--;
    }
    i++;
    if(i > 200) break;
  }
}

/* ───────────────────────── 8. Orquestación ───────────────────────── */
function construirTodas(F){
  const docs = [];
  // la guía de estudio sale una sola vez (las versiones son para taller/evaluación)
  const N = F.tipoDoc==='guia' ? 1 : (F.versiones || 1);
  // La hoja de respuestas (burbujas) ya viene incluida dentro de los
  // bloques de cada versión de evaluación (ver construirVersion) -- no se
  // agrega aquí como documento aparte para que pueda compartir página con
  // el final de la Parte I y el inicio de la Parte II, en vez de abrir casi
  // siempre una página nueva que queda medio vacía.
  function agregarVersionEval(Fversion, i, total){
    docs.push(construirVersion(Fversion, i, total));
  }
  if(F.tipoDoc==='completa'){
    // la guía (sesiones 1-3) sale una sola vez; la evaluación sale N veces.
    // tipoDoc:'guia' activa lectura+práctica sin evaluación en construirVersion.
    const guia = construirVersion(Object.assign({}, F, {tipoDoc:'guia'}), 1, 1);
    docs.push(guia);
    for(let i=1;i<=N;i++) agregarVersionEval(Object.assign({}, F, {tipoDoc:'evaluacion'}), i, N);
  } else if(F.tipoDoc==='evaluacion'){
    for(let i=1;i<=N;i++) agregarVersionEval(F, i, N);
  } else {
    for(let i=1;i<=N;i++) docs.push(construirVersion(F, i, N));
  }
  // La rúbrica es un anexo genérico fijo: una sola copia al final de toda la
  // generación (no una por versión), solo si hubo evaluación con preguntas
  // abiertas que calificar con ella.
  const huboEvaluacion = F.tipoDoc==='completa' || F.tipoDoc==='evaluacion';
  if(F.incluirRubricas && huboEvaluacion && F.abiertasCant>0){
    docs.push(construirRubrica(F));
  }
  // Matriz de cada versión: competencia, afirmación y componente de cada
  // pregunta tipo Saber (sin respuestas: esta página también la ven los
  // estudiantes).
  if(F.incluirMatriz && huboEvaluacion && window.SABER_ICFES){
    docs.filter(d=>d.saberElegidas&&d.saberElegidas.length).forEach(function(d){
      docs.push({clase:'matriz', etiqueta:d.etiqueta, bloques:function(){return SABER_ICFES.matrizBloques(SABER_ICFES.aplicarOrden(d.saberElegidas,d.orden),1,'Q',8).map(function(h,k){return {html:'<div>'+(k===0?'<h2 class="sec-tit">Matriz de la evaluación (modelo basado en evidencias del Icfes)</h2>':'')+h+'</div>', esMultiple:false};});}});
    });
  }
  docs.forEach(d => d.F = F);
  return docs;
}

function leerForm(){
  const temas = Array.from(document.querySelectorAll('.chk-tema:checked')).map(c=>c.value);
  const tiposEjercicioActivos = Array.from(document.querySelectorAll('.chk-tipo-ej:checked')).map(c=>c.dataset.tipo);
  return {
    colegio: document.getElementById('f-colegio').value,
    docente: document.getElementById('f-docente').value,
    curso: document.getElementById('f-curso').value,
    fecha: document.getElementById('f-fecha').value,
    variante: document.getElementById('f-variante').value || 'v1',
    tipoDoc: document.querySelector('input[name="tipoDoc"]:checked').value,
    temas: temas,
    sistema: document.getElementById('f-sistema').value,
    tiposEjercicioActivos: tiposEjercicioActivos,
    numEjercicios: parseInt(document.getElementById('f-num-ejercicios').value,10)||0,
    saberCant: parseInt(document.getElementById('f-saber').value,10)||0,
    abiertasCant: parseInt(document.getElementById('f-abiertas').value,10)||0,
    cazarCant: Math.max(0, Math.min(10, parseInt((document.getElementById('f-cazar')||{}).value,10)||0)),
    incluirHojaResp: !!document.getElementById('f-hoja-resp').checked,
    incluirRubricas: !!document.getElementById('f-rubricas').checked,
    incluirMatriz: !!(document.getElementById('f-matriz')||{}).checked,
    prioIcfes: !document.getElementById('f-icfes') || document.getElementById('f-icfes').checked,
    versiones: parseInt(document.getElementById('f-versiones').value,10)||1,
    acts: Array.from(document.querySelectorAll('.chk-act:checked')).map(c=>c.value),
    area: document.getElementById('f-area').value,
    periodo: document.getElementById('f-periodo').value
  };
}

function mostrarEstadoBancos(){
  const el = document.getElementById('estado-bancos');
  if(!el) return;
  const nb = (B.BANCO||[]).length;
  const ne = B.ELEMENTS ? Object.keys(B.ELEMENTS).length : 0;
  const nr = (B.REACT_CHAINS||[]).length;
  el.innerHTML =
    (B.estado.banco==='ok' ? '✅ Banco: '+nb+' compuestos/reacciones' : '⚠️ Banco no disponible') + ' · ' +
    (B.estado.juego==='ok' ? '✅ Tabla periódica: '+ne+' elementos, '+nr+' cadenas' : '⚠️ juego.html no disponible') + ' · ' +
    (B.estado.generador==='ok' ? '✅ Generador conectado' : '⚠️ generador.html no disponible');
  actualizarDisponibilidad();
}

// Actualiza, en vivo, los conteos junto a cada casilla de tema ("41
// ejercicios · 4 preguntas tipo Saber") y junto a cada tipo de ejercicio
// ("N disponibles"), según los temas marcados en este momento -- se llama
// al cargar los bancos y cada vez que cambia una casilla de tema.
function actualizarDisponibilidad(){
  const okBancos = B.estado.banco==='ok' && B.estado.juego==='ok';
  document.querySelectorAll('.tema-chk').forEach(function(label){
    const inp = label.querySelector('.chk-tema');
    const disp = label.querySelector('.tema-disp');
    if(!inp || !disp) return;
    if(!okBancos){ disp.textContent=''; return; }
    const c = contarDisponiblesTema(inp.value);
    disp.textContent = c.nEj+' ejercicios · '+c.nSaber+' preguntas tipo Saber';
  });
  const temasMarcados = Array.from(document.querySelectorAll('.chk-tema:checked')).map(c=>c.value);
  const disponiblesTipo = okBancos ? contarDisponiblesTipo(temasMarcados) : {};
  temasMarcados.forEach(function(tema){
    [].concat(TEMA_A_TIPO_D[tema]||[]).forEach(function(tipo){
      const chk = document.querySelector('.chk-tipo-ej[data-tipo="'+tipo+'"]');
      if(chk && !chk.checked && (disponiblesTipo[tipo]||0) > 0) chk.checked = true;
    });
  });
  document.querySelectorAll('.ej-row').forEach(function(row){
    const inp = row.querySelector('.chk-tipo-ej');
    const disp = row.querySelector('.ej-disp');
    if(!inp || !disp) return;
    const n = disponiblesTipo[inp.dataset.tipo]||0;
    disp.textContent = '('+n+' disponibles)';
    // Si el tipo vuelve a tener ejercicios (estaba deshabilitado porque los
    // temas marcados antes no tenían ninguno), recupera su estado inicial del
    // formulario: así «Cazar errores», marcado por defecto, no queda apagado
    // para siempre por haber empezado sin temas.
    if(inp.disabled && n>0) inp.checked = inp.defaultChecked;
    inp.disabled = n===0;
    if(n===0) inp.checked = false;
  });
  pintarActs();
}

// Actividades dentro del taller (assets/extras.js → window.ACT_TALLER):
// sopa, ahorcado, criptograma, mapa conceptual y detective, con lo que hay
// en el banco para los temas marcados.
function pintarActs(){
  const cont = document.getElementById('f-act'), A = window.ACT_TALLER;
  if(!cont || !A) return;
  const prev = {}; cont.querySelectorAll('.chk-act').forEach(c => { prev[c.value] = c.checked; });
  const d = A.disponibles(Array.from(document.querySelectorAll('.chk-tema:checked')).map(c => c.value));
  const unidad = {sp:['palabra','palabras'], ah:['palabra','palabras'], cr:['frase','frases'], mp:['mapa','mapas'], dt:['historia','historias']};
  cont.innerHTML = A.tipos.map(x => {
    const n = d[x[0]] || 0, dis = !n || (x[0] === 'sp' && n < 4);
    return '<label class="ej-row"><input type="checkbox" class="chk-act" value="'+x[0]+'"'+(!dis && prev[x[0]] ? ' checked' : '')+(dis ? ' disabled' : '')+'><span><strong>'+x[1]+'</strong><br><small>'+x[2]+' · '+n+' '+unidad[x[0]][n===1?0:1]+' en el banco</small></span></label>';
  }).join('');
}
document.addEventListener('act-taller-listo', () => pintarActs());
// Bloques de las actividades marcadas para la versión numVersion: la
// semilla base es la misma en todas las versiones, así cada una toma otra
// ventana del mazo (no se repiten las mismas palabras ni la misma historia).
function bloquesActividades(F, numVersion){
  const A = window.ACT_TALLER; if(!A || !F.acts || !F.acts.length) return [];
  const base = ['act', F.variante||'', F.temas.join(',')].join('|'), out = [];
  F.acts.forEach(id => {
    const r = A.armar(id, F.temas, base, numVersion-1); if(!r) return;
    // un solo elemento por bloque: paginar() toma solo el primer hijo del html
    r.bloques.forEach((h, i) => out.push({html: '<div class="act-blq">'+(i===0 ? '<h2 class="sec-tit">'+esc(r.titulo)+'</h2><p class="act-ins">'+esc(r.instr)+'</p>' : '')+h+'</div>', esMultiple:false}));
  });
  return out;
}

async function generar(){
  const btn = document.getElementById('btn-generar');
  if(btn) btn.disabled = true;
  try{
    // Precarga de fuentes ANTES de medir/paginar (si se mide con una fuente
    // de respaldo y la real llega después, el texto crece y desborda). Se
    // precargan los 4 pesos realmente usados en docente.html (400/600/700/800,
    // confirmado con grep) y además se espera document.fonts.ready como red
    // de seguridad para cualquier variante que .load() no haya cubierto.
    if(document.fonts && document.fonts.load){
      await Promise.all([
        document.fonts.load('400 16px Outfit'),
        document.fonts.load('600 16px Outfit'),
        document.fonts.load('700 16px Outfit'),
        document.fonts.load('800 16px Outfit'),
        document.fonts.load('700 16px Fraunces'),
        document.fonts.load('400 16px "JetBrains Mono"'),
        document.fonts.load('700 16px "JetBrains Mono"'),
        document.fonts.load('400 16px "STIX Two Text"'),
        document.fonts.load('500 16px "STIX Two Text"'),
        document.fonts.load('600 16px "STIX Two Text"'),
        document.fonts.load('700 16px "STIX Two Text"'),
        document.fonts.load('italic 400 16px "STIX Two Text"')
      ].map(p=>p.catch(()=>{})));
    }
    if(document.fonts && document.fonts.ready){
      await document.fonts.ready.catch(()=>{});
    }
    // document.fonts.ready puede resolverse un instante ANTES de que el
    // navegador repinte con la fuente real aplicada (ej. el título pasa de
    // una línea a dos con Fraunces) -- si se mide/pagina justo ahí, el alto
    // disponible de cada hoja se encoge DESPUÉS de haber medido, y
    // llenarHoja() estira la cuadrícula de Notas de más sobre un alto que
    // ya no es el real (la red de seguridad de más abajo termina sacando
    // esa cuadrícula entera a una hoja nueva casi vacía). Se espera a que
    // el navegador complete dos repintados antes de medir nada.
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    const F = leerForm();
    if(!F.temas.length){ alert('Selecciona al menos un tema.'); return; }
    const vista = document.getElementById('vista');
    vista.innerHTML = '';
    const documentos = construirTodas(F);
    documentos.forEach(function(doc, gi){
      const hojas = paginar(doc);
      hojas.forEach(h => {
        const clone = h.cloneNode(true);
        clone.dataset.pgGroup = gi;
        vista.appendChild(clone);
      });
    });
    document.getElementById('s-form').classList.remove('active');
    document.getElementById('s-preview').classList.add('active');
    window.scrollTo(0,0);
    // Red de seguridad final: se ha observado que una hoja sin desborde en
    // #medidor (donde se paginó, oculto) puede terminar con un desborde
    // residual de pocos px una vez clonada en #vista (donde de verdad se ve
    // e imprime) -- probablemente por un subconjunto Unicode de la fuente
    // web (usado por los subíndices/superíndices químicos ₂ ₃ ⁻) que
    // termina de resolverse justo al volverse visible de verdad. Por eso,
    // ya con #vista visible (display:block) y tras dejar pasar dos frames
    // para que el layout/fuentes se asienten del todo, se corrige en el
    // propio #vista cualquier hoja que aún desborde, moviendo su(s)
    // último(s) elemento(s) a una hoja de continuación -- igual técnica
    // que usa paginar() con sus propios bloques, pero sobre el DOM real.
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    Array.from(vista.querySelectorAll('.hoja')).forEach(function(hoja){
      let actual = hoja, intentos = 0, seMovioAlgo = false;
      while(intentos < 50){
        const cuerpo = actual.querySelector('.hoja-cuerpo');
        if(cuerpo.scrollHeight <= cuerpo.clientHeight + 1 || !cuerpo.lastElementChild) break;
        const sobrante = cuerpo.lastElementChild;
        cuerpo.removeChild(sobrante);
        const continuacion = crearHoja({F:F}, false);
        continuacion.dataset.pgGroup = hoja.dataset.pgGroup;
        continuacion.dataset.etiqueta = hoja.dataset.etiqueta || '';
        actual.parentNode.insertBefore(continuacion, actual.nextSibling);
        continuacion.querySelector('.hoja-cuerpo').appendChild(sobrante);
        actual = continuacion;
        intentos++;
        seMovioAlgo = true;
      }
      if(!seMovioAlgo) return;
      // Si TODO el contenido de "hoja" se movió a hoja(s) de continuación,
      // no queda nada real en ella. Se elimina en vez de dejarla vacía,
      // salvo que sea la portada del documento (lleva el encabezado
      // institucional completo, que se perdería con ella).
      const cuerpoOriginal = hoja.querySelector('.hoja-cuerpo');
      if(cuerpoOriginal.children.length === 0 && !hoja.querySelector('.hoja-enc-completo')){
        hoja.remove();
      }
    });
    // Agrupar por documento (cada paginar() es un grupo independiente).
    const grupos = {};
    Array.from(vista.querySelectorAll('.hoja')).forEach(function(h){
      const g = h.dataset.pgGroup || '';
      (grupos[g] = grupos[g] || []).push(h);
    });
    // Compactar: "subir" el contenido de cada hoja a la anterior mientras
    // quepa, para que el documento fluya seguido (la siguiente pregunta o
    // ejercicio continúa en el espacio libre) en vez de dejarlo en blanco
    // a la espera de que una cuadrícula lo rellene. Ninguna hoja se
    // rellena con Notas/cuadrícula todavía en este punto -- eso es el
    // último recurso, después de que ya no quede nada más que subir (ver
    // más abajo).
    Object.values(grupos).forEach(function(hs){
      for(let idx=0; idx<hs.length-1; idx++){
        const cuerpo = hs[idx].querySelector('.hoja-cuerpo');
        while(idx+1 < hs.length){
          const cSig = hs[idx+1].querySelector('.hoja-cuerpo');
          const candidato = cSig.firstElementChild;
          if(!candidato) break;
          // Preguntas tipo Saber a doble columna: se suben de una en una
          // (no el bloque entero de dos columnas), para aprovechar el
          // espacio libre de la hoja anterior.
          if(candidato.classList.contains('dcol') && window.SABER_ICFES){
            const previo = cuerpo.lastElementChild;
            const nodos = [];
            if(previo && previo.classList.contains('dcol')){ previo.querySelectorAll(':scope>.dcol-c>*').forEach(n=>nodos.push(n)); previo.remove(); }
            const nPrev = nodos.length;
            candidato.querySelectorAll(':scope>.dcol-c>*').forEach(n=>nodos.push(n));
            candidato.remove();
            const puestos = SABER_ICFES.colocar(cuerpo, nodos, 0, false);
            const resto = nodos.slice(puestos);
            if(resto.length){
              // lo que no cupo vuelve al comienzo de la hoja siguiente
              const despues = Array.from(cSig.children); despues.forEach(n=>n.remove());
              let pos = 0;
              while(pos < resto.length){ const r = SABER_ICFES.colocar(cSig, resto, pos, !cSig.children.length); if(!r) break; pos += r; if(pos<resto.length){ /* no cupo todo: el resto se va con la red de abajo */ const box=document.createElement('div'); box.className='dcol'; const c=document.createElement('div'); c.className='dcol-c'; box.appendChild(c); resto.slice(pos).forEach(n=>c.appendChild(n)); cSig.appendChild(box); break; } }
              despues.forEach(n=>cSig.appendChild(n));
            }
            if(puestos <= nPrev && resto.length) break;
            if(!cSig.children.length){ hs[idx+1].remove(); hs.splice(idx+1, 1); }
            if(resto.length) break;
            continue;
          }
          cuerpo.appendChild(candidato);
          if(cuerpo.scrollHeight > cuerpo.clientHeight + 1){
            cSig.insertBefore(candidato, cSig.firstElementChild);
            break;
          }
          if(!cSig.children.length){
            hs[idx+1].remove();
            hs.splice(idx+1, 1);
          }
        }
      }
    });
    // Un título de sección no se queda solo al final de una hoja: si es lo
    // último de la hoja, pasa al comienzo de la siguiente, junto a su contenido.
    Object.values(grupos).forEach(function(hs){
      for(let idx=0; idx<hs.length-1; idx++){
        const c = hs[idx].querySelector('.hoja-cuerpo');
        const ult = c.lastElementChild;
        if(ult && ult.matches('h2.sec-tit') && c.children.length>1){
          const sig = hs[idx+1].querySelector('.hoja-cuerpo');
          sig.insertBefore(ult, sig.firstElementChild);
          if(sig.scrollHeight > sig.clientHeight + 1){ c.appendChild(ult); }
        }
      }
    });
    // Último recurso: la(s) hoja(s) donde ya no quedó nada más que subir
    // (normalmente solo la última de cada documento) se rellena con la
    // cuadrícula elástica / bloque de Notas -- salvo la rúbrica, que es
    // una tabla de referencia para calificar, no un ejercicio: no
    // necesita espacio de cuadrícula en blanco debajo, y casi siempre le
    // sobra la mayor parte de su única hoja.
    Object.keys(grupos).forEach(function(g){
      const doc = documentos[parseInt(g,10)];
      if(doc && (doc.clase === 'rubrica' || doc.clase === 'matriz')) return;
      grupos[g].forEach(llenarHoja);
    });
    // Renumerar "página X de Y" por documento: compactar puede haber
    // cambiado cuántas hojas tiene cada uno.
    Object.values(grupos).forEach(function(hs){
      hs.forEach(function(h, i){
        const pie = h.querySelector('.hoja-pagina');
        const etq = h.dataset.etiqueta;
        if(pie) pie.textContent = (etq?etq+' — ':'')+'página '+(i+1)+' de '+hs.length;
      });
    });
  } finally {
    if(btn) btn.disabled = false;
  }
}

function volverForm(){
  document.getElementById('s-preview').classList.remove('active');
  document.getElementById('s-form').classList.add('active');
}

function imprimir(){ window.print(); }

window.DOCENTE = {
  B, rng, barajar, elegirN, initBancos, mostrarEstadoBancos, actualizarDisponibilidad,
  generar, volverForm, imprimir, TIPO_ROTULO
};

document.addEventListener('DOMContentLoaded', function(){
  initBancos(function(){
    mostrarEstadoBancos();
    // laberinto.js (pestaña «Laberintos») espera esto para usar ELEMENTS y
    // getOxidationStates de juego.html sin cargar su propio iframe.
    document.dispatchEvent(new Event('docente-bancos-listos'));
  });
});
})();

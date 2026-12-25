/* Vista de partículas de las prácticas de IonNom. Formato en lab3d-mas.js.
   Comprobación de átomos y carga: node herramientas/probar-particulas.js */
(function(){
'use strict';
LAB3D.sitio='ionom';
LAB3D.nomPart={'Ba²⁺':'ion bario','Al³⁺':'ion aluminio','Al(OH)₄⁻':'ion tetrahidroxoaluminato','H⁺':'ion hidrógeno','Cl⁻':'ion cloruro','Na⁺':'ion sodio','K⁺':'ion potasio','OH⁻':'ion hidróxido','H₂O':'agua','Mg':'átomo de magnesio','Mg²⁺':'ion magnesio','H₂':'hidrógeno','Cu':'átomo de cobre','Cu²⁺':'ion cobre (II)','Cu⁺':'ion cobre (I)','Zn':'átomo de zinc','Zn²⁺':'ion zinc','SO₄²⁻':'ion sulfato','NO₃⁻':'ion nitrato','Ag⁺':'ion plata','Ca²⁺':'ion calcio','CO₃²⁻':'ion carbonato','HCO₃⁻':'ion hidrogenocarbonato','CO₂':'dióxido de carbono','O₂':'oxígeno','N₂':'nitrógeno','Fe³⁺':'ion hierro (III)','SCN⁻':'ion tiocianato','FeSCN²⁺':'ion complejo rojo','Fe':'átomo de hierro','e⁻':'electrón libre','O²⁻':'ion óxido','SO₂':'dióxido de azufre','S₈':'azufre','H₂SO₃':'ácido sulfuroso','HSO₃⁻':'ion hidrogenosulfito','H₂O₂':'peróxido de hidrógeno (agua oxigenada)','MnO₂':'dióxido de manganeso','CH₃COOH':'ácido acético','CH₃COO⁻':'ion acetato','C₁₂H₂₂O₁₁':'sacarosa (azúcar)','Na':'átomo de sodio','Cl':'átomo de cloro','Na*':'átomo de sodio excitado'};
var D=LAB3D.part;
D.titulacion=[{t:'Antes de titular',x:'El HCl está separado en iones H⁺ y Cl⁻. No hay OH⁻ de la base.',e:[{f:'H⁺',n:4,m:'aq'},{f:'Cl⁻',n:4,m:'aq'}]},
 {t:'A mitad de camino',x:'Cada OH⁻ que cae se une a un H⁺ y forma agua. Todavía sobran H⁺: el rosado desaparece al agitar.',mas:[{f:'Na⁺',n:2},{f:'OH⁻',n:2}],e:[{f:'H⁺',n:2,m:'aq'},{f:'Cl⁻',n:4,m:'aq'},{f:'Na⁺',n:2,m:'aq'},{f:'H₂O',n:2,m:'aq',k:1}]},
 {t:'Punto de equivalencia',x:'Entraron tantos OH⁻ como H⁺ había: todos formaron agua. Los iones Na⁺ y Cl⁻ no cambiaron, son iones espectadores.',mas:[{f:'Na⁺',n:2},{f:'OH⁻',n:2}],e:[{f:'Cl⁻',n:4,m:'aq'},{f:'Na⁺',n:4,m:'aq'},{f:'H₂O',n:4,m:'aq',k:1}]}];
D.llama=[{t:'La sal sólida',x:'En el NaCl sólido los iones Na⁺ y Cl⁻ están ordenados y pegados.',e:[{f:['Na⁺','Cl⁻'],n:6,m:'s'}]},
 {t:'En la llama',x:'La llama evapora la sal y parte de ella queda como átomos sueltos de sodio y de cloro.',e:[{f:'Na',n:6,m:'g'},{f:'Cl',n:6,m:'g'}]},
 {t:'Sale la luz',x:'Algunos átomos de sodio absorben energía y un electrón sube de nivel (Na*). Al bajar, el átomo devuelve esa energía como luz amarilla. Ningún átomo cambió por otro.',e:[{f:'Na',n:4,m:'g'},{f:'Na*',n:2,m:'g',k:1},{f:'Cl',n:6,m:'g'}]}];
D.metales=[{t:'Magnesio y ácido, al inicio',x:'El magnesio es un sólido de átomos ordenados. En el ácido hay iones H⁺ y Cl⁻.',e:[{f:'Mg',n:6,m:'s'},{f:'H⁺',n:6,m:'aq'},{f:'Cl⁻',n:6,m:'aq'}]},
 {t:'Magnesio y ácido, después',x:'Cada átomo de Mg le cedió 2 electrones a 2 iones H⁺: se formaron un ion Mg²⁺ y una molécula de H₂, el gas de las burbujas.',e:[{f:'Mg',n:3,m:'s'},{f:'Mg²⁺',n:3,m:'aq'},{f:'Cl⁻',n:6,m:'aq'},{f:'H₂',n:3,m:'g',k:1}]},
 {t:'Cobre y ácido',nuevo:1,x:'El cobre no le cede electrones al H⁺: las partículas chocan, pero no reaccionan.',e:[{f:'Cu',n:6,m:'s'},{f:'H⁺',n:6,m:'aq'},{f:'Cl⁻',n:6,m:'aq'}]}];
D.conductividad=[{t:'Sal sólida',x:'Hay iones, pero están fijos: solo vibran. No conduce.',e:[{f:['Na⁺','Cl⁻'],n:7,m:'s'}]},
 {t:'Sal disuelta',x:'El agua separó los mismos iones. Ahora se mueven y transportan la carga: conduce.',e:[{f:'Na⁺',n:7,m:'aq'},{f:'Cl⁻',n:7,m:'aq'}]},
 {t:'Azúcar disuelta',nuevo:1,x:'Las moléculas se separan unas de otras, pero siguen completas y sin carga: no conduce.',e:[{f:'C₁₂H₂₂O₁₁',n:5,m:'aq'}]},
 {t:'Vinagre',nuevo:1,x:'Solo unas pocas moléculas de ácido acético forman iones: conduce poco.',e:[{f:'CH₃COOH',n:7,m:'aq'},{f:'CH₃COO⁻',n:1,m:'aq'},{f:'H⁺',n:1,m:'aq'}]},
 {t:'Cobre metálico',nuevo:1,x:'Los iones del metal están fijos, pero el electrón externo de cada átomo se mueve por todo el sólido: conduce.',e:[{f:'Cu⁺',n:18,m:'s'},{f:'e⁻',n:18,m:'e'}]}];
D.oxidos=[{t:'Magnesio y oxígeno',x:'Átomos de magnesio y moléculas de oxígeno del aire, antes de quemar.',e:[{f:'Mg',n:4,m:'s'},{f:'O₂',n:2,m:'g'}]},
 {t:'Óxido de magnesio',x:'Cada Mg cedió 2 electrones a un átomo de oxígeno. Se formó un sólido de iones Mg²⁺ y O²⁻.',e:[{f:['Mg²⁺','O²⁻'],n:4,m:'s'}]},
 {t:'El óxido en agua',x:'Cada O²⁻ reacciona con una molécula de agua y forma 2 OH⁻: la solución es básica. Es poco soluble; aquí se ve solo la parte que se disuelve.',mas:[{f:'H₂O',n:4}],e:[{f:'Mg²⁺',n:4,m:'aq'},{f:'OH⁻',n:8,m:'aq'}]},
 {t:'Azufre y oxígeno',nuevo:1,x:'El azufre sólido está formado por moléculas de 8 átomos.',e:[{f:'S₈',n:1,m:'s'},{f:'O₂',n:8,m:'g'}]},
 {t:'Dióxido de azufre',x:'Se formaron moléculas de SO₂, un gas.',e:[{f:'SO₂',n:8,m:'g'}]},
 {t:'El gas en agua',x:'El SO₂ y el agua forman ácido sulfuroso; parte de él libera H⁺: la solución es ácida.',mas:[{f:'H₂O',n:8}],e:[{f:'H₂SO₃',n:6,m:'aq'},{f:'H⁺',n:2,m:'aq'},{f:'HSO₃⁻',n:2,m:'aq'}]}];
D.limitante=[{t:'Antes de mezclar',x:'Hay 6 unidades de bicarbonato y solo 4 moléculas de ácido acético.',e:[{f:['Na⁺','HCO₃⁻'],n:6,m:'s'},{f:'CH₃COOH',n:4,m:'aq'}]},
 {t:'Después de reaccionar',x:'Cada molécula de ácido reaccionó con un HCO₃⁻. El ácido se acabó: es el reactivo limitante. Sobraron 2 HCO₃⁻.',e:[{f:'Na⁺',n:6,m:'aq'},{f:'CH₃COO⁻',n:4,m:'aq'},{f:'HCO₃⁻',n:2,m:'aq'},{f:'H₂O',n:4,m:'aq',k:1},{f:'CO₂',n:4,m:'g',k:1}]}];
D.hidrato=[{t:'Sal hidratada',x:'En el cristal azul hay 5 moléculas de agua por cada Cu²⁺ y cada SO₄²⁻.',e:[{f:['Cu²⁺','SO₄²⁻','H₂O'],pat:[0,2,2,1,2,2,2],n:2,m:'s'}]},
 {t:'Después de calentar',x:'El agua salió del cristal como vapor. Los iones Cu²⁺ y SO₄²⁻ son los mismos: solo cambió la cantidad de agua.',e:[{f:['Cu²⁺','SO₄²⁻'],n:2,m:'s'},{f:'H₂O',n:10,m:'g'}]}];
D.boyle=[{t:'60 mL',x:'Las moléculas del aire chocan contra las paredes: esos choques producen la presión.',e:[{f:'N₂',n:8,m:'g'},{f:'O₂',n:2,m:'g'}]},
 {t:'30 mL',x:'Las mismas moléculas, con la misma rapidez, tienen la mitad del espacio: chocan el doble de veces y la presión se duplica.',an:.5,e:[{f:'N₂',n:8,m:'g'},{f:'O₂',n:2,m:'g'}]}];
D.solucion=[{t:'El sólido',x:'En el CuSO₄·5H₂O los iones y las moléculas de agua están ordenados.',e:[{f:['Cu²⁺','SO₄²⁻','H₂O'],pat:[0,2,2,1,2,2,2],n:2,m:'s'}]},
 {t:'Al disolver',x:'El agua separa los iones, que se reparten por toda la solución. Se forma una mezcla homogénea: los iones Cu²⁺ y SO₄²⁻ son los mismos que había en el cristal.',e:[{f:'Cu²⁺',n:2,m:'aq'},{f:'SO₄²⁻',n:2,m:'aq'},{f:'H₂O',n:10,m:'aq'}]},
 {t:'Solución 1',nuevo:1,x:'En cada mililitro hay muchos iones Cu²⁺: el azul es intenso.',e:[{f:'Cu²⁺',n:10,m:'aq'},{f:'SO₄²⁻',n:10,m:'aq'}]},
 {t:'Solución 2',nuevo:1,x:'En el mismo volumen hay diez veces menos iones: el azul es pálido.',e:[{f:'Cu²⁺',n:1,m:'aq'},{f:'SO₄²⁻',n:1,m:'aq'}]}];
D.velocidad=[{t:'HCl 0,5 M',x:'Pocos iones H⁺ en el mismo volumen: pocos choques por segundo con el magnesio.',e:[{f:'Mg',n:8,m:'s'},{f:'H⁺',n:3,m:'aq'},{f:'Cl⁻',n:3,m:'aq'}]},
 {t:'HCl 2,0 M',nuevo:1,x:'Hay 4 veces más H⁺: más choques por segundo y la reacción es más rápida.',e:[{f:'Mg',n:8,m:'s'},{f:'H⁺',n:12,m:'aq'},{f:'Cl⁻',n:12,m:'aq'}]},
 {t:'HCl 1,0 M a 40 °C',nuevo:1,v:2.6,x:'Aquí el ácido es 1,0 M. Las partículas se mueven más rápido. Hay más choques y, sobre todo, más choques con la energía suficiente para reaccionar. En el dibujo el cambio de rapidez está exagerado.',e:[{f:'Mg',n:8,m:'s',a:1.8},{f:'H⁺',n:6,m:'aq'},{f:'Cl⁻',n:6,m:'aq'}]}];
D.pila=[{t:'Al conectar',div:1,x:'A la izquierda, zinc en su solución; a la derecha, cobre en la suya. Los electrones solo pueden pasar por el cable.',e:[{f:'Zn',n:5,m:'s',l:0},{f:'Zn²⁺',n:2,m:'aq',l:0},{f:'SO₄²⁻',n:2,m:'aq',l:0},{f:'Cu',n:3,m:'s',l:1},{f:'Cu²⁺',n:3,m:'aq',l:1},{f:'SO₄²⁻',n:3,m:'aq',l:1}]},
 {t:'Después de un rato',div:1,x:'Dos átomos de Zn perdieron electrones y pasaron a la solución como Zn²⁺. Dos Cu²⁺ ganaron esos electrones y quedaron como cobre metálico. El puente salino aportó NO₃⁻ y K⁺ para que cada vaso siga neutro.',mas:[{f:'NO₃⁻',n:4},{f:'K⁺',n:4}],e:[{f:'Zn',n:3,m:'s',l:0},{f:'Zn²⁺',n:4,m:'aq',l:0},{f:'SO₄²⁻',n:2,m:'aq',l:0},{f:'NO₃⁻',n:4,m:'aq',l:0},{f:'Cu',n:5,m:'s',l:1},{f:'Cu²⁺',n:1,m:'aq',l:1},{f:'SO₄²⁻',n:3,m:'aq',l:1},{f:'K⁺',n:4,m:'aq',l:1}]}];
D.cascara=[{t:'Cáscara y ácido',x:'El CaCO₃ de la cáscara es un sólido de iones Ca²⁺ y CO₃²⁻. El ácido tiene H⁺ y Cl⁻.',e:[{f:['Ca²⁺','CO₃²⁻'],n:4,m:'s'},{f:'H⁺',n:8,m:'aq'},{f:'Cl⁻',n:8,m:'aq'}]},
 {t:'Después de reaccionar',x:'Cada CO₃²⁻ reaccionó con 2 H⁺ y dio agua y CO₂. El CO₂ se escapa: por eso baja la masa.',e:[{f:'Ca²⁺',n:4,m:'aq'},{f:'Cl⁻',n:8,m:'aq'},{f:'H₂O',n:4,m:'aq',k:1},{f:'CO₂',n:4,m:'g',k:1}]}];
D.calentamiento=[{t:'Hielo',x:'Las moléculas de agua están ordenadas y solo vibran.',e:[{f:'H₂O',n:14,m:'s'}]},
 {t:'Agua líquida',x:'Las moléculas siguen juntas, pero se deslizan unas sobre otras.',v:1.6,e:[{f:'H₂O',n:14,m:'l'}]},
 {t:'Vapor',x:'Las moléculas se separan y se mueven por todo el espacio. Son las mismas moléculas de agua: el cambio es físico.',v:1.5,e:[{f:'H₂O',n:14,m:'g'}]}];
D.precipitacion=[{t:'NaCl disuelto',x:'Antes de agregar AgNO₃ hay iones Na⁺ y Cl⁻ separados.',e:[{f:'Na⁺',n:4,m:'aq'},{f:'Cl⁻',n:4,m:'aq'}]},
 {t:'Con AgNO₃',x:'Los Ag⁺ y los Cl⁻ se atraen tanto que forman un sólido, AgCl. Los iones Na⁺ y NO₃⁻ siguen disueltos: son espectadores.',mas:[{f:'Ag⁺',n:4},{f:'NO₃⁻',n:4}],e:[{f:['Ag⁺','Cl⁻'],n:4,m:'s'},{f:'Na⁺',n:4,m:'aq'},{f:'NO₃⁻',n:4,m:'aq'}]},
 {t:'KNO₃ con AgNO₃',nuevo:1,x:'Ninguna pareja de iones es insoluble: todos siguen disueltos y no se ve ningún cambio.',e:[{f:'K⁺',n:3,m:'aq'},{f:'Ag⁺',n:3,m:'aq'},{f:'NO₃⁻',n:6,m:'aq'}]}];
D.descomposicion=[{t:'Agua oxigenada con MnO₂',x:'Moléculas de H₂O₂ y el catalizador sólido.',e:[{f:'H₂O₂',n:8,m:'aq'},{f:'MnO₂',n:3,m:'s'}]},
 {t:'Después de reaccionar',x:'Cada 2 moléculas de H₂O₂ dieron 2 de agua y 1 de O₂. El MnO₂ quedó igual: solo aceleró la reacción.',e:[{f:'H₂O',n:8,m:'aq'},{f:'O₂',n:4,m:'g',k:1},{f:'MnO₂',n:3,m:'s'}]}];
D.equilibrio=[{t:'En el equilibrio',x:'Hay reactivos y producto al mismo tiempo. Todo el tiempo se forma y se separa FeSCN²⁺, con la misma rapidez. K⁺ y NO₃⁻ son espectadores.',e:[{f:'Fe³⁺',n:2,m:'aq'},{f:'SCN⁻',n:3,m:'aq'},{f:'FeSCN²⁺',n:1,m:'aq',k:1},{f:'K⁺',n:4,m:'aq'},{f:'NO₃⁻',n:9,m:'aq'}]},
 {t:'Con más Fe³⁺',x:'Al agregar Fe³⁺ hay más choques con el SCN⁻ y se forma más FeSCN²⁺. El rojo se hace más oscuro, pero todavía queda SCN⁻ libre.',mas:[{f:'Fe³⁺',n:5},{f:'NO₃⁻',n:15}],e:[{f:'Fe³⁺',n:6,m:'aq'},{f:'SCN⁻',n:2,m:'aq'},{f:'FeSCN²⁺',n:2,m:'aq',k:1},{f:'K⁺',n:4,m:'aq'},{f:'NO₃⁻',n:24,m:'aq'}]}];
D.calorimetria=[{t:'Antes del contacto',x:'Ejemplo con hierro. Los átomos del metal caliente vibran mucho; las moléculas del agua fría se mueven despacio.',v:.7,e:[{f:'Fe',n:10,m:'s',a:3},{f:'H₂O',n:12,m:'l'}]},
 {t:'A la misma temperatura',x:'En los choques, el metal le pasó energía al agua. Ahora vibra menos y el agua se mueve más rápido. No se formaron sustancias nuevas.',v:1.5,e:[{f:'Fe',n:10,m:'s',a:1.1},{f:'H₂O',n:12,m:'l'}]}];
D.electrolisis=[{t:'Al inicio',rot:['cátodo (−)','ánodo (+)'],x:'Izquierda: lámina 1, cátodo (−). Derecha: lámina 2, ánodo (+). En la solución hay iones Cu²⁺ y SO₄²⁻.',e:[{f:'Cu',n:4,m:'s',l:0},{f:'Cu',n:8,m:'s',l:1},{f:'Cu²⁺',n:4,m:'aq'},{f:'SO₄²⁻',n:4,m:'aq'}]},
 {t:'Después de un rato',rot:['cátodo (−)','ánodo (+)'],x:'En el cátodo, 3 Cu²⁺ ganaron electrones y quedaron como cobre. En el ánodo, 3 átomos de cobre los perdieron y pasaron a la solución. Por eso la cantidad de Cu²⁺, y el color azul, no cambian.',e:[{f:'Cu',n:7,m:'s',l:0},{f:'Cu',n:5,m:'s',l:1},{f:'Cu²⁺',n:4,m:'aq'},{f:'SO₄²⁻',n:4,m:'aq'}]}];
D.indicadores=[{t:'Medio ácido',x:'Hay más H⁺ que OH⁻. Aquí se ve una solución de HCl.',e:[{f:'H⁺',n:6,m:'aq'},{f:'Cl⁻',n:6,m:'aq'}]},
 {t:'Agua pura',nuevo:1,x:'Casi todas son moléculas de H₂O. Hay iones H⁺ y OH⁻ en cantidades iguales, pero muy pocos: cerca de uno por cada 555 millones de moléculas. Por eso no aparecen en el dibujo.',e:[{f:'H₂O',n:14,m:'l'}]},
 {t:'Medio básico',nuevo:1,x:'Hay más OH⁻ que H⁺. Aquí se ve una solución de NaOH.',e:[{f:'Na⁺',n:6,m:'aq'},{f:'OH⁻',n:6,m:'aq'}]}];
D.charles=[{t:'Aire frío',x:'Las moléculas se mueven más despacio y están más juntas: el gas ocupa menos volumen. El tamaño de cada molécula no cambia.',an:.72,v:.8,e:[{f:'N₂',n:8,m:'g'},{f:'O₂',n:2,m:'g'}]},
 {t:'Aire caliente',x:'Las mismas moléculas se mueven más rápido, chocan con más fuerza y empujan el émbolo hasta que la presión vuelve a ser la del comienzo. En el dibujo el cambio está exagerado.',an:.92,v:1.5,e:[{f:'N₂',n:8,m:'g'},{f:'O₂',n:2,m:'g'}]}];
D.alcalinos=[{t:'Sodio y agua, al inicio',x:'El sodio es un sólido de átomos ordenados. Cada átomo tiene un solo electrón de valencia.',e:[{f:'Na',n:4,m:'s'},{f:'H₂O',n:6,m:'l'}]},
 {t:'Sodio y agua, después',x:'Cada átomo de sodio le cedió un electrón al agua: por cada 2 átomos se formaron 2 iones Na⁺, 2 iones OH⁻ y una molécula de H₂. Los OH⁻ ponen rosada la fenolftaleína; el H₂ es el gas que se enciende.',e:[{f:'Na⁺',n:4,m:'aq'},{f:'OH⁻',n:4,m:'aq',k:1},{f:'H₂',n:2,m:'g',k:1},{f:'H₂O',n:2,m:'l'}]}];
D.desplazamiento=[{t:'Zinc en CuSO₄, al inicio',x:'El zinc es un sólido. En la solución hay iones Cu²⁺, que dan el color azul, y SO₄²⁻.',e:[{f:'Zn',n:5,m:'s'},{f:'Cu²⁺',n:3,m:'aq'},{f:'SO₄²⁻',n:3,m:'aq'}]},
 {t:'Zinc en CuSO₄, después',x:'Tres átomos de Zn le cedieron 2 electrones cada uno a un Cu²⁺. El cobre quedó como sólido y el zinc pasó a la solución. El SO₄²⁻ no cambió.',e:[{f:'Zn',n:2,m:'s'},{f:'Cu',n:3,m:'s',k:1},{f:'Zn²⁺',n:3,m:'aq'},{f:'SO₄²⁻',n:3,m:'aq'}]},
 {t:'Cobre en ZnSO₄',nuevo:1,x:'El cobre es menos activo que el zinc: no le cede electrones al Zn²⁺. Las partículas chocan, pero no reaccionan.',e:[{f:'Cu',n:5,m:'s'},{f:'Zn²⁺',n:3,m:'aq'},{f:'SO₄²⁻',n:3,m:'aq'}]}];
D.aniones=[{t:'Sulfato antes del BaCl₂',x:'En la solución de Na₂SO₄ los iones están separados.',e:[{f:'Na⁺',n:6,m:'aq'},{f:'SO₄²⁻',n:3,m:'aq'}]},
 {t:'Sulfato con BaCl₂',x:'Cada Ba²⁺ se une a un SO₄²⁻ y forma BaSO₄, un sólido blanco. El Na⁺ y el Cl⁻ son iones espectadores.',mas:[{f:'Ba²⁺',n:3},{f:'Cl⁻',n:6}],e:[{f:['Ba²⁺','SO₄²⁻'],n:3,m:'s',k:1},{f:'Na⁺',n:6,m:'aq'},{f:'Cl⁻',n:6,m:'aq'}]},
 {t:'Carbonato antes del ácido',nuevo:1,x:'Solución de Na₂CO₃.',e:[{f:'Na⁺',n:4,m:'aq'},{f:'CO₃²⁻',n:2,m:'aq'}]},
 {t:'Carbonato con HCl',x:'Cada CO₃²⁻ recibe 2 iones H⁺ y se convierte en agua y CO₂, el gas de las burbujas.',mas:[{f:'H⁺',n:4},{f:'Cl⁻',n:4}],e:[{f:'Na⁺',n:4,m:'aq'},{f:'Cl⁻',n:4,m:'aq'},{f:'H₂O',n:2,m:'l'},{f:'CO₂',n:2,m:'g',k:1}]}];
D.anfoteros=[{t:'Hidróxido de aluminio',x:'El sólido está formado por iones Al³⁺ y OH⁻ unidos. Los Na⁺ y Cl⁻ siguen en la solución.',e:[{f:['Al³⁺','OH⁻'],pat:[0,1,1,1],n:2,m:'s'},{f:'Na⁺',n:6,m:'aq'},{f:'Cl⁻',n:6,m:'aq'}]},
 {t:'Con HCl',x:'Cada OH⁻ del sólido se une a un H⁺ del ácido y forma agua. El Al³⁺ queda libre: el sólido se disolvió.',mas:[{f:'H⁺',n:6},{f:'Cl⁻',n:6}],e:[{f:'Al³⁺',n:2,m:'aq'},{f:'Na⁺',n:6,m:'aq'},{f:'Cl⁻',n:12,m:'aq'},{f:'H₂O',n:6,m:'l',k:1}]},
 {t:'Hidróxido de aluminio, otra porción',nuevo:1,x:'El mismo sólido, antes de agregar más base.',e:[{f:['Al³⁺','OH⁻'],pat:[0,1,1,1],n:2,m:'s'}]},
 {t:'Con NaOH en exceso',x:'Cada Al³⁺ se rodea de un cuarto OH⁻ y forma el ion Al(OH)₄⁻, que es soluble: el sólido se disolvió.',mas:[{f:'Na⁺',n:2},{f:'OH⁻',n:2}],e:[{f:'Al(OH)₄⁻',n:2,m:'aq',k:1},{f:'Na⁺',n:2,m:'aq'}]}];
})();

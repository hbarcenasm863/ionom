/* Datos de los videos de IonNom (ver videos.js). En chk la primera opción es la correcta. */
window.VIDEOS_DATOS={
'disolucion-sal':{tit:'¿A dónde se fue la sal?',src:'assets/video/disolucion-sal.mp4',sub:'assets/video/disolucion-sal.vtt',img:'assets/video/disolucion-sal.webp',seg:57.5,
 antes:{q:'¿qué le pasa a la sal cuando deja de verse en el agua? Elige una y di por qué.',o:['Desaparece.','Se derrite.','Se vuelve agua.','Sigue ahí, en partículas que no se ven.']},
 chk:[
  {q:'¿Por qué deja de verse la sal al disolverse?',o:[
   ['Sus iones se separan y se reparten entre las moléculas de agua.','Correcto: siguen todos en el agua, pero son demasiado pequeños para verlos.'],
   ['Sus granos se derriten y pasan a ser líquidos.','No: derretir la sal exige unos 801 °C; aquí el agua separó sus iones.'],
   ['Sus iones desaparecen al mezclarse con el agua.','No: siguen todos en el agua.'],
   ['Sus iones reaccionan con el agua y forman otra sustancia.','No: es una mezcla; siguen siendo Na⁺ y Cl⁻.']]},
  {q:'Si evaporas toda el agua del vaso, ¿qué queda?',o:[
   ['Sal sólida.','Correcto: los iones seguían en el agua y vuelven a ordenarse en cristales.'],
   ['Nada, la sal desapareció.','No: los iones estaban repartidos y son tan pequeños que no se ven ni con un microscopio escolar.'],
   ['Sodio metálico y cloro gaseoso.','No: siguen siendo iones Na⁺ y Cl⁻; no se transformaron en otras sustancias.'],
   ['Agua salada más concentrada.','No: si se evaporó toda el agua, ya no hay solución; queda el sólido.']]}],
 trans:[
  ['El misterio','Cae sal en un vaso con agua, una cuchara revuelve y los granos dejan de verse.','Echas sal en el agua, revuelves y ya no la ves. ¿Desapareció?'],
  ['Dentro del grano','La imagen se acerca a un grano hasta ver los iones alternados: Na⁺ ámbar, más pequeños, y Cl⁻ azules, más grandes.','Volvamos a un grano sin disolver. Es un cristal: iones sodio, positivos, e iones cloruro, negativos, bien ordenados.'],
  ['Así es el agua','Una molécula de H₂O con δ− junto al oxígeno y δ+ junto a cada hidrógeno.','El agua es polar: su oxígeno es un poco negativo y sus hidrógenos, un poco positivos.'],
  ['El agua separa los iones','El agua rodea la esquina del cristal: un H apunta al Cl⁻ y el O apunta al Na⁺. Los dos iones se separan poco a poco.','Cargas opuestas se atraen: un hidrógeno apunta hacia el ion cloruro, y el oxígeno, hacia el ion sodio. Varias moléculas de agua, juntas, separan los iones del borde.'],
  ['Iones hidratados','Cada ion queda con unas seis moléculas de agua alrededor. Los iones están repartidos y ya no hay cristal.','Cada ion queda rodeado de agua: está hidratado. No desapareció ninguno.'],
  ['Vuelta al vaso','El vaso se ve transparente y al lado aparece un cubo de azúcar con un signo de pregunta.','No la ves porque sus iones, diminutos, están repartidos en el agua. ¿Y el azúcar? ¿También se separará en iones?']]},
'disolucion-azucar':{tit:'¿Y el azúcar?',src:'assets/video/disolucion-azucar.mp4',sub:'assets/video/disolucion-azucar.vtt',img:'assets/video/disolucion-azucar.webp',seg:53.3,
 antes:{q:'al disolverse, ¿el azúcar también se separa en iones, como la sal?',o:['Sí, en iones.','No, se separa en átomos.','No, sus moléculas siguen enteras.','No, se derrite.']},
 chk:[
  {q:'Al revolver azúcar en agua, los granos dejan de verse. ¿Qué les ocurrió a sus partículas?',o:[
   ['El agua separó las moléculas, que siguen enteras y repartidas.','Correcto: el agua separa unas moléculas de otras, pero no rompe ninguna.'],
   ['El agua separó el azúcar en iones, que quedaron repartidos.','No: eso ocurre con la sal; la sacarosa no tiene iones.'],
   ['El agua rompió las moléculas en átomos, que quedaron repartidos.','No: los 45 átomos de cada molécula siguen unidos.'],
   ['El azúcar se derritió y sus moléculas quedaron líquidas.','No: disolver no es derretir.']]},
  {q:'Una solución conduce si tiene partículas con carga que puedan moverse. En la simulación, la de azúcar no encendió el bombillo. ¿Por qué?',o:[
   ['Sus moléculas son neutras y casi no hay iones que se muevan.','Correcto. Lo mismo pasa con el alcohol en agua: tampoco forma iones.'],
   ['El agua rompió sus moléculas en átomos.','No: cada molécula de sacarosa sigue entera.'],
   ['El azúcar se derritió en el agua.','No: el agua separó unas moléculas de otras; eso es disolver.'],
   ['Sus iones son muy grandes para moverse.','No: la sacarosa no forma iones en agua.']]}],
 trans:[
  ['El vaso','Un cubo de azúcar cae en el agua, una cuchara revuelve y el cubo se deshace.','La sal se separó en iones. ¿El azúcar también? Veámoslo de cerca.'],
  ['Dentro del grano','La imagen se acerca a un grano: es un cristal de moléculas de sacarosa, C₁₂H₂₂O₁₁. Una de ellas queda resaltada.','Su cristal no tiene iones: está hecho de moléculas enteras de sacarosa.'],
  ['Una molécula','Una sola molécula con sus ocho grupos −OH resaltados. En uno se ve δ− junto al oxígeno y δ+ junto al hidrógeno. No es el ion OH⁻.','Cada molécula es neutra, pero tiene ocho grupos OH polares, unidos a ella, que atraen al agua.'],
  ['El agua separa las moléculas','Moléculas de agua se unen con líneas punteadas a los −OH de una molécula del borde, que sale entera del cristal.','El agua se une a esos grupos con puentes de hidrógeno y separa una molécula de otra. Ninguna molécula se rompe.'],
  ['Moléculas hidratadas','Las moléculas de sacarosa quedan enteras y repartidas, cada una rodeada de agua. Ya no hay cristal.','Cada molécula queda entera, rodeada de agua. Por eso el azúcar se disuelve sin formar iones.'],
  ['Los vasos','Dos vasos iguales: en uno hay iones de sal y en el otro, moléculas de azúcar. Llega un tercer vaso, de alcohol, con un signo de pregunta.','Dos vasos iguales a la vista, pero distintos por dentro. El alcohol también se disuelve como moléculas enteras. ¿Su solución conducirá la electricidad?']]},
'reactivo-limitante':{tit:"¿Cuál reactivo se acaba primero?",src:'assets/video/reactivo-limitante.mp4',sub:'assets/video/reactivo-limitante.vtt',img:'assets/video/reactivo-limitante.webp',seg:84.3,
 saltos:[["La receta", 7.3], ["La reacción", 27.8], ["Cómo se calcula", 49.5], ["Cuánto producto", 61.0]],
 antes:{q:"¿cuál se acaba primero: 6 H₂ o 5 O₂?",o:["El oxígeno, porque hay menos.", "El hidrógeno, aunque hay más.", "Los dos al tiempo.", "No lo sé todavía."]},
 chk:[
  {q:"N₂ + 3 H₂ → 2 NH₃. Hay 4 mol de N₂ y 6 mol de H₂. ¿Cuál es el limitante?",o:[
   ["El H₂, porque 6 ÷ 3 es menor que 4 ÷ 1.", "Correcto: el menor resultado señala el limitante."],
   ["El N₂, porque 4 mol es menor que 6 mol.", "No: no basta mirar cuál es menor: 4 mol de N₂ necesitarían 12 mol de H₂, y solo hay 6."],
   ["El H₂, porque tiene el coeficiente mayor.", "No: el coeficiente solo no decide: con 15 mol de H₂ se acabaría primero el N₂."],
   ["Ninguno: alcanzan los dos.", "No: sobran 2 mol de N₂."]]},
  {q:"Con 4 mol de N₂ y 6 mol de H₂, ¿cuántos moles de NH₃ se forman como máximo?",o:[
   ["4 mol.", "Correcto: 6 mol de H₂ × (2 mol de NH₃ ÷ 3 mol de H₂) = 4 mol."],
   ["8 mol.", "No: ese resultado sale de calcular con el N₂, que sobra."],
   ["10 mol.", "No: los moles de los reactivos no se suman para hallar el producto."],
   ["6 mol.", "No: con 3 mol de H₂ se forman 2 mol de NH₃, no 3."]]},
  {q:"Un grupo mantiene fijo el H₂ en 6 mol y aumenta el O₂: con 1, 2, 3, 4 y 5 mol de O₂ obtiene 2, 4, 6, 6 y 6 mol de agua (datos de ejemplo). ¿Por qué el agua deja de aumentar?",o:[
   ["Porque con 3 mol de O₂ o más se gasta todo el H₂.", "Correcto: agregar más O₂ ya no forma más agua: queda en exceso."],
   ["Porque el O₂ deja de reaccionar cuando hay mucho.", "No: reacciona lo que alcanza; lo que falta es H₂."],
   ["Porque el agua se devuelve a H₂ y O₂.", "No: los datos se explican sin eso: 6 mol de H₂ solo alcanzan para 6 mol de agua."],
   ["Porque se perdieron átomos en la reacción.", "No: los átomos se conservan; los de O₂ que no reaccionan siguen ahí."]]}],
 trans:[
  ["La pregunta", "Una caja con 6 moléculas de H₂ (blancas) y 5 de O₂ (rojas) que se mueven. En pantalla: 6 H₂ y 5 O₂ · ¿Cuál se acaba primero?", "Tenemos seis moléculas de hidrógeno y cinco de oxígeno. Si reaccionan, ¿cuál se acaba primero?"],
  ["La receta", "5 arepas y 6 tajadas de queso se agrupan de a 1 arepa con 2 tajadas; quedan 2 arepas solas. En pantalla: Receta: 1 arepa + 2 tajadas · Salen 3 · Sobran 2 arepas.", "Piensa en una receta: cada arepa lleva dos tajadas de queso. Con cinco arepas y seis tajadas salen solo tres. El queso se acabó y sobran dos arepas."],
  ["La ecuación", "La ecuación con sus moléculas debajo; los átomos se reacomodan. En pantalla: 2 H₂ + O₂ → 2 H₂O · 4 H y 2 O a cada lado.", "En química, la receta es la ecuación balanceada. Dos moléculas de hidrógeno reaccionan con una de oxígeno y forman dos de agua."],
  ["La reacción", "Vuelve la caja: 3 grupos de 2 H₂ + 1 O₂ se vuelven agua, uno por uno; quedan 2 O₂. En pantalla: 1, 2, 3 · H₂ se acabó: limitante · Sobran 2 O₂: en exceso.", "Ahora reaccionan. Un grupo. Dos. Tres. El hidrógeno se acabó: es el reactivo limitante. Sobran dos moléculas de oxígeno: es el reactivo en exceso."],
  ["¿Por qué no basta contar?", "Dos filas: 6 H₂ y 5 O₂; cada par de H₂ se une con un O₂ y sobran 2 O₂. En pantalla: Había más H₂ que O₂ · 6 H₂ necesitan solo 3 O₂ · No basta mirar cuál es menor.", "Había más hidrógeno que oxígeno, y aun así se acabó primero. Hay que comparar con lo que pide la ecuación."],
  ["Cómo se calcula", "Los pasos con 6 mol de H₂ y 5 mol de O₂. En pantalla: 1 ¿Hay gramos? Pásalos a moles · 2 Divide entre el coeficiente (número de adelante) · H₂: 6 ÷ 2 = 3 · O₂: 5 ÷ 1 = 5 · El menor resultado: limitante.", "Con moles es igual. Divide los moles de cada reactivo entre su coeficiente: hidrógeno, tres; oxígeno, cinco. El menor resultado señala el limitante."],
  ["Cuánto producto", "Del H₂ al agua con un factor de conversión. En pantalla: 6 mol H₂ × (2 mol H₂O ÷ 2 mol H₂) = 6 mol H₂O.", "El limitante decide cuánto producto se forma. Aquí la relación es dos a dos: seis moles de hidrógeno producen, como máximo, seis moles de agua."],
  ["Ahora tú", "Ecuación del amoníaco y las cantidades. En pantalla: N₂ + 3 H₂ → 2 NH₃ · Hay 4 mol de N₂ y 6 mol de H₂ · ¿Limitante?", "Ahora tú: para formar amoníaco hay cuatro moles de nitrógeno y seis de hidrógeno. ¿Cuál es el limitante?"]]},
'del-metal-a-la-sal':{tit:"¿Cómo se llega de un metal a una sal?",src:'assets/video/del-metal-a-la-sal.mp4',sub:'assets/video/del-metal-a-la-sal.vtt',img:'assets/video/del-metal-a-la-sal.webp',seg:80.5,
 saltos:[["Óxido básico", 10.4], ["Hidróxido", 19.5], ["Anhídrido", 27.3], ["Ácido", 39.0], ["Sal", 49.5], ["Mapa", 61.5]],
 antes:{q:"¿qué par podría formar carbonato de calcio?",o:["Calcio y oxígeno.", "Un hidróxido y un ácido.", "Un óxido y agua.", "No lo sé todavía."]},
 chk:[
  {q:"Además de agua, ¿qué producto forman NaOH y HNO₃?",o:[
   ["NaNO₃, nitrato de sodio.", "Correcto: quedan el catión del hidróxido (Na⁺) y el anión del ácido (NO₃⁻); el H⁺ y el OH⁻ forman agua."],
   ["NaNO₂, nitrito de sodio.", "No: el nitrito viene del ácido nitroso, HNO₂."],
   ["Na₃N, nitruro de sodio.", "No: el ácido nítrico aporta el ion nitrato completo, NO₃⁻, no nitrógeno solo."],
   ["Na₂O, óxido de sodio.", "No: el óxido es el paso anterior al hidróxido, no el producto de la neutralización."]]},
  {q:"Un óxido desconocido se disuelve en agua y la solución pone rojo el papel tornasol azul, como lo hacen los ácidos. ¿Qué se puede concluir?",o:[
   ["Es un óxido ácido: con agua formó un ácido.", "Correcto: los ácidos enrojecen el tornasol. Suele ser el óxido de un no metal."],
   ["Es un óxido básico: con agua formó un hidróxido.", "No: con un hidróxido, el tornasol azul no cambiaría."],
   ["Es un óxido básico: con agua formó un ácido.", "No: los óxidos básicos forman hidróxidos."],
   ["Es un óxido neutro: se disolvió sin reaccionar.", "No: si no hubiera reaccionado, el papel no habría cambiado de color."]]},
  {q:"Al soplar con un pitillo, sin aspirar, en agua de cal, Ca(OH)₂, esta se pone turbia. ¿Por qué?",o:[
   ["Porque el CO₂ del aliento forma CaCO₃ sólido.", "Correcto: CO₂ + Ca(OH)₂ → CaCO₃ + H₂O. Casi no se disuelve, y es la misma sal de la concha."],
   ["Porque el aliento enfría el agua.", "No: el enfriamiento no explica un sólido blanco nuevo."],
   ["Porque el CO₂ queda como burbujas muy pequeñas.", "No: las burbujas se van; la turbidez es un sólido."],
   ["Porque el O₂ del aliento forma CaO sólido.", "No: el O₂ no reacciona con el agua de cal."]]}],
 trans:[
  ["La pregunta", "Una concha y un mapa de reactividad en blanco. En pantalla: Carbonato de calcio, CaCO₃ · El molusco la forma con iones del agua · ¿Cómo formarla desde los elementos?", "Esta concha es casi toda carbonato de calcio, una sal. El molusco la fabrica con iones del agua. ¿Cómo la formaríamos desde los elementos?"],
  ["Óxido básico", "Calcio y O₂ forman el cristal de óxido; fichas de color Ca²⁺ y O²⁻. En pantalla: Metal + oxígeno → óxido básico · 2 Ca + O₂ → 2 CaO · óxido de calcio.", "Primer camino: el metal. El calcio se une con el oxígeno y forma un óxido básico: óxido de calcio, o cal viva."],
  ["Hidróxido", "Al CaO le llega agua; aparecen los OH⁻ rosados. En pantalla: Óxido básico + agua → hidróxido · CaO + H₂O → Ca(OH)₂ · hidróxido de calcio.", "Con agua, ese óxido forma un hidróxido: hidróxido de calcio. Lo reconoces por el grupo OH."],
  ["Óxido ácido o anhídrido", "Carbono y O₂ forman CO₂ (gris: es covalente). En pantalla: No metal + oxígeno → óxido ácido o anhídrido · C + O₂ → CO₂ · anhídrido carbónico · CO₂: covalente, sin iones.", "Segundo camino: el no metal. El carbono se une con el oxígeno y forma un óxido ácido, o anhídrido: el anhídrido carbónico, o dióxido de carbono."],
  ["Ácido oxácido", "El CO₂ con agua; fichas H⁺ ámbar y CO₃²⁻ verde. En pantalla: Anhídrido + agua → ácido oxácido · CO₂ + H₂O → H₂CO₃ · ácido carbónico.", "Con agua forma un ácido oxácido: el ácido carbónico, el de las gaseosas. En verde, su oxoanión: un ion negativo con oxígeno."],
  ["La sal", "Los dos caminos se encuentran: H⁺ y OH⁻ forman agua; Ca²⁺ y CO₃²⁻ quedan juntos. En pantalla: Hidróxido + ácido → sal + agua · Ca(OH)₂ + H₂CO₃ → CaCO₃ + 2 H₂O.", "Los dos caminos se encuentran. Los hidrógenos del ácido y los grupos OH forman agua. Quedan juntos el catión del hidróxido y el anión del ácido: la sal."],
  ["El mapa completo", "Mapa completo con las dos rutas y los colores. En pantalla: Metal → óxido básico → hidróxido · No metal → anhídrido → ácido · juntos → sal · Algunos óxidos no reaccionan con el agua.", "Mira el mapa completo. Metal, óxido básico, hidróxido. No metal, anhídrido, ácido. Y juntos, una sal y agua."],
  ["Ahora tú", "Fichas de NaOH y HNO₃. En pantalla: NaOH + HNO₃ → ¿? + H₂O.", "Ahora tú: ¿qué sal forman el hidróxido de sodio y el ácido nítrico?"]]},
'tamano-de-los-atomos':{tit:"¿Por qué unos átomos son más grandes que otros?",src:'assets/video/tamano-de-los-atomos.mp4',sub:'assets/video/tamano-de-los-atomos.vtt',img:'assets/video/tamano-de-los-atomos.webp',seg:78.8,
 saltos:[["Por el grupo", 6.6], ["Por el periodo", 27.8], ["Los datos", 47.5], ["La regla", 58.9]],
 antes:{q:"¿cuál átomo es más grande: Na (11 electrones) o Cl (17 electrones)?",o:["El Cl, porque tiene más electrones.", "El Na, aunque tiene menos.", "Iguales: están en el mismo periodo.", "No lo sé todavía."]},
 chk:[
  {q:"¿Cuál es el orden de menor a mayor radio?",o:[
   ["S, Mg, Ca.", "Correcto: S y Mg tienen 3 niveles y el S tiene más protones; el Ca tiene 4 niveles."],
   ["Mg, S, Ca.", "No: en el periodo 3 el radio disminuye hacia la derecha: el S es menor que el Mg."],
   ["Ca, Mg, S.", "No: ese es el orden de mayor a menor."],
   ["Mg, Ca, S.", "No: el Ca tiene un nivel más: es el mayor de los tres."]]},
  {q:"¿Por qué el átomo se encoge del Na al Cl?",o:[
   ["Porque aumenta la carga del núcleo y no el número de niveles.", "Correcto: los electrones externos sienten más atracción."],
   ["Porque los electrones nuevos entran a un nivel más interno.", "No: entran al mismo nivel, el tercero."],
   ["Porque pierde un nivel de energía.", "No: todos los del periodo 3 tienen 3 niveles."],
   ["Porque los neutrones atraen a los electrones.", "No: los neutrones no tienen carga; atraen los protones."]]},
  {q:"Radios de cuatro elementos del grupo 2: Be 112 pm, Mg 145 pm, Ca 194 pm, Sr 219 pm (radios calculados, Clementi et al., 1967). ¿Qué valor es más razonable para el Ba, que sigue hacia abajo?",o:[
   ["253 pm.", "Correcto: tiene un nivel más que el Sr, así que su radio debe ser mayor."],
   ["205 pm.", "No: quedaría entre el Ca y el Sr, pero el Ba está debajo de los dos."],
   ["195 pm.", "No: es casi el mismo del Ca; el Ba tiene dos niveles más."],
   ["219 pm.", "No: es el del Sr; el Ba tiene un nivel más."]]}],
 trans:[
  ["La pregunta", "Na (11 e⁻) y Cl (17 e⁻) como dos siluetas iguales con signo de pregunta. En pantalla: Na: 11 electrones · Cl: 17 electrones · ¿Cuál es más grande?", "El sodio tiene once electrones y el cloro, diecisiete. ¿Cuál átomo es más grande?"],
  ["Bajar por un grupo", "Li, Na, K con sus niveles; crecen. En pantalla: Grupo 1 · Li: 2 niveles · Na: 3 · K: 4 · Más niveles, más grande.", "Primero, bajemos por un grupo. Litio, sodio, potasio: cada uno tiene un nivel de energía más. Los electrones externos quedan más lejos, y el átomo es más grande."],
  ["Los electrones que tapan", "En el K, los electrones internos tapan la atracción. En pantalla: Apantallamiento: 18 electrones internos tapan parte de la atracción del núcleo.", "El potasio tiene más protones, pero los electrones internos tapan parte de su atracción. Eso se llama apantallamiento."],
  ["Avanzar por un periodo", "Fila Na a Cl con el mismo número de niveles y un protón más cada vez. En pantalla: Periodo 3 · Todos tienen 3 niveles · 11 a 17 protones.", "Ahora avancemos por un periodo, del sodio al cloro. Todos tienen tres niveles. Pero cada elemento tiene un protón más en el núcleo."],
  ["El átomo se encoge", "Las flechas de atracción crecen y la nube se encoge. En pantalla: Más protones, mismo nivel · Mayor atracción neta (carga nuclear efectiva) · El átomo se encoge.", "Los electrones nuevos entran al mismo nivel y casi no se tapan entre sí. El núcleo los atrae con más fuerza, y el átomo se encoge."],
  ["Los datos", "Átomos a escala con sus radios en pm. En pantalla: Na 190 pm · Mg 145 · Al 118 · Si 111 · P 98 · S 88 · Cl 79 (radios calculados, Clementi et al., 1967) · 1 pm = 10⁻¹² m.", "Los datos lo muestran: el sodio tiene un radio de ciento noventa picómetros; el cloro, de setenta y nueve. Con más electrones, el cloro es más pequeño."],
  ["La regla en la tabla", "Tabla periódica con dos flechas. En pantalla: El radio aumenta hacia abajo y hacia la izquierda.", "En resumen: el radio aumenta hacia abajo y hacia la izquierda de la tabla. Es una tendencia, con algunas excepciones."],
  ["Ahora tú", "Mg, Ca y S en su lugar de la tabla. En pantalla: Mg · Ca · S · ¿Del más pequeño al más grande?", "Ahora tú: ordena del más pequeño al más grande el magnesio, el calcio y el azufre."]]},
'que-tan-grande-es-un-mol':{tit:"¿Cómo se cuentan las moléculas de un vaso de agua?",src:'assets/video/que-tan-grande-es-un-mol.mp4',sub:'assets/video/que-tan-grande-es-un-mol.vtt',img:'assets/video/que-tan-grande-es-un-mol.webp',seg:78.2,
 saltos:[["La docena", 5.9], ["El mol", 15.7], ["Masa molar", 39.7], ["El puente", 48.2]],
 antes:{q:"¿qué tienen igual 1 mol de carbono y 1 mol de hierro?",o:["La masa.", "El número de átomos.", "El volumen.", "No lo sé todavía."]},
 chk:[
  {q:"La masa molar del CO₂ es 44 g/mol. ¿Cuántos moles hay en 22 g?",o:[
   ["0,5 mol.", "Correcto: 22 g ÷ 44 g/mol = 0,5 mol."],
   ["2 mol.", "No: es la división al revés: 44 ÷ 22."],
   ["22 mol.", "No: los gramos y los moles no son lo mismo."],
   ["968 mol.", "No: se multiplicó; para pasar de gramos a moles se divide."]]},
  {q:"Hay 10 g de carbono (12 g/mol) y 10 g de hierro (56 g/mol). ¿Dónde hay más átomos?",o:[
   ["En los 10 g de carbono.", "Correcto: 10 ÷ 12 ≈ 0,83 mol; 10 ÷ 56 ≈ 0,18 mol. Cada átomo de carbono tiene menos masa, y caben más en 10 g."],
   ["En los 10 g de hierro.", "No: cada átomo de hierro tiene más masa, así que en 10 g hay menos."],
   ["Hay la misma cantidad.", "No: eso ocurre con moles iguales, no con gramos iguales."],
   ["No se puede saber sin contarlos.", "No: la masa molar permite calcularlo."]]},
  {q:"En 12 g de carbono, 18 g de agua y 56 g de hierro hay, en cada caso, 6,022 × 10²³ partículas. ¿Qué se concluye?",o:[
   ["Un mol tiene igual número de partículas, pero distinta masa.", "Correcto: como la docena de huevos y la de naranjas."],
   ["Un mol tiene la misma masa en todas las sustancias.", "No: las masas son 12, 18 y 56 g."],
   ["A mayor masa de un mol, mayor número de partículas.", "No: el número es igual en los tres casos."],
   ["Las partículas de las tres sustancias tienen igual masa.", "No: igual número y distinta masa total: cada partícula tiene masa distinta."]]}],
 trans:[
  ["La pregunta", "Balanza en cero con el vaso vacío; al servir el agua marca 18 g. En pantalla: 18 g de agua · ¿Cuántas moléculas hay?", "En este poco de agua hay dieciocho gramos. ¿Cuántas moléculas crees que tiene?"],
  ["La docena", "Una docena de huevos y una docena de naranjas. En pantalla: 1 docena = 12 · Igual cantidad, distinta masa.", "Para contar huevos usamos la docena: doce. Una docena de huevos y una de naranjas tienen la misma cantidad, pero no la misma masa."],
  ["El mol", "Aparecen cada vez más átomos de carbono; después, el número. En pantalla: 1 mol = 6,022 × 10²³ partículas · 602 200 000 000 000 000 000 000.", "Los átomos son tan pequeños que se cuentan en grupos gigantescos: moles. Un mol son seis coma cero veintidós por diez a la veintitrés partículas: el número de Avogadro."],
  ["Un mol de cada sustancia", "Dos balanzas: 1 mol de C y 1 mol de Fe. En pantalla: C: 12,01 g · Fe: 55,85 g · Mismo número de átomos.", "Un mol de carbono tiene cerca de doce gramos; uno de hierro, casi cincuenta y seis. Igual número de átomos, pero cada uno de hierro tiene más masa."],
  ["La masa molar del agua", "La molécula de agua se arma y se suman masas. En pantalla: H₂O: 2 × 1,008 + 15,999 = 18,015 g/mol.", "Esa masa de un mol es la masa molar. En el agua, suma dos hidrógenos y un oxígeno: dieciocho gramos por mol."],
  ["El puente entre gramos y partículas", "Puente entre gramos, moles y partículas. En pantalla: gramos ÷ masa molar = moles · moles × 6,022 × 10²³ = partículas.", "La masa molar es el puente. Gramos entre masa molar dan moles. Moles por el número de Avogadro dan partículas."],
  ["De vuelta al vaso", "Vuelve el vaso con 18 g. En pantalla: 18 g ÷ 18 g/mol = 1 mol · 6,022 × 10²³ moléculas.", "Volvamos al vaso: dieciocho gramos de agua son un mol. ¡Más de seiscientos mil trillones de moléculas!"],
  ["Ahora tú", "Bloque de hielo seco de 22 g. En pantalla: Masa molar: 44 g/mol · 22,0 g · ¿Cuántos moles hay en 22 g?", "Ahora tú: la masa molar del dióxido de carbono es cuarenta y cuatro gramos por mol. ¿Cuántos moles hay en veintidós gramos?"]]},
'electrones-que-cambian-de-lugar':{tit:"¿De dónde sale el cobre que cubre el clavo?",src:'assets/video/electrones-que-cambian-de-lugar.mp4',sub:'assets/video/electrones-que-cambian-de-lugar.vtt',img:'assets/video/electrones-que-cambian-de-lugar.webp',seg:77.1,
 saltos:[["Por dentro", 9.6], ["Oxidación", 18.7], ["Reducción", 27.5], ["Agentes", 45.4]],
 antes:{q:"¿de dónde sale el cobre que cubre el clavo?",o:["El hierro se transforma en cobre.", "De los iones cobre que había en la solución.", "Del aire.", "No lo sé todavía."]},
 chk:[
  {q:"En Zn + Cu²⁺ → Zn²⁺ + Cu, ¿qué ocurre?",o:[
   ["El Zn se oxida y el Cu²⁺ se reduce.", "Correcto: el Zn pierde 2 electrones y el Cu²⁺ los gana."],
   ["El Zn se reduce y el Cu²⁺ se oxida.", "No: el Zn pasa de 0 a +2: perdió electrones."],
   ["Los dos se oxidan.", "No: los electrones que uno pierde, el otro los gana: si uno se oxida, el otro se reduce."],
   ["Ninguno: no hay oxígeno.", "No: oxidarse es perder electrones; no siempre participa el oxígeno."]]},
  {q:"¿Por qué se aclara el color azul de la solución?",o:[
   ["Porque parte del Cu²⁺ pasó a ser Cu sólido.", "Correcto: el Cu²⁺ da el color azul."],
   ["Porque el Fe²⁺ destruyó el color azul.", "No: el Fe²⁺ es un producto; el azul baja porque baja el Cu²⁺."],
   ["Porque el sulfato desaparece.", "No: el SO₄²⁻ sigue en la solución: es un ion espectador."],
   ["Porque el Cu²⁺ perdió más electrones.", "No: los ganó: pasó de +2 a 0."]]},
  {q:"Un clavo tenía una masa de 10,00 g antes y de 10,08 g después, seco y con el cobre pegado. En la solución aparecieron iones Fe²⁺. Masas molares: Fe, 55,85 g/mol; Cu, 63,55 g/mol (datos de ejemplo). ¿Qué explica el aumento?",o:[
   ["Salió Fe y se depositó Cu, de mayor masa.", "Correcto: por cada mol que se cambia, el clavo gana 7,70 g."],
   ["Los electrones ganados pesan 0,08 g.", "No: la masa de los electrones es despreciable, y además solo pasaron del hierro al cobre."],
   ["Se depositó Cu sin que saliera Fe del clavo.", "No: hay Fe²⁺ en la solución: sí salió hierro."],
   ["El clavo se llenó de oxígeno.", "No: los datos se explican por el cobre depositado; en esta reacción no participa el O₂."]]}],
 trans:[
  ["La pregunta", "Un clavo de hierro en solución azul; se cubre de cobre. En pantalla: Clavo de hierro en CuSO₄ · ¿De dónde sale el cobre?", "Metemos un clavo de hierro en una solución azul de sulfato de cobre. Al rato, el clavo se cubre de cobre. ¿Qué pasó?"],
  ["El clavo y la solución por dentro", "Vista ampliada: átomos de Fe del clavo, iones Cu²⁺ y SO₄²⁻ de la solución. En pantalla: Fe: átomos neutros · Cu²⁺: le faltan 2 electrones.", "Mira de cerca. El clavo tiene átomos de hierro. En la solución hay iones Cu²⁺: les faltan dos electrones."],
  ["Oxidación", "Un Fe suelta 2 e⁻ y sale como Fe²⁺. En pantalla: Oxidación: pierde electrones · Fe → Fe²⁺ + 2 e⁻ · Estado de oxidación: 0 → +2.", "El hierro pierde dos electrones: su estado de oxidación pasa de cero a +2. Perder electrones es oxidarse."],
  ["Reducción", "Los 2 e⁻ pasan por el metal a un Cu²⁺, que se deposita. En pantalla: Reducción: gana electrones · Cu²⁺ + 2 e⁻ → Cu · +2 → 0.", "Un ion cobre recibe esos dos electrones y se vuelve cobre metálico sobre el clavo. Ganar electrones es reducirse."],
  ["La reacción completa", "Se repite varias veces; el azul se aclara; conteo de carga. En pantalla: Fe + Cu²⁺ → Fe²⁺ + Cu · Carga: +2 a cada lado · El azul se aclara.", "Siempre ocurren juntas: los electrones que uno pierde, el otro los gana. Como quedan menos iones cobre, el azul se aclara."],
  ["Agente reductor y agente oxidante", "Dos fichas. En pantalla: Fe: se oxida, es el agente reductor · Cu²⁺: se reduce, es el agente oxidante.", "El hierro entrega electrones y así reduce al cobre: es el agente reductor. El ion cobre los recibe y así oxida al hierro: es el agente oxidante."],
  ["Lo que no cambia", "El SO₄²⁻ sigue igual en la solución. En pantalla: SO₄²⁻: ion espectador · No participó el O₂ del aire.", "El sulfato no cambia: es un ion espectador. Y aquí no intervino el oxígeno del aire: oxidarse no siempre lo necesita."],
  ["Ahora tú", "Lámina de zinc en solución de Cu²⁺. En pantalla: Zn + Cu²⁺ → Zn²⁺ + Cu · ¿Quién se oxida?", "Ahora tú: si cambiamos el clavo por una lámina de zinc, ¿quién se oxida y quién se reduce?"]]}
};

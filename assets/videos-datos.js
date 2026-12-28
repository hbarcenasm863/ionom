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
  {q:"Un grupo mantiene fijo el H₂ en 6 mol y aumenta el O₂: con 1, 2, 3, 4 y 5 mol de O₂ obtiene 2, 4, 6, 6 y 6 mol de agua. ¿Por qué el agua deja de aumentar?",o:[
   ["Porque con 3 mol de O₂ o más se gasta todo el H₂.", "Correcto: agregar más O₂ ya no forma más agua: queda en exceso."],
   ["Porque el O₂ deja de reaccionar cuando hay mucho.", "No: reacciona lo que alcanza; lo que falta es H₂."],
   ["Porque el agua se devuelve a H₂ y O₂.", "No: los datos se explican sin eso: 6 mol de H₂ solo alcanzan para 6 mol de agua."],
   ["Porque se perdieron átomos en la reacción.", "No: los átomos se conservan; los de O₂ que no reaccionan siguen ahí."]]}],
 trans:[
  ["La pregunta", "Una caja con 6 moléculas de H₂ (blancas) y 5 de O₂ (rojas) que se mueven. En pantalla: 6 H₂ y 5 O₂ · ¿Cuál se acaba primero?", "Tenemos seis moléculas de hidrógeno y cinco de oxígeno. Si reaccionan, ¿cuál se acaba primero?"],
  ["La receta", "5 arepas y 6 tajadas de queso se agrupan de a 1 arepa con 2 tajadas; quedan 2 arepas solas. En pantalla: Receta: 1 arepa + 2 tajadas · Salen 3 · Sobran 2 arepas.", "Piensa en una receta: cada arepa lleva dos tajadas de queso. Con cinco arepas y seis tajadas salen solo tres. El queso se acabó y sobran dos arepas."],
  ["La ecuación", "La ecuación con sus moléculas debajo; los átomos se reacomodan. En pantalla: 2 H₂ + O₂ → 2 H₂O · Los átomos se reorganizan.", "En química, la receta es la ecuación balanceada. Dos moléculas de hidrógeno reaccionan con una de oxígeno y forman dos de agua."],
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
  {q:"Un óxido desconocido se disuelve en agua y la solución pone rojo el papel tornasol azul. ¿Qué se puede concluir?",o:[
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
  ["La pregunta", "Una concha y un mapa de reactividad en blanco. En pantalla: ¿Cómo se forma el carbonato de calcio? · Ruta de laboratorio: el molusco la forma con iones del agua.", "Esta concha es casi toda carbonato de calcio, una sal. El molusco la fabrica con iones del agua. ¿Cómo la formaríamos desde los elementos?"],
  ["Óxido básico", "Calcio y O₂ forman el cristal de óxido; fichas de color Ca²⁺ y O²⁻. En pantalla: Metal + oxígeno → óxido básico · 2 Ca + O₂ → 2 CaO · óxido de calcio.", "Primer camino: el metal. El calcio se une con el oxígeno y forma un óxido básico: óxido de calcio, o cal viva."],
  ["Hidróxido", "Al CaO le llega agua; aparecen los OH⁻ rosados. En pantalla: Óxido básico + agua → hidróxido · CaO + H₂O → Ca(OH)₂ · hidróxido de calcio.", "Con agua, ese óxido forma un hidróxido: hidróxido de calcio. Lo reconoces por el grupo OH."],
  ["Óxido ácido o anhídrido", "Carbono y O₂ forman CO₂ (gris: es covalente). En pantalla: No metal + oxígeno → óxido ácido o anhídrido · C + O₂ → CO₂ · anhídrido carbónico · Así son la mayoría de los óxidos de no metales.", "Segundo camino: el no metal. El carbono se une con el oxígeno y forma un óxido ácido, o anhídrido: el anhídrido carbónico, o dióxido de carbono."],
  ["Ácido oxácido", "El CO₂ con agua; fichas H⁺ ámbar y CO₃²⁻ verde. En pantalla: Anhídrido + agua → ácido oxácido · CO₂ + H₂O → H₂CO₃ · ácido carbónico.", "Con agua forma un ácido oxácido: el ácido carbónico, el de las gaseosas. En verde, su oxoanión: un ion negativo con oxígeno."],
  ["La sal", "Los dos caminos se encuentran: H⁺ y OH⁻ forman agua; Ca²⁺ y CO₃²⁻ quedan juntos. En pantalla: Hidróxido + ácido → sal + agua · Ca(OH)₂ + H₂CO₃ → CaCO₃ + 2 H₂O.", "Los dos caminos se encuentran. Los hidrógenos del ácido y los grupos OH forman agua. Quedan juntos el catión del hidróxido y el anión del ácido: la sal."],
  ["El mapa completo", "Mapa completo con las dos rutas y los colores. En pantalla: Metal → óxido básico → hidróxido · No metal → anhídrido → ácido · juntos → sal · Algunos óxidos no reaccionan con el agua.", "Mira el mapa completo. Metal, óxido básico, hidróxido. No metal, anhídrido, ácido. Y juntos, una sal y agua."],
  ["Ahora tú", "Fichas de NaOH y HNO₃. En pantalla: NaOH + HNO₃ → ¿? + H₂O.", "Ahora tú: ¿qué sal forman el hidróxido de sodio y el ácido nítrico?"]]}
};

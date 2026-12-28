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
  ['Los vasos','Dos vasos iguales: en uno hay iones de sal y en el otro, moléculas de azúcar. Llega un tercer vaso, de alcohol, con un signo de pregunta.','Dos vasos iguales a la vista, pero distintos por dentro. El alcohol también se disuelve como moléculas enteras. ¿Su solución conducirá la electricidad?']]}
};

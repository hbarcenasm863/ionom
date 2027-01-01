# Cambios de la semana — IonNom

Resumen de todo lo trabajado entre el **14 y el 21 de septiembre de 2026**, agrupado por día. Pensado para que el docente pueda ver de un vistazo qué cambió y por qué, sin tener que leer el historial de Git.

---

## 1 de enero de 2027 (89) — Ocho videos nuevos

**Contexto.** El docente preguntó qué videos faltaban en los tres sitios y pidió hacerlos todos (18). Estos son los ocho de IonNom. Los revisó antes de publicarlos.

**Videos.**
- `funciones.html`, Hidruros: «¿Cómo se nombra un hidruro?».
- `reacciones.html`: «¿Qué tipo de reacción es?».
- `soluciones.html`: «¿Cuánta sal hay en el suero?» (% m/v, molaridad, preparar y diluir).
- `estequiometria.html`: «¿Cuántos gramos de producto se forman?» (ruta de gramos a gramos, con el amoniaco).
- `velocidad.html`: «¿Hacia dónde se desplaza un equilibrio?» (principio de Le Châtelier).
- `termoquimica.html`: «¿Por qué una reacción calienta y otra enfría?».
- `materia.html`: «¿Cómo se limpia el agua de un río?» (separar mezclas).
- `enlace.html`: «¿Por qué el agua es angular y el CO₂ es recto?».
- `reacciones.html`, `termoquimica.html` y `materia.html` cargan ahora `videos.js` y `videos-datos.js`. `sw.js` pasa a `ionom-v160`.

**Cómo son.** Duran entre 92 y 104 segundos y llevan pregunta previa, saltos por parte, tres chequeos con la explicación de cada error, subtítulos y transcripción. Una idea por escena y lo que no actúa, atenuado. La voz fue generada con inteligencia artificial (Supertonic, voz masculina elegida por el docente).

**Auditoría.** Participaron nueve agentes expertos en los 18 videos de los tres sitios: cinco revisaron los guiones antes de grabar y cuatro los videos terminados, cuadro a cuadro. Resolvieron a ciegas todos los chequeos y las preguntas finales: las claves son correctas y únicas. En los de IonNom se corrigió, entre otras cosas:
- Le Châtelier: un recuadro dejaba ver la respuesta de la pregunta final; no se mostraba qué pasa al enfriar; el tubo cerrado ya no se calienta a la llama sino en agua caliente.
- Separar mezclas: se aclara que «transparente» no significa potable, y el vapor ya no se sale del equipo de destilación.
- Concentración: «misma cantidad de azúcar» en lugar de «mismo azúcar».
- Calor de reacción: la pregunta final ahora pide decir de dónde salió la energía.

**Currículo.** Hidruros, tipos de reacción y ruta estequiométrica, DBA 10.3; concentración, DBA 9.3; separar mezclas, DBA 6.2 y 6.3 (repaso en 10.°). Le Châtelier, calor de reacción y forma de las moléculas van con el estándar de 10.° y 11.°, sin DBA propio.

**Voz.** Desde aquí no se puede oír el audio: un programa lo transcribe y se compara con el guion. El docente da el visto bueno a la pronunciación. Las versiones verticales para TikTok, con código QR al final, no van en el sitio: están en el Drive del docente.

## 31 de diciembre (88) — Cuatro videos de nomenclatura: óxidos, hidróxidos, ácidos y sales

**Contexto.** El docente pidió cuatro videos que expliquen la nomenclatura inorgánica por grupo, «desde el estado de oxidación hasta las reglas de cada forma de nomenclatura, de acuerdo con lo que tiene IonNom en sus páginas de explicación».

**Cambios en `funciones.html`.**
- «¿Cómo se nombra un óxido?»: en Óxidos básicos y en Anhídridos.
- «¿Cómo se nombra un hidróxido?»: en Bases.
- «¿Cómo se nombra un ácido?»: en Ácidos hídricos y en Ácidos oxácidos.
- «¿Cómo se nombra una sal?»: en Sales binarias, oxigenadas y ácidas.
- **El estado de oxidación va siempre encima de su átomo** y se calcula en pasos cortos sobre la misma fórmula, sin ecuación con x: se escribe el valor conocido, se multiplica por el subíndice, se completa a cero y se reparte entre los átomos. Lo pidió el docente al revisar la primera versión. En la tradicional y en la Stock el número sigue encima del metal (o del no metal, en los oxácidos). La carga de un grupo (OH, sulfato, nitrato) va encima de un corchete que abarca todo el grupo.
- Luego vienen la tradicional, la Stock y la sistemática. En los oxácidos se usan los nombres tradicionales, como en la página.
- Fórmulas y nombres llevan los colores del MDEC. Los anhídridos van en gris porque son covalentes.
- Cada video lleva pregunta previa, saltos por parte, tres chequeos, subtítulos y transcripción.
- El video se pausa al cambiar de sección, y las flechas del teclado ya no cambian de sección cuando se está en un video o en una casilla de texto.

**Auditoría.** Dos agentes expertos revisaron los guiones antes de grabar (química inorgánica; Icfes, currículo del MEN y didáctica). Resolvieron a ciegas los 12 chequeos: todas las claves son correctas y únicas. Sus ajustes: «suele ser un óxido básico», porque hay óxidos de metales anfóteros o ácidos; el nombre del anhídrido sale del ácido; -oso e -ico solo sirven cuando el metal tiene dos estados; se muestra el ion sulfuro antes de preguntarlo; y ninguna clave se delata por su forma. Otro agente revisó los cuatro videos cuadro a cuadro: ninguna fórmula, carga ni nombre errado, pero en el de ácidos «per-…-ico, perclórico» no alcanzaba a aparecer y varias notas duraban muy poco. Se corrigió: cada terminación y nombre sale cuando la voz los dice, y las escenas con más texto duran de 1 a 3 segundos más. Un cuarto agente revisó la versión corregida y confirmó los arreglos; solo dejó observaciones leves de espacio y de tiempo.

**Currículo.** DBA 10.3. El método MDEC no se enlaza a ningún DBA.

**Voz.** Un programa transcribe cada frase y la compara con el guion. Se repitieron las que sonaban mal (herrumbre, anhídrido, dihidróxido, dihierro).

**Segunda versión (pedido del docente).** Se regrabó la voz de seis escenas y se rehízo el dibujo del cálculo y de los nombres. Un agente experto en química y didáctica la revisó cuadro a cuadro: el número está sobre su átomo en todas las escenas y no hay errores de sumas, nombres ni colores. Solo pidió acomodar un rótulo en la primera escena de óxidos.

**Correcciones en las páginas y en el banco (autorizadas por el docente).** Otro agente recorrió el sitio buscando errores de nomenclatura; el agente del párrafo anterior verificó los cambios. En total, la entrega tuvo seis agentes. Lo corregido:
- `teoria.html`: Al, Sn y Pb son del bloque p, no metales de transición; Zn y Ag son excepciones de valencia fija; un óxido básico se define por reaccionar con ácidos (solo los de metales muy activos dan base con el agua); definición de estado de oxidación válida también en compuestos covalentes; H₂PO₄⁻ es fosfato diácido.
- `funciones.html`: Al₂O₃ es anfótero; la sistemática del Na₂SO₄ es sulfato de disodio y la del H₂S gaseoso, sulfuro de dihidrógeno; el OH⁻ es un ion de carga −1; la voz ya no dice que el óxido de hierro forma el hidróxido con agua; razones de por qué coinciden algunos nombres.
- `guia.html` (y su PDF de nomenclatura): tetraoxosulfato de dihidrógeno, sin número romano; Cr₂O₃ anfótero; EO −1 del oxígeno en peróxidos; hidrogenofosfato de disodio en la sistemática.
- `nomenClash.html`: la Stock de las sales ácidas es «hidrogenosulfato de…» (se sigue aceptando «bisulfato de…»); los sulfatos sistemáticos ya no llevan número romano; «estróncico» en lugar de «estronciano».
- `generador.html`: la Stock muestra primero el número romano entre paréntesis.
- Banco (`datos/saber/` y `banco.js`): cuatro preguntas tenían como «incorrecto» un nombre que también es válido (óxido sulfuroso, óxido sulfúrico, bromuro alumínico, cloruro argéntico) y se cambió esa opción; fosfito es HPO₃²⁻ e hipofosfito H₂PO₂⁻; el mercurio (I) es Hg₂²⁺, así que la pregunta del «HgOH» pasó a Ni(OH)₂; óxido titanoso es Ti₂O₃.

**Decidido por el docente (31-12-2026).** El nombre sistemático de Fe₂(SO₄)₃ es «trisulfato de dihierro» en todo el sitio. Para que no se contradiga, las demás sales oxigenadas siguen la misma forma en `guia.html` (y su PDF), `nomenClash.html`, `generador.html` y la tabla del manganeso de `teoria.html` (dinitrato de calcio, difosfato de tricalcio). El juego sigue aceptando los nombres con «oxo». Las sales ácidas conservan bis- y tris-. Los ácidos no cambian. Un séptimo agente comprobó los 87 nombres contra sus subíndices: todos correctos; pidió completar el hipoclorito de potasio y rotular la forma «con oxo» en nomenClash, y se hizo.

**Por decidir.** Conviven heptóxido y heptaóxido, y estañoso y estannoso.

**Pasos manuales.** Ninguno. `sw.js` pasa a `ionom-v159`. **Publicación.** Aprobada por el docente y publicada en `main` el 31-12-2026.

## 31 de diciembre (87) — Auditoría completa y simulaciones por pasos

**Contexto.** El docente pidió una auditoría química, didáctica y de redacción de los tres sitios, teniendo siempre en cuenta el MDEC y los principios de Mayer, y rediseñar las animaciones que hiciera falta para que se entendieran mejor, al estilo de los videos.

**Simulaciones rehechas por pasos** (`assets/sim10.js`, `assets/simx.js`): preparar soluciones, titulación, pila, vaso de pH, choques efectivos, síntesis de Haber con reactivo limitante, electrólisis y gases (seis leyes). Un cambio por cuadro, «Anterior» y «Siguiente», y nada avanza solo. Conservan sus controles y la exploración libre.

**Páginas.**
- Recuadro «Palabras clave» (`assets/claves.js`) en estequiometría, moles, balanceo, reacciones, configuración y tabla periódica.
- `atomo.html`: la lámina de oro muestra los tres casos y el modelo de Bohr va por pasos; en el átomo 3D, la explicación queda junto al dibujo.
- Los colores del MDEC ya no se usan para otras cosas. Se corrigieron química, nomenclatura, cálculos y redacción en páginas y juegos, y se regeneraron las guías en PDF.

**Auditoría.** Participaron cinco agentes: dos expertos en química inorgánica y fisicoquímica, uno en didáctica, MDEC y redacción (para los tres sitios), uno que rehízo las simulaciones y otro, que no las hizo, que las revisó cuadro por cuadro. Errores importantes que se corrigieron:
- Vaso de pH: el vinagre a medio neutralizar marcaba 7,0; ahora da cerca de 4,8.
- Gases y cilindro: la presión medida salía siempre corrida frente a la calculada. Una nota explica por qué oscila.
- Pila: el voltímetro estaba en serie. Ahora hay un bombillo en el circuito y el voltímetro se conecta en paralelo.
- Azul de bromotimol: a pH 7 se veía gris; ahora, verde. Choques: el producto aparecía antes de pasar la barrera de energía.
- Preparar soluciones: decía «todo disuelto» con sólido en el fondo. El reto ya no muestra la molaridad antes de revisar.

**Pruebas.** Todas las páginas abiertas a 390 y 1280 px, sin errores ni desbordes; `datos.js` y `revisar-sitio.js` en orden. No se probó en un teléfono real.

**Pendiente.** Dos preguntas Saber tienen la opción correcta bastante más larga que las demás. **Pasos manuales.** Ninguno. `sw.js` pasa a `ionom-v158`.

## 29 de diciembre (86) — Cinco videos nuevos y corrección de la voz de «pH»

**Contexto.** El docente avisó que en el video del pH la voz no decía bien «pH». Además se terminaron los otros cinco videos de IonNom de la lista que aprobó.

**Cambios.**
- `ph.html`: se grabó de nuevo la voz; ahora dice «pe hache». También cambió la frase de las veces («Cien veces hasta el tres. Mil veces hasta el dos»), que se entendía «hasta dos mil».
- `atomo.html`: «¿Cómo sabemos cómo es un átomo?». De Dalton al modelo cuántico, con la prueba que obligó a cada cambio.
- `configuracion.html`: «¿Dónde va cada electrón?». Aufbau, Pauli y Hund, con el oxígeno como ejemplo.
- `balanceo.html`: «¿Por qué se balancea una ecuación?». Contar átomos y cambiar coeficientes, nunca subíndices.
- `velocidad.html`: velocidad de reacción (choques, superficie, concentración, temperatura, catalizador) y equilibrio.
- `electroquimica.html`: la pila y la electrólisis lado a lado.
- Cada uno lleva pregunta previa, saltos por parte, tres chequeos, subtítulos y transcripción. `assets/videos-datos.js` y `sw.js` (`ionom-v156`).

**Auditoría.** Dos agentes expertos revisaron los guiones antes de grabar (ciencias naturales; Icfes, currículo del MEN y didáctica) y otros cuatro, en dos grupos, revisaron los videos cuadro por cuadro. Todas las claves de las preguntas son correctas. Se corrigió lo que señalaron:
- Átomo: se desvían las partículas alfa que pasan cerca del núcleo; el electrón de Bohr baja una sola vez; el dibujo de Bohr ya no va tachado, porque sirve para el hidrógeno.
- Balanceo: «Misma masa, si nada se escapa».
- Velocidad: las partículas ya no usan los colores del MDEC y se explica qué significa cada destello.
- Pila: el puente salino sale del todo antes de que se apague el bombillo.

**Currículo.** Configuración, balanceo y electroquímica, DBA 10.3 (pila y electrólisis como profundización). Modelos atómicos y velocidad de reacción no tienen DBA propio: responden a Estándares Básicos de 10.° y 11.°.

**Voz.** Desde aquí no se puede oír el audio: un programa lo transcribe y se compara con el guion. El docente da el visto bueno a la pronunciación.

**Pasos manuales.** Ninguno.

**Publicación.** El docente recibió las vistas previas y pidió subir todo a `main`, también los dos videos de la entrada anterior.

## 28 de diciembre (85) — Videos de los enlaces, el pH y las leyes de los gases

**Contexto.** El docente aprobó hacer los 18 videos que faltaban en los tres sitios. Estos son los tres primeros de IonNom.

**Cambios.**
- `enlace.html`: «¿Por qué se unen los átomos?» (85 s). La sal se rompe con un golpe y el cobre no: de ahí salen los tres enlaces.
- `ph.html`: «¿Qué mide el pH?» (82 s). Qué hace un ácido, por qué cada número es diez veces, y por qué «fuerte» no es «concentrado».
- `gases.html`: «Las leyes de los gases» (88 s). Boyle, Charles y Gay-Lussac con partículas, siempre en kelvin, y el paquete de papas que se infla en Bogotá.
- Cada uno lleva pregunta previa, saltos por parte, tres chequeos, subtítulos y transcripción. `assets/videos-datos.js` y `sw.js` (`ionom-v155`).

**Auditoría.** Dos agentes expertos revisaron los guiones antes de grabar (ciencias naturales; Icfes, currículo del MEN y didáctica) y otros tres revisaron los videos terminados cuadro por cuadro. Las claves de los chequeos son correctas y ningún error impedía publicar. Lo corregido:
- Enlaces: faltaban los dos pares libres del oxígeno; el sodio y el cloro llevan desde el comienzo los colores de catión y anión.
- pH: el ácido del vinagre que no entrega su H⁺ se dibuja aparte y con su nota; el cloro pasa a Cl⁻ apenas suelta el H⁺.
- Gases: los letreros de presión y volumen cambian solo cuando termina el cambio.

**Currículo.** Enlaces, DBA 8.2 (repaso en 10.°); pH, DBA 9.2 y 10.3; gases, DBA 8.3.

**Pasos manuales.** Ninguno. El programa que transcribe el audio había mostrado que «pH» se oía mal y se pasó por alto; el docente lo notó. Corregido en la entrada siguiente.


## 28 de diciembre (84) — Auditoría final y publicación de los videos

**Contexto.** El docente pidió que agentes expertos revisaran la información de los doce videos ya terminados y que, si estaba bien, se publicaran.

**Auditoría final.** Cinco agentes independientes sobre los videos terminados y los textos de sus páginas: datos y gráficas contra las fuentes, química general e inorgánica, química orgánica, biología, e Icfes con currículo del MEN. Ninguno encontró un error que impidiera publicar, y las 36 claves de los chequeos son correctas. Además, un programa de reconocimiento de voz transcribió el audio de los doce videos; el docente es quien da el visto bueno a la pronunciación.

**Datos comprobados.** Los 54 radios atómicos del video coinciden uno por uno con una tabla publicada; el número de Avogadro y las masas molares son correctos.

**Cambios.**
- Video del clavo y el cobre, producido de nuevo: los electrones se quedan en el metal hasta que llega el Cu²⁺ (antes parecían salir al agua), los iones Cu²⁺ y Fe²⁺ llevan el borde ámbar de catión y se avisa cuándo no se dibujan el agua ni el sulfato.
- `videos-datos.js`: respuestas correctas más cortas donde el largo las delataba, «datos de ejemplo» o fuente en los datos, y transcripciones iguales a lo que se ve.
- `moles.html`: **error corregido** en el ejemplo del café: a cada persona le tocan 1,2 × 10¹⁶ granos (decía 10¹⁵). Coma decimal en el número de Avogadro.
- `tabla.html`: cita completa de los radios (Clementi, Raimondi y Reinhardt, 1967).

**Pasos manuales.** Ninguno.


## 28 de diciembre (83) — Videos del tamaño de los átomos, el mol y la oxidación-reducción

**Contexto.** Tercera y cuarta tandas de los doce videos que aprobó el docente.

**Cambios.**
- `tabla.html`, «¿Por qué hay tendencias?»: «¿Por qué unos átomos son más grandes que otros?» (79 s): niveles de energía, apantallamiento y atracción del núcleo, con radios calculados (Clementi et al., 1967).
- `moles.html`: «¿Cómo se cuentan las moléculas de un vaso de agua?» (78 s): de la docena al mol, la masa molar y el paso de gramos a partículas.
- `balanceo-avanzado.html`: «¿De dónde sale el cobre que cubre el clavo?» (77 s): el hierro se oxida y el cobre se reduce, átomo por átomo.
- Cada video trae pregunta previa, saltos por parte, tres chequeos y transcripción. Voz sintética y subtítulos.
- `videos-datos.js`, `assets/video/` y `sw.js` (`ionom-v154`).

**Auditoría.** Seis agentes expertos. De los guiones, cuatro: biología, química, Icfes y currículo del MEN con didáctica; todas las claves coincidieron resolviendo a ciegas. De las animaciones, dos: la tabla se sombrea con los radios reales; los electrones pasan por el metal y no por el agua; el cobre queda pegado al clavo; se igualó el número de iones; y se muestran átomos cuando la voz dice átomos.

DBA 10.3 del MEN: el mol y redox; el de los átomos apoya el 10.3 (configuración electrónica) y repasa el 7.2 (tabla periódica).

**Pasos manuales.** Ninguno.


## 28 de diciembre (82) — Video «del metal a la sal»

**Contexto.** Segunda tanda de los doce videos que aprobó el docente (uno por sitio).

**Cambios.**
- `funciones.html`, «Mapa de reactividad»: video «¿Cómo se llega de un metal a una sal?» (80 s, voz sintética y subtítulos). Sigue los dos caminos, el del calcio y el del carbono, hasta el carbonato de calcio, con los cuatro colores del método MDEC. Trae pregunta previa, saltos, tres chequeos y transcripción.
- `videos-datos.js`, `assets/video/` y `sw.js` (`ionom-v153`).

**Auditoría.** Cinco agentes expertos. Del guion: biología, química, Icfes y currículo del MEN con didáctica; todas las claves coincidieron resolviendo a ciegas. Del video animado (un agente): sin errores en fórmulas ni ecuaciones; se corrigió el tamaño de los iones (O²⁻ es mayor que Ca²⁺), el mapa muestra 2 H₂O y los subtítulos escriben «OH».

DBA de 10.° del MEN: tipos de reacciones y formación de compuestos.

**Pasos manuales.** Ninguno.


## 28 de diciembre (81) — Video del reactivo limitante

**Contexto.** El docente aprobó hacer doce videos nuevos, en tandas de tres (uno por sitio). Este es el primero de IonNom.

**Cambios.**
- `estequiometria.html`, «Reactivo limitante»: video «¿Cuál reactivo se acaba primero?» (84 s, voz sintética y subtítulos). Va de una receta de arepas con queso a la reacción de 6 H₂ con 5 O₂ y al cálculo. Trae pregunta previa, saltos por parte, tres chequeos y transcripción.
- **Error corregido en la misma sección (ya estaba publicado el mismo día):** el paso 2 decía cuál es el limitante al revés. Ahora: si A necesita más moles de B de los que hay, el limitante es B.
- `videos-datos.js`, `assets/video/` y `sw.js` (`ionom-v152`).

**Auditoría.** Cinco agentes expertos. Del guion: biología, química, Icfes y currículo del MEN con didáctica; todas las claves coincidieron resolviendo a ciegas. Se fortalecieron distractores débiles y se emparejó el largo de las opciones. Del video terminado: sin errores científicos; se corrigió una molécula que quedaba encima de otra, se aclaró que cada dibujo del cálculo representa 1 mol y se dejaron del mismo tamaño las moléculas que sobran.

DBA de 10.° del MEN: relaciones cuantitativas en las reacciones.

**Pasos manuales.** Ninguno.


## 28 de diciembre (80) — Voz nueva en los videos de la disolución

**Contexto.** El docente comparó cinco muestras y escogió la voz masculina de Supertonic 3 (`M1`), que le sonó mejor.

**Cambios.**
- Los videos de la sal y del azúcar tienen la voz nueva. La imagen y la duración no cambian: cada frase empieza en el mismo momento; los subtítulos se ajustaron a la voz.
- `videos.js`: aviso «La voz de este video fue generada con inteligencia artificial» debajo de cada video. Lo exige la licencia de la voz (OpenRAIL-M), así que no debe quitarse.
- `sw.js`: `ionom-v151`.

**Pruebas.** Un programa de reconocimiento de voz transcribió la narración para revisar la pronunciación. Reproducción, subtítulos y chequeos en computador y celular simulado, sin errores.

**Pasos manuales.** Ninguno.


## 28 de diciembre (79) — Videos de la disolución: la sal y el azúcar

**Contexto.** El docente aprobó el video piloto de la sal (voz sintética con subtítulos) y pidió hacer el del azúcar para subir los dos.

**Cambios en `soluciones.html`.**
- Dos secciones nuevas: «🎬 Video: ¿a dónde se fue la sal?» (58 s), antes de la simulación de disolución, y «🎬 Video: ¿y el azúcar?» (53 s), después de ella, porque responde lo que el estudiante acaba de probar.
- Cada video trae una pregunta para predecir, subtítulos que se pueden quitar, dos chequeos que explican cada error y la transcripción con lo que se ve en cada escena. No arranca solo y solo se descarga al tocarlo (menos de 6 MB cada uno).
- Se quitaron dos pistas que daban la respuesta antes de tiempo: en la meta de la simulación («…y la de azúcar no») y en el botón «Azúcar (molecular)», que ahora dice «Azúcar».

**Otros archivos.**
- `assets/videos.js` (igual en ChromaNom) y `assets/videos-datos.js`: un video nuevo se agrega en los datos y se pone con `<div data-video="clave">`.
- Colores del MDEC en las dos simulaciones de la sal (`sim10.js` y `simx.js`, esta última en `enlace.html`): Na⁺ ámbar y Cl⁻ azul, como en los videos. Antes eran gris y verde, y morado y verde.
- `sw.js`: `ionom-v150`. Los videos necesitan internet; no se guardan en el celular.

**Auditoría.** Cuatro agentes expertos en dos rondas: química, didáctica y currículo revisaron el guion del azúcar, y otro de química revisó el video terminado. Correcciones principales: decir que los −OH están unidos a la molécula y no son el ion OH⁻; cerrar con el alcohol, porque la simulación ya responde lo del azúcar; y, en el video terminado, dos puentes de hidrógeno que parecían salir de átomos equivocados (ahora solo se dibujan los que se ven completos). El guion de la sal lo revisaron tres agentes.

**Pruebas.** Computador y celular simulado: reproducción, subtítulos, respuestas de los chequeos, sin errores ni desbordes. La voz se comprobó por duración y volumen, no de oído: conviene escucharla una vez completa.

**Pasos manuales.** Ninguno.


## 25 de diciembre (78) — El laboratorio reconoce al estudiante del Modo Estudiante

**Contexto.** El docente pidió revisar que el Modo Estudiante funcione con los laboratorios. **No funcionaba**: el juego y el laboratorio no se conocían entre sí. Un estudiante que entraba con su código en `juego.html` tenía que volver a escribir su nombre en el informe del laboratorio, y en el informe no quedaba ningún dato que permitiera saber de quién era.

**Cambios.**
- `juego.html` guarda al estudiante que entró con su código en `ionom_estudiante` (código, nombre, curso y hora), y lo borra al cambiar de estudiante o volver a Modo libre. Vale 12 horas, una jornada.
- `assets/lab3d.js` (el mismo archivo en los tres sitios) lo lee: el informe ya no pide el nombre, muestra el aviso «🏫 Modo Estudiante · nombre · curso · código» y la hoja impresa y el Word llevan el **código** en el encabezado. El botón «No soy yo» borra esa identidad, por si el celular es prestado, y devuelve las casillas de nombre y curso.

**Pruebas.** Con el código **110106** y el backend simulado, en los tres sitios: entrar en el juego → abrir el laboratorio → el informe ya trae nombre, curso y código, la hoja los imprime y «No soy yo» los quita. Además, las prácticas siguen llegando al final con 100 puntos.

**Lo que sigue faltando (decisión del docente).** El informe del laboratorio **no se registra solo** en la hoja de cálculo: se entrega impreso, en Word o compartido desde el celular. Para que quede registrado habría que agregar un endpoint al `ionom-analytics.gs` (y a los de los otros dos sitios) y volver a implementar la Web App a mano. Además, el **Modo Estudiante está oculto** este año en los tres sitios (en IonNom el selector de modo tiene `display:none`, en ChromaNom y BioNom `MODO_ESTUDIANTE_ACTIVO=false`) y BioNom todavía no tiene la URL de su Apps Script, así que hoy el estudiante solo ve el Modo libre. **El docente decidió (25-12-2026)** que en **enero de 2027**, al redesplegar, el botón «Enviar al docente» guardará el informe en una **carpeta de Google Drive**; queda pendiente acordar cómo se organiza la carpeta, el nombre de cada archivo y el formato.

**Pasos manuales.** Ninguno.


## 25 de diciembre (77) — Cuatro prácticas de laboratorio nuevas, el simulador se retira y los resultados los decide el estudiante

**Contexto.** El docente pidió tres cosas: un laboratorio inorgánico más parecido al de ChromaNom, que el sodio con agua sí hiciera su explosión con sonido y una auditoría química muy completa; quitar el simulador viejo ahora que existe el laboratorio virtual; y, en los dos sitios, que el celular pueda usarse en horizontal, que los nombres de los objetos se puedan quitar y que la tabla de datos no entregue sola las conclusiones.

**Prácticas nuevas (`assets/lab3d-practicas3.js`, 21 a 24).**
- **Metales alcalinos con agua**: litio, sodio, potasio y un metal X. El sodio y el potasio se funden en una bolita, corren por el agua, se encienden con su color de llama y **explotan**, con destello, bola de fuego, chispas, salpicaduras, humo, temblor de cámara y estruendo (`L.estalla` en `lab3d.js` y los sonidos de `lab3d-sonido.js`).
- **Desplazamiento de metales**: zinc, cobre, hierro y un metal X en CuSO₄, ZnSO₄ y AgNO₃; el estudiante ubica el metal X en la serie de actividad.
- **¿Qué anión hay?**: dos muestras incoloras y tres reactivos (HCl, BaCl₂, AgNO₃), como en un análisis de aguas.
- **Hidróxidos anfóteros**: Al(OH)₃, Mg(OH)₂ y el hidróxido X frente a un ácido y a una base en exceso.

**El simulador se retiró.** `simulador.html` quedó como una redirección al laboratorio: se quitó del menú de todas las páginas, de la portada, del README y del service worker. Tenía errores de química que ya no se enseñan en ninguna parte del sitio (Al₂O₃ como óxido básico, NH₃ como «ácido hídrico», NO como anhídrido, aluminio más enérgico que el magnesio con HCl, confusión entre fuerza y pH).

**En los dos sitios (motor `lab3d.js`, el mismo archivo).**
- **Celular en horizontal**: el laboratorio ocupa toda la pantalla, con la escena a la izquierda y la guía a la derecha. La causa de que la app instalada no girara era `"orientation": "portrait-primary"` en `manifest.json`: ahora es `"any"` (en IonNom y en ChromaNom).
- **Nombres que se quitan y se ponen**: botón «🏷 Quitar nombres» sobre la escena, que se recuerda entre prácticas.
- **Los resultados los decide el estudiante**: la tabla ya no escribe sola ninguna conclusión (si algo es saturado o insaturado, si un hidróxido es anfótero, si una bacteria es sensible…). Mientras mide, esas casillas dicen «lo decides al final»; al terminar aparece el paso «Resultados», donde elige o calcula cada una y pulsa «Revisar mis resultados» (−2 puntos por revisión fallida, con pista, y la opción de dejarlos así). Se convirtieron las 24 prácticas de IonNom y las 15 de ChromaNom.

**Auditoría con agentes expertos** (regla del 22-11-2026). **3 agentes independientes**: química inorgánica, currículo MEN/Icfes y, para el lote hermano de BioNom, biología. Correcciones aplicadas en las cuatro prácticas nuevas: la **serie de actividad** tenía el calcio después del sodio (va Li · K · Ca · Na · Mg…, como en la hoja de referencia del sitio); el paso pedía 10 gotas de HCl y el simulador echaba 6; la solución del cálculo del sodio saltaba la división entre 2; con un solo NaOH 6 M no era posible formar el hidróxido sin disolverlo, así que ahora se forma con NaOH 1 M y el exceso es el de 6 M; faltaba la ecuación del Zn(OH)₂ con NaOH; el AgI es amarillo, no amarillo pálido, y se explica que el Ag₂CO₃ se le parece; un metal alcalino encendido se cubre con extintor clase D, ceniza de soda, sal seca o grafito (la arena común, solo como último recurso); se aclara que el litio es el que más fácilmente cede su electrón pero el que menos violentamente reacciona; la pregunta de los sistemas de nomenclatura daba por hecho que el Stock sobraba en uno solo de los dos hidróxidos; las gotas pasan a 0,05 mL (una gota real); y los referentes de `alcalinos` y `anfoteros` se corrigieron (el estándar «modelos ácido-base» es de 8.°–9.°).

**Pruebas.** Las 24 prácticas de IonNom y las 15 de ChromaNom, de principio a fin (`herramientas/probar-laboratorio.js`, 100 puntos cada una); `herramientas/probar-particulas.js` (24 prácticas, 69 etapas, 0 errores); y a mano, con capturas, la explosión del sodio cuadro por cuadro, el celular en vertical (390 px) y en horizontal (844 × 390), el botón de nombres y el paso de resultados.

**Service worker.** `CACHE_NAME` sube a `ionom-v149` (en ChromaNom, `chromanom-v159`, que además suma `lab3d-sonido.js`).

**Pasos manuales.** Ninguno en el repositorio. Quien tenga la app instalada puede necesitar cerrarla y volver a abrirla para que acepte la pantalla horizontal.
## 24 de diciembre (76) — El banco por temas, con identificador fijo y revisión automática

**Contexto.** El docente pidió que se arreglara todo lo que un programador y un probador de software sénior corregirían, pensando en que el banco crece constantemente.

**Cambios.**
- **Banco por temas:** `docente-datos.js` era un archivo de parches sobre parches. Ahora la fuente es `datos/` (un archivo por tema, una pregunta por línea, con `id` fijo) y `herramientas/datos.js` genera lo que carga la página. Se comprobó con programa que el sitio recibe exactamente las mismas preguntas, temas, abiertas y ejemplos. El archivo pasó de 2,30 MB a 1,77 MB.
- **Revisión automática en GitHub** (`.github/workflows/revisar.yml`) en cada cambio.
- **82 preguntas nuevas:** velocidad (14), equilibrio (14), termoquímica (13), electroquímica (13), materia (15) y laboratorio (13); los seis temas llegan a 30 o más.
- **Afirmación del Icfes en las 8 que faltaban** (átomo y configuración electrónica).
- **125 preguntas** tenían la correcta bastante más larga que las demás: opciones equilibradas y revisadas por otro experto (12 retoques). Doce explicaciones nombraban opciones por letra o posición y se corrigieron.
- **Agentes expertos:** 41 de 41 y 41 de 41 aciertos a ciegas en los dos lotes de IonNom; Icfes y MEN, datos y gráficas (59 tablas y gráficas dibujadas y miradas en los dos sitios de química).
- `CLAUDE.md`: cómo agregar preguntas desde ahora. `?v=` y `CACHE` actualizados.

**Pasos manuales.** Ninguno.

**Pendiente.** Los datos citados del CRC Handbook se pusieron de memoria y se contrastaron en la web solo en parte.

---

## 24 de diciembre (75) — Más preguntas de nivel 4

**Contexto.** El docente pidió completar el banco de preguntas y subir el número de preguntas de nivel 4 (el más exigente del Icfes) en cada sitio.

**Cambios (`assets/docente-datos.js`).**
- 42 preguntas nuevas de nivel 4 en 19 temas, sobre todo los que tenían 0 o 1: el total pasa de 58 a 100. Todos los temas quedan con 3 o más, salvo hidruros y materia, con 2.
- Piden decidir si la evidencia basta, juzgar una conclusión, contrastar un modelo con los datos o escoger la medida que falta. Cinco llevan gráfica y 22, tabla.
- Cada una lleva competencia, afirmación, evidencia, nivel, DBA, curso y explicación.
- `assets/saber-juego.js` regenerado: también salen en el Juego.

**Auditoría con agentes expertos.** Siete lecturas independientes para los dos sitios:
- Química inorgánica y química orgánica: ninguna clave errada; 12 preguntas con ajustes de datos o de precisión.
- Evaluación Saber 11: 17 de las 70 preguntas no llegaban de verdad al nivel 4. Se reescribieron para que lo sean, en vez de bajarles el nivel. También se igualaron opciones que delataban la respuesta.
- Currículo MEN: 25 ajustes, casi todos de DBA (por ejemplo, la lluvia ácida es del 11.5 y no del 11.1; Bohr y las propiedades coligativas quedan como profundización).
- Datos, tablas y gráficas: 21 ajustes; siete tablas pasaron a gráfica.
- Explicaciones de ChromaNom: 23 de 102 corregidas.
- Segunda lectura a ciegas de la versión final, hecha por otro experto: 42 de 42 en IonNom y 28 de 28 en ChromaNom. Fue necesaria porque en la primera las opciones habían quedado mal barajadas.

**Pruebas.** `herramientas/revisar-sitio.js` sin errores (1669 preguntas, 0 sin explicación); panel docente y Juego abiertos en navegador sin errores; tablas y gráficas nuevas revisadas a la vista.

**Service worker.** `ionom-v148`; `docente-datos.js?v=12`, `saber-juego.js?v=11`.

**Pasos manuales.** Ninguno.

**Pendiente.** 56 preguntas antiguas tienen la respuesta correcta bastante más larga que las otras. Las preguntas nuevas son sobre todo de indagación: para una evaluación completa conviene combinarlas con las de uso y explicación.

## 24 de diciembre (74) — Lo que faltaba según la revisión de química: cinética, equilibrio, termoquímica, electroquímica, materia y seguridad

**Contexto.** El docente preguntó qué diría que falta un experto en química y pidió hacerlo todo, en el orden recomendado.

**Páginas nuevas**
- `velocidad.html` (velocidad de reacción, equilibrio, Le Châtelier; Kps como profundización), `termoquimica.html`, `electroquimica.html`, `materia.html` (repaso de 6.° a 8.°) y `seguridad.html` (pictogramas, accidentes, residuos, exactitud, menisco, cifras significativas). Están en todos los menús.
- Simulaciones nuevas en `assets/simx.js`: equilibrio N₂O₄ ⇌ 2 NO₂, perfil de energía y electrólisis. En celular se corrigieron rótulos que se cortaban en las de choques y de la pila.
- `moles.html`: fórmula empírica y molecular. `soluciones.html`: propiedades coligativas.

**Preguntas**
- Seis bancos nuevos en el Juego y en el panel docente, con tablas y gráficas, y preguntas de propiedades coligativas y fórmula empírica.
- Las opciones se mezclan de verdad al azar y se recortaron respuestas correctas que se delataban por largas. Quedan 56 con más de 15 caracteres de ventaja.
- 160 preguntas antiguas que no tenían nivel de desempeño ya lo tienen (`revision-ref.js`).
- 34 explicaciones que faltaban o habían quedado cortadas a una sola letra desde el 8 de diciembre, escritas de nuevo.

**Auditoría con agentes expertos.** Participaron siete agentes independientes entre los dos sitios; cinco revisaron este.
- *Química inorgánica:* resolvió a ciegas 99 preguntas (99 de 99 con la clave) y halló 16 puntos: una división con cifras mal redondeadas, ΔG = 0 llamado «no espontánea», ánodos de magnesio en barcos, la sangre como coloide y otros. También revisó las 34 explicaciones (2 ajustes).
- *Evaluación Icfes:* etiquetó las 99 y corrigió 19 opciones o situaciones (datos que faltaban, distractores absurdos, una clave que se delataba). Casi no hay preguntas de nivel 4 entre las nuevas.
- *Currículo MEN:* cinética, equilibrio y termoquímica quedan sin DBA (ninguno las nombra) y con sus estándares; E° de celda, Faraday, Hess y Kps se marcan como profundización.
- *Niveles:* 160 preguntas etiquetadas y una corregida (KCl y NaCl comparten el ion Cl⁻).
- *Datos, tablas y gráficas:* revisó las 21 preguntas con tabla o gráfica de los dos sitios (cuentas, claves y ejes bien) y miró las páginas y simulaciones en computador y celular: 28 hallazgos. Los encabezados de las tablas pasaban las unidades a mayúsculas (kJ → KJ, mL → ML); se corrigió en todas las páginas, menos en las guías, que tienen PDF. También se corrigieron rótulos cortados en las simulaciones de equilibrio, choques, pila, perfil de energía y cambio de estado, y el control de energía de activación, que no respondía en reacciones endotérmicas.
**Orden del repositorio.** `herramientas/revisar-sitio.js` (nuevo) revisa enlaces, sintaxis y preguntas antes de publicar. `ESTADO_PROYECTO.md` queda marcado como archivo histórico. Se quitó un archivo temporal de Python.

**Pruebas.** Páginas nuevas en computador y celular, juego por tema y panel docente, sin errores; menús de las 52 páginas de los dos sitios; `revisar-sitio.js` sin fallas.

**Service worker.** `ionom-v147`.

**Pasos manuales.** Ninguno: no se tocó `ionom-analytics.gs`.

**Pendiente.** Que el docente revise las páginas nuevas; agregar más preguntas de nivel 4.

## 23 de diciembre (73) — El laboratorio aparece en «Recursos» de los menús

**Contexto.** El docente no encontraba el laboratorio en los menús y pidió que estuviera en «Recursos». Sí estaba, pero casi al final de una lista larga.

- `assets/ionom-ui.js`: el menú «Más» del celular y el menú lateral del computador empiezan ahora con la sección «Recursos»: Laboratorio virtual, Guías descargables, Simulador y Generador Docente.
- `index.html`: la tarjeta del laboratorio decía «Quince prácticas»; son veinte.

**Pruebas.** Se revisaron los menús de todas las páginas.

**Service worker.** `ionom-v146`.

**Pasos manuales.** Ninguno.

## 23 de diciembre (72) — Laboratorio: 5 prácticas nuevas, ensayos repetidos y vista de partículas

**Contexto.** El docente preguntó qué diría un experto en química que falta en los simuladores y pidió hacer todo lo de esa lista.

**Prácticas nuevas (ya son 20).** Equilibrio químico, calorimetría, electrólisis, indicador de repollo morado con escala de pH, y ley de Charles. Están en `assets/lab3d-practicas2.js`.

**Mejoras para todas las prácticas.**
- **Cada estudiante tiene su muestra.** Los datos o la muestra desconocida cambian según el número de muestra, que sale impreso en el informe. En unas pocas prácticas solo varían un poco las lecturas. En `docente.html`, la pestaña «🥽 Laboratorio» da la clave de cada muestra para comprobar un informe.
- **El avance se guarda.** Si la página se recarga o el celular se apaga, una práctica terminada se recupera completa con su informe. Si quedó a medias, se conservan los datos y el puntaje, y se repite el procedimiento con la misma muestra.
- **Medir como en un laboratorio.** En las prácticas con un resultado numérico que se puede comparar, se repiten ensayos y se calcula promedio, dispersión y error porcentual. Cada instrumento trae su incertidumbre y las respuestas piden cifras significativas.
- **Errores con consecuencia.** Los errores de procedimiento quedan anotados como incidentes, y algunos cambian el resultado. Una lectura mal anotada, si el estudiante insiste, pasa a sus cálculos.
- **«Diseña tú».** El estudiante no ve los pasos: escribe variables, muestra control y procedimiento antes de tocar el mesón.
- **Vista de partículas.** Cada práctica muestra lo que pasa con los átomos, iones y moléculas. `herramientas/probar-particulas.js` comprueba que cada etapa conserve átomos y carga.
- **Rúbrica** en el informe, con autoevaluación y columna para el docente.
- **Curva de pH** al terminar la titulación.

**Corrección de la entrada 71.** Decía que los datos cambiaban en cada intento, pero solo cambiaban en algunas prácticas. Ahora varían según la muestra, como se explica arriba.

**Auditoría.** Cinco agentes expertos independientes revisaron los dos sitios: química inorgánica (28 hallazgos), química orgánica (33), evaluación Icfes y currículo MEN (30), datos e incertidumbre (28) y didáctica, seguridad y accesibilidad (24). Se corrigió, entre otros: la titulación aceptaba el rosado permanente antes de la equivalencia, los iones de la vista de partículas del equilibrio no guardaban la misma constante y el pH de algunas muestras. el formulario tapaba el aparato en el celular, los lectores de pantalla no recibían las lecturas de los instrumentos y faltaban riesgos de algunos reactivos.

**Pruebas.** `herramientas/probar-laboratorio.js` hace todas las prácticas de principio a fin, en computador y en celular (390 px). También se probaron recargar la página, repetir ensayos, el modo «Diseña tú», el informe y la pestaña del docente.

**Service worker.** `ionom-v145`.

**Pasos manuales.** Ninguno.

**Pendiente.** Probar las prácticas en celulares reales de los estudiantes.

## 23 de diciembre (71) — Laboratorio virtual en 3D y piezas hechas en Blender

**Contexto.** El docente pidió arreglar con Blender las animaciones y simulaciones de laboratorio, y crear una página de laboratorio donde el estudiante haga sus prácticas y, con lo que observa, escriba el informe. Entregó el guion de la titulación y pidió generar los que faltaran según los temas del sitio.

**Página nueva: `laboratorio.html`.** 15 prácticas: titulación, ensayo a la llama, serie de actividad de los metales, conductividad y enlace, óxidos, conservación y reactivo limitante, agua de un hidrato, ley de Boyle, preparar soluciones, velocidad de reacción, pila, pureza de la cáscara de huevo, curva de calentamiento, precipitación y descomposición del agua oxigenada.
- Cada práctica tiene pregunta, hipótesis, seguridad, pasos, errores con aviso y puntaje, tabla con los datos que lee el estudiante, gráfica, cálculos con pistas e informe para imprimir o abrir en Word. Los datos cambian de un intento a otro en algunas prácticas.
- Los modelos se hacen en Blender (`herramientas/blender/laboratorio_glb.py` → `assets/lab3d.glb`). El motor es `assets/lab3d.js` y las prácticas están en `assets/lab3d-practicas.js`.
- `GUIONES_LABORATORIO.md` reúne los guiones en el formato del docente (estado, acción, evento, error). Se genera con `node herramientas/guiones-laboratorio.js`.
- Está enlazada en la portada, en los menús y al final de cada tema, con las prácticas que le corresponden.

**Animaciones del sitio.** Las simulaciones de `sim10.js` y `simx.js` usan ahora piezas dibujadas en Blender (`assets/r3d.js`, `assets/r3d/`): vidrio, mechero, átomos, balanza y demás. Se dejaron como estaban los diagramas de Lewis y las curvas de energía, que son esquemas y no objetos.

**Auditoría.** Ocho revisiones de agentes expertos independientes. Cinco revisaron las prácticas iniciales de los dos sitios (química inorgánica, química orgánica, currículo MEN, evaluación y datos, didáctica y seguridad) y tres las prácticas nuevas (química, evaluación, currículo y didáctica). Ninguna clave numérica estaba mal. Hallaron y se corrigió: opciones que daban pistas de la respuesta, concentraciones que faltaban en los materiales, avisos de residuos y de fuego, conclusiones que se llenaban solas y ahora escoge el estudiante, y los referentes (DBA, estándar y priorizado) de cada práctica.

**Pruebas.** `herramientas/probar-laboratorio.js` hace las 15 prácticas de principio a fin. También se revisaron el celular (390 px), el aviso por trabajar sin protección y el informe.

**Service worker.** `ionom-v144`, con la página, el motor, los modelos y las miniaturas.

**Pasos manuales.** Ninguno.

**Pendiente.** El informe queda en el celular o computador del estudiante: no se envía al docente por el sitio.

---

## 9 de diciembre (70) — Aldebaran_AI: fórmulas, planeación y presentaciones

**Contexto.** El docente pidió que Aldebaran_AI (el paquete portable que corre sin internet) dibuje fórmulas y estructuras, arme planeaciones y presentaciones .pptx sin depender del modelo local, con un diseño futurista, y que quede constancia en los tres repositorios.

**Cambios en este repositorio.** Ninguno de código ni de contenido: el trabajo vive en el paquete (`CORE/formulas`, `CORE/planeacion`, `CORE/presentaciones`, `CORE/comun`). Lo que el paquete toma de este sitio: `assets/mdec-compuestos.js` (compuestos con sus iones y nombres), `assets/fotos-datos.js` y las capturas de sus simulaciones.

**Resultado (en el paquete, v19 en Drive).** Dibujo de estructuras por nombre (también nombres que no estaban en el Generador), planeación de clases y mallas con Word, presentaciones .pptx con chequeos de los bancos, fotos y 89 capturas de simulaciones con cita APA, pulido opcional con la IA local (con permiso) y tema futurista común.

**Lecciones del trabajo (para las próximas sesiones).**
1. Las explicaciones nombran las opciones por su contenido, nunca por letra o posición: el juego, el Constructor y las evaluaciones barajan las opciones.
2. Toda pregunta Saber lleva competencia (`c`) y afirmación (`af`) con una segunda lectura independiente; en las muestras discrepó entre 20 y 40 % (casi siempre I1, I2 y E1). Los cálculos y la nomenclatura son uso comprensivo.
3. Mínimo de preguntas por tema sin duplicadas; las nuevas se proponen aquí, en el repositorio original, y no solo en el paquete.
4. Lo que supera 11.° se marca profundización (`dba:'sin'`).
5. Los agentes expertos se lanzan en oleadas de 4 a 7: con muchos a la vez el límite de uso los corta y hay que repetirlos.
6. Un cambio de contenido en un sitio no llega a Aldebaran hasta que se copian de nuevo los datos al paquete (planeación y capturas son del 9-12-2026).

**Pasos manuales.** Ninguno en este repositorio. En Aldebaran: probar el Word, el PowerPoint y el pulido con Qwen real en el equipo del docente.

**Pendiente.** Si cambian los sitios, volver a copiar los datos de planeación y retomar las capturas.

---

## 9 de diciembre (69) — Segunda lectura de afirmaciones y profundización

Las 859 afirmaciones del Icfes de IonNom que había asignado un solo clasificador pasaron por una segunda lectura independiente: 77 tuvieron diferencia y un tercer experto decidió (en su mayoría a favor de la segunda lectura); esas 77 cambian de afirmación y, si hace falta, de competencia (el banco queda con 890 de uso, 267 de explicación y 373 de indagación). Se marcó como profundización (`dba:'sin'`) la pregunta de color de iones de transición por campo cristalino (config-e); de 20 preguntas más con nombres posiblemente universitarios (números cuánticos, amortiguadores, potenciales estándar) se conservan 20 porque caben en 10.°. Duplicadas: de 20 pares parecidos, ninguno era la misma pregunta (son plantillas con otro compuesto). `?v=` y `CACHE` (v143) subidos.

---

## 9 de diciembre (68) — Competencia y afirmación del Icfes en todas las preguntas Saber

844 preguntas Saber de `assets/docente-datos.js` no tenían afirmación del Icfes (`af`); el sitio las adivinaba por palabras clave. Ahora todas la traen, asignadas por clasificadores expertos. Una revisión independiente leyó una por una las 314 con diferencia entre el clasificador y la competencia que traían, y otra comprobó una muestra aleatoria: coincidió con lo asignado en 81 % de las preguntas de la muestra (130 de 160).

- **Cambio importante:** 313 preguntas de nomenclatura, balanceo, masa molar y cálculos estaban marcadas como «explicación» (`c: 'exp'`) y pasaron a **uso comprensivo** (`c: 'uso'`, I2 casi todas), porque según el Marco del Icfes nombrar o formular por regla y calcular es aplicar conocimiento, no explicar un fenómeno. Efecto: el banco queda con 883 de uso, 277 de explicación y 370 de indagación; las evaluaciones siguen repartiéndose por competencia.
- Las preguntas con un subtema en `c` (calc, sim, num…) lo conservan; su competencia se deriva de `af`.
- `assets/saber-juego.js` regenerado; `?v=` y `CACHE` (v142) subidos.
- **Pendiente:** las 859 restantes las asignó un solo clasificador sin segunda lectura (la muestra sugiere que cerca de 1 de cada 5 podría cambiar de afirmación en una revisión estricta, casi siempre entre I1/I2/E1); ChromaNom tiene 294 preguntas con `af` vacío.

---

## 9 de diciembre (67) — Explicaciones antiguas sin referencias a la posición de las opciones

Como el sitio baraja las opciones, se reescribieron 109 explicaciones antiguas de `assets/docente-datos.js` que decían «la segunda opción», «(B)» o «las otras opciones», para que cada opción se identifique por su contenido (las de opciones dibujadas e inmóviles conservan sus letras). `assets/saber-juego.js` regenerado; `?v=` y `CACHE` (v141) subidos.

---

## 8 de diciembre (66) — Todas las preguntas Saber de IonNom con explicación

Al armar una evaluación en el Constructor de ALDEBARAN_AI aparecía el aviso «8 de 20 preguntas no traen explicación». Se escribió la explicación de las 1 010 preguntas Saber de `assets/docente-datos.js` que no la tenían (20 redactores expertos, uno por tema, y 8 auditores independientes que resolvieron cada pregunta a ciegas). Cada explicación muestra el cálculo o la regla de nomenclatura y refuta cada distractor con su error concreto.

- **Hallazgos de la auditoría:** ninguna clave estaba mal; se corrigieron 99 explicaciones con errores reales (p. ej. decir que NaO₂ y KO₂ «no son neutros», una hipérbola descrita como curva creciente, un distractor explicado con una suma que no cuadraba) y 17 preguntas con defectos: dos respuestas defendibles, contexto que regalaba la clave, datos de Colombia no verificables (litio en Boyacá, «desde 1950») y una afirmación del Icfes mal asignada. Todas se corrigieron.
- **Rótulo «Datos de ejemplo»** en las situaciones con cifras inventadas (ácido-base, industria, reactividad).
- Bloque nuevo al final de `assets/docente-datos.js` (las explicaciones se asignan por tema, enunciado, situación y opciones); `assets/saber-juego.js` regenerado; `?v=` y `CACHE` de `sw.js` subidos (v139).
- **Ajuste del 9-dic:** el sitio baraja las opciones, así que 14 explicaciones que decían «la segunda opción» o «(B)» se reescribieron describiendo cada opción por su contenido (`CACHE` v140).
- **Pendiente:** unas 25 preguntas de nomenclatura siguen sin afirmación del Icfes asignada (`af`) y la asignación de `c` es irregular entre preguntas casi iguales; falta BioNom (571 sin explicación).

---

## 8 de diciembre (65) — Industria con más preguntas Saber auditadas

Mientras se llevaban todos los temas del Constructor de ALDEBARAN_AI a 30 o más preguntas, se agregaron 16 preguntas Saber de industria (estequiometría de procesos industriales, redox, reactivo limitante, rendimiento, galvanizado, nomenclatura y precipitación) en `assets/docente-datos.js`, auditadas por agentes expertos independientes (ciencias, Icfes y MEN; 15 correcciones de ítems y opciones). Se regeneró `assets/saber-juego.js` y se subieron `?v=` y `CACHE` de `sw.js` (v138).

---

## 7 de diciembre (64) — Script aparte para las claves de docentes

El docente propuso que las claves de los docentes vivan en un script aparte, y se hizo: `accesos-docentes.gs` (en el repositorio de BioNom) es un proyecto de Apps Script único para los tres sitios, así que `ionom-analytics.gs` **volvió a su versión anterior y ya no hay que redesplegarlo**. Los códigos pueden servir en los tres sitios o solo en uno. `assets/acceso-docente.js` envía el sitio y deja escoger dónde sirve cada código. Pasos manuales (una sola vez para los tres sitios): crear el proyecto nuevo con `accesos-docentes.gs`, agregar `ADMIN_CLAVE`, implementarlo y pegar su URL `/exec` en `URL_ACCESO` con `ACTIVO=true` (README de BioNom). Esto reemplaza lo que decía la entrada siguiente sobre `ionom-analytics.gs`. `sw.js` → `ionom-v137`.

---

## 7 de diciembre (63) — Modo tarjetas y accesos del panel docente

Un colega docente de biología hizo tres observaciones a BioNom (bienvenida paso a paso, secciones en tarjetas dentro de un tema general, y contraseñas para el panel docente que reparta el administrador) y el docente pidió aplicarlas también a IonNom. La bienvenida ya existía (el modal de presentación se abre solo la primera vez, `ionom_seen_welcome`) y la portada ya agrupa los módulos por nivel del átomo, así que no se tocaron.

- `assets/tarjetas.js` (nuevo; el mismo archivo en BioNom, ChromaNom e IonNom, solo cambia su bloque `SITIO`): en `balanceo`, `estequiometria`, `gases`, `industria`, `modelos`, `moles`, `ph`, `reacciones` y `soluciones`, cada bloque `.sect` es una tarjeta (con el `<h2>` como título) dentro del tema general: mazo, «‹ Anterior», «Siguiente ›», lista para saltar a otra tarjeta y «Ver todo seguido» (`ionom_vista`; también `?vista=todo`). El enlace «Ir directo a la práctica» abre la tarjeta de práctica. No se aplicó a las páginas con pestañas o con menú propio (átomo, enlace, tabla, configuración, funciones, teoría, balanceo avanzado), que ya están segmentadas.
- `assets/acceso-docente.js` (nuevo) + `docente.html` + `ionom-analytics.gs` (v3.4): códigos personales para el panel docente, repartidos por el administrador (crear, revocar, reactivar, borrar, vigencia). Hoja «Docentes», `docenteLogin` y `adminDocentes`; la clave de administrador vive en la propiedad `ADMIN_CLAVE` del Apps Script. **Apagado** (`ACTIVO=false`); ya trae la URL del Apps Script del Modo Estudiante.
- `sw.js` → `ionom-v136`. `README.md` y `CLAUDE.md` documentan todo.
- **Pasos manuales (el docente):** (1) copiar `ionom-analytics.gs` al editor de Apps Script y crear una nueva versión de la implementación, y probar que el Modo Estudiante sigue funcionando; (2) agregar la propiedad `ADMIN_CLAVE`; (3) cambiar `ACTIVO` a `true` en `assets/acceso-docente.js` y subir a `main` (no antes del paso 1); (4) entrar a `docente.html` como administrador y crear los códigos.
- Probado con Playwright en las 9 páginas (cada tarjeta abre sin errores) y el flujo de acceso con un servidor simulado. Sin auditoría de agentes (no se agregó contenido de preguntas). El acceso al panel no es una caja fuerte: el sitio es estático y los archivos de preguntas son públicos.

---

## 7 de diciembre (62) — Preguntas de la carpeta «04 Biblioteca» del Drive

El docente pidió revisar los archivos de preguntas de su carpeta de Drive «04 Biblioteca» (cuadernillos Saber 6.°–11.° y libros de preguntas) y pasar a los sitios las que sirvan, rehaciendo las figuras que falten (los PDF superan 10 MB: se usó su texto y las figuras se dibujaron como SVG, tablas o gráficas).

- `assets/docente-datos.js`: **87 preguntas Saber** de química inorgánica y general (bloque `L9`), con `c`, `af`, `dba`, `curso` y el campo nuevo `fuente` (crédito del cuadernillo). Se descartaron las de física, las duplicadas y cn11-20, que ya está en `icfes-datos.js`. `assets/saber-juego.js` regenerado.
- `assets/saber-icfes.js` (igual en los tres sitios): crédito `fuente`, opciones gráficas de barras y líneas, tablas que no se cortan en la evaluación a dos columnas; `juego.html` muestra el crédito.
- Auditoría con unos 20 agentes en los tres sitios (redactores, ciencia, Icfes + datos, MEN y figuras); la hoja de respuestas del cuadernillo de 10.° trae claves equivocadas y se usó la verificada. Informes en `revision-lote9-2026-12/`.
- `sw.js` → `ionom-v135`; `assets/docente-datos.js?v=4`, `assets/saber-juego.js?v=4`, `assets/saber-icfes.js?v=2`.

---

## 30 de noviembre (61) — Pendientes de la auditoría

`atomo.html`: el botón de carga manual avisa el peso (≈ 1,6 MB), la etiqueta de nivel pasa al final de la sección y se menciona la licencia MIT de three.js.

---

## 30 de noviembre (60) — Auditorías de teoría atómica (física) y MEN aplicadas

- **Física:** sentido del símbolo del campo B del tubo de Thomson corregido (⊗ cuando entra); texto de Thomson separado en dos pasos (equilibrio → velocidad v = E/B; desviación con un solo campo → e/m) y «1800 veces con los valores de hoy»; el visor ya no mezcla «más puntos = más probable» con a₀: dice que la nube del 1s es más densa junto al núcleo pero la **capa esférica más probable** está en a₀; «alcance máximo (radio de la superficie del 90 %)» en vez de «tamaño»; figura del 4f «cuatro regiones»; el 2s se volvió a renderizar con la cáscara transparente; textos de Dalton (isótopos), Rutherford (evidencia: lámina de oro), cuántico (con Heisenberg y Born) y Bohr (tamaños no a escala); nota de que se dibujan pocos electrones (el oro tiene 79).
- **MEN y didáctica:** etiqueta de nivel con DBA 10.3 y repaso del 7.2; palabras clave (orbital, nodo, fase, a₀) y dos chequeos con explicación; textos alternativos de las figuras más cortos; texto del visor a 13 px.
- `sw.js` → `ionom-v133`.

---

## 30 de noviembre (59) — Pendientes de las auditorías

- `atomo.html`: etiqueta «Nivel» en «Los modelos atómicos en 3D» (orbitales exactos = profundización 10.°–11.°). `enlace.html`: etiqueta «Nivel» en la sección RPECV (10.° núcleo; octeto expandido = profundización). `assets/atomo3d.js`: deslizador de inclinación en pantallas táctiles.
- `configuracion.html`: el visor «Bohr y orbitales en 3D» ahora avisa que es un **esquema** (radios parejos en vez de n², formas simplificadas) y enlaza a «Los modelos atómicos en 3D» para las formas exactas.
- `sw.js` → `ionom-v132`.

---

## 30 de noviembre (58) — Teoría atómica: modelos 3D exactos con Blender y simulaciones corregidas

El docente pidió usar Blender para que la teoría atómica (simulaciones y modelos) sea científicamente acertada.
- **`herramientas/orbitales_isosuperficies.py`** (nuevo, numpy + scikit-image): calcula con las **funciones de onda exactas del hidrógeno** (R_nl · Y_lm) las superficies que encierran el **90 % de la probabilidad**, con fase + y − (1s, 2s, 2pz, 3s, 3pz, 3dz², 3dxy, 3dx²−y², 4fz³). Los nodos radiales aparecen solos.
- **`herramientas/blender/orbitales.py`** (nuevo): Blender suaviza y simplifica las mallas (≤ 2 600 vértices por superficie), las exporta a **`assets/orbitales-datos.js`** (1 MB) y renderiza con Cycles las 6 figuras de `assets/orbitales/` (reemplazan los elipsoides anteriores, que no eran las formas reales).
- **`assets/atomo3d.js`** + `assets/three.min.js` (nuevos): visor 3D con **Modelos atómicos** (Dalton, Thomson, Rutherford, Bohr con radios a escala r = n²·a₀, modelo cuántico con nube de probabilidad |ψ|² y anillo en a₀) y **Orbitales exactos** (superficie o nube de puntos, corte para ver nodos, nodos radiales n−l−1 y angulares l, tamaño en nm).
- **`atomo.html`**: la sección «La forma de los orbitales» salió del panel Constructor y pasó a **Historia** como «Los modelos atómicos en 3D», con el visor y las figuras corregidas (el 4f dice «dos lóbulos y dos anillos», ya no «seis lóbulos»); en la simulación de **Bohr** hay un botón «Radios: parejos / a escala (n²)» (con velocidad ∝ 1/n³ y protón más pequeño); en la de **Thomson** el texto ya no dice «cátodo caliente» (Thomson usó un tubo de descarga con gas a baja presión).
- Revisadas sin cambios: constantes e/m = 1,759·10¹¹ C/kg, Rydberg 1,0968·10⁷ m⁻¹ (Balmer 656, 486, 434, 410 nm) y la dispersión de Rutherford (misma carga total en ambos modelos).
- `sw.js` → `ionom-v131`.
- Pendiente: el visor «Bohr y orbitales en 3D» de `configuracion.html` sigue con formas esquemáticas (el docente puede pedir reemplazarlo por este).

---

## 30 de noviembre (57) — Auditoría MEN y accesibilidad aplicada

- `enlace.html`: quitado 🧊; palabras clave (dominio de electrones, par libre, geometría electrónica, forma molecular); núcleo de 10.° (BeCl₂, CO₂, BF₃, SO₂, CH₄, NH₃, H₂O) separado de la **profundización 10.°–11.°** (PCl₅, SF₄, ClF₃, XeF₂, SF₆, BrF₅, XeF₄); dos chequeos con explicación (agua y amoníaco); botones a 44 px. `assets/mol3d.js` actualizado (ya no atrapa el desplazamiento). `sw.js` v130.
- Pendiente: mover «La forma de los orbitales» de `atomo.html` a la pestaña del modelo cuántico (hoy está en el panel Constructor).

---

## 30 de noviembre (56) — Auditoría de química inorgánica aplicada

Un agente experto en química inorgánica auditó las formas RPECV y los orbitales: sin errores críticos (14 geometrías, ángulos y pares libres comprobados por cálculo; las 5 imágenes de orbitales son correctas). Se aplicó:
- **`enlace.html`**: la ficha ahora distingue **geometría electrónica** y **forma molecular**, y aclara que un enlace doble cuenta como un solo dominio (CO₂ y SO₂); el aviso del modelo menciona que en SF₄, ClF₃ y BrF₅ los ángulos reales son menores (≈102°, 87°, 85°) y el octeto incompleto/expandido.
- `sw.js` → `ionom-v129`.
- No se aplicó: deformar las coordenadas para medir esos ángulos reales (se dejó explicado en el aviso).

---

## 30 de noviembre (55) — Formas moleculares en 3D y orbitales renderizados con Blender

El docente pidió mejorar los modelos de los tres sitios, usando Blender.

- **`assets/mol3d.js`** (nuevo, igual que en ChromaNom): visor 3D que se gira, se acerca y mide distancias y ángulos; con pares de electrones libres como lóbulos violeta.
- **`assets/mol3d-vsepr.js`** (generado con `herramientas/generar-mol3d-vsepr.py`): 14 geometrías RPECV (BeCl₂, CO₂, BF₃, SO₂, CH₄, NH₃, H₂O, PCl₅, SF₄, ClF₃, XeF₂, SF₆, BrF₅, XeF₄). Los ángulos se verificaron por cálculo.
- **`enlace.html`**: sección «La forma de las moléculas en 3D (RPECV)» al final de la pestaña Lewis.
- **`atomo.html`**: sección «La forma de los orbitales» (s, p, d) con 5 imágenes de Blender en `assets/orbitales/`.
- `sw.js`: `ionom-v126` → `v128`.
- Pendiente: auditoría con agentes expertos (no se lanzaron en esta sesión) y prueba en un celular real. No se tocó `ionom-analytics.gs`.

---

## 26 de noviembre (54) — Lote 8: 16 preguntas Saber de explicación e indagación

El banco tenía muchas preguntas de uso comprensivo frente a las de explicación e indagación. El docente pidió equilibrarlas.

- **`assets/docente-datos.js`** (`?v=3`): bloque nuevo «Lote 8» con 16 preguntas.
  - 10 son de explicación y 6 de indagación.
  - Hay dos por tema: enlace, reactividad, ácido-base, soluciones, gases, estequiometría, configuración electrónica y elemento.
  - Por nivel: 2 de nivel 4 (deshidratación del CuSO₄·5H₂O y momentos magnéticos con la regla de Hund) y el resto de nivel 3 o 2.
  - Cada pregunta trae `c`, `af`, `ev`, `nd`, `dba` y `curso`.
- **Auditoría con 4 agentes en cadena** (informes en `revision-lote8-2026-11/`):
  - **Autor:** siguió REFERENTES_CURRICULARES.md.
  - **Química:** resolvió las 16 a ciegas y todas coincidieron con la clave. Verificó radios de Shannon, afinidades electrónicas, momentos magnéticos, la ley de Graham y la masa del CuSO₄. Corrigió tres preguntas:
    - Una conclusión del zinc y el hierro que se podía responder de memoria, sin mirar los datos.
    - Un distractor sobre el flúor que era verdadero.
    - «Cloro sólido» pasó a «a 25 °C».
  - **Evaluación Icfes, datos y tablas:**
    - En 12 preguntas la clave era la opción más larga; igualó el largo de las opciones.
    - Bajó 3 preguntas de nivel 4 a 3.
    - Corrigió la afirmación de una pregunta.
  - **Currículo MEN:**
    - Dio DBA propio a 9 preguntas que venían como «sin DBA».
    - Pasó la de momentos magnéticos a 11.° como profundización.
    - Volvió a resolver las 16 a ciegas y no halló errores.
- **`assets/saber-juego.js`** (`?v=3`): se generó de nuevo.
- Caché `ionom-v126`.
- Probado con Playwright: el panel y el Juego cargan sin errores.

---

## 26 de noviembre (53) — Palabras con DBA y curso

El docente pidió que las palabras de crucigramas, sopas, ahorcados y criptogramas también tengan su DBA.

- **`assets/palabras-dba-datos.js`** (nuevo, generado): un agente experto en currículo MEN le asignó a cada una de las 162 palabras su DBA y su curso mínimo.
  - Por curso: 6.° = 5, 7.° = 25, 8.° = 23, 9.° = 22, 10.° = 86 y 11.° = 1 (NORMALIDAD).
  - Respetó las 14 etiquetas de la revisión anterior.
  - Las palabras de método científico (HIPÓTESIS, VARIABLE…) quedaron «sin DBA», en 10.°. El docente puede bajarlas de curso si quiere.
- **`assets/palabras-dba.js`** (nuevo, el mismo archivo en los tres sitios): agrega el selector **«Palabras hasta el curso»** en las pestañas de Crucigramas, Ahorcado, Sopa de letras y Criptograma. Por ejemplo, «Hasta 9.°» deja 75 de 162 palabras.
- Caché `ionom-v125`. Probado con Playwright: el selector aparece en las cuatro pestañas, filtra bien y no hay errores.

---

## 26 de noviembre (52) — Datos de Colombia verificados

En la revisión quedaron cuatro datos de Colombia por confirmar. Se dejaron solo los seguros:

- **Litio en Boyacá** (`assets/docente-datos.js`, sesión de hidruros y una pregunta Saber): no hay fuente que confirme que «Colombia explora depósitos de litio en Boyacá». Ahora el texto dice que el litio es clave en las baterías recargables y que el hidruro de litio (LiH) se estudia para almacenar hidrógeno.
- **Cerrejón** (`assets/docente-datos.js`, `tabla.html`, `juego.html`): el puesto de Colombia entre los exportadores de carbón cambia de un año a otro (5.° o 6.°). Ahora dice «uno de los mayores exportadores de carbón del mundo». Se mantiene que El Cerrejón es la mayor mina de carbón a cielo abierto de América Latina.
- **Monómeros** (`estequiometria.html`): Monómeros, en Barranquilla, fabrica fertilizantes con amoníaco, pero no hay certeza de que produzca el NH₃. Ahora el texto dice que el NH₃ es la materia prima de los fertilizantes nitrogenados que se fabrican en Colombia, por ejemplo en Barranquilla y Cartagena.
- **Paz de Río** (varios archivos): se confirmó y queda igual. Es la única siderúrgica integrada de Colombia, abierta en 1954, y reduce hematita (Fe₂O₃) con CO en su alto horno.
- **Manganeso** (`tabla.html`): se quitó «depósitos en Chocó y Córdoba, explotados para exportación», que no tenía fuente.
- Las dos preguntas Saber cuyo texto cambió conservan sus etiquetas de la revisión (`assets/revision-ref.js`, `?v=3`).
  - `assets/saber-juego.js` se generó de nuevo (`?v=2`).
  - `revision-ref.js` ya se puede cargar fuera del navegador (lo usa el generador).
- Caché `ionom-v124`. Probado con Playwright: el Juego, el panel, la tabla y estequiometría cargan sin errores.

---

## 26 de noviembre (51) — MDEC sin halogenuros covalentes, contador y etiquetas de DBA

El docente pidió hacer todos los pendientes de la revisión.

- **`herramientas/generar-mdec.js` y `assets/mdec-compuestos.js`:** los halogenuros covalentes ya no se separan en iones. Son compuestos moleculares o poliméricos, como TiCl₄, SnCl₄, PbCl₄, PtCl₄, HgCl₂, BeCl₂, AlCl₃, AlBr₃, GaCl₃ y AuCl₃. Lo había señalado la auditoría química.
  - Quedan fuera los de berilio, mercurio (II) y oro, los de carga 4 o más y los de aluminio y galio, salvo el fluoruro.
  - Siguen sirviendo para nomenclatura, pero no para las preguntas de «separar en iones».
  - Quedan 448 compuestos (antes 468). Las preguntas MDEC del Juego, del panel y del Banco se arman solas con la lista nueva.
- **`assets/contador.js`** (el mismo archivo en los tres sitios, `?v=3`): en ChromaNom ahora suma las preguntas MDEC que arma el Juego al cargar.
- **`assets/revision-ref.js`** (`?v=2`): las preguntas marcadas `mdec:true` nunca reciben DBA.
- Caché `ionom-v123`; `mdec-compuestos.js?v=2` y `mdec-saber.js?v=2`.
- Probado con Playwright:
  - el Juego y el panel cargan sin errores;
  - el Banco muestra las preguntas MDEC con su etiqueta «Método MDEC»;
  - el contador de la portada funciona;
  - ninguna pregunta usa un halogenuro covalente.

---

## 26 de noviembre (50) — Regla: los colores del MDEC son solo los tonos predefinidos

El docente pidió que todo el MDEC use solo los tonos ya definidos y que quede como regla escrita.

- **`CLAUDE.md`:** nueva regla «Los colores del MDEC son solo los tonos predefinidos». Trae la tabla de los colores de `assets/shared-tokens.css`: catión ámbar, anión azul, OH⁻ rosado y oxoanión verde, con su base, su fondo claro y su texto.
- Se verificó que todo lo MDEC nuevo ya usa esos valores.

---

## 26 de noviembre (49) — Preguntas MDEC en todo el banco: juego, talleres, evaluaciones y Banco, con los colores del método

El docente pidió ampliar las preguntas MDEC (armar y reconocer partes) para que formen parte de todo el banco, con los colores del método, que son su parte central, y reforzar con ellas el modo juego.

- **`herramientas/generar-mdec.js` y `assets/mdec-compuestos.js`** (nuevos): 468 compuestos iónicos del banco separados en sus iones con su carga. Todos quedan neutros y coinciden con su nombre Stock.
  - Tras la auditoría química, Hg₂Cl₂ se separa como Hg₂²⁺ y el HS⁻ cuenta como anión, no como oxoanión.
  - Solo se separan en iones los hidruros de los grupos 1 y 2.
  - Se excluyen H₃PO₃, H₃PO₂ y H₃BO₃ (no sueltan todos sus H como H⁺) y los compuestos que no existen o no son iónicos (Hg₂O, PbS₂, Pb(OH)₄, Pd(OH)₄, AuI₃…).
- **Juego (`juego.html`):** dos tipos nuevos por compuesto, en todos los grupos de nomenclatura.
  - **«MDEC — separar en iones»**: la fórmula pintada con los colores del método. Los distractores son otras cargas de ese mismo elemento y aniones reales parecidos (SO₃²⁻ frente a SO₄²⁻).
  - **«MDEC — armar la fórmula»**: iones en sus colores; se pide la fórmula más sencilla.
- **Panel docente:**
  - Ejercicios imprimibles **«Partes del compuesto: iones»** y **«Armar la fórmula con los iones»**.
  - **`assets/mdec-saber.js`**: 70 preguntas MDEC de selección múltiple, cada una con un compuesto distinto y con colores: iones, H⁺ que libera como máximo un ácido y fórmula más sencilla.
- **`assets/banco-sel.js`**: marca «Método MDEC» y no pone DBA a estas preguntas.
- **`assets/contador.js`**: cuenta también las preguntas MDEC.
- **`sw.js`**: `CACHE_NAME` a `ionom-v122`, con los archivos nuevos en `ASSETS` y en «red primero».
- **Pruebas**: con Playwright, el panel, el juego y el contador cargan sin errores.
- **Auditoría (4 agentes expertos independientes).** Química orgánica, química inorgánica y evaluación revisaron las primeras versiones; un cuarto agente verificó las rehechas (144 preguntas: ningún hallazgo alto). Informes en `revision-mdec-2026-11/`.
- **Pendiente:**
  - Varios haluros covalentes (TiCl₄, SnCl₄, BeCl₂…) se presentan como iónicos, que es el convenio escolar del sitio.
  - No se tocó `ionom-analytics.gs`.

---

## 26 de noviembre (48) — DBA propio en preguntas del juego y abiertas; el MDEC no se enlaza a DBA

El docente pidió hacer los cambios pendientes y aclaró que el método MDEC es un modelo propio que no se enlaza a ningún DBA ni estándar.

- `REFERENTES_CURRICULARES.md` (igual en los tres sitios): nota nueva en la sección 3 que dice que el método MDEC es un modelo propio del docente y que sus ejercicios no se enlazan a ningún DBA ni estándar; la lista de verificación 7.1 lo excluye del requisito de DBA.
- **`assets/revision-ref.js`:** ahora también pone `dba` y `curso` en las preguntas del juego (`BANCO_*` de `banco.js`) y en las abiertas, con las etiquetas del experto en currículo MEN de la revisión. Quedaron aplicadas 18 de 19. Las abiertas de tipo `mdec` (10) se saltan siempre.
- **`sw.js`:** `CACHE_NAME` a `ionom-v121`. Probado con Playwright: el panel carga sin errores. No se tocó `ionom-analytics.gs`.

---

## 25 de noviembre (47) — Revisión contra los referentes (parte 4: ciencias del juego, abiertas y palabras)

Última parte de la revisión (entradas 43, 44 y 46). Un agente experto en química inorgánica revisó **1062 entradas** (juego, abiertas y palabras). Verificó las claves y los cálculos de las 341 preguntas que traen una clave comprobable, y no encontró ninguna equivocada.

**Hallazgos aplicados:**
- **CRISTALIZACIÓN:** con los datos del propio sitio (32 g y 110 g por 100 g de agua) cristalizan unos 78 g por cada 100 g de agua, no 48,4 g.
- **EXCESO:** la pista decía «En el ejemplo del amoníaco era el H₂», que contradice los ejemplos del sitio, donde el que sobra es el N₂. Ahora dice: «En N₂ + 3 H₂ → 2 NH₃, si se agota el H₂, el N₂ queda en…».

**Descartado:** el agente creyó truncada la explicación del pH de ion-j205, pero era el volcado el que había borrado los signos < y > (`revision-referentes-2026-11/descartes.json`).

**Archivos:** `assets/bancos-extra.js`. `sw.js`: `CACHE_NAME` a `ionom-v120`. Probado con Playwright sin errores.

**Resumen de toda la revisión contra los referentes (partes 1 a 4).** Se revisaron las tres bases completas con agentes expertos independientes de tres categorías:
- **Evaluación Icfes:** 2794 preguntas Saber resueltas a ciegas, con evidencia del Marco y nivel de desempeño en todas.
- **Currículo MEN:** DBA y curso de unas 6870 entradas.
- **Ciencias:** juego, abiertas y palabras.

Ninguna clave del juego estaba equivocada. Los problemas de fondo eran las etiquetas, las pistas que delataban la clave y los distractores débiles. El banco queda con pocas preguntas de nivel 4 y con mucho uso comprensivo frente a explicación e indagación: los próximos lotes deben ir en esa dirección.

**Pendiente:** las preguntas de relacionar y las abiertas generadas no traían sus datos en el volcado y solo se revisó su enunciado. No se tocó `ionom-analytics.gs`.

---

## 25 de noviembre (46) — Revisión contra los referentes (parte 3: currículo MEN, DBA y curso)

Sigue la revisión del banco contra `REFERENTES_CURRICULARES.md`. Dos agentes expertos en currículo MEN revisaron **las 2352 entradas de IonNom** (Saber, abiertas, palabras y juego).

- **Hallazgos altos (16), contenidos de 11.° o fuera de todo DBA.** Quedan «sin DBA», curso 11:
  - potenciales de reducción, entalpía de formación y energía de activación;
  - Ka, pKa, Kw, descenso crioscópico, normalidad, equilibrio de Haber y la constante de van der Waals.
  - En la pregunta del amoníaco, «el equilibrio favorece al amoníaco» pasa a «el rendimiento de amoníaco aumenta».
  - En otra pregunta, «productos de solubilidad» pasa a «datos de solubilidad».
- **Hallazgos medios y bajos (148).** Muchas preguntas repasan contenidos de grados anteriores y ahora llevan el DBA que les corresponde:
  - tabla periódica elemental, 7.2 (grado 7);
  - símbolos de elementos, 6.3;
  - separar una sal disolviendo y filtrando, 6.2;
  - conservación de la masa, 8.2;
  - fuerzas intermoleculares y solubilidad, 9.3;
  - indicadores y pH, 9.2 junto con 10.3;
  - gases, 8.3.
  - Presión parcial, ley de Graham, fracción molar y energía de enlace quedan «sin DBA», curso 10.
- **Pistas corregidas:** en la de ion, la pista 1 delataba la respuesta; en la de números cuánticos, «s» pasa a «mₛ».
- **Archivos:**
  - **`assets/revision-ref.js`:** `dba` y `curso` revisados en 121 preguntas Saber.
  - **`assets/docente-datos.js` y `assets/bancos-extra.js`:** las correcciones de texto.
  - **`sw.js`:** `CACHE_NAME` a `ionom-v119`.
- **Pruebas:** con Playwright, el panel y el juego cargan sin errores.
- **Informes:** están en `revision-referentes-2026-11/`.
- **Pendiente:**
  - Las preguntas del juego y las abiertas no tienen campo propio de DBA; sus etiquetas quedan en los informes.
  - Falta la revisión de ciencias, que está en curso.
  - No se tocó `ionom-analytics.gs`.

---

## 25 de noviembre (45) — Contador de preguntas en la portada y en el panel docente

El docente pidió un **contador de preguntas** en la portada y en el panel docente que se calcule solo y cambie siempre que cambie el banco.

- **`assets/contador.js`** (nuevo, el mismo archivo en los tres sitios): cada vez que se abre la página, después de que termina de cargar, carga los bancos en un marco invisible y cuenta el banco completo: preguntas del juego, tipo Saber 11, abiertas, palabras con pistas y compuestos para nomenclatura. No hay que actualizar ningún número a mano.
- **`index.html`** y **`docente.html`**: recuadro `#contador-preguntas` debajo del encabezado.
- Hoy muestra 2 311 (378 del juego, 1 411 tipo Saber 11 y 522 abiertas), más 162 palabras y 783 compuestos. Probado con Playwright en las dos páginas (mismo número en ambas, sin errores).
- **`sw.js`:** `CACHE_NAME` a `ionom-v118`; el archivo nuevo va en `ASSETS` y en «red primero». No se tocó `ionom-analytics.gs`.

---

## 25 de noviembre (44) — Revisión del banco Saber contra los referentes curriculares (parte 2: evaluación Icfes)

El docente pidió revisar todo el banco de los tres sitios contra `REFERENTES_CURRICULARES.md` con agentes expertos (ver la entrada 43). Esta parte cubre **las 1290 preguntas Saber de IonNom**. Seis agentes expertos en evaluación Icfes (química inorgánica) las resolvieron **a ciegas**: **1286 de 1290** coinciden con la clave. De las 4 restantes, 3 dependen de gráficas que el lote no traía (se verificaron aparte) y 1 tenía dos respuestas.

- **Hallazgos altos (5):**
  - «óxido bárico» competía con «óxido de bario», y «hidróxido bárico» con la clave del hidróxido de bario: los distractores pasan a «-oso».
  - En una pregunta de balanceo la situación decía sulfato de sodio y la ecuación formaba K₂SO₄.
  - Dos clasificaciones de reacción tenían dos correctas (síntesis y combustión).
  - Un enunciado de fertilizantes no identificaba un solo elemento.
- **Hallazgos medios (513):** la mayoría son **etiquetas**. Unas 380 preguntas cambian de competencia: nombrar, escribir fórmulas, balancear y calcular estaban como explicación y son **uso comprensivo** (I1 o I2, evidencias 4.6, 4.7, 4.8 y 5.6). En total se corrigieron 478 afirmaciones.
- **Calidad de ítem:**
  - Distractores Stock «(I)» o «(II)» que eran válidos en metales de valencia fija.
  - Pistas que delataban la clave y correctas más largas que el resto.
  - Explicaciones que citaban «la segunda opción», cuando el juego baraja las opciones.
  - Cavendish (1766 y 1781) y «uno de los pocos» ácidos que atacan el vidrio.
  - 12 contextos con datos sin fuente ahora dicen «(Datos de ejemplo.)».
  - La pregunta de normalidad, que no está en ningún DBA, se cambió por una de molaridad.
- **Descartado:** el agente propuso cambiar Cartagena por Barranquilla en la producción de amoníaco, sin fuente. Abocol produce amoníaco en Cartagena, así que no se cambió (`revision-referentes-2026-11/descartes.json`).

**Archivos**
- **`assets/docente-datos.js` y `banco.js`:** correcciones de texto.
- **`assets/revision-ref.js`:** ahora tiene las etiquetas de las 1290 preguntas (`c`, `af`, `ev` y `nd`).
- **`assets/saber-juego.js`:** regenerado.
- **`sw.js`:** `CACHE_NAME` a `ionom-v117`, porque cambió `banco.js`.
- **Pruebas:** con Playwright, el panel y el juego cargan sin errores y la pestaña «Banco de preguntas» muestra la evidencia y el nivel de las 1290 preguntas.
- **Informes:** están en `revision-referentes-2026-11/`.

**Lo que muestra la revisión**
- **Niveles:** el banco queda en 255 preguntas de nivel 1, 568 de nivel 2, 327 de nivel 3 y 43 de nivel 4.
- **Reparto de competencias:** después del reetiquetado domina el uso comprensivo. Para acercarse al reparto 30/35/35 de la prueba hacen falta preguntas nuevas de explicación e indagación; volver a etiquetar no basta.

**Pendiente**
- **Para el experto en currículo:**
  - Algunas preguntas tocan contenidos de 11.° (Ka, pKa, equilibrio, potenciales, entalpías, descenso crioscópico).
  - Las preguntas de soluciones llevan grado 9.
- **Datos locales sin verificar:** litio en Boyacá, Paz de Río, Monómeros y Cerrejón.
- **Siguientes partes:** las revisiones de currículo MEN y de ciencias.
- **Apps Script:** no se tocó `ionom-analytics.gs`.

---

## 24 de noviembre (43) — Revisión del banco contra los referentes curriculares: preparación

El docente pidió revisar todo el banco de los tres sitios contra `REFERENTES_CURRICULARES.md` con agentes expertos. BioNom y parte de ChromaNom ya quedaron revisados (evaluación Icfes); los agentes de IonNom se detuvieron por el límite de uso antes de entregar, así que IonNom queda preparado para la siguiente parte.

- **`assets/banco-sel.js`** (igual en los tres sitios): muestra la evidencia del Marco Saber 11.° y el nivel de desempeño de cada pregunta, filtro nuevo «Nivel de desempeño (Icfes)», y acepta `dba`/`curso` escritos en una pregunta (para las que tengan un DBA distinto del de su tema).
- **`assets/revision-ref.js`** (nuevo, generado, por ahora vacío): ahí quedarán las etiquetas revisadas de cada pregunta Saber; se carga después de `assets/docente-datos.js` y lo usa `herramientas/generar-saber-juego.js`.
- **`sw.js`:** `CACHE_NAME` a `ionom-v116`; el archivo nuevo va en `ASSETS` y en «red primero». Probado con Playwright: panel sin errores.
- **Pendiente:** revisión Icfes de las 1290 preguntas Saber (6 lotes), currículo MEN y ciencias. No se tocó `ionom-analytics.gs`.

---

## 24 de noviembre (42) — Al menos 10 preguntas con figura por tema (lote 7: 121 preguntas en IonNom)

El docente pidió «por lo menos 10 preguntas de este tipo por tema en cada repositorio» (preguntas cuya respuesta depende de analizar una gráfica, imagen, esquema o tabla). Con un conteo estricto (tabla, gráfica o esquema necesario para responder), a IonNom le faltaban 121 preguntas: óxidos básicos, anhídridos, hidruros, ácidos hídricos, bases, oxácidos y las tres clases de sales tenían 0; industria y modelos, 1; balanceo, reacción, mol-masa y reactividad entre 2 y 7.

- **`assets/docente-datos.js`:** bloque «Lote 7» con 121 preguntas Saber con figura. Cada tema queda con 10 o más (elemento 15, estequiometría 16, gases 18, ácido-base 17…).
- **`assets/saber-icfes.js`** (copiado a ChromaNom y BioNom): mejoras del motor por la auditoría de figuras: tablas con desplazamiento y texto que se parte en celular, barras con base en cero (también con valores negativos), `valores:true` para rotular las barras, `ymax` y `paso` en los ejes, hasta 4 series con trazos y marcadores distintos y leyenda en dos filas, `aria-label` con `alt`, rótulos de la tabla periódica a 9 px.
- **`assets/saber-juego.js`** regenerado (1 252 preguntas). **`sw.js`:** `CACHE_NAME` de `ionom-v114` a `ionom-v115`.
- **Proceso.** (1) Siete agentes redactaron los lotes por grupos de temas; (2) un validador automático revisó el formato (campos, competencia y afirmación coherentes, una sola clave, opciones de longitud parecida, sin «todas/ninguna», `alt` distinto en cada opción dibujada); (3) expertos en química (orgánica o inorgánica) o biología resolvieron cada pregunta a ciegas y verificaron los datos; (4) expertos en Saber 11/Icfes y MEN revisaron competencia, afirmación, nivel, necesidad de la figura, distractores y grado; (5) un experto en figuras y accesibilidad revisó las 171 preguntas a 760 y 390 px y sus hallazgos se aplicaron al motor y a las preguntas.
- **Hallazgos graves corregidos:** un dato de pH de P₄O₁₀ mal calculado, «abono = ácido nítrico» (los abonos llevan nitratos), un contexto que daba 2 S + 3 O₂ → 2 SO₃ para la combustión del azufre, la solubilidad del Ca(HCO₃)₂ (solo existe disuelto) y preguntas cuya figura no hacía falta porque el enunciado ya daba el patrón. Las claves coincidieron a ciegas en todas.
- **Pendiente:** probar a mano en `juego.html` una pregunta con opciones A–D dibujadas (la prueba automática solo comprobó que las figuras se dibujan sin errores); el docente debe revisar una muestra, sobre todo las marcadas «Datos de ejemplo»; varias preguntas de titulación, especiación y energías de ionización sucesivas son profundización de 10.°–11.°. No se tocó `ionom-analytics.gs`.

---

## 23 de noviembre (41) — Preguntas Saber que se resuelven analizando una figura (lote 6) y motor de figuras nuevo

El docente mostró una pregunta de ejemplo (esquema de tamaños de átomos en la tabla periódica y «¿cuál gráfica representa el radio atómico contra Z?») y pidió tener en los bancos más preguntas donde hay que analizar gráficas, imágenes o tablas. Hasta ahora solo había gráficas de barras y de líneas con eje por categorías.

- **`assets/saber-icfes.js`** (igual en los tres sitios): campos nuevos de pregunta. `graf:{tipo:'xy'}` (curvas con eje numérico o cualitativo, con puntos, notas y leyenda con trazo); `esq:{tipo:'tp'}` (esquema de la tabla periódica, Z 1 a 54, con círculos del radio atómico de Clementi y col. 1967 o con celdas marcadas por letras); `esq:{svg}` (dibujo propio); `opsGraf` (cuatro opciones A–D dibujadas, con `fijo:true` y `r`). Se agregó la regla `white-space:nowrap` a las tablas y el signo menos real en los ejes.
- **Integración:** `juego.html` (muestra las figuras y no baraja las opciones A–D), `assets/docente-app.js`, `assets/banco-sel.js` (filtro «Con tabla o gráfica» y clave de las preguntas `fijo`), `herramientas/generar-saber-juego.js` y `assets/saber-juego.js` (regenerado, 1134 preguntas).
- **`assets/docente-datos.js`:** lote 6 de 19 preguntas con figura en elemento, config. electrónica, átomo, enlace, gases, soluciones, ácido-base, reacción y estequiometría. La primera reproduce el ejemplo del docente.
- **Auditoría (3 agentes expertos independientes):** (1) química y datos: claves 19/19 correctas, todos los datos verificados; corrigió dos explicaciones (Boyle y CaCO₃) y señaló que la clave de la solubilidad coincidía con la del NaCl; (2) Saber/Icfes y MEN: 5 aprobadas, 9 con ajuste y 5 con corrección: igualó la longitud de las opciones, pasó «predecir» de N4 a N2 en tres preguntas, cambió la afirmación de gases y solubilidad a I2, reemplazó la del cloro (35,5 u se memoriza) por un elemento con masa no memorizable, la del cero absoluto por una de volumen a −73 °C y la de solubilidad por 120 g enfriados a 40 °C; (3) figuras y accesibilidad: etiquetas distintas para las opciones A–D, número partido en una tabla, rótulo pegado al eje, leyenda con trazo, signo menos y letra de las miniaturas. Se aplicó todo.
- **`sw.js`:** `CACHE_NAME` de `ionom-v112` a `ionom-v114`. Probado con Playwright (juego, panel docente y las 19 figuras): sin errores.
- **Pendiente:** el motor ya está copiado a ChromaNom y BioNom, pero esos sitios aún no tienen preguntas con figura; el radio atómico de Clementi (1967) conviene cotejarlo con la fuente impresa; marcar como profundización 10.°–11.° las de titulación, perfil de energía y energías de ionización sucesivas. No se tocó `ionom-analytics.gs`.

---

## 23 de noviembre (40) — «Banco de preguntas»: selector por grado, DBA, estándar y aprendizaje priorizado

El docente preguntó si las preguntas nuevas llegaban a talleres, evaluaciones y guías (sí, por sorteo) y pidió poder escogerlas filtrando por grado, estándar y/o DBA, e implementar en los tres sitios los DBA, los estándares y los aprendizajes priorizados en ciencias, con una pestaña aparte. IonNom había retirado antes sus citas de DBA; ahora se ponen con los textos oficiales.

- **Pestaña «📚 Banco de preguntas»** en `docente.html` (`assets/banco-sel.js`, `assets/banco-sel-cfg.js`, `assets/referentes-men.js`): filtra las 1288 preguntas Saber por grado, DBA, estándar, aprendizaje priorizado, tema, competencia, afirmación y datos; muestra el texto oficial de cada referente; se eligen con casillas y, con la selección activa, guías, talleres y evaluaciones usan las elegidas (completa al azar si piden más). Aviso y contador visibles.
- **Textos oficiales:** 29 DBA V.1 (MEN, 2016) cotejados con el PDF oficial, 243 Estándares Básicos (MEN, 2004) cotejados con el libro oficial y 30 aprendizajes priorizados (SED Bogotá, 2025, CC BY-NC-ND 4.0, sin adaptar).
- **Relaciones** de los 23 temas con DBA, estándares y priorizados: propuestas por un agente experto y **auditadas por otro independiente**, que corrigió un hallazgo grave: el DBA 10.3 (evidencia 3) sí nombra la nomenclatura inorgánica (óxidos, ácidos, hidróxidos, sales), así que los 9 temas de nomenclatura quedan con 10.3 directo y sin los 7.2 de relleno; balanceo y estequiometría pasan a 10.3 directo, átomo a 7.2 y configuración electrónica a 10.3. Se ajustó el grado de balanceo de 9.° a 10.°.
- **`sw.js`:** `CACHE_NAME` a `ionom-v112`; los tres archivos nuevos van en «red primero» y en `ASSETS`. Probado con Playwright: la pestaña carga, filtra, muestra el texto oficial y una evaluación generada usa las preguntas elegidas.
- **Pendiente:** gases, átomo y elementos quedan en grado 10 aunque su DBA principal es de 7.° o 8.° (cambiarlo si el docente los enseña en otro curso); «modelos» encaja con el priorizado PRI-10-01 pero el formato de temas no admite priorizados por tema. No se tocó `ionom-analytics.gs`.

## 23 de noviembre (39) — Resumen de estándares, DBA y aprendizajes priorizados (`REFERENTES_CURRICULARES.md`)

El docente subió los Estándares Básicos de Competencias (MEN 2004), los DBA de Ciencias Naturales (MEN 2016), los Aprendizajes priorizados de la SED Bogotá (2025) y la Guía del Diseño Centrado en Evidencias del Icfes, y pidió un resumen por grado (biología, química y física) contra el que se revise toda pregunta nueva, con las de opción múltiple hechas según el modelo basado en evidencias del Icfes.

- **`REFERENTES_CURRICULARES.md`** (nuevo, igual en BioNom, ChromaNom e IonNom): estándares por grupo de grados copiados del documento del MEN (resuelve el pendiente de las sesiones 37 y 38, que tenían los estándares de memoria), DBA de 6.° a 11.° con sus evidencias, priorizados SED por grado, qué cubre cada sitio (IonNom: DBA 10.3 como eje, con repaso de 6.2, 6.3, 7.2, 8.2, 8.3, 9.2 y 9.3), progresión por eje, modelo DCE del Icfes con la equivalencia entre los códigos `af` y el Marco 2019, niveles de desempeño, reglas del ítem y listas de verificación.
- **`CLAUDE.md`:** regla nueva «todo contenido se revisa contra `REFERENTES_CURRICULARES.md`».
- **Pendiente:** el banco existente no se revisó contra el resumen; la regla se aplica a lo nuevo. No se tocó `ionom-analytics.gs` ni `banco.js` (no hace falta subir `CACHE_NAME`).

---

## 23 de noviembre (38) — Lote 5 de química: uso comprensivo, indagación N1 y nivel 4, auditado por tres expertos

El docente pidió seguir con el siguiente lote, enfocado en lo que quedó corto: preguntas de uso comprensivo, de indagación N1 (las que evalúan cómo la investigación construye explicaciones) y de nivel 4.

- **`assets/docente-datos.js`:** 36 preguntas Saber nuevas en gases, soluciones, ácido-base, átomo, configuración electrónica y reactividad (12 de uso comprensivo, 12 de explicación y 12 de indagación, con 6 N1). Las 36 traen tabla o gráfica (datos de CRC, Brown, Chang o rotulados «Datos de ejemplo»). 6 son de nivel 4.
- **Proceso:** (1) un agente redactó el lote; (2) un experto en química y datos lo auditó y corrigió: los valores de energía del experimento de Chadwick no se sostenían, la tabla de CaCl₂ eran valores ideales y no medidos, un error en la explicación de las Ka («100 000 veces» pasó a «unas 37 000»), fuentes no respaldadas retiradas; (3) un experto en Saber/Icfes y MEN ajustó 8 ítems: cambió la pregunta del carbono-14 para que ya no se lea directo en la gráfica (nivel 1) y exija continuar el patrón a 5 vidas medias (cuentas verificadas), corrigió la historia de Stern-Gerlach, reformuló la N1 de Lavoisier y reclasificó la termita de N4 a N3. Coincidencia con la clave a ciegas: 36 de 36.
- **`assets/saber-juego.js`:** regenerado. **`sw.js`:** `CACHE_NAME` de `ionom-v110` a `ionom-v111`. Probado con Playwright: sin errores.
- **Pendiente:** cotejar con el documento del MEN los estándares del informe (están en paráfrasis, sin códigos); quedan sin cubrir las evidencias de varios temas de química; revisar a ojo las tablas. No se tocó `ionom-analytics.gs`.

---

## 22 de noviembre (37) — Lote 4 de química: 36 preguntas con tablas y gráficas, auditadas por tres expertos

El docente pidió el siguiente lote con tablas y gráficas de libro de texto y que toda auditoría la hagan agentes expertos de cada categoría (regla nueva en `CLAUDE.md`).

- **`assets/docente-datos.js`:** 36 preguntas Saber nuevas en enlace, estequiometría, balanceo, reacción, mol-masa y elemento; las 36 traen tabla o gráfica (datos de CRC, Brown, Shannon, Chang o rotulados «Datos de ejemplo»). Composición: uso comprensivo 6 (el primer lote no tenía ninguna), explicación 17 e indagación 13.
- **Proceso:** (1) un agente redactó el lote; (2) un experto en química y datos corrigió 6 preguntas: energías de red del NaF a NaI (923, 787, 747 y 704 kJ/mol, según Brown), gráfica de Haber reetiquetada como % de NH₃ en el equilibrio, calor de formación por mol de O en la de Mg y CO₂, pH de precipitación recalculado con Ksp; (3) un experto en Saber/Icfes y MEN corrigió 8 ítems con defectos de calidad (distractores con «todos/ninguno», enunciado que regalaba la clave) y reemplazó 6 por preguntas de uso comprensivo; (4) un experto en datos verificó esas 6 y resolvió dos riesgos (Haber a 200 °C y el eje de protones que regalaba la clave). Coincidencia con la clave a ciegas: 36 de 36.
- **`assets/saber-juego.js`:** regenerado. **`sw.js`:** `CACHE_NAME` de `ionom-v109` a `ionom-v110`. Probado con Playwright: sin errores.
- **Pendiente:** faltan preguntas N1; los estándares del informe de la auditoría están redactados de memoria y hay que contrastarlos con los EBC 2004 (el repositorio no trae esa tabla); conviene que el docente revise a ojo las tablas. No se tocó `ionom-analytics.gs`.

---

## 22 de noviembre (36) — Lote 3 de química: 36 preguntas de explicación e indagación

El docente pidió seguir con las preguntas pendientes de los tres sitios (un lote por sitio), llevando cada tema hacia ~30 por competencia y reforzando la indagación. En IonNom se escogieron los temas con menos explicación: gases, soluciones, ácido-base, átomo, configuración electrónica y reactividad.

- **`assets/docente-datos.js`:** 36 preguntas Saber nuevas (6 por tema; 3 o 4 de explicación y 2 a 4 de indagación). 12 llevan tabla o gráfica y todas siguen las convenciones del sitio (cargas reales, «hierro (III)»). Cuentas nuevas (explicación / indagación): gases 13 / 22, soluciones 13 / 20, ácido-base 13 / 22, átomo 8 / 12, config. electrónica 11 / 12, reactividad 6 / 10.
- **`assets/saber-juego.js`:** regenerado con `node herramientas/generar-saber-juego.js` (1047 preguntas).
- **`sw.js`:** `CACHE_NAME` de `ionom-v107` a `ionom-v108` (cambió `assets/saber-juego.js`, que se sirve cache-first). Probado con Playwright: `juego.html` y `docente.html` cargan sin errores de página.
- **Auditoría con agente experto (ciencias naturales, Saber 11/Icfes y MEN):** coincidió con la clave en 36 de 36; 8 aprobadas, 10 con ajuste menor y 18 corregidas. Se aplicó todo: la curva de titulación quedó con puntos equiespaciados, el ejemplo de cobre (I) pasó a hierro, el boro usa datos reales y se reemplazaron distractores absurdos. Caché `ionom-v109`.
- **Pendiente:** que el docente revise una muestra, sobre todo indagación; en la pregunta de energías de ionización del Mg la correcta sigue siendo la más larga. Todos los temas siguen por debajo de 30 por competencia (reactividad, átomo y enlace son los más cortos en explicación) y faltan evidencias del marco 6.1, 6.2, 8.2, 9.1 y 9.2. No se tocó `ionom-analytics.gs`.

---

## 19 de noviembre (35) — Batalla periódica: familias y barcos en columna

A partir de la idea «también podría ser con familia», la Batalla periódica gana dos cosas:

- **Retos de familia (tema «Familias» y también en «Mixto»):** ¿a qué familia pertenece el elemento? (alcalinos, alcalinotérreos, térreos, carbonoideos, nitrogenoideos, anfígenos, halógenos, gases nobles, metales de transición, lantánidos, actínidos) y «¿cuál es de la misma familia que…?». El hidrógeno, el Lu y el Lr no llevan este reto porque su familia es discutible.
- **Modo «Por familias (columnas)»:** los barcos van en columna dentro de un grupo (2, 3, 3 y 4 casillas en la flota corta; hasta 5 con el bloque f). El tablero de colocación, la IA (también la difícil) y el azar entienden las dos orientaciones.
- **Plantilla imprimible (docente):** nuevo selector «Modo», regla «Elemento y familia», tabla de verificación con la familia de cada elemento y números de grupo bajo las columnas.
- `assets/batalla-core.js`, `batalla.html`, `assets/batalla-papel.js`, `docente.html` y `sw.js` (**ionom-v107**).

---

## 19 de noviembre (34) — Batalla periódica: modo de juego contra la IA y plantilla imprimible

El docente vio una actividad de Battleship sobre la tabla periódica (los barcos van en el bloque s, p o d según la configuración electrónica en que termina cada elemento) y pidió llevarla a IonNom como un modo de juego contra una IA y como plantilla para imprimir en el generador docente.

- **`batalla.html` (juego nuevo):** la tabla periódica es el tablero. Cada barco es una fila de casillas seguidas dentro de un solo bloque (s = 2, p = 3, d = 4, f = 5). Para disparar hay que resolver un reto del elemento; si se acierta, el disparo cuenta (✓ impacto o ✗ agua) y si se falla se pierde el turno y se muestra la respuesta.
  - **Tres flotas:** bloques s y p (4 barcos, partida corta, la de inicio), s, p y d (6) y tabla completa con f (7).
  - **Retos:** *configuración electrónica* (subnivel donde termina, bloque, periodo, grupo), *estados de oxidación* o *mixto*. Por decisión del docente, la nomenclatura quedó fuera por ahora (el código de `retoNom` sigue en el núcleo, desactivado). La terminación sigue el diagrama de Moeller; a los 20 elementos que no lo cumplen (Cr, Cu, Nb, Mo, Ru, Rh, Pd, Ag, La, Ce, Gd, Pt, Au, Ac, Th, Pa, U, Np, Cm, Lr) y a Z > 103 no se les pregunta la terminación.
  - **IA con tres niveles:** fácil (al azar), normal (busca alrededor tras un impacto) y difícil (calcula en qué posiciones caben los barcos que le quedan, sabiendo que van en fila y dentro de un bloque). La IA también «responde» el reto con una probabilidad según el nivel (50, 75 y 92 %). En promedio, la IA difícil hunde una flota s+p en unos 18 tiros y la fácil en unos 46.
  - **Ayudas del tablero:** los bloques en colores y los números de periodo se pueden apagar (jugar «sin ayudas», y entonces los retos de bloque no se regalan).
  - Colocación manual o al azar, pestaña «Mi flota» con los tiros de la IA, tablero ampliable en celular, pantalla final con aciertos por tipo de reto y la lista de retos fallados para repasar.
- **`assets/batalla-core.js` (núcleo compartido):** ubicación de los 118 elementos calculada con el diagrama de Moeller (La–Yb y Ac–No en el bloque f; Lu y Lr en el d, como en la hoja de papel), colocación de flotas con semilla, IA y generador de retos. Lo usan el juego y la plantilla.
- **Generador docente, pestaña «⚓ Batalla periódica» (`assets/batalla-papel.js`):** hoja carta con la tabla de BOMBAS arriba y la de BARCOS abajo (línea de corte en medio), la caja de reglas en el hueco de la tabla y las letras s, p, d y f. Opciones: zona de juego y flota, casillas (símbolo, símbolo y número atómico, o vacías), bloques con contorno (gasta poca tinta), relleno suave o sin color, título y la regla de disparo (configuración, estado de oxidación o una escrita por el docente). Hojas opcionales: **tabla de verificación** (dónde termina cada elemento, con la configuración real de las excepciones, o sus estados de oxidación) y **flota del docente** con código, para jugar contra el grupo y volver a imprimirla otro día.
- **Menús y portada:** enlace «⚓ Batalla periódica» en el menú de las 23 páginas, en «Más» de la barra inferior del celular (que se oculta durante la partida, como en el Juego) y una tarjeta en «Practica y enseña» de `index.html`.
- **`sw.js`:** `CACHE_NAME` de `ionom-v105` a `ionom-v106` (cambió `assets/ionom-ui.js`); se agregan `batalla.html`, `assets/batalla-core.js` y `assets/batalla-papel.js` (este último, solo del docente, va network-first como `sopa.js`).
- **Pendiente:** el modo no guarda resultados en Google Sheets (no se tocó `ionom-analytics.gs`); no hay reto de «escribir la fórmula» (todas son de opción múltiple) ni de nomenclatura; y no se probó la impresión en papel beige.

---

## 19 de noviembre (33) — Lote 2 de química (uso y explicación) y reauditoría del lote 1

El docente pidió revisar de nuevo lo corregido, subir un segundo lote con las demás competencias y publicar en `main`.

- **Reauditoría del lote 1** (agente independiente, resolución a ciegas): coincidió con la clave en 70 de 70; 55 aprobadas, 14 con ajuste menor y 1 por corregir (P23, dos secuencias defendibles). Se aplicaron todos sus reemplazos (P3, P20, P23, P25, P33, P34, P48, P49, P51, P52, P54, P56, P61, P65, P69).
- **Lote 2 en `assets/docente-datos.js`:** 70 preguntas nuevas en los mismos cinco temas (gases, soluciones, ácido-base, enlace, estequiometría), **30 de uso comprensivo, 30 de explicación y 10 de indagación**, para equilibrar el banco (juntos, los dos lotes suman 44 de uso, 50 de explicación y 46 de indagación). Ocho son de ciencia, tecnología y sociedad. Auditoría independiente: coincidió con la clave en 70 de 70; se corrigieron 4 preguntas (Q7 aerosol, Q27, Q42 indicador, Q67) y 22 ajustes menores, y se cambió Q52 para que no adelantara la Q55. Opciones igualadas: la correcta es la más larga en 16 % de las preguntas.
- **`assets/saber-juego.js`:** regenerado (1 013 preguntas). **`sw.js`:** `CACHE_NAME` de `ionom-v104` a `ionom-v105`.
- **Pendiente:** llegar a 30 por competencia en cada tema (faltan sobre todo explicación e indagación: por ejemplo, gases tiene hoy 24 de uso, 15 de explicación y 19 de indagación); faltan evidencias del marco 6.1, 6.2, 8.2, 9.1 y 9.2, más preguntas de nivel 4 y modelos con figuras; y los demás temas (átomo, reacciones, cinética, equilibrio). No se tocó `ionom-analytics.gs`.

---

## 19 de noviembre (32) — Auditoría del lote 1 de química y correcciones

Un auditor independiente (resolvió las 70 preguntas a ciegas y las contrastó con el Marco de referencia y el cuadernillo del Icfes) coincidió con la clave en las 70, pero encontró 13 preguntas para corregir, 23 con ajustes menores y 1 para descartar. Se aplicó el informe completo.

- **`assets/docente-datos.js` (bloque «Lote 1»):**
  - Errores críticos: P66 tenía el enunciado de otra pregunta; en P33 una opción decía «base» por Lewis (ahora los tres distractores son «ácido»).
  - Fugas de la respuesta en el contexto (P5, P10, P21, P40, P41, P61): se quitaron.
  - Distractores absurdos reemplazados por errores conceptuales reales (P12, P13, P26, P34, P39, P46, P49, P54, entre otras).
  - P38: eje de la curva de titulación con puntos equiespaciados (antes se deformaba). P36: pH del bicarbonato 8 en vez de 9. P30: las soluciones se numeran para no confundirlas con las letras de las opciones.
  - P65 descartada (repetía a P70) y sustituida por una de reactivo límite con tabla. P56 y P69 pasan a evidencias que faltaban (7.2 suficiencia de los datos y 9.1 hipótesis). P48 ahora usa datos de corriente. P14 y P60 se alejaron de las preguntas oficiales (otra redacción, 2Mg + O₂ → 2MgO).
  - Reasignaciones: P45 a explicación, P62 a uso; las preguntas de «predecir el siguiente valor» pasan a la afirmación N2.
  - Opciones igualadas: la correcta es la más larga en 19 de 70 (antes 34) y ninguna supera por más de 8 caracteres a la siguiente.
- **`assets/saber-juego.js`:** regenerado. **`sw.js`:** sigue en `ionom-v104` (el lote aún no se publica en `main`).
- **Pendiente:** el auditor sugiere que el próximo lote suba el peso de uso (30 %), baje indagación (40 %), añada más preguntas de nivel 3 y 4, modelos con figuras y las evidencias 5.6, 7.1, 8.2, 9.4 y 9.5. No se tocó `ionom-analytics.gs`.

---

## 19 de noviembre (31) — Banco Saber 11: lote 1 de química (70 preguntas, con más indagación)

El docente pidió llegar a unas 30 preguntas por tema del examen y por competencia, y reforzar sobre todo la **indagación**, que es lo más débil en las instituciones. Se empezó por química con el modelo del Marco de referencia del Icfes (2019) y el estilo del cuadernillo de preguntas (2021).

- **`assets/docente-datos.js` (bloque nuevo al final):** 70 preguntas originales tipo Saber en cinco temas: gases, soluciones, ácido-base, enlace y estequiometría. Por tema, 3 de uso comprensivo, 4 de explicación y 7 u 8 de indagación (en total 14 + 20 + 36). Cada una trae competencia, afirmación del Icfes, explicación y, en 25 casos, su tabla o su gráfica. Dos son de ciencia, tecnología y sociedad. Opciones del mismo largo y forma (la correcta es la más larga en 24 de 70, no en la mitad) y fórmulas sin paréntesis.
- **`assets/saber-juego.js`:** regenerado con `node herramientas/generar-saber-juego.js`.
- **`sw.js`:** `CACHE_NAME` de `ionom-v103` a `ionom-v104`.
- **Revisión hecha:** estructura, duplicados con el banco actual, competencia que asigna el sitio y cuentas de cada pregunta (proporciones, titulación, rendimiento). Pendiente: que el docente revise una muestra, sobre todo las de indagación.
- **Pendiente:** llegar a 30 por competencia en cada tema (faltan cerca de 12 de uso, 21 de explicación y 13 de indagación en gases, por ejemplo), y los demás temas de química (atómo, reacciones, mezclas y separación, cinética y equilibrio). No se tocó `ionom-analytics.gs`.
## 19 de noviembre (30) — Aviso de uso de IA según la Directiva 002 de 2026

El docente compartió la Directiva 002 de 2026 de la Secretaría General de Bogotá (uso de IA generativa en comunicaciones institucionales, radicada el 8 de octubre de 2026) y pidió aplicar a los sitios los arreglos que resultaran de revisarla. La directiva (numerales 3.4 y 4.1.8) pide declarar cuando la IA generó sustancialmente el texto de una pieza pública, y que en caso de duda se declare.

- **`assets/ionom-ui.js`:** el `<footer>` de todas las páginas agrega «Parte de este contenido fue generado con apoyo de inteligencia artificial y revisado y aprobado por el docente Harvey Bárcenas Morales.»
- **`sw.js`:** `CACHE_NAME` sube de `ionom-v103` a `ionom-v104` (el script está en la lista de archivos cacheados, así que sin subir la versión los celulares con la app instalada no lo verían). Probado con Playwright en cuatro páginas: aviso presente y sin errores.
- **Pendiente:** preguntar a rectoría o a la SED si el material del aula cuenta como «comunicación institucional»; mientras tanto se declara. No se tocó `ionom-analytics.gs`.

---

## 16 de noviembre (29) — Ajustes a termoquímica, cinética y equilibrio tras la auditoría

Un auditor experto en química verificó todos los cálculos de las tres guías nuevas (sin errores de cálculo) y señaló imprecisiones y vacíos para Saber 11. Las guías pasan a 2 páginas cada una.

- **Termoquímica:** entalpía bien definida (H es una propiedad; ΔH es el calor a presión constante), espontaneidad con los cuatro casos de signos y las condiciones de ΔG, ΔH «por mol de CH₄», NH₄NO₃ en las endotérmicas y nuevo recuadro de **calorimetría** (q ganado = −q cedido, con ejemplo de calor específico de un metal y ΔH por gramo).
- **Cinética:** velocidad con valor absoluto y coeficiente; la regla de los 10 °C matizada; catalizador «se regenera» y no cambia la posición del equilibrio; diagrama de energía redibujado sin rótulos montados y con ΔH rotulado; nuevo recuadro para leer gráficas de concentración contra tiempo; catalizador homogéneo y heterogéneo; intermediarios.
- **Equilibrio:** gráfica redibujada (A baja lo mismo que C sube, pero quedan distintas); Le Châtelier con Kc (sube o baja según sea endotérmica o exotérmica), igual número de moles de gas y gas inerte a presión constante; Kc de la reacción inversa y multiplicada, ejemplo heterogéneo, «en general» para Kc > 1; Haber con ~200 atm y catalizador de hierro; nueva **tabla ICE** con ejemplo (Kc = 64).
- **Pendiente:** el auditor sugirió además la relación de Arrhenius (solo cualitativa, ya mencionada) y más ejemplos de ICE. No se tocó `ionom-analytics.gs`.

---

## 16 de noviembre (28) — Tres guías nuevas y lo que faltaba de la auditoría

Para completar lo que el auditor señaló como faltante en las guías de IonNom.

- **Guías nuevas (1 página cada una, con logo y marca de agua):** `assets/guia-termoquimica.pdf` (calor, entalpía, exo y endotérmicas, calorimetría, entalpías de formación, ley de Hess), `assets/guia-cinetica.pdf` (velocidad, teoría de colisiones, factores, catalizadores, ley de velocidad con ejemplo) y `assets/guia-equilibrio.pdf` (equilibrio dinámico, Kc, Q, Le Châtelier, Haber). Cada una lleva su diagrama en SVG y ejemplos resueltos.
- **Páginas extra al final de tres guías:** Gases (teoría cinético-molecular, Graham, gas sobre agua y densidad), Enlace (geometría molecular y fuerzas intermoleculares, redes covalentes) y Tabla periódica (afinidad electrónica, grupo de los metales de transición y las dos tablas de electronegatividad). Esas guías pasan a 2 y 3 páginas.
- **`guia.html`:** ya son 12 pestañas y textos (también en `index.html`); `herramientas/generar-guias-pdf.js` incluye las nuevas; en celular las tablas se desplazan dentro de su recuadro (Enlace, Reacciones y Tabla se salían de la pantalla). Las páginas de Reacciones y de pH enlazan las guías nuevas.
- **Pendiente:** las páginas extra de Gases, Enlace y Tabla quedan con la mitad en blanco. No se tocó `ionom-analytics.gs`.

---

## 16 de noviembre (27) — Correcciones tras la auditoría de las guías

Un auditor independiente revisó las 9 guías descargables. Se corrigió lo verificable, sin agregar páginas a ningún PDF.

- **`guia.html` y `assets/guia-*.pdf`:**
  - **Nomenclatura:** ácidos oxácidos de P, As y B (3 H₂O, ácido orto-); párrafo del manganeso corregido (manganoso +2, mangánico +3, MnO₂ sin nombre tradicional, Mn₂O₇ anhídrido permangánico); nuevo recuadro con peróxidos, hidruros con nombre propio, sales hidratadas y más valencias variables; aclaración de «valencia en romano».
  - **Reacciones:** solubilidad de hidróxidos de Sr²⁺ y Ba²⁺ y sulfuros de alcalinotérreos (ya no contradice la hoja de ácidos); la neutralización da pH 7 solo con ácido y base fuertes; ejemplo redox en medio ácido (MnO₄⁻ y Fe²⁺) y cálculo de número de oxidación.
  - **Enlace:** qué pasa si ΔEN &lt; 1,7 (AlCl₃); punto de fusión alto en redes covalentes.
  - **Estequiometría:** fórmula empírica y molecular. **Gases:** R en mmHg. **Soluciones:** % m/m → M y propiedades coligativas; «masa (g)» en vez de «m» para no confundir con molalidad. **Ácidos:** pH de ácidos débiles con Ka, 25 °C y titulación con H⁺ que aporta. **Tabla:** bloque f como lantánidos y actínidos.
- **Pendiente (no se agregó para no alargar las hojas):** teoría cinético-molecular, ley de Graham y gases húmedos; geometría molecular y fuerzas intermoleculares en la hoja de enlace; afinidad electrónica y grupo de los metales de transición; unificar los valores de electronegatividad; hojas de termoquímica, cinética y equilibrio.
- No se tocó `ionom-analytics.gs`.

---

## 14 de noviembre (26) — Cada página de teoría enlaza su guía de referencia

El docente pidió que cada sección enlace la guía de referencia que le corresponde.

- **15 páginas** (`atomo`, `configuracion`, `enlace`, `estequiometria`, `moles`, `industria`, `balanceo`, `balanceo-avanzado`, `reacciones`, `gases`, `soluciones`, `ph`, `tabla`, `teoria`, `funciones`): recuadro «Guía de referencia» bajo el título con «Ver la guía →» (abre `guia.html` en la hoja correcta) y «⬇️ PDF». `configuracion` enlaza átomo y tabla periódica.
- No se enlazó `modelos.html` (teorías y modelos científicos en general), `simulador.html` ni los juegos, porque ninguna guía les corresponde con exactitud.
- **Pendiente:** no se tocó `ionom-analytics.gs`.

---

## 13 de noviembre (25) — Guía del átomo: tabla que se salía en el celular

Al revisar las últimas publicaciones se vio que en el celular la guía del átomo se podía mover hacia los lados (53 px de más) por la tabla «Partes del átomo».

- **`guia.html`:** esa tabla ahora está dentro de un recuadro con desplazamiento horizontal, como las demás tablas de la página. El PDF no cambia.
- **Pendiente:** no se tocó `ionom-analytics.gs`.

---

## 13 de noviembre (24) — Tabla periódica con símbolos en la guía

El docente notó el esquema de la tabla periódica «muy colapsado» (era una versión anterior, con la leyenda encima de la tabla).

- **`guia.html` y `assets/guia-tabla-periodica.pdf`:** la tabla ahora lleva el símbolo de los 118 elementos, la leyenda a la derecha sin tapar nada, lantánidos y actínidos rotulados (La y Ac en el grupo 3) y el dibujo más grande.
- **Pendiente:** no se tocó `ionom-analytics.gs`.

---

## 13 de noviembre (23) — Cuatro guías descargables nuevas: tabla periódica, enlace, reacciones y ácidos y pH

El docente pidió generar todas las hojas de referencia que faltaban. Con las cinco anteriores, `guia.html` queda con **nueve guías**, ordenadas como el curso.

- **Tabla periódica y propiedades periódicas** (`guia-tabla-periodica.pdf`): esquema de la tabla con bloques s, p, d y f y metaloides, periodos, grupos y familias, tendencias con flechas (radio, energía de ionización, electronegatividad, carácter metálico) y datos para recordar.
- **Enlace químico** (`guia-enlace.pdf`): estructuras de Lewis dibujadas (H₂O, NH₃, CO₂, N₂), pasos para escribirlas, regla del octeto y excepciones, los tres tipos de enlace en una tabla, cómo decidir cuál se forma (ΔEN < 0,4 apolar, 0,4 a 1,7 polar, ≥ 1,7 iónico, igual que `enlace.html`) y polaridad.
- **Reacciones y balanceo** (`guia-reacciones.pdf`): los seis tipos, balanceo por tanteo y algebraico con ejemplos, serie de reactividad, reglas de solubilidad y redox con el método ion-electrón.
- **Ácidos, bases y pH** (`guia-acidos-bases.pdf`): escala de pH dibujada con ejemplos, teorías de Arrhenius y Brønsted-Lowry, cálculos de pH y pOH, fuertes y débiles, neutralización e indicadores.
- **`guia.html`:** nueve pestañas; cada una con «Descargar PDF» e «Imprimir». **`herramientas/generar-guias-pdf.js`** genera los nueve PDF (hay que volver a correrlo si cambia `guia.html`).
- **Portada, `README.md`, `sw.js`:** textos actualizados y caché `ionom-v102`.
- **Verificación:** los cuatro PDF nuevos se revisaron como imagen; imprimiendo en A4 y carta, horizontal y vertical, cada uno sale en 2 páginas, sin hojas en blanco. Pantalla probada en computador y celular, sin errores ni desbordes.
- **Pendiente:** no se tocó `ionom-analytics.gs`. Las guías de mol y masa molar y de funciones inorgánicas no se hicieron aparte (ya están dentro de estequiometría y nomenclatura).

---

## 13 de noviembre (22) — Diagrama de Moeller completo en la guía del átomo

El docente pidió el diagrama de Moeller completo y escogió el estilo clásico de círculos de colores con flecha en zigzag.

- **`guia.html` (hoja «El átomo»):** diagrama en vectores con los 19 subniveles de 1s a 7p: s en rojo, p en verde, d en azul y f en naranja; el máximo de electrones (2, 6, 10, 14) sobre cada círculo y una flecha en zigzag con más espacio entre filas: baja por cada diagonal, da la vuelta a la izquierda, regresa con línea punteada a media altura y da la vuelta a la derecha para empezar la siguiente. Al lado, cómo usarlo, la leyenda de colores y la regla n + l (por qué el 4s va antes del 3d).
- **`assets/guia-atomo.pdf`:** regenerado; sigue en 3 páginas, sin hojas en blanco (probado en A4 y carta, horizontal y vertical).
- **Pendiente:** no se tocó `ionom-analytics.gs`.

---

## 13 de noviembre (21) — Dibujos de los modelos atómicos en la guía del átomo

El docente pidió gráficas o dibujos de los modelos, mostrando las partículas.

- **`guia.html`:** sobre la tabla de historia hay cinco dibujos en vectores (Dalton, Thomson, Rutherford, Bohr con niveles y fotón, cuántico con nube y orbitales), con leyenda de colores: protón rojo (+), neutrón gris y electrón azul (−). En «Partes del átomo» hay un esquema con núcleo, electrones y corteza rotulados.
- **`assets/guia-atomo.pdf`:** regenerado; sigue en 3 páginas, sin hojas en blanco.
- **Pendiente:** no se tocó `ionom-analytics.gs`.

---

## 13 de noviembre (20) — Quinta guía descargable: el átomo

El docente pidió una hoja más con historia del modelo atómico, partes del átomo, configuración electrónica y los números A, Z y n.

- **`guia.html`:** pestaña nueva «⚛️ Átomo» (ahora es la primera y la que se abre por defecto): tabla de los cinco modelos (Dalton, Thomson, Rutherford, Bohr y cuántico) con qué propuso, evidencia y límite; partes del átomo (carga, masa, ubicación, descubrimiento); A, Z y n⁰ con fórmulas, tres ejemplos e isótopos, isóbaros e isótonos; reglas de Aufbau, Pauli y Hund, capacidad de los subniveles, orden de Moeller, ejemplos, excepciones y los cuatro números cuánticos.
- **`assets/guia-atomo.pdf` (nuevo):** 3 páginas A4 horizontal con logo y marca de agua. `herramientas/generar-guias-pdf.js` ahora genera los cinco PDF.
- **Portada, `README.md`, `sw.js`:** textos actualizados y caché `ionom-v101`.
- **Verificación:** el PDF se revisó página por página, sin hojas en blanco.
- **Pendiente:** no se tocó `ionom-analytics.gs`.

---

## 13 de noviembre (19) — Guías descargables en PDF: estequiometría, gases y soluciones

El docente pidió que lo de referencia no fuera una página web sino **hojas de repaso en PDF**, como la guía de nomenclatura, fusionadas en «Guía descargable» y con los logos y la marca de agua de IonNom.

- **`guia.html` (ahora «Guías descargables»):** cuatro hojas con pestañas y su propio botón «⬇️ Descargar PDF» y «🖨️ Imprimir»: **Nomenclatura** (la que ya existía, intacta), **Estequiometría** (con el diagrama de gramos de A → moles de A → moles de B → gramos de B de la imagen que usa el docente en clase, redibujado en vectores; fórmulas, reactivo limitante, rendimiento, pureza), **Leyes de los gases** (las siete leyes, cuál usar, despejes de PV = nRT) y **Soluciones** (unidades, preparar, diluir, mezclar, titular, solubilidad).
- **PDF nuevos en `assets/`:** `guia-estequiometria.pdf`, `guia-gases.pdf`, `guia-soluciones.pdf` y `guia-nomenclatura-inorganica.pdf` regenerado. Todos en A4 horizontal con el logo arriba, la marca de agua de IonNom en el centro y el pie «Nombra con precisión. Comprende la química.» (la marca de agua y el logo también salen al imprimir desde el navegador).
- **`herramientas/generar-guias-pdf.js` (nuevo):** genera los cuatro PDF desde `guia.html`. **Hay que volver a correrlo cada vez que cambie `guia.html`**, porque los PDF son archivos fijos.
- **Menú, portada y `README.md`:** «Guía descargable» pasa a «Guías descargables»; se quitó la página `referencia.html` que se había hecho antes (ya no existe).
- **`sw.js`:** caché `ionom-v100`.
- **Pendiente:** no se tocó `ionom-analytics.gs`. Si se cambia el texto de una guía, regenerar los PDF.

---

## 13 de noviembre (18) — Simulaciones nuevas, pantalla completa y fotos con cita APA

El docente pidió animaciones y simulaciones como las de BioNom, con pantalla completa y fotos de bancos libres.

- **`assets/pantalla.js` (nuevo):** botón «⛶ Pantalla completa» en todas las simulaciones (modelos del átomo, enlace, gases, pH, soluciones, Haber, cilindro, laboratorio de enlace, orbitales 3D y mapa de calor de la tabla periódica). Se sale con el botón o Esc.
- **`assets/simx.js` (nuevo), 5 simulaciones:** titulación ácido-base (`ph.html`), pila galvánica y rapidez de reacción con choques efectivos (`reacciones.html`), curva de calentamiento del agua (`modelos.html`), cristal de NaCl en 3D (`enlace.html`).
- **`assets/sim10.js`:** los canvas se agrandan en pantalla completa.
- **`assets/fotos.js` y `fotos-datos.js`, 9 fotos** de Wikimedia Commons con cita APA: halita, sulfato de cobre, titulación, repollo morado, sodio, pila de Daniell, tabla periódica con muestras, hielo seco y amoníaco.
- **`sw.js`:** caché `ionom-v98`.
- **Pendiente:** el año de las fotos quedó «s. f.» (Wikimedia limitó la consulta); falta una foto de ensayo a la llama. No se tocó `ionom-analytics.gs`.

---

## 13 de noviembre (17) — Explicaciones propias en las preguntas con datos

El docente pidió explicaciones propias para las preguntas tipo Saber del juego. Las 13 preguntas con tabla o gráfica ya las tienen (`assets/docente-datos.js`, campo `exp`): leen los datos, hacen la cuenta y explican por qué se descarta cada idea equivocada. `juego.html` y el generador las usan cuando existen. `sw.js`: `ionom-v97`. Pendiente: las demás (unas 860) siguen con la explicación general; se escribirán por tema.

---

## 13 de noviembre (16) — Preguntas de indagación con tablas y gráficas

El docente pidió seguir con las preguntas de indagación que traen sus datos en una tabla o una gráfica, como la prueba Saber 11, también en el juego.

- **`assets/saber-icfes.js`:** nuevo dibujo de **gráficas** (líneas o barras) en SVG; una pregunta con `tabla` o `graf` se dibuja sola en la evaluación y en el juego.
- **`assets/docente-datos.js`:** 13 preguntas nuevas con datos: ley de Boyle (gráfica), Charles (tabla), solubilidad del nitrato de potasio (gráfica) y de la sal (tabla), pH de ácidos y bases (tabla), pH de la lluvia (gráfica), proceso Haber, magnesio y óxido (gráfica), limitante, radio atómico, enlace metálico, experimento de Rutherford y punto de ebullición según la altitud. Opciones del mismo largo.
- **`juego.html`, `assets/saber-juego.js`:** el generador las pasa al juego, que las muestra sobre la pregunta.
- **`sw.js`:** caché `ionom-v96`.
- **Verificación:** con Playwright, evaluación y juego muestran bien la tabla y la gráfica, sin errores.

---

## 12 de noviembre (15) — Estequiometría ya tiene su partida en el Juego

El docente pidió que Estequiometría también esté en el juego (antes solo se jugaba «Química en la industria» y «Mol y masa molar»).

- **`banco.js`:** nuevo `BANCO_ESTEQUIOMETRIA` con 46 preguntas: 40 de opción múltiple y 6 para calcular. Temas: razón molar, masa molar y moles, ruta gramos → moles → razón molar → gramos, factores de conversión, reactivo limitante (y cuánto sobra), rendimiento y pureza, y conservación de la masa. Siguen `estequiometria.html`: usan factores de conversión y no regla de tres. Opciones del mismo largo; ninguna correcta delatada por su tamaño.
- **`juego.html`:** nuevo botón «Estequiometría» en el nivel de Cálculos (n = 4), con su consejo de estudio, y partida de 20 preguntas con los formatos interactivos. Cada partida suma además 5 preguntas tipo Saber del tema (43 en el banco, 2 oficiales del Icfes).
- **`sw.js`:** caché `ionom-v95` (cambió `banco.js`).
- **Verificación:** con Playwright, la partida arranca con 20 preguntas (opción múltiple, calcular y Saber) y sin errores; capturas revisadas.
- **Pendiente:** el panel docente ya tenía el tema «Estequiometría»; no se tocó. `ionom-analytics.gs` no cambia.

---

## 12 de noviembre (14) — Las preguntas tipo Saber también entran al juego

El docente pidió que las preguntas tipo Saber 11 (con situación, tabla o figura) también salgan en el **juego**, en el tema que les corresponde.

- **`assets/saber-juego.js` (nuevo)** y **`herramientas/generar-saber-juego.js` (nuevo):** el generador pasa las preguntas Saber de `docente-datos.js` a un archivo compacto (861 preguntas) para no cargar todo el banco docente en el celular. Si cambian las preguntas del panel docente, hay que volver a correr `node herramientas/generar-saber-juego.js`.
- **`juego.html`:** en 20 de los 22 modos de juego (todos los temas; «todos» y «cazar errores» quedan igual a propósito), 5 de las 20 preguntas de cada partida son tipo Saber de ese tema, incluidas las oficiales del cuadernillo con su figura y crédito. Muestran la situación, tienen 120 s. (Estequiometría, que entonces no tenía partida, se agregó en la entrada (15).)
- **`sw.js`:** caché `ionom-v94` y `saber-juego.js` en la lista.
- **Verificación:** con Playwright, cada modo arranca con 5 preguntas Saber y sin errores; se revisaron capturas de una pregunta de indagación y de una oficial.
- **Pendiente:** explicaciones y pistas del juego son generales por competencia; falta escribir explicaciones propias.

---

## 12 de noviembre (13) — Contexto en todas las preguntas tipo Saber, más indagación y competencias bien marcadas

El docente pidió continuar con lo que había quedado pendiente de la revisión con el modelo basado en evidencias del Icfes: subir la proporción de preguntas de **indagación** (la competencia con más preguntas en la prueba Saber 11 y la más débil en los tres sitios) y, en IonNom, darle **contexto** a las preguntas tipo Saber que no lo tenían.

- **Contexto para 718 preguntas** que no lo tenían (todas las tipo Saber de IonNom ahora tienen uno). Es una situación corta y real, casi siempre colombiana, que no revela la respuesta. Ejemplos: la cal viva de las fincas, el óxido rojo de los ladrillos de Bogotá, la siderúrgica de Paz de Río, las salinas de Manaure, el ácido muriático de las ferreterías, la planta de fertilizantes de Cartagena.
  - En `assets/docente-datos.js` se llenó el campo `ctx`.
  - En `banco.js` (preguntas de átomo, enlace, pH, gases, soluciones, modelos e industria) se agregó el campo `ctx`. El panel docente lo muestra; el juego lo ignora.
- **Etiquetas de competencia corregidas:** de 102 preguntas marcadas como «indagación», 90 pedían un nombre, una fórmula, unos coeficientes o una masa molar (son de **uso comprensivo**), 9 pedían explicar (son de **explicación**) y solo 3 eran de verdad indagación. Por eso la cifra de indagación de la sesión (11) estaba inflada.
- **166 preguntas nuevas de indagación** (98 en una primera parte y 68 en una segunda), para que **cada tema tenga al menos 8**, contando las oficiales del Icfes. Piden analizar datos, controlar variables, evaluar predicciones y reconocer cómo se construyó un conocimiento (Lavoisier, Priestley, Proust, Rutherford, Thomson, Boyle, Mendeléiev, Haber).
- **Resultado:** 1010 preguntas tipo Saber, todas con contexto: uso 45 %, explicación 37 %, indagación **18 %** (antes de esta sesión, la real era menos del 2 %). Ninguna tiene la correcta delatada por su largo.
- **`assets/docente-app.js`:** un título de sección («Cazar errores», «Preguntas abiertas») ya no queda solo al final de una hoja: pasa a la siguiente junto a su contenido.
- **`sw.js`:** caché `ionom-v93` (cambió `banco.js`).
- **Verificación:** con Playwright, evaluaciones de nomenclatura y de balanceo, reacciones y mol: los contextos salen en cada pregunta, la doble columna queda llena, la matriz coincide con el examen y el juego carga sin errores.

---

## 12 de noviembre (12) — Doble columna sin huecos y distractores al estilo del Icfes

El docente pidió dos cosas: (1) que las evaluaciones impresas no dejen columnas en blanco y aprovechen la doble columna aunque algunas preguntas sean largas por sus tablas, figuras o contexto; y (2) revisar los bancos de preguntas tipo Saber y los del juego con el modelo basado en evidencias del Icfes, inspirado en el cuadernillo de 2026, y hacer los ajustes necesarios.

- **`saber-icfes.js` (el mismo archivo en los tres sitios): nuevo acomodador de doble columna** (`colocar`). Antes las preguntas iban en columnas CSS «balanceadas» (ChromaNom, BioNom) o en filas de a dos (IonNom), y una pregunta larga dejaba la otra columna vacía. Ahora:
  - hay dos columnas reales que se llenan en orden: primero la izquierda hasta abajo y luego la derecha;
  - si una pregunta no cabe en el hueco que queda, se adelanta una de las siguientes (hasta 6 más allá) que sí quepa, y al final se **renumeran** todas en el orden en que quedaron;
  - la clave, la matriz de competencias y la hoja de respuestas usan ese mismo orden final (verificado: el número de cada pregunta coincide en examen, clave y matriz);
  - una pregunta con figura que no cabe por poco reduce su figura (hasta el 60 %);
  - una pregunta muy alta (tabla ancha o figura grande) se prueba a todo el ancho, donde ocupa menos alto;
  - al terminar las preguntas, las dos columnas quedan parejas, y si sobra una sola pregunta va a todo el ancho;
  - las tablas del cuadernillo se ajustan al ancho de la columna;
  - la matriz de competencias se parte en tablas de 8 filas para que no se salga de la hoja.
- **`assets/docente-app.js`:** la evaluación usa el acomodador y se renumera; las preguntas con figura ya no van a todo el ancho; el paso final que «sube» contenido a la hoja anterior ahora sube las preguntas de una en una y no el bloque de dos columnas entero; la cita de créditos va justo después de las preguntas tipo Saber (antes quedaba sola en una hoja).
- **Revisión de los bancos con el modelo del Icfes.** El defecto más grave que se encontró fue que en muchas preguntas la opción correcta era la más larga y detallada, y las incorrectas eran cortas y obviamente falsas («No pasa nada», «Producen nieve»). Así el estudiante acierta por descarte sin usar la competencia. Las preguntas del Icfes tienen opciones del mismo largo y estructura, y cada distractor representa un error típico de razonamiento. Se reescribieron **los distractores de 595 preguntas** (no se tocó la correcta ni el enunciado) para que sean del mismo largo, tengan la misma forma («Sí, porque…/No, porque…», «Porque…») y sean errores plausibles:

| | Saber: correcta delatada por su largo (antes → ahora) | Juego (antes → ahora) |
|---|---|---|
| BioNom | 242 → 0 | 94 → 0 |
| ChromaNom | 96 → 0 | 53 → 0 |
| IonNom | 63 → 0 (más 6 que vienen del juego) | 41 → 0 |

  Se midió con la regla: la correcta es la más larga, mide más de 1,6 veces el promedio de las otras y les saca más de 15 caracteres. El cambio se aplicó directamente en los archivos de datos, buscando cada pregunta por su contexto y su enunciado.
- **`assets/docente-datos.js`** (63 preguntas tipo Saber) y **`banco.js`** (41 preguntas de átomo, enlace, pH, soluciones y demás, que usan el juego y el panel docente).
- **`sw.js`:** caché `ionom-v92` (cambió `banco.js`, que se sirve desde la caché).
- **Verificación:** con Playwright, evaluaciones de 14 y 16 preguntas: las columnas quedan llenas, la última pregunta suelta va a todo el ancho y la numeración coincide con la matriz. El juego y el panel docente cargan sin errores.
- **Pendiente:** 718 preguntas tipo Saber de IonNom siguen sin contexto (situación, tabla o gráfica). Son sobre todo preguntas de nomenclatura y de conceptos, y en la prueba real todas tienen contexto. Por eso las evaluaciones prefieren las que sí lo tienen. Escribirles contexto es el siguiente paso grande para acercar IonNom al modelo del Icfes.

---

## 12 de noviembre (11) — Preguntas oficiales del Icfes y modelo basado en evidencias en las evaluaciones

El docente compartió el *Cuadernillo de preguntas Saber 11.º, Prueba Ciencias Naturales* del Icfes (2026) y pidió usar sus preguntas, dando el crédito, y revisar que las preguntas del juego y sobre todo de las herramientas docentes sigan el **modelo basado en evidencias** de la prueba (competencias → afirmaciones → evidencias) para fortalecer esas competencias. También pidió decidir qué pregunta va en cuál de los tres sitios.

**Diagnóstico de los bancos tipo Saber (antes de esta sesión).** La competencia de cada pregunta se tomó de su marca (`c`) o, si no la tenía, se estimó por el enunciado:

| Competencia (Icfes) | En la prueba real (cuadernillo 2026) | ChromaNom | IonNom | BioNom |
|---|---|---|---|---|
| Uso comprensivo del conocimiento científico | 26 % | 60 % | 39 % | 68 % |
| Explicación de fenómenos | 36 % | 28 % | 46 % | 29 % |
| Indagación | 38 % | 12 % → 19 % con las nuevas | 14 % | 3 % → 7 % con las nuevas |
| Preguntas sin contexto (situación, tabla o gráfica) | 0 | 0 | 610 de 736 | 0 |

La indagación (analizar datos, controlar variables, evaluar predicciones, sacar conclusiones) es la competencia con más preguntas en la prueba y la más débil en los tres sitios.

- **Reparto de las 50 preguntas del cuadernillo:** biología → BioNom (17: preguntas 5, 10, 11, 12, 16, 20, 21, 24, 34, 36, 38, 39, 40, 44, 46, 47 y 49); química general e inorgánica → IonNom (17: 1, 2, 3, 4, 7, 8, 15, 18, 19, 23, 27, 28, 29, 30, 33, 35 y 37); química orgánica → ChromaNom (2: 41 y 50). Las 14 de física (6, 9, 13, 14, 17, 22, 25, 26, 31, 32, 42, 43, 45 y 48) no se usan porque ningún sitio trabaja física.
- **`saber-icfes.js` (nuevo, el mismo archivo en los tres sitios):** guarda las tres competencias de la prueba y sus afirmaciones oficiales; da la competencia y la afirmación de cada pregunta (la que trae marcada o, si no la trae, una estimada por el tipo de tarea del enunciado); escoge las preguntas de la evaluación **repartidas entre las tres competencias** (meta cercana al cuadernillo: 30 % uso, 35 % explicación, 35 % indagación), con prioridad a las preguntas oficiales (hasta la mitad de la prueba) y a las que tienen contexto; y arma las figuras, el crédito de cada pregunta oficial y la **matriz de la evaluación** (número, competencia, afirmación, componente y fuente, sin respuestas).
- **Preguntas oficiales:** se copian **sin cambios** (los términos de uso del Icfes prohíben transformarlas), con sus opciones en el orden original (no se barajan, así coinciden con la clave del Icfes), las figuras recortadas del cuadernillo y debajo el crédito «Pregunta N del Cuadernillo de preguntas Saber 11.º, Prueba Ciencias Naturales (Icfes, 2026). Uso académico, sin ánimo de lucro.». Al final de la evaluación sale la cita completa del cuadernillo.
- **Figuras:** cada imagen lleva su tamaño fijo; sin eso, la paginación medía la hoja antes de que la imagen cargara y la figura se salía de la hoja (se vio en la prueba con Playwright).
- **`assets/icfes-datos.js` (nuevo):** 17 preguntas oficiales repartidas en los temas: Teorías, leyes, modelos y datos (1, 4, 7, 29, 33, 35); Soluciones (3, 8, 15, 28, 30); Estequiometría (2, 18); Tipos de reacción (37); Configuración electrónica (23); Gases (27); Átomo (19). Cada una con explicación de IonNom (no es del Icfes). Imágenes en `assets/icfes/`.
- **`assets/docente-app.js` y `docente.html`:** la evaluación usa la selección por competencias y prefiere las preguntas con contexto. Casillas nuevas en «4 · Evaluación»: **«Priorizar preguntas oficiales del Icfes»** (marcada) y **«Anexar matriz de competencias»** (sin marcar; hoja aparte, sin respuestas, porque los estudiantes también entran a esa página).
- **`sw.js`:** caché `ionom-v91` y los dos archivos nuevos en la lista.
- **Verificación:** con Playwright, evaluación de Modelos, Soluciones, Estequiometría y Gases con 12 preguntas: salen las oficiales con figuras y crédito, la matriz con competencia, afirmación y componente, y sin errores.
- **Pendiente:** 610 de las 736 preguntas tipo Saber de IonNom no tienen contexto (son preguntas directas, sobre todo de nomenclatura), y en la prueba real todas lo tienen. Por eso, mientras no se escriban más preguntas con situación, tabla o gráfica, las evaluaciones de IonNom saldrán con muchas preguntas oficiales. Las preguntas del juego (nomenclatura) no se cambiaron.

---

## 10 de noviembre (10) — `extras.js` y `retos.js` compartidos con BioNom

Para completar el panel docente de BioNom, que ahora usa los mismos archivos:

- **`assets/extras.js`** (igual en los tres sitios): acepta un ajuste opcional, `window.EXTRAS_SITIO`, que BioNom usa para hablar de biología y hacer el criptograma con codones del código genético. **En IonNom no cambia nada.** En las actividades del taller, el ícono del ahorcado pasó de 🪢 a 🔠.
- **`assets/retos.js`:** nueva función `RETOS.armarCrucigrama` (crucigrama con semilla) e ícono 🔠 en el ahorcado del módulo.
- **`sw.js`:** la caché pasa a `ionom-v90`.
- **Verificación:** con Playwright, el panel docente sigue con «Criptograma químico» y «El detective químico» y no hay errores.

---

## 10 de noviembre (9) — Juego: 3 intentos con pistas progresivas; crucigrama y sopa de letras

El docente pidió revisar que en todos los juegos el estudiante tenga siempre 3 oportunidades para responder, con pistas progresivas que no regalen la respuesta, y que al final se explique completa la respuesta correcta. También pidió integrar como secciones del juego crucigramas de 10 palabras, sopas de letras de 10 palabras y ahorcado, con un tiempo proporcional a la dificultad de cada uno. Aclaró que cada sitio es único: los bancos de preguntas y de palabras no se comparten, solo las reglas.

- **`assets/retos.js`** (archivo nuevo; el mismo en ChromaNom, IonNom —en `assets/`— y BioNom). Solo tiene **reglas**, ningún banco: cada sitio le pasa su propio banco de preguntas y su propio `BANCO_AHORCADO`.
  - **3 intentos con pistas progresivas:**
    - 1.er error → la opción elegida se descarta y aparece la pista 1, la más general (qué revisar).
    - 2.º error → pista 2, más concreta.
    - 3.er error → se cierra la pregunta con la explicación completa y la lista de intentos equivocados.
    - Las pistas salen de las pistas propias de la pregunta o de su explicación, con las palabras de la respuesta tapadas (▢▢▢). Se verifica que ninguna pista contenga la respuesta.
    - Puntos: 100 % al primer intento, 50 % al segundo y 20 % al tercero.
    - Excepción: si la pregunta solo tiene 2 o 3 opciones, hay un intento menos que opciones (en verdadero/falso, un solo intento), porque si no, la última oportunidad sería regalada.
  - **Crucigrama de 10 palabras:** palabras conectadas, sin palabras «accidentales» en los cruces. Hay 3 comprobaciones: después de cada una, las palabras que siguen mal reciben la pista siguiente, y en la segunda se regala su primera letra. Puntos por palabra: 10, 5 y 2. Al final, cada palabra con su explicación (sus 3 pistas).
  - **Sopa de letras de 10 palabras:** el estudiante no ve la palabra sino su pista y el número de letras. Puede pedir hasta 3 pistas por palabra; con la tercera parpadea la primera letra en la cuadrícula. Se marca arrastrando o tocando la primera y la última letra. Cada palabra aparece una sola vez.
  - **Tiempo proporcional a la dificultad**, con su propio reloj:
    - Crucigrama: 22 s por palabra + 4 s por letra (entre 4 y 15 min; con 10 palabras, unos 9 a 11 min).
    - Sopa: 20 s por palabra + 2 s por letra + el tamaño de la cuadrícula (unos 6 a 8 min).
    - Ahorcado: 45 s + 10 s por letra distinta + 2 s por letra (entre 1:15 y 4 min por palabra).
  - Los paneles del crucigrama y de la sopa tienen fondo claro propio, así que se leen bien también en modo oscuro.
- **`juego.html`:**
  - Todos los tipos de pregunta tienen ahora hasta 3 intentos con pista. Antes, nombre por opción múltiple, estado de oxidación, nombre → fórmula, equilibrio de cargas, clasificar reacción y mol/masa molar daban un solo intento; la cadena de reactividad y el balanceo daban 2. Los que ya tenían 3 solo decían «intenta de nuevo»; ahora dan pista.
  - Las pistas de cada tipo:
    - **Compuestos:** la pista 1 es la regla del grupo («Recuerda: [anión]-uro de [metal]…») y la 2 sale de la explicación del compuesto con el nombre tapado.
    - **Tabla periódica:** periodo y grupo, y luego la categoría o la configuración.
    - **Átomo y enlace:** la explicación con la respuesta tapada; en «ordenar» y «relacionar» se tapan también los elementos, para no dar el orden.
    - **Balanceo:** cómo contar átomos y, en la 2, solo el primer coeficiente.
    - **Mol:** la masa molar y cómo armar el factor de conversión.
  - El botón «💡 Pista» de la escritura mostraba la explicación con el nombre completo. Ahora muestra la pista que corresponde al intento.
  - Nuevos grupos **🔤 Crucigrama** y **🔍 Sopa de letras**: 2 rondas de 10 palabras del banco del Ahorcado de IonNom (`assets/bancos-extra.js`), sin repetir palabras entre rondas. Son 20 palabras = 20 preguntas y 40 puntos, como las demás partidas. Lo que se envía a la hoja también cuenta 20.
  - El **Ahorcado** ya no tiene 3 minutos fijos: el tiempo depende de la palabra.
- **`sw.js`:** la caché pasa a `ionom-v89`, con `assets/retos.js` en la lista y servido «red primero». No se tocó `banco.js`.
- **Verificación:** con Playwright se fallaron preguntas de todos los tipos de los grupos y aparecieron la pista 1, la 2 y la explicación final. Las dos rondas de crucigrama terminan en «de 20 preguntas», y no hay errores en `juego.html` ni en `docente.html`.
- **Pendiente:** ningún paso manual; no se tocó `ionom-analytics.gs`.

---

## 6 de noviembre (8) — Detective: botón «Revelar pista» en vez de la lupa fija

A pedido del docente, la lupa 🔍 ya no va fija al final de cada párrafo.

- **Se quitó el nivel «Con pistas».** Las hojas quedan con «Guiado» y «Sin pistas».
- **Modo clase, botón «🔍 Revelar pista»:**
  - Lleva la vista al siguiente párrafo con errores pendientes, lo resalta y le pone encima una lupa que dice «Aquí hay N errores».
  - La lupa se actualiza a medida que encuentran los errores.
  - La barra cuenta las «Pistas usadas».
- `assets/extras.js` es el mismo archivo que en ChromaNom. Los estilos están en `docente.html`.
- **`sw.js`:** la caché pasa a `ionom-v88`.
- **Verificación:** probado sin errores; las 21 historias caben en los dos niveles.

---

## 6 de noviembre (7) — Detective químico: párrafos por tema y tres niveles de apoyo

Le dieron al docente esta retroalimentación sobre «El juego de las cartas de elementos»: varias tendencias periódicas juntas en un párrafo corto saturan al estudiante, y las afirmaciones densas cuestan de identificar sin guía.

- **Historias** (`assets/bancos-extra.js`):
  - Frases de transición que anuncian el tema de cada párrafo, con un máximo de 3 puntos dudosos por párrafo.
  - «El juego de las cartas de elementos» se reescribió: radio atómico, energía de ionización y electronegatividad van en párrafos distintos, y cada tendencia lleva su causa.
- **`assets/extras.js`** (igual que en ChromaNom):
  - La historia se muestra en párrafos.
  - Nuevo «Nivel de apoyo»:
    - **guiado:** frases sospechosas numeradas; el estudiante marca ✔ o ✘ en una tabla y corrige;
    - **con pistas:** 🔍 errores por párrafo;
    - **experto:** solo el total.
  - Tabla de respuestas con «¿Por qué estaba mal?».
  - En el modo clase, al tocar una frase correcta aparece «✔ Esta frase está bien».
  - El ajuste de tamaño de la hoja ya no deja la tabla encima del pie.
- **`docente.html`:** estilos nuevos.
- **`sw.js`:** la caché pasa a `ionom-v87`.
- **Verificación:** las 21 historias × 3 niveles × hoja y clave caben, el modo clase funciona y no hay errores.

---

## 6 de noviembre (6) — Material para 20 versiones distintas y actividades dentro de los talleres

El docente pidió dos cosas:
1. Material suficiente para **hasta 20 versiones distintas**.
2. Que las actividades puedan ir **dentro de los talleres**.

`assets/extras.js` y `assets/sopa.js` son los mismos archivos que en ChromaNom.

- **20 versiones distintas:**
  - **Reparto «en mazo»:** las palabras y frases del Ahorcado, la Sopa y el Criptograma se reparten como un mazo de cartas, así que 20 versiones usan todo el banco por igual y no repiten el mismo grupo de palabras.
  - **Mapa conceptual:** ninguna combinación de recuadros en blanco se repite mientras queden combinaciones.
  - **Detective:**
    - Nueva opción «🎲 Todas las de …»: cada versión trae otra historia del grupo.
    - Cuando una historia se repite, sale con otros errores.
- **Actividades dentro del taller:**
  - En «Trabajo práctico» hay casillas nuevas: Sopa de letras, Ahorcado con pistas, Criptograma, Mapa conceptual con huecos y Detective químico. Cada una muestra cuánto material hay para los temas marcados.
  - Las actividades van después de los ejercicios, en el taller y en la guía. Cada versión trae otras palabras, frases, historia y mapa.
  - Código:
    - `bloquesActividades()` en `assets/docente-app.js`;
    - `window.ACT_TALLER` en `assets/extras.js`;
    - `ACT_TEMA_GRUPO` en `assets/bancos-extra.js`, para el tema «Cadena de reactividad».
- **`sw.js`:** la caché pasa a `ionom-v86`.
- **Verificación:** probado con Playwright, sin errores:
  - taller de «Ácidos, bases y pH» con 20 versiones y las cinco actividades;
  - las 20 versiones son distintas;
  - ninguna de las 142 hojas se desborda.

---

## 6 de noviembre (5) — Al menos 20 palabras por categoría y más historias del Detective

El docente pidió al menos 20 palabras por categoría en la sopa de letras, y lo mismo para las demás actividades. El Ahorcado, la Sopa y el Criptograma usan el mismo banco (`assets/bancos-extra.js`), así que se ampliaron los tres a la vez.

- **`BANCO_AHORCADO`:**
  - Pasó de 89 a **162 palabras**, todas con 3 pistas tomadas de las páginas del sitio.
  - Palabras por categoría:

    | Categoría | Antes | Ahora |
    |---|---|---|
    | Átomo y configuración | 16 | 22 |
    | Tabla periódica y enlace | 13 | 22 |
    | Nomenclatura | 10 | 24 |
    | Reacciones y pH | 15 | 25 |
    | Mol, estequiometría e industria | 13 | 23 |
    | Gases y soluciones | 16 | 24 |
    | Modelos y datos | 6 | 22 |

  - En la sopa, cada categoría tiene ahora 21 palabras o más.
  - El Criptograma tiene ahora 21 frases o más por categoría.
- **`DETECTIVE`:**
  - 2 historias nuevas por categoría: **21 historias**, 3 por categoría.
  - Cada categoría reúne 24 puntos dudosos.
- **`sw.js`:** la caché pasa a `ionom-v85`.
- **Verificación:** probado con Playwright, sin errores:
  - los conteos en las pestañas;
  - una sopa por cada categoría;
  - las 21 historias en una hoja carta, en la hoja y en la clave;
  - el modo clase;
  - el Juego.

---

## 6 de noviembre (4) — Criptograma químico, mapa conceptual con huecos y detective químico

Tres actividades nuevas que propuso el docente, en el generador docente (`assets/extras.js`, el mismo archivo que en ChromaNom). Todas tienen hoja carta con logo, Nombre / Curso / Fecha, marca de agua y pie, versiones con clave y modo clase con pantalla completa.

- **🔐 Criptograma químico.**
  - La frase es una palabra clave con su definición, tomada del banco del Ahorcado.
  - Cada letra se cifra con el número atómico Z de un elemento cuyo símbolo empieza por esa letra; el estudiante descifra con la tabla periódica.
  - Opciones: rango de Z, letras con número fijo o variable, y frases por hoja.
  - Modo clase: casillas para escribir, «Comprobar», «Revelar una letra» y «Revelar la frase».
- **🗺️ Mapa conceptual con huecos.**
  - Usa el esquema de cada uno de los 23 temas, con sus conectores.
  - Se eligen los recuadros en blanco (ramas, ejemplos, la mitad o casi todos), con o sin banco de palabras.
  - Modo clase: se toca un concepto y luego su recuadro.
- **🕵️ El detective químico.**
  - 7 historias nuevas en `assets/bancos-extra.js` (`DETECTIVE`), una por grupo de temas:
    - la maqueta del átomo;
    - un recorrido por la tabla periódica;
    - las etiquetas del laboratorio;
    - la práctica de reacciones y pH;
    - la visita a la cementera;
    - de Cartagena a Bogotá;
    - el experimento de la jeringa.
  - Cada historia tiene 8 puntos dudosos; cada versión elige al azar cuáles salen con error (3 a 6).
  - Hoja con líneas para corregir; clave con los errores y sus correcciones.
  - Modo clase: se toca cada frase con error y aparece la corrección.

**Verificación (Playwright):**
- las hojas cumplen la marca del sitio y caben en la carta, y los 23 mapas caben;
- los tres modos clase funcionan;
- en un celular en horizontal quedan en pantalla completa y piden el giro;
- no hubo errores en consola.

`sw.js` pasa a `ionom-v84` (`assets/extras.js` se sirve primero desde internet).

---

## 6 de noviembre (3) — Marca del sitio en todas las hojas y pantalla completa en todo lo que se proyecta

Reglas que pidió el docente para todo el material:
1. lo que se proyecta debe tener pantalla completa;
2. toda hoja impresa debe llevar arriba el logo con los espacios de Nombre y Curso, y el logo como marca de agua.

**Hojas del Ahorcado y de la Sopa** (`assets/ahorcado.js`, `assets/sopa.js`):
- Llevan el encabezado de los crucigramas: logo de IonNom, título, instrucciones, versión y la línea de Nombre, Curso y Fecha.
- Llevan la marca de agua y el pie con la licencia.
- Si una hoja no cabe en la carta, se ajusta sola (letra de las pistas y casillas de la sopa).
- La marca del sitio queda en `assets/bancos-extra.js` (`HOJA_SITIO`).

**Pantalla completa:**
- **Crucigrama «Resolver»** (`assets/crucigrama.js`): botón nuevo. No borra lo escrito y gira a horizontal, con la cuadrícula a la izquierda y las pistas a la derecha.
- **Ahorcado del Juego** (`juego.html`): botón nuevo que pone en pantalla completa toda la página del Juego.
  - Se mantiene al pasar de palabra.
  - En horizontal oculta la barra del sitio, las tarjetas de estadísticas y la instrucción.
  - Deja el marcador (puntos, racha y tiempo) arriba y el tablero en dos columnas.
- **Ahorcado y Sopa del generador:**
  - Respaldo para iPhone: el tablero se fija a toda la ventana.
  - Corregido: al entrar uno en pantalla completa, el otro liberaba el giro a horizontal.

**Verificación (Playwright):**
- Las hojas tienen logo, marca de agua, pie y línea de nombre, y ninguna se pasa de la carta.
- En un celular en horizontal (844 × 390), el crucigrama, el ahorcado, la sopa y el Juego quedan en pantalla completa, piden el giro y todo queda a la vista.
- No hubo errores en consola.

`sw.js` pasa a `ionom-v83`.

---

## 6 de noviembre (2) — Sopa de letras en el generador docente (para imprimir y modo clase)

El docente eligió la sopa de letras como nueva actividad imprimible y en pantalla.

**Pestaña nueva «🔍 Sopa de letras» en `docente.html`** (código en `assets/sopa.js`, el mismo archivo que en ChromaNom).
- **Palabras:** usa las 89 palabras del Ahorcado con sus pistas, por grupos de temas. Los grupos y el nombre del sitio quedan ahora en `assets/bancos-extra.js` (`AHORCADO_GRUPOS`).
- **Opciones:** de 4 a 16 palabras; cuadrícula de 12, 14 o 16; direcciones fáciles (→ ↓), medias (también diagonales) o difíciles (también al revés); el estudiante ve la pista 1, 2 o 3, o la lista de palabras.
- **Verificación:** cada palabra aparece una sola vez en la cuadrícula; si no, la sopa se vuelve a armar.
- **Hoja carta:** pistas numeradas con el número de letras y una línea para la respuesta. Hasta 40 versiones, con clave a color y código para volver a generarlas.
- **Modo clase:**
  - se marca arrastrando, o tocando la primera y la última letra;
  - al acertar, la palabra se pinta y su pista queda con ✓;
  - marcador de dos equipos, «Revelar todas» y «Otra sopa»;
  - pantalla completa que gira el celular a horizontal.

**Verificación (Playwright):**
- en las tres dificultades, cada palabra aparece exactamente una vez;
- la hoja cabe en una página carta;
- el modo clase reconoce el arrastre y los dos toques;
- en un celular en horizontal todo cabe;
- no hubo errores en consola.

`sw.js` pasa a `ionom-v82`: `assets/sopa.js` se sirve primero desde internet.

---

## 6 de noviembre — Ahorcado en pantalla completa: gira a horizontal en el celular

El docente pidió que la pantalla completa del modo clase del Ahorcado girara sola a horizontal en el celular.

**Fallo corregido.** La pantalla completa se aplicaba al tablero, que se redibuja con cada letra, así que se cerraba sola al tocar la primera letra. Ahora se aplica a `#ah-play`, que no se redibuja, y se mantiene durante toda la partida.

**Cambios en `assets/ahorcado.js` y `docente.html`:**
- Al entrar en pantalla completa se pide el giro a horizontal (`screen.orientation.lock`); al salir, el giro se libera.
- El botón cambia a «✕ Salir de pantalla completa».
- En un celular en horizontal se usan dos columnas: a la izquierda el muñeco, los fallos y las pistas; a la derecha la palabra, el teclado y los botones. Todo cabe sin desplazarse.

**Verificación.** Probado con Playwright simulando un celular en horizontal (844 × 390): la pantalla completa se mantuvo mientras se jugaba, se pidió el giro y se liberó al salir, y no hubo errores. `sw.js` pasa a `ionom-v81`.

**Límite.** En iPhone, Safari no permite poner en pantalla completa ni girar una parte de la página: ahí hay que girar el celular a mano. En Android (Chrome) y en tabletas sí funciona.

---

## 5 de noviembre (10) — Corrección: el Ahorcado mostraba «0 palabras» en el celular

El docente reportó que en su celular la pestaña Ahorcado del generador decía «0 palabras» en todos los temas.

**Causa.** Las palabras del Ahorcado, y también las de Cazar errores, estaban dentro de `banco.js`. `sw.js` guarda ese archivo con prioridad en la caché, así que un celular que ya tenía el sitio siguió usando la copia vieja, sin esas palabras, hasta que alguien tocara «Actualizar» en el aviso de nueva versión. Lo mismo les habría pasado a los estudiantes en el Juego, en los grupos Ahorcado y Cazar errores.

**Corrección.**
- **Archivo propio:** los dos bancos pasan a `assets/bancos-extra.js`, que cargan `juego.html` y `docente.html`. `sw.js` sirve ese archivo y `assets/ahorcado.js` **primero desde internet**, y solo usa la caché si no hay conexión. Como el archivo es nuevo, los celulares lo descargan de inmediato aunque no toquen «Actualizar», y los cambios futuros también llegan solos.
- **Aviso:** si por algún motivo no cargan las palabras, la pestaña lo dice con claridad en lugar de mostrar «0 palabras».
- `sw.js` pasa a `ionom-v80`.

---

## 5 de noviembre (9) — Ahorcado en el generador docente: para imprimir y para proyectar en clase

El docente pidió llevar el Ahorcado del Juego al generador docente, en versión para imprimir y en versión interactiva para la clase.

**Pestaña nueva «🪢 Ahorcado» en `docente.html`** (código en `assets/ahorcado.js`). Usa el mismo banco del Juego (`BANCO_AHORCADO`, 89 palabras con 3 pistas cada una).

1. **Temas:** siete grupos que se pueden combinar:
   - átomo y configuración;
   - tabla periódica y enlace;
   - nomenclatura;
   - reacciones y pH;
   - mol, estequiometría e industria;
   - gases y soluciones;
   - modelos y datos.
2. **Hoja para imprimir (carta):**
   - De 4 a 16 palabras, 8 por hoja.
   - Cada palabra trae un patíbulo para ir dibujando, el número de letras, las pistas (3, 2 o 1, a elección del docente), una casilla por letra y el abecedario para tachar.
   - Instrucciones en la primera hoja y espacio para nombre y curso.
   - Hasta 40 versiones paralelas con otras palabras, y hojas de clave al final con el código para volver a generarlas otro día.
3. **Modo clase (📽️), para proyectar:**
   - Patíbulo y letras grandes.
   - Teclado en pantalla; en el computador también funciona el teclado físico.
   - Botones para mostrar la pista siguiente, revelar la palabra y pasar a la siguiente.
   - Marcador de dos equipos y botón de pantalla completa.
   - Al terminar la lista se puede empezar otra ronda con palabras nuevas.

**Verificación (Playwright):**
- la hoja cabe en una página carta;
- la clave muestra las palabras;
- el modo clase respondió al teclado, a las pistas, a revelar, a siguiente y al marcador;
- 2 versiones de 12 palabras se imprimieron en 8 páginas (4 de hojas y 4 de clave);
- no hubo errores en consola.

`sw.js` pasa a `ionom-v79`.

---

## 5 de noviembre (8) — Ahorcado con 3 pistas en el Juego

Los estudiantes pidieron un tipo de juego especial: el ahorcado con 3 pistas.

**Grupo nuevo «🪢 Ahorcado» (`juego.html`).**
- Cada partida tiene 20 palabras al azar de un banco de 89 palabras clave del sitio (`BANCO_AHORCADO` en `banco.js`). Cubre el átomo, la configuración, la tabla periódica, el enlace, la nomenclatura, las reacciones, el pH, el mol, la industria, los gases, las soluciones y los modelos.
- **Pistas:** al empezar se ve la pista 1, que es general. El estudiante puede pedir la 2 y la 3, que es la más reveladora. Todas las pistas usan solo lo que explican las páginas del sitio.
- **Fallos y puntaje:** con 6 fallos se completa el muñeco. Si adivina con 1 o 2 pistas gana 2 puntos; si usó las 3, gana 1 punto. Al final se muestra la palabra.
- **Teclado:** en pantalla, con la Ñ. En el computador también funciona el teclado físico. Las tildes no cuentan: la A descubre también la Á.
- **Tiempo:** 3 minutos por palabra.
- **Modo Estudiante:** funciona como cualquier otro grupo. El puntaje, las rachas y el reporte al docente se registran igual, y las palabras falladas quedan en el repaso de errores.

**Verificación.** Se probó con Playwright en un celular de 390 px:
- se ganó una palabra con las 3 pistas usando el teclado físico, y dio 1 punto;
- se perdió otra con los botones en pantalla, y no sumó puntos;
- no hubo desbordes ni errores en consola.

`sw.js` pasa a `ionom-v78` porque cambió `banco.js`.

---

## 5 de noviembre (7) — Cazar errores en el Juego y en todos los documentos del generador

El docente pidió que los ejercicios del generador cubrieran todos los tipos de documento y que el Juego tuviera cazadores de errores.

**Juego (`juego.html`)**
- **Grupo nuevo «🔎 Cazar errores»:** 20 preguntas de todos los temas.
  - Cada una muestra la afirmación de un compañero con un error y pregunta «¿Cuál es la corrección?».
  - Los distractores son correcciones de **otros** errores del mismo tema: suenan a química del tema, pero no corrigen esa afirmación.
  - Después de responder se muestra la corrección.
- **Mezcla en los temas:** las partidas de Modelos, pH, Industria, Gases y Soluciones traen 3 cazadores de su tema en lugar de 3 preguntas de opción múltiple.

**Banco compartido.** Las 128 afirmaciones con error pasan de `assets/docente-datos.js` a `banco.js` (`BANCO_CAZAR`). Así el Juego y el generador usan el mismo banco y no hay dos copias.

**Generador docente**
- **Evaluación:** campo nuevo «Cazar errores» (por defecto 2). Lo traen «Solo evaluación» y la evaluación de la «Guía completa», sin repetir lo que ya salió en el trabajo práctico.
- **Taller y guía:** se corrigió un error que dejaba la casilla «Cazar errores» desmarcada. Al abrir el generador sin temas la casilla quedaba en 0 y se apagaba; al marcar después un tema como Soluciones no se volvía a marcar, y el taller salía sin estos ejercicios. Ahora, cuando la casilla vuelve a tener ejercicios, recupera su estado inicial.
- **Laberintos y crucigramas** no cambian: cada casilla necesita una respuesta corta y única.

**Verificación (Playwright):**
- Juego: el grupo «Cazar errores» completó las 20 preguntas con 4 opciones distintas en cada una, y en las partidas de los temas aparecieron los cazadores mezclados.
- Generador: los 23 temas siguen con 20 o más disponibles; la evaluación, la guía completa y el taller traen el bloque de cazar errores.
- No hubo errores en consola. `sw.js` pasa a `ionom-v77` porque cambió `banco.js`.

---

## 5 de noviembre (6) — Cazar errores: al menos 20 por tema en el generador docente

El docente pidió ejercicios de «cazar errores» en todos los temas, con al menos 20 por tema. Antes solo existían para los temas de nomenclatura; los otros 14 temas tenían 0.

**Errores escritos (nuevo banco `CAZAR` en `assets/docente-datos.js`).** Son 128 afirmaciones con **un** error cada una, basadas solo en lo que explica la página del tema:

| Tema | Afirmaciones |
|---|---|
| Modelos | 21 |
| Ácidos, bases y pH | 22 |
| Industria | 21 |
| Gases | 21 |
| Soluciones | 22 |
| Ácidos hidrácidos | 21 |

En hidrácidos el banco solo tiene 10 compuestos y no alcanzaba los 20; las afirmaciones cubren los dos nombres (gas y solución), el H al inicio y los estados de oxidación −1 y −2.

**Errores generados a partir de los datos del sitio (`assets/docente-app.js`).** Primero se calcula la respuesta correcta y luego se cambia **un solo** dato, así que el error siempre es real:

| Tema | De dónde sale el error | Ejercicios |
|---|---|---|
| Átomo | Protones, neutrones o electrones mal contados | 37 |
| Configuración | 3d antes que 4s, superíndices que no suman Z, un s con 3 electrones | 34 |
| Enlace | ΔEN sumada en vez de restada, o tipo de enlace equivocado | 28 |
| Tabla periódica | Tendencia de radio, energía de ionización o electronegatividad al revés | 27 |
| Mol y masa molar | Subíndices olvidados, o dividir en vez de multiplicar | 60 |
| Balanceo | Un coeficiente cambiado, o coeficientes que no son los mínimos | 72 |
| Estequiometría | Razón molar ignorada | 64 |
| Tipos de reacción | Tipo de reacción equivocado | 99 |
| Reactividad | Un subíndice del cruce de cargas olvidado en la cadena | 21 |

**Correcciones de los «cazar errores» que ya existían:**
- Con fórmulas sin subíndice final (HCl, NaOH) el ejercicio mostraba la fórmula **correcta** como si fuera errada. Ahora esas fórmulas no se usan.
- Al cambiar -oso por -ico salían nombres con una tilde de más («óxido crómoso»), y el ejercicio quedaba con dos errores. Ahora la palabra se toma con la ortografía exacta del banco (férrico, cromoso, cúprico…).

**Resultado.** Los 23 temas del generador tienen 20 o más ejercicios de cazar errores. Lo verificó Playwright contando los disponibles de cada tema y generando talleres: no hubo errores en consola. `sw.js` pasa a `ionom-v76`.

---

## 5 de noviembre (5) — Preguntas abiertas del generador revisadas contra lo que explica cada página

El docente pidió que las preguntas abiertas del generador docente se basaran exclusivamente en lo que se explica dentro del sitio.

**Revisión.** Se compararon las 100 preguntas abiertas de los temas nuevos (Modelos, pH, Industria, Gases y Soluciones; 20 por tema) con el texto de su página. Nueve pedían algo que el sitio no explica y se reescribieron:

- **Modelos:** el porcentaje de error no se explica en IonNom. Ahora se pide la diferencia entre medida y modelo, y qué paso convierte un modelo en conocimiento comprobado.
- **Ácidos, bases y pH:**
  - Las dos preguntas con bicarbonato + HCl se cambiaron, porque esa reacción no aparece en el sitio. Ahora son la neutralización HNO₃ + KOH con su ecuación de fondo H⁺ + OH⁻ → H₂O, y los moles de HCl que neutraliza el NaOH.
  - En la de lluvia ácida se pide la ecuación a partir del SO₃, que es la que muestra la página, y no desde el SO₂.
- **Industria:**
  - Las causas de un rendimiento bajo no se explican; ahora se pide cuánto producto faltó.
  - La pregunta del rendimiento mayor que 100 % se ligó al experimento de la cáscara de huevo, que sí explica ese error (agua evaporada) y el vaso de control.
- **Soluciones:**
  - Se quitó la gasolina, que no aparece en la página: ahora se usan la polaridad del agua y los puentes de hidrógeno.
  - La pregunta de la sal de Manaure se cambió por la comparación de las curvas del NaCl y del KNO₃.
  - La de la gaseosa caliente (solubilidad de gases, que no se explica) se cambió por «disolver más rápido no es disolver más».

**Gases** no necesitó cambios: sus 20 preguntas se responden con la página (y con la olla a presión de Modelos).

Se verificó con Playwright que las evaluaciones generadas de cada tema traen las preguntas corregidas, sin errores. `sw.js` pasa a `ionom-v75` porque cambió `assets/docente-datos.js`, que se guarda en la caché.

---

## 5 de noviembre (4) — Los módulos nuevos entran a la ruta del átomo IonNom

El docente pidió que los temas nuevos quedaran bien integrados y diferenciados en el átomo de la portada, igual que las fases en la molécula de ChromaNom.

**`index.html` · Menú átomo y lista de módulos**
- Los cinco módulos nuevos dejan de ser «desvíos» y pasan a ser **paradas de la ruta**. La ruta queda de **17 paradas** (antes eran 12) y el núcleo muestra el progreso sobre 17.
  - **n = 1**, el átomo: Teoría Atómica, Configuración, Tabla, Enlace y **Modelos, Leyes y Datos** (5).
  - **n = 2**, nomenclatura: Principios, Funciones y NomenClash (6–8).
  - **n = 3**, reacciones: Tipos de reacción, Balanceo y **Ácidos, Bases y pH** (9–11).
  - **n = 4**, cálculos: Mol y masa molar (12), **Gases** (13), **Soluciones** (14), Estequiometría (15), **Industria** (16) y la cumbre, Balanceo algebraico y redox (17).
  - Solo el Simulador y la Guía siguen como opcionales.
- Corregido: las cinco tarjetas nuevas habían quedado por error dentro del menú lateral. Ahora cada una está en la sección de su nivel en «Todos los módulos, por nivel», con su número de parada («Parada 13 · n = 4»…). Las tarjetas antiguas se renumeraron.
- Las descripciones de cada nivel (botones n = 1…4 y ventana de bienvenida) mencionan los temas nuevos.
- Verificado con Playwright en un celular de 390 px: los paneles de cada nivel muestran los módulos en orden, no hay errores ni desbordes.

---

## 5 de noviembre (3) — Leyes de los gases completas y Soluciones

El docente pidió que gases fuera un simulador de todas las leyes y que se agregara el tema de soluciones, mostrando el proceso de disolución y los cálculos de concentración.

**`gases.html` · Leyes de los gases (nuevo, n = 4)**
- **Laboratorio de gases** (canvas, `SIM.gases`): un cilindro con partículas en movimiento y seis modos: **Boyle**, **Charles** (émbolo libre que se mueve solo), **Gay-Lussac** (émbolo fijo y llama), **Avogadro**, **gas ideal** y **Dalton** (mezcla de N₂ y O₂ con presiones parciales medidas por separado). La presión se **mide** con los choques contra las paredes y se compara con P = nRT/V y con PV/nT ≈ 0,082. Cada modo tiene su gráfica para registrar puntos (P–V, V–T con la recta que llega a −273 °C, P–T, V–n, barras de Dalton). Verificado: todas las leyes coinciden con la teoría dentro de un 3 %.
- Conversor de unidades (atm, mmHg, kPa, °C, K), tarjetas de las siete leyes con ejemplos colombianos, ejemplos resueltos (paquete de papas de Cartagena a Bogotá con la ley combinada; aire de un salón de Bogotá con PV = nRT), presión parcial del oxígeno en Cartagena, Medellín, Bogotá y el nevado del Ruiz, y **problemas al azar con verificación** de siete tipos.

**`soluciones.html` · Soluciones y concentración (nuevo, n = 4)**
- **Disolución en vivo** (`SIM.disolucion`): moléculas de agua que se orientan (O hacia el Na⁺, H hacia el Cl⁻) y arrancan los iones del borde del cristal; temperatura, botón para agitar, saturación y equilibrio, bombillo de conductividad. Se compara con el azúcar (moléculas, no conduce) y el aceite (apolar, no se disuelve).
- **Curvas de solubilidad** de NaCl, KCl y KNO₃: insaturada o saturada, cuánto queda en el fondo y cuánto cristaliza al enfriar.
- Tabla de **todas las unidades** (% m/m, % m/v, % v/v, ppm, M, m, X, N) con ejemplos colombianos (suero fisiológico, alcohol antiséptico, aguardiente, cloro del agua potable según la Resolución 2115 de 2007) y ejemplos resueltos.
- **Prepara y diluye** (`SIM.preparar`): sulfato de cobre azul cuyo color depende de la concentración, retos de preparación y dilución con C₁V₁ = C₂V₂.
- **Problemas al azar** de diez tipos (incluidos gramos para preparar, dilución y normalidad).

**Juego:** BANCO_GASES (25) y BANCO_SOLUCIONES (27); dos temas nuevos (20 en total). **Generador Docente:** dos temas con lectura, ejemplo, 20 preguntas abiertas cada uno, preguntas tipo Saber y el ejercicio «D · Preguntas y problemas». **Navegación:** menú de todas las páginas, hoja «Más», portada (tarjetas y menú átomo) y un enlace desde `modelos.html`. Componente nuevo `SED10.problemas` en `assets/sed10.js`. `sw.js` pasó a `ionom-v74` (cambian `banco.js` y hay páginas nuevas).

---

## 5 de noviembre (2) — Simulaciones en canvas que se mueven

El docente pidió que todo fuera muy interactivo, con simulaciones y modelos en canvas que se puedan mover. Nuevo `assets/sim10.js` con tres simulaciones animadas, cada una con controles, botón de pausa y una pregunta para predecir antes de mirar (se ajustan a la pantalla del celular, se manejan con el dedo y se detienen solas cuando no se ven):

- **`ph.html` · Gotas en un vaso de agua:** se agregan gotas de HCl (ácido fuerte), vinagre (ácido débil) o NaOH (base fuerte) y se ven las partículas moverse. El HCl se ioniza por completo; el ácido acético casi no (equilibrio); cuando un H₃O⁺ choca con un OH⁻ se forma agua (neutralización). Un pH-metro muestra el pH y el agua cambia de color como con el indicador de repollo. Con una gota de cada uno: HCl ≈ pH 3,3, vinagre ≈ pH 4, HCl + NaOH → pH 7.
- **`industria.html` · El reactor de Haber:** se eligen las moléculas de N₂ y H₂, se predice el limitante y se ve la reacción molécula por molécula (cada N₂ toma 3 H₂ y forma 2 NH₃). Al final compara con el cálculo 2 × mín(N₂, H₂ ÷ 3) y con la predicción del estudiante. Verificado: 4 N₂ + 9 H₂ → 6 NH₃ y sobra 1 N₂; 3 N₂ + 12 H₂ → 6 NH₃ y sobran 3 H₂.
- **`modelos.html` · La ley de Boyle sale de los choques:** gas en un cilindro con émbolo que se arrastra y control de temperatura. La presión se **mide** con los choques contra las paredes (no con la fórmula) y se pueden registrar puntos en una gráfica P–V junto a la curva de Boyle. Verificado: 50 mL → 1,0 atm; 25 mL → 2,1 atm; 100 mL → 0,5 atm.

`assets/sed10.css` tiene los estilos de las simulaciones. `sw.js` pasó a `ionom-v73` (archivo nuevo en caché). No se tocó `ionom-analytics.gs`.

---

## 5 de noviembre — Aprendizajes priorizados de la SED para 10.°: pH, química en la industria y modelos con datos

El docente envió la *Priorización de aprendizajes para ciencias naturales y educación ambiental — Media* (SED Bogotá, 2025). Para 10.° faltaban sobre todo el pH en el cuerpo, los alimentos y el territorio (10q-ind1, 10q-ind3, 10q-exp4), la estequiometría de procesos industriales (10q-uso3, con 10q-ind2 y 10q-uso2) y las tres evidencias de construcción del conocimiento (teorías, leyes, modelos y datos del territorio). Se hicieron tres páginas con los principios de Mayer: palabras clave al inicio, una meta por sección, ejemplos resueltos que se muestran paso a paso, figuras con sus etiquetas, laboratorios donde se predice antes de ver el resultado, botón «Escuchar» y práctica con el banco del Juego.

**Páginas nuevas**
- **`ph.html` · Ácidos, bases y pH:** Arrhenius y Brønsted-Lowry con clasificador; escala de pH interactiva con [H⁺], [OH⁻] y sustancias de la casa; «¿cuántas veces más ácido?»; fuertes y débiles; diseño de un experimento controlado con repollo morado; tres estudios de caso (antiácidos, gaseosas y caries, «dieta alcalina»); suelos ácidos y encalado, lluvia ácida y acidificación del mar.
- **`industria.html` · Química en la industria:** conservación de la masa y de la carga con clasificador; cinco procesos colombianos (cemento, amoníaco, potabilización, acero y cloro-soda); reactivo limitante con datos propios; pureza y rendimiento con una planta virtual; experimento con cáscara de huevo y vinagre para calcular el % de CaCO₃.
- **`modelos.html` · Teorías, leyes, modelos y datos:** diferencias entre hipótesis, ley, teoría y modelo con clasificador; laboratorio virtual de la ley de Boyle (hipótesis, tabla, gráficas V contra P y P contra 1/V, constante y predicción); modelo lineal del punto de ebullición del agua según la altitud de nueve ciudades, con interpolación y extrapolación, y referencia a los datos históricos del IDEAM.
- Archivos compartidos: `assets/sed10.css` y `assets/sed10.js`.

**Juego** (`banco.js`): tres bancos nuevos con formatos interactivos: **BANCO_PH** (32), **BANCO_INDUSTRIA** (26) y **BANCO_MODELOS** (25). Tres temas nuevos en la portada del Juego (18 en total, renumerados): «Modelos, leyes y datos» (n = 1), «Ácidos, bases y pH» (n = 3) y «Química en la industria» (n = 4).

**Generador Docente:** tres temas nuevos con aprendizajes previos, lectura, mapa y ejemplo resuelto; 20 preguntas abiertas por tema; preguntas tipo Saber tomadas del banco del Juego (20 a 26 por tema); y un tipo de ejercicio nuevo, «D · Preguntas y problemas (modelos, pH, industria)», para el trabajo práctico.

**Navegación:** los tres módulos aparecen en el menú de todas las páginas, en la hoja «Más» del celular y en la portada (tarjetas y menú átomo, como ampliaciones de los niveles 1, 3 y 4).

**Auditoría pedagógica y química**
- Un script revisó el balance de átomos y carga de todas las ecuaciones: solo aparecen «mal» las que lo están a propósito (distractores o ejemplos para corregir).
- La respuesta correcta era la opción más larga en muchas preguntas; se equilibraron las opciones (quedó en 33 % de las preguntas, frente a 40–51 % en los bancos de átomo y enlace).
- Valores de pH, masas molares, cálculos industriales y el modelo de ebullición revisados; «caliza» se corrigió a «carbonato de calcio puro» donde se calculan los 440 kg de CO₂ por tonelada.
- Probado con Playwright en PC y en iPhone 13: sin errores, sin desbordes, todos los clasificadores, calculadoras y prácticas funcionan, el Juego arma partidas de los tres temas y el docente genera guías con trabajo práctico.
- `sw.js` pasó a `ionom-v72` (cambió `banco.js` y hay archivos nuevos).

**Pendiente:** temas del MEN que la SED no prioriza (soluciones, cinética, equilibrio, termoquímica, química nuclear). No se tocó `ionom-analytics.gs`.

---

## 28 de octubre (12) — Laberintos: elegir cuántos ejercicios hay hasta FIN

- Nuevo selector **«Ejercicios hasta FIN»** junto al tamaño: el docente elige cuántas casillas resuelve el estudiante en la ruta correcta antes de llegar a FIN; las demás quedan como casillas trampa. «Automático» mantiene lo de antes (rutas largas).
- El rango depende del tamaño, porque la ruta solo avanza hacia la derecha, hacia abajo o en diagonal: 3×3 → de 2 a 4 ejercicios; 4×3 → de 3 a 5; 4×4 → de 3 a 6.
- El aviso de verificación ahora dice «✔ Ruta única verificada · N ejercicios hasta FIN».
- **Tamaños nuevos 5×4 (19 casillas) y 5×5 (24 casillas)**, para rutas más largas: 5×4 → de 4 a 7 ejercicios hasta FIN; 5×5 → de 4 a 8. La hoja sigue cabiendo completa en una carta horizontal. En estos dos tamaños la clave impresa ocupa dos páginas: el laberinto con la ruta en verde y, aparte, la tabla de respuestas en dos columnas (al lado del laberinto no cabía y se cortaba).

---

## 28 de octubre (11) — Preguntas abiertas del Generador Docente

- **20 preguntas abiertas por tema** (antes 3, o 6 en Átomo, Configuración electrónica y Enlace): 360 en total en los 18 temas, repartidas entre las de ecuación, nomenclatura e identificación de partes o cálculo. Ya se pueden pedir, por ejemplo, 10 abiertas de Balanceo + Masa molar, o 20 de un solo tema, sin que salgan menos de las pedidas ni repetidas.
- **Las preguntas abiertas ya no muestran la respuesta**: en las de «identifica el catión y el anión», la ficha mostraba el compuesto ya separado y con sus cargas (Mg²⁺ · O²⁻). Ahora solo aparece la fórmula (MgO); lo mismo con «O δ− · H δ+» en la del agua. Las fichas sí se siguen mostrando cuando son el dato del ejercicio (las partículas de un ion, los subniveles de una configuración). También se quitaron enunciados que nombraban el producto que se pide nombrar (ácidos hidrácidos, bicarbonato).
- **Laberinto en celular**: al tocar la salida correcta, el botón se pone verde un instante antes de pasar a la siguiente casilla.

---

## 28 de octubre (10) — iPhone: el Juego no arrancaba o volvía a la portada; opciones bien mezcladas

**Bloqueos en iOS**
- **El Juego no arrancaba en iPhones con iOS anterior a 13.4.** Tres líneas usaban `?.` (encadenamiento opcional), que esos Safari no entienden. Por eso no cargaba nada del script del Juego: tocar un tema no hacía nada. Se reescribieron, y ahora todos los scripts del sitio se verifican como ES2018 (Safari de iOS 12).
- **Almacenamiento bloqueado.** Con «Bloquear todas las cookies» o en modo privado, Safari lanza un error al usar `localStorage`, y eso podía detener la página. Todas las páginas traen ahora un reemplazo en memoria que se activa solo en ese caso.
- **«Me sacó del juego a la portada».** iOS descarta la pestaña cuando el estudiante abre otra app (calculadora, WhatsApp) y, al volver, Safari recarga la página. Ahora la partida se guarda al empezar cada pregunta (`sessionStorage`). La portada muestra «⏸️ Tienes una partida sin terminar · Continuar / Descartar» con el tema, la pregunta y el puntaje.
  - En Modo Estudiante se conservan el código y la sesión, así que el docente recibe una sola partida.
  - Al continuar se repite la pregunta en la que iba, con el puntaje que tenía antes de responderla: no se puede sumar dos veces.
- Cerrar «¿Cómo jugar?» ya no falla en los navegadores dentro de apps que no tienen voz.
- Enlace Químico: las simulaciones usaban `ctx.roundRect`, que no existe en iOS 15 o anterior, y dejaban de dibujarse. Se agregó un reemplazo.

**Posición de la respuesta correcta**
- En el Juego la mezcla ya era uniforme. Medido en 344 preguntas de los 16 temas: A 29 %, B 21 %, C 30 % y D 21 %.
- Los quizzes de Tipos de Reacción, Mol, Estequiometría y Balanceo Avanzado mezclaban con `sort(() => Math.random() - .5)`, que **no es aleatorio de verdad**: la correcta caía en A o D cerca del 31–36 % de las veces y en B o C solo 16–19 %. Ahora usan Fisher-Yates (25 % por letra). Lo mismo con el orden de los retos de Teoría Atómica.
- `sw.js` pasó a `ionom-v57`.

## 28 de octubre (9) — Juego: temas en secuencia de complejidad

- La portada del Juego muestra los 15 temas agrupados en los mismos 4 niveles del menú átomo y numerados del más sencillo al más complejo:
  - **n = 1 El átomo**: teoría atómica → tabla periódica → enlace químico.
  - **n = 2 Nomenclatura**: primero los binarios (óxidos, hidruros, ácidos hídricos, sales binarias), luego los ternarios (bases, oxácidos, sales oxigenadas) y al final los cuaternarios (sales ácidas). «Todos los grupos» pasó al final como **Repaso**.
  - **n = 3 Reacciones**: tipos de reacción → cadena de reactividad → balanceo.
  - **n = 4 Cálculos**: mol y masa molar.
- El encabezado del Juego dice «Química · Modo Juego» y «15 temas».
- Los accesos «Practica este nivel» de la portada siguen el mismo orden.

## 28 de octubre (8) — Portada para toda la química y menú átomo actualizado

IonNom ya no es solo nomenclatura, así que la portada se reorganizó:
- **Hero nuevo**: «Del átomo a la reacción, paso a paso». Muestra los 4 niveles como tarjetas que abren su capa del átomo. El botón principal dice la siguiente parada del estudiante, y hay un acceso directo al Juego.
- **El menú átomo sube** justo debajo del hero. Es la navegación principal.
- **El Juego ya no es una estación de nomenclatura**: tiene preguntas de todos los niveles. Queda junto al átomo («🎮 Juego»), y cada nivel tiene «🎮 Practica este nivel en el Juego» con sus temas. Por ejemplo, el nivel 1 enlaza a teoría atómica, tabla periódica y enlace químico, y cada enlace resalta ese tema en el Juego. La ruta quedó de 12 paradas.
- **Módulos agrupados por nivel** (n = 1 a n = 4, y «Practica y enseña»), con el número de parada.
- **El código de 4 colores** pasó a su propia sección del nivel 2, con el ejemplo Fe₂(SO₄)₃, las 4 partes, la lectura de un nombre y los compuestos cotidianos.
- El modal de bienvenida, la narración, el título de la página, la descripción y `manifest.json` hablan de química general.
- Barra inferior del celular: Inicio, Átomo, Principios, Juego y Tabla.
- Juego: «¿Cómo jugar?» y la portada del Juego ya no dicen «elige un grupo funcional», sino «elige un tema».
- `sw.js` pasó a `ionom-v56`.

## 28 de octubre (7) — Enlace químico en el Juego y en el Generador Docente

- **Juego: tema nuevo «Enlace químico»** (🧲), en Modo Libre y en Modo Estudiante. Tiene 47 preguntas con explicación sobre octeto y Lewis, enlace iónico, covalente, electronegatividad y polaridad, enlace metálico y propiedades. Cada partida toma 20 sin repetir, y cada pregunta muestra su subtema.
- **Generador Docente: tema «Enlace químico»**, con:
  - aprendizajes previos con contexto colombiano (la sal de Zipaquirá, el cobre de las redes eléctricas);
  - lectura, esquema y ejemplo resuelto Na–Cl;
  - un tipo de ejercicio nuevo, **D Tipo de enlace (ΔEN)**, con 28 parejas de elementos;
  - 12 preguntas tipo Saber 11 y 6 abiertas.
- La pantalla final del Modo Libre decía «Dominas este grupo de nomenclatura» también en los temas que no son de nomenclatura; ahora dice «Dominas este tema».
- `ionom-analytics.gs`: «Enlace químico» se agregó a `TEMAS_PRINCIPALES`. **Hay que copiarlo a Apps Script y crear una nueva versión de la implementación.**
- `sw.js` pasó a `ionom-v55` (cambiaron `banco.js`, `docente-datos.js` y `docente-app.js`).

## 28 de octubre (6) — Enlace Químico: simulaciones nuevas

`enlace.html` deja de ser una copia de EnlaceLab. Las animaciones y simulaciones se rehicieron con el estilo de los simuladores de Teoría Atómica (lienzos oscuros, táctiles y animados):

- **Lewis animado**: cada electrón conserva el color de su átomo y se desliza a los enlaces y pares libres; en el NaCl se ve saltar el electrón del Na al Cl. Se puede ver con puntos o con rayas.
- **Del átomo al cristal**: 7 compuestos iónicos en 5 fases (átomos → transferencia → iones → atracción → red). El estudiante arrastra los electrones con el dedo o usa el modo automático; la red final resalta la unidad fórmula.
- **Nube compartida**: se acercan dos átomos (H₂, Cl₂, O₂, N₂), las nubes se suman y una curva de Morse con datos reales sigue la energía. Con «Soltar», la molécula vibra.
- **Polaridad**: un deslizador de ΔEN transforma la nube de apolar a polar a iónica, con δ+/δ− y la flecha del dipolo.
- **Mar de electrones**: 4 modos (normal, pila con bombillo, calor con termómetro y golpe).
- **Maleable vs. frágil**: el golpe se ve en cámara lenta.
- **Laboratorio animado**: cada ensayo tiene su escena (mechero y termómetro, circuito con bombillo, iones que viajan a los electrodos, vaso con agua y martillo).
- `sw.js` pasó a `ionom-v54`.

## 28 de octubre (5) — Nueva página: Enlace Químico

- **`enlace.html` — 🔗 Enlace Químico**, la cuarta parada del nivel n = 1 (después de la Tabla Periódica). Retoma «EnlaceLab» con el diseño de IonNom. Tiene 6 pestañas:
  - **Conceptos**: regla del octeto, símbolos de Lewis de Z = 1–20 que se pueden tocar, los tres tipos de enlace con sus propiedades, y molécula vs. unidad fórmula.
  - **Lewis**: estructuras paso a paso de H₂O, NH₃, CH₄, HCl, CO₂, N₂ y NaCl, contando los electrones en cada paso.
  - **ΔEN**: calculadora con las electronegatividades de la tabla del sitio y un reto de 10 parejas.
  - **Simuladores**: transferencia de electrones en 9 compuestos iónicos (con la fórmula por cruce de cargas), curva de energía del enlace H–H, O=O y N≡N con datos reales, mar de electrones (pila y calor) y maleable vs. frágil.
  - **Laboratorio virtual**: 8 muestras y 6 ensayos para deducir el tipo de enlace; incluye casos trampa como el azúcar y el cuarzo.
  - **Repaso**: 10 preguntas.
- **Química corregida respecto a EnlaceLab**: la clasificación por ΔEN ahora es coherente (H–S, H–F y HCl estaban mal o contradictorios), «todos los iónicos son solubles» pasó a «muchos», y se agregaron los sólidos covalentes de red.
- **Menú átomo**: la estación 🔗 está en la capa n = 1 y la ruta tiene 13 paradas. Hay una tarjeta nueva en la lista y el enlace aparece en el menú lateral de todas las páginas y en «Más» del celular.
- `sw.js` pasó a `ionom-v53`.

## 28 de octubre (4) — El átomo en Laberintos y Crucigramas

- **Laberintos: tipo nuevo «Teoría atómica y configuración»**. Tiene 4 grupos de preguntas que se pueden combinar:
  - partículas subatómicas: ¿cuántos neutrones tiene ¹⁹F⁻?, o ¿qué especie tiene 13 p⁺, 14 n⁰ y 10 e⁻?;
  - configuración electrónica: de elemento a configuración abreviada y al revés;
  - configuración y tabla: periodo y grupo, y electrones de valencia;
  - modelos y reglas: 25 preguntas cortas.

  Mantiene la ruta única verificada, las versiones, el modo Jugar y la hoja de clave. Se probaron 270 laberintos y todos pasaron la verificación.
- **Crucigramas: dos tipos de pista nuevos**:
  - «Teoría atómica»: un glosario de 31 términos, como NEUTRON, THOMSON, ORBITAL o HUND.
  - «Configuración → elemento»: por ejemplo, «[Ne] 3s² 3p⁴» → AZUFRE.

  Si solo se marcan pistas del átomo, no hace falta elegir familias de compuestos y el título cambia a «Crucigrama del átomo». Se probaron 60 crucigramas y todos quedaron verificados.
- `sw.js` pasó a `ionom-v52`.

## 28 de octubre (3) — Temas del átomo en el Generador Docente

- **Dos temas nuevos en `docente.html`**: «Teoría atómica y estructura del átomo» y «Configuración electrónica». Cada uno tiene aprendizajes previos con contexto colombiano, lectura, esquema y ejemplo resuelto con el código de colores.
- **Ejercicios prácticos nuevos** que se marcan solos al elegir el tema:
  - **D Partículas subatómicas**: 37 isótopos e iones reales; se completan protones, neutrones, electrones y tipo de especie.
  - **D Configuración electrónica**: 34 elementos; se piden la configuración completa y abreviada, el diagrama de orbitales, el periodo, el grupo, el bloque y la valencia.
- **Evaluación**: 24 preguntas tipo Saber 11 nuevas (12 por tema) y 12 preguntas abiertas (6 por tema).
- Se probaron una guía completa y una evaluación generadas solo con estos temas: sin errores y con la paginación correcta.
- La tarjeta del Generador Docente en la portada ahora dice «17 temas». `sw.js` pasó a `ionom-v50`.

## 28 de octubre (2) — Configuración Electrónica y tema nuevo en el Juego

- **Nueva página `configuracion.html` — 🧬 Configuración Electrónica**, la segunda parada del nivel n = 1, entre Teoría Atómica y Tabla Periódica. Tiene 5 pestañas:
  - **Conceptos**: de Bohr a los orbitales, las reglas de Aufbau, Pauli y Hund, la configuración abreviada, las excepciones y los iones.
  - **Diagrama de Moeller** interactivo.
  - **Configurador** de los 118 elementos e iones: configuración completa y abreviada, diagrama de orbitales, periodo, grupo, bloque, valencia y números cuánticos.
  - **Llena los orbitales**: el estudiante ubica los electrones en las casillas.
  - **Repaso** con preguntas generadas al azar.
- Los datos salen de la tabla periódica del sitio. Se verificó por script que los 118 elementos coinciden con `tabla.html` en configuración, periodo y grupo.
- **Juego: tema nuevo «Teoría atómica y configuración»**, con un banco de **49 preguntas** (`BANCO_ATOMO` en `banco.js`): 19 de modelos atómicos, 11 de estructura del átomo e iones y 19 de configuración electrónica. Cada pregunta trae su explicación. Funciona en Modo Libre y en Modo Estudiante, y se registra como «Teoría atómica y configuración electrónica».
- `ionom-analytics.gs`: el tema nuevo se agregó a `TEMAS_PRINCIPALES`. **Requiere volver a implementar a mano el Apps Script** para que tenga columna propia en «Estadísticas». Sin eso, igual se registra en «Eficacia por tema».
- **Menú átomo**: la nueva estación 🧬 queda en la capa n = 1 y la ruta pasa a tener 12 paradas. Hay una tarjeta nueva en la lista de módulos y el enlace aparece en el menú lateral de todas las páginas y en «Más» del celular.
- `atomo.html`: la siguiente parada es ahora Configuración Electrónica, y el constructor de átomos enlaza al configurador.
- `sw.js`: `configuracion.html` se agregó a la caché y `CACHE_NAME` pasó a `ionom-v49` (cambiaron `banco.js` y `ionom-ui.js`).
- Documentación completa de la región en `TEORIA_ATOMICA.md`.

## 28 de octubre — Teoría Atómica y menú en forma de átomo en la portada

- **Nueva página `atomo.html` — 🪐 Teoría Atómica**, con 5 pestañas:
  - **🕰️ Historia**: línea del tiempo deslizable (Demócrito, Dalton, Thomson, Rutherford, Bohr y modelo cuántico). Cada modelo explica qué propuso, en qué evidencia se apoyó y qué no podía explicar. Desde Thomson, Rutherford y Bohr hay un botón directo a su experimento.
  - **🧪 Experimentos**: tres simuladores propios que funcionan sin conexión.
    - *Rayos catódicos (Thomson)*: voltaje de las placas, campo del imán, voltaje de aceleración y metal del cátodo. El haz se calcula con la física real (e/m = 1,76 × 10¹¹ C/kg). Incluye el reto de equilibrar el haz para medir v = E/B. Cambiar el metal no cambia nada, porque los electrones son iguales en todos los átomos.
    - *Lámina de oro (Rutherford)*: el estudiante elige el modelo de átomo (budín de Thomson o núcleo de Rutherford) y dispara partículas alfa. En los dos modelos la carga es la misma; solo cambia cómo está repartida. Con Thomson ninguna partícula rebota y con el núcleo algunas sí. Hay conteo por ángulo y un aviso de que el núcleo está dibujado mucho más grande que el real.
    - *Espectro del hidrógeno (Bohr)*: se mueve el electrón entre los niveles n = 1 a 6 y se ve el fotón absorbido o emitido, con su longitud de onda calculada con la ecuación de Rydberg. Las líneas visibles (656, 486, 434 y 410 nm) aparecen en el espectro; las UV e IR se cuentan aparte. El «tubo de descarga» va armando el espectro solo.
    - Cada experimento empieza con una **predicción** del estudiante antes de manipular.
  - **🧱 Constructor de átomos**: protones, neutrones y electrones (Z = 1–20). Muestra el elemento, A, Z, la carga, si es catión o anión, si el núcleo es estable o radiactivo (isótopos estables reales) y la configuración electrónica. Trae 13 retos (Na⁺, ³⁵Cl⁻, O²⁻, carbono-14, partícula α…) con retroalimentación sobre qué partícula falla.
  - **🌐 PhET**: se incrustan en la página tres simulaciones de la Universidad de Colorado en español: *Construir un átomo*, *Dispersión de Rutherford* e *Isótopos y masa atómica*. Se cargan solo al tocar «Cargar aquí», porque necesitan internet. También hay un botón de pantalla completa y se da el crédito de la licencia CC BY 4.0.
  - **✅ Repaso**: 10 preguntas sobre modelos atómicos, isótopos e iones, con explicación.
- **Portada: menú en forma de átomo («Tu átomo IonNom»)** en lugar del recuadro «Ruta recomendada». La primera versión era un mapa con regiones para arrastrar; se cambió por el átomo, que la docente prefirió.
  - **Núcleo**: muestra el progreso (por ejemplo, «4/11»). Al tocarlo aparece el avance por nivel y un botón a la siguiente parada sugerida.
  - **Capas n = 1 a 4**: cada una es un nivel temático en el orden recomendado: El átomo, Nomenclatura, Reacciones, y Cálculos y redox. Cada nivel tiene su **pregunta guía** (por ejemplo, «¿Cómo sabemos cómo es algo que nadie ha visto?»).
  - **Electrones**: cada uno es un módulo. Giran despacio, más rápido cerca del núcleo, como en Bohr. Se detienen al poner el dedo o el ratón encima, y no giran si el celular tiene activado «reducir movimiento».
  - Al tocar una capa, un electrón o los botones de nivel, se abre el panel de ese nivel con enlaces grandes. El átomo nunca abre una página por sí solo.
  - Los módulos visitados se marcan con ✓ y la siguiente parada sugerida lleva un anillo dorado. «Sala docente» queda aparte, fuera del átomo.
  - La lista de tarjetas sigue debajo («Ver como lista ↓») e incluye la nueva tarjeta de Teoría Atómica.
- `assets/ionom-ui.js` guarda en el navegador qué páginas visitó el estudiante (`ionom-visitas`, solo en su equipo y sin enviarse a ningún lado). También agrega «Teoría Atómica» a la hoja «Más» de la barra inferior del celular. El menú lateral de las 15 páginas tiene el nuevo enlace.
- `sw.js`: `atomo.html` se agregó a la caché y `CACHE_NAME` pasó de `ionom-v47` a `ionom-v48` (cambió `ionom-ui.js`, que se sirve cache-first).

## 28 de octubre — Guías, talleres y evaluaciones en pestañas separadas

- **Por sugerencia de un docente**, la pestaña «📄 Guías, talleres y evaluaciones» de `docente.html` se dividió en tres pestañas propias, igual que Laberintos y Crucigramas: **📘 Guías** (4 sesiones + evaluación en hojas aparte), **✏️ Talleres** (solo ejercicios de práctica) y **📝 Evaluaciones** (tipo Saber 11 + abiertas).
- **Cada pestaña genera solo su documento**:
  - **Guías** → guía de estudio: Sesión 1 (saberes previos), Sesión 2 (información) y Sesión 3 (trabajo práctico), **sin evaluación**. Sale una sola vez (sin versiones).
  - **Talleres** → solo ejercicios de práctica, con el título «Ejercicios» y versiones opcionales.
  - **Evaluaciones** → solo preguntas tipo Saber 11, hoja de respuestas, preguntas abiertas y rúbrica opcional, con versiones.
- Cada pestaña muestra un recuadro que explica qué genera, solo las opciones que le aplican (los números de las secciones se ajustan solos) y un botón con su nombre («Generar guía», «Generar taller», «Generar evaluación»).
- La página recuerda la última pestaña usada y se puede abrir directo con `docente.html#talleres` o `docente.html#evaluaciones`.

---

## 26 de octubre — Laberintos químicos en el Generador Docente

- **Nueva pestaña «🧭 Laberintos»** en `docente.html` (la pestaña «📄 Guías, talleres y evaluaciones» queda igual que antes). Cuatro tipos de laberinto: nomenclatura inorgánica, mol y masa molar, tipos de reacción y balanceo.
- **Las pistas salen de los bancos reales del sitio**: los compuestos, reacciones y ecuaciones de `banco.js` (el mismo banco del Juego y del Generador), las masas atómicas de la tabla periódica del Juego (redondeadas a 1 decimal) y el cálculo de estados de oxidación del Juego.
- **Ruta única garantizada**: antes de mostrarse, cada laberinto se revisa entero. Ninguna salida falsa puede ser también correcta (por ejemplo, otro nombre válido del mismo compuesto, un múltiplo de los coeficientes o una reacción que admita dos clasificaciones), siguiendo solo respuestas correctas desde A se llega a FIN por la ruta de la clave, y desde una casilla trampa nunca se llega a FIN. El resultado aparece como «✔ Ruta única verificada».
- **Imagen de marca IonNom**: logo en el encabezado, marca de agua del logo sobre la hoja, tipografías y colores del sitio y método cromático (catión · anión · hidróxido · oxoanión) en las fórmulas.
- **Modo Jugar con pantalla completa** para proyectar en clase; vistas Hoja/Clave; impresión de varias versiones en carta horizontal con hojas de clave; verificación de la ruta escrita por el estudiante.
- **Impresión**: siempre en carta horizontal (también con Ctrl+P), con el laberinto completo en la hoja y un recuadro arriba para Nombre, Curso y Fecha. El código de la hoja ya no aparece en los controles ni en la hoja del estudiante; solo en las claves, para volver a generarlas.
- **Correcciones de la auditoría química**: el laberinto ya no presenta como «Sistemática» los nombres tradicionales que `banco.js` copia en ese campo para oxácidos y oxisales; tampoco usa sistemáticos sin prefijo ambiguos («cloruro de cobre»: ¿CuCl o CuCl₂?) ni cambia de sistema sin avisar. Además, «Sal oxigenada» se acepta para sales ácidas con oxígeno; se quitaron sólidos de red de las preguntas de «moléculas» (SiO₂, B₂O₃…) y disociaciones incorrectas (Hg₂I₂, HgOH, SnCl₄, PbCl₄, cloruros covalentes); los distractores ya no mezclan sistemas ni tienen faltas de ortografía; la notación científica sale siempre con 3 cifras.
- **Imagen de marca en todas las hojas generadas**: las guías, talleres y evaluaciones del Generador Docente llevan en cada página la marca de agua del logo, el logo de IonNom en la esquina superior y el pie «IonNom · Nombra con precisión». Los talleres de `generador.html` llevan el logo en la esquina del recuadro del estudiante y la marca de agua, que se repite en cada página impresa.
- **Distractores en los que el estudiante sí se puede equivocar** (también en las casillas trampa). Antes, para «Nitrato manganoso» salían RbNO₃ o Sr(NO₃)₂, que se descartaban con solo ver el metal. Ahora las salidas usan el mismo elemento y siguen errores típicos:
  - otra valencia: Mn(NO₃)₃;
  - cruce de cargas sin simplificar o subíndice cambiado: Mn(NO₃)₄;
  - anión vecino: Mn(NO₂)₂, nitrito en vez de nitrato;
  - al nombrar: otro número romano, -oso/-ico (ferroso/férrico), otro prefijo, hidruro ↔ hidróxido ↔ óxido, clorhídrico ↔ clórico ↔ cloroso.

  Solo si una pregunta no da para suficientes variantes se usan compuestos de otro metal.
- **Claves en verde y con leyenda**: en las hojas de clave de los laberintos, la ruta correcta iba en rojo, color que en una hoja de examen se lee como «incorrecto». Ahora va en verde (también las letras de la clave de los crucigramas), y cada clave lleva la leyenda «verde: ruta correcta · punteado naranja: respuesta correcta de una casilla trampa (no lleva a FIN)».
- **Crucigramas: auditoría de pistas (2208 pistas revisadas)**.
  - **Función química**: la pista ahora fija el término y muestra las opciones: «Clasifica KMnO₄: sal ____ (binaria, oxigenada o ácida)» → OXIGENADA. Antes, «Función química de KMnO₄ (12)» admitía también PERMANGANATO, OXISAL…, y lo mismo pasaba en las 9 funciones (HNO₃ → ÁCIDO NÍTRICO, CO₂ → CARBÓNICO). Las sales ácidas usan las opciones «neutra o ácida», porque también tienen oxígeno.
  - **Química corregida**: CO, N₂O y SO salen del crucigrama (son óxidos neutros o inestables, no anhídridos); el mercurio (I) se muestra como Hg₂²⁺; las sales de amonio y los óxidos anfóteros ya no se clasifican.
  - **Ácidos hídricos**: se piden «como ácido» (ácido ___hídrico) y nunca en «Sistemática», como enseña el sitio.
  - **Avisos**: se indica cuándo la palabra que falta lleva prefijo (TRIHIDROXIDO, MONOXIDO) o cuándo el catión puede llevar hipo-/per-. También se descartan los sistemáticos con «mono-» que contradicen la regla del sitio.
  - **Modo Resolver**: el primer toque en una casilla de cruce ya no cambia la dirección de escritura.
- **Nueva pestaña «🔤 Crucigramas»** en el Generador Docente, solo de nomenclatura y con los compuestos del banco:
  - **Cuatro tipos de pista, mezclados en ronda**: fórmula → nombre completo («Nombra en Stock: FeCl₃» → CLORURODEHIERROIII), ion → nombre («Anión SO₄²⁻» → SULFATO, «Nombre tradicional del catión Fe³⁺ (terminación -oso o -ico)» → FERRICO), completar el nombre y función química.
  - **Respuestas**: sin espacios ni tildes; la Ñ cuenta como letra y los romanos se escriben con letras.
  - **Verificación de cada crucigrama**: todas las palabras conectadas, ninguna palabra «accidental» al cruzarse y sin respuestas repetidas. Se descartan las pistas con más de una respuesta posible: nombres repetidos en el banco, compuestos con dos nombres en el mismo sistema, anfóteros y sistemáticos sin prefijo ambiguos.
  - **Hoja carta vertical** con logo, marca de agua, Nombre/Curso/Fecha y licencia. Si las pistas no caben, se reduce su letra.
  - **Opciones**: hasta 40 versiones con claves, botón «Generar nuevo crucigrama» con el código oculto, y modo «Resolver» en pantalla, también en celular: se escribe en las casillas, se navega con las flechas y se comprueba palabra por palabra.
- **Auditoría química de todo el banco (681 entradas)**. No hubo errores numéricos: reacciones y balanceos correctos con coeficientes mínimos, masas molares exactas. Se corrigió:
  - **Prefijos que no coincidían con la fórmula**: BeH₂ → «dihidruro de berilio» y Be(OH)₂ → «dihidróxido de berilio». Antes, el Juego marcaba como incorrecta la respuesta bien escrita.
  - **Juego**: ya acepta «monosulfuro»/«sulfuro», «monóxido»/«óxido» y «pentóxido»/«pentaóxido» como el mismo nombre (el banco usaba unas veces una forma y otras la otra). «Combustión» ahora es «compuesto orgánico + O₂ → CO₂ + H₂O», así que el etanol, la glucosa y el metanol quedan bien clasificados.
  - **Nombres contradictorios**:
    - MnO₂ («óxido mangánico», cuando en el banco «mangánico» es Mn³⁺) y V₂O₅ («óxido pervanádico» frente a «anhídrido vanádico») quedan solo como anhídridos, con su nombre Stock.
    - HgOH sale del banco, porque el mercurio (I) es Hg₂²⁺.
    - HPO₃ («ácido metafosfórico») sale por la regla de no usar formas meta-.
    - En su lugar entran Mn₂O₃, PdO₂, Ti(OH)₄ y HCNO.
  - **Explicaciones y datos**: una reacción repetida (rx-064) se cambió por otra. Se unificó «pentaóxido/heptaóxido», y el Stock de los metales de valencia fija quedó vacío como en el resto del banco. Se corrigieron explicaciones con errores (Bi₂O₃, Hg₂I₂, AlH₃, MnO, H₃PO₂, bal-008, bal-027, rx-017) y datos de contexto falsos o dudosos (CaCl₂ como antiácido, malaquita, aluminio «producido en Colombia», superfosfato, Cerrejón, minería de manganeso).
- **Banco ampliado +20 % o más en cada tipo** (`banco.js`: de 560 a 681 entradas). Lo usan el Juego, el Generador, el Generador Docente y los Laberintos:

  | Grupo | Antes | Ahora |
  |---|---|---|
  | Óxidos básicos | 41 | 50 |
  | Anhídridos | 35 | 42 |
  | Hidruros | 25 | 30 |
  | Ácidos hídricos | 9 | 10 |
  | Hidróxidos | 35 | 42 |
  | Ácidos oxácidos | 42 | 51 |
  | Sales binarias | 98 | 119 |
  | Sales oxigenadas | 73 | 89 |
  | Sales ácidas | 42 | 51 |
  | Tipos de reacción | 69 | 85 |
  | Balanceo | 50 | 61 |
  | Mol y masa molar | 41 | 51 |

  Todas las reacciones y ecuaciones nuevas quedaron verificadas como balanceadas, con coeficientes mínimos, y las masas molares se recalcularon. Los ácidos hídricos son una familia cerrada: solo se agregó HSCN (ácido sulfocianhídrico), porque los demás ya estaban. Se eliminó un duplicado que ya existía en balanceo («P + O₂ → P₂O₅» aparecía dos veces).
- **Ácidos oxácidos y sales oxigenadas sin nomenclatura sistemática** (decisión del docente: se enseñan solo con la Tradicional, y Stock cuando corresponde). `banco.js` copiaba el nombre tradicional en el campo sistemático de los 42 oxácidos y las 73 oxisales («sulfato cúprico» como «Sistemática»); ese campo quedó vacío. Por eso la tabla del Generador ya muestra «—» en la columna Sistemática, la retroalimentación del Juego ya no dice «Sistemática: sulfato cúprico», y nunca se pide su nombre sistemático en ningún módulo.
- **Auditoría exacta de distractores (399 compuestos, todos los sistemas)**. Se corrigió:
  - **Distractores que en realidad eran correctos**: «sulfuro de dihidrógeno» para H₂S (ahora se acepta como sinónimo), «ácido silícico» para H₄SiO₄ (aceptado para ambas fórmulas) y «Óxido ácido» para MnO₂, SnO₂, PbO₂ y otros anfóteros (ahora se acepta).
  - **Palabras inexistentes**: fuera «fluorato», «hipofluorito», «tricromato», «trihidrogenofosfato», «germanioso» y los ácidos con estados de oxidación imposibles («percarbónico», «tungstoso»…). Los números romanos solo usan valencias que el metal tiene de verdad.
  - **Fórmulas imposibles**: cada fórmula falsa se valida (carga del catión entera y real, hasta +4; estado del elemento central de los que se enseñan). Ya no salen Na₃SO₄, CsOH₂, (NH₃)₂HPO₄, CO₃ ni H₃S, y nunca se tocan los subíndices de dentro de un oxoanión ni del NH₄.
  - **Más opciones del mismo elemento**: combinaciones («nitrito mangánico» para «nitrato manganoso»), compuestos del mismo metal en otra función (NaOH ↔ Na₂O ↔ NaH), y entre ácidos y anhídridos del mismo elemento (HCl ↔ HClO, HClO₂, HClO₃, HClO₄). En nombrar sales, óxidos, hidróxidos e hidruros, el 95-100 % de las salidas falsas ya es del mismo compuesto o elemento.
  - **Estado de oxidación**: los metales ya no reciben valores negativos imposibles (salvo −2, la confusión con el O).
  - **banco.js**: el nombre sistemático de HgOH era el de Hg₂(OH)₂, y «fluoruro estañoso/estáñico» se escribía distinto que el resto del banco (estannoso/estánnico).
- **Ácidos con distractores del mismo elemento**: los 51 ácidos del banco reciben como salidas falsas otros ácidos reales del mismo elemento central (H₃AsO₄ → ácido arsenioso) y, para los que no tienen «hermanos» en el banco, variantes con otra terminación o prefijo (ácido tungstoso, pertúngstico; ácido ciánico, cianoso; «fluoruro de dihidrógeno»).
- **Hasta 40 versiones de laberinto** (antes el tope era 8 y, al pedir 23, se quedaba en 8 sin avisar).
- **Cada rótulo junto a su casilla de origen**: el rótulo va cerca del inicio de la flecha y no en la mitad, para que no parezca una opción de la casilla a la que llega.
- **Licencia unificada: CC BY-NC 4.0** (Atribución – No comercial). El pie de 8 páginas decía CC BY-SA 4.0, mientras que el README y el certificado del Juego decían CC BY-NC 4.0; ahora todo dice CC BY-NC 4.0. Además, el pie de cada hoja generada (laberintos, guías, talleres y evaluaciones) lleva «© 2026 Harvey Bárcenas Morales · Licencia CC BY-NC 4.0».
- **Generador — taller que no se generaba**: con «Todos los grupos» + «Todos (diversos)» la página fallaba sin generar nada, porque intentaba nombrar reacciones y ecuaciones de balanceo. Ahora esos tipos usan solo compuestos con nombre.
- **Correcciones de la auditoría UX**: en celular y tableta el modo Jugar muestra una tarjeta con la casilla actual y sus salidas como botones grandes. Las puntas de flecha ya no quedan tapadas por los rótulos, tienen tamaño fijo y el color de la ruta. El título ya no se corta en 3×3. Se agregó «Reiniciar» fuera de pantalla completa y ahora limpia los errores. La clave impresa sale más grande y la letra impresa es mayor. FIN se lee al llegar. La marca de agua queda debajo de las casillas. Los botones miden al menos 44 px. Las pestañas responden a las flechas del teclado. «Comprobar ruta» distingue cuando la ruta está incompleta, y «Versiones» queda entre 1 y 8. Hay un aviso si no se marca ninguna familia, y el logo de la hoja va sin el lema, que era ilegible.

---

## 21 de septiembre — Segunda tanda de la auditoría UX y pruebas en móvil real

### Correcciones de la auditoría (prioridad alta y media)
- **Juego — audio automático**: el modal "¿Cómo jugar?" narraba con voz automáticamente al abrir, lo que en un salón silencioso podía sonar sin que el estudiante lo esperara. Ahora el audio solo se reproduce si el estudiante toca el botón "🔊 Escuchar" dentro del modal.
- **Juego — confirmación de salida inconsistente**: salir con el botón "Menú" mostraba antes un cuadro de diálogo nativo del navegador (feo y con estilo distinto al resto del sitio), mientras que el gesto "atrás" mostraba un modal propio. Ahora ambos caminos usan el mismo modal.
- **Tabla periódica — colores fuera del modelo del sitio**: la vista por defecto usaba colores propios (rojo/azul/verde) en lugar de los 4 colores que el estudiante ya asocia en el resto del sitio (ámbar = catión/metal, azul = anión/no metal). Se alineó la vista de Metales/No metales/Metaloides a esos mismos colores y se dejó como vista inicial.
- **Portada — demasiado desplazamiento antes de llegar a los módulos**: se quitó una tarjeta de consejo redundante, se compactó el cuadro de "ruta recomendada", y se movieron los ejemplos/demos de refuerzo a después del grid de módulos en vez de antes. Resultado: más del 50% menos de scroll en celular para llegar a los módulos de práctica.
- **NomenClash — dificultad de la IA al revés**: en "fácil" la IA nunca se equivocaba y en "difícil" fallaba 3 de cada 10 jugadas — lo contrario de lo que un estudiante esperaría de esos nombres. Se invirtió: ahora fácil = IA falla más seguido, difícil = IA casi no falla. También se aceleró el ritmo de los turnos de la IA (~35-40% menos espera).
- **Funciones — botones de opción pequeños**: los botones de las preguntas de práctica medían menos de 44px de alto (por debajo del tamaño mínimo recomendado para el dedo en celular). Se aumentaron a 44px.
- **Páginas de práctica sin acceso rápido**: Balanceo, Balanceo Avanzado, Estequiometría, Moles y Reacciones obligaban a desplazarse por toda la teoría antes de llegar a los ejercicios. Se agregó un enlace "Ir directo a la práctica" arriba de cada página y un botón flotante fijo para volver al menú principal.
- **NomenClash — logo duplicado**: el logo del juego estaba embebido dos veces como código de texto (base64) dentro del HTML, sumando ~123KB solo por repetirlo. Se extrajo a un archivo de imagen real que el navegador carga y guarda en caché una sola vez.

### Pruebas en dispositivo móvil real (emulación de iPhone y Android con gestos táctiles)
Se probaron los 9 archivos anteriores simulando toques reales de dedo (no solo clics de mouse) en perfiles de iPhone 13 y Pixel 7, incluyendo una partida completa del Juego jugada por gestos táctiles. Se encontró y corrigió:
- **Juego — botón "← Menú" muy pequeño**: medía solo 28px de alto en el encabezado del juego, por debajo del tamaño táctil mínimo recomendado. Se aumentó a 44px sin afectar el resto del encabezado.

No se encontraron más problemas: sin desbordamiento horizontal, sin errores de consola nuevos, y todas las confirmaciones de salida y botones de práctica funcionan igual con toque que con clic.

---

## 20 de septiembre — Guía de nomenclatura descargable y correcciones de la auditoría UX

### Nueva guía de referencia (`guia.html`)
- Página nueva con la nomenclatura completa en un solo lugar: las 9 funciones inorgánicas (cada una con su fórmula ejemplo, el patrón de nombre en Tradicional/Stock/Sistemática, y la regla de formulación con la ecuación de intercambio de valencias), las raíces latinas que cambian de nombre (azufre → sulfur-, hierro → ferr-, etc.), sufijos y prefijos de cada sistema, un esquema visual de valencias por familia (tipo tabla periódica) y las excepciones más comunes (Mn, Cr, Hg).
- Se puede **descargar como PDF** con un botón, o imprimir directamente. El PDF se generó a partir de la misma página y se compactó de **9 a 3 páginas en orientación horizontal** (columnas internas, mayor densidad solo al imprimir) sin quitar contenido.
- Se agregó el enlace a la guía en el menú de las 14 páginas del sitio, y una mención destacada en la portada y en Principios.
- Contenido revisado contra `teoria.html` y `banco.js` (la fuente de verdad curricular del sitio) y se corrigieron **2 errores reales** encontrados en el proceso: el nombre de `Na₂HPO₄` (era "fosfato ácido de disodio", debía ser "fosfato monoácido de sodio") y la clasificación de "los tres tipos de hidruro" (incluía el agua por error).
- Se quitaron las referencias explícitas a "Colombia"; la equivalencia óxido ácido = anhídrido ahora se explica sin mencionar el país.

### Modal de bienvenida en la portada
- Aparece automáticamente la primera vez que alguien visita el sitio, explica el modelo de 4 colores y la ruta recomendada, y tiene un botón para descargar la guía en PDF directamente. No vuelve a aparecer solo, pero se puede reabrir con el botón "¿Qué es IonNom?".

### Correcciones en Principios (`teoria.html`)
- El diagrama de "Ejemplos de cálculo" (Estados de Oxidación) se veía como un **recuadro en blanco** — tenía un error de código (etiquetas HTML dentro de un SVG, donde no son válidas) que rompía el render. Se reemplazó por una animación real: cada línea del cálculo aparece paso a paso cuando el estudiante llega a esa parte de la página.
- Los 5 ejemplos cotidianos de la sección "Conceptos Base" (NaCl, CaO, Fe₂O₃, NaHCO₃, Ca(OH)₂) ahora son **clicables**: al tocarlos se despliega el desglose completo con colores y los tres nombres, igual que ya pasaba con el ejemplo fijo de Fe₂(SO₄)₃.
- Se corrigió un desbordamiento horizontal en celular (~137px) causado por las tablas anchas del archivo: ahora se pueden desplazar hacia los lados en vez de romper el diseño de la página.

---

## 19 de septiembre — Auditoría UX/UI completa y corrección de bugs reportados

### Auditoría de experiencia de usuario
Se hizo una auditoría de UX/UI enfocada en adolescentes de secundaria y se implementaron sus 10 hallazgos principales:
1. **Modo Libre vs. Modo Estudiante** en el Juego: Modo Libre ahora muestra un resultado ligero y celebratorio, sin el certificado formal (que se reserva para Modo Estudiante, donde sí cuenta para la nota).
2. **Tutorial inicial en NomenClash**: carrusel de 4 pasos la primera vez que se juega, más un aviso visible (no solo en el registro de texto) cuando una jugada es inválida.
3. **Tabla periódica en celular**: celdas más grandes y texto legible (antes eran ilegibles).
4. **Generador de talleres**: ahora se adapta a pantallas de celular (antes no tenía ningún ajuste).
5. Corrección de un **selector CSS roto** que impedía reducir el título del Juego en pantallas pequeñas.
6. **Iconos además de color** en las respuestas correctas/incorrectas del Juego (para estudiantes con daltonismo).
7. **Gamificación ligera** en el Juego: racha de aciertos visible y barra de progreso hacia la meta de 1.000 preguntas.
8. Se **unificaron los colores y tipografía** repetidos en 9 archivos distintos a un solo archivo compartido (`assets/shared-tokens.css`), para que futuros ajustes de diseño no haya que repetirlos uno por uno.
9. Se agregó **barra de progreso y pistas** a las páginas de práctica (Balanceo, Balanceo Avanzado, Estequiometría, Moles, Reacciones), que antes solo mostraban un contador de texto.
10. Se agregaron **anuncios para lectores de pantalla** (accesibilidad) en el feedback de respuestas de todo el sitio.

### Bugs reportados por el docente
- **Factores de conversión**: ahora se muestran como fracciones verticales reales (numerador sobre denominador) en Estequiometría, para que se vea la cancelación de unidades.
- **NomenClash — corrección química real**: la carta "Enlace Iónico" (que combina 2 cationes iguales) calculaba mal la fórmula resultante, lo que hacía que el juego rechazara como incorrectas respuestas que en realidad eran correctas (ej. "trióxido de dihierro" para Fe₂O₃). Corregido de raíz.
- **NomenClash — contraste**: el recuadro "¿Por qué?" del modal de retroalimentación tenía texto casi invisible en modo oscuro. Corregido.
- **Simulador**: se agregó la reacción Al + HCl (que faltaba, aunque el aluminio sí reacciona con ácido clorhídrico).

---

## 17 de septiembre — Reportes por curso en Google Sheets

- Las hojas "Curso X" del reporte de analíticas solo mostraban las cifras **históricas** (todas las partidas jugadas alguna vez). Ahora también muestran las cifras del **periodo académico vigente** (las que realmente cuentan para la Nota de juego), para que la docente pueda comparar a todo el curso de un vistazo sin abrir la app estudiante por estudiante.

---

## 16 de septiembre — Confiabilidad del registro de partidas y ampliación del banco de preguntas

- **Freno de salida accidental**: recargar la página, cerrar la pestaña o usar el botón "atrás" a mitad de una partida ahora muestra una advertencia antes de perder el progreso (antes no existía este aviso, a pesar de que se creía que sí).
- **Modal de envío de resultados**: reemplaza el aviso de texto (fácil de pasar por alto en celular) por un modal claro, con botón de "Reintentar envío" si falla la conexión, sin perder el progreso de la partida.
- **Guardado más confiable al salir por el menú**: se verifica que el backend realmente guardó la sesión (antes un fallo silencioso del servidor se daba por guardado sin estarlo).
- **Corrección de cálculo en partidas abandonadas**: una sesión abandonada a mitad de camino se estaba contando con el denominador de 20 preguntas completas en vez de las que realmente se alcanzaron a responder, penalizando injustamente a estudiantes que abandonaban tras acertar pocas preguntas. Se corrigió el cálculo hacia adelante y se recalcularon retroactivamente las sesiones ya registradas (afectó a 15 de 177 estudiantes, con ajustes menores de nota).
- **Banco de compuestos ampliado** en sales binarias, sales oxigenadas y sales ácidas (+35, +26 y +13 compuestos respectivamente, todos verificados por balance de cargas), y corrección de un compuesto duplicado y mal clasificado (NaHCO₃ aparecía dos veces, una de ellas como sal oxigenada cuando en realidad es una sal ácida).

---

## 14 de septiembre — Corrección de preguntas sin respuesta correcta

- Se encontraron y corrigieron **40 compuestos** (en ácidos oxácidos, sales oxigenadas y ácidos hídricos) donde el juego podía generar una pregunta de opción múltiple **sin ninguna respuesta correcta entre las 4 opciones**, por una inconsistencia entre cómo se generaban las opciones y cómo se validaba la respuesta. Reportado originalmente por un docente tras ver el caso real de un estudiante.

---

*Generado a partir del historial de Git del repositorio. Para el detalle técnico completo de cada cambio, cada línea de este resumen corresponde a uno o más commits — pregúntale a Claude por el commit correspondiente si necesitas más detalle.*

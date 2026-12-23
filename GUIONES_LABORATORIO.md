# Guiones del laboratorio virtual

Archivo generado con `herramientas/guiones-laboratorio.js` a partir de `assets/lab3d-practicas.js`. No editarlo a mano: se cambia la práctica y se vuelve a generar.

Las piezas 3D se modelan en Blender (`herramientas/blender/laboratorio_glb.py`) y se exportan a `lab3d.glb`. Hay 15 prácticas.

---

## 1. Titulación ácido-base: ¿qué concentración tiene el ácido?

**Tema:** Ácidos, bases y pH · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#titulacion`

**Pregunta:** ¿Cuál es la concentración de una solución de ácido clorhídrico si se neutraliza con hidróxido de sodio 0,100 M?

**Objetivo:** Determinar la concentración desconocida de una solución de HCl por titulación con NaOH 0,100 M y reconocer el punto final con fenolftaleína.

**Materiales:** Soporte universal con pinza, bureta de 50 mL, matraz Erlenmeyer de 250 mL, pipeta volumétrica de 20 mL con pera de succión, HCl de concentración desconocida, NaOH 0,100 M, fenolftaleína.

**Seguridad:**
- El NaOH y el HCl irritan y queman la piel y los ojos: bata, gafas y guantes.
- Nunca pipetees con la boca: usa la pera de succión.
- Si te salpica, lava con abundante agua durante 15 minutos y avisa al docente.
- Recoge los residuos en el recipiente rotulado que indique el docente; no los botes al desagüe.

**Referentes:** DBA 10.3; repasa 9.2 y 9.3 · Estándar: cálculos cuantitativos (estequiometría) · Priorizado: 10.°, pH con experimentos sencillos

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los reactivos. | Tocar cualquier frasco sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_ENRASE_BURETA` | Con la llave cerrada, lleva el frasco de NaOH a la bureta para llenarla hasta 0,0 mL. | Liq_Bureta_50mL sube hasta la marca 0,0 mL. | Llave abierta: la base se derrama en el mesón y se restan puntos. |
| `STATE_03_ALICUOTA_ACIDO` | Toma la pipeta, llénala en el frasco de HCl y descarga los 20,0 mL en el Erlenmeyer. | El ácido, incoloro, queda en el fondo del matraz. | Usar el vaso: «Usa el matraz Erlenmeyer para evitar salpicaduras al agitar». |
| `STATE_04_INDICADOR` | Agrega 3 gotas de fenolftaleína al Erlenmeyer y ponlo debajo de la bureta. | Caen 3 gotas; el líquido sigue incoloro porque el medio es ácido. | Titular sin indicador: nunca cambia de color y hay que preparar otra muestra. |
| `STATE_05_VALORACION` | Abre la llave y agrega NaOH. Ve rápido al principio y gota a gota cuando el rosado tarde en desaparecer. Cierra la llave cuando el rosado pálido se quede. | Cada gota deja un destello rosado (#FADADD) que desaparece al agitar. | Llave al 100 %: chorro continuo y sobretitulación. |
| `STATE_06_EQUIVALENCIA` | Toca la bureta para leer el volumen gastado y anótalo. | La cámara se acerca al menisco y aparece la lupa. | Más de 0,2 mL de exceso: color fucsia y estado «Sobretitulación». |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

**Tabla de datos:** Lectura inicial (mL) · Lectura final (mL) · NaOH gastado (mL) · Color final

**Cálculos:** 1, con tolerancia de 2 %.

**Preguntas de análisis:**
1. ¿Por qué el rosado aparece y desaparece antes del punto final? Explícalo con los iones H⁺ y OH⁻.
2. Si te pasas del punto final, ¿la concentración calculada queda mayor o menor que la real? ¿Por qué?
3. ¿Cambiaría el resultado si agregas agua destilada al Erlenmeyer antes de titular? Justifica con los moles.

---

## 2. Ensayo a la llama: el color de los electrones

**Tema:** Átomo y configuración electrónica · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#llama`

**Pregunta:** ¿Se puede saber qué metal hay en una sal por el color que da a la llama?

**Objetivo:** Relacionar el color que dan distintas sales a la llama con las transiciones electrónicas del metal que contienen e identificar una sal desconocida.

**Materiales:** Mechero Bunsen, fósforos, asa de nicrom, HCl para limpiar, cloruros de litio, sodio, potasio, calcio y cobre (II), y una sal desconocida.

**Seguridad:**
- Cabello recogido y nada inflamable cerca del mechero.
- El HCl 6 M para limpiar el asa quema la piel y desprende vapores: trabaja en un lugar ventilado o en campana.
- El asa queda muy caliente: tómala solo por el mango.
- Recoge los residuos en el recipiente rotulado que indique el docente; no los botes al desagüe.

**Referentes:** DBA 10.3 · Estándar: estructura atómica según diferentes teorías · Priorizado: 10.°, estructura atómica y configuración electrónica

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los reactivos. | Tocar cualquier frasco sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_LLAMA` | Enciende el mechero con los fósforos. | Aparece una llama azul, casi sin color propio. | Llevar una muestra sin llama: «Enciende primero el mechero». |
| `STATE_03_LIMPIEZA` | Limpia el asa: métela en el HCl y luego en la llama, hasta que no dé color. | La llama se mantiene azul: el asa está limpia. | Asa sin limpiar: el amarillo del sodio tapa los demás colores. |
| `STATE_04_MUESTRAS` | Lleva el asa a cada sal y luego a la llama. Limpia el asa con HCl antes de cambiar de sal. Registra las 5 sales conocidas. | La llama toma el color del catión. | No limpiar entre muestras: los colores se mezclan y la prueba no vale. |
| `STATE_05_DESCONOCIDA` | Haz lo mismo con la sal desconocida y compara su color con tu tabla. | La llama toma uno de los colores ya vistos. | Identificar sin comparar: el catión elegido no coincide con el color. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

**Tabla de datos:** Muestra · Color de la llama

**Cálculos:** 1, con tolerancia de 1 %.

**Preguntas de análisis:**
1. ¿Qué parte de la sal da el color: el catión o el cloruro? ¿Qué dato de tu tabla lo demuestra?
2. Explica con niveles de energía por qué el litio y el sodio dan colores distintos.
3. ¿Qué fotón tiene más energía: el rojo del litio o el violeta del potasio? Usa E = h · c ÷ λ (Li: 671 nm; K: 404 nm).

---

## 3. ¿Qué metal reacciona más? Serie de actividad

**Tema:** Tabla periódica · **Tiempo:** 15 min · **Dirección:** `laboratorio.html#metales`

**Pregunta:** ¿En qué orden de reactividad quedan el magnesio, el zinc, el hierro y el cobre frente al ácido clorhídrico?

**Objetivo:** Ordenar cuatro metales por su reactividad con HCl y relacionar ese orden con su facilidad para perder electrones.

**Materiales:** Gradilla con 4 tubos de ensayo, trozos de tamaño parecido de Mg, Zn, Fe y Cu, HCl 1 M, probeta, fósforos.

**Seguridad:**
- El HCl 1 M irrita la piel y los ojos: usa guantes.
- El hidrógeno es inflamable: usa cantidades pequeñas y acerca el fósforo solo a la boca del tubo.
- No tapes los tubos: el gas aumenta la presión.
- Apunta la boca de los tubos lejos de las personas.
- Recoge los residuos en el recipiente rotulado que indique el docente; no los botes al desagüe.

**Referentes:** DBA 10.3 · Estándar: tabla periódica y propiedades · Priorizado: 10.°, propiedades periódicas y reactividad

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los reactivos. | Tocar cualquier frasco sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_METALES` | Pon un metal en cada tubo: magnesio, zinc, hierro y cobre. | Cada trozo cae al fondo de un tubo. | Dos metales en el mismo tubo: no se sabría cuál reacciona. |
| `STATE_03_ACIDO` | Agrega el mismo volumen de HCl a cada tubo y registra lo que ves. | Salen burbujas de H₂ con distinta rapidez; el cobre no reacciona. | Agregar más ácido a un tubo: deja de ser una comparación justa. |
| `STATE_04_GAS` | Acerca un fósforo encendido a la boca del tubo del magnesio para identificar el gas. | Se oye un «¡pop!»: el gas es hidrógeno. | Probar en el tubo del cobre: no pasa nada porque no hay gas. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

**Tabla de datos:** Metal · Lo que se observa · H₂ en 60 s (mL), dato de ejemplo · Fósforo encendido

**Cálculos:** 1, con tolerancia de 3 %.

**Preguntas de análisis:**
1. Ordena los metales del más al menos reactivo y di qué dato usaste para cada uno.
2. ¿Por qué el cobre no desprende hidrógeno con HCl?
3. Potenciales de reducción: Mg −2,37 V; Zn −0,76 V; Fe −0,44 V; Cu +0,34 V. ¿Qué relación hay entre estos valores y el orden que observaste?

---

## 4. ¿Conduce o no conduce? Pistas del enlace químico

**Tema:** Enlace químico · **Tiempo:** 15 min · **Dirección:** `laboratorio.html#conductividad`

**Pregunta:** ¿Qué sustancias conducen la corriente eléctrica y qué dice eso sobre su enlace?

**Objetivo:** Relacionar la conductividad eléctrica de sólidos y soluciones con el tipo de enlace y con la presencia de partículas cargadas que se mueven.

**Materiales:** Sensor con bombillo y dos electrodos, agua destilada, sal sólida, lámina de cobre, soluciones de sal, azúcar, vinagre y HCl 0,1 M, frasco lavador.

**Seguridad:**
- El sensor usa pilas de bajo voltaje. Nunca pruebes con la corriente de la casa.
- El HCl irrita: evita el contacto con la piel.
- Recoge los residuos en el recipiente rotulado que indique el docente; no los botes al desagüe.

**Referentes:** Repaso de 8.°. DBA 8.2 · Estándar: estructura del átomo y enlaces · Priorizado: 10.°, tipos de enlace

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los reactivos. | Tocar cualquier frasco sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_SOLIDOS` | Toca con el sensor los dos sólidos: la sal y la lámina de cobre. | El bombillo enciende con el cobre y queda apagado con la sal sólida. | — |
| `STATE_03_SOLUCIONES` | Mete el sensor en cada líquido. Enjuágalo con agua destilada entre una muestra y otra. | El bombillo brilla mucho, poco o nada según los iones que haya. | No enjuagar: los iones que quedan en los electrodos contaminan la muestra siguiente. |
| `STATE_04_CLASIFICACION` | Toca el sensor para resumir: clasifica la sal y el azúcar. | Se registra la clasificación en el cuaderno. | Clasificación que no coincide con los datos. |

**Tabla de datos:** Muestra · Bombillo · ¿Hay cargas libres?

**Preguntas de análisis:**
1. La sal sólida y la sal disuelta tienen los mismos iones. ¿Por qué solo una conduce?
2. El vinagre y el HCl son ácidos. ¿Por qué el bombillo brilla distinto? Usa las palabras electrolito fuerte y débil.
3. Con estos datos, ¿se puede afirmar que toda sustancia que conduce tiene enlace iónico? Usa el cobre y el HCl como evidencia.

---

## 5. Del elemento al óxido, y del óxido al ácido o la base

**Tema:** Funciones químicas · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#oxidos`

**Pregunta:** ¿Los óxidos de los metales y los de los no metales forman lo mismo cuando reaccionan con el agua?

**Objetivo:** Obtener un óxido básico y un óxido ácido, hacerlos reaccionar con agua e identificar con papel indicador el hidróxido y el ácido que forman.

**Materiales:** Mechero, pinzas para crisol, cinta de magnesio, azufre en polvo, cuchara de combustión, dos vasos con agua destilada, papel indicador de pH.

**Seguridad:**
- Nunca mires directamente la llama del magnesio: su luz daña la retina.
- El SO₂ es tóxico e irrita los pulmones: el azufre se quema solo en campana de extracción y en cantidades muy pequeñas.
- El magnesio encendido no se apaga con agua: usa arena seca.
- Recoge los residuos en el recipiente rotulado que indique el docente; no los botes al desagüe.

**Referentes:** DBA 10.3; repasa 9.2 · Estándar: cambios químicos en la vida cotidiana y el ambiente · Priorizado: 10.°, nomenclatura inorgánica

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los reactivos. | Tocar cualquier frasco sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_LLAMA` | Enciende el mechero con los fósforos. | Llama azul. | — |
| `STATE_03_MAGNESIO` | Con las pinzas, lleva la cinta de magnesio al mechero y luego deja el polvo blanco en el vaso 1. | Luz blanca muy intensa y polvo blanco de MgO. | Echar el magnesio al agua sin quemarlo: no se forma el óxido. |
| `STATE_04_AZUFRE` | Lleva la cuchara con azufre al mechero y luego métela en el vaso 2, sin tocar el agua, para que el gas se disuelva. | Llama azul y gas SO₂ que se disuelve en el agua. | Meter el azufre sin quemarlo: no reacciona con el agua. |
| `STATE_05_PH` | Mide el pH de los dos vasos con el papel indicador. | El papel queda azul verdoso en el vaso 1 y rojo anaranjado en el vaso 2. | Leer mal la escala de color. |

**Tabla de datos:** Elemento · Óxido formado · Aspecto al quemarse · pH de la solución · Producto con agua

**Preguntas de análisis:**
1. Escribe las dos ecuaciones de cada elemento (con el oxígeno y con el agua) y nombra los productos en los tres sistemas.
2. ¿Qué diferencia hay entre un óxido básico y un anhídrido? Usa los pH que mediste.
3. El SO₂ que sale de algunas industrias se disuelve en las nubes. ¿Qué efecto tiene en la lluvia y en los suelos?

---

## 6. ¿Se pierde masa? Conservación y reactivo limitante

**Tema:** Balanceo y estequiometría · **Tiempo:** 25 min · **Dirección:** `laboratorio.html#limitante`

**Pregunta:** ¿Por qué al agregar cada vez más bicarbonato al mismo vinagre llega un momento en que ya no sale más gas?

**Objetivo:** Comprobar la ley de conservación de la masa en un sistema cerrado y reconocer el reactivo limitante midiendo la masa de CO₂ que se desprende.

**Materiales:** Balanza, matraz Erlenmeyer de 250 mL, ácido acético 0,500 M (vinagre diluido; 100 mL por ensayo), bicarbonato de sodio (2,10 g; 4,20 g; 6,30 g y 8,40 g), un globo.

**Seguridad:**
- No tapes el matraz con un tapón rígido: el gas puede hacerlo saltar. El globo se estira.
- No uses más bicarbonato del indicado con el globo puesto.
- Recoge los residuos en el recipiente rotulado que indique el docente; no los botes al desagüe.

**Referentes:** DBA 10.3 · Estándar: cálculos cuantitativos (estequiometría) · Priorizado: 10.°, conservación de masa y carga

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los reactivos. | Tocar cualquier frasco sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_CERRADO` | Sistema cerrado. Pon el matraz en la balanza, agrega el bicarbonato (4,20 g) y tapa rápido con el globo. | El globo se infla y la masa no cambia. | Agregar el bicarbonato con el matraz fuera de la balanza: no se conoce la masa inicial. |
| `STATE_03_ABIERTO` | Sistema abierto. Vacía el matraz en el lavabo, ponle vinagre nuevo, llévalo a la balanza y agrega bicarbonato. Repite: cada vez se usa más (2,10; 4,20; 6,30 y 8,40 g). | Burbujas de CO₂; la balanza baja hasta que termina la reacción. | Usar vinagre ya gastado: el ensayo no se puede comparar. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

**Tabla de datos:** Ensayo · NaHCO₃ (g) · Masa antes (g) · Masa después (g) · CO₂ que salió (g)

**Cálculos:** 2, con tolerancia de 2 % y 2 %.

**Preguntas de análisis:**
1. ¿Qué demuestra el ensayo cerrado sobre la masa? ¿Por qué el ensayo abierto parece contradecirlo?
2. En tu gráfica, ¿desde qué masa de bicarbonato la curva deja de subir? Explica qué se acabó.
3. Tus valores de CO₂ son un poco menores que los teóricos. ¿Dónde quedó el gas que falta?

---

## 7. ¿Cuánta agua esconde un cristal azul?

**Tema:** El mol y la masa molar · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#hidrato`

**Pregunta:** ¿Cuál es el valor de x en la fórmula CuSO₄·xH₂O?

**Objetivo:** Determinar el número de moles de agua de cristalización del sulfato de cobre (II) hidratado a partir de la pérdida de masa.

**Materiales:** Crisol, trípode con malla, mechero, pinzas para crisol, balanza, sulfato de cobre (II) hidratado, gotero con agua.

**Seguridad:**
- El sulfato de cobre (II) es tóxico si se traga y daña los ríos: no lo botes por el desagüe.
- El crisol caliente se ve igual que el frío: tómalo siempre con pinzas.
- Calienta suave: por encima de unos 600 °C la sal se descompone y salen gases tóxicos.
- Recoge los residuos en el recipiente rotulado que indique el docente; no los botes al desagüe.

**Referentes:** DBA 10.3 · Estándar: cálculos cuantitativos (estequiometría) · Priorizado: 10.°, estequiometría

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los reactivos. | Tocar cualquier frasco sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_CRISOL` | Pesa el crisol vacío en la balanza. | La balanza muestra la masa del crisol. | — |
| `STATE_03_MUESTRA` | Agrega el hidrato azul al crisol y registra la nueva masa. | Aparece la sal azul y sube la masa. | — |
| `STATE_04_CALENTAR` | Lleva el crisol al trípode, enciende el mechero con los fósforos y espera el cambio de color. | La sal pasa de azul a casi blanca y sale vapor. | — |
| `STATE_05_ENFRIAR` | Apaga el mechero (tócalo) y espera a que el crisol se enfríe. | El termómetro del panel baja a temperatura ambiente. | Pesar en caliente: el aire que sube empuja el plato y la masa sale menor. |
| `STATE_06_PESAR` | Usa las pinzas para llevar el crisol a la balanza y registra la masa final. | La balanza muestra la masa sin agua. | Tomar el crisol con la mano: «Riesgo de quemadura: usa las pinzas». |
| `STATE_07_REVERSIBLE` | Agrega gotas de agua a la sal del crisol y observa. | La sal vuelve a ponerse azul: el cambio es reversible. | — |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

**Tabla de datos:** Medida · Masa (g) · Color de la sal

**Cálculos:** 3, con tolerancia de ± 0.011 y 2 % y 3 %.

**Preguntas de análisis:**
1. ¿A qué número entero se acerca tu resultado? ¿Qué errores explican la diferencia?
2. Calcula el porcentaje de agua que obtuviste y compáralo con el teórico (36,1 %).
3. Si apagas el mechero antes de tiempo, ¿el valor de x sale mayor o menor? Explica.

---

## 8. Ley de Boyle: presión y volumen de un gas

**Tema:** Leyes de los gases · **Tiempo:** 15 min · **Dirección:** `laboratorio.html#boyle`

**Pregunta:** ¿Cómo cambia la presión de un gas cuando se reduce su volumen sin cambiar la temperatura?

**Objetivo:** Encontrar la relación entre la presión y el volumen de una cantidad fija de aire a temperatura constante.

**Materiales:** Jeringa de 60 mL con el extremo cerrado, sensor de presión, manguera corta.

**Seguridad:**
- No fuerces el émbolo: la jeringa puede soltarse o romperse.
- Revisa que la conexión esté bien ajustada antes de comprimir.
- Recoge los residuos en el recipiente rotulado que indique el docente; no los botes al desagüe.

**Referentes:** Repaso de 8.°. DBA 8.3 · Estándar: gases ideales y reales (8.° y 9.°) · Priorizado: 8.°, gas ideal y relaciones T-P-V-n

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los reactivos. | Tocar cualquier frasco sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_CONEXION` | Con el émbolo en 60 mL, conecta el sensor a la jeringa (tócalo). | El sensor marca la presión del aire: cerca de 75 kPa. | — |
| `STATE_03_MEDICIONES` | Mueve el émbolo con el control y toca el sensor para registrar la presión en 60, 50, 40, 30 y 20 mL. Espera a que la lectura se quede quieta. | Al comprimir, la presión sube cada vez más rápido. | Medir apenas se comprime: el gas se calentó y la presión sale más alta. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

**Tabla de datos:** Volumen (mL) · Presión (kPa) · P × V (kPa·mL)

**Cálculos:** 2, con tolerancia de 1 % y 2 %.

**Preguntas de análisis:**
1. ¿La gráfica es una recta o una curva? ¿Qué significa eso sobre la relación entre P y V?
2. Explica con el modelo de partículas por qué sube la presión al reducir el volumen.
3. Si repites la práctica en Cartagena, a nivel del mar, ¿qué cambiaría en tu tabla y qué se mantendría?

---

## 9. Preparar y diluir una solución

**Tema:** Soluciones y concentración · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#solucion`

**Pregunta:** ¿Cómo se prepara una solución de concentración exacta y qué cambia al diluirla?

**Objetivo:** Preparar 250 mL de solución 0,100 M de CuSO₄ y obtener de ella una solución diluida de concentración conocida.

**Materiales:** Balanza, vaso de precipitados, espátula, varilla de vidrio, balón aforado de 250 mL, balón aforado de 100 mL, pipeta, agua destilada, CuSO₄·5H₂O.

**Seguridad:**
- El sulfato de cobre (II) irrita los ojos y es tóxico para los peces: recoge los residuos, no los botes por el desagüe.
- No pipetees con la boca.

**Referentes:** Repaso de 9.°. DBA 9.3 · Estándar: relaciones cuantitativas en soluciones (8.° y 9.°) · Priorizado: 9.°, formación de soluciones

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los reactivos. | Tocar cualquier frasco sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_TARA` | Pon el vaso en la balanza y tócala para tarar (dejarla en 0,00 g). | La balanza pasa de la masa del vaso a 0,00 g. | Pesar sin tarar: la masa del vaso se suma a la de la sal. |
| `STATE_03_PESADA` | Agrega CuSO₄·5H₂O al vaso hasta 6,24 g (± 0,10 g). Con el botón eliges porción grande o pequeña. Toca la balanza para registrar. | La masa sube con cada porción. | Pasarse de la masa: no se devuelve sal al frasco, porque se contamina; se corrige con la concentración real. |
| `STATE_04_DISOLVER` | Agrega agua al vaso y agita con la varilla hasta que no quede sólido. | La solución se pone azul. | Llevar la sal seca al balón: se queda pegada en el cuello. |
| `STATE_05_TRASVASE` | Pasa la solución del vaso al balón de 250 mL y enjuaga el vaso con agua para arrastrar los restos: vuelve a pasarlos al balón. | El balón queda lleno a medias. | No enjuagar: queda soluto en el vaso y la concentración real es menor. |
| `STATE_06_AFORO` | Completa con agua el balón de 250 mL y ajusta con el control hasta que el menisco toque la marca. Luego pulsa «Listo». | La lupa muestra el menisco y la marca de aforo. | Pasarse de la marca: la solución queda más diluida y hay que repetirla. |
| `STATE_07_DILUCION` | Con la pipeta toma 10,0 mL del balón de 250 mL, pásalos al balón de 100 mL y completa con agua hasta la marca. En el laboratorio real, tapa e invierte cada balón varias veces para mezclar. | La solución nueva es de un azul mucho más pálido. | — |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

**Tabla de datos:** Dato · Valor · Unidad

**Cálculos:** 2, con tolerancia de 2 % y 2 %.

**Preguntas de análisis:**
1. ¿Por qué se disuelve primero en el vaso y no directamente en el balón aforado?
2. Explica con partículas por qué la solución 2 es más pálida si el soluto es el mismo.
3. Si te pasas de la marca de aforo, ¿la concentración queda mayor o menor? ¿Por qué no sirve sacar el exceso con un gotero?

---

## 10. ¿Qué hace más rápida una reacción?

**Tema:** Reacciones químicas · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#velocidad`

**Pregunta:** ¿Cómo influye la concentración del ácido en la rapidez con que reacciona el magnesio?

**Objetivo:** Medir el tiempo que tarda en consumirse el magnesio en HCl de cuatro concentraciones y representar la rapidez en una gráfica.

**Materiales:** Vasos de precipitados, HCl 0,5 M; 1,0 M; 1,5 M y 2,0 M, trozos iguales de cinta de magnesio (3 cm), cronómetro, plancha.

**Seguridad:**
- El HCl 2,0 M quema la piel: guantes y gafas.
- Se desprende hidrógeno, que es inflamable: aleja las llamas y ventila.
- Recoge los residuos en el recipiente rotulado que indique el docente; no los botes al desagüe.

**Referentes:** DBA sin DBA directo; apoya 10.3 · Estándar: velocidad de reacción · Priorizado: 9.°, temperatura y velocidad de reacción

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los reactivos. | Tocar cualquier frasco sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_CONCENTRACION` | Lleva una cinta de magnesio a cada vaso de HCl a 20 °C (0,5; 1,0; 1,5 y 2,0 M) y anota el tiempo que tarda en desaparecer. | Burbujas de H₂; el cronómetro se detiene cuando desaparece el metal. | Dos cintas en el mismo vaso: cambia la cantidad de magnesio y ya no se compara solo la concentración. |
| `STATE_03_TEMPERATURA` | Repite con el vaso de HCl 1,0 M que está a 40 °C en la plancha. | La reacción es mucho más rápida que a 20 °C. | — |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

**Tabla de datos:** HCl (mol/L) · Temperatura (°C) · Tiempo (s) · Rapidez, 1/t (s⁻¹)

**Cálculos:** 1, con tolerancia de 3 %.

**Preguntas de análisis:**
1. ¿Qué forma tiene la gráfica de rapidez contra concentración? ¿Qué relación indica?
2. ¿Cuáles fueron las variables independiente, dependiente y controladas en los cuatro primeros ensayos?
3. Explica con la teoría de las colisiones por qué la reacción fue más rápida a 40 °C: ¿qué cambia en el número de choques y en su energía? Apóyate en tus tiempos.

---

## 11. Construye una pila: electricidad de una reacción

**Tema:** Óxido-reducción · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#pila`

**Pregunta:** ¿Qué pareja de metales produce el mayor voltaje y por qué?

**Objetivo:** Construir celdas galvánicas, identificar qué metal se oxida y qué ion se reduce, y usar el voltaje medido para comparar la tendencia de los metales a perder electrones.

**Materiales:** Dos vasos, láminas de zinc, cobre y hierro, soluciones 1,0 M de sulfato de zinc, sulfato de cobre (II) y sulfato de hierro (II), puente salino de KNO₃, voltímetro con cables.

**Seguridad:**
- Los sulfatos de cobre (II) y de zinc contaminan el agua: recógelos en un recipiente de residuos.
- Lija las láminas con guantes.
- Enjuaga el puente salino, o usa uno nuevo, antes de cambiar de celda.

**Referentes:** DBA 10.3 · Estándar: cambios químicos en la vida cotidiana y el ambiente · Priorizado: 10.°, mecanismos de reacción (redox)

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los reactivos. | Tocar cualquier frasco sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_ELECTRODOS` | Pon cada lámina en la solución que tiene los iones de su mismo metal. | Las tres medias celdas quedan armadas. | Zinc en la solución de cobre (II): se cubre de cobre y los electrones no pasan por el cable. |
| `STATE_03_SIN_PUENTE` | Toca el voltímetro para medir la celda de zinc y cobre sin puente salino. | El voltímetro marca 0,00 V. | — |
| `STATE_04_CELDAS` | Lleva el puente salino a la solución de CuSO₄ (une zinc y cobre) y toca el voltímetro. Repite con la solución de FeSO₄ (hierro y cobre) y con la de ZnSO₄ (zinc y hierro). | El voltímetro marca un valor distinto para cada pareja. | Elegir mal el ánodo: se pide comparar los potenciales de reducción de la tabla. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

**Tabla de datos:** Celda · Ánodo (−) · Cátodo (+) · Voltaje medido (V)

**Cálculos:** 1, con tolerancia de 1 %.

**Preguntas de análisis:**
1. ¿Qué función cumple el puente salino? Usa la medida sin puente como evidencia.
2. Escribe las semirreacciones de la celda de mayor voltaje e indica quién se oxida y quién se reduce.
3. Calcula E° de cada celda y compáralo con tu voltaje medido. ¿Por qué pueden ser un poco menores?

---

## 12. ¿Qué tan pura es una cáscara de huevo?

**Tema:** Química en la industria · **Tiempo:** 20 min · **Dirección:** `laboratorio.html#cascara`

**Pregunta:** ¿Qué porcentaje de una cáscara de huevo es carbonato de calcio?

**Objetivo:** Calcular la pureza en CaCO₃ de una cáscara de huevo a partir de la masa de CO₂ que se desprende con HCl en exceso.

**Materiales:** Balanza, matraz Erlenmeyer, HCl 2,0 M en exceso, cáscara de huevo limpia, seca y molida.

**Seguridad:**
- El HCl 2,0 M quema la piel: guantes, gafas y bata.
- Agrega la cáscara poco a poco: la espuma puede derramarse.
- Recoge los residuos en el recipiente rotulado que indique el docente; no los botes al desagüe.

**Referentes:** DBA 10.3 · Estándar: cálculos cuantitativos (estequiometría) · Priorizado: 10.°, procesos industriales

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los reactivos. | Tocar cualquier frasco sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_ENSAYO_1` | Pon HCl en el matraz, llévalo a la balanza y agrega la cáscara. Espera a que dejen de salir burbujas y registra. | Efervescencia de CO₂; la balanza baja hasta quedar quieta. | Agregar la cáscara fuera de la balanza: no se conoce la masa inicial. |
| `STATE_03_ENSAYO_2` | Repite para comparar: vacía el matraz en residuos, pon HCl nuevo y haz un segundo ensayo. | Segundo dato para promediar. | Usar el ácido gastado: puede no alcanzar para toda la cáscara. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

**Tabla de datos:** Ensayo · Cáscara (g) · Masa antes (g) · Masa después (g) · CO₂ (g)

**Cálculos:** 2, con tolerancia de 2 % y 2 %.

**Preguntas de análisis:**
1. Calcula la pureza con el ensayo 2 y promedia. ¿Los dos resultados son parecidos?
2. ¿Por qué el HCl debe estar en exceso? ¿Qué pasaría con la pureza calculada si no lo estuviera?
3. Una planta de cal recibe piedra con 90 % de CaCO₃. ¿Por qué le importa conocer ese dato antes de comprar?

---

## 13. Curva de calentamiento: ¿a cuánto hierve el agua en tu ciudad?

**Tema:** Teorías, leyes y modelos · **Tiempo:** 15 min · **Dirección:** `laboratorio.html#calentamiento`

**Pregunta:** ¿Por qué la temperatura deja de subir mientras el hielo se derrite y mientras el agua hierve?

**Objetivo:** Construir la curva de calentamiento del agua y explicar los cambios de estado con el modelo de partículas.

**Materiales:** Plancha de calentamiento, vaso de precipitados, hielo, termómetro, soporte con pinza, cronómetro.

**Seguridad:**
- El vapor quema más que el agua: no pongas la mano encima.
- No toques la plancha aunque esté apagada: sigue caliente.
- Sostén el termómetro con la pinza, sin que toque el fondo.
- Recoge los residuos en el recipiente rotulado que indique el docente; no los botes al desagüe.

**Referentes:** Repaso de 6.°. DBA 6.2 · Estándar: sólidos, líquidos y gases según el movimiento de las moléculas (8.° y 9.°) · Priorizado: 9.°, teoría cinético-molecular

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los reactivos. | Tocar cualquier frasco sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_MONTAJE` | Pon el termómetro en el vaso con hielo. | El termómetro baja a −10 °C. | Encender la plancha sin termómetro: se pierden los primeros datos. |
| `STATE_03_CALENTAR` | Enciende la plancha (tócala). La práctica se detiene sola cada cierto tiempo para que registres la temperatura y lo que ves. | El hielo se derrite a 0 °C, el agua se calienta y luego hierve. | Leer mal el termómetro. |
| `STATE_04_CIUDAD` | Toca la plancha para apagarla y deduce en qué ciudad se hizo la práctica. | Se compara la temperatura de ebullición con la altitud. | Ciudad que no corresponde a la temperatura de ebullición. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

**Tabla de datos:** Tiempo (min) · Temperatura (°C) · Lo que se ve

**Cálculos:** 1, con tolerancia de 1 %.

**Preguntas de análisis:**
1. Señala en tu gráfica las partes planas. ¿Qué le pasa a la energía que entrega la plancha en esos momentos?
2. Dibuja o describe cómo están las partículas en el hielo, en el agua y en el vapor.
3. Usa la presión del aire para explicar por qué el agua no hierve a la misma temperatura en Bogotá y en Cartagena.

---

## 14. ¿Qué mezclas de soluciones forman un sólido?

**Tema:** Reacciones químicas · **Tiempo:** 15 min · **Dirección:** `laboratorio.html#precipitacion`

**Pregunta:** ¿Por qué al mezclar algunas soluciones transparentes aparece un sólido y en otras no pasa nada?

**Objetivo:** Reconocer reacciones de precipitación, identificar los iones que forman el sólido y calcular la masa que se obtiene.

**Materiales:** Gradilla con 6 tubos, soluciones 0,100 M de NaCl, CuSO₄, FeCl₃, Na₂SO₄ y KNO₃, goteros con AgNO₃ 0,1 M, NaOH 1,0 M y BaCl₂ 0,5 M.

**Seguridad:**
- El BaCl₂ es tóxico si se traga: usa guantes y lávate las manos.
- El AgNO₃ mancha la piel y el NaOH la quema.
- El CuSO₄ y el FeCl₃ irritan la piel y los ojos.
- Residuos: vacía cada tubo en el recipiente rotulado de su metal (plata, bario, cobre o hierro), sin mezclarlos; nunca al desagüe.

**Referentes:** DBA 10.3 (precipitación) · Estándar: cambios químicos en la vida cotidiana y el ambiente; cálculos cuantitativos (estequiometría) · Priorizado: 10.°, mecanismos de reacción

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los reactivos. | Tocar cualquier frasco sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_PLATA` | Agrega 4 gotas de AgNO₃ al tubo 1 (NaCl) y al tubo 5 (KNO₃). | En el tubo 1 aparece un sólido blanco; el 5 sigue transparente. | Agregar el reactivo a otro tubo: se contamina la muestra. |
| `STATE_03_HIDROXIDO` | Agrega 4 gotas de NaOH al tubo 2 (CuSO₄) y al tubo 3 (FeCl₃). | Aparecen un sólido azul y uno café rojizo. | Agregar el reactivo a otro tubo: se contamina la muestra. |
| `STATE_04_BARIO` | Agrega 4 gotas de BaCl₂ al tubo 4 (Na₂SO₄) y al tubo 6 (NaCl). | En el tubo 4 aparece un sólido blanco; el 6 sigue transparente. | Agregar el reactivo a otro tubo: se contamina la muestra. |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

**Tabla de datos:** Tubo · Mezcla · Lo que se observa · Precipitado

**Cálculos:** 1, con tolerancia de 2 %.

**Preguntas de análisis:**
1. Escribe y balancea la ecuación de cada mezcla que formó un sólido, con los estados.
2. ¿Por qué no se formó un sólido en los tubos 5 y 6? Usa las reglas de solubilidad.
3. El AgNO₃ se usa para saber si el agua tiene cloruros. ¿Qué mezcla de tu tabla sirve como evidencia?

---

## 15. ¿Qué gas sale al descomponer el agua oxigenada?

**Tema:** Reacciones químicas · **Tiempo:** 15 min · **Dirección:** `laboratorio.html#descomposicion`

**Pregunta:** ¿Qué hace un catalizador y qué gas se forma cuando el agua oxigenada se descompone?

**Objetivo:** Reconocer una reacción de descomposición, identificar el gas que sale y comprobar que el catalizador no se gasta.

**Materiales:** Gradilla con 4 tubos, agua oxigenada al 3 % (de farmacia), dióxido de manganeso, un trozo de papa cruda, arena limpia, astilla de madera con brasa.

**Seguridad:**
- El agua oxigenada irrita los ojos: usa gafas. Nunca uses la de más de 3 %.
- No tapes los tubos: el gas aumenta la presión.
- El docente enciende la astilla y apaga la llama hasta dejar solo la brasa. Recógete el cabello y aleja papeles y alcohol. Al terminar, apágala en agua.
- El MnO₂ es tóxico y mancha: fíltralo y ponlo en el recipiente de residuos sólidos.

**Referentes:** DBA 10.3 (descomposición) · Estándar: velocidad de reacción · Priorizado: 10.°, mecanismos de reacción

| Estado | Acción del estudiante | Evento en la escena | Error y aviso |
|---|---|---|---|
| `STATE_01_SEGURIDAD` | Ponte la bata y las gafas: tócalas en el mesón. En el laboratorio real usa también guantes. | EPP_Bata y EPP_Gafas se equipan y se habilitan los reactivos. | Tocar cualquier frasco sin protección: «Equipa primero tu bata y gafas de seguridad». |
| `STATE_02_CATALIZADORES` | El tubo 1 es el control. Agrega MnO₂ al tubo 2, papa al tubo 3 y arena al tubo 4. Todos tienen H₂O₂. | Burbujas abundantes en los tubos 2 y 3. | Agregar algo al tubo 1: se pierde el control. |
| `STATE_03_ASTILLA` | Acerca la astilla con brasa a la boca de cada uno de los cuatro tubos, sin tocar el líquido, y registra. | La brasa se aviva en los tubos 2 y 3. | Meter la astilla en el líquido: se apaga y no prueba nada. |
| `STATE_04_RECUPERADO` | ¿Se gastó el MnO₂? Agrega más H₂O₂ al tubo 2 cuando ya no burbujea. | Vuelven a salir burbujas con el mismo MnO₂. | — |
| `STATE_CALCULO` | Haz los cálculos en la pestaña Informe. | Cada respuesta se compara con los datos que tomó el estudiante. | Resultado fuera de la tolerancia: se muestra una pista y se vuelve a la lectura. |

**Tabla de datos:** Lo que se agregó · Burbujas · Astilla con brasa

**Cálculos:** 1, con tolerancia de 2 %.

**Preguntas de análisis:**
1. ¿Qué evidencia tienes de que el gas es oxígeno y no hidrógeno ni CO₂?
2. ¿Para qué sirvieron el tubo sin nada y el tubo con arena?
3. ¿Por qué el agua oxigenada hace espuma en una herida? Relaciónalo con el tubo de la papa. (Hoy no se recomienda para curar heridas, porque irrita el tejido.)
4. ¿Cómo comprobarías con una balanza que el MnO₂ no se gastó?

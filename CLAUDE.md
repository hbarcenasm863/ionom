# IonNom — Notas para Claude Code

## Push a `main`

El docente estableció (22-11-2026) que hacer **push a `main` está autorizado**
en este repositorio: cuando una tarea queda lista y probada, Claude hace commit y
push a `main` (desde la rama de trabajo, fast-forward) sin volver a preguntar. Si
en una sesión el docente indica otra cosa, se respeta lo que diga en esa sesión.

## Regla: toda auditoría de contenido se hace con agentes expertos

Establecida por el docente (22-11-2026). Cada lote de preguntas, guías, talleres
o contenido nuevo que se agregue a los bancos o a las páginas **se audita con
agentes expertos independientes** (no basta la revisión del mismo autor), uno
por cada categoría que el contenido necesite. Como mínimo:

- **Experto en ciencias naturales** de la disciplina (biología, química orgánica
  o química inorgánica): resuelve cada pregunta a ciegas y verifica datos,
  cálculos, nomenclatura y rigor científico.
- **Experto en evaluación Saber 11 / Icfes**: modelo basado en evidencias,
  competencia y afirmación correctas (`c`, `af`), calidad de ítem y distractores.
- **Experto en currículo MEN**: Estándares Básicos de Competencias y DBA que
  cubre cada pregunta.
- **Experto en datos, tablas y gráficas** (cuando haya): calidad de libro de
  texto, unidades, fuentes o «Datos de ejemplo», y que los datos sustenten la clave.
- Otros expertos según el contenido (didáctica y principios de Mayer, fórmulas
  sin paréntesis, imágenes y licencias, accesibilidad, etc.).

Los agentes reciben el archivo del lote, resuelven a ciegas y entregan una
versión corregida más un informe; Claude aplica el informe completo, regenera
lo que dependa (p. ej. `saber-juego.js`) y deja constancia en el historial de
cuántos agentes participaron y qué hallaron.

## Regla: MDEC y principios de Mayer, siempre

Pedido por el docente (29-12-2026). En toda página, pregunta, guía, video o simulación se tienen en cuenta el
**MDEC** (solo con los tonos predefinidos y solo para las partes del nombre o de la fórmula) y los **principios
del aprendizaje multimedia de Mayer**: una idea por cuadro, texto corto junto a lo que nombra, lo que no actúa
atenuado y pasos al ritmo del estudiante («Anterior» y «Siguiente»).

**Nombres específicos en 11.° (30-12-2026).** Se nombran las enzimas, los catalizadores y los reactivos concretos y
se explica qué hacen. Simplificar no es quitar el término ni crear errores conceptuales.

## Banco de preguntas del panel docente (22-11-2026)

La pestaña «📚 Banco de preguntas» (`banco-sel.js`, igual en los tres sitios) filtra las
preguntas Saber por grado, DBA (MEN, 2016), estándar básico (MEN, 2004), aprendizaje
priorizado (SED Bogotá, 2025), tema, competencia y afirmación, y deja elegir las que se
usarán: con la selección activa, `SABER_ICFES.elegir` devuelve las elegidas en guías,
talleres y evaluaciones (completa al azar si piden más). `referentes-men.js` (generado) trae
los textos oficiales y ``assets/banco-sel-cfg.js`` (generado) la tabla tema → DBA → estándares y priorizados,
auditada por un agente experto. Cada pregunta hereda sus referentes de su tema. Al agregar un
tema o preguntas, revisar esa tabla; los priorizados de Bogotá se citan sin modificar (licencia
CC BY-NC-ND 4.0).

## Regla: todo contenido se revisa contra `REFERENTES_CURRICULARES.md`

Establecida por el docente (23-11-2026). `REFERENTES_CURRICULARES.md` (el mismo
archivo en BioNom, ChromaNom e IonNom) resume, grado por grado de 6.° a 11.°,
los Estándares Básicos de Competencias (MEN, 2004), los DBA (MEN, 2016) y los
Aprendizajes priorizados (SED Bogotá, 2025) de biología, química y física, más
el modelo basado en evidencias del Icfes (DCE, Marco Saber 11.° 2019).

- **Antes de agregar** preguntas del juego, Saber, abiertas, guías, talleres,
  evaluaciones, crucigramas, sopas, ahorcados, criptogramas, detective o
  laberintos, se pasa la lista de verificación de su sección 7: grado y DBA,
  estándar, priorizado, competencia, vocabulario del grado y rigor.
- **Toda pregunta de opción múltiple se construye con el modelo basado en
  evidencias del Icfes** (sección 6): primero competencia (`c`), afirmación
  (`af`), evidencia del Marco, componente y nivel (1 a 4); después la tarea y el
  ítem, con distractores que nacen de errores concretos.
- Los agentes expertos que auditan cada lote reciben este archivo y verifican
  contra él; el historial deja constancia de lo que encontraron.
- Si se cambia el archivo en un repositorio, se copia igual a los otros dos.

## Preguntas MDEC en todo el banco (26-11-2026)

`herramientas/generar-mdec.js` genera `assets/mdec-compuestos.js`: cada compuesto iónico de `banco.js` separado
en sus iones con su carga (catión, anión, OH⁻ u oxoanión). Solo entran los que quedan neutros y coinciden con
su nombre Stock; se excluyen los que no son iónicos o no existen (lista `NO_IONICOS`, hidruros no salinos,
H₃PO₃, H₃PO₂ y H₃BO₃). Con esos datos:
- **Juego** (`juego.html`): tipos `mdec-iones` (separar en iones) y `mdec-armar` (armar la fórmula más
  sencilla con los iones), con los colores del método.
- **Panel docente**: ejercicios imprimibles «Partes del compuesto: iones» y «Armar la fórmula con los iones»
  (`m-partes`, `m-armar`) y `assets/mdec-saber.js` (selección múltiple `mdec:true` con `q.html` en colores,
  sin DBA ni estándar).
- **Los colores del método son lo central**: catión ámbar, anión azul, OH⁻ rosado y oxoanión verde.

## Regla: los colores del MDEC son solo los tonos predefinidos

Establecida por el docente (26-11-2026). Los colores son la parte central del método MDEC y se usan **solo**
los tonos definidos en `assets/shared-tokens.css`, sin inventar ni «mejorar» ninguno, en todo lo que muestre
las partes de un compuesto (páginas, juego, panel docente, preguntas, fichas, hojas impresas):

| Parte | Color | Base | Fondo claro (`-b`) | Texto (`-t`) |
|---|---|---|---|---|
| Catión (metal o H⁺ de un ácido) | ámbar | `--cat` `#E69F00` | `#fcf2db` | `#8a5f00` |
| Anión simple (halogenuro, óxido, sulfuro, hidruro, HS⁻) | azul | `--an` `#0072B2` | `#dbebf4` | `#00659e` |
| Hidróxido OH⁻ | rosado | `--oh` `#CC79A7` | `#f8ecf3` | `#8d5373` |
| Oxoanión | verde | `--ox` `#009E73` | `#dbf1eb` | `#007253` |

Usar las variables (`var(--cat)`, `var(--an-t)`…) siempre que se pueda; si hace falta escribir el valor
(por ejemplo en datos generados), copiar exactamente estos. Si algún día se cambia un tono, se cambia en
`shared-tokens.css` y en todo el sitio a la vez.

## El banco del panel docente vive en `datos/` (24-12-2026)

`assets/docente-datos.js` y `assets/saber-juego.js` se **generan**: no se editan a mano. La fuente es `datos/`:
- `datos/saber/<tema>.json`: preguntas tipo Saber 11, **una por línea**, cada una con su `id` fijo. El `id` lo pone el
  programa y **nunca se cambia**, aunque se corrija el texto (Aldebaran lo usa para el historial de «ya usadas»).
- `datos/temas.json`, `datos/abiertas.json`, etc.: lo demás. Las expresiones de búsqueda se escriben `"$re:/^alcanos$/"`.
- `datos/logica.js`: lo poco que se calcula en la página (las preguntas de `banco.js` que también son Saber; sus correcciones van en `datos/ajustes.json`).

**Para agregar o corregir preguntas:** editar el archivo del tema (la nueva va sin `id`) y correr `node herramientas/datos.js`.
Un tema nuevo es un archivo nuevo en `datos/saber/`. **Ya no se agregan bloques de parches al final de `assets/docente-datos.js`**; si una sesión
los agregó por costumbre, `node herramientas/datos.js absorber` los pasa a `datos/`.
Las etiquetas del Icfes y del MEN (`c`, `af`, `ev`, `nd`, `dba`, `curso`) van en cada pregunta; `revision-ref.js` solo conserva las
de preguntas que vienen de otros archivos.

El programa **no genera nada** si una pregunta no tiene cuatro opciones distintas, explicación o afirmación, si `c` contradice a `af`,
si hay `id` o preguntas repetidas, o si la explicación nombra opciones por su posición («la opción B», «la segunda»), porque el sitio
las baraja. Avisa si un tema baja de 30 preguntas o si la correcta es bastante más larga que las demás.
GitHub corre lo mismo en cada cambio (`.github/workflows/revisar.yml`): si sale una ✗ roja, hay que arreglarlo.
`herramientas/datos.js` es el mismo archivo en los tres sitios: si se cambia en uno, copiarlo a los otros dos.

## El laboratorio y el Modo Estudiante comparten quién entró (25-12-2026)

Cuando el estudiante valida su código en `juego.html`, la página guarda
`<sitio>_estudiante` en el navegador (`{cod, nom, cur, t}`, válido 12 horas) y lo
borra al cambiar de estudiante o volver a Modo libre. El laboratorio virtual
(`lab3d.js`, el mismo archivo en los tres sitios) lo lee: el informe no vuelve a
pedir el nombre, muestra el aviso «🏫 Modo Estudiante» con nombre, curso y código,
y la hoja impresa o el Word llevan el **código** en el encabezado, para que el
docente sepa de quién es cada informe. El botón «No soy yo» borra esa identidad
(equipo compartido) y devuelve las casillas de nombre y curso.

**Lo que todavía NO hace:** el informe del laboratorio no se registra solo en la
hoja de cálculo; se entrega impreso, en Word o compartido desde el celular.

**Decidido para enero de 2027 (25-12-2026).** Cuando el docente vuelva a
implementar los Apps Script, el botón «📤 Enviar al docente» debe **guardar el
informe en una carpeta de Google Drive**. Eso necesita un endpoint nuevo en
`*-analytics.gs` (recibe el informe y lo escribe en la carpeta con
`DriveApp`), el envío desde `lab3d.js` y el redespliegue manual de la Web App
de los tres sitios. Antes de programarlo, acordar con el docente cómo se
organiza la carpeta (por curso, por práctica o por fecha), el nombre de cada
archivo y el formato (Word o PDF).

## Pruebas de Modo Estudiante

Cuando se necesite probar el flujo de Modo Estudiante en `juego.html` (validación de código, panel de bienvenida, estadísticas, etc.), usar siempre el código de estudiante **`110106`** (grado 11°, curso 01, estudiante 06). No usar códigos inventados como `ABC123`.

## Service Worker (sw.js) — subir la versión al tocar datos cacheados

`juego.html` (y las demás páginas) se sirven **network-first**, así que siempre llegan actualizadas. Pero `banco.js` se sirve **cache-first** (ver `sw.js`): una vez que el celular de un estudiante lo cachea, ese archivo NUNCA se vuelve a pedir a menos que `CACHE_NAME` cambie de valor en `sw.js`.

**Regla:** cada vez que se modifique `banco.js` (o cualquier otro archivo en `ASSETS_TO_CACHE` de `sw.js`: `manifest.json`, `assets/iononpwa.png`, `assets/logo.png`), subir la versión de `CACHE_NAME` en `sw.js` (ej. `ionom-v13` → `ionom-v14`) **en el mismo commit**. Si no se hace, los estudiantes que ya tengan el sitio/PWA instalada seguirán jugando con datos de compuestos desactualizados —incluyendo bugs ya corregidos en el servidor— sin ningún aviso, hasta que alguien lo note por un reporte confuso ("el juego se traba", "el botón Siguiente no hace nada").

Antes de cerrar cualquier tarea que edite `banco.js`, verificar con `git log -1 --format=%ad -- sw.js` vs `git log -1 --format=%ad -- banco.js` que `sw.js` no haya quedado desactualizado.

## ionom-analytics.gs — no se despliega solo

A diferencia de los `.html`/`.js` del sitio (que GitHub Pages sirve directo desde el repo), `ionom-analytics.gs` es el código fuente del backend de Google Apps Script, pero el repo NO está conectado a ese proyecto (no hay `.clasp.json` ni despliegue automático). Editar y subir este archivo a `main` **no cambia nada en producción** hasta que alguien copie el contenido actualizado al editor de Apps Script (script.google.com) y vuelva a implementar la Web App (Implementar → Administrar implementaciones → Editar → Nueva versión). Avisar siempre al usuario de este paso manual cuando se modifique `ionom-analytics.gs`.

## Regla: en el laboratorio virtual los resultados los decide el estudiante

Establecida por el docente (25-12-2026, en los tres sitios). En las tablas de datos del laboratorio
virtual, la página **nunca** escribe sola una conclusión (si una muestra es saturada o insaturada, si
un hidróxido es anfótero, si una bacteria es sensible…). Una práctica con `res:1` —o con campos
`res:1` o `_r` en su tabla— gana el paso `STATE_RESULTADOS`: mientras mide, esa casilla dice «lo
decides al final», y al terminar el estudiante elige o calcula cada resultado y pulsa «Revisar mis
resultados» (cada error cuesta 2 puntos y puede corregirlo o dejarlo así). Toda práctica nueva con
conclusiones se escribe de esa forma. Además, el botón «🏷 Quitar nombres» de la escena deja ver el
montaje sin los rótulos, y en celular horizontal el laboratorio ocupa toda la pantalla.

- **Simulaciones, pantalla completa y fotos.** Las simulaciones
  nuevas se escriben en `assets/simx.js` (`<div data-simx="nombre" data-titulo="…">`,
  mismo esquema que `assets/sim10.js`, sin depender de `sed10.css`). **Toda simulación
  nueva debe poder verse en pantalla completa**: `assets/pantalla.js` pone solo el
  botón «⛶ Pantalla completa» en cada `.sim`, en cada `data-simx` y en lo que
  declare `window.PANTALLA_EXTRA` (por ejemplo `['.lab']` o `['#v3d-grid']`); si no la detecta,
  ponerle `data-pantalla="Nombre"`. Los canvas deben calcular su tamaño con
  la clase `en-pantalla` (ver `lienzo()` en `sim10.js`/`simx.js`). Las fotos
  reales van en `assets/fotos/` con su cita APA en `assets/fotos-datos.js`
  (`<div data-foto="clave" data-pie="…"></div>`): solo bancos libres (Wikimedia
  Commons, buscados con Openverse), licencias CC0, dominio público, CC BY o
  CC BY-SA, y la cita siempre debajo. Wikimedia limita las descargas
  automáticas (error 429): bajar las imágenes de a una y con pausas.

- **Guías descargables (`guia.html`).** Los PDF de `assets/guia-*.pdf` son archivos fijos generados desde `guia.html` (A4 horizontal, con logo y marca de agua). Si se cambia el contenido de una guía, correr `node herramientas/generar-guias-pdf.js . assets` (con `FUENTES=<node_modules/@fontsource>` para la letra Outfit) y subir los PDF en el mismo commit.

- **Modo tarjetas y accesos del panel docente (versión 2.112).** `assets/tarjetas.js` (el mismo archivo en BioNom, ChromaNom e IonNom; solo cambia su bloque `SITIO`) convierte en tarjetas los bloques `.sect` de las páginas largas sin pestañas (balanceo, estequiometría, gases, industria, modelos, moles, ph, reacciones, soluciones). Las páginas con pestañas o con menú propio (átomo, enlace, tabla, configuración, funciones, teoría, balanceo avanzado) no lo usan. Una página larga nueva lo recibe con `<script src="assets/tarjetas.js">` antes de `</body>`. `assets/acceso-docente.js` pide código al abrir `docente.html` (los valida el script aparte `accesos-docentes.gs`, que vive en el repositorio de BioNom y es el mismo para los tres sitios; clave en su propiedad `ADMIN_CLAVE`); está apagado mientras `ACTIVO=false` (ver README).

# IonNom — Nomenclatura Inorgánica

Herramienta web interactiva para el aprendizaje de nomenclatura química inorgánica, diseñada para estudiantes de grado 10° y 11° del **Colegio Rufino José Cuervo I.E.D.** (Bogotá, Colombia).

## Módulos

| Archivo | Módulo | Descripción |
|---------|--------|-------------|
| `index.html` | Portada | Química general de 10° y 11°: los 4 niveles, el menú en forma de átomo (el núcleo es el progreso, las capas n = 1–4 son los niveles y los electrones son los módulos), los módulos agrupados por nivel y el código de 4 colores de nomenclatura |
| `atomo.html` | Teoría Atómica | Línea del tiempo de los modelos atómicos, simuladores de Thomson, Rutherford y Bohr, constructor de átomos e iones y simulaciones PhET incrustadas |
| `configuracion.html` | Configuración Electrónica | Aufbau, Pauli y Hund, diagrama de Moeller, configurador de los 118 elementos e iones, práctica de llenar orbitales y repaso generado |
| `enlace.html` | Enlace Químico | Iónico, covalente y metálico: símbolos y estructuras de Lewis paso a paso, calculadora y reto de ΔEN, 4 simuladores y laboratorio virtual |
| `teoria.html` | Teoría | Referencia de reglas de nomenclatura (8 secciones con navegación de tarjetas) |
| `funciones.html` | Funciones | Ejercicios interactivos por función inorgánica con ejemplos en contexto colombiano |
| `juego.html` | Juego | Preguntas cronometradas · Modo Libre y Modo Estudiante (registro automático a Google Sheets) · incluye los temas «Teoría atómica y configuración» y «Enlace químico» |
| `nomenClash.html` | NomenClash | Juego de cartas por turnos, competencia entre estudiantes (con oponentes IA) |
| `batalla.html` | Batalla periódica | Battleship sobre la tabla periódica contra la IA: los barcos van en un bloque (fila) o en una familia (columna) y para disparar se resuelve un reto de configuración, oxidación o familia, ubicación o estados de oxidación. La plantilla imprimible está en el Generador docente |
| `generador.html` | Generador | Generador de talleres para imprimir o proyectar en clase |
| `simulador.html` | Simulador | Simulador de reacciones y de pH |
| `tabla.html` | Tabla periódica | Tabla periódica interactiva con calculadora integrada |
| `moles.html` | Mol y masa molar | Práctica de cálculos de mol y masa molar |
| `reacciones.html` | Tipos de reacción | Clasificación de reacciones químicas |
| `balanceo.html` | Balanceo | Balanceo de ecuaciones por tanteo |
| `balanceo-avanzado.html` | Balanceo avanzado | Balanceo algebraico y por óxido-reducción |
| `estequiometria.html` | Estequiometría | Cálculos estequiométricos con cadena de factores de conversión |
| `guia.html` | Guías descargables | Nueve hojas de repaso (átomo, tabla periódica, enlace químico, nomenclatura, reacciones y balanceo, ácidos y pH, gases, soluciones y estequiometría) para leer, imprimir o bajar en PDF con logo y marca de agua; los PDF salen de `herramientas/generar-guias-pdf.js` |
| `modelos.html` | Modelos, leyes y datos | Hipótesis, ley, teoría y modelo; laboratorio virtual de Boyle; modelo del punto de ebullición por altitud (SED 10.°) |
| `ph.html` | Ácidos, bases y pH | Teorías ácido-base, escala de pH, estudios de casos del cuerpo y los alimentos, suelos, lluvia y mar (SED 10.°) |
| `industria.html` | Química en la industria | Conservación de masa y carga, procesos industriales colombianos, limitante, pureza, rendimiento y experimento con cáscara de huevo (SED 10.°) |
| `gases.html` | Leyes de los gases | Laboratorio de gases con Boyle, Charles, Gay-Lussac, Avogadro, gas ideal y Dalton; problemas al azar |
| `soluciones.html` | Soluciones y concentración | Disolución animada, solubilidad, % m/m, % m/v, % v/v, ppm, M, m, X, N y dilución; problemas al azar |
| `velocidad.html` | Velocidad y equilibrio | Teoría de choques, ley de velocidad, catalizadores, Kc, Q, Le Châtelier y Kps, con simulaciones |
| `termoquimica.html` | Termoquímica | Calor y temperatura, entalpía, ley de Hess, energías de enlace, entropía y energía libre |
| `electroquimica.html` | Electroquímica | Oxidación y reducción, pilas, potenciales, electrólisis, Faraday y corrosión |
| `materia.html` | Materia y mezclas (repaso) | Sustancias puras, mezclas, cambios físicos y químicos, separación y densidad |
| `seguridad.html` | Seguridad y medición | Pictogramas SGA, accidentes, residuos, exactitud, menisco y cifras significativas |
| `laboratorio.html` | Laboratorio virtual | 20 prácticas en 3D (modelos hechos en Blender): protocolo paso a paso o diseño propio, muestra distinta por estudiante, ensayos repetidos, incertidumbre, vista de partículas e informe para imprimir o abrir en Word. El docente comprueba los datos con el número de muestra en `docente.html#laboratorio` |
| `banco.js` | Banco | 681 compuestos y ejercicios (nomenclatura, reacciones, balanceo, mol/masa) + `BANCO_ATOMO` (49 preguntas de teoría atómica y configuración) + `BANCO_ENLACE` (47 preguntas de enlace químico) + `BANCO_PH`, `BANCO_INDUSTRIA`, `BANCO_MODELOS`, `BANCO_GASES` y `BANCO_SOLUCIONES` (135 preguntas de ampliación para 10.°) |
| `ionom-analytics.gs` | Registro | Google Apps Script para registrar resultados del Modo Estudiante en Google Sheets |

Detalle de la región «El átomo» (teoría atómica, configuración electrónica, menú átomo y tema del Juego): ver [`TEORIA_ATOMICA.md`](TEORIA_ATOMICA.md).

## Funciones inorgánicas cubiertas

1. Óxidos Básicos (metal + O)
2. Anhídridos / Óxidos Ácidos (no metal + O) — con distinción curricular colombiana
3. Hidruros (metal + H⁻)
4. Ácidos Hídricos (H + no metal, sin oxígeno)
5. Bases / Hidróxidos (metal + OH⁻)
6. Ácidos Oxácidos (H + no metal + O)
7. Sales Binarias (metal + no metal)
8. Sales Oxigenadas (metal + oxoanión)
9. Sales Ácidas (oxoanión que retiene 1 o 2 H⁺: bi-/hidrogeno-, dihidrogeno-)

## Tipos de pregunta en el Juego

`opción múltiple` · `escritura libre` · `nomenclatura Stock` · `nomenclatura sistemática` · `estado de oxidación` · `asignar EO por átomo` · `completar nombre` · `nombre → fórmula` · `equilibrio iónico` · `balance de cargas` · `cadena de reactividad` · `clasificar reacción` · `balanceo por tanteo` · `cálculo mol/masa`

## Modo Estudiante

Los estudiantes ingresan su código de 6 dígitos; el sistema valida contra el listado oficial y envía los resultados al docente vía Google Apps Script → Google Sheets (hojas `Registro`, `Estadísticas`, `Resumen por Curso` y una `Curso X` por cada curso).

Para activarlo, el docente debe desplegar `ionom-analytics.gs` como aplicación web en [script.google.com](https://script.google.com) y configurar el `SPREADSHEET_ID` con el ID de su hoja de cálculo. Cualquier cambio posterior al archivo requiere volver a implementarlo (Implementar → Gestionar implementaciones → Nueva versión) para que tenga efecto real.

### Accesos del panel docente y modo tarjetas (versión 2.112)

- **Modo tarjetas** (`assets/tarjetas.js`): en las páginas de contenido, cada sección es una tarjeta dentro del tema general; se ve el mazo y se va y viene con «‹ Anterior», «Siguiente ›» o «Todas las tarjetas». «Ver todo seguido» devuelve la página larga (se recuerda en el equipo; también `?vista=todo`). Un enlace con `#sección` abre esa tarjeta y al imprimir sale todo.
- **Accesos del panel docente** (`assets/acceso-docente.js`): `docente.html` puede exigir un código personal que reparte el administrador. Los valida un **script de Apps Script aparte** (`accesos-docentes.gs`, que vive en el repositorio de BioNom y es el mismo para los tres sitios), así que **no hay que tocar ni redesplegar `ionom-analytics.gs`**. Está **apagado** (`ACTIVO=false`). Para encenderlo, una sola vez: crear el proyecto nuevo con `accesos-docentes.gs`, agregar la propiedad `ADMIN_CLAVE`, implementarlo como aplicación web, pegar su URL `/exec` en `URL_ACCESO` y cambiar `ACTIVO` a `true` (los pasos completos están en el README de BioNom, sección «Accesos del panel docente»; la misma URL sirve en los tres sitios). Después, con **🔑 Soy el administrador** en `docente.html`, crear los códigos de los colegas. Límite: es un sitio estático; el acceso frena a quien entra por el menú, pero no es una caja fuerte.

## PWA

El proyecto incluye `manifest.json` y `sw.js` para instalación como Progressive Web App en dispositivos móviles y de escritorio.

---

Desarrollado por **Harvey Bárcenas Morales** · Licencia CC BY-NC 4.0

## Revisar antes de publicar

`node herramientas/revisar-sitio.js` revisa, sin instalar nada, que ninguna página pida un archivo que no existe, que el código no tenga errores de sintaxis y que cada pregunta Saber esté completa.

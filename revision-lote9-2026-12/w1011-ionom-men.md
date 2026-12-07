# Auditoría MEN – lote 9 IonNom (cuadernillos 10.° y 11.°), 35 preguntas (36 menos 1 descartada)

Revisados `dba`, `curso`, `tema` y vocabulario contra REFERENTES_CURRICULARES.md y la tabla tema -> DBA de assets/banco-sel-cfg.js. Duplicados buscados con grep y similitud sobre assets/docente-datos.js e icfes-datos.js.

## Descartada (1)
- P23 (cn11-20, clasificar dos sustancias como mezcla homogénea o heterogénea): **ya existe** en assets/icfes-datos.js (línea 47, pregunta oficial copiada del mismo cuadernillo con el mismo contexto). Quitada del JSON. Las demás no tienen repetidas (solo coincidencias de tema, p. ej. combustión del metano en otras preguntas con enunciado distinto).

## Cambios de `dba`/`curso` (7)
- P2 (cn10-18, ecuación que conserva la masa en la síntesis de NH3): 8.2 -> **10.3** (balanceo por conservación de la masa; así lo fija banco-sel-cfg para `balanceo`).
- P9 (cn10-35, moles de NH3 por 1 mol N2 y 3 mol H2): 8.2 -> **10.3** (relaciones molares entre reactivos y productos).
- P36 (cn11-72, moles de O2 para 1,5 mol de CO2): 8.2 -> **10.3**, mismo motivo.
- P17 (cn10-78, identificar muestra por color, punto de fusión, ebullición y reactividad): 6.3 -> **6.2** (puntos de fusión y ebullición como propiedades fisicoquímicas; no se clasifica en elemento, compuesto o mezcla).
- P20 (cn11-9, geometría del NH4+): 8.2 -> **sin**. Ningún DBA nombra la geometría molecular (RPECV); el 8.2 solo cubre el tipo de enlace. Profundización, curso 11.
- P22 (cn11-17, factores de la velocidad de reacción) y P34 (cn11-66, catalizador y energía de activación): 10.3 -> **sin**. Ningún DBA de 10.° nombra la cinética; el 11.4 (ev. 3, catalizadores y temperatura) es de química orgánica, por lo que queda solo como cercano. Curso 11.
- `fuente`: P2, P32 y P35 (antes P33 y P36 de cn11) decían «Figura rehecha.» sin traer figura: quitada la frase.

## Confirmados
- 6.2: 1, 7, 8, 12, 28, 30, 35 (fases, densidad, cambios de estado). 9.3: 4, 11, 13, 18, 31 (soluciones, solubilidad con T, concentración). 8.2: 3, 6. 8.3: 5, 10, 15. 7.2: 14, 16, 21, 25, 29. 9.2: 19, 24, 32. 10.3: 26, 27 (redox, balanceo de la semirreacción). 6.3: 23 (muestra 4 de agua de río, antes cn11-63).
- Curso: todos son 10 u 11 según el cuadernillo y ninguno es menor que el grado de su DBA.
- Observaciones bajas: P4 (conductividad de iones disueltos) se deja en 9.3, que es el más cercano (soluciones con solutos); P25 (Dalton) en 7.2 aunque la historia de los modelos aparece como priorizado de 8.°.

## Tema y vocabulario
Temas del sitio correctos. Vocabulario del grado (cuantos, energía de activación, semirreacción, ppm, % p/v) propio de 10.° y 11.°. Estándares: EFQ de 10.°–11.° (estequiometría, enlace, propiedades periódicas) e indagación en las de hipótesis y variables.

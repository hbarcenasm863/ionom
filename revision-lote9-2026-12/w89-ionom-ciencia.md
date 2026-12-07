# Auditoría de ciencia, lote 9 (IonNom, 31 preguntas, cn8 y cn9)

Resuelto a ciegas: mi respuesta coincide con la primera opción (clave) en las 31 preguntas. No se descartó ninguna.
Revisé también las cuatro figuras SVG con captura de pantalla y la validez XML de todas. Ninguna pregunta repite situaciones del banco de IonNom (hay temas cercanos: olla a presión, ozono, congelación con sal, pero con otro enunciado).

## Hallazgos transversales
- Alta: en la pregunta 8, `opsGraf` usaba `tipo:'lin'` con `x`/`y`. `saber-icfes.js` (`opsGrafHTML`) solo dibuja `xy` o `svg`, así que las cuatro opciones A a D salían vacías. Pasé las cuatro a `tipo:'xy'` (series con `pts`, `mini`, `puntos`, ejes 2 a 6 y 0 a 1).
- Media: «Figura rehecha.» sin ninguna figura en las preguntas 1, 4, 7, 19, 22, 27 y 30; lo quité. En la 10 (opciones como tablas descritas en texto) lo cambié a « Opciones rehechas.». En 3, 8, 14, 16, 18 y 21 hay `tabla` o `graf` reales, y en 5, 9, 12, 15 y 20 hay `esq`, así que se queda.

## Por pregunta (respuesta a ciegas = clave, salvo que se indique)
1. Elemento, O₃ y O₂: clave correcta (distinta cantidad de átomos). Baja: quitado «Figura rehecha.».
2. Gay-Lussac, experimento: clave correcta. Sin cambios.
3. Condensación, tabla: los datos sustentan la clave (gotas solo con frío y humedad alta; forma y tapa no importan). Sin cambios.
4. Bloques con la misma densidad: clave correcta. Baja: quitado «Figura rehecha.».
5. Destilación simple: clave correcta. Media: el SVG original tenía el rótulo del condensador encima del rectángulo rotado y el cuello del balón no llegaba al condensador. Rehecho: balón con llama, cuello, condensador inclinado, flechas de entrada y salida de agua, y recipiente. Renderiza bien.
6. Diseño del suelo: clave correcta (fijar el volumen de agua). Sin cambios.
7. Mezcla heterogénea: clave correcta. Baja: quitado «Figura rehecha.».
8. Gráficas de electronegatividad: clave A correcta. Los datos son reales (Pauling: Li 0,98; Na 0,93; K 0,82; Rb 0,82; Cs 0,79). Alta: las opciones no se dibujaban (ver arriba); corregido.
9. Reacción y partículas: clave correcta. Baja: en el SVG, «Después» se cruzaba con la primera partícula; movido a x=3 con letra de 9 px.
10. Tabla de registro: clave correcta. Baja: «Opciones rehechas.» en lugar de «Figura rehecha.».
11. Arquímedes: clave 1 correcta. Media: la opción 3 («determinar la cantidad de material diferente») era defendible. Ahora dice «la cantidad exacta» y la explicación lo aclara (el método solo compara volúmenes y no da la cantidad exacta).
12. Cromatografía de papel: clave correcta. Alta: en el SVG, la mancha de la mezcla estaba por debajo del nivel del disolvente, lo que es un error de técnica (se disolvería). Rehecho: la mancha va sobre el nivel, el papel apenas toca el disolvente y las bandas suben.
13. Fuerzas y estado sólido: clave «cohesión» aceptable para este nivel. Baja: la fuente dice Saber 8.° y el `curso` es 9 por el DBA 9.3 (se conserva).
14. Estados a 25 °C: clave correcta (S1 líquido; S2 gas; son valores del bromo y del flúor). Baja: reescribí la explicación, que era confusa («temperatura fuera de los intervalos»).
15. Gas y émbolo: clave correcta (calentar, luego masa). Media: el SVG tenía el émbolo fuera del recipiente, una flecha doble mal hecha y un texto vacío. Rehecho: cilindro con émbolo dentro, varilla y flecha doble.
16. Núcleos de He y Li: clave correcta (He 2 p y 2 n; Li 3 p y 4 n). Baja: explicación más precisa del distractor 2.
17. Curva de solubilidad (datos de ejemplo). Media, ambigüedad: con la curva original (75 g a 0 °C) el punto 1 también llegaba a saturación enfriando hasta 0 °C, así que «agregar 25 g» no era la única vía. Cambié la línea a [0,80],[20,90],[40,100],[60,112],[80,126]: ahora, al enfriar, la línea queda siempre por encima de 75 g, y subir la temperatura la aleja. El punto 1 sigue en 75 g a 40 °C, la clave (agregar 25 g) y el «(Datos de ejemplo.)» se mantienen. Se renderiza como `xy` con dos series (línea y punto).
18. Densidad del agua con sal: clave correcta (el hierro es mucho más denso y se hunde siempre). Sin cambios.
19. Tamizado y separación magnética: clave correcta. Baja: quitado «Figura rehecha.».
20. Formación de H₂O₂ (O₂ + H₂ → H₂O₂): clave correcta; los átomos se conservan. Baja: agregué leyenda de colores (O y H) al SVG.
21. Conservación de la masa: clave correcta (falta la masa total de reactivos). Datos coherentes (12,0 + 8,0 = 20,0; 15,5 + 9,5 = 25,0).
22. Clasificación de sustancias: clave correcta. Baja: quitado «Figura rehecha.».
23. Olla a presión: clave Gay-Lussac correcta (volumen constante). Sin cambios.
24. Diseño de la densidad de varillas: clave correcta. Sin cambios.
25. Aire caliente: clave correcta (falsa; menos denso y asciende). Sin cambios.
26. Punto de congelación con sal: clave correcta; el dato de −21 °C es correcto (eutéctico del NaCl). Sin cambios.
27. Estados en 2 Li + 2 H₂O → 2 LiOH + H₂: clave correcta; la ecuación está balanceada. Baja: quitado «Figura rehecha.».
28. Globo aerostático y ley de Charles: clave correcta. Baja, sin cambio: los distractores 2 y 4 se contradicen solos («se expande, es decir, su volumen disminuye»), por lo que son fáciles de descartar.
29. Colador: clave correcta. Baja: quitado «Figura rehecha.» (no había figura).
30. Clasificación de la materia: clave correcta (única afirmación bien clasificada). Baja: quitado «Figura rehecha.».
31. Fenolftaleína en la titulación: clave correcta (marca el final). Sin cambios.

## Salida
`/tmp/claude-0/-home-user/16f4a06c-20a8-5087-847c-3df5674c3b77/scratchpad/lote9/w89-ionom-ciencia.json` (31 preguntas, correcta siempre primera, todos los campos conservados; solo cambié figuras, `fuente`, la opción 3 de la 11 y explicaciones de 11, 14, 16 y 17).
No revisé el `dba` ni el `curso` (rol de currículo MEN).

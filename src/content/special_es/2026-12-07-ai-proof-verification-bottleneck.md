---
title: "«La máquina lo demostró, el humano aún debe entenderlo»: la conjetura de Poincaré en 4 dimensiones que la IA refutó y el precio del premio"
date: "2026-12-07"
author: "Equipo Editorial de AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #08"
summary: "El 4 de diciembre, OpenAI anunció que su modelo de IA había refutado la conjetura de Poincaré en cuatro dimensiones. Ese mismo día, el Instituto Clay de Matemáticas aclaró que la verificación formal por sí sola no basta para entregar el millón de dólares de la hipótesis de Riemann. Cuando generar se vuelve barato, verificar se convierte en el cuello de botella: analizamos los cuatro niveles de la palabra «verificado»."
sources:
  - name: "Nature - OpenAI claims another maths breakthrough as Poincaré conjecture falls to AI"
    url: "https://www.nature.com/articles/d41586-026-03994-0"
  - name: "The Decoder - An OpenAI model could close a chapter in mathematics spanning more than a century if its claimed proof holds up"
    url: "https://the-decoder.com/an-openai-model-could-close-a-chapter-in-mathematics-spanning-more-than-a-century-if-its-claimed-proof-holds-up/"
  - name: "Clay Mathematics Institute - Millennium Prize Problems Update"
    url: "https://www.claymath.org/news/millennium-prize-problems-update/"
  - name: "The Decoder - Clay Mathematics Institute calls the Riemann proof a moment of enormous historic significance but won't pay until humans understand it"
    url: "https://the-decoder.com/clay-mathematics-institute-calls-the-riemann-proof-a-moment-of-enormous-historic-significance-but-wont-pay-until-humans-understand-it/"
  - name: "OpenAI math repository - README"
    url: "https://github.com/openai/math"
  - name: "OpenAI math repository - Pull request #7 (family 381 and Lean scope)"
    url: "https://github.com/openai/math/pull/7"
  - name: "Retraction Watch - OpenAI withdraws three preprints a day after releasing 722 manuscripts"
    url: "https://retractionwatch.com/2026/10/08/openai-withdraws-preprints-722-manuscripts-unsolved-math-problems/"
  - name: "The Decoder - Lean and Mathlib community officially confirms Levent Alpöge's proof of the Riemann hypothesis is correct"
    url: "https://the-decoder.com/lean-and-mathlib-community-officially-confirms-levent-alpoges-proof-of-the-riemann-hypothesis-is-correct/"
tags: ["Matemáticas con IA", "Conjetura de Poincaré", "Lean", "Verificación Formal", "Premio del Milenio", "OpenAI", "Anthropic", "Revisión de Investigación"]
featured: true
keyFacts:
  - label: "Conjetura de Poincaré en 4 dimensiones"
    value: "Refutación anunciada · seis manuscritos"
    detail: "Anunciada el 4 de diciembre; el artículo principal se publicó en alphaXiv el 5 de diciembre. Dos rutas: homología de Khovanov y un recuento no abeliano de monopolos. Todavía sin verificación independiente"
  - label: "Alcance de la formalización en Lean"
    value: "Un solo enunciado · un argumento distinto"
    detail: "El objetivo formal es solo la negación de la conjetura de Poincaré suave en 4 dimensiones, y se demuestra con un argumento distinto al de los artículos. El pull request de incorporación indica que no se ejecutaron Lean ni Comparator"
  - label: "Escala del repositorio"
    value: "736 artículos · 376 familias · 42% formalizado"
    detail: "Unas tres horas de cómputo de razonamiento por resultado en cerca de 4.000 problemas. La empresa los describe como datos de investigación en bruto, no como artículos académicos pulidos"
  - label: "Hipótesis de Riemann"
    value: "17 millones de líneas de Lean · confirmada en dos días"
    detail: "Publicada el 20 de noviembre y avalada por la comunidad Lean y Mathlib el 22 de noviembre. Aun así, el Instituto Clay no entrega el premio hasta que los humanos la entiendan y la acepten ampliamente"
---

## Contexto: dos documentos publicados el mismo día

El 4 de diciembre de 2026, OpenAI anunció que su modelo de IA había refutado la «conjetura de Poincaré suave en cuatro dimensiones». Es la última variante que quedaba de la pregunta que planteó Henri Poincaré en 1904. El enunciado original en tres dimensiones lo resolvió Grigori Perelman en 2002-2003; la versión topológica en cuatro dimensiones la resolvió Michael Freedman en 1982, y Stephen Smale había resuelto las de cinco dimensiones o más en 1961. Lo que quedaba era la versión «suave»: ¿existe un espacio topológicamente idéntico a la esfera estándar de 4 dimensiones al que no se puede llevar de forma suave en ninguna dirección? OpenAI sostiene que ha construido infinitos de esos espacios ([Nature, 5 de diciembre](https://www.nature.com/articles/d41586-026-03994-0)).

La base se publicó repartida en seis manuscritos, y el artículo principal se subió a alphaXiv el 5 de diciembre. Una ruta construye una familia infinita distinguible de la esfera estándar mediante módulos «skein lasagna» que amplían el invariante de nudos que Mikhail Khovanov ideó en los años noventa. La otra ruta llega a la misma conclusión contando monopolos no abelianos. Si ambas son correctas, son dos demostraciones independientes. Sin embargo, todavía no hay verificación independiente. Paul Wedrich, de la Universidad de Hamburgo, dijo a Nature que había «empezado a mirar los detalles» y que tenía entendido que había «dos demostraciones propuestas», una de las cuales parecía haberse comprobado traduciéndola a Lean. Ciprian Manolescu, de Stanford, se mostró optimista y señaló que el trabajo contiene ideas nuevas ([The Decoder, 6 de diciembre](https://the-decoder.com/an-openai-model-could-close-a-chapter-in-mathematics-spanning-more-than-a-century-if-its-claimed-proof-holds-up/)). Nature también informó de que Levent Alpöge, matemático de la competidora Anthropic, obtuvo resultados similares pero decidió no publicarlos.

Ahora bien, ese mismo día el Instituto Clay de Matemáticas publicó otro documento: su posición sobre la demostración de la hipótesis de Riemann que Alpöge había anunciado el 20 de noviembre. El instituto calificó el anuncio de «un momento de enorme significado histórico». No entregó el millón de dólares. La verificación formal no basta, dijo: los matemáticos deben entender la demostración y esta debe lograr una aceptación amplia ([Clay Mathematics Institute, 4 de diciembre](https://www.claymath.org/news/millennium-prize-problems-update/), [The Decoder, 6 de diciembre](https://the-decoder.com/clay-mathematics-institute-calls-the-riemann-proof-a-moment-of-enormous-historic-significance-but-wont-pay-until-humans-understand-it/)).

## Análisis: «verificado» no es una casilla, son cuatro

### 1. Sin revisar → comprobado por máquina → reproducido de forma independiente → entendido y aceptado

En el caso de Poincaré existe una formalización, pero su alcance es estrecho. El pull request que añade los manuscritos lo dice con claridad: «no se ejecutaron Lean ni Comparator como parte de la preparación de esta PR». El objetivo formal es un solo enunciado —la negación de la conjetura de Poincaré suave en cuatro dimensiones— y además se demuestra con un argumento distinto al de los artículos. El cálculo del invariante de Yamabe, la infinitud de los ejemplos, la 2-esfera anudada de forma suave y el resultado de la suma conexa quedan fuera ([PR #7](https://github.com/openai/math/pull/7)). Que en algún punto se haya superado una comprobación automática es un hecho distinto de que estén verificadas las afirmaciones de los artículos.

La demostración de la hipótesis de Riemann de Alpöge tomó otro camino. Llegó como 17 millones de líneas de código Lean; decenas de personas lo ejecutaron de forma independiente y obtuvieron el mismo resultado, y dos días después la comunidad Lean y Mathlib emitió un comunicado en el que expresaba «plena confianza» en que la demostración es correcta ([The Decoder, 22 de noviembre](https://the-decoder.com/lean-and-mathlib-community-officially-confirms-levent-alpoges-proof-of-the-riemann-hypothesis-is-correct/)). Cuando la comprobación automática y la reproducción independiente concurren, una comunidad puede moverse a una velocidad asombrosa. Aun así, Clay pide una casilla más: la comprensión.

### 2. La verificación formal deja el problema de las definiciones

Que Lean compile solo dice que el enunciado formal es verdadero. El enunciado formal tiene que coincidir con lo que quieren decir los matemáticos. Si la estructura suave, el homeomorfismo y el difeomorfismo están definidos de forma distinta, la comprobación ha verificado otra cosa. Por eso Clay pide «corrección y la aceptación amplia que fluye de la comprensión». El instituto reconoce que las reglas del premio se escribieron cuando los ordenadores eran débiles y la verificación formal estaba poco desarrollada, pero mantiene que los principios siguen siendo válidos y que una evaluación sin prisa sigue teniendo valor.

Esa postura no debe confundirse con cinismo. Clay no negó el logro de la IA; lo llamó histórico. Simplemente se negó a bajar el listón de lo que cuenta como conocimiento.

### 3. La producción va por delante de la revisión

El repositorio de matemáticas de OpenAI reúne ya 736 manuscritos agrupados en 376 familias, y solo alrededor del 42% de los resultados principales están formalizados. Los resultados salieron de unas tres horas de cómputo de razonamiento por resultado, en cerca de 4.000 problemas planteados a un modelo interno. La empresa pide a los lectores que traten los manuscritos «como una forma de datos de investigación en bruto, y no como artículos académicos pulidos», y deja por completo en manos de la comunidad matemática el crédito y la prioridad ([README del repositorio](https://github.com/openai/math)). Es una postura honesta, pero también una transferencia de la carga de revisión.

El problema de escala ya se mostró una vez. El 6 de octubre, OpenAI publicó 722 manuscritos; al día siguiente, un error de signo en uno de ellos invalidó la construcción de otros dos que dependían de él, y se retiraron tres mientras se revisaban catorce ([Retraction Watch, 8 de octubre](https://retractionwatch.com/2026/10/08/openai-withdraws-preprints-722-manuscripts-unsolved-math-problems/)). La lección no es que la IA pueda equivocarse. Es que descubrir cuándo se equivoca sigue costando horas humanas.

## Respuesta y estrategia: trabajar con niveles de verificación

**Etiqueta cada entregable.** Marca documentos, código e informes con uno de los cuatro niveles: sin revisar, comprobado por máquina, reproducido de forma independiente, entendido y aceptado. «La IA lo comprobó» indica una fuente, no un nivel.

**Deja constancia del alcance de cada comprobación automática.** Una batería de pruebas que pasa pero codifica la definición equivocada está verificando otra cosa. Registra qué se comprobó y qué no. Las herramientas formales —Lean, pruebas basadas en propiedades, comparadores— ya son herramientas de trabajo diario, pero primero hay que fijar las definiciones.

**Presupuesta capacidad de revisión.** Si la producción se triplica, la revisión también tiene que triplicarse. Limita el trabajo en curso y pon el tiempo de revisión en el calendario de forma explícita. Trata la producción no revisada como datos en bruto y no la uses como base para decisiones.

**Pregunta por el alcance de las afirmaciones externas.** Cuando un proveedor diga que algo «está verificado», pregunta qué se comprobó, con qué método y quién lo reprodujo. El propio criterio de OpenAI sirve de estándar: un material que la empresa llama datos de investigación en bruto no se cita como un artículo terminado.

## Ideas clave: cuanto más barato es generar, más caro es verificar

Primero, la moneda del conocimiento está cambiando de manos. El cuello de botella de 2026 no es producir respuestas, sino confirmar que son correctas. Cuando un modelo redacta seis artículos en unas horas, un día humano se vuelve relativamente más caro.

Segundo, la lentitud de las instituciones es un mecanismo de confianza. Que Clay no tenga prisa no es una actitud desfasada, sino un diseño que mantiene la comprensión como condición del premio. A la inversa, que la demostración de Alpöge recibiera confirmación de la comunidad en dos días demuestra que las instituciones pueden ir rápido cuando la comprobación automática y la reproducción independiente ya están en su sitio.

Tercero, esta diferencia no se queda en las matemáticas. Los informes, el código y los análisis que encargamos a la IA pasan por los mismos cuatro niveles, y hoy la mayor parte de la producción está entre el primero y el segundo. La diferencia entre los equipos que lo saben y los que no marcará los errores y la credibilidad del año que viene.

Cuarto, a quien aprende le queda una tarea: saber leer. No hace falta escribir demostraciones para necesitar el ojo que distingue lo verificado de lo que aún no lo está. Ante un anuncio que dice haber derribado un problema de cien años, lo primero no es el aplauso sino la pregunta por el alcance.

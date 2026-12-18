---
title: "El «horizonte de tarea» del robot pasó de 8 segundos a 7 minutos: cómo π1 de Physical Intelligence cambió la regla"
date: "2026-12-18"
author: "Redacción de AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #13"
summary: "El 16 de diciembre, Physical Intelligence publicó π1, un modelo fundacional para robots. Midiendo cuánto tarda un experto en hacer la misma tarea con el mismo robot, la duración en la que el modelo aún completa la mitad de los pasos —su «horizonte físico de tarea»— es de casi 7 minutos en π1, frente a 39 segundos en π0.7 hace ocho meses y 8 segundos en π0.5. Entrenar con acciones desde el principio es el cambio central, pero las cifras son de la evaluación propia de la empresa, y completar la mitad no es éxito total."
sources:
  - name: "Physical Intelligence - π1: Expanding the Horizon of Physical Autonomy"
    url: "https://www.pi.website/blog/pi1"
tags: ["Physical Intelligence", "π1", "Robots", "IA física", "Horizonte de tarea", "Modelos fundacionales"]
featured: true
keyFacts:
  - label: "Horizonte físico de tarea"
    value: "π1 casi 7 minutos · π0.7 39 segundos · π0.5 8 segundos"
    detail: "Estimado como la duración de tarea, en tiempo de teleoperación experta, en la que el modelo aún alcanza el 50 % de progreso. La empresa lo describe como asumir unas 10 veces más trabajo humano que su mejor modelo anterior"
  - label: "Evaluación"
    value: "Más de 300 prompts sintéticos · escenas y objetos fuera del entrenamiento"
    detail: "Las tareas se dividieron en cuatro bandas de duración, de 8–30 segundos a 2,5–32 minutos, y la banda más larga constaba enteramente de tareas no vistas en el entrenamiento, según la empresa"
  - label: "Arquitectura"
    value: "Preentrenamiento multimodal con acciones desde el inicio"
    detail: "Una Mixture of Transformers: un backbone de visión-lenguaje de 8.000 millones de parámetros, un experto generador que produce acciones y video futuro, y un experto de valor para aprendizaje por refuerzo"
  - label: "Limitaciones"
    value: "Evaluación propia de la empresa · 50 % de progreso no es éxito total"
    detail: "Aún no hay replicación independiente; los pesos no se publican y el acceso es mediante una beta API para socios. La propia empresa dice que quedan retos importantes antes de que los robots ejecuten peticiones arbitrarias de usuarios"
---

## Contexto: medir un modelo de robot por cuánto trabajo se le puede encargar

El 16 de diciembre de 2026, Physical Intelligence publicó π1, un modelo fundacional para el control de robots. Lo primero que hay que mirar en este anuncio no es la cifra de rendimiento, sino la regla. La empresa tomó la idea de horizonte temporal del trabajo de METR sobre agentes de software y propuso un «horizonte físico de tarea» para robots ([Physical Intelligence, 16 de diciembre](https://www.pi.website/blog/pi1)).

La definición: la duración de cada tarea es lo que tarda un experto en realizarla teleoperando el mismo robot. Se ajusta el progreso —la fracción de pasos completados— frente a la duración, y se toma como horizonte la duración en la que el progreso sigue siendo del 50 %. π1 llega a casi 7 minutos; π0.7, de hace ocho meses, a 39 segundos; π0.5, a 8 segundos. En palabras de la empresa, π1 puede asumir tareas que requieren unas 10 veces más trabajo humano que su mejor modelo anterior.

La limitación hay que decirla primero. Un 50 % de progreso significa completar la mitad de los pasos, no terminar la tarea. La evaluación también es diseño propio: más de 300 prompts generados sintéticamente, probados en escenas fuera del entrenamiento con objetos recién comprados, y la banda más larga (2,5–32 minutos) formada enteramente por tareas no vistas en el entrenamiento. Aún no hay replicación independiente.

## Análisis: qué cambió en realidad

### 1. Las acciones se entrenan desde el inicio, no se añaden después

π1 se diferencia de la serie π0 en el punto de partida. El enfoque anterior adaptaba un modelo de visión-lenguaje existente al control de robots. π1 se preentrena conjuntamente con lenguaje, imágenes, video y acciones de robot. La hipótesis es que las acciones del robot son una fuente de conocimiento en sí mismas: moverse por el mundo enseña cosas que mirar no puede enseñar.

La arquitectura tiene tres partes: un backbone de visión-lenguaje de 8.000 millones de parámetros para comprensión y razonamiento, un experto generador que produce acciones y fotogramas de video futuro, y un experto de valor para aprendizaje por refuerzo. Razona en dos niveles: el de tarea, que divide el trabajo en submetas, y el de movimiento, que convierte una submeta en movimientos de la mano. En 38 benchmarks públicos, π1 promedia 71,2, por debajo de los modelos fronterizos más grandes, pero alcanza 77,6 en planificación de tareas, cerca del 78,3 líder. Con un backbone mucho menor, una lectura es que el entrenamiento con acciones también elevó la comprensión, aunque la tabla comparativa también es de la empresa.

### 2. Un horizonte más largo cambia la naturaleza del fallo

Con un horizonte de 8 segundos, todo es la tasa de éxito de un solo movimiento, como coger y colocar. Con 7 minutos, las tareas son otras: desempaquetar la compra, cocinar siguiendo una receta, guardar la ropa; trabajos que exigen secuenciar, recordar resultados intermedios y recuperarse de errores. La empresa dice haber probado tareas de hasta 30 minutos en una casa real no vista, y muestra trabajos como fabricar un arnés de cables o ajustar un espresso, donde hacen falta destreza y razonamiento a la vez.

La comparación también dice mucho. En las mismas tareas y condiciones, el horizonte de GPT-6.2 Astra fue de 32 segundos y el de Fable 5.2, de 20 segundos, según la empresa. Los modelos generales que entienden bien el lenguaje siguen rompiéndose en tareas largas cuando los errores se acumulan en pasos que exigen precisión. Dicho al revés: el cuello de botella de la capacidad robótica no es la inteligencia general, sino la experiencia acumulada de manejar un cuerpo.

### 3. La afirmación de que funciona en robots que nunca vio

Otro resultado notable es la generalización entre cuerpos (embodiments). π1 no fue entrenado explícitamente para generalizar a robots nuevos, pero la empresa reporta un rendimiento alto en ocho tipos de robot no vistos en simulación y más del 90 % de progreso en el mundo real con dos máquinas muy distintas: un manipulador móvil Dexmate Vega-1P y un gran brazo industrial FANUC CRX-30iA. Activar el razonamiento mejoró aún más los resultados.

Si esto se confirma, importa: reentrenar un modelo para cada robot es caro. Pero la empresa también señala que el éxito consistente en tareas complejas sigue siendo difícil, los pesos no se publican y el acceso es solo mediante una beta API para socios, sin precio ni alcance en el anuncio.

## Respuesta/Estrategia: cómo leer y usar este anuncio

**Cita la definición junto al número.** «Siete minutos» a secas se lee como terminar un trabajo de siete minutos. En realidad significa un 50 % estimado de los pasos en tareas que a un experto le llevan siete minutos. Añadir la definición mantiene honesto el número.

**Separa la autoevaluación de la verificación independiente.** La generación de tareas, la puntuación del progreso y la elección de modelos de comparación están en manos de la empresa. Cuando el método de verificación es parte del resultado —como la afirmación de que las tareas de la banda más larga son todas nuevas—, hay que decirlo.

**No mezcles las demos con el horizonte.** Los videos domésticos de 30 minutos son tareas adaptadas; el horizonte mide la capacidad general. Mezclarlos invita a concluir que ya se puede delegar el trabajo doméstico. La propia empresa dice que quedan retos importantes antes de atender peticiones arbitrarias.

**Comprueba las condiciones de acceso.** π1 no es de pesos abiertos. A diferencia de los checkpoints π0 anteriores, solo se llega mediante solicitud a la beta API, así que cualquier plan de probarlo empieza por confirmar alcance y precio.

## Ideas: lo que deja pasar de 8 segundos a 7 minutos

Primero, una regla nueva redibuja la competencia. Añadir «cuánto trabajo se le puede encargar» a la evaluación de robots desplaza los objetivos de desarrollo de la precisión de un solo movimiento a la capacidad sostenida: planificación, memoria y recuperación. Si esta métrica se impone, como el horizonte temporal en agentes de software, las comparaciones entre generaciones serán mucho más claras.

Segundo, los datos de acción suben de estatus. El contraste —modelos entrenados con texto y video estancados en 20–30 segundos, un modelo con acciones desde el inicio llegando a 7 minutos— apoya que los datos corporales son difíciles de sustituir. Las brechas futuras pueden abrirse menos por el tamaño del modelo que por qué datos de acción se recogieron y cuántos.

Tercero, la mitad sigue siendo la mitad. Un horizonte de 7 minutos al 50 % de progreso también significa que, a esa duración, en promedio queda la mitad de los pasos sin hacer. El listón práctico debe incluir quién se recupera, y cómo, cuando falla.

Cuarto, este anuncio se lee mejor como pregunta que como conclusión. Si el horizonte creció de 39 segundos a 7 minutos en ocho meses, ¿hasta dónde llega la próxima generación? Y cuando alguien distinto de la empresa que creó la regla mida con ella, ¿obtendrá el mismo número? Cuando la segunda pregunta tenga respuesta, la cifra se convertirá en un hecho.

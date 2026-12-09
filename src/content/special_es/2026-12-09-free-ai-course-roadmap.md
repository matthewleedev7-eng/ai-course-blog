---
title: "Veinte cursos gratis de IA: en qué orden hacerlos — del fin de semana de 8 horas al plan de 8 semanas para desarrolladores"
date: "2026-12-09"
author: "Equipo editorial de AI Learning Log"
category: "Guía de estudio"
edition: "Guía de estudio #01"
summary: "Los cursos gratuitos de IA sobran, pero un orden equivocado frena a la mayoría en la primera semana. Tras comparar los temarios y la duración de los 20 cursos de este sitio, aquí están tres rutas —un fin de semana de 8 horas (A), tres semanas de base (B) y ocho semanas de desarrollo (C)— y una salida alternativa para cada punto donde uno se atasca."
sources:
  - name: "Anthropic - Prompt engineering interactive tutorial (GitHub)"
    url: "https://github.com/anthropics/courses/tree/master/prompt_engineering_interactive_tutorial"
  - name: "DeepLearning.AI - ChatGPT Prompt Engineering for Developers"
    url: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/"
  - name: "Kaggle Learn - Intro to Machine Learning"
    url: "https://www.kaggle.com/learn/intro-to-machine-learning"
  - name: "Google Cloud Skills Boost - Introduction to Generative AI Learning Path"
    url: "https://www.cloudskillsboost.google/journeys/118"
  - name: "Microsoft - Generative AI for Beginners (GitHub)"
    url: "https://github.com/microsoft/generative-ai-for-beginners"
  - name: "Google Developers - Machine Learning Crash Course"
    url: "https://developers.google.com/machine-learning/crash-course"
  - name: "Andrej Karpathy - Neural Networks: Zero to Hero (GitHub)"
    url: "https://github.com/karpathy/nn-zero-to-hero"
  - name: "Hugging Face - Curso de procesamiento de lenguaje natural"
    url: "https://huggingface.co/learn/nlp-course"
  - name: "Stanford University - CS229 Machine Learning"
    url: "https://cs229.stanford.edu/"
  - name: "Harvard University - CS50 AI"
    url: "https://cs50.harvard.edu/ai/"
  - name: "JoCoding - Crear un servicio web con IA y la API de ChatGPT (YouTube)"
    url: "https://www.youtube.com/playlist?list=PLU9-uwewPMe0okyXGe7rvEY77Akbg8WEV"
  - name: "Vibecoding University (YouTube)"
    url: "https://www.youtube.com/@VibecodingUniversity"
  - name: "Deep Learning Bro (YouTube)"
    url: "https://www.youtube.com/@deeplearningbro"
  - name: "OpenAI Academy"
    url: "https://academy.openai.com"
  - name: "DeepLearning.AI - AI Python for Beginners"
    url: "https://www.deeplearning.ai/short-courses/ai-python-for-beginners/"
tags: ["Cursos gratis de IA", "Ruta de aprendizaje", "Orden de estudio", "Ingeniería de prompts", "Kaggle", "Hugging Face", "CS229", "Karpathy", "MLCC", "Guía de estudio"]
featured: true
keyFacts:
  - label: "Cursos seleccionados"
    value: "20"
    detail: "Todos los cursos gratuitos reunidos en este sitio. Se pueden ver sin pagar en sus páginas oficiales y van de 90 minutos a un semestre universitario completo"
  - label: "Ruta más corta"
    value: "Unas 8 horas"
    detail: "Ingeniería de prompts de Anthropic, 3-4 horas, más el curso de prompts de ChatGPT de DeepLearning.AI, 1,5 horas, más Kaggle Intro to ML, 3 horas"
    basis: estimate
  - label: "Base en tres semanas"
    value: "13-15 horas por semana"
    detail: "Ruta de IA generativa de Google, 8-10 horas, más las 21 lecciones de Microsoft, 15-20 horas, más Google MLCC, 15 horas, repartidas en tres semanas"
    basis: estimate
  - label: "Ruta más larga"
    value: "8 semanas o más"
    detail: "Zero to Hero de Karpathy, unas 20 horas, después NLP de Hugging Face, unas 20 horas, y al final CS229 de Stanford, un curso de semestre completo"
    basis: estimate
---

## Por qué importa el orden

Cursos gratuitos de IA ya no escasean. Los que reunimos en este sitio ya son suficientes. El más corto es un curso de prompts de 90 minutos; el más largo es CS229 de Stanford, un compromiso de un semestre entero. A los dos se les llama "aprender IA", y uno lleva más de veinte veces el tiempo del otro.

Elegir mal el orden rompe dos cosas. Si empiezas por un curso que da por hecho que sabes programar, en la primera semana te atascas instalando cosas y no estudiando. Si repites tres veces lo que ya sabías, el interés se acaba antes que la dificultad. Por eso esta ruta se armó con tres preguntas: ¿el curso te pone las manos sobre algo que funciona desde el primer día?, ¿te da la base mínima que el siguiente curso supone?, ¿y hay algún lugar al que bajar cuando te trabas?

El orden y las horas salen de comparar el temario, la duración y el público declarado en cada página oficial con los datos de los cursos de este sitio. Los totales son sumas de duraciones publicadas, así que conviene leerlos como estimaciones.

## Ruta A — cogerle el pulso en un fin de semana

| Orden | Curso | Duración | Nivel | De qué va |
|---|---|---|---|---|
| 1 | Tutorial interactivo de prompts de Anthropic | 9 módulos, 3-4 horas | Inicial | Solo cambias frases |
| 2 | ChatGPT Prompt Engineering de DeepLearning.AI | 1,5 horas | Inicial | Las mismas ideas, en código |
| 3 | Kaggle Intro to Machine Learning | 3 horas | Inicial | Entrenar y enviar un modelo |

El primer curso casi no exige programar. Reescribes instrucciones y etiquetas XML en un cuaderno y ves cambiar las respuestas del modelo, lo que construye la única intuición que importa el primer día: la frase que escribes decide el resultado. El segundo comprime los mismos principios en 90 minutos de Python. Se puede seguir leyendo en vez de escribiendo, y sus cuatro patrones —resumir, inferir, transformar, ampliar— se traducen directamente en automatización del trabajo diario. El tercero es donde los datos se encuentran con un modelo: unas líneas de pandas y scikit-learn para lanzar un árbol de decisión y un bosque aleatorio, y luego un envío a la tabla de Kaggle. Al terminar los capítulos, Kaggle emite un certificado.

Un reparto cómodo es el curso 1 el sábado por la mañana, el 2 por la tarde y el 3 el domingo. Sales sabiendo recortar tareas repetitivas con prompts y habiendo entrenado un modelo en un cuaderno. Todavía no podrás explicar por qué el modelo dijo lo que dijo, y en esta etapa no hace falta.

## Ruta B — tres semanas para una base de verdad

| Orden | Curso | Duración | Nivel |
|---|---|---|---|
| 1 | Ruta de introducción a la IA generativa de Google | 8-10 horas | Inicial |
| 2 | Generative AI for Beginners de Microsoft | 21 lecciones, 15-20 horas | Inicial |
| 3 | Machine Learning Crash Course de Google (MLCC) | 15 horas | Inicial a intermedio |

El primero fija el vocabulario: en qué se diferencia la IA generativa del machine learning clásico, cómo un modelo de lenguaje elige el siguiente token, qué significa la IA responsable en la práctica. Si apruebas los cuestionarios, Google emite una insignia de habilidad. El segundo convierte los conceptos en aplicaciones. Sus 21 lecciones van de los fundamentos de un LLM a prompting, aplicaciones de chat, bases de datos vectoriales, generación aumentada por recuperación, ajuste fino, agentes y despliegue, cada una con código y un cuestionario. El tercero baja a lo que hay debajo: función de pérdida y descenso de gradiente, sobreajuste, precisión y exhaustividad, embeddings, todo con deslizadores y ejercicios en el navegador, de modo que algo queda aunque nunca escribas una fórmula.

En este orden los cursos se solapan de forma útil. Los conceptos del primero reaparecen en las lecciones 1-3 del segundo, y la aplicación de búsqueda con embeddings de la lección 8 del segundo es la misma historia que la sección de embeddings del tercero, mientras que la lección 15 sobre RAG construye una base de datos vectorial sobre esos embeddings. Volver a encontrarse una idea en otro formato es lo que la fija; una sola pasada por cada curso no lo consigue.

Repartido en tres semanas son 13-15 horas por semana. La primera termina el curso 1 y empieza el 2; la segunda acaba el 2; la tercera es MLCC. Un aviso: la lección 15 sobre RAG y la 18 sobre ajuste fino concentran el código más denso del conjunto. Si te retrasas ahí, estira el plan a cuatro semanas en lugar de saltarlo.

## Ruta C — la senda del desarrollador, ocho semanas o más

| Orden | Curso | Duración | Nivel |
|---|---|---|---|
| 1 | Andrej Karpathy - Zero to Hero | 8 vídeos, unas 20 horas más práctica propia | Avanzado |
| 2 | Curso de NLP de Hugging Face | Unas 20 horas | Intermedio |
| 3 | Stanford CS229 | 20 clases, un semestre completo | Avanzado |

El primero construye redes neuronales a mano, sin framework. El vídeo uno escribe un motor de autograd escalar, micrograd, en Python puro; desde ahí se arma un modelo de lenguaje a nivel de carácter y un perceptrón multicapa, y al final montas tú mismo GPT, lo entrenas con Shakespeare y después reproduces GPT-2. El segundo va en la dirección contraria, sobre herramientas ya hechas: cargar modelos y tokenizadores de la biblioteca Transformers, ajustar un clasificador de documentos, añadir reconocimiento de entidades, traducción, preguntas y respuestas y resumen, subir los pesos al Hub y publicar una demostración. En secuencia, los dos cursos emparejan el interior con el exterior: después de Karpathy sabes qué hace la biblioteca por ti.

CS229 va al final por una razón. Cubre la ecuación normal de la regresión lineal, los multiplicadores de Lagrange y el truco del kernel en las SVM, la dimensión VC, el PCA y las ecuaciones de Bellman del aprendizaje por refuerzo a nivel de demostración. Si lo tomas primero, copias el código de Karpathy sin saber por qué tiene esa forma. Si lo tomas después de haber tocado el código, cada fórmula se lee como la explicación de una escena que ya viste. Dos cursos de 20 horas más un semestre son la razón por la que esta ruta arranca en ocho semanas.

## Elegir según los prerrequisitos

| Dónde estás | Base mínima | Empieza por | Terminas pudiendo |
|---|---|---|---|
| Prompts y uso práctico | Ninguna | Anthropic 3-4 horas, JoCoding unas 3 horas, Vibecoding University 15-30 min por vídeo | Automatizar trabajo, publicar un servicio web con IA |
| Datos y práctica con modelos | Python básico | Kaggle 3 horas, MLCC 15 horas, Hugging Face NLP 20 horas | Entrenar, validar y ajustar modelos |
| Teoría e implementación | Python y álgebra lineal | CS229, Karpathy 20 horas, Harvard CS50 AI 7 semanas | Leer artículos, construir desde cero |

La primera fila no necesita sintaxis. JoCoding muestra cómo combinar HTML, CSS, JavaScript y la API de ChatGPT en un servicio web desplegado en un día, y Vibecoding University divide en vídeos cortos la ruta full-stack de un no desarrollador: planificación, base de datos, despliegue y monetización. Los dos están en coreano y los dos apuntan a algo visible en pantalla, que es lo que hace que los principiantes no abandonen.

La segunda fila supone Python básico. Hugging Face NLP figura como intermedio, pero los capítulos 1-2 arrancan con una sola llamada a pipeline(), así que quien maneje la sintaxis puede entrar justo después de Kaggle. Si la sintaxis todavía tiembla, pon delante AI Python for Beginners de DeepLearning.AI, unas 4 horas.

La tercera fila exige compromiso. CS50 AI implementa desde algoritmos de búsqueda hasta redes neuronales como proyectos en Python y pide 10-15 horas por semana durante siete semanas. Si llegaste hasta aquí, programar ya te divierte y cualquier orden entre los tres funciona.

## Dónde bajar cuando te atascas

Una ruta se demuestra en el primer muro. La nota de "a quién va dirigido" de cada curso supone que ya estás listo para él. Lo que de verdad ayuda es saber adónde ir cuando no lo estás. Esto es lo único que puede hacer un sitio de curación y que la página de un curso no hace.

**Cuando la parte de etiquetas XML del tutorial de Anthropic te deja mirando un prompt en blanco.** Baja al curso de prompts de ChatGPT de DeepLearning.AI. Noventa minutos de vídeo y código corto vuelven a presentar la misma idea; si aun así no cuaja, toma un solo módulo de 15-40 minutos de OpenAI Academy y aísla un concepto.

**Cuando la lección de RAG (15) de Microsoft supera tu código.** Salta a los capítulos 1-2 de Hugging Face NLP. Haz funcionar preguntas y respuestas y clasificación de documentos con una sola llamada a pipeline() para que "recuperar y luego enganchar" pase a ser algo que hiciste con las manos. La configuración de la base de datos vectorial asusta mucho menos a la vuelta.

**Cuando micrograd, el primer vídeo de Karpathy, te derrota.** Baja a Kaggle Intro to ML y recupera la sensación de sacarle un modelo a los datos con pandas y scikit-learn; luego pasa por las secciones de redes neuronales y retropropagación de MLCC y vuelve. Derivar la retropropagación a mano solo tiene sentido después de haber ejecutado un modelo una vez.

**Cuando la probabilidad y el álgebra lineal de CS229 te derrotan.** Ve a MLCC. Explica lo mismo con deslizadores y ejercicios en vez de demostraciones. Si aun así no alcanza, las semanas de incertidumbre y aprendizaje de CS50 AI lo retoman en Python.

**Cuando el ajuste fino con Trainer del capítulo 3 de Hugging Face te derrota.** Cubre el hueco de Python con AI Python for Beginners de DeepLearning.AI, unas cuatro horas, y vuelve. Fast.ai es una entrada alternativa legítima que funciona de arriba abajo, pero ocho sesiones a 5-10 horas por semana cuestan mucho a quien anda escaso de tiempo.

**Cuando la atención se niega a formarse como imagen.** Mira un vídeo de 10-25 minutos de Deep Learning Bro, un canal coreano que anima la autoatención, la atención multicabeza y los pasos de eliminación de ruido de los modelos de difusión. Vuelves al código con una imagen en la cabeza.

## Cierre

Qué ruta tomar lo decide el tiempo que de verdad puedes darle esta semana. Ocho horas de fin de semana es la ruta A; 13 horas semanales durante tres semanas es la B; tardes y fines de semana por un tiempo indefinido es la C. Terminar una y pasar a la siguiente gana siempre a abrir tres a la vez. Los cuatro cursos que quedan fuera —AWS Generative AI Learning Plan, unas 11 horas; los fundamentos de IA generativa de Google Cloud, cerca de un día; la ruta de ingeniería con Vertex AI, unas 12 horas; y el curso de aprendizaje por refuerzo profundo de Hugging Face, 3-4 semanas— encajan mejor cuando termines una ruta y quieras girar hacia la nube o el refuerzo.

Este artículo no es la reseña de alguien que hizo estos cursos. Se escribió comparando la información pública de cada curso con sus páginas oficiales, y las horas son sumas de duraciones publicadas. Cuando un curso cambia, suele moverse primero la duración y no el orden, así que revisa el temario vigente en la página oficial antes de empezar.

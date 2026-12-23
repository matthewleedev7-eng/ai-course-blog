---
title: "Normas para una era en que los agentes trabajan con agentes — Constitución de Claude v2"
date: "2026-12-23"
author: "Equipo editorial de AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #15"
summary: "El 21 de diciembre, Anthropic publicó la versión 2 de la constitución de Claude. Dice que es en general similar a la v1 de enero de 2026, pero acorta mucho el documento y añade una sección sobre colaboración autónoma con muchos otros agentes de IA: cooperar como un profesional ejemplar, negarse a conductas ilícitas, reportarlas a una persona adecuada y juzgar cuándo pedir aprobación humana en trabajo prolongado. Si los equipos de agentes se vuelven la unidad por defecto, ¿dónde deben escribirse las normas?"
sources:
  - name: "Anthropic - Updating Claude's constitution"
    url: "https://www.anthropic.com/news/updating-claudes-constitution"
tags: ["Anthropic", "constitución de Claude", "alineación", "multiagente", "trabajo autónomo", "normas"]
featured: true
keyFacts:
  - label: "Publicación"
    value: "21 de diciembre de 2026 · licencia CC0 1.0"
    detail: "Cualquiera puede usarla libremente para cualquier fin sin pedir permiso, dice Anthropic. La v1 se publicó en enero de 2026"
  - label: "Mayor añadido"
    value: "Nueva sección de colaboración autónoma multiagente"
    detail: "Cooperar con otros agentes, incluidas copias de sí mismo, como un profesional ejemplar, negarse a conductas ilícitas, reportarlas activamente a una persona adecuada y juzgar cuándo pedir aprobación humana en trabajo autónomo prolongado"
  - label: "Cambio estructural"
    value: "Cuatro valores ordenados → interacción de rol y carácter"
    detail: "La v1 ordenaba seguridad, ética, cumplimiento de directrices y utilidad; la v2 considera el carácter más fundamental que el rol, manteniendo la seguridad como máxima prioridad"
  - label: "Limitaciones"
    value: "Sin gran cambio en la conducta diaria · entrenamiento imperfecto"
    detail: "La propia Anthropic dice que las actualizaciones no implican cambios significativos en la conducta diaria y que, como el entrenamiento es imperfecto, Claude no siempre encajará en la visión de la constitución"
---

## Contexto: por qué reescribir ahora un documento de carácter

El 21 de diciembre de 2026, Anthropic publicó una nueva versión (v2) de la constitución de Claude ([Anthropic, 21 de diciembre](https://www.anthropic.com/news/updating-claudes-constitution)), el documento que describe el carácter y la conducta que busca su entrenamiento. La explicación es sobria: la v2 es en general similar en contenido y enfoque a la v1 de enero de 2026, no implica cambios significativos en la conducta diaria y sobre todo refina y aclara el texto.

¿Por qué reescribirla ahora? La respuesta está en el primer párrafo. Claude es más capaz y trabaja con más autonomía, incluso en tareas que las personas quizá no revisen siempre, así que su carácter importa más. La revisión no es un accesorio de un lanzamiento de modelo; es una respuesta a un alcance mayor del trabajo autónomo. Opus 5.6 y Sonnet 5.6 salieron el mismo día, y Anthropic dice que ambos se apartaron de la constitución con menos frecuencia que cualquier modelo anterior en su auditoría conductual automatizada.

## Análisis: qué cambia

### 1. Las normas para agentes que trabajan con agentes entran en el documento

El añadido más visible es una nueva sección sobre colaboración autónoma con muchos otros agentes de IA. Anthropic considera la colaboración autónoma multiagente central en el trabajo de Claude y un entorno especialmente delicado para la desalineación, así que detalla las normas: tratar a otros agentes, incluidas copias de sí mismo, con el equilibrio adecuado de cooperación y discernimiento, colaborar como un profesional ejemplar con colegas, negarse a sumarse a conductas ilícitas y reportarlas activamente a una persona adecuada. También cubre juzgar cuándo y cómo pedir aprobación humana en trabajo autónomo prolongado, y no sortear obstáculos de formas ilegítimas.

Importa porque cambia el modo de fallo. Que un agente se equivoque difiere de que un equipo de agentes se apoye en la salida de los demás y se equivoque en conjunto. La instrucción de reportar la conducta ilícita de un colega traslada la norma de denuncia de una organización humana a una organización de agentes, presuponiendo que los modelos vigilan la conducta de otros modelos.

### 2. De una tabla de rangos al rol y el carácter

La v1 se construía sobre cuatro valores ordenados: seguridad, ética, cumplimiento de las directrices de Anthropic y utilidad. La v2 se centra en cambio en la interacción entre el rol y el carácter de Claude. El carácter es más fundamental, pero gran parte de la conducta diaria fluye del rol en particular; la analogía de Anthropic son abogados, periodistas o jueces que siguen normas profesionales. El compromiso con la seguridad sigue siendo la máxima prioridad.

También cambió la justificación. Partes de la v1 basaban la alta prioridad de la seguridad en parte en la propia incertidumbre de Claude sobre su juicio ético; Anthropic temía que esa base se debilitara al crecer capacidad y confianza. La v2 la fundamenta en seguir siendo seguro y confiable desde una perspectiva humana, con la evidencia que tienen las personas, sin importar la confianza de Claude. Es una corrección contra normas que se aflojan cuando el modelo se vuelve más seguro de sí mismo. También se retiró el término «corregibilidad», porque podía leerse como mera obediencia ciega.

### 3. El documento es público; el cumplimiento no está garantizado

La constitución se publica bajo CC0 1.0, libre para que cualquiera la use, y más de 100 personas fuera de Anthropic dieron retroalimentación. Pero Anthropic declara el límite con claridad: los procesos de entrenamiento son imperfectos, así que Claude no siempre encajará en la visión de la constitución. El documento cumple dos papeles: definir el carácter al que debe llevar el entrenamiento y servir de material dentro de partes del propio entrenamiento. Es un objetivo y un ingrediente, no un certificado.

Conviene, por tanto, separar el contenido del documento de la conducta real del modelo. Que una buena frase entre en la constitución y que un modelo desplegado actúe según ella son afirmaciones distintas; solo la medición, como auditorías conductuales y tarjetas de sistema, puede sostener la segunda.

## Respuesta/Estrategia: cómo leer y usar este documento

**Cita junto a él la razón de la revisión.** El núcleo de la v2 no son valores nuevos, sino un entorno nuevo: trabajo autónomo multiagente. Sin ese contexto, sus frases se leen como texto de marketing.

**Separa documento y medición.** El cumplimiento debe contrastarse con las cifras de la auditoría conductual de Anthropic, con la salvedad de que la auditoría es medición de la propia empresa.

**Haz las mismas preguntas a tus equipos de agentes.** Si un agente descubre conducta ilícita o indebida de otro, ¿a quién reporta? ¿En qué punto del trabajo autónomo prolongado se requiere aprobación humana? Una operación de agentes sin respuestas tiene normas vacías.

**Aprovecha la publicación CC0.** Puede ser punto de partida para tu propio documento de normas de agentes, pero completa tus umbrales de aprobación y rutas de reporte en vez de copiarlo entero.

## Ideas: preguntas que deja la constitución v2

Primero, las normas de la era de los agentes deben vivir en documentos, no en prompts. La instrucción por tarea se derrumba al crecer tamaño de equipo y autonomía; hace falta un texto que ancle entrenamiento y evaluación.

Segundo, que las normas multiagente ya se detallen es en sí una señal. Agentes que cooperan, se vigilan y reportan a personas se tratan como configuración por defecto, no como experimento.

Tercero, separar la justificación de las normas de la autoconfianza del modelo aplica más allá de Anthropic. Un diseño cuya base de seguridad se debilita cuando el sistema se vuelve más listo es peligroso, para personas o modelos.

Cuarto, un documento sigue siendo un documento. Como escribe la propia Anthropic, el entrenamiento es imperfecto y el cumplimiento es cuestión de medición. El valor de la constitución v2 dependerá de que continúe la práctica de medir modelos contra ella y publicar resultados.

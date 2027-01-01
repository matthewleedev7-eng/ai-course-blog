---
title: "Las condiciones para abrir 2.66 billones de parámetros — River-1-Base y su regla de nombres"
date: "2027-01-01"
author: "Equipo editorial de AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #19"
summary: "River AI publicó el 31 de diciembre los pesos de River-1-Base, un modelo fundacional MoE de 2.66T parámetros. Activa 52.8B parámetros por token, con una dispersión de 50.4×, y un contexto nativo de 1,048,576 tokens. Pero es un checkpoint base puro, sin ajuste de instrucciones; sus pesos BF16 abarcan 254 fragmentos y 5.32 TB, y su licencia permite el uso comercial exigiendo que los derivados distribuidos lleven River en su nombre. La cuestión es menos la escala que a qué están ligados en la práctica los pesos abiertos."
sources:
  - name: "River AI - River-1-Base model card"
    url: "https://huggingface.co/riverai-org/River-1-Base"
tags: ["River AI", "River-1-Base", "pesos abiertos", "MoE", "licencia"]
featured: true
keyFacts:
  - label: "Escala"
    value: "2.66T en total, 52.8B activos por token, dispersión de 50.4×"
    detail: "62 capas; top-16 de 1,536 expertos enrutados más 2 expertos compartidos por capa"
  - label: "Entrenamiento y contexto"
    value: "Entrenado con 15.42T tokens, contexto nativo de 1,048,576 tokens"
    detail: "Presentado como contexto nativo de 1M, no como un truco de extensión de posición"
  - label: "Forma"
    value: "Checkpoint base puro, sin ajuste de instrucciones"
    detail: "No es un modelo de chat; necesita prompts de compleción en bruto con un token BOS explícito"
  - label: "Ejecución"
    value: "BF16, 254 fragmentos, 5.32 TB"
    detail: "Las tablas Engram de 437.1 GiB pertenecen a la DRAM del host; los ~1.71 TiB restantes suponen una distribución de GPU EP16"
  - label: "Licencia"
    value: "River Open Model License"
    detail: "Se permite el uso comercial, el ajuste fino, la destilación y la redistribución; los derivados distribuidos deben llevar River en su nombre"
---

## Contexto: 2.66 billones de parámetros abiertos a fin de año

El 31 de diciembre de 2026, River AI publicó los pesos de su modelo fundacional River-1-Base ([ficha del modelo de River AI](https://huggingface.co/riverai-org/River-1-Base)). Es un MoE de 2.66T parámetros que activa solo 52.8B parámetros por token, una dispersión de 50.4×. Cada una de sus 62 capas enruta a través de 16 de 1,536 expertos enrutados más 2 expertos compartidos; el contexto es nativo de 1,048,576 tokens y el entrenamiento cubrió 15.42T tokens.

La premisa que la ficha declara desde el principio importa: no es un modelo ajustado por instrucciones ni de chat, sino un checkpoint base preentrenado. Espera prompts de compleción en bruto con un token BOS explícito. Es un punto de partida para el postentrenamiento, no un interlocutor.

## Análisis: tres condiciones dentro de la palabra abierto

### 1. La escala es grande, y ejecutarlo es trabajo de centro de datos

Los pesos BF16 abarcan 254 fragmentos y 4,957.64 GiB (5.32 TB). Solo las dos tablas de memoria condicional Engram de las capas 1 y 30 suman 437.1 GiB, diseñadas para residir en la DRAM de la CPU del host y transmitirse por NVLink-C2C. Los pesos restantes se empaquetan en unos 1.71 TiB en NVFP4/MXFP8 a través de una distribución paralela de expertos EP16, y la ficha advierte contra confiar en la colocación ingenua device_map en un solo nodo.

Cualquiera puede descargar los pesos; pocos pueden ejecutarlos. El valor de los pesos abiertos aquí se ha desplazado de ejecutarlos en tu propia máquina al derecho a inspeccionarlos, ajustarlos finamente y destilarlos.

### 2. Las evaluaciones son del fabricante, e incluso la numérica se publica

Las evaluaciones de la ficha cargan estos mismos fragmentos BF16 y aplican sobre la marcha un contrato selectivo de baja precisión NVFP4/MXFP8, con las elecciones de precisión por capa detalladas, de modo que las condiciones de reproducción son concretas. Los benchmarks en sí siguen siendo resultados del arnés del fabricante, sin una repetición independiente todavía. Las comparaciones entre modelos base oscilan solo con el formato del prompt y el manejo del BOS, así que las condiciones reveladas merecen crédito antes que las clasificaciones.

### 3. La regla de nombres de la licencia está ligada al modelo de negocio

La River Open Model License permite el uso comercial, la investigación, el ajuste fino, el RL, la destilación y la redistribución para organizaciones de cualquier tamaño, exigiendo solo que los derivados distribuidos lleven claramente River en su nombre. No es una licencia estándar como Apache 2.0, así que el propio texto LICENSE necesita leerse antes de que un derivado entre en un producto. La regla de nombres va más allá de la atribución: la marca del proveedor del modelo base permanece dentro del ecosistema de derivados.

## Respuesta/estrategia: qué comprobar ahora

**No esperes un modelo de chat.** Sin ajuste de instrucciones, júzgalo como punto de partida para el ajuste fino, la destilación y la investigación.

**Calcula primero el coste de ejecución.** Una descarga de 5.32 TB y una distribución de GPU de clase EP16 son la premisa. Si el autoservicio está fuera de alcance, compara los términos de las rutas alternativas, como la destilación o el postentrenamiento por API.

**Lee el texto de la licencia.** Dónde traza la regla de nombres la línea entre uso interno y distribución es la cuestión central de adopción.

**Reproduce exactamente las condiciones de evaluación.** Una comparación que ignora el contrato numérico y el manejo del BOS no dice nada sobre este modelo.

## Perspectiva: el centro de los pesos abiertos se está desplazando

Primero, un lanzamiento de 2.66T es una competición de condiciones tanto como de escala: la dispersión de 50.4× y la descarga Engram ponen la respuesta a cómo se supone que debe ejecutarse un modelo así justo en la ficha.

Segundo, publicar un modelo base es una jugada de ecosistema, no de producto terminado. Quién lo postentrena, y en qué términos, decide la calidad de lo que los usuarios acaban encontrando.

Tercero, una condición ligera como una regla de nombres es lo que separa esto de una licencia estándar. Por amplios que sean los permisos, una condición puede llegar hasta los nombres de producto y la estrategia de marca.

Cuarto, cuanto mayor es el lanzamiento de fin de año, más verificación pertenece al año nuevo. Hasta que aparezcan repeticiones independientes y derivados, el veredicto preciso es un punto de partida documentado con transparencia.

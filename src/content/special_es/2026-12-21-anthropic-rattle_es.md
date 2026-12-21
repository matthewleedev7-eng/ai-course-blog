---
title: "Cuando la IA escribe el código, la confianza pasa de leer a demostrar — Rattle de Anthropic"
date: "2026-12-21"
author: "Equipo editorial de AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #14"
summary: "El 17 de diciembre, Anthropic publicó Rattle, un lenguaje de tipos dependientes parecido a Rust, como vista previa de investigación. Las funciones llevan contratos de pre y poscondición como demostraciones, y esas demostraciones deben llegar hasta los bytes del ejecutable. Hay demostraciones como un zlib y un trazador de rayos verificados, pero la propia Anthropic dice que hay huecos conocidos, sin auditoría de seguridad y sin mantenimiento. Es una respuesta a cómo confiar en más código escrito por IA del que nadie puede leer."
sources:
  - name: "Anthropic - Rattle (GitHub)"
    url: "https://github.com/anthropics/rattle"
tags: ["Anthropic", "Rattle", "Verificación formal", "Lenguajes de programación", "Programación con IA", "AnTT"]
featured: true
keyFacts:
  - label: "Objetivo"
    value: "Verificación de extremo a extremo hasta los bytes del ejecutable"
    detail: "Los contratos se escriben en AnTT y cada backend del compilador debe demostrar que preserva la semántica original. El lenguaje de superficie aún no tiene semántica definida, así que el frontend queda en la base de confianza"
  - label: "Metas de velocidad"
    value: "Compilaciones de depuración 10 veces más rápidas que Rust · incrementales en menos de 100 ms"
    detail: "Un backend O3 verificado y autohospedado, competitivo con LLVM O3, es la meta declarada; son objetivos de diseño, no mediciones independientes"
  - label: "Demostraciones"
    value: "zlib verificado cerca de 1,5 veces más rápido · más de 230.000 teoremas de Mathlib comprobados"
    detail: "La cifra de zlib es frente a libdeflate en una prueba preliminar. El comprobador AnTT tradujo y verificó casi todo Mathlib de Lean, además de una demostración de la hipótesis de Riemann generalizada con 1,4 GB de términos de prueba, aún sin revisión por pares"
  - label: "Limitaciones"
    value: "Vista previa de investigación · sin auditoría de seguridad · huecos conocidos"
    detail: "Sin mantenimiento y sin aceptar contribuciones; Anthropic advierte contra usarlo en despliegue o para verificar código no confiable. Las demostraciones terminan en un modelo de x86 y Linux, cuya coincidencia con el hardware real se prueba, no se demuestra"
---

## Contexto: La confianza después de que el código supera la lectura

El 17 de diciembre de 2026, Anthropic publicó un nuevo lenguaje de programación, Rattle, en GitHub ([Anthropic, 17 de diciembre](https://github.com/anthropics/rattle)). La premisa es explícita: cuando los LLM escriben la mayor parte del código, la verificación formal se vuelve una tecnología crítica para software correcto y seguro. Revisar línea por línea el código escrito por IA se derrumba ante el volumen. La propuesta de Rattle es mover la base de la confianza de la lectura a la demostración comprobada por máquina.

Rattle es un lenguaje de tipos dependientes parecido a Rust. Cada función lleva contratos `requires` y `ensures` escritos en AnTT, su asistente de demostración. Un accesor sin comprobación de límites, por ejemplo, solo puede usarlo quien demuestre que el índice está dentro del rango. En lugar de saltarse la comprobación, se deja una demostración de que no hace falta.

## Análisis: Qué cambia

### 1. Las demostraciones no se detienen en el código fuente; llegan a los bytes

La debilidad clásica de la verificación formal es la frontera: demostrar cosas sobre el código fuente deja la fidelidad del compilador como un acto de confianza aparte. Rattle define una semántica formal completa sobre su representación intermedia MIR, eleva los contratos a obligaciones de demostración sobre MIR y exige que cada backend demuestre que preserva la semántica original. La meta de un backend O3 verificado y autohospedado, competitivo con LLVM O3, pertenece al mismo diseño, y el propio compilador se arranca desde AnTT.

La frontera no ha desaparecido. El lenguaje de superficie aún no tiene semántica definida, así que el frontend del código fuente a MIR sigue siendo de confianza, y las demostraciones terminan en un modelo de procesadores x86 y Linux. La coincidencia con el hardware real se prueba, no se demuestra. Anthropic detalla esta base de confianza y sus huecos conocidos en un documento de modelo de amenazas.

### 2. Lo que muestran las demostraciones, y lo que no

Las demostraciones impresionan. Un zlib verificado descomprimió archivos completos cerca de 1,5 veces más rápido que libdeflate, la biblioteca no verificada más rápida en la prueba preliminar de Anthropic, con incluso el ensamblador AVX-512 en línea demostrado. Hay un trazador de rayos demostrado desde la física sobre números reales hasta el punto flotante, y un compilador verificado de un pequeño lenguaje de expresiones a ejecutables x86. Del lado de AnTT, se tradujeron y comprobaron más de 230.000 teoremas de Mathlib de Lean, además de una demostración de la hipótesis de Riemann generalizada con 1,4 GB de términos de prueba, aún sin revisión por pares.

La disciplina de lectura es separar metas de mediciones. Las compilaciones 10 veces más rápidas y los menos de 100 ms de edición a binario son objetivos de diseño, no resultados independientes. El 1,5x de zlib es una prueba interna preliminar. Lo que establecen las demostraciones es que verificar no tiene por qué significar lento; no establecen superioridad en cargas generales.

### 3. Una apuesta a que mejores modelos facilitan las demostraciones

La decisión de diseño más interesante es su dirección. Rattle está construido para escalar a bases de código grandes y para que modelos más capaces ayuden a mecanizar demostraciones de implementaciones cada vez más complejas. Dos habilidades de agente incluidas, que enseñan el lenguaje a un modelo, extienden la misma idea. Rattle no es una alternativa a programar con IA; cambia el criterio de aceptación del código escrito por IA. El modelo genera; el comprobador de demostraciones decide qué entra.

Si ese patrón se impone, también cambian las preguntas de la revisión de código: de «¿leíste este código?» a «¿el contrato expresa bien el requisito y la demostración lo garantiza de verdad?». Un contrato equivocado significa que la demostración garantiza perfectamente lo equivocado, así que el juicio humano se concentra en escribir contratos.

## Respuesta/Estrategia: Cómo leer y citar este lanzamiento

**Cita la advertencia de vista previa tal cual.** Anthropic dice que Rattle no tiene mantenimiento, no acepta contribuciones y no pasó auditoría de seguridad, y advierte contra usarlo en despliegue o para verificar código no confiable. La frase sobre huecos conocidos, y posiblemente más, pertenece a cualquier resumen.

**Separa cifras meta de cifras medidas.** El 10x de velocidad y los 100 ms son metas, el 1,5x de zlib es una prueba preliminar, y los 230.000 teoremas de Mathlib comprobados son un hecho consumado. Listarlos con el mismo peso exagera el caso.

**Nombra la base de confianza.** El frontend, el arranque desde AnTT y la coincidencia del modelo x86 con el hardware son donde se detiene la demostración; esa frontera define el nivel real de confianza.

**Trátalo como dirección, no como adopción.** No hay registro de paquetes, presupone un monorrepositorio Bazel y la adopción incremental dentro de un grafo de crates Rust existente es una pregunta abierta. El juicio práctico espera a que exista un ecosistema.

## Ideas: La pregunta que deja Rattle

Primero, el cuello de botella de programar con IA se mueve de la generación a la aceptación. Cuando producir código cuesta casi cero, domina el costo de los fundamentos para confiar en él. La demostración intenta volver esos fundamentos comprobables por máquina.

Segundo, a medida que la verificación se amplía, documentar con honestidad la base de confianza importa más. Que Rattle ponga al frente su modelo de amenazas y sus huecos conocidos no es una confesión de debilidad; es la condición bajo la cual se sostiene la confianza basada en demostraciones.

Tercero, los contratos los siguen escribiendo personas. Decidir qué debe garantizarse no se automatiza. Cuanto más pasan la implementación y la demostración a los modelos, más se vuelve habilidad central del desarrollador expresar requisitos con precisión.

Cuarto, Rattle se lee mejor como experimento que como producto. La pregunta abierta es cómo responden otros lenguajes y herramientas a lo que planteó esta vista previa sin mantenimiento: cuando el código supera lo que cualquiera puede leer, ¿en qué confiamos en su lugar?

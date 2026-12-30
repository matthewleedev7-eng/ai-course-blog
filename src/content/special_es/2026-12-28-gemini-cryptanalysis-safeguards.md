---
title: "No rompas el cifrado: barreras de criptoanálisis en Gemini"
date: "2026-12-28"
author: "Equipo editorial de AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #17"
summary: "El 27 de diciembre, Google DeepMind dijo que ha empezado a desplegar barreras dedicadas de criptoanálisis en sus últimos modelos Gemini, Carbon y Neon. El objetivo son las solicitudes que rompen esquemas criptográficos de uso generalizado, debilitan los supuestos de dureza en los que se apoyan o reducen las brechas entre clases de complejidad de formas que afectan a la criptografía. Portar código a criptografía poscuántica, las revisiones de seguridad, el estudio con libros de texto y generar y comprobar pruebas siguen permitidos. Es el tercer laboratorio importante, después de Anthropic (8 de diciembre) y OpenAI (17 de diciembre), que traza la misma línea desde el aviso estadounidense del 2 de diciembre sobre la migración poscuántica, y la brecha entre la redacción de la política y los rechazos reales es la pregunta abierta."
sources:
  - name: "Google DeepMind - Dedicated cryptanalysis safeguards for Gemini"
    url: "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/"
  - name: "Anthropic - Usage Policy"
    url: "https://www.anthropic.com/legal/aup"
  - name: "OpenAI - Usage Policies"
    url: "https://openai.com/en-GB/policies/usage-policies/"
tags: ["Google DeepMind", "Gemini", "criptoanálisis", "criptografía poscuántica", "barreras", "política"]
featured: true
keyFacts:
  - label: "Bloqueado"
    value: "Romper esquemas · debilitar supuestos de dureza · reducir brechas de complejidad"
    detail: "Despliegue primero en Carbon y Neon; no se indica la ampliación a otros modelos Gemini"
  - label: "Sigue permitido"
    value: "Portado poscuántico · revisiones de seguridad · estudio con libros de texto · comprobación de pruebas"
    detail: "La verificación formal del protocolo Signal se da como ejemplo permitido"
  - label: "Política"
    value: "Se incorporará a la Generative AI Prohibited Use Policy, sin fecha indicada"
    detail: "Junto a las restricciones existentes sobre ciberataques y uso indebido CBRN"
  - label: "Límites"
    value: "Rechazos falsos reconocidos; no se publican tasa de rechazo ni vía de apelación"
    detail: "DeepMind dice que las barreras de doble uso pueden rechazar innecesariamente y se están perfeccionando"
---

## Antecedentes: por qué la criptografía, por qué ahora

El 27 de diciembre de 2026, Google DeepMind publicó barreras dedicadas de criptoanálisis para Gemini ([Google DeepMind, 27 de diciembre](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)). El punto de partida es el propio progreso del criptoanálisis: DeepMind escribe que algunos esquemas generalizados son menos seguros de lo supuesto frente a un atacante que usa IA o una computadora cuántica, y que el criptoanálisis asistido por IA está acelerando rápidamente el riesgo.

El momento no es accidental. El 2 de diciembre, la NSA, CISA y la Oficina del Director Nacional de Ciberseguridad instaron a acelerar la migración al cifrado poscuántico, y Google se sumó a otros siete laboratorios de IA y empresas de internet en comprometerse a apoyarla. La publicación menciona amplias conversaciones con defensores y la colaboración con el gobierno de Estados Unidos.

## Análisis: qué se bloquea y qué sigue abierto

### 1. La zona bloqueada es más amplia que los ataques directos

Las barreras se están desplegando en los últimos modelos Gemini, actualmente Carbon y Neon. Se apunta a tres cosas: romper esquemas criptográficos de uso generalizado, debilitar los supuestos de dureza en los que se apoya la criptografía y reducir la brecha entre clases de complejidad computacional de formas que impactan en la criptografía.

El tercer punto es la clave. No solo la recuperación directa de claves, sino también el trabajo teórico que podría erosionar la base matemática del cifrado desplegado se clasifica como riesgo de doble uso. En este nivel de capacidad, la zona prohibida se amplía de ejecutar un ataque a producir el conocimiento que lo hace posible.

### 2. La lista de lo permitido se traza por dirección

Lo que sigue permitido se detalla con la misma concreción. Los defensores pueden portar código a criptografía poscuántica, asegurar software con bibliotecas criptográficas, realizar revisiones de seguridad, reescribir sistemas para una seguridad más fuerte y llevar a cabo operaciones defensivas. En el ámbito académico, continúa el estudio educativo y con libros de texto de los algoritmos de criptografía y criptoanálisis, así como generar y comprobar pruebas matemáticas: DeepMind cita su verificación formal del protocolo Signal con AlphaProof Code.

El límite es la dirección, no el tema. El trabajo que refuerza el cifrado desplegado pasa; el que lo debilita se bloquea. Quién juzga esa dirección, y con qué criterios, no se publica.

### 3. La brecha entre el texto de la política y su aplicación

DeepMind dice que actualizará su Generative AI Prohibited Use Policy para declarar explícitamente que usar sus modelos para reducir la seguridad de la criptografía de uso generalizado está prohibido, junto a las restricciones sobre ciberataques y uso indebido químico, biológico, radiológico o nuclear. Pero la publicación no da fecha para la nueva redacción, ni dice si las barreras se extenderán más allá de Carbon y Neon.

También persiste la incertidumbre en la aplicación. DeepMind reconoce que las barreras de doble uso pueden producir rechazos innecesarios y dice que las está perfeccionando, pero no publica tasa de rechazo ni vía de apelación o exención para investigadores: solo la expectativa de que se verá afectado un número limitado de solicitudes muy específicas.

## Respuesta/Estrategia: cómo leer y usar este anuncio

**Cita juntos lo bloqueado y lo permitido.** «Gemini ahora bloquea la investigación en criptografía» solo es verdad a medias. El estudio con libros de texto, la comprobación de pruebas y el portado poscuántico están explícitamente abiertos.

**Indica el alcance de modelos con precisión.** Los modelos nombrados en el anuncio son Carbon y Neon. Escribir que todo Gemini está cubierto exagera la afirmación.

**Declara primero tu dirección en tu propio trabajo.** Para revisiones de seguridad o trabajo de migración, nombrar el propósito defensivo podría reducir los rechazos falsos, aunque los criterios reales de rechazo no se han publicado. La investigación que toca supuestos de dureza debería planificar posibles rechazos.

**Vigila la revisión real de la política.** El anuncio combina una promesa con un despliegue. Cuándo entra realmente la redacción sobre criptografía en la política de uso prohibido, y en qué forma, es el siguiente punto de control.

## Perspectiva: hasta dónde llegan ahora las barreras

Primero, las restricciones de los modelos de frontera pasan del contenido dañino al conocimiento de doble uso. Que la teoría abstracta de la complejidad caiga dentro de la zona bloqueada señala una era en la que la evaluación de capacidad fija el límite del control del conocimiento.

Segundo, importa que tres laboratorios tracen la misma línea en un mes. Que la industria alinee su política tras un aviso gubernamental muestra que la transición criptográfica se convierte en una tarea de gobernanza, no solo técnica.

Tercero, una lista concreta de lo permitido genera confianza. Declarar qué puede continuar, no solo qué se bloquea, da a investigadores y defensores una base para planificar.

Cuarto, la pregunta restante es la verificabilidad. Sin tasas de rechazo, vías de exención ni alcance de modelos, el límite real solo puede adivinarse con el uso. Esos números son lo que hay que vigilar en el próximo anuncio.

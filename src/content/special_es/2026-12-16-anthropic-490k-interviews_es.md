---
title: "Preguntaron a 490.074 personas: los países ricos quieren una IA más segura y los pobres, una IA más barata"
date: "2026-12-16"
author: "Redacción de AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #12"
summary: "El 10 de diciembre, el Anthropic Institute publicó 'What half a million people want from AI', con el análisis de 490.074 entrevistas de 180 países. En los países de ingresos altos se pidió sobre todo una IA más segura; en los de ingresos bajos, una IA más barata y accesible. Las anécdotas sobre la propia situación económica fueron positivas en un 76 %, mientras que las referidas a personas cercanas fueron negativas en un 82 %. Las personas encuestadas eran solo usuarias de Claude, así que la muestra no representa al público general."
sources:
  - name: "Anthropic Institute - What half a million people want from AI"
    url: "https://institute.anthropic.com/your-thoughts-on-ai/analysis/"
  - name: "Anthropic Institute - About this study (methods and limitations)"
    url: "https://institute.anthropic.com/your-thoughts-on-ai/about/"
tags: ["Anthropic", "Claude", "AI Survey", "Societal Impact", "AI Access", "AI Safety", "Qualitative Study"]
featured: true
keyFacts:
  - label: "Escala del estudio"
    value: "490.074 entrevistas · 180 países · 187.098 publicadas"
    detail: "Captación mediante una ventana emergente en Claude entre el 29 de septiembre y el 7 de octubre de 2026; cada entrevista duró unos 15 minutos con nueve preguntas. El tiempo total de conversación supera los 14 años"
    basis: "vendor-reported"
  - label: "La división en lo que se pide"
    value: "Países de ingresos altos: IA más segura · Países de ingresos bajos: acceso más barato"
    detail: "La petición de seguridad crece con los ingresos del país (r=0,886); la queja de que la IA es demasiado cara crece al bajar los ingresos (r=-0,894). Una IA más segura estuvo entre las tres peticiones principales en las 12 regiones"
    basis: "vendor-reported"
  - label: "Experiencia propia frente a la de los demás"
    value: "Anécdotas económicas propias: 76 % positivas · sobre otros: 82 % negativas"
    detail: "Sobre 22.285 anécdotas de la propia situación y 9.062 sobre personas cercanas. Al preguntar qué no debería tocar la IA, lo más citado fue el empleo, la amistad y las artes"
    basis: "vendor-reported"
  - label: "Limitaciones"
    value: "Solo usuarios de Claude · no representativo · sesgo de autoselección"
    detail: "Solo se entrevistó a personas de Claude y Claude Code que se ofrecieron voluntarias, así que no debe leerse como opinión pública. Las categorías y etiquetas las asignó Claude y pueden contener errores"
    basis: "stated"
---

## Contexto: no un benchmark, sino preguntar directamente a la gente

El 10 de diciembre de 2026, el Anthropic Institute publicó «What half a million people want from AI». No es una prueba de rendimiento de modelos, sino un estudio cualitativo que preguntó a la gente cómo quiere que la IA transforme el mundo. El análisis cubre 490.074 entrevistas de 180 países, y 187.098 de ellas —publicadas con el consentimiento de los participantes tras una revisión— están abiertas para leer y descargar ([Anthropic Institute, 10 de diciembre](https://institute.anthropic.com/your-thoughts-on-ai/analysis/)).

El método fue el siguiente: entre el 29 de septiembre y el 7 de octubre de 2026, una ventana emergente en Claude invitaba a participar. Podían hacerlo las personas usuarias Free, Pro y Max de Claude.ai y Claude Code con cuentas de al menos dos semanas. Cada entrevista la realizó Anthropic Interviewer, una herramienta basada en Claude, duró unos 15 minutos y cubrió nueve preguntas, desde el último uso de la IA hasta qué no debería cambiar. En conjunto, los participantes dedicaron el equivalente a más de 14 años de conversación.

La limitación debe decirse desde el principio: las personas encuestadas eran solo usuarias de Claude. La propia Anthropic afirma que esta muestra no representa al público general y que quienes encuentran útil la IA o tienen opiniones firmes pudieron participar más ([métodos y limitaciones](https://institute.anthropic.com/your-thoughts-on-ai/about/)). Por tanto, estos resultados no son «lo que piensa la humanidad», sino «lo que dicen 490.000 personas que ya usan IA». Con esa premisa, los patrones de entrevistas abiertas a esta escala merecen leerse.

## Análisis: tres divisiones que importan más que las cifras

### 1. Seguridad frente a acceso: los ingresos dividen la petición

Al preguntar qué se espera de Anthropic, las respuestas se repartieron sobre todo en dos campos: desarrollar la IA de forma más segura o hacerla más barata y fácil de usar. La seguridad lideró en Norteamérica, Europa, Asia Oriental y Oceanía; el acceso, en África, América Latina, Oriente Medio y Asia Central, Meridional y Sudoriental. Cuanto más rico es un país, más se pide una IA más segura (r=0,886); cuanto más pobre, más se dice que la IA es demasiado cara (r=-0,894). En países de ingresos bajos, algunas personas contaban que sopesaban la suscripción frente a la comida o el alquiler.

La actitud ante el ritmo también se divide. En Asia Oriental, un 2,3 % quería frenar o pausar el desarrollo y un 8,0 % quería acelerarlo. En Oceanía, un 6,8 % pedía frenar; en Norteamérica, un 5,9 %. Un programador de Corea del Sur consideraba inevitable el desempleo masivo y prefería atravesarlo rápido para llegar a alguna forma de renta básica. Nada de esto significa que la preocupación por la seguridad no exista en otros lugares: una IA más segura estuvo entre las tres peticiones principales en las 12 regiones, y el temor a que la IA supere el control humano fue la primera o segunda razón más citada en todas partes. Lo que cambia con los ingresos es qué problema va primero: poder usar la IA o lo que pueda hacer una vez que se usa.

### 2. A mí me ayudó, pero al mundo le hace daño

La asimetría más marcada aparece en el impacto económico. De 22.285 anécdotas sobre la propia situación económica, el 76 % describía una ayuda de la IA: crear un producto, hacer un trabajo que antes se pagaba a otra persona, conseguir un empleo. De 9.062 anécdotas sobre la situación de personas cercanas, el 82 % describía un daño. Mi experiencia es positiva; las historias sobre otros son negativas, y la brecha es amplia.

También se divide por ocupación. Quienes partían de trabajos manuales y de servicios describieron con más frecuencia una movilidad ascendente, usando la IA para entrar en software, oficinas o trabajo remoto. Los campos que exigen educación superior, como salud, derecho y educación, también tendieron a lo positivo. Las industrias creativas declararon más pérdida de empleos y clientes, y la ingeniería de software quedó repartida casi a partes iguales entre ganancias y pérdidas. Anthropic ofrece dos explicaciones posibles para la brecha entre uno mismo y los demás: la naturaleza de la muestra y la tendencia a recordar mejor las malas noticias sobre otros. En cualquier caso, «la IA es buena/mala para la economía» es una frase demasiado pequeña para este cuadro.

### 3. Qué no tocar y qué cambiar

Al preguntar qué no debería cambiar la IA, lo más citado fue el empleo, la amistad y las artes. Por regiones, el trabajo lideró en África, América Latina, Oceanía, Oriente Medio y gran parte de Asia; la amistad y la vida social, en Norteamérica y Europa Occidental; las artes, en Asia Oriental y Europa del Este. Sin que se les preguntara directamente, 215.038 personas mencionaron el temor a depender demasiado de la IA: perder la capacidad de pensar por sí mismas o perder sus propias palabras.

En el otro lado, educación, trabajo y gobierno encabezaron la lista de lo que se quiere que la IA transforme. La educación lideró en África, Asia Meridional y América Latina; el gobierno, en Europa Occidental; el trabajo, en Norteamérica, Asia Oriental y Oceanía. Anthropic señala que la propia pregunta sugería trabajo, escuela, salud y gobierno como ejemplos, así que las diferencias regionales importan más que la clasificación general. La educación guarda su propia tensión: el 74 % de los relatos de estudiantes sobre su propio uso dijeron que les ayudó, mientras que solo el 14 % de los relatos de docentes sobre el uso de sus estudiantes fueron positivos. La misma aula, imágenes opuestas según el lugar desde el que se mire.

## Respuesta/Estrategia: reglas básicas para leer y usar estos resultados

**Nombrar la muestra con precisión.** Es una encuesta a usuarios de Claude. Al citarla, escriba «490.000 usuarios de Claude dijeron», no «la gente dice». En cuanto una muestra no representativa se presenta como opinión pública, el tamaño de la cifra solo agranda el malentendido.

**No seguir solo un lado de seguridad frente a acceso.** Seguir solo el debate de seguridad en países ricos oculta a quienes ni siquiera pueden pagar la IA. Enfatizar solo el acceso pierde las preocupaciones sobre control y mal uso. Ya sea creando productos o leyendo políticas, mantenga ambas peticiones juntas y recuerde que se dividen según los ingresos.

**Separar la experiencia propia de las noticias sobre otros.** La brecha entre el 76 % de anécdotas positivas sobre uno mismo y el 82 % de negativas sobre otros muestra cuánto difieren la experiencia directa y las historias de segunda mano al formar un juicio. Al decidir una adopción, registre los resultados reales en su propio trabajo por separado del clima social general.

**Decidir primero qué queda intacto.** El empleo, la amistad, las artes y la capacidad de pensar por uno mismo: las áreas que los encuestados querían proteger son un punto de partida práctico para las reglas personales de uso de IA. Escribir qué no delegar, antes que qué delegar, es la pista más útil de este estudio.

## Perspectiva: lo que dejan 490.074 respuestas

Primero, no hay una única opinión pública sobre la IA; hay varias, divididas por ingresos y posición. Una IA más segura y una IA más barata no son opuestos: son el problema que se ve primero según dónde se esté. Un producto global que tome la preocupación de una región como estándar perderá la petición de la otra mitad.

Segundo, la gente usa la IA y se preocupa por ella al mismo tiempo. Que la seguridad esté entre las tres primeras peticiones en todas partes y que más de 215.000 personas mencionaran la dependencia sin que se les preguntara significa que adopción y ansiedad viajan juntas. Que aumente el uso no disuelve la preocupación.

Tercero, las 187.098 entrevistas públicas son en sí mismas el entregable. Anthropic declara con claridad que Claude hizo la categorización y que puede haber errores, pero al publicar las transcripciones permite que otros las reanalicen con preguntas distintas. Un estudio que publica conclusiones y uno que abre su material en bruto construyen confianza de maneras diferentes.

Cuarto, estas cifras deben leerse como una pregunta, no como una conclusión. Si esto es lo que quieren 490.000 personas que pasaron por la puerta estrecha de ser usuarias de Claude, ¿qué quieren quienes no usan IA, o no pueden pagarla? Léalo con esa silla vacía en mente y el estudio hará su verdadero trabajo.

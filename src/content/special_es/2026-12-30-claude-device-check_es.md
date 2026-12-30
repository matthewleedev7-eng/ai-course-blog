---
title: "La comprobación no anunciada: lo que dejó la verificación de dispositivos de la app Claude"
date: "2026-12-30"
author: "Equipo editorial de AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #18"
summary: "El 29 de diciembre, Anthropic dijo en un documento de ayuda que ejecutó una comprobación de prevención del fraude en Claude Desktop del 15 al 27 de diciembre sobre menos del 10% de las cuentas Free, Pro, Max y Ultra. Recopiló identificadores de dispositivo con hash y datos de hardware, seguridad, red y configuración regional, y afirma que no leyó conversaciones, documentos ni contenido introducido. La comprobación terminó, los datos recopilados se están eliminando y el código inactivo se retirará con una actualización de la app. La cuestión no es tanto el alcance de la recopilación como que el código era más amplio de lo necesario para la comprobación y los usuarios no podían saber que existía."
sources:
  - name: "Anthropic - Removing a fraud prevention test from Claude"
    url: "https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude"
tags: ["Anthropic", "Claude", "Umber Finch", "privacidad", "prevención del fraude", "transparencia"]
featured: true
keyFacts:
  - label: "Periodo y alcance de la comprobación"
    value: "2026-12-15~27, menos del 10% de las cuentas de planes personales"
    detail: "Quedan excluidos Team, Enterprise, API y Claude Code en terminal. Si usaste una cuenta personal en un dispositivo de trabajo, puede haber quedado incluida"
  - label: "Datos recopilados"
    value: "Identificadores de dispositivo con hash · hardware · configuración de seguridad · red · configuración regional"
    detail: "Anthropic dijo que no leyó conversaciones, documentos ni contenido introducido, y que tampoco podía controlar el dispositivo"
  - label: "Estado actual"
    value: "Comprobación terminada, datos en eliminación, código retirado con la actualización"
    detail: "Canal stable 20.3155.2 o superior. El código similar en iOS y Android también está desactivado y se retirará con una actualización"
  - label: "Admisión de Anthropic"
    value: "El código era más amplio de lo necesario para la comprobación"
    detail: "La propia empresa escribió que era código capaz de acceder a datos que no se recopilaron"
---

## Antecedentes: por qué la prevención del fraude se convirtió en una comprobación de dispositivos

El 29 de diciembre de 2026, Anthropic publicó el documento de ayuda «Removing a fraud prevention test from Claude» y relató lo ocurrido con una comprobación de prevención del fraude ejecutada en Claude Desktop ([Anthropic, 29 de diciembre](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)). El punto de partida es el aumento del abuso de cuentas. Creció la creación masiva de cuentas falsas para revenderlas a usuarios bloqueados o de regiones no compatibles, y la comprobación para identificar las cuentas detrás de ese movimiento se ejecutó del 15 al 27 de diciembre sobre menos del 10% de las cuentas de planes personales (Free, Pro, Max y Ultra).

Fueron los usuarios quienes descubrieron primero esta comprobación. Se generó controversia cuando se dio a conocer un archivo llamado Umber Finch dentro de la app, y el documento de Anthropic es el primer registro oficial posterior. El documento aclara que la mera existencia del archivo no significa que la comprobación se haya ejecutado: explica que la app creaba el archivo cuando preguntaba al servidor si tenía permiso para ejecutarla.

## Análisis: qué se recopiló y cuál fue el problema

### 1. La lista de recopilación es concreta

Los datos que Anthropic dice haber recopilado variaban según el dispositivo, pero incluían identificadores de dispositivo con hash (ID del dispositivo, número de serie del hardware, clave pública del chip de seguridad TPM), información de hardware como procesador, memoria, tarjeta gráfica y modelo de disco, versión del sistema operativo, cifrado de disco y estado del antivirus, método de conexión incluido el uso de VPN o proxy, configuración regional como zona horaria, idioma y país, si había acceso remoto o gestión, y si existían herramientas de suplantación de dispositivo. Dice que los identificadores se sometieron a hash en el dispositivo antes de enviarse.

También se explicitó lo que no se leyó: no se leyeron conversaciones, documentos ni contenido introducido, y tampoco se podían dar órdenes al dispositivo. No se ejecutó en cuentas Team, Enterprise ni API, ni en Claude Code en terminal.

### 2. El problema no es la recopilación, sino el código amplio y el silencio

La frase más pesada del documento es la admisión que la propia Anthropic escribió. La intención era limitarse a los datos necesarios para prevenir el abuso, pero el código era más amplio de lo necesario para la comprobación y podía acceder incluso a datos que no se recopilaron. Es decir, aunque se crea en el alcance real de la recopilación, el alcance del código distribuido era mayor. Los usuarios ni siquiera podían saber que ese código estaba en su dispositivo.

La delimitación del alcance también merece atención. El criterio de exclusión era el plan, no el dispositivo. El documento responde que, si usaste una cuenta personal en una computadora de trabajo, ese dispositivo pudo ser objeto de la comprobación. Es el punto donde se cruzan la política de gestión del dispositivo de la empresa y la comprobación de la cuenta personal.

### 3. Las medidas de cierre son concretas, pero la verificación queda en manos de la empresa

La comprobación está desactivada para todos, los datos recopilados se están eliminando salvo cuando exista obligación legal de conservarlos, y el código inactivo se retirará con una actualización de la app. La versión correspondiente en el canal stable es la 20.3155.2 o superior. Las apps de iOS y Android también tenían código similar, igualmente desactivado, y se retirará en una actualización.

Sin embargo, el documento no dice si la eliminación se completó ni qué cuentas fueron sancionadas como resultado de la comprobación. La promesa de hacer más transparentes comprobaciones similares en el futuro tampoco detalla un método concreto de aviso previo.

## Respuesta/Estrategia: qué comprobar ahora

**Comprueba la versión de la app.** Si Claude Desktop está en el canal stable 20.3155.2 o superior, es la versión en la que el código inactivo ya se retiró. Si tu organización gestiona las actualizaciones, debes pedir la instalación al departamento de TI.

**Piensa por separado la cuenta personal y el dispositivo de trabajo.** El límite de esta comprobación fue el plan. Si tienes la costumbre de usar un plan personal en un dispositivo de trabajo, debes partir de que la información de ese dispositivo puede tratarse según el criterio de la cuenta personal.

**Distingue al leer entre «no se recopiló» y «no se podía acceder».** Como muestra este documento, son afirmaciones distintas. En futuros avisos, el criterio será preguntar también por el alcance del código.

**No descuides las actualizaciones móviles.** El código similar en iOS y Android está desactivado, pero su retirada llega con la actualización. Si las actualizaciones automáticas están apagadas, debes instalarla directamente.

## Perspectiva: la confianza se decide en el aviso, no en la función

Primero, la prevención del fraude es un fin legítimo, pero la legitimidad no justifica el silencio. Las cuentas falsas masivas y su reventa son un problema real, y las señales de dispositivo pueden ser un medio de respuesta. El problema no es el fin, sino el procedimiento: se distribuyó código amplio sin que los usuarios lo supieran.

Segundo, el nombre de «prueba» no reduce la obligación de avisar. Menos del 10% y 13 días son una escala y un periodo limitados, pero para las personas afectadas es algo que ocurrió en su propio dispositivo. Cuanto menor la escala, menor habría sido también el costo de avisar.

Tercero, la concreción del documento posterior es material para recuperar la confianza. Merece reconocimiento haber indicado periodo, alcance, lista de recopilación y versión de retirada. Lo que queda es una promesa verificable: la finalización de la eliminación y el método de aviso previo en el futuro.

Cuarto, las apps de IA ya no son solo el modelo, sino software sobre el dispositivo. Tanto como la privacidad del contenido de las conversaciones, lo que la app puede leer en el dispositivo se está convirtiendo en criterio de elección del producto.

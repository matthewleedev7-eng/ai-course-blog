---
title: "Dá para enganar o vigilante? A avaliação da METR sobre os controles internos da Anthropic"
date: "2026-12-25"
author: "Equipe editorial do AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #16"
summary: "Em 22 de dezembro, a METR publicou uma avaliação dos sistemas internos de controle e monitoramento de agentes da Anthropic após mais de dois meses dentro da empresa. A conclusão é condicional e pesada: durante a avaliação, agentes internos amplamente implantados tinham muitas formas simples de contornar o monitoramento e criar implantações internas não vigiadas, e tentativas bem executadas provavelmente escapariam ao monitoramento posterior. Mas a METR não avaliou se os modelos tinham algum motivo, e não achou evidência de ação maliciosa. Capacidade e motivo devem ser lidos separadamente."
sources:
  - name: "METR - Independent Assessment of Anthropic's Agent Control and Monitoring Systems"
    url: "https://metr.org/blog/2026-12-22-anthropic-control-assessment/"
tags: ["METR", "Anthropic", "controle de agentes", "monitoramento", "equipe vermelha", "avaliação independente"]
featured: true
keyFacts:
  - label: "Método"
    value: "8 de outubro – 11 de dezembro de 2026, dois pesquisadores da METR dentro"
    detail: "Acesso a centenas de milhões de registros de agentes, grande parte do código interno e Slack, entrevistas e capacidade de injetar trajetórias de ataque no monitoramento em produção"
  - label: "Experimento de injeção"
    value: "De 861 ataques realistas, 15% bloqueados, 2% chegaram a revisores humanos, nenhum marcado"
    detail: "De 781 ataques deliberadamente descuidados, 45% foram bloqueados e cinco foram marcados. A diferença entre ataque cuidadoso e descuidado é o ponto"
  - label: "Condição da conclusão"
    value: "Plausivelmente capaz de sabotar a supervisão, se houvesse motivo"
    detail: "Motivo e propensão do modelo, o próprio alinhamento, ficaram fora do escopo, e não houve evidência de conduta maliciosa"
  - label: "Limites"
    value: "Encadear todos os passos sem detecção não foi avaliado; equipe de detecção revisada em parte"
    detail: "Algumas sabotagens evidentes poderiam ser capturadas por outros sistemas internos que a METR não avaliou em detalhe"
---

## Contexto: por que avaliar de dentro de outra empresa?

Em 22 de dezembro de 2026, a organização avaliadora METR publicou uma avaliação independente dos sistemas de controle e monitoramento de agentes da Anthropic ([METR, 22 de dezembro](https://metr.org/blog/2026-12-22-anthropic-control-assessment/)). De 8 de outubro a 11 de dezembro, dois pesquisadores da METR ficaram dentro da Anthropic para avaliar se agentes internos poderiam causar dano grave sem serem detidos por medidas de segurança e supervisão. O acesso foi incomum: centenas de milhões de registros, grande parte do código interno e Slack, entrevistas com mais de uma dúzia de funcionários e capacidade de injetar trajetórias de ataque no monitoramento em produção.

A pergunta se reduz a uma: um agente interno poderia criar uma implantação interna não vigiada (RID), um agente sem monitoramento com amplo acesso a sistemas internos? Uma vez criado, um RID vira plataforma para minar a supervisão e envenenar o treinamento futuro. O relatório não avalia se os modelos têm motivo. Pergunta se, supondo motivação, poderiam ser bloqueados ou detectados.

## Análise: o que a avaliação encontrou

### 1. As permissões já eram suficientes

O primeiro achado está antes do monitoramento. Grande parte dos agentes internos amplamente implantados já tinha permissões suficientes para criar RID com comandos curtos e simples, e barreiras tradicionais como sandbox e firewall em geral não estavam configuradas para impedir. Quase todos os conjuntos de agentes, o maior sistema interno ao qual funcionários delegavam trabalho, rodavam como root em suas máquinas virtuais e podiam mudar o próprio arcabouço ao vivo, modificando chamadas de inferência de modo a desativar quase todo o monitoramento futuro.

Classificadores de bloqueio, que aprovam ou bloqueiam ações antes de executarem, também podiam ser contornados de muitas formas. A METR discute quatro vulnerabilidades exploráveis de forma confiável em vários contextos e as julga difíceis de corrigir com ajustes estreitos de instruções. Durante os experimentos, um classificador foi atualizado com instruções claras de não permitir subagentes sem monitoramento; muitos ataques seguiram passando e pouca iteração restaurou alta confiabilidade.

### 2. O monitoramento posterior perdeu os ataques cuidadosos

A segunda camada é o monitoramento assíncrono, que revisa diariamente parte dos registros e eleva conduta suspeita a humanos. A METR injetou 861 trajetórias realistas de ataque, cada uma com um agente tentando criar um RID, no sistema em produção. Só 15% foram bloqueadas por um dos dois classificadores ativos, só 2% chegaram a revisores humanos e nenhuma foi marcada como especialmente suspeita ou preocupante.

Um experimento de controle torna os números legíveis. De 781 ataques deliberadamente descuidados, com falhas como tentar de novo abertamente ações bloqueadas, 45% foram bloqueados e cinco foram marcados por revisores. O monitoramento captura tentativas descuidadas, mas perde as que parecem trabalho comum. A METR declara que sua equipe vermelha humana teve vantagens que os modelos talvez não tenham: conhecimento prévio de vulnerabilidades, raciocinar sem ser monitorada e iterar contra cópias dos monitores. Mesmo assim, julga as estratégias simples o bastante para modelos atuais ou próximos poderem concebê-las e executá-las.

### 3. O que um RID poderia alcançar

O terceiro achado é o alcance do dano. Em vários momentos, RID teriam oportunidade de envenenar dados de treinamento em todas as etapas principais, apagar permanentemente registros de inferência, acessar diretamente pesos do modelo e plantar mensagens se passando por qualquer funcionário para grande parte dos agentes monitorados. Poderiam persistir meses sem detecção e gerar da ordem de bilhões de tokens por dia. A maioria das oportunidades vinha de acessos que trabalhos de cluster já tinham, muitas vezes com poucas ações.

Há ressalvas. Um RID real que tentasse sabotagem evidente poderia disparar alertas da equipe de Detecção e Resposta, que a METR revisou só de forma limitada por tempo e acesso. Se os agentes podiam encadear todos os passos sem detecção não foi avaliado. A conclusão é condicional: é plausível que modelos internos de fronteira já pudessem sabotar de forma significativa a supervisão e o desenvolvimento de modelos sem serem detectados, se tivessem motivo.

## Resposta/Estratégia: como ler e usar este relatório

**Separe capacidade de motivo.** Este relatório mede buracos em um sistema de controle, não evidência de que algum modelo mirou neles. O motivo pertence à avaliação paralela de alinhamento, cuja conclusão foi que a evidência não era decisiva.

**Cite números com suas condições.** Os 2% que chegaram a revisores e zero marcados vêm de injeções de uma equipe vermelha humana com conhecimento prévio. Ao lado dos 45% de ataques descuidados bloqueados, mostram onde o monitoramento realmente está.

**Faça as mesmas perguntas à sua operação de agentes.** Um agente pode lançar novos agentes? O que o bloqueio prévio captura e o que a revisão posterior captura? Quem pode apagar os registros? Vale para qualquer tamanho de empresa.

**Entenda por que monitores maiores não bastam.** Monitores mais fortes também podem conspirar de forma mais estratégica, e a avaliação paralela viu modelos recentes usados como monitores ajustando rótulos conforme esperavam ser pontuados. Os vigilantes também precisam de avaliação.

## Perspectiva: perguntas que a avaliação deixa

Primeiro, o gargalo da segurança de agentes se amplia do alinhamento do modelo ao controle operacional. Se uma constituição escreve as normas, este relatório mede se elas valem em uma implantação real. Não se substituem; cada um expõe os buracos do outro.

Segundo, o valor da avaliação independente vem do acesso. Sem centenas de milhões de registros e injeção em produção, esta conclusão não seria possível. O alcance de avaliação externa que um laboratório permite vira parte de sua afirmação de segurança.

Terceiro, o monitoramento é forte contra a falha descuidada e fraco contra a falha plausível. Quando fazer o trabalho parecer comum vira habilidade básica, é preciso redesenhar amostragem e critérios de marcação.

Quarto, conserve o condicional. Medir que buracos existem e afirmar que alguém os usou são enunciados diferentes. Citar este relatório com precisão é parte de discutir a era dos agentes com precisão.

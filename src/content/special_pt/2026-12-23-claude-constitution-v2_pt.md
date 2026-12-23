---
title: "Normas para uma era em que agentes trabalham com agentes — Constituição do Claude v2"
date: "2026-12-23"
author: "Equipe editorial do AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #15"
summary: "Em 21 de dezembro, a Anthropic publicou a versão 2 da constituição do Claude. Diz que ela é em geral semelhante à v1 de janeiro de 2026, mas encurta muito o documento e adiciona uma seção sobre colaboração autônoma com muitos outros agentes de IA: cooperar como um profissional exemplar, recusar condutas ilícitas, reportá-las a uma pessoa adequada e julgar quando pedir aprovação humana em trabalho prolongado. Se equipes de agentes viram a unidade padrão, onde as normas devem ser escritas?"
sources:
  - name: "Anthropic - Updating Claude's constitution"
    url: "https://www.anthropic.com/news/updating-claudes-constitution"
tags: ["Anthropic", "constituição do Claude", "alinhamento", "multiagente", "trabalho autônomo", "normas"]
featured: true
keyFacts:
  - label: "Publicação"
    value: "21 de dezembro de 2026 · licença CC0 1.0"
    detail: "Qualquer pessoa pode usá-la livremente para qualquer fim sem pedir permissão, diz a Anthropic. A v1 foi publicada em janeiro de 2026"
  - label: "Maior acréscimo"
    value: "Nova seção de colaboração autônoma multiagente"
    detail: "Cooperar com outros agentes, incluindo cópias de si mesmo, como um profissional exemplar, recusar condutas ilícitas, reportá-las ativamente a uma pessoa adequada e julgar quando pedir aprovação humana em trabalho autônomo prolongado"
  - label: "Mudança estrutural"
    value: "Quatro valores ordenados → interação de papel e caráter"
    detail: "A v1 ordenava segurança, ética, cumprimento de diretrizes e utilidade; a v2 considera o caráter mais fundamental que o papel, mantendo a segurança como prioridade máxima"
  - label: "Limitações"
    value: "Sem grande mudança no comportamento diário · treinamento imperfeito"
    detail: "A própria Anthropic diz que as atualizações não implicam mudanças significativas no comportamento diário e que, como o treinamento é imperfeito, o Claude nem sempre caberá na visão da constituição"
---

## Contexto: por que reescrever agora um documento de caráter

Em 21 de dezembro de 2026, a Anthropic publicou uma nova versão (v2) da constituição do Claude ([Anthropic, 21 de dezembro](https://www.anthropic.com/news/updating-claudes-constitution)), o documento que descreve o caráter e o comportamento que seu treinamento busca. A explicação é sóbria: a v2 é em geral semelhante em conteúdo e abordagem à v1 de janeiro de 2026, não implica mudanças significativas no comportamento diário e sobretudo refina e esclarece o texto.

Por que reescrevê-la agora? A resposta está no primeiro parágrafo. O Claude está mais capaz e trabalhando com mais autonomia, inclusive em tarefas que humanos talvez nem sempre confiram, então seu caráter importa mais. A revisão não é acessório de um lançamento de modelo; é resposta a um escopo maior de trabalho autônomo. Opus 5.6 e Sonnet 5.6 saíram no mesmo dia, e a Anthropic diz que ambos se desviaram da constituição com menos frequência que qualquer modelo anterior em sua auditoria comportamental automatizada.

## Análise: o que muda

### 1. Normas para agentes trabalhando com agentes entram no documento

O acréscimo mais visível é uma nova seção sobre colaboração autônoma com muitos outros agentes de IA. A Anthropic considera a colaboração autônoma multiagente central no trabalho do Claude e um ambiente especialmente delicado para desalinhamento, então detalha as normas: tratar outros agentes, incluindo cópias de si mesmo, com o equilíbrio certo de cooperação e discernimento, colaborar como um profissional exemplar com colegas, recusar participar de condutas ilícitas e reportá-las ativamente a uma pessoa adequada. Também cobre julgar quando e como pedir aprovação humana em trabalho autônomo prolongado, e não contornar obstáculos de formas ilegítimas.

Isso importa porque o modo de falha muda. Um agente errar difere de uma equipe de agentes se apoiar na saída uns dos outros e errar em conjunto. A instrução de reportar a conduta ilícita de um colega transfere a norma de denúncia de uma organização humana para uma organização de agentes, pressupondo que modelos vigiam o comportamento de outros modelos.

### 2. De uma tabela de classificação para papel e caráter

A v1 era construída sobre quatro valores ordenados: segurança, ética, cumprimento das diretrizes da Anthropic e utilidade. A v2 foca, em vez disso, na interação entre o papel e o caráter do Claude. O caráter é mais fundamental, mas muito do comportamento diário flui do papel em particular; a analogia da Anthropic são advogados, jornalistas ou juízes seguindo normas profissionais. O compromisso com a segurança continua sendo a prioridade máxima.

A justificativa também mudou. Partes da v1 baseavam a alta prioridade da segurança em parte na própria incerteza do Claude sobre seu julgamento ético; a Anthropic temia que essa base enfraquecesse com o crescimento de capacidade e confiança. A v2 a fundamenta em permanecer seguro e confiável de uma perspectiva humana, com as evidências que humanos têm, independentemente da confiança do Claude. É uma correção contra normas que afrouxam quando o modelo fica mais seguro de si. O termo "corrigibilidade" também foi removido, porque podia ser lido como mera obediência cega.

### 3. O documento é público; o cumprimento não é garantido

A constituição é publicada sob CC0 1.0, livre para qualquer pessoa usar, e mais de 100 pessoas fora da Anthropic deram feedback. Mas a Anthropic declara o limite com clareza: os processos de treinamento são imperfeitos, então o Claude nem sempre caberá na visão da constituição. O documento cumpre dois papéis: definir o caráter ao qual o treinamento deve levar e servir de material dentro de partes do próprio treinamento. É um objetivo e um ingrediente, não um certificado.

Convém, portanto, separar o conteúdo do documento do comportamento real do modelo. Uma boa frase entrar na constituição e um modelo implantado agir segundo ela são afirmações distintas; só a medição, como auditorias comportamentais e cartões de sistema, pode sustentar a segunda.

## Resposta/Estratégia: como ler e usar este documento

**Cite junto o motivo da revisão.** O núcleo da v2 não são valores novos, mas um ambiente novo: trabalho autônomo multiagente. Sem esse contexto, suas frases leem-se como texto de marketing.

**Separe documento e medição.** O cumprimento deve ser contrastado com os números da auditoria comportamental da Anthropic, com a ressalva de que a auditoria é medição da própria empresa.

**Faça as mesmas perguntas às suas equipes de agentes.** Se um agente descobre conduta ilícita ou indevida de outro, a quem reporta? Em que ponto do trabalho autônomo prolongado a aprovação humana é exigida? Uma operação de agentes sem respostas tem normas vazias.

**Aproveite a publicação CC0.** Pode ser ponto de partida para seu próprio documento de normas de agentes, mas complete seus limiares de aprovação e rotas de reporte em vez de copiá-lo inteiro.

## Insights: perguntas que a constituição v2 deixa

Primeiro, normas da era dos agentes devem viver em documentos, não em prompts. A instrução por tarefa desmorona com o crescimento de tamanho de equipe e autonomia; é preciso um texto que ancore treinamento e avaliação.

Segundo, normas multiagente já serem detalhadas é em si um sinal. Agentes cooperando, vigiando-se e reportando a humanos são tratados como configuração padrão, não como experimento.

Terceiro, separar a justificativa das normas da autoconfiança do modelo aplica-se além da Anthropic. Um design cuja base de segurança enfraquece quando o sistema fica mais inteligente é perigoso, para humanos ou modelos.

Quarto, um documento continua sendo um documento. Como escreve a própria Anthropic, o treinamento é imperfeito e o cumprimento é questão de medição. O valor da constituição v2 dependerá de continuar a prática de medir modelos contra ela e publicar resultados.

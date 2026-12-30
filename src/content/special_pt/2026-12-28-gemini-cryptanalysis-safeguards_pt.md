---
title: "Não quebre a cifra: barreiras de criptoanálise no Gemini"
date: "2026-12-28"
author: "Equipe editorial do AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #17"
summary: "Em 27 de dezembro, o Google DeepMind disse que começou a implantar barreiras dedicadas de criptoanálise em seus modelos Gemini mais recentes, Carbon e Neon. O alvo são pedidos que quebram esquemas criptográficos amplamente usados, enfraquecem as suposições de dificuldade em que eles se apoiam ou reduzem as lacunas entre classes de complexidade de formas que afetam a criptografia. Portar código para criptografia pós-quântica, revisões de segurança, estudo com livros didáticos e gerar e verificar provas continuam permitidos. É o terceiro grande laboratório, depois da Anthropic (8 de dezembro) e da OpenAI (17 de dezembro), a traçar a mesma linha desde o aviso dos EUA de 2 de dezembro sobre a migração pós-quântica, e a lacuna entre a redação da política e as recusas reais é a questão em aberto."
sources:
  - name: "Google DeepMind - Dedicated cryptanalysis safeguards for Gemini"
    url: "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/"
  - name: "Anthropic - Usage Policy"
    url: "https://www.anthropic.com/legal/aup"
  - name: "OpenAI - Usage Policies"
    url: "https://openai.com/en-GB/policies/usage-policies/"
tags: ["Google DeepMind", "Gemini", "criptoanálise", "criptografia pós-quântica", "barreiras", "política"]
featured: true
keyFacts:
  - label: "Bloqueado"
    value: "Quebrar esquemas · enfraquecer suposições de dificuldade · reduzir lacunas de complexidade"
    detail: "Implantação primeiro no Carbon e no Neon; a expansão para outros modelos Gemini não é indicada"
  - label: "Ainda permitido"
    value: "Portabilidade pós-quântica · revisões de segurança · estudo com livros didáticos · verificação de provas"
    detail: "A verificação formal do protocolo Signal é dada como exemplo permitido"
  - label: "Política"
    value: "Será incluído na Generative AI Prohibited Use Policy, sem data indicada"
    detail: "Ao lado das restrições existentes sobre ciberataques e uso indevido CBRN"
  - label: "Limites"
    value: "Recusas falsas reconhecidas; nenhuma taxa de recusa ou via de recurso publicada"
    detail: "O DeepMind diz que barreiras de uso duplo podem recusar desnecessariamente e estão sendo refinadas"
---

## Contexto: por que a criptografia, por que agora

Em 27 de dezembro de 2026, o Google DeepMind publicou barreiras dedicadas de criptoanálise para o Gemini ([Google DeepMind, 27 de dezembro](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)). O ponto de partida é o próprio progresso da criptoanálise: o DeepMind escreve que alguns esquemas disseminados são menos seguros do que se supunha diante de um atacante usando IA ou um computador quântico, e que a criptoanálise assistida por IA está acelerando rapidamente o risco.

O momento não é acidental. Em 2 de dezembro, a NSA, a CISA e o Escritório do Diretor Nacional de Cibersegurança pediram a aceleração da migração para a criptografia pós-quântica, e o Google se juntou a outros sete laboratórios de IA e empresas de internet no compromisso de apoio. A publicação menciona discussões extensas com defensores e o engajamento com o governo dos EUA.

## Análise: o que é bloqueado, o que continua aberto

### 1. A zona bloqueada é mais ampla que ataques diretos

As barreiras estão sendo implantadas nos modelos Gemini mais recentes, atualmente Carbon e Neon. Três coisas são alvo: quebrar esquemas criptográficos amplamente usados, enfraquecer as suposições de dificuldade em que a criptografia se apoia e reduzir a lacuna entre classes de complexidade computacional de formas que impactam a criptografia.

O terceiro item é a chave. Não apenas a recuperação direta de chaves, mas também o trabalho teórico que poderia corroer a base matemática da criptografia implantada é classificado como risco de uso duplo. Neste nível de capacidade, a zona proibida se amplia de executar um ataque para produzir o conhecimento que o torna possível.

### 2. A lista do permitido é traçada pela direção

O que continua permitido é detalhado com a mesma concretude. Defensores podem portar código para criptografia pós-quântica, proteger software com bibliotecas criptográficas, conduzir revisões de segurança, reescrever sistemas para uma segurança mais forte e realizar operações defensivas. Na academia, continua o estudo educacional e com livros didáticos de algoritmos de criptografia e criptoanálise, assim como gerar e verificar provas matemáticas — o DeepMind cita sua verificação formal do protocolo Signal com o AlphaProof Code.

A fronteira é a direção, não o tema. O trabalho que fortalece a criptografia implantada passa; o que a enfraquece é bloqueado. Quem julga essa direção, e por quais critérios, não é publicado.

### 3. A lacuna entre o texto da política e a aplicação

O DeepMind diz que atualizará sua Generative AI Prohibited Use Policy para declarar explicitamente que usar seus modelos para reduzir a segurança da criptografia amplamente usada é proibido, ao lado das restrições sobre ciberataques e uso indevido químico, biológico, radiológico ou nuclear. Mas a publicação não dá data para a nova redação, nem diz se as barreiras se estenderão além do Carbon e do Neon.

A incerteza na aplicação também permanece. O DeepMind reconhece que barreiras de uso duplo podem produzir recusas desnecessárias e diz que as está refinando, mas não publica taxa de recusa nem via de recurso ou isenção para pesquisadores — apenas a expectativa de que um número limitado de pedidos muito específicos será afetado.

## Resposta/Estratégia: como ler e usar este anúncio

**Cite bloqueado e permitido juntos.** «O Gemini agora bloqueia a pesquisa em criptografia» é apenas meia verdade. Estudo com livros didáticos, verificação de provas e portabilidade pós-quântica estão explicitamente abertos.

**Indique o alcance dos modelos com precisão.** Os modelos nomeados no anúncio são Carbon e Neon. Escrever que todo o Gemini está coberto exagera a afirmação.

**Declare primeiro sua direção no seu próprio trabalho.** Para revisões de segurança ou trabalho de migração, nomear o propósito defensivo pode reduzir recusas falsas, embora os critérios reais de recusa não tenham sido publicados. Pesquisas que tocam suposições de dificuldade devem planejar possíveis recusas.

**Acompanhe a revisão real da política.** O anúncio combina uma promessa com uma implantação. Quando a redação sobre criptografia entrar de fato na política de uso proibido, e em que forma, é o próximo ponto de verificação.

## Perspectiva: até onde as barreiras agora alcançam

Primeiro, as restrições dos modelos de fronteira estão passando do conteúdo prejudicial para o conhecimento de uso duplo. Que a teoria abstrata da complexidade caia dentro da zona bloqueada sinaliza uma era em que a avaliação de capacidade define a fronteira do controle do conhecimento.

Segundo, importa que três laboratórios tracem a mesma linha em um mês. A indústria alinhando políticas após um aviso governamental mostra a transição criptográfica se tornando uma tarefa de governança, não apenas técnica.

Terceiro, uma lista concreta do permitido constrói confiança. Declarar o que pode continuar, não apenas o que é bloqueado, dá a pesquisadores e defensores uma base para planejar.

Quarto, a questão restante é a verificabilidade. Sem taxas de recusa, vias de isenção e alcance de modelos, a fronteira real só pode ser adivinhada pelo uso. Esses números são o que observar no próximo anúncio.

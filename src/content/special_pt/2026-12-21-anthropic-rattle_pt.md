---
title: "Quando a IA escreve o código, a confiança sai da leitura para a prova — o Rattle da Anthropic"
date: "2026-12-21"
author: "Equipe editorial do AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #14"
summary: "Em 17 de dezembro, a Anthropic lançou o Rattle, linguagem de tipos dependentes parecida com Rust, como prévia de pesquisa. As funções carregam contratos de pré e pós-condição como provas, e essas provas devem chegar até os bytes do executável. Há demonstrações como um zlib e um rastreador de raios verificados, mas a própria Anthropic diz que há buracos conhecidos, sem auditoria de segurança e sem manutenção. É uma resposta a como confiar em mais código escrito por IA do que qualquer pessoa consegue ler."
sources:
  - name: "Anthropic - Rattle (GitHub)"
    url: "https://github.com/anthropics/rattle"
tags: ["Anthropic", "Rattle", "Verificação formal", "Linguagens de programação", "Programação com IA", "AnTT"]
featured: true
keyFacts:
  - label: "Objetivo"
    value: "Verificação de ponta a ponta até os bytes do executável"
    detail: "Os contratos são escritos em AnTT e cada backend do compilador deve provar que preserva a semântica original. A linguagem de superfície ainda não tem semântica definida, então o frontend fica na base de confiança"
  - label: "Metas de velocidade"
    value: "Builds de depuração 10 vezes mais rápidos que Rust · incrementais abaixo de 100 ms"
    detail: "Um backend O3 verificado e auto-hospedado, competitivo com o LLVM O3, é a meta declarada; são objetivos de desenho, não medições independentes"
  - label: "Demonstrações"
    value: "zlib verificado cerca de 1,5 vez mais rápido · mais de 230 mil teoremas da Mathlib verificados"
    detail: "O número do zlib é contra a libdeflate num teste preliminar. O verificador AnTT traduziu e checou quase toda a Mathlib do Lean, além de uma prova da hipótese de Riemann generalizada com 1,4 GB de termos de prova, ainda sem revisão por pares"
  - label: "Limitações"
    value: "Prévia de pesquisa · sem auditoria de segurança · buracos conhecidos"
    detail: "Sem manutenção e sem aceitar contribuições; a Anthropic alerta contra uso em implantação ou para verificar código não confiável. As provas terminam num modelo de x86 e Linux, cuja correspondência com o hardware real é testada, não provada"
---

## Contexto: A confiança depois que o código supera a leitura

Em 17 de dezembro de 2026, a Anthropic publicou uma nova linguagem de programação, o Rattle, no GitHub ([Anthropic, 17 de dezembro](https://github.com/anthropics/rattle)). A premissa é explícita: quando os LLM escrevem a maior parte do código, a verificação formal vira tecnologia crítica para software correto e seguro. Revisar linha a linha o código escrito por IA desmorona diante do volume. A proposta do Rattle é mover a base da confiança da leitura para a prova checada por máquina.

O Rattle é uma linguagem de tipos dependentes parecida com Rust. Cada função carrega contratos `requires` e `ensures` escritos em AnTT, seu assistente de provas. Um acessador sem checagem de limites, por exemplo, só pode ser usado por quem provar que o índice está dentro do intervalo. Em vez de pular a checagem, deixa-se uma prova de que ela é desnecessária.

## Análise: O que muda

### 1. As provas não param no código-fonte; chegam aos bytes

A fraqueza clássica da verificação formal é a fronteira: provar coisas sobre o código-fonte deixa a fidelidade do compilador como um ato de confiança à parte. O Rattle define semântica formal completa sobre sua representação intermediária MIR, eleva os contratos a obrigações de prova sobre a MIR e exige que cada backend prove que preserva a semântica original. A meta de um backend O3 verificado e auto-hospedado, competitivo com o LLVM O3, pertence ao mesmo desenho, e o próprio compilador é inicializado a partir do AnTT.

A fronteira não sumiu. A linguagem de superfície ainda não tem semântica definida, então o frontend do código-fonte para a MIR continua confiável por fé, e as provas terminam num modelo de processadores x86 e Linux. A correspondência com o hardware real é testada, não provada. A Anthropic detalha essa base de confiança e seus buracos conhecidos num documento de modelo de ameaças.

### 2. O que as demonstrações mostram, e o que não mostram

As demonstrações impressionam. Um zlib verificado descomprimiu arquivos inteiros cerca de 1,5 vez mais rápido que a libdeflate, a biblioteca não verificada mais rápida no teste preliminar da Anthropic, com até o assembly AVX-512 inline provado. Há um rastreador de raios provado da física sobre números reais até o ponto flutuante, e um compilador verificado de uma pequena linguagem de expressões para executáveis x86. Do lado do AnTT, mais de 230 mil teoremas da Mathlib do Lean foram traduzidos e checados, além de uma prova da hipótese de Riemann generalizada com 1,4 GB de termos de prova, ainda sem revisão por pares.

A disciplina de leitura é separar metas de medições. Builds 10 vezes mais rápidos e menos de 100 ms da edição ao binário são objetivos de desenho, não resultados independentes. O 1,5x do zlib é um teste interno preliminar. O que as demonstrações estabelecem é que verificar não precisa significar lento; não estabelecem superioridade em cargas gerais.

### 3. Uma aposta de que modelos melhores facilitam as provas

A decisão de desenho mais interessante é sua direção. O Rattle foi construído para escalar a grandes bases de código e para que modelos mais capazes ajudem a mecanizar provas de implementações cada vez mais complexas. Duas habilidades de agente incluídas, que ensinam a linguagem a um modelo, estendem a mesma ideia. O Rattle não é alternativa a programar com IA; ele muda o critério de aceitação do código escrito por IA. O modelo gera; o verificador de provas decide o que entra.

Se esse padrão se impuser, as perguntas da revisão de código também mudam: de «você leu este código?» para «o contrato expressa bem o requisito e a prova realmente o garante?». Um contrato errado significa que a prova garante perfeitamente a coisa errada, então o julgamento humano se concentra em escrever contratos.

## Resposta/Estratégia: Como ler e citar este lançamento

**Cite o aviso de prévia de pesquisa como está.** A Anthropic diz que o Rattle não tem manutenção, não aceita contribuições e não passou por auditoria de segurança, e alerta contra uso em implantação ou para verificar código não confiável. A frase sobre buracos conhecidos, e possivelmente mais, pertence a qualquer resumo.

**Separe números-meta de números medidos.** Os 10x de velocidade e os 100 ms são metas, o 1,5x do zlib é teste preliminar, e os 230 mil teoremas da Mathlib checados são fato consumado. Listá-los com o mesmo peso exagera o caso.

**Nomeie a base de confiança.** O frontend, a inicialização via AnTT e a correspondência do modelo x86 com o hardware são onde a prova para; essa fronteira define o nível real de confiança.

**Trate como direção, não adoção.** Não há registro de pacotes, pressupõe um monorepositório Bazel e a adoção incremental dentro de um grafo de crates Rust existente é pergunta aberta. O julgamento prático espera um ecossistema existir.

## Ideias: A pergunta que o Rattle deixa

Primeiro, o gargalo de programar com IA se move da geração para a aceitação. Quando produzir código custa quase zero, domina o custo dos fundamentos para confiar nele. A prova tenta tornar esses fundamentos checáveis por máquina.

Segundo, conforme a verificação se amplia, documentar com honestidade a base de confiança importa mais. O Rattle pôr na frente seu modelo de ameaças e buracos conhecidos não é confissão de fraqueza; é a condição sob a qual a confiança baseada em provas se sustenta.

Terceiro, contratos continuam escritos por pessoas. Decidir o que deve ser garantido não se automatiza. Quanto mais implementação e prova vão para os modelos, mais expressar requisitos com precisão vira a habilidade central do desenvolvedor.

Quarto, o Rattle se lê melhor como experimento do que como produto. A pergunta aberta é como outras linguagens e ferramentas respondem ao que esta prévia sem manutenção colocou: quando o código supera o que qualquer pessoa consegue ler, em que confiamos em vez disso?

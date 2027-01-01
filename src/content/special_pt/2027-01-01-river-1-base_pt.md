---
title: "As condições para abrir 2.66 trilhões de parâmetros — River-1-Base e a sua regra de nomes"
date: "2027-01-01"
author: "Equipe editorial do AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #19"
summary: "A River AI publicou em 31 de dezembro os pesos do River-1-Base, um modelo fundacional MoE de 2.66T parâmetros. Ativa 52.8B parâmetros por token, com uma esparsidade de 50.4×, e um contexto nativo de 1,048,576 tokens. Mas é um checkpoint base puro, sem ajuste de instruções; os seus pesos BF16 abrangem 254 fragmentos e 5.32 TB, e a sua licença permite o uso comercial exigindo que os derivados distribuídos levem River no nome. A questão é menos a escala do que aquilo a que os pesos abertos estão ligados na prática."
sources:
  - name: "River AI - River-1-Base model card"
    url: "https://huggingface.co/riverai-org/River-1-Base"
tags: ["River AI", "River-1-Base", "pesos abertos", "MoE", "licença"]
featured: true
keyFacts:
  - label: "Escala"
    value: "2.66T no total, 52.8B ativos por token, esparsidade de 50.4×"
    detail: "62 camadas; top-16 de 1,536 especialistas roteados mais 2 especialistas partilhados por camada"
  - label: "Treino e contexto"
    value: "Treinado com 15.42T tokens, contexto nativo de 1,048,576 tokens"
    detail: "Apresentado como contexto nativo de 1M, não como um truque de extensão de posição"
  - label: "Forma"
    value: "Checkpoint base puro, sem ajuste de instruções"
    detail: "Não é um modelo de chat; precisa de prompts de conclusão em bruto com um token BOS explícito"
  - label: "Execução"
    value: "BF16, 254 fragmentos, 5.32 TB"
    detail: "As tabelas Engram de 437.1 GiB pertencem à DRAM do host; os ~1.71 TiB restantes pressupõem uma disposição de GPU EP16"
  - label: "Licença"
    value: "River Open Model License"
    detail: "Uso comercial, ajuste fino, destilação e redistribuição permitidos; os derivados distribuídos devem levar River no nome"
---

## Contexto: 2.66 trilhões de parâmetros abertos no fim do ano

Em 31 de dezembro de 2026, a River AI publicou os pesos do seu modelo fundacional River-1-Base ([ficha do modelo da River AI](https://huggingface.co/riverai-org/River-1-Base)). É um MoE de 2.66T parâmetros que ativa apenas 52.8B parâmetros por token, uma esparsidade de 50.4×. Cada uma das suas 62 camadas roteia através de 16 de 1,536 especialistas roteados mais 2 especialistas partilhados; o contexto é nativo de 1,048,576 tokens e o treino cobriu 15.42T tokens.

A premissa que a ficha declara logo no início importa: não é um modelo ajustado por instruções nem de chat, mas um checkpoint base pré-treinado. Espera prompts de conclusão em bruto com um token BOS explícito. É um ponto de partida para o pós-treino, não um parceiro de conversa.

## Análise: três condições dentro da palavra aberto

### 1. A escala é grande, e executá-lo é trabalho de centro de dados

Os pesos BF16 abrangem 254 fragmentos e 4,957.64 GiB (5.32 TB). Só as duas tabelas de memória condicional Engram das camadas 1 e 30 somam 437.1 GiB, concebidas para residir na DRAM da CPU do host e fluir por NVLink-C2C. Os pesos restantes empacotam-se em cerca de 1.71 TiB em NVFP4/MXFP8 através de uma disposição paralela de especialistas EP16, e a ficha avisa contra confiar na colocação ingénua device_map num único nó.

Qualquer pessoa pode descarregar os pesos; poucos podem executá-los. O valor dos pesos abertos aqui deslocou-se de executar na sua própria máquina para o direito de inspecionar, ajustar finamente e destilar.

### 2. As avaliações são do fabricante, e até a numérica é publicada

As avaliações da ficha carregam estes mesmos fragmentos BF16 e aplicam em tempo real um contrato seletivo de baixa precisão NVFP4/MXFP8, com as escolhas de precisão por camada detalhadas, de modo que as condições de reprodução são concretas. Os benchmarks em si continuam a ser resultados do harness do fabricante, ainda sem uma repetição independente. As comparações entre modelos base oscilam só com o formato do prompt e o tratamento do BOS, por isso as condições divulgadas merecem crédito antes das classificações.

### 3. A regra de nomes da licença está ligada ao modelo de negócio

A River Open Model License permite o uso comercial, a investigação, o ajuste fino, o RL, a destilação e a redistribuição para organizações de qualquer dimensão, exigindo apenas que os derivados distribuídos levem claramente River no nome. Não é uma licença padrão como a Apache 2.0, por isso o próprio texto LICENSE precisa de ser lido antes de um derivado entrar num produto. A regra de nomes vai além da atribuição: a marca do fornecedor do modelo base permanece dentro do ecossistema de derivados.

## Resposta/estratégia: o que verificar agora

**Não espere um modelo de chat.** Sem ajuste de instruções, julgue-o como ponto de partida para ajuste fino, destilação e investigação.

**Calcule primeiro o custo de execução.** Um download de 5.32 TB e uma disposição de GPU de classe EP16 são a premissa. Se o autoalojamento estiver fora de alcance, compare os termos dos caminhos alternativos, como a destilação ou o pós-treino por API.

**Leia o texto da licença.** Onde a regra de nomes traça a linha entre uso interno e distribuição é a questão central de adoção.

**Reproduza exatamente as condições de avaliação.** Uma comparação que ignora o contrato numérico e o tratamento do BOS nada diz sobre este modelo.

## Perspetiva: o centro dos pesos abertos está a deslocar-se

Primeiro, um lançamento de 2.66T é uma competição de condições tanto quanto de escala: a esparsidade de 50.4× e o offloading Engram colocam a resposta a como um modelo destes deve ser executado logo na ficha.

Segundo, publicar um modelo base é uma jogada de ecossistema, não de produto acabado. Quem o pós-treina, e em que termos, decide a qualidade daquilo que os utilizadores acabam por encontrar.

Terceiro, uma condição leve como uma regra de nomes é o que separa isto de uma licença padrão. Por mais amplas que sejam as permissões, uma condição pode chegar aos nomes de produtos e à estratégia de marca.

Quarto, quanto maior o lançamento de fim de ano, mais verificação pertence ao ano novo. Até surgirem repetições independentes e derivados, o veredicto preciso é um ponto de partida documentado com transparência.

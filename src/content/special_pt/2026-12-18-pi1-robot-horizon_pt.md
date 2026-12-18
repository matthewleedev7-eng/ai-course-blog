---
title: "O «horizonte de tarefa» do robô passou de 8 segundos para 7 minutos: como o π1 da Physical Intelligence mudou a régua"
date: "2026-12-18"
author: "Redação do AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #13"
summary: "A 16 de dezembro, a Physical Intelligence lançou o π1, um modelo fundacional para robôs. Medindo quanto tempo um especialista precisa para fazer a mesma tarefa com o mesmo robô, a duração em que o modelo ainda completa metade dos passos — o seu «horizonte físico de tarefa» — é de quase 7 minutos no π1, contra 39 segundos no π0.7 há oito meses e 8 segundos no π0.5. Treinar com ações desde o início é a mudança central, mas os números são da avaliação da própria empresa, e completar metade não é sucesso total."
sources:
  - name: "Physical Intelligence - π1: Expanding the Horizon of Physical Autonomy"
    url: "https://www.pi.website/blog/pi1"
tags: ["Physical Intelligence", "π1", "Robôs", "IA física", "Horizonte de tarefa", "Modelos fundacionais"]
featured: true
keyFacts:
  - label: "Horizonte físico de tarefa"
    value: "π1 quase 7 minutos · π0.7 39 segundos · π0.5 8 segundos"
    detail: "Estimado como a duração da tarefa, em tempo de teleoperação especializada, em que o modelo ainda atinge 50% de progresso. A empresa descreve-o como assumir cerca de 10 vezes mais trabalho humano do que o seu melhor modelo anterior"
  - label: "Avaliação"
    value: "Mais de 300 prompts sintéticos · cenários e objetos fora do treino"
    detail: "As tarefas foram divididas em quatro faixas de duração, de 8–30 segundos a 2,5–32 minutos, e a faixa mais longa era inteiramente de tarefas não vistas no treino, segundo a empresa"
  - label: "Arquitetura"
    value: "Pré-treino multimodal com ações desde o início"
    detail: "Uma Mixture of Transformers: um backbone de visão-linguagem de 8 mil milhões de parâmetros, um especialista gerador que produz ações e vídeo futuro, e um especialista de valor para aprendizagem por reforço"
  - label: "Limitações"
    value: "Avaliação da própria empresa · 50% de progresso não é sucesso total"
    detail: "Ainda sem replicação independente; os pesos não são publicados e o acesso é por uma beta API para parceiros. A própria empresa diz que restam desafios importantes antes de os robôs executarem pedidos arbitrários de utilizadores"
---

## Contexto: medir um modelo de robô por quanto trabalho se lhe pode entregar

A 16 de dezembro de 2026, a Physical Intelligence lançou o π1, um modelo fundacional para controlo de robôs. A primeira coisa a olhar neste anúncio não é o número de desempenho, mas a régua. A empresa pegou na ideia de horizonte temporal do trabalho da METR sobre agentes de software e propôs um «horizonte físico de tarefa» para robôs ([Physical Intelligence, 16 de dezembro](https://www.pi.website/blog/pi1)).

A definição: a duração de cada tarefa é o tempo que um especialista precisa para a realizar teleoperando o mesmo robô. Ajusta-se o progresso — a fração de passos concluídos — em função da duração, e toma-se como horizonte a duração em que o progresso ainda é de 50%. O π1 chega a quase 7 minutos; o π0.7, de há oito meses, a 39 segundos; o π0.5, a 8 segundos. Nas palavras da empresa, o π1 pode assumir tarefas que exigem cerca de 10 vezes mais trabalho humano do que o seu melhor modelo anterior.

A limitação deve ser dita primeiro. Cinquenta por cento de progresso significa concluir metade dos passos, não terminar a tarefa. A avaliação também é desenho próprio: mais de 300 prompts gerados sinteticamente, testados em cenários fora do treino com objetos recém-comprados, e a faixa mais longa (2,5–32 minutos) formada inteiramente por tarefas não vistas no treino. Ainda não há replicação independente.

## Análise: o que mudou de facto

### 1. As ações são treinadas desde o início, não acrescentadas depois

O π1 difere da série π0 no ponto de partida. A abordagem anterior adaptava um modelo de visão-linguagem existente ao controlo de robôs. O π1 é pré-treinado conjuntamente com linguagem, imagens, vídeo e ações de robô. A hipótese é que as ações do robô são uma fonte de conhecimento em si mesmas: mover-se pelo mundo ensina coisas que olhar não ensina.

A arquitetura tem três partes: um backbone de visão-linguagem de 8 mil milhões de parâmetros para compreensão e raciocínio, um especialista gerador que produz ações e fotogramas de vídeo futuro, e um especialista de valor para aprendizagem por reforço. Raciocina em dois níveis: o de tarefa, que divide o trabalho em submetas, e o de movimento, que converte uma submeta em movimentos da mão. Em 38 benchmarks públicos, o π1 tem média de 71,2, abaixo dos maiores modelos de fronteira, mas atinge 77,6 em planeamento de tarefas, perto dos 78,3 do líder. Com um backbone muito menor, uma leitura é que o treino com ações também elevou a compreensão, embora a tabela comparativa também seja da empresa.

### 2. Um horizonte mais longo muda a natureza da falha

Com um horizonte de 8 segundos, tudo é a taxa de sucesso de um só movimento, como agarrar e pousar. Com 7 minutos, as tarefas são outras: desempacotar as compras, cozinhar seguindo uma receita, arrumar a roupa; trabalhos que exigem sequenciar, lembrar resultados intermédios e recuperar de erros. A empresa diz ter testado tarefas até 30 minutos numa casa real nunca vista, e mostra trabalhos como fazer um chicote de cabos ou afinar um espresso, onde são precisas destreza e raciocínio ao mesmo tempo.

A comparação também diz muito. Nas mesmas tarefas e condições, o horizonte do GPT-6.2 Astra foi de 32 segundos e o do Fable 5.2, de 20 segundos, segundo a empresa. Os modelos gerais que entendem bem a linguagem continuam a falhar em tarefas longas quando os erros se acumulam em passos que exigem precisão. Dito ao contrário: o estrangulamento da capacidade robótica não é a inteligência geral, mas a experiência acumulada de lidar com um corpo.

### 3. A alegação de que funciona em robôs que nunca viu

Outro resultado notável é a generalização entre corpos (embodiments). O π1 não foi treinado explicitamente para generalizar para robôs novos, mas a empresa reporta desempenho elevado em oito tipos de robô não vistos em simulação e mais de 90% de progresso no mundo real com duas máquinas muito diferentes: um manipulador móvel Dexmate Vega-1P e um grande braço industrial FANUC CRX-30iA. Ligar o raciocínio melhorou ainda mais os resultados.

Se isto se confirmar, importa: retreinar um modelo para cada robô é caro. Mas a empresa também nota que o sucesso consistente em tarefas complexas continua difícil, os pesos não são publicados e o acesso é apenas por uma beta API para parceiros, sem preço nem âmbito no anúncio.

## Resposta/Estratégia: como ler e usar este anúncio

**Cite a definição junto ao número.** «Sete minutos» isolado lê-se como terminar um trabalho de sete minutos. Na realidade significa 50% estimados dos passos em tarefas que levam sete minutos a um especialista. Juntar a definição mantém o número honesto.

**Separe a autoavaliação da verificação independente.** A geração de tarefas, a pontuação do progresso e a escolha dos modelos de comparação estão nas mãos da empresa. Quando o método de verificação faz parte do resultado — como a alegação de que as tarefas da faixa mais longa são todas novas — é preciso dizê-lo.

**Não misture as demos com o horizonte.** Os vídeos domésticos de 30 minutos são tarefas adaptadas; o horizonte mede a capacidade geral. Misturá-los convida a concluir que já se pode delegar o trabalho doméstico. A própria empresa diz que restam desafios importantes antes de atender pedidos arbitrários.

**Verifique as condições de acesso.** O π1 não é de pesos abertos. Ao contrário dos checkpoints π0 anteriores, só se chega por candidatura à beta API, pelo que qualquer plano de o experimentar começa por confirmar âmbito e preço.

## Ideias: o que deixa passar de 8 segundos para 7 minutos

Primeiro, uma régua nova redesenha a concorrência. Acrescentar «quanto trabalho se lhe pode entregar» à avaliação de robôs desloca os objetivos de desenvolvimento da precisão de um só movimento para a capacidade sustentada: planeamento, memória e recuperação. Se esta métrica se impuser, como o horizonte temporal nos agentes de software, as comparações entre gerações serão muito mais claras.

Segundo, os dados de ação sobem de estatuto. O contraste — modelos treinados com texto e vídeo parados nos 20–30 segundos, um modelo com ações desde o início a chegar aos 7 minutos — apoia que os dados corporais são difíceis de substituir. As diferenças futuras podem abrir-se menos pelo tamanho do modelo do que por que dados de ação foram recolhidos e quantos.

Terceiro, metade continua a ser metade. Um horizonte de 7 minutos a 50% de progresso também significa que, nessa duração, em média fica metade dos passos por fazer. O limiar prático tem de incluir quem recupera, e como, quando falha.

Quarto, este anúncio lê-se melhor como pergunta do que como conclusão. Se o horizonte cresceu de 39 segundos para 7 minutos em oito meses, até onde vai a próxima geração? E quando alguém diferente da empresa que criou a régua medir com ela, obterá o mesmo número? Quando a segunda pergunta tiver resposta, o número tornar-se-á um facto.

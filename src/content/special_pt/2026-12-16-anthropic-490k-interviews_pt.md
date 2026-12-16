---
title: "Perguntaram a 490.074 pessoas: os países ricos querem uma IA mais segura e os pobres, uma IA mais barata"
date: "2026-12-16"
author: "Redação do AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #12"
summary: "Em 10 de dezembro, o Anthropic Institute publicou 'What half a million people want from AI', com a análise de 490.074 entrevistas de 180 países. Nos países de rendimento alto pediu-se sobretudo uma IA mais segura; nos de rendimento baixo, uma IA mais barata e acessível. As anedotas sobre a própria situação económica foram positivas em 76%, enquanto as relativas a pessoas próximas foram negativas em 82%. As pessoas inquiridas eram apenas utilizadoras do Claude, pelo que a amostra não representa o público em geral."
sources:
  - name: "Anthropic Institute - What half a million people want from AI"
    url: "https://institute.anthropic.com/your-thoughts-on-ai/analysis/"
  - name: "Anthropic Institute - About this study (methods and limitations)"
    url: "https://institute.anthropic.com/your-thoughts-on-ai/about/"
tags: ["Anthropic", "Claude", "AI Survey", "Societal Impact", "AI Access", "AI Safety", "Qualitative Study"]
featured: true
keyFacts:
  - label: "Escala do estudo"
    value: "490.074 entrevistas · 180 países · 187.098 publicadas"
    detail: "Recrutamento através de uma janela pop-up no Claude entre 29 de setembro e 7 de outubro de 2026; cada entrevista durou cerca de 15 minutos com nove perguntas. O tempo total de conversa ultrapassa 14 anos"
    basis: "vendor-reported"
  - label: "A divisão no que se pede"
    value: "Países de rendimento alto: IA mais segura · Países de rendimento baixo: acesso mais barato"
    detail: "O pedido de segurança cresce com o rendimento do país (r=0,886); a queixa de que a IA é demasiado cara cresce à medida que o rendimento desce (r=-0,894). Uma IA mais segura esteve entre os três principais pedidos nas 12 regiões"
    basis: "vendor-reported"
  - label: "Experiência própria face à dos outros"
    value: "Anedotas económicas próprias: 76% positivas · sobre outros: 82% negativas"
    detail: "Com base em 22.285 anedotas sobre a própria situação e 9.062 sobre pessoas próximas. Perguntado o que a IA não deveria tocar, o mais citado foi o emprego, a amizade e as artes"
    basis: "vendor-reported"
  - label: "Limitações"
    value: "Apenas utilizadores do Claude · não representativo · viés de autosseleção"
    detail: "Só foram entrevistadas pessoas do Claude e do Claude Code que se voluntariaram, pelo que não deve ser lido como opinião pública. As categorias e etiquetas foram atribuídas pelo Claude e podem conter erros"
    basis: "stated"
---

## Contexto: não um benchmark, mas perguntar diretamente às pessoas

Em 10 de dezembro de 2026, o Anthropic Institute publicou «What half a million people want from AI». Não é um teste de desempenho de modelos, mas um estudo qualitativo que perguntou às pessoas como querem que a IA transforme o mundo. A análise cobre 490.074 entrevistas de 180 países, e 187.098 delas — publicadas com o consentimento dos participantes após uma revisão — estão abertas para leitura e descarga ([Anthropic Institute, 10 de dezembro](https://institute.anthropic.com/your-thoughts-on-ai/analysis/)).

O método foi o seguinte: entre 29 de setembro e 7 de outubro de 2026, uma janela pop-up no Claude convidava à participação. Podiam participar utilizadores Free, Pro e Max do Claude.ai e do Claude Code com contas com pelo menos duas semanas. Cada entrevista foi conduzida pelo Anthropic Interviewer, uma ferramenta baseada no Claude, durou cerca de 15 minutos e cobriu nove perguntas, do último uso da IA ao que ela não deveria mudar. No conjunto, os participantes dedicaram o equivalente a mais de 14 anos de conversa.

A limitação deve ser dita desde o início: as pessoas inquiridas eram apenas utilizadoras do Claude. A própria Anthropic afirma que esta amostra não representa o público em geral e que quem acha a IA útil ou tem opiniões fortes pode ter participado mais ([métodos e limitações](https://institute.anthropic.com/your-thoughts-on-ai/about/)). Portanto, estes resultados não são «o que a humanidade pensa», mas «o que dizem 490 mil pessoas que já usam IA». Com essa premissa, os padrões de entrevistas abertas a esta escala merecem ser lidos.

## Análise: três divisões que importam mais do que os números

### 1. Segurança face a acesso: o rendimento divide o pedido

Perguntado o que se espera da Anthropic, as respostas repartiram-se sobretudo em dois campos: desenvolver a IA de forma mais segura ou torná-la mais barata e fácil de usar. A segurança liderou na América do Norte, Europa, Ásia Oriental e Oceânia; o acesso, em África, América Latina, Médio Oriente e Ásia Central, do Sul e do Sudeste. Quanto mais rico é um país, mais se pede uma IA mais segura (r=0,886); quanto mais pobre, mais se diz que a IA é demasiado cara (r=-0,894). Em países de rendimento baixo, algumas pessoas contaram ponderar a subscrição face à comida ou à renda.

A atitude perante o ritmo também se divide. Na Ásia Oriental, 2,3% queriam abrandar ou pausar o desenvolvimento e 8,0% queriam acelerá-lo. Na Oceânia, 6,8% pediam abrandamento; na América do Norte, 5,9%. Um programador da Coreia do Sul considerava inevitável o desemprego em massa e preferia atravessá-lo depressa para chegar a alguma forma de rendimento básico. Nada disto significa que a preocupação com a segurança não exista noutros lugares: uma IA mais segura esteve entre os três principais pedidos nas 12 regiões, e o receio de a IA ultrapassar o controlo humano foi a primeira ou segunda razão mais citada em todo o lado. O que muda com o rendimento é qual o problema que vem primeiro: conseguir usar a IA ou o que ela pode fazer depois de ser usada.

### 2. A mim ajudou, mas ao mundo faz mal

A assimetria mais marcada surge no impacto económico. De 22.285 anedotas sobre a própria situação económica, 76% descreviam uma ajuda da IA: criar um produto, fazer um trabalho que antes se pagava a outra pessoa, conseguir um emprego. De 9.062 anedotas sobre a situação de pessoas próximas, 82% descreviam um dano. A minha experiência é positiva; as histórias sobre os outros são negativas, e a diferença é grande.

Também se divide por ocupação. Quem partia de trabalhos manuais e de serviços descreveu com mais frequência mobilidade ascendente, usando a IA para entrar em software, escritórios ou trabalho remoto. Áreas que exigem ensino superior, como saúde, direito e educação, também tenderam para o positivo. As indústrias criativas declararam mais perda de empregos e clientes, e a engenharia de software ficou repartida quase a meio entre ganhos e perdas. A Anthropic oferece duas explicações possíveis para a diferença entre si próprio e os outros: a natureza da amostra e a tendência para recordar melhor as más notícias sobre os outros. Em qualquer caso, «a IA é boa/má para a economia» é uma frase demasiado pequena para este quadro.

### 3. O que não tocar e o que mudar

Perguntado o que a IA não deveria mudar, o mais citado foi o emprego, a amizade e as artes. Por regiões, o trabalho liderou em África, América Latina, Oceânia, Médio Oriente e grande parte da Ásia; a amizade e a vida social, na América do Norte e Europa Ocidental; as artes, na Ásia Oriental e Europa de Leste. Sem lhes ser perguntado diretamente, 215.038 pessoas mencionaram o receio de depender demasiado da IA: perder a capacidade de pensar por si ou perder as próprias palavras.

Do outro lado, educação, trabalho e governo encabeçaram a lista do que se quer que a IA transforme. A educação liderou em África, Ásia do Sul e América Latina; o governo, na Europa Ocidental; o trabalho, na América do Norte, Ásia Oriental e Oceânia. A Anthropic nota que a própria pergunta sugeria trabalho, escola, saúde e governo como exemplos, pelo que as diferenças regionais importam mais do que a classificação geral. A educação guarda a sua própria tensão: 74% dos relatos de estudantes sobre o seu próprio uso disseram que ajudou, enquanto apenas 14% dos relatos de professores sobre o uso dos seus estudantes foram positivos. A mesma sala de aula, imagens opostas conforme o lugar de onde se olha.

## Resposta/Estratégia: regras básicas para ler e usar estes resultados

**Nomear a amostra com precisão.** É um inquérito a utilizadores do Claude. Ao citá-lo, escreva «490 mil utilizadores do Claude disseram», não «as pessoas dizem». Assim que uma amostra não representativa é apresentada como opinião pública, a dimensão do número só aumenta o mal-entendido.

**Não seguir apenas um lado de segurança face a acesso.** Seguir apenas o debate de segurança nos países ricos esconde quem nem sequer consegue pagar a IA. Enfatizar apenas o acesso perde as preocupações com controlo e má utilização. Seja a criar produtos ou a ler políticas, mantenha ambos os pedidos juntos e lembre-se de que se dividem conforme o rendimento.

**Separar a experiência própria das notícias sobre os outros.** A diferença entre 76% de anedotas positivas sobre si próprio e 82% de negativas sobre os outros mostra quanto a experiência direta e as histórias em segunda mão diferem ao formar um juízo. Ao decidir uma adoção, registe os resultados reais no seu próprio trabalho separadamente do clima social geral.

**Decidir primeiro o que fica intacto.** O emprego, a amizade, as artes e a capacidade de pensar por si: as áreas que os inquiridos queriam proteger são um ponto de partida prático para regras pessoais de uso de IA. Escrever o que não delegar, antes do que delegar, é a pista mais útil deste estudo.

## Perspetiva: o que deixam 490.074 respostas

Primeiro, não há uma única opinião pública sobre a IA; há várias, divididas pelo rendimento e pela posição. Uma IA mais segura e uma IA mais barata não são opostos: são o problema que se vê primeiro conforme onde se está. Um produto global que tome a preocupação de uma região como padrão perderá o pedido da outra metade.

Segundo, as pessoas usam a IA e preocupam-se com ela ao mesmo tempo. A segurança estar entre os três primeiros pedidos em todo o lado e mais de 215 mil pessoas mencionarem a dependência sem lhes ser perguntado significa que adoção e ansiedade viajam juntas. O aumento do uso não dissolve a preocupação.

Terceiro, as 187.098 entrevistas públicas são em si mesmas a entrega. A Anthropic declara com clareza que o Claude fez a categorização e que pode haver erros, mas ao publicar as transcrições permite que outros as reanalisem com perguntas diferentes. Um estudo que publica conclusões e um que abre o seu material em bruto constroem confiança de maneiras diferentes.

Quarto, estes números devem ser lidos como uma pergunta, não como uma conclusão. Se é isto que querem 490 mil pessoas que passaram pela porta estreita de serem utilizadoras do Claude, o que querem quem não usa IA, ou não a consegue pagar? Leia com essa cadeira vazia em mente e o estudo fará o seu verdadeiro trabalho.

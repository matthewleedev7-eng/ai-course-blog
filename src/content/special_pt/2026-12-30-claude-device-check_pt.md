---
title: "A verificação não anunciada — o que deixou a checagem de dispositivo do app Claude"
date: "2026-12-30"
author: "Equipe editorial do AI Learning Log"
category: "Matt's Find"
edition: "Matt's Find #18"
summary: "Em 29 de dezembro, a Anthropic disse, em um documento de ajuda, que executou no Claude Desktop, de 15 a 27 de dezembro, uma verificação antifraude em menos de 10% das contas Free, Pro, Max e Ultra. O que foi coletado foram identificadores de dispositivo com hash e configurações de hardware, segurança, rede e região, e ela diz que não leu conversas, documentos nem entradas. A verificação terminou, os dados coletados estão sendo excluídos e o código inativo será removido por atualização do app. A questão não é tanto o alcance da coleta em si, mas que o código era mais amplo do que a verificação exigia e os usuários não tinham como saber que ele existia."
sources:
  - name: "Anthropic - Removing a fraud prevention test from Claude"
    url: "https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude"
tags: ["Anthropic", "Claude", "Umber Finch", "privacidade", "antifraude", "transparência"]
featured: true
keyFacts:
  - label: "Período e alvo da verificação"
    value: "2026-12-15~27, menos de 10% das contas de planos pessoais"
    detail: "Team, Enterprise, API e Claude Code no terminal foram excluídos. Usar uma conta pessoal em um dispositivo de trabalho poderia incluí-lo"
  - label: "Itens coletados"
    value: "Identificadores de dispositivo com hash · hardware · configurações de segurança · rede · configurações regionais"
    detail: "Ela disse que não leu conversas, documentos nem entradas, e que também não podia controlar o dispositivo"
  - label: "Estado atual"
    value: "Verificação encerrada, dados em exclusão, código removido por atualização"
    detail: "Canal stable 20.3155.2 ou superior. Código semelhante no iOS e no Android também foi desligado e será removido por atualização"
  - label: "Reconhecimento da Anthropic"
    value: "O código era mais amplo do que a verificação exigia"
    detail: "Ela mesma escreveu que era um código capaz de acessar dados que não foram coletados"
---

## Contexto: por que a prevenção de fraude virou uma checagem de dispositivo

Em 29 de dezembro de 2026, a Anthropic publicou o documento de ajuda «Removing a fraud prevention test from Claude», relatando toda a história da verificação antifraude executada no Claude Desktop ([Anthropic, 29 de dezembro](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)). O ponto de partida é a disparada do abuso de contas. Cresceu o movimento de criar contas falsas em massa e revendê-las a usuários bloqueados ou em regiões não suportadas, e a verificação para identificar as contas por trás disso foi executada de 15 a 27 de dezembro em menos de 10% das contas de planos pessoais (Free, Pro, Max e Ultra).

Foram os usuários que descobriram essa verificação primeiro. Um arquivo chamado Umber Finch dentro do app se tornou conhecido e virou polêmica, e o documento da Anthropic é o primeiro registro oficial que veio depois. O documento esclarece que a mera existência do arquivo não significa que a verificação foi executada. A explicação é que o app criava o arquivo ao pedir ao servidor permissão para executar.

## Análise: o que foi coletado e qual foi o problema

### 1. A lista de coleta é concreta

Os itens de coleta revelados pela Anthropic variavam por dispositivo, mas incluíam identificadores de dispositivo com hash (ID do dispositivo, número de série do hardware, chave pública do chip de segurança TPM), informações de hardware como processador, memória, placa gráfica e modelo de disco, versão do sistema operacional, criptografia de disco e estado do antivírus, método de conexão incluindo uso de VPN ou proxy, configurações regionais como fuso horário, idioma e país, se havia acesso remoto ou gerenciamento, e se havia ferramentas de falsificação de dispositivo. Diz-se que os identificadores eram submetidos a hash no dispositivo antes de serem transmitidos.

Em contrapartida, o que não foi lido também foi explicitado. Conversas, documentos e o que foi digitado não foram lidos, e também não era possível dar comandos ao dispositivo. Não foi executado em contas Team, Enterprise e API nem no Claude Code no terminal.

### 2. O problema é o «código amplo» e o silêncio, mais que a coleta

A frase mais pesada do documento é o reconhecimento escrito pela própria Anthropic. A intenção eram dados limitados, necessários para a prevenção de abuso, mas o código era mais amplo do que a verificação exigia e podia acessar até dados que não foram coletados. Ou seja, mesmo acreditando no alcance real da coleta, o alcance do código distribuído era maior que isso. Os usuários nem sequer podiam saber que esse código estava em seus dispositivos.

A definição do escopo também é um ponto a observar. O critério de exclusão era o plano, não o dispositivo. O documento responde que, se você usava uma conta pessoal em um computador de trabalho, esse dispositivo poderia ser alvo da verificação. É o ponto onde a política de gerenciamento do dispositivo da empresa e a verificação da conta pessoal se sobrepõem.

### 3. As medidas de encerramento são concretas, mas a verificação fica com a empresa

A verificação foi desligada para todos, os dados coletados estão sendo excluídos exceto quando há obrigação legal de retenção, e o código inativo será removido por atualização do app. No canal stable, a versão correspondente é a 20.3155.2 ou superior. Também havia código semelhante nos apps iOS e Android, igualmente desligado e com remoção prevista em atualização.

No entanto, se a exclusão foi concluída ou quais contas foram sancionadas como resultado da verificação não consta no documento. A promessa de tornar verificações semelhantes mais transparentes no futuro também não detalha a forma concreta de aviso prévio.

## Resposta/Estratégia: o que verificar agora

**Verifique a versão do app.** Se o Claude Desktop no canal stable estiver na 20.3155.2 ou superior, é a versão em que o código inativo foi removido. Se a organização gerencia as atualizações, é preciso solicitar a instalação ao departamento de TI.

**Pense separadamente conta pessoal e dispositivo de trabalho.** A fronteira dessa verificação era o plano. Se você tem o hábito de usar um plano pessoal em um dispositivo de trabalho, deve partir da premissa de que as informações desse dispositivo podem ser tratadas com base na conta pessoal.

**Leia distinguindo «não coletou» de «não podia acessar».** Como mostra este documento, são afirmações diferentes. Nos avisos futuros, perguntar até o alcance do código passa a ser o critério.

**Cuide das atualizações móveis.** O código semelhante no iOS e no Android foi desligado, mas a remoção é no momento da atualização. Se as atualizações automáticas estiverem desligadas, é preciso instalar manualmente.

## Perspectiva: a confiança se decide no aviso, não na funcionalidade

Primeiro, a prevenção de fraude é um propósito legítimo, mas a legitimidade não justifica o silêncio. Contas falsas em massa e revenda são um problema real, e sinais do dispositivo podem ser um meio de resposta. O problema não é o propósito, mas o procedimento: um código amplo distribuído sem que os usuários soubessem.

Segundo, o nome «teste» não reduz o dever de aviso. Menos de 10% e 13 dias são escala e período limitados, mas para os afetados é algo que aconteceu em seu próprio dispositivo. Quanto menor a escala, menor também teria sido o custo do aviso.

Terceiro, a concretude do documento posterior é material para recuperar a confiança. Registrar período, alvo, lista de coleta e até a versão de remoção merece avaliação. O que resta são promessas verificáveis: a conclusão da exclusão e a forma de aviso prévio futuro.

Quarto, um app de IA agora não é só o modelo, é software sobre o dispositivo. Tanto quanto a privacidade do conteúdo das conversas, o que o app pode ler no dispositivo está se tornando critério de escolha do produto.

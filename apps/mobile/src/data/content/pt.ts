import type { Content } from './types';

export const pt: Content = {
  "help": [
    {
      "id": "cup",
      "title": "O copo",
      "body": [
        "Escolha a cafeteira no Início e toque em Começar, ou vire o celular com a tela para baixo.",
        "O copo enche enquanto você fica longe. A contagem usa o relógio, então continua certa com a tela apagada.",
        "Pegar o celular encerra o copo. Parou cedo? Você leva o que encheu. Menos de 30 segundos não conta.",
        "Se o copo não iniciar ao virar, calibre o sensor em Ajustes."
      ]
    },
    {
      "id": "offline",
      "title": "Celular guardado também conta",
      "body": [
        "Com o acesso ao uso (no iPhone, o Tempo de Uso), o tempo com a tela bloqueada vira tempo offline sozinho. Não precisa abrir o app nem começar um copo.",
        "Olhar a hora ou uma notificação na tela de bloqueio não quebra a conta: só vale como uso o tempo desbloqueado.",
        "Só o seu sono mínimo fica de fora (6 h por padrão; ajuste em Ajustes, de 4 a 9 h). O tempo dos copos não conta duas vezes.",
        "Esse tempo aparece no Início, no registro do Bem-estar e no ranking da semana. Meta, sequência e equilíbrio continuam contando só os copos."
      ],
      "ios": ["No iPhone o tempo de tela é uma estimativa de 15 em 15 minutos, e não há contagem de desbloqueios."]
    },
    {
      "id": "coins",
      "title": "Moedas e loja",
      "body": [
        "No copo, cada minuto vira 1 moeda. Cafeteira, xícara e pacote de café podem aumentar o ganho.",
        "Pelo celular guardado: 1 moeda a cada 10 minutos depois do sono mínimo, sem teto por dia. O pagamento de um dia entra no dia seguinte.",
        "Missões, a prática do dia e os artigos também rendem. As moedas compram cafeteiras, xícaras e cafés na Guia.",
        "Check-in em dias seguidos e tempo offline dão desconto nas cafeteiras."
      ]
    },
    {
      "id": "notices",
      "title": "Avisos",
      "body": [
        "Em Ajustes você liga a frase da manhã, o lembrete do check-in e o resumo do dia às 20h.",
        "Curtidas e comentários chegam sem o nome de quem foi.",
        "Com o app fechado, o sistema decide quando atualizar, então um aviso pode atrasar."
      ],
      "android": ["Há também o alerta aos 100 desbloqueios e o copo fixo na barra, que mostra o nível enchendo."],
      "ios": ["No iPhone, esse atraso pode chegar a algumas horas. Abrir o app atualiza na hora."]
    },
    {
      "id": "community",
      "title": "Comunidade e ranking",
      "body": [
        "Escolha um apelido, procure amigos pelo apelido e aceite os pedidos.",
        "Posts, fotos, curtidas e comentários só aparecem para você e os seus amigos.",
        "O ranking soma o tempo offline desde segunda e é enviado sozinho. Entre amigos aparece sempre; no geral, só se você ligar.",
        "No ranking o sono descontado nunca é menor que 6 h. Você pode desligar a soma do tempo automático em Ajustes."
      ]
    },
    {
      "id": "wellbeing",
      "title": "Bem-estar",
      "body": [
        "Resumo traz as missões, a meta, o registro do tempo offline e o uso do celular.",
        "Equilíbrio vai de 0 a 100: metade é a meta diária, 30% são copos terminados e 20% a sequência.",
        "Um dia entra na sequência com pelo menos 10 minutos em copos.",
        "Em Padrões você vê horários fortes, o que interrompe os seus copos, humor e energia."
      ]
    },
    {
      "id": "pomodoro",
      "title": "Pomodoro",
      "body": [
        "No Início, troque para o modo Pomodoro: 25 minutos de foco e 5 de pausa, com uma pausa longa a cada 4 focos.",
        "Os tempos são ajustáveis em Ajustes."
      ]
    },
    {
      "id": "latte",
      "title": "Latte art",
      "body": [
        "Em Aprender você lê o passo a passo do leite, do despejo e de cada desenho.",
        "No simulador o dedo é o bico da jarra: parado, a poça cresce; andando rápido, o traço afina.",
        "Cada xícara aceita um despejo só. Termine com uma puxada rápida atravessando o desenho.",
        "O som pode ser desligado no próprio simulador."
      ]
    },
    {
      "id": "widgets",
      "title": "Widgets",
      "body": [
        "Há cinco widgets: frase do dia, copo em andamento, sequência e moedas, meta de hoje e missões."
      ],
      "android": ["Para adicionar, segure um espaço vazio da tela inicial e escolha Widgets."],
      "ios": ["Para adicionar, segure a tela inicial, toque em Editar e depois em Adicionar widget."]
    },
    {
      "id": "tips",
      "title": "Dicas",
      "body": [
        "Comece com um copo curto num horário fixo, como logo depois do almoço.",
        "Deixe o celular em outro cômodo: virar para baixo ajuda, longe ajuda mais.",
        "Pegou o celular antes da hora? Anote o motivo. Os padrões mostram o que mais puxa você.",
        "A primeira hora do dia sem tela vale ouro, e agora ela conta sozinha."
      ]
    },
    {
      "id": "privacy",
      "title": "Seus dados",
      "body": [
        "Tela, desbloqueios e horários ficam no aparelho. O app não sabe quais apps você usa.",
        "Para a comunidade vai só o total semanal de tempo offline e de copos.",
        "A política completa e a exclusão da conta ficam em Ajustes."
      ]
    }
  ],
  "creator": {
    "title": "Por que este app existe",
    "byline": "André Luis Teixeira, quem construiu o Flip & Brew",
    "motto": "Every second counts.",
    "blocks": [
      { "heading": "Quem faz", "text": "Sou André Luis, engenheiro de plataforma. Meu trabalho é construir a base que ninguém vê, para que o resto funcione sem atrito. Fora do trabalho, faço trekkings curtos e longos, de todos os tipos. Na trilha só existe o próximo passo, e eu nunca sei qual vai ser: é imprevisível. É isso que me traz conforto, sair da minha zona de conforto." },
      { "heading": "A frase no braço", "text": "Tenho essa frase tatuada. Não é cartaz de motivação. É uma conta simples: tempo é o único recurso que não volta. Hesitação, ruído e ilusão gastam o mesmo relógio que tudo o mais." },
      { "heading": "A virada", "text": "Um fim de ciclo me mostrou quanto tempo e energia eu vinha dando a algo sem futuro. Sou grato por isso. Foi o que tirou a venda e me devolveu o controle do meu próprio relógio." },
      { "heading": "O que este app é", "text": "O Flip & Brew não quer a sua atenção. Não tem truque para te prender. Os avisos nascem no próprio aparelho, sem som e sem vibração, e cada um desliga em Ajustes. Há um banner discreto no fim de algumas telas, que você remove para sempre com uma compra única. O app existe para o contrário: você larga o celular, o café se faz, e o tempo vai para o que importa fora da tela." }
    ],
    "closing": "Boa travessia.",
    "signature": "André Luis"
  },
  "latte": {
    "milk": {
      "title": "O leite: a base de tudo",
      "summary": "Sem microespuma bem feita, nenhum desenho aparece.",
      "steps": [
        "Use leite integral bem gelado e uma jarra limpa, só até a metade.",
        "Vaporize com a ponta logo abaixo da superfície por 2 a 3 segundos, só para entrar um pouco de ar (um chiado leve, sem barulho de bolhas).",
        "Afunde a ponta e deixe o leite girar em redemoinho até a jarra ficar quente na mão, perto de 60 °C.",
        "Bata a base da jarra na bancada para estourar bolhas e gire o leite até ficar brilhante, como tinta de parede."
      ],
      "tips": [
        "Leite fervido perde a doçura e não desenha. Pare quando a jarra ficar quente demais para segurar.",
        "Se ficar com bolhas grandes, descarte e comece de novo: não tem conserto."
      ]
    },
    "pour": {
      "title": "O despejo: altura e fluxo",
      "summary": "O mesmo leite faz desenhos diferentes só mudando como você derrama.",
      "steps": [
        "Incline a xícara cerca de 20 graus e comece com a jarra alta e o fluxo fino, no meio do café. O leite afunda e forma a base marrom.",
        "Quando a xícara estiver pela metade, endireite-a devagar e aproxime o bico da superfície.",
        "Aumente um pouco o fluxo: o leite passa a flutuar e o branco aparece.",
        "Termine com um risco reto e rápido, que puxa o desenho e dá a forma final."
      ],
      "tips": [
        "Perto demais no começo faz o branco aparecer antes da hora e estraga a base.",
        "No simulador, segurar o dedo parado faz a poça crescer; mover rápido afina o traço."
      ]
    },
    "heart": {
      "title": "Coração",
      "summary": "O primeiro desenho: uma poça redonda com a ponta puxada.",
      "steps": [
        "Segure o dedo no meio do copo, um pouco acima do centro, e deixe a poça crescer por uns 2 segundos.",
        "Quando ela estiver do tamanho de uma moeda grande, tire o dedo da poça para baixo, em linha reta e rápido.",
        "Vá até perto da borda do copo, passando pelo meio da poça."
      ],
      "tips": [
        "Poça muito pequena vira um pontinho; muito grande ocupa o copo todo.",
        "A puxada precisa ser reta e rápida. Se for devagar, o branco se espalha em vez de afinar."
      ]
    },
    "tulip": {
      "title": "Tulipa",
      "summary": "Várias camadas de leite empilhadas, unidas por um risco no meio.",
      "steps": [
        "Faça uma poça pequena e pare por um instante.",
        "Avance o dedo um pouco e faça outra poça sobre a anterior, e depois uma terceira, sempre no mesmo eixo.",
        "Termine com um risco reto passando por todas as camadas."
      ],
      "tips": [
        "Cada camada é menor que a anterior. A pausa entre elas é o que cria as pétalas.",
        "Se as camadas saírem tortas, volte o dedo ao eixo do meio antes de cada poça."
      ]
    },
    "rosetta": {
      "title": "Rosetta",
      "summary": "Folhas formadas por um balanço de lado a lado enquanto você recua.",
      "steps": [
        "Comece com uma poça pequena no fundo do copo.",
        "Balance o dedo para a direita e para a esquerda, em movimentos curtos e rápidos, e ao mesmo tempo recue devagar para o meio do copo.",
        "Faça de seis a dez balanços, mantendo a mesma largura.",
        "Termine com um risco reto e rápido, de volta pelo meio, para fechar as folhas."
      ],
      "tips": [
        "O balanço vem do pulso, não do braço. Movimento grande demais borra as folhas.",
        "Recue devagar: se andar rápido, as folhas ficam espaçadas e finas."
      ]
    }
  },
  "quotes": {
    "sq-13": {
      "text": "Sofremos mais na imaginação do que na realidade.",
      "author": "Sêneca",
      "source": "Cartas a Lucílio, 13",
      "context": "Sêneca escreve a Lucílio sobre o medo de coisas que ainda não aconteceram. A maior parte do sofrimento vem de cenas que a mente ensaia, não do que de fato chega. Ficar longe do celular tira o combustível mais fácil dessas cenas: a rolagem sem fim por más notícias.",
      "tryToday": [
        "Anote uma preocupação e escreva ao lado o que de fato aconteceu até agora.",
        "Fique dez minutos sem tela e perceba o que a cabeça ensaia."
      ]
    },
    "ma-520": {
      "text": "O que está no caminho se torna o caminho.",
      "author": "Marco Aurélio",
      "source": "Meditações, 5.20",
      "context": "O imperador treina ver o obstáculo como matéria-prima da ação. É a mesma ideia que Taleb chama de antifragilidade: o atrito não é um desvio, é o treino. Um copo interrompido também ensina algo sobre o que te puxou.",
      "tryToday": [
        "Escolha um obstáculo de hoje e pergunte o que ele pode treinar em você.",
        "Quando interromper um copo, registre o motivo sem se julgar."
      ]
    },
    "ep-5": {
      "text": "Não são as coisas que perturbam as pessoas, mas os julgamentos que fazem delas.",
      "author": "Epicteto",
      "source": "Manual, 5",
      "context": "Para Epicteto, o que nos abala é a interpretação que damos aos fatos. Uma notificação é só um aviso. A urgência vem do que contamos a nós mesmos sobre ela.",
      "tryToday": [
        "Ao sentir pressa por uma mensagem, pergunte: o que estou presumindo?",
        "Responda só depois de terminar o copo."
      ]
    },
    "ep-1": {
      "text": "Algumas coisas dependem de nós, outras não.",
      "author": "Epicteto",
      "source": "Manual, 1",
      "context": "A primeira linha do Manual separa o que controlamos (opiniões, desejos, ações) do que não controlamos (o corpo, a reputação, o que os outros fazem). Você controla deixar o celular de lado. Não controla o que chega nele.",
      "tryToday": [
        "Liste três coisas que te incomodam hoje e marque as que dependem de você.",
        "Desligue as notificações de um app que não pede resposta."
      ]
    },
    "sq-1": {
      "text": "Enquanto adiamos, a vida passa.",
      "author": "Sêneca",
      "source": "Cartas a Lucílio, 1",
      "context": "Na primeira carta, Sêneca pede a Lucílio que reivindique o próprio tempo. O que escapa sem ser notado é a maior perda. Cada copo que você termina é uma hora que você escolheu.",
      "tryToday": [
        "Escolha uma tarefa adiada e trabalhe nela por um copo inteiro.",
        "Olhe quanto tempo offline você juntou na semana."
      ]
    },
    "sq-brev": {
      "text": "Não temos pouco tempo. Desperdiçamos muito.",
      "author": "Sêneca",
      "source": "Sobre a brevidade da vida, 1",
      "context": "O ensaio abre contradizendo a queixa mais comum. A vida é longa o bastante para quem a usa bem. A atenção é a forma moderna desse tempo, e é a primeira coisa que as telas disputam.",
      "tryToday": [
        "Anote onde o seu tempo foi ontem. Sem corrigir, só ver.",
        "Reserve uma hora do dia que ninguém pode pedir."
      ]
    },
    "ma-847": {
      "text": "Se algo externo aflige você, não é a coisa que perturba, mas o seu julgamento sobre ela. E está em seu poder apagá-lo.",
      "author": "Marco Aurélio",
      "source": "Meditações, 8.47",
      "context": "Marco Aurélio devolve o poder à pessoa: se o incômodo vem do julgamento, o julgamento pode mudar. É um exercício diário, não um estado de calma permanente.",
      "tryToday": [
        "Reescreva um incômodo de hoje como um fato neutro, sem adjetivos.",
        "Respire fundo três vezes antes de abrir o celular."
      ]
    },
    "ep-8": {
      "text": "Não peça que os acontecimentos sejam como você quer. Queira que sejam como são, e você viverá bem.",
      "author": "Epicteto",
      "source": "Manual, 8",
      "context": "Aceitar não é desistir. É parar de gastar energia contra o que já aconteceu e dirigi-la ao que ainda dá para fazer. Quando o copo é interrompido, o próximo ainda pode ser feito.",
      "tryToday": [
        "Quando algo sair do plano, diga em voz alta: é assim. E o que posso fazer agora?"
      ]
    },
    "nt-vento": {
      "text": "O vento apaga a vela e alimenta o fogo.",
      "author": "Nassim Nicholas Taleb",
      "source": "Antifrágil",
      "context": "Taleb usa a imagem para separar o frágil, que se quebra com o choque, do antifrágil, que melhora com ele. Um hábito pode ser do segundo tipo: o dia ruim não o destrói, mostra onde reforçar.",
      "tryToday": [
        "Escolha um desconforto pequeno e voluntário: dez minutos sem celular.",
        "Depois de uma falha, anote o que ela ensinou antes de recomeçar."
      ]
    }
  },
  "articles": {
    "antifragil": {
      "title": "Antifrágil, em 3 minutos",
      "summary": "O que ganha com a desordem e por que isso vale para a sua rotina.",
      "oneLine": "Algumas coisas apenas resistem ao choque. Outras melhoram com ele. Seu hábito pode ser do segundo tipo.",
      "inApp": "Um dia ruim não apaga o seu progresso. A prateleira fica, a sequência só pausa, e a tela de Bem-estar mostra o que o dia ensinou.",
      "body": [
        "Nassim Taleb propõe três tipos de coisa. O frágil se quebra com o choque, como uma taça de vidro. O robusto aguenta e continua igual, como uma pedra. O antifrágil melhora, como os músculos depois do treino ou o sistema imunológico depois de um contato com o vírus.",
        "Para uma rotina de bem-estar, a pergunta é em qual dos três ela está. Um hábito que depende de nunca falhar é frágil: no primeiro tropeço, a pessoa abandona tudo. Um hábito antifrágil conta com a falha e usa o que ela mostra.",
        "No Flip & Brew isso aparece em decisões pequenas. Copo interrompido rende moedas proporcionais, em vez de zero. Dia perdido pausa a sequência, em vez de apagar a prateleira. E, ao parar um copo, você registra o que te tirou dali. Com o tempo, esses registros mostram onde reforçar."
      ],
      "tryToday": [
        "Escolha um desconforto pequeno e voluntário: dez minutos sem celular.",
        "Ao final, anote o que sentiu em uma frase.",
        "Repita amanhã, um pouco mais longo."
      ]
    },
    "controle": {
      "title": "O que está sob o seu controle",
      "summary": "A distinção que muda como você lida com notificações.",
      "oneLine": "Você controla se olha o celular. Não controla o que chega nele.",
      "inApp": "Ao interromper um copo, a tela de resultado pergunta o motivo. Perceber o padrão é o primeiro passo para tirar o gatilho do caminho.",
      "body": [
        "A primeira página do Manual de Epicteto separa o que depende de nós (nossos julgamentos, desejos e ações) do que não depende (o que os outros fazem, a opinião deles, o resultado final). A tese é simples: gaste energia só no primeiro grupo.",
        "Aplicado ao celular, a conta muda. Você não controla quando alguém vai mandar mensagem. Controla se as notificações estão ligadas, se o aparelho está no seu bolso ou em outro cômodo, e quando você responde.",
        "Isso tira um peso. Se a resposta pode esperar um copo, a urgência estava na sua cabeça. Se não pode, você a trata sem culpa. Nos dois casos, a decisão volta a ser sua."
      ],
      "tryToday": [
        "Liste três incômodos de hoje e marque quais dependem de você.",
        "Escolha um app e desligue as notificações dele."
      ]
    },
    "notificacoes": {
      "title": "Desligue o que não pede resposta",
      "summary": "Um ajuste de cinco minutos que corta dezenas de interrupções.",
      "oneLine": "Notificação que não precisa de você nos próximos minutos é só ruído.",
      "inApp": "Cada copo que você termina é uma janela sem interrupção. Menos notificações deixam essas janelas durarem mais.",
      "body": [
        "Abra os ajustes de notificação do seu celular e olhe a lista de apps. Para cada um, pergunte se aquilo precisa de você agora. Mensagens de pessoas, sim. Curtidas, promoções, destaques do dia e contadores quase nunca.",
        "Comece pelos que mais te interrompem. Desligue o som e o balão, deixe só o número na tela do app. Assim a informação existe quando você for procurar, mas não vem atrás de você.",
        "Depois de uma semana, reveja. O que você sentiu falta volta a ligar. O resto não faz falta, e é o que ocupava as suas horas."
      ],
      "tryToday": [
        "Desligue as notificações de três apps.",
        "Ative um modo de foco com horário fixo para o primeiro copo do dia."
      ]
    },
    "sono": {
      "title": "Uma hora de tela a menos antes de dormir",
      "summary": "O que pode mudar no sono e como começar sem sofrer.",
      "oneLine": "Deixar o celular longe da cama na última hora do dia ajuda o corpo a desacelerar.",
      "inApp": "Um copo de fim de noite conta como qualquer outro. O celular virado para baixo, longe do travesseiro, é o hábito.",
      "body": [
        "A luz forte e o conteúdo que prende a atenção podem adiar o sono. Não há um número mágico e o efeito varia de pessoa para pessoa, mas a regra prática é a mesma: a última hora do dia pede menos estímulo.",
        "Comece pequeno. Carregue o celular fora do quarto, ou ao menos fora do alcance da mão. Se você usa o aparelho como despertador, compre um relógio simples. Trocar o último hábito do dia (olhar a tela) por outro (ler, alongar, conversar) é o que sustenta a mudança.",
        "Se algo vier à cabeça na hora de dormir, anote num papel ao lado da cama. O objetivo é tirar o assunto da cabeça sem acender uma tela."
      ],
      "tryToday": [
        "Defina um horário fixo para colocar o celular para carregar longe da cama.",
        "Faça um copo de 30 minutos antes de deitar."
      ]
    },
    "via-negativa": {
      "title": "Subtrair antes de somar",
      "summary": "Tirar o que atrapalha costuma render mais que acrescentar algo novo.",
      "oneLine": "Antes de procurar um app novo que resolva, veja o que dá para remover.",
      "inApp": "O app tem poucas telas de propósito. A ideia é que o celular fique de lado, não que você passe mais tempo nele.",
      "body": [
        "Taleb chama de via negativa a ideia de melhorar por subtração. Cortar o que faz mal tende a ser mais confiável do que acrescentar o que talvez faça bem, porque o dano de um excesso é mais certo do que o benefício de uma novidade.",
        "Para o celular, isso quer dizer apagar antes de instalar. Um app de produtividade a mais é mais uma coisa que pede atenção. Remover da tela inicial o app que mais te puxa é um ajuste pequeno e que a pessoa costuma sentir no mesmo dia.",
        "Vale também para tarefas e compromissos. Pergunte o que você pode deixar de fazer, e não só o que precisa incluir."
      ],
      "tryToday": [
        "Tire da tela inicial o app que mais te puxa.",
        "Cancele um compromisso que você não escolheria de novo."
      ]
    },
    "desconforto": {
      "title": "Treinar o desconforto de propósito",
      "summary": "Pequenas abstenções voluntárias preparam a calma para quando o dia aperta.",
      "oneLine": "Passar por um desconforto escolhido tira o poder do medo dele.",
      "inApp": "Um copo é um treino curto de desconforto: o impulso de olhar a tela aparece, você o observa e ele passa.",
      "body": [
        "Na carta 18, Sêneca sugere reservar alguns dias para viver com pouco: comida simples, roupa modesta, sem luxos. A pergunta que ele faz é se aquilo é mesmo tão ruim quanto se temia. Quase sempre, não é.",
        "A abstenção voluntária funciona do mesmo jeito com a tela. O impulso de pegar o celular sobe, fica forte por alguns minutos e depois cede. Quem já passou por isso uma vez sabe que consegue passar de novo.",
        "O truque é escolher você mesmo o tamanho do desconforto. Quando ele vem de fora, é estresse. Quando você o escolhe e o conduz, é treino."
      ],
      "tryToday": [
        "Fique dez minutos sem tela, sentado, sem fazer mais nada.",
        "Perceba quando o impulso aparece e quando passa."
      ]
    },
    "atencao": {
      "title": "Atenção é o que você paga",
      "summary": "Para onde vai a sua atenção é a decisão mais importante do dia.",
      "oneLine": "Nada é de graça. Em apps gratuitos, o que se paga é o seu tempo.",
      "inApp": "As moedas contam o tempo que você recuperou. Gastá-las na loja é uma forma de ver esse tempo virar algo na prateleira.",
      "body": [
        "Muitos apps são gratuitos porque o produto é a sua atenção. Eles são desenhados para você voltar, e não para você terminar o que foi fazer. Saber disso ajuda a notar quando uma pausa virou meia hora.",
        "Não é preciso abandonar nada. Dá para decidir com antecedência o que merece o seu tempo: este app por vinte minutos, depois outra coisa. Combinar o fim antes de começar evita a espiral.",
        "Sêneca diria que o tempo é a única posse que de fato temos. Tratar a atenção como dinheiro, e observar para onde ela vai no fim do dia, é um bom começo."
      ],
      "tryToday": [
        "Antes de abrir um app, diga a si mesmo quanto tempo vai ficar.",
        "No fim do dia, anote onde a atenção foi."
      ]
    },
    "recaida": {
      "title": "Uma recaída não zera nada",
      "summary": "Como usar um dia ruim para fortalecer o hábito.",
      "oneLine": "Falhar faz parte. O que decide o hábito é o dia seguinte.",
      "inApp": "A tela Bem-estar compara o dia depois de uma falha com a sua média, para você ver se o tropeço te deixou mais forte.",
      "body": [
        "A maioria dos hábitos termina na primeira falha, não por falta de vontade, mas por uma regra interna do tipo tudo ou nada. Se a sequência é tudo, perdê-la parece apagar o esforço.",
        "Um desenho antifrágil separa as duas coisas. A sequência pode pausar, mas o que você acumulou (o tempo, a prateleira, o aprendizado) continua. E o dia ruim vira dado: o que aconteceu, a que horas, o que estava em volta.",
        "Depois de uma falha, a pergunta útil não é por que eu falhei, e sim o que eu faço diferente no próximo copo. Um ajuste pequeno, e recomeçar o quanto antes."
      ],
      "tryToday": [
        "Se hoje não deu, anote em uma frase o motivo.",
        "Marque um copo curto para amanhã, no horário mais fácil."
      ]
    },
    "manha": {
      "title": "A primeira hora sem celular",
      "summary": "Como começar o dia com a atenção ainda sua.",
      "oneLine": "O que você olha primeiro costuma ditar o humor do resto da manhã.",
      "inApp": "Comece o dia com um copo. A manhã tem a menor quantidade de interrupções que você mesmo produz.",
      "body": [
        "Abrir o celular antes de levantar entrega o início do dia para a agenda dos outros. Notícias, mensagens e comparações chegam antes de você decidir o que importa.",
        "Uma alternativa é deixar o aparelho fora do quarto e reservar a primeira meia hora para coisas suas: água, alongar, café, olhar pela janela. Nada de especial, só ter o começo do dia de volta.",
        "Se a ideia parecer grande, comece com dez minutos. Um copo de V60 já é uma manhã diferente."
      ],
      "tryToday": [
        "Prepare o primeiro copo do dia antes de olhar mensagens.",
        "Deixe o carregador fora do quarto esta noite."
      ]
    },
    // gen:articles:start
    "cafe-historia": {
      "title": "De Kaldi ao seu copo",
      "summary": "Uma lenda etíope, um século de mercados e como o café chegou ao Brasil.",
      "oneLine": "O café viaja há mais de quinhentos anos. Cada xícara é o último trecho de uma estrada longa.",
      "inApp": "Cada copo do app dura o tempo de uma extração de verdade. Esperar faz parte da história do café.",
      "body": [
        "Diz a lenda que um pastor etíope chamado Kaldi viu as cabras ficarem agitadas depois de comer os frutos de um arbusto. É uma história bonita e não há prova dela, mas o café é mesmo originário da Etiópia. No século XV já era bebido no Iêmen, em rodas de oração e de conversa que atravessavam a noite.",
        "Dali, o grão passou por Meca, Cairo e Istambul e chegou à Europa no século XVII, onde as primeiras casas de café viraram pontos de debate e de negócio. Os holandeses e os franceses levaram mudas para as colônias, e o café virou uma das mercadorias mais valiosas do mundo.",
        "No Brasil, as primeiras mudas chegaram ao Pará em 1727, trazidas por Francisco de Melo Palheta. A cultura subiu pelo Vale do Paraíba, depois pelo oeste paulista e por Minas Gerais. Desde o século XIX o Brasil é o maior produtor do mundo."
      ],
      "tryToday": [
        "Beba o próximo café sem tela, só prestando atenção.",
        "Pense em quantas mãos ele passou até chegar a você.",
        "Anote um sabor que você notou."
      ]
    },
    "cafe-graos": {
      "title": "Arábica e robusta",
      "summary": "As duas espécies que dominam o mercado e o que muda no sabor e na cafeína.",
      "oneLine": "Quase todo café vem de duas espécies. Saber a diferença ajuda a escolher o que está no pacote.",
      "inApp": "Em Perfil, você pode marcar o corpo e a acidez que prefere. Isso já aponta para um grão ou outro.",
      "body": [
        "A arábica responde por cerca de 60% do café do mundo. Cresce em altitude, pede clima mais ameno e rende uma bebida mais doce, aromática e com acidez agradável. A robusta (ou conilon) cresce bem em locais quentes e baixos, é mais resistente a pragas e tem corpo forte, amargor marcado e cerca do dobro da cafeína.",
        "Dentro de cada espécie há variedades, como bourbon, típica, catuaí e geisha, cada uma com o seu perfil de doçura e acidez. O processamento depois da colheita também pesa: o café natural, seco com a casca, tende a ser mais doce e frutado. O lavado, sem a polpa, é mais limpo e brilhante.",
        "Blends misturam grãos para buscar equilíbrio ou custo. Cafés de origem única (single origin) mostram o carácter de um lugar e de uma safra. Nenhum é melhor em si: depende do que você quer na xícara."
      ],
      "tryToday": [
        "Leia o rótulo do seu café: espécie, variedade e processo.",
        "Prove um café 100% arábica e um com robusta, lado a lado.",
        "Anote qual tem mais corpo e qual tem mais doçura."
      ]
    },
    "cafe-regioes": {
      "title": "Regiões de cultivo",
      "summary": "Altitude, clima e solo: por que um café do Cerrado não tem o gosto de um da Etiópia.",
      "oneLine": "O café carrega o lugar onde nasceu. Altitude, chuva e solo desenham o sabor antes de qualquer método.",
      "inApp": "Sua coleção de cafeteiras é uma viagem: cada uma realça um tipo de grão e de região.",
      "body": [
        "O café cresce no chamado cinturão do café, entre os trópicos de Câncer e de Capricórnio. Quanto mais alto o cultivo, mais lento o amadurecimento do fruto, e mais complexa e ácida tende a ser a bebida. Cafés de altitude costumam ser mais densos e brilhantes.",
        "Na Etiópia, berço do café, são comuns notas florais, de chá e de frutas cítricas. Na Colômbia, equilíbrio, caramelo e acidez suave. No Quênia, acidez intensa lembrando frutas vermelhas. Na América Central, como Costa Rica e Guatemala, corpo médio e doçura limpa. O Vietnã é grande produtor de robusta.",
        "O Brasil tem regiões bem distintas: o Cerrado Mineiro, o Sul de Minas e a Mogiana costumam dar cafés doces, com chocolate, amendoado e corpo médio a encorpado, ótimos para coado e espresso. Cada região tem também a sua colheita, entre maio e setembro."
      ],
      "tryToday": [
        "Veja de qual região é o café que você tem em casa.",
        "Procure o país e a altitude no rótulo.",
        "Compare com um café de outra região, se puder."
      ]
    },
    "cafe-torra": {
      "title": "Torra clara, média e escura",
      "summary": "O que a torra faz com o grão e como ela muda o que você sente na xícara.",
      "oneLine": "A torra não é um nível de qualidade. É uma escolha de sabor: mais origem na clara, mais tostado na escura.",
      "inApp": "Em Perfil, marque a torra que você prefere. Você pode mudar quando quiser.",
      "body": [
        "O grão verde quase não tem aroma. É o calor que desenvolve açúcares, ácidos e aromas. Na torra clara, o grão guarda mais da origem: acidez viva, notas florais e de frutas, corpo mais leve. Na média, há equilíbrio entre doçura, acidez e notas de caramelo e chocolate.",
        "Na torra escura, o açúcar caramelizou e começou a queimar. A acidez cai, o corpo parece maior e o amargor e as notas tostadas dominam. Torras muito escuras escondem as diferenças entre grãos, e por isso cafés especiais costumam ser mais claros.",
        "Depois da torra, o café libera gás por alguns dias. Esperar de alguns dias a duas semanas costuma deixar a bebida mais estável. Para o melhor sabor, use em até um mês, guardado em pote fechado, longe de luz, calor e umidade."
      ],
      "tryToday": [
        "Veja a data de torra do seu pacote.",
        "Prove o mesmo café em dois dias diferentes da semana.",
        "Anote se você prefere mais acidez ou mais amargor."
      ]
    },
    "cafe-moagem": {
      "title": "Moagem: o tamanho que manda",
      "summary": "Da extrafina da turca à grossa da prensa francesa, e por que moer na hora faz diferença.",
      "oneLine": "Quanto menor o pó, mais rápido a água extrai. A moagem certa é a que combina com o tempo do seu método.",
      "inApp": "Cada cafeteira do Guia tem o seu tempo. A moagem é o que faz esse tempo dar certo.",
      "body": [
        "A moagem controla a velocidade da extração. Pó fino tem muita superfície e entrega seus sabores depressa; pó grosso entrega devagar. Por isso, métodos rápidos pedem pó fino e métodos lentos pedem pó grosso.",
        "Uma referência: extrafina, quase pó de talco, para a cafeteira turca. Fina para o espresso e a moka. Média para coador de pano ou papel, como Melitta e V60, e para a AeroPress, que aceita de fina a média. Grossa, parecida com sal grosso, para a prensa francesa e o café frio.",
        "O café moído perde aroma rápido, em minutos. Um moedor de discos (de rebarbas) dá um pó mais uniforme que o de lâminas. Se o café sair azedo ou aguado, afine a moagem. Se sair amargo e seco, engrosse."
      ],
      "tryToday": [
        "Procure a moagem indicada para a sua cafeteira.",
        "Se tiver moedor, ajuste um pouco e prove a diferença.",
        "Anote o ajuste que deu o melhor resultado."
      ]
    },
    "cafe-proporcao": {
      "title": "Proporção, água e temperatura",
      "summary": "Quantos gramas de café para quantos mililitros de água, e a quente que ela deve estar.",
      "oneLine": "Um bom café começa com uma conta simples: cerca de 60 gramas de café para cada litro de água.",
      "inApp": "O tempo do copo é o mesmo que você espera na vida real. Use o tempo para preparar sem pressa.",
      "body": [
        "A proporção mais usada fica entre 1:15 e 1:17: um grama de café para 15 a 17 gramas de água. Em um coador de 300 ml, isso dá entre 18 e 20 gramas de café. Mais café e menos água dá uma bebida mais forte; o contrário, mais leve. Use uma balança: medir em colheres varia muito.",
        "A água ideal para a maioria dos métodos está entre 90 e 96 °C, ou seja, logo depois de ferver. Torras claras gostam da temperatura mais alta; escuras, de uma mais baixa, para não amargar. A água que sai da torneira com muito cloro ou calcário atrapalha: prefira água filtrada.",
        "O tempo de contato também conta: de 2 a 4 minutos em métodos de filtro, cerca de 4 na prensa francesa, 25 a 30 segundos no espresso. Escalde o filtro de papel antes, para tirar o gosto de papel e aquecer a jarra."
      ],
      "tryToday": [
        "Pese o café e a água no próximo preparo.",
        "Experimente 1:16 e depois 1:14.",
        "Anote qual proporção você preferiu."
      ]
    },
    "cafe-corpo": {
      "title": "Corpo, acidez e amargor",
      "summary": "O vocabulário para descrever o que você sente na boca e como ajustar o preparo.",
      "oneLine": "Corpo é o peso do café na boca. Acidez é brilho, não azedo. Amargor em excesso é sinal de extração demais.",
      "inApp": "Em Perfil, você marca corpo, acidez e sabores que gosta. Assim fica fácil lembrar do café que acertou.",
      "body": [
        "Corpo é a sensação de peso e textura. Um café leve parece chá; um encorpado parece cremoso, quase xaroposo. Os óleos do café passam para a xícara em métodos com filtro de metal ou de pano, como a prensa, a turca e o coador de pano. O filtro de papel retém esses óleos, e por isso a bebida sai mais limpa e leve.",
        "Acidez, no café, é frescor, como o de uma fruta cítrica ou de uma maçã. É algo bom. Já o azedo desagradável aparece quando o café foi subextraído: pouca água, pouco tempo ou pó muito grosso. O amargor excessivo e o gosto seco indicam o contrário, superextração.",
        "Um bom equilíbrio mistura doçura, acidez e amargor suave. Se está azedo, afine a moagem, aumente a temperatura ou o tempo. Se está amargo, engrosse a moagem, abaixe a temperatura ou o tempo. Mude uma coisa de cada vez."
      ],
      "tryToday": [
        "Prove um café e descreva o corpo em uma palavra.",
        "Depois descreva a acidez: brilhante, suave ou ausente.",
        "Se estiver azedo ou amargo, ajuste só uma variável."
      ]
    },
    "cafe-metodos": {
      "title": "Cada método, um caráter",
      "summary": "Do coador de pano ao sifão: o que cada cafeteira entrega na xícara.",
      "oneLine": "O mesmo grão muda de caráter conforme o método. Escolher a cafeteira é escolher o café que você quer hoje.",
      "inApp": "O Guia tem nove cafeteiras. Elas não mudam o ganho de moedas, só o tempo e o clima do copo.",
      "body": [
        "Os métodos de coado (V60, Melitta, Chemex e coador de pano) fazem a água passar pelo pó por gravidade. O papel dá uma xícara limpa e brilhante; o pano, mais corpo e doçura, como o café da casa da avó. A Chemex usa um papel mais grosso e dá a bebida mais limpa de todas.",
        "A prensa francesa deixa pó e água em contato e depois separa com um êmbolo: corpo cheio, sedoso. A AeroPress mistura imersão e pressão, rápida e versátil. A moka usa o vapor da água fervendo para subir o café: forte, intenso, parecido com espresso. A turca ferve o pó muito fino com a água: denso, espesso, servido sem coar.",
        "O sifão é o mais espetacular: o vapor sobe a água para a câmara de cima, mistura com o pó e, ao esfriar, o café desce filtrado. Dá uma xícara limpa, aromática e um bom show."
      ],
      "tryToday": [
        "Escolha a cafeteira que combina com o seu humor.",
        "Prepare o mesmo grão em dois métodos, se tiver.",
        "Anote qual deixou o café mais do seu jeito."
      ]
    },
    "cafe-dicas": {
      "title": "Dicas para um café melhor",
      "summary": "Pequenos hábitos que melhoram a xícara sem comprar nada.",
      "oneLine": "Um café bom vem de grão fresco, água boa, medida certa e equipamento limpo. O resto é prática.",
      "inApp": "O copo do app lembra que preparar café é um ritual. Deixe o celular de lado enquanto a xícara enche.",
      "body": [
        "Compre em pequena quantidade, de torra recente, e moa na hora. Guarde o café em pote opaco e fechado, longe do fogão e da luz. Geladeira e freezer podem trazer umidade e cheiros, então evite. Use balança e anote: o que não é medido não se repete.",
        "Limpe os equipamentos. Óleos velhos ficam rançosos e estragam o café, em especial na prensa, na moka e no moedor. Enxágue tudo logo depois do uso e lave com sabão neutro de tempos em tempos.",
        "Prove com atenção. Cheire o pó antes e depois da água. Beba um gole quente e outro morno, porque o sabor muda com a temperatura. Se não gostar, não culpe o café: ajuste moagem, proporção e tempo, uma coisa de cada vez."
      ],
      "tryToday": [
        "Troque o café velho por um mais fresco.",
        "Lave o equipamento que você mais usa.",
        "Faça um gole de atenção total, sem tela."
      ]
    },
    "cafe-etiopia": {
      "title": "Etiópia, o berço do café",
      "summary": "Onde a arábica nasceu, por que há tantas variedades e o que é a cerimônia do café.",
      "oneLine": "Na Etiópia o café não é só uma bebida. É uma pausa de convivência que pode durar uma hora.",
      "inApp": "Quando o seu copo enche, lembre: em muitas casas etíopes o café também é feito sem pressa.",
      "body": [
        "A arábica é originária das florestas do sudoeste da Etiópia, e ali ainda crescem milhares de variedades silvestres e locais. Esse tesouro genético é o motivo de os cafés etíopes serem tão diferentes entre si: florais, de chá, de frutas cítricas e de frutas vermelhas.",
        "Regiões como Yirgacheffe, Sidamo, Guji e Harrar são conhecidas pelos seus perfis. Os cafés lavados costumam ser mais claros e delicados; os naturais, secos com a casca, mais doces e frutados.",
        "A cerimônia do café é um ritual de convivência. Os grãos são torrados na hora, moídos e fervidos em uma jarra de barro, a jebena, e servidos em três rodadas. Recusar a primeira xícara é mal-visto: a bebida é um convite para ficar."
      ],
      "tryToday": [
        "Prepare um café sem celular, com a calma de uma cerimônia.",
        "Sirva a alguém, se puder, e converse enquanto bebe.",
        "Procure um café etíope e anote as notas que encontrou."
      ]
    },
    "cafe-iemen": {
      "title": "Iêmen e o porto de Moca",
      "summary": "O país que transformou o grão em bebida e deu nome a um sabor.",
      "oneLine": "Foi no Iêmen que o café saiu da planta e entrou na rotina de um povo.",
      "inApp": "Cada cafeteira da sua prateleira descende, de algum modo, das panelas e jarras que começaram aqui.",
      "body": [
        "Do século XV em diante, o Iêmen cultivou café em terraços de montanha e passou a torrar e ferver os grãos. Sufis o usavam para ficar acordados nas orações noturnas, e a bebida logo ganhou as casas e as praças.",
        "O porto de Moca (Mokha), no Mar Vermelho, exportava quase todo o café do mundo. O nome ficou: moca virou sinônimo de café e, mais tarde, de misturas com chocolate. Cafés iemenitas atuais ainda são cultivados em pequenas propriedades de altitude, com notas de frutas secas, especiarias e vinho.",
        "O Iêmen guardava os grãos e proibia levar mudas. Foi só no século XVII que as primeiras plantas conseguiram sair do país e se espalhar pelo mundo, dando origem às plantações da Índia, da Indonésia e das Américas."
      ],
      "tryToday": [
        "Preste atenção no aroma do café antes do primeiro gole.",
        "Experimente uma bebida com um toque de especiaria, como a canela.",
        "Anote a diferença entre aroma e sabor."
      ]
    },
    "cafe-casas": {
      "title": "As casas de café e a conversa",
      "summary": "Como cafeterias antigas viraram escolas, redações e bolsas de valores.",
      "oneLine": "Antes dos aplicativos, existia um lugar para conversar, discordar e aprender: a casa de café.",
      "inApp": "Você pode transformar o seu copo de 45 minutos em uma pequena casa de café: sem tela, só com pensamento e conversa.",
      "body": [
        "As primeiras casas de café surgiram em Constantinopla no século XVI e logo se espalharam pelo mundo islâmico. Eram lugares de música, jogos e conversa, e os governantes vez ou outra tentavam fechá-las por medo dos debates que nasciam ali.",
        "Na Europa, a moda chegou no século XVII. Na Inglaterra, ficaram conhecidas como 'universidades de um centavo': com uma moeda, a pessoa tomava um café e ouvia cientistas, comerciantes e poetas. A Lloyd's, famosa seguradora de Londres, começou numa dessas casas.",
        "O modelo se repetiu em Paris, Viena, Veneza e depois nas Américas. A ideia continua atual: um lugar sem pressa, onde a bebida é a desculpa para estar com gente e com as próprias ideias."
      ],
      "tryToday": [
        "Convide alguém para um café sem celulares na mesa.",
        "Faça uma pergunta que você nunca fez a essa pessoa.",
        "Anote uma ideia que surgiu da conversa."
      ]
    },
    "cafe-brasil-ciclo": {
      "title": "O ciclo do café no Brasil",
      "summary": "Da mão de obra escravizada à geada que mudou o mapa: uma história que não é só doce.",
      "oneLine": "O café construiu parte do Brasil e custou caro a muita gente. Conhecer isso é beber com mais consciência.",
      "inApp": "Cada moeda ganha no app vem de tempo, não de exploração. Vale lembrar o contraste ao olhar para a história.",
      "body": [
        "No século XIX, o café subiu pelo Vale do Paraíba e se tornou o principal produto de exportação do país. Essa riqueza se apoiou no trabalho de pessoas escravizadas, até a abolição em 1888. Depois, imigrantes europeus e asiáticos, muitas vezes em condições duras, passaram a trabalhar nas fazendas.",
        "A cultura avançou para o oeste paulista, o norte do Paraná e Minas Gerais. Em 1975, uma geada intensa, a 'geada negra', destruiu cafezais no Paraná e acelerou a migração para regiões mais quentes, como o Cerrado Mineiro, onde hoje a mecanização é comum.",
        "Hoje, o Brasil produz cafés comuns em grande escala e também cafés especiais premiados. A discussão atual passa por condições de trabalho, rastreabilidade e sustentabilidade, e o consumidor pode participar escolhendo com mais informação."
      ],
      "tryToday": [
        "Procure no rótulo a fazenda ou a região do seu café.",
        "Pesquise se ela tem algum selo de origem ou de boas práticas.",
        "Converse com alguém sobre a história do café na sua família ou cidade."
      ]
    },
    "cafe-colombia": {
      "title": "Colômbia: montanha, família e lavado",
      "summary": "Por que o café colombiano é associado a equilíbrio e a pequenos produtores.",
      "oneLine": "Quase tudo na Colômbia acontece em montanha, em pequena escala e à mão.",
      "inApp": "Quando o seu copo encher, pense em quantas mãos cuidam de cada grão até chegar a você.",
      "body": [
        "A Colômbia é conhecida por um café equilibrado: acidez média, doçura de caramelo e frutas, corpo médio. A maior parte vem de pequenas propriedades familiares em encostas de montanha, onde a colheita é feita grão por grão, à mão.",
        "A região do Eixo Cafeeiro, formada por Caldas, Risaralda e Quindío, é reconhecida pela UNESCO como paisagem cultural. O processo mais comum é o lavado: o fruto é despolpado e fermentado em água, resultando em xícaras limpas e brilhantes.",
        "A Federação Nacional de Cafeicultores, criada em 1927, organiza compra, pesquisa e marketing dos pequenos produtores. A colheita acontece em dois momentos do ano, o que mantém o café fresco o ano todo."
      ],
      "tryToday": [
        "Prove um café colombiano e descreva o corpo em uma palavra.",
        "Anote as notas de doçura que você sentiu.",
        "Compare com um café brasileiro, se tiver."
      ]
    },
    "cafe-quenia": {
      "title": "Quênia: acidez de frutas vermelhas",
      "summary": "Variedades próprias, lavagem dupla e leilão: o que torna o café queniano inconfundível.",
      "oneLine": "O café do Quênia é famoso por uma acidez intensa e frutada, quase de groselha preta.",
      "inApp": "No Bem-estar, você pode comparar dias intensos e dias calmos. Um café queniano é um dia intenso na xícara.",
      "body": [
        "O Quênia produz arábica em solo vulcânico e em altitude, com variedades desenvolvidas localmente, como a SL28 e a SL34. Elas dão uma xícara vibrante, com acidez marcante e notas de frutas vermelhas, tomate maduro e groselha.",
        "O processamento costuma ser lavado com dupla fermentação e secagem em camas elevadas. Isso ajuda a limpar a bebida e a realçar as notas ácidas e doces.",
        "Boa parte do café é vendida em leilões em Nairóbi, o que valoriza os lotes de maior qualidade. Se você nunca provou, prepare com água um pouco mais quente e com um filtro de papel, para destacar o brilho."
      ],
      "tryToday": [
        "Prove um café queniano em um método de papel.",
        "Descreva a acidez como se fosse uma fruta.",
        "Anote se você gostou da intensidade."
      ]
    },
    "cafe-centroamerica": {
      "title": "América Central: vulcões e doçura limpa",
      "summary": "Guatemala, Costa Rica, Honduras e El Salvador em um mapa de sabores.",
      "oneLine": "Solo vulcânico, altitude e cuidado no processo dão cafés doces e limpos.",
      "inApp": "A sua coleção de xícaras tem uma Montanha. A América Central tem vulcões: tudo começa na altitude.",
      "body": [
        "Guatemala tem regiões como Antigua e Huehuetenango, de solo vulcânico e altitude alta, com cafés de corpo médio a encorpado, chocolate e especiarias. A Costa Rica é famosa pelos micro-engenhos e pelo método 'honey', que preserva parte da mucilagem na secagem.",
        "Honduras e Nicarágua têm perfis doces e frutados em crescimento. El Salvador é conhecido pela variedade pacamara, de grãos grandes e acidez elegante.",
        "De modo geral, a região favorece cafés lavados, limpos e com acidez média, bons para coados de papel. É um ótimo ponto de partida para quem quer explorar origens."
      ],
      "tryToday": [
        "Prove um café guatemalteco e um costarriquenho em sequência.",
        "Note qual tem mais doçura.",
        "Anote o corpo de cada um."
      ]
    },
    "cafe-vietna": {
      "title": "Vietnã: a potência da robusta",
      "summary": "O segundo maior produtor do mundo, o filtro phin e o café com leite condensado.",
      "oneLine": "No Vietnã, café é forte, doce e lento: pingando no copo, gota a gota.",
      "inApp": "O copo do app também é lento. Ver o café encher é parte do prazer, em Hanói ou na sua mesa.",
      "body": [
        "O Vietnã é o segundo maior produtor de café do mundo e o primeiro em robusta, cultivada nos planaltos centrais. O café vietnamita é forte, de corpo pesado e amargor marcado, com cerca do dobro da cafeína da arábica.",
        "O jeito clássico de beber é com o filtro phin, um pequeno filtro de metal que repousa sobre o copo. A água quente cai devagar e o café goteja por alguns minutos, em geral sobre leite condensado: o cà phê sữa đá, servido com gelo.",
        "Outra criação famosa é o café de ovo, de Hanói: gema batida com açúcar e leite condensado, coberta sobre o café. É denso, doce e quase uma sobremesa."
      ],
      "tryToday": [
        "Prepare um café em filtro lento e observe as gotas.",
        "Prove uma pequena quantidade de robusta e anote a diferença.",
        "Se gostar de doce, experimente com um pouco de leite condensado."
      ]
    },
    "cafe-indonesia": {
      "title": "Indonésia: corpo, terra e especiarias",
      "summary": "Sumatra, Java e Sulawesi, e o processo de 'giling basah' que muda o grão.",
      "oneLine": "Os cafés indonésios têm corpo pesado, notas de terra, ervas e especiarias.",
      "inApp": "Se você gosta de corpo, marque 'Encorpado' no seu Perfil: é onde os cafés indonésios brilham.",
      "body": [
        "A Indonésia tem ilhas com cafés bem diferentes. Sumatra é conhecida por corpo pesado, baixa acidez e notas de terra, ervas e tabaco. Java tem uma tradição antiga e cafés mais suaves. Sulawesi (Toraja) costuma ser mais doce e complexa.",
        "Parte do café de Sumatra usa o método 'giling basah' (descasque úmido): o pergaminho é removido com o grão ainda úmido, e a secagem termina sem ele. Isso dá a esse café uma cor azul-esverdeada e aquele caráter terroso.",
        "Por serem pesados e de baixa acidez, cafés indonésios funcionam muito bem na prensa francesa e em preparos com leite. Evite a fama do 'kopi luwak': o café coletado de animais em cativeiro envolve maus-tratos e não é sinônimo de qualidade."
      ],
      "tryToday": [
        "Prepare um café indonésio na prensa francesa.",
        "Descreva o corpo e o aroma de terra.",
        "Anote se prefere esse perfil ao de um café ácido."
      ]
    },
    "cafe-processos": {
      "title": "Natural, lavado e honey",
      "summary": "Os três processos mais conhecidos depois da colheita e o que cada um muda na xícara.",
      "oneLine": "O que acontece com o fruto depois da colheita muda o sabor tanto quanto a origem.",
      "inApp": "No Perfil, anote os sabores que você prefere. Muitos deles vêm do processo, não só do grão.",
      "body": [
        "O fruto do café é uma cereja com polpa, mucilagem e o grão dentro. No processo natural, a cereja inteira seca ao sol: o açúcar da polpa migra para o grão, e a xícara fica doce, frutada e de corpo maior. No lavado, a polpa é removida e a mucilagem é fermentada e lavada: o resultado é mais limpo, brilhante e ácido.",
        "O honey fica no meio do caminho. A polpa é retirada, mas parte da mucilagem (o 'mel') continua no grão durante a secagem. Quanto mais mucilagem, mais doce e encorpada tende a ser a bebida, com riscos maiores de defeitos se a secagem for mal controlada.",
        "Hoje também há processos experimentais, com fermentações controladas, que criam sabores muito intensos. Como em tudo, a graça está em provar: o mesmo grão, em processos diferentes, pode parecer outro café."
      ],
      "tryToday": [
        "Compare dois cafés da mesma região com processos diferentes.",
        "Descreva a doçura de cada um.",
        "Anote qual processo agradou mais."
      ]
    },
    "cafe-sustentavel": {
      "title": "Café, clima e sustentabilidade",
      "summary": "O que o aquecimento global muda para a planta e o que a sombra tem a ver com isso.",
      "oneLine": "O café é uma planta delicada: pequenas mudanças de temperatura e chuva já afetam a safra.",
      "inApp": "O app incentiva tempo longe da tela, e isso gasta menos energia. Pequenas escolhas contam também no café.",
      "body": [
        "A arábica gosta de temperaturas amenas e de chuvas bem distribuídas. Com o aquecimento global, estudos indicam que as áreas apropriadas para cultivo devem diminuir, e geadas e secas tendem a ficar mais imprevisíveis. Pragas como a ferrugem do cafeeiro também ganham força em climas mais quentes.",
        "Uma resposta é plantar café à sombra de outras árvores, em sistemas agroflorestais. A sombra regula a temperatura, protege o solo, preserva a água e abriga aves e insetos. Em geral o grão amadurece mais devagar, o que pode melhorar o sabor.",
        "O consumidor ajuda comprando de produtores transparentes, evitando desperdício (moendo só o que vai usar) e reaproveitando a borra, que serve de adubo para plantas e composteiras."
      ],
      "tryToday": [
        "Guarde a borra do café em um pote e use em uma planta.",
        "Moa só a quantidade que vai usar hoje.",
        "Anote uma compra que você pode fazer com mais consciência."
      ]
    },
    "cafe-selos": {
      "title": "Selos e certificações: o que significam",
      "summary": "Orgânico, comércio justo, indicação geográfica e a nota de café especial.",
      "oneLine": "Um selo na embalagem diz algo, mas não diz tudo. Saber o que cada um garante ajuda a escolher.",
      "inApp": "O app não vende café. Use o Perfil para anotar o que você gosta e procure isso nos rótulos.",
      "body": [
        "Orgânico indica produção sem agrotóxicos e fertilizantes químicos sintéticos, seguindo regras de certificadoras. Comércio justo (como o Fairtrade) garante um preço mínimo e um prêmio para as comunidades produtoras. Selos de práticas sustentáveis avaliam impacto ambiental e condições de trabalho.",
        "Indicação geográfica reconhece cafés de uma região com características próprias, como o Cerrado Mineiro, no Brasil. Já 'café especial' é uma classificação de qualidade: em geral, notas a partir de 80 em 100 numa avaliação sensorial padronizada, feita por provadores treinados.",
        "Nenhum selo substitui olhar a data de torra, a origem e o produtor. Rótulos que contam a fazenda, a variedade e o processo costumam ser sinal de transparência."
      ],
      "tryToday": [
        "Escolha um pacote de café e identifique o que o selo garante.",
        "Procure a data de torra e a origem.",
        "Anote o que você mais valoriza ao comprar café."
      ]
    },
    "cafe-tipos": {
      "title": "Extraforte, tradicional, superior, gourmet e especial",
      "summary": "As categorias de café que aparecem no pacote e o que cada uma quer dizer.",
      "oneLine": "Os nomes no pacote ajudam a comparar, mas cada um mede uma coisa diferente.",
      "inApp": "Os cinco pacotes do app seguem essas categorias: quanto melhor o café, mais moedas cada copo rende.",
      "body": [
        "No Brasil, o mercado costuma agrupar o café em categorias. O tradicional é o mais comum: mistura grãos de qualidades variadas e dá uma bebida simples e de uso diário. O superior usa grãos mais selecionados, com menos defeitos, e costuma ser mais doce e limpo. O gourmet reúne apenas grãos de boa qualidade, com torra cuidadosa e nota sensorial mais alta.",
        "O extraforte é diferente: em geral o nome indica uma torra bem escura e um sabor marcante, de corpo e amargor fortes, e não necessariamente um grau maior de qualidade. É o gosto de quem quer um café intenso e rápido, muitas vezes para beber com leite ou açúcar.",
        "O café especial fica acima: em geral recebe 80 pontos ou mais, de 100, numa avaliação sensorial padronizada, e vem de um lote rastreado, de origem, variedade e processo conhecidos. Os critérios exatos de cada selo variam, então vale ler o rótulo e preferir quem informa a origem e a data de torra."
      ],
      "tryToday": [
        "Veja em qual categoria está o café que você tem.",
        "Prove um tradicional e um especial em sequência.",
        "Anote o que mudou: doçura, acidez e corpo."
      ]
    },
    "brew-espresso": {
      "title": "Espresso: pressão, tempo e proporção",
      "summary": "Os números por trás de uma dose curta e densa.",
      "oneLine": "Um espresso é uma conta curta: pouco café, muita pressão e menos de meio minuto.",
      "inApp": "A máquina de espresso do Guia rende o maior bônus, porque pede o maior cuidado.",
      "body": [
        "Espresso é café extraído sob pressão, em geral perto de 9 bar, com água entre 90 e 96 °C. O pó é fino e bem prensado no porta-filtro, para a água encontrar resistência uniforme. A dose clássica usa cerca de 18 g de café para 36 g de bebida, ou seja, proporção de 1 para 2.",
        "O tempo normal fica entre 25 e 30 segundos. Se a bebida sai muito rápida e aguada, o pó está grosso ou pouco prensado. Se goteja devagar e amarga, o pó está fino demais. Ajuste a moagem antes de mudar o resto.",
        "A crema, a espuma dourada no topo, mostra café fresco e boa extração, mas não garante sabor. Prove sempre. E limpe o porta-filtro e a máquina todos os dias: óleos velhos deixam o café rançoso."
      ],
      "tryToday": [
        "Pese 18 g de café e 36 g de bebida, se tiver balança.",
        "Marque o tempo de extração e prove.",
        "Ajuste só a moagem e compare."
      ]
    },
    "brew-moka": {
      "title": "Moka: como não queimar o café",
      "summary": "A cafeteira italiana de fogão, passo a passo.",
      "oneLine": "A moka faz um café forte e simples, mas perdoa pouco o fogo alto.",
      "inApp": "A moka do app é a cafeteira de 30 minutos: forte e rápida, como no fogão.",
      "body": [
        "A moka tem três partes: a base com água, o funil com o pó e o recipiente de cima. A água esquenta, o vapor empurra a água pelo pó e o café sobe. A pressão é bem menor que a do espresso, por isso o resultado é forte, mas diferente.",
        "Use pó de moagem média-fina, mais grossa que a do espresso, e não prense. Encha a base com água quente até logo abaixo da válvula, para esquentar mais rápido e o pó não cozinhar. Fogo baixo, tampa aberta, e observe.",
        "Quando o café começar a sair claro e fazer barulho, tire do fogo e esfrie a base com um pano úmido. Assim você interrompe a extração antes do amargor. Lave só com água, sem sabão forte, e seque bem."
      ],
      "tryToday": [
        "Use água quente na base e fogo baixo.",
        "Tire do fogo quando o café começar a chiar.",
        "Esfrie a base com um pano úmido e prove."
      ]
    },
    "brew-v60": {
      "title": "V60: a técnica do cone",
      "summary": "Despejar a água em espiral e o tempo certo.",
      "oneLine": "O V60 é simples, mas premia quem despeja com calma e constância.",
      "inApp": "O V60 está na sua prateleira como compra: enche o copo em 45 minutos, no ritmo de quem não tem pressa.",
      "body": [
        "O V60 é um cone com sulcos em espiral e um furo grande no fundo. O papel fica dentro e a água passa pelo pó por gravidade. Como o furo é grande, quem controla o tempo de contato é a moagem e o jeito de despejar a água.",
        "Uma receita simples: 15 g de café em moagem média-fina, 250 g de água a cerca de 93 °C. Primeiro molhe o pó com um pouco de água e espere de 30 a 45 segundos, o bloom. Depois despeje em espiral, do centro para fora, em dois ou três tempos, sem jogar água direto no papel.",
        "O tempo total ideal fica entre dois minutos e meio e três minutos e meio. Se foi muito rápido e aguado, afine a moagem. Se travou e amargou, engrosse. Lave o papel antes com água quente para tirar o gosto de papel."
      ],
      "tryToday": [
        "Lave o filtro com água quente antes de passar o café.",
        "Despeje em espiral e marque o tempo.",
        "Ajuste a moagem na próxima vez e compare."
      ]
    },
    "brew-chemex": {
      "title": "Chemex: o café mais limpo",
      "summary": "O vidro em ampulheta e o papel grosso que filtra quase tudo.",
      "oneLine": "A Chemex pede paciência e entrega uma xícara muito limpa e brilhante.",
      "inApp": "A Chemex abre com 30 dias de sequência: é a mais demorada do app, 75 minutos por copo.",
      "body": [
        "A Chemex é um vidro em forma de ampulheta, com um filtro de papel mais grosso que os comuns. Esse papel retém mais óleos e partículas, e por isso a bebida sai muito limpa, de acidez clara e corpo leve. Ela também é bonita de ficar na bancada.",
        "Use moagem média-grossa, para a água passar sem travar o papel grosso. A proporção de 1 para 16 funciona bem, com água perto de 93 °C. Lave o filtro antes, descarte a água e despeje em etapas, começando pelo bloom. O tempo total fica entre 4 e 5 minutos.",
        "Por filtrar tanto, a Chemex realça origens frutadas e florais. Se você prefere corpo mais cheio, o coador de pano ou a prensa ficam melhores. Lave o vidro só com água morna e uma esponja macia, para não riscar."
      ],
      "tryToday": [
        "Lave o papel e descarte a água antes de começar.",
        "Use um café frutado e perceba a clareza.",
        "Compare com a mesma receita na prensa."
      ]
    },
    "brew-prensa": {
      "title": "Prensa francesa: imersão e corpo",
      "summary": "Por que ela dá um café encorpado e como evitar o pó no fundo.",
      "oneLine": "Na prensa, o café fica na água e você decide quando parar.",
      "inApp": "A prensa francesa é uma das primeiras compras do app: corpo cheio, 60 minutos por copo.",
      "body": [
        "Na prensa francesa o pó fica em contato direto com a água, em imersão, e depois um êmbolo com tela de metal separa o café. A tela deixa passar óleos e partículas finas, por isso a bebida é encorpada e sedosa.",
        "Use moagem grossa, parecida com sal grosso, proporção de 1 para 15 e água perto de 94 °C. Despeje toda a água, mexa devagar uma vez e tampe sem pressionar. Espere cerca de 4 minutos. Se o pó for fino demais, o café amarga e o êmbolo trava.",
        "Pressione devagar e sirva logo. Deixar o café na prensa depois de pronto continua a extração e amarga. Se sobrar, passe para uma garrafa térmica. Para um café mais limpo, espere 1 minuto depois de pressionar, antes de servir."
      ],
      "tryToday": [
        "Use moagem grossa e cronometre 4 minutos.",
        "Pressione devagar e sirva logo.",
        "Sinta o corpo e compare com um café de papel."
      ]
    },
    "brew-aeropress": {
      "title": "AeroPress: rápida e versátil",
      "summary": "Imersão com pressão, receitas para todo gosto e fácil de levar.",
      "oneLine": "A AeroPress cabe na mochila e aceita quase qualquer receita.",
      "inApp": "A AeroPress do app dá um bom bônus de moedas: 35 minutos por copo.",
      "body": [
        "A AeroPress é um cilindro de plástico com um êmbolo. O café fica em contato com a água por um ou dois minutos e, em seguida, o êmbolo empurra a bebida por um filtro pequeno de papel. O resultado é limpo e intenso, entre um espresso e um coado.",
        "Existem dezenas de receitas. Um ponto de partida: 15 g de café em moagem média-fina, 225 g de água a 90 °C, mexa por 10 segundos, espere até 1 minuto e meio e pressione devagar, por cerca de 30 segundos. Pode usar o método invertido, com o copo de cabeça para baixo, para a água não pingar antes.",
        "Por ser de plástico resistente e leve, vai bem em viagem e em acampamento. Para um café mais forte, use menos água e dilua depois. Para mais clareza, use dois filtros de papel."
      ],
      "tryToday": [
        "Teste uma receita simples e cronometre.",
        "Mude só o tempo de contato e compare.",
        "Experimente diluir o concentrado com água quente."
      ]
    },
    "brew-turca": {
      "title": "Café turco: espuma, fogo baixo e paciência",
      "summary": "A cezve, o pó extrafino e o jeito certo de não deixar ferver.",
      "oneLine": "No café turco, o pó vai na água fria, e o fogo baixo faz a diferença.",
      "inApp": "A cafeteira turca é a mais rápida do app depois da cápsula: 20 minutos por copo.",
      "body": [
        "O café turco usa a cezve, um pequeno bule de cobre ou latão com cabo longo, e café moído extrafino, quase pó de talco. Coloque água fria e o pó juntos, mexa uma vez e leve ao fogo bem baixo. A espuma que sobe no topo é parte do prazer.",
        "O truque é não deixar ferver. Quando a espuma começar a subir, tire do fogo, repita duas vezes se quiser mais corpo e sirva logo. Fervura forte queima o café e desfaz a espuma. Açúcar, quando usado, vai junto desde o início.",
        "Não se coa. Espere cerca de um minuto para o pó assentar no fundo da xícara e beba devagar, sem chegar ao final. O café é denso e forte: é para uma pausa pequena, não para uma garrafa."
      ],
      "tryToday": [
        "Use água fria e fogo baixo.",
        "Tire do fogo quando a espuma subir.",
        "Espere o pó assentar antes de beber."
      ]
    },
    "brew-sifao": {
      "title": "Sifão: vapor, vácuo e espetáculo",
      "summary": "Como funciona a cafeteira de duas câmaras e por que ela é tão limpa.",
      "oneLine": "O sifão mistura ciência e teatro: a água sobe, o café desce.",
      "inApp": "O sifão é uma das cafeteiras mais caras do app, e a que mais rende moedas junto com o espresso.",
      "body": [
        "O sifão tem duas câmaras de vidro ligadas por um tubo: a de baixo com água e a de cima com o pó. Ao aquecer, o vapor aumenta a pressão e empurra a água para a câmara de cima, onde ela se mistura ao café. Por isso o contato é uma imersão, com temperatura bem controlada.",
        "Quando você retira o calor, a câmara de baixo esfria, a pressão cai e cria um vácuo que puxa o café de volta, por um filtro de pano ou de papel. Em geral o contato dura cerca de um minuto, com uma mexida suave no começo e outra antes de retirar o fogo.",
        "O resultado é limpo, aromático e doce. Exige cuidado com o fogo e com o vidro quente, e é mais demorado de montar e de lavar. É uma ótima pedida para uma ocasião especial, com tempo e sem celular."
      ],
      "tryToday": [
        "Assista com atenção, sem tela, à água subir e descer.",
        "Mexa suavemente e marque um minuto.",
        "Prove ainda morno e descreva o aroma."
      ]
    },
    "brew-pano": {
      "title": "Coador de pano: o cuidado que ninguém vê",
      "summary": "A tradição brasileira do pano e como mantê-lo limpo.",
      "oneLine": "O pano dá corpo e doçura, mas pede cuidado antes e depois de cada uso.",
      "inApp": "O coador de pano é uma das primeiras compras do app, e a mais barata das cafeteiras.",
      "body": [
        "O coador de pano é uma tradição brasileira. O tecido deixa passar parte dos óleos do café, por isso a xícara sai mais encorpada e doce que a de papel. É também reutilizável, o que é bom para o bolso e para o lixo.",
        "Para usar, escalde o pano com água quente para tirar resíduos e aquecê-lo. Coloque o pó, despeje a água aos poucos, sem fervura forte, e deixe coar. Use água perto de 92 a 94 °C. Ferver o café com o pó dentro deixa o gosto queimado e amargo.",
        "O cuidado é o que mais importa: depois de usar, lave só com água corrente, sem sabão, e guarde o pano imerso em água limpa na geladeira, trocando a água todos os dias. Troque o pano a cada poucos meses, quando escurecer ou tiver cheiro."
      ],
      "tryToday": [
        "Escalde o pano antes de usar.",
        "Lave só com água e guarde na geladeira em água limpa.",
        "Compare o corpo com um café de papel."
      ]
    },
    "brew-phin": {
      "title": "Filtro phin: o gotejar vietnamita",
      "summary": "Como usar o pequeno filtro de metal e por que ele é tão lento.",
      "oneLine": "O phin ensina a esperar: o café cai gota a gota, sem pressa.",
      "inApp": "O filtro phin do app é lento de propósito: 50 minutos por copo, no ritmo do gotejar.",
      "body": [
        "O phin é um filtro de metal composto de uma câmara com furinhos, um prensador e uma tampa. Ele repousa sobre o copo e a água quente passa pelo pó muito devagar, porque o prensador deixa o pó compactado. O café que sai é forte, de corpo pesado e pouco ácido.",
        "Uso básico: coloque 2 colheres de sopa de café moído médio-fino na câmara, aperte levemente com o prensador, molhe com um pouco de água quente e espere 20 segundos. Depois encha com água a cerca de 92 °C, tampe e espere de 4 a 6 minutos pelo gotejar.",
        "O jeito tradicional é com leite condensado no fundo do copo, e gelo em dia quente. O phin vai bem com robusta e com cafés de torra escura. Para um café sem açúcar, use menos pó para não ficar amargo."
      ],
      "tryToday": [
        "Molhe o pó antes e espere 20 segundos.",
        "Observe o gotejar sem mexer no celular.",
        "Experimente com leite condensado e gelo."
      ]
    },
    "brew-capsula": {
      "title": "Máquina de cápsula: praticidade com atenção",
      "summary": "O que a cápsula entrega, o que ela custa e como tirar mais dela.",
      "oneLine": "A cápsula é a forma mais rápida de fazer um café. Rapidez também pede atenção.",
      "inApp": "A máquina de cápsula é a mais rápida do app, 15 minutos por copo, e um pequeno atalho com bônus de moedas.",
      "body": [
        "A máquina de cápsula faz uma dose por vez: a água quente passa sob pressão pelo café já moído e dosado dentro da cápsula. É rápida, limpa e repetível, e por isso é muito popular em escritórios e casas com pouco tempo.",
        "Para um café melhor, use a água fresca e filtrada, aqueça a máquina antes e não deixe água parada no reservatório por dias. Escolha a dose certa: a dose curta dá um café mais denso, a longa dilui e perde sabor.",
        "O custo por xícara é maior que o do pó, e as cápsulas geram resíduo. Existem cápsulas recicláveis e programas de coleta; vale conferir. Mesmo sendo rápido, aproveite o café sem tela: são dois minutos de pausa de verdade."
      ],
      "tryToday": [
        "Faça o próximo café com a água fresca e filtrada.",
        "Experimente a dose curta e a longa e compare.",
        "Beba sem olhar para o celular."
      ]
    },
    "brew-coldbrew": {
      "title": "Cold brew: o café feito no frio",
      "summary": "Por que a extração longa e fria dá um café doce e pouco ácido.",
      "oneLine": "No cold brew, o tempo faz o trabalho que o calor faz nos outros métodos.",
      "inApp": "O cold brew é a cafeteira mais lenta do app, 90 minutos por copo, e a mais paciente.",
      "body": [
        "No cold brew, o café moído fica em imersão em água fria ou em temperatura ambiente por 12 a 18 horas, na geladeira ou fora dela. A extração lenta tira menos ácidos e amargor, e a bebida sai doce, suave e de corpo redondo.",
        "Uma receita simples: 1 parte de café em moagem grossa para 8 de água, em um pote com tampa. Misture, deixe em repouso por cerca de 14 horas e coe em um filtro de papel ou de pano. O concentrado se mantém por alguns dias na geladeira em um recipiente fechado.",
        "Sirva com gelo e dilua a gosto, em geral meio a meio com água ou leite. Por ter menos acidez, combina com torras médias e escuras e com cafés de notas de chocolate. Para quem tem estômago sensível, pode ser uma boa alternativa."
      ],
      "tryToday": [
        "Deixe um pote de cold brew preparado para amanhã.",
        "Dilua meio a meio com água e gelo.",
        "Compare a doçura com a do mesmo café quente."
      ]
    },
    "brew-agua": {
      "title": "A água do café: 98% da xícara",
      "summary": "Como a qualidade, a dureza e a temperatura da água mudam o sabor.",
      "oneLine": "O café é quase só água. Uma água ruim estraga um grão bom.",
      "inApp": "Prepare o café com água fresca enquanto o copo do app enche. O cuidado vale mais que o equipamento.",
      "body": [
        "Uma xícara de café é cerca de 98% água. Por isso o que está nela importa muito. Água com muito cloro dá gosto químico. Água muito dura, rica em cálcio e magnésio, pode deixar o café opaco e amargo e ainda formar calcário na cafeteira. Água muito mole, sem minerais, extrai mal e deixa o sabor vazio.",
        "Uma boa regra: água filtrada, sem cheiro, e com um pouco de minerais. Água mineral de baixa mineralização costuma funcionar bem. Não use água destilada pura nem a que já foi fervida várias vezes, porque perde oxigênio e o café fica achatado.",
        "A temperatura também conta: de 90 a 96 °C para a maioria dos métodos. Se a água acabou de ferver, espere de 30 a 60 segundos. Para torras escuras, um pouco mais baixa, perto de 90 °C, evita o amargor."
      ],
      "tryToday": [
        "Troque a água da chaleira por água fresca e filtrada.",
        "Espere 30 segundos depois de ferver.",
        "Compare o mesmo café com a água da torneira e a filtrada."
      ]
    },
    "brew-bloom": {
      "title": "Bloom: o primeiro minuto que muda tudo",
      "summary": "Por que molhar o pó antes de despejar toda a água melhora o café.",
      "oneLine": "O café fresco solta gás. O bloom deixa o gás sair antes de começar de verdade.",
      "inApp": "O copo do app começa devagar também: o primeiro tempo é de preparar, não de correr.",
      "body": [
        "O café recém-torrado guarda gás carbônico dentro dos grãos. Quando a água quente toca o pó, o gás sai em bolhas e o pó incha, como uma pequena nuvem. Esse é o bloom. Se você despeja tudo de uma vez, o gás atrapalha o contato da água com o café, e a extração fica irregular.",
        "A prática é simples: molhe todo o pó com o dobro do seu peso em água, perto de 93 °C, e espere de 30 a 45 segundos. Depois continue com o resto da água. Quanto mais fresco o café, mais ele infla. Se não infla quase nada, o café provavelmente está velho.",
        "O bloom serve também como um termômetro de frescor. Em cafés com mais de um mês de torra, quase não há espuma. E no ritual, é um bom momento para respirar e sentir o aroma, que é mais forte nessa hora."
      ],
      "tryToday": [
        "Faça o bloom de 30 segundos no próximo coado.",
        "Observe se o pó infla bastante.",
        "Respire fundo e sinta o aroma nessa hora."
      ]
    },
    "brew-extracao": {
      "title": "Extração: o que sai do grão e quando",
      "summary": "Os compostos que a água tira primeiro e por que o ponto certo é um meio-termo.",
      "oneLine": "Ajustar um café é ajustar a extração. Nem pouca, nem demais.",
      "inApp": "O tempo do copo no app é o tempo de uma extração de verdade: dá para sentir a diferença quando se espera.",
      "body": [
        "Quando a água passa pelo café, ela tira compostos em uma ordem: primeiro os ácidos e os aromas mais leves, depois os açúcares e a doçura, e por último os amargos e os que dão corpo seco. Por isso a extração curta é ácida e salgada, e a longa é amarga e seca.",
        "O ponto ideal costuma ficar entre 18% e 22% do peso do pó dissolvido na bebida, mas isso se mede com instrumentos. Em casa, o sentido é o guia: azedo, pouco doce, sabor curto e ralo quer dizer subextraído. Amargo, seco, com gosto de queimado quer dizer superextraído.",
        "Quatro botões controlam a extração: moagem, temperatura, tempo e proporção de água. Mude um por vez. Para extrair mais, afine a moagem, suba a temperatura ou aumente o tempo. Para extrair menos, faça o contrário. Anotar o que você fez é o que transforma tentativa em aprendizado."
      ],
      "tryToday": [
        "Prepare o mesmo café duas vezes, mudando só a moagem.",
        "Descreva em uma frase a diferença de sabor.",
        "Anote qual moagem agradou mais."
      ]
    },
    "brew-moedor": {
      "title": "O moedor: o equipamento que mais muda o café",
      "summary": "Discos, lâminas e manual: o que importa na hora de escolher.",
      "oneLine": "Se for gastar com um equipamento, gaste no moedor.",
      "inApp": "Cada cafeteira do app pede uma moagem. O moedor é o que deixa você escolher.",
      "body": [
        "O moedor decide a uniformidade do pó. Um moedor de lâminas, parecido com um liquidificador pequeno, corta o grão de modo irregular: sai pó fino e pedaços grandes ao mesmo tempo, e a extração fica desigual. Um moedor de discos, ou de rebarbas, esmaga o grão entre duas peças e entrega partículas muito mais parecidas.",
        "Os de disco existem em versão manual e elétrica. Os manuais são baratos e portáteis, e dão ótimo resultado, mas pedem braço. Os elétricos são mais rápidos e fáceis de ajustar. Procure um que tenha ajuste de moagem em passos pequenos e que seja fácil de limpar.",
        "Para cuidar bem: moa só o que vai usar, limpe os restos e os óleos com uma escova de vez em quando e evite moer grãos oleosos de torra muito escura em excesso, que grudam. Um moedor bom dura muito e melhora até um café comum."
      ],
      "tryToday": [
        "Moa só a dose do café que vai tomar agora.",
        "Limpe o moedor com uma escova.",
        "Anote a configuração que você mais usa."
      ]
    },
    "brew-leite": {
      "title": "Café com leite: proporção, textura e temperatura",
      "summary": "Do pingado ao cappuccino: o que muda e como acertar o leite.",
      "oneLine": "O leite muda o café. Saber a proporção e a temperatura deixa a xícara no lugar.",
      "inApp": "Seu café do dia pode ser puro ou com leite. A escolha de pacote e de cafeteira decide a base.",
      "body": [
        "Existem muitos cafés com leite, e a diferença está na proporção. O pingado é um pouco de leite em um café. O café com leite brasileiro costuma ser meio a meio. O latte leva muito leite e pouca espuma. O cappuccino divide em terços, de espresso, leite quente e espuma. O macchiato é um espresso com um toque de espuma.",
        "O leite aquecido deve ficar entre 60 e 65 °C. Acima de 70 °C ele perde doçura e ganha gosto de cozido. Se for vaporizar, mantenha a ponta do bico logo abaixo da superfície no começo, para entrar ar e fazer espuma, e depois afunde para criar um redemoinho e uma textura cremosa.",
        "Para o café aguentar o leite, ele precisa ser forte: espresso, moka, prensa ou um coado mais concentrado. Torras médias a escuras e o café tradicional ou extraforte funcionam bem. Para leites vegetais, prefira os feitos para café, que não talham tanto."
      ],
      "tryToday": [
        "Prepare um café com leite meio a meio e outro com um terço.",
        "Aqueça o leite sem passar de 65 °C.",
        "Anote a proporção que você preferiu."
      ]
    },
    "taste-roda": {
      "title": "A roda de sabores do café",
      "summary": "Um mapa para dar nome ao que você sente na xícara.",
      "oneLine": "Dizer o que você sente é o primeiro passo para gostar mais do que bebe.",
      "inApp": "No Perfil, você marca os sabores de que gosta. A roda ajuda a achar as palavras.",
      "body": [
        "A roda de sabores do café é um mapa criado por profissionais para descrever o que se sente na xícara. Ela parte de grandes grupos no centro, como frutado, floral, doce, tostado e especiarias, e vai se abrindo, para fora, em nomes mais específicos, como cítrico, jasmim, caramelo ou canela.",
        "Para usar, comece pelo centro: o café lembra algo doce, ácido, tostado? Depois escolha a família mais próxima e vá para fora, pergunta por pergunta. Não existe resposta errada: o objetivo é treinar a atenção, não acertar o que está escrito no rótulo.",
        "Com a prática, você nota que um mesmo café muda ao esfriar: no começo, mais aroma e acidez, depois mais doçura e corpo. Experimente provar quente, morno e frio, e anotar o que aparece em cada fase."
      ],
      "tryToday": [
        "Escolha uma família da roda: frutado, doce ou tostado.",
        "Prove e tente achar um nome mais específico.",
        "Anote no Perfil um sabor que combina com você."
      ]
    },
    "taste-acidez": {
      "title": "Acidez: o brilho bom do café",
      "summary": "O que é a acidez no café e como ela se diferencia do azedo.",
      "oneLine": "Acidez boa é frescor. Azedo é defeito. Os dois se confundem.",
      "inApp": "Em Perfil, você marca acidez baixa, média ou alta. É uma das preferências que mais ajudam a escolher um café.",
      "body": [
        "No café, acidez não é o mesmo que azedo. É o brilho que dá vida à bebida, como o de uma maçã, de um cítrico ou de frutas vermelhas. Em cafés de altitude, como os do Quênia ou da Etiópia, ela é mais marcada. Em cafés de torra escura, é mais baixa.",
        "O azedo desagradável, com gosto de vinagre ou de limão sem açúcar, aparece quando o café foi subextraído ou está velho e fermentado. Um bom teste: a acidez boa vem junto com doçura e some depressa. O azedo seco fica na boca e dá vontade de parar.",
        "Se você prefere acidez baixa, escolha torras médias a escuras, cafés do Brasil e de Sumatra e métodos como prensa ou cold brew. Para realçar a acidez, escolha torras claras, métodos de papel e água um pouco mais quente."
      ],
      "tryToday": [
        "Prove um café do Quênia ou da Etiópia e um brasileiro.",
        "Descreva a acidez como uma fruta.",
        "Marque no Perfil se você prefere baixa, média ou alta."
      ]
    },
    "taste-amargor": {
      "title": "Amargor: quando é bom e quando é erro",
      "summary": "Por que o café amarga e como deixar o amargor agradável.",
      "oneLine": "Um pouco de amargor faz parte do café. Muito amargor é sinal de que algo passou do ponto.",
      "inApp": "Se o seu copo do app foi longo e o café está amargo, é a hora de ajustar a moagem ou o tempo.",
      "body": [
        "O amargor é parte natural do café, vem da cafeína, de compostos da torra e de ácidos clorogênicos. Em pequena dose, dá estrutura e equilíbrio, como no chocolate amargo. Muita gente aprende a gostar dele, e ele combina bem com leite e com doces.",
        "O amargor excessivo, áspero e seco, aparece por três motivos principais: extração demais (moagem fina, água muito quente ou tempo longo), torra muito escura ou queimada, e equipamento sujo, com óleos velhos. Cafeteira que raramente é lavada deixa o café amargo mesmo com bom grão.",
        "Para reduzir o amargor, engrosse a moagem, baixe a temperatura da água, encurte o tempo e use uma torra mais clara. Se mesmo assim o café continuar amargo, verifique o equipamento e o frescor do grão. E lembre: o açúcar disfarça, mas não corrige a extração."
      ],
      "tryToday": [
        "Engrosse a moagem e compare o amargor.",
        "Lave bem a cafeteira e prove de novo.",
        "Anote se o amargor diminuiu."
      ]
    },
    "taste-docura": {
      "title": "Doçura: o que torna um café gostoso",
      "summary": "De onde vem a doçura do café, mesmo sem açúcar.",
      "oneLine": "Um bom café é doce sem açúcar. Essa doçura é a pista de que algo foi bem feito.",
      "inApp": "Quando você marca caramelo ou chocolate no Perfil, está dizendo que gosta de doçura natural.",
      "body": [
        "O café tem açúcares naturais que a torra transforma em caramelo, mel, chocolate e frutas cozidas. A doçura aparece quando a extração está no ponto: depois dos ácidos e antes dos amargos. É por isso que um café bem extraído parece doce mesmo sem açúcar.",
        "Para realçar a doçura: use grãos frescos e de boa qualidade, moagem uniforme e água na temperatura certa. Evite extrair demais. Cafés processados pelo método natural e honey costumam ser mais doces, assim como os de torra média.",
        "Se você coloca muito açúcar, tente reduzir aos poucos, por exemplo metade da colher por semana. O paladar se adapta e, com o tempo, o café começa a mostrar a própria doçura. E se o café só é doce com açúcar, vale trocar o grão por um mais fresco."
      ],
      "tryToday": [
        "Prove o café sem açúcar e procure a doçura.",
        "Reduza o açúcar à metade esta semana.",
        "Compare dois cafés e escolha o mais doce."
      ]
    },
    "taste-aroma": {
      "title": "Aroma: o que o nariz sabe antes da boca",
      "summary": "Por que cheirar o café faz parte de prová-lo.",
      "oneLine": "Boa parte do que chamamos de sabor é, na verdade, cheiro.",
      "inApp": "Cheire o pó antes de começar o copo do app. É uma pausa de dez segundos que muda o resto.",
      "body": [
        "Os receptores da língua sentem só o doce, o salgado, o ácido, o amargo e o umami. Todo o resto do que chamamos de sabor, como o de frutas, flores e chocolate, vem do olfato. Parte do cheiro chega pela frente, pelo nariz, e outra parte sobe por trás, da boca para o nariz, enquanto você bebe.",
        "Por isso um resfriado deixa o café sem graça. Para treinar, cheire o pó seco, depois o pó molhado (o bloom) e por fim a bebida. Cada fase revela notas diferentes: o pó seco é mais doce e tostado, o molhado mais intenso, a bebida mais complexa.",
        "Beba em pequenos goles, com um pouco de ar, para o aroma subir pelo fundo do nariz. E procure copos de boca mais larga, que concentram o cheiro. O tempo que você leva para sentir é o tempo que o café vale a pena."
      ],
      "tryToday": [
        "Cheire o pó seco, o molhado e a bebida.",
        "Descreva cada fase com uma palavra.",
        "Beba em goles pequenos, com um pouco de ar."
      ]
    },
    "taste-cupping": {
      "title": "Cupping: a prova dos profissionais",
      "summary": "Como se faz a degustação padronizada que dá nota ao café.",
      "oneLine": "No cupping, todos os cafés recebem o mesmo tratamento, e a diferença está só no grão.",
      "inApp": "Dá para fazer um cupping simples em casa, com xícaras iguais e três cafés. É um ótimo programa de uma tarde.",
      "body": [
        "O cupping é o método que provadores usam para avaliar cafés. Pesa-se a mesma dose de cada café, moída na mesma moagem, em xícaras iguais. Despeja-se a água quente sobre o pó, deixa-se de 3 a 5 minutos, quebra-se a crosta com uma colher, sente-se o aroma e remove-se a espuma.",
        "Depois de uns 10 minutos, quando o café esfria um pouco, prova-se com uma colher, aspirando com força para espalhar o líquido pela boca. Avaliam-se o aroma, a doçura, a acidez, o corpo, o equilíbrio e o final, o que fica depois de engolir. Os cafés recebem notas, e os de 80 pontos ou mais são considerados especiais.",
        "Em casa, você pode fazer algo parecido: três cafés diferentes, 12 g em cada xícara com 200 ml de água, tempo igual. Prove em silêncio, anote o que sentiu antes de ler o rótulo e só então descubra qual é qual. Dá para aprender muito sobre o próprio gosto."
      ],
      "tryToday": [
        "Prepare três cafés em xícaras iguais, com a mesma receita.",
        "Prove sem olhar o rótulo e anote notas.",
        "Descubra qual é qual e compare com o que você escreveu."
      ]
    },
    "taste-defeitos": {
      "title": "Defeitos do café: o que dá errado",
      "summary": "Os gostos estranhos que aparecem no café e o que eles querem dizer.",
      "oneLine": "Nem todo café ruim é culpa de quem prepara. Alguns defeitos já vêm no grão.",
      "inApp": "Se o copo do app saiu ruim, não foi falha sua: vale aprender a ler o que o café está dizendo.",
      "body": [
        "Defeitos são grãos que prejudicam o sabor. Os mais comuns são os grãos pretos, ardidos, verdes e quebrados, além de grãos mofados e fermentados. Eles aparecem por colheita fora do ponto, secagem mal feita ou armazenamento úmido. Um lote com muitos defeitos tem gosto de terra, mofo, remédio ou vinagre.",
        "Alguns sabores estranhos aparecem na xícara: sabor de borracha ou fenol pode vir de fermentação; gosto de papel, de um café velho ou de filtro mal lavado; gosto de queimado, de torra muito forte; sabor de chá velho e rançoso, de café guardado há meses.",
        "Para evitar, compre de quem informa a torra e a origem, prefira embalagens fechadas com válvula, guarde bem e use dentro de um mês. E lembre: se o café estiver sempre ruim, tente mudar de marca antes de mudar o preparo."
      ],
      "tryToday": [
        "Procure a data de torra no pacote do seu café.",
        "Aponte o gosto que mais o incomoda.",
        "Experimente trocar de marca, mantendo o preparo."
      ]
    },
    "taste-harmoniza": {
      "title": "Café e comida: combinações que funcionam",
      "summary": "O que combina com café e por quê.",
      "oneLine": "Um café combina com o que ele contrasta ou com o que ele repete.",
      "inApp": "Uma pausa com café e uma coisa pequena para comer é um ritual completo, sem tela e sem pressa.",
      "body": [
        "Há duas lógicas de combinação. A primeira é a do contraste: um café amargo e forte com algo doce, como bolo ou doce de leite, equilibra os dois. A segunda é a da semelhança: um café de notas de chocolate com um brownie, ou um café frutado com uma torta de frutas, reforça os mesmos sabores.",
        "Cafés ácidos e brilhantes combinam com frutas, queijos frescos e pães com manteiga. Cafés encorpados e achocolatados combinam com chocolate, amêndoas, bolos de cenoura e pão de queijo. E um espresso curto cai bem depois de uma refeição, para fechar.",
        "Evite comidas muito apimentadas ou muito azedas junto de um café delicado, porque elas cobrem os sabores. E prove em ordem: primeiro o café sozinho, depois com a comida, depois o café de novo. É o jeito de notar o que mudou."
      ],
      "tryToday": [
        "Escolha um café e uma comida que contrastem.",
        "Prove o café sozinho, com a comida e de novo sozinho.",
        "Anote a combinação que mais funcionou."
      ]
    },
    "taste-fresco": {
      "title": "Café fresco: quanto dura e como guardar",
      "summary": "Quando o café está no melhor momento e como não estragar.",
      "oneLine": "O café perde o aroma em semanas. Guardar bem é metade do gosto.",
      "inApp": "O pacote que você equipa no app é o seu café do dia. Na vida real, o frescor é o que mais conta.",
      "body": [
        "Depois da torra, o café passa por três fases. Nos primeiros dias, libera muito gás e ainda está meio verde no sabor. Entre uma e três semanas, chega ao melhor ponto: aromático, doce e equilibrado. Depois de mais ou menos um mês, começa a perder aroma e a ficar sem graça. Moído, isso acontece em minutos, e por isso moer na hora é o ideal.",
        "Quatro inimigos do café: ar, luz, calor e umidade. Guarde em pote opaco e bem fechado, ou no próprio pacote com válvula, longe do fogão e da janela. A geladeira e o congelador trazem umidade e cheiros de outros alimentos, e não valem para o dia a dia. Se for congelar, divida em porções e use sem recongelar.",
        "Compre em pequenas quantidades, que durem de duas a quatro semanas, e procure a data de torra, não só a de validade. Um bom sinal: o pó solta bastante aroma e dá bloom ao ser molhado. Café sem cheiro e sem espuma é café velho."
      ],
      "tryToday": [
        "Procure a data de torra do seu pacote.",
        "Troque o pote por um opaco e bem fechado.",
        "Compre uma quantidade menor, para usar em três semanas."
      ]
    },
    "taste-descritores": {
      "title": "Palavras para descrever o seu café",
      "summary": "Vocabulário simples para falar do que você sente.",
      "oneLine": "Não precisa ser especialista: três palavras já dizem muito.",
      "inApp": "No Perfil, marcar corpo, acidez e sabor é montar o seu vocabulário de café.",
      "body": [
        "Quem descreve o café costuma usar quatro eixos. O primeiro é o aroma: floral, frutado, tostado, achocolatado. O segundo é a acidez: baixa, média ou alta, brilhante ou suave. O terceiro é o corpo: leve como chá, médio ou cheio como leite. E o quarto é o final, o que fica na boca: curto e limpo, ou longo e doce.",
        "Um jeito prático de começar é usar três palavras: uma de sabor, uma de corpo e uma de sensação. Por exemplo: 'chocolate, encorpado, macio'. Ou: 'cítrico, leve, brilhante'. Com o tempo, as palavras ficam mais específicas, e você começa a reconhecer padrões.",
        "Escrever ajuda. Mantenha uma pequena nota com o nome do café, a receita e as suas três palavras. Em duas semanas, você vai notar do que gosta e do que não gosta, e saber o que comprar na próxima vez."
      ],
      "tryToday": [
        "Descreva o seu café de hoje em três palavras.",
        "Anote o nome do café e a receita.",
        "Compare com o café de ontem."
      ]
    },
    "health-cafeina": {
      "title": "Cafeína: quanto é demais?",
      "summary": "Quanta cafeína há em cada café e o limite considerado seguro.",
      "oneLine": "A dose faz o efeito. Saber quanto você toma já resolve metade das dúvidas.",
      "inApp": "Seu pacote de café e a cafeteira mudam o ritmo, mas a cafeína é a mesma conta: some o que bebeu no dia.",
      "body": [
        "A cafeína é uma substância estimulante. Uma xícara de café coado de 150 ml tem em geral entre 80 e 120 mg. Um espresso curto, de 30 ml, perto de 60 a 80 mg. O café robusta tem cerca do dobro da arábica. O cold brew concentrado e algumas bebidas energéticas podem ter bem mais, então vale ler os rótulos.",
        "Autoridades de saúde costumam considerar seguro, para adultos saudáveis, até cerca de 400 mg de cafeína por dia, o que equivale a umas três a quatro xícaras de café coado, e doses únicas de até 200 mg. Esses limites são médias: pessoas diferem muito, e algumas sentem efeitos com bem menos.",
        "Sinais de excesso incluem nervosismo, coração acelerado, tremor, insônia e desconforto no estômago. Este texto é informativo e não substitui orientação médica: se você tem uma condição de saúde, toma remédios ou tem dúvidas, converse com um profissional."
      ],
      "tryToday": [
        "Some a cafeína aproximada do que bebeu hoje.",
        "Repare como você se sente depois de cada xícara.",
        "Anote o seu limite confortável."
      ]
    },
    "health-meia-vida": {
      "title": "Meia-vida da cafeína: por que o café da tarde atrapalha",
      "summary": "O tempo que a cafeína leva para sair do corpo e o que isso muda no sono.",
      "oneLine": "A cafeína não some quando o efeito passa. Ela continua no corpo por horas.",
      "inApp": "O check-in de energia e o sono andam juntos: observe como seu dia muda conforme o horário do último café.",
      "body": [
        "A meia-vida da cafeína é o tempo que o corpo leva para eliminar metade dela. Em média, fica em torno de 5 horas, mas varia de cerca de 3 a 7 horas entre as pessoas. Gestantes, quem usa certos remédios e quem tem problemas de fígado costumam eliminá-la mais devagar. Fumantes, mais depressa.",
        "Isso significa que um café às 16 horas ainda deixa metade da cafeína no corpo às 21 horas. Mesmo que você durma, o sono pode ficar mais leve e mais curto, sem você perceber. Muita gente acha que o café da tarde não atrapalha, mas medidas mostram que ele pode reduzir o sono profundo.",
        "Uma regra prática é parar de tomar café de 6 a 8 horas antes de dormir. Se você acorda cansado e compensa com mais café, o ciclo se repete. Experimente por duas semanas deixar o último café para antes das 14 horas e observe o sono e a energia."
      ],
      "tryToday": [
        "Anote o horário do seu último café por três dias.",
        "Observe como foi o sono nessas noites.",
        "Teste parar de tomar café depois das 14 horas."
      ]
    },
    "health-ansiedade": {
      "title": "Café e ansiedade: o que a ciência sugere",
      "summary": "Por que o café pode acelerar a cabeça e como ajustar.",
      "oneLine": "A cafeína imita o estado de alerta do corpo. Para quem já é ansioso, pode pesar.",
      "inApp": "O check-in de energia ajuda a ver a relação entre café, sono e humor ao longo da semana.",
      "body": [
        "A cafeína bloqueia a adenosina, uma substância que dá sensação de cansaço, e faz o corpo liberar adrenalina. O resultado é mais alerta e energia, mas também coração mais rápido, mãos suadas e pensamentos acelerados em quem é sensível. Para quem tem transtorno de ansiedade, doses altas podem piorar os sintomas.",
        "Isso não significa que todo mundo precise cortar o café. Muita gente tolera bem uma ou duas xícaras. Vale observar como o corpo reage: se a ansiedade aumenta, se o sono piora, se os sintomas aparecem logo depois do café. Reduzir a dose, tomar depois de comer e evitar o estômago vazio ajudam.",
        "Se você suspeita que o café piora a sua ansiedade, experimente reduzir aos poucos por duas semanas, trocando por um descafeinado ou um chá, e anote como se sente. Este texto não substitui orientação profissional. Se a ansiedade atrapalha o seu dia a dia, procure um profissional de saúde."
      ],
      "tryToday": [
        "Observe se a ansiedade aumenta após o café.",
        "Experimente reduzir uma xícara por dia.",
        "Anote o efeito no check-in de energia."
      ]
    },
    "health-gestacao": {
      "title": "Café na gestação e na amamentação",
      "summary": "O que as recomendações costumam dizer e por que conversar com o médico.",
      "oneLine": "Em gestação e amamentação, a conta da cafeína muda.",
      "inApp": "Se você usa o app durante a gestação, ajuste o seu pacote e a sua dose do dia com o seu médico.",
      "body": [
        "Durante a gestação, o corpo elimina a cafeína mais devagar, e ela atravessa a placenta. Por isso, muitas autoridades de saúde recomendam limitar o consumo a cerca de 200 mg por dia, o que equivale a uma ou duas xícaras pequenas de café coado, somando todas as fontes: café, chás, refrigerantes e chocolate.",
        "Na amamentação, uma pequena parte da cafeína passa para o leite. Doses moderadas costumam ser aceitas, mas bebês muito novos podem ficar mais agitados. Observar a reação do bebê e evitar o café perto das mamadas pode ajudar.",
        "Estas são orientações gerais e variam de um país e de um profissional para outro. Este texto é informativo e não substitui o acompanhamento médico: converse com o seu obstetra ou pediatra sobre a quantidade certa para você."
      ],
      "tryToday": [
        "Some a cafeína de todas as fontes do dia.",
        "Troque uma xícara por um descafeinado.",
        "Converse com o seu médico sobre a dose ideal."
      ]
    },
    "health-hidratacao": {
      "title": "Café e hidratação: o mito do desidratante",
      "summary": "O café conta como líquido? O que os estudos mostram.",
      "oneLine": "Café não desidrata. Mas a água continua sendo a base.",
      "inApp": "Beba um copo de água enquanto o copo do app enche. É um hábito pequeno que cuida do resto.",
      "body": [
        "A cafeína tem um leve efeito diurético, e por isso muita gente acredita que o café desidrata. Estudos com consumo moderado mostram que o café contribui para a ingestão de líquidos de modo parecido com a água, mesmo em quem bebe todos os dias. O efeito diurético é maior em quem raramente toma café ou em doses altas.",
        "Isso não quer dizer que o café substitua a água. Água pura não tem cafeína, açúcar nem calorias, e é o melhor jeito de matar a sede. Um bom costume é acompanhar cada xícara de um copo de água, principalmente em dias quentes ou de exercício.",
        "Fique atento aos sinais: urina escura, boca seca, dor de cabeça e cansaço podem indicar pouca água. Se você toma bastante café e sente isso, aumente a água do dia. Pessoas com condições de saúde específicas devem seguir a orientação do seu médico."
      ],
      "tryToday": [
        "Beba um copo de água junto com cada café.",
        "Observe a cor da urina ao longo do dia.",
        "Leve uma garrafa de água quando sair."
      ]
    },
    "health-descafeinado": {
      "title": "Descafeinado: como é feito e o que sobra",
      "summary": "Os métodos que tiram a cafeína e se o sabor perde.",
      "oneLine": "Descafeinado não é livre de cafeína, mas tem muito menos.",
      "inApp": "À noite, um descafeinado deixa o ritual do café sem tirar o sono.",
      "body": [
        "O café descafeinado passa por um processo que remove a maior parte da cafeína dos grãos ainda verdes, em geral cerca de 97% ou mais. Os métodos mais comuns usam água, um solvente aprovado ou dióxido de carbono. O processo com água, às vezes chamado de Swiss Water, não usa solventes químicos.",
        "Mesmo assim, sobra um pouco de cafeína: em geral de 2 a 15 mg por xícara, contra 80 a 120 mg de um café comum. Quem tem restrição rigorosa deve considerar isso. Para o sabor, os métodos modernos preservam bem o aroma, e a diferença para o café comum diminuiu bastante.",
        "Para um bom descafeinado, procure grãos frescos e uma torra recente, como com qualquer café. Pode ser uma alternativa para a noite, para quem é sensível à cafeína, em gestação ou quando quer reduzir a quantidade sem abrir mão do ritual."
      ],
      "tryToday": [
        "Prove um descafeinado fresco, bem preparado.",
        "Compare com o café comum em uma prova às cegas.",
        "Use um descafeinado no café da noite."
      ]
    },
    "health-treino": {
      "title": "Café e treino: ajuda ou atrapalha?",
      "summary": "O que se sabe sobre cafeína antes do exercício.",
      "oneLine": "Para muita gente, um café antes do treino ajuda. Para outras, só atrapalha.",
      "inApp": "Combine o café com o seu dia: o check-in de energia mostra se ele ajuda no seu treino.",
      "body": [
        "A cafeína é uma das substâncias mais estudadas no esporte. Em doses de cerca de 3 a 6 mg por kg de peso, tomadas de 30 a 60 minutos antes do exercício, ela pode melhorar a resistência, reduzir a sensação de esforço e aumentar o desempenho, principalmente em atividades longas.",
        "Mas as respostas variam muito. Algumas pessoas sentem tremor, coração acelerado ou desconforto no estômago, e para elas pode piorar o treino. Teste a dose em treinos leves, nunca em dia de prova ou de competição, e evite tomar tarde, para não atrapalhar o sono, que é a base da recuperação.",
        "O café em si, com água, também é uma forma simples de obter cafeína. Se você treina cedo, uma xícara pequena antes costuma bastar. Este texto é informativo: pessoas com problemas cardíacos, hipertensão ou outras condições devem conversar com o médico antes."
      ],
      "tryToday": [
        "Teste uma xícara pequena antes de um treino leve.",
        "Compare com um treino sem café.",
        "Anote como o seu estômago e o seu coração reagiram."
      ]
    },
    "health-estomago": {
      "title": "Café e estômago sensível",
      "summary": "Por que o café incomoda algumas pessoas e o que pode ajudar.",
      "oneLine": "O café pode estimular o estômago. Quem sente deve ouvir o corpo.",
      "inApp": "O cold brew do app é a cafeteira da paciência, e costuma ser mais suave para o estômago.",
      "body": [
        "O café estimula a produção de ácido no estômago e pode relaxar a válvula entre o esôfago e o estômago, o que contribui para a azia e o refluxo em algumas pessoas. Também estimula o intestino, e muita gente percebe uma urgência depois do primeiro café da manhã.",
        "Algumas estratégias que ajudam: tomar depois de comer em vez de em jejum, escolher torras médias a escuras e cafés de acidez baixa, preferir cold brew ou prensa, reduzir o tamanho da xícara e tomar devagar. Algumas pessoas toleram melhor o café com leite.",
        "Se o desconforto é frequente, forte ou vem com dor, vômito ou perda de peso, procure um profissional de saúde. Este texto é informativo e não substitui o diagnóstico: o café pode ser só um gatilho de uma condição que precisa de tratamento."
      ],
      "tryToday": [
        "Tome o café depois de comer, não em jejum.",
        "Experimente um cold brew ou um café de torra escura.",
        "Se o desconforto continuar, converse com um médico."
      ]
    },
    "health-tolerancia": {
      "title": "Tolerância e abstinência de cafeína",
      "summary": "Por que o corpo se acostuma e como reduzir sem dor de cabeça.",
      "oneLine": "Quem toma café todo dia precisa de mais para sentir o mesmo. Parar de uma vez cobra.",
      "inApp": "Reduzir a cafeína é um bom desafio para o app: o ritual fica, a dose cai.",
      "body": [
        "Com o uso diário, o corpo se adapta à cafeína: cria mais receptores de adenosina e passa a precisar de uma dose maior para sentir o mesmo efeito. É a tolerância. Por isso o café que dava energia no começo vira, com o tempo, só o que traz de volta ao normal.",
        "Parar de repente pode causar abstinência: dor de cabeça, cansaço, irritação e dificuldade de concentração, que costumam aparecer de 12 a 24 horas depois da última dose e durar de dois a nove dias. Não é perigoso para a maioria, mas incomoda e faz muita gente desistir.",
        "Para reduzir com menos sintomas, corte aos poucos: 10% a 25% a cada semana, ou troque uma das xícaras por descafeinado. Mantenha o ritual, com água quente, chá ou um descafeinado. Beba água, durma bem e seja paciente com os primeiros dias."
      ],
      "tryToday": [
        "Troque uma xícara do dia por descafeinado.",
        "Anote como é o seu dia sem aquela xícara.",
        "Reduza aos poucos, uma semana de cada vez."
      ]
    },
    "health-quando": {
      "title": "Qual é a melhor hora para o café?",
      "summary": "O que se diz sobre o café logo ao acordar e o que pesa de verdade.",
      "oneLine": "Não existe um horário mágico. Existe o horário que não atrapalha o seu sono.",
      "inApp": "O check-in diário mostra como o seu dia anda: use-o para achar o seu melhor horário.",
      "body": [
        "Circula a ideia de que o melhor é esperar de uma a duas horas depois de acordar para tomar o café, por causa do cortisol, que sobe de manhã. A evidência para isso é limitada, e a diferença, se existe, é pequena. Se o café logo ao acordar funciona para você e não causa mal-estar, não há motivo forte para mudar.",
        "O que pesa de verdade é a hora do último café, por causa da meia-vida da cafeína, e o que você sente. Tome quando o corpo agradece: depois de uma refeição leve, no meio da manhã, ou antes de uma atividade que exige foco. E evite tomar por hábito, sem notar.",
        "Um bom plano é dois ou três cafés bem escolhidos, em horários espaçados, com o último antes do meio da tarde. Prestar atenção em cada um torna o ritual melhor do que tomar sem perceber ao longo do dia."
      ],
      "tryToday": [
        "Teste tomar o primeiro café depois do café da manhã.",
        "Defina o horário do seu último café.",
        "Observe a energia no check-in por uma semana."
      ]
    },
    "ritual-sem-celular": {
      "title": "Um café sem celular",
      "summary": "O que muda quando a xícara tem a sua atenção inteira.",
      "oneLine": "O café é um dos poucos momentos em que dá para não fazer nada além de beber.",
      "inApp": "É exatamente isso que o Flip & Brew propõe: virar o celular e deixar o café se fazer.",
      "body": [
        "Beber café olhando para a tela é uma forma de não estar nem no café, nem na tela. A atenção se divide, o sabor passa sem ser notado e a pausa não descansa. Um café sem celular dura pouco e devolve muito mais do que um café acompanhado de rolagem.",
        "Para tentar, deixe o celular virado para baixo, longe da mão, ou em outra mesa. Prepare o café com calma, cheire, olhe a cor e beba em pequenos goles. Se a vontade de pegar o celular aparecer, perceba e deixe passar: ela costuma durar menos de um minuto.",
        "Um café sem celular não precisa ser longo. Cinco minutos de atenção inteira valem mais que meia hora dividida. E quando acabar, você volta para o que precisa fazer com a cabeça um pouco mais arrumada."
      ],
      "tryToday": [
        "Tome o próximo café com o celular virado para baixo.",
        "Repare em três coisas: aroma, cor e primeiro gole.",
        "Perceba a vontade de pegar o celular e deixe passar."
      ]
    },
    "ritual-pausa": {
      "title": "A pausa que recarrega",
      "summary": "Por que pausas curtas, bem feitas, melhoram o foco.",
      "oneLine": "Descansar não é perder tempo. É o que mantém o tempo bom.",
      "inApp": "Cada copo no app é uma pausa de verdade. Os 5 a 10 minutos de um café também contam.",
      "body": [
        "Trabalhar sem parar parece produtivo, mas a atenção cai com o tempo. Pausas curtas e regulares ajudam o cérebro a se recuperar, e quem faz pausas costuma render melhor depois. O que importa é que a pausa realmente descanse, e olhar para outra tela não descansa.",
        "Uma boa pausa tem três ingredientes: sair da tarefa, mexer um pouco o corpo e deixar a mente solta. Levantar, olhar pela janela, preparar um café e beber com calma reúne os três. Dez minutos a cada uma ou duas horas já fazem diferença.",
        "Planeje a pausa antes de precisar dela. Um horário fixo para o café, longe da mesa, vira um ponto de referência no dia. E não a compense com trabalho depois: a pausa faz parte do trabalho, e não é um desvio dele."
      ],
      "tryToday": [
        "Marque duas pausas de café no seu dia.",
        "Faça cada uma longe da mesa e sem tela.",
        "Observe a diferença no foco depois."
      ]
    },
    "ritual-conversa": {
      "title": "Conversar de verdade, com um café",
      "summary": "Por que a mesa com café convida a ouvir.",
      "oneLine": "Uma xícara na mão e o celular longe tornam uma conversa mais fácil.",
      "inApp": "A comunidade do app vai nascer disso: gente que passa café e conversa de verdade.",
      "body": [
        "Estudos sobre conversas mostram que a simples presença de um celular na mesa, mesmo desligado, reduz a sensação de conexão e a qualidade do que é dito. Um café funciona ao contrário: dá às mãos o que fazer, dá um ritmo calmo e um motivo para ficar.",
        "Para uma boa conversa de café, deixe os celulares fora da mesa, pergunte e escute sem preparar a resposta, e aceite os silêncios. Um café curto, de verdade, vale mais do que um jantar com todo mundo olhando para a tela.",
        "Convide alguém de quem você gosta, e que você não vê há algum tempo. Combine um horário curto, de meia hora, e um lugar tranquilo. O simples gesto de chamar, sem pretexto, costuma ser o que a pessoa mais agradece."
      ],
      "tryToday": [
        "Convide alguém para um café esta semana.",
        "Deixem os celulares fora da mesa.",
        "Faça uma pergunta e escute até o fim."
      ]
    },
    "ritual-manha": {
      "title": "A manhã do café: um ritual de começar",
      "summary": "Como os primeiros minutos do dia mudam o resto.",
      "oneLine": "Como você começa a manhã costuma dizer como ela vai ser.",
      "inApp": "Se a primeira coisa da manhã é o café, e não o celular, o dia já começa do seu lado.",
      "body": [
        "Os primeiros minutos do dia têm um peso especial. Pegar o celular logo ao acordar enche a cabeça de notícias, mensagens e comparações antes mesmo de você acordar de verdade. Um ritual simples de manhã, como preparar o café, dá ao dia um começo escolhido por você.",
        "Um bom ritual tem poucos passos e é fácil de repetir: acordar, beber um copo de água, abrir a janela, moer o café, esperar a água, preparar e beber sem tela. Em dez a quinze minutos você começa o dia com calma e já fez algo por você.",
        "Se o celular costuma ser a primeira coisa que você pega, deixe-o carregando fora do quarto. E se o dia começa corrido, reduza o ritual a dois minutos, mas mantenha-o. O que importa é a repetição, não a duração."
      ],
      "tryToday": [
        "Deixe o celular longe da cama esta noite.",
        "Faça o café da manhã sem tela.",
        "Anote como o dia começou."
      ]
    },
    "ritual-trabalho": {
      "title": "O café como início de foco",
      "summary": "Usar o preparo do café como o sinal de que o trabalho profundo vai começar.",
      "oneLine": "Um gesto repetido avisa à cabeça que é hora de se concentrar.",
      "inApp": "Prepare o café, vire o celular e comece: é o mesmo gesto que o app propõe.",
      "body": [
        "Rituais curtos ajudam o cérebro a mudar de modo. O mesmo gesto, repetido antes de uma tarefa, vira um sinal. Moer o café, esperar a água e preparar uma xícara antes de começar a trabalhar cria uma passagem entre o que veio antes e o que vem agora.",
        "Um ritual de foco pode ser simples: escolher a tarefa mais importante do dia, preparar o café, fechar abas e avisos, virar o celular para baixo e começar. Quanto menos decisões depois do café, melhor: o objetivo é que a primeira coisa a ser feita já esteja pronta.",
        "Defina também o fim: quando o café acabar, faça uma pausa curta. O ritmo de uma xícara por bloco de trabalho, de 40 a 50 minutos, dá uma estrutura natural. E use o copo do app para marcar o tempo sem olhar para o relógio."
      ],
      "tryToday": [
        "Escolha a tarefa mais importante antes de preparar o café.",
        "Vire o celular e trabalhe até o fim da xícara.",
        "Faça uma pausa curta e recomece."
      ]
    },
    "ritual-atencao": {
      "title": "Atenção plena em uma xícara",
      "summary": "Um exercício de cinco minutos usando o café como âncora.",
      "oneLine": "Prestar atenção em uma coisa só já é uma forma de descansar.",
      "inApp": "O copo do app enche enquanto você pratica: ele é a âncora, e o celular é só um relógio.",
      "body": [
        "Atenção plena é notar o que está acontecendo agora, sem julgar. Um café é uma boa âncora, porque tem cheiro, calor, cor e sabor, e dura poucos minutos. Não precisa de incenso nem de silêncio perfeito: precisa só de cinco minutos e da intenção de estar ali.",
        "O exercício: segure a xícara com as duas mãos e sinta o calor. Cheire devagar. Olhe a cor e o vapor. Dê o primeiro gole e deixe o café ficar um instante na boca antes de engolir. Perceba o gosto mudar e o que fica depois. Quando a mente fugir, e ela vai fugir, volte ao café sem se cobrar.",
        "Praticar isso uma vez por dia ajuda a perceber a tensão do corpo e os pensamentos que rodam. Não resolve tudo, mas é um treino de voltar ao presente, que serve para o resto do dia. Se aparecerem pensamentos difíceis, é normal; se forem frequentes, converse com um profissional."
      ],
      "tryToday": [
        "Faça o exercício com o café de hoje.",
        "Volte ao café toda vez que a mente fugir.",
        "Anote o que você percebeu."
      ]
    },
    "ritual-solitude": {
      "title": "Café sozinho: solidão boa",
      "summary": "A diferença entre estar só e estar sozinho, e como o café ajuda.",
      "oneLine": "Estar a sós consigo mesmo é uma habilidade que se treina.",
      "inApp": "O copo do app é um café a sós: você, a xícara e o tempo.",
      "body": [
        "Solidão e isolamento não são a mesma coisa. Isolamento é estar só sem querer, e pesa. Solitude é escolher estar a sós, e pode ser um descanso. Quem aprende a ficar bem consigo mesmo costuma também se relacionar melhor, porque não busca companhia para fugir do silêncio.",
        "O café é um bom pretexto para a solitude. Uma mesa de canto, uma xícara e nada mais. Sem celular, sem leitura obrigatória, sem plano. Deixe os pensamentos aparecerem e passarem. Às vezes eles trazem uma ideia boa, às vezes só cansaço, e as duas coisas são úteis.",
        "Comece com dez minutos, uma vez por semana. Se for desconfortável, é normal: o desconforto costuma diminuir com a prática. Se a solidão for pesada e constante, não a enfrente sozinho: procure pessoas de confiança ou um profissional."
      ],
      "tryToday": [
        "Tome um café a sós, sem celular, por dez minutos.",
        "Deixe os pensamentos aparecerem sem ir atrás deles.",
        "Anote como você se sentiu ao final."
      ]
    },
    "ritual-presente": {
      "title": "Estar no presente: uma xícara de cada vez",
      "summary": "Por que o tempo só existe agora e o que o café ensina sobre isso.",
      "oneLine": "A xícara que você tem na mão é a única que existe agora.",
      "inApp": "O copo do app só avança no presente: cada minuto offline vale um minuto.",
      "body": [
        "A maior parte do sofrimento cotidiano vem do passado, que já foi, ou do futuro, que ainda não veio. O presente, o instante em que você respira, é o único em que dá para agir. A tradição estoica e muitas outras repetem essa ideia: o que está em suas mãos é este momento.",
        "O café ensina isso de forma simples. Uma xícara é feita, bebida e acabada. Não dá para beber a de ontem nem a de amanhã. Quando a gente bebe com atenção, o tempo parece esticar: cinco minutos viram um pequeno intervalo inteiro.",
        "Para praticar, escolha uma atividade por dia e faça só ela: beber o café, caminhar, ouvir alguém. Se a cabeça for para outro lugar, volte, sem culpa. É um músculo que fortalece pouco a pouco, e que melhora o que você sente do próprio tempo."
      ],
      "tryToday": [
        "Escolha uma atividade do dia para fazer por inteiro.",
        "Volte a ela sempre que a mente sair.",
        "Anote quando o tempo pareceu esticar."
      ]
    },
    "ritual-lento": {
      "title": "Café lento: o prazer de esperar",
      "summary": "Por que métodos demorados fazem parte do gosto.",
      "oneLine": "Algumas coisas boas só existem quando não se tem pressa.",
      "inApp": "O copo do app demora de propósito. A espera é parte do café.",
      "body": [
        "Existe um movimento de comida lenta, de moda lenta, e também de café lento. A ideia é simples: escolher métodos que pedem tempo, como o gotejar do phin, o coado de pano ou o cold brew, e aproveitar a espera em vez de tentar encurtá-la. O resultado costuma ser melhor, e o preparo também faz bem.",
        "A pressa treina a impaciência. Esperar uma água esfriar um pouco, observar o café pingar, não mexer no celular entre uma etapa e outra, tudo isso ensina a tolerar o intervalo. É um treino pequeno de uma habilidade que serve para filas, trânsito e conversas difíceis.",
        "Você não precisa ser lento o dia todo. Escolha um café por dia para ser lento: o da manhã, o da tarde, o do fim de semana. E use o tempo de espera para olhar pela janela, respirar ou só ficar parado, sem uma tarefa."
      ],
      "tryToday": [
        "Escolha um método lento para o café de hoje.",
        "Use a espera sem pegar o celular.",
        "Repare em como o tempo passa."
      ]
    },
    "est-amor-fati": {
      "title": "Amor fati: querer o que acontece",
      "summary": "Aceitar o que aconteceu não é se conformar, é parar de brigar com o fato.",
      "oneLine": "Você não escolhe o que acontece. Escolhe o que faz depois.",
      "inApp": "Um copo interrompido não é falha: é o que aconteceu, e o app registra para você aprender.",
      "body": [
        "Amor fati, ou amor ao destino, é uma expressão que Nietzsche popularizou, mas a ideia está no coração do estoicismo. Epicteto diz para não pedir que os acontecimentos sejam como queremos, e sim querer que sejam como são. Não é resignação passiva: é parar de gastar energia com o que já aconteceu para usá-la no que vem a seguir.",
        "Na prática, quando algo dá errado, a pergunta muda. Em vez de 'por que isso comigo', pergunta-se 'o que eu posso fazer com isso'. O obstáculo vira o caminho, como diz Marco Aurélio. Isso vale para um café que queimou, um dia perdido e problemas muito maiores.",
        "Um jeito de treinar é, ao fim do dia, escolher um contratempo e escrever o que ele permitiu: uma pausa, um aprendizado, uma conversa. Nem tudo tem lado bom, e não precisa ter. O objetivo é só reduzir o quanto a gente sofre por uma coisa que não dá para mudar."
      ],
      "tryToday": [
        "Escolha um contratempo de hoje.",
        "Escreva o que ele permitiu ou ensinou.",
        "Decida o próximo passo em uma frase."
      ]
    },
    "est-memento": {
      "title": "Memento mori: lembrar que o tempo acaba",
      "summary": "Por que pensar na finitude torna a vida mais leve e mais clara.",
      "oneLine": "Lembrar que o tempo é finito ajuda a escolher melhor o que fazer com ele.",
      "inApp": "Cada minuto offline que vira moeda é tempo escolhido, não perdido.",
      "body": [
        "Memento mori, 'lembra-te de que vais morrer', era uma prática dos estoicos. Não é para entristecer, mas para esclarecer. Sêneca dizia que não temos pouco tempo, e sim que desperdiçamos muito. Marco Aurélio se lembrava de que a vida é curta para não gastá-la com mesquinharia.",
        "A finitude funciona como filtro. Diante de um prazo, as pequenas preocupações perdem peso e as coisas importantes ficam claras: pessoas, trabalho com sentido, tempo livre. Muita gente relata que, depois de um susto de saúde ou de uma perda, passou a viver com mais atenção.",
        "Dá para praticar sem drama. Uma vez por semana, pergunte: se este ano fosse o último, o que eu manteria e o que eu largaria? Não é para decidir tudo de uma vez, só para perceber o que já não vale o seu tempo. E depois, tome um café com calma."
      ],
      "tryToday": [
        "Pergunte-se o que manteria e o que largaria.",
        "Escolha uma coisa pequena para largar esta semana.",
        "Faça algo que valha o seu tempo hoje."
      ]
    },
    "est-premeditatio": {
      "title": "Premeditatio malorum: ensaiar o que pode dar errado",
      "summary": "Imaginar o pior antes ajuda a agir com mais calma.",
      "oneLine": "Sofremos mais na imaginação. Por isso, vale usar a imaginação a nosso favor.",
      "inApp": "Antes de começar um copo, pense o que pode te puxar para o celular, e decida o que fazer.",
      "body": [
        "Premeditatio malorum, a premeditação dos males, é um exercício estoico: antes de começar algo, imaginar o que pode dar errado. Não é pessimismo nem fixação no pior. É uma preparação. Sêneca dizia que o que foi previsto machuca menos, porque perde o poder da surpresa.",
        "O exercício tem três passos. Imagine o que pode falhar em um plano, por exemplo, uma reunião difícil, uma viagem, um dia sem celular. Pense no que está ao seu alcance fazer se acontecer. E então siga em frente, sem remoer. O ensaio tira a ansiedade da incerteza.",
        "No app, você pode usá-lo antes de cada copo: 'o que pode me tirar daqui?'. Notificação, tédio, hábito. Deixe uma resposta pronta: respirar, tomar um gole, olhar pela janela. Quando o impulso vier, você já terá ensaiado o que fazer."
      ],
      "tryToday": [
        "Escolha um plano de amanhã e imagine o que pode falhar.",
        "Defina uma resposta para cada risco.",
        "Siga em frente sem remoer."
      ]
    },
    "est-visao-alto": {
      "title": "A visão de cima",
      "summary": "Olhar a sua vida de longe para ver as coisas no tamanho certo.",
      "oneLine": "Do alto, quase todo problema encolhe e quase toda pessoa fica mais próxima.",
      "inApp": "No Bem-estar, o resumo da semana é uma visão de cima do seu tempo.",
      "body": [
        "A visão de cima é um exercício que aparece em Marco Aurélio: imaginar-se subindo e olhando de lá o mundo, as cidades, as pessoas, as épocas. Visto do alto, o problema que parecia imenso vira um ponto minúsculo, e a pessoa que irritava vira apenas mais uma, com seus medos.",
        "Para praticar, feche os olhos por um minuto. Imagine seu corpo na cadeira, depois o cômodo, o prédio, a rua, a cidade, o país, o planeta. Depois traga de volta a questão que o preocupa e pergunte: daqui, em escala maior, quanto ela pesa? Muitas vezes, menos do que parecia.",
        "Isso não diminui o que importa: o que é importante continua importante, e o exercício ajuda a distinguir. Uma versão simples é olhar para uma semana inteira de uma vez, em vez de cada dia. O app faz isso por você no Bem-estar."
      ],
      "tryToday": [
        "Faça a visão de cima por um minuto.",
        "Traga uma preocupação e veja o tamanho dela de lá.",
        "Olhe a sua semana inteira no Bem-estar."
      ]
    },
    "est-diario": {
      "title": "Diário estoico: manhã e noite",
      "summary": "Um registro curto de manhã e de noite, no estilo de Sêneca e de Marco Aurélio.",
      "oneLine": "Escrever três linhas por dia faz o dia ficar menos solto.",
      "inApp": "O check-in de energia é um mini-diário: uma resposta por dia, com histórico no Bem-estar.",
      "body": [
        "Os estoicos escreviam. Marco Aurélio deixou as 'Meditações', notas para si mesmo. Sêneca descrevia um hábito: à noite, revisar o dia sem se punir, perguntando o que fez bem, em que errou e o que pode melhorar. Escrever dá forma ao que está solto na cabeça, e ver as coisas no papel tira a névoa.",
        "Um diário simples tem duas partes. De manhã: qual é a minha intenção hoje, e o que pode me tirar do rumo? À noite: o que fiz bem, onde errei e o que farei diferente amanhã? Três linhas bastam. A constância vale mais do que a quantidade.",
        "Ao longo das semanas, o diário mostra padrões: o que repete, o que melhora, o que cansa. Combine com o café: uma xícara, um caderno e cinco minutos. E leia, de vez em quando, o que você escreveu há um mês: costuma ser instrutivo."
      ],
      "tryToday": [
        "Escreva uma intenção para amanhã de manhã.",
        "À noite, revise o dia em três linhas.",
        "Releia as anotações da semana."
      ]
    },
    "est-raiva": {
      "title": "Raiva: o intervalo antes da resposta",
      "summary": "O que Sêneca ensinou sobre esperar antes de reagir.",
      "oneLine": "A raiva cresce no impulso. O intervalo a desmonta.",
      "inApp": "Um café é um intervalo natural: prepare-o antes de responder aquela mensagem.",
      "body": [
        "Sêneca escreveu um tratado inteiro sobre a ira. Para ele, a raiva não é um raio que cai de fora: nasce de um juízo, de achar que fomos ofendidos e que precisamos reagir já. O primeiro movimento, o calor no peito, é involuntário. O que vem depois, aceitar ou não a raiva, ainda é uma escolha.",
        "O melhor remédio, dizia ele, é o adiamento. Dar tempo ao tempo. Respirar, beber água, sair da sala, contar até dez. Quase sempre a raiva diminui com os minutos, e a resposta que sai depois é mais clara e mais justa. Mensagens escritas com raiva e não enviadas poupam muita dor de cabeça.",
        "Prepare um café quando sentir a raiva subir. O gesto de moer, esperar a água e servir ocupa as mãos e dá os minutos de que a cabeça precisa. Depois, pergunte: o que eu quero de verdade com esta resposta? E responda a isso."
      ],
      "tryToday": [
        "Quando a raiva subir, faça um café antes de responder.",
        "Escreva a resposta, mas só envie depois de meia hora.",
        "Pergunte o que você quer de verdade."
      ]
    },
    "est-virtudes": {
      "title": "As quatro virtudes e a xícara de cada dia",
      "summary": "Sabedoria, coragem, justiça e moderação em pequenos gestos.",
      "oneLine": "Virtude não é coisa grande. É o que se faz com as coisas pequenas.",
      "inApp": "Cada copo é uma chance de treinar a moderação: não precisa de mais, só de atenção.",
      "body": [
        "Para os estoicos, a vida boa é a vida de virtude, e as virtudes principais são quatro: sabedoria, saber o que é bom e o que não é; coragem, agir bem mesmo com medo; justiça, tratar os outros como merecem; e moderação, não se deixar levar pelos excessos. Elas se treinam no dia a dia, não em grandes gestos.",
        "No cotidiano com café, a moderação aparece em saber a hora de parar. A sabedoria, em notar o que o corpo pede. A coragem, em escolher um café sem celular e sentir o incômodo de ficar parado. A justiça, em servir o outro primeiro, ou em pagar um preço justo pelo grão e por quem o cultiva.",
        "Escolha uma virtude por semana e procure uma pequena prática dela por dia. Ao fim da noite, pergunte: onde agi com esta virtude hoje? Onde não? Não é cobrança, é atenção. Com o tempo, o caráter se forma assim, uma xícara de cada vez."
      ],
      "tryToday": [
        "Escolha uma virtude para esta semana.",
        "Procure um gesto pequeno que a pratique.",
        "À noite, anote onde você a viveu."
      ]
    },
    "est-impressoes": {
      "title": "Impressões: o espaço entre o fato e a reação",
      "summary": "Epicteto e a pausa que muda o que sentimos.",
      "oneLine": "Entre o que acontece e o que fazemos, existe um intervalo. É ali que mora a liberdade.",
      "inApp": "O botão de pegar o celular é uma reação. O copo do app é o intervalo.",
      "body": [
        "Epicteto ensinava que não são as coisas que nos perturbam, mas os julgamentos que fazemos delas. Quando algo acontece, recebemos uma impressão: 'isso é terrível', 'isso é uma ofensa'. A impressão chega sozinha. O que podemos fazer é examiná-la antes de aceitá-la.",
        "A prática é uma pausa curta, com uma pergunta: 'isso é uma impressão, não necessariamente a realidade. O que de fato aconteceu? O que é apenas a minha interpretação?' Separar o fato do julgamento costuma reduzir a intensidade da reação, e abre espaço para escolher uma resposta.",
        "Treine em coisas pequenas: um trânsito parado, uma mensagem seca, uma notificação. Sinta o impulso e nomeie: 'estou tendo a impressão de que...'. Depois decida. Quanto mais você faz isso, mais o intervalo cresce, e a vida fica menos dirigida pelos gatilhos."
      ],
      "tryToday": [
        "Nomeie uma impressão de hoje: 'estou tendo a impressão de que...'.",
        "Separe o fato da interpretação.",
        "Decida a resposta depois da pausa."
      ]
    },
    "est-tempo": {
      "title": "Seu tempo é o seu único bem",
      "summary": "Sêneca e o inventário das horas.",
      "oneLine": "Ninguém pode devolver o seu tempo. Por isso ele é o que você deve proteger primeiro.",
      "inApp": "Cada minuto offline é um minuto reclamado. O app só conta o tempo que você escolheu.",
      "body": [
        "Na primeira de suas cartas, Sêneca pede a Lucílio que reclame o seu tempo para si. Ele nota que as pessoas guardam o dinheiro e as posses com cuidado, mas distribuem o tempo sem contar, com quem pede e para o que for. O tempo, dizia, é a única coisa que realmente nos pertence, e a única que não se devolve.",
        "Um exercício é fazer um inventário: ao fim do dia, anotar onde o tempo foi. Trabalho, descanso, pessoas, telas. Sem culpa, só observação. Muitos descobrem, com surpresa, horas que não escolheram, rolagem sem fim, reuniões sem pauta, urgências dos outros.",
        "Depois, proteja o que é seu: um bloco de tempo por dia sem telas, uma recusa gentil a algo que não importa, um café sem pressa. O que você dá ao tempo, ele devolve em atenção, e é isso que o app mede: minutos escolhidos, um a um."
      ],
      "tryToday": [
        "Faça um inventário do seu dia, sem culpa.",
        "Escolha um bloco de tempo para proteger.",
        "Diga um não gentil a algo que não importa."
      ]
    },
    "anti-hormese": {
      "title": "Hormese: o estresse na dose certa",
      "summary": "Por que um pouco de desconforto fortalece e demais quebra.",
      "oneLine": "Uma dose pequena de estresse faz o corpo e a mente ficarem mais fortes.",
      "inApp": "Os copos longos do app são um desconforto pequeno e voluntário: ficar sem o celular e crescer com isso.",
      "body": [
        "Hormese é o fenômeno em que uma dose pequena de algo que seria nocivo em excesso traz benefício. O exercício é o exemplo mais claro: levantar peso estressa o músculo, que se recupera mais forte. Jejum curto, frio breve e esforço intelectual seguem a mesma lógica: um estresse pontual provoca uma resposta que deixa o sistema melhor.",
        "O ponto central é a dose. Pouco demais não estimula, demais machuca. A zona útil fica um pouco acima do conforto e bem abaixo do limite. E o descanso faz parte: a força aparece na recuperação, não durante o esforço. Quem treina todo dia sem descansar não melhora, só se desgasta.",
        "Para uma rotina de bem-estar, a ideia é aplicar pequenos estresses voluntários: dez minutos sem celular, um copo inteiro sem abrir o app, uma caminhada com chuva fina. Aumente aos poucos e descanse. A antifragilidade é construída em doses."
      ],
      "tryToday": [
        "Escolha um desconforto pequeno e voluntário para hoje.",
        "Aumente um pouco na próxima semana.",
        "Garanta um descanso depois do esforço."
      ]
    },
    "anti-halteres": {
      "title": "A estratégia dos halteres",
      "summary": "Segurança de um lado, risco pequeno do outro, nada no meio.",
      "oneLine": "Proteja o essencial e arrisque pouco em coisas de ganho grande.",
      "inApp": "O app protege o seu tempo básico e deixa espaço para experimentar cafeteiras e rotinas novas.",
      "body": [
        "A estratégia dos halteres, de Taleb, divide os recursos em dois extremos: a maior parte em algo muito seguro e uma parte pequena em apostas de risco alto e ganho grande. Evita-se o meio, onde se arrisca bastante por um retorno modesto. O pior que pode acontecer é perder a parte pequena, e o melhor não tem teto.",
        "Aplicada ao tempo e à rotina, pode ser assim: um núcleo estável, como horário de sono, uma caminhada e um café sem tela, que você não negocia; e uma fatia de experimentação, como um curso estranho, um método novo, uma conversa com quem você não conhece. A maior parte falha, e tudo bem. Uma ou duas mudam algo.",
        "Para o café, o equivalente é manter o seu café de todo dia e, uma vez por semana, provar algo muito diferente. O risco é perder uma xícara. O ganho possível é descobrir um novo favorito. Poucas apostas, baratas, e muita curiosidade."
      ],
      "tryToday": [
        "Defina o seu núcleo estável da semana.",
        "Reserve uma pequena fatia para experimentar.",
        "Prove um café muito diferente do habitual."
      ]
    },
    "anti-opcoes": {
      "title": "Opcionalidade: o direito de escolher depois",
      "summary": "Manter portas abertas custa pouco e vale muito.",
      "oneLine": "Uma opção é a liberdade de agir sem a obrigação de agir.",
      "inApp": "Ter várias cafeteiras e xícaras é uma forma de opcionalidade: você escolhe conforme o dia pede.",
      "body": [
        "Uma opção dá o direito, mas não a obrigação, de fazer algo no futuro. Em finanças, é um contrato; na vida, é qualquer situação em que você pode aproveitar um ganho se ele aparecer e ignorar se não. Taleb considera a opcionalidade uma das fontes da antifragilidade: quem tem opções ganha com a variação e a incerteza.",
        "Na prática, opções são coisas como ter dinheiro de reserva, aprender uma habilidade extra, manter contatos, ter mais de um jeito de resolver o mesmo problema. O custo é pequeno e regular, e o benefício aparece quando as coisas mudam. É por isso que quem diversifica as habilidades costuma se virar melhor em tempos incertos.",
        "No cotidiano, mantenha portas abertas quando o custo for baixo: um curso curto, uma conversa a mais, um método novo. Evite compromissos longos e irreversíveis com pouca informação. E quando uma opção valer a pena, exerça-a sem remorso."
      ],
      "tryToday": [
        "Liste duas opções baratas que você pode abrir.",
        "Adie um compromisso irreversível por uma semana.",
        "Aprenda algo pequeno fora da sua área."
      ]
    },
    "anti-redundancia": {
      "title": "Redundância: a folga que salva",
      "summary": "Por que ter um pouco de sobra torna tudo mais resistente.",
      "oneLine": "A eficiência total é frágil. Um pouco de folga é seguro.",
      "inApp": "O desconto das cafeteiras premia a constância, e a folga no dia deixa espaço para ela.",
      "body": [
        "Redundância é ter mais do que o estritamente necessário: dois rins, um pneu estepe, uma reserva de dinheiro. Do ponto de vista da eficiência, parece desperdício. Mas é ela que permite continuar quando algo falha. Sistemas sem folga, otimizados até o limite, quebram com o primeiro imprevisto.",
        "Na rotina, redundância é deixar margem. Sair com mais tempo do que o trajeto pede, ter uma refeição simples pronta, dois horários possíveis para a mesma tarefa, um plano B para o dia ruim. Uma agenda 100% cheia não tem como absorver um atraso, e vira estresse.",
        "Para o hábito do café offline, vale o mesmo: tenha um horário alternativo se o primeiro falhar e aceite o copo curto como vitória em dia corrido. A folga não é fraqueza, é o que mantém o hábito de pé quando a vida aperta."
      ],
      "tryToday": [
        "Deixe 20% de folga na agenda de amanhã.",
        "Tenha um horário alternativo para o seu café offline.",
        "Prepare um plano B para o dia ruim."
      ]
    },
    "anti-erros": {
      "title": "Errar barato e aprender rápido",
      "summary": "Pequenos erros como informação, não como derrota.",
      "oneLine": "Erros pequenos e frequentes ensinam mais que um acerto sorteado.",
      "inApp": "O copo interrompido rende o proporcional e vira dado: é errar barato.",
      "body": [
        "Em sistemas antifrágeis, os erros pequenos são combustível. Quem tenta muitas coisas pequenas e aprende com cada falha avança mais rápido do que quem espera acertar de primeira. É a lógica da tentativa e erro: cada erro barato elimina um caminho e mostra o próximo.",
        "A condição é que o erro seja pequeno e reversível. Errar em um café é barato. Errar em uma decisão enorme e irreversível não é. Por isso o truque é transformar decisões grandes em uma série de passos pequenos, que dão feedback antes de você ter se comprometido demais.",
        "Mude a relação com o erro: em vez de 'falhei', pergunte 'o que isso me ensinou?'. Anote o que tentou e o que viu. Com o tempo, você acumula um conjunto de erros úteis que ninguém mais tem, e é isso que vira experiência."
      ],
      "tryToday": [
        "Tente uma coisa nova e pequena esta semana.",
        "Anote o que deu errado e o que ensinou.",
        "Troque 'falhei' por 'o que aprendi'."
      ]
    },
    "anti-treino": {
      "title": "Sobrecarga progressiva: crescer aos poucos",
      "summary": "Como aumentar o desafio sem quebrar.",
      "oneLine": "Quem aumenta um pouco por vez chega mais longe que quem tenta tudo de uma vez.",
      "inApp": "As metas do app crescem com você: de meia hora a quatro horas offline, no seu ritmo.",
      "body": [
        "A sobrecarga progressiva é o princípio do treino: aumentar a carga um pouco além do que o corpo já faz, esperar a adaptação e repetir. Vale para músculos, para corrida, para o estudo e para hábitos. O que mantém o processo seguro é o passo pequeno e o descanso entre os degraus.",
        "Aplicando ao tempo offline: se hoje você fica meia hora longe do celular, não pule para quatro horas. Suba para quarenta minutos, depois uma hora, e só então avance. Se uma semana for ruim, volte um degrau sem culpa. O objetivo é construir uma base que aguente a vida real.",
        "Use a meta diária do app como degrau: escolha uma meta que seja um pouco desconfortável, não impossível. Quando ela ficar fácil por duas semanas, suba. É assim que um hábito frágil vira um hábito robusto e, com sorte, antifrágil."
      ],
      "tryToday": [
        "Defina uma meta offline um pouco acima da atual.",
        "Mantenha por duas semanas antes de subir.",
        "Se falhar, volte um degrau, sem culpa."
      ]
    },
    "dig-tela": {
      "title": "Tempo de tela: quanto é demais?",
      "summary": "O que importa mais do que o número de horas.",
      "oneLine": "Menos importante que quanto tempo é o que você faz com ele e o que deixa de fazer.",
      "inApp": "O Bem-estar mostra o seu tempo de tela, para você olhar o número sem julgamento.",
      "body": [
        "Não existe um número mágico de horas de tela que sirva para todo mundo. O que as pesquisas apontam é que o que mais pesa é o tipo de uso e o que ele substitui. Usar a tela para falar com alguém querido ou aprender algo é diferente de rolar sem fim. E o problema maior costuma ser o que a tela tira: sono, movimento e conversas.",
        "Sinais de que o uso passou do ponto: pegar o celular sem decidir, sentir ansiedade quando ele está longe, perder a hora, dormir pior, deixar de fazer coisas de que gosta. Sinais de uso saudável: você decide quando usar, e para quê, e consegue parar sem esforço.",
        "Comece observando, sem se cobrar. Veja no Bem-estar quantas vezes você desbloqueia por dia e em que horário. Depois escolha uma pequena mudança, como deixar o celular fora do quarto à noite, e acompanhe o efeito. Mudanças pequenas e mantidas valem mais que grandes promessas."
      ],
      "tryToday": [
        "Olhe o seu tempo de tela e os desbloqueios, sem julgar.",
        "Escolha uma mudança pequena para esta semana.",
        "Compare o número daqui a sete dias."
      ]
    },
    "dig-rolagem": {
      "title": "Rolagem infinita: por que é tão difícil parar",
      "summary": "Como os feeds foram desenhados para não terem fim.",
      "oneLine": "Um feed sem fim não dá o sinal de parar. É preciso criar o seu.",
      "inApp": "O copo do app tem um fim visível: quando enche, acabou. É o oposto do feed.",
      "body": [
        "Muitos aplicativos são feitos para durar. Não há fim de página, o conteúdo novo aparece sozinho e as recompensas, como curtidas e novidades, chegam em intervalos imprevisíveis. Esse tipo de recompensa variável é conhecido por prender a atenção, e por isso é difícil parar mesmo quando você quer.",
        "Parar não é questão de fraqueza. É resistir a algo desenhado para ser resistente. A saída é criar fricção e fins artificiais: definir um tempo antes de abrir, usar um temporizador, tirar o aplicativo da tela inicial, desligar o preenchimento automático e sair da conta quando terminar.",
        "Outra estratégia é substituir: quando a vontade de rolar aparecer, tenha uma alternativa pronta, como beber um café, olhar pela janela ou ler duas páginas. A vontade passa em poucos minutos se você não a alimenta. Com a prática, o intervalo entre o impulso e a ação cresce."
      ],
      "tryToday": [
        "Tire o aplicativo que mais rola da tela inicial.",
        "Defina um temporizador antes de abrir.",
        "Tenha uma alternativa pronta para a vontade."
      ]
    },
    "dig-multitarefa": {
      "title": "Multitarefa: o mito do cérebro que faz tudo",
      "summary": "Por que alternar entre tarefas cobra um preço.",
      "oneLine": "O cérebro não faz duas coisas exigentes ao mesmo tempo. Ele alterna, e cada troca custa.",
      "inApp": "O copo do app é uma tarefa só: ficar offline. Uma coisa de cada vez.",
      "body": [
        "Quando achamos que estamos fazendo duas coisas ao mesmo tempo, quase sempre estamos alternando rapidamente entre elas. Cada troca gasta tempo e energia, e deixa um resíduo de atenção na tarefa anterior. Estudos mostram que a multitarefa em atividades exigentes aumenta os erros e demora mais do que fazer uma de cada vez.",
        "As interrupções agravam isso. Depois de uma notificação, pode levar vários minutos para voltar ao nível de concentração anterior. Um dia de trabalho com dezenas de interrupções deixa pouco tempo de foco real, e a sensação de cansaço sem ter feito o importante.",
        "Para mudar, agrupe as tarefas parecidas, deixe blocos sem interrupção, desligue notificações e feche o que não vai usar. Combine com café: um bloco de 40 minutos, uma tarefa, celular virado. E use a pausa para o que for urgente em vez de deixar as coisas invadirem o bloco."
      ],
      "tryToday": [
        "Escolha uma tarefa só para o próximo bloco de 40 minutos.",
        "Feche abas e desligue as notificações.",
        "Resolva as mensagens só na pausa."
      ]
    },
    "dig-fronteiras": {
      "title": "Fronteiras digitais: onde o celular não entra",
      "summary": "Criar lugares e horas sem tela, sem depender de força de vontade.",
      "oneLine": "É mais fácil mudar o ambiente do que a si mesmo.",
      "inApp": "O app foi feito para criar um horário sem celular. Combine com um lugar.",
      "body": [
        "Força de vontade cansa. O que funciona melhor é mudar o ambiente para que o comportamento certo fique mais fácil. Fronteiras digitais são regras simples de lugar e de hora: o celular não vai para a mesa de jantar, para a cama, para o banheiro, para a primeira hora da manhã.",
        "Comece com uma só. A mais comum e eficaz é carregar o celular fora do quarto e usar um despertador comum. Outras: um cesto na entrada de casa para guardar o celular ao chegar, um horário fixo para as redes sociais, notificações só de pessoas.",
        "Combine a regra com o seu café: o café da manhã e o da tarde sem celular. Conte às pessoas que convivem com você, para que o acordo seja de todos, e não só seu. Fronteiras duram mais quando os outros as respeitam também."
      ],
      "tryToday": [
        "Escolha um lugar da casa sem celular.",
        "Carregue o celular fora do quarto esta noite.",
        "Combine a regra com quem mora com você."
      ]
    },
    "dig-fome": {
      "title": "Fome de novidade: o hábito de checar",
      "summary": "Por que olhamos o celular sem querer nada.",
      "oneLine": "Checar o celular costuma ser um pequeno alívio do tédio, e o tédio é o gatilho.",
      "inApp": "O registro do que interrompe o copo, no Resultado, mostra quanto o tédio puxa.",
      "body": [
        "Muita gente pega o celular sem ter um motivo. É um gesto automático para preencher um instante vazio. O cérebro gosta de novidade, e cada checada tem a chance de trazer algo novo. Com o tempo, vira um hábito: um gatilho (tédio, espera, desconforto), uma ação (pegar o celular) e uma pequena recompensa.",
        "Para mudar, o primeiro passo é notar o gatilho. Quando a mão for ao celular, pergunte: o que eu estou sentindo agora? Cansaço, tédio, ansiedade, solidão? Nomear ajuda a escolher. O segundo passo é ter uma resposta alternativa, como respirar fundo, esticar o corpo ou beber água.",
        "O tédio, aliás, é útil: é o espaço onde a mente se organiza e onde surgem ideias. Aprender a ficar no tédio por um minuto, sem preencher, é um treino valioso. Um café sem tela é um bom lugar para isso. No Resultado do app, anote o que interrompeu o copo: é a pista do seu gatilho."
      ],
      "tryToday": [
        "Perceba o que você sente antes de pegar o celular.",
        "Tenha uma alternativa: respirar, esticar ou beber água.",
        "Fique um minuto no tédio, sem preencher."
      ]
    },
    "sleep-rotina": {
      "title": "Rotina de sono: o que mais ajuda",
      "summary": "Horário fixo, ambiente e hábitos simples que melhoram a noite.",
      "oneLine": "O sono responde à regularidade mais do que a qualquer truque.",
      "inApp": "O Bem-estar mostra o seu tempo offline à noite. Uma boa noite começa com a tela longe.",
      "body": [
        "O corpo funciona por ritmos. Dormir e acordar em horários parecidos todos os dias, inclusive nos fins de semana, é uma das medidas que mais ajudam o sono. O relógio interno aprende a hora de ficar com sono e a de acordar, e o sono fica mais profundo e contínuo.",
        "Pequenos ajustes ajudam: quarto escuro, silencioso e fresco; cama só para dormir; luz mais fraca na última hora; evitar refeições pesadas, álcool e cafeína tarde; e deixar o celular fora do alcance. Uma rotina curta antes de deitar, como um banho, uma leitura leve e uma respiração lenta, avisa ao corpo que vai desacelerar.",
        "Se você não pegar no sono em cerca de 20 minutos, levante, faça algo calmo com pouca luz e volte quando o sono vier. Insônia frequente, ronco forte ou cansaço constante podem ter causas que precisam de avaliação médica. Este texto é informativo e não substitui o cuidado profissional."
      ],
      "tryToday": [
        "Defina um horário de dormir e de acordar para a semana.",
        "Deixe o celular longe da cama esta noite.",
        "Crie uma rotina curta de dez minutos antes de deitar."
      ]
    },
    "sleep-luz": {
      "title": "Luz: o relógio do corpo",
      "summary": "Como a luz do dia e a da noite regulam o sono.",
      "oneLine": "A luz é o principal sinal que o corpo usa para saber que horas são.",
      "inApp": "Cada hora offline à noite poupa o seu sono da luz azul da tela.",
      "body": [
        "O corpo usa a luz para acertar o relógio interno. A luz forte da manhã avisa que o dia começou, e ajuda a dar sono na hora certa à noite. Por isso, cinco a quinze minutos ao ar livre perto de acordar são uma das medidas mais simples para melhorar o sono. Mesmo em dia nublado, a luz de fora é muito mais forte que a de dentro.",
        "À noite acontece o contrário: a luz forte e azulada, como a das telas e de algumas lâmpadas, pode atrasar a liberação de melatonina e a sensação de sono. Reduzir a luz na última hora e usar luz quente e fraca no quarto ajuda. Telas com filtro ajudam um pouco, mas o conteúdo também mantém a mente ativa.",
        "Um plano simples: sair para a luz natural de manhã, e à noite apagar as luzes fortes, deixar o celular de lado uma hora antes e dormir no escuro. Para quem trabalha à noite, o ajuste é mais difícil, e vale conversar com um profissional sobre o melhor jeito."
      ],
      "tryToday": [
        "Fique 10 minutos ao ar livre nesta manhã.",
        "Diminua as luzes da casa na última hora.",
        "Deixe o celular de lado uma hora antes de dormir."
      ]
    },
    "sleep-cochilo": {
      "title": "Cochilo e café: o cochilo com cafeína",
      "summary": "Quando um cochilo curto ajuda e o truque de tomar café antes dele.",
      "oneLine": "Um cochilo curto, no horário certo, recarrega sem atrapalhar a noite.",
      "inApp": "Se a tarde pesar, um cochilo e um café curto podem salvar o dia, sem passar das 15h.",
      "body": [
        "Um cochilo de 10 a 20 minutos no começo da tarde, em geral entre 13 e 15 horas, costuma melhorar o estado de alerta sem deixar aquela sensação pesada de quem dormiu demais. Cochilos longos, de mais de 30 minutos, podem causar inércia do sono: sonolência e confusão ao acordar. Cochilos tarde demais atrapalham o sono da noite.",
        "Existe um truque conhecido como cochilo com cafeína: tomar um café curto logo antes de deitar para um cochilo de cerca de 20 minutos. A cafeína leva uns 20 a 30 minutos para fazer efeito, então ela começa a agir quando você acorda, somando-se ao descanso. Funciona para algumas pessoas, e não para outras.",
        "Para cochilar bem: lugar escuro e silencioso, alarme tocando em 20 minutos, celular longe de ver. Se você precisa de cochilos longos todos os dias, ou sente sono demais mesmo dormindo bem, vale conversar com um profissional de saúde. Este texto é informativo e não substitui orientação médica."
      ],
      "tryToday": [
        "Teste um cochilo de 20 minutos, com alarme.",
        "Experimente tomar um café curto antes dele.",
        "Evite cochilar depois das 15 horas."
      ]
    },
    // gen:articles:end
  },
  "practices": {
    "tedio": {
      "title": "Aceite o tédio por dez minutos, sem tela.",
      "text": "Pequenos desconfortos escolhidos treinam a calma que você precisa quando o dia aperta."
    },
    "janela": {
      "title": "Olhe pela janela por cinco minutos.",
      "text": "Sem celular, sem música. Só ver o que está lá fora e perceber o que a cabeça faz."
    },
    "caminhada": {
      "title": "Caminhe quinze minutos sem fone.",
      "text": "Ouça o que está em volta. A caminhada sem estímulo é um dos treinos mais simples de atenção."
    },
    "carta": {
      "title": "Escreva à mão três linhas sobre o seu dia.",
      "text": "Sêneca escrevia cartas para pensar. Três linhas já separam o que aconteceu do que você contou a si mesmo."
    },
    "refeicao": {
      "title": "Faça uma refeição sem tela.",
      "text": "Mastigue devagar e repare no sabor. A refeição deixa de ser um intervalo entre vídeos."
    },
    "agua": {
      "title": "Tome um copo de água antes de pegar o celular.",
      "text": "O gesto cria uma pausa entre o impulso e a ação."
    },
    "controle": {
      "title": "Liste o que depende e o que não depende de você.",
      "text": "Duas colunas em um papel. Gaste a energia só na primeira."
    },
    "respirar": {
      "title": "Respire fundo dez vezes antes de responder uma mensagem.",
      "text": "Se ainda parecer urgente, responda. Muitas vezes a urgência diminui."
    }
  },
  "items": {
    "v60": {
      "name": "Coado V60",
      "blurb": "Limpo e leve. Enche o copo em 45 minutos."
    },
    "press": {
      "name": "Prensa francesa",
      "blurb": "Corpo cheio. Pede uma hora inteira."
    },
    "moka": {
      "name": "Moka italiana",
      "blurb": "Forte e rápida. 30 minutos."
    },
    "chemex": {
      "name": "Chemex",
      "blurb": "Para quem aguenta 75 minutos."
    },
    "cloth": {
      "name": "Coador de pano",
      "blurb": "O clássico da casa da avó. 55 minutos."
    },
    "melitta": {
      "name": "Coador Melitta",
      "blurb": "Simples e certeiro. 40 minutos."
    },
    "aeropress": {
      "name": "AeroPress",
      "blurb": "Pressão e pouca espera. 35 minutos."
    },
    "turkish": {
      "name": "Cafeteira turca",
      "blurb": "Café curto e denso, na fervura lenta. 20 minutos."
    },
    "siphon": {
      "name": "Sifão",
      "blurb": "Vidro, vapor e paciência. 50 minutos."
    },
    "mugg": {
      "name": "Caneca verde-musgo",
      "blurb": "Esmaltada, cor de trilha."
    },
    "mugr": {
      "name": "Caneca terracota",
      "blurb": "Barro queimado, quente na mão."
    },
    "mugk": {
      "name": "Caneca preta fosca",
      "blurb": "Discreta, para o café de madrugada."
    },
    "cupb": {
      "name": "Xícara cobalto",
      "blurb": "Porcelana com faixa azul."
    },
    "cupg": {
      "name": "Xícara oliva",
      "blurb": "Porcelana com faixa verde-oliva."
    },
    "cupo": {
      "name": "Xícara ocre",
      "blurb": "Porcelana com faixa dourada fosca."
    },
    "camp": {
      "name": "Caneca de acampamento",
      "blurb": "Série Montanha. Esmalte branco, borda azul, manchas de uso."
    },
    "peak": {
      "name": "Xícara Pico",
      "blurb": "Série Montanha. Uma crista no horizonte da xícara."
    },
    "summit": {
      "name": "Caneca Cume",
      "blurb": "Série Montanha. Escura como a noite antes da subida."
    },
    "phin": {
      "name": "Filtro phin",
      "blurb": "Vietnamita, gota a gota. 50 minutos."
    },
    "drip": {
      "name": "Cafeteira elétrica",
      "blurb": "Aperta e vai. 40 minutos."
    },
    "coldbrew": {
      "name": "Cold brew",
      "blurb": "Frio e paciente. 90 minutos."
    },
    "capsule": {
      "name": "Máquina de cápsula",
      "blurb": "Prática e rápida, sem cerimônia. 15 minutos."
    },
    "espresso": {
      "name": "Máquina de espresso",
      "blurb": "Pressão de balcão. 25 minutos."
    },
    "paper": {
      "name": "Copo de papel",
      "blurb": "Para levar. Simples e honesto."
    },
    "americano": {
      "name": "Copo americano",
      "blurb": "O copo transparente de balcão, clássico do cafezinho."
    },
    "bowl": {
      "name": "Tigela de café com leite",
      "blurb": "Para segurar com as duas mãos."
    },
    "irish": {
      "name": "Caneca de vidro",
      "blurb": "Com alça, para ver o café por dentro."
    },
    "double": {
      "name": "Copo de parede dupla",
      "blurb": "Esquenta pouco a mão e mostra o café."
    },
    "travel": {
      "name": "Copo térmico",
      "blurb": "Mantém quente na estrada."
    },
    "night-moon": {
      "name": "Xícara Lua",
      "blurb": "Série Noturna. Para o café depois da meia-noite."
    },
    "night-star": {
      "name": "Caneca Estrela",
      "blurb": "Série Noturna. Escura, com uma estrela só."
    },
    "night-comet": {
      "name": "Copo Cometa",
      "blurb": "Série Noturna. Vidro com uma faixa de céu."
    },
    "bot-americano": {
      "name": "Americano do Botequim",
      "blurb": "Série Botequim. Faixa vermelha, balcão de esquina."
    },
    "bot-xicara": {
      "name": "Xicrinha do Botequim",
      "blurb": "Série Botequim. A xícara do cafezinho de balcão."
    },
    "bot-esmaltada": {
      "name": "Esmaltada do Botequim",
      "blurb": "Série Botequim. Esmalte branco, borda vermelha."
    },
    "gold-cup": {
      "name": "Xícara Ouro",
      "blurb": "Série Ouro. Faixa dourada de verdade."
    },
    "gold-mug": {
      "name": "Caneca Ouro",
      "blurb": "Série Ouro. Brilho de dia de festa."
    },
    "gold-glass": {
      "name": "Copo Ouro",
      "blurb": "Série Ouro. Vidro com fio dourado."
    },
    "pack-extraforte": {
      "name": "Café Extraforte",
      "blurb": "Torra bem escura e sabor marcante. Rende poucas moedas."
    },
    "pack-tradicional": {
      "name": "Café Tradicional",
      "blurb": "O pacote de todo dia. Rende um pouco mais."
    },
    "pack-superior": {
      "name": "Café Superior",
      "blurb": "Grãos mais selecionados, mais doce e limpo."
    },
    "pack-gourmet": {
      "name": "Café Gourmet",
      "blurb": "Só grãos de qualidade e torra cuidadosa. Rende bem mais."
    },
    "pack-especial": {
      "name": "Café Especial",
      "blurb": "O melhor que existe: nota alta e origem rastreada. Rende muito mais."
    },
    "club-cor": {
      "name": "Caneca Preta e Branca",
      "blurb": "Cores da Torcida. Preta, com faixas brancas."
    },
    "club-spfc": {
      "name": "Caneca Vermelha, Branca e Preta",
      "blurb": "Cores da Torcida. Três cores em faixas."
    },
    "club-pal": {
      "name": "Caneca Verde e Branca",
      "blurb": "Cores da Torcida. Verde, com um fio branco."
    },
    "club-san": {
      "name": "Caneca Branca e Preta",
      "blurb": "Cores da Torcida. Branca, com a faixa preta."
    },
    "club-fla": {
      "name": "Caneca Rubro-Negra",
      "blurb": "Cores da Torcida. Listras vermelhas e pretas."
    },
    "club-xv": {
      "name": "Caneca Listrada Preta e Branca",
      "blurb": "Cores da Torcida. Listras verticais."
    },
    "uni-galaxy": {
      "name": "Caneca Galáxia",
      "blurb": "Série Universo. Um redemoinho de estrelas."
    },
    "uni-saturn": {
      "name": "Caneca Saturno",
      "blurb": "Série Universo. Com anel e tudo."
    },
    "uni-eclipse": {
      "name": "Caneca Eclipse",
      "blurb": "Série Universo. A sombra e a coroa de luz."
    },
    "uni-nebula": {
      "name": "Caneca Nebulosa",
      "blurb": "Série Universo. Rosa e azul, onde nascem estrelas."
    },
    "cup": {
      "name": "Xícara de porcelana",
      "blurb": "A primeira da prateleira."
    },
    "tiny": {
      "name": "Xícara de espresso",
      "blurb": "Pequena, para o café curto."
    },
    "mug": {
      "name": "Caneca âmbar",
      "blurb": "Esmaltada, cor de caramelo."
    },
    "mugb": {
      "name": "Caneca petróleo",
      "blurb": "Azul esverdeado, bem fria na mão."
    },
    "stoic-ep": { "name": "Xícara Epicteto", "blurb": "Verde-musgo, para lembrar: algumas coisas dependem de nós." },
    "stoic-sq": { "name": "Xícara Sêneca", "blurb": "Bordô, para lembrar: enquanto adiamos, a vida passa." },
    "stoic-ma": { "name": "Xícara Marco Aurélio", "blurb": "Azul-marinho, para lembrar: o que está no caminho se torna o caminho." },
    "glass": {
      "name": "Copo de latte",
      "blurb": "Vidro com camadas de leite."
    }
  }
};

# ADR-0033 · Tempo offline automático, ranking sem toque, avisos e moedas sem teto

**Status:** Aceita · **Data:** 2026-12-05 · **Substitui em parte:** ADR-0007 (os números de uso não saem do aparelho), ADR-0023 (teto de 60 moedas por dia e "o tempo bloqueado não vira registro") · **Complementa:** ADR-0022, ADR-0029

## Contexto
O dono testou e o tempo com o celular guardado não aparecia em lugar nenhum: só virava moeda, só para dias fechados e só quando o Início era aberto. O ranking da semana contava apenas copos e **só era enviado quando a pessoa abria a aba Ranking**, então ficava vazio. A conta do Android tinha ainda dois erros: tela acesa na tela de bloqueio contava como uso, e um dia em que ninguém tocou no celular não tinha eventos e era descartado.

## Decisão

### Como se conta (Android)
- O módulo `usage-stats` devolve só os **eventos de tela** (ligou, apagou, bloqueou, desbloqueou, desligou, ligou o aparelho). A conta é JavaScript puro, com testes (`src/lib/screenEvents.ts`).
- **Uso** é tela ligada **e destravada**. Olhar a hora ou uma notificação na tela de bloqueio conta como offline.
- Um dia é considerado se há evento de tela **anterior à meia-noite dele** (`tracked`). Assim a manhã sem tocar no celular, e o dia inteiro sem tocar, contam; o dia mais antigo, já podado pelo Android, fica de fora.
- No iPhone nada muda na medição (ADR-0029): `tracked` vem do monitor do Tempo de Uso.

### O que é tempo offline
- **Automático de um dia** = tempo corrido − uso − **sono mínimo** − tempo dos copos, nunca abaixo de zero. **Offline do dia** = copos + automático.
- O app guarda um **registro próprio** de 35 dias (`offlineLog`, só no aparelho, fora do backup), porque o Android apaga o histórico em poucos dias.
- Aparece no Início ("hoje"), no cartão **Registro do tempo offline** do Bem-estar, no gráfico e no número da semana, e no **ranking**.
- **Meta, sequência, equilíbrio, missões e histórico de copos continuam só com copos.** Se o automático entrasse neles, a meta se cumpriria dormindo e o copo perderia o sentido.

### Ranking sem toque
- Os totais da semana são enviados ao abrir o app, ao voltar para ele, a cada 5 minutos com ele aberto, ao terminar um copo e **em segundo plano** (`expo-background-task`).
- No ranking o sono descontado é **no mínimo 6 h**, mesmo que a pessoa ajuste 4 h, para não subir só mexendo no ajuste.
- **Privacidade:** pela primeira vez um número derivado do uso do sistema sai do aparelho: **só o total de minutos offline da semana** (a mesma chamada `PUT /v1/me/week`, sem mudança na API). Tela, desbloqueios, horários e apps nunca saem. Há um ajuste para não somar o automático no ranking, e a política de privacidade e os textos de permissão dizem isso.

### Moedas sem teto
O teto de 60 por dia saiu, a pedido do dono. O único freio é o **sono mínimo** (6 h por padrão, de 4 a 9 h). A taxa segue em 1 moeda a cada 10 minutos: um dia inteiro sem tocar no celular rende 108 moedas com 6 h de sono (120 com 4 h).

### Avisos (todos locais, cada um com seu ajuste)
- **Resumo do dia às 20h**, agendado para 7 noites. O de hoje leva os números se a leitura tiver menos de 4 h ("Seu dia até 19:40"); senão sai um texto geral. Na mesma hora, substitui o lembrete do check-in.
- **100 desbloqueios** (só Android), uma vez por dia.
- **Copo fixo na barra** (só Android, desligado por padrão): aviso silencioso e persistente do próprio módulo nativo, com barra de progresso; com um copo em andamento, contagem regressiva; sem copo, offline de hoje contra a meta.
- **Curtidas e comentários**, sem o nome de quem foi: o app consulta `GET /v1/me/notifications` e avisa do que é novo.

### Segundo plano
Uma tarefa (`src/engine/backgroundTask.ts`) faz a passada completa: lê o uso, registra, paga moedas, manda o ranking, cuida dos avisos e atualiza os widgets. O intervalo pedido é de 15 minutos, mas **quem decide é o sistema**: no Android costuma ser de 15 a 60 minutos (mais em economia de bateria; nada se o app for "parado à força"); no iPhone pode levar horas e não roda se a pessoa fechar o app arrastando.

## Alternativas descartadas
- **Serviço em primeiro plano no Android** para avisos na hora: exige tipo declarado e justificativa na Play Console, e gasta bateria.
- **Push do servidor para curtidas:** chegaria na hora, mas precisa de credenciais do FCM e da APNs e de guardar tokens. Fica para depois.
- **Contar o automático na meta e na sequência:** descartado acima.
- **Aviso fixo no iPhone:** não existe; o equivalente seria uma Live Activity, que é outra extensão nativa.

## Consequências
- Quem usa o acesso ao uso passa a ver muito mais tempo offline, e o ranking passa a medir principalmente "menos celular".
- O número continua vindo do app e não é conferido no servidor (ADR-0024).
- No iPhone, enviar ao servidor um total derivado do Tempo de Uso pode ser questionado pela Apple; se recusarem, desligar o envio no iOS (`rankAuto`) e registrar um novo ADR. Os **rótulos de privacidade** das lojas precisam declarar o dado de uso ligado à conta.
- Precisa de build nativo novo. Nada foi validado ainda num uso de vários dias (ADR-0017).

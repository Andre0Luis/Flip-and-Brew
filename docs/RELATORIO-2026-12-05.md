# Relatório · 5 de dezembro de 2026

Pedido do André: fazer o tempo offline com a tela apagada entrar sozinho nos registros e no ranking (também no iPhone), avisos de 100 desbloqueios, resumo das 20h, copo fixo, curtidas e comentários sem nome, comunidade mais rápida, mais frases, widgets redesenhados, fim do teto de 60 moedas, botão de ajuda, sons no latte art, página de apresentação, juntar os PRs e mandar para as lojas.

## O que foi feito

### Tempo offline (o principal, ADR-0033)
- O tempo com a tela bloqueada entra sozinho no Início, no registro do Bem-estar e no ranking da semana, sem precisar começar um copo.
- A manhã sem tocar no celular conta, e um dia inteiro sem tocar também. Tela acesa só na tela de bloqueio não conta como uso.
- Fica de fora só o sono mínimo (6 h por padrão, de 4 a 9 h).
- O ranking é enviado ao abrir o app, ao voltar, a cada 5 minutos com ele aberto, ao terminar um copo e em segundo plano.
- No iPhone vale a estimativa do Tempo de Uso: não há contagem de desbloqueios.

### Avisos
- 100 desbloqueios no dia (só Android).
- Resumo do dia às 20h.
- Copo fixo na barra, ligado nos ajustes (só Android).
- Curtidas e comentários, sem o nome de quem foi. A lista dentro do app continua mostrando os nomes.

### Moedas, ajuda e latte art
- Saiu o teto de 60 moedas por dia. Com o celular guardado dá para ganhar de 108 a 120 moedas por dia.
- Botão "?" no Início, tela de dicas e passo novo no tutorial.
- Latte art com sons.

### Comunidade e frases
- A comunidade mostra na hora o que está guardado no aparelho e atualiza por trás. A API roda na região do banco e consulta em paralelo.
- 205 frases no banco (gravadas em produção hoje), mais as 9 de dentro do app, com autores brasileiros, ditados e o português com "você".

### Widgets
- Redesenhados no Android e no iPhone, com o offline de hoje e os últimos 7 dias.
- **No iPhone nenhum widget recebia dados:** um campo vazio fazia o iOS recusar o retrato inteiro, sem erro na tela. Corrigido, com teste.
- **No iPhone o texto saía cortado:** o iOS somava a margem dele à do desenho. Corrigido.

### Outros erros do iPhone achados no simulador
- Textos que citavam o Android (a Apple já recusou o app por isso), inclusive o passo 4 do tutorial.
- No copo, no Pomodoro e no resultado, o topo ficava por baixo do relógio.
- No latte art, arrastar para baixo rolava a tela e interrompia o despejo.

### Página de apresentação
https://andre0luis.github.io/Flip-and-Brew/ (substitui a página antiga que estava no branch `gh-pages`).

## PRs
Juntados na `main`:

| PR | O que é |
| --- | --- |
| #112 (no lugar do #111) | Offline automático, avisos, widgets, frases, ajuda, sons, comunidade |
| #119 | Ajustes do iPhone: textos, telas, latte art e widgets |
| #121 (no lugar do #97) | R8 no release do Android |
| #120 (no lugar dos #114 a #118) | Cinco dependências indiretas do app |
| #101, #104, #105, #107, #108, #109, #113 | Dependências da API e do CI |

- O #111 foi trocado pelo #112 porque corrigi-lo pedia reescrever o histórico (force push), que não foi autorizado.
- **Ficaram abertos de propósito:** #62, #63, #64, #102 e #106 (reanimated, safe-area-context, gesture-handler, worklets e react-native-svg). São bibliotecas nativas em versões diferentes das que o Expo SDK 57 usa; juntar pode quebrar o app. Entram na troca de SDK.

## Builds e submits
| Plataforma | Versão | Estado |
| --- | --- | --- |
| Android, sem R8 | versionCode **16** | [Pronto](https://expo.dev/accounts/andre0luis/projects/FlipAndBrew/builds/01cf510e-69fc-4802-a9a6-0f662233f762). É o seguro para subir agora. |
| Android, com R8 | versionCode **15** | [Pronto](https://expo.dev/accounts/andre0luis/projects/FlipAndBrew/builds/ebae0828-131a-4fab-9041-60d78f22ae5d). Só para testar o R8. |
| iOS | – | **Não gerado.** Precisa do seu login na Apple. |

**Nenhum envio às lojas saiu.** Na Play falta a chave da conta de serviço; no iOS falta o build.

A `main` agora tem o R8 ligado: o próximo build de Android já sai com ele.

## O que depende de você
1. **iOS (o mais importante para o offline no iPhone).** A extensão de Tempo de Uso nunca teve perfil criado na Apple, e o último build de iOS é anterior a ela. Num terminal, uma vez:
   `cd /Users/luizinho/Projects/FlipAndBrew-wt/apps/mobile && npx eas-cli build -p ios --profile store --auto-submit`
   Essa pasta está com as dependências instaladas. Se o seu outro checkout for usado, rode antes `git pull` e `npm install`.
2. **Android:** baixe o AAB **16** e suba no teste interno da Play. Para o R8, suba o AAB **15** em *Compartilhamento interno de apps* e confira widgets, tempo offline, compras e login com Google.
3. **Para o envio automático na Play:** criar a chave da conta de serviço e cadastrar com `npx eas-cli credentials`.
4. **App Store Connect:** colar a descrição sem Android (`docs/store/pt.md` e os outros idiomas); criar os consumíveis `coins_<número>` e o não consumível `remove_ads` (R$ 19,98), com captura de revisão; anexar à versão; conferir a oferta no RevenueCat; responder à revisão.
5. **Supabase, login no iPhone:** conferir o ID iOS do Google em Client IDs, "Skip nonce check" e o login com a Apple.
6. **Conta de teste** para os revisores das lojas.
7. **Rótulos de privacidade** (Apple) e **Segurança dos dados** (Play): declarar o total de tempo offline ligado à conta.
8. **GitHub:** cadastrar o segredo `EXPO_TOKEN` (sem ele o workflow de build falha) e olhar os 27 alertas de segurança abertos (14 altos, 12 médios, 1 baixo).

## O que não foi testado
- Nada em um Android ou iPhone de verdade nesta rodada (nenhum aparelho conectado). O iPhone foi conferido só no simulador, que não mede Tempo de Uso.
- Dos widgets do iPhone vi os cinco na galeria do simulador; a tela de bloqueio e os widgets do Android redesenhados não foram vistos.
- O tempo offline automático precisa de alguns dias de uso para validar: manhã sem tocar, ranking atualizando com o app fechado, resumo das 20h, 100 desbloqueios e copo fixo.
- O segundo plano é decidido pelo sistema: no Android costuma levar de 15 a 60 minutos; no iPhone pode levar horas e não roda se o app for fechado arrastando.

## Riscos para você saber
- **Apple e privacidade:** o total de minutos offline da semana (derivado do Tempo de Uso) agora vai para o ranking. A Apple pode questionar. Se recusar, a saída é não enviar o automático no iPhone. Os rótulos de privacidade das duas lojas precisam declarar esse dado.
- **Economia do jogo:** sem o teto, as moedas entram mais rápido; vale olhar com os testadores.
- **Avisos da comunidade** são por consulta, não push: podem atrasar.

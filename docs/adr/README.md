# Registro de decisões (ADR)

Cada arquivo aqui explica **uma decisão** do Flip & Brew: o contexto, o que escolhemos, o que descartamos e o que isso custa. Serve para ninguém (nós, daqui a seis meses, ou outro desenvolvimento) refazer uma discussão que já foi resolvida.

**Regra de uso:** antes de mudar algo que está listado aqui, leia o ADR. Se a decisão mudar, **não apague o arquivo antigo**: escreva um novo e marque o antigo como "Substituída por ADR-XXXX".

Formato de cada ADR: Status · Data · Contexto · Decisão · Alternativas descartadas · Consequências.

## Índice

| # | Decisão | Status |
| --- | --- | --- |
| [0000](0000-contexto-e-historico.md) | Contexto e histórico do projeto | Informativo |
| [0001](0001-reiniciar-o-projeto.md) | Reiniciar o projeto do zero | Aceita |
| [0002](0002-mecanica-central-copo-em-tempo-real.md) | Mecânica central: um copo de café que enche enquanto a pessoa fica offline | Aceita |
| [0003](0003-contagem-por-horario-e-fim-do-copo.md) | Contar por horário e encerrar o copo ao pegar o celular | Aceita |
| [0004](0004-sensor-calibracao-e-motor-testavel.md) | Sensor de pose exige calibração; decisões do motor em funções puras | Aceita |
| [0005](0005-identidade-visual.md) | Identidade visual: café, ilustração própria, claro e torra escura | Aceita |
| [0006](0006-estoicismo-e-antifragilidade-como-produto.md) | Estoicismo e antifragilidade como parte do produto, não enfeite | Aceita |
| [0007](0007-bem-estar-e-uso-do-sistema.md) | Bem-estar mede o que o app registra; uso do sistema é opcional | Aceita |
| [0008](0008-stack-e-estado-local.md) | Stack: Expo, expo-router, Zustand com MMKV, SVG e React Compiler | Aceita |
| [0009](0009-offline-first-e-conta-opcional.md) | Offline-first: a conta é sempre opcional | Aceita |
| [0010](0010-contas-e-backup-com-firebase.md) | Contas, login com Google e backup com Firebase | Aceita |
| [0011](0011-moedas-compras-e-colecao.md) | Economia de moedas, compra com RevenueCat e itens | Aceita |
| [0012](0012-idiomas.md) | Idiomas: português padrão, inglês e espanhol | Aceita |
| [0013](0013-qualidade-testes-lint-e-ci.md) | Qualidade: regras puras, testes, lint e CI | Aceita |
| [0014](0014-privacidade-e-lojas.md) | Privacidade e publicação | Aceita |
| [0015](0015-decisoes-menores-de-produto.md) | Decisões menores de produto | Aceita |
| [0016](0016-fluxo-de-trabalho-e-prs.md) | Fluxo de trabalho: PRs, branches e a lição dos PRs empilhados | Aceita |
| [0017](0017-pendencias-e-riscos-conhecidos.md) | Pendências e riscos conhecidos (vivo, atualize sempre) | Aberto |
| [0018](0018-checkin-perfil-cafeteiras-e-descontos.md) | Check-in de energia, perfil opcional, mais itens e desconto por constância | Aceita |
| [0019](0019-introducao-em-tres-passos-e-secao-do-criador.md) | Introdução em três passos e seção "Por que este app existe" | Aceita |
| [0020](0020-modo-pomodoro-no-inicio.md) | Modo Pomodoro dentro do Início | Aceita |
| [0021](0021-banner-de-anuncio-e-remocao-paga.md) | Banner de anúncio no fim das telas e compra única para removê-lo | Aceita |
| [0022](0022-lembretes-diarios.md) | Lembretes diários: frase da manhã e check-in | Aceita |
| [0023](0023-moedas-pelo-tempo-com-a-tela-bloqueada.md) | Moedas pelo tempo com a tela bloqueada, depois do sono mínimo | Aceita |
| [0024](0024-backend-comunidade-e-login-obrigatorio.md) | Backend próprio, comunidade, amigos, ranking e login obrigatório | Aceita (em fases) |
| [0026](0026-conventional-commits.md) | Commits no padrão Conventional Commits | Aceita |
| [0027](0027-app-liga-ao-backend-proprio.md) | App liga ao backend próprio (API e Supabase Auth) | Aceita |
| [0028](0028-login-obrigatorio-com-o-backend-proprio.md) | Login obrigatório com o backend próprio | Aceita |
| [0029](0029-tempo-de-tela-no-iphone.md) | Tempo de tela no iPhone pelo Tempo de Uso | Aceita |
| [0030](0030-assinatura-desligada-so-compras.md) | Assinatura desligada: o app vende só moedas e a remoção de anúncios | Aceita |
| [0031](0031-moedas-protegidas-no-servidor-e-token.md) | Moedas protegidas no servidor e por que não há token na blockchain agora | Aceita (etapa 1) |
| [0032](0032-aba-latte-art-precos-e-novidades.md) | Aba Latte art, preços da loja pela metade e aviso de novidades | Aceita |
| [0033](0033-tempo-offline-automatico-e-avisos.md) | Tempo offline automático, ranking sem toque, avisos e moedas sem teto | Aceita |
| [0034](0034-build-das-lojas-pelo-perfil-store.md) | O AAB das lojas sai do perfil `store`, com o backend conferido no build | Aceita |
| [0025](0025-app-em-apps-mobile-e-workflows-separados.md) | App em `apps/mobile` e workflows separados por área | Aceita |
| [0035](0035-leite-que-se-move-no-latte-art.md) | Leite que se move, guia do gesto e motivos no latte art | Aceita |

> **Nota de transição.** O ADR-0010 (contas e Firebase), partes do 0011, 0014 e 0015 (usuário de teste, página de exclusão, manual) descrevem o que chega com o **PR #7**. Se o #7 ainda não foi mergeado, esses arquivos de `docs/` e o código de contas ainda não estão no `main`.

## Documentos relacionados
- `README.md` (raiz): como rodar e a estrutura do código.
- `CLAUDE.md`: regras para quem edita o código.
- `docs/VALIDATION.md`: roteiro de teste no aparelho.
- `docs/RELEASE.md`: caminho de lançamento.
- Com o PR de contas e do usuário de teste: `docs/MANUAL-CONFIGURACAO.md` (contas, acessos e credenciais), `docs/FIREBASE.md` e `docs/ACCOUNT-DELETION.md`.

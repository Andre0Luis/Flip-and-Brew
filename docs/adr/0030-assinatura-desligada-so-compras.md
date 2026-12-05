# ADR-0030 · Assinatura desligada: o app vende só moedas e a remoção de anúncios

**Status:** Aceita · **Data:** 2026-12 · **Complementa:** ADR-0011 (compras com RevenueCat), ADR-0021 (remoção de anúncios)

## Contexto
A Apple recusou a versão 1.0.0 (build 5) em 2026-11-10 pela diretriz **2.1(b)**: o app cita assinaturas, mas os produtos de compra não foram enviados à revisão. Na tela "Ver planos" do iPad o RevenueCat também devolvia o erro 23 (configuração), porque o paywall apontava para produtos que ainda não existiam na App Store Connect. O Pro (mensal, anual e vitalício) nunca funcionou de ponta a ponta, e o dono decidiu ficar só com compras por enquanto.

## Decisão
- A chave `SUBSCRIPTIONS_ENABLED` (`apps/mobile/src/lib/proRules.ts`) fica em `false`. Com ela desligada, a tela de Ajustes **não mostra** o cartão do Pro, o paywall e a central do cliente. O código continua no repositório, comentado com o passo a passo para religar.
- Em Ajustes aparece só o cartão **Compras**, com "Restaurar compras" (a Apple exige o botão enquanto houver compra dentro do app). A remoção de anúncios e os pacotes de moedas continuam.
- Para voltar com a assinatura: criar o grupo e os produtos na App Store Connect e no Play Console (com captura de tela de revisão), ligar tudo ao entitlement e ao offering do RevenueCat, conferir o paywall, trocar a chave para `true` e enviar os produtos junto com o build.
- A descrição da App Store **não cita Android nem Google Play** (diretriz 2.3.10). O texto da Play Store continua podendo citar. Os textos de cada loja estão em `docs/store/`.

## O que ainda precisa ser feito na App Store Connect (só o dono)
1. Criar e enviar à revisão os produtos de compra que o app usa: os pacotes de moedas (`coins_<n>`, **consumíveis**) e `remove_ads` (**não consumível**). Cada produto pede nome, descrição, preço e uma **captura de tela de revisão** (a tela Moedas, aberta ao tocar no contador).
2. Apagar ou deixar sem uso o grupo de assinaturas, se houver.
3. Anexar os produtos à versão em revisão ao subir o build novo.
4. Ligar os mesmos produtos ao offering do RevenueCat (`coins_*` como pacotes; `remove_ads` como produto avulso).

## Consequências
- O fluxo de compra no iPhone passa a ter só produtos que a revisão consegue testar.
- A coluna "Pro" some da interface, mas `usePro` segue valendo para a remoção de anúncios (`adFree`) e para quem já tinha assinatura ativa de teste.

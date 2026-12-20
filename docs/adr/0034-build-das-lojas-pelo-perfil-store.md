# ADR-0034 · O AAB das lojas sai do perfil `store`, com o backend conferido no build

**Status:** Aceita · **Data:** 2026-12-20 · **Complementa:** ADR-0027 (app liga ao backend próprio), ADR-0028 (login obrigatório)

## Contexto
O build 17 do Android (perfil `production`, o primeiro com o R8) subiu para a Play com a Comunidade parada em "Em breve". A causa não é o R8: o perfil `production` do `eas.json` usa o ambiente `production` do EAS, e as três variáveis do backend próprio (`EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`) estão só no ambiente `preview`. Sem elas o app cai no Firebase (ou em nenhum servidor), que não tem comunidade, e também some o login obrigatório. O perfil `store` (`extends: production`, `environment: preview`) existe desde o PR #93 justamente para isso, mas o workflow `eas-build.yml` continuava enfileirando o `production`, e nada no build avisava.

## Decisão
- O workflow `eas-build.yml` gera o APK `preview` e o AAB **`store`**. O AAB que vai para as lojas sai sempre do `store`.
- O gancho `eas-build-post-install` (`apps/mobile/scripts/check-build-env.ts`) roda no EAS antes de empacotar e **faz o build `store` falhar** quando o backend próprio não está configurado, dizendo quais variáveis faltam. Os outros perfis só registram no log se o backend está ligado.
- O perfil `production` continua existindo (app sem backend próprio), mas não serve mais para as lojas.

## Consequências
- Um AAB sem comunidade não chega mais à Play sem que alguém perceba: o build falha no EAS.
- Se um dia as variáveis forem para o ambiente `production` do EAS, o `store` pode passar a usar esse ambiente; o gancho continua valendo.
- Os passos de envio manual (`docs/RELEASE.md`, `docs/MANUAL-CONFIGURACAO.md`) passam a citar `--profile store`.

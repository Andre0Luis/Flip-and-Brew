# ADR-0032 · Aba Latte art, preços da loja pela metade e aviso de novidades

**Status:** Aceita (simulador substituído em parte pela [ADR-0035](0035-leite-que-se-move-no-latte-art.md)) · **Data:** 2026-12 · **Complementa:** ADR-0018 (preços), ADR-0011 (itens)

## Contexto
Os testers acharam a loja cara e difícil, o dono quis uma aba nova que ensine e simule latte art, e faltava um jeito de contar as melhorias a quem atualiza o app.

## Decisão
- **Preços.** Todos os preços do catálogo (`apps/mobile/src/data/catalog.ts`) caem **50%**. O desconto por check-in e por tempo offline continua valendo sobre o preço novo. Itens que já são do jogador não mudam. As moedas ganhas por minuto e por bônus não mudam.
- **Aba Latte art** (`(tabs)/latte`, sexta aba). Duas partes: **Aprender** (lições de leite, despejo, coração, tulipa e rosetta, em `data/content/<idioma>.ts`) e **Treinar** (simulador). No simulador o dedo é o bico da jarra: parado, a poça cresce; andando rápido, o traço afina; puxar reto de dentro da poça faz a ponta. As regras (traço, leite, nota e dicas) são funções puras em `lib/latte.ts`, com testes que simulam gestos a 30 quadros por segundo. A melhor nota de cada desenho fica só no aparelho (`latteBest`), fora do backup. **Sem moedas de recompensa** por enquanto, para não mexer na economia.
- **Aviso de novidades** (`lib/whatsNew.ts`, `WhatsNewModal`). Abre uma vez depois da atualização, quando a pessoa já passou da introdução e do tutorial. Quem acaba de instalar não vê (a loja marca a versão como vista ao fim da introdução). Para anunciar algo novo, acrescente um item em `RELEASES` com `id` novo e as chaves `<prefixo>.title` e `<prefixo>.body` nos três idiomas (um teste confere).

## Alternativas descartadas
- **Subir `version` do app a cada novidade:** a versão 1.0.0 está em revisão na App Store, e mudar o número cria uma versão nova na loja. O aviso usa um identificador próprio.
- **Física real de fluido no simulador:** pesada para o celular e difícil de pontuar; a aproximação por círculos basta para ensinar o gesto.

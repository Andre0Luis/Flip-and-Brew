# ADR-0035 · Leite que se move, guia do gesto e motivos no latte art

**Status:** Aceita · **Data:** 2026-12 · **Substitui em parte:** ADR-0032 (o traço por círculos, a dica única e o contorno-guia do simulador)

## Contexto
O dono testou a aba e apontou três problemas: os desenhos não pareciam latte art (o coração era um círculo com um risco), o contorno pontilhado fazia a pessoa contornar em vez de encher, e o feedback dizia sempre a mesma coisa. O último era um defeito: o relógio do gesto grava amostras paradas entre dois movimentos do dedo, a puxada era medida de amostra em amostra, dava zero e a dica caía sempre em "falta a puxada". Os testes não pegavam porque usavam gestos perfeitos.

## Decisão
- **Leite como manchas que se deslocam** (`lib/latteFluid.ts`). Cada gota abre espaço e empurra o que já está no copo, o jato leva o leite para a frente e a puxada arrasta. São fórmulas fechadas sobre os pontos do contorno (a conta do papel marmorizado), sem grade nem simulação de fluido: o recorte do coração, as camadas e as folhas saem do gesto, não de um desenho pronto.
- **O guia mostra o gesto, não o contorno.** O desenho pronto aparece como sombra cheia; por cima, um disco onde segurar, o zigue-zague do balanço e a seta da puxada. A parte da vez fica acesa e a legenda é a mesma do tutorial.
- **Motivos com nome** (`REASONS` em `lib/latte.ts`). A nota devolve até três motivos, do que mais pesou para o que menos pesou, com o número medido quando ajuda (graus, segundos, poças), e a melhor parte. Cada motivo tem `latte.why.<id>` e `latte.fix.<id>` nos três idiomas. O resultado compara o desenho da pessoa com o exemplo.
- **Ritmo único.** Só o relógio de 33 ms despeja; o movimento do dedo atualiza a posição. Os testes repetem os gestos com tremor, amostras repetidas e parada no fim.
- **Desenhos prontos gerados** (`data/latteShapes.ts`, por `npm run latte:shapes`): abrem na hora. Um teste avisa se ficarem velhos.

## Alternativas descartadas
- **Fluido em grade:** borra as linhas finas da rosetta e custa mais no celular.
- **Trocar por fotos ou desenhos prontos no fim do gesto:** o resultado deixaria de mostrar o que a pessoa fez.

## Consequências
- As notas antigas (`latteBest`) continuam, mas foram dadas por outra régua.
- Mudar uma constante do leite muda os exemplos: rode `npm run latte:shapes` e olhe os três desenhos.

# ADR-0031 · Moedas protegidas no servidor e por que não há token na blockchain agora

**Status:** Aceita (etapa 1 pronta; etapas 2 e 3 abertas) · **Data:** 2026-12 · **Complementa:** ADR-0023 (moedas pelo tempo bloqueado), ADR-0024 (backend)

## Contexto
As moedas nascem no aparelho (Zustand persistido) e o backup só copia o que o celular manda: o servidor rejeita um backup mais velho, mas aceita qualquer saldo. Quem mexer no aparelho ou na requisição cria moedas. O dono perguntou se dá para transformar as moedas em token na blockchain. Tecnicamente dá, mas um token com valor de troca exige moeda confiável, e hoje ela não é. Valor financeiro também traz regras: criptoativos (no Brasil, Lei 14.478/2022), tributos, menores de idade e as políticas das lojas para apps com cripto (conferir o texto vigente de Apple e Google antes de qualquer passo).

## Decisão
**Não criar token negociável agora.** O caminho é em etapas, e só a primeira entra neste pacote:

1. **Guarda no servidor (pronta).** `PUT /v1/me/snapshot` recusa saldo impossível (negativo, fracionado, acima de 100 milhões) com `400 invalid_coins`, e **registra no `audit_log`** (`snapshot.coins_suspect`) os saltos que o uso normal não explica: ganho acima de 6 moedas por minuto desde o backup anterior mais 30 mil de folga (missões, passivo, pacote comprado), relógio adiantado mais de 10 minutos ou primeiro backup com saldo altíssimo. Não bloqueia o salto: bloquear feriria quem compra pacote de verdade. As regras ficam em `apps/api/src/lib/coinGuard.ts`, com testes.
2. **Livro-razão no servidor (aberta).** Cada ganho vira um lançamento validado: copos pelo tempo e pela regra de bônus, missões e práticas pelas regras do dia, compras pelo webhook do RevenueCat. O saldo passa a ser a soma dos lançamentos e o app só mostra. Exige reescrever `useApp` para pedir ao servidor, trabalhar offline com fila e migrar saldos existentes. É um projeto próprio.
3. **Prova ou selo na blockchain (aberta, opcional).** Com o livro-razão, dá para gravar na cadeia um hash periódico dos saldos (auditoria) ou emitir **selos não transferíveis** de conquistas. Um token resgatável (carteira, limites, verificação de identidade) só com apoio jurídico e revisão das lojas.

## Alternativas descartadas
- **Token negociável já:** a moeda não é confiável e o risco regulatório e de loja é alto.
- **Bloquear saltos na etapa 1:** falsos positivos com compras de pacotes e retorno de quem ficou dias sem sincronizar.

## Consequências
- O ranking e as moedas ficam mais justos desde já, e a equipe vê tentativas na trilha de auditoria.
- Moedas dadas pelo administrador (ajuste direto no banco) aparecem como suspeitas até a etapa 2 ter um lançamento próprio para isso.

# Google Play · Segurança dos dados (rascunho)

Respostas sugeridas para o formulário “Segurança dos dados”. Confira com o app final antes de enviar.

| Pergunta | Resposta | Motivo |
| --- | --- | --- |
| O app coleta dados do usuário? | **Sim, só se a pessoa criar uma conta.** Sem conta, nada sai do aparelho. | Com conta, o backup vai para o Firebase (Google). |
| Quais dados, com conta? | **Informações pessoais › Endereço de e-mail** e **Atividade no app › Interações no app** (progresso: copos, moedas, itens, humor, preferências). Com login Google: nome e e-mail do perfil. | Documento `users/{uid}` no Firestore e conta no Firebase Authentication. |
| Para quê? | Funcionalidade do app (conta e backup) e gerenciamento de conta. | Não há análise. A publicidade está descrita na linha “Anúncios” abaixo. |
| Os dados são compartilhados com terceiros? | Não além do processamento pelo Firebase (Google) e, se a compra estiver ativa, RevenueCat e Google Play. | Provedores de serviço. |
| Dados criptografados em trânsito? | **Sim.** | Firebase usa HTTPS/TLS. |
| O usuário pode pedir a exclusão? | **Sim**, dentro do app (Ajustes › Conta › Excluir conta) e por e-mail. | Ver `docs/ACCOUNT-DELETION.md`. Informe também a URL da página pública. |
| Compras no app? | Sim, quando ativadas. | Processadas pela Google Play e pelo RevenueCat. Marcar “Informações de compra” e “Identificadores de dispositivo ou outros” se o RevenueCat estiver ativo. |
| Anúncios (Google AdMob) | **Sim, o app contém anúncios.** Dados coletados pelo SDK, mesmo sem conta: **Identificadores de dispositivo ou outros** (ID de publicidade), **Dados aproximados de localização** (deduzidos do IP) e **Diagnóstico/Desempenho**. Finalidade: **Publicidade ou marketing**. Compartilhados com o Google. | Banner no fim das telas, pedido com anúncios sem personalização. Quem compra “Remover anúncios” ou o Pro não carrega o SDK de anúncio. Confira a lista exata nos dados que o AdMob declara para o SDK usado. Declarar também o uso do ID de publicidade (Conteúdo do app › ID de publicidade). |
| Permissão especial: Acesso ao uso (`PACKAGE_USAGE_STATS`) | Declarar, com justificativa. | Lê quando a tela ligou, apagou, bloqueou e desbloqueou, para o Bem-estar, o registro de tempo offline, as moedas pelo tempo com a tela bloqueada e os avisos de resumo e de 100 desbloqueios. Opcional. Os detalhes ficam no aparelho; **só o total semanal de minutos offline** vai para o ranking, com ajuste para desligar (ADR-0033). Pode exigir o formulário de permissões sensíveis. |
| Atividade no app: total semanal de tempo offline (derivado do uso) | **Coletado**, ligado à conta, opcional. Funcionalidade do app (ranking). | Também nos rótulos de privacidade da App Store: Dados de Uso, vinculados ao usuário, sem rastreamento. |

Classificação etária sugerida: livre, sem conteúdo sensível. Se o app for oferecido a menores, revisar as regras de contas para crianças.

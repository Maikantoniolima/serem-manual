# Solução de Problemas — Banca e Avaliação Curricular

## Não encontro nenhuma avaliação na minha fila ou uma ficha desapareceu

**Problema:** O **Painel Geral** e **Minhas Avaliações** aparecem vazios ou uma inscrição que estava na sua lista não aparece mais.

**Possíveis causas:**

- A coordenação ainda não executou a distribuição ou atribuição de fichas para a sua conta;
- A atribuição foi **revogada ou redistribuída** pela administração para outro avaliador (essa ação não envia e-mail, mas gera uma notificação no sino);
- Existe um filtro de **Situação** ou termo de busca ativo em **Minhas Avaliações**;
- Você digitou o **nome do candidato** no campo de busca (a busca de **Minhas Avaliações** pesquisa exclusivamente pelo **protocolo da inscrição**).

**O que fazer:**

1. Em [Minhas Avaliações](../banca/minhas-avaliacoes.md), clique no ícone **Limpar filtros**.
2. Se quiser localizar uma inscrição específica, pesquise pelo número de protocolo (ex.: `INS-2026-DEMO01`).
3. Confira também o menu [Notas e Pareceres](../banca/notas-e-pareceres.md) caso a ficha já tenha sido concluída.

**Quando procurar a coordenação:** Se a sua lista permanecer vazia após limpar os filtros e você deveria estar com fichas atribuídas.

**Veja também:** [Minhas Avaliações](../banca/minhas-avaliacoes.md).

---

## A ficha abriu em "Modo Somente Consulta" (Ficha em Edição Exclusiva)

**Problema:** Ao abrir uma avaliação, aparece o aviso âmbar *"Ficha em Edição Exclusiva por [Nome] até HH:mm:ss. Acesso liberado somente para consulta."* e os botões de edição ficam desabilitados.

**Possíveis causas:**

- Outro usuário (administrador ou outro avaliador) está com a mesma ficha aberta no momento, ou fechou a aba sem clicar em **Voltar à Fila** / **Sair da Avaliação e Liberar Reserva**, deixando o bloqueio ativo até o vencimento de **15 minutos**.

**O que fazer:**

1. Aguarde até o horário limite exibido na mensagem (TTL de 15 minutos sem atividade) e recarregue a página.
2. Sempre que terminar de analisar uma ficha, saia clicando em **Voltar à Fila** ou **Sair da Avaliação e Liberar Reserva** para liberar imediatamente o bloqueio.

**Quando procurar a coordenação:** Se o bloqueio persistir além do esperado ou houver urgência de prazo — apenas um administrador possui o botão **Forçar Desbloqueio**.

**Veja também:** [Avaliação Curricular — Controle de Reserva Exclusiva](../banca/avaliacao-curricular.md#2-controle-de-reserva-exclusiva-lock).

---

## Os botões de avaliar, pontuar ou submeter parecer estão bloqueados (Visualização obrigatória)

**Problema:** Ao tentar validar, invalidar, atribuir pontuação a um item curricular ou salvar/submeter um parecer geral, os botões aparecem desabilitados com aviso de cadeado (*"Visualize o(s) documento(s) comprobatório(s) acima para liberar a avaliação e pontuação deste item."* ou *"Visualize todos os anexos do escopo desta avaliação para liberar a pontuação e o parecer."*).

**Possíveis causas:**

- Ainda existe um ou mais documentos ativos no critério (ou no escopo da atribuição) com o selo **Visualização obrigatória** que ainda não foram abertos pela sua conta;
- O critério possui múltiplos arquivos (`Arquivo 1 de N`) e apenas parte deles foi aberta no visualizador;
- Outro avaliador ou administrador já visualizou o arquivo anteriormente, mas o controle é **individual por usuário autenticado**.

**O que fazer:**

1. Clique em **Visualizar** (na Avaliação Curricular) ou **Visualizar Anexo** (no Parecer Geral) em **todos** os arquivos ativos do critério/escopo.
2. Confirme que o selo de cada arquivo mudou de **Visualização obrigatória** para **Visualizado**.
3. Assim que todos os arquivos do item/escopo estiverem visualizados, os botões de avaliação e pontuação serão liberados automaticamente.

**Quando procurar a coordenação:** Se todos os arquivos já estiverem marcados como **Visualizado** e mesmo após recarregar a página o servidor continuar recusando o lançamento da pontuação.

**Veja também:** [Avaliação Curricular — Visualização protegida e obrigatoriedade para pontuar](../banca/avaliacao-curricular.md#3-visualizacao-protegida-dos-comprovantes) · [Avaliação por Parecer Geral](../banca/avaliacao-geral.md).

---

## Não consigo abrir um documento ou o arquivo está ilegível / incompatível

**Problema:** Ao clicar em **Visualizar** em um critério curricular, o documento exibe erro de carregamento (*"Não foi possível carregar o documento em tela. Verifique a integridade do arquivo."*) ou o conteúdo está borrado, cortado ou não corresponde ao critério do edital.

**Possíveis causas:**

- O arquivo enviado pelo candidato está corrompido ou foi enviado em formato de imagem que o visualizador PDF interno não conseguiu decodificar;
- A digitalização feita pelo candidato está ilegível, incompleta (sem verso/carga horária/assinatura) ou pertence a outro critério.

**O que fazer:**

1. Verifique primeiro as **Orientações documentais** do critério para confirmar o que o edital exige.
2. Se o edital/coordenação permitir ajuste documental, clique em **Solicitar Comprovação**, informe a justificativa objetiva (mín. 5 caracteres) e defina um prazo individual futuro para que o candidato envie novo arquivo em PDF legível.
3. Caso não caiba comprovação complementar ou o documento seja incompatível com o critério, utilize **Invalidar** (ou **Indeferir Requisito**) informando o **parecer técnico obrigatório**.

**Quando procurar a coordenação:** Se múltiplos documentos válidos falharem ao abrir no visualizador mesmo após atualizar a página ou testar outro navegador.

**Veja também:** [Avaliação Curricular — Visualização protegida e obrigatoriedade para pontuar](../banca/avaliacao-curricular.md#3-visualizacao-protegida-dos-comprovantes).

---

## O candidato não enviou documento no critério — posso lançar nota?

**Problema:** O critério aparece como **Não enviado (—)** e você precisa saber como tratá-lo.

**Possíveis causas:**

- O candidato não anexou comprovante para aquele critério. O sistema não permite atribuir pontuação a um item sem documento (*"Não há documento comprobatório enviado para este item curricular."*).

**O que fazer:**

1. Para critérios pontuáveis opcionais sem documento, nenhuma ação é obrigatória — critérios sem documento **não impedem a finalização** da ficha.
2. Caso seja um item que exija diligência conforme orientação da coordenação, utilize **Solicitar Comprovação para este Item**.
3. Atenção: se o critério sem documento for marcado como **Condicionante** ou **Eliminatório** (regra de bloqueio do edital), o sistema zera automaticamente o total da ficha para `0,00`.

**Quando procurar a coordenação:** Em caso de dúvida sobre se deve solicitar comprovação complementar em itens não enviados.

**Veja também:** [Avaliação Curricular — Critérios e pontuação](../banca/avaliacao-curricular.md#4-criterios-regras-de-bloqueio-e-lancamento-de-pontuacao).

---

## Não consigo salvar a nota ou o total da avaliação ficou zerado (`0,00`)

**Problema:** O formulário rejeita a pontuação digitada ou o **Total Provisório** exibe `0,00` mesmo havendo critérios pontuados como válidos.

**Possíveis causas:**

- **Nota fora do limite:** a nota digitada é negativa ou ultrapassa a **pontuação máxima** configurada para aquele critério (ou possui mais de 2 casas decimais);
- **Critério eliminatório:** itens com selo **Requisito Obrigatório (Sem Nota)** sempre têm pontuação `0,00`;
- **Parecer ausente:** invalidar/indeferir um item ou reverter uma decisão (`Válido ↔ Inválido`) exige preenchimento obrigatório do campo **Parecer / Justificativa**;
- **Regra de bloqueio ativa:** se qualquer critério ativo com selo **Condicionante** (`ZERAR_DEMAIS_PONTOS`) ou **Eliminatório** (`DESCLASSIFICAR`) estiver **sem documento** ou marcado como **Inválido / Indeferido**, o sistema zera o **Total Provisório** para `0,00` por regra do edital.

**O que fazer:**

1. Confira o teto do critério e informe valor entre `0,00` e a nota máxima usando até 2 casas decimais.
2. Ao invalidar ou reverter um item, preencha a justificativa obrigatória.
3. Se o total estiver em `0,00`, revise os critérios com selo **Condicionante** ou **Eliminatório** na lista para verificar se algum requisito obrigatório foi indeferido ou não enviado.

**Quando procurar a coordenação:** Se você acreditar que a nota máxima ou a regra de bloqueio cadastrada no edital está incorreta.

**Veja também:** [Avaliação Curricular — Critérios e pontuação](../banca/avaliacao-curricular.md#4-criterios-regras-de-bloqueio-e-lancamento-de-pontuacao).

---

## Invalidei um item por engano ou preciso alterar uma nota antes de finalizar

**Problema:** Você invalidou um critério por engano ou lançou uma pontuação que precisa ser ajustada, e a ficha ainda **não** foi finalizada.

**Possíveis causas:**

- Enquanto a ficha não for concluída (`CONCLUIDA`), é permitido alterar notas e reverter decisões diretamente nos botões do critério.

**O que fazer:**

1. Se o item está **Válido**, clique em **Alterar Nota** (para ajustar a pontuação) ou em **Invalidar** (exige justificativa obrigatória).
2. Se o item está **Inválido**, clique em **Validar e Pontuar (Reverter)** ou **Deferir Requisito (Reverter)**. O sistema pré-carrega a nota anterior à invalidação e exige o preenchimento de uma justificativa de reversão.
3. Todas as alterações ficam registradas automaticamente no **Histórico Imutável da Ficha**.

**Quando procurar a coordenação:** Apenas se a ficha já tiver sido finalizada (`CONCLUIDA`).

**Veja também:** [Avaliação Curricular — Ações por situação do item](../banca/avaliacao-curricular.md#acoes-disponiveis-por-situacao-do-item).

---

## Não consigo finalizar a avaliação

**Problema:** Ao clicar em **Finalizar e Consolidar Avaliação** → **Confirmar e Finalizar**, o sistema bloqueia a conclusão com mensagem de erro.

**Possíveis causas:**

- Ainda existe pelo menos um critério com documento enviado em situação **Pendente de análise** (todos os itens que possuem arquivo enviado precisam estar como **Válido** ou **Inválido**);
- Existe uma **Solicitação de Comprovação Complementar** em aberto (`AGUARDANDO_CANDIDATO`) aguardando resposta e confirmação do candidato;
- Sua reserva exclusiva expirou ou foi liberada/tomada por outro usuário.

**O que fazer:**

1. Percorra a lista de critérios e avalie todos os itens marcados como **Pendente de análise** ou **Comprovação Recebida — Aguardando Aceite**.
2. Se houver item com selo **Comprovação solicitada**, aguarde o candidato anexar o documento e clicar em **Confirmar Ajuste e Enviar à Banca** (você será avisado no sino da barra superior).
3. Recarregue a página se houver suspeita de perda de reserva exclusiva.

**Quando procurar a coordenação:** Se o prazo individual de uma solicitação de comprovação já venceu sem resposta do candidato e a ficha continua bloqueada para finalização.

**Veja também:** [Avaliação Curricular — Finalizar e Consolidar](../banca/avaliacao-curricular.md#7-finalizar-e-consolidar-avaliacao).

---

## Finalizei uma avaliação por engano ou preciso corrigir uma nota já concluída

**Problema:** Após confirmar **Finalizar e Consolidar Avaliação**, você identificou um erro de nota ou parecer e não consegue mais salvar alterações na ficha.

**Possíveis causas:**

- Ao concluir a avaliação, a atribuição muda definitivamente para `CONCLUIDA` e o servidor bloqueia novas gravações pelo perfil **Avaliador de Banca** (não existe reabertura para o avaliador).

**O que fazer:**

1. Anote o protocolo da inscrição (ex.: `INS-2026-DEMO03`), o código do critério (ex.: `2.1`), a nota correta e o motivo técnico do ajuste.
2. Encaminhe a solicitação à **coordenação administrativa**, que pode executar uma **Revisão Pós-Finalização** justificada diretamente na ficha (registrada como nova versão no **Histórico Imutável da Ficha**).

**Quando procurar a coordenação:** Sempre que precisar alterar nota ou parecer de uma ficha já finalizada.

**Veja também:** [Notas e Pareceres](../banca/notas-e-pareceres.md#preciso-corrigir-uma-nota-ou-parecer-depois-de-finalizar-existe-reabertura).

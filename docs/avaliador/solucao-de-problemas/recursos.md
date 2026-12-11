# Solução de Problemas — Recursos Administrativos

## Não encontro um recurso na minha fila ou recebo erro de acesso negado (`403`)

**Problema:** Um protocolo específico não aparece em **Recursos Recebidos** ou, ao abrir o endereço diretamente, o sistema bloqueia o acesso.

**Possíveis causas:**

- O protocolo ainda não foi atribuído à sua conta pela gestão;
- Sua atribuição foi **encerrada** ou houve **substituição do Relator** pela coordenação (o acesso é revogado imediatamente; você recebe uma notificação no sino, sem e-mail);
- Existe um cartão indicador (KPI) selecionado ou filtro ativo em **Mais filtros**.

**O que fazer:**

1. Em [Recursos Recebidos](../recursos/painel-e-fila.md), clique em **Limpar Filtros** e pesquise pelo protocolo (`REC-000001`), nome ou CPF do candidato.
2. Confirme se não está buscando um protocolo que já foi julgado ou publicado (eles permanecem visíveis na fila se sua atribuição continuar ativa).

**Quando procurar a coordenação:** Se o protocolo realmente deveria estar atribuído à sua conta e não aparece mesmo sem filtros.

**Veja também:** [Painel e fila de recursos](../recursos/painel-e-fila.md).

---

## Não consigo ver documentos da inscrição, ficha curricular ou prova do candidato

**Problema:** Na ficha do recurso, aparecem apenas os arquivos enviados pelo candidato no próprio recurso e não há link para os documentos da inscrição, avaliação curricular ou cartão-resposta.

**Possíveis causas:**

- Por arquitetura de segurança do perfil **Analista de Recursos**, o acesso é restrito estritamente à peça recursal e aos anexos enviados no protocolo (`escopo = RECURSO`). O perfil não possui permissão nos módulos de inscrições, documentos gerais, provas ou avaliação curricular.

**O que fazer:**

1. Baixe os arquivos listados em **Arquivos anexados** no cartão **Peça protocolada** (download direto; não há visualizador embutido).
2. Caso a análise técnica dependa de informações que estão apenas no prontuário da inscrição ou na avaliação original, registre uma **Nota interna** solicitando a consulta/informação à gestão administrativa.

**Quando procurar a coordenação:** Sempre que precisar de documentos ou dados de outras etapas do processo que não foram anexados ao recurso pelo candidato.

**Veja também:** [Ficha do recurso e análise](../recursos/ficha-e-analise.md#2-peca-protocolada-e-anexos-do-recurso).

---

## Não aparece o botão para registrar a Decisão Formal (apenas Parecer Técnico)

**Problema:** Na seção **Parecer e Decisão**, você vê apenas o formulário de **Parecer técnico fundamentado** e a mensagem *"O registro da decisão formal exige permissão específica. Registre o parecer técnico para a gestão decidir."*

**Possíveis causas:**

- Ao atribuir o recurso à sua conta, a gestão **não** habilitou a autorização específica de decisão (`pode_decidir`) para aquela atribuição.

**O que fazer:**

1. Elabore normalmente seu **Parecer técnico fundamentado** (pode salvar em rascunho quantas vezes precisar e depois clicar em **Registrar parecer**), indicando opcionalmente sua **Sugestão de decisão**.
2. O parecer formalizado ficará visível à gestão no histórico da ficha para fundamentar o julgamento.

**Quando procurar a coordenação:** Somente se você tiver designação formal para registrar a decisão diretamente e a permissão `pode_decidir` não tiver sido habilitada na atribuição.

**Veja também:** [Parecer técnico e decisão formal](../recursos/parecer-e-decisao.md).

---

## O sistema bloqueia o julgamento por convocação aberta ou regra de Heteroidentificação

**Problema:** Mesmo possuindo permissão para decidir, o sistema impede registrar a decisão formal.

**Possíveis causas:**

- **Convocação em aberto (`Aguardando comparecimento`):** existe uma convocação presencial ainda sem registro de comparecimento/ausência nem cancelamento (*"Conclua a convocação de comparecimento antes de julgar o recurso."*);
- **Comissão de Heteroidentificação incompleta ou com impedimento:** para recursos de categoria `Heteroidentificação`, a regra exige **número ímpar de membros ativos igual ou superior a 3** e **nenhum membro impedido** por ter participado da comissão inicial.

**O que fazer:**

1. Se houver convocação vigente, registre o comparecimento/ausência (a partir do dia agendado) ou cancele a convocação com motivo antes de julgar.
2. Em recursos de Heteroidentificação, confira o aviso colorido no cartão lateral **Gestão da Análise** para verificar quantos membros ativos constam na comissão e se há impedimento sinalizado.

**Quando procurar a coordenação:** Sempre que for necessário adicionar membros para completar número ímpar (>= 3) ou substituir um membro impedido em Heteroidentificação.

**Veja também:** [Parecer técnico e decisão formal](../recursos/parecer-e-decisao.md#bloqueios-automaticos-que-impedem-o-julgamento) e [Convocação e histórico](../recursos/convocacao-e-historico.md).

---

## Não consigo registrar comparecimento antes da data agendada

**Problema:** O candidato já confirmou ciência (`Ciente`), mas ao tentar clicar em **Registrar** comparecimento o sistema rejeita a gravação.

**Possíveis causas:**

- O registro de comparecimento ou ausência só é permitido pelo servidor a partir do **início do dia agendado** (`00:00` no horário oficial de Manaus).
- Caso tenha marcado **Não compareceu**, o campo **Observação** é obrigatório com no mínimo **10 caracteres**.

**O que fazer:**

1. Aguarde a data agendada da convocação para registrar o comparecimento ou, se a data mudou, clique em **Reagendar** informando o motivo (>= 10 caracteres).
2. Ao registrar **Não compareceu**, preencha a observação mínima de 10 caracteres (lembrando que a ausência retorna o recurso para `Em análise` e não indefere automaticamente).

**Quando procurar a coordenação:** Apenas se houver erro de configuração de horário ou necessidade de orientação institucional sobre ausência.

**Veja também:** [Convocação presencial e histórico](../recursos/convocacao-e-historico.md#2-registrar-comparecimento-reagendar-ou-cancelar).

---

## Registrei a decisão errada ou preciso corrigir um recurso já julgado / publicado

**Problema:** Você confirmou uma decisão formal e precisa alterá-la, ou o recurso já está publicado e precisa de correção.

**Possíveis causas:**

- **Antes da publicação (`Julgado`):** o sistema permite corrigir a decisão diretamente pelo botão **Alterar / Reverter decisão** (para quem possui `pode_decidir`), preservando a versão anterior;
- **Após a publicação (`Decisão publicada`):** o protocolo fica travado em somente leitura para o analista. Não existe reabertura para `Em análise`.

**O que fazer:**

1. Se o status ainda for **Julgado** *(ainda não publicada)*, clique em **Alterar / Reverter decisão**, informe a nova decisão, a nova fundamentação (>= 20 caracteres) e o **Motivo da alteração / reversão** (>= 10 caracteres).
2. Se o status já for **Decisão publicada**, comunique imediatamente a **coordenação administrativa**, pois somente um administrador autorizado pode executar **Retificar decisão publicada**.

**Quando procurar a coordenação:** Sempre que uma decisão já publicada precisar de retificação.

**Veja também:** [Alterar ou reverter decisão](../recursos/parecer-e-decisao.md#3-alterar-ou-reverter-decisao-antes-da-publicacao-condicional).

---

## Deferimos o recurso, mas não consigo alterar a nota ou a classificação do candidato

**Problema:** A decisão foi registrada como **Deferido** ou **Deferido parcialmente**, mas não existe campo na ficha do recurso para editar a nota da prova, a nota curricular ou a situação da inscrição.

**Possíveis causas:**

- O módulo de recursos **nunca altera notas, inscrições ou classificação diretamente pelo analista**. O fluxo oficial separa o julgamento recursal da aplicação operacional do efeito pela gestão.

**O que fazer:**

1. Deixe claramente especificado na **Fundamentação da decisão** (ou em **Nota interna**) qual ajuste técnico deve ser aplicado após a publicação.
2. Após a gestão publicar a decisão, ela registrará o desdobramento no cartão **Efeitos da Decisão** e efetuará a alteração no módulo de destino (que você poderá conferir em modo somente leitura na ficha).

**Quando procurar a coordenação:** Caso a decisão já esteja publicada e o efeito correspondente ainda conste como pendente ou não registrado.

**Veja também:** [Decisão publicada e Efeitos da Decisão](../recursos/parecer-e-decisao.md#4-apos-a-publicacao-decisao-publicada-e-efeitos-da-decisao).

---

## Mensagem "Este recurso foi alterado por outra pessoa enquanto você trabalhava"

**Problema:** Ao atualizar situação, registrar decisão ou gerenciar convocação, o sistema bloqueia a gravação com aviso de alteração concorrente.

**Possíveis causas:**

- Outro membro da comissão ou um administrador salvou uma alteração no mesmo protocolo depois que você abriu a página (proteção de concorrência `lock_version`).

**O que fazer:**

1. Copie em local seguro eventual texto longo que você tenha digitado antes de atualizar a tela.
2. Recarregue a página (`F5`), confira no **Histórico do Recurso** o que foi alterado e refaça a operação caso ainda seja aplicável.

**Quando procurar a coordenação:** Apenas se o erro repetir mesmo sem ninguém mais acessando o protocolo.

**Veja também:** [Proteção contra edição simultânea](../recursos/ficha-e-analise.md#5-protecao-contra-edicao-simultanea-lock_version).

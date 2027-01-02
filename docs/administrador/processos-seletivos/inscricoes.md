# Inscrições

## Visão geral

O módulo **Inscrições** (`/admin/inscricoes`) é o centro de triagem operacional do processo seletivo. Nele a equipe administrativa consulta todas as inscrições, analisa documentos enviados ou exigências pendentes, decide pedidos de isenção e bonificação, concede isenções ou bonificações administrativamente, autoriza reescolha excepcional de escolhas e executa a homologação ou o indeferimento.

## Como acessar

No menu lateral esquerdo, expanda **Processos Seletivos → Inscrições** (requer permissão `inscricoes.view` ou `processos.view`).

## 1. Listagem global de inscrições

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-inscricoes.html" data-src="../../../telas/administrador/admin-inscricoes.html" title="Listagem Administrativa de Inscrições" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

A listagem traz 6 indicadores compactos no topo, filtros por processo, edital, status da inscrição, situação documental/financeira e busca por protocolo, nome ou CPF. Clique em uma inscrição para abrir a tela de detalhes em **6 abas**.

## 2. Tela de detalhes da inscrição (6 abas)

<div class="areman-tela" data-guia="admin-homologacao" data-guia-titulo="Homologação de Inscrição (Ficha em 6 Abas)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-inscricao-detalhe.html" data-src="../../../telas/administrador/admin-inscricao-detalhe.html" title="Detalhes Administrativos da Inscrição (6 Abas)" style="height: 920px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Navegue entre as 6 abas e experimente a análise documental e a homologação.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

| Aba | Conteúdo e ações disponíveis |
|---|---|
| **1. Resumo** | Cartões de situação geral, alertas de oferta indisponível/retirada (**Liberar Reescolha de Vaga**), alerta de inscrição retificada (**Visualizar Histórico — Antes x Depois**), quadro de programa/cota/instituições de preferência, seção **Atendimento Especializado (Ensalamento)** (quando há autorização vinculada, com origem, benefícios, tempo adicional, sala operacional, término individual e situação oficial) e botão **Liberar Alteração de Escolhas** (ou **Reescolha Ativa** + revogação). |
| **2. Dados Cadastrais** | Dados pessoais, endereço e formação do candidato. Em inscrições finalizadas, exibe o snapshot congelado no momento da finalização. |
| **3. Documentos** | Contadores resumidos e 4 seções: `1. Documentos Gerais da Inscrição`, `2. Grupos de Documentos Alternativos (Regra "OU")`, `3. Documentos de Modalidade de Concorrência` e `4. Documentos Específicos do Programa`; além do bloco **Bonificações e Pontuação Adicional** e, quando há pedido de isenção, subaba **Solicitação de Isenção e Comprovantes**. |
| **4. Pagamento** | Consulta somente leitura da situação no PagBank, alerta de pagamento em duplicidade com classificação padronizada (**Quitação Principal** vs. **Excedente — candidato sugerido a estorno**, calculado sobre o valor nominal da taxa e indicando quando a duplicidade histórica já foi tratada por estorno mantendo a homologação), bloco **Cancelamento e Tratamento Financeiro** (quando a inscrição foi cancelada ou possui solicitação/estorno vinculado, exibindo saldos canônicos, estornos, decisões financeiras, comprovantes privados e dados bancários mascarados conforme LGPD), atalhos **Analisar em Pagamentos** e **Abrir em Gestão Financeira** (com filtro exato automático na listagem), decisão de **Solicitação de Isenção** (`Deferir Isenção` / `Indeferir Isenção`) e botão **Isentar Inscrição** (quando ainda não paga nem isenta). |
| **5. Homologação** | Checklist automático de **8 verificações obrigatórias** e formulário **Registrar Decisão Administrativa sobre a Inscrição** (`Homologar`, `Indeferir`, `Registrar Pendência` e `Reavaliar`). |
| **6. Histórico** | Linha do tempo consolidada dos marcos da inscrição, eventos de auditoria (incluindo concessões, alterações, transferências de sala e revogações de atendimento especializado no ensalamento) e movimentações financeiras. |

---

## 3. Análise documental e solicitação de reenvio (Aba 3 — Documentos) {#fluxo-reenvio-documentacao}

Requer permissão `inscricoes.analyze_documents`.

- **Visualizar / Baixar:** abre o arquivo em visualização segura ou realiza download auditado.
- **Analisar documento enviado (`Análise e Parecer Documental`):**
  - **Aprovar (`APROVAR`):** valida o documento (se já estiver `APROVADO`, exige reversão justificada para alterar).
  - **Solicitar Reenvio (`SOLICITAR_REENVIO`):** indicado quando o arquivo enviado **não está bom** (ilegível, cortado, sem verso, vencido, incompleto ou divergente do exigido) e ainda cabe regularização pelo candidato.
  - **Recusar (`RECUSAR`):** marca o documento como recusado sem abrir botão direto de substituição (indicado quando o documento não atende ao edital e não cabe mais reenvio simples).
- **Analisar exigência ainda não enviada:** quando o candidato deixou uma exigência sem arquivo, o administrador pode clicar em **Solicitar Reenvio** (cria pendência formal para o candidato anexar o documento) ou **Aprovar** sem arquivo mediante **justificativa obrigatória**.

### Fluxo completo para solicitar o reenvio de documentação inadequada

1. Na **Aba 3 — Documentos** (ou na janela de **Triagem Rápida**), clique em **Visualizar** para conferir a versão atual ativa do arquivo enviado pelo candidato.
2. Caso o documento esteja ilegível, incompleto ou incorreto, clique em **Solicitar Reenvio** (se o documento já havia sido aprovado antes, o sistema registra a operação como **Reversão de Aprovação** na auditoria).
3. Preencha o campo **Motivo / Instrução** (obrigatório) explicando de forma objetiva o que o candidato deve corrigir (ex.: *"Documento cortado; reenviar frente e verso legíveis em único PDF"*). Opcionalmente, registre uma **Observação interna** visível apenas para a equipe.
4. Ao confirmar:
   - O documento muda para **`REENVIO_SOLICITADO`**;
   - Para documentos gerais, da inscrição, de cota ou do programa, o sistema recalcula a situação documental consolidada e altera inscrições em `FINALIZADA` ou `EM_ANALISE` para **`COM_PENDENCIA`** (para documentos do escopo `BONIFICACAO`, atualiza o status da solicitação de bonificação para `REENVIO_SOLICITADO` sem travar a homologação geral da inscrição);
   - O candidato recebe alerta na [Central de Pendências](../../candidato/inscricao/homologacao-e-pendencias.md), na aba **Documentos** dos Detalhes da Inscrição e um e-mail transacional automático (quando o gatilho estiver ativo).
5. **Rastreio e reenvio de e-mail documental:** quando o envio utiliza o provedor SendPulse, a tela consulta o status técnico da transmissão (`1 check` enviado / entregue ao servidor; `2 checks` evento de abertura registrado pelo provedor) e oferece botão para **Reenviar e-mail** manualmente quando necessário. Lembre-se de que `2 checks` indica apenas o registro técnico de carregamento pelo provedor/cliente de e-mail e **não comprova leitura humana efetiva** (nem a ausência de abertura comprova que o candidato não abriu com imagens bloqueadas).
6. **Nova conferência após envio do candidato:** assim que o candidato anexa o arquivo corrigido, o sistema cria uma nova versão (`v2`, `v3`...) preservando as versões anteriores no histórico e coloca o documento novamente em conferência para aprovação pela equipe.

> **Diferença entre substituir documento e solicitar nova versão:** o administrador não substitui o arquivo pessoal do candidato nesta aba — ao clicar em **Solicitar Reenvio**, o próprio candidato envia a nova versão, mantendo a versão anterior arquivada para auditoria. Já a ação **Recusar (`RECUSAR`)** sem solicitação de reenvio não dispara e-mail automático ao candidato.

---

## 4. Fluxo — Análise e homologação de inscrição (Aba 5)

Requer permissão `inscricoes.homologate` (e `inscricoes.review` para reavaliar decisões já tomadas).

### Checklist obrigatório de 8 itens para homologação

Antes de permitir clicar em **Homologar**, o servidor valida transacionalmente todos os 8 critérios:

1. **Inscrição Finalizada** (`status` fora de `Rascunho`).
2. **Dados Cadastrais** completos.
3. **Programa e Instituições** ativos, não retirados e sem reescolha pendente ativa.
4. **Modalidade de Concorrência** ativa e não retirada.
5. **Documentos Enviados** (exigências obrigatórias atendidas).
6. **Documentos Aprovados** (opção disponível para aprovar em lote os documentos enviados pendentes da inscrição — exceto documentos de `ISENCAO` e `BONIFICACAO`).
7. **Situação Financeira** regular (`Pago` ou `Isento`).
8. **Declarações Aceitas** na etapa de confirmação.

!!! warning "Pagamento confirmado não equivale a inscrição homologada"
    A liquidação da taxa no PagBank altera apenas a **situação financeira** (`Pago`). A inscrição somente se torna **`Homologada`** após a conferência dos 8 itens e o registro formal da decisão administrativa.

### Decisões disponíveis e reversão

- **Homologar:** define `status = HOMOLOGADA` e `status_documental = APROVADO` (auditoria `INSCRICAO_HOMOLOGADA`). Atualiza imediatamente o painel do candidato (não dispara e-mail automático).
- **Indeferir:** exige justificativa obrigatória; bloqueada para rascunhos; define `status = INDEFERIDA` (auditoria `INSCRICAO_INDEFERIDA` ou `HOMOLOGACAO_REVERTIDA`). Não dispara e-mail automático.
- **Registrar Pendência:** exige justificativa; define `status = COM_PENDENCIA` (não dispara e-mail automático nesta aba — para avisar por e-mail sobre documento pendente, use **Solicitar Reenvio** na Aba 3 ou campanha em *E-mails e Campanhas*).
- **Reavaliar (`inscricoes.review`):** exige justificativa; retorna uma inscrição `Homologada` ou `Indeferida` para **`Em análise`** (registra evento na linha do tempo do candidato; não dispara e-mail automático).

---

## 5. Fluxo — Atribuir Isenção / Isenção administrativa (Aba 4 — Pagamento) {#fluxo-isencao-administrativa}

Requer permissão `inscricoes.analyze_documents`. Existem dois fluxos distintos na Aba 4 (**Pagamento**):

### A. Decidir solicitação feita pelo candidato (`Deferir Isenção` / `Indeferir Isenção`)

- **Deferir Isenção:** marca a inscrição como `Isento`, aprova os documentos de isenção, **cancela automaticamente cobranças locais `PENDENTE`** e registra auditoria `ISENCAO_DEFERIDA` (atualiza a Área do Candidato; não dispara e-mail automático).
- **Indeferir Isenção:** exige justificativa (mín. 5 caracteres), altera a situação financeira para `Pendente`, **gera automaticamente uma cobrança `PENDENTE`** (se a taxa do processo for maior que zero) para o candidato pagar dentro do prazo e registra auditoria `ISENCAO_INDEFERIDA` (atualiza a Área do Candidato; não dispara e-mail automático).
- **Reversão:** decisões já registradas exigem desbloqueio explícito e justificativa técnica.

### B. Atribuir isenção administrativamente (`Isentar Inscrição`)

Disponível apenas quando a inscrição ainda **não está paga** (`PAGO`) nem isenta (inclusive quando o candidato não solicitou isenção no ato da inscrição ou o prazo regular já encerrou):

1. Na **Aba 4 — Pagamento**, clique no botão **Isentar Inscrição** para abrir o modal **Isentar Inscrição (Concessão Administrativa)**.
2. Selecione o **Motivo / Hipótese da Isenção** conforme as hipóteses configuradas no processo/edital (ex.: CadÚnico, PcD Carente/CadÚnico, Decisão Administrativa/Judicial ou Outra Hipótese Prevista em Edital).
3. Quando a hipótese exigir NIS, o campo **Número do NIS (11 dígitos)** é exibido (opcional na concessão administrativa — pode ser deixado em branco se o candidato for enviar no comprovante).
4. **Documentos previstos para esta hipótese (opcional):** verifique quais comprovantes já constam na inscrição e marque se deseja solicitar o envio de documentos comprobatórios ao candidato.
5. Preencha a **Justificativa Administrativa** (obrigatória, mínimo de 5 caracteres) e confirme.
6. **Efeitos imediatos:**
   - A situação financeira muda imediatamente para **`Isento`** (regular para fins de homologação);
   - Qualquer cobrança local `PENDENTE` é **cancelada** e eventuais checkouts ativos no PagBank são **inativados automaticamente** após a confirmação;
   - Se houver solicitação de documentos comprobatórios, o sistema cria registros `REENVIO_SOLICITADO` no escopo `ISENCAO`, envia notificação interna e e-mail ao candidato e exibe o item na **Central de Pendências** do candidato (**sem bloquear a homologação** da inscrição por conta do documento de isenção);
   - Quando o candidato envia os comprovantes, a equipe realiza a conferência normalmente na **Aba 3 — Documentos**.

---

## 6. Fluxo — Atribuir Bonificação / Bonificação administrativa (Aba 3 — Documentos) {#fluxo-bonificacao-administrativa}

Na **Aba 3 — Documentos**, no bloco **Bonificações e Pontuação Adicional**, existem dois fluxos:

### A. Decidir solicitação feita pelo candidato (`Deferir`, `Indeferir`, `Solicitar Reenvio`)

- Requer permissão `inscricoes.analyze_documents`.
- Não permite deferir se faltarem comprovantes obrigatórios aprovados; alterar uma decisão já concluída exige reversão justificada.

### B. Atribuir bonificação administrativamente (`Atribuir Bonificação`)

Requer permissão específica `bonificacoes.conceder` (ou Super Admin). Não fica disponível para inscrições canceladas nem para tipos de bonificação já deferidos na inscrição.

1. Na **Aba 3 — Documentos**, clique no botão **Atribuir Bonificação** para abrir o modal **Atribuir Bonificação (Concessão Administrativa)**.
2. Selecione o **Tipo de Bonificação Vinculado ao Processo**. O sistema exibe em modo somente leitura o **Percentual Configurado** (não editável) e a **Forma de Aplicação** conforme o edital.
3. Escolha a **Regra de Liberação da Pontuação**:
   - **Aguardar comprovação (`APOS_COMPROVACAO`):** vincula a bonificação com status `AGUARDANDO_DOCUMENTACAO` / `AGUARDANDO_CONFERENCIA` / `PENDENTE`, exige automaticamente os comprovantes obrigatórios previstos no edital e libera o envio e eventual declaração complementar na Área do Candidato. A pontuação **só vale na apuração após conferência e deferimento**.
   - **Liberar pontuação agora (`IMEDIATA`):** defere imediatamente a bonificação (`DEFERIDA`), aplicando o percentual na apuração desde já. Opcionalmente, você pode marcar comprovantes para o candidato enviar posteriormente apenas para registro na inscrição.
4. Preencha a **Referência à Autorização da Comissão** (ata, despacho ou protocolo): opcional durante o prazo normal de inscrições, mas **obrigatória** se o prazo de inscrições já estiver encerrado.
5. Informe a **Justificativa Administrativa** (obrigatória, mínimo de 5 caracteres) e marque, se desejar, **Enviar notificação por e-mail ao candidato**.
6. Clique em **Confirmar Atribuição** (ou **Atribuir e Liberar Nota** no modo imediato). A concessão preserva intacto o snapshot original da inscrição, cria notificação interna no sino do candidato e registra auditoria completa.

---

## 7. Fluxo — Liberação de período para troca de curso, programa, instituições ou cota (Reescolha excepcional) {#fluxo-reescolha-excepcional}

!!! important "Por que o administrador não pode escolher diretamente a troca de curso, programa ou cota?"
    No AREMAN, a escolha de **especialidade/programa**, **ordem de preferência das instituições** e **modalidade de concorrência/cota** constitui uma **declaração formal e pessoal de vontade do candidato**, vinculada a termo de ciência, requisitos específicos do edital e eventuais documentos comprobatórios (como laudos ou autodeclarações de cota).

    Por segurança jurídica, isonomia entre candidatos e rastreabilidade em auditoria, **o administrador não altera diretamente essas escolhas no lugar do candidato**. Em vez disso, o sistema permite **liberar um período específico (janela de reescolha)** para que o próprio candidato acesse o portal e efetue a troca de forma registrada e versionada.

### Como liberar o período de alteração de escolhas

1. Na **Aba 1 — Resumo** da ficha da inscrição, clique em **Liberar Alteração de Escolhas** (ou em **Liberar Reescolha de Vaga** quando houver alerta de especialidade/oferta retirada do certame).
2. No modal **Liberar Alteração de Escolhas**, preencha:
   - **Motivo da Liberação (obrigatório):** exibido ao candidato no portal e registrado na auditoria;
   - **Referência Administrativa / Processo SEI / Portaria (opcional):** registro formal do despacho ou edital retificador;
   - **Campos Permitidos para Alteração:** marque exatamente o que o candidato poderá alterar (**Especialidade**, **Instituições** e/ou **Cota**);
   - **Início da Janela** e **Prazo Limite (Expiração):** período exato em que a troca ficará disponível para o candidato;
   - **Enviar notificação por e-mail ao candidato imediatamente** (marcado por padrão).
3. Clique em **Confirmar e Liberar**.
4. **Preservação do pagamento e efeito na Área do Candidato:** o **pagamento já confirmado (ou a isenção)** permanece integralmente preservado. O candidato recebe notificação interna, e-mail (`REESCOLHA_LIBERADA`, se marcado) e banners no Painel, Minhas Inscrições, Central de Pendências e Detalhes da Inscrição para concluir a nova escolha dentro do prazo, conforme descrito em [Alteração de inscrição](../../candidato/inscricao/alteracao-de-inscricao.md).
5. **Conferência após alteração:** assim que o candidato confirma a retificação, o sistema gera uma nova versão do snapshot da inscrição e passa a exibir na Aba 1 o alerta de retificação com o botão **Visualizar Histórico (Antes x Depois)** para conferência da equipe.
6. **Revogação e liberação em lote:** enquanto a autorização não for utilizada, ela pode ser cancelada pelo botão de revogação mediante justificativa obrigatória (`inscricao.reescolha_revogada`). Em caso de retirada de oferta/programa/cota do certame, a administração também pode disparar a **liberação em lote** para todas as inscrições afetadas.

---

## 8. Cancelamento administrativo integrado à Gestão Financeira {#fluxo-cancelamento-integrado}

A ação **Cancelar Inscrição** no cabeçalho da ficha (permissão `inscricoes.cancel`, `inscricoes.homologate`, `inscricoes.delete` ou `processos.publish`) é **distinta de Excluir Inscrição** e preserva integralmente o histórico acadêmico, documental e financeiro da inscrição.

!!! important "Cancelar inscrição ≠ devolver dinheiro automaticamente"
    O cancelamento administrativo altera a situação da inscrição para **`CANCELADA`** e bloqueia novas cobranças ordinárias, mas **não equivale a estornar** o valor recebido nem apaga pagamentos, documentos, notas ou avaliações históricas. A autorização para cancelar inscrições também **não** concede permissões financeiras de estorno (`pagamentos.estornos.manual` ou `pagamentos.estornos.solicitar_api`).

### Fluxo condicional em até 3 etapas

Ao clicar em **Cancelar Inscrição**, o sistema consulta exclusivamente o banco local (sem disparar chamadas externas ao PagBank) e apresenta:

1. **Etapa 1 — Dados do cancelamento:** resumo financeiro verificado no servidor, impactos acadêmicos/operacionais (homologação, ensalamento ou avaliações vinculadas), categoria, motivo resumido e justificativa administrativa obrigatória.
   - **Sem pagamento recebido (ou já integralmente estornada):** a Etapa 2 é omitida automaticamente; eventuais checkouts abertos ainda não pagos passam por tentativa segura de inativação sem gerar estorno fictício.
2. **Etapa 2 — Tratamento financeiro (exibida somente quando há pagamento recebido com saldo remanescente):**
   - Em inscrições com **múltiplos pagamentos recebidos**, o administrador seleciona individualmente quais transações serão tratadas (jamais selecionadas todas automaticamente).
   - Nenhuma opção que movimente valores é pré-selecionada. As alternativas respeitam as permissões efetivas do operador:
     - **Encaminhar para análise financeira:** conclui o cancelamento e registra pendência formal para a equipe financeira tratar posteriormente em [Pagamentos](../gestao-financeira/pagamentos.md).
     - **Registrar estorno manual (`pagamentos.estornos.manual`):** registra devolução já realizada externamente (sem chamada à API PagBank) mediante comprovante privado obrigatório e conferência explícita, vinculando o estorno ao cancelamento.
     - **Solicitar estorno via PagBank (`pagamentos.estornos.solicitar_api`):** reutiliza o motor oficial de estornos com idempotência, reautenticação por senha e segunda alçada (quando ativa). **Permanece desabilitado por padrão em produção** até homologação em Sandbox; caso ocorra falha externa na API após o cancelamento válido, o cancelamento é **preservado** e a pendência financeira permanece vinculada para conferência/reconciliação.
     - **Cancelar sem devolução da taxa (`pagamentos.analisar` ou `pagamentos.decidir_quitacao`):** exige fundamentação expressa nas regras do edital ou decisão institucional, preservando o recebimento histórico sem classificá-lo como estornado.
3. **Etapa 3 — Conferência e confirmação:** resumo completo dos dados preenchidos (com botão **Voltar** preservando todos os campos sem persistir nada antes da confirmação final), marcação de confirmação obrigatória e reautenticação por senha quando envolver estorno via API PagBank.

> **Pagamentos confirmados após cancelamento:** caso um boleto ou cobrança emitida anteriormente seja liquidada após a inscrição já estar **`CANCELADA`**, o sistema preserva o status `CANCELADA` e o fato financeiro recebido, encaminhando automaticamente a transação para **análise financeira** (`PAGAMENTO_APOS_CANCELAMENTO`) sem reabrir, homologar nem estornar automaticamente.

---

## 9. Exclusão de inscrição (Ação crítica)

O ícone de lixeira no cabeçalho (`inscricoes.delete`) exclui a inscrição de forma segura, sujeita a travas obrigatórias de integridade:

- **Bloqueio por histórico financeiro relevante:** a exclusão ordinária é **bloqueada** no servidor (e sinalizada visualmente) sempre que a inscrição possuir pagamento confirmado/liquidado, cobrança externa emitida, tentativa financeira em estado incerto, estorno ou disputa. Para preservar a rastreabilidade contábil e a auditoria, inscrições com histórico financeiro devem seguir tratamento administrativo formal/cancelamento, e não exclusão.
- **Bloqueio por recursos protocolados:** a exclusão também é **bloqueada** se existir recurso administrativo protocolado vinculado a um período recursal naquela inscrição.
- **Efeitos quando permitida (ex.: rascunho sem histórico financeiro relevante):** preserva os documentos pessoais no perfil do candidato, realiza exclusão lógica da inscrição e registra a operação completa na auditoria.

## Veja também

- [Candidatos](../gestao-de-candidatos/candidatos.md)
- [Pagamentos](../gestao-financeira/pagamentos.md)
- [Cotas](cotas.md) · [Bonificações](bonificacoes.md)
- [Solução de problemas: Processos e candidatos](../solucao-de-problemas/processos-e-candidatos.md)

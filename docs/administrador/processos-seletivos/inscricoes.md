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

<div class="areman-tela">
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
| **1. Resumo** | Cartões de situação geral, alertas de oferta indisponível/retirada (**Liberar Reescolha de Vaga**), alerta de inscrição retificada (**Visualizar Histórico — Antes x Depois**), quadro de programa/cota/instituições de preferência e botão **Liberar Alteração de Escolhas** (ou **Reescolha Ativa** + revogação). |
| **2. Dados Cadastrais** | Dados pessoais, endereço e formação do candidato. Em inscrições finalizadas, exibe o snapshot congelado no momento da finalização. |
| **3. Documentos** | Contadores resumidos e 4 seções: `1. Documentos Gerais da Inscrição`, `2. Grupos de Documentos Alternativos (Regra "OU")`, `3. Documentos de Modalidade de Concorrência` e `4. Documentos Específicos do Programa`; além do bloco **Bonificações e Pontuação Adicional** e, quando há pedido de isenção, subaba **Solicitação de Isenção e Comprovantes**. |
| **4. Pagamento** | Consulta somente leitura da situação no PagBank, alerta de pagamento duplicado, atalho **Abrir em Gestão Financeira**, decisão de **Solicitação de Isenção** (`Deferir Isenção` / `Indeferir Isenção`) e botão **Isentar Inscrição** (quando ainda não paga nem isenta). |
| **5. Homologação** | Checklist automático de **8 verificações obrigatórias** e formulário **Registrar Decisão Administrativa sobre a Inscrição** (`Homologar`, `Indeferir`, `Registrar Pendência` e `Reavaliar`). |
| **6. Histórico** | Linha do tempo consolidada dos marcos da inscrição, eventos de auditoria e movimentações financeiras. |

---

## 3. Análise documental (Aba 3 — Documentos)

Requer permissão `inscricoes.analyze_documents`.

- **Visualizar / Baixar:** abre o arquivo em visualização segura ou realiza download auditado.
- **Analisar documento enviado (`Análise e Parecer Documental`):**
  - **Aprovar (`APROVAR`):** valida o documento (se já estiver `APROVADO`, exige desbloqueio/reversão justificada para alterar).
  - **Recusar (`RECUSAR`):** marca o documento como recusado mediante motivo obrigatório.
  - **Solicitar Reenvio (`SOLICITAR_REENVIO`):** abre reenvio pontual ao candidato na [Central de Pendências](../../candidato/inscricao/homologacao-e-pendencias.md) e na Aba Documentos dos Detalhes da Inscrição, preservando a versão anterior no histórico.
- **Analisar exigência ainda não enviada:** permite clicar em `SOLICITAR_REENVIO` (cria pendência para o candidato enviar o arquivo) ou `APROVAR` sem arquivo mediante **justificativa obrigatória**.
- **Rastreio e reenvio de e-mail documental:** a tela consulta o status de entrega/abertura (`1 check` enviado / `2 checks` aberto no provedor) e oferece botão para reenviar manualmente o e-mail de recusa ou solicitação de reenvio quando necessário.

> **Diferença entre substituir documento e solicitar nova versão:** o administrador não substitui o arquivo pessoal do candidato nesta aba — ao clicar em **Solicitar Reenvio**, o candidato envia a nova versão, mantendo a versão anterior arquivada para auditoria.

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

- **Homologar:** define `status = HOMOLOGADA` e `status_documental = APROVADO` (auditoria `INSCRICAO_HOMOLOGADA`).
- **Indeferir:** exige justificativa obrigatória; bloqueada para rascunhos; define `status = INDEFERIDA` (auditoria `INSCRICAO_INDEFERIDA` ou `HOMOLOGACAO_REVERTIDA`).
- **Registrar Pendência:** exige justificativa; define `status = COM_PENDENCIA`.
- **Reavaliar (`inscricoes.review`):** exige justificativa; retorna uma inscrição `Homologada` ou `Indeferida` para **`Em análise`** (registra evento na linha do tempo do candidato; não dispara e-mail automático).

---

## 5. Fluxo — Isenção administrativa (Aba 4 — Pagamento) {#fluxo-isencao-administrativa}

Existem dois fluxos distintos na Aba 4:

### A. Decidir solicitação feita pelo candidato (`Deferir Isenção` / `Indeferir Isenção`)

- **Deferir Isenção:** marca a inscrição como `Isento`, aprova os documentos de isenção, **cancela automaticamente cobranças locais `PENDENTE`** e registra auditoria `ISENCAO_DEFERIDA`.
- **Indeferir Isenção:** exige justificativa (mín. 5 caracteres), altera a situação financeira para `Pendente`, **gera automaticamente uma cobrança `PENDENTE`** (se a taxa do processo for maior que zero) para o candidato pagar dentro do prazo e registra auditoria `ISENCAO_INDEFERIDA`.
- **Reversão:** decisões já registradas exigem desbloqueio explícito e justificativa técnica.

### B. Conceder isenção administrativamente (`Isentar Inscrição`)

Disponível apenas quando a inscrição ainda **não está paga** nem isenta:

1. Na Aba 4 (**Pagamento**), clique em **Isentar Inscrição**.
2. Informe a **Hipótese de isenção**, a **Justificativa** (mín. 5 caracteres) e, se aplicável, o **NIS** (11 dígitos).
3. Opcionalmente, selecione os documentos comprobatórios que o candidato deverá enviar após a concessão.
4. Ao confirmar:
   - A situação financeira muda imediatamente para **`Isento`**;
   - Qualquer cobrança local `PENDENTE` é **cancelada** e eventuais checkouts ativos no PagBank são **inativados automaticamente** após a confirmação;
   - Se houver solicitação de documentos comprobatórios, o sistema cria registros `REENVIO_SOLICITADO` no escopo `ISENCAO`, envia notificação interna e e-mail ao candidato e exibe o item na **Central de Pendências** do candidato (sem bloquear a homologação por conta do documento de isenção).
   - Quando o candidato envia os comprovantes, a equipe realiza a conferência normalmente na Aba 3 (**Documentos**).

---

## 6. Fluxo — Bonificação administrativa (Aba 3 — Documentos) {#fluxo-bonificacao-administrativa}

- **Decidir pedido do candidato (`DEFERIDA`, `INDEFERIDA`, `REENVIO_SOLICITADO`):** requer `inscricoes.analyze_documents`. Não permite deferir se faltarem comprovantes obrigatórios aprovados; alterar uma decisão já concluída exige reversão justificada.
- **Conceder bonificação administrativamente (`Atribuir Bonificação`):** requer `bonificacoes.conceder`.
  - **Modo `Após Comprovação`:** vincula a bonificação com status `AGUARDANDO_DOCUMENTACAO` / `AGUARDANDO_CONFERENCIA` / `PENDENTE`, cria as exigências documentais no escopo `BONIFICACAO` e libera o envio e eventual declaração complementar na Área do Candidato (painel, pendências e Aba Documentos).
  - **Modo `Imediata`:** registra diretamente como **`DEFERIDA`**.
  - Se o prazo regular de inscrições já estiver encerrado, o preenchimento da **Referência da autorização** (ex.: número de processo/chamado) é obrigatório.
  - Preserva intacto o snapshot original da inscrição, cria notificação interna no sino do candidato e, se marcada a opção **Enviar e-mail**, dispara `BONIFICACAO_CONCEDIDA_ADMIN`.

---

## 7. Fluxo — Reescolha excepcional (Alteração de inscrição)

Quando um candidato precisa alterar **Programa**, **Instituições** (incluindo ordem de preferência) ou **Cota** após a finalização da inscrição:

1. Na Aba 1 (**Resumo**), clique em **Liberar Alteração de Escolhas**.
2. Selecione exatamente quais campos serão liberados (`programa`, `instituicoes` e/ou `cota`), informe o **Motivo**, a referência administrativa (opcional), a data/hora de início e expiração e se deseja notificar o candidato por e-mail.
3. **Efeito na Área do Candidato:** o candidato recebe notificação interna, e-mail (`REESCOLHA_LIBERADA`, se marcado) e banners no Painel, Minhas Inscrições, Central de Pendências e Detalhes da Inscrição, podendo confirmar as novas escolhas ou solicitar cancelamento/reembolso conforme descrito em [Alteração de inscrição](../../candidato/inscricao/alteracao-de-inscricao.md).
4. **Conferência após alteração:** assim que o candidato confirma a retificação, a inscrição passa a exibir na Aba 1 o alerta de retificação com o botão **Visualizar Histórico (Antes x Depois)**, permitindo comparar o snapshot anterior com a nova versão.
5. **Revogação:** enquanto não utilizada, a liberação pode ser cancelada pelo botão de revogação mediante justificativa (`inscricao.reescolha_revogada`).

---

## 8. Exclusão de inscrição (Ação crítica)

O ícone de lixeira no cabeçalho (`inscricoes.delete`) exclui a inscrição de forma segura:

- **Bloqueio de segurança:** a exclusão é **bloqueada** se existir recurso administrativo protocolado vinculado a um período recursal naquela inscrição.
- **Efeitos:** preserva os documentos pessoais no perfil do candidato, realiza exclusão lógica dos pagamentos e recursos sem protocolo e registra a operação na auditoria.

## Veja também

- [Candidatos](../gestao-de-candidatos/candidatos.md)
- [Pagamentos](../gestao-financeira/pagamentos.md)
- [Cotas](cotas.md) · [Bonificações](bonificacoes.md)
- [Solução de problemas: Processos e candidatos](../solucao-de-problemas/processos-e-candidatos.md)

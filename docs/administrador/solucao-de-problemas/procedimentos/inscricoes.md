# Procedimentos — Inscrições

## 1. Alteração de programa, instituição, ordem de preferência ou cota após finalização

### Situação
O candidato finalizou a inscrição e solicita alterar o programa/residência, a instituição escolhida, a ordem de preferência ou a modalidade de cota. Após finalizada, a inscrição não pode ser editada diretamente pelo candidato — e **o administrador também não pode escolher diretamente o novo curso, programa, instituições ou cota no lugar do candidato**.

!!! note "Por que o administrador libera um período em vez de fazer a troca diretamente?"
    A escolha de especialidade/programa, ordem de instituições e cota é uma **declaração formal e pessoal de vontade do candidato**, vinculada a termo de ciência, requisitos do edital e comprovantes específicos. Por segurança jurídica, isonomia e rastreabilidade em auditoria, o sistema não permite que o operador troque essas escolhas diretamente: o procedimento oficial é **liberar um período específico (janela de reescolha)** para que o próprio candidato execute a troca no portal.

### Possíveis causas
- Escolha equivocada durante o preenchimento das Etapas 2 ou 3.
- Necessidade de adequação de modalidade de concorrência dentro da regra do edital.

### Onde verificar
**Processos Seletivos → Inscrições → [Ficha da Inscrição]**.

### O que conferir antes de agir
1. Se o pedido está dentro do prazo e das regras previstas no edital.
2. Status atual da inscrição (inscrições em `RASCUNHO` ainda podem ser editadas livremente pelo próprio candidato).
3. Se a alteração solicitada é permitida pela comissão (alteração de cota ou programa pode exigir novos documentos e nova análise de homologação).

### Permissões necessárias
Perfil `ADMIN` ou operador com permissão de gestão de inscrições e liberação de **Reescolha Excepcional**.

### Como resolver
1. Localize a inscrição em **Processos Seletivos → Inscrições** e abra a ficha detalhada na **Aba 1 — Resumo**.
2. Clique em **Liberar Alteração de Escolhas** (ou **Liberar Reescolha de Vaga**, quando houver oferta retirada).
3. Marque os **Campos Permitidos para Alteração** (**Especialidade**, **Instituições** e/ou **Cota**), defina o **Início da Janela** e o **Prazo Limite (Expiração)**, preencha o **Motivo da Liberação** (obrigatório, exibido ao candidato) e, se aplicável, a **Referência Administrativa**.
4. Clique em **Confirmar e Liberar** (o pagamento ou isenção já registrado permanece integralmente preservado).

### Demonstração interativa

<div class="areman-tela" data-guia="admin-reenvio-documento" data-guia-titulo="Solicitação de Reenvio Documental">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-inscricao-detalhe.html" data-src="../../../../telas/administrador/admin-inscricao-detalhe.html" title="Ficha da Inscrição — Reescolha e Ações" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Resultado esperado e Impacto no candidato
- A Área do Candidato libera o fluxo de [Alteração de inscrição (Reescolha Excepcional)](../../../candidato/inscricao/alteracao-de-inscricao.md) exclusivamente dentro da janela autorizada.
- **Atenção:** alterações substanciais (como mudança de programa ou cota) podem fazer uma inscrição já `HOMOLOGADA` retornar para **`EM_ANALISE`**, exigindo nova conferência documental e nova homologação pela equipe.
- Documentos anteriormente vinculados permanecem no histórico; se a nova modalidade exigir comprovante adicional (ex.: autodeclaração ou laudo PCD), uma nova pendência documental será exibida ao candidato.

### Comunicações geradas
Alerta na Área do Candidato e e-mail transacional informando a liberação e o prazo limite da reescolha.

### Modelo sugerido de resposta ao chamado

!!! tip "Sugestão editorial de atendimento (não é template oficial cadastrado no sistema)"
    ```text
    Olá. Sua solicitação de alteração de inscrição (protocolo SUP-000001) foi analisada e autorizada pela coordenação. Acesse a Área do Candidato → Minhas Inscrições e conclua a reescolha até a data/hora limite informada na tela. Após concluir, acompanhe a aba de Pendências caso seja necessário anexar documentação complementar para nova homologação.
    ```

### Quando não é possível resolver
- Se o prazo do edital para alterações já encerrou ou a etapa de Prova Teórica/Apuração já foi consolidada, a reescolha não deve ser autorizada.
- Se o prazo de uma reescolha anterior expirou sem que o candidato concluísse, as escolhas originais permanecem preservadas; nova janela depende de autorização expressa da comissão.

---

## 2. Retirada de oferta com candidatos já inscritos

### Situação
Uma instituição ou programa precisou retirar uma oferta/vaga após o início das inscrições.

### Como resolver (sem excluir a oferta diretamente)
1. Acesse **Processos Seletivos → Gestão de Processos → [Detalhes do Processo]**.
2. Execute a ação **Retirada Segura de Oferta** (que realiza análise de impacto prévia listando quantos candidatos serão afetados).
3. Confirme com justificativa obrigatória: o sistema preserva o histórico, notifica os candidatos impactados e abre a **Reescolha em Lote** para que escolham nova oferta elegível.

---

## 3. Outras situações comuns de inscrição

| Situação | Solução operacional real |
|---|---|
| **Inscrição permanece em `RASCUNHO`** | O próprio candidato pode retomar e concluir em **Minhas Inscrições** enquanto o prazo de inscrições estiver aberto. Após o encerramento do prazo, rascunhos não finalizados não entram em homologação nem em Prova Teórica. |
| **Candidato finalizou por engano e quer editar** | Não existe botão de "voltar para rascunho" pelo candidato; somente via **Reescolha Excepcional** autorizada pelo admin (se permitido pelo edital). |
| **Inscrição indeferida ou homologada incorretamente** | Conferir o motivo na ficha da inscrição; se houver erro administrativo ou recurso deferido, revisar o checklist de homologação e registrar a nova decisão com justificativa em auditoria. |

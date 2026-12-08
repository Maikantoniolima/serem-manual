# Procedimentos — Isenções e Bonificações

## 1. Atribuição administrativa de isenção (Fluxo completo em 20 etapas)

### Situação
Um candidato possui inscrição finalizada com taxa em aberto (`PENDENTE` / `AGUARDANDO_PAGAMENTO`) e precisa receber isenção por decisão administrativa (recurso deferido, decisão judicial ou análise da comissão — inclusive após o encerramento do prazo regular de solicitação pelo candidato).

> **Separação fundamental:** **Situação Financeira (`ISENTO`)** é independente de **Situação Documental (`PENDENTE`/`APROVADO`)**. Conceder isenção regulariza a taxa, mas se a modalidade exigir documento comprobatório, a homologação continuará condicionada à aprovação do documento.

### Passo a passo operacional (20 etapas)
1. **Receba ou identifique a solicitação** (chamado de suporte `SUP-000001`, recurso deferido ou despacho da coordenação).
2. **Consulte o candidato** em **Gestão de Candidatos → Candidatos** conferindo nome e CPF.
3. **Localize a inscrição** em **Processos Seletivos → Inscrições** pelo protocolo (`INS-2026-DEMO01`).
4. **Confira a situação financeira atual** (verifique se está `PENDENTE`/`AGUARDANDO_PAGAMENTO` e se já não houve liquidação `PAGO`).
5. **Verifique as regras aplicáveis** do edital (modalidade de isenção, critérios e documentos exigidos).
6. **Acesse a aba de Isenção** dentro da ficha detalhada da inscrição.
7. **Selecione o tipo / modalidade de isenção** previsto no processo seletivo.
8. **Informe o motivo / justificativa administrativa** obrigatória (ex.: número do despacho, recurso ou chamado).
9. **Verifique os documentos comprobatórios exigidos** pela modalidade selecionada.
10. **Acione a solicitação de documentação** (quando o comprovante ainda precisar ser enviado pelo candidato).
11. **Confirme a operação** de atribuição/deferimento administrativo.
12. **Confira a nova situação financeira** na ficha da inscrição (deve mudar de `PENDENTE` para **`ISENTO`**).
13. **Verifique o tratamento da cobrança existente:** a inscrição deixa de exigir pagamento de taxa (cobranças em aberto deixam de bloquear a inscrição; se houver boleto/PIX pendente, ele não é mais obrigatório).
14. **Verifique as pendências geradas:** se houve pedido de comprovante, uma pendência de **Comprovação de Isenção Solicitada** aparece imediatamente para o candidato.
15. **Verifique as comunicações enviadas:** o sistema enfileira e-mail transacional (`ALTA`) e alerta na Área do Candidato.
16. **Acompanhe o envio do documento pelo candidato** (na Área do Candidato, ele envia o comprovante diretamente em **Pendências** ou **Detalhes da Inscrição**, sem botão finalizador adicional).
17. **Analise a documentação recebida** na aba **Documentos** da inscrição.
18. **Aprove ou solicite reenvio** caso o comprovante esteja ilegível ou incompleto.
19. **Verifique a situação final** no checklist de homologação (8 verificações).
20. **Responda e encerre o chamado** de suporte (quando aplicável) e confira o registro em **Auditoria**.

### Demonstração interativa

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-inscricao-detalhe.html" data-src="../../../../telas/administrador/admin-inscricao-detalhe.html" title="Ficha da Inscrição — Isenção e Bonificação Administrativa" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Situações adicionais de isenção
- **Inscrição com pagamento já confirmado (`PAGO`):** o sistema não realiza estorno automático. Se o candidato tiver direito à devolução por força do edital ou decisão formal, trate o reembolso externamente pelo fluxo financeiro institucional/PagBank.
- **Isenção concedida com documentação pendente:** a inscrição consta financeiramente como `ISENTO`, mas permanece impedida de homologação até o documento ser enviado e aprovado.
- **Isenção atribuída incorretamente:** revise/reverta a decisão na ficha da inscrição com justificativa obrigatória; a situação financeira retorna à exigência de taxa (se dentro do prazo) e o evento fica auditado.

### Modelo sugerido de resposta ao chamado

!!! tip "Sugestão editorial de atendimento (não é template oficial cadastrado no sistema)"
    ```text
    Olá. Informamos que a isenção da taxa de inscrição foi vinculada administrativamente à sua inscrição INS-2026-DEMO01. Acesse a Área do Candidato → Pendências para conferir se há solicitação de envio de documento comprobatório e acompanhe a homologação da sua inscrição.
    ```

---

## 2. Atribuição administrativa de bonificação

### Situação
O candidato esqueceu de marcar a bonificação (ex.: PRMGFC 10%) durante a inscrição, marcou opção incorreta ou teve o direito reconhecido após análise/recurso.

### Separação obrigatória de 4 estados
1. **Vinculação:** a bonificação é associada à inscrição pelo candidato ou administrativamente pelo admin.
2. **Comprovação:** o candidato envia o comprovante e, quando aplicável, aciona **Confirmar Declaração Complementar** na Área do Candidato ([Etapa 4 — Documentação e bonificações](../../../candidato/inscricao/etapa-4-documentacao-e-bonificacoes.md)).
3. **Aprovação:** a equipe analisa o comprovante na ficha da inscrição e define **`Deferida`** ou **`Indeferida`**.
4. **Aplicação na nota:** somente bonificações **`Deferidas`** entram no cálculo da **Nota Final** no módulo [Apuração de Resultados](../../etapas-de-selecao/apuracao-de-resultados.md) (respeitando o teto configurado no edital).

### Como resolver
1. Acesse **Processos Seletivos → Inscrições → [Ficha da Inscrição] → Aba Bonificação**.
2. Selecione a bonificação configurada para o processo seletivo, informe a **justificativa obrigatória** e defina se exige envio de comprovante pelo candidato.
3. Confirme a vinculação: o candidato recebe alerta no painel, pendência de comprovação e e-mail transacional.
4. Após o envio e confirmação da declaração pelo candidato, analise o documento e marque como **Deferida** ou **Indeferida**.
5. **Se a Apuração de Resultados já tiver sido executada:** a alteração marcará a apuração como **`DESATUALIZADA`** (SHA-256). Acesse **Apuração de Resultados** e execute um novo processamento (ou **Reabertura** formal se já estiver fechada) para refletir a bonificação na nota final.

### Modelo sugerido de resposta ao chamado

!!! tip "Sugestão editorial de atendimento (não é template oficial cadastrado no sistema)"
    ```text
    Olá. A bonificação solicitada foi vinculada administrativamente à sua inscrição INS-2026-DEMO01. Acesse a Área do Candidato → Pendências para anexar o comprovante exigido e confirmar a declaração complementar dentro do prazo informado, para que a comissão possa concluir a validação.
    ```

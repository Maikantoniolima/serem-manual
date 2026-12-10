# Procedimentos — Isenções e Bonificações

## 1. Atribuição administrativa de isenção (Fluxo completo em 20 etapas)

### Situação
Um candidato possui inscrição finalizada com taxa em aberto (`PENDENTE` / `AGUARDANDO_PAGAMENTO`) e precisa receber isenção por decisão administrativa (recurso deferido, decisão judicial ou análise da comissão — inclusive após o encerramento do prazo regular de solicitação pelo candidato).

> **Separação fundamental:** **Situação Financeira (`ISENTO`)** é independente de **Situação Documental (`PENDENTE`/`APROVADO`)**. Ao conceder a isenção administrativa (**Isentar Inscrição**), a situação financeira muda imediatamente para **`ISENTO`** (regular para fins de homologação). Mesmo que você marque a opção de solicitar documentos comprobatórios no escopo `ISENCAO`, esse pedido **não bloqueia a homologação** da inscrição — mas os documentos obrigatórios gerais/de cota/de programa continuam sujeitos ao checklist de homologação.

### Passo a passo operacional (20 etapas)
1. **Receba ou identifique a solicitação** (chamado de suporte `SUP-000001`, recurso deferido ou despacho da coordenação).
2. **Consulte o candidato** em **Gestão de Candidatos → Candidatos** conferindo nome e CPF.
3. **Localize a inscrição** em **Processos Seletivos → Inscrições** pelo protocolo (`INS-2026-DEMO01`).
4. **Confira a situação financeira atual** (verifique se está `PENDENTE`/`AGUARDANDO_PAGAMENTO` e se já não houve liquidação `PAGO`).
5. **Verifique as regras aplicáveis** do edital (modalidade de isenção, critérios e documentos exigidos).
6. **Acesse a Aba 4 — Pagamento** dentro da ficha detalhada da inscrição e clique em **Isentar Inscrição** (ou, se o candidato já tiver pedido em aberto, utilize **Deferir Isenção** / **Indeferir Isenção**).
7. **Selecione o Motivo / Hipótese da Isenção** previsto no processo seletivo (e informe o **NIS** de 11 dígitos quando aplicável; o campo é opcional na concessão administrativa).
8. **Informe a Justificativa Administrativa** obrigatória (mínimo de 5 caracteres — ex.: número do despacho, recurso ou chamado).
9. **Verifique os documentos comprobatórios previstos** pela hipótese selecionada.
10. **Acione a solicitação de documentação** (opcional, quando desejar que o candidato envie comprovante posterior para registro).
11. **Confirme a operação** de concessão administrativa.
12. **Confira a nova situação financeira** na ficha da inscrição (deve mudar imediatamente de `PENDENTE` para **`ISENTO`**).
13. **Verifique o tratamento da cobrança existente:** qualquer cobrança local `PENDENTE` é **cancelada** e eventuais checkouts ativos no PagBank são **inativados automaticamente** após a confirmação.
14. **Verifique as pendências geradas:** se houve pedido de comprovante, uma pendência de **Comprovação de Isenção Solicitada** aparece imediatamente para o candidato.
15. **Verifique as comunicações enviadas:** o sistema enfileira e-mail transacional (`ALTA`) e alerta na Área do Candidato.
16. **Acompanhe o envio do documento pelo candidato** (na Área do Candidato, ele envia o comprovante diretamente em **Pendências** ou **Detalhes da Inscrição**, sem botão finalizador adicional).
17. **Analise a documentação recebida** na aba **Documentos** da inscrição.
18. **Aprove ou solicite reenvio** caso o comprovante esteja ilegível ou incompleto.
19. **Verifique a situação final** no checklist de homologação (8 verificações).
20. **Responda e encerre o chamado** de suporte (quando aplicável) e confira o registro em **Auditoria**.

### Demonstração interativa

<div class="areman-tela" data-guia="admin-isencao" data-guia-titulo="Atribuição Administrativa de Isenção">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-inscricao-detalhe.html" data-src="../../../../telas/administrador/admin-inscricao-detalhe.html" title="Ficha da Inscrição — Isenção Administrativa" style="height: 820px;"></iframe>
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
- **Inscrição com pagamento já confirmado (`PAGO`):** o sistema bloqueia a concessão de isenção administrativa e não realiza estorno automático. Se o candidato tiver direito à devolução por força do edital ou decisão formal, trate o reembolso externamente pelo fluxo financeiro institucional/PagBank.
- **Isenção concedida com solicitação de documentos (`escopo ISENCAO`):** a inscrição consta financeiramente como `ISENTO` e **não fica bloqueada para homologação** por causa do comprovante de isenção, mas a pendência fica visível para o candidato enviar o arquivo e a equipe conferir na Aba 3 (**Documentos**).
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
1. Acesse **Processos Seletivos → Inscrições → [Ficha da Inscrição] → Aba 3 (Documentos)** e localize o bloco **Bonificações e Pontuação Adicional**.
2. Clique em **Atribuir Bonificação** *(requer permissão `bonificacoes.conceder`)* e selecione o **Tipo de Bonificação Vinculado ao Processo** (o percentual e a forma de aplicação vêm configurados do edital e são somente leitura).
3. Escolha a **Regra de Liberação da Pontuação**:
   - **Aguardar comprovação:** exige os documentos comprobatórios previstos ao candidato e só aplica a pontuação após conferência e deferimento;
   - **Liberar pontuação agora:** defere imediatamente (`DEFERIDA`), podendo opcionalmente solicitar comprovante posterior apenas para registro.
4. Informe a **Referência à Autorização da Comissão** (obrigatória se o prazo normal de inscrições já estiver encerrado), a **Justificativa Administrativa** obrigatória (mín. 5 caracteres) e se deseja **Enviar notificação por e-mail ao candidato**.
5. Confirme a atribuição: o snapshot original da inscrição é preservado; no modo *Aguardar comprovação*, o candidato recebe alerta no painel, pendência de comprovação e e-mail transacional para anexar o comprovante e confirmar a declaração complementar, após o que a equipe define **Deferida** ou **Indeferida**.
6. **Se a Apuração de Resultados já tiver sido executada:** a alteração marcará a apuração como **`DESATUALIZADA`** (SHA-256). Acesse **Apuração de Resultados** e execute um novo processamento (ou **Reabertura** formal se já estiver fechada) para refletir a bonificação na nota final.

### Demonstração interativa

<div class="areman-tela" data-guia="admin-bonificacao" data-guia-titulo="Atribuição Administrativa de Bonificação">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-inscricao-detalhe.html" data-src="../../../../telas/administrador/admin-inscricao-detalhe.html" title="Ficha da Inscrição — Bonificação Administrativa" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Modelo sugerido de resposta ao chamado

!!! tip "Sugestão editorial de atendimento (não é template oficial cadastrado no sistema)"
    ```text
    Olá. A bonificação solicitada foi vinculada administrativamente à sua inscrição INS-2026-DEMO01. Acesse a Área do Candidato → Pendências para anexar o comprovante exigido e confirmar a declaração complementar dentro do prazo informado, para que a comissão possa concluir a validação.
    ```

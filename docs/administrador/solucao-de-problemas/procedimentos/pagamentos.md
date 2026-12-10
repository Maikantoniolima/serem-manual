# Procedimentos — Pagamentos

## 1. Candidato informa que pagou, mas o sistema não reconheceu (Fluxo em 14 etapas)

### Situação
O candidato envia chamado informando que efetuou o pagamento via PIX, Boleto ou Cartão, mas sua inscrição continua exibindo status `PENDENTE` / `AGUARDANDO_PAGAMENTO`.

> **Regra de integridade financeira:** o AREMAN **não possui baixa manual** ("marcar como pago"), **não possui estorno/reembolso administrativo** e **não aceita comprovante enviado pelo candidato como liquidação automática**. A confirmação ocorre exclusivamente via retorno oficial do PagBank (webhook ou conciliação).

### Passo a passo operacional (14 etapas)
1. **Receba o chamado** na categoria `Pagamento` (`SUP-000001`) e confira o anexo enviado (se houver).
2. **Identifique a inscrição** pelo protocolo (`INS-2026-DEMO01`) ou CPF do candidato.
3. **Acesse Gestão Financeira → Pagamentos** e localize a cobrança correspondente.
4. **Verifique o valor** da cobrança e confira se há etiqueta `divergencia_valor`.
5. **Verifique a situação financeira atual** da cobrança e da inscrição.
6. **Verifique o método de pagamento** (`PIX`, `BOLETO`, `CREDIT_CARD`, `DEBIT_CARD`).
7. **Clique em Detalhes** na cobrança para inspecionar a linha do tempo, data de criação, vencimento e eventuais anomalias.
8. **Avalie o prazo bancário:** para **Boleto**, a compensação bancária leva de 1 a 3 dias úteis.
9. **Clique em Conciliar** (ação individual) para consultar em tempo real a situação oficial da transação na API do PagBank.
10. **Confira o resultado retornado:** se liquidada no gateway, o status muda imediatamente para **`PAGO`**.
11. **Se várias cobranças estiverem pendentes** (ex.: instabilidade momentânea de webhook), acione o **Motor de Compensação** em lote (até 500 itens por lote; critérios `divergentes`, `nunca_verificados_manual` ou `expirados`; pausa automática após 3 erros consecutivos).
12. **Verifique o reflexo na inscrição:** ao mudar para `PAGO`, a inscrição fica financeiramente regular e o sistema enfileira o e-mail **`PAGAMENTO_CONFIRMADO`** (`ALTA`).
13. **Responda ao candidato** informando a confirmação (ou, se seguir pendente no PagBank, orientando sobre prazo bancário/verificação junto ao banco emissor).
14. **Encerre o chamado** (ou encaminhe ao setor financeiro com os dados do protocolo se houver divergência no painel oficial do PagBank).

### Demonstração interativa

<div class="areman-tela" data-guia="admin-verificacao-pagamento" data-guia-titulo="Verificação e Conciliação de Pagamento">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-pagamentos.html" data-src="../../../../telas/administrador/admin-pagamentos.html" title="Módulo Pagamentos — Conciliação e Motor de Compensação" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Modelos sugeridos de resposta ao chamado

!!! tip "Sugestão editorial — Pagamento confirmado após conciliação (não é template oficial)"
    ```text
    Olá. Realizamos a conciliação da cobrança referente à inscrição INS-2026-DEMO01 junto ao PagBank e confirmamos que o pagamento consta como PAGO no sistema. Sua situação financeira está regularizada; continue acompanhando a homologação na Área do Candidato.
    ```

!!! tip "Sugestão editorial — Pagamento ainda não confirmado no PagBank (não é template oficial)"
    ```text
    Olá. Consultamos a cobrança referente à inscrição INS-2026-DEMO01 junto ao PagBank e, até o momento, a liquidação bancária ainda não foi confirmada. Para boletos, o prazo de compensação é de até 3 dias úteis. Caso o prazo já tenha sido superado, verifique junto à sua instituição bancária se o pagamento foi efetivamente debitado ou estornado e retorne neste chamado com o comprovante completo.
    ```

---

## 2. Outros problemas financeiros e quem resolve

| Situação | Classificação | Como proceder |
|---|---|---|
| **Pagamento em processamento (`EM_ANALISE`)** | Depende do provedor externo | Aguardar retorno do emissor/PagBank ou acionar **Conciliar** após algumas horas. |
| **Link PagBank expirado (30 min) ou boleto vencido** | Resolvido pelo próprio candidato | Enquanto a janela de pagamento do edital estiver aberta, o candidato gera nova cobrança em [Pagamentos](../../../candidato/inscricao/pagamento-da-taxa.md). |
| **Pagamento recusado (`RECUSADO`)** | Resolvido pelo próprio candidato | Candidato pode tentar novamente com outro cartão ou escolher PIX/Boleto dentro do prazo. |
| **Pagamento duplicado / `duplicado` / pedido de reembolso** | Depende de análise institucional / provedor externo | O sistema não possui estorno administrativo. Conferir na aba Detalhes, validar no painel oficial do PagBank e seguir o procedimento financeiro institucional de reembolso (quando previsto no edital). |
| **Anomalia `pago_fora_do_prazo` ou `divergencia_valor`** | Depende de análise institucional | Abrir **Detalhes**, conferir datas/valores e submeter à deliberação da comissão antes de homologar. |
| **Pagamento confirmado (`PAGO`), mas inscrição não homologada** | Resolvido pela administração | Conferir o [Checklist de Homologação](homologacao.md) — pagamento regular não dispensa aprovação documental. |
| **Cobrança exibida em inscrição que foi isentada** | Resolvido pela administração | Conferir se o status financeiro da inscrição está `ISENTO`; cobranças antigas não bloqueiam inscrições isentas. |

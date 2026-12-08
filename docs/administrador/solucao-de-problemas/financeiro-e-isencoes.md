# Financeiro e Isenções

### Candidato afirma que pagou, mas a inscrição continua `PENDENTE`

1. Acesse [Pagamentos](../gestao-financeira/pagamentos.md) e localize a cobrança pelo CPF ou protocolo da inscrição.
2. Verifique o método de pagamento:
   - **PIX / Cartão:** clique em **Conciliar** na linha da cobrança para consultar em tempo real a API do PagBank.
   - **Boleto:** lembre-se de que a compensação bancária pode levar de 1 a 3 dias úteis. Passado esse prazo, clique em **Conciliar**.
3. Se várias cobranças estiverem desatualizadas simultaneamente, execute o **Motor de Compensação** (até 500 itens por lote).
4. Se o status continuar `PENDENTE` mesmo após a conciliação e fora do prazo bancário, solicite o comprovante pelo chamado de [Suporte](../portal-e-comunicacao/suporte-chamados.md) e confira diretamente no painel oficial do PagBank.

### Onde fica o botão de "Dar Baixa Manual" ou "Estornar Pagamento"?

- **Esclarecimento:** por política de integridade e auditoria financeira, o AREMAN **não possui baixa manual de pagamento** nem **ação administrativa de estorno/reembolso**.
- Toda confirmação (`PAGO`), cancelamento ou estorno (`ESTORNADO`) precisa refletir o estado real retornado pelo gateway PagBank via webhook ou conciliação.

### Apareceu etiqueta de anomalia (`duplicado`, `pago_fora_do_prazo`, `divergencia_valor`, `requer_analise_financeira`)

- **Causa:** o sistema detectou inconsistência entre o retorno do PagBank e a regra da inscrição (por exemplo, dois pagamentos liquidados para a mesma inscrição ou liquidação após o prazo).
- **Como resolver:** abra **Detalhes** da cobrança em [Pagamentos](../gestao-financeira/pagamentos.md), confira a linha do tempo, valide os valores e trate a situação junto ao financeiro/PagBank antes de homologar a inscrição.

### Como deferir ou indeferir uma Isenção de Taxa?

- As solicitações de isenção são analisadas **dentro da ficha da inscrição** (aba específica de Isenção em [Inscrições](../processos-seletivos/inscricoes.md)), e não no módulo de Pagamentos.
- Ao deferir a isenção, a situação financeira da inscrição passa a `ISENTO` e o candidato é notificado automaticamente. Ao indeferir, o motivo é obrigatório e o candidato passa a ter a cobrança liberada conforme o cronograma do edital.

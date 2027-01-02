# Financeiro e Isenções

### Candidato afirma que pagou, mas a inscrição continua `PENDENTE`

1. Acesse [Pagamentos](../gestao-financeira/pagamentos.md) e localize a cobrança pelo CPF ou protocolo da inscrição.
2. Verifique o método de pagamento:
   - **PIX / Cartão:** clique em **Conciliar** na linha da cobrança para consultar em tempo real a API do PagBank.
   - **Boleto:** lembre-se de que a compensação bancária pode levar de 1 a 3 dias úteis. Passado esse prazo, clique em **Conciliar**.
3. Se várias cobranças estiverem desatualizadas simultaneamente, execute o **Motor de Compensação** (até 500 itens por lote).
4. Se o status continuar `PENDENTE` mesmo após a conciliação e fora do prazo bancário, solicite o comprovante pelo chamado de [Suporte](../portal-e-comunicacao/suporte-chamados.md) e confira diretamente no painel oficial do PagBank.

### Onde fica o botão de "Dar Baixa Manual" ou como registrar/executar um Estorno?

- **Baixa manual (não existe):** por política de integridade e auditoria financeira, o AREMAN **não possui baixa manual de pagamento**. Toda confirmação (`PAGO`) precisa refletir o retorno oficial do gateway PagBank via webhook ou conciliação.
- **Gestão e Tratamento Financeiro (em Gestão Financeira → Detalhes do Pagamento → botão Tratar pagamento):**
  - **Registrar estorno manual** *(permissão `pagamentos.estornos.manual`)*: fluxo direto em etapa única no modal **Tratamento financeiro** para registrar uma devolução já efetivamente realizada fora do sistema (ex.: painel PagBank ou transferência bancária), mediante comprovante privado obrigatório — **não dispara chamada financeira à API**.
  - **Solicitar estorno via PagBank** *(permissão `pagamentos.estornos.solicitar_api`)*: fluxo em duas etapas (decisão financeira seguida de conferência e confirmação) para solicitar devolução via API oficial do PagBank mediante reautenticação e confirmação explícita. **Permanece desabilitado por padrão em produção** até homologação controlada; enquanto desabilitado (ou para modalidades ainda não homologadas, como Boleto), o modal exibe o motivo e atalhos para o registro de estorno manual ou encaminhamento.

### Apareceu etiqueta de anomalia (`duplicado`, `pago_fora_do_prazo`, `divergencia_valor`, `requer_analise_financeira`)

- **Causa:** o sistema detectou inconsistência entre o retorno do PagBank e a regra da inscrição (por exemplo, dois pagamentos liquidados para a mesma inscrição ou liquidação após o prazo).
- **Como resolver:** abra **Detalhes** da cobrança em [Pagamentos](../gestao-financeira/pagamentos.md), confira a linha do tempo, valide os valores e trate a situação junto ao financeiro/PagBank antes de homologar a inscrição.

### Como deferir ou indeferir uma Isenção de Taxa?

- As solicitações de isenção são analisadas **dentro da ficha da inscrição** (aba específica de Isenção em [Inscrições](../processos-seletivos/inscricoes.md)), e não no módulo de Pagamentos.
- Ao deferir a isenção, a situação financeira da inscrição passa a `ISENTO` e o candidato é notificado automaticamente. Ao indeferir, o motivo é obrigatório e o candidato passa a ter a cobrança liberada conforme o cronograma do edital.

### Por que o botão de excluir uma inscrição aparece como "Protegida" ou bloqueia a exclusão?

- **Causa:** o sistema bloqueia a exclusão ordinária de qualquer inscrição que possua **histórico financeiro relevante** (pagamento liquidado, cobrança externa emitida, tentativa em estado incerto, estorno ou disputa) para impedir a perda ou ocultação de registros financeiros auditáveis.
- **Como resolver:** não tente excluir a inscrição. Utilize a ação **Cancelar Inscrição** na ficha da inscrição ([Inscrições](../processos-seletivos/inscricoes.md#fluxo-cancelamento-integrado)), que preserva o histórico contábil e orienta o tratamento financeiro aplicável (encaminhar para análise, registrar estorno manual, solicitar estorno via PagBank quando habilitado ou registrar decisão fundamentada sem devolução). Apenas rascunhos ou inscrições sem histórico financeiro relevante (e sem recursos protocolados) podem ser excluídos.

### Por que "Total Cobrado dos Candidatos" difere de "Arrecadação Bruta Nominal" ou por que "Tarifas do Gateway" aparece como "Indisponível"?

- **Juros de parcelamento (comprador):** quando o candidato parcela no cartão de crédito com juros assumidos pelo comprador, o total cobrado no gateway inclui esses juros, mas eles pertencem à operadora/gateway e **não** integram a receita nominal da taxa de inscrição. A seção **Composição Financeira** (na página do pagamento) e a aba **Financeiro** da [Inteligência Gerencial](../relatorios/inteligencia-gerencial.md#aba-financeiro-diagnostico) apresentam esses valores separadamente.
- **Tarifas do Gateway e Receita Líquida Efetiva:** quando a integração não recebe automaticamente as tarifas descontadas pelo PagBank em cada transação, o sistema exibe **Informação indisponível** / **Não apurada** em vez de exibir `R$ 0,00`, preservando a transparência contábil.

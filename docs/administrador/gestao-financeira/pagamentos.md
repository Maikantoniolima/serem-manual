# Pagamentos

## Visão geral

O módulo **Pagamentos** (`/admin/pagamentos`) centraliza o acompanhamento das cobranças de taxa de inscrição integradas ao gateway **PagBank**, permitindo consultar a linha do tempo de cada transação, identificar anomalias financeiras, conciliar cobranças individuais e executar o **Motor de Compensação** em lote.

> **Importante — Integridade financeira e irreversibilidade do estorno:** o sistema **não possui baixa manual** ("marcar como pago manualmente"), **não possui ação administrativa de estorno/reembolso** e **não permite sobrescrever status financeiro manualmente**. Toda alteração de status ocorre exclusivamente por retorno oficial do PagBank (webhook automático ou conciliação via API). Quando um pagamento é marcado como **`ESTORNADO`** (por reembolso integral ou parcial processado no PagBank), **nunca regride** para `PAGO`. Da mesma forma, inscrições já com status **`PAGO`** ficam bloqueadas para [Isenção Administrativa](../processos-seletivos/inscricoes.md#fluxo-isencao-administrativa).

## Como acessar

No menu lateral esquerdo, clique em **Gestão Financeira → Pagamentos**.

- **Visualização:** `pagamentos.view` ou `financeiro.view`.
- **Conciliação individual e Motor de Compensação:** `pagamentos.reconcile`, `pagamentos.manage` ou `financeiro.manage`.
- **Diagnóstico operacional:** `pagamentos.debug`.

## Conhecendo a interface

<div class="areman-tela" data-guia="admin-verificacao-pagamento" data-guia-titulo="Verificação e Conciliação de Pagamento">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-pagamentos.html" data-src="../../../telas/administrador/admin-pagamentos.html" title="Módulo de Pagamentos" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### 1. Indicadores (KPIs)

O topo da tela apresenta quatro cartões consolidados para o recorte filtrado:

| Indicador | O que contabiliza |
|---|---|
| **Valor Arrecadado** | Soma monetária apenas das cobranças com status `PAGO`. |
| **Pagos** | Quantidade de cobranças confirmadas (`PAGO`). |
| **Pendentes** | Quantidade de cobranças aguardando liquidação (`PENDENTE`, `EM_ANALISE`, `WAITING`). |
| **Estornados / Cancelados** | Quantidade de cobranças encerradas sem liquidação válida (`CANCELADO`, `ESTORNADO`, `RECUSADO`). |

### 2. Filtros disponíveis

- Busca textual (protocolo da inscrição, nome do candidato, CPF ou referência da cobrança).
- **Processo Seletivo**.
- **Status** (`PAGO`, `PENDENTE` / `WAITING`, `EM_ANALISE` / `IN_ANALYSIS`, `EXPIRADO` / `EXPIRED`, `CANCELADO` / `CANCELED`, `RECUSADO` / `DECLINED`, `ESTORNADO` / `REFUNDED`, `ESTORNO_SOLICITADO` / `REFUND_PENDING`, `CHARGEBACK_EM_DISPUTA`).
- **Método de pagamento** (`PIX`, `BOLETO`, `CREDIT_CARD`, `DEBIT_CARD`).
- **Anomalias** (filtra transações marcadas para conferência financeira).

## Métodos de pagamento suportados

| Método | Comportamento no sistema |
|---|---|
| **PIX** | Liquidação quase imediata após o pagamento do QR Code; confirmação via webhook ou conciliação. |
| **BOLETO** | Emissão direta integrada ao PagBank com data de vencimento determinística e reaproveitamento automático de boleto ativo ainda válido para a mesma inscrição. Compensação bancária sujeita ao prazo da rede bancária. |
| **CREDIT_CARD** | Pagamento com cartão de crédito; pode passar brevemente por `EM_ANALISE` antes de `PAGO` ou `RECUSADO`. |
| **DEBIT_CARD** | Pagamento com cartão de débito sujeito à autenticação do emissor. |

## Anomalias financeiras monitoradas

Quando o sistema detecta inconsistências no retorno do gateway ou na situação da inscrição, sinaliza o registro com etiquetas de atenção:

- **`duplicado`:** mais de uma tentativa ou liquidação detectada para a mesma inscrição.
- **`pago_fora_do_prazo`:** liquidação recebida após o encerramento da janela regular de pagamento.
- **`divergencia_valor`:** valor liquidado diferente do valor esperado da taxa de inscrição.
- **`requer_analise_financeira`:** situação que exige conferência humana (ex.: estorno solicitado, chargeback em disputa ou anomalia de conciliação).

## Ações disponíveis por cobrança

1. **Detalhes:** abre o painel com a linha do tempo da transação, dados da inscrição vinculada, datas de criação/vencimento/liquidação, histórico de atualizações e etiquetas de anomalia.
2. **Conciliar (individual):** consulta em tempo real a situação atual da cobrança diretamente na API oficial do PagBank e sincroniza o status local se houver confirmação ainda não refletida pelo webhook.
3. **Diagnóstico (restrito a `pagamentos.debug`):** exibe resumo operacional de sincronização para análise de incidentes pela equipe autorizada, sem expor credenciais ou dados sensíveis de integração.

## Motor de Compensação em lote

Para atualizar múltiplas cobranças pendentes ou divergentes sem precisar conciliar uma a uma:

1. Clique em **Motor de Compensação** na barra superior do módulo.
2. Escolha o critério de seleção do lote:
   - **`divergentes`:** cobranças com sinalização de divergência ou pendência prolongada.
   - **`nunca_verificados_manual`:** cobranças pendentes que ainda não passaram por consulta ativa.
   - **`expirados`:** boletos ou cobranças vencidas para confirmar se houve liquidação tardia (especialmente compensação bancária D+1/D+2).
3. O motor processa até **500 itens por lote**, com controle adaptativo de ritmo (pacing) para respeitar os limites do gateway e **pausa automática caso ocorram 3 erros consecutivos** de comunicação.
4. Além do acionamento manual, a rotina agendada do sistema executa a reconciliação automática a cada **5 minutos** para manter os pagamentos sincronizados.

## Reflexos da confirmação de pagamento

Assim que uma cobrança passa para `PAGO` (por webhook ou conciliação):

1. A situação financeira da inscrição vinculada é atualizada para `PAGO`.
2. A inscrição torna-se elegível à conferência de homologação (e às etapas seguintes, como a Prova Teórica, respeitadas as regras do edital).
3. O sistema enfileira automaticamente o e-mail transacional **`PAGAMENTO_CONFIRMADO`** com prioridade **`ALTA`** para o candidato.
4. Todo evento fica registrado na [Auditoria](../administracao/auditoria.md).

## Fluxo operacional: quando um candidato diz que pagou e o status segue Pendente

1. Localize a inscrição em **Pagamentos** pelo CPF, protocolo ou nome.
2. Verifique o **método**: para **Boleto**, considere o prazo de compensação bancária (1 a 3 dias úteis).
3. Clique em **Conciliar** na linha da cobrança para consultar o status atualizado no PagBank.
4. Caso existam várias cobranças afetadas (ex.: oscilação momentânea de rede), acione o **Motor de Compensação**.
5. Se a cobrança continuar `PENDENTE` após a conciliação e fora do prazo de compensação, solicite o comprovante pelo módulo [Suporte (Chamados)](../portal-e-comunicacao/suporte-chamados.md) e valide no painel oficial do PagBank.

## Veja também

- [Inscrições](../processos-seletivos/inscricoes.md)
- [Entenda os status do sistema](../status/entenda-os-status.md)
- [Solução de problemas — Financeiro e Isenções](../solucao-de-problemas/financeiro-e-isencoes.md)
- [Área do Candidato: Pagamentos](../../candidato/inscricao/pagamento-da-taxa.md)

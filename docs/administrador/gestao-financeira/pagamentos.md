# Pagamentos

## Visão geral

O módulo **Pagamentos** (`/admin/pagamentos`) centraliza o acompanhamento das cobranças de taxa de inscrição integradas ao gateway **PagBank**, permitindo consultar a linha do tempo de cada transação, identificar anomalias financeiras, conciliar cobranças individuais e executar o **Motor de Compensação** em lote.

> **Importante — Integridade financeira, decisões auditadas e estornos controlados:** o sistema **não possui baixa manual** ("marcar como pago manualmente") nem permite sobrescrever status financeiro arbitrariamente. Confirmações de liquidação (`PAGO`) continuam exclusivas do retorno oficial do PagBank (webhook ou conciliação). A partir das Fases 3, 4 e 5, o módulo passou a contar com **Análise e Decisão Financeira** (histórico imutável para pagamentos sinalizados), **Estorno Manual** (para registrar e comprovar devoluções realizadas fora da aplicação, sem disparo à API) e **Estorno via API PagBank** (sujeito a habilitação administrativa controlada, desabilitado por padrão em produção até homologação específica, com reautenticação e confirmação explícita). Quando um pagamento é integralmente estornado (`ESTORNADO`), **nunca regride** para `PAGO`. Da mesma forma, inscrições já com status **`PAGO`** ficam bloqueadas para [Isenção Administrativa](../processos-seletivos/inscricoes.md#fluxo-isencao-administrativa).

## Como acessar

No menu lateral esquerdo, clique em **Gestão Financeira → Pagamentos**.

- **Visualização:** `pagamentos.view` ou `financeiro.view`.
- **Conciliação individual e Motor de Compensação:** `pagamentos.reconcile`, `pagamentos.manage` ou `financeiro.manage`.
- **Diagnóstico operacional:** `pagamentos.debug`.
- **Análise e Decisão Financeira (permissões granulares):** `pagamentos.analisar` (parecer/encaminhamento) e `pagamentos.decidir_quitacao` (aprovar ou recusar quitação).
- **Estornos e Reembolsos (permissões granulares — não liberadas por permissão genérica de edição):** `pagamentos.estornos.view` (consulta), `pagamentos.estornos.manual` (registro manual comprovado), `pagamentos.estornos.solicitar_api` (solicitar estorno via API PagBank), `pagamentos.estornos.autorizar_api` (autorização em 2ª alçada quando exigida), `pagamentos.estornos.comprovantes` (download privado de comprovantes), `pagamentos.estornos.reconciliar` (reconciliação de operações incertas) e `pagamentos.estornos.configurar_api` (configuração da política de estornos via API em [PagBank / PagSeguro](../administracao/pagbank.md)).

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
| **Valor Arrecadado** | Saldo nominal ativo das cobranças confirmadas (`PAGO`), descontando uma única vez eventuais valores estornados confirmados (diferenciado da arrecadação bruta histórica). |
| **Pagos** | Quantidade de cobranças confirmadas (`PAGO`) ativas. |
| **Pendentes** | Quantidade de cobranças aguardando liquidação (`PENDENTE`, `EM_ANALISE`, `WAITING`). |
| **Estornados / Cancelados** | Quantidade de cobranças encerradas sem liquidação válida (`CANCELADO`, `ESTORNADO`, `RECUSADO`). |

### 2. Filtros disponíveis e pesquisa exata por protocolo

- **Pesquisa inteligente (`busca`):** aceita protocolo completo da inscrição (com **correspondência exata prioritária**, sem misturar resultados de terceiros), UUID, referências externas do PagBank (`ORDE_`, `CHAR_`, `CHEC_`), ID do pagamento (`#123`), nome do candidato ou CPF numérico. Os links **Analisar em Pagamentos** e **Abrir em Gestão Financeira** na ficha da inscrição aplicam o filtro automaticamente ao abrir a listagem (e o botão **Voltar** da página dedicada preserva os filtros ativos).
- **Indicadores globais vs. recorte filtrado:** os quatro cartões superiores exibem os **indicadores globais do gateway PagBank** e sinalizam explicitamente quando a tabela abaixo está filtrada.
- **Processo Seletivo**, **Status**, **Ambiente** e **Período**.

## Métodos de pagamento suportados

| Método | Comportamento no sistema |
|---|---|
| **PIX** | Liquidação quase imediata após o pagamento do QR Code; confirmação via webhook ou conciliação. |
| **BOLETO** | Emissão integrada ao PagBank com controle de vencimento limitado ao prazo financeiro do edital (quando emitido via Boleto Direto) e reaproveitamento automático de boleto ativo ainda válido para a mesma inscrição. Como a compensação bancária pode ocorrer em dias úteis posteriores, quando a data efetiva do pagamento pelo candidato não puder ser comprovada de forma conclusiva em relação ao prazo do edital, o pagamento recebido é preservado e encaminhado automaticamente para **análise financeira** (sem aprovação nem recusa automática). |
| **CREDIT_CARD** | Pagamento com cartão de crédito à vista ou parcelado; pode passar brevemente por `EM_ANALISE` antes de `PAGO` ou `RECUSADO`. Em pagamentos parcelados com juros assumidos pelo comprador comprovados nos dados do provedor, o sistema reconhece a quitação da taxa nominal sem gerar falso alerta de divergência de valor, separando os juros do comprador da receita institucional. |
| **DEBIT_CARD** | Pagamento com cartão de débito sujeito à autenticação do emissor. |

## Anomalias financeiras monitoradas

Quando o sistema detecta inconsistências no retorno do gateway ou na situação da inscrição, sinaliza o registro com etiquetas de atenção:

- **`duplicado`:** mais de uma tentativa ou liquidação detectada para a mesma inscrição.
- **`pago_fora_do_prazo`:** liquidação recebida após o encerramento da janela regular de pagamento (ou boleto com data efetiva inconclusiva encaminhado para conferência).
- **`divergencia_valor`:** valor liquidado diferente do valor esperado da taxa de inscrição sem comprovação financeira de juros legítimos do comprador.
- **`requer_analise_financeira`:** situação que exige conferência humana (ex.: pagamento fora do prazo, boleto com data efetiva inconclusiva, pagamento recebido em inscrição excluída ou cancelada, estorno solicitado, chargeback em disputa ou anomalia de conciliação).

## Ações disponíveis por cobrança, página dedicada e Composição Financeira

1. **Modal Detalhes do Pagamento & Webhooks:** carregado sob demanda ao clicar em **Detalhes** na listagem, apresenta a identificação da transação, resumo da **Composição Financeira**, histórico de eventos/webhooks recebidos e o atalho **Abrir página completa**.
2. **Página dedicada do pagamento (`/admin/pagamentos/{id}`):** acessível diretamente por link (inclusive a partir da ficha da inscrição, da ficha do candidato e do Diagnóstico Financeiro), exibe:
   - **Identificação da Transação e Vínculo Acadêmico:** situação local e do provedor, origem da confirmação, datas principais, referências (`UUID`, `CHEC_`, `ORDE_`, `CHAR_`), candidato (CPF mascarado), protocolo e processo.
   - **Composição Financeira:** apresenta separadamente a **Taxa Original da Inscrição**, o **Valor Nominal da Cobrança**, o **Total Pago pelo Candidato**, o **Meio / Parcelas**, os **Juros do Parcelamento** (indicando quando são encargos do comprador que não compõem receita institucional), **Acréscimos / Descontos**, **Tarifas do Gateway** (exibidas como *Informação indisponível* quando não informadas automaticamente pelo provedor) e **Receita Líquida Institucional** (exibida como *Não apurada* enquanto as tarifas do gateway não estiverem disponíveis).
   - **Análise e Decisão Financeira** *(exibida somente quando o pagamento está sinalizado para análise ou possui histórico de decisões)*: permite registrar pareceres fundamentados em histórico imutável (`APROVAR_QUITACAO`, `RECUSAR_QUITACAO`, `MANTER_EM_ANALISE`, `ENCAMINHAR_ESTORNO`, `JUSTIFICAR_OCORRENCIA`), exigindo data efetiva comprovada e evidência documental privada quando a aprovação depender da comprovação do prazo (ex.: boletos com data efetiva inconclusiva). A recusa da quitação preserva intacto o recebimento financeiro real, nunca altera automaticamente o status acadêmico da inscrição e as decisões administrativas registradas são preservadas contra sobrescrita por webhooks ou conciliações repetidas (exceto diante de nova evidência material).
   - **Estornos e Reembolsos (Operacional conforme RBAC):** apresenta 6 indicadores consolidados (*Original Recebido*, *Total Estornado*, *Em Processamento*, *Valores Reservados*, *Saldo Remanescente* e *Disponível p/ Devolução*), o botão **Estorno** (disponível também no modal *Detalhes do Pagamento & Webhooks*) com duas opções distintas e a tabela de histórico com comprovantes privados:
     - **Registrar estorno manual (`pagamentos.estornos.manual`):** registra devoluções efetivamente realizadas fora da aplicação (painel PagBank, transferência bancária ou procedimento institucional), **sem disparar qualquer chamada financeira ao PagBank**. Para confirmação de devolução realizada, exige comprovante válido em storage privado, **identificador da operação externa** e **declaração explícita de conferência efetiva do comprovante** (diferenciando devolução comprovada de intenção/pendência em conferência). Quando a **segunda alçada** estiver ativa para o ambiente, a confirmação manual também passa pela aprovação de um segundo operador autorizado. Bloqueia referências externas duplicadas ou valores acima do saldo disponível.
     - **Estornar via PagBank (`pagamentos.estornos.solicitar_api`):** solicita devolução oficial via API (`POST /charges/{charge_id}/cancel`) com chave de idempotência persistida (janela de retenção de **48 horas** no PagBank — após esse prazo, qualquer operação incerta exige reconciliação prévia obrigatória), reserva prévia de saldo, prévia completa da operação, confirmação explícita, **reautenticação por senha** e suporte opcional a **2ª alçada com segregação de funções** (`pagamentos.estornos.autorizar_api`). **Atenção:** este recurso permanece **desabilitado por padrão em produção** até homologação controlada em Sandbox e habilitação explícita em [PagBank / PagSeguro](../administracao/pagbank.md); apenas modalidades homologadas (PIX e Cartão de Crédito) são aceitas por padrão, enquanto Boleto permanece bloqueado como não homologado. Em caso de timeout, HTTP `408`/`409`/`429`/`5xx` ou resposta incompleta, a operação é registrada como **Estado Incerto** mantendo o saldo reservado até reconciliação (`pagamentos.estornos.reconciliar` ou recuperação automática pela rotina agendada de conciliação), impedindo retentativas cegas.
     - **Comprovantes privados (`pagamentos.estornos.comprovantes`):** após confirmação efetiva do estorno, o sistema preserva o comprovante anexado (no manual) ou emite comprovante institucional AREMAM em PDF com código SHA-256 em storage privado (nunca exposto no portal público de autenticidade, nunca listado como pendência documental do candidato e nunca emitido para operações pendentes, incertas ou recusadas). Caso ocorra falha pontual na geração do PDF, a confirmação financeira permanece válida e o comprovante pode ser gerado de forma idempotente posteriormente sem repetir movimentações financeiras.
   - **Classificação padronizada de duplicidade:** a listagem, a página dedicada e a ficha da inscrição utilizam a mesma regra canônica sobre valores nominais, distinguindo **Quitação Principal**, **Excedente** (*candidato sugerido a estorno*), **Parcialmente Estornado** e **Estornado Integralmente**. O estorno confirmado de uma transação excedente preserva os dois registros históricos, zera o excedente e mantém a inscrição homologada enquanto a obrigação nominal continuar atendida.
   - **Histórico de Eventos e Webhooks:** trilha cronológica de eventos validados (payloads técnicos completos permanecem restritos a perfis com `pagamentos.debug`).
3. **Conciliar (individual) / Verificar Compensação:** consulta em tempo real a situação atual da cobrança diretamente na API oficial do PagBank e sincroniza o status local se houver confirmação ainda não refletida pelo webhook.
4. **Diagnóstico Técnico (restrito a `pagamentos.debug`):** exibe resumo operacional de sincronização para análise de incidentes pela equipe autorizada, sem expor credenciais ou dados sensíveis de integração.

## Proteção de registros financeiros e webhooks históricos

- **Bloqueio de exclusão de registros com histórico financeiro:** pagamentos com liquidação confirmada, cobrança externa emitida, tentativa em estado incerto, estorno ou disputa não podem ser excluídos por operações administrativas ordinárias. Inscrições vinculadas a esses registros também têm sua exclusão bloqueada, preservando integralmente a trilha contábil.
- **Rastreabilidade de webhooks em registros excluídos historicamente:** caso o PagBank envie uma notificação autêntica vinculada a um registro previamente excluído logicamente, o sistema registra o evento financeiro e sinaliza a divergência para conferência administrativa sem restaurar, reabrir ou homologar automaticamente a inscrição.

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

# Pagamentos

## Visão geral

O módulo **Pagamentos** (`/admin/pagamentos`) centraliza o acompanhamento das cobranças de taxa de inscrição integradas ao gateway **PagBank**, permitindo consultar a linha do tempo de cada transação, identificar anomalias financeiras, conciliar cobranças individuais e executar o **Motor de Compensação** em lote.

> **Importante — Integridade financeira, tratamento unificado e estornos controlados:** o sistema **não possui baixa manual** ("marcar como pago manualmente") nem permite sobrescrever status financeiro arbitrariamente. Confirmações de liquidação (`PAGO`) continuam exclusivas do retorno oficial do PagBank (webhook ou conciliação). A partir das Fases 3, 4 e 5, a página do pagamento passou a concentrar análises, decisões administrativas, estornos e reembolsos na seção unificada **Gestão e Tratamento Financeiro**, com ações acionadas sob demanda pelo botão **Tratar pagamento** (histórico imutável de decisões, **Estorno Manual** sem disparo à API e **Estorno via API PagBank** em duas etapas — desabilitado por padrão em produção até homologação específica, com reautenticação e confirmação explícita). Quando um pagamento é integralmente estornado (`ESTORNADO`), **nunca regride** para `PAGO`. Da mesma forma, inscrições já com status **`PAGO`** ficam bloqueadas para [Isenção Administrativa](../processos-seletivos/inscricoes.md#fluxo-isencao-administrativa).

## Como acessar

No menu lateral esquerdo, clique em **Gestão Financeira → Pagamentos**.

- **Visualização:** `pagamentos.view` ou `financeiro.view`.
- **Conciliação individual e Motor de Compensação:** `pagamentos.reconcile`, `pagamentos.manage` ou `financeiro.manage`.
- **Diagnóstico operacional:** `pagamentos.debug`.
- **Gestão e Tratamento Financeiro — decisões administrativas (permissões granulares):** `pagamentos.analisar` (parecer, justificativa e encaminhamento para estorno) e `pagamentos.decidir_quitacao` (aprovar ou recusar quitação).
- **Gestão e Tratamento Financeiro — estornos e reembolsos (permissões granulares — não liberadas por permissão genérica de edição):** `pagamentos.estornos.view` (consulta), `pagamentos.estornos.manual` (registro manual comprovado), `pagamentos.estornos.solicitar_api` (solicitar estorno via API PagBank), `pagamentos.estornos.autorizar_api` (autorização em 2ª alçada quando exigida), `pagamentos.estornos.comprovantes` (download privado de comprovantes), `pagamentos.estornos.reconciliar` (reconciliação de operações incertas) e `pagamentos.estornos.configurar_api` (configuração da política de estornos via API em [PagBank / PagSeguro](../administracao/pagbank.md)).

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

1. **Modal Detalhes do Pagamento & Webhooks:** carregado sob demanda ao clicar em **Detalhes** na listagem, apresenta a identificação da transação, resumo da **Composição Financeira**, resumo de **Gestão e Tratamento Financeiro** com o botão **Tratar pagamento** (que realiza transição limpa para o modal unificado, sem empilhamento excessivo de modais), histórico de eventos/webhooks recebidos e o atalho **Abrir página completa**.
2. **Página dedicada do pagamento (`/admin/pagamentos/{id}`):** acessível diretamente por link (inclusive a partir da ficha da inscrição, da ficha do candidato e do Diagnóstico Financeiro), exibe:
   - **Identificação da Transação e Vínculo Acadêmico:** situação local e do provedor, origem da confirmação, datas principais, referências (`UUID`, `CHEC_`, `ORDE_`, `CHAR_`), candidato (CPF mascarado), protocolo e processo.
   - **Composição Financeira:** apresenta separadamente a **Taxa Original da Inscrição**, o **Valor Nominal da Cobrança**, o **Total Pago pelo Candidato**, o **Meio / Parcelas**, os **Juros do Parcelamento** (indicando quando são encargos do comprador que não compõem receita institucional), **Acréscimos / Descontos**, **Tarifas do Gateway** (exibidas como *Informação indisponível* quando não informadas automaticamente pelo provedor) e **Receita Líquida Institucional** (exibida como *Não apurada* enquanto as tarifas do gateway não estiverem disponíveis).
   - **Gestão e Tratamento Financeiro (seção unificada — substitui os antigos blocos separados):** reúne em uma única área a **origem de cancelamento da inscrição** (quando houver cancelamento vinculado à transação ou à inscrição, exibindo protocolo/número do cancelamento, responsável, data no fuso `America/Manaus`, motivo, dados bancários mascarados conforme LGPD e atalho direto para a ficha da inscrição), a **ocorrência financeira identificada** (incluindo pagamentos confirmados após cancelamento — `PAGAMENTO_APOS_CANCELAMENTO` — e retenções fundamentadas sem devolução), o **status real derivado do tratamento** (*Tratamento pendente*, *Em análise*, *Decisão registrada*, *Aguardando estorno*, *Aguardando aprovação*, *Estorno em processamento*, *Estorno parcialmente confirmado*, *Estorno confirmado*, *Devolução em conferência*, *Cancelado sem devolução*, *Ocorrência justificada* ou *Tratamento concluído* — jamais exibindo conclusão sem registro efetivo), os **6 indicadores financeiros compactos** (*Original Recebido*, *Total Estornado*, *Em Processamento*, *Valores Reservados*, *Saldo Remanescente* e *Disponível p/ Devolução* com tooltips explicativos), o **Histórico Integrado de Tratamentos Financeiros** (decisões administrativas e movimentações financeiras diferenciadas visualmente, com decisões vinculadas e tag de origem do cancelamento agrupadas às respectivas devoluções, comprovantes privados e ações de 2ª alçada/reconciliação — sem misturar payloads técnicos de webhooks) e o botão principal **Tratar pagamento** (disponível inclusive para transações regularmente pagas quando houver permissão de devolução; usuários somente consulta visualizam saldos e histórico sem ações de alteração).
   - **Modal unificado — Tratamento financeiro:** acionado pelo botão **Tratar pagamento** (sem formulários extensos permanentemente abertos na página e sem chamadas externas ao abrir), apresenta resumo da transação e o seletor dinâmico **Decisão financeira** exibindo apenas as ações autorizadas ao perfil atual e compatíveis com a ocorrência:
     - **Aprovar quitação / Recusar quitação (`pagamentos.decidir_quitacao`):** exigem motivo e justificativa obrigatórios, além de **data efetiva comprovada** e **evidência documental privada** quando a aprovação depender da comprovação do prazo (ex.: boletos com data efetiva inconclusiva). A aprovação nunca finaliza nem homologa automaticamente inscrições em rascunho/pendentes (bloqueio validado no servidor), a recusa preserva intacto o recebimento financeiro real e todas as decisões ficam em histórico imutável protegido contra sobrescrita por webhooks repetidos.
     - **Manter em análise / Justificar ocorrência / Encaminhar para estorno posterior (`pagamentos.analisar`):** registram parecer, justificativa ou pendência de devolução sem movimentar valores nem confirmar estorno, permitindo retomar o estorno posteriormente diretamente a partir do histórico integrado.
     - **Registrar estorno manual (`pagamentos.estornos.manual` — fluxo direto em etapa única):** expande no próprio modal todos os campos necessários (motivo, justificativa, tipo integral/parcial, valor, data efetiva, meio utilizado, identificador externo, declaração explícita de conferência e upload com progresso do comprovante privado), exibindo o aviso de que a operação **não movimenta valores pela API PagBank**. Quando existe ocorrência ativa e permissão de análise, vincula automaticamente o encaminhamento ao estorno na mesma transação atômica sem duplicar justificativas nem comprovantes. Se a **segunda alçada** estiver ativa, o registro nasce em *Aguardando aprovação*.
     - **Solicitar estorno via PagBank (`pagamentos.estornos.solicitar_api` — fluxo em duas etapas):** na **Etapa 1 (Decisão financeira)** o operador informa motivo e justificativa e clica em **Avançar para estorno** (sem persistir dados nem acionar o gateway); na **Etapa 2 (Conferência e confirmação)** visualiza cobrança, ambiente, saldos, pré-validação sob demanda, resumo já preenchido (com opção de voltar sem perder dados), confirmação explícita e **reautenticação por senha**, diferenciando o botão final entre **Encaminhar para aprovação** (quando a **2ª alçada** `pagamentos.estornos.autorizar_api` estiver ativa) e **Solicitar estorno**. Utiliza chave de idempotência persistida (janela de **48 horas** no PagBank) e registra falhas transitórias/timeouts como **Estado Incerto** mantendo o saldo reservado até reconciliação (`pagamentos.estornos.reconciliar`). **Atenção:** o recurso permanece **desabilitado por padrão em produção** (com aviso contextual e atalhos para estorno manual ou encaminhamento) até homologação em Sandbox e habilitação em [PagBank / PagSeguro](../administracao/pagbank.md); Boleto permanece bloqueado enquanto não homologado.
     - **Comprovantes privados (`pagamentos.estornos.comprovantes`):** comprovantes anexados e recibos institucionais AREMAM em PDF (com SHA-256) permanecem em storage privado autenticado, nunca expostos no portal público de autenticidade nem listados como pendência documental do candidato. Após cada operação bem-sucedida, a seção é atualizada parcialmente sem recarregar a página, com toast institucional exibido apenas após confirmação real do servidor.
   - **Classificação padronizada de duplicidade:** a listagem, a página dedicada e a ficha da inscrição utilizam a mesma regra canônica sobre valores nominais, distinguindo **Quitação Principal**, **Excedente** (*candidato sugerido a estorno*), **Parcialmente Estornado** e **Estornado Integralmente**. O estorno confirmado de uma transação excedente preserva os dois registros históricos, zera o excedente e mantém a inscrição homologada enquanto a obrigação nominal continuar atendida.
   - **Histórico de Eventos e Webhooks:** trilha cronológica técnica separada do histórico de tratamento financeiro (payloads técnicos completos permanecem restritos a perfis com `pagamentos.debug`).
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

# E-mails e Campanhas — Visão Geral e Fila, Histórico e Falhas

## Visão geral

O módulo **E-mails e Campanhas** (`/admin/emails-campanhas`) centraliza a operação e o monitoramento das comunicações institucionais por e-mail em **3 abas principais** (nesta exata ordem):

1. **Campanhas:** criação no novo construtor em página própria (3 etapas com editor visual por blocos), 4 modalidades de segmentação (incluindo regras avançadas E/OU e segmentos salvos), envio de teste, agendamento no fuso de Manaus e relatório individual completo de resultados ([Campanhas, Segmentação e Relatório de Resultados](campanhas-e-segmentacao.md)).
2. **Templates:** gerenciamento dos **40 templates centrais de eventos** (vinculados aos **42 eventos em 9 categorias**), variáveis canônicas, prévia com proteção LGPD e histórico de versões ([Aba Templates — Editor, Variáveis e Versionamento](catalogo-eventos-e-modelos.md)).
3. **Fila, histórico e falhas *(aba detalhada nesta página)*:** **Painel de Consumo SendPulse**, fila ativa em tempo real, histórico de envios aceitos com confirmação de entrega, tratamento de falhas e de **resultados incertos (`INCERTO`)**, atualização manual de eventos dos provedores e processamento manual sob demanda.

!!! tip "Onde configurar provedores, monitoramento SMTP, cotas, webhook e gatilhos?"
    As configurações estruturais ficam em **Administração → Configurações**: [Aba 3 — Integrações](../administracao/integracoes.md) (SendPulse, cotas, Reserva Prioritária, webhook e [SMTP Padrão com monitoramento de entrega](../administracao/smtp-padrao.md)) e [Aba 4 — E-mails e Notificações](../administracao/regras-de-email.md) (regras da fila, contingência automática e ativação dos [42 eventos](../administracao/gatilhos-e-eventos.md)).

## Como acessar

No menu lateral esquerdo, expanda **Portal e Comunicação → E-mails e Campanhas**.

## Conhecendo a interface (Aba Fila, histórico e falhas)

<div class="areman-tela" data-guia="admin-emails-fila-falhas" data-guia-titulo="Monitoramento da Fila, Painel de Consumo e Resultado Incerto">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-emails.html?aba=fila" data-src="../../../telas/administrador/admin-emails.html?aba=fila" title="Módulo E-mails e Campanhas — Fila e Monitoramento" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## 1. Painel de Consumo SendPulse (Topo da Aba Fila)

Sempre que a aba **Fila, histórico e falhas** é aberta, o painel superior exibe os indicadores calculados em tempo real sobre a capacidade da conta SendPulse:

- **Últimos 60 minutos** e **Consumo diário UTC** *(reinício do dia UTC às 20h00 em Manaus)*, além de **Aceitos**, **Simulados**, **Em envio/incertos**, **Tentativas** e **Percentual utilizado**.
- **Capacidade horária estimada (saldo total)** dividida entre vagas **Comuns** e vagas **Reservadas** (**Reserva Prioritária**), juntamente com **Saldo 60 min**, **Saldo dia UTC**, **Provedor**, **Origem** e horário estimado de liberação da próxima vaga e zeragem da janela móvel.
- Botão **Ajustar Limites** (direciona às configurações SendPulse) e **ícone de ajuda (`?`) ao lado do título Consumo SendPulse** exibindo em tooltip acessível (mouse, toque, teclado e tecla `Esc`) a nota de transparência oficial:

!!! note "Tooltip — Consumo SendPulse"
    **Nota de Transparência:** Este saldo é uma estimativa operacional calculada a partir dos envios aceitos, em processamento e incertos registrados nesta aplicação (janela móvel de 60 minutos e dia UTC). Se a mesma conta SendPulse for utilizada para envios externos ou outras plataformas simultaneamente, o consumo externo não é abatido de forma automática desta cota.

Para entender todas as fórmulas, testar cenários no simulador e revisar a janela móvel de 60 minutos, consulte [Cotas, Janela de 60 Min e Reserva Prioritária](../administracao/cotas-e-reserva-prioritaria.md).

---

## 2. Indicadores Operacionais, Sub-abas, Colunas, Filtros e Exportação

Logo abaixo do painel de consumo, quatro cartões compactos apresentam o panorama imediato da fila: **Aguardando na fila**, **Em processamento**, **Aceitos pelo provedor** (com subtítulo de entregas confirmadas) e **Com falha** (diferenciando falhas no envio e falhas na entrega).

Ao lado do título **Aceitos pelo provedor**, um **ícone de ajuda (`?`)** exibe em tooltip acessível (sem ocupar espaço permanente na tela) a nota oficial de transparência operacional:

!!! note "Tooltip — Aceitos pelo provedor"
    **Nota de Transparência Operacional:** O indicador "Aceitos pelo provedor" certifica o recebimento da mensagem pelo transporte para tráfego. A "Confirmação de Entrega" representa aceite pelo servidor destinatário ou entrega local registrada pelo Exim (ou webhook/API do SendPulse) — não comprova leitura humana nem presença na caixa de entrada. Aberturas e cliques permanecem exclusivos do SendPulse.

Os avisos operacionais críticos (como indisponibilidade temporária por atualização de banco, bloqueio de IP no SendPulse ou controle de homologação) continuam sendo exibidos de forma destacada sempre que exigirem ação administrativa imediata.

A aba **Fila, histórico e falhas** divide-se em **3 sub-abas operacionais**:

| Sub-aba | Status exibidos | Uso principal |
|---|---|---|
| **Fila** | `PENDENTE` e `ENVIANDO` | Acompanhar agendamentos futuros, itens aguardando próximo ciclo e transmissões em curso |
| **Histórico** | `ACEITO`, `SIMULADO` e `CANCELADO` | Auditar envios aceitos pelo transporte, acompanhar a **Confirmação de Entrega**, consultar cancelamentos e atualizar eventos dos provedores |
| **Falhas e Incertos** | `FALHA` e `INCERTO` | Investigar erros de processamento do envio e falhas posteriores de entrega separadamente, aplicar **Retomar** apenas onde seguro e reconciliar `INCERTO` |

### Principais colunas operacionais no Histórico

- **Origem / Canal (Provedor):** identifica o provedor e o transporte efetivamente utilizados na tentativa vigente — **SendPulse** (API REST ou SMTP Relay), **SMTP Padrão** ou **SMTP Padrão (Failover)**.
- **Status Provedor:** indica o resultado da submissão inicial ao servidor ou API de envio (**Aceito pelo provedor**, **Simulado localmente** ou **Cancelado**).
- **Confirmação de Entrega:** apresenta o acompanhamento posterior ao aceite referente exclusivamente à tentativa vigente (conforme o mecanismo do provedor utilizado), preservando separação clara em relação ao **Status Provedor**.

!!! warning "Aceite pelo provedor ≠ Confirmação de entrega ≠ Leitura pelo destinatário"
    - **Aceite pelo provedor (`ACEITO`):** significa apenas que o servidor SMTP ou a API do SendPulse recebeu a mensagem para transmissão.
    - **Confirmação de entrega:** representa que o servidor destinatário aceitou a mensagem ou que houve entrega local registrada pelo servidor de e-mail. **Não significa** que o destinatário abriu, leu ou visualizou o e-mail, nem garante que a mensagem tenha chegado à caixa de entrada principal (pode ser direcionada para *Spam*, *Lixo Eletrônico* ou *Promoções* pelo provedor do destinatário).

### Filtros, indicadores, detalhes e exportação

- **Pesquisa e filtros:** busca por destinatário/assunto, filtro por campanha, provedor (**SendPulse**, **SMTP Padrão**, **SMTP Failover**), prioridade (`CRITICA`, `ALTA`, `NORMAL`, `BAIXA`), **filtros de entrega** na sub-aba **Histórico** (*Entrega confirmada*, *Entrega adiada*, *Em processamento*, *Aguardando conciliação*, *Não monitorado*, entre outros) e **filtro por tipo de falha** na sub-aba **Falhas** — diferenciando **Falha de processamento do envio** (antes do aceite) de **Falha posterior na entrega** (após o aceite).
- **Indicadores consolidados:** os contadores das abas e os indicadores de entregabilidade contabilizam **cada envio uma única vez** (pela tentativa vigente), evitando contagem duplicada quando uma mesma mensagem recebe vários eventos intermediários (como múltiplos adiamentos antes da entrega).
- **Detalhes do envio (modal e página individual):** exibem a **linha do tempo completa** da tentativa vigente, a origem do evento (*Webhook*, *Consulta à API* ou *Monitoramento SMTP*), o identificador externo do provedor (quando disponível) e o **motivo classificado da ocorrência** em linguagem clara.
- **Exportar CSV:** exporta a listagem respeitando os filtros ativos, incluindo a coluna de **Confirmação de Entrega** e o motivo sanitizado quando disponível.

---

## 3. Estados de Acompanhamento e Motivos de Ocorrência

### Estados exibidos na coluna Confirmação de Entrega

| Estado | Significado operacional |
|---|---|
| **Não monitorado** | Envio SMTP sem identificador de rastreamento (incluindo registros históricos anteriores) ou realizado com o monitoramento desativado. **Nunca** recebe confirmação presumida |
| **Aguardando conciliação** | Mensagem aceita pelo provedor com identificador válido, aguardando o primeiro retorno de entrega |
| **Em processamento** | O servidor de e-mail informou que a mensagem ainda está em tratamento na fila de transmissão |
| **Entrega adiada** | Ocorreu impedimento temporário na entrega; o servidor seguirá tentando enviar e o AREMAN continuará acompanhando |
| **Entrega confirmada** | O servidor destinatário confirmou o recebimento da mensagem (ou houve entrega local registrada). No SendPulse, aberturas rastreadas também podem ser exibidas conforme configuração do webhook |
| **Falha na entrega** | O servidor informou falha definitiva após o aceite; o envio é movido para a sub-aba **Falhas** como falha posterior de entrega (sem disparar reenvio automático) |

### Principais motivos de falha e adiamento

Nos detalhes do envio (e como subtítulo resumido na tabela), o AREMAN classifica os motivos mais frequentes sem misturar problemas técnicos de infraestrutura com endereços inválidos:

- **Motivos relacionados ao destinatário:**
  - **Caixa postal cheia:** erro temporário de espaço na conta do destinatário (geralmente registrado como *Entrega adiada*).
  - **Destinatário inexistente:** o servidor de destino recusou o endereço por não localizar a conta informada.
  - **Conta inativa:** conta desabilitada ou suspensa no provedor do destinatário.
  - **Rejeição pelo servidor destinatário:** recusa por política de segurança, filtro ou regra do domínio de destino.
- **Motivos relacionados à infraestrutura ou ao fluxo do servidor:**
  - **Problemas de infraestrutura:** instabilidade de rede, indisponibilidade temporária do servidor remoto ou falha técnica na transmissão.
  - **DNS reverso/PTR:** rejeição por política de verificação de DNS reverso do servidor remetente.
  - **Limites do servidor:** descarte ou contenção por teto de envios, adiamentos ou falhas configurado no servidor de e-mail.
  - **Aguardando nova tentativa de entrega:** intervalo técnico de espera antes da próxima tentativa do próprio servidor SMTP.

!!! note "Não confundir falhas de infraestrutura com endereços inválidos"
    Ocorrências de **DNS reverso/PTR**, **limites do servidor**, **caixa postal cheia** ou **problemas de infraestrutura** não significam que o e-mail do candidato seja inexistente. Antes de solicitar correção de cadastro ao candidato, verifique sempre o motivo classificado nos **Detalhes do envio**.

---

## 4. Os 7 Status na Fila e Resultado Incerto (`INCERTO`)

| Status na Fila | Rótulo na Tabela / Situação | Próximo Processamento | Ação Manual / Cota |
|---|---|---|---|
| **`PENDENTE`** | Aguardando fila / Retentativa agendada | `Imediato` ou data programada | *Enviar agora*; não consome cota até iniciar |
| **`ENVIANDO`** | Em processamento | `Em execução` | Se travar `> 10 min`, varredura move p/ `INCERTO`; ocupa cota 60m |
| **`ACEITO`** | Aceito pelo transporte | `Não aplicável` | Recebe eventos via webhook, monitoramento SMTP ou *Atualizar eventos*; ocupa cota 60m (se SendPulse) |
| **`SIMULADO`** | Simulado | `Não aplicável` | Somente ambiente de testes; nunca envia e-mail real |
| **`FALHA`** | Falha no envio / Falha na entrega | `Não programado` *(se terminal)* ou data do backoff | Botão **Retomar** habilitado (com cautela após corrigir causa); não consome cota após falha |
| **`INCERTO`** | Resultado incerto | `Aguardando reconciliação` | **Retomar bloqueado**; usar *Atualizar eventos*; ocupa cota por 60 min |
| **`CANCELADO`** | Cancelado | `Não aplicável` | Terminal definitivo (campanha cancelada ou aviso obsoleto); não consome cota |

!!! important "`AGENDADA` não é status de envio individual"
    - Um envio futuro ou de campanha agendada permanece com status **`PENDENTE`** na fila até atingir o horário programado (`AGENDADA` é apenas o status da **Campanha**).
    - **Entrega confirmada**, **Entrega adiada**, **Aberto**, **Clique**, **Falha na entrega** e **Spam** são **eventos de rastreamento** registrados na linha do tempo de cada tentativa.

### Como agir diante do status `INCERTO`

O status **`INCERTO`** protege o destinatário contra envios duplicados quando ocorre timeout (`cURL 28`, HTTP `504`), queda abrupta pós-envio ou travamento acima de 10 minutos em `ENVIANDO`. Nessa situação:

1. O sistema **bloqueia** retentativas automáticas, **bloqueia** failover para o SMTP Padrão e **desabilita** o botão **Retomar**.
2. Abra **Detalhes do envio** e clique em **Atualizar eventos do provedor** ou confira o painel externo do provedor antes de qualquer novo envio manual.

---

## 5. Processamento Manual, Botão "Atualizar eventos do provedor" e Permissões (RBAC)

- **Processar Fila (lote manual sob demanda):** executa manualmente até **15 registros** elegíveis por clique, diferentemente da rotina agendada automática que processa até **30 registros por execução** *(sujeita a cotas, horário agendado e travas de homologação)*. **Observação:** campos numéricos salvos globalmente em Configurações coexistem com esses limites efetivos do agendador (`30`) e de tentativas (`3`).
- **Enviar agora:** antecipa o processamento imediato de um item **`PENDENTE`** individual (mantendo validação de cotas, Reserva Prioritária e Circuit Breaker).
- **Retomar:** disponível apenas para **`FALHA`** com tentativas esgotadas — execute somente após confirmar que a causa da falha (endereço corrigido, credencial ou conectividade) foi resolvida. Ao retomar, o sistema preserva integralmente o histórico e o identificador da tentativa anterior e inicia uma nova tentativa isolada.
- **Atualizar eventos do provedor:** disponível na sub-aba **Histórico** (e nos detalhes), concilia sob demanda os eventos de entrega de **todos os provedores elegíveis ativos**:
  - Sincroniza o **SendPulse** quando a API REST estiver configurada;
  - Sincroniza o **SMTP Padrão** quando o [Monitoramento de entrega](../administracao/smtp-padrao.md#2-monitoramento-de-entrega-opcional) estiver habilitado;
  - Funciona com **somente SendPulse**, **somente SMTP Padrão** ou **ambos configurados simultaneamente**, permitindo inclusive conciliar envios SMTP anteriores quando o SendPulse assumiu os disparos atuais;
  - Trata indisponibilidades de cada provedor de forma independente e diferencia claramente sincronização **concluída**, **parcial** (quando um provedor falhou ou teve consulta incompleta), **enfileirada** (aguardando execução em segundo plano) e **com falha** — sem informar sucesso antes da conclusão real;
  - Preserva filtros ativos, paginação e atualização parcial da tabela, respeitando trava contra cliques simultâneos e intervalo de resfriamento (*cooldown*).
- **Permissões (RBAC):** usuários com permissão apenas de **leitura** (`comunicacao.view`) consultam fila, detalhes, modelos, prévia e exportam CSV, mas ações de alteração (**Processar Fila**, **Enviar agora**, **Retomar**, **Atualizar eventos do provedor**, salvar templates ou confirmar campanhas) são bloqueadas no servidor para quem não possui `comunicacao.manage`.

---

## 6. Referências Técnicas e Regras da REV-003

Toda a arquitetura detalhada da fila (`jobs` × `envios_email`), exceções síncronas (2FA, verificação de e-mail, recuperação de senha e janela de 12s do Motor Curricular), **4 prioridades**, **22 cenários de contingência**, diagramas completos (Diagramas 1, 2, 3, 4 e 12) e matriz das **comunicações acadêmicas REV-003 (`COM-01` a `COM-15`)** estão documentados em [Regras de E-mail — Fila, Prioridades, Status e Contingência](../administracao/regras-de-email.md).

---

## Veja também

- [SMTP Padrão Institucional e Monitoramento de Entrega](../administracao/smtp-padrao.md)
- [Aba Campanhas — Campanhas e Segmentação](campanhas-e-segmentacao.md)
- [Aba Templates — Editor, Variáveis e Versionamento](catalogo-eventos-e-modelos.md)
- [Configurações — Regras de E-mail e Contingência (22 Cenários)](../administracao/regras-de-email.md)
- [Configurações — Gatilhos e Catálogo dos 42 Eventos](../administracao/gatilhos-e-eventos.md)
- [Configurações — Cotas, Janela de 60 Min e Reserva Prioritária](../administracao/cotas-e-reserva-prioritaria.md)
- [Configurações — Webhook e Rastreamento SendPulse](../administracao/webhook-e-rastreamento.md)
- [Solução de Problemas — Comunicação](../solucao-de-problemas/procedimentos/comunicacao.md)

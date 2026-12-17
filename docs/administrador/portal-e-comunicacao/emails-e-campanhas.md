# E-mails e Campanhas — Visão Geral e Aba Fila, histórico e falhas

## Visão geral

O módulo **E-mails e Campanhas** (`/admin/emails-campanhas`) centraliza a operação e o monitoramento das comunicações institucionais por e-mail em **3 abas principais** (nesta exata ordem):

1. **Campanhas:** criação guiada, segmentação, prévia, agendamento e cancelamento de disparos em massa ([Aba Campanhas — Campanhas e Segmentação](campanhas-e-segmentacao.md)).
2. **Templates:** gerenciamento dos **40 templates centrais de eventos** (vinculados aos **42 eventos em 9 categorias**), variáveis canônicas, prévia com proteção LGPD e histórico de versões ([Aba Templates — Editor, Variáveis e Versionamento](catalogo-eventos-e-modelos.md)).
3. **Fila, histórico e falhas *(aba detalhada nesta página)*:** **Painel de Consumo SendPulse**, fila ativa em tempo real, histórico de envios aceitos, tratamento de falhas e de **resultados incertos (`INCERTO`)**, atualização manual de eventos e processamento manual sob demanda.

!!! tip "Onde configurar provedores, cotas, webhook e gatilhos?"
    As configurações estruturais ficam em **Administração → Configurações**: [Aba 3 — Integrações](../administracao/integracoes.md) (SendPulse, cotas, Reserva Prioritária, webhook e SMTP Padrão) e [Aba 4 — E-mails e Notificações](../administracao/regras-de-email.md) (regras da fila, contingência automática e ativação dos [42 eventos](../administracao/gatilhos-e-eventos.md)).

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

- **Últimos 60 minutos** e **Consumo diário UTC** *(reinício do dia UTC às 20h00 em Manaus)*, além de **Aceitos**, **Tentativas** e **Percentual utilizado**.
- **Saldo total** dividido entre vagas **Comuns** e vagas **Reservadas** (**Reserva Prioritária**), juntamente com **Saldo horário**, **Saldo diário**, **Provedor** principal/origem e horário estimado de liberação da próxima vaga.
- Botão **Ajustar Limites** (direciona às configurações SendPulse) e **Nota de Transparência** esclarecendo que o consumo local considera exclusivamente registros do AREMAN.

Para entender todas as fórmulas, testar cenários no simulador e revisar a janela móvel de 60 minutos, consulte [Cotas, Janela de 60 Min e Reserva Prioritária](../administracao/cotas-e-reserva-prioritaria.md).

---

## 2. Sub-abas de Monitoramento, Filtros e Detalhes

A aba **Fila, histórico e falhas** divide-se em **3 sub-abas operacionais**:

| Sub-aba | Status exibidos | Uso principal |
|---|---|---|
| **Fila** | `PENDENTE` e `ENVIANDO` | Acompanhar agendamentos futuros (`disponivel_em`), itens aguardando próximo ciclo e transmissões em curso |
| **Histórico** | `ACEITO`, `SIMULADO` e `CANCELADO` | Auditar envios aceitos pelo transporte, cancelamentos (campanha cancelada ou aviso obsoleto) e acompanhar abertura/entrega |
| **Falhas e Incertos** | `FALHA` e `INCERTO` | Investigar erros por destinatário/provedor, aplicar **Retomar** apenas onde seguro e reconciliar `INCERTO` |

Em todas as sub-abas estão disponíveis:

- **Pesquisa e filtros:** busca por destinatário, filtro por campanha, evento, provedor (`SendPulse` / `SMTP Padrão`), prioridade (`CRITICA`, `ALTA`, `NORMAL`, `BAIXA`) e status.
- **Colunas operacionais:** destinatário, assunto/evento, prioridade, provedor, **Tentativas** (`0` a `3`), **Próximo Processamento** e motivo resumido do erro.
- **Detalhes do envio:** abre a **linha do tempo completa** (`logs_email`), o identificador externo do provedor (quando disponível) e os eventos de entregabilidade recebidos via webhook (`Entregue`, `Aberto`, `Clique`, `Bounce`, `Spam`).
- **Exportar CSV:** gera planilha filtrada dos registros visíveis para auditoria externa.

---

## 3. Os 7 Status na Fila e Resultado Incerto (`INCERTO`)

| Status na Fila | Rótulo na Tabela / Situação | Próximo Processamento | Ação Manual / Cota |
|---|---|---|---|
| **`PENDENTE`** | Aguardando fila / Retentativa agendada | `Imediato` ou data programada | *Enviar agora*; não consome cota até iniciar |
| **`ENVIANDO`** | Em processamento | `Em execução` | Se travar `> 10 min`, varredura move p/ `INCERTO`; ocupa cota 60m |
| **`ACEITO`** | Aceito pelo transporte | `Não aplicável` | Recebe eventos via webhook / *Atualizar eventos*; ocupa cota 60m (se SendPulse) |
| **`SIMULADO`** | Simulado | `Não aplicável` | Somente ambiente de testes; nunca envia e-mail real |
| **`FALHA`** | Falha no envio | `Não programado` *(se terminal)* ou data do backoff | Botão **Retomar** habilitado (com cautela após corrigir causa); não consome cota após falha |
| **`INCERTO`** | Resultado incerto | `Aguardando reconciliação` | **Retomar bloqueado**; usar *Atualizar eventos*; ocupa cota por 60 min |
| **`CANCELADO`** | Cancelado | `Não aplicável` | Terminal definitivo (campanha cancelada ou aviso obsoleto); não consome cota |

!!! important "`AGENDADA` não é status de envio individual"
    - Um envio futuro ou de campanha agendada permanece com status **`PENDENTE`** na fila até atingir o horário programado (`AGENDADA` é apenas o status da **Campanha**).
    - **Entregue**, **Aberto**, **Clique**, **Bounce** e **Spam** são **eventos de rastreamento** registrados separadamente na linha do tempo de cada envio.

### Como agir diante do status `INCERTO`

O status **`INCERTO`** protege o destinatário contra envios duplicados quando ocorre timeout (`cURL 28`, HTTP `504`), queda abrupta pós-envio ou travamento acima de 10 minutos em `ENVIANDO`. Nessa situação:

1. O sistema **bloqueia** retentativas automáticas, **bloqueia** failover para o SMTP Padrão e **desabilita** o botão **Retomar**.
2. Abra **Detalhes do envio** e clique em **Atualizar eventos do provedor** (quando via API SendPulse) ou confira o painel externo do SendPulse antes de qualquer novo envio manual.

---

## 4. Processamento Manual, Ações Individuais e Permissões (RBAC)

- **Processar Fila (lote manual sob demanda):** executa manualmente até **15 registros** elegíveis por clique, diferentemente da rotina agendada automática que processa até **30 registros por execução** *(sujeita a cotas, horário agendado e travas de homologação)*. **Observação:** campos numéricos salvos globalmente em Configurações coexistem com esses limites efetivos do agendador (`30`) e de tentativas (`3`).
- **Enviar agora:** antecipa o processamento imediato de um item **`PENDENTE`** individual (mantendo validação de cotas, Reserva Prioritária e Circuit Breaker).
- **Retomar:** disponível apenas para **`FALHA`** sem aceite anterior — execute somente após confirmar que a causa da falha (endereço corrigido, credencial ou conectividade) foi resolvida.
- **Atualizar eventos do provedor:** consulta ativamente a API do SendPulse para reconciliar entrega, abertura ou bounce quando o [webhook automático](../administracao/webhook-e-rastreamento.md) estiver pendente ou desativado *(não disponível para SMTP Padrão)*.
- **Permissões (RBAC):** usuários com permissão apenas de **leitura** (`comunicacao.view`) consultam fila, detalhes, modelos, prévia e exportam CSV, mas ações de alteração (**Processar Fila**, **Enviar agora**, **Retomar**, **Atualizar eventos**, salvar templates ou confirmar campanhas) são bloqueadas no servidor para quem não possui `comunicacao.manage`.

---

## 5. Referências Técnicas e Regras da REV-003

Toda a arquitetura detalhada da fila (`jobs` × `envios_email`), exceções síncronas (2FA, verificação de e-mail, recuperação de senha e janela de 12s do Motor Curricular), **4 prioridades**, **22 cenários de contingência**, diagramas completos (Diagramas 1, 2, 3, 4 e 12) e matriz das **comunicações acadêmicas REV-003 (`COM-01` a `COM-15`)** estão documentados em [Regras de E-mail — Fila, Prioridades, Status e Contingência](../administracao/regras-de-email.md).

---

## Veja também

- [Aba Campanhas — Campanhas e Segmentação](campanhas-e-segmentacao.md)
- [Aba Templates — Editor, Variáveis e Versionamento](catalogo-eventos-e-modelos.md)
- [Configurações — Regras de E-mail e Contingência (22 Cenários)](../administracao/regras-de-email.md)
- [Configurações — Gatilhos e Catálogo dos 42 Eventos](../administracao/gatilhos-e-eventos.md)
- [Configurações — Cotas, Janela de 60 Min e Reserva Prioritária](../administracao/cotas-e-reserva-prioritaria.md)
- [Configurações — Webhook e Rastreamento SendPulse](../administracao/webhook-e-rastreamento.md)
- [Solução de Problemas — Comunicação](../solucao-de-problemas/procedimentos/comunicacao.md)

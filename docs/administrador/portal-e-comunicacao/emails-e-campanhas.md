# E-mails e Campanhas

## Visão geral

O módulo **E-mails e Campanhas** (`/admin/emails-campanhas`) centraliza a operação e o monitoramento das comunicações institucionais por e-mail em **3 abas principais**:

1. **Campanhas:** criação guiada, segmentação, prévia, agendamento e cancelamento de disparos em massa ([guia completo de Campanhas e Segmentação](campanhas-e-segmentacao.md)).
2. **Templates:** gerenciamento dos **40 templates centrais de eventos** (integrados aos **42 eventos em 9 categorias**), variáveis canônicas, prévia com proteção LGPD e histórico de versões ([Catálogo de Eventos e Modelos](catalogo-eventos-e-modelos.md)).
3. **Fila, histórico e falhas:** **Painel de Consumo SendPulse**, fila ativa em tempo real, histórico de envios aceitos, tratamento de falhas e de **resultados incertos (`INCERTO`)**, atualização manual de eventos e processamento manual sob demanda.

## Como acessar

No menu lateral esquerdo, expanda **Portal e Comunicação → E-mails e Campanhas**.

## Conhecendo a interface (Fila, Histórico e Falhas)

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

## 1. Arquitetura Geral da Comunicação e Diferença Entre as Filas

### Diagrama 1 — Fluxo Completo da Origem ao Acompanhamento Final

<div class="areman-diagram">
  <div class="areman-diagram__caption">Diagrama 1 — Arquitetura geral de comunicação do AREMAN</div>
  <div class="areman-diagram__scroll">
    <svg viewBox="0 0 840 265" role="img" aria-labelledby="dg-1-title dg-1-desc">
      <title id="dg-1-title">Arquitetura Geral da Comunicação</title>
      <desc id="dg-1-desc">Ações no sistema passam por transação segura, gravam notificação no Sino quando aplicável, avaliam gatilho/modelo em Configurações, renderizam texto no enfileiramento em envios_email e são processadas de forma síncrona (fluxos essenciais) ou pelo agendador emails:processar-fila até o webhook de rastreamento.</desc>
      <defs>
        <marker id="dg-arr-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <rect x="10" y="95" width="130" height="68" class="dg-box"/>
      <text x="75" y="122" text-anchor="middle" class="dg-text">Evento / Ação</text>
      <text x="75" y="139" text-anchor="middle" class="dg-sub">Transação + Auditoria</text>

      <rect x="175" y="25" width="160" height="64" class="dg-box-ok"/>
      <text x="255" y="52" text-anchor="middle" class="dg-text">Sino Interno</text>
      <text x="255" y="69" text-anchor="middle" class="dg-sub">Independente da flag de e-mail</text>

      <rect x="175" y="155" width="165" height="72" class="dg-box"/>
      <text x="257" y="182" text-anchor="middle" class="dg-text">Gatilho + Modelo Ativo</text>
      <text x="257" y="199" text-anchor="middle" class="dg-sub">Renderiza texto no ato</text>
      <text x="257" y="215" text-anchor="middle" class="dg-sub">Cria PENDENTE (idempotente)</text>

      <rect x="380" y="155" width="165" height="72" class="dg-box-warn"/>
      <text x="462" y="182" text-anchor="middle" class="dg-text">Processador da Fila</text>
      <text x="462" y="199" text-anchor="middle" class="dg-sub">Síncrono (críticos) ou Cron</text>
      <text x="462" y="215" text-anchor="middle" class="dg-sub">Cotas, Reserva e Failover</text>

      <rect x="585" y="155" width="120" height="72" class="dg-box-ok"/>
      <text x="645" y="182" text-anchor="middle" class="dg-text">Provedores</text>
      <text x="645" y="199" text-anchor="middle" class="dg-sub">SendPulse /</text>
      <text x="645" y="215" text-anchor="middle" class="dg-sub">SMTP Padrão</text>

      <rect x="585" y="25" width="240" height="68" class="dg-box"/>
      <text x="705" y="51" text-anchor="middle" class="dg-text">Webhook &amp; Histórico (logs)</text>
      <text x="705" y="68" text-anchor="middle" class="dg-sub">Entregue, Aberto, Bounce, Spam</text>
      <text x="705" y="83" text-anchor="middle" class="dg-sub">ou Atualizar eventos do provedor</text>

      <line x1="140" y1="115" x2="171" y2="62" class="dg-arrow" marker-end="url(#dg-arr-1)"/>
      <line x1="140" y1="142" x2="171" y2="188" class="dg-arrow" marker-end="url(#dg-arr-1)"/>
      <line x1="340" y1="191" x2="376" y2="191" class="dg-arrow" marker-end="url(#dg-arr-1)"/>
      <line x1="545" y1="191" x2="581" y2="191" class="dg-arrow" marker-end="url(#dg-arr-1)"/>
      <line x1="660" y1="155" x2="660" y2="97" class="dg-arrow" marker-end="url(#dg-arr-1)"/>
    </svg>
  </div>
</div>

*Alternativa textual:* Após a gravação da operação no banco, o sistema registra o aviso interno no Sino (para eventos aplicáveis) e avalia se o gatilho e o modelo estão ativos. Estando habilitados, o conteúdo já substituído e com CPF mascarado é gravado na fila operacional de e-mails (`PENDENTE`). O processamento ocorre imediatamente nos fluxos interativos críticos ou periodicamente a cada minuto via rotina agendada, acionando SendPulse ou SMTP Padrão e recebendo retornos posteriores via webhook.

### Fila de Tarefas em Segundo Plano vs. Fila Operacional de E-mails

| Aspecto | Fila de Tarefas em Segundo Plano (`jobs`) | Fila Operacional de E-mails (`envios_email`) |
|---|---|---|
| **Finalidade** | Executar lotes grandes (como gerar os registros de publicação de notas da prova teórica) sem travar a tela do coordenador | Armazenar individualmente cada e-mail, controlar prioridades, janela móvel de 60 min, dia UTC, Reserva Prioritária, failover e histórico |
| **Relação entre elas** | Tarefas em lote apenas preparam e inserem linhas `PENDENTE` na fila operacional de e-mails; elas não chamam o SendPulse diretamente | O processador de e-mails lê a fila a cada minuto (lotes de até **30** itens), aplica as regras de cota/contingência e realiza a transmissão |

### Nem todo e-mail é apenas assíncrono (Exceções Síncronas e Híbridas)

- **Disparo síncrono imediato (após o commit):** **Verificação de e-mail**, **Recuperação de senha** e **Código 2FA administrativo** tentam envio imediato assim que solicitados (respeitando cotas e Reserva Prioritária); caso haja indisponibilidade temporária, permanecem `PENDENTE` para a fila automática sem erro fatal.
- **Execução híbrida no Motor de Distribuição Curricular:** os e-mails consolidados aos avaliadores que receberam carga de fichas tentam envio imediato dentro de uma janela de até **12 segundos** (enquanto o circuito estiver fechado); os excedentes permanecem `PENDENTE` para serem enviados nos lotes da fila automática.
- **Envio assíncrono padrão:** campanhas, alertas de alteração de e-mail (embora `CRITICA`), notificações transacionais comuns e avisos em massa de **Publicação da Prova Teórica** (`NotificarResultadosPublicadosProva`) seguem pela fila operacional de e-mails.

---

## 2. Prioridades Reais e Ordem de Processamento

O sistema organiza a fila em **4 níveis oficiais de prioridade**, com mecanismo relativo anti-fome (*anti-starvation*) para evitar que mensagens comuns ou campanhas antigas fiquem paradas indefinidamente:

| Prioridade | Regra na Fila | Exemplos Reais do Sistema |
|---|---|---|
| **`CRITICA`** | Topo da fila. Os 3 fluxos de autenticação (**Verificação de e-mail**, **Recuperação de senha** e **2FA administrativo**) ocupam a **faixa 0** e são os **únicos** elegíveis à Reserva Prioritária. *(Alertas críticos de alteração de e-mail operam na faixa 1, sem Reserva Prioritária).* | Verificação de cadastro, Recuperação de senha, 2FA, Alerta ao novo e-mail e ao e-mail anterior |
| **`ALTA`** | Processada logo após `CRITICA`, sempre utilizando a capacidade comum. | `INSCRICAO_FINALIZADA`, `PAGAMENTO_CONFIRMADO`, `REENVIO_SOLICITADO`, `DOCUMENTO_PENDENTE`, `REESCOLHA_*`, `COMPROVACAO_CURRICULAR`, `RECURSO_RELATOR_ATRIBUIDO`, contas/homologação |
| **`NORMAL`** | Fila padrão. Itens aguardando há **30 minutos ou mais** passam a ter prioridade relativa à frente de mensagens `NORMAL` mais recentes. | `CADASTRO_REALIZADO`, `INSCRICAO_INICIADA`, `BONIFICACAO_*`, `RECURSO_PROTOCOLADO`, `RECURSO_CONVOCACAO*`, `RECURSO_DECISAO_PUBLICADA`, `SUPORTE_RESPONDIDO`, `AVALIACAO_CURRICULAR_ATRIBUIDA` |
| **`BAIXA`** | Última faixa da fila. Itens aguardando há **45 minutos ou mais** sobem de prioridade relativa para escoamento gradual antes de novas `BAIXA`. | Todas as **Campanhas** (`confirm()`) e publicação em lote **`RESULTADO_PUBLICADO`** |

!!! note "Promoção temporal não garante entrega em 30 ou 45 minutos"
    Os marcos de **30 minutos (`NORMAL`)** e **45 minutos (`BAIXA`)** ajustam apenas a **ordem relativa** dentro da fila. O envio efetivo continua dependendo da disponibilidade de cota comum, da data/hora agendada (`disponivel_em`) e da saúde dos provedores.

---

## 3. Os 7 Status Reais da Fila vs. Eventos de Rastreamento

Existem **exatamente 7 status** na fila operacional de e-mails. **`AGENDADA` é um status de Campanha**, não de envio individual (um envio agendado permanece como **`PENDENTE`** até atingir o horário programado). Já **Entregue**, **Aberto**, **Clique**, **Bounce** e **Spam** são **eventos de rastreamento** registrados na linha do tempo do envio.

### Diagrama 2 — Ciclo de Vida e Transições de Status

<div class="areman-diagram">
  <div class="areman-diagram__caption">Diagrama 2 — Os 7 status oficiais do envio e suas transições permitidas</div>
  <div class="areman-diagram__scroll">
    <svg viewBox="0 0 840 310" role="img" aria-labelledby="dg-2-title dg-2-desc">
      <title id="dg-2-title">Ciclo de Vida dos Status de Envio</title>
      <desc id="dg-2-desc">Diagrama com os 7 status reais: PENDENTE vai para ENVIANDO (ou CANCELADO/SIMULADO); ENVIANDO consolida ACEITO, SIMULADO, retorna PENDENTE (cota/circuito), vai para FALHA (menor que 3 tentativas volta para PENDENTE) ou entra em INCERTO (sem retorno automático).</desc>
      <defs>
        <marker id="dg-arr-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <rect x="25" y="115" width="135" height="68" class="dg-box-warn"/>
      <text x="92" y="142" text-anchor="middle" class="dg-text">PENDENTE</text>
      <text x="92" y="159" text-anchor="middle" class="dg-sub">Inclui agendados futuros</text>

      <rect x="25" y="220" width="135" height="58" class="dg-box"/>
      <text x="92" y="246" text-anchor="middle" class="dg-text">CANCELADO</text>
      <text x="92" y="262" text-anchor="middle" class="dg-sub">Terminal (campanha/obsoleto)</text>

      <rect x="225" y="115" width="145" height="68" class="dg-box-warn"/>
      <text x="297" y="142" text-anchor="middle" class="dg-text">ENVIANDO</text>
      <text x="297" y="159" text-anchor="middle" class="dg-sub">Reservado p/ transmissão</text>

      <rect x="445" y="25" width="175" height="64" class="dg-box-ok"/>
      <text x="532" y="51" text-anchor="middle" class="dg-text">ACEITO</text>
      <text x="532" y="68" text-anchor="middle" class="dg-sub">Provedor aceitou -&gt; Webhook</text>

      <rect x="650" y="25" width="165" height="64" class="dg-box"/>
      <text x="732" y="51" text-anchor="middle" class="dg-text">SIMULADO</text>
      <text x="732" y="68" text-anchor="middle" class="dg-sub">Apenas em ambiente de teste</text>

      <rect x="445" y="120" width="185" height="68" class="dg-box-danger"/>
      <text x="537" y="146" text-anchor="middle" class="dg-text">FALHA</text>
      <text x="537" y="163" text-anchor="middle" class="dg-sub">Retenta &lt;3 se temp. | Botão Retomar</text>

      <rect x="445" y="218" width="235" height="72" class="dg-box-danger"/>
      <text x="562" y="244" text-anchor="middle" class="dg-text">INCERTO</text>
      <text x="562" y="261" text-anchor="middle" class="dg-sub">Timeout pós-envio ou &gt;10m travado</text>
      <text x="562" y="277" text-anchor="middle" class="dg-sub">Sem failover nem Retomar automático</text>

      <line x1="92" y1="183" x2="92" y2="216" class="dg-arrow" marker-end="url(#dg-arr-2)"/>
      <line x1="160" y1="149" x2="221" y2="149" class="dg-arrow" marker-end="url(#dg-arr-2)"/>
      <line x1="370" y1="125" x2="441" y2="62" class="dg-arrow" marker-end="url(#dg-arr-2)"/>
      <line x1="370" y1="149" x2="441" y2="149" class="dg-arrow" marker-end="url(#dg-arr-2)"/>
      <line x1="370" y1="168" x2="441" y2="245" class="dg-arrow" marker-end="url(#dg-arr-2)"/>
      <line x1="330" y1="115" x2="646" y2="58" class="dg-arrow" marker-end="url(#dg-arr-2)"/>
    </svg>
  </div>
</div>

*Alternativa textual:* Todo envio inicia em `PENDENTE` (podendo virar `CANCELADO` se a campanha for cancelada ou se ficar obsoleto). Ao ser pego pelo processador, entra em `ENVIANDO` e consolida em `ACEITO`, `SIMULADO`, `FALHA` (elegível a retentativas automáticas abaixo de 3 tentativas se não permanente e ao botão *Retomar*) ou `INCERTO` (protegido contra reenvio automático).

| Status na Fila (`envios_email`) | Rótulo na Tabela / Situação | Próximo Processamento | Ação Manual / Influência na Cota |
|---|---|---|---|
| **`PENDENTE`** | Aguardando fila / Retentativa agendada | `Imediato` ou data programada | *Enviar agora*; não consome cota até iniciar |
| **`ENVIANDO`** | Em processamento | `Em execução` | Se travar `> 10 min`, varredura move p/ `INCERTO`; ocupa cota 60m |
| **`ACEITO`** | Aceito pelo transporte | `Não aplicável` | Recebe eventos via webhook / *Atualizar eventos*; ocupa cota 60m (se SendPulse) |
| **`SIMULADO`** | Simulado | `Não aplicável` | Somente ambiente de testes; nunca envia e-mail real |
| **`FALHA`** | Falha no envio | `Não programado` *(se terminal)* ou data do backoff | Botão **Retomar** habilitado (com cautela após corrigir causa); não consome cota após falha |
| **`INCERTO`** | Resultado incerto | `Aguardando reconciliação` | **Retomar bloqueado**; usar *Atualizar eventos*; ocupa cota por 60 min |
| **`CANCELADO`** | Cancelado | `Não aplicável` | Terminal definitivo (campanha cancelada ou aviso obsoleto); não consome cota |

---

## 4. Resultado Incerto (`INCERTO`) — Proteção Contra Duplicidade

O status **`INCERTO`** ocorre quando uma transmissão já iniciada sofre **timeout (`cURL 28`, HTTP `504`)**, perda abrupta de conexão (`connection reset` / `EOF`), expiração de worker (`> 10 min` em `ENVIANDO`) ou erro de banco após aceite externo. Como o provedor **pode já ter recebido e aceitado o e-mail**, o AREMAN:

1. **Bloqueia reenvios automáticos** pelo cron e **proíbe failover** automático para o SMTP secundário.
2. **Desabilita o botão *Retomar*** na interface.
3. **Continua contabilizando** o item na janela de 60 minutos para preservar a cota externa caso o SendPulse tenha aceitado a mensagem.

**O que o administrador deve fazer:** abrir **Detalhes do envio**, clicar em **Atualizar eventos do provedor** (quando usar SendPulse API) ou consultar o painel do SendPulse / destinatário antes de gerar qualquer novo envio.

---

## 5. Contingência Automática (Failover) entre Provedores

### Diagrama 4 — Fluxo de Decisão da Contingência Automática

<div class="areman-diagram">
  <div class="areman-diagram__caption">Diagrama 4 — Quando o sistema aciona o provedor secundário e quando bloqueia</div>
  <div class="areman-diagram__scroll">
    <svg viewBox="0 0 820 260" role="img" aria-labelledby="dg-4-title dg-4-desc">
      <title id="dg-4-title">Contingência Automática e Bloqueios de Failover</title>
      <desc id="dg-4-desc">Se houver erro ou cota geral zerada no provedor principal, o AREMAN verifica se a causa é bloqueada (INCERTO, erro permanente, configuração de remetente, bloqueio de IP ou apenas reserva ativa) antes de tentar failover no secundário operacional.</desc>
      <defs>
        <marker id="dg-arr-4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <rect x="20" y="95" width="165" height="68" class="dg-box-warn"/>
      <text x="102" y="122" text-anchor="middle" class="dg-text">Falha pré-aceite ou</text>
      <text x="102" y="140" text-anchor="middle" class="dg-sub">Cota geral zerada (0)</text>

      <rect x="235" y="95" width="195" height="68" class="dg-box"/>
      <text x="332" y="120" text-anchor="middle" class="dg-text">Motivo é Proibido?</text>
      <text x="332" y="138" text-anchor="middle" class="dg-sub">INCERTO, IP bloqueado, Permanente,</text>
      <text x="332" y="153" text-anchor="middle" class="dg-sub">Config Remetente ou Só Reserva</text>

      <rect x="495" y="25" width="300" height="72" class="dg-box-danger"/>
      <text x="645" y="51" text-anchor="middle" class="dg-text">NÃO aciona failover</text>
      <text x="645" y="68" text-anchor="middle" class="dg-sub">Evita duplicidade, bloqueio do SMTP</text>
      <text x="645" y="84" text-anchor="middle" class="dg-sub">ou desrespeito à Reserva Prioritária</text>

      <rect x="495" y="160" width="300" height="74" class="dg-box-ok"/>
      <text x="645" y="186" text-anchor="middle" class="dg-text">Failover Permitido (se Secundário Ativo)</text>
      <text x="645" y="203" text-anchor="middle" class="dg-sub">Cota zerada / 429 / 5xx / DNS / Autenticação</text>
      <text x="645" y="219" text-anchor="middle" class="dg-sub">Circuito conectividade -&gt; envia c/ remetente SMTP</text>

      <line x1="185" y1="129" x2="231" y2="129" class="dg-arrow" marker-end="url(#dg-arr-4)"/>
      <line x1="430" y1="115" x2="491" y2="62" class="dg-arrow" marker-end="url(#dg-arr-4)"/>
      <line x1="430" y1="143" x2="491" y2="195" class="dg-arrow" marker-end="url(#dg-arr-4)"/>
    </svg>
  </div>
</div>

*Alternativa textual:* Quando ocorre falha antes do aceite (5xx, rede, DNS, 429) ou quando toda a cota do SendPulse termina (`cap_geral = 0`), o failover aciona automaticamente o provedor secundário ativo. Contudo, diante de resultado `INCERTO`, erro permanente do destinatário, erro de remetente local, bloqueio de IP (`ip_nao_autorizado`) ou enquanto apenas a capacidade comum zerou restando Reserva Prioritária, o failover não ocorre. Confira todos os 22 cenários em [Provedores de E-mail e Failover](../administracao/provedores-de-email.md).

---

## 6. Monitoramento, Operações Manuais e Permissões

- **Três sub-abas na Fila:** **Fila** (`PENDENTE`, `ENVIANDO`), **Histórico** (`ACEITO`, `SIMULADO`, `CANCELADO`) e **Falhas e Incertos** (`FALHA`, `INCERTO`), com pesquisa, filtros e **Exportar CSV**.
- **Processamento automático vs. manual:** a rotina agendada processa lotes de até **30 registros por minuto** (sujeita a cotas, horário agendado e travas de homologação). O botão **Processar Fila** no painel processa sob demanda até **15 registros** por execução. *Nota operacional:* campos globais salvos em Configurações coexistem com os limites efetivos fixos do agendador (`30`) e de tentativas (`3`).
- **Ações individuais seguras:** **Enviar agora** (somente `PENDENTE`), **Retomar** (somente `FALHA` sem aceite anterior; bloqueado em `INCERTO`), **Atualizar eventos do provedor** (reconciliação via API) e **Detalhes do envio** (linha do tempo completa).
- **Separação de permissões (RBAC):** usuários com permissão apenas de **leitura** (`comunicacao.view`) consultam fila, detalhes, templates, prévia e exportam CSV, mas têm ações de alteração (salvar templates, confirmar campanhas, processar fila, retomar ou atualizar eventos) bloqueadas no servidor.

---

## 7. Comunicações Acadêmicas, Segurança de Contas e REV-003 (COM-01 a COM-15)

### Diagrama 12 — Publicação Acadêmica, Segurança e Cancelamento de Avisos Obsoletos

<div class="areman-diagram">
  <div class="areman-diagram__caption">Diagrama 12 — O que comunica externamente × o que permanece estritamente interno ou protegido</div>
  <div class="areman-diagram__scroll">
    <svg viewBox="0 0 840 275" role="img" aria-labelledby="dg-12-title dg-12-desc">
      <title id="dg-12-title">Publicação Acadêmica e Regras de Confidencialidade</title>
      <desc id="dg-12-desc">Separação entre ações internas silenciosas (lançar/retificar notas, fechar apuração, nota interna de chamado, revisão curricular pós-finalização) e ações com notificação: publicação oficial de prova teórica dispara sino e RESULTADO_PUBLICADO se ativo sem revelar nota; despublicação ou revogação cancela avisos PENDENTE obsoletos.</desc>
      <rect x="15" y="20" width="380" height="110" class="dg-box-danger"/>
      <text x="205" y="45" text-anchor="middle" class="dg-text">Ações Internas Silenciosas (NUNCA enviam e-mail)</text>
      <text x="205" y="66" text-anchor="middle" class="dg-sub">• COM-06: Lançar/retificar nota teórica antes de publicar</text>
      <text x="205" y="84" text-anchor="middle" class="dg-sub">• COM-13: Processar, fechar ou reabrir Apuração</text>
      <text x="205" y="102" text-anchor="middle" class="dg-sub">• COM-11 / COM-15: Revisão curricular e Nota interna de Suporte</text>
      <text x="205" y="119" text-anchor="middle" class="dg-sub">• COM-03: Alteração cadastral simples pelo admin (só auditoria)</text>

      <rect x="435" y="20" width="390" height="110" class="dg-box-ok"/>
      <text x="630" y="45" text-anchor="middle" class="dg-text">COM-07 — Publicação Oficial de Notas Teóricas</text>
      <text x="630" y="66" text-anchor="middle" class="dg-sub">• Grava Sino interno para todos os candidatos do edital</text>
      <text x="630" y="84" text-anchor="middle" class="dg-sub">• Enfileira RESULTADO_PUBLICADO (BAIXA) somente se ativo</text>
      <text x="630" y="102" text-anchor="middle" class="dg-sub">• Texto nunca expõe nota, pontuação ou classificação</text>
      <text x="630" y="119" text-anchor="middle" class="dg-sub">• Despublicação cancela pendentes (sem e-mail de despublicação)</text>

      <rect x="15" y="155" width="395" height="96" class="dg-box"/>
      <text x="212" y="180" text-anchor="middle" class="dg-text">Contas, Inscrições e Equipe Interna (COM-01, 02, 04, 05, 14)</text>
      <text x="212" y="199" text-anchor="middle" class="dg-sub">• Bloqueio/Inativação/Reativação, CPF (mascarado), Exclusão e Reavaliação (inativos padrão)</text>
      <text x="212" y="216" text-anchor="middle" class="dg-sub">• Alteração de e-mail: ATIVA (CRITICA) c/ alerta neutro ao endereço antigo</text>
      <text x="212" y="233" text-anchor="middle" class="dg-sub">• Contas e sessões internas: opcionais, jamais incluem senha em claro</text>

      <rect x="435" y="155" width="390" height="96" class="dg-box-warn"/>
      <text x="630" y="180" text-anchor="middle" class="dg-text">Avaliadores, Relatores e Cancelamento Obsoleto (COM-08, 09, 10, 12)</text>
      <text x="630" y="199" text-anchor="middle" class="dg-sub">• Curricular: Motor usa e-mail dedicado; Atribuição manual é opcional</text>
      <text x="630" y="216" text-anchor="middle" class="dg-sub">• Recursos: Relator opcional; Membro/Encerramento só no Sino</text>
      <text x="630" y="233" text-anchor="middle" class="dg-sub">• Revogar/substituir/despublicar cancela aviso PENDENTE automaticamente</text>
    </svg>
  </div>
</div>

*Alternativa textual:* O lançamento interno de notas, fechamento/reabertura de apuração, revisão pós-finalização curricular e notas internas em chamados nunca disparam comunicação externa ao candidato. Na publicação oficial de notas teóricas, o Sino é registrado sempre e o e-mail `RESULTADO_PUBLICADO` (sem nota ou situação) segue apenas se habilitado. Despublicações ou revogações/substituições de avaliadores e relatores cancelam automaticamente avisos `PENDENTE` obsoletos antes da transmissão. *(Observação atual: não existe e-mail automático de publicação individual de resultados curriculares nem de despublicação de prova teórica).*

---

## Veja também

- [Catálogo de Eventos (42), Modelos (40) e 31 Variáveis](catalogo-eventos-e-modelos.md)
- [Campanhas e Segmentação](campanhas-e-segmentacao.md)
- [Provedores de E-mail e Failover](../administracao/provedores-de-email.md)
- [Cotas, Janela de 60 Min e Reserva Prioritária](../administracao/cotas-e-reserva-prioritaria.md)
- [Webhook e Rastreamento SendPulse](../administracao/webhook-e-rastreamento.md)
- [Solução de Problemas — Comunicação](../solucao-de-problemas/procedimentos/comunicacao.md)

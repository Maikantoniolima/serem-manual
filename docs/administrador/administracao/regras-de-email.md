# Regras de E-mail, Fila e Contingência

Esta página reúne as regras gerais de comunicação que orientam **toda a infraestrutura de e-mails do AREMAN** (independentemente do provedor utilizado): arquitetura do fluxo, filas, prioridades, os 7 status reais, seleção dinâmica de provedor principal/secundário, os **22 cenários de contingência automática (failover)**, tratamento de **resultado incerto (`INCERTO`)**, processamento, regras de ativação e comunicações acadêmicas (REV-003).

---

## 1. Arquitetura Geral e Diferença Entre as Filas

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

*Alternativa textual:* Após a gravação da operação no banco, o sistema registra o aviso interno no Sino (para eventos aplicáveis) e avalia se o gatilho e o modelo estão ativos em **Configurações → E-mails e Notificações**. Estando habilitados, o conteúdo já resolvido e com CPF mascarado é inserido na fila operacional (`PENDENTE`). O processamento ocorre imediatamente nos fluxos interativos essenciais ou a cada minuto pelo agendador, selecionando SendPulse ou SMTP Padrão e gravando eventos posteriores via webhook ou consulta manual à API.

### Fila de Tarefas (`jobs`) × Fila Operacional de E-mails (`envios_email`)

| Aspecto | Fila de Tarefas em Segundo Plano (`jobs`) | Fila Operacional de E-mails (`envios_email`) |
|---|---|---|
| **Finalidade** | Executar lotes grandes (como gerar os registros de publicação de notas da prova teórica) sem travar a requisição HTTP | Controlar individualmente cada envio: prioridades, agendamento, janela móvel de 60 min, dia UTC, Reserva Prioritária, retentativas, failover e histórico |
| **Relação entre elas** | Tarefas em lote apenas preparam e gravam registros `PENDENTE` na fila operacional; não transmitem e-mails diretamente aos provedores | O processador oficial lê a fila operacional a cada minuto (até **30** registros por execução automática), verifica cotas/contingência e realiza a entrega |

### Nem todo disparo é assíncrono (Exceções Síncronas e Híbridas)

- **Disparo síncrono imediato:** **Verificação de e-mail**, **Recuperação de senha** e **Código 2FA administrativo** tentam envio imediato após o commit; diante de cota zerada ou indisponibilidade transitória, permanecem `PENDENTE` para a fila automática sem erro fatal ao usuário.
- **Execução híbrida no Motor de Distribuição Curricular:** os e-mails consolidados aos avaliadores que receberam carga de fichas tentam envio síncrono por até **12 segundos** (enquanto o circuito estiver fechado); os excedentes permanecem `PENDENTE` para os lotes automáticos.
- **Envio assíncrono padrão:** campanhas, notificações transacionais comuns, alertas de alteração de e-mail (mesmo sendo `CRITICA`) e lotes de **Publicação da Prova Teórica** seguem pela fila operacional.

---

## 2. Prioridades Reais e Promoção Temporal (Anti-Fome)

| Prioridade | Ordem na Fila | Exemplos Reais |
|---|---|---|
| **`CRITICA`** | Topo absoluto (fluxos elegíveis à Reserva Prioritária na faixa `0`; alertas críticos sem reserva na faixa `1`) | Verificação de e-mail, Recuperação de senha, 2FA, Alerta ao novo e-mail e Alerta ao e-mail anterior |
| **`ALTA`** | Processada logo após `CRITICA`, sempre usando capacidade comum | `INSCRICAO_FINALIZADA`, `PAGAMENTO_CONFIRMADO`, `DOCUMENTO_PENDENTE`, `REENVIO_SOLICITADO`, `REESCOLHA_*`, comprovação curricular, relator atribuído, gestão de contas/homologação |
| **`NORMAL`** | Fila padrão; após **30 minutos** de espera, ganha prioridade relativa sobre mensagens `NORMAL` mais recentes | `CADASTRO_REALIZADO`, `INSCRICAO_INICIADA`, `BONIFICACAO_*`, `RECURSO_PROTOCOLADO`, convocações/decisão de recurso, `SUPORTE_RESPONDIDO`, atribuição curricular |
| **`BAIXA`** | Última faixa; após **45 minutos** de espera, ganha prioridade relativa para escoamento gradual antes de novos lotes `BAIXA` | Todas as **Campanhas** (`confirm()`) e publicação em lote **`RESULTADO_PUBLICADO`** |

!!! note "Promoção temporal não garante entrega no prazo"
    Os marcos de 30 minutos (`NORMAL`) e 45 minutos (`BAIXA`) alteram apenas a prioridade relativa na seleção dos lotes. O envio efetivo continua condicionado à cota comum disponível, ao horário agendado (`disponivel_em`) e à disponibilidade de provedor.

---

## 3. Os 7 Status Reais vs. Eventos de Rastreamento

Existem **exatamente 7 status** na fila operacional. **`AGENDADA` é status exclusivo de Campanha** (envios agendados individuais permanecem como **`PENDENTE`** até a data/hora programada). Já **Entregue**, **Aberto**, **Clique**, **Bounce** e **Spam** são eventos de rastreamento gravados na linha do tempo (`logs_email`).

### Diagrama 2 — Ciclo de Vida e Transições dos 7 Status

<div class="areman-diagram">
  <div class="areman-diagram__caption">Diagrama 2 — Estados oficiais da fila operacional de e-mails e suas transições</div>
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

*Alternativa textual:* Um registro nasce em `PENDENTE` (podendo ser marcado como `CANCELADO` por cancelamento de campanha ou obsolescência), entra em `ENVIANDO` sob reserva exclusiva de processamento e consolida em `ACEITO`, `SIMULADO`, `FALHA` (com novas tentativas automáticas abaixo de 3 se transitória, ou reenvio manual via *Retomar*) ou `INCERTO` (bloqueado contra reenvio automático).

| Status Real | Rótulo na Interface | Próximo Processamento | Influência na Cota / Ações |
|---|---|---|---|
| **`PENDENTE`** | Aguardando fila / Retentativa agendada | `Imediato` ou data programada | *Enviar agora* permitido; não consome cota antes de iniciar |
| **`ENVIANDO`** | Em processamento | `Em execução` | Se ultrapassar `10 min`, varredura move para `INCERTO`; ocupa cota por 60m |
| **`ACEITO`** | Aceito pelo transporte | `Não aplicável` | Recebe eventos posteriores (webhook / *Atualizar eventos*); ocupa cota 60m (se SendPulse) |
| **`SIMULADO`** | Simulado | `Não aplicável` | Exclusivo de testes/simulação sem envio real |
| **`FALHA`** | Falha no envio | Data do backoff *(ou `Não programado`)* | Botão **Retomar** habilitado (com cautela após corrigir causa); não consome cota após consolidação |
| **`INCERTO`** | Resultado incerto | `Aguardando reconciliação` | **Retomar bloqueado**; usar *Atualizar eventos*; ocupa cota por 60 min |
| **`CANCELADO`** | Cancelado | `Não aplicável` | Estado terminal definitivo; webhooks tardios não reativam |

---

## 4. Provedor Principal e Secundário (Topologias Dinâmicas)

A escolha entre **SendPulse** e **SMTP Padrão** ocorre **dinamicamente no momento do processamento** (e não no instante em que a linha `PENDENTE` foi gravada), garantindo efeito imediato caso o administrador altere o **Papel (`Principal` / `Secundário`)** em **Configurações → Integrações**:

| Combinação Ativa | Roteamento na Fila | Efeito sobre Itens Já `PENDENTE` |
|---|---|---|
| **1. SendPulse Principal + SMTP Secundário** | Tenta SendPulse (cotas, Reserva Prioritária e circuit breaker); em cota geral zerada ou falha elegível pré-aceite → **failover para SMTP Padrão** | Alteração de papel/cotas vale já no próximo lote |
| **2. SMTP Principal + SendPulse Secundário** | Envia por SMTP Padrão (sem teto local SendPulse); em falha elegível pré-aceite → **failover simétrico para SendPulse** (sujeito a cota/circuito) | Passa a enviar direto pelo SMTP principal |
| **3. Somente SendPulse ativo** | Envia exclusivamente via SendPulse; sem cota ou circuito aberto, devolve para `PENDENTE` sem gastar tentativas | Ativar o SMTP depois passa a prover contingência |
| **4. Somente SMTP Padrão ativo** *(mesmo marcado Secundário)* | Se SendPulse estiver desativado e SMTP Padrão operacional, roteia diretamente para SMTP Padrão | Não fica retido aguardando SendPulse |
| **5. Ambos desativados** | Em produção/homologação real aguarda configuração (`FALHA` de configuração); em testes automatizados registra `SIMULADO` | Aguarda ativação de ao menos um provedor |

### Diagrama 3 — Seleção Dinâmica de Provedor e Topologia

<div class="areman-diagram">
  <div class="areman-diagram__caption">Diagrama 3 — Seleção dinâmica de provedor no processamento da fila</div>
  <div class="areman-diagram__scroll">
    <svg viewBox="0 0 820 290" role="img" aria-labelledby="dg-3-title dg-3-desc">
      <title id="dg-3-title">Seleção de Provedor no AREMAN</title>
      <desc id="dg-3-desc">Fluxograma mostrando a decisão dinâmica durante o processamento: verifica se SendPulse e SMTP estão ativos e o papel principal/secundário.</desc>
      <defs>
        <marker id="dg-arr-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <rect x="15" y="110" width="145" height="62" class="dg-box"/>
      <text x="87" y="137" text-anchor="middle" class="dg-text">Item reservado</text>
      <text x="87" y="154" text-anchor="middle" class="dg-sub">(PENDENTE -&gt; ENVIANDO)</text>

      <rect x="200" y="110" width="165" height="62" class="dg-box"/>
      <text x="282" y="135" text-anchor="middle" class="dg-text">Quem é o Principal?</text>
      <text x="282" y="153" text-anchor="middle" class="dg-sub">Leitura em provedor_emails</text>

      <rect x="425" y="20" width="185" height="72" class="dg-box-ok"/>
      <text x="517" y="47" text-anchor="middle" class="dg-text">SendPulse (Principal)</text>
      <text x="517" y="64" text-anchor="middle" class="dg-sub">Checa cota 60m/UTC + circuito</text>
      <text x="517" y="80" text-anchor="middle" class="dg-sub">Secundário: SMTP Padrão</text>

      <rect x="425" y="110" width="185" height="66" class="dg-box-ok"/>
      <text x="517" y="135" text-anchor="middle" class="dg-text">SMTP Padrão (Principal)</text>
      <text x="517" y="152" text-anchor="middle" class="dg-sub">Ou único provedor ativo</text>
      <text x="517" y="167" text-anchor="middle" class="dg-sub">Secundário: SendPulse (se cota)</text>

      <rect x="425" y="200" width="185" height="62" class="dg-box-danger"/>
      <text x="517" y="226" text-anchor="middle" class="dg-text">Nenhum Provedor Ativo</text>
      <text x="517" y="244" text-anchor="middle" class="dg-sub">Aguarda ativação (ou SIMULADO em teste)</text>

      <rect x="655" y="55" width="150" height="82" class="dg-box-warn"/>
      <text x="730" y="82" text-anchor="middle" class="dg-text">Failover Dinâmico</text>
      <text x="730" y="99" text-anchor="middle" class="dg-sub">Somente antes do aceite</text>
      <text x="730" y="115" text-anchor="middle" class="dg-sub">Identidade própria</text>
      <text x="730" y="130" text-anchor="middle" class="dg-sub">do secundário</text>

      <line x1="160" y1="141" x2="196" y2="141" class="dg-arrow" marker-end="url(#dg-arr-3)"/>
      <line x1="365" y1="125" x2="421" y2="56" class="dg-arrow" marker-end="url(#dg-arr-3)"/>
      <line x1="365" y1="141" x2="421" y2="143" class="dg-arrow" marker-end="url(#dg-arr-3)"/>
      <line x1="365" y1="158" x2="421" y2="230" class="dg-arrow" marker-end="url(#dg-arr-3)"/>
      <line x1="610" y1="56" x2="651" y2="85" class="dg-arrow" marker-end="url(#dg-arr-3)"/>
      <line x1="610" y1="143" x2="651" y2="112" class="dg-arrow" marker-end="url(#dg-arr-3)"/>
    </svg>
  </div>
</div>

*Alternativa textual:* No momento do processamento, o sistema consulta as configurações vigentes: envia pelo provedor principal ativo e, diante de falha elegível antes do aceite, aciona o secundário com a identidade de remetente própria deste provedor.

---

## 5. Contingência Automática (Failover) — Regras e 22 Cenários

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

*Alternativa textual:* Diante de falha antes do aceite (5xx, rede, DNS, 429) ou quando toda a cota do SendPulse termina (`cap_geral = 0`), o failover aciona o provedor secundário ativo. Contudo, diante de resultado `INCERTO`, erro permanente do destinatário, erro de remetente local, bloqueio de IP (`ip_nao_autorizado`) ou enquanto apenas a capacidade comum zerou restando Reserva Prioritária, o failover é bloqueado.

| # | Cenário | Classificação Interna | Provedor Utilizado | Permite Failover? | Retentativa? | Status Resultante |
|---|---|---|---|---|---|---|
| **1** | SendPulse disponível com capacidade | Normal | SendPulse | Não necessário | N/A | `ACEITO` |
| **2** | Capacidade comum esgotada (Reserva restante) | Reserva ativa | SendPulse (só especiais) | **Não** *(comuns aguardam SendPulse)* | Sim (comuns `PENDENTE`) | Especiais `ACEITO`; comuns `PENDENTE` |
| **3** | Limite horário esgotado (incl. Reserva) | Cota local esgotada | **SMTP Padrão** (se ativo) | **Sim** | Sim (se sem SMTP) | `ACEITO` via failover ou `PENDENTE` |
| **4** | Limite diário UTC esgotado (`0` restante) | Cota diária esgotada | **SMTP Padrão** (se ativo) | **Sim** | Sim (se sem SMTP) | `ACEITO` via failover ou `PENDENTE` |
| **5** | Reserva Prioritária disponível | Reserva protegida | SendPulse (apenas fluxos elegíveis) | N/A | N/A | `ACEITO` para códigos/links elegíveis |
| **6** | Reserva Prioritária esgotada (`capGeral = 0`) | Capacidade geral zerada | **SMTP Padrão** (se ativo) | **Sim** | Sim | `ACEITO` via failover ou `PENDENTE` |
| **7** | SendPulse indisponível (`500`/`502`/`503` ou `421`/`450`) | `temporario` | **SMTP Padrão** (se ativo) | **Sim** | Sim (`< 3`) | `ACEITO` via failover ou `FALHA` c/ backoff |
| **8** | IP bloqueado no SendPulse | `ip_nao_autorizado` | Nenhum | **Não** (pausa circuito 300s) | Após liberar IP + teste | `FALHA` (atual) / `PENDENTE` (seguintes) |
| **9** | IP não autorizado (SMTP Basic / API restrita) | `ip_nao_autorizado` | Nenhum *(SMTP principal não é afetado)* | **Não** | Após liberar IP + teste | Circuito suspenso `300s` |
| **10** | Credenciais inválidas (`401`/`403` ou SMTP `535`/`530`) | `autenticacao` | **SMTP Padrão** (se secundário ativo) | **Sim** | Sim (`retry_after = 30 min`) | `ACEITO` via failover ou `FALHA` |
| **11** | HTTP `429` / Cota externa excedida no SendPulse | `quota_excedida` | **SMTP Padrão** (se ativo) | **Sim** | Sim **sem gastar tentativa** (`+20 min`) | `ACEITO` via failover ou `PENDENTE` |
| **12** | Erro permanente do destinatário (`400` / `550` / `hard bounce`) | `permanente` | Nenhum | **Não** (erro do destinatário) | **Não** (definitiva) | `FALHA` permanente |
| **13** | HTTP `5xx` do servidor (exceto `504` timeout) | `temporario` | **SMTP Padrão** (se ativo) | **Sim** | Sim (`< 3`) | `ACEITO` via failover ou `FALHA` |
| **14** | Falha de conexão recusada antes da transmissão | `temporario` | **SMTP Padrão** (se ativo) | **Sim** | Sim (`< 3`) | `ACEITO` via failover ou `FALHA` |
| **15** | Timeout HTTP/SMTP na transmissão (`cURL 28`, `504`) | `timeout_ou_resposta_perdida` | Nenhum | **PROIBIDO** (risco de duplicidade) | **PROIBIDO automaticamente** | **`INCERTO`** |
| **16** | Falha de resolução DNS (sem timeout pós-envio) | `temporario` | **SMTP Padrão** (se outro servidor) | **Sim** | Sim (`< 3`) | `ACEITO` via failover ou `FALHA` |
| **17** | Remetente / política rejeitada (`sender not verified` vs `5.7.x` SPF/DKIM) | `configuracao_ou_remetente` vs `politica_ou_remetente` | `configuracao`: Nenhum; `politica`: **SMTP** | Parcial (sim em SPF/DKIM; não em config) | Sim (`30`–`60 min`) | `FALHA` ou `ACEITO` via failover |
| **18** | Circuit breaker aberto (`conectividade` vs `ip_nao_autorizado`) | `circuito_aberto` | `conectividade`: **SMTP**; `IP`: Nenhum | Só em `conectividade` | Devolve `PENDENTE` sem tentar | `ACEITO` via failover ou `PENDENTE` |
| **19** | SMTP secundário também indisponível durante failover | Erro da tentativa SMTP | Nenhum restante | Esgotado | Conforme classificação | `FALHA` ou `INCERTO` |
| **20** | Ambos os provedores indisponíveis | Erro do último transporte | Nenhum | Esgotado | Sim se `< 3` e não permanente/`INCERTO` | `FALHA` c/ backoff ou `PENDENTE` |
| **21** | Queda após possível aceite (`EOF` ou erro DB pós-aceite) | `INCERTO` / `persistencia` | Nenhum | **PROIBIDO** | **PROIBIDO automaticamente** | **`INCERTO`** |
| **22** | Recuperação do provedor principal | Circuito expirado ou *Testar Conexão* OK | Provedor principal | Normalizado | Automática para `PENDENTE` | Retoma envio normal |

---

## 6. Resultado Incerto (`INCERTO`), Processamento e Prevenção de Duplicidades

- **Resultado Incerto (`INCERTO`):** atribuído em timeout pós-transmissão (`cURL 28`, HTTP `504`), perda abrupta de conexão, expiração de worker (`> 10 min` em `ENVIANDO`) ou erro interno logo após aceite. Como a mensagem pode ter chegado ao provedor, **reenvio automático, failover e botão *Retomar* ficam bloqueados** para evitar duplicidades, e o registro continua contando na janela de 60 minutos. O administrador deve consultar **Detalhes → Atualizar eventos do provedor** ou conferir o painel externo do SendPulse antes de qualquer nova ação.
- **Processamento automático × manual:** a rotina agendada processa até **`30` registros/minuto** (limitada por cotas, agendamento e trava de homologação); a ação manual **Processar Fila** em *E-mails e Campanhas* processa até **`15` registros** por execução. O limite padrão de retentativas automáticas transitórias é de **`3` tentativas** com intervalo progressivo. *(Observação: campos globais de lote e retentativas em Configurações coexistem com esses limites fixos aplicados no agendador e modelo).*
- **Ativação, desativação e comunicações essenciais:** detalhes das regras de ativação dos 42 gatilhos ficam em [Gatilhos e Catálogo de 42 Eventos](gatilhos-e-eventos.md); as regras específicas de cotas SendPulse ficam em [Cotas, Janela de 60 Min e Reserva Prioritária](cotas-e-reserva-prioritaria.md).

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

*Alternativa textual:* O lançamento interno de notas, fechamento/reabertura de apuração, revisão pós-finalização curricular e notas internas em chamados nunca disparam comunicação externa ao candidato. Na publicação oficial de notas teóricas, o Sino é registrado sempre e o e-mail `RESULTADO_PUBLICADO` (sem nota ou classificação) segue apenas se habilitado. Despublicações ou revogações/substituições de avaliadores e relatores cancelam automaticamente avisos `PENDENTE` obsoletos (`AVALIACAO_CURRICULAR_ATRIBUIDA`, `RECURSO_RELATOR_ATRIBUIDO`, `RESULTADO_PUBLICADO`) antes da transmissão.

---

## Veja também

- [Gatilhos e Catálogo de 42 Eventos](gatilhos-e-eventos.md)
- [SendPulse — Cotas, Janela de 60 Min e Reserva Prioritária](cotas-e-reserva-prioritaria.md)
- [SMTP Padrão](smtp-padrao.md)
- [E-mails e Campanhas — Operação da Fila](../portal-e-comunicacao/emails-e-campanhas.md)
- [Solução de Problemas — Comunicação](../solucao-de-problemas/procedimentos/comunicacao.md)

# Webhook e Rastreamento SendPulse

O webhook permite que o SendPulse envie notificações em tempo real ao AREMAN sobre tudo o que acontece **depois** que um e-mail é aceito para transmissão: entrega efetiva ao servidor de destino, abertura, clique, rejeições temporárias (*soft bounce*), rejeições permanentes (*hard bounce*), marcação como spam, descadastro e reinscrição.

---

## 1. O que é o Webhook vs. Reconciliação Manual

| Mecanismo | Como Funciona | Quando Utilizar | Limitações |
|---|---|---|---|
| **Webhook automático SendPulse** | O SendPulse envia requisições HTTP `POST` para `/webhooks/sendpulse` sempre que ocorre um evento | Operação contínua em produção com SendPulse (API REST ou SMTP) | Sem webhook configurado, os envios **continuam funcionando normalmente**, mas a fila fica apenas em `ACEITO` até consulta manual |
| **Atualizar eventos do provedor (botão manual)** | Ação manual em `E-mails e Campanhas → Histórico / Detalhes` que concilia sob demanda a API REST do SendPulse e/ou o monitoramento de entrega do SMTP Padrão (quando habilitado) | Recuperar eventos perdidos por segredo desajustado, indisponibilidade momentânea ou quando o webhook/sincronização automática não estava ativo | Para SendPulse exige **API REST (`Client ID` + `Client Secret`)**; para SMTP Padrão exige [Monitoramento de entrega](smtp-padrao.md#2-monitoramento-de-entrega-opcional) ativo; respeita intervalo mínimo (*cooldown*) |
| **SMTP Padrão institucional** | Não possui webhook nem rastreamento de abertura/cliques; oferece **Monitoramento de entrega** opcional via consulta local ao servidor cPanel/Exim | Uso como provedor principal ou contingência com confirmação de entrega, adiamento e falha definitiva | Restrito a envios identificados pelo servidor na janela de 10 dias; veja [SMTP Padrão](smtp-padrao.md) |

!!! warning "Segurança: nunca expor segredos nem desabilitar autenticação"
    Nunca utilize segredos de produção em exemplos, prints ou chamados públicos e não desative a verificação de autenticação do webhook para "fazer funcionar". Se o token ou a assinatura estiver incorreta, o AREMAN rejeitará as entregas com HTTP `401`/`403` sem atualizar o histórico — e o histórico de 30 dias no painel do SendPulse registrará a falha HTTP para correção segura.

---

## 2. Como Configurar Passo a Passo

### Etapa A — No AREMAN (`Configurações → Integrações → SendPulse → Webhook`)

1. Abra o modal **Configurar SendPulse** e navegue até a aba **Webhook**.
2. Copie a **URL canônica de retorno** exibida como somente leitura (em produção deve utilizar **HTTPS**, apontando para `https://<seu-dominio>/webhooks/sendpulse`).
3. No campo **Token de Autenticação (`webhook_secret`)**, clique em **Gerar** para criar um segredo forte (exemplo ilustrativo fictício: `whsec_exemplo_gerado_pelo_painel_001`) e guarde uma cópia temporária para colar no painel SendPulse.
4. Opcionalmente, preencha a **Chave de Assinatura HMAC (`webhook_signing_secret`)** e avalie habilitar:
   - **Exigir assinatura criptográfica (`X-Signature`):** recomenda-se ativar quando utilizar o endpoint de webhook v2 com assinatura HMAC-SHA256.
   - **Aceitar segredo na query string (`?secret=`):** manter desmarcado quando seu webhook estiver configurado para enviar o token exclusivamente por cabeçalho (`X-Webhook-Token`), aumentando a segurança em logs HTTP.
5. Clique em **Salvar Configurações**.

### Etapa B — No Painel Oficial do SendPulse

1. Acesse a conta oficial do SendPulse → **Account settings → Webhooks** *(ou seção Webhooks do serviço SMTP/Transacional conforme versão da conta)*.
2. Cadastre a URL de destino copiada no passo anterior.
3. Configure o cabeçalho de autenticação (`X-Webhook-Token`) com o mesmo segredo gerado (ou a query string se a compatibilidade por URL estiver habilitada) e a chave HMAC caso utilize validação `X-Signature`.
4. Selecione os eventos transacionais que deseja acompanhar:
   - **Sent** (`EMAIL_ENVIADO`)
   - **Delivered** (`EMAIL_ENTREGUE`)
   - **Opened** (`EMAIL_ABERTO`)
   - **Clicked** (`EMAIL_CLICADO`)
   - **Soft Bounce** (`EMAIL_BOUNCE_TEMPORARIO`)
   - **Hard Bounce** (`EMAIL_BOUNCE_PERMANENTE`)
   - **Spam / Complaint** (`EMAIL_SPAM`)
   - **Unsubscribed** (`EMAIL_DESCADASTRADO`)
   - **Resubscribed** (`EMAIL_REINSCRITO`)
5. Acione o teste de webhook no painel do SendPulse (autenticado). O AREMAN reconhece o ping de verificação autenticado e responde HTTP `200 OK`.

---

## 3. Eventos Suportados e Diferença entre Aceitação, Entrega e Leitura

| Evento Registrado no AREMAN | Significado Real | Observação Operacional Importante |
|---|---|---|
| **`ACEITO`** *(status da fila)* | O SendPulse (ou SMTP) recebeu e aceitou a solicitação de envio | **Não garante** entrega na caixa de entrada final |
| **`EMAIL_ENVIADO`** | O servidor relay registrou saída do pacote SMTP | Etapa intermediária no provedor |
| **`EMAIL_ENTREGUE`** (`delivered`) | O servidor de e-mail do destinatário aceitou a mensagem (`250 OK`) | Não garante que foi para a aba *Principal* (pode cair em *Spam* ou *Promoções* conforme regras do provedor do usuário) |
| **`EMAIL_ABERTO`** (`opened`) | Carregamento do pixel remoto de rastreamento no cliente de e-mail | **Não comprova leitura humana** (clientes bloqueiam imagens por padrão ou pré-carregam em proxy) |
| **`EMAIL_CLICADO`** (`clicked`) | Requisição em link rastreado da mensagem | Pode ser acionado automaticamente por scanners antivírus corporativos |
| **`EMAIL_BOUNCE_TEMPORARIO`** (`soft_bounce`) | Caixa postal cheia ou recusa momentânea do servidor destinatário | Fica registrado na linha do tempo; **não devolve** a mensagem para a fila `PENDENTE` do AREMAN (o próprio provedor já gerencia eventuais retentativas) |
| **`EMAIL_BOUNCE_PERMANENTE`** (`hard_bounce`) | Endereço inexistente, domínio inválido ou bloqueio definitivo | Indica necessidade de conferir/corrigir o e-mail cadastrado antes de novas comunicações |
| **`EMAIL_SPAM`** / **`EMAIL_DESCADASTRADO`** | Destinatário marcou como spam ou clicou em descadastro | Registrar evidência caso o candidato alegue não ter recebido comunicados |
| **`EMAIL_REINSCRITO`** | Destinatário solicitou reinscrição / remoção de bloqueio | Volta a receber comunicações normalmente |

> **Eventos desconhecidos e limites do endpoint:** Requisições acima de **1 MB** ou **500 eventos por lote** retornam erro HTTP `413`; acima do limite de frequência (`120 req/min`) sofrem limitação temporária. Tipos de evento desconhecidos dentro de um payload válido são ignorados de forma segura sem corromper o envio e retornam `200 OK` para não gerar loop de retentativas no SendPulse.

---

## 4. Correlação, Idempotência e Condição de Corrida (`HTTP 503`)

O AREMAN implementa regras rígidas para impedir mistura de históricos entre envios distintos e lidar com eventos que chegam antes de o worker terminar de gravar o banco:

1. **Correlação exclusiva por identificador do provedor:** Um evento recebido via webhook só é vinculado a um envio específico através do código externo único retornado pelo SendPulse no aceite. O sistema **nunca** associa um webhook apenas pelo endereço de e-mail do candidato.
2. **Proteção contra corrida em estado `ENVIANDO` (`HTTP 503 Retry-After: 60`):** Quando um webhook chega milissegundos antes de o worker local finalizar a gravação de `ACEITO` e o envio ainda consta como `ENVIANDO` recente, o AREMAN devolve HTTP `503` com `Retry-After: 60`. Conforme a documentação oficial do SendPulse, em respostas `5xx` o SendPulse retenta automaticamente após **1 minuto**, **5 minutos** e **30 minutos**.
3. **Deduplicação e eventos fora de ordem:** Eventos repetidos são ignorados sem duplicar entradas na linha do tempo; eventos tardios nunca reativam um envio `CANCELADO` nem anulam indevidamente falhas já consolidadas.
4. **Transparência na linha do tempo:** Na janela **Detalhes do envio**, cada evento exibe **Origem** (*Webhook* ou *Consulta à API*), **Confirmação** (*Explícita* ou *Inferida*), **Ocorrido em** e **Recebido em**.

### Diagrama 9 — Webhook SendPulse, Condição de Corrida e Reconciliação Manual

<div class="areman-diagram">
  <div class="areman-diagram__caption">Diagrama 9 — Fluxo de recebimento autenticado do Webhook e reconciliação sob demanda</div>
  <div class="areman-diagram__scroll">
    <svg viewBox="0 0 820 280" role="img" aria-labelledby="dg-9-title dg-9-desc">
      <title id="dg-9-title">Fluxo de Webhook e Reconciliação SendPulse</title>
      <desc id="dg-9-desc">Sequência do POST autenticado ao webhook do AREMAN: validação de token/HMAC, verificação se envio ainda está ENVIANDO (retornando 503 Retry-After 60s), correlação por identificador externo, deduplicação e caminho alternativo manual Atualizar eventos do provedor.</desc>
      <defs>
        <marker id="dg-arr-9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <rect x="20" y="30" width="150" height="66" class="dg-box"/>
      <text x="95" y="56" text-anchor="middle" class="dg-text">SendPulse</text>
      <text x="95" y="73" text-anchor="middle" class="dg-sub">POST /webhooks/sendpulse</text>
      <text x="95" y="88" text-anchor="middle" class="dg-sub">(v2 ou array legado)</text>

      <rect x="210" y="30" width="175" height="66" class="dg-box"/>
      <text x="297" y="55" text-anchor="middle" class="dg-text">Validação de Segurança</text>
      <text x="297" y="72" text-anchor="middle" class="dg-sub">X-Webhook-Token / X-Signature</text>
      <text x="297" y="87" text-anchor="middle" class="dg-sub">Falha -&gt; HTTP 401/403</text>

      <rect x="425" y="30" width="180" height="66" class="dg-box-warn"/>
      <text x="515" y="55" text-anchor="middle" class="dg-text">Ainda ENVIANDO (&lt;5m)?</text>
      <text x="515" y="72" text-anchor="middle" class="dg-sub">Sim -&gt; 503 Retry-After: 60</text>
      <text x="515" y="87" text-anchor="middle" class="dg-sub">SendPulse retenta 1m/5m/30m</text>

      <rect x="640" y="30" width="160" height="66" class="dg-box-ok"/>
      <text x="720" y="55" text-anchor="middle" class="dg-text">Grava logs_email</text>
      <text x="720" y="72" text-anchor="middle" class="dg-sub">Por provider_message_id</text>
      <text x="720" y="87" text-anchor="middle" class="dg-sub">Deduplica + lock</text>

      <rect x="210" y="175" width="395" height="72" class="dg-box"/>
      <text x="407" y="202" text-anchor="middle" class="dg-text">Caminho Alternativo: Botão "Atualizar eventos do provedor"</text>
      <text x="407" y="220" text-anchor="middle" class="dg-sub">Ação manual na sub-aba Histórico/Detalhes (exige API OAuth2)</text>
      <text x="407" y="236" text-anchor="middle" class="dg-sub">Consulta recentes ACEITO/INCERTO -&gt; grava origem Consulta à API</text>

      <line x1="170" y1="63" x2="206" y2="63" class="dg-arrow" marker-end="url(#dg-arr-9)"/>
      <line x1="385" y1="63" x2="421" y2="63" class="dg-arrow" marker-end="url(#dg-arr-9)"/>
      <line x1="605" y1="63" x2="636" y2="63" class="dg-arrow" marker-end="url(#dg-arr-9)"/>
      <line x1="605" y1="210" x2="720" y2="100" class="dg-arrow" marker-end="url(#dg-arr-9)"/>
    </svg>
  </div>
</div>

*Alternativa textual:* O SendPulse envia notificações para a rota de webhook autenticada por token e assinatura HMAC. Se o registro ainda estiver em transmissão, o AREMAN responde 503 para nova tentativa automática posterior. Quando localizado pelo identificador externo, grava o evento deduplicado na linha do tempo. Sem webhook, o administrador pode reconciliar eventos manualmente pelo botão *Atualizar eventos do provedor*.

---

## 5. Perguntas Frequentes sobre Webhooks

1. **O que acontece se o webhook não estiver configurado?** Os e-mails continuam sendo enviados normalmente; porém, após `ACEITO`, não chegam atualizações automáticas de entrega, abertura, clique ou bounce até uma reconciliação manual pela API.
2. **Como verificar se o recebimento está funcionando?** No AREMAN, abra `E-mails e Campanhas → Histórico → Detalhes` em um envio recente via SendPulse e observe se há eventos com origem **Webhook** e horários de ocorrência/recebimento. No painel SendPulse, confira o registro de entregas dos últimos 30 dias em *Account settings → Webhooks*.
3. **Como lidar com bloqueio HTTP `401`/`403` no SendPulse?** Regenere ou confira com precisão idêntica o **Token (`webhook_secret`)** e a **Chave de Assinatura (`X-Signature`)** nos dois painéis e verifique se a URL foi copiada sem espaços ou parâmetros inválidos.
4. **Existe webhook para o SMTP Padrão?** Não. O SMTP Padrão não utiliza webhooks nem rastreamento de abertura/cliques, mas dispõe de [Monitoramento de entrega opcional](smtp-padrao.md#2-monitoramento-de-entrega-opcional) via consulta local ao servidor cPanel/Exim para acompanhar entrega confirmada, adiamentos e falhas definitivas.

---

## Veja também

- [SendPulse — Conexão, Bloqueios e Circuit Breaker](provedores-de-email.md)
- [Cotas, Janela de 60 Min e Reserva Prioritária](cotas-e-reserva-prioritaria.md)
- [E-mails e Campanhas — Aba Fila, Histórico e Falhas](../portal-e-comunicacao/emails-e-campanhas.md)
- [Solução de Problemas — Webhooks e Entregabilidade](../solucao-de-problemas/procedimentos/comunicacao.md)

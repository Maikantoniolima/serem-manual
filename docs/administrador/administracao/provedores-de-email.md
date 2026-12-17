# SendPulse — Conexão, Bloqueios e Circuit Breaker

Esta seção integra **Configurações → Aba 3 — Integrações → SendPulse** e detalha os dois modos de envio suportados pelo SendPulse (**API REST OAuth2** e **SMTP Relay**), todas as 5 abas do modal de configuração, a precedência de remetente, o **Circuit Breaker** e o procedimento operacional para **bloqueio de IP**.

Para visualizar todos os cartões da aba **Integrações** na interface demonstrativa, acesse [Aba 3 — Integrações](integracoes.md).

---

## 1. Modos de Envio do SendPulse e Diferença para o SMTP Padrão

No painel do AREMAN, o cartão **SendPulse** suporta **2 modos de transporte (`driver`)**, mantendo controle conjunto sobre janela móvel de 60 minutos, cota diária UTC, Reserva Prioritária e proteção por Circuit Breaker:

| Modo no Modal SendPulse | Protocolo / Autenticação | Rastreamento Posterior | Controle de Cotas AREMAN |
|---|---|---|---|
| **API REST OAuth2** (`api`) | Envio HTTPS transacional via endpoint oficial REST com autenticação OAuth2 (`Client ID` + `Client Secret`) e retorno imediato do identificador externo | Sim (Webhook automático + botão *Atualizar eventos do provedor*) | **Sim** (janela de 60 min, dia UTC e Reserva Prioritária) |
| **SMTP Relay** (`smtp`) | Envio via servidor SMTP dedicado (`smtp-pulse.com`, porta `587` ou `465`) | Webhook depende da conta SendPulse *(Sincronizar limites e Atualizar eventos exigem credenciais API salvas)* | **Sim** (janela de 60 min, dia UTC e Reserva Prioritária) |

!!! warning "SendPulse SMTP Relay não é o mesmo que SMTP Padrão"
    Embora ambos utilizem protocolo SMTP, o **SendPulse SMTP Relay** consome as cotas da sua conta SendPulse (60 min / dia UTC) e submete-se à **Reserva Prioritária** e ao **Circuit Breaker** do SendPulse. O **[SMTP Padrão](smtp-padrao.md)** utiliza servidor externo independente, não entra na contabilização de cotas do SendPulse e adiciona logotipo embutido (CID) quando configurado.

---

## 2. Configuração (AREMAN × Painel Externo)

### 2.1. O que configurar no Painel SendPulse vs. no AREMAN

| Etapa | Onde configurar | O que fazer |
|---|---|---|
| **Domínio, SPF, DKIM e DMARC** | Painel SendPulse + DNS da instituição | Verificar domínio remetente e registros DNS para evitar rejeições (`5.7.x`) e entrega em spam |
| **Credenciais API (`Client ID` / `Client Secret`)** | Painel SendPulse (`Account Settings → API`) | Copiar identificadores OAuth2 e cadastrar no modal SendPulse do AREMAN |
| **Credenciais SMTP Relay (`smtp-pulse.com`)** | Painel SendPulse (`SMTP → SMTP settings`) | Obter host, porta (`587`/`465`), usuário e senha SMTP |
| **Autorização de IP de saída** | Painel SendPulse (`SMTP → Basic` e `API → Restricted access`) | Incluir o IP público autorizado do servidor da aplicação caso restrições de IP estejam ativas |
| **Papel, cotas, reserva e webhook** | AREMAN (`Configurações → Integrações → SendPulse`) | Definir papel (`principal` / `secundario`), limites manuais, Reserva Prioritária e segredos de webhook |

### 2.2. Campos e botões do Modal SendPulse (5 abas)

Todas as credenciais sensíveis (`client_secret`, `smtp_password` e segredos de webhook) são gravadas no MySQL com criptografia autenticada. **Deixar um campo secreto em branco ao salvar preserva o valor já cadastrado no banco** — para apagar credenciais, utilize exclusivamente o botão **Remover credencial**.

| Aba do Modal | Controle / Campo | Tipo & Obrigatoriedade | Padrão / Restrição | Efeito ao Salvar / Usar |
|---|---|---|---|---|
| **1. Conexão** | **Ativar integração** | Alternador (`boolean`) | Desativado inicialmente | Habilita o SendPulse na mensageria quando válido |
| **1. Conexão** | **Papel na mensageria** | Seleção (`principal` / `secundario`) | `principal` | Exclusividade mútua automática: definir um como principal rebaixa o [SMTP Padrão](smtp-padrao.md) para secundário |
| **1. Conexão** | **Modo de envio** | Seleção (`api` / `smtp`) | `smtp` inicial | Define se os disparos usam OAuth2 REST API ou SMTP Relay |
| **1. Conexão** | **Client ID** e **Client Secret** | Texto / Senha secreta | Obrigatórios se ativo no modo `api` | Autenticação OAuth2 (também necessária para *Sincronizar Limites* e *Atualizar eventos*) |
| **1. Conexão** | **Host / Porta / Criptografia / Usuário / Senha SMTP** | Texto / Número / Seleção / Senha | Padrão `smtp-pulse.com`, porta `587`, `tls` | Usados quando o modo `smtp` está ativo |
| **2. Remetente** | **E-mail do remetente / Nome / Reply-To** | E-mail / Texto | E-mail obrigatório se sem fallback global | Identidade exclusiva do SendPulse (deve ser validada no provedor) |
| **3. Limites** | **Limite por hora / Limite por dia (UTC) / Reserva Prioritária** | Números inteiros | `limite_dia >= limite_hora` e `reserva <= limite_hora` efetivo | Controlam cota horária, teto diário e vagas protegidas; botão **Sincronizar limites** consulta a API ([ver guia de Cotas](cotas-e-reserva-prioritaria.md)) |
| **4. Webhook** | **URL, Token (`webhook_secret`), Chave HMAC e opções** | URL leitura / Segredos / Flags | Botão *Gerar* cria token aleatório | Autentica retornos de entregabilidade em [Webhook e Rastreamento](webhook-e-rastreamento.md) |
| **5. Testar envio** | **Testar Conexão** vs. **Enviar E-mail de Teste** | Ações sob demanda | Destinatário para envio real | *Testar Conexão* valida OAuth2/handshake **sem** enviar e-mail; *Enviar Teste* dispara mensagem real |

---

## 3. Identidade do Remetente e Relação com a Contingência

Ao enviar pelo SendPulse, o AREMAN resolve `From` e `Reply-To` em 3 níveis (1º identidade do cartão SendPulse; 2º identidade institucional padrão; 3º fallback de infraestrutura). Salvar configurações no SendPulse nunca sobrescreve os campos do cartão **SMTP Padrão**.

- As regras completas de **seleção dinâmica** entre provedor principal e secundário, além da matriz com os **22 cenários de contingência**, estão consolidadas em [Regras de E-mail — Seleção Dinâmica e Failover](regras-de-email.md).
- Os cálculos de capacidade horária, dia UTC e Reserva Prioritária estão em [Cotas, Janela de 60 Min e Reserva Prioritária](cotas-e-reserva-prioritaria.md).

---

## 4. Circuit Breaker e Bloqueios de IP no SendPulse

Para evitar que uma falha repetida trave todos os lotes de envio ou desperdice tentativas da fila, o AREMAN mantém um disjuntor automático (**Circuit Breaker**):

- **Abertura por falhas repetidas de conectividade:** **`3` falhas consecutivas** de rede/transporte dentro de uma janela de **`180 segundos`** abrem o circuito por **`60 segundos`**. Durante esse período, o sistema não bloqueia o servidor tentando o SendPulse: aciona o **SMTP secundário** (se ativo) ou devolve os itens para `PENDENTE` sem consumir tentativas.
- **Abertura imediata por bloqueio estrutural de IP (`300s`):** na **1ª ocorrência** de mensagem indicando IP não autorizado (como `554 5.7.1 Delivery not authorized` ou *unauthorized IP address*), o circuito suspende imediatamente o SendPulse por **`300 segundos` (5 minutos)** e **bloqueia o failover automático** para o SMTP secundário.
- **Cota externa excedida (`429`):** suspende temporariamente chamadas ao SendPulse por **15 minutos** no cache do circuito e reagenda o item sem queimar tentativa para **`+20 minutos`** (ou aciona SMTP secundário se ativo).
- **Recuperação:** expirar o tempo de suspensão (60s ou 300s) permite uma nova tentativa automática, mas não garante que o problema externo foi resolvido. **Importante:** salvar apenas campos secundários (limites, remetente ou webhook) **não limpa** o bloqueio de IP no cache — é necessário regularizar o acesso no painel externo e clicar em **Testar Conexão** com sucesso.

### Diagrama 8 — Circuit Breaker e Bloqueio Estrutural de IP

<div class="areman-diagram">
  <div class="areman-diagram__caption">Diagrama 8 — Funcionamento do Circuit Breaker e diferenciação do bloqueio de IP</div>
  <div class="areman-diagram__scroll">
    <svg viewBox="0 0 820 260" role="img" aria-labelledby="dg-8-title dg-8-desc">
      <title id="dg-8-title">Circuit Breaker e Bloqueio de IP SendPulse</title>
      <desc id="dg-8-desc">Diagrama de estados mostrando Circuito Fechado abrindo por 60 segundos após 3 falhas de conectividade em 180 segundos (com failover SMTP) ou abrindo imediatamente por 300 segundos em erro de IP (sem failover).</desc>
      <defs>
        <marker id="dg-arr-8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <rect x="20" y="95" width="160" height="68" class="dg-box-ok"/>
      <text x="100" y="123" text-anchor="middle" class="dg-text">Circuito Fechado</text>
      <text x="100" y="142" text-anchor="middle" class="dg-sub">SendPulse operacional</text>

      <rect x="260" y="20" width="250" height="72" class="dg-box-warn"/>
      <text x="385" y="46" text-anchor="middle" class="dg-text">Aberto — Conectividade (60s)</text>
      <text x="385" y="63" text-anchor="middle" class="dg-sub">3 falhas em janela de 180s</text>
      <text x="385" y="79" text-anchor="middle" class="dg-sub">Failover para SMTP Padrão PERMITIDO</text>

      <rect x="260" y="165" width="250" height="76" class="dg-box-danger"/>
      <text x="385" y="191" text-anchor="middle" class="dg-text">Aberto — Bloqueio de IP (300s)</text>
      <text x="385" y="208" text-anchor="middle" class="dg-sub">1ª ocorrência (554 5.7.1 / IP restrito)</text>
      <text x="385" y="224" text-anchor="middle" class="dg-sub">Failover BLOQUEADO até regularização</text>

      <rect x="590" y="95" width="205" height="68" class="dg-box"/>
      <text x="692" y="120" text-anchor="middle" class="dg-text">Retorno / Recuperação</text>
      <text x="692" y="138" text-anchor="middle" class="dg-sub">Expira TTL (60s/300s) ou</text>
      <text x="692" y="153" text-anchor="middle" class="dg-sub">"Testar Conexão" com sucesso</text>

      <line x1="180" y1="115" x2="256" y2="58" class="dg-arrow" marker-end="url(#dg-arr-8)"/>
      <line x1="180" y1="145" x2="256" y2="200" class="dg-arrow" marker-end="url(#dg-arr-8)"/>
      <line x1="510" y1="58" x2="586" y2="115" class="dg-arrow" marker-end="url(#dg-arr-8)"/>
      <line x1="510" y1="200" x2="586" y2="145" class="dg-arrow" marker-end="url(#dg-arr-8)"/>
    </svg>
  </div>
</div>

*Alternativa textual:* No estado Fechado, envios seguem para o SendPulse. Três falhas de conexão em 180s abrem o circuito por 60s liberando failover SMTP; uma única rejeição por IP não autorizado abre suspensão estrutural de 300s sem failover. O circuito fecha novamente após expiração ou teste de conexão bem-sucedido.

### Procedimento operacional para resolver bloqueio de IP no SendPulse

1. Confirme em `E-mails e Campanhas → Falhas e Incertos → Detalhes` se a mensagem de erro cita **IP não autorizado** ou código `554 5.7.1`.
2. Verifique junto à equipe de infraestrutura qual é o endereço IP público de saída do servidor da aplicação *(nunca publique esse endereço em documentos abertos)*.
3. No painel oficial do **SendPulse**:
   - Se utilizar **SMTP Relay**, acesse **SMTP → SMTP settings → Basic** e confirme se o IP de saída está autorizado na lista permitida da conta.
   - Se utilizar **API REST** com a opção **Restricted access** ativada, acesse **Account Settings → API → API keys** e adicione o IP autorizado (ou ajuste a política caso o servidor utilize endereço dinâmico).
4. Retorne ao AREMAN em **Configurações → Integrações → SendPulse** e clique em **Testar Conexão** (sem enviar e-mail real para candidatos).
5. Com o teste aprovado (`status_verificacao = Sucesso`), acesse **E-mails e Campanhas → Fila** e confirme a retomada do fluxo normal.

---

## Veja também

- [Aba 3 — Integrações](integracoes.md)
- [Cotas, Janela de 60 Min e Reserva Prioritária](cotas-e-reserva-prioritaria.md)
- [Webhook e Rastreamento SendPulse](webhook-e-rastreamento.md)
- [SMTP Padrão Institucional](smtp-padrao.md)
- [Regras de E-mail — Fila, Prioridades, Status e Contingência](regras-de-email.md)
- [E-mails e Campanhas — Fila, Histórico e Falhas](../portal-e-comunicacao/emails-e-campanhas.md)
- [Solução de Problemas — Comunicação](../solucao-de-problemas/procedimentos/comunicacao.md)

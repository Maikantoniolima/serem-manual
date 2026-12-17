# Provedores de E-mail e Failover

Este guia detalha como o AREMAN gerencia seus dois provedores oficiais de envio transacional e em massa — **SendPulse** e **SMTP Padrão institucional** —, como configurar credenciais com segurança, qual a precedência da identidade do remetente e como funciona a **contingência automática (failover)** com o **Circuit Breaker** e proteção contra bloqueio de IP.

Para explorar a tela interativa correspondente, consulte [Configurações — Aba Integrações](configuracoes.md#aba-3-integracoes).

---

## 1. Provedores e Modos de Envio Suportados

O sistema possui **2 provedores gerenciáveis** diretamente pelo painel (`Configurações → Integrações`), que operam em até **3 modos de transporte** (além do modo de simulação local exclusivo de ambientes de testes/validação):

| Provedor no Painel | Modo de Envio (`driver`) | Protocolo / Finalidade | Rastreamento Posterior | Controle de Cotas AREMAN |
|---|---|---|---|---|
| **SendPulse** | **API REST OAuth2** (`api`) | Envio HTTPS transacional via endpoint oficial REST do SendPulse com autenticação OAuth2 e retorno imediato do identificador da mensagem | Sim (Webhook automático + botão *Atualizar eventos do provedor*) | **Sim** (janela de 60 min, dia UTC e Reserva Prioritária) |
| **SendPulse** | **SMTP Relay** (`smtp`) | Envio via servidor SMTP dedicado do SendPulse (`smtp-pulse.com`) mantendo as mesmas cotas e proteções locais | Webhook depende da conta SendPulse *(sincronizar cotas e atualizar eventos exigem credenciais API salvas)* | **Sim** (janela de 60 min, dia UTC e Reserva Prioritária) |
| **SMTP Padrão** | **SMTP Institucional** (`smtp`) | Servidor SMTP convencional (cPanel, relay institucional ou serviço externo próprio), usado como principal alternativo ou secundário de contingência | **Não possui** webhook nem consulta posterior (encerra no aceite `ACEITO` ou `FALHA`) | **Não** (não entra nas cotas do SendPulse, mas respeita limites do servidor externo) |

!!! warning "SendPulse SMTP Relay não é o mesmo que SMTP Padrão"
    Embora ambos utilizem protocolo SMTP, o **SendPulse SMTP Relay** consome os limites da sua conta SendPulse (60 min / dia UTC) e submete-se à **Reserva Prioritária** e ao **Circuit Breaker** do SendPulse. O **SMTP Padrão** usa servidor independente, **não** é bloqueado pela cota local do SendPulse (mas também **não é ilimitado**: respeita os tetos do servidor SMTP externo contratado) e adiciona logotipo embutido (CID) quando disponível.

---

## 2. Configuração dos Provedores (AREMAM × Painel Externo)

### 2.1. O que configurar no Painel SendPulse vs. no AREMAN

| Etapa | Onde configurar | O que fazer |
|---|---|---|
| **Domínio, SPF, DKIM e DMARC** | Painel SendPulse + DNS da instituição | Verificar domínio remetente e registros DNS para evitar rejeições (`5.7.x`) e spam |
| **Credenciais API (`Client ID` / `Client Secret`)** | Painel SendPulse (`Account Settings → API`) | Copiar identificadores OAuth2 e cadastrar no modal SendPulse do AREMAN |
| **Credenciais SMTP Relay (`smtp-pulse.com`)** | Painel SendPulse (`SMTP → SMTP settings`) | Obter host, porta (`587`/`465`), usuário e senha SMTP |
| **Autorização de IP de saída** | Painel SendPulse (`SMTP → Basic` e `API → Restricted access`) | Incluir o IP público autorizado do servidor da aplicação caso restrições de IP estejam ativas |
| **Papel, cotas, reserva e webhook** | AREMAN (`Configurações → Integrações → SendPulse`) | Definir papel (`principal` / `secundario`), limites manuais, Reserva Prioritária e segredos de webhook |

### 2.2. Campos e botões do Modal SendPulse (5 abas)

Todas as credenciais sensíveis (`client_secret`, `smtp_password`, segredos de webhook e senha do SMTP Padrão) são gravadas no MySQL com criptografia autenticada. **Deixar um campo secreto em branco ao salvar preserva a senha já cadastrada no banco** — para apagar credenciais, utilize exclusivamente o botão **Remover credencial**.

| Aba do Modal | Controle / Campo | Tipo & Obrigatoriedade | Padrão / Restrição | Efeito ao Salvar / Usar |
|---|---|---|---|---|
| **1. Conexão** | **Ativar integração** | Alternador (`boolean`) | Desativado inicialmente | Habilita o SendPulse na mensageria quando válido |
| **1. Conexão** | **Papel na mensageria** | Seleção (`principal` / `secundario`) | `principal` | Exclusividade mútua automática: definir um como principal rebaixa o outro para secundário |
| **1. Conexão** | **Modo de envio** | Seleção (`api` / `smtp`) | `smtp` inicial | Define se os disparos usam OAuth2 REST API ou SMTP Relay |
| **1. Conexão** | **Client ID** e **Client Secret** | Texto / Senha secreta | Obrigatórios se ativo no modo `api` | Autenticação OAuth2 (também necessária para *Sincronizar Limites* e *Atualizar eventos*) |
| **1. Conexão** | **Host / Porta / Criptografia / Usuário / Senha SMTP** | Texto / Número / Seleção / Senha | Padrão `smtp-pulse.com`, porta `587`, `tls` | Usados quando o modo `smtp` está ativo |
| **2. Remetente** | **E-mail do remetente / Nome / Reply-To** | E-mail / Texto | E-mail obrigatório se sem fallback global | Identidade exclusiva do SendPulse (deve ser validada no provedor) |
| **3. Limites** | **Limite por hora / Limite por dia (UTC) / Reserva Prioritária** | Números inteiros | `limite_dia >= limite_hora` e `reserva <= limite_hora` efetivo | Controlam cota horária, teto diário e vagas protegidas; botão **Sincronizar limites** consulta a API |
| **4. Webhook** | **URL, Token (`webhook_secret`), Chave HMAC e opções** | URL leitura / Segredos / Flags | Botão *Gerar* cria token aleatório | Autentica retornos de entregabilidade em [Webhook e Rastreamento](webhook-e-rastreamento.md) |
| **5. Testar envio** | **Testar Conexão** vs. **Enviar E-mail de Teste** | Ações sob demanda | Destinatário para envio real | *Testar Conexão* valida OAuth2/handshake **sem** enviar e-mail; *Enviar Teste* dispara mensagem real |

### 2.3. Campos do Modal SMTP Padrão

- **Ativar integração**, **Papel** (`principal` ou `secundario`, com exclusividade mútua automática), **Servidor SMTP (Host)**, **Porta** (`465` padrão, ou `587`), **Criptografia** (`ssl`, `tls` ou `none`), **Usuário**, **Senha** (vazia preserva a senha atual; botão **Remover senha** limpa explicitamente) e **Identidade própria** (`remetente_email`, `remetente_nome`, `email_resposta`).
- Possui botões independentes de **Testar Conexão** (handshake SMTP sem disparo) e **Enviar E-mail de Teste**.

---

## 3. Precedência da Identidade do Remetente e Failover

Sempre que um e-mail é preparado para envio, o AREMAN resolve o cabeçalho `From` e `Reply-To` em **3 níveis estritos**:

1. **1º Nível — Identidade do provedor selecionado:** utiliza o remetente, nome e *Reply-To* gravados no próprio cartão (**SendPulse** ou **SMTP Padrão**). Salvar configurações no SendPulse nunca altera os campos do SMTP Padrão, e vice-versa.
2. **2º Nível — Fallback institucional (`Configurações → Gerais / E-mails`):** se algum campo estiver vazio no provedor escolhido, utiliza a identidade institucional padrão configurada no banco.
3. **3º Nível — Fallback de infraestrutura:** parâmetros padrão da aplicação caso o institucional também esteja vazio.

!!! important "Identidade durante a contingência (failover)"
    Se o SendPulse falhar ou esgotar sua cota geral e o **SMTP Padrão** assumir a transmissão, a mensagem sai utilizando a **identidade de remetente configurada no SMTP Padrão** (não a identidade do SendPulse), evitando rejeições de SPF/DMARC por domínio divergente.

---

## 4. Combinações Principal × Secundário e Seleção Dinâmica

A seleção do provedor **não é congelada quando o e-mail entra na fila (`PENDENTE`)**. Ela ocorre dinamicamente **no momento do processamento**, garantindo que ajustes em `Configurações → Integrações` tenham efeito imediato sobre mensagens já pendentes:

| Topologia Configurada | Comportamento Efetivo na Fila | Efeito em Envios Já `PENDENTE` |
|---|---|---|
| **1. SendPulse Principal + SMTP Secundário** | Tenta SendPulse (cotas, reserva e circuit breaker). Se cota geral zerar, cota externa expirar ou houver falha elegível pré-aceite → aciona **SMTP Padrão** | Alteração de papel ou limites aplica-se no próximo ciclo do cron |
| **2. SMTP Principal + SendPulse Secundário** | Dispara via SMTP Padrão (sem restrição das cotas locais SendPulse). Em erro elegível do SMTP → failover **simétrico** para SendPulse se este estiver operacional e com cota | Rebaixar SendPulse desabilita sua primazia imediatamente |
| **3. Somente SendPulse ativo** | Envia apenas pelo SendPulse; ao zerar cota ou abrir circuito, mantém/devolve itens como `PENDENTE` sem consumir tentativas | Se ativar o SMTP depois, a fila passa a ter contingência |
| **4. Somente SMTP Padrão ativo** *(mesmo se marcado como Secundário)* | Se o SendPulse estiver desativado e o SMTP Padrão estiver operacional, o processador roteia diretamente para o SMTP Padrão | Não fica preso esperando o SendPulse |
| **5. Ambos desativados** | Em produção/homologação real, envios não saem (`FALHA` de configuração ou aguardam ativação); em ambiente de testes automatizados registra status `SIMULADO` | Nenhum e-mail externo sai até ativar ao menos um provedor |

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

*Alternativa textual:* No processamento de cada lote, o AREMAN consulta os provedores ativos no banco. Se SendPulse for principal e estiver operacional, avalia cotas locais e estado do circuito; se SMTP Padrão for principal (ou o único provedor ativo), envia diretamente por SMTP sem passar pelas cotas do SendPulse. Em falhas elegíveis antes do aceite, aciona o secundário com a identidade própria deste provedor.

---

## 5. Matriz Completa dos 22 Cenários de Contingência (Failover)

Nem todo erro permite tentar o provedor secundário. Em especial, o sistema **bloqueia o failover** quando existe risco de duplicar um e-mail já possivelmente aceito (`INCERTO`), quando o erro indica endereço inválido do destinatário (`permanente`) ou quando há bloqueio estrutural de IP no SendPulse (`ip_nao_autorizado`):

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

## 6. Circuit Breaker e Bloqueios de IP no SendPulse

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

- [Cotas, Janela de 60 Min e Reserva Prioritária](cotas-e-reserva-prioritaria.md)
- [Webhook e Rastreamento SendPulse](webhook-e-rastreamento.md)
- [E-mails e Campanhas (Fila, Falhas e Resultado Incerto)](../portal-e-comunicacao/emails-e-campanhas.md)
- [Solução de Problemas — Comunicação](../solucao-de-problemas/procedimentos/comunicacao.md)

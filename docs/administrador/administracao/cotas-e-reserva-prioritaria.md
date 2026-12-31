# Cotas, Janela Móvel de 60 Minutos e Reserva Prioritária

Este guia explica como o AREMAN evita bloqueios por excesso de envios no **SendPulse**, detalha todos os indicadores do **Painel de Consumo**, demonstra a **janela móvel de 60 minutos** e a virada diária em **UTC (20h00 de Manaus)**, e apresenta a política da **Reserva Prioritária** junto com um **simulador didático interativo**.

---

## 1. Cinco Conceitos que Não Podem ser Confundidos

| Camada | Significado Real | Onde Verificar |
|---|---|---|
| **1. Limite contratual do SendPulse** | Teto comercial definido no plano contratado pela instituição diretamente na plataforma SendPulse *(não é fixo nem universal)*. | Painel externo do SendPulse |
| **2. Limite informado pelo provedor** | Valores consultados pelo botão **Sincronizar Limites** na API do SendPulse (`limite_provedor_hora` e `limite_provedor_dia`). | Modal SendPulse → aba *Limites* |
| **3. Limite operacional configurado no AREMAN** | Tetos manuais cadastrados pelo administrador (`limite_hora` e `limite_dia`). No cálculo efetivo, prevalece sempre o **menor valor** entre manual e provedor. | Modal SendPulse → aba *Limites* |
| **4. Consumo local registrado** | Quantidade contabilizada na tabela de envios do AREMAN (aceitos/simulados via SendPulse + registros `ENVIANDO` e `INCERTO` recentes). | Painel de Consumo SendPulse |
| **5. Consumo externo não registrado** | Envios realizados diretamente pelo painel web do SendPulse ou por outro sistema com a mesma conta. O AREMAN **não enxerga** esse consumo antecipadamente. | Painel externo do SendPulse / Nota de Transparência |

!!! info "Fórmula do limite efetivo e Sincronizar Limites"
    Quando limites manuais e limites informados pelo provedor existem simultaneamente, o sistema adota `min(manual, provedor)` (o teto mais conservador). O botão **Sincronizar Limites** depende exclusivamente de credenciais **API REST (Client ID e Client Secret)** válidas, mesmo que o envio esteja configurado em **SMTP Relay** — e nem todas as contas retornam todas as cotas de forma idêntica, por isso recomenda-se manter também um limite operacional manual conservador. Valores como `50/h`, `800/dia` e `reserva de 10` apresentados nos exemplos abaixo são apenas parâmetros ilustrativos configuráveis.

---

## 2. Painel de Consumo SendPulse na Interface

O **Painel de Consumo SendPulse** fica visível no topo de **Portal e Comunicação → E-mails e Campanhas → Fila, histórico e falhas**, com atalho direto no botão **Ajustar Limites** que leva para **Configurações → Integrações**. Seus indicadores significam:

| Indicador exibido no painel | Como é calculado |
|---|---|
| **Controle Operacional Ativo** | Indica que existe ao menos um teto local ativo (`limite_hora` ou `limite_dia` efetivo) protegendo a fila |
| **Últimos 60 minutos** e **`% utilizado`** | Soma dos envios contabilizados nos últimos 60 minutos comparada ao limite horário efetivo (consulta direta ao banco sem cache defasado) |
| **Consumo diário (dia UTC)** | Consumo acumulado desde `00:00:00 UTC` (equivalente a `20:00` de Manaus) até o instante atual |
| **Aceitos** e **Tentativas** | Subcontadores visuais dos registros aceitos no período e da soma de tentativas executadas (`SUM(tentativas)`) |
| **Capacidade horária estimada (`Saldo total`)** | Menor saldo entre o que resta nos últimos 60 minutos e o que resta no dia UTC |
| **Comuns** | Vagas livres para campanhas e notificações comuns após descontar a **Reserva Prioritária** |
| **Reservadas** | Vagas protegidas exclusivamente para verificação de e-mail, recuperação de senha e 2FA administrativo |
| **Saldo 60 min** e **Saldo dia UTC** | Quanto resta individualmente em cada janela |
| **Provedor** e **Origem** | Modo ativo (API REST ou SMTP Relay) e se o teto efetivo veio de limite manual, sincronizado via API ou combinação de ambos |
| **Próxima vaga** e **Zera às** | Horário em que o registro mais antigo completa 60 minutos (liberando 1 vaga) e horário em que toda a janela horária ou dia UTC (`20:00` Manaus) zera |
| **Nota de Transparência (`?`)** | Tooltip acessível no ícone de interrogação ao lado de **Consumo SendPulse** informando que o saldo é uma estimativa operacional local (incluindo aceitos, em processamento e incertos) e que envios externos na mesma conta SendPulse não são abatidos automaticamente |

!!! warning "Observação de transparência sobre os subcontadores de aceitos"
    O cálculo real de bloqueio/liberação da fila exclui corretamente envios feitos pelo **SMTP Padrão** (`mailer` SMTP/failover). Já o subcontador visual de *aceitos* exibido como resumo informativo no painel não filtra por provedor quando houve failover SMTP recente — portanto, após um período usando SMTP secundário, guie decisões operacionais pelo indicador de **Saldo total / Comuns / Reservadas** e pelo painel externo do provedor.

---

## 3. Janela Móvel de 60 Minutos (Exemplo Verificado)

A cota horária do AREMAN **não** zera de uma vez em ponto fechado (como 11h00 ou 12h00). Ela funciona em **janela móvel contínua de 60 minutos**: cada mensagem ocupa uma vaga por exatamente 60 minutos a partir de seu horário de referência (`aceito_em` para `ACEITO`/`SIMULADO` ou `iniciado_em` para `ENVIANDO`/`INCERTO`).

Considere um cenário didático configurável em horário de **Manaus (`UTC-4`)**: **`50` mensagens/hora**, **`800` mensagens/dia UTC** e **`10` vagas na Reserva Prioritária**:

1. **10h00 (início sem envios):** `consumo_hora = 0`. Restam `50` vagas totais: **`40` comuns** + **`10` reservadas**.
2. **10h15 (pico de campanha + 2FA):** Uma campanha dispara **`40` mensagens aceitas** (e **2 tentativas rejeitadas** antes do aceite, que **não** consomem vaga na janela), além de **`1` código 2FA aceito**.
   - `consumo_hora = 41`, `consumo_dia = 41`.
   - `saldo_hora = 50 - 41 = 9`.
   - `capacidade_comum = max(0, 9 - 10) = 0`.
   - `vagas_reservadas = 9`.
   - **Resultado imediato:** o restante da campanha para de ser reservado (aguarda como `PENDENTE`), enquanto códigos especiais ainda dispõem de **9 vagas**.
3. **10h30 (timeouts e transmissão ativa):** Durante novos disparos críticos, ocorrem **`2` registros `INCERTO`** (timeout pós-transmissão) e **`1` registro `ENVIANDO`** ativo.
   - `consumo_hora = 41 + 2 + 1 = 44`, `consumo_dia = 44`.
   - `saldo_hora = 50 - 44 = 6` vagas reservadas (capacidade comum segue em `0`).
4. **11h16 (mais de 60 minutos após o lote das 10h15):** Todos os **`41` registros aceitos às 10h15** (`40` comuns + `1` código 2FA) completaram 60 minutos e **saíram da janela** `[10h16 .. 11h16]`. Permanecem na janela **apenas os `3` registros das 10h30** (`2 INCERTO + 1 ENVIANDO`).
   - `consumo_hora = 3`, `consumo_dia = 44`.
   - `saldo_hora = 50 - 3 = 47`.
   - `capacidade_comum = 47 - 10 = 37` vagas comuns livres + **`10` vagas reservadas** intactas!

### Diagrama 5 — Janela Móvel de 60 Minutos

<div class="areman-diagram">
  <div class="areman-diagram__caption">Diagrama 5 — Linha do tempo da janela deslizante de 60 minutos</div>
  <div class="areman-diagram__scroll">
    <svg viewBox="0 0 820 235" role="img" aria-labelledby="dg-5-title dg-5-desc">
      <title id="dg-5-title">Janela Móvel de 60 Minutos</title>
      <desc id="dg-5-desc">Linha do tempo das 10h00 às 11h16 mostrando como 41 envios das 10h15 deixam de compor a janela após 60 minutos, restando apenas os 3 registros (2 INCERTO e 1 ENVIANDO) das 10h30.</desc>
      <line x1="40" y1="125" x2="780" y2="125" class="dg-arrow"/>
      <circle cx="95" cy="125" r="7" fill="#0F766E"/>
      <circle cx="275" cy="125" r="7" fill="#D97706"/>
      <circle cx="470" cy="125" r="7" fill="#BE123C"/>
      <circle cx="690" cy="125" r="7" fill="#047857"/>

      <rect x="25" y="25" width="140" height="72" class="dg-box-ok"/>
      <text x="95" y="48" text-anchor="middle" class="dg-text">10h00</text>
      <text x="95" y="66" text-anchor="middle" class="dg-sub">Consumo: 0 / 50</text>
      <text x="95" y="82" text-anchor="middle" class="dg-sub">Comum: 40 | Res.: 10</text>

      <rect x="195" y="150" width="170" height="74" class="dg-box-warn"/>
      <text x="280" y="172" text-anchor="middle" class="dg-text">10h15 (+41 aceitos)</text>
      <text x="280" y="189" text-anchor="middle" class="dg-sub">2 falhas rejeitadas não contam</text>
      <text x="280" y="205" text-anchor="middle" class="dg-sub">Comum: 0 | Res.: 9</text>

      <rect x="385" y="25" width="175" height="74" class="dg-box-danger"/>
      <text x="472" y="48" text-anchor="middle" class="dg-text">10h30 (+2 INCERTO, +1 ENV.)</text>
      <text x="472" y="65" text-anchor="middle" class="dg-sub">Consumo: 44 / 50</text>
      <text x="472" y="81" text-anchor="middle" class="dg-sub">Comum: 0 | Res.: 6</text>

      <rect x="595" y="150" width="195" height="74" class="dg-box-ok"/>
      <text x="692" y="172" text-anchor="middle" class="dg-text">11h16 (41 expiraram &gt;60m)</text>
      <text x="692" y="189" text-anchor="middle" class="dg-sub">Restam só 3 das 10h30 (3/50)</text>
      <text x="692" y="205" text-anchor="middle" class="dg-sub">Comum: 37 | Res.: 10</text>
    </svg>
  </div>
</div>

*Alternativa textual:* Mensagens aceitas/simuladas e registros `ENVIANDO`/`INCERTO` contam por exatos 60 minutos a partir do seu timestamp. Tentativas rejeitadas antes do aceite consolidado (`FALHA`) não ocupam cota horária após consolidadas. Às 11h16, todos os 41 aceitos das 10h15 saem da janela, restando 3 registros das 10h30 e recuperando 37 vagas comuns + 10 vagas reservadas.

---

## 4. Limite Diário UTC e Horário de Manaus (`UTC-4`)

O teto diário local utiliza o **dia oficial em UTC** (`00:00:00 UTC` até `23:59:59 UTC`). Como o fuso institucional do sistema é **`America/Manaus` (`UTC-4`, sem horário de verão)**:

- Um novo dia UTC inicia exatamente às **20h00 (horário de Manaus)** e se encerra às **19h59min59s** do dia seguinte.
- **Efeito conjunto com a cota horária:** `capacidade_geral = min(saldo_hora, saldo_dia)`. Quando o **saldo diário chega a zero** (ex.: `800 / 800` às 19h59 em Manaus), ele bloqueia **tanto mensagens comuns quanto a Reserva Prioritária** — mesmo que ainda haja saldo nos últimos 60 minutos!
- **A virada das 20h00 não apaga a janela de 60 minutos:** às 20h00 em Manaus, `consumo_dia` volta para `0`, mas os e-mails disparados entre `19h01` e `19h59` continuam ocupando suas vagas na janela móvel de 60 minutos até completarem 1 hora. Além disso, o provedor externo (SendPulse) pode possuir fuso ou ciclo mensal próprio no plano contratado.

### Diagrama 6 — Renovação Diária UTC × Horário de Manaus

<div class="areman-diagram">
  <div class="areman-diagram__caption">Diagrama 6 — Relação entre o relógio de Manaus (UTC-4), dia UTC e janela de 60 minutos</div>
  <div class="areman-diagram__scroll">
    <svg viewBox="0 0 820 200" role="img" aria-labelledby="dg-6-title dg-6-desc">
      <title id="dg-6-title">Dia UTC vs Horário de Manaus</title>
      <desc id="dg-6-desc">Comparação entre 19h59 em Manaus (23h59 UTC, cota diária travando reserva e comuns) e 20h00 em Manaus (00h00 UTC, cota diária reinicia enquanto janela móvel de 60 minutos mantém envios das 19h01-19h59).</desc>
      <rect x="20" y="25" width="355" height="145" class="dg-box-danger"/>
      <text x="197" y="54" text-anchor="middle" class="dg-text">19h59 Manaus (23h59 UTC) — Fim do dia UTC</text>
      <text x="197" y="79" text-anchor="middle" class="dg-sub">Ex.: consumo_dia = 800 / 800 -&gt; saldo_dia = 0</text>
      <text x="197" y="102" text-anchor="middle" class="dg-sub">capacidade_geral = min(saldo_hora, 0) = 0</text>
      <text x="197" y="126" text-anchor="middle" class="dg-sub">Comuns: 0 | Reserva Prioritária: 0 (bloqueada)</text>
      <text x="197" y="149" text-anchor="middle" class="dg-sub">Aciona SMTP secundário (se ativo) ou aguarda 20h00</text>

      <rect x="445" y="25" width="355" height="145" class="dg-box-ok"/>
      <text x="622" y="54" text-anchor="middle" class="dg-text">20h00 Manaus (00h00 UTC) — Novo dia UTC</text>
      <text x="622" y="79" text-anchor="middle" class="dg-sub">consumo_dia reinicia em 0 / 800 (saldo_dia = 800)</text>
      <text x="622" y="102" text-anchor="middle" class="dg-sub">Envios de 19h01–19h59 ainda contam nos últimos 60m!</text>
      <text x="622" y="126" text-anchor="middle" class="dg-sub">Ex.: 15 envios às 19h40 -&gt; saldo_hora = 35</text>
      <text x="622" y="149" text-anchor="middle" class="dg-sub">capacidade_geral = 35 (25 comuns + 10 reserva)</text>

      <line x1="375" y1="98" x2="441" y2="98" class="dg-arrow" marker-end="url(#dg-arr-6)"/>
      <defs>
        <marker id="dg-arr-6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
    </svg>
  </div>
</div>

*Alternativa textual:* Às 20h00 em Manaus inicia `00h00 UTC`: o saldo diário é renovado para o limite diário total, mas a janela móvel de 60 minutos continua descontando envios ocorridos entre 19h01 e 19h59.

---

## 5. Reserva Prioritária: Regras e Perguntas Frequentes

A **Reserva Prioritária** garante um colchão mínimo de vagas horárias dentro do limite configurado no SendPulse (**não** é uma capacidade extra além do plano do provedor).

### 5.1. O que é elegível (e diferença entre `CRITICA` × Reserva)

Apenas **3 fluxos de autenticação/acesso** são elegíveis à Reserva Prioritária:
1. **Verificação de e-mail do candidato** (`CADASTRO_VERIFICACAO_EMAIL`).
2. **Recuperação de senha** (`RECUPERACAO_SENHA_CANDIDATO`).
3. **Código administrativo em dois fatores — 2FA** (`ADMIN_2FA`).

!!! warning "Prioridade CRITICA não garante uso da Reserva Prioritária"
    Os eventos de **alerta de alteração de e-mail do candidato** (`CONTA_CANDIDATO_EMAIL_ALTERADO` e `CONTA_CANDIDATO_EMAIL_ALTERADO_ALERTA_ANTERIOR`) possuem prioridade **`CRITICA`** na ordenação da fila, mas **não** são elegíveis à Reserva Prioritária — se a capacidade comum zerar, eles aguardam a liberação comum ou eventual failover geral.

### 5.2. Os 4 cenários de operação da Reserva Prioritária

| Cenário | Situação da Cota | Comuns | Especiais Elegíveis | Failover SMTP? |
|---|---|---|---|---|
| **1. Capacidade comum disponível** | `capacidade_comum > 0` | Seguem normalmente | Seguem normalmente (prioridade 0) | Não necessário |
| **2. Comum esgotada c/ Reserva aberta** | `capacidade_comum = 0` e `vagas_reservadas > 0` | **Retidas (`PENDENTE`)** | **Seguem pelo SendPulse** usando vagas da reserva | **NÃO** *(SMTP não assume só porque cota comum zerou)* |
| **3. Capacidade horária total esgotada** | `capacidade_geral = 0` (`saldo_hora = 0`) | Retidas ou failover | Retidas ou failover | **Sim** (se SMTP secundário ativo) |
| **4. Limite diário UTC esgotado** | `saldo_dia = 0` (`capacidade_geral = 0`) | Retidas ou failover | Retidas ou failover | **Sim** (se SMTP secundário ativo) |

### 5.3. Respostas diretas às principais dúvidas operacionais

- **Uma campanha pode consumir a reserva?** Não. Campanhas têm prioridade `BAIXA` e são barradas assim que `capacidade_comum <= 0`.
- **Um código de autenticação (2FA, verificação ou recuperação) pode usar capacidade comum?** Sim. Enquanto houver capacidade comum, códigos fluem normalmente; a reserva protege as últimas `N` vagas da hora contra bloqueio por campanhas.
- **Um alerta administrativo ou alteração cadastral usa a reserva?** Não. Nem eventos `ALTA` nem alertas `CRITICA` de alteração de e-mail entram na regra de elegibilidade da reserva.
- **O SMTP secundário assume quando somente a capacidade comum termina?** Não. Como o SendPulse ainda está operacional e com vagas reservadas, o AREMAN mantém as mensagens comuns aguardando `PENDENTE` e não transfere o tráfego para o SMTP apenas por proteção da reserva.
- **O que acontece quando a reserva também termina (`capacidade_geral = 0`)?** Se houver **SMTP Padrão** operacional como secundário, ele assume os envios em contingência; caso contrário, permanecem `PENDENTE` sem perda de dados.

### Diagrama 7 — Decisão de Capacidade Comum vs. Reserva Prioritária

<div class="areman-diagram">
  <div class="areman-diagram__caption">Diagrama 7 — Fluxo de elegibilidade da Reserva Prioritária</div>
  <div class="areman-diagram__scroll">
    <svg viewBox="0 0 820 265" role="img" aria-labelledby="dg-7-title dg-7-desc">
      <title id="dg-7-title">Reserva Prioritária e Elegibilidade</title>
      <desc id="dg-7-desc">Quando a capacidade geral é zero ocorre failover SMTP (ou espera). Quando apenas a capacidade comum é zero e a reserva tem saldo, apenas verificação, recuperação e 2FA avançam pelo SendPulse.</desc>
      <defs>
        <marker id="dg-arr-7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <rect x="20" y="95" width="160" height="65" class="dg-box"/>
      <text x="100" y="122" text-anchor="middle" class="dg-text">Capacidade Geral &gt; 0?</text>
      <text x="100" y="140" text-anchor="middle" class="dg-sub">min(saldo_hora, saldo_dia)</text>

      <rect x="240" y="180" width="215" height="65" class="dg-box-danger"/>
      <text x="347" y="206" text-anchor="middle" class="dg-text">Não (cap_geral = 0)</text>
      <text x="347" y="224" text-anchor="middle" class="dg-sub">SMTP secundário (se ativo) ou aguarda</text>

      <rect x="240" y="30" width="190" height="65" class="dg-box"/>
      <text x="335" y="57" text-anchor="middle" class="dg-text">Capacidade Comum &gt; 0?</text>
      <text x="335" y="75" text-anchor="middle" class="dg-sub">saldo_hora - reserva_efetiva</text>

      <rect x="515" y="15" width="280" height="65" class="dg-box-ok"/>
      <text x="655" y="42" text-anchor="middle" class="dg-text">Sim: Fluxo Normal (Comuns + Especiais)</text>
      <text x="655" y="59" text-anchor="middle" class="dg-sub">Ambos seguem pelo SendPulse</text>

      <rect x="515" y="100" width="280" height="90" class="dg-box-warn"/>
      <text x="655" y="125" text-anchor="middle" class="dg-text">Não (Só Reserva Disponível)</text>
      <text x="655" y="143" text-anchor="middle" class="dg-sub">Verificação, Recuperação e 2FA: ENVIAM</text>
      <text x="655" y="160" text-anchor="middle" class="dg-sub">Campanhas e Alertas (incl. CRITICA não eleg.):</text>
      <text x="655" y="176" text-anchor="middle" class="dg-sub">AGUARDAM (sem acionar SMTP secundário)</text>

      <line x1="180" y1="115" x2="236" y2="62" class="dg-arrow" marker-end="url(#dg-arr-7)"/>
      <line x1="180" y1="145" x2="236" y2="210" class="dg-arrow" marker-end="url(#dg-arr-7)"/>
      <line x1="430" y1="50" x2="511" y2="48" class="dg-arrow" marker-end="url(#dg-arr-7)"/>
      <line x1="430" y1="78" x2="511" y2="135" class="dg-arrow" marker-end="url(#dg-arr-7)"/>
    </svg>
  </div>
</div>

*Alternativa textual:* Se `capacidade_geral = 0`, toda a fila aciona o SMTP secundário (quando disponível) ou aguarda liberação. Se `capacidade_geral > 0` e apenas `capacidade_comum = 0`, apenas verificação de e-mail, recuperação de senha e 2FA seguem via SendPulse; campanhas e demais avisos permanecem `PENDENTE` sem failover.

---

## 6. Limites Específicos de Autenticação e Segurança

Independentemente da cota global do provedor de e-mail, os 3 fluxos críticos possuem proteções próprias contra disparos abusivos ou tentativas repetidas:

| Fluxo | Ativação e Parametrização | Controles Parametrizáveis (`Configurações → Segurança`) | Regras Fixas no Sistema |
|---|---|---|---|
| **Verificação de E-mail no Cadastro** | Alternador na aba **Segurança e LGPD** (desativado por padrão inicial) | Validade do código (`5–60 min`, padrão `10 min`); Intervalo de reenvio (`30–180s`, padrão `60s`); Reenvios por hora (`2–10`, padrão `3/h`); Tentativas máximas de erro (`3–10`, padrão `5`) | Limite diário fixo de **10 reenvios em 24 horas móveis** por cadastro |
| **Autenticação 2FA Administrativa** | Alternador na aba **Segurança e LGPD** | Apenas ativação ou desativação global | Código válido por **10 min**; intervalo mínimo **60s**; máximo de **5 tentativas**; tetos de **5 códigos/hora** e **15 códigos/dia** por usuário |
| **Recuperação de Senha** | Sempre disponível ao candidato e na Ficha do Candidato (admin) | — | Link válido por **30 min** (uso único); proteções temporais automáticas contra repetições por destinatário/IP; resposta neutra na tela pública e aviso no painel sem quebrar confidencialidade |

---

## 7. Simulador Didático de Cotas e Contingência

Teste abaixo combinações de limites manuais, limites informados pelo provedor, Reserva Prioritária, envios `ENVIANDO`/`INCERTO`, consumo diário UTC e estados do SendPulse (bloqueio de IP, circuito aberto e cota externa):

<div data-simulador-cotas></div>

---

## Veja também

- [SendPulse — Conexão, Bloqueios e Circuit Breaker](provedores-de-email.md)
- [Webhook e Rastreamento SendPulse](webhook-e-rastreamento.md)
- [Regras de E-mail — Prioridades, Status e Contingência](regras-de-email.md)
- [E-mails e Campanhas — Aba Fila, Histórico e Falhas](../portal-e-comunicacao/emails-e-campanhas.md)
- [Solução de Problemas — Comunicação](../solucao-de-problemas/procedimentos/comunicacao.md)

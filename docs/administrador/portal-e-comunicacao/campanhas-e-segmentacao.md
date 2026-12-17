# Campanhas e Segmentação

As **Campanhas** permitem realizar disparos estruturados e auditáveis exclusivamente para **candidatos** elegíveis do sistema — por exemplo, lembretes de prazo de pagamento, comunicados de calendário, convocações urgentes ou notificações adicionais quando um evento transacional estiver desativado.

## Conhecendo a interface (Assistente de Campanha)

<div class="areman-tela" data-guia="admin-emails-campanha-segmentada" data-guia-titulo="Criação de Campanha Segmentada e Revisão Obrigatória">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-emails.html?aba=campanhas" data-src="../../../telas/administrador/admin-emails.html?aba=campanhas" title="Campanhas e Segmentação" style="height: 860px;"></iframe>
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

## 1. Fluxo Completo de uma Campanha (3 Etapas)

Ao clicar em **Nova campanha**, o administrador percorre um assistente seguro em três etapas:

1. **Etapa 1 — Identificação, Finalidade e Conteúdo:**
   - **Nome interno da campanha** (identificação na tabela e relatórios).
   - **Finalidade (`INFORMATIVA` ou `OPERACIONAL`):**
     - `INFORMATIVA`: respeita integralmente a preferência **LGPD de opt-out** do candidato — quem desativou comunicados informativos em *Minha Conta / Mensagens* não recebe.
     - `OPERACIONAL`: ignora o opt-out informativo apenas para comunicações estritamente necessárias à execução do processo seletivo (convocações, retificações críticas, orientações de prova).
   - **Modelo base opcional**, **Assunto** e **Conteúdo** com inserção de variáveis e visualização instantânea da prévia com dados simulados e CPF mascarado (`***.XXX.***-XX`).
2. **Etapa 2 — Segmentação de Público-Alvo e Contagem em Tempo Real:**
   - Seleção combinada dos filtros reais suportados e exibição imediata da audiência prevista (com bloqueio caso supere o teto de **5.000 destinatários**).
3. **Etapa 3 — Teste de Prévia, Agendamento e Confirmação Explícita:**
   - Campo opcional de **E-mail de teste** (envia prévia segura para conferência antes do disparo em massa).
   - Opção de **Salvar Rascunho**, **Agendar data/horário UTC** (status `AGENDADA`) ou **Disparar Agora** (confirmação com caixa de verificação obrigatória).

---

## 2. Segmentação Real Suportada pelo Sistema

O cálculo de audiência avalia exclusivamente contas de **candidatos** com os **4 filtros efetivamente implementados**:

| Filtro Disponível | Comportamento na Consulta |
|---|---|
| **Processo Seletivo** | Restringe candidatos com inscrição não excluída no processo escolhido |
| **Edital** | Refina os inscritos para o edital específico |
| **Status da Inscrição** | Seleciona inscrições conforme a situação informada (ex.: *Aguardando pagamento*, *Finalizada*, *Homologada*) |
| **Destinatário Individual (Busca por CPF ou Nome)** | Permite localizar e direcionar a campanha a um candidato específico |

!!! warning "Limitações e regras exatas de audiência"
    - **Combinação por interseção (`AND`):** todos os filtros preenchidos são exigidos simultaneamente.
    - **Deduplicação automática:** caso o mesmo candidato possua mais de uma inscrição dentro dos filtros, ele recebe **apenas 1 e-mail** por campanha.
    - **Exclusões automáticas:** contas inativas/sem e-mail válido e, em campanhas `INFORMATIVA`, candidatos com opt-out ativo.
    - **Filtros não existentes nesta versão:** campanhas não segmentam por *Instituição*, por *Programa/Especialidade isolado* nem por perfis internos (*Administrador* / *Avaliador*). Para recortes acima de 5.000 candidatos, divida em campanhas por *Edital* ou *Status da Inscrição*.

---

## 3. Confirmação, Integridade de Público, Agendamento e Cancelamento

### Diagrama 10 — Ciclo Completo de Processamento de Campanhas e LGPD

<div class="areman-diagram">
  <div class="areman-diagram__caption">Diagrama 10 — Fluxo de criação, validação de audiência, agendamento e escoamento de campanhas</div>
  <div class="areman-diagram__scroll">
    <svg viewBox="0 0 820 260" role="img" aria-labelledby="dg-10-title dg-10-desc">
      <title id="dg-10-title">Processamento de Campanhas</title>
      <desc id="dg-10-desc">Do rascunho com filtros AND à validação de teto 5000, opt-out LGPD em campanhas informativas, trava de concorrência (audience_hash e lock_version), enfileiramento com prioridade BAIXA e promoção após 45 minutos se necessário.</desc>
      <defs>
        <marker id="dg-arr-10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <rect x="15" y="95" width="145" height="68" class="dg-box"/>
      <text x="87" y="121" text-anchor="middle" class="dg-text">Rascunho</text>
      <text x="87" y="138" text-anchor="middle" class="dg-sub">Filtros AND (candidatos)</text>
      <text x="87" y="153" text-anchor="middle" class="dg-sub">LGPD opt-out se INFORMATIVA</text>

      <rect x="195" y="95" width="165" height="68" class="dg-box"/>
      <text x="277" y="121" text-anchor="middle" class="dg-text">Prévia e Confirmação</text>
      <text x="277" y="138" text-anchor="middle" class="dg-sub">Teto &lt;= 5.000 alvos</text>
      <text x="277" y="153" text-anchor="middle" class="dg-sub">audience_hash + lock_version</text>

      <rect x="395" y="25" width="185" height="68" class="dg-box-warn"/>
      <text x="487" y="51" text-anchor="middle" class="dg-text">AGENDADA (Opcional)</text>
      <text x="487" y="68" text-anchor="middle" class="dg-sub">Aguarda data/hora UTC</text>
      <text x="487" y="83" text-anchor="middle" class="dg-sub">Cron promove p/ EM_ENVIO</text>

      <rect x="395" y="160" width="185" height="72" class="dg-box-ok"/>
      <text x="487" y="186" text-anchor="middle" class="dg-text">Fila (PENDENTE / BAIXA)</text>
      <text x="487" y="203" text-anchor="middle" class="dg-sub">Conteúdo congelado no confirm</text>
      <text x="487" y="219" text-anchor="middle" class="dg-sub">Não usa Reserva Prioritária</text>

      <rect x="625" y="95" width="180" height="72" class="dg-box"/>
      <text x="715" y="120" text-anchor="middle" class="dg-text">Consolidação</text>
      <text x="715" y="137" text-anchor="middle" class="dg-sub">CONCLUIDA / COM_ERROS</text>
      <text x="715" y="153" text-anchor="middle" class="dg-sub">Cancelar só para itens PENDENTE</text>

      <line x1="160" y1="129" x2="191" y2="129" class="dg-arrow" marker-end="url(#dg-arr-10)"/>
      <line x1="360" y1="115" x2="391" y2="62" class="dg-arrow" marker-end="url(#dg-arr-10)"/>
      <line x1="360" y1="143" x2="391" y2="192" class="dg-arrow" marker-end="url(#dg-arr-10)"/>
      <line x1="580" y1="62" x2="621" y2="115" class="dg-arrow" marker-end="url(#dg-arr-10)"/>
      <line x1="580" y1="192" x2="621" y2="145" class="dg-arrow" marker-end="url(#dg-arr-10)"/>
    </svg>
  </div>
</div>

*Alternativa textual:* Ao confirmar, o sistema valida que a audiência prevista não mudou (`audience_hash` e `lock_version`) e respeita o limite de 5.000 destinatários, congelando o conteúdo em registros `PENDENTE` com prioridade `BAIXA`. Campanhas agendadas aguardam seu horário UTC para entrar em `EM_ENVIO`. O cancelamento interrompe apenas os registros ainda `PENDENTE` — mensagens já aceitas pelo provedor não podem ser recolhidas.

### Estados da Campanha (`campanhas_email`)

- **`RASCUNHO`:** salva em preparação, sem registros na fila de envio.
- **`AGENDADA`:** confirmada com data/hora futura em UTC (os envios aguardam o horário programado).
- **`EM_ENVIO`:** em processamento ativo pelos lotes da fila operacional.
- **`CONCLUIDA`:** todos os envios foram finalizados com sucesso/aceite.
- **`COM_ERROS`:** processamento encerrado com uma ou mais ocorrências em `FALHA`/`INCERTO` (consultáveis na sub-aba *Falhas*).
- **`CANCELADA`:** cancelada manualmente pelo administrador; suspende imediatamente os envios ainda `PENDENTE`, preservando no histórico o que já havia sido aceito anteriormente.

> **Importante:** Campanhas sempre operam em prioridade **`BAIXA`** e **nunca consomem a Reserva Prioritária**. Quando a capacidade comum do SendPulse chega a zero, os envios da campanha aguardam na fila até a janela de 60 minutos recuperar capacidade comum (ou seguem pelo SMTP secundário apenas se toda a capacidade geral do SendPulse zerar e houver contingência ativa).

---

## Veja também

- [E-mails e Campanhas — Aba Fila, Histórico e Falhas](emails-e-campanhas.md)
- [Aba Templates — Editor, Variáveis e Versionamento](catalogo-eventos-e-modelos.md)
- [Configurações — Cotas, Janela de 60 Min e Reserva Prioritária](../administracao/cotas-e-reserva-prioritaria.md)
- [Configurações — Regras de E-mail e Prioridades](../administracao/regras-de-email.md)

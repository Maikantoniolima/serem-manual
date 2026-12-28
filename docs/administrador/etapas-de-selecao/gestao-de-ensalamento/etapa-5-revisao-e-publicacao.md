# Etapa 5 — Revisão e Publicação

A **Etapa 5** governa a divulgação oficial do ensalamento. É nesta etapa que você executa a **Validação Pré-Publicação**, emite a **Publicação Oficial Inicial** (e futuras **Publicações Complementares** ou **Retificações Oficiais**), controla a disponibilização do **Cartão de Confirmação de Prova**, acompanha o **Histórico Oficial Imutável** e, quando necessário, executa ações de governança (**Suspender**, **Restabelecer** ou **Cancelar Oficialmente**).

---

## Fluxo da Publicação Oficial e Interface Demonstrativa {#demonstracao-etapa5}

<div class="areman-flow" role="region" aria-label="Fluxo de publicação oficial da Etapa 5">
  <div class="areman-flow__head">
    <p class="areman-flow__title"><span class="areman-flow__title-badge">Fluxo de Publicação</span>Da validação pré-publicação à versão vigente e cartões</p>
  </div>
  <div class="areman-flow__vertical">
    <div class="areman-flow__node areman-flow__node--decision">
      <div class="areman-flow__node-top"><span class="areman-flow__num">1</span><span class="areman-flow__tag">Verificação</span></div>
      <p class="areman-flow__node-title">Executar Validação Pré-Publicação</p>
      <p class="areman-flow__node-desc">Processada em segundo plano; checa elegibilidade, capacidades, atendimento especial e conflitos.</p>
    </div>
    <div class="areman-flow__connector">Resultado da validação</div>
    <div class="areman-flow__branches">
      <a class="areman-flow__node areman-flow__node--danger" href="../situacoes-pendencias-e-bloqueios/">
        <div class="areman-flow__node-top"><span class="areman-flow__num">2A</span><span class="areman-flow__tag">Impedida</span></div>
        <p class="areman-flow__node-title">Pendências Impeditivas → Corrigir</p>
        <p class="areman-flow__node-desc">Resolva bloqueios na Etapa 4 ou no Atendimento Especial e execute nova validação.</p>
        <span class="areman-flow__node-link">Ver guia de bloqueios →</span>
      </a>
      <div class="areman-flow__node areman-flow__node--ok">
        <div class="areman-flow__node-top"><span class="areman-flow__num">2B</span><span class="areman-flow__tag">Aprovada</span></div>
        <p class="areman-flow__node-title">Validação Aprovada → Publicação Oficial</p>
        <p class="areman-flow__node-desc">Confirmação com justificativa e processamento em fila até gerar a versão oficial imutável (v1).</p>
      </div>
    </div>
    <div class="areman-flow__connector">Após conclusão da versão oficial vigente</div>
    <div class="areman-flow__branches">
      <a class="areman-flow__node areman-flow__node--ok" href="../cartao-de-confirmacao-de-prova/">
        <div class="areman-flow__node-top"><span class="areman-flow__num">3A</span><span class="areman-flow__tag">Operação distinta</span></div>
        <p class="areman-flow__node-title">Disponibilização dos Cartões (quando autorizada)</p>
        <p class="areman-flow__node-desc">Ative imediatamente ou agende a janela em America/Manaus para a Área do Candidato.</p>
        <span class="areman-flow__node-link">Configurar Cartões →</span>
      </a>
      <a class="areman-flow__node areman-flow__node--ok" href="../relatorios-e-exportacoes/">
        <div class="areman-flow__node-top"><span class="areman-flow__num">3B</span><span class="areman-flow__tag">Documentos</span></div>
        <p class="areman-flow__node-title">Listas Oficiais e Planilhas</p>
        <p class="areman-flow__node-desc">Gere Listas de Presença, Listas de Porta e Planilha Geral sobre a versão oficial vigente.</p>
        <span class="areman-flow__node-link">Abrir Relatórios →</span>
      </a>
    </div>
  </div>
</div>

<div class="areman-tela" data-guia="ens-etapa5" data-guia-titulo="Interface demonstrativa — Etapa 5: Validação Pré-Publicação e Publicação Oficial">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-ensalamento-demo.html#etapa5" data-src="../../../../telas/administrador/admin-ensalamento-demo.html#etapa5" title="Etapa 5 — Revisão e Publicação (Demonstração Interativa)" style="height: 840px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Teste Validação Pré-Publicação, bloqueio impeditivo, validação desatualizada, fila de publicação e versão vigente v1.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

!!! tip "Orientação visual: Próxima ação recomendada"
    Acima dos botões oficiais da Etapa 5, o sistema exibe o aviso **Próxima ação recomendada** e destaca apenas um botão por vez com borda pulsante suave em turquesa/ciano (ou estática com `prefers-reduced-motion`): **Executar Validação Pré-Publicação** (quando a validação ainda não existe ou está desatualizada diante de uma publicação/retificação necessária), **Publicar Oficialmente** (primeira publicação aprovada), **Publicação Complementar** (somente novos candidatos alocados aprovados) ou **Retificar Publicação Oficial** (alterações em candidatos já publicados — transferência, atendimento especial, tempo adicional ou horário individual — após validação aprovada). Quando a publicação está atualizada sem divergências, o destaque é removido (inclusive quando apenas o controle otimista é incrementado). **Suspender**, **Cancelar**, **Publicação Parcial Excepcional** e a **Disponibilização dos Cartões** nunca recebem destaque automático.

## 1. Painel de Resumo e Indicadores

No topo da Etapa 5, você visualiza:

- **Situação oficial da aplicação** (`Rascunho`, `Distribuído`, `Publicado`, `Retificado`, `Suspenso` ou `Cancelado`), **Versão Oficial Vigente** (número, evento, data, responsável e identificador de integridade) e número do **Controle** da aplicação;
- Atalhos rápidos para **Relatórios** e **Atualizar dados**;
- Quatro indicadores consolidados:
  - **Candidatos Elegíveis** (e quantos estão alocados);
  - **Elegíveis Não Alocados** (e eventuais perdas de elegibilidade);
  - **Locais / Salas Utilizados** (e percentual de ocupação);
  - **Pendências Impeditivas** (além de *Publicados* e *Divergências* quando já existir versão oficial).

---

## 2. Validação Pré-Publicação

Antes de publicar, clique em **Executar Validação Pré-Publicação** (processada em fila em segundo plano com acompanhamento em tela).

### O que a validação verifica

- **Integridade estrutural:** salas e locais ativos, consistência de capacidades e ausência de registros inválidos;
- **Elegibilidade:** garante que todos os alocados continuam elegíveis e identifica eventuais elegíveis não alocados;
- **Atendimento especializado:** bloqueia se houver atendimentos deferidos não incorporados ou candidatos em salas incompatíveis (incluindo proteção de sala individual);
- **Capacidades:** confirma que nenhuma sala excedeu sua capacidade operacional ou física;
- **Conflitos:** verifica conflitos de horário de salas (incluindo tempo adicional e intervalo de preparo) e conflitos de candidatos entre aplicações simultâneas.

### Estados da Validação Pré-Publicação

O cartão **Validação Pré-Publicação** diferencia claramente cada situação:

| Estado exibido | Significado | Ação recomendada |
|---|---|---|
| **Validação ainda não realizada** | Nenhuma validação pré-publicação foi executada para esta aplicação. | Clique em **Executar Validação Pré-Publicação** antes de publicar. |
| **Validação solicitada (na fila)** / **Validação em processamento** | A verificação está na fila ou em execução em segundo plano. | Aguarde a conclusão automática na tela. |
| **Validação aprovada para publicação integral** | Todos os elegíveis estão alocados e zero bloqueios foram encontrados; a aplicação está pronta para publicar. | Prossiga com **Publicar Oficialmente** (ou **Publicação Complementar** / **Retificar Publicação Oficial**). |
| **Validação aprovada — publicação concluída** | A validação foi aprovada e a publicação oficial (`v1`, complementar ou retificação) foi concluída **sem alterações operacionais posteriores**. | Nenhuma nova validação é necessária enquanto não houver alterações operacionais. Ativar ou ajustar a janela dos cartões **não** invalida este estado. |
| **Validação com pendências (elegíveis não alocados)** | Não há bloqueios estruturais, mas existem candidatos elegíveis ainda sem sala. | Volte à Etapa 4 para alocar os pendentes (clique em **Ver não alocados**) ou, somente se expressamente autorizado, avalie a **Publicação Parcial Excepcional**. |
| **Validação impeditiva — resolva os bloqueios antes de publicar** | Existem bloqueios obrigatórios (inelegíveis alocados, conflitos, incompatibilidades de atendimento especial, capacidade excedida ou integridade). | Use os botões de detalhamento (**Ver inelegíveis**, **Ver conflitos**, **Ver atend. especial**, etc.) e corrija os problemas na Etapa 4 antes de revalidar. |
| **Validação desatualizada — execute nova validação** | Ocorreram alterações operacionais, de elegibilidade ou de governança (como transferência, novo elegível, perda de elegibilidade ou suspensão) após a última validação. | Execute uma nova **Validação Pré-Publicação** antes de publicar ou retificar. |
| **Falha operacional na validação** | Ocorreu um erro técnico durante a verificação. | Clique novamente em **Executar Validação Pré-Publicação**. |

!!! note "Validação técnica × Conferência administrativa"
    A **Validação Pré-Publicação** garante consistência técnica, mas **não substitui** a conferência administrativa pela comissão dos requisitos oficiais do edital (horários, orientações oficiais, salas previstas e abrangência de programas). Além disso, durante a própria publicação oficial, o sistema executa automaticamente uma **revalidação transacional completa** no servidor antes de gravar a versão.

---

## 3. Publicação Oficial Inicial

Quando a aplicação está distribuída e sem versão oficial publicada:

1. Clique em **Publicar Oficialmente**.
2. No modal **Confirmar Publicação Oficial Inicial**, confira os quantitativos (**Elegíveis**, **Alocados** e **Pendências**) e o aviso de **Versão oficial imutável**.
3. **Disponibilização dos cartões no ato da publicação (opcional):**
   - Deixe **desmarcada** a opção *Liberar Cartão de Confirmação de Prova para download após a publicação* se desejar publicar o ensalamento primeiro, conferir relatórios/listas e liberar os cartões em momento posterior; ou
   - **Marque** a opção e defina opcionalmente o início e o encerramento da disponibilização (em branco = imediato).
4. Preencha a **Justificativa Administrativa** (opcional na publicação integral inicial; obrigatória com mínimo de 10 caracteres na publicação parcial ou retificação).
5. Marque a caixa de **confirmação explícita** e clique em **Confirmar e Solicitar**.
6. A solicitação entra na fila em segundo plano (**Operação oficial aceita**). Aguarde a barra de progresso concluir — **a solicitação aceita na fila ainda não significa publicação concluída**; a versão `v1` só fica vigente quando o status mudar para **Concluído**.

### O que acontece quando a publicação é concluída

- É criada a **Versão Oficial `v1`** imutável, contendo o registro congelado de cada candidato convocado, local, sala, horários, tempo adicional, orientações e código de integridade documental **SHA-256**;
- A situação da aplicação passa para **`Publicado`**;
- As listas oficiais (**Lista de Presença** e **Lista de Porta**) ficam liberadas em **Relatórios**;
- O **Histórico Oficial de Versões e Eventos** registra a `v1` com data, responsável e identificador de integridade;
- Os cartões só ficam disponíveis aos candidatos se tiverem sido ativados na publicação ou posteriormente no painel **Cartão de Confirmação de Prova**, cujos botões se adaptam automaticamente à situação atual (**Ativar disponibilização dos cartões**, **Salvar alterações da disponibilização**, **Cancelar liberação programada**, **Desativar disponibilização dos cartões** ou **Reprogramar disponibilização** — veja [Cartão de Confirmação de Prova](cartao-de-confirmacao-de-prova.md)).

---

## 4. Publicação Parcial Excepcional <span class="doc-tag doc-tag--cond">Condicional</span>

Por padrão, a publicação exige que **todos** os candidatos elegíveis estejam alocados. Em situações excepcionais previstas pela coordenação, é possível publicar mantendo elegíveis ainda pendentes para futura convocação complementar:

- **Quem pode realizar:** exige simultaneamente permissão de publicação e a permissão específica de **Publicação Parcial Excepcional** (no padrão, restrita ao Administrador, salvo delegação expressa);
- **Controles obrigatórios no modal:**
  1. Marcar *Autorizar publicação parcial excepcional mantendo as pendências de elegíveis não alocados registradas para convocação complementar futura*;
  2. Marcar a segunda confirmação expressa declarando ciência da quantidade de candidatos elegíveis que **não receberão cartão** nesta versão;
  3. Informar **Justificativa Administrativa obrigatória** (mínimo de 10 caracteres).
- **Limites inegociáveis:** a publicação parcial **nunca** flexibiliza bloqueios impeditivos (conflitos, capacidade excedida, incompatibilidade de atendimento especial ou candidatos inelegíveis). Candidatos inválidos jamais são convocados.

---

## 5. Operações posteriores e Histórico Oficial

Após a existência de uma versão oficial (`v1`), o painel habilita as ações contextuais de evolução e governança:

- **Publicação Complementar:** para incluir novos elegíveis sem alterar convocados anteriores;
- **Retificar Publicação Oficial:** para emitir nova versão oficial quando houver qualquer alteração em convocados anteriores, salas, horários ou orientações;
- **Suspender Aplicação:** bloqueia cautelarmente os cartões e listas presenciais;
- **Restabelecer Aplicação:** reativa uma aplicação suspensa após revalidação integral;
- **Cancelar Oficialmente:** encerra definitivamente a aplicação (irreversível).

Consulte o guia completo passo a passo de cada uma dessas cinco operações em [Alterações após a publicação](alteracoes-apos-a-publicacao.md).

### Histórico Oficial de Versões e Eventos

Na parte inferior da Etapa 5, o **Histórico Oficial de Versões e Eventos** preserva de forma imutável e paginada todas as versões de convocação (`v1`, `v2`, `v3`...) e eventos de governança (*Suspensão*, *Restabelecimento*, *Cancelamento*), exibindo:

- Número da versão e tipo do evento;
- Data/hora (horário de Manaus) e responsável;
- Quantidade de candidatos convocados (e indicação de publicação parcial, quando houver);
- Situação da versão (`Versão Oficial Vigente`, `Substituída (Histórica)`, `Vigente (Aplicação Suspensa)` ou `Encerrada (Aplicação Cancelada)`);
- Justificativa registrada e código de integridade **SHA-256** resumido.

> Versões oficiais **nunca são editadas nem apagadas**. Toda correção gera uma nova versão sequencial, garantindo transparência e auditabilidade completa.

## Próximo passo

Veja como controlar a liberação do documento aos candidatos em [Cartão de Confirmação de Prova](cartao-de-confirmacao-de-prova.md).

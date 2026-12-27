# Atendimento Especializado

O recurso **Atendimento Especial Operacional** garante que todos os candidatos com necessidades especiais oficialmente autorizadas recebam salas compatíveis e eventual tempo adicional corretamente calculado no ensalamento e no Cartão de Confirmação de Prova.

---

## 1. Conceitos que nunca devem ser confundidos

| Conceito | O que é | Impacto no Ensalamento |
|---|---|---|
| **Solicitação na inscrição** | Pedido de atendimento diferenciado registrado pelo candidato durante a inscrição (ou via recurso administrativo de atendimento especial). | Consultado automaticamente pelo ensalamento, mas **só gera atendimento** após análise deferida. |
| **Análise administrativa / Recurso** | Decisão formal da comissão (`Deferida`, `Parcialmente deferida`, `Pendente` ou `Indeferida`), considerando eventuais recursos deferidos vigentes. | Define o benefício efetivamente autorizado. |
| **Atendimento Especial Operacional** | Registro mínimo operacional incorporado à aplicação de ensalamento (flags de sala + minutos de tempo adicional). | **É este registro** que orienta a alocação de sala, o cálculo de conflitos e o término individual no Cartão de Confirmação. |
| **Cota PcD** | Modalidade de concorrência por reserva de vagas definida no edital. | **Totalmente independente.** Inscrição em cota PcD **nunca** cria nem presume atendimento especial no ensalamento, e um candidato de Ampla Concorrência pode ter atendimento especial deferido (como lactante ou mobilidade temporária). |

!!! danger "Proteção de dados pessoais (LGPD)"
    O cadastro de Atendimento Especial no Ensalamento é **estritamente operacional**. **Nunca** registre CID, diagnósticos, laudos médicos ou dados clínicos nos campos de observação ou justificativa.

---

## Fluxo do Atendimento Especializado e Interface Demonstrativa {#demonstracao-atendimento}

<div class="areman-flow" role="region" aria-label="Fluxo do Atendimento Especializado">
  <div class="areman-flow__head">
    <p class="areman-flow__title"><span class="areman-flow__title-badge">Fluxo Operacional</span>Do pedido na inscrição à conferência do término individual</p>
  </div>
  <div class="areman-flow__vertical">
    <div class="areman-flow__node">
      <div class="areman-flow__node-top"><span class="areman-flow__num">1</span><span class="areman-flow__tag">Origem</span></div>
      <p class="areman-flow__node-title">Solicitação na Inscrição ou Recurso → Análise da Comissão → Decisão Vigente</p>
      <p class="areman-flow__node-desc">O ensalamento consulta automaticamente todas as solicitações no universo da aplicação.</p>
    </div>
    <div class="areman-flow__connector">Decisão vigente da comissão</div>
    <div class="areman-flow__branches">
      <div class="areman-flow__node areman-flow__node--ok">
        <div class="areman-flow__node-top"><span class="areman-flow__num">2A</span><span class="areman-flow__tag">Incorporável</span></div>
        <p class="areman-flow__node-title">Deferida ou Parcialmente Deferida</p>
        <p class="areman-flow__node-desc">Deve ser incorporada ao cadastro operacional (individual ou em lote). Enquanto não incorporada, bloqueia execução e publicação.</p>
      </div>
      <div class="areman-flow__node areman-flow__node--warn">
        <div class="areman-flow__node-top"><span class="areman-flow__num">2B</span><span class="areman-flow__tag">Aguardando</span></div>
        <p class="areman-flow__node-title">Pendente de Análise</p>
        <p class="areman-flow__node-desc">Permanece em acompanhamento; conclua o parecer na análise da inscrição/recurso antes de publicar.</p>
      </div>
      <div class="areman-flow__node areman-flow__node--danger">
        <div class="areman-flow__node-top"><span class="areman-flow__num">2C</span><span class="areman-flow__tag">Não entra</span></div>
        <p class="areman-flow__node-title">Indeferida</p>
        <p class="areman-flow__node-desc">Não gera benefício operacional nem é importada automaticamente.</p>
      </div>
    </div>
    <div class="areman-flow__connector">Somente benefícios deferidos / parciais incorporados</div>
    <div class="areman-flow__track">
      <div class="areman-flow__node"><div class="areman-flow__node-top"><span class="areman-flow__num">3</span><span class="areman-flow__tag">Cadastro mínimo</span></div><p class="areman-flow__node-title">Incorporação Operacional</p><p class="areman-flow__node-desc">Flags de sala + tempo adicional (0–180 min), sem CID ou dados clínicos.</p></div>
      <div class="areman-flow__node"><div class="areman-flow__node-top"><span class="areman-flow__num">4</span><span class="areman-flow__tag">Sala compatível</span></div><p class="areman-flow__node-title">Verificação de Compatibilidade</p><p class="areman-flow__node-desc">Checa acessibilidade, permissão de atendimento especial e exclusividade de sala individual.</p></div>
      <div class="areman-flow__node"><div class="areman-flow__node-top"><span class="areman-flow__num">5</span><span class="areman-flow__tag">Motor</span></div><p class="areman-flow__node-title">Distribuição e Tempo Adicional</p><p class="areman-flow__node-desc">Alocação priorizada e cálculo do término individual e impacto em conflitos.</p></div>
      <a class="areman-flow__node areman-flow__node--ok" href="../etapa-4-simulacao-e-distribuicao/"><div class="areman-flow__node-top"><span class="areman-flow__num">6</span><span class="areman-flow__tag">Etapa 4</span></div><p class="areman-flow__node-title">Conferência na Simulação</p><p class="areman-flow__node-desc">Revisão de salas dedicadas, individuais e horários antes de publicar.</p><span class="areman-flow__node-link">Ir para Etapa 4 →</span></a>
    </div>
  </div>
</div>

<div class="areman-tela" data-guia="ens-atendimento" data-guia-titulo="Interface demonstrativa — Atendimento Especial Operacional (Solicitações e Cadastros)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-ensalamento-demo.html#atendimento" data-src="../../../../telas/administrador/admin-ensalamento-demo.html#atendimento" title="Atendimento Especializado — Demonstração Interativa" style="height: 820px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (sem diagnósticos ou dados clínicos). Teste filtros, importação em lote/individual, bloqueio preventivo e registro manual.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## 2. Como abrir o modal de Atendimento Especializado

Você pode abrir o modal **Atendimento Especial Operacional** por dois caminhos:

1. Na listagem principal de **Ensalamento**, clicando no ícone de acessibilidade (**Atendimento especial operacional**) na coluna **Ações**; ou
2. Diretamente na **Etapa 4 — Simulação e Distribuição**, clicando no botão **Gerenciar Atendimento Especial** no painel *Atendimento Especial no Universo da Aplicação* (que exibe em destaque os contadores de solicitações, deferidos, incorporados, não incorporados, incompatíveis com sala e candidatos com tempo adicional).

---

## 3. Aba 1 — Solicitações das Inscrições (integração automática)

Ao abrir o modal, o sistema consulta automaticamente todas as solicitações de atendimento diferenciado existentes nas inscrições abrangidas pela aplicação (respeitando processo, editais, programas selecionados, elegibilidade e decisão vigente, incluindo recursos deferidos de atendimento especial).

### Indicadores da aba

Sete indicadores exibem o panorama completo:

1. **Solicitações:** total de solicitações identificadas no universo da aplicação;
2. **Deferidas:** solicitações integralmente deferidas;
3. **Parciais:** solicitações parcialmente deferidas;
4. **Pendentes:** solicitações ainda sem análise concluída;
5. **Indeferidas:** solicitações negadas na análise/recurso;
6. **Importadas:** solicitações já incorporadas ao cadastro operacional do ensalamento;
7. **Não Incorporadas:** solicitações deferidas (ou parcialmente deferidas) elegíveis que **ainda não foram incorporadas** ao ensalamento.

!!! warning "Trava preventiva de execução e publicação"
    Enquanto o indicador **Não Incorporadas** for maior que zero, você ainda pode rodar **simulações preliminares** (com alerta), mas **a execução definitiva da distribuição (Etapa 4) e a publicação oficial (Etapa 5) permanecem bloqueadas** até que todos os atendimentos deferidos elegíveis sejam tratados.

### Filtros e tabela

Você pode pesquisar por **candidato ou protocolo** e filtrar por **Programa**, **Análise** (`Deferida`, `Parcialmente deferida`, `Pendente`, `Indeferida`) e **Importação** (`Pendente de incorporação`, `Importada`, `Importada (ajustada)`, `Divergente da origem`, `Revogada no ensalamento`, `Não elegível`).

A tabela apresenta: **Candidato**, **Protocolo**, **Programa**, **Atendimento Solicitado**, **Atendimento Autorizado**, **Tempo Adicional**, **Análise**, **Importação** e **Ações**.

### Como incorporar atendimentos deferidos

- **Incorporação em lote:** quando houver solicitações deferidas com parâmetros estruturados prontos para importação, clique em **Importar Atendimentos Deferidos (N)** no aviso do topo. O sistema incorpora todas de uma vez e registra a trilha de auditoria.
- **Incorporação individual:** clique na ação de incorporar na linha do candidato.
- **Confirmação administrativa fundamentada:** quando uma solicitação ou recurso foi deferido em texto livre (sem marcação estruturada de quais recursos físicos são necessários), o sistema abre o formulário de confirmação para o administrador marcar os parâmetros operacionais exatos (acessibilidade, mobilidade, sala individual, lactante, tempo adicional e justificativa) antes de incorporar.
- **Divergência com a origem:** se uma solicitação já importada tiver sua decisão alterada ou indeferida posteriormente na origem, o sistema exibe um alerta em vermelho (*Divergente da origem*) sem sobrescrever silenciosamente — revise o caso e, se aplicável, revogue na aba **Cadastros Operacionais**.

---

## 4. Aba 2 — Cadastros Operacionais (registros manuais, edição e revogação)

A aba **Cadastros Operacionais** lista todos os atendimentos efetivamente incorporados à aplicação (seja por importação das inscrições/recursos, seja por inclusão manual excepcional), permitindo filtrar por busca e situação (`Ativo` ou `Revogado`).

### Tipos de necessidades operacionais disponíveis no sistema

Somente os recursos abaixo existem no cadastro operacional do AREMAN:

| Recurso operacional | Efeito na escolha da sala e na prova |
|---|---|
| **Acessibilidade física** | Exige sala cadastrada com a característica **Acessível (mobilidade reduzida)**. |
| **Mobilidade reduzida** | Exige sala cadastrada com a característica **Acessível (mobilidade reduzida)**. |
| **Sala individual** | Exige sala com **Permite atendimento especial** e garante **proteção bidirecional**: o candidato fica sozinho na sala (nenhum outro candidato, regular ou especial, compartilha essa sala). |
| **Atendimento à Lactante** | Exige sala cadastrada com **Permite atendimento especial**. |
| **Tempo adicional (minutos)** | Valor inteiro de **`0` a `180` minutos**. Soma-se ao término regular da prova para calcular o **horário individual de término** e estende a janela de ocupação da sala para fins de verificação de conflitos. |
| **Outras necessidades (descrição operacional)** | Campo curto de apoio operacional (ex.: *mesa adaptada*, *prova ampliada*, *fiscal ledor*). Nunca preencher com CID ou diagnóstico médico. |

### Registro manual excepcional

Utilizado para decisões judiciais ou autorizações administrativas diretas que não passaram pelo formulário da inscrição:

1. Na aba **Cadastros Operacionais**, clique em **Novo Atendimento**.
2. Pesquise e selecione a inscrição elegível (por nome ou protocolo).
3. Marque as necessidades operacionais autorizadas e informe eventual **Tempo adicional (min)**.
4. Preencha a **Justificativa administrativa obrigatória** (sem dados clínicos).
5. Salve o registro.

### Edição e Revogação

- **Editar:** permite ajustar necessidades operacionais ou tempo adicional de um registro ativo (exige justificativa).
- **Revogar:** encerra o atendimento operacional sem apagar o histórico (muda a situação para `Revogado`, registrando responsável, data/hora e justificativa).

---

## 5. Como o atendimento especializado afeta a distribuição, horários e relatórios

### Cálculo do horário individual de término

<div class="areman-formula" role="region" aria-label="Fórmula do horário individual de término">
  <span class="areman-formula__chip areman-formula__chip--result">Término Individual</span>
  <span class="areman-formula__op">=</span>
  <span class="areman-formula__chip">Término Regular da Prova</span>
  <span class="areman-formula__op">+</span>
  <span class="areman-formula__chip">Tempo Adicional Autorizado (0–180 min)</span>
</div>

- **Exemplo:** prova com término regular às `12:00` e candidato com `+60 min` de tempo adicional → término individual às **`13:00`**.
- **Impacto na sala:** para fins de conflito com uma prova no turno da tarde na mesma sala, o sistema usa o **maior tempo adicional** entre todos os candidatos alocados naquela sala, somado ao **intervalo de preparo**.

### Sala dedicada para atendimento especial (múltiplos programas)

Se a comissão quiser concentrar candidatos com tempo adicional ou mobilidade reduzida (exceto casos de *Sala individual*) em uma única sala para facilitar a logística dos fiscais:

1. Cadastre no catálogo uma sala com **Acessível** e **Permite atendimento especial**;
2. Na **Etapa 3**, marque **Dedicar a Atendimento Especial** nessa sala e **não restrinja programas** nela;
3. Assim, candidatos com atendimento especial de diferentes programas poderão ser reunidos nessa sala dedicada sem afetar o encerramento das salas regulares.

### Alterações após a distribuição ou após a publicação

- **Em `Rascunho`:** basta incorporar/editar no modal antes de simular.
- **Após distribuído (`Distribuído`):** utilize o fluxo **Atendimento especial pós-alocação** na **Etapa 4** (que verifica compatibilidade com a sala atual e oferece a opção **Transferir automaticamente se incompatível**), ou gere nova simulação/redistribuição.
- **Após publicado (`Publicado` ou `Retificado`):** alterar o atendimento especial na Etapa 4 **não altera automaticamente o Cartão de Confirmação já publicado** — para refletir novo horário individual ou troca de sala ao candidato, é obrigatório emitir uma **Retificação Oficial** na **Etapa 5**.

### Como aparece nas consultas e relatórios

- **Cartão de Confirmação de Prova:** exibe o **término aplicável** (já com tempo adicional) e notas operacionais estritamente necessárias, sem expor CID ou diagnóstico;
- **Planilha Geral (Excel):** informa **Tempo Adicional (min)** e **Término Individual**, preservando a privacidade;
- **Lista de Porta (PDF):** **nunca** expõe indicação de atendimento especial;
- **Conferência da Simulação e Etapa 4:** exibe o resumo operacional, tempo adicional, horário individual e eventuais incompatibilidades de sala.

## Próximo passo

Com os atendimentos incorporados, siga para a [Etapa 4 — Simulação e Distribuição](etapa-4-simulacao-e-distribuicao.md).

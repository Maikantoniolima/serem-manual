# Etapa 4 — Simulação e Distribuição

A **Etapa 4** é a **Central de Distribuição e Conferência**. Nela você simula a distribuição antes de gravar qualquer dado, confere sala por sala e candidato por candidato, confirma a efetivação operacional e executa ajustes pontuais (encaixes, transferências, desalocações e atendimento especial pós-alocação).

!!! important "Etapa 4 ainda é interna"
    Confirmar a distribuição na Etapa 4 grava as alocações operacionais e muda a aplicação para `Distribuído`, mas **não divulga os locais aos candidatos**. Quando já existe uma versão oficial publicada, alterações na Etapa 4 também **não modificam os cartões já publicados** até que uma **Publicação Complementar** ou **Retificação Oficial** seja realizada na Etapa 5.

---

## Fluxo da Distribuição e Interface Demonstrativa {#demonstracao-etapa4}

<div class="areman-flow" role="region" aria-label="Fluxo de distribuição da Etapa 4">
  <div class="areman-flow__head">
    <p class="areman-flow__title"><span class="areman-flow__title-badge">Fluxo de Distribuição</span>Simulação segura antes de gravar alocações</p>
  </div>
  <div class="areman-flow__vertical">
    <div class="areman-flow__track">
      <div class="areman-flow__node"><div class="areman-flow__node-top"><span class="areman-flow__num">1</span><span class="areman-flow__tag">Modo</span></div><p class="areman-flow__node-title">Selecionar Modo</p><p class="areman-flow__node-desc">Inicial, Complementar (preserva alocados) ou Redistribuição (com justificativa).</p></div>
      <div class="areman-flow__node"><div class="areman-flow__node-top"><span class="areman-flow__num">2</span><span class="areman-flow__tag">Somente leitura</span></div><p class="areman-flow__node-title">Simular Distribuição</p><p class="areman-flow__node-desc">Calcula proposta determinística em memória (válida por 30 minutos).</p></div>
      <div class="areman-flow__node areman-flow__node--warn"><div class="areman-flow__node-top"><span class="areman-flow__num">3</span><span class="areman-flow__tag">2 abas</span></div><p class="areman-flow__node-title">Conferir Resultados e Pendências</p><p class="areman-flow__node-desc">Inspecione Resumo por Sala, Candidatos, atendimentos especiais e pendências.</p></div>
    </div>
    <div class="areman-flow__connector">Ponto de decisão após conferência</div>
    <div class="areman-flow__branches">
      <a class="areman-flow__node areman-flow__node--warn" href="../etapa-3-regras-de-distribuicao/">
        <div class="areman-flow__node-top"><span class="areman-flow__num">4A</span><span class="areman-flow__tag">Há ajustes</span></div>
        <p class="areman-flow__node-title">Corrigir Salas, Regras ou Atendimento</p>
        <p class="areman-flow__node-desc">Volte às Etapas 2/3 ou incorpore atendimentos deferidos e execute nova simulação.</p>
        <span class="areman-flow__node-link">Revisar Etapa 3 →</span>
      </a>
      <a class="areman-flow__node areman-flow__node--ok" href="../etapa-5-revisao-e-publicacao/">
        <div class="areman-flow__node-top"><span class="areman-flow__num">4B</span><span class="areman-flow__tag">Aprovado</span></div>
        <p class="areman-flow__node-title">Confirmar e Executar → Etapa 5</p>
        <p class="areman-flow__node-desc">Grava alocações (status Distribuído), libera conferência/ajustes e segue para Validação e Publicação.</p>
        <span class="areman-flow__node-link">Seguir para Etapa 5 →</span>
      </a>
    </div>
  </div>
</div>

<div class="areman-tela" data-guia="ens-etapa4" data-guia-titulo="Interface demonstrativa — Etapa 4: Simulação, Conferência em 2 Abas e Central de Distribuição">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-ensalamento-demo.html#etapa4" data-src="../../../../telas/administrador/admin-ensalamento-demo.html#etapa4" title="Etapa 4 — Simulação e Distribuição (Demonstração Interativa)" style="height: 880px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Simule nos 3 modos, confira o modal de 2 abas, confirme a execução e teste homologações tardias, encaixes e transferências.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

!!! tip "Orientação visual: Próxima ação recomendada"
    Acima dos botões de ação da Etapa 4, o sistema exibe o aviso **Próxima ação recomendada** e aplica um **destaque suave em turquesa/ciano na borda** de apenas um botão por vez conforme o estado real da aplicação: **Simular Distribuição** (quando pronta para simular ou com novos elegíveis para complementar), **Confirmar e Executar** (quando há simulação válida e pronta) ou **Revisão e Publicação** (quando distribuída sem pendências impeditivas). Durante operações em andamento, em caso de pendências impeditivas ou sem permissão RBAC, o destaque é removido; o sistema nunca sugere redistribuição integral automaticamente e respeita `prefers-reduced-motion`.

## 1. Modos de Distribuição

No seletor **Modo de Distribuição**, escolha a operação adequada ao momento do certame:

| Modo | Pré-condição | O que faz | Quando utilizar |
|---|---|---|---|
| **Distribuição Inicial** | Nenhuma alocação vigente (`0 alocados`). | Executa a primeira distribuição completa de todos os candidatos elegíveis conforme as regras da Etapa 3. | Primeira distribuição da aplicação recém-configurada. |
| **Distribuição Complementar** | Aplicação já distribuída ou publicada com novos elegíveis pendentes. | Aloca **apenas os candidatos elegíveis ainda não alocados**, **preservando integralmente** a sala e a ordem de todos os candidatos já alocados anteriormente. | Homologações tardias, deferimento de recursos de inscrição ou pagamentos compensados após a distribuição inicial. |
| **Redistribuição Operacional** | Exige permissão específica de redistribuição e **justificativa obrigatória**. | Recalcula toda a distribuição operacional do zero preservando o histórico de lotes anteriores. | Necessidade excepcional de reorganizar integralmente a distribuição (por exemplo, troca de local ou mudança estrutural antes de publicar, ou antes de uma retificação geral). |

---

## 2. Simulação (somente leitura)

Antes de gravar qualquer alocação, é obrigatório simular:

1. Confira o painel **Atendimento Especial no Universo da Aplicação** no topo da Etapa 4. Se houver atendimentos deferidos não incorporados, clique em **Gerenciar Atendimento Especial** (veja [Atendimento Especializado](atendimento-especializado.md)).
2. Selecione o **Modo de Distribuição** desejado.
3. Clique em **Simular Distribuição**.
4. A simulação é processada em fila em segundo plano, com barra de progresso em tempo real e opção **Cancelar na fila** enquanto estiver aguardando início.
5. Ao concluir, surge o painel tracejado **Proposta Simulada (Não Persistida)** com os indicadores:
   - **Propostas a Alocar:** candidatos que receberiam vaga se a simulação for executada;
   - **Preservados:** candidatos cuja alocação vigente será mantida intacta (no modo *Complementar*);
   - **Pendências Simuladas:** candidatos elegíveis que não puderam ser alocados com as regras/salas atuais;
   - **Vagas Auto. Restantes:** vagas automáticas que permaneceriam livres após a distribuição.
   - **Selo de viabilidade:** `Viável Integralmente`, `Distribuição Parcial (com pendências)` ou `Simulação Inválida`.

### Validade e invalidação da simulação

- Uma simulação permanece válida por **30 minutos** e apenas enquanto o estado da aplicação (alocações, salas, regras, atendimentos especiais e elegíveis) não for alterado;
- Se qualquer alteração ocorrer após a simulação — ou se o prazo expirar — o sistema exibe o alerta **Simulação desatualizada** com o botão **Gerar Nova Simulação**, impedindo gravar dados baseados em cenário antigo;
- Nenhuma alocação é gravada pela simulação: se você fechar a página sem clicar em **Confirmar e Executar**, o estado da aplicação permanece inalterado.

---

## 3. Conferência da Simulação (Modal em 2 Abas)

No painel **Proposta Simulada (Não Persistida)**, clique em **Conferir Simulação (Salas e Candidatos)** (ou em **Buscar candidatos propostos** / **Ver pendências simuladas**).

O modal de conferência oferece duas abas completas antes de confirmar:

### Aba 1 — Resumo por Sala

Exibe uma visão panorâmica de todas as salas com filtros por local e busca:

- **Local**, **Bloco**, **Andar** e **Sala**;
- **Capacidade Física** e **Capacidade Operacional**;
- **Propostos** (novas alocações simuladas nesta sala) e **Preservados** (alocações anteriores mantidas);
- **Vagas Disponíveis** e **Percentual de Ocupação**;
- **Composição por Programa:** quantidade exata de candidatos de cada especialidade prevista para a sala;
- **Atendimento Especial:** quantidade de candidatos com necessidades especiais na sala;
- **Término Máximo:** horário previsto de encerramento da sala considerando o maior tempo adicional.

> **Atalho prático:** clique sobre qualquer sala na aba **Resumo por Sala** para abrir diretamente a aba **Candidatos** já filtrada para aquela sala.

### Aba 2 — Candidatos

Permite conferir candidato por candidato com pesquisa (por nome ou protocolo), filtros (**Programa**, **Local**, **Sala** e **Atendimento Especial**) e paginação:

- **Nome de exibição** (respeitando o nome social) e **Protocolo**;
- **Programa**;
- **Local**, **Sala** e **Ordem na sala**;
- **Atendimento especial**, **Tempo adicional** e **Horário individual de término**.

---

## 4. Efetivação: Confirmar e Executar

Quando a simulação estiver conferida e válida:

1. Clique em **Confirmar e Executar** (botão habilitado somente com simulação válida, atualizada e sem atendimentos deferidos não incorporados).
2. No modal de confirmação:
   - Confira o resumo de propostas, preservados e eventuais pendências;
   - Se a simulação for **parcial** (existirem pendências simuladas), confirme expressamente que está ciente da execução parcial;
   - Em caso de **Redistribuição Operacional**, preencha a **justificativa administrativa obrigatória**.
3. Confirme a execução. O sistema revalida integralmente elegibilidade, compatibilidade, capacidades e conflitos antes de gravar. Para grandes volumes, o processamento ocorre em fila com barra de andamento e atualização automática ao concluir.
4. Ao terminar, a situação da aplicação passa para `Distribuído` (se estava em `Rascunho`) e o lote executado fica registrado na aba **Histórico**.

---

## 5. As 5 Abas da Central de Distribuição e Conferência

Abaixo dos controles de simulação, cinco abas exibem os dados **efetivamente persistidos** na aplicação:

| Aba | Conteúdo e ações disponíveis |
|---|---|
| **Visão Geral** | Indicadores consolidados de elegíveis, alocados vigentes, elegíveis não alocados, perdas de elegibilidade, ocupação operacional e atalhos para pendências. |
| **Salas** | Lista todas as salas vinculadas à aplicação com capacidade física/operacional, vagas reservadas, alocados vigentes, vagas livres, tempo adicional máximo da sala e composição por programa. |
| **Candidatos** | Busca e filtros por nome, protocolo, programa, sala e situação; exibe ordem na sala, atendimento especial, horário individual e ações individuais (**Auto**, **Manual**, **Transferir**, **Desalocar** e ajuste de atendimento especial pós-alocação). |
| **Pendências** | Reúne em duas listas claras: (1) candidatos alocados que **perderam elegibilidade** (com botão **Liberar Vaga**) e (2) candidatos **elegíveis ainda não alocados** (com botões **Encaixe Auto** e **Encaixe Manual**). |
| **Histórico** | Registra todos os lotes de distribuição e eventos operacionais executados (modo, data/hora, responsável, quantidades alocadas/preservadas/encerradas e justificativas). |

---

## 6. Operações individuais controladas

A partir das abas **Candidatos** e **Pendências**, usuários com permissão de distribuição podem realizar ajustes pontuais com validação completa de compatibilidade e auditoria:

### Encaixe Automático (`Auto` / `Encaixe Auto`)

- Localiza automaticamente a primeira sala compatível (respeitando agrupamento, restrições da sala, atendimento especial e capacidade automática) para alocar um candidato elegível ainda sem sala;
- Não consome vagas de reserva operacional automaticamente.

### Encaixe Manual (`Manual` / `Encaixe Manual`)

1. Abre o modal **Encaixe Manual em Sala** para o candidato selecionado.
2. Escolha a sala de destino (o sistema valida compatibilidade com atendimento especial e capacidade).
3. Caso a sala esteja sem vagas automáticas livres, mas possua **Reserva Operacional**, você pode marcar a opção de **uso autorizado da reserva operacional** (mediante justificativa registrada).
4. Informe a **justificativa administrativa** e confirme.

### Transferência entre Salas (`Transferir`)

1. Abre o modal **Transferir Candidato entre Salas** mostrando a sala atual e as salas de destino disponíveis.
2. Valida capacidade (com opção de uso autorizado de reserva), compatibilidade de atendimento especial e conflitos de horário.
3. Exige **justificativa obrigatória** e registra a movimentação no histórico preservando o vínculo anterior para auditoria.

### Desalocação / Liberação de Vaga (`Desalocar` / `Liberar Vaga`)

- Retira a alocação operacional vigente de um candidato (por exemplo, quando ele perdeu elegibilidade após cancelamento/indeferimento ou precisa ser realocado), devolvendo a vaga para a sala;
- Exige **justificativa obrigatória**;
- Se a aplicação já possuir versão oficial publicada, exige **confirmação explícita adicional** lembrando que a liberação de vaga não substitui a retificação oficial na Etapa 5.

### Alteração de Atendimento Especial Pós-Alocação (Individual e em Lote)

- Ao clicar no ícone de atendimento especial na coluna **Ações** da aba **Candidatos** (ou em **Gerenciar Atendimento Especial → Cadastros Operacionais**), abre-se o formulário unificado de Atendimento Especializado (individual ou em lote);
- Permite registrar autorizações externas, decisões administrativas ou judiciais com **origem**, **data**, **referência**, necessidades operacionais e **tempo adicional (0 a 180 min)** com prévia instantânea do horário individual de término;
- Para candidatos já alocados, disponibiliza quatro opções mutuamente exclusivas de sala: **Manter na sala atual (padrão)**, **Transferir para sala dedicada ao atendimento especializado** (mesmo se a origem for compatível), **Selecionar outra sala compatível** ou **Transferir automaticamente se incompatível**;
- Em aplicações já publicadas, registra a alteração operacional sem alterar a versão oficial nem ativar cartões automaticamente, permitindo acumular múltiplos ajustes para uma única **Retificação Oficial consolidada** na Etapa 5.

### Perda e recuperação de elegibilidade

- **Perda de elegibilidade:** se uma inscrição alocada deixar de ser elegível (por exemplo, indeferimento, cancelamento ou estorno de pagamento), ela aparece imediatamente na aba **Pendências** e bloqueia a publicação oficial até que a vaga seja liberada (via **Liberar Vaga**) ou a situação da inscrição seja regularizada.
- **Recuperação de elegibilidade:** se a inscrição voltar a ficar regular (ex.: provimento de recurso ou compensação financeira), ela volta automaticamente a figurar como elegível — se ainda estava alocada, regulariza-se; se a vaga já havia sido liberada, aparece em **Elegíveis não alocados** pronta para **Encaixe Auto**, **Encaixe Manual** ou **Distribuição Complementar**.

## Próximo passo

Conferida a distribuição operacional, avance para a [Etapa 5 — Revisão e Publicação](etapa-5-revisao-e-publicacao.md).

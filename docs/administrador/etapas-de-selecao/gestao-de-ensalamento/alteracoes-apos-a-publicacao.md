# Alterações após a publicação

Depois que a **Versão Oficial `v1`** foi publicada na Etapa 5, o ensalamento entra em regime de **governança versionada**. Uma versão oficial publicada **nunca é editada diretamente nem apagada** — toda inclusão, correção ou medida cautelar gera um novo registro imutável no histórico oficial.

---

## Fluxos Pós-Publicação e Interface Demonstrativa {#demonstracao-pos-publicacao}

<div class="areman-flow" role="region" aria-label="Fluxo de homologações tardias">
  <div class="areman-flow__head">
    <p class="areman-flow__title"><span class="areman-flow__title-badge">Homologações Tardias</span>Inclusão de novos elegíveis sem mover convocados existentes</p>
  </div>
  <div class="areman-flow__track">
    <div class="areman-flow__node"><div class="areman-flow__node-top"><span class="areman-flow__num">1</span><span class="areman-flow__tag">Novo elegível</span></div><p class="areman-flow__node-title">Novo Candidato Elegível</p><p class="areman-flow__node-desc">Recurso deferido ou pagamento compensado após a distribuição/publicação.</p></div>
    <a class="areman-flow__node" href="../etapa-4-simulacao-e-distribuicao/"><div class="areman-flow__node-top"><span class="areman-flow__num">2</span><span class="areman-flow__tag">Etapa 4</span></div><p class="areman-flow__node-title">Distribuição Complementar</p><p class="areman-flow__node-desc">Encaixa apenas os novos elegíveis preservando todas as salas anteriores.</p><span class="areman-flow__node-link">Ir para Etapa 4 →</span></a>
    <div class="areman-flow__node areman-flow__node--warn"><div class="areman-flow__node-top"><span class="areman-flow__num">3</span><span class="areman-flow__tag">Conferência</span></div><p class="areman-flow__node-title">Conferência e Validação</p><p class="areman-flow__node-desc">Confirme o encaixe na Etapa 4 e execute Validação Pré-Publicação na Etapa 5.</p></div>
    <div class="areman-flow__node areman-flow__node--ok"><div class="areman-flow__node-top"><span class="areman-flow__num">4</span><span class="areman-flow__tag">Versão oficial</span></div><p class="areman-flow__node-title">Publicação Complementar</p><p class="areman-flow__node-desc">Quando houver versão oficial, emite nova versão incluindo apenas os novos convocados.</p></div>
  </div>
</div>

<div class="areman-flow" role="region" aria-label="Fluxo de alterações posteriores após a publicação">
  <div class="areman-flow__head">
    <p class="areman-flow__title"><span class="areman-flow__title-badge">Alterações Posteriores</span>Governança de retificações e atualização de documentos</p>
  </div>
  <div class="areman-flow__track">
    <div class="areman-flow__node"><div class="areman-flow__node-top"><span class="areman-flow__num">1</span><span class="areman-flow__tag">Etapa 4</span></div><p class="areman-flow__node-title">Alteração Autorizada</p><p class="areman-flow__node-desc">Transferência, desalocação, atendimento especial posterior ou ajuste de horários.</p></div>
    <div class="areman-flow__node areman-flow__node--warn"><div class="areman-flow__node-top"><span class="areman-flow__num">2</span><span class="areman-flow__tag">Revisão</span></div><p class="areman-flow__node-title">Conferência e Validação</p><p class="areman-flow__node-desc">Revise divergências (Distribuição × Publicação) e execute nova validação.</p></div>
    <div class="areman-flow__node areman-flow__node--decision"><div class="areman-flow__node-top"><span class="areman-flow__num">3</span><span class="areman-flow__tag">Etapa 5</span></div><p class="areman-flow__node-title">Retificação ou Complementar</p><p class="areman-flow__node-desc">Use Complementar só para inclusões puras; use Retificação Oficial para qualquer alteração em convocados.</p></div>
    <a class="areman-flow__node areman-flow__node--ok" href="../relatorios-e-exportacoes/"><div class="areman-flow__node-top"><span class="areman-flow__num">4</span><span class="areman-flow__tag">Nova versão</span></div><p class="areman-flow__node-title">Nova Versão e Documentos</p><p class="areman-flow__node-desc">Nova versão vigente substitui a anterior; reemita Listas de Presença/Porta e oriente os candidatos a baixar o cartão atualizado.</p><span class="areman-flow__node-link">Abrir Relatórios →</span></a>
  </div>
</div>

<div class="areman-tela" data-guia="ens-pos-publicacao" data-guia-titulo="Interface demonstrativa — Alterações Pós-Publicação (Complementar, Retificação, Suspensão e Cancelamento)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-ensalamento-demo.html#pos-publicacao" data-src="../../../../telas/administrador/admin-ensalamento-demo.html#pos-publicacao" title="Alterações Pós-Publicação — Demonstração Interativa" style="height: 780px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Simule Publicação Complementar, Retificação Oficial (v1 → v2), Suspensão, Restabelecimento e Cancelamento Oficial.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## 1. Qual operação escolher?

| Situação ocorrida após a publicação | Operação correta | Efeito na versão e nos cartões |
|---|---|---|
| Novos candidatos elegíveis (ex.: recurso ou homologação tardia) foram alocados na Etapa 4, **sem alterar nenhum convocado anterior** | **Publicação Complementar** | Gera `v2` (`Publicado`), acrescentando os novos convocados e mantendo intactos os anteriores. |
| Houve **qualquer mudança em convocado anterior** (transferência de sala, remoção/desalocação, mudança de atendimento especial/tempo adicional, alteração de horário ou orientações) | **Retificar Publicação Oficial** | Gera nova versão (`Retificado`), atualiza cartões dos afetados e marca a versão anterior como substituída na autenticidade. |
| Necessidade de pausar temporariamente a divulgação para averiguação ou ajuste urgente | **Suspender Aplicação** | Muda status para `Suspenso`, **bloqueia imediatamente** os cartões e listas presenciais, mantendo salas e vagas reservadas. |
| Problema da suspensão foi resolvido e a versão vigente precisa voltar a valer | **Restabelecer Aplicação** | Revalida integralmente integridade, elegibilidade, salas, atendimento especial e conflitos; se tudo ok, retoma status publicado. |
| A prova/aplicação foi cancelada definitivamente | **Cancelar Oficialmente** | Estado terminal **irreversível** (`Cancelado`); bloqueia cartões definitivamente, libera salas/candidatos para outras aplicações e preserva o histórico. |

---

## 2. Publicação Complementar

Utilize quando **apenas novos candidatos** entraram na distribuição operacional (via **Distribuição Complementar** ou **Encaixe Auto/Manual** na Etapa 4).

### Passo a passo

1. Na **Etapa 4**, aloque os novos elegíveis (com **Distribuição Complementar** ou **Encaixe**), preservando todos os convocados anteriores.
2. Na **Etapa 5**, clique em **Executar Validação Pré-Publicação** e aguarde a aprovação.
3. Clique em **Publicação Complementar**.
4. O modal exibe o **Comparativo com a Versão Oficial Vigente** (`v1 → v2`), mostrando **Adicionados**, **Removidos**, **Transferidos** e **Atend. Especial**, além de alterações em local/sala, horários ou orientações.
5. **Proteção automática:** se o comparativo detectar **qualquer alteração em convocados anteriores** (removidos, transferidos, alteração de tempo adicional, horários ou orientações), a Publicação Complementar é **bloqueada automaticamente** e o modal oferece o botão **Ir para Retificação Oficial**.
6. Defina se deseja liberar/manter a disponibilização dos cartões, informe a justificativa, marque a confirmação explícita e clique em **Confirmar e Solicitar**.

---

## 3. Retificar Publicação Oficial

Obrigatória sempre que houver modificação que impacte candidatos já convocados anteriormente (transferência de sala, liberação de vaga de candidato inelegível, ajuste de atendimento especial pós-alocação, alteração de horário ou orientações).

### Passo a passo

1. Realize os ajustes operacionais necessários na **Etapa 4** (por exemplo, transferências, liberações de vaga ou registro individual/em lote de atendimentos especializados externos — você pode cadastrar vários atendimentos antes de retificar uma única vez).
2. Na **Etapa 5**, clique em **Executar Validação Pré-Publicação**.
3. Clique em **Retificar Publicação Oficial**.
4. No modal, analise o **Comparativo com a Versão Oficial Vigente** (clicando nos cartões **Adicionados**, **Removidos**, **Transferidos** e **Atend. Especial** para conferir a lista paginada de cada grupo).
5. Informe a **Justificativa Administrativa obrigatória** (mínimo de **10 caracteres**), marque a confirmação explícita e clique em **Confirmar e Solicitar**.

### Consequências da retificação

- Gera uma nova versão oficial sequencial (ex.: `v2`), altera o status para `Retificado` (ou mantém `Suspenso` caso a retificação tenha sido feita durante uma suspensão) e registra a versão anterior como **Substituída (Histórica)**;
- Se os cartões estiverem liberados, os candidatos passam automaticamente a baixar o PDF da nova versão em **Minhas Inscrições**;
- Na verificação pública de autenticidade, o código de um cartão antigo informa que o documento foi substituído por versão mais recente.

!!! note "Retificação durante Suspensão"
    Se você precisar corrigir um erro enquanto a aplicação está `Suspenso`, é possível executar a **Retificação Oficial** ainda suspensa: a nova versão oficial é gravada, mas a aplicação **permanece `Suspenso` com os cartões bloqueados** até você executar o **Restabelecimento** autorizado.

---

## 4. Suspender Aplicação (medida cautelar)

Utilize quando for necessário interromper imediatamente o acesso aos cartões e listas presenciais enquanto a comissão analisa ou corrige uma inconsistência.

1. Na **Etapa 5**, clique em **Suspender Aplicação**.
2. Confira as consequências no modal:
   - Downloads de **Cartões de Confirmação** são **bloqueados imediatamente**;
   - A consulta pública de autenticidade passa a indicar **Aplicação Suspensa**;
   - O histórico oficial e as versões anteriores são integralmente preservados;
   - Os compromissos das salas e candidatos **permanecem reservados** (impedindo que outra aplicação ocupe aquelas salas) até o restabelecimento ou cancelamento.
3. Informe a **Justificativa Administrativa Obrigatória** (mínimo de 10 caracteres), confirme e clique em **Confirmar Suspensão**.

---

## 5. Restabelecer Aplicação

Disponível quando a aplicação está em `Suspenso` (exige permissão específica de restabelecimento).

1. Na **Etapa 5**, clique em **Restabelecer Aplicação**.
2. Informe a **Justificativa Administrativa Obrigatória** (mínimo de 10 caracteres), confirme e clique em **Confirmar Restabelecimento**.
3. O sistema executa automaticamente uma **revalidação integral** da versão oficial vigente (integridade, elegibilidade de todos os convocados, compatibilidade de salas, atendimento especial e ausência de conflitos):
   - Se não houver incompatibilidades, a aplicação volta à situação publicada vigente;
   - **Se houver qualquer divergência impeditiva**, o restabelecimento é recusado com orientação clara para realizar primeiro uma **Retificação Oficial**;
   - Por segurança, após o restabelecimento, confira o painel **Cartão de Confirmação de Prova** para confirmar ou reativar a disponibilização dos cartões.

---

## 6. Cancelar Oficialmente (ação irreversível)

Disponível para aplicações já publicadas (exige permissão específica de cancelamento).

!!! danger "Atenção: operação definitiva e irreversível"
    - Os **Cartões de Confirmação** são bloqueados definitivamente;
    - As alocações operacionais vigentes são encerradas e todas as **salas e candidatos são liberados** para outras aplicações de prova;
    - Todo o histórico de versões e eventos permanece preservado para auditoria e consulta de autenticidade;
    - **Inscrições, pagamentos, homologações e o processo seletivo NÃO são cancelados** — apenas esta aplicação de ensalamento;
    - Uma aplicação cancelada **não pode ser reativada**; se a prova for remarcada, crie uma nova aplicação de ensalamento.

1. Na **Etapa 5**, clique em **Cancelar Oficialmente**.
2. Leia atentamente as consequências no modal, registre a **Justificativa Administrativa Obrigatória** (mínimo de 10 caracteres), marque a confirmação definitiva e clique em **Confirmar Cancelamento Definitivo**.

## Próximo passo

Entenda detalhadamente todas as regras de elegibilidade, status e bloqueios em [Situações, pendências e bloqueios](situacoes-pendencias-e-bloqueios.md).

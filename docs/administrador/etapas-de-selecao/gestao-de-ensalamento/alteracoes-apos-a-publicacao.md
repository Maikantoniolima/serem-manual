# Alterações após a publicação

Depois que a **Versão Oficial `v1`** foi publicada na Etapa 5, o ensalamento entra em regime de **governança versionada**. Uma versão oficial publicada **nunca é editada diretamente nem apagada** — toda inclusão, correção ou medida cautelar gera um novo registro imutável no histórico oficial.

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

1. Realize os ajustes operacionais necessários na **Etapa 4** (ou atualize os dados aplicáveis).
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

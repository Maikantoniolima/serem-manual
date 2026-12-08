# Apuração de Resultados

## Visão geral

O módulo **Apuração de Resultados** (`/admin/apuracoes`) consolida as notas da **Prova Teórica**, da **Avaliação Curricular** e das **Bonificações deferidas**, aplica pesos, normalização, teto, políticas de ausência curricular e critérios de desempate, gera a classificação por edital/programa, detecta automaticamente alterações posteriores nos dados de origem e controla a conferência, o fechamento (preliminar ou definitivo), a reabertura e a exportação oficial.

## Como acessar

No menu lateral esquerdo, expanda **Etapas de Seleção → Apuração de Resultados** (requer `apuracoes.view`; criação/edição/processamento/fechamento/reabertura/histórico possuem permissões granulares `apuracoes.*`).

## Conhecendo a interface (4 abas)

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-apuracoes.html" data-src="../../../telas/administrador/admin-apuracoes.html" title="Módulo Apuração de Resultados" style="height: 880px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

1. **Apurações:** lista todas as apurações configuradas, status atual, versão de trabalho vs versão oficial, alerta de desatualização e ações de processar, conferir, fechar, reabrir e exportar.
2. **Notas Calculadas:** grade detalhada por inscrição com notas de origem, ponderadas, bonificações, teto e botão de **Memória de Cálculo** (JSON detalhado com links diretos para Prova Teórica, Avaliação Curricular e Inscrição).
3. **Classificação:** ordenação consolidada por **Edital × Programa**, destacando empates pendentes e situação (`CONSOLIDADA`, `PENDENTE`, `ELIMINADA`).
4. **Histórico / Auditoria:** <span class="doc-tag doc-tag--cond">Condicional</span> (`apuracoes.history`) registra versões, conferências, fechamentos, reaberturas e recuperações de fila.

## 1. Assistente de configuração (4 etapas)

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-apuracao-nova.html" data-src="../../../telas/administrador/admin-apuracao-nova.html" title="Assistente de Nova Apuração (4 Etapas)" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>


Ao clicar em **Nova Apuração** (`/admin/apuracoes/nova`):

- **Etapa 1:** seleção do Processo Seletivo, Editais abrangidos e fontes da Avaliação Curricular.
- **Etapa 2:** definição de pesos, normalização, precisão/arredondamento, teto, política de ausência curricular e ordem dos critérios de desempate — inclui **Simulador** em tempo real e o botão **Aplicar modelo de cálculo** (preset oficial `Residência Médica — Edital 001/2027`).
- **Etapa 3:** **Diagnóstico de pré-validação** automático apontando pendências impeditivas, regras pendentes e períodos recursais abertos.
- **Etapa 4 — Revisão e Confirmação:** botões **Salvar Rascunho**, **Salvar Apuração** ou **Salvar e Processar Apuração**.

## 2. Fórmulas exatas, pesos, bonificações e teto

Todos os cálculos utilizam aritmética decimal exata (**BCMath com 8 casas decimais internas**). Notas ausentes (`NULL`) nunca são convertidas silenciosamente em zero sem regra explícita.

### Passo a passo do cálculo (exemplo numérico fictício)

Considere um candidato fictício com:
- **Prova Teórica:** `80,000` (escala `100`, peso `90%`);
- **Avaliação Curricular:** `8,50` (escala `10`, peso `10%`);
- **Normalização:** `Proporcional para 100` (`PROPORCIONAL_100`);
- **Bonificação deferida:** `10%` aplicada em `NOTA_FINAL` (`limitar_nota_maxima = true`, `politica_teto = LIMITAR_ESCALA`).

1. **Normalização para escala 100:**
   - Teórica normalizada: $(80 / 100) \times 100 = 80{,}0000$
   - Curricular normalizada: $(8{,}50 / 10) \times 100 = 85{,}0000$
2. **Ponderação pelos pesos (`90%` e `10%`):**
   - Teórica ponderada: $80{,}0000 \times 0{,}90 = 72{,}0000$
   - Curricular ponderada: $85{,}0000 \times 0{,}10 = 8{,}5000$
   - Nota sem bonificação: $72{,}0000 + 8{,}5000 = 80{,}5000$
3. **Bonificação deferida (`10%` na Nota Final):**
   - Só incide sobre valores positivos e solicitações com status **`DEFERIDA`** (bonificações acumuláveis somam-se; entre não acumuláveis aplica-se apenas a de maior percentual, com trava entre fases).
   - Valor da bonificação: $80{,}5000 \times 0{,}10 = 8{,}0500$
   - Nota final bruta: $80{,}5000 + 8{,}0500 = 88{,}5500$
4. **Política de teto (`politica_teto`):**
   - `LIMITAR_ESCALA` limita ao teto `100,0000` (ou `VALOR_FIXO` para teto manual; `SEM_LIMITE` não limita; `NAO_DEFINIDO` bloqueia fechamento definitivo). Como `88,5500 ≤ 100,0000`, não há redução pelo teto.
5. **Arredondamento e exibição:**
   - Conforme configurado (`POR_ETAPA`, `FINAL` ou `NENHUM`, modo `HALF_UP` ou `TRUNCATE`), persiste a precisão de classificação (`0` a `6` casas, padrão `2`) e exibe no padrão de apresentação (`0` a `4` casas, padrão `2`): **`88,55`**.

## 3. Política de ausência curricular e eliminação

- **`BLOQUEAR_PENDENCIA` (padrão):** marca a inscrição como `PENDENTE` com impedimento de fechamento caso falte avaliação curricular.
- **`ZERO_POR_AUSENCIA_APOS_PRAZO`:** somente após o encerramento da janela curricular, com zero documentos curriculares enviados e sem solicitação aberta, atribui `0,00` sem eliminar.
- **`ZERO_SE_CONCLUIDA`:** utiliza a nota consolidada quando a avaliação já foi concluída.
- **`ELIMINAR`:** elimina o candidato sem envio após o prazo.
- **Critério eliminatório descumprido:** se um critério curricular ativo com regra `DESCLASSIFICAR` estiver ausente ou invalidado, a inscrição é marcada como **`ELIMINADA`**.

## 4. Critérios de desempate

Aplicados em ordem configurável dentro de cada grupo `(Edital, Programa)`:

1. `IDADE_60_MAIS` (exige data de referência e data de nascimento; se ausente, sinaliza `empate_pendente`).
2. `MAIOR_NOTA_TEORICA`.
3. `MAIOR_NOTA_AREA_CONHECIMENTO` *(quando selecionada, como a Prova Teórica não armazena notas por área, sinaliza `empate_pendente` e regra normativa pendente)*.
4. `MAIOR_NOTA_CURRICULAR`.
5. `MAIOR_IDADE` (data de nascimento).
6. `SORTEIO_PUBLICO` (manual — mantém `empate_pendente` até registro do sorteio).

> O sistema **nunca** desempata automaticamente por ID interno ou número de protocolo. Empates não resolvidos recebem a mesma posição e bloqueiam o fechamento definitivo.

## 5. Processamento, assinatura de desatualização, fechamento e reabertura

- **Processamento e fila:** lotes acima de 500 inscrições podem rodar em fila assíncrona. Caso um processamento fique retido em `PROCESSANDO`, o botão **Recuperar processamento pendente** limpa o bloqueio com segurança (recusando a limpeza caso haja worker efetivamente executando no momento) e registra auditoria `APURACAO_PROCESSAMENTO_RECUPERADO`.
- **Detecção automática de `DESATUALIZADA`:** o sistema calcula uma assinatura SHA-256 sobre todas as tabelas de origem (inscrições, notas teóricas, avaliação curricular, bonificações, recursos, efeitos e regras). Se qualquer dado de origem mudar após o cálculo, a apuração muda automaticamente para **`DESATUALIZADA`** e exige novo processamento antes do fechamento.
- **Conferência:** antes de fechar, um usuário autorizado (`apuracoes.review`) registra a conferência técnica da versão de trabalho.
- **Fechamento (`apuracoes.close`):** exige versão conferida, não `DESATUALIZADA` e zero inconsistências impeditivas:
  - **Fechamento Preliminar (`FECHADA_PRELIMINAR`):** permitido mesmo com períodos recursais futuros ou regras pendentes.
  - **Fechamento Definitivo (`FECHADA_DEFINITIVA`):** exige zero inconsistências, zero regras pendentes, zero períodos recursais abertos impactantes e zero empates pendentes.
- **Reabertura (`apuracoes.reopen` — Ação crítica):** disponível apenas em apurações fechadas; exige justificativa mínima de **10 caracteres** (e referência do ato opcional), mudando o status para **`REABERTA`** enquanto preserva a versão oficial anterior no histórico.
- **Exportação (`apuracoes.export`):** `CSV` e `XLSX` até **15.000 registros** (XLSX com múltiplas abas até 60 abas e proteção contra injeção de fórmulas) e `PDF` até **500 registros**, com agrupamento, subtotais e escolha entre 28 colunas.
- **Publicação oficial ao público:** o fechamento da apuração **não** publica automaticamente o arquivo no Portal Público nem envia e-mail ao candidato — exporte o PDF oficial e publique-o em [Publicações Oficiais](../portal-e-comunicacao/publicacoes-oficiais.md).

## Veja também

- [Prova Teórica](prova-teorica.md) · [Avaliação Curricular](avaliacao-curricular.md) · [Recursos](recursos.md)
- [Publicações Oficiais](../portal-e-comunicacao/publicacoes-oficiais.md)
- [Solução de problemas: Avaliações, recursos e resultados](../solucao-de-problemas/avaliacoes-recursos-e-resultados.md)

# Procedimentos — Apuração de Resultados

## 1. Apuração marcada como `DESATUALIZADA` ou nota divergente da origem

### Situação
Após retificar uma nota da Prova Teórica, revisar uma Avaliação Curricular, deferir uma Bonificação ou julgar um Recurso, a classificação exibida na apuração não reflete a alteração — e o sistema exibe o alerta **`DESATUALIZADA`**.

### Causa técnica real
O módulo [Apuração de Resultados](../../etapas-de-selecao/apuracao-de-resultados.md) gera uma assinatura criptográfica **SHA-256** sobre todas as entradas (notas teóricas, notas curriculares, bonificações deferidas, status das inscrições e parâmetros do edital). Qualquer alteração posterior invalida o hash e marca a apuração como `DESATUALIZADA` para impedir publicação de lista inconsistente.

> **Proibição absoluta:** **nunca tente alterar notas ou classificações diretamente no banco de dados (SQL)**. Toda correção precisa ser feita no módulo de origem (Prova Teórica, Avaliação Curricular ou Inscrições) seguida de recálculo oficial na Apuração.

### Exemplo numérico fictício (fórmula real BCMath — pesos 90/10 + PRMGFC 10%)
- **Nota Teórica:** `78,500` (peso `90%` → `70,650`)
- **Nota Curricular:** `8,50` em escala `0..10` (normalizada × 10 = `85,000`; peso `10%` → `8,500`)
- **Subtotal ponderado:** `70,650 + 8,500 = 79,150`
- **Bonificação PRMGFC (`+10%` deferida):** `79,150 × 1,10 = 87,065` (limitada ao teto do edital, se configurado)

Se a bonificação não aparece na Nota Final, verifique na ficha da inscrição se ela está efetivamente **`Deferida`** (apenas vinculada ou pendente de documento **não** soma na nota).

### Como resolver
1. Identifique a origem da divergência (nota teórica, nota curricular, status da bonificação ou cota na inscrição).
2. Corrija o registro no módulo de origem com justificativa auditada.
3. Acesse **Etapas de Seleção → Apuração de Resultados**.
4. Se a apuração estiver aberta/preliminar, clique em **Recalcular / Processar**.
5. Se a apuração já estiver **fechada** (`PRELIMINAR` ou `FINAL`), execute primeiro a ação formal de **Reabertura** com justificativa obrigatória, depois reprocesse e feche novamente antes de publicar o novo PDF em [Publicações Oficiais](../../portal-e-comunicacao/publicacoes-oficiais.md).

### Demonstração interativa

<div class="areman-tela" data-guia="admin-apuracao-operacao" data-guia-titulo="Validação e Reabertura Formal de Apuração">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-apuracoes.html" data-src="../../../../telas/administrador/admin-apuracoes.html" title="Módulo Apuração de Resultados" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 2. Outras dúvidas comuns, recuperação de processamento e desempates
- **Candidato não aparece na classificação:** verifique se a inscrição está homologada/regular, se o candidato foi `APROVADO` na Prova Teórica e qual a política de ausência curricular configurada no assistente de apuração.
- **Processamento travado em `Em processamento`:** caso uma execução em segundo plano seja interrompida por falha do ambiente, abra o **Diagnóstico da Apuração** na linha do certame e clique em **Recuperar processamento pendente** (o sistema verifica se há job ativo antes de destravar e grava evento na Auditoria).
- **Critérios de desempate e vagas por cota:** o motor aplica automaticamente 4 critérios objetivos (`Idade igual ou superior a 60 anos` quando a **data oficial de referência** está preenchida, `Maior nota na Prova Teórica`, `Maior nota na Avaliação Curricular` e `Maior idade`). Os critérios **`Maior nota por área de conhecimento`** (a Prova Teórica atual armazena nota objetiva única, sem notas por área) e **`Sorteio público`** **não possuem resolução automática** no sistema — permanecem sinalizados como `Empate Pendente`, bloqueando o **Fechamento Definitivo** para que sejam deliberados e registrados em ata pela comissão. Além disso, a apuração ordena os candidatos por **Edital × Programa** (classificação olímpica `1º, 1º, 3º`), **sem realizar alocação automática de vagas ou remanejamento entre ampla concorrência e cotas**. Inspecione a memória de cálculo individual do item antes de responder a contestações.
- **Fechamento Definitivo bloqueado após conferir:** verifique no **Diagnóstico** se ainda restam regras marcadas como *provisórias*, *Teto não definido*, `IDADE_60_MAIS` sem data de referência, períodos recursais impactantes abertos ou empates pendentes. Caso o certame esteja em etapa preliminar, utilize **Fechamento Preliminar**.

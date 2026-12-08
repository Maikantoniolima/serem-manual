# Bonificações

## Visão geral

O módulo **Bonificações** (`/admin/bonificacoes`) mantém o catálogo geral de tipos de bonificação e pontuação adicional (como bonificações previstas em legislação ou edital, por exemplo PROVAB / Residência em Medicina de Família e Comunidade), definindo critérios de elegibilidade, forma de aplicação e exigências comprobatórias.

## Como acessar

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-bonificacoes.html" data-src="../../../telas/administrador/admin-bonificacoes.html" title="Módulo Bonificações" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>


No menu lateral esquerdo, expanda **Processos Seletivos → Bonificações** (requer permissão `bonificacoes.view`).

## Operações disponíveis

- **Consultar e filtrar:** visualize os tipos de bonificação ativos e inativos cadastrados.
- **Cadastrar / Editar bonificação (`bonificacoes.create` / `bonificacoes.update`):** defina nome, código, percentual padrão, **forma de aplicação** (`POR_FASE`, `PROVA_TEORICA`, `AVALIACAO_CURRICULAR` ou `NOTA_FINAL`), regras de acumulação (`permite_acumulacao`), respeito ao teto máximo (`limitar_nota_maxima`), declaração de elegibilidade e documentos comprobatórios exigidos.
- **Ativar / Inativar:** controla se o tipo de bonificação pode ser vinculado a novos processos.
- **Excluir (`bonificacoes.delete`):** bloqueada quando a bonificação já estiver em uso em processos ou solicitações de candidatos.

## Parametrização por processo e vínculo na inscrição

1. **No processo seletivo:** a vinculação de quais bonificações valem para o certame (e eventual percentual específico do processo) é feita na **Etapa 7 (`Documentos Exigidos → Bonificações`)** em [Gestão de Processos](gestao-de-processos.md).
2. **Na inscrição do candidato:** a análise de pedidos feitos pelo candidato e a **vinculação administrativa de bonificação** (concessão administrativa) ocorrem em [Inscrições → Aba 3: Documentos](inscricoes.md#fluxo-bonificacao-administrativa).

## Como a bonificação participa do cálculo das notas

A participação efetiva da bonificação na nota ocorre exclusivamente em [Apuração de Resultados](../etapas-de-selecao/apuracao-de-resultados.md), considerando somente solicitações com status **`DEFERIDA`**:

- Aplica-se sobre a nota ponderada positiva da etapa (`PROVA_TEORICA`, `AVALIACAO_CURRICULAR`), sobre todas as fases (`POR_FASE`) ou sobre a soma das etapas (`NOTA_FINAL`).
- Bonificações configuradas como acumuláveis somam-se entre si; dentre as não acumuláveis, aplica-se apenas a de maior percentual (com trava entre fases para evitar acúmulo indevido na nota final).
- O respeito ao teto da escala segue a política configurada na apuração e no registro da bonificação.

!!! note "Diferença entre vinculação, aprovação documental e aplicação na nota"
    Vincular uma bonificação administrativamente na inscrição (`AGUARDANDO_DOCUMENTACAO` / `AGUARDANDO_CONFERENCIA`) **não** soma pontos automaticamente. A bonificação só entra no cálculo da apuração quando estiver com status **`DEFERIDA`** (após conferência dos comprovantes exigidos ou concessão imediata autorizada).

## Veja também

- [Inscrições — Bonificação administrativa](inscricoes.md#fluxo-bonificacao-administrativa)
- [Apuração de Resultados — Fórmulas e bonificações](../etapas-de-selecao/apuracao-de-resultados.md)
- [Área do Candidato: Etapa 4 — Documentação e bonificações](../../candidato/inscricao/etapa-4-documentacao-e-bonificacoes.md)

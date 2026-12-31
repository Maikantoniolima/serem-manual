# Processos Seletivos

## Visão geral

A página **Processos seletivos** (`/processos`) lista todos os processos seletivos publicados no Portal Público com busca textual, **filtros combináveis** e paginação (12 processos por página), ordenados do ano mais recente para o mais antigo e por ordem alfabética.

## Como acessar

No menu principal do Portal Público, clique em **Processos seletivos** (ou no link **Ver todos os processos** na Página Inicial).

## Conhecendo a interface real

<div class="areman-tela" data-guia="portal-processos" data-guia-titulo="Consulta e Filtragem de Processos Seletivos">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../telas/portal/portal-processos.html" data-src="../../telas/portal/portal-processos.html" title="Listagem Pública de Processos Seletivos" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Filtros disponíveis

Todos os filtros podem ser combinados entre si (e suportam múltipla seleção quando aplicável):

| Filtro | O que faz |
|---|---|
| **Busca (`q`)** | Pesquisa pelo nome do processo seletivo. |
| **Ano (`ano`)** | Filtra por ano de referência (ex.: `2026`, `2025`). |
| **Situação (`situacao`)** | Filtra por estado público (`Inscrições abertas`, `Inscrições em breve`, `Em andamento`, `Inscrições encerradas`, `Finalizado`). |
| **Programa (`programa`)** | Filtra processos que ofertam determinado programa/residência médica. |
| **Instituição (`instituicao`)** | Filtra processos vinculados a determinada instituição participante. |

> **Regra de transparência:** nos seletores de **Programa** e **Instituição**, o sistema exibe exclusivamente programas e instituições vinculados a **editais já publicados**. Editais ainda em rascunho no painel administrativo nunca aparecem publicamente.

## Como localizar um processo específico

1. Se você busca uma especialidade específica (por exemplo, *Clínica Médica*) ou hospital específico, selecione-o nos filtros **Programa** ou **Instituição**.
2. Para ver somente oportunidades com prazo ativo hoje, filtre **Situação** por **Inscrições abertas**.
3. Clique sobre o card do processo desejado para abrir a página [Detalhes do Processo Seletivo](detalhes-do-processo.md).

## Veja também

- [Detalhes do Processo Seletivo](detalhes-do-processo.md)
- [Entenda os Status do Portal Público](status/entenda-os-status.md)
- [Solução de Problemas — Processos, Editais e Resultados](solucao-de-problemas/processos-editais-e-resultados.md)

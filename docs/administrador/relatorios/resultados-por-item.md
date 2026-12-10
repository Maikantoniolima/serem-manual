# Resultados e Classificação por Item

## Visão geral

O módulo **Resultados e Classificação** (`/admin/resultados-classificacao`) apresenta a **matriz detalhada de notas por item/critério curricular** de um edital, combinando a pontuação da Prova Teórica, a pontuação obtida em cada critério da Avaliação Curricular (colunas dinâmicas conforme o edital) e os totalizadores para conferência minuciosa da banca e da coordenação.

## Como acessar

No menu lateral esquerdo, expanda **Relatórios → Resultados e Classificação**.

## Conhecendo a interface

<div class="areman-tela" data-guia="admin-resultados-item" data-guia-titulo="Resultados e Classificação por Item (Presets e Colunas)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-resultados-item.html" data-src="../../../telas/administrador/admin-resultados-item.html" title="Resultados e Classificação por Item" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Como utilizar

1. Selecione o **Processo Seletivo** e, se desejar, filtre por **Edital**, **Programa / Residência**, **Avaliador** ou **Situação (`Avaliadas` / `Pendentes`)**.
2. Utilize os **4 modelos rápidos (presets)** no topo da barra de filtros para alternar a visão em um clique:
   - **`Avaliadas`:** exibe apenas inscrições com avaliação curricular concluída.
   - **`Pendentes`:** exibe inscrições ainda aguardando conclusão pela banca.
   - **`Por programa`:** destaca as colunas de identificação e programa/instituições.
   - **`Completo`:** habilita todas as colunas opcionais disponíveis na tabela.
3. Clique em **`Colunas (...)`** para abrir o modal **Personalizar Colunas** e marcar/desmarcar colunas opcionais (`Processo`, `Edital`, `Programa`, `Instituições`, `Avaliador`, `Avaliado`, `Última avaliação`). As colunas de critérios curriculares (`1.1`, `2.1`, `2.2`, ...) e o `Total` são gerados automaticamente conforme o barema de cada edital.
4. A listagem agrupa os resultados **por edital**, com paginação independente (`15`, `25`, `50` ou `100` registros por página).

### Leitura semântica das células

| Valor na célula | Significado real no sistema |
|---|---|
| **`3,00`** (valor numérico) | Critério submetido pelo candidato e pontuado pela banca. |
| **`0,00`** | Critério avaliado pela banca com pontuação efetiva igual a **zero** (ex.: documento não atendeu ao edital). |
| **`—`** (travessão) | Critério **não submetido** pelo candidato na ficha curricular. |
| **`Pendente`** | Avaliação curricular ainda **não concluída** para aquela inscrição. |

## Privacidade (CPF)

- Assim como na Central de Relatórios, o **CPF** é exibido **mascarado** por padrão (`***.456.789-**`).
- Somente perfis com permissão sensível de visualização de CPF completo podem alternar para a exibição integral.

## Exportação

- **Excel (`.xlsx` multiabas):** recomendado para editais com muitos critérios ou múltiplos programas, gerando abas organizadas por edital prontas para conferência em planilha.
  - Arquivo demonstrativo: [Baixar planilha demonstrativa (`.xlsx`)](../../assets/documentos-demo/resultados-por-item-2026-demo.xlsx)
- **PDF (paisagem):** indicado para conferência impressa ou anexação em atas de banca quando a quantidade de critérios cabe em formato horizontal.
  - Arquivo demonstrativo: [Abrir relatório demonstrativo (`.pdf`)](../../assets/documentos-demo/resultados-por-item-2026-demo.pdf)
- **Teto operacional de exportação:** a exportação detalhada por critério suporta até **2.500 inscrições por edital**; em certames maiores, aplique filtros por **Programa**, **Instituição** ou **Situação** antes de exportar (diferente da [Central de Relatórios](central-de-relatorios.md), cujo teto geral é de `500` linhas para PDF e `15.000` para CSV/XLSX).

## Quando usar cada módulo de resultado?

| Necessidade | Módulo indicado |
|---|---|
| Conferir a pontuação **item por item** da Avaliação Curricular junto à nota teórica | **Relatórios → Resultados e Classificação** (esta página) |
| Calcular a **Nota Final oficial** (pesos 90/10, normalização, bonificação, desempates e fechamento preliminar/final) | [Etapas de Seleção → Apuração de Resultados](../etapas-de-selecao/apuracao-de-resultados.md) |
| Extrair listas rápidas de aprovados/reprovados apenas da Prova Teórica | [Relatórios → Categorias → Resultados e Classificação](categorias-de-relatorios.md#5-resultados-e-classificacao) |

## Veja também

- [Apuração de Resultados](../etapas-de-selecao/apuracao-de-resultados.md)
- [Avaliação Curricular](../etapas-de-selecao/avaliacao-curricular.md)
- [Central de Relatórios](central-de-relatorios.md)

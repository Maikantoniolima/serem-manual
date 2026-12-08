# Resultados e Classificação por Item

## Visão geral

O módulo **Resultados e Classificação** (`/admin/resultados-classificacao`) apresenta a **matriz detalhada de notas por item/critério curricular** de um edital, combinando a pontuação da Prova Teórica, a pontuação obtida em cada critério da Avaliação Curricular (colunas dinâmicas conforme o edital) e os totalizadores para conferência minuciosa da banca e da coordenação.

## Como acessar

No menu lateral esquerdo, expanda **Relatórios → Resultados e Classificação**.

## Conhecendo a interface

<div class="areman-tela">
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

1. Selecione o **Processo Seletivo** e o **Edital** desejados (a seleção do edital é fundamental porque cada edital possui sua própria estrutura de critérios curriculares).
2. Opcionalmente, filtre por **Programa / Residência**, **Instituição**, **Cota** ou **Situação**.
3. Escolha quais **colunas opcionais** deseja incluir na tabela (ex.: protocolo, instituição, modalidade de cota, status da avaliação curricular, observações).
4. A tabela é montada dinamicamente com uma coluna para cada critério curricular configurado no edital (`ITEM-01`, `ITEM-02`, ...), facilitando a conferência item a item.

## Privacidade (CPF)

- Assim como na Central de Relatórios, o **CPF** é exibido **mascarado** por padrão.
- Somente perfis com permissão sensível de visualização de CPF completo podem alternar para a exibição integral.

## Exportação

- **PDF (paisagem):** indicado para conferência impressa ou anexação em atas de banca quando a quantidade de critérios cabe em formato horizontal.
- **XLSX (multiabas):** recomendado para editais com muitos critérios ou múltiplos programas, gerando abas organizadas prontas para conferência em planilha.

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

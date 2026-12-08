# Central de Relatórios

## Visão geral

A **Central de Relatórios** (`/admin/relatorios`) reúne os **33 relatórios pré-configurados (presets)** do sistema organizados em **6 categorias operacionais**, permitindo aplicar filtros combinados, escolher colunas visíveis, salvar **modelos pessoais reutilizáveis** e exportar planilhas ou PDFs.

## Como acessar

No menu lateral esquerdo, expanda **Relatórios → Central de Relatórios** (ou acesse diretamente qualquer uma das 6 categorias listadas logo abaixo dela no menu).

## Conhecendo a interface

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-central-relatorios.html" data-src="../../../telas/administrador/admin-central-relatorios.html" title="Central de Relatórios" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Como gerar um relatório passo a passo

1. Acesse **Central de Relatórios** ou escolha uma das **6 categorias** no menu lateral ([ver catálogo completo das 6 categorias](categorias-de-relatorios.md)).
2. Selecione o relatório desejado no catálogo.
3. Aplique os filtros do recorte:
   - **Processo Seletivo** e **Edital**;
   - **Programa / Residência** e **Instituição**;
   - **Status** (inscrição, pagamento, documento, avaliação ou chamado, conforme a categoria);
   - **Período** (data inicial e data final);
   - Filtros específicos do preset (ex.: modalidade de cota, método de pagamento, avaliador).
4. Se desejar, ajuste as **colunas exibidas** antes de visualizar ou exportar.
5. Visualize a prévia paginada na tela ou clique em **Exportar** no formato desejado.

## Modelos Salvos (Favoritos pessoais)

Se a sua equipe extrai com frequência o mesmo recorte (por exemplo, *"Homologados — Edital 01/2026 com colunas de cota e instituição"*):

1. Configure o relatório e os filtros desejados.
2. Clique em **Salvar Modelo** e informe um nome descritivo.
3. O modelo salvo fica vinculado ao seu usuário administrativo e pode ser reaplicado em um clique na lista de modelos salvos, evitando reconfigurar filtros a cada extração.

## Limites de exportação e formatos

| Formato | Limite de linhas por extração | Observações |
|---|---|---|
| **CSV** | Até **15.000 linhas** | UTF-8, indicado para integração com planilhas, BI ou grandes volumes. |
| **XLSX** | Até **15.000 linhas** | Planilha Excel formatada; suporta relatórios multiabas (até **60 abas** por arquivo quando agrupado por edital/programa). |
| **PDF** | Até **500 linhas** | Indicado para listas de conferência, atas e documentos de impressão rápida. Para volumes maiores que 500 linhas, utilize **XLSX** ou **CSV**. |

## Proteção de dados pessoais (LGPD) nos relatórios

- Por padrão, campos sensíveis como **CPF** são exibidos de forma **mascarada** (ex.: `***.456.789-**`).
- A exibição do **CPF completo** em relatórios de inscrições/candidatos exige permissão sensível específica concedida ao perfil administrativo.
- Toda geração e exportação de relatório com dados pessoais é registrada na [Auditoria](../administracao/auditoria.md).

## As 6 categorias do menu lateral

No menu real do sistema, logo abaixo de **Central de Relatórios**, aparecem as 6 categorias operacionais:

1. [Inscrições e Candidatos](categorias-de-relatorios.md#1-inscricoes-e-candidatos) (8 presets)
2. [Financeiro e Isenções](categorias-de-relatorios.md#2-financeiro-e-isencoes) (7 presets)
3. [Documentos](categorias-de-relatorios.md#3-documentos) (5 presets)
4. [Avaliações e Notas](categorias-de-relatorios.md#4-avaliacoes-e-notas) (5 presets)
5. [Resultados e Classificação](categorias-de-relatorios.md#5-resultados-e-classificacao) (4 presets)
6. [Operacionais](categorias-de-relatorios.md#6-operacionais) (4 presets)

## Veja também

- [Categorias de Relatórios (Catálogo dos 33 Presets)](categorias-de-relatorios.md)
- [Inteligência Gerencial](inteligencia-gerencial.md)
- [Resultados e Classificação por Item](resultados-por-item.md)

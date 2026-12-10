# Publicações Oficiais

## Visão geral

A seção **Publicações Oficiais** (`/publicacoes`) é o repositório formal de atos e documentos em PDF divulgados pelo AREMAN — incluindo editais, retificações, cronogramas, resultados, convocações, homologações e gabaritos — com controle de **versionamento histórico (`v1`, `v2`, ...)** e vinculação direta entre retificações e seus documentos originais.

## Como acessar

No menu principal do Portal Público, clique em **Publicações Oficiais** (para ver todos os tipos) ou em **Resultados** (atalho que abre a mesma listagem pré-filtrada pelo tipo `RESULTADO`).

## Conhecendo a interface real

<div class="areman-tela" data-guia="portal-publicacoes" data-guia-titulo="Consulta e Filtragem de Publicações Oficiais">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../telas/portal/portal-publicacoes.html" data-src="../../telas/portal/portal-publicacoes.html" title="Listagem de Publicações Oficiais" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Os 8 tipos reais de Publicação Oficial

| Tipo | Finalidade no processo seletivo |
|---|---|
| **Edital (`EDITAL`)** | Documento normativo principal com regras, vagas, requisitos e critérios do certame. |
| **Retificação (`RETIFICACAO`)** | Alteração formal de uma publicação anterior já divulgada (exibe link direto para o documento original retificado). |
| **Cronograma (`CRONOGRAMA`)** | Calendário oficial de datas e etapas (ou atualização formal de datas). |
| **Resultado (`RESULTADO`)** | Listas oficiais preliminares ou definitivas de etapas e classificação. |
| **Convocação (`CONVOCACAO`)** | Chamadas oficiais para matrícula, heteroidentificação ou etapas presenciais. |
| **Homologação (`HOMOLOGACAO`)** | Listas oficiais de inscrições homologadas ou homologação final do certame. |
| **Gabarito (`GABARITO`)** | Gabarito preliminar ou definitivo da Prova Teórica. |
| **Outro (`OUTRO`)** | Demais atos formais vinculados ao processo seletivo. |

### Diferença prática entre os documentos do portal
- **Publicação Oficial:** ato formal em PDF versionado (`PUB-...`) com rastreabilidade jurídica.
- **Edital / Retificação / Cronograma / Resultado:** são **tipos** dentro de Publicações Oficiais.
- **Comunicado:** informativo editorial em texto na aba [Comunicados](comunicados-e-avisos.md) (não substitui uma retificação formal em PDF).

## Filtros, busca e página de detalhes (`/publicacoes/{uuid}`)

- Na listagem (15 itens por página), você pode filtrar por **Busca no título (`q`)**, **Tipo (`tipo`, múltipla seleção)** e **Processo Seletivo (`processo`)**.
- Ao abrir uma publicação, a página de detalhes apresenta:
  - Título, descrição, processo vinculado e data de publicação da **versão vigente**;
  - **Botão de download do PDF principal e anexos** (até 5 anexos PDF por publicação);
  - **Publicação relacionada** (quando for uma `RETIFICACAO`, mostra o link direto para o edital/ato original);
  - **Histórico de versões anteriores (`v1..vN`)** publicadas, permitindo conferir a evolução documental.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../telas/portal/portal-publicacao-detalhe.html" data-src="../../telas/portal/portal-publicacao-detalhe.html" title="Detalhes de Publicação Oficial" style="height: 780px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Arquivos demonstrativos sem validade oficial
- [Edital nº 01/2026 — Demonstração (PDF)](../assets/documentos-demo/edital-01-2026-demo.pdf)
- [Retificação nº 01 ao Edital nº 01/2026 — Demonstração (PDF)](../assets/documentos-demo/retificacao-01-edital-2026-demo.pdf)

## Veja também

- [Resultados e Classificações](resultados-e-classificacoes.md)
- [Detalhes do Processo Seletivo](detalhes-do-processo.md)
- [Manual Administrativo: Publicações Oficiais](../administrador/portal-e-comunicacao/publicacoes-oficiais.md)

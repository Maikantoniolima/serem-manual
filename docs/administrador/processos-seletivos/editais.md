# Editais

## Visão geral

A tela **Editais** (`/admin/editais`) oferece uma visão consolidada de consulta de todos os instrumentos convocatórios (editais) vinculados aos processos seletivos cadastrados no sistema.

## Como acessar

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-editais.html" data-src="../../../telas/administrador/admin-editais.html" title="Módulo Editais" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>


No menu lateral esquerdo, expanda **Processos Seletivos → Editais**.

## Operações disponíveis e regras de negócio

- **Consulta e filtros:** pesquise editais por termo de busca, filtre por **Processo Seletivo** e por **Status** (`Rascunho`, `Publicado`, `Encerrado`, etc.).
- **Onde criar, editar ou excluir um edital:** esta tela é uma listagem consolidada de consulta. O cadastro de novos editais, o upload/substituição do PDF oficial do edital e a exclusão são realizados diretamente na **Etapa 2 (`Editais`)** do assistente em [Gestão de Processos](gestao-de-processos.md).
- **Retificações e anexos oficiais:** publicações normativas complementares (como retificações de edital, gabaritos, cronogramas atualizados e convocações) são versionadas e publicadas no módulo [Publicações Oficiais](../portal-e-comunicacao/publicacoes-oficiais.md).
- **Bloqueio de exclusão:** o sistema impede a exclusão de um edital que já esteja em uso operacional (vinculado a programas, ofertas, inscrições ou histórico do processo).

## Impacto no Portal Público e na Área do Candidato

Ao publicar o processo seletivo na Etapa 9, todos os editais ativos vinculados recebem carimbo de publicação e têm seus PDFs disponibilizados para consulta na página pública do processo e na etapa de inscrição do candidato.

## Veja também

- [Gestão de Processos](gestao-de-processos.md)
- [Publicações Oficiais](../portal-e-comunicacao/publicacoes-oficiais.md)

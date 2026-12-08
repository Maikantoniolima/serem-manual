# Cotas

## Visão geral

O módulo **Cotas** (`/admin/cotas`) gerencia o catálogo geral de modalidades de concorrência, ações afirmativas e reservas de vagas legais utilizadas nos processos seletivos.

## Como acessar

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-cotas.html" data-src="../../../telas/administrador/admin-cotas.html" title="Módulo Cotas" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>


No menu lateral esquerdo, expanda **Processos Seletivos → Cotas** (requer permissão `cotas.view`).

## Operações disponíveis

- **Consultar e filtrar:** liste modalidades por nome, tipo ou status (`Ativo` / `Inativo`).
- **Cadastrar modalidade (`cotas.create`):** defina nome, código, tipo (`GERAL`, `COTA` ou `RESERVA_ESPECIAL`), exigência documental (vinculada a um item do catálogo [Tipos de Documentos](../administracao/tipos-de-documentos.md)), instruções e modelo de autodeclaração/comprovante para download.
- **Editar modalidade (`cotas.update`):** atualize descrição, instruções, modelo ou vínculo documental. As alterações são sincronizadas com os vínculos de cotas e exigências documentais configurados nos processos.
- **Baixar modelo:** faz o download do arquivo modelo disponibilizado para a modalidade (quando cadastrado).
- **Ativar / Inativar:** alterna a disponibilidade da modalidade para novos vínculos sem perder o histórico.
- **Excluir (`cotas.delete`):** permitida somente se a modalidade **não estiver em uso** em nenhum processo ou inscrição. Tentativas de exclusão em uso são bloqueadas e registradas em auditoria (`COTA_EXCLUSAO_BLOQUEADA`).

## Regras de negócio e impactos

- **Ampla Concorrência (`AC`):** obrigatória em todos os processos seletivos (não pode ser desmarcada na Etapa 4 do processo).
- **Obrigatoriedade documental:** modalidades de cota (não `AC`) que exigem comprovação precisam estar vinculadas a um **Tipo de Documento** antes da publicação do processo.
- **Separação entre análise documental e homologação:** aprovar um documento de cota na inscrição **não** homologa automaticamente a inscrição nem substitui eventual banca de heteroidentificação ou parecer recursal.
- **Impacto na Área do Candidato:** modalidades ativas e configuradas nas ofertas aparecem na Etapa 3 da inscrição do candidato; documentos vinculados passam a ser exigidos automaticamente na Etapa 4.

## Veja também

- [Gestão de Processos](gestao-de-processos.md)
- [Inscrições](inscricoes.md)
- [Tipos de Documentos](../administracao/tipos-de-documentos.md)
- [Área do Candidato: Etapa 3 — Modalidade e cotas](../../candidato/inscricao/etapa-3-modalidade-e-cotas.md)

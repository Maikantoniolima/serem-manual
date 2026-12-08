# Publicações Oficiais

## Visão geral

O módulo **Publicações Oficiais** (`/admin/publicacoes-oficiais`) gerencia a divulgação formal de documentos oficiais em PDF no Portal Público — como editais, retificações, cronogramas, resultados, convocações, homologações e gabaritos — com controle de revisão/aprovação, **versionamento imutável (`v1`, `v2`, ..., `vN`)**, bloqueio contra edição concorrente (`lock_version`) e retirada formal com justificativa.

## Como acessar

No menu lateral esquerdo, expanda **Portal e Comunicação → Publicações Oficiais**.

## Conhecendo a interface

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-publicacoes.html" data-src="../../../telas/administrador/admin-publicacoes.html" title="Módulo Publicações Oficiais" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Tipos de publicação oficial

| Tipo | Uso oficial |
|---|---|
| `EDITAL` | Documento principal de abertura e regras de um processo seletivo. |
| `RETIFICACAO` | Correção formal de publicação anterior. **Regra obrigatória:** exige vínculo a uma publicação oficial já `PUBLICADA`. |
| `CRONOGRAMA` | Calendário oficial atualizado de datas e etapas. |
| `RESULTADO` | Listas preliminares ou finais de aprovados e classificados. |
| `CONVOCACAO` | Chamadas oficiais para matrícula, heteroidentificação ou etapas presenciais. |
| `HOMOLOGACAO` | Listas oficiais de inscrições homologadas ou resultado final homologado. |
| `GABARITO` | Gabarito preliminar ou definitivo da Prova Teórica. |
| `OUTRO` | Outros atos oficiais vinculados ao certame. |

## Regras de arquivos (PDF principal e anexos)

- **Arquivo principal:** 1 arquivo **PDF** obrigatório.
- **Anexos opcionais:** até **5 arquivos PDF** adicionais por publicação.
- **Limites de tamanho:** máximo de **2 MB por arquivo** e **6 MB no total por envio**.
- **Validação de formato:** o servidor valida a assinatura real do PDF (`%PDF-`), rejeitando arquivos renomeados que não sejam PDFs válidos.

## Ciclo de vida, status e ações

| Status / Estado | Significado |
|---|---|
| `RASCUNHO` | Documento em preparo interno; ainda não visível ao público. |
| `EM_REVISAO` | Encaminhado para revisão formal. |
| `APROVADO` | Revisado e liberado para publicação imediata ou agendada. |
| `PUBLICADO` | Disponível oficialmente no Portal Público (pode exibir estado `AGENDADO` se a data/hora de início ainda não chegou, ou `Período encerrado` após o término de vigência). |
| `RETIRADO` | Removido de circulação pública mediante justificativa obrigatória registrada em auditoria. |

### Ações disponíveis (protegidas por `lock_version`)

1. **Enviar para Revisão (`revisar`):** move de `RASCUNHO` para `EM_REVISAO`.
2. **Devolver (`devolver`):** retorna para `RASCUNHO` mediante **motivo obrigatório** para correção.
3. **Aprovar (`aprovar`):** valida o conteúdo e libera para publicação.
4. **Publicar (`publicar`):** torna a publicação oficial visível no Portal Público conforme a janela de exibição.
5. **Nova Versão (`nova_versao`):** cria uma nova versão (`v2`, `v3`, ...) preservando integralmente o histórico das versões anteriores (`v1..vN`) para rastreabilidade jurídica.
6. **Retirar (`retirar`):** retira a publicação de exibição pública exigindo **motivo obrigatório**.

> **Proteção contra sobrescrita (`lock_version`):** se dois operadores abrirem a mesma publicação simultaneamente, o sistema detecta alteração concorrente e solicita recarregar a página antes de aplicar a segunda ação.

## Boas práticas institucionais

- Sempre que corrigir um edital já publicado, publique uma **`RETIFICACAO`** vinculada ao edital original em vez de retirar o edital sem aviso.
- Confira o texto do PDF antes de clicar em **Publicar** e utilize **Nova Versão** quando precisar substituir um anexo com rastreabilidade.

## Veja também

- [Gestão do Portal](gestao-do-portal.md)
- [Gestão de Processos](../processos-seletivos/gestao-de-processos.md)
- [Editais](../processos-seletivos/editais.md)
- [Apuração de Resultados](../etapas-de-selecao/apuracao-de-resultados.md)

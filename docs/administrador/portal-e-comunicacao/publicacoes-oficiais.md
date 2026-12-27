# Publicações Oficiais

## Visão geral

O módulo **Publicações Oficiais** (`/admin/publicacoes-oficiais`) gerencia a divulgação formal de documentos oficiais em PDF no Portal Público — como editais, retificações, cronogramas, resultados, convocações, homologações e gabaritos — com controle de revisão/aprovação, **versionamento imutável (`v1`, `v2`, ..., `vN`)**, bloqueio contra edição concorrente (`lock_version`) e retirada formal com justificativa.

## Como acessar

No menu lateral esquerdo, expanda **Portal e Comunicação → Publicações Oficiais**.

## Conhecendo a interface

<div class="areman-tela" data-guia="admin-publicacoes-gestao" data-guia-titulo="Gestão e Desativação Auditada de Publicações Oficiais">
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

## Procedimento completo — Publicar um resultado oficial após o fechamento da Apuração

O fechamento da [Apuração de Resultados](../etapas-de-selecao/apuracao-de-resultados.md) (preliminar ou definitivo) **não publica automaticamente** o resultado no Portal Público. Para divulgar a lista aos candidatos:

1. **Exporte o PDF oficial na Apuração:** abra **Etapas de Seleção → Apuração de Resultados**, acesse a aba **Classificação** da apuração já fechada (`FECHADO_PRELIMINAR` ou `FECHADO_DEFINITIVO`) e exporte o PDF oficial (exemplo demonstrativo: [Baixar PDF de resultado preliminar (demo)](../../assets/documentos-demo/resultado-preliminar-2026-demo.pdf)).
2. **Crie a Publicação Oficial:** acesse **Portal e Comunicação → Publicações Oficiais** e clique em **`+ Nova Publicação Oficial`**.
3. **Preencha a identificação e o vínculo:** informe título claro (ex.: *Resultado Preliminar da Apuração Final — Edital 01/2026*), selecione a categoria **`Resultado`** e vincule o **Processo Seletivo** correspondente.
4. **Anexe o(s) PDF(s) oficiais:** carregue o arquivo PDF gerado na etapa 1. Enquanto o ato permanecer em **`Rascunho`** ou **`Em revisão`**, os PDFs ficam **privados** e inacessíveis pelo Portal Público.
5. **Conferência e liberação (estado anterior → posterior):**
   - **Estado anterior (`Rascunho` / `Em revisão`):** visível apenas no Painel Administrativo; o botão **PDF** permite conferência interna antes da divulgação.
   - **Ação de publicação:** defina a liberação **imediata** ou **agendada** (data/hora no fuso `America/Manaus`) e confirme.
   - **Estado posterior (`Publicado`):** o ato passa a exibir o selo **`Visível no portal`**, o indicador **Publicado** é incrementado e os PDFs passam a aparecer imediatamente na página **Publicações Oficiais** e na aba de publicações do processo no Portal Público.
6. **Nova versão ou Retificação (sem apagar o histórico):** se houver necessidade de substituir ou complementar um PDF após publicado, abra **Gerenciar** na publicação e crie uma **nova versão** (`v2`, `v3`, ...). As versões anteriores permanecem preservadas na trilha de auditoria.
7. **Retirada / Desativação do Portal:** caso um ato precise ser removido do Portal Público, clique em **`Desativar`** na listagem (ou dentro de **Gerenciar**), informe o **motivo administrativo obrigatório** e confirme. O estado muda de **`Publicado`** para **`Desativada` (`RETIRADO`)**, os downloads saem imediatamente do Portal Público e o histórico completo continua preservado na [Auditoria](../administracao/auditoria.md).

!!! info "Atualização e invalidação de cache na Cloudflare CDN"
    Quando a integração [Cloudflare CDN / Cache](../administracao/cloudflare-cdn.md) está ativa, a publicação ou criação de nova versão invalida automaticamente as páginas e listagens relacionadas. Em caso de **retirada ou revogação**, além de bloquear imediatamente o download na origem, o AREMAN aciona **invalidação prioritária obrigatória** na Cloudflare — preservando integralmente o histórico das versões e os hashes SHA-256 de autenticidade.

!!! tip "Teste na interface demonstrativa acima"
    Na tabela interativa acima, utilize o campo de busca para filtrar os 4 atos cadastrados, abra os PDFs demonstrativos e clique em **`Desativar`** em uma publicação `Publicado` para testar o modal de confirmação, a mudança imediata de estado e a atualização dos cartões de resumo.

## Veja também

- [Gestão do Portal](gestao-do-portal.md)
- [Gestão de Processos](../processos-seletivos/gestao-de-processos.md)
- [Editais](../processos-seletivos/editais.md)
- [Apuração de Resultados](../etapas-de-selecao/apuracao-de-resultados.md)
- [Cloudflare CDN / Cache](../administracao/cloudflare-cdn.md)

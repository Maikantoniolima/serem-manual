# Gestão de Processos

## Visão geral

O módulo **Gestão de Processos** (`/admin/processos`) centraliza a criação, configuração completa, publicação oficial, alteração de situação e retirada segura de ofertas dos processos seletivos do sistema AREMAN.

## Como acessar

- No menu lateral esquerdo, expanda **Processos Seletivos → Gestão de Processos**; ou
- Clique no botão primário **`+ Novo Processo`** no topo da barra lateral (exibido para contas com permissão `processos.create`).

## Conhecendo a interface

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-processos.html" data-src="../../../telas/administrador/admin-processos.html" title="Listagem de Gestão de Processos" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

Na listagem você pode buscar e filtrar processos, consultar os cartões de resumo no rodapé, abrir os detalhes do processo, retomar o assistente de configuração, alterar o status operacional ou excluir processos em `Rascunho` sem inscrições.

!!! info "Operação inexistente: duplicar processo"
    O sistema atual **não possui** funcionalidade para duplicar ou clonar um processo seletivo inteiro. A ação de duplicação existe apenas para **fases individuais do cronograma** dentro da Etapa 8 (`Cronograma e Fases`).

## Fluxo completo — Criação e publicação de um processo seletivo (9 etapas)

Ao clicar em **`+ Novo Processo`** (ou editar um processo existente), o sistema abre o assistente estruturado em **9 etapas sequenciais**:

<div class="areman-tela" data-guia="admin-processo-wizard" data-guia-titulo="Assistente de Processo Seletivo (9 Etapas)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-processo-wizard.html" data-src="../../../telas/administrador/admin-processo-wizard.html" title="Assistente de Configuração de Processo Seletivo (9 Etapas)" style="height: 860px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

| Etapa | Título real no assistente | O que é configurado |
|---|---|---|
| **1** | `1. Processo` | Nome, código identificador, ano, descrição e banner institucional do processo. |
| **2** | `2. Editais` | Cadastro e vínculo de um ou mais editais convocatórios com upload imediato do PDF oficial. A exclusão de edital é bloqueada se estiver em uso operacional ou histórico. |
| **3** | `3. Programas` | Vinculação de programas do catálogo ou criação direta de novo programa por edital. Desvinculação é bloqueada quando já existem ofertas cadastradas. |
| **4** | `4. Cotas` | Seleção das modalidades de concorrência ativas no processo (`AC` — Ampla Concorrência é obrigatória). |
| **5** | `5. Instituições e Vagas` | Definição das ofertas (`Edital × Programa × Instituição`), quantidade total de vagas e distribuição das reservas por cota (a soma das vagas reservadas não pode ultrapassar o total da oferta). |
| **6** | `6. Inscrição e Pagamento` | Limite de inscrições por candidato, limite máximo de opções de instituição, modalidade financeira (`Isento`, `PagBank Checkout` / meios habilitados ou `Link Externo`), prazo de vencimento do boleto e regras/hipóteses de isenção. |
| **7** | `7. Documentos Exigidos` | Organizada em **4 subabas internas**: `Documentos Gerais do Edital`, `Grupos Alternativos (Opção OU)`, `Por Especialidade / Programa` (suporta lógica `OU`/`E`) e `Bonificações` (vínculo e percentual de bonificações ativas no processo). |
| **8** | `8. Cronograma e Fases` | Bloco fixo de **Período Oficial de Inscrições** e gestão dinâmica das fases do certame (incluindo períodos recursais): criar, editar, **duplicar fase** como rascunho, reordenar manualmente, alternar a **ordenação visual** (`Ordem configurada`, `Cronológica crescente`, `Cronológica decrescente`), alterar status, consultar histórico, exportar JSON e importar JSON (`adicionar` ou `substituir`). |
| **9** | `9. Revisar e Publicar` | Checklist estrutural automático de **10 itens**, resumo das bonificações ativas e botões **Salvar como Rascunho e Sair** e **Publicar Processo Oficial**. |

## Cronograma e Fases (Etapa 8): Ordenação Visual, Duplicar Fase, Exportar JSON e Importar JSON

### Ordenação visual das fases (somente leitura)

Ao lado do botão **Adicionar fase**, a Etapa 8 oferece um seletor discreto de visualização com três modos processados localmente no navegador:

- **Ordem configurada** *(padrão)*: exibe as fases exatamente na ordem oficial cadastrada pela comissão e mantém ativos os botões de subir/descer para reordenação manual.
- **Cronológica crescente**: organiza visualmente as fases da data/hora inicial mais antiga para a mais recente (`America/Manaus`), mantendo fases sem data ao final.
- **Cronológica decrescente**: organiza visualmente as fases da data/hora inicial mais recente para a mais antiga, mantendo fases sem data ao final.

> **Garantia de integridade:** alternar para **Cronológica crescente** ou **Cronológica decrescente** é exclusivamente visual — não altera a ordem oficial persistida no banco, não modifica IDs, datas, dependências ou vínculos com editais, não dispara requisições ao servidor e bloqueia automaticamente as setas de reordenação até o retorno para **Ordem configurada**. O cronograma exibido no Portal Público continua respeitando a ordem oficial configurada pela comissão, enquanto a identificação da **próxima etapa** utiliza sempre a ordem cronológica efetiva.

### Duplicar Fase, Exportar JSON e Importar JSON

Dentro da **Etapa 8 (`8. Cronograma e Fases`)** do assistente, o sistema disponibiliza três recursos de produtividade para reutilizar estruturas de calendário entre certames:

1. **Duplicar fase:** cria uma cópia imediata de uma fase específica do cronograma como **`Rascunho`** (preservando tipo, descrição, formato de período e configurações de recurso, sem alterar a fase original), permitindo ajustar rapidamente datas e abrangência de editais.
2. **Exportar cronograma em JSON:** baixa um arquivo estruturado no formato oficial `cermam-cronograma-fases` (versão `1`, fuso `America/Manaus`) contendo todas as fases do processo, seus períodos contínuos ou datas específicas, dependências por ordem e configurações de fases recursais.
   - Arquivo demonstrativo compatível com a implementação atual: [Baixar cronograma demonstrativo (`.json`)](../../assets/documentos-demo/cronograma-processo-2026-demo.json)
3. **Importar cronograma em JSON:** carrega um arquivo `.json` compatível (entre **1 e 100 fases**) em transação atômica, oferecendo dois modos:
   - **`adicionar`:** mantém as fases já cadastradas no processo e acrescenta as fases importadas ao final da ordenação.
   - **`substituir`:** remove as fases atuais do cronograma e grava integralmente as fases do arquivo importado *(bloqueado automaticamente se alguma fase existente já possuir recursos protocolados ou vínculos operacionais que impeçam a exclusão)*.

!!! warning "Importar cronograma NÃO equivale a duplicar o processo seletivo"
    A exportação/importação em JSON transfere **exclusivamente as fases do cronograma** (Etapa 8). Editais, Programas, Cotas, Ofertas/Vagas, Regras Financeiras, Documentos Exigidos e Bonificações precisam ser configurados individualmente no novo processo seletivo.

## Regras de publicação e checklist de validação

Antes de liberar a publicação oficial, o sistema executa automaticamente um checklist de 10 verificações:

1. Identificação do Processo (`nome`, `ano`, `codigo`).
2. Instrumentos Convocatórios (pelo menos 1 edital cadastrado).
3. Documento PDF Oficial do Edital (todos os editais com PDF anexado).
4. Especialidades / Programas (pelo menos 1 programa vinculado).
5. Reserva de Vagas e Cotas (soma de cotas ≤ total de vagas e cotas com exigência documental vinculadas a um tipo de documento).
6. Instituições e Ofertas de Vagas (ofertas cadastradas e total de vagas > 0).
7. Regras de Inscrição e Pagamento (processo isento ou valor de taxa definido).
8. Limites de Inscrições e Preferências (limites ≥ 1).
9. Cronograma e Fases do Processo (período de inscrição válido com `fim > início` e sem inconsistências de cronograma).
10. Documentos Exigidos do Certame *(sinalizado como `AVISO` não bloqueante quando não houver exigências cadastradas)*.

### Definição automática de status na publicação (horário de Manaus)

Ao clicar em **Publicar Processo Oficial**, o sistema define automaticamente a visibilidade como pública, publica os editais ativos, sincroniza fases de recursos, aquece o cache do portal e atribui o status conforme o horário atual (`America/Manaus`):

- **Inscrições Abertas (`INSCRICOES_ABERTAS`):** quando a data/hora atual está dentro do período oficial de inscrições.
- **Agendado (`AGENDADO`):** quando o início das inscrições ainda está no futuro.
- **Publicado (`PUBLICADO`):** demais casos com prazo já encerrado.

## Alteração de status, exclusão e ações críticas

- **Status administrativo × situação operacional:** na listagem, nos Detalhes do Processo, no resumo lateral do assistente e na Pesquisa Global, o sistema separa o **status administrativo** (`Rascunho`, `Publicado`, `Encerrado`, `Cancelado`) da **situação operacional** calculada pelo cronograma (`Em breve`, `Inscrições abertas`, `Em andamento`, `Cronograma concluído`, `Finalizado`), exibindo ainda o encerramento das inscrições de forma discreta e a fase vigente ou próxima etapa cronológica em `America/Manaus`.
- **Alterar status:** o modal de alteração de status permite transitar o processo entre `Inscrições Abertas`, `Rascunho` e `Encerrado` (o servidor suporta ainda `Ativo`, `Agendado` e `Cancelado`). Alterar um processo com inscrições abertas para `Rascunho` ou `Encerrado` interrompe imediatamente novas inscrições na Área do Candidato.
- **Excluir processo:** ação irreversível permitida **exclusivamente** quando o processo está em `Rascunho` e possui **zero inscrições** vinculadas.

## Retirada segura de oferta e reescolha em lote <span class="doc-tag doc-tag--cond">Condicional</span>

Quando uma instituição ou coordenação precisa retirar um **Programa** ou uma **Cota** após o processo já ter inscrições:

1. Acesse a Etapa 3 (`Programas`) ou os detalhes do processo e acione a **Retirada de Oferta**.
2. O sistema executa automaticamente uma **Análise de Impacto** mostrando total de inscritos afetados, homologados, pagos, finalizados, rascunhos e cancelados.
3. Ao confirmar a retirada, o programa/oferta ou cota é marcado como `RETIRADO` (preservando o histórico das inscrições existentes) e o evento é auditado.
4. Opcionalmente, marque **Liberar reescolha imediata** (definindo prazo de 1 a 30 dias e se deseja notificar por e-mail) — ou utilize **Liberar Reescolha em Lote** posteriormente — para habilitar automaticamente a [Reescolha Excepcional](../../candidato/inscricao/alteracao-de-inscricao.md) para todas as inscrições afetadas não canceladas.

## Impactos na Área do Candidato e Portal Público

- Publicar um processo torna-o visível no **Portal Público** e em **Processos Disponíveis** na Área do Candidato.
- Retirar uma oferta com reescolha em lote dispara notificação interna, e-mail (`REESCOLHA_LIBERADA`, se marcado) e banners de ação no Painel, Minhas Inscrições e Central de Pendências do candidato.

## Interface demonstrativa — Detalhes do Processo Seletivo e Checklist

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-processo-detalhe.html" data-src="../../../telas/administrador/admin-processo-detalhe.html" title="Detalhes do Processo Seletivo e Checklist" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Veja também

- [Editais](editais.md) · [Programas / Residências](programas-residencias.md) · [Instituições](instituicoes.md) · [Ofertas e Vagas](ofertas-e-vagas.md)
- [Cotas](cotas.md) · [Bonificações](bonificacoes.md) · [Inscrições](inscricoes.md)
- [Solução de problemas: Processos e candidatos](../solucao-de-problemas/processos-e-candidatos.md)

# Recursos

## Visão geral

O módulo **Recursos** (`/admin/recursos/recebidos`) administra todo o fluxo de recursos administrativos interpostos pelos candidatos: consulta e triagem da fila de protocolos, gestão de categorias, atribuição de relatores e bancas (incluindo controle de impedimentos em Heteroidentificação), pareceres técnicos, julgamento formal, publicação individual ou em lote, retificação pós-publicação, registro/aplicação de efeitos e convocações presenciais.

## Como acessar

No menu lateral esquerdo, expanda **Etapas de Seleção → Recursos** (gestão completa requer `recursos.manage`; analistas de recursos acessam apenas a fila atribuída com `recursos.analisar`).

## Conhecendo a interface

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-recursos.html" data-src="../../../telas/administrador/admin-recursos.html" title="Gestão Administrativa de Recursos" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

- **Abas principais:** **Recursos Recebidos** e **Categorias** (os novos períodos recursais são configurados diretamente em **Processos Seletivos → Gestão de Processos → Etapa 8: Cronograma e Fases**).
- **KPIs de fila:** `Recebidos`, `Em triagem`, `Em análise`, `Aguard. comparec.`, `Julgados` e `Decisões publicadas`.

## 1. Categorias e impedimentos de Heteroidentificação

- **Aba Categorias (`/admin/recursos/categorias`):** permite cadastrar, editar e ativar/inativar categorias de recurso (`nome`, `codigo` imutável após uso em protocolos, `ordem`, `descricao`).
- **Impedimentos de Banca (Heteroidentificação):** em recursos vinculados à categoria de Heteroidentificação, a gestão registra membros impedidos (por exemplo, quem participou da banca inicial, com motivo mínimo de 10 caracteres). O sistema **bloqueia** a atribuição e o julgamento por membros impedidos e exige **comissão com quantidade ímpar ≥ 3 membros ativos** antes de julgar ou retificar.

## 2. Atribuição, tramitação, parecer e julgamento

<div class="areman-tela" data-guia="admin-recurso-analise" data-guia-titulo="Tramitação e Julgamento de Recurso Administrativo">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-recursos-detalhe.html" data-src="../../../telas/administrador/admin-recursos-detalhe.html" title="Detalhes e Análise de Recurso Administrativo" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (ficha individual do recurso).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

Dentro da ficha do recurso (`/admin/recursos/recebidos/{uuid}`), todas as operações críticas usam controle otimista de versão (`lock_version`):

1. **Atribuir Relator / Membros:** defina o papel (`Relator` ou `Membro da banca`) e se o avaliador possui permissão de decisão (`pode_decidir`). Substituir um Relator ou encerrar uma atribuição exige justificativa (mín. 10 caracteres).
    - Quem recebe a atribuição vê uma notificação no sino com o protocolo e o papel. O aviso é marcado como lido quando a pessoa abre o recurso.
    - O relator também pode receber o e-mail **Recurso — Relator Atribuído**, que **nasce desativado** e só é enviado se a coordenação ativá-lo em [Configurações → E-mails e Notificações](../administracao/configuracoes.md). O e-mail traz apenas protocolo, processo e papel, sem fundamentação, anexos ou pareceres.
    - Na substituição ou no encerramento, quem deixa o recurso recebe só uma notificação no sino, sem o motivo informado e sem e-mail. Encerrar uma atribuição **não** equivale a julgar o recurso e não gera aviso ao candidato.
    - Quem atribui o recurso a si mesmo não recebe aviso.
2. **Tramitação manual:** alterna entre `Recebido`, `Em triagem` e `Em análise` (regredir situação exige motivo ≥ 10 caracteres).
3. **Notas internas:** registros imutáveis visíveis exclusivamente à equipe administrativa e avaliadores (nunca exibidos ao candidato).
4. **Parecer Técnico (Interno):** permite **Salvar rascunho** (privado por usuário) ou **Registrar parecer** (versionado e imutável, com sugestão opcional de decisão). O parecer técnico **não** altera a decisão formal nem fica visível ao candidato.
5. **Julgamento formal (`Julgado`):** exige resultado (`Deferido`, `Deferido parcialmente`, `Indeferido` ou `Não conhecido`), fundamentação mínima de **20 caracteres** e caixa de confirmação. Bloqueado enquanto o recurso estiver em `Aguardando comparecimento`. Antes da publicação, é possível usar **Alterar / Reverter decisão** mediante motivo ≥ 10 caracteres.

## 3. Publicação (individual e em lote), retificação e efeitos

A separação entre **Julgar** e **Publicar** garante sigilo até o momento oficial definido no cronograma:

- **Publicar decisão (individual):** disponível somente em recursos `Julgados`; exige confirmação explícita. Altera o status para **`Decisão publicada`**, libera a fundamentação ao candidato e dispara notificação interna e e-mail (`RECURSO_DECISAO_PUBLICADA`).
- **Publicação em lote:** na tabela de **Recursos Recebidos**, selecione múltiplos protocolos `Julgados` e confirme a publicação em lote — cada protocolo é processado em transação isolada, reportando quantos foram publicados e quantos foram ignorados por divergência de versão.
- **Retificar decisão publicada (Ação crítica):** disponível apenas após `Decisão publicada`; exige motivo de retificação (≥ 10 caracteres), nova fundamentação (≥ 20 caracteres) e confirmação. Gera nova versão decisória pública e notifica novamente o candidato.
- **Efeitos da decisão (somente `Decisão publicada` com `Deferido` ou `Deferido parcialmente`):**
  - Registre um efeito informando **Tipo** (`Anulação de questão`, `Alteração de gabarito`, `Revisão de nota`, `Deferimento de inscrição`, `Deferimento de isenção`, `Atendimento especial`, `Ação afirmativa`, `Reclassificação` ou `Outro`), **Alcance** (`Individual` ou `Coletivo`) e **Módulo de destino** (`Prova`, `Avaliação Curricular`, `Inscrições`, `Pagamentos`, `Classificação` ou `Outro`).
  - Ciclo do efeito: **`Pendente`** → **`Aplicado`** (mediante referência do ato ≥ 3 caracteres e confirmação, visível ao candidato) ou **`Cancelado`** (motivo ≥ 10 caracteres, interno).
  - **Importante:** registrar o efeito formaliza a rastreabilidade; o ajuste numérico ou cadastral efetivo deve ser executado no módulo de destino (ex.: retificar nota em [Prova Teórica](prova-teorica.md) ou revisão pós-finalização em [Avaliação Curricular](avaliacao-curricular.md)) e, se aplicável, reprocessar a [Apuração de Resultados](apuracao-de-resultados.md).

## 4. Convocação presencial

- **Convocar:** disponível em recursos em tramitação sem convocação vigente; exige motivo (≥ 10 caracteres), local e data/hora futura (`America/Manaus`). Muda o recurso para **`Aguardando comparecimento`** e notifica o candidato (`RECURSO_CONVOCACAO`).
- **Reagendar / Cancelar:** exigem motivo ≥ 10 caracteres e notificam o candidato; cancelar restaura o status anterior.
- **Registrar comparecimento:** liberado a partir do dia agendado; registra `Compareceu` ou `Não compareceu` (ausência exige observação ≥ 10 caracteres e **não** indefere automaticamente o recurso) e retorna o protocolo para `Em análise`.

## Interface demonstrativa — Categorias de Recursos

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-recursos-categorias.html" data-src="../../../telas/administrador/admin-recursos-categorias.html" title="Categorias de Recursos" style="height: 860px;"></iframe>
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

- [Manual do Avaliador de Recursos](../../avaliador/recursos/index.md)
- [Área do Candidato: Recursos administrativos](../../candidato/etapas/recursos.md)
- [Apuração de Resultados](apuracao-de-resultados.md)

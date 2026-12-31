# Campanhas, Segmentação e Relatório de Resultados

A aba **Campanhas** do módulo **E-mails e Campanhas** permite planejar, segmentar, testar, enviar, agendar e acompanhar comunicações estruturadas para candidatos do AREMAM — como comunicados de calendário, avisos de prazo, orientações de prova ou convocações oficiais.

---

## Conhecendo a interface (Listagem e Construtor de Campanhas)

<div class="areman-tela" data-guia="admin-emails-campanha-segmentada" data-guia-titulo="Criação de Campanha Segmentada e Revisão Obrigatória">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-emails.html?aba=campanhas" data-src="../../../telas/administrador/admin-emails.html?aba=campanhas" title="Campanhas e Construtor de Campanhas" style="height: 880px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## 1. Listagem de campanhas e ações disponíveis

A listagem inicial apresenta quatro cartões de resumo (**Total Geral**, **Em Andamento**, **Concluídas** e **Rascunhos**), filtros por **Nome da campanha** e **Situação** (seleção múltipla) e a tabela **Campanhas Registradas**.

| Situação da campanha | Significado | Ação principal na listagem |
|---|---|---|
| **Rascunho** (`RASCUNHO`) | Campanha em preparação, ainda sem envio confirmado | **Continuar** (reabre o construtor de onde parou) |
| **Agendada** (`AGENDADA`) | Confirmada com data e horário futuros (fuso de Manaus) | **Ver relatório** (permite acompanhar e cancelar pendentes) |
| **Em envio** (`EM_ENVIO`) | Disparo em processamento ativo pela fila operacional | **Ver relatório** (exibe resultados parciais em andamento) |
| **Concluída** (`CONCLUIDA`) | Todos os envios foram processados | **Ver relatório** (painel consolidado de resultados) |
| **Com erros** (`COM_ERROS`) | Encerrada com uma ou mais falhas ou envios incertos | **Ver relatório** (exibe diagnóstico e reprocessamento seguro) |
| **Cancelada** (`CANCELADA`) | Cancelada manualmente antes da conclusão | **Ver relatório** / **Ver resultados** (preserva histórico do que já foi aceito) |

### Permissões na gestão de campanhas

- **Visualização (`comunicacao.view`):** permite consultar a listagem, abrir relatórios individuais, visualizar destinatários, eventos, conteúdo histórico e exportar relatórios (PDF, Excel e CSV).
- **Gestão (`comunicacao.manage`):** libera **Nova campanha**, edição e salvamento de rascunhos, envio de testes, confirmação de disparo, agendamento, cancelamento de pendentes, gestão de segmentos salvos, **Duplicar** campanha e reprocessamento de falhas elegíveis.
- **Dados sensíveis e cadastro de candidatos:** visualizar links de cadastro individual (**Ver cadastro**), selecionar dados reais de candidatos na pré-visualização/teste ou filtrar por **Cota** exige permissões específicas do perfil administrativo.

---

## 2. Novo construtor de campanhas (página própria em 3 etapas)

Ao clicar em **Nova campanha** (ou **Continuar** em um rascunho), o AREMAM abre o construtor em **página administrativa própria** — integrada ao menu lateral, à barra superior e ao caminho de navegação (*breadcrumbs*), sem abrir em modal.

Você pode avançar e retornar livremente entre as três etapas sem perder o que foi preenchido:

1. **1. Mensagem**
2. **2. Destinatários**
3. **3. Revisar e enviar**

---

### Etapa 1 — Mensagem

A primeira etapa é dividida entre o **painel lateral de configuração** e o **editor visual direto sobre o modelo do e-mail**.

#### Painel lateral

- **Nome da campanha** *(obrigatório)*: identificação interna exibida na listagem e nos relatórios (não aparece para o candidato).
- **Partir de um template** *(opcional)*: importa assunto e conteúdo de um template ativo de campanha para agilizar a redação, permitindo edição livre após clicar em **Usar**.
- **Assunto** *(obrigatório, até 200 caracteres)*: linha exibida na caixa de entrada do candidato, com contador de caracteres e alerta visual acima de 70 caracteres (para evitar cortes em celulares).
- **Pré-visualização (preheader)** *(opcional, até 160 caracteres)*: resumo curto exibido ao lado do assunto em aplicativos como Gmail e Outlook, com contador próprio.
- **Variáveis dinâmicas:** clique em qualquer chip disponível (`Nome`, `Protocolo`, `Processo`, `Edital`, `Programa`, `Instituição`, `Link do portal`, `Data`, `Sigla` e `E-mail`) para inserir o campo **exatamente na posição atual do cursor** no assunto, na pré-visualização ou no corpo da mensagem. Durante a edição, as variáveis aparecem destacadas visualmente sem poluir o e-mail final enviado ao candidato.
- **Blocos de conteúdo:** paleta para adicionar blocos abaixo do bloco selecionado ou ao final da mensagem.

#### Editor visual por blocos

Estão disponíveis **5 tipos de blocos**:

- **Título:** destaque principal da mensagem.
- **Texto:** parágrafos com formatação em **negrito**, **itálico**, **listas** e **links**.
- **Destaque:** caixa visual para avisos, prazos ou instruções importantes.
- **Botão:** chamada para ação com edição direta do rótulo e da URL (aceita endereços `https://`, `http://` ou a variável do portal `{{url}}`).
- **Divisor:** linha horizontal discreta para separar seções.

Em cada bloco, o administrador pode **editar diretamente**, **duplicar**, **reordenar** (subir ou descer) e **excluir**. Na barra superior do editor, é possível alternar entre:

- **Editar** e **Visualizar** (com dados fictícios de exemplo ou perfil autorizado);
- **Computador** e **Celular** (conferência responsiva).

!!! info "Cabeçalho e rodapé institucionais automáticos"
    O cabeçalho com a identidade institucional e o rodapé oficial são inseridos automaticamente pelo sistema no envio. Não duplique logotipo, assinatura institucional nem rodapé dentro dos blocos do corpo.

#### Salvamento automático e recuperação de rascunhos

As alterações são salvas automaticamente como rascunho no sistema, com indicador real no canto superior direito:

- **Alterações não salvas:** há edição pendente de envio ao servidor.
- **Salvando…:** gravação em andamento.
- **Rascunho salvo:** confirmação real recebida do servidor (com horário).
- **Falha ao salvar** ou **Rascunho desatualizado:** exibe alerta claro e botão para salvar novamente ou recarregar caso outra aba/sessão tenha editado a mesma campanha.

Você pode sair da página a qualquer momento e retomar a edição depois clicando em **Continuar** na listagem de campanhas.

---

### Etapa 2 — Destinatários

Na segunda etapa, selecione **quem recebe**, defina a **finalidade da mensagem** e acompanhe no painel lateral o **resumo real da audiência**.

#### As 4 modalidades de seleção

1. **Inscritos em um processo:** filtra candidatos com inscrição utilizando opções dependentes carregadas conforme sua escolha — **Processo seletivo**, **Edital**, **Programa**, **Situação da inscrição**, **Instituição**, **Situação financeira** e **Situação documental**.
2. **Todos os candidatos:** seleciona todos os candidatos com cadastro ativo elegíveis, **mesmo sem inscrição vinculada**, respeitando as preferências de comunicação e bloqueios técnicos.
3. **Pessoas específicas:** pesquisa candidatos por **nome completo**, **CPF**, **e-mail** ou **protocolo de inscrição**. Permite adicionar múltiplos destinatários, visualizar os selecionados em chips, remover individualmente e realizar novas pesquisas mantendo quem já foi selecionado.
4. **Regras avançadas:** construtor visual para combinar regras por **campo**, **operador** e **valor**, com suporte a **grupos de condições** e operadores lógicos **E** (todas as condições) e **OU** (qualquer uma das condições).

#### Campos disponíveis em Regras avançadas

| Grupo | Campos disponíveis |
|---|---|
| **Dados pessoais** | Nome completo, Tamanho do nome (letras), Quantidade de palavras no nome, Nome em desacordo com regras cadastrais, E-mail, Cidade, UF, Idade (anos), Utiliza nome social |
| **Cadastro** | Data de atualização cadastral, Cadastro incompleto, E-mail verificado |
| **Inscrição** | Processo seletivo, Edital, Programa, Instituição, Situação da inscrição, Cota <span class="doc-tag doc-tag--cond">Condicional</span>, Solicitação de isenção, Situação do pagamento, Situação documental, Situação da prova teórica, Situação da avaliação curricular, Local de prova, Sala de prova |
| **Comunicação** | Histórico de devolução de e-mail, Recebeu campanha anterior |

*Observação:* condições de **Inscrição** combinadas com **E** no mesmo grupo são avaliadas sobre a **mesma inscrição** do candidato, garantindo que as variáveis da mensagem (`{{protocolo}}`, `{{programa}}`, `{{processo}}`) correspondam exatamente à inscrição filtrada. O filtro de **Cota** fica disponível apenas para perfis com permissão de dados sensíveis.

#### Operadores por tipo de campo

- **Texto:** contém, não contém, começa com, termina com, é igual a, é diferente de, está vazio, não está vazio.
- **Número:** maior que, menor que, igual a, entre.
- **Lista / categoria:** é, não é.
- **Booleano (Sim/Não):** sim, não.
- **Data:** depois de, antes de, entre datas, nos últimos X dias, nunca.

#### Exemplos práticos de segmentação (dados fictícios)

- **Exemplo 1 — Revisão de nome incompleto em inscrições homologadas:**
  `Situação da inscrição` **é** `Homologada` **E** *(Grupo OU: `Quantidade de palavras no nome` **menor que** `2` **OU** `Nome em desacordo com regras cadastrais` **sim`)*.
- **Exemplo 2 — Lembrete para quem ainda não regularizou pagamento em edital específico:**
  Modalidade **Inscritos em um processo** → Processo *PSURM 2026 (Exemplo)* + Edital *01/2026* + Situação financeira *Pendente*.
- **Exemplo 3 — Aviso de prova apenas para candidatos alocados em um local específico que ainda não receberam comunicado anterior:**
  `Local de prova` **é** *Campus Central (Exemplo)* **E** `Recebeu campanha anterior` **não é** *Orientações Gerais — Prova Teórica*.

#### Segmentos salvos

Na modalidade **Regras avançadas**, você pode gerenciar **Segmentos salvos** para reutilizar combinações frequentes de filtros:

- **Salvar segmento:** grava a definição de regras com nome e descrição (sempre avaliando a base atualizada ao ser carregado, sem congelar uma lista antiga de pessoas).
- **Carregar segmento:** aplica instantaneamente os filtros na campanha em edição.
- **Editar**, **Duplicar** e **Excluir** (mediante confirmação).

#### Finalidade da mensagem

- **Informativa:** respeita integralmente a preferência de comunicação do candidato (quem desativou comunicados informativos não recebe).
- **Obrigatória do processo seletivo** *(etiquetada como `OBRIGATÓRIA` / `OPERACIONAL`)*: utilizada apenas quando há finalidade institucional legítima ligada à execução da seleção (convocações, retificações críticas, orientações de prova). Mesmo em mensagens obrigatórias, o sistema **mantém bloqueios técnicos** (e-mails inválidos e devoluções permanentes válidas).

#### Resumo dos destinatários (painel lateral)

Exibe em tempo real os números reais calculados sobre a base do sistema:

- **Total encontrado pelos filtros** e **Destinatários elegíveis**;
- **Exclusões detalhadas por motivo:** e-mails inválidos, restrições técnicas de entrega (hard bounce válido) e preferências de comunicação (opt-out em campanhas informativas);
- **Duplicidades eliminadas:** candidatos com múltiplas inscrições nos filtros recebem **apenas 1 mensagem** por campanha;
- **Amostra de destinatários** e botão **Ver lista de destinatários** (com paginação e pesquisa para conferência antes do envio).

---

### Etapa 3 — Revisar e enviar

A terceira etapa reúne todas as conferências obrigatórias antes da autorização do disparo:

- **Resumo da campanha:** nome, assunto, total elegível, finalidade e chips dos filtros aplicados, com atalhos **Editar** para voltar rapidamente às etapas anteriores.
- **Conferência automática (checklist):** diferencia **erros impeditivos** (que bloqueiam a confirmação, como assunto/conteúdo vazio, regra incompleta, variáveis desconhecidas, link inválido, audiência zerada ou provedor indisponível) de **avisos informativos** (como variáveis de inscrição quando parte da audiência não possui inscrição ou blocos vazios).
- **Pré-visualização fiel:** exibe remetente, assunto, pré-visualização, cabeçalho institucional, corpo e rodapé exatamente como o e-mail será entregue, com alternância **Computador / Celular** e seleção do perfil de visualização (dados fictícios ou destinatário específico quando autorizado).
- **Enviar teste:** abre o modal para informar até **5 endereços de e-mail** (separados por `Enter` ou vírgula), com atalho **+ Meu e-mail** e escolha dos dados de personalização. O assunto recebe automaticamente o prefixo **`[TESTE]`**, possui auditoria própria e **não entra nas estatísticas da campanha nem no histórico do candidato**.
- **Quando enviar:** escolha entre **Enviar agora** ou **Agendar** informando data e horário no fuso oficial **America/Manaus**.
- **Confirmação explícita e revalidação:** ao confirmar, o sistema revalida permissões, destinatários elegíveis e o contexto de inscrição usado nas variáveis. Caso a composição da audiência ou o contexto tenha mudado entre a revisão e o clique final, o sistema exibe o novo total e solicita nova confirmação — bloqueando duplo clique e disparos duplicados.

!!! important "Audiência histórica congelada"
    No momento da confirmação, a lista de destinatários e o conteúdo personalizado de cada mensagem são congelados na fila da campanha. Campanhas **agendadas** não incluem silenciosamente novos candidatos cadastrados depois da confirmação.

---

### Diagrama 10 — Ciclo Completo de Criação, Confirmação e Acompanhamento de Campanhas

<div class="areman-diagram">
  <div class="areman-diagram__caption">Diagrama 10 — Do construtor em 3 etapas à audiência congelada, disparo em fila e relatório de resultados</div>
  <div class="areman-diagram__scroll">
    <svg viewBox="0 0 840 260" role="img" aria-labelledby="dg-10-title dg-10-desc">
      <title id="dg-10-title">Fluxo Completo de Campanhas de E-mail</title>
      <desc id="dg-10-desc">Construtor em 3 etapas com salvamento automático de rascunho, 4 modalidades de segmentação e grupos E/OU, revisão com checklist e envio de teste, revalidação e congelamento da audiência na confirmação, agendamento no fuso de Manaus ou envio imediato na fila de prioridade baixa e consolidação no relatório individual em 3 abas.</desc>
      <defs>
        <marker id="dg-arr-10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <rect x="15" y="92" width="160" height="76" class="dg-box"/>
      <text x="95" y="117" text-anchor="middle" class="dg-text">Construtor (3 Etapas)</text>
      <text x="95" y="135" text-anchor="middle" class="dg-sub">Blocos + 4 modalidades</text>
      <text x="95" y="151" text-anchor="middle" class="dg-sub">Rascunho automático</text>

      <rect x="208" y="92" width="168" height="76" class="dg-box"/>
      <text x="292" y="117" text-anchor="middle" class="dg-text">Revisão e Confirmação</text>
      <text x="292" y="135" text-anchor="middle" class="dg-sub">Checklist + Envio de teste</text>
      <text x="292" y="151" text-anchor="middle" class="dg-sub">Revalidação da audiência</text>

      <rect x="412" y="22" width="186" height="72" class="dg-box-warn"/>
      <text x="505" y="47" text-anchor="middle" class="dg-text">AGENDADA (Opcional)</text>
      <text x="505" y="65" text-anchor="middle" class="dg-sub">Fuso America/Manaus</text>
      <text x="505" y="81" text-anchor="middle" class="dg-sub">Audiência já congelada</text>

      <rect x="412" y="160" width="186" height="76" class="dg-box-ok"/>
      <text x="505" y="185" text-anchor="middle" class="dg-text">Fila (Prioridade BAIXA)</text>
      <text x="505" y="203" text-anchor="middle" class="dg-sub">Conteúdo e público congelados</text>
      <text x="505" y="219" text-anchor="middle" class="dg-sub">Preserva Reserva Prioritária</text>

      <rect x="636" y="92" width="188" height="76" class="dg-box"/>
      <text x="730" y="117" text-anchor="middle" class="dg-text">Relatório da Campanha</text>
      <text x="730" y="135" text-anchor="middle" class="dg-sub">Entrega · Destinatários · Conteúdo</text>
      <text x="730" y="151" text-anchor="middle" class="dg-sub">PDF/XLSX/CSV · Reenvio seguro</text>

      <line x1="175" y1="130" x2="204" y2="130" class="dg-arrow" marker-end="url(#dg-arr-10)"/>
      <line x1="376" y1="114" x2="408" y2="58" class="dg-arrow" marker-end="url(#dg-arr-10)"/>
      <line x1="376" y1="146" x2="408" y2="196" class="dg-arrow" marker-end="url(#dg-arr-10)"/>
      <line x1="598" y1="58" x2="632" y2="114" class="dg-arrow" marker-end="url(#dg-arr-10)"/>
      <line x1="598" y1="196" x2="632" y2="146" class="dg-arrow" marker-end="url(#dg-arr-10)"/>
    </svg>
  </div>
</div>

*Alternativa textual:* No construtor em 3 etapas, o administrador redige a mensagem em blocos, segmenta o público em uma das 4 modalidades, revisa checklist/teste e confirma o envio (imediato ou agendado no fuso de Manaus). Ao confirmar, a audiência e o conteúdo ficam congelados na fila em prioridade baixa (sem consumir a Reserva Prioritária) e passam a ser acompanhados no Relatório da campanha.

---

## 3. Novo relatório individual de campanhas enviadas

Ao clicar em **Ver relatório** (ou **Ver resultados**) em qualquer campanha confirmada — inclusive campanhas ainda **Em envio** ou **Agendadas**, que apresentam resultados parciais —, o sistema abre o painel individual de resultados em página própria.

### Conhecendo a interface (Relatório da Campanha)

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-emails.html?aba=relatorio" data-src="../../../telas/administrador/admin-emails.html?aba=relatorio" title="Relatório Individual de Campanha de E-mail" style="height: 900px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (explore as 3 abas, filtros, gráficos, exportação e reprocessamento).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Cabeçalho e organização em 3 abas

O topo exibe o **nome da campanha**, o **administrador responsável pela confirmação** (quando registrado), as **datas e horários de confirmação e último processamento** (fuso `America/Manaus`), o **status atual**, o horário de **atualização dos indicadores** (com botão manual de atualização) e os botões **Duplicar**, **Exportar** e **Voltar às campanhas**.

O painel organiza-se em **3 abas**, carregando o conteúdo das abas seguintes sob demanda e preservando filtros ao alternar:

1. **Relatório de entrega** *(aba inicial)*
2. **Destinatários** *(com contador total de destinatários)*
3. **Conteúdo enviado**

---

### Aba 1 — Relatório de entrega

- **Indicadores principais interativos:** cartões de **Destinatários**, **Aceitos pelo provedor**, **Entregas confirmadas**, **Aberturas registradas**, **Falhas** e **Sem rastreio abertura**, além de marcadores condicionais (cliques, aguardando processamento, em processamento, aguardando confirmação, incertos e cancelados) exibidos apenas quando aplicáveis. Cada cartão possui ícone `?` explicando seu significado e base de cálculo; clicar em um cartão leva diretamente à aba **Destinatários** já filtrada.
- **Barra de distribuição das mensagens:** barra horizontal segmentada com categorias **mutuamente exclusivas** (a soma equivale sempre ao total de destinatários). Clicar em qualquer segmento ou item da legenda aplica o filtro correspondente na aba **Destinatários**.
- **Gráfico "Quando as mensagens saíram":** mostra a distribuição dos envios por intervalo de tempo (ajuste automático por **hora** em campanhas curtas ou por **dia** em campanhas mais longas, no fuso de Manaus) diferenciando os meios reais utilizados (**SendPulse REST API**, **SendPulse SMTP**, **SMTP institucional** e **failover**), com resumo de mensagens únicas, tentativas e retentativas e opção **Ver como tabela**.
- **Gráfico "Aberturas acumuladas":** evolução acumulada a partir do primeiro evento válido de abertura de cada mensagem rastreável, indicando o período analisado, o marco de 50% das aberturas (quando há volume suficiente) e a opção **Ver como tabela**. Quando a campanha não possui mensagens rastreáveis, exibe estado explicativo.
- **Por domínio de e-mail do destinatário:** agrupa os destinatários pelo domínio histórico do e-mail (*Gmail*, *Hotmail / Outlook / Live*, *Yahoo*, *iCloud*, *Proton Mail*, *Universidades* e *Outros domínios*), exibindo total, entregas confirmadas, minibarra de distribuição, falhas e taxa de abertura calculada exclusivamente sobre as mensagens rastreáveis daquele grupo. Clicar na linha filtra a aba **Destinatários** por aquele grupo.
- **Pontos de atenção:** gera automaticamente avisos baseados nos dados reais (mensagens sem rastreamento, aguardando confirmação, uso de failover, duração elevada, hard bounces, caixas cheias, erros de política/autenticação do remetente ou envios incertos), diferenciando sempre problemas do servidor/remetente de falhas do endereço do candidato.
- **Próximas ações:** atalhos contextuais com contagens reais (detalhados na seção 5).
- **Resumo do envio:** apresenta finalidade, destinatários congelados, chips dos critérios históricos aplicados (sem recalcular a audiência), tipo de envio (imediato ou agendado), datas de confirmação e processamento, duração, tentativas/retentativas, meios utilizados, acesso direto à fila e, quando a campanha ainda está em andamento, o botão **Cancelar envios pendentes**.
- **Falhas na entrega e envios incertos:** lista os registros com falha/incerto exibindo nome e e-mail históricos, motivo e classificação unificada, meio de envio, data/hora, tentativas, **Ver resposta do servidor** (recolhido por padrão e com dados sensíveis mascarados), **Eventos** e **Ver cadastro** (quando o candidato existir e o perfil possuir permissão), além do botão **Reenviar para as falhas**.

---

### Aba 2 — Destinatários

Lista exclusivamente os destinatários congelados na campanha (sem reconstruir a audiência sobre o cadastro atual):

- **Pesquisa** por **nome**, **e-mail** ou **protocolo de inscrição** (quando registrado);
- **Chips multi-seleção de situação** com contadores reais;
- **Filtros combináveis** por meio de envio, grupo de domínio, confirmação de entrega e abertura;
- **Ordenação**, **paginação** e seletor de quantidade por página;
- **Eventos:** carrega sob demanda a linha do tempo individual de tentativas e eventos daquela mensagem;
- **Exportar lista filtrada:** baixa todos os registros correspondentes aos filtros e ordenação ativos (não apenas a página atual) em **Excel (.xlsx)** ou **CSV (.csv)**.

!!! note "Integridade histórica dos destinatários"
    Alterações posteriores de nome ou e-mail no cadastro do candidato **não modificam** o nome e o endereço históricos exibidos no relatório de uma campanha já enviada.

---

### Aba 3 — Conteúdo enviado

Permite auditar com segurança a mensagem disparada na campanha:

- Exibe **assunto**, **pré-visualização (preheader)**, **remetente**, **datas de criação e confirmação** e **meios utilizados**.
- **Visualização somente leitura** com alternância **Computador / Celular**: scripts, navegação insegura e pixels/links de rastreamento são neutralizados na consulta administrativa para evitar falsas aberturas ou cliques.
- **Seleção de destinatário** *(quando autorizado)*: permite inspecionar a mensagem congelada gerada para um destinatário específico da campanha sem regenerar dados com o cadastro atual.
- **Campanhas antigas:** quando não existir uma cópia integral arquivada do HTML transmitido pelo provedor, o painel informa explicitamente que a visualização é uma **representação baseada no conteúdo histórico armazenado**.
- **Usar como base para nova campanha:** cria um novo rascunho no construtor com o conteúdo da campanha, sem alterar o histórico original.

---

## 4. Interpretação dos indicadores e transparência operacional

Para evitar leituras equivocadas sobre o alcance de uma campanha, utilize as definições oficiais abaixo:

| Indicador / Situação | Significado real |
|---|---|
| **Destinatários da campanha** | Unidades únicas de envio congeladas na confirmação (após deduplicação) |
| **Aguardando processamento** | Mensagens ainda na fila aguardando janela de cota ou horário agendado |
| **Em processamento** | Mensagens em transmissão ativa pelo processador da fila |
| **Aceitos pelo provedor** | Mensagens recebidas pelo transporte de e-mail para tráfego |
| **Entregas confirmadas** | Mensagens com confirmação efetiva de entrega (webhook/API SendPulse ou monitoramento SMTP/Exim) |
| **Aberturas registradas** | Mensagens únicas com pelo menos um evento de abertura rastreado (múltiplas aberturas da mesma mensagem contam apenas uma vez) |
| **Sem abertura registrada** | Mensagens entregues por transporte rastreável (SendPulse) sem evento de abertura registrado |
| **Sem rastreamento de abertura** | Mensagens enviadas por transporte que não disponibiliza pixel de abertura (como SMTP institucional) |
| **Aguardando confirmação** | Mensagens aceitas pelo transporte, ainda sem retorno conclusivo de entrega |
| **Falhas** | Mensagens com falha registrada no envio ou devolução definitiva na entrega |
| **Envios incertos** | Mensagens cujo resultado não pôde ser determinado com segurança (exigem conciliação) |
| **Cancelamentos** | Mensagens canceladas antes da conclusão do envio |
| **Tentativas e retentativas** | Total de tentativas executadas; retentativas nunca são contabilizadas como novos destinatários |

### Regras essenciais de leitura

- **Aceite pelo provedor ≠ Entrega confirmada:** ser aceito para tráfego não comprova que o servidor do destinatário recebeu a mensagem.
- **Entrega confirmada ≠ Leitura humana:** confirma apenas o recebimento pelo servidor de destino (a mensagem ainda pode cair em *Spam* ou *Promoções*).
- **Abertura registrada ≠ Comprovação de leitura humana:** sistemas automáticos de verificação de clientes de e-mail também podem disparar eventos de abertura.
- **Ausência de abertura ≠ Mensagem não lida:** bloqueio de imagens e recursos de privacidade impedem o registro de abertura mesmo quando o candidato leu o e-mail.
- **Ausência de rastreamento ≠ Ausência de entrega:** envios pelo **SMTP institucional** podem possuir **entrega confirmada** pelo monitoramento Exim mesmo não possuindo rastreamento de abertura.
- **Denominadores corretos:**
  - *Taxa de entrega confirmada* = entregas confirmadas divididas pelas mensagens submetidas ao transporte.
  - *Taxa de abertura* e *Taxa de cliques* = mensagens únicas com abertura (ou clique) divididas exclusivamente pelas mensagens elegíveis ao rastreamento (SendPulse). Quando não houver base elegível, o sistema exibe **Não disponível** (em vez de um `0%` fictício).
  - *Taxa de falha* = falhas divididas pelas mensagens submetidas ao transporte.

### Exemplo didático com números fictícios

Suponha uma campanha confirmada para **100 destinatários** (todos submetidos ao transporte):

- **70 mensagens** saíram pelo **SendPulse REST API** (rastreável) e foram aceitas: **68** tiveram entrega confirmada (**42** com abertura registrada e **26** sem abertura registrada) e **2** aguardam confirmação.
- **25 mensagens** saíram pelo **SMTP institucional** (sem rastreamento de abertura) e foram aceitas: **22** tiveram entrega confirmada pelo monitoramento Exim e **3** aguardam confirmação.
- **5 mensagens** falharam (**3** por caixa postal cheia e **2** por endereço inexistente).

Nesse cenário fictício, o relatório apresenta:

- **Destinatários:** 100 · **Aceitos pelo provedor:** 95 · **Entregas confirmadas:** 90 (90,0% de 100 submetidas — inclui as 22 entregas confirmadas via SMTP/Exim).
- **Aberturas registradas:** 42 → **Taxa de abertura: 60,0%** (calculada como 42 ÷ 70 mensagens elegíveis ao rastreamento, sem diluir a taxa com as 25 mensagens de SMTP).
- **Sem rastreamento de abertura:** 25 · **Falhas:** 5 (5,0% de 100 submetidas).

---

## 5. Próximas ações, duplicação e reprocessamento seguro de falhas

No card **Próximas ações** (e nos botões **Duplicar** e **Usar como base para nova campanha**), o relatório oferece fluxos seguros de continuidade:

- **Criar nova campanha por recorte histórico:** disponível para destinatários **sem abertura registrada**, **sem rastreamento de abertura** ou **sem confirmação de entrega**. A ação cria um **novo rascunho** pré-preenchido com base nos registros históricos da campanha — **nunca dispara automaticamente** e revalida as regras atuais de elegibilidade, preferências e bloqueios técnicos antes da nova confirmação.
- **Duplicar campanha:** cria um novo **Rascunho** copiando assunto, pré-visualização, blocos, finalidade e critérios de segmentação, sem copiar histórico de envios, eventos, confirmação ou agendamento antigos e sem alterar a campanha original.
- **Exportar destinatários:** gera planilha do grupo desejado para apoio operacional.
- **Reprocessar falhas elegíveis** *(botão **Reenviar para as falhas**)*: antes de recolocar qualquer registro na fila, o sistema exibe um diagnóstico completo com o **total de falhas**, quantas são **elegíveis** e os **motivos de impedimento**, exigindo justificativa operacional e confirmação explícita.

### O que pode e o que não pode ser reprocessado automaticamente

| Classificação da falha | Pode reprocessar? | Orientação operacional |
|---|---|---|
| **Soft bounce / Falha temporária** | **Sim** *(elegível)* | Pode ser reprocessada após intervalo adequado |
| **Caixa postal cheia** | **Sim** *(elegível)* | Pode ser reprocessada; se persistir, contatar candidato por outro canal |
| **Falha de infraestrutura / conexão** | **Sim** *(elegível)* | Reprocessar somente após normalizar conectividade |
| **Falha de autenticação / política do remetente** | **Sim** *(após correção)* | Corrigir credenciais, SPF/DKIM/DMARC ou DNS reverso antes de reprocessar; não atribuir a falha ao candidato |
| **Hard bounce (destinatário inexistente / rejeição permanente)** | **Não** *(bloqueado)* | Bloqueado automaticamente até atualização do e-mail ou entrega confirmada posterior |
| **Endereço inválido** | **Não** *(bloqueado)* | Corrigir o endereço no cadastro do candidato antes de novo envio |
| **Resultado incerto (`INCERTO`)** | **Não** *(bloqueado)* | Exige conciliação prévia junto ao provedor para evitar duplicidade |

!!! warning "Evite reenvios indiscriminados"
    Nunca reprocessse em massa sem conferir a classificação da falha. Caso todas as falhas estejam bloqueadas (por exemplo, apenas hard bounces), o sistema bloqueia o reprocessamento direto e oferece a criação de um **rascunho de revisão** para análise administrativa.

---

## 6. Exportações do relatório

O botão **Exportar** no topo do relatório (e **Exportar lista filtrada** na aba **Destinatários**) disponibiliza três formatos:

- **Relatório em PDF:** documento gerencial consolidado com identificação da campanha, data de emissão, indicadores, barra de situações, gráficos estáticos, distribuição por domínio, resumo dos meios de envio, resumo agregado de falhas e notas metodológicas. **Por privacidade (LGPD), não inclui por padrão a relação integral de dados pessoais dos destinatários.**
- **Destinatários em Excel (.xlsx):** planilha individual com destinatário histórico, e-mail, protocolo, situação, meio de envio, data de envio, confirmação de entrega, primeira abertura, tentativas e último evento.
- **Destinatários em CSV (.csv):** arquivo aberto compatível com outros sistemas, respeitando filtros e ordenação aplicados quando acionado em **Exportar lista filtrada**.

Todas as exportações registram auditoria, retratam o estado dos dados no momento da emissão e devem ser tratadas conforme as normas institucionais de proteção de dados pessoais (LGPD).

---

## Veja também

- [E-mails e Campanhas — Visão Geral e Fila, Histórico e Falhas](emails-e-campanhas.md)
- [Aba Templates — Editor, Variáveis e Versionamento](catalogo-eventos-e-modelos.md)
- [Configurações — Cotas, Janela de 60 Min e Reserva Prioritária](../administracao/cotas-e-reserva-prioritaria.md)
- [Configurações — Regras de E-mail e Prioridades](../administracao/regras-de-email.md)
- [Solução de Problemas — Comunicação](../solucao-de-problemas/procedimentos/comunicacao.md)

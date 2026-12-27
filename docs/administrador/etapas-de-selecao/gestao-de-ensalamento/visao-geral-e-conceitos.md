# Visão geral e conceitos

Antes de configurar sua primeira aplicação de prova, é fundamental compreender os conceitos que estruturam a **Gestão de Ensalamento** no AREMAN. Essa distinção evita erros operacionais, garante rastreabilidade institucional e protege a divulgação oficial dos locais de prova aos candidatos.

---

## 1. Finalidade da Gestão de Ensalamento

A Gestão de Ensalamento permite à comissão organizadora:

- Manter um **catálogo permanente** de escolas, universidades e salas físicas reutilizável em vários processos seletivos;
- Configurar **uma ou várias aplicações de prova** para o mesmo processo seletivo, inclusive ocorrendo na mesma data e horário com durações ou modalidades distintas;
- Aplicar regras claras e reproduzíveis de **ordenação, agrupamento e composição das salas**;
- Incorporar e respeitar **atendimentos especializados deferidos** (acessibilidade, mobilidade reduzida, sala individual, lactante e tempo adicional);
- **Simular e conferir** toda a distribuição antes de gravar qualquer alocação;
- **Publicar versões oficiais imutáveis**, emitir o **Cartão de Confirmação de Prova** na Área do Candidato com verificação pública de autenticidade e gerar **listas de presença, listas de porta e planilhas de apoio**.

---

## 2. Conceitos fundamentais

Compreender a diferença entre os termos abaixo é essencial para operar o módulo com segurança:

### Local de Prova × Aplicação de Prova (Ensalamento)

- **Local de Prova:** é o estabelecimento físico permanente (por exemplo, *Centro Educacional Amazonas Norte*), cadastrado uma única vez no catálogo **Locais de Prova** com endereço, orientações de acesso e salas físicas. Ele é reutilizado em quantos certames a instituição precisar.
- **Aplicação de Prova (Ensalamento):** é um evento específico de realização de prova vinculado a um processo seletivo, com data, turno, horários, editais, programas abrangidos e um conjunto escolhido de salas (por exemplo, *Prova Teórica — Acesso Direto — Manhã*).

### Catálogo permanente de salas × Utilização operacional das salas

- **Catálogo permanente de salas:** registra a estrutura real de cada sala física (identificação, bloco, andar, **capacidade física máxima**, acessibilidade e aptidão para atendimento especial).
- **Utilização operacional das salas:** ocorre dentro de cada aplicação (Etapa 2), quando a equipe define quantas carteiras daquela sala serão efetivamente usadas naquela prova (**capacidade operacional**), quantas ficarão guardadas como **reserva operacional** e eventuais **restrições** de programas, editais ou instituições.

### Candidato × Inscrição × Elegível × Alocado × Convocado oficialmente

| Conceito | Significado prático |
|---|---|
| **Candidato** | Pessoa física cadastrada na plataforma (pode possuir inscrições em diferentes processos ou editais). |
| **Inscrição** | Registro formal do candidato em um processo seletivo, edital e programa específico, identificado por protocolo. |
| **Candidato elegível** | Inscrição finalizada, **Homologada**, sem cancelamento efetivado, com situação financeira regular (paga, isenta ou gratuita) e pertencente ao processo, editais e programas abrangidos pela aplicação. |
| **Alocado (operacional)** | Candidato elegível que recebeu sala e ordem de assento na **Etapa 4** (trabalho interno da equipe, ainda invisível ao candidato). |
| **Convocado oficialmente** | Candidato registrado em uma **versão oficial publicada** na **Etapa 5**, com local, sala e horários congelados para emissão do Cartão de Confirmação e das listas oficiais. |

### Capacidade física × Capacidade operacional × Reserva operacional × Capacidade automática

| Indicador | Definição |
|---|---|
| **Capacidade física** | Limite real máximo de lugares suportados pela sala no catálogo de **Locais de Prova**. Nunca pode ser ultrapassado pela capacidade operacional. |
| **Capacidade operacional** | Total de vagas que a comissão decide utilizar naquela sala para uma aplicação específica (menor ou igual à capacidade física). |
| **Reserva operacional** | Quantidade de vagas dentro da capacidade operacional separada pela comissão para imprevistos, encaixes manuais autorizados ou demandas supervenientes. |
| **Capacidade automática** | Vagas efetivamente disponíveis para o motor de distribuição automática. Fórmula: `Capacidade automática = Capacidade operacional − Reserva operacional`. |

### Simulação × Distribuição

- **Simulação:** calcula uma proposta completa de alocação **sem gravar alterações**. Permite conferir sala por sala e candidato por candidato, testar regras e identificar pendências antes de assumir qualquer compromisso operacional.
- **Distribuição (Efetivação):** grava oficialmente as alocações operacionais na aplicação a partir de uma simulação válida e atualizada. Mesmo após distribuída, a aplicação continua **invisível aos candidatos** até a publicação oficial.

### Distribuição operacional × Publicação oficial

- **Distribuição operacional (Etapa 4):** é o ambiente de trabalho interno da equipe. Permite ajustes, encaixes, transferências e conferências sem expor informações parciais ao público.
- **Publicação oficial (Etapa 5):** congela o estado validado em uma **versão oficial imutável** (`v1`, `v2`, `v3`...), registrada no histórico com código de integridade e trilha de auditoria.

### Publicação oficial × Disponibilização dos cartões

!!! important "Operações independentes"
    **Publicar oficialmente o ensalamento** e **ativar a disponibilização dos Cartões de Confirmação de Prova** são operações distintas. Você pode publicar o ensalamento (`v1`) mantendo os cartões desativados para conferência interna e geração das listas oficiais, e só liberar o download na Área do Candidato na data e hora definidas pelo edital.

### Publicação Complementar × Retificação Oficial

- **Publicação Complementar:** utilizada quando há **apenas novos candidatos** adicionados após uma versão oficial (por exemplo, homologações tardias por recurso), **sem alterar** local, sala, horários ou atendimento de nenhum candidato já convocado anteriormente.
- **Retificação Oficial:** obrigatória sempre que houver **qualquer mudança que afete candidatos já convocados** (transferência de sala, remoção/desalocação, alteração de horário, data, orientações oficiais ou tempo adicional). Gera uma nova versão oficial e atualiza os cartões e a consulta de autenticidade.

---

## 3. Relação com os demais módulos do AREMAN

A Gestão de Ensalamento consome informações oficiais de outros módulos sem alterar indevidamente seus registros:

- **Processos Seletivos e Editais:** definem o certame e os editais abrangidos pela aplicação.
- **Programas / Residências:** permitem abranger todos os programas dos editais ou selecionar programas específicos para separar provas por modalidade e duração.
- **Instituições:** a **1ª instituição de preferência** escolhida pelo candidato na inscrição é utilizada quando a comissão opta por agrupar ou restringir salas por instituição.
- **Cronograma (Prova Teórica):** pré-preenche data e horários previstos na Etapa 1 sem modificar o cronograma cadastrado do processo; qualquer divergência exige justificativa registrada.
- **Inscrições, Pagamentos e Isenções:** definem a elegibilidade oficial em tempo real.
- **Recursos (Atendimento Especial):** decisões deferidas em solicitações ou recursos de atendimento especializado são consultadas automaticamente no modal de Atendimento Especializado.
- **Portal do Candidato e Autenticidade Pública:** exibem o Cartão de Confirmação em **Minhas Inscrições** e validam a autenticidade dos documentos emitidos.

---

## 4. Múltiplas aplicações e provas simultâneas no mesmo processo

Um mesmo processo seletivo — e até um mesmo edital — pode possuir **múltiplas aplicações de ensalamento**, inclusive na mesma data e no mesmo turno.

**Exemplo típico:**

- **Aplicação 1 — Prova Teórica (Acesso Direto):** programas de acesso direto, prova das **08h00 às 12h00** (4 horas), utilizando as salas 101 a 125.
- **Aplicação 2 — Prova Teórica (Pré-requisito e Ano Adicional):** programas de pré-requisito e ano adicional, prova das **08h00 às 09h00** (1 hora), utilizando as salas 201 a 210.

O sistema protege automaticamente a logística entre aplicações simultâneas verificando:

- **Conflito de sala física:** impede que a mesma sala seja ocupada em horários sobrepostos ou sem respeitar o **intervalo de preparo** e o **tempo adicional máximo** dos candidatos daquela sala;
- **Conflito de candidato:** impede que um mesmo candidato seja alocado simultaneamente em duas aplicações com janelas de horário conflitantes.

---

## 5. Fluxo completo da Gestão de Ensalamento

<div class="areman-flow" role="region" aria-label="Fluxo geral do módulo Gestão de Ensalamento">
  <div class="areman-flow__head">
    <p class="areman-flow__title">
      <span class="areman-flow__title-badge">Fluxo Geral</span>
      Ciclo operacional completo — clique em qualquer etapa para abrir o guia
    </p>
    <div class="areman-flow__legend">
      <span class="areman-flow__legend-item"><span class="areman-flow__dot areman-flow__dot--step"></span>Configuração</span>
      <span class="areman-flow__legend-item"><span class="areman-flow__dot areman-flow__dot--warn"></span>Conferência / Validação</span>
      <span class="areman-flow__legend-item"><span class="areman-flow__dot areman-flow__dot--ok"></span>Publicação e Entrega</span>
    </div>
  </div>
  <div class="areman-flow__track">
    <a class="areman-flow__node" href="../locais-de-prova-e-salas/">
      <div class="areman-flow__node-top"><span class="areman-flow__num">1</span><span class="areman-flow__tag">Catálogo</span></div>
      <p class="areman-flow__node-title">Locais de Prova e Salas</p>
      <p class="areman-flow__node-desc">Cadastrar estabelecimentos, endereços e salas físicas (individual ou em lote).</p>
      <span class="areman-flow__node-link">Abrir guia →</span>
    </a>
    <a class="areman-flow__node" href="../etapa-1-dados-da-aplicacao/">
      <div class="areman-flow__node-top"><span class="areman-flow__num">2</span><span class="areman-flow__tag">Etapa 1</span></div>
      <p class="areman-flow__node-title">Dados da Aplicação</p>
      <p class="areman-flow__node-desc">Processo, editais, abrangência de programas, modalidade, datas e horários.</p>
      <span class="areman-flow__node-link">Abrir guia →</span>
    </a>
    <a class="areman-flow__node" href="../etapa-2-locais-e-salas/">
      <div class="areman-flow__node-top"><span class="areman-flow__num">3</span><span class="areman-flow__tag">Etapa 2</span></div>
      <p class="areman-flow__node-title">Seleção de Salas</p>
      <p class="areman-flow__node-desc">Vincular salas, ajustar capacidade operacional/reservas e checar conflitos.</p>
      <span class="areman-flow__node-link">Abrir guia →</span>
    </a>
    <a class="areman-flow__node" href="../etapa-3-regras-de-distribuicao/">
      <div class="areman-flow__node-top"><span class="areman-flow__num">4</span><span class="areman-flow__tag">Etapa 3</span></div>
      <p class="areman-flow__node-title">Regras de Distribuição</p>
      <p class="areman-flow__node-desc">Ordenação, agrupamento, composição condicionada e restrições por sala.</p>
      <span class="areman-flow__node-link">Abrir guia →</span>
    </a>
    <a class="areman-flow__node areman-flow__node--warn" href="../atendimento-especializado/">
      <div class="areman-flow__node-top"><span class="areman-flow__num">5</span><span class="areman-flow__tag">Pré-requisito</span></div>
      <p class="areman-flow__node-title">Atendimento Especializado</p>
      <p class="areman-flow__node-desc">Conferir solicitações das inscrições e incorporar benefícios deferidos.</p>
      <span class="areman-flow__node-link">Abrir guia →</span>
    </a>
    <a class="areman-flow__node areman-flow__node--warn" href="../etapa-4-simulacao-e-distribuicao/">
      <div class="areman-flow__node-top"><span class="areman-flow__num">6</span><span class="areman-flow__tag">Etapa 4</span></div>
      <p class="areman-flow__node-title">Simulação, Conferência e Distribuição</p>
      <p class="areman-flow__node-desc">Simular sem gravar, conferir em 2 abas, executar e fazer ajustes pontuais.</p>
      <span class="areman-flow__node-link">Abrir guia →</span>
    </a>
    <a class="areman-flow__node areman-flow__node--ok" href="../etapa-5-revisao-e-publicacao/">
      <div class="areman-flow__node-top"><span class="areman-flow__num">7</span><span class="areman-flow__tag">Etapa 5</span></div>
      <p class="areman-flow__node-title">Validação e Publicação Oficial</p>
      <p class="areman-flow__node-desc">Executar Validação Pré-Publicação e emitir versão oficial imutável (v1).</p>
      <span class="areman-flow__node-link">Abrir guia →</span>
    </a>
    <a class="areman-flow__node areman-flow__node--ok" href="../cartao-de-confirmacao-de-prova/">
      <div class="areman-flow__node-top"><span class="areman-flow__num">8A</span><span class="areman-flow__tag">Candidato</span></div>
      <p class="areman-flow__node-title">Disponibilização dos Cartões</p>
      <p class="areman-flow__node-desc">Ativar ou agendar a emissão do Cartão em PDF na Área do Candidato.</p>
      <span class="areman-flow__node-link">Abrir guia →</span>
    </a>
    <a class="areman-flow__node areman-flow__node--ok" href="../relatorios-e-exportacoes/">
      <div class="areman-flow__node-top"><span class="areman-flow__num">8B</span><span class="areman-flow__tag">Logística</span></div>
      <p class="areman-flow__node-title">Relatórios e Exportações</p>
      <p class="areman-flow__node-desc">Listas de Presença/Porta (PDF/ZIP), Planilha Geral e Mapa de Ocupação.</p>
      <span class="areman-flow__node-link">Abrir guia →</span>
    </a>
    <a class="areman-flow__node areman-flow__node--decision" href="../alteracoes-apos-a-publicacao/">
      <div class="areman-flow__node-top"><span class="areman-flow__num">9</span><span class="areman-flow__tag">Pós-publicação</span></div>
      <p class="areman-flow__node-title">Gestão Pós-Publicação</p>
      <p class="areman-flow__node-desc">Complementar, Retificação Oficial (v2+), Suspensão, Restabelecimento ou Cancelamento.</p>
      <span class="areman-flow__node-link">Abrir guia →</span>
    </a>
  </div>
</div>

### Distinção visual: Distribuição × Publicação × Disponibilização dos Cartões

<div class="areman-flow__pillars" role="region" aria-label="Comparação entre distribuição operacional, publicação oficial e disponibilização dos cartões">
  <div class="areman-flow__node">
    <div class="areman-flow__node-top"><span class="areman-flow__num">A</span><span class="areman-flow__tag">Interno</span></div>
    <p class="areman-flow__node-title">Distribuição Operacional (Etapa 4)</p>
    <p class="areman-flow__node-desc">Grava salas e ordem internamente para conferência da equipe. <strong>Ainda invisível aos candidatos</strong> e não emite listas presenciais oficiais.</p>
  </div>
  <div class="areman-flow__node areman-flow__node--ok">
    <div class="areman-flow__node-top"><span class="areman-flow__num">B</span><span class="areman-flow__tag">Oficial imutável</span></div>
    <p class="areman-flow__node-title">Publicação Oficial (Etapa 5)</p>
    <p class="areman-flow__node-desc">Congela a versão oficial (<code>v1</code>, <code>v2</code>...) com código de integridade e habilita Listas de Presença/Porta. <strong>Não libera os cartões automaticamente.</strong></p>
  </div>
  <div class="areman-flow__node areman-flow__node--decision">
    <div class="areman-flow__node-top"><span class="areman-flow__num">C</span><span class="areman-flow__tag">Área do Candidato</span></div>
    <p class="areman-flow__node-title">Disponibilização dos Cartões</p>
    <p class="areman-flow__node-desc">Ato próprio na Etapa 5 com data/hora inicial e encerramento opcional (<code>America/Manaus</code>), liberando o PDF em <strong>Minhas Inscrições</strong>.</p>
  </div>
</div>

---

## 6. Permissões e responsabilidades por perfil {#permissoes-e-responsabilidades-por-perfil}

Todas as ações do módulo são validadas pelo servidor conforme o perfil do usuário e o escopo de processos atribuídos (`Apenas processos atribuídos`, quando aplicável ao perfil):

| Atividade / Permissão | Administrador (padrão) | Gestor de Processo (padrão) | Operador (padrão) | Avaliador / Analista de Recursos / Candidato |
|---|:---:|:---:|:---:|:---:|
| Consultar Locais de Prova e salas | Sim | Sim | Somente se concedido | Sem acesso |
| Cadastrar, editar e inativar Locais de Prova e salas | Sim | Somente se concedido | Não | Sem acesso |
| Consultar ensalamentos, conferência e mapa de ocupação | Sim | Sim *(no seu escopo)* | Somente se concedido | Sem acesso |
| Criar rascunho de ensalamento | Sim | Sim *(no seu escopo)* | Não | Sem acesso |
| Editar Etapas 1–3 e gerenciar Atendimento Especial | Sim | Sim *(no seu escopo)* | Não | Sem acesso |
| Simular, executar distribuição (inicial/complementar) e encaixes | Sim | Sim *(no seu escopo)* | Não | Sem acesso |
| Executar redistribuição operacional | Sim | Sim *(no seu escopo)* | Não | Sem acesso |
| Publicar oficialmente (inicial/complementar) e ativar cartões | Sim | Sim *(no seu escopo)* | Não | Sem acesso |
| Emitir **Publicação Parcial Excepcional** | Sim | Somente se delegada | Não | Sem acesso |
| Emitir **Retificação Oficial** | Sim | Sim *(no seu escopo)* | Não | Sem acesso |
| **Suspender** cautelarmente a aplicação | Sim | Sim *(no seu escopo)* | Não | Sem acesso |
| **Restabelecer** aplicação suspensa | Sim | Somente se delegada | Não | Sem acesso |
| **Cancelar** definitivamente a aplicação | Sim | Somente se delegada | Não | Sem acesso |
| Exportar relatórios e listas (PDF, ZIP e Excel) | Sim | Sim *(no seu escopo)* | Não | Sem acesso |

!!! note "Auditoria e justificativas obrigatórias"
    Todas as operações sensíveis — divergência em relação ao cronograma, redistribuição, desalocação, incorporação/revogação de atendimento especial, publicação parcial, retificação, suspensão, restabelecimento, cancelamento e liberação de cartões — são registradas na **Auditoria do Sistema** com usuário responsável, data/hora e justificativa administrativa. Quando uma aplicação é **Cancelada**, todas as ações de edição, distribuição e publicação ficam definitivamente bloqueadas.

## Próximo passo

Comece preparando a infraestrutura física em [Locais de Prova e Salas](locais-de-prova-e-salas.md).

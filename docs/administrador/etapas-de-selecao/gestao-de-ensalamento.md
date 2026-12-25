# Gestão de Ensalamento

## Visão geral

O módulo **Gestão de Ensalamento** organiza a infraestrutura física e a distribuição nominal de candidatos para a realização de provas presenciais. Ele reúne dois submódulos no menu **Etapas de Seleção → Gestão de Ensalamento**:

- **Locais de Prova** (`/admin/locais-prova`): catálogo reutilizável de escolas, universidades ou prédios e suas respectivas salas físicas.
- **Ensalamento** (`/admin/ensalamento`): configuração da aplicação em assistente de 5 etapas, simulação, distribuição determinística, atendimento especial operacional, publicação versionada, liberação do Cartão de Confirmação de Prova e relatórios operacionais.

## Como acessar

No menu lateral esquerdo, expanda **Etapas de Seleção → Gestão de Ensalamento** e escolha:

- **Ensalamento** (requer `ensalamento.view`; criação, edição, distribuição, publicação, retificação, suspensão, cancelamento e exportação seguem permissões específicas e respeitam o escopo `processos.own_only`).
- **Locais de Prova** (requer `locais_prova.view`; cadastro, edição, salas e inativação exigem `locais_prova.manage`).

---

## 1. Catálogo de Locais de Prova e Salas

Em **Locais de Prova**, a equipe mantém o cadastro reutilizável dos locais que poderão ser vinculados a diferentes processos seletivos e aplicações:

- **Dados do local:** nome, identificação, endereço completo, referências de acesso e situação (`Ativo` ou `Inativo`).
- **Salas físicas:** identificação, bloco, andar, capacidade física máxima e atributos operacionais de compatibilidade (**Acessibilidade física**, **Sala individual** e **Atendimento a lactantes**).
- **Preservação histórica:** locais ou salas já utilizados em aplicações são inativados sem exclusão física, preservando o histórico de ensalamentos anteriores.

---

## 2. Assistente de Ensalamento (5 etapas)

Ao clicar em **Novo Ensalamento** ou editar uma aplicação, o assistente organiza o trabalho em **5 etapas**:

### Etapa 1 — Dados da Aplicação

Define o escopo e o cronograma da aplicação:

- **Processo Seletivo**, **Nome da Aplicação** e **Modalidade da Prova** (campo configurável por aplicação, como *Acesso Direto* ou *Pré-requisito e Ano Adicional*).
- **Editais Abrangidos:** um ou mais editais do processo selecionado.
- **Abrangência de Programas:**
  - **Todos os programas dos editais selecionados** (`TODOS`): engloba integralmente os programas vinculados aos editais escolhidos.
  - **Programas específicos selecionados** (`PROGRAMAS_SELECIONADOS`): exige a marcação de pelo menos um programa válido vinculado aos editais. Uma seleção vazia **nunca** é interpretada como todos os programas. Esse modo permite criar **múltiplas aplicações simultâneas no mesmo edital** com programas, modalidades e durações de prova distintos (por exemplo, provas de 08h00 às 12h00 e de 08h00 às 09h00 na mesma data).
- **Data, turno e horários:** pré-preenchidos a partir do cronograma da Prova Teórica quando disponível (com possibilidade de ajuste justificado), contemplando **Abertura dos portões**, **Fechamento dos portões**, **Início da prova**, **Término regular** e **Intervalo de preparo entre aplicações** na mesma sala.

### Etapa 2 — Locais e Salas

Seleciona os locais e salas físicas que participarão da aplicação:

- Para cada sala vinculada, informa-se a **capacidade operacional** (respeitando o limite físico da sala) e eventual **reserva operacional de vagas**.
- O sistema verifica automaticamente **conflitos de sala** considerando data, horário, tempo adicional e intervalo de preparo entre aplicações.
- **Restrições operacionais por sala:** é possível vincular programas, editais ou instituições específicas a uma sala. Quando a composição estiver em **Salas exclusivas por programa**, informar **dois ou mais programas** nas restrições de uma mesma sala autoriza explicitamente o **compartilhamento controlado** dessa sala entre aqueles programas menores.

### Etapa 3 — Regras de Distribuição

Define os critérios determinísticos do motor de distribuição e exibe a prévia consolidada de elegíveis × capacidade:

- **Ordenação:** ordem alfabética (com opção de **priorizar o nome social**, quando informado) ou por protocolo.
- **Agrupamento:** sem agrupamento, por programa, por edital ou pela primeira preferência de instituição.
- **Composição das salas (condicionada ao agrupamento):** o seletor exibe automaticamente apenas as composições compatíveis com o agrupamento escolhido (por exemplo, **Salas exclusivas por Programa** somente quando o agrupamento é **Por Programa**, preservando sempre a opção sequencial/mista e dividindo automaticamente programas grandes entre múltiplas salas).

### Etapa 4 — Simulação, Distribuição e Conferência

Central operacional para distribuir, conferir e ajustar alocações antes da publicação:

- **Atendimento Especial integrado ao universo da aplicação:** exibe um resumo com solicitações no universo, atendimentos deferidos, incorporados, deferidos ainda não incorporados, incompatibilidades de sala e candidatos com tempo adicional, com o botão **Gerenciar Atendimento Especial** acessível diretamente na Etapa 4. Ao abrir o modal, o sistema consulta automaticamente as solicitações das inscrições abrangidas e os recursos deferidos de atendimento especial (com indicadores, filtros, importação individual, confirmação administrativa fundamentada quando não há parâmetros estruturados e botão **Importar Atendimentos Deferidos** em lote). O cadastro operacional permanece independente de cotas PcD (nunca inferido por cota nem por dados clínicos/CID). Enquanto houver atendimentos deferidos elegíveis ainda não incorporados, simulações preliminares continuam disponíveis com aviso, mas a **execução definitiva e a publicação oficial permanecem bloqueadas**.
- **Simulação somente leitura e Conferência da Simulação (2 abas):** calcula a distribuição em memória sem gravar alterações e oferece o modal **Conferência da Simulação** dividido em duas abas:
  - **Resumo por Sala:** local, bloco, andar, sala, capacidade física/operacional, propostos, preservados, vagas disponíveis, percentual de ocupação, composição por programa, quantidade de atendimentos especiais e horário máximo previsto de término. Clicar em uma sala abre diretamente a aba de candidatos filtrada para aquela sala.
  - **Candidatos:** tabela paginada com busca por nome/protocolo e filtros por programa, local, sala e atendimento especial, exibindo ordem na sala, atendimento operacional, tempo adicional e horário individual de término.
- **Execução determinística:** suporta **Distribuição Inicial**, **Distribuição Complementar** (para novos elegíveis sem mexer nos já alocados) e **Redistribuição Operacional** (com justificativa). Para volumes maiores, o processamento ocorre automaticamente em segundo plano (fila) com acompanhamento de progresso em tela.
- **Conferência e ajustes pontuais:** consulta por sala ou por candidato, pendências, encaixe automático ou manual, transferência entre salas, uso autorizado de vagas reservadas e desalocação controlada.

### Etapa 5 — Revisão e Publicação

Controla o ciclo oficial de divulgação com **versionamento imutável** e trilha de auditoria:

- **Publicação Oficial Inicial e Inclusão Complementar:** congela o snapshot oficial da versão com código de integridade e disponibiliza o **Cartão de Confirmação de Prova** na Área do Candidato.
- **Publicação Parcial Excepcional** <span class="doc-tag doc-tag--cond">Condicional</span>: bloqueada por padrão; exige permissão específica (`ensalamento.publish_partial`), confirmação explícita e justificativa obrigatória quando ainda existem elegíveis não alocados, sem jamais convocar candidatos inelegíveis.
- **Retificação Oficial:** gera nova versão oficial imutável preservando todo o histórico anterior.
- **Suspensão Cautelar, Restabelecimento e Cancelamento:** permite suspender temporariamente a disponibilização dos cartões (com revalidação obrigatória antes de restabelecer) ou cancelar definitivamente a aplicação (estado terminal).

---

## 3. Relatórios Operacionais e Exportações

Na página de **Relatórios** da aplicação (`/admin/ensalamento/{ensalamento}/relatorios`), estão disponíveis:

1. **Mapa de Ocupação das Salas (tela e XLSX — 17 colunas):**
   - Organizado por **Local**, **Bloco**, **Andar** e **Sala**, com capacidade física/operacional, vagas reservadas, ocupação e **Composição por Programa**.
   - Distingue claramente a **composição operacional atual** da **composição da versão oficial publicada**, sem misturar versões nem duplicar candidatos.
2. **Planilha Geral de Ensalamento (XLSX — 26 colunas):**
   - Exportação em streaming contendo protocolo/número de inscrição, nome de exibição (respeitando o nome social), CPF mascarado, programa, **modalidade da prova**, local, bloco, andar, sala, ordem na sala, **abertura dos portões**, **fechamento dos portões**, **início da prova**, **término regular**, **tempo adicional (min)** e **término individual**.
   - Por segurança e LGPD, a planilha **não** inclui nome civil separado, CPF completo, modalidade de cota nem dados clínicos.
   - **Exportar somente convocados oficiais válidos** <span class="doc-tag doc-tag--cond">Condicional</span>: disponível sobre a fonte **Versão Oficial Publicada** (quando a aplicação estiver publicada ou retificada vigente), filtra automaticamente apenas candidatos convocados que permanecem elegíveis no momento da geração — opção indicada para entrega ao responsável pela operação externa da prova.
3. **Listas de Presença por Sala e Identificação de Portas (PDF / ZIP):**
   - Geradas exclusivamente a partir da versão oficial publicada vigente, em PDF individual (1 sala) ou pacote ZIP consolidado (múltiplas salas, com processamento assíncrono retomável para grandes volumes).
4. **Candidatos Não Alocados (tela e XLSX):**
   - Lista elegíveis ainda pendentes de alocação para conferência antes da publicação.

!!! note "Limites de escopo do módulo"
    O módulo de Gestão de Ensalamento **não** gera cartão-resposta, **não** gerencia cadastro ou distribuição de fiscais de sala e **não** realiza integração via API com sistemas externos. Para a operação externa, utilize a **Planilha Geral de Ensalamento (XLSX)** e o **Mapa de Ocupação das Salas**.

---

## Veja também

- [Prova Teórica](prova-teorica.md)
- [Entenda os status do sistema](../status/entenda-os-status.md)
- [Área do Candidato: Minhas Inscrições e Cartão de Confirmação](../../candidato/inscricao/acompanhamento-e-comprovante.md)
- [Portal Público: Autenticidade de Documentos](../../portal/autenticidade-de-documentos.md)

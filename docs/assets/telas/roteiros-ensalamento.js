/**
 * Manual AREMAN — Roteiros Declarativos de Treinamento Guiado do Módulo Gestão de Ensalamento
 * Carregado sob demanda pelo adaptador-tela.js exclusivamente quando ?guia=ens-* está ativo.
 * Reutiliza 100% o motor compartilhado (treinamento-guiado.js).
 */
(function () {
  'use strict';

  const R = window.AREMAN_ROTEIROS_GUIADOS || {};

  R['ens-locais'] = {
    area: 'administrador',
    titulo: 'Catálogo e Cadastro de Locais de Prova e Salas',
    passos: [
      {
        id: 'locais-kpis',
        titulo: 'Acompanhe os indicadores do catálogo',
        instrucao: 'Observe os 4 cartões do topo: Locais Cadastrados, Locais Ativos, Salas Ativas e Capacidade Física Total.',
        porque: 'O catálogo é reutilizável em vários processos seletivos. Inativar um local preserva o histórico de provas anteriores.',
        selector: '[data-guia-alvo="kpis-locais"]',
        tipo: 'observe'
      },
      {
        id: 'locais-abrir-novo',
        titulo: 'Inicie um novo Local de Prova',
        instrucao: 'Clique em "Novo Local de Prova" para abrir o assistente de cadastro em 3 etapas.',
        porque: 'O assistente organiza dados do estabelecimento, cadastro de salas (em lote ou individual) e revisão final antes de gravar.',
        selector: '[data-guia-alvo="btn-novo-local"]',
        tipo: 'click'
      },
      {
        id: 'locais-preencher-nome',
        titulo: 'Informe o nome oficial do estabelecimento',
        instrucao: 'Digite um nome fictício para o estabelecimento (ex.: Faculdade Modelo Norte) e clique em "Próximo".',
        porque: 'Esse nome aparecerá na seleção da Etapa 2, nas listas de sala e no Cartão de Confirmação de Prova do candidato.',
        selector: '[data-guia-alvo="input-local-nome"]',
        tipo: 'input',
        valorDemo: 'Faculdade Modelo Norte'
      },
      {
        id: 'locais-buscar-cep',
        titulo: 'Preencha o endereço com consulta de CEP',
        instrucao: 'Clique em "Buscar" ao lado do CEP para simular o preenchimento automático do endereço (com opção de edição manual).',
        porque: 'A consulta agiliza o preenchimento de logradouro, bairro, município e UF sem bloquear o cadastro caso o CEP não seja encontrado.',
        selector: '[data-guia-alvo="btn-buscar-cep"]',
        tipo: 'click'
      },
      {
        id: 'locais-ir-salas',
        titulo: 'Avance para a Etapa 2 — Salas Físicas',
        instrucao: 'Clique em "Avançar" para configurar as salas físicas deste estabelecimento.',
        porque: 'Cada local pode reunir até 150 salas por operação, com capacidade física de até 5.000 lugares por sala.',
        selector: '[data-guia-alvo="btn-local-avancar"]',
        tipo: 'click'
      },
      {
        id: 'locais-gerar-lote',
        titulo: 'Gere salas em lote na prévia editável',
        instrucao: 'Clique em "Gerar Salas na Prévia" para criar 3 salas de uma vez com bloco, andar, capacidade e acessibilidade.',
        porque: 'A prévia editável permite ajustar individualmente a capacidade física ou marcar "Permite atendimento especial" em salas específicas antes de salvar.',
        selector: '[data-guia-alvo="btn-gerar-lote"]',
        tipo: 'click'
      },
      {
        id: 'locais-ir-revisao',
        titulo: 'Avance para a Etapa 3 — Revisão',
        instrucao: 'Clique em "Avançar" para revisar o resumo completo do estabelecimento e das salas.',
        porque: 'A revisão consolida a quantidade de salas e a capacidade física total antes da gravação definitiva.',
        selector: '[data-guia-alvo="btn-local-avancar"]',
        tipo: 'click'
      },
      {
        id: 'locais-salvar',
        titulo: 'Confirme e salve o Local de Prova',
        instrucao: 'Clique em "Confirmar e Salvar Local" para incluir o novo estabelecimento no catálogo demonstrativo.',
        porque: 'Uma vez ativo no catálogo, o local fica imediatamente disponível para ser vinculado na Etapa 2 de qualquer ensalamento.',
        selector: '[data-guia-alvo="btn-salvar-local"]',
        tipo: 'click'
      }
    ],
    resumoConclusao: [
      'Você percorreu todas as 3 etapas do cadastro de Locais de Prova (Dados/CEP, Salas em Lote/Prévia e Revisão).',
      'O novo estabelecimento e suas salas já aparecem na listagem com indicadores recalculados automaticamente.'
    ]
  };

  R['ens-listagem'] = {
    area: 'administrador',
    titulo: 'Listagem Administrativa de Ensalamentos',
    passos: [
      {
        id: 'list-kpis',
        titulo: 'Confira os 4 indicadores operacionais',
        instrucao: 'Observe os cartões de Aplicações Cadastradas, Em Configuração (Rascunho), Distribuídas e Publicadas.',
        porque: 'Permitem visualizar rapidamente o estágio de todas as aplicações de prova do processo seletivo.',
        selector: '[data-guia-alvo="kpis-ensalamento"]',
        tipo: 'observe'
      },
      {
        id: 'list-filtros',
        titulo: 'Utilize os filtros sob demanda',
        instrucao: 'Observe a barra de busca por nome/modalidade e o filtro por situação da aplicação.',
        porque: 'Em certames com múltiplas modalidades simultâneas (ex.: 4h e 1h), os filtros isolam rapidamente cada aplicação.',
        selector: '[data-guia-alvo="filtros-ensalamento"]',
        tipo: 'observe'
      },
      {
        id: 'list-tabela',
        titulo: 'Identifique as ações permitidas por situação',
        instrucao: 'Compare as ações disponíveis na linha de uma aplicação "Publicado", "Distribuído" e "Rascunho".',
        porque: 'Editar e Cancelar rascunho existem apenas em Rascunho; após distribuída ou publicada, as alterações seguem fluxos controlados nas Etapas 4 e 5.',
        selector: '[data-guia-alvo="tabela-ensalamentos"]',
        tipo: 'observe'
      },
      {
        id: 'list-novo',
        titulo: 'Inicie um Novo Ensalamento',
        instrucao: 'Clique em "Novo Ensalamento" para abrir a Etapa 1 do assistente de configuração.',
        porque: 'Cada aplicação de prova com duração, data ou escopo distinto deve ser configurada como um ensalamento próprio.',
        selector: '[data-guia-alvo="btn-novo-ensalamento"]',
        tipo: 'click'
      }
    ],
    resumoConclusao: [
      'Você conferiu os indicadores, filtros e as restrições de ações conforme a situação de cada ensalamento.',
      'Também viu como iniciar uma nova aplicação no assistente de 5 etapas.'
    ]
  };

  R['ens-etapa1'] = {
    area: 'administrador',
    titulo: 'Etapa 1 — Dados da Aplicação e Modalidades',
    passos: [
      {
        id: 'e1-nome',
        titulo: 'Identifique o nome e a modalidade da prova',
        instrucao: 'Observe o campo "Nome da Aplicação" e "Modalidade da Prova" (que identifica o tipo/duração da prova, não a cota).',
        porque: 'A Modalidade da Prova aparece na Planilha Geral, nos relatórios e no Cartão de Confirmação de Prova.',
        selector: '[data-guia-alvo="etapa1-modalidade"]',
        tipo: 'observe'
      },
      {
        id: 'e1-preset',
        titulo: 'Compare duas modalidades com durações diferentes',
        instrucao: 'Clique em "Exemplo: Pré-Requisito (1h)" para ver a mudança automática de edital, programas selecionados e horários (08:00 às 09:00).',
        porque: 'No mesmo dia e horário inicial, programas de 4h e de 1h devem ser separados em aplicações distintas para preservar horários e cartões corretos.',
        selector: '[data-guia-alvo="btn-preset-prerequisito"]',
        tipo: 'click'
      },
      {
        id: 'e1-abrangencia',
        titulo: 'Confira a Abrangência de Programas',
        instrucao: 'Veja o seletor "Todos os programas" × "Programas selecionados" e o contador instantâneo de candidatos elegíveis.',
        porque: 'No modo "Programas selecionados", é obrigatório escolher ao menos um programa; seleção vazia nunca é interpretada como "Todos".',
        selector: '[data-guia-alvo="etapa1-abrangencia"]',
        tipo: 'observe'
      },
      {
        id: 'e1-horarios',
        titulo: 'Verifique portões, prova e intervalo de preparo',
        instrucao: 'Confira os horários de abertura/fechamento de portões, início/término da prova e intervalo de preparo (padrão 30 min).',
        porque: 'Todos os horários seguem o fuso oficial America/Manaus e são usados no detector de conflitos entre aplicações.',
        selector: '[data-guia-alvo="etapa1-horarios"]',
        tipo: 'observe'
      },
      {
        id: 'e1-salvar',
        titulo: 'Valide e salve a Etapa 1',
        instrucao: 'Clique em "Salvar e Validar Etapa 1" para confirmar as regras de consistência.',
        porque: 'O sistema valida editais, programas selecionados, cronograma e horários antes de prosseguir.',
        selector: '[data-guia-alvo="btn-salvar-etapa1"]',
        tipo: 'click'
      }
    ],
    resumoConclusao: [
      'Você comparou duas modalidades de prova com durações distintas (4h e 1h) no mesmo certame.',
      'Validou a abrangência por programas selecionados, os horários oficiais e o escopo de candidatos elegíveis.'
    ]
  };

  R['ens-etapa2'] = {
    area: 'administrador',
    titulo: 'Etapa 2 — Seleção de Salas, Capacidades e Conflitos',
    passos: [
      {
        id: 'e2-kpis',
        titulo: 'Entenda os 3 níveis de capacidade',
        instrucao: 'Observe os cartões: Cap. Física (do catálogo), Cap. Operacional (uso nesta prova), Reserva e Cap. Automática (Operacional − Reserva).',
        porque: 'A capacidade automática é o limite usado pelo motor em lote; as vagas reservadas ficam protegidas para uso administrativo expresso.',
        selector: '[data-guia-alvo="kpis-etapa2"]',
        tipo: 'observe'
      },
      {
        id: 'e2-catalogo',
        titulo: 'Adicione salas a partir do catálogo',
        instrucao: 'Observe o catálogo à esquerda, onde você pode alternar entre locais ativos e adicionar salas individualmente ou em lote.',
        porque: 'Somente locais e salas ativos no catálogo aparecem disponíveis para vinculação.',
        selector: '[data-guia-alvo="catalogo-etapa2"]',
        tipo: 'observe'
      },
      {
        id: 'e2-salas',
        titulo: 'Ajuste ordem, capacidade operacional e reservas',
        instrucao: 'Na tabela à direita, veja como a ordem (#1, #2...), a capacidade operacional e as reservas recalculam a Cap. Automática instantaneamente.',
        porque: 'A ordem define a prioridade de preenchimento do motor; a capacidade operacional nunca pode ultrapassar a física.',
        selector: '[data-guia-alvo="salas-selecionadas-etapa2"]',
        tipo: 'observe'
      },
      {
        id: 'e2-conflitos',
        titulo: 'Execute a verificação de conflitos de sala',
        instrucao: 'Clique em "Verificar conflitos" para validar se alguma sala está comprometida em outra aplicação no mesmo período.',
        porque: 'O detector considera início/término da prova, maior tempo adicional dos candidatos da sala e o intervalo de preparo.',
        selector: '[data-guia-alvo="btn-verificar-conflitos"]',
        tipo: 'click'
      }
    ],
    resumoConclusao: [
      'Você revisou a diferença entre capacidade física, operacional, reservas e capacidade automática.',
      'Também testou o verificador de conflitos de sala entre aplicações simultâneas.'
    ]
  };

  R['ens-etapa3'] = {
    area: 'administrador',
    titulo: 'Etapa 3 — Regras de Distribuição e Compartilhamento Controlado',
    passos: [
      {
        id: 'e3-controles',
        titulo: 'Observe a Composição condicionada ao Agrupamento',
        instrucao: 'Veja os campos Agrupamento e Composição das Salas: as composições exibidas mudam automaticamente conforme o agrupamento escolhido.',
        porque: 'Isso evita combinações incoerentes (como exigir exclusividade por edital quando o agrupamento está por programa).',
        selector: '[data-guia-alvo="controles-regras-etapa3"]',
        tipo: 'observe'
      },
      {
        id: 'e3-compartilhado',
        titulo: 'Teste o Compartilhamento Controlado de programas menores',
        instrucao: 'Clique em "Compartilhamento Controlado" para autorizar expressamente Anestesiologia (6) + Cardiologia (4) na Sala 105 mantendo os demais programas em salas exclusivas.',
        porque: 'Sob "Salas exclusivas por programa", selecionar 2 ou mais programas em uma sala autoriza o compartilhamento controlado apenas naquela sala.',
        selector: '[data-guia-alvo="btn-preset-compartilhado"]',
        tipo: 'click'
      },
      {
        id: 'e3-restricoes',
        titulo: 'Confira as restrições específicas por sala',
        instrucao: 'Explore os cartões de restrições por sala: pesquisa de sala, marcação de programas, Marcar/Desmarcar todos e "Dedicar a Atend. Especial".',
        porque: 'Você pode combinar regras globais com restrições pontuais por sala sem perder o determinismo do motor.',
        selector: '[data-guia-alvo="restricoes-salas-etapa3"]',
        tipo: 'observe'
      },
      {
        id: 'e3-previa',
        titulo: 'Analise o resultado calculado em tempo real',
        instrucao: 'Confira na coluna direita a ocupação por sala e a composição quantitativa por programa geradas pelo motor.',
        porque: 'Em modo Explorar livre, teste também os botões "Restrições Incompatíveis" e "Capacidade Insuficiente" para ver as pendências detectadas.',
        selector: '[data-guia-alvo="previa-motor-etapa3"]',
        tipo: 'observe'
      },
      {
        id: 'e3-salvar',
        titulo: 'Salve a configuração de distribuição',
        instrucao: 'Clique em "Salvar Configuração" para concluir as regras da Etapa 3.',
        porque: 'Com Etapas 1, 2 e 3 salvas, a aplicação está pronta para Atendimento Especializado e Simulação na Etapa 4.',
        selector: '[data-guia-alvo="btn-salvar-etapa3"]',
        tipo: 'click'
      }
    ],
    resumoConclusao: [
      'Você viu como a Composição das Salas responde ao Agrupamento escolhido.',
      'Testou o compartilhamento controlado de programas pequenos mantendo salas exclusivas para os demais programas.'
    ]
  };

  R['ens-atendimento'] = {
    area: 'administrador',
    titulo: 'Atendimento Especializado Integrado às Inscrições',
    passos: [
      {
        id: 'at-bloqueio',
        titulo: 'Identifique o bloqueio preventivo de deferidos não incorporados',
        instrucao: 'Observe o alerta vermelho no topo indicando que há solicitações deferidas/parcialmente deferidas aguardando incorporação.',
        porque: 'O sistema impede executar a distribuição ou publicar enquanto houver benefícios deferidos fora do cadastro operacional do ensalamento.',
        selector: '[data-guia-alvo="alerta-bloqueio-atendimento"]',
        tipo: 'observe'
      },
      {
        id: 'at-kpis',
        titulo: 'Confira os indicadores por decisão vigente',
        instrucao: 'Observe a separação entre Deferidas, Parciais, Pendentes, Indeferidas e já Incorporados.',
        porque: 'A lista é carregada automaticamente das inscrições e recursos abrangidos pela aplicação, sem depender de cadastro duplicado.',
        selector: '[data-guia-alvo="kpis-atendimento"]',
        tipo: 'observe'
      },
      {
        id: 'at-importar-lote',
        titulo: 'Importe os atendimentos deferidos em lote',
        instrucao: 'Clique em "Importar Atendimentos Deferidos" para incorporar todos os deferidos e parcialmente deferidos de uma vez.',
        porque: 'Solicitações pendentes e indeferidas não são incorporadas automaticamente, preservando a decisão da comissão.',
        selector: '[data-guia-alvo="btn-importar-deferidos"]',
        tipo: 'click'
      },
      {
        id: 'at-aba-op',
        titulo: 'Confira os Cadastros Operacionais incorporados',
        instrucao: 'Clique na aba "Cadastros Operacionais" para revisar necessidades operacionais e o cálculo do término individual (ex.: +60 min).',
        porque: 'O módulo registra apenas requisitos logísticos (acessibilidade, sala individual, lactante, tempo adicional), sem diagnósticos ou CID.',
        selector: '[data-guia-alvo="aba-atend-operacionais"]',
        tipo: 'click'
      }
    ],
    resumoConclusao: [
      'Você conferiu o bloqueio preventivo, importou os atendimentos deferidos em lote e revisou os cadastros operacionais.',
      'Em modo Explorar livre, experimente também "Novo Registro Manual" ou revogar um atendimento.'
    ]
  };

  R['ens-etapa4'] = {
    area: 'administrador',
    titulo: 'Etapa 4 — Simulação, Conferência em 2 Abas e Execução',
    passos: [
      {
        id: 'e4-simular',
        titulo: 'Execute a Simulação em memória',
        instrucao: 'Com o modo "Distribuição Inicial" selecionado, clique em "Simular Distribuição".',
        porque: 'A simulação é 100% somente leitura: calcula salas, atendimentos especiais e pendências sem gravar nenhuma alocação.',
        selector: '[data-guia-alvo="btn-simular-etapa4"]',
        tipo: 'click'
      },
      {
        id: 'e4-resumo',
        titulo: 'Analise os 4 indicadores da proposta',
        instrucao: 'Confira Propostos a Alocar, Preservados, Pendências e Vagas Restantes antes de persistir.',
        porque: 'Em Distribuição Complementar, o indicador "Preservados" comprova que os candidatos já alocados não foram movidos.',
        selector: '[data-guia-alvo="resumo-simulacao-etapa4"]',
        tipo: 'observe'
      },
      {
        id: 'e4-conferir',
        titulo: 'Abra a Conferência da Simulação (2 abas)',
        instrucao: 'Clique em "Conferir Simulação (2 abas)" para inspecionar o resumo por sala e a relação nominal de candidatos.',
        porque: 'Permite revisar a composição por programa, salas individuais e horários de término antes de confirmar.',
        selector: '[data-guia-alvo="btn-conferir-simulacao"]',
        tipo: 'click'
      },
      {
        id: 'e4-aba-cand',
        titulo: 'Verifique a aba Candidatos da simulação',
        instrucao: 'Clique na aba "Candidatos" dentro do modal para conferir filtros por programa/sala, atendimento especial e término individual.',
        porque: 'Garante conferência nominal completa (incluindo candidatos com +60 min e +30 min) antes da gravação.',
        selector: '[data-guia-alvo="aba-modal-candidatos"]',
        tipo: 'click'
      },
      {
        id: 'e4-confirmar',
        titulo: 'Confirme e execute a distribuição',
        instrucao: 'Clique em "Confirmar e Executar Distribuição" para gravar as alocações e alterar o status para Distribuído.',
        porque: 'Somente após a confirmação as alocações são gravadas e ficam disponíveis para conferência e para a Etapa 5 (Publicação).',
        selector: '[data-guia-alvo="modal-conferencia-simulacao"] button.ens-btn-dark',
        tipo: 'click'
      },
      {
        id: 'e4-abas',
        titulo: 'Explore as 5 abas operacionais e ajustes pontuais',
        instrucao: 'Observe as 5 abas (Visão Geral, Salas, Candidatos, Pendências e Histórico). No modo livre, teste "+ Simular 2 Homologações Tardias" e "Encaixe Auto".',
        porque: 'A Central de Conferência concentra todas as transferências, desalocações e inclusões tardias com trilha completa no Histórico.',
        selector: '[data-guia-alvo="abas-etapa4"]',
        tipo: 'observe'
      }
    ],
    resumoConclusao: [
      'Você simulou, conferiu as 2 abas do modal (Resumo por Sala e Candidatos) e confirmou a execução da distribuição.',
      'A aplicação passou de Rascunho para Distribuído, mantendo o estado operacional ainda invisível aos candidatos até a Etapa 5.'
    ]
  };

  R['ens-etapa5'] = {
    area: 'administrador',
    titulo: 'Etapa 5 — Validação Pré-Publicação e Publicação Oficial',
    passos: [
      {
        id: 'e5-validar',
        titulo: 'Execute a Validação Pré-Publicação',
        instrucao: 'Clique em "Executar Validação Pré-Publicação" para verificar elegibilidade, capacidade, atendimento especial e conflitos.',
        porque: 'A publicação oficial só é liberada quando a validação prévia confirma integridade do estado operacional atual.',
        selector: '[data-guia-alvo="btn-executar-validacao"]',
        tipo: 'click'
      },
      {
        id: 'e5-abrir-pub',
        titulo: 'Acione Publicar Oficialmente',
        instrucao: 'Com a validação aprovada, clique em "Publicar Oficialmente" para abrir o modal de confirmação.',
        porque: 'A publicação oficial gera a versão imutável v1 com registro de auditoria e código de integridade.',
        selector: '[data-guia-alvo="btn-publicar-oficialmente"]',
        tipo: 'click'
      },
      {
        id: 'e5-justificativa',
        titulo: 'Informe a justificativa administrativa',
        instrucao: 'Digite a justificativa oficial (ex.: Conferência concluída pela comissão para publicação v1) e clique em "Próximo".',
        porque: 'Toda publicação, retificação, suspensão ou cancelamento exige motivação registrada no histórico oficial.',
        selector: '[data-guia-alvo="input-justificativa-pub"]',
        tipo: 'input',
        valorDemo: 'Conferência integral concluída pela comissão para publicação oficial v1.'
      },
      {
        id: 'e5-confirmar',
        titulo: 'Confirme a publicação (observe fila → conclusão)',
        instrucao: 'Clique em "Confirmar Publicação" e observe a transição de solicitação aceita na fila até a conclusão da versão v1.',
        porque: 'Solicitação aceita na fila não equivale à conclusão; apenas após finalizar a versão v1 aparece como vigente e o estado muda para "Validação aprovada — publicação concluída".',
        selector: '[data-guia-alvo="btn-confirmar-pub"]',
        tipo: 'click'
      },
      {
        id: 'e5-cartoes',
        titulo: 'Observe a independência do Cartão de Confirmação',
        instrucao: 'Confira o cartão à direita: publicar o ensalamento NÃO libera automaticamente os cartões se a caixa de liberação não for marcada.',
        porque: 'Publicação oficial e disponibilização dos cartões são operações distintas, permitindo publicar internamente e agendar a abertura aos candidatos.',
        selector: '[data-guia-alvo="card-cartoes-etapa5"]',
        tipo: 'observe'
      }
    ],
    resumoConclusao: [
      'Você executou a Validação Pré-Publicação, acompanhou a publicação oficial v1 e conferiu o estado "Validação aprovada — publicação concluída".',
      'Também verificou que a disponibilização dos cartões é controlada separadamente.'
    ]
  };

  R['ens-cartao-admin'] = {
    area: 'administrador',
    titulo: 'Disponibilização Administrativa do Cartão de Confirmação',
    passos: [
      {
        id: 'ca-painel',
        titulo: 'Confira os parâmetros da disponibilização',
        instrucao: 'Observe Início da Disponibilização, Encerramento (opcional) e o fuso oficial America/Manaus.',
        porque: 'O início é inclusivo e o encerramento é exclusivo; mesmo após fechar a janela de download, cartões já emitidos continuam autênticos.',
        selector: '[data-guia-alvo="painel-cartao-admin"]',
        tipo: 'observe'
      },
      {
        id: 'ca-just',
        titulo: 'Registre a justificativa administrativa',
        instrucao: 'Informe o motivo da liberação dos cartões (ex.: Conforme calendário do edital) e clique em "Próximo".',
        porque: 'Toda alteração na janela de disponibilização fica auditada no histórico da aplicação.',
        selector: '[data-guia-alvo="input-justificativa-cartao"]',
        tipo: 'input',
        valorDemo: 'Ativação da disponibilização dos cartões conforme calendário do Edital 01/2027.'
      },
      {
        id: 'ca-ativar',
        titulo: 'Ative a disponibilização dos cartões',
        instrucao: 'Clique em "Ativar disponibilização dos cartões" para liberar o acesso na Área do Candidato → Minhas Inscrições.',
        porque: 'A partir dessa ativação e dentro da janela configurada, os candidatos convocados elegíveis podem baixar o PDF sob demanda.',
        selector: '[data-guia-alvo="btn-ativar-cartoes"]',
        tipo: 'click'
      },
      {
        id: 'ca-suspender',
        titulo: 'Teste o bloqueio imediato por suspensão cautelar',
        instrucao: 'Clique em "Simular Suspensão Cautelar" para ver o bloqueio imediato da emissão dos cartões.',
        porque: 'Suspensão, cancelamento ou perda de elegibilidade bloqueiam novos downloads instantaneamente.',
        selector: '[data-guia-alvo="btn-suspender-cartao"]',
        tipo: 'click'
      }
    ],
    resumoConclusao: [
      'Você ativou a disponibilização dos cartões com janela definida e verificou o bloqueio cautelar imediato.'
    ]
  };

  R['ens-cartao-candidato'] = {
    area: 'candidato',
    titulo: 'Emissão do Cartão de Confirmação na Área do Candidato',
    passos: [
      {
        id: 'cc-card',
        titulo: 'Localize a inscrição homologada em Minhas Inscrições',
        instrucao: 'Observe o cartão da inscrição INS-2027-MOD005 (Homologada e Paga), onde o botão do Cartão é exibido quando liberado.',
        porque: 'O candidato acessa o Cartão diretamente em Minhas Inscrições, sem necessidade de links externos.',
        selector: '[data-guia-alvo="card-minha-inscricao"]',
        tipo: 'observe'
      },
      {
        id: 'cc-baixar',
        titulo: 'Emita o Cartão de Confirmação de Prova',
        instrucao: 'Clique em "Baixar Cartão de Confirmação de Prova" para abrir a prévia demonstrativa do documento em PDF.',
        porque: 'O PDF é gerado sob demanda a partir do snapshot oficial vigente, sem ocupar espaço antecipado em disco.',
        selector: '[data-guia-alvo="btn-baixar-cartao-cand"]',
        tipo: 'click'
      },
      {
        id: 'cc-pdf',
        titulo: 'Confira local, sala, término individual e autenticidade',
        instrucao: 'Observe a marca d\'água demonstrativa, o endereço completo, o Término Individual (13:00 com +60 min) e a chave fictícia de autenticidade.',
        porque: 'Candidatos com tempo adicional deferido visualizam automaticamente seu horário individual de término no cartão.',
        selector: '[data-guia-alvo="previa-pdf-cartao"]',
        tipo: 'observe'
      },
      {
        id: 'cc-estados',
        titulo: 'Teste os estados de retificação e bloqueio',
        instrucao: 'No seletor superior, clique em "Retificado (v2)", "Suspenso" ou "Perda de Elegibilidade" no modo livre para ver o comportamento real.',
        porque: 'Retificações atualizam a versão do cartão; suspensão ou perda de elegibilidade bloqueiam o download imediatamente.',
        selector: '[data-guia-alvo="seletor-estado-cartao"]',
        tipo: 'observe'
      }
    ],
    resumoConclusao: [
      'Você visualizou a jornada completa do candidato em Minhas Inscrições e a estrutura do Cartão de Confirmação (sem validade oficial).'
    ]
  };

  R['ens-relatorios'] = {
    area: 'administrador',
    titulo: 'Relatórios Operacionais e Exportações (ENS-UX-005 / ENS-UX-006)',
    passos: [
      {
        id: 'rel-docs',
        titulo: 'Confira os relatórios com nomenclatura institucional',
        instrucao: 'Observe os cartões de Lista de Presença, Lista de Porta e Planilha Geral (com os selos VERSÃO OFICIAL VIGENTE, DOCUMENTO OFICIAL e PLANILHA EXCEL).',
        porque: 'Listas presenciais (Presença e Porta) usam exclusivamente a versão oficial vigente; a Planilha Geral permite alternar fonte e filtrar apenas convocados válidos.',
        selector: '[data-guia-alvo="cards-documentos-relatorios"]',
        tipo: 'observe'
      },
      {
        id: 'rel-gerar',
        titulo: 'Solicite uma exportação assíncrona identificada',
        instrucao: 'Clique em "Gerar Lista de Presença (ZIP)" e acompanhe o banner de progresso com nome, formato e fonte desde a fila.',
        porque: 'A identificação detalhada (ENS-UX-005) evita títulos genéricos e disponibiliza o botão "Baixar arquivo" diretamente ao concluir.',
        selector: '[data-guia-alvo="btn-gerar-presenca"]',
        tipo: 'click'
      },
      {
        id: 'rel-ocupacao',
        titulo: 'Consulte o Mapa de Ocupação com Composição por Programa',
        instrucao: 'Clique na aba "Ocupação das Salas" para conferir local, bloco, andar, capacidades e quantidade de candidatos por programa em cada sala.',
        porque: 'Auxilia a logística de impressão de cadernos de prova por sala e a conferência entre distribuição operacional e versão oficial.',
        selector: '[data-guia-alvo="aba-rel-ocupacao"]',
        tipo: 'click'
      },
      {
        id: 'rel-recentes',
        titulo: 'Verifique Exportações Recentes e retenção de 24h',
        instrucao: 'Clique na aba "Exportações Recentes" para visualizar arquivos prontos para download e arquivos expirados após 24 horas.',
        porque: 'Os arquivos ficam em armazenamento privado por 24 horas com validação de integridade no download.',
        selector: '[data-guia-alvo="aba-rel-exportacoes"]',
        tipo: 'click'
      }
    ],
    resumoConclusao: [
      'Você solicitou uma exportação identificada desde a fila, consultou a composição por programa na Ocupação das Salas e verificou a retenção de 24h.'
    ]
  };

  R['ens-pos-publicacao'] = {
    area: 'administrador',
    titulo: 'Alterações após a Publicação Oficial',
    passos: [
      {
        id: 'pos-acoes',
        titulo: 'Conheça as 5 operações pós-publicação',
        instrucao: 'Observe os botões de Publicação Complementar, Retificação Oficial, Suspender, Restabelecer e Cancelar Oficialmente.',
        porque: 'Cada operação possui efeito distinto sobre versões oficiais, histórico e disponibilidade dos Cartões de Confirmação.',
        selector: '[data-guia-alvo="acoes-pos-publicacao"]',
        tipo: 'observe'
      },
      {
        id: 'pos-retificar',
        titulo: 'Inicie uma Retificação Oficial',
        instrucao: 'Clique em "Retificação Oficial" para simular uma correção após publicação (ex.: troca de sala).',
        porque: 'A retificação gera a versão v2 sem apagar a v1, marcando os cartões da v1 como substituídos.',
        selector: '[data-guia-alvo="btn-pos-retificar"]',
        tipo: 'click'
      },
      {
        id: 'pos-just',
        titulo: 'Preencha a justificativa obrigatória',
        instrucao: 'Informe o motivo administrativo (ex.: Troca de sala por manutenção elétrica) e clique em "Próximo".',
        porque: 'A justificativa compõe a trilha imutável de versões oficiais e auditoria.',
        selector: '[data-guia-alvo="input-justificativa-pos"]',
        tipo: 'input',
        valorDemo: 'Transferência preventiva de sala por manutenção elétrica comunicada pela unidade.'
      },
      {
        id: 'pos-confirmar',
        titulo: 'Confirme a geração da versão v2',
        instrucao: 'Clique em "Confirmar Operação" e observe a tabela de versões atualizando v1 para SUBSTITUÍDA e v2 para VIGENTE.',
        porque: 'O histórico imutável garante rastreabilidade completa de todas as publicações do certame.',
        selector: '[data-guia-alvo="btn-confirmar-pos"]',
        tipo: 'click'
      }
    ],
    resumoConclusao: [
      'Você simulou uma Retificação Oficial (v1 → v2) preservando o histórico imutável.',
      'Em modo Explorar livre, experimente também Publicação Complementar, Suspensão/Restabelecimento e Cancelamento Oficial.'
    ]
  };

  R['ens-pendencias'] = {
    area: 'administrador',
    titulo: 'Diagnóstico e Resolução de Pendências e Bloqueios',
    passos: [
      {
        id: 'pend-lista',
        titulo: 'Explore os 9 cenários reais de bloqueio',
        instrucao: 'Veja à esquerda os 9 cenários de pendência e bloqueio previstos no comportamento real do módulo.',
        porque: 'Cada alerta do sistema tem causa objetiva e caminho corretivo específico, sem necessidade de suporte técnico.',
        selector: '[data-guia-alvo="lista-cenarios-pendencia"]',
        tipo: 'observe'
      },
      {
        id: 'pend-detalhe',
        titulo: 'Inspecione a mensagem e a causa do bloqueio',
        instrucao: 'Leia à direita o alerta exibido pelo sistema, a tela de origem e a causa operacional.',
        porque: 'Entender a tela de origem (Etapa 2, Etapa 4, Atendimento Especial ou Inscrições) acelera a correção.',
        selector: '[data-guia-alvo="detalhe-pendencia"]',
        tipo: 'observe'
      },
      {
        id: 'pend-resolver',
        titulo: 'Simule a ação corretiva recomendada',
        instrucao: 'Clique no botão de ação corretiva para verificar como o bloqueio é sanado.',
        porque: 'No modo Explorar livre, selecione os demais 8 cenários (incluindo "Oferta indisponível" e "Conflito de horário") para praticar.',
        selector: '[data-guia-alvo="btn-resolver-pendencia"]',
        tipo: 'click'
      }
    ],
    resumoConclusao: [
      'Você diagnosticou e simulou a resolução de um bloqueio operacional real. Explore os outros cenários da lista para domínio completo.'
    ]
  };

  R['ens-cenarios'] = {
    area: 'administrador',
    titulo: 'Simulador dos 6 Cenários Práticos de Ensalamento (A–F)',
    passos: [
      {
        id: 'cen-seletor',
        titulo: 'Navegue pelos 6 cenários ponta a ponta',
        instrucao: 'Observe os 6 cenários (A a F) que reproduzem configurações reais com a mesma base fictícia.',
        porque: 'Cada cenário executa o motor local de distribuição para ilustrar os efeitos práticos na ocupação das salas.',
        selector: '[data-guia-alvo="seletor-cenarios"]',
        tipo: 'observe'
      },
      {
        id: 'cen-b',
        titulo: 'Visualize duas modalidades simultâneas (4h e 1h)',
        instrucao: 'Clique em "B · Duas Modalidades (4h e 1h)" para comparar as duas aplicações operando no mesmo dia sem choque de salas.',
        porque: 'Cada modalidade mantém horários próprios (08:00–12:00 e 08:00–09:00) e salas independentes.',
        selector: '[data-guia-alvo="btn-cenario-b"]',
        tipo: 'click'
      },
      {
        id: 'cen-d',
        titulo: 'Visualize Atendimento Especial com +60 min e Sala Individual',
        instrucao: 'Clique em "D · Atendimento Especial (+60 min)" para observar a sala individual exclusiva e o término efetivo estendido às 13:00.',
        porque: 'Mostra na prática como sala individual, mobilidade reduzida, lactante e tempo adicional impactam a ocupação e os horários.',
        selector: '[data-guia-alvo="btn-cenario-d"]',
        tipo: 'click'
      },
      {
        id: 'cen-res',
        titulo: 'Confira a composição quantitativa gerada',
        instrucao: 'Analise a tabela de salas, vagas, horários de término efetivo e composição por programa.',
        porque: 'Em modo Explorar livre, alterne também para os cenários C (Compartilhamento Controlado), E (Homologação Tardia) e F (Retificação).',
        selector: '[data-guia-alvo="resultado-cenario"]',
        tipo: 'observe'
      }
    ],
    resumoConclusao: [
      'Você explorou os cenários ponta a ponta no motor demonstrativo local, validando modalidades simultâneas e atendimento especializado.'
    ]
  };

  window.AREMAN_ROTEIROS_GUIADOS = R;
})();

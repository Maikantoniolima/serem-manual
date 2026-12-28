/**
 * Manual AREMAN — Controlador Compartilhado das Interfaces Demonstrativas de Gestão de Ensalamento
 * Reutiliza integralmente a base fictícia (ensalamento-demo-data.js), Tailwind oficial (app.css),
 * Alpine.js 3 e o motor compartilhado de treinamento guiado (treinamento-guiado.js).
 * 100% local — sem requisições HTTP externas ou acesso ao sistema de produção.
 */
(function () {
  'use strict';

  function resolveInitialView() {
    const hash = (window.location.hash || '').replace(/^#/, '').trim().toLowerCase();
    if (hash) return hash;
    try {
      const sp = new URLSearchParams(window.location.search || '');
      const guia = (sp.get('guia') || '').trim().toLowerCase();
      if (guia.indexOf('ens-') === 0) {
        const map = {
          'ens-locais': 'locais',
          'ens-listagem': 'listagem',
          'ens-etapa1': 'etapa1',
          'ens-etapa2': 'etapa2',
          'ens-etapa3': 'etapa3',
          'ens-atendimento': 'atendimento',
          'ens-etapa4': 'etapa4',
          'ens-etapa5': 'etapa5',
          'ens-cartao-admin': 'cartao-admin',
          'ens-relatorios': 'relatorios',
          'ens-pos-publicacao': 'pos-publicacao',
          'ens-pendencias': 'pendencias',
          'ens-cenarios': 'cenarios'
        };
        if (map[guia]) return map[guia];
      }
    } catch (_e) {}
    return 'listagem';
  }

  function buildSalasSelecionadasPadrao(D) {
    const cean = D.LOCAIS_INICIAIS[0];
    return cean.salas.map(function (s, idx) {
      return {
        id: s.id,
        local_id: cean.id,
        local_nome: cean.nome,
        codigo: s.codigo,
        nome: s.nome,
        bloco: s.bloco,
        andar: s.andar,
        capacidade_fisica: s.capacidade_fisica,
        capacidade_operacional: s.capacidade_fisica,
        vagas_reservadas: idx < 3 ? 2 : 0,
        acessivel_mobilidade: s.acessivel_mobilidade,
        permite_atendimento_especial: s.permite_atendimento_especial,
        ordem: idx + 1,
        programas_ids: [],
        instituicoes_ids: [],
        editais_ids: [],
        dedicada_atendimento_especial: s.id === 104
      };
    });
  }

  window.ensalamentoDemoApp = function () {
    const D = window.AREMAN_ENS_DEMO;
    const initialView = resolveInitialView();

    return {
      tela: initialView,
      sidebarCollapsed: false,
      openProcessos: false,
      openAnalise: true,
      openEnsalamento: true,
      openRelatorios: false,
      openPortal: false,
      openAdmin: false,
      locaisMaisFiltros: false,
      appMaisFiltros: false,
      appFiltroProcesso: 'TODOS',
      toast: null,
      toastTimer: null,

      // Dados de referência
      processo: D.PROCESSO,
      editais: D.EDITAIS,
      instituicoes: D.INSTITUICOES,
      programas: D.PROGRAMAS,
      candidatosBase: D.clone(D.CANDIDATOS_BASE),
      candidatosTardios: D.clone(D.CANDIDATOS_TARDIOS),

      // 1. LOCAIS DE PROVA
      locais: D.clone(D.LOCAIS_INICIAIS),
      locaisFiltroBusca: '',
      locaisFiltroSituacao: 'TODOS',
      locaisFiltroUf: 'TODOS',
      localVisualizando: null,
      localWizardAberto: false,
      localWizardEtapa: 1,
      localEditandoId: null,
      localForm: {
        nome: '', sigla: '', ativo: true, cep: '', logradouro: '', numero: '', complemento: '',
        bairro: '', municipio: '', uf: 'AM', referencia: '', orientacoes: ''
      },
      localCepMsg: '',
      localSalasDraft: [],
      salaLotePrefixo: 'Sala',
      salaLoteInicio: 106,
      salaLoteQtd: 3,
      salaLoteBloco: 'Bloco C',
      salaLoteAndar: 'Térreo',
      salaLoteCap: 30,
      salaLoteAcessivel: true,
      salaLoteEspecial: false,
      salaIndNome: '',
      salaIndBloco: 'Bloco C',
      salaIndAndar: 'Térreo',
      salaIndCap: 25,
      salaIndAcessivel: false,
      salaIndEspecial: false,

      // 2. LISTAGEM DE ENSALAMENTOS
      aplicacoes: D.clone(D.APLICACOES_LISTAGEM),
      appFiltroBusca: '',
      appFiltroStatus: 'TODOS',
      appVisualizando: null,

      // 3. ETAPA 1 — DADOS DA APLICAÇÃO
      etapa1: {
        processo_id: 2027,
        nome: 'PSURM Modelo 2027 — Prova Teórica — Acesso Direto (4h)',
        modalidade: 'Acesso Direto (4h)',
        editais_ids: [1],
        abrangencia: 'PROGRAMAS_SELECIONADOS',
        programas_ids: [1, 2, 3, 4],
        buscaPrograma: '',
        etapa_cronograma: '1',
        data_prova: '2027-01-10',
        turno: 'MANHA',
        intervalo_preparo: 30,
        abertura_portoes: '07:00',
        fechamento_portoes: '07:45',
        inicio_prova: '08:00',
        termino_prova: '12:00',
        disponibilizacao_prevista: '2027-01-07T08:00',
        justificativa_cronograma: '',
        orientacoes: 'Comparecer com documento oficial com foto e caneta esferográfica transparente de tinta preta.'
      },
      etapa1Erro: '',
      etapa1Salvo: false,

      // 4. ETAPA 2 — LOCAIS E SALAS
      etapa2LocalBusca: '',
      etapa2LocalAtivoId: 1,
      etapa2Salas: buildSalasSelecionadasPadrao(D),
      etapa2Conflitos: [],
      etapa2ConflitoSimulado: false,

      // 5. ETAPA 3 — REGRAS DE DISTRIBUIÇÃO
      etapa3: {
        ordenacao: 'ALFABETICA_ASC',
        priorizar_nome_social: true,
        agrupamento: 'PROGRAMA',
        composicao: 'EXCLUSIVA_POR_PROGRAMA',
        buscaSala: '',
        presetAtivo: 'exclusiva-programa'
      },
      etapa3Salas: buildSalasSelecionadasPadrao(D),
      etapa3Preview: null,
      etapa3Salvo: false,

      // 6. ATENDIMENTO ESPECIALIZADO
      atendimentoAba: 'solicitacoes',
      atendimentos: D.clone(D.SOLICITACOES_ATENDIMENTO_INICIAIS),
      atendFiltroBusca: '',
      atendFiltroAnalise: 'TODOS',
      atendFiltroImportacao: 'TODOS',
      atendModalManual: false,
      atendManualForm: {
        candidato: 'Daniel Augusto Queiroz',
        protocolo: 'INS-2027-MOD012',
        programa: 'Clínica Médica',
        origem: 'CANAL_EXTERNO',
        data_autorizacao: '2027-01-04',
        referencia_autorizacao: 'Ofício Comissão nº 012/2027',
        acessibilidade_fisica: false,
        mobilidade_reduzida: false,
        sala_individual: false,
        lactante: false,
        tempo_adicional_minutos: 60,
        estrategia_alocacao: 'MANTER_SALA_ATUAL',
        sala_destino: 'Sala 104 — Bloco B (Dedicada Atend. Esp.)',
        justificativa: 'Autorização recebida por canal externo deferida pela comissão organizadora.',
        outras_necessidades: ''
      },
      atendModalLote: false,
      atendLoteForm: {
        protocolos_texto: 'INS-2027-MOD012\nINS-2027-MOD018\nINS-2027-MOD024',
        origem: 'CANAL_EXTERNO',
        data_autorizacao: '2027-01-04',
        referencia_autorizacao: 'Ata Comissão nº 004/2027',
        acessibilidade_fisica: false,
        mobilidade_reduzida: false,
        sala_individual: false,
        lactante: false,
        tempo_adicional_minutos: 60,
        estrategia_alocacao: 'MANTER_SALA_ATUAL',
        sala_destino: 'Sala 104 — Bloco B (Dedicada Atend. Esp.)',
        justificativa: 'Concessão em lote de tempo adicional conforme decisão da comissão organizadora.',
        previa: null
      },

      // 7. ETAPA 4 — SIMULAÇÃO, DISTRIBUIÇÃO E CONFERÊNCIA
      etapa4Modo: 'INICIAL',
      etapa4JustificativaRedist: '',
      etapa4StatusApp: 'RASCUNHO',
      etapa4Aba: 'visao-geral',
      etapa4Simulacao: null,
      etapa4ModalConferencia: false,
      etapa4ModalAba: 'salas',
      etapa4ModalFiltroProg: 'TODOS',
      etapa4ModalFiltroSala: 'TODOS',
      etapa4Alocacoes: [],
      etapa4ResumoSalas: [],
      etapa4Pendencias: [],
      etapa4Historico: [
        { data: '26/12/2026 09:10', acao: 'Configuração inicial salva (Etapas 1 a 3)', responsavel: 'Coordenação Modelo' }
      ],
      etapa4IncluiuTardios: false,
      etapa4BuscaCand: '',
      etapa4FiltroSala: 'TODOS',
      etapa4FiltroProg: 'TODOS',
      etapa4ModalTransferencia: null,
      etapa4TransferSalaId: 101,
      etapa4TransferMotivo: 'Ajuste operacional autorizado',

      // 8. ETAPA 5 — REVISÃO E PUBLICAÇÃO
      etapa5Status: 'DISTRIBUIDO',
      etapa5ValidacaoEstado: 'NAO_EXECUTADA', // NAO_EXECUTADA | PROCESSANDO | IMPEDIDA | APROVADA | DESATUALIZADA | PUBLICADA
      etapa5ControleAtual: 3,
      etapa5ControleValidado: null,
      etapa5PendenciaImpeditivaAtiva: false,
      etapa5VersaoVigente: null,
      etapa5CartoesLiberados: false,
      etapa5CartoesInicio: '2027-01-07T08:00',
      etapa5CartoesFim: '2027-01-10T07:45',
      etapa5ModalPublicar: false,
      etapa5PubJustificativa: '',
      etapa5PubAutorizarCartoes: false,
      etapa5PubEmFila: false,
      etapa5Versoes: [],
      etapa5Eventos: [
        { data: '26/12/2026 10:05', evento: 'Distribuição inicial concluída (110 candidatos alocados em 5 salas)', ator: 'Coordenação Modelo' }
      ],

      // 9. CARTÃO ADMIN (ENS-UX-009)
      cartaoAdminVersao: 'v1',
      cartaoAdminStatusApp: 'PUBLICADO',
      cartaoAdminLiberado: false,
      cartaoAdminInicio: '2027-01-07T08:00',
      cartaoAdminFim: '2027-01-10T07:45',
      cartaoAdminInicioSalvo: '2027-01-07T08:00',
      cartaoAdminFimSalvo: '2027-01-10T07:45',
      cartaoAdminJustificativa: '',
      cartaoAdminModalDesativar: false,
      cartaoAdminModalModo: 'CANCELAR_PROGRAMADA',
      cartaoAdminModalJustificativa: '',
      cartaoAdminHistorico: [
        { data: '26/12/2026 11:00', evento: 'Versão oficial v1 publicada com cartões desativados por padrão' }
      ],

      // 10. RELATÓRIOS OPERACIONAIS (ENS-UX-005 / ENS-UX-006)
      relAba: 'documentos',
      relFiltroLocal: 'TODOS',
      relFiltroSala: 'TODOS',
      relFiltroPrograma: 'TODOS',
      relPresencaCpfMascarado: true,
      relPlanilhaFonte: 'OFICIAL_PUBLICADA',
      relPlanilhaSomenteValidos: true,
      relOpAtiva: null,
      relExportacoes: [
        {
          id: 1,
          nome: 'Planilha Geral de Ensalamento',
          formato: 'XLSX',
          fonte: 'Versão oficial vigente (v1)',
          registros: 110,
          tamanho: '148 KB',
          status: 'CONCLUIDO',
          solicitado: '26/12/2026 11:20',
          validade: 'Expira em 24h (27/12/2026 11:20)',
          expirado: false
        },
        {
          id: 2,
          nome: 'Lista de Presença por Sala',
          formato: 'ZIP',
          fonte: 'Versão oficial vigente (v1)',
          registros: 110,
          tamanho: '812 KB',
          status: 'EXPIRADO',
          solicitado: '25/12/2026 09:00',
          validade: 'Expirado (retenção 24h encerrada)',
          expirado: true
        }
      ],

      // 11. ALTERAÇÕES PÓS-PUBLICAÇÃO
      posStatus: 'PUBLICADO',
      posVersao: 1,
      posConvocados: 110,
      posCartoesAtivos: true,
      posModalAcao: null, // COMPLEMENTAR | RETIFICAR | SUSPENDER | RESTABELECER | CANCELAR
      posJustificativa: '',
      posConfirmacaoTexto: '',
      posHistorico: [
        { versao: 'v1', tipo: 'Publicação Inicial', status: 'VIGENTE', data: '26/12/2026 11:00', convocados: 110, resumo: 'Publicação oficial inicial do ensalamento.' }
      ],

      // 12. SITUAÇÕES, PENDÊNCIAS E BLOQUEIOS
      pendenciaSelecionadaId: 'nao-alocado',
      pendenciasResolvidas: {},
      cenariosPendencia: [
        {
          id: 'nao-alocado',
          titulo: 'Candidato elegível não alocado',
          severidade: 'amber',
          telaOrigem: 'Etapa 4 → Pendências',
          mensagem: '2 candidatos homologados após a distribuição inicial estão elegíveis, mas ainda sem sala atribuída.',
          causa: 'As inscrições foram homologadas posteriormente por recurso deferido.',
          acaoLabel: 'Executar Distribuição Complementar',
          resultado: 'Candidatos encaixados preservando todas as 110 alocações existentes.'
        },
        {
          id: 'perda-elegibilidade',
          titulo: 'Perda de elegibilidade após alocação',
          severidade: 'rose',
          telaOrigem: 'Etapa 4 → Pendências / Etapa 5',
          mensagem: 'Inscrição INS-2027-MOD041 foi indeferida/estornada e perdeu elegibilidade enquanto ocupava vaga na Sala 102.',
          causa: 'A inscrição deixou de cumprir homologação ativa ou regularidade financeira.',
          acaoLabel: 'Liberar Vaga e Desalocar',
          resultado: 'Vaga liberada na Sala 102, Cartão bloqueado imediatamente e pendência sanada.'
        },
        {
          id: 'sala-incompativel',
          titulo: 'Incompatibilidade de sala (Atendimento Especial)',
          severidade: 'rose',
          telaOrigem: 'Etapa 4 / Atendimento Especial',
          mensagem: 'Candidato com solicitação deferida de Sala Individual não possui sala exclusiva disponível habilitada para atendimento especial.',
          causa: 'Todas as salas com "Permite atendimento especial" já possuem outros candidatos ou não estão vinculadas à aplicação.',
          acaoLabel: 'Vincular Sala 105 (Apoio) habilitada',
          resultado: 'Sala 105 (Permite atendimento especial) atribuída exclusivamente ao candidato.'
        },
        {
          id: 'capacidade-insuficiente',
          titulo: 'Capacidade automática insuficiente',
          severidade: 'amber',
          telaOrigem: 'Etapa 2 / Etapa 3 / Simulação',
          mensagem: '110 candidatos elegíveis para apenas 98 vagas automáticas (déficit de 12 vagas).',
          causa: 'A soma das capacidades automáticas (Operacional − Reservas) é menor que o total de elegíveis.',
          acaoLabel: 'Adicionar Sala 201 (40 vagas)',
          resultado: 'Capacidade automática elevada para 138 vagas (folga de 28 vagas).'
        },
        {
          id: 'conflito-horario',
          titulo: 'Conflito de horário entre aplicações',
          severidade: 'rose',
          telaOrigem: 'Etapa 2 → Verificar conflitos',
          mensagem: 'Sala 101 comprometida na aplicação "Acesso Direto (08:00–12:00 + 60 min tempo adicional + 30 min preparo = até 13:30)".',
          causa: 'Nova aplicação às 13:00 colide com o término efetivo somado ao intervalo de preparo.',
          acaoLabel: 'Reagendar início para 14:00',
          resultado: 'Janela de preparo respeitada (13:30 → 14:00); conflito de sala eliminado.'
        },
        {
          id: 'atendimento-nao-tratado',
          titulo: 'Atendimento especializado deferido não tratado',
          severidade: 'rose',
          telaOrigem: 'Etapa 4 / Etapa 5 (Bloqueio preventivo)',
          mensagem: 'Execução e publicação bloqueadas: há 2 atendimentos deferidos/parcialmente deferidos ainda não incorporados.',
          causa: 'O sistema impede executar distribuição ou publicar enquanto houver benefícios deferidos fora do cadastro operacional.',
          acaoLabel: 'Importar Atendimentos Deferidos',
          resultado: 'Todos os benefícios deferidos incorporados ao ensalamento; execução liberada.'
        },
        {
          id: 'simulacao-desatualizada',
          titulo: 'Simulação desatualizada ou expirada',
          severidade: 'amber',
          telaOrigem: 'Etapa 4 → Confirmar e Executar',
          mensagem: 'A simulação gerada há mais de 30 min (ou antes da alteração no atendimento especial) foi invalidada.',
          causa: 'O sistema protege a execução contra alterações ocorridas após a simulação (validade 30 min).',
          acaoLabel: 'Executar Nova Simulação',
          resultado: 'Nova proposta determinística atualizada e pronta para confirmação.'
        },
        {
          id: 'oferta-indisponivel',
          titulo: 'Oferta indisponível em inscrição homologada',
          severidade: 'amber',
          telaOrigem: 'Inscrições → Triagem / Ensalamento',
          mensagem: 'Inscrição INS-2027-MOD091 permanece HOMOLOGADA em oferta retirada; o ensalamento NÃO a remove automaticamente.',
          causa: 'A elegibilidade verifica o status oficial da inscrição (HOMOLOGADA + regularidade financeira).',
          acaoLabel: 'Registrar Indeferimento / Reescolha em Inscrições',
          resultado: 'Situação oficial tratada na gestão de inscrições, removendo o candidato do universo elegível.'
        },
        {
          id: 'publicacao-impedida',
          titulo: 'Publicação oficial impedida na Validação',
          severidade: 'rose',
          telaOrigem: 'Etapa 5 → Validação Pré-Publicação',
          mensagem: 'Validação reprovada: existem 2 elegíveis não alocados e 1 atendimento deferido pendente.',
          causa: 'Publicação integral exige zero pendências impeditivas; publicação parcial exige permissão específica e justificativa.',
          acaoLabel: 'Sanar pendências e Revalidar',
          resultado: 'Validação aprovada para publicação integral (0 pendências impeditivas).'
        }
      ],

      // 13. CENÁRIOS PRÁTICOS A-F
      cenarioAtivo: 'A',
      cenarioResultado: null,

      init: function () {
        document.body.classList.remove('preload');
        this.recalcularPreviewEtapa3();
        this.executarCenario(this.cenarioAtivo);
        if (this.tela === 'etapa4' || this.tela === 'relatorios') {
          this.prepararBaseEtapa4();
        }
        const self = this;
        window.addEventListener('hashchange', function () {
          const next = resolveInitialView();
          if (next && next !== self.tela) {
            self.navegar(next);
          }
        });
      },

      toggleSidebar: function () {
        this.sidebarCollapsed = !this.sidebarCollapsed;
        document.documentElement.classList.toggle('sidebar-collapsed-init', this.sidebarCollapsed);
      },

      navegar: function (novaTela) {
        this.tela = novaTela;
        if (novaTela === 'etapa4' || novaTela === 'relatorios') {
          this.prepararBaseEtapa4();
        }
        if (novaTela === 'etapa3') {
          this.recalcularPreviewEtapa3();
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
      },

      limparFiltrosLocais: function () {
        this.locaisFiltroBusca = '';
        this.locaisFiltroSituacao = 'TODOS';
        this.locaisFiltroUf = 'TODOS';
      },

      limparFiltrosApps: function () {
        this.appFiltroBusca = '';
        this.appFiltroStatus = 'TODOS';
        this.appFiltroProcesso = 'TODOS';
      },

      notify: function (msg, tipo) {
        this.toast = { msg: msg, tipo: tipo || 'success' };
        if (this.toastTimer) clearTimeout(this.toastTimer);
        const self = this;
        this.toastTimer = setTimeout(function () { self.toast = null; }, 4500);
      },

      // --- LOCAIS DE PROVA ---
      get locaisFiltrados() {
        const q = this.locaisFiltroBusca.trim().toLowerCase();
        return this.locais.filter((l) => {
          if (this.locaisFiltroSituacao === 'ATIVO' && !l.ativo) return false;
          if (this.locaisFiltroSituacao === 'INATIVO' && l.ativo) return false;
          if (this.locaisFiltroUf !== 'TODOS' && l.uf !== this.locaisFiltroUf) return false;
          if (q && (l.nome + ' ' + l.sigla + ' ' + l.municipio + ' ' + l.bairro).toLowerCase().indexOf(q) === -1) return false;
          return true;
        });
      },

      get kpisLocais() {
        let ativos = 0, salasAtivas = 0, capTotal = 0;
        this.locais.forEach(function (l) {
          if (l.ativo) ativos++;
          l.salas.forEach(function (s) {
            if (s.ativo) {
              salasAtivas++;
              capTotal += Number(s.capacidade_fisica || 0);
            }
          });
        });
        return { total: this.locais.length, ativos: ativos, salasAtivas: salasAtivas, capTotal: capTotal };
      },

      abrirNovoLocal: function () {
        this.localEditandoId = null;
        this.localWizardEtapa = 1;
        this.localCepMsg = '';
        this.localForm = {
          nome: '', sigla: '', ativo: true, cep: '', logradouro: '', numero: '', complemento: '',
          bairro: '', municipio: '', uf: 'AM', referencia: '', orientacoes: ''
        };
        this.localSalasDraft = [];
        this.localWizardAberto = true;
      },

      abrirEditarLocal: function (local) {
        this.localEditandoId = local.id;
        this.localWizardEtapa = 1;
        this.localCepMsg = '';
        this.localForm = D.clone(local);
        delete this.localForm.salas;
        this.localSalasDraft = D.clone(local.salas);
        this.localWizardAberto = true;
      },

      buscarCepDemo: function () {
        const d = String(this.localForm.cep || '').replace(/\D/g, '');
        const hit = D.CEPS_LOCAL[d] || {
          logradouro: 'Av. Demonstração CEP ' + (d.slice(0, 5) || '69020') + '-' + (d.slice(5, 8) || '000'),
          bairro: 'Centro Educacional',
          municipio: 'Manaus',
          uf: 'AM'
        };
        this.localForm.cep = (d.length === 8) ? (d.slice(0, 5) + '-' + d.slice(5)) : '69020-000';
        this.localForm.logradouro = hit.logradouro;
        this.localForm.bairro = hit.bairro;
        this.localForm.municipio = hit.municipio;
        this.localForm.uf = hit.uf;
        this.localCepMsg = 'Endereço preenchido localmente (consulta demonstrativa simulada).';
      },

      gerarSalasEmLote: function () {
        const qtd = Math.min(20, Math.max(1, Number(this.salaLoteQtd || 1)));
        const inicio = Number(this.salaLoteInicio || 101);
        for (let i = 0; i < qtd; i++) {
          const num = inicio + i;
          this.localSalasDraft.push({
            id: Date.now() + i,
            codigo: String(num),
            nome: (this.salaLotePrefixo || 'Sala') + ' ' + num,
            bloco: this.salaLoteBloco || 'Bloco Único',
            andar: this.salaLoteAndar || 'Térreo',
            capacidade_fisica: Math.max(1, Number(this.salaLoteCap || 25)),
            acessivel_mobilidade: Boolean(this.salaLoteAcessivel),
            permite_atendimento_especial: Boolean(this.salaLoteEspecial),
            ativo: true
          });
        }
        this.notify(qtd + ' sala(s) adicionada(s) à prévia editável.');
      },

      adicionarSalaIndividual: function () {
        if (!this.salaIndNome.trim()) {
          this.notify('Informe o nome/identificação da sala.', 'error');
          return;
        }
        this.localSalasDraft.push({
          id: Date.now(),
          codigo: this.salaIndNome.trim().slice(0, 12),
          nome: this.salaIndNome.trim(),
          bloco: this.salaIndBloco || 'Bloco Único',
          andar: this.salaIndAndar || 'Térreo',
          capacidade_fisica: Math.max(1, Number(this.salaIndCap || 20)),
          acessivel_mobilidade: Boolean(this.salaIndAcessivel),
          permite_atendimento_especial: Boolean(this.salaIndEspecial),
          ativo: true
        });
        this.salaIndNome = '';
        this.notify('Sala individual adicionada à prévia.');
      },

      salvarLocalWizard: function () {
        if (!this.localForm.nome.trim() || !this.localForm.municipio.trim()) {
          this.notify('Preencha Nome oficial e Município na Etapa 1.', 'error');
          this.localWizardEtapa = 1;
          return;
        }
        if (this.localEditandoId) {
          const idx = this.locais.findIndex((l) => l.id === this.localEditandoId);
          if (idx !== -1) {
            this.locais[idx] = Object.assign({}, this.locais[idx], D.clone(this.localForm), { salas: D.clone(this.localSalasDraft) });
          }
          this.notify('Local de prova atualizado com sucesso (demonstração).');
        } else {
          const novo = Object.assign({ id: this.locais.length + 1 }, D.clone(this.localForm), { salas: D.clone(this.localSalasDraft) });
          this.locais.unshift(novo);
          this.notify('Local de prova cadastrado com ' + this.localSalasDraft.length + ' sala(s) (demonstração).');
        }
        this.localWizardAberto = false;
      },

      alternarStatusLocal: function (local) {
        local.ativo = !local.ativo;
        this.notify(local.ativo ? 'Local reativado no catálogo.' : 'Local inativado no catálogo (histórico preservado).');
      },

      // --- LISTAGEM DE ENSALAMENTOS ---
      get aplicacoesFiltradas() {
        const q = this.appFiltroBusca.trim().toLowerCase();
        return this.aplicacoes.filter((a) => {
          if (this.appFiltroStatus !== 'TODOS' && a.status !== this.appFiltroStatus) return false;
          if (q && (a.nome + ' ' + a.modalidade + ' ' + a.abrangencia).toLowerCase().indexOf(q) === -1) return false;
          return true;
        });
      },

      cancelarRascunhoLista: function (app) {
        if (app.status !== 'RASCUNHO') return;
        app.status = 'CANCELADO';
        this.notify('Rascunho cancelado na demonstração.');
      },

      // --- ETAPA 1 ---
      aplicarPresetModalidade: function (tipo) {
        if (tipo === 'acesso-direto') {
          this.etapa1.nome = 'PSURM Modelo 2027 — Prova Teórica — Acesso Direto (4h)';
          this.etapa1.modalidade = 'Acesso Direto (4h)';
          this.etapa1.editais_ids = [1];
          this.etapa1.abrangencia = 'PROGRAMAS_SELECIONADOS';
          this.etapa1.programas_ids = [1, 2, 3, 4];
          this.etapa1.inicio_prova = '08:00';
          this.etapa1.termino_prova = '12:00';
          this.notify('Modalidade configurada: Acesso Direto (08:00 às 12:00 — 4h).');
        } else {
          this.etapa1.nome = 'PSURM Modelo 2027 — Prova Teórica — Pré-Requisito (1h)';
          this.etapa1.modalidade = 'Pré-Requisito e Ano Adicional (1h)';
          this.etapa1.editais_ids = [2];
          this.etapa1.abrangencia = 'PROGRAMAS_SELECIONADOS';
          this.etapa1.programas_ids = [5, 6];
          this.etapa1.inicio_prova = '08:00';
          this.etapa1.termino_prova = '09:00';
          this.notify('Modalidade configurada: Pré-Requisito (08:00 às 09:00 — 1h).');
        }
      },

      get programasFiltradosEtapa1() {
        const q = this.etapa1.buscaPrograma.trim().toLowerCase();
        return this.programas.filter((p) => {
          if (this.etapa1.editais_ids.length && this.etapa1.editais_ids.indexOf(p.edital_id) === -1) return false;
          if (q && p.nome.toLowerCase().indexOf(q) === -1) return false;
          return true;
        });
      },

      get elegiveisEtapa1() {
        return this.programas.reduce((acc, p) => {
          if (this.etapa1.editais_ids.indexOf(p.edital_id) === -1) return acc;
          if (this.etapa1.abrangencia === 'PROGRAMAS_SELECIONADOS' && this.etapa1.programas_ids.indexOf(p.id) === -1) return acc;
          return acc + p.elegiveis;
        }, 0);
      },

      get cronogramaDivergente() {
        return this.etapa1.data_prova !== '2027-01-10';
      },

      toggleIdArray: function (arr, id) {
        const idx = arr.indexOf(id);
        if (idx === -1) arr.push(id);
        else arr.splice(idx, 1);
      },

      salvarEtapa1: function () {
        this.etapa1Erro = '';
        if (!this.etapa1.nome.trim() || !this.etapa1.editais_ids.length) {
          this.etapa1Erro = 'Informe o nome da aplicação e selecione ao menos um edital.';
          return;
        }
        if (this.etapa1.abrangencia === 'PROGRAMAS_SELECIONADOS' && !this.etapa1.programas_ids.length) {
          this.etapa1Erro = 'No modo Programas selecionados, escolha ao menos um programa (seleção vazia nunca equivale a Todos).';
          return;
        }
        if (this.cronogramaDivergente && this.etapa1.justificativa_cronograma.trim().length < 10) {
          this.etapa1Erro = 'Data divergente do cronograma oficial exige justificativa com pelo menos 10 caracteres.';
          return;
        }
        this.etapa1Salvo = true;
        this.notify('Etapa 1 validada e salva na demonstração (' + this.elegiveisEtapa1 + ' candidatos elegíveis no escopo).');
      },

      // --- ETAPA 2 ---
      get locaisAtivosCatalogo() {
        const q = this.etapa2LocalBusca.trim().toLowerCase();
        return this.locais.filter((l) => l.ativo && (!q || (l.nome + ' ' + l.sigla).toLowerCase().indexOf(q) !== -1));
      },

      get localAtivoEtapa2() {
        return this.locais.find((l) => l.id === this.etapa2LocalAtivoId) || this.locais[0];
      },

      salaJaAdicionada: function (salaId) {
        return this.etapa2Salas.some((s) => s.id === salaId);
      },

      adicionarSalaEtapa2: function (sala, local) {
        if (this.salaJaAdicionada(sala.id)) return;
        this.etapa2Salas.push({
          id: sala.id,
          local_id: local.id,
          local_nome: local.nome,
          codigo: sala.codigo,
          nome: sala.nome,
          bloco: sala.bloco,
          andar: sala.andar,
          capacidade_fisica: sala.capacidade_fisica,
          capacidade_operacional: sala.capacidade_fisica,
          vagas_reservadas: 0,
          acessivel_mobilidade: sala.acessivel_mobilidade,
          permite_atendimento_especial: sala.permite_atendimento_especial,
          ordem: this.etapa2Salas.length + 1,
          programas_ids: [],
          instituicoes_ids: [],
          editais_ids: [],
          dedicada_atendimento_especial: false
        });
        this.notify(sala.nome + ' adicionada à aplicação.');
      },

      adicionarTodasSalasLocal: function (local) {
        let count = 0;
        local.salas.forEach((s) => {
          if (s.ativo && !this.salaJaAdicionada(s.id)) {
            this.adicionarSalaEtapa2(s, local);
            count++;
          }
        });
        this.notify(count > 0 ? count + ' sala(s) adicionada(s) em lote.' : 'Todas as salas ativas deste local já estão vinculadas.');
      },

      removerSalaEtapa2: function (idx) {
        this.etapa2Salas.splice(idx, 1);
        this.etapa2Salas.forEach(function (s, i) { s.ordem = i + 1; });
      },

      moverSalaEtapa2: function (idx, dir) {
        const dest = idx + dir;
        if (dest < 0 || dest >= this.etapa2Salas.length) return;
        const item = this.etapa2Salas.splice(idx, 1)[0];
        this.etapa2Salas.splice(dest, 0, item);
        this.etapa2Salas.forEach(function (s, i) { s.ordem = i + 1; });
      },

      ajustarLimitesSala: function (s) {
        s.capacidade_operacional = Math.min(s.capacidade_fisica, Math.max(1, Number(s.capacidade_operacional || 1)));
        s.vagas_reservadas = Math.min(s.capacidade_operacional, Math.max(0, Number(s.vagas_reservadas || 0)));
      },

      get totaisEtapa2() {
        let fisica = 0, op = 0, res = 0;
        this.etapa2Salas.forEach(function (s) {
          fisica += Number(s.capacidade_fisica || 0);
          op += Number(s.capacidade_operacional || 0);
          res += Number(s.vagas_reservadas || 0);
        });
        return { salas: this.etapa2Salas.length, fisica: fisica, operacional: op, reserva: res, automatica: Math.max(0, op - res) };
      },

      verificarConflitosEtapa2: function () {
        this.etapa2Conflitos = [];
        if (this.etapa2ConflitoSimulado || this.etapa2Salas.some((s) => s.id === 201)) {
          this.etapa2Conflitos.push({
            sala: this.etapa2Salas.some((s) => s.id === 201) ? 'Auditório A (CUCM)' : 'Sala 101 (CEAN)',
            motivo: 'Ocupada pela aplicação "Pré-Requisito (1h)" (08:00–09:00 + 30 min preparo = até 09:30) no mesmo dia 10/01/2027.'
          });
          this.notify('1 conflito de sala detectado! Remova a sala conflitante ou ajuste o horário.', 'error');
        } else {
          this.notify('Nenhum conflito de sala detectado para 10/01/2027 (considerando tempo adicional e preparo de 30 min).');
        }
      },

      // --- ETAPA 3 ---
      get composicoesDisponiveisEtapa3() {
        return D.composicoesParaAgrupamento(this.etapa3.agrupamento);
      },

      aoMudarAgrupamentoEtapa3: function () {
        const opcoes = this.composicoesDisponiveisEtapa3;
        if (!opcoes.some((o) => o.value === this.etapa3.composicao)) {
          this.etapa3.composicao = opcoes[0].value;
        }
        this.recalcularPreviewEtapa3();
      },

      get salasFiltradasEtapa3() {
        const q = this.etapa3.buscaSala.trim().toLowerCase();
        return this.etapa3Salas.filter((s) => !q || (s.nome + ' ' + s.bloco + ' ' + s.local_nome).toLowerCase().indexOf(q) !== -1);
      },

      marcarTodosProgramasSala: function (sala, marcar) {
        sala.programas_ids = marcar ? this.programas.map((p) => p.id) : [];
        this.recalcularPreviewEtapa3();
      },

      aplicarPresetEtapa3: function (preset) {
        this.etapa3.presetAtivo = preset;
        this.etapa3Salas = buildSalasSelecionadasPadrao(D);
        // Adiciona Auditório A para suportar todos os 120 candidatos com folga quando necessário
        const cuc = D.LOCAIS_INICIAIS[1];
        this.etapa3Salas.push(Object.assign({}, cuc.salas[0], {
          local_id: cuc.id, local_nome: cuc.nome, capacidade_operacional: 40, vagas_reservadas: 2,
          ordem: 6, programas_ids: [], instituicoes_ids: [], editais_ids: [], dedicada_atendimento_especial: false
        }));

        if (preset === 'exclusiva-programa') {
          this.etapa3.agrupamento = 'PROGRAMA';
          this.etapa3.composicao = 'EXCLUSIVA_POR_PROGRAMA';
          this.etapa3Salas.forEach((s) => { s.dedicada_atendimento_especial = false; });
        } else if (preset === 'compartilhamento-controlado') {
          this.etapa3.agrupamento = 'PROGRAMA';
          this.etapa3.composicao = 'EXCLUSIVA_POR_PROGRAMA';
          this.etapa3Salas.forEach((s) => { s.dedicada_atendimento_especial = false; });
          // Autoriza expressamente Anestesiologia (5) + Cardiologia (6) na Sala 105
          this.etapa3Salas[4].programas_ids = [5, 6];
          this.etapa3Salas[4].capacidade_operacional = 10;
          this.etapa3Salas[4].vagas_reservadas = 0;
        } else if (preset === 'sequencial') {
          this.etapa3.agrupamento = 'NENHUM';
          this.etapa3.composicao = 'LIVRE_SEQUENCIAL';
          this.etapa3Salas.forEach((s) => { s.dedicada_atendimento_especial = false; });
        } else if (preset === 'por-instituicao') {
          this.etapa3.agrupamento = 'INSTITUICAO';
          this.etapa3.composicao = 'EXCLUSIVA_POR_INSTITUICAO';
          this.etapa3Salas.forEach((s) => { s.dedicada_atendimento_especial = false; });
        } else if (preset === 'por-edital') {
          this.etapa3.agrupamento = 'EDITAL';
          this.etapa3.composicao = 'EXCLUSIVA_POR_EDITAL';
          this.etapa3Salas.forEach((s) => { s.dedicada_atendimento_especial = false; });
        } else if (preset === 'restricao-incompativel') {
          this.etapa3.agrupamento = 'PROGRAMA';
          this.etapa3.composicao = 'EXCLUSIVA_POR_PROGRAMA';
          // Restringe todas as salas apenas a Clínica Médica -> gera pendências reais para demais programas
          this.etapa3Salas.forEach((s) => { s.programas_ids = [1]; s.dedicada_atendimento_especial = false; });
        } else if (preset === 'capacidade-insuficiente') {
          this.etapa3.agrupamento = 'NENHUM';
          this.etapa3.composicao = 'LIVRE_SEQUENCIAL';
          this.etapa3Salas = this.etapa3Salas.slice(0, 2); // só 66 vagas automáticas para 120 candidatos
        }
        this.recalcularPreviewEtapa3();
      },

      recalcularPreviewEtapa3: function () {
        this.etapa3Preview = D.simularDistribuicao({
          modo: 'INICIAL',
          config: {
            editais_ids: [1, 2],
            abrangencia: 'TODOS',
            ordenacao: this.etapa3.ordenacao,
            priorizar_nome_social: this.etapa3.priorizar_nome_social,
            agrupamento: this.etapa3.agrupamento,
            composicao: this.etapa3.composicao,
            termino_prova: '12:00'
          },
          candidatos: this.candidatosBase,
          salas: this.etapa3Salas,
          atendimentos: this.atendimentos
        });
      },

      // --- ATENDIMENTO ESPECIALIZADO ---
      get kpisAtendimento() {
        const list = this.atendimentos;
        return {
          total: list.length,
          deferidas: list.filter((a) => a.situacao_analise === 'DEFERIDA').length,
          parciais: list.filter((a) => a.situacao_analise === 'PARCIALMENTE_DEFERIDA').length,
          pendentes: list.filter((a) => a.situacao_analise === 'PENDENTE').length,
          indeferidas: list.filter((a) => a.situacao_analise === 'INDEFERIDA').length,
          importadas: list.filter((a) => a.importado).length,
          deferidasNaoImportadas: list.filter((a) => (a.situacao_analise === 'DEFERIDA' || a.situacao_analise === 'PARCIALMENTE_DEFERIDA') && !a.importado).length
        };
      },

      get solicitacoesFiltradas() {
        const q = this.atendFiltroBusca.trim().toLowerCase();
        return this.atendimentos.filter((a) => {
          if (this.atendFiltroAnalise !== 'TODOS' && a.situacao_analise !== this.atendFiltroAnalise) return false;
          if (this.atendFiltroImportacao === 'IMPORTADOS' && !a.importado) return false;
          if (this.atendFiltroImportacao === 'PENDENTES_IMPORTACAO' && a.importado) return false;
          if (q && (a.candidato + ' ' + a.protocolo + ' ' + a.programa).toLowerCase().indexOf(q) === -1) return false;
          return true;
        });
      },

      incorporarAtendimento: function (item) {
        if (item.situacao_analise === 'INDEFERIDA') {
          this.notify('Solicitação indeferida não é incorporada automaticamente. Utilize registro manual apenas com decisão fundamentada.', 'error');
          return;
        }
        item.importado = true;
        this.notify('Atendimento de ' + item.candidato + ' incorporado ao cadastro operacional.');
      },

      importarTodosDeferidos: function () {
        let count = 0;
        this.atendimentos.forEach(function (a) {
          if ((a.situacao_analise === 'DEFERIDA' || a.situacao_analise === 'PARCIALMENTE_DEFERIDA') && !a.importado) {
            a.importado = true;
            count++;
          }
        });
        this.notify(count > 0 ? count + ' atendimento(s) deferido(s) incorporado(s) em lote. Bloqueio preventivo removido.' : 'Todos os atendimentos deferidos já estão incorporados.');
      },

      revogarAtendimento: function (item) {
        item.importado = false;
        this.notify('Cadastro operacional de ' + item.candidato + ' revogado (histórico auditado).');
      },

      calcularTerminoIndividualDemo: function (minutos) {
        const extra = Math.min(180, Math.max(0, Number(minutos || 0)));
        const totalMin = 12 * 60 + extra;
        const hh = String(Math.floor(totalMin / 60) % 24).padStart(2, '0');
        const mm = String(totalMin % 60).padStart(2, '0');
        return hh + ':' + mm;
      },

      rotuloOrigemAtendDemo: function (codigo) {
        const mapa = {
          CANAL_EXTERNO: 'Solicitação recebida por canal externo',
          DECISAO_ADMINISTRATIVA: 'Decisão administrativa da comissão',
          DECISAO_JUDICIAL: 'Decisão judicial',
          SOLICITACAO_SISTEMA: 'Solicitação registrada no sistema'
        };
        return mapa[codigo] || codigo;
      },

      abrirAtendimentoCandidatoEtapa4: function (al) {
        this.atendManualForm.candidato = al.nome_exibicao || al.nome_completo || 'Candidato Modelo';
        this.atendManualForm.protocolo = al.protocolo || 'INS-2027-MOD012';
        this.atendManualForm.programa = al.programa_nome || 'Clínica Médica';
        this.atendManualForm.estrategia_alocacao = 'MANTER_SALA_ATUAL';
        this.atendModalManual = true;
      },

      salvarAtendimentoManual: function () {
        if (!this.atendManualForm.justificativa || this.atendManualForm.justificativa.trim().length < 10) {
          this.notify('Informe a justificativa administrativa obrigatória (mín. 10 caracteres, sem dados clínicos/CID).', 'error');
          return;
        }
        const extra = Math.min(180, Math.max(0, Number(this.atendManualForm.tempo_adicional_minutos || 0)));
        const estrategia = this.atendManualForm.estrategia_alocacao || 'MANTER_SALA_ATUAL';
        const salaAplicada = estrategia === 'MANTER_SALA_ATUAL'
          ? 'Mantido na sala atual'
          : (estrategia === 'TRANSFERIR_SALA_DEDICADA'
            ? this.atendManualForm.sala_destino
            : (estrategia === 'TRANSFERIR_OUTRA_SALA'
              ? 'Transferido para Sala 102 — Bloco A'
              : 'Auto-verificado (mantido ou transferido se incompatível)'));
        this.atendimentos.unshift({
          id: Date.now(),
          inscricao_id: 1012,
          protocolo: this.atendManualForm.protocolo,
          candidato: this.atendManualForm.candidato,
          programa_id: 1,
          programa: this.atendManualForm.programa,
          situacao_analise: 'DEFERIDA',
          origem: this.rotuloOrigemAtendDemo(this.atendManualForm.origem) + ' · ' + salaAplicada,
          importado: true,
          necessidades: {
            acessibilidade_fisica: Boolean(this.atendManualForm.acessibilidade_fisica),
            mobilidade_reduzida: Boolean(this.atendManualForm.mobilidade_reduzida),
            sala_individual: Boolean(this.atendManualForm.sala_individual),
            lactante: Boolean(this.atendManualForm.lactante),
            tempo_adicional_minutos: extra,
            outras_necessidades: this.atendManualForm.outras_necessidades
          }
        });
        this.atendModalManual = false;
        this.atendimentoAba = 'operacionais';
        this.notify('Atendimento especial registrado (' + salaAplicada + '; término ' + this.calcularTerminoIndividualDemo(extra) + '). Alteração pendente de Retificação Oficial na Etapa 5.');
      },

      gerarPreviaLoteAtendimentoDemo: function () {
        const linhas = String(this.atendLoteForm.protocolos_texto || '')
          .split(/[\r\n,;]+/)
          .map(function (l) { return l.trim(); })
          .filter(Boolean);
        if (!linhas.length) {
          this.notify('Informe ao menos um protocolo de inscrição para simular a prévia coletiva.', 'error');
          return;
        }
        const extra = Math.min(180, Math.max(0, Number(this.atendLoteForm.tempo_adicional_minutos || 0)));
        const est = this.atendLoteForm.estrategia_alocacao || 'MANTER_SALA_ATUAL';
        const nomesDemo = ['Daniel Augusto Queiroz', 'Beatriz Helena Nascimento', 'Lucas Gabriel Monteiro', 'Camila Ferreira Azevedo'];
        const itens = linhas.map((prot, idx) => ({
          protocolo: prot,
          candidato: nomesDemo[idx % nomesDemo.length],
          programa: idx % 2 === 0 ? 'Clínica Médica' : 'Pediatria',
          sala_origem: idx % 2 === 0 ? 'Sala 101 — Bloco A' : 'Sala 102 — Bloco A',
          estrategia: est,
          sala_destino: est === 'MANTER_SALA_ATUAL'
            ? (idx % 2 === 0 ? 'Sala 101 — Bloco A (mantida)' : 'Sala 102 — Bloco A (mantida)')
            : (est === 'TRANSFERIR_SALA_DEDICADA' ? this.atendLoteForm.sala_destino : 'Sala 103 — Bloco A'),
          termino: this.calcularTerminoIndividualDemo(extra),
          compativel: true
        }));
        this.atendLoteForm.previa = {
          total: itens.length,
          validos: itens.length,
          incompativeis: 0,
          vagas_dedicada_restantes: Math.max(0, 20 - (est === 'TRANSFERIR_SALA_DEDICADA' ? itens.length : 0)),
          itens: itens
        };
      },

      confirmarLoteAtendimentoDemo: function () {
        if (!this.atendLoteForm.previa || !this.atendLoteForm.previa.itens.length) {
          this.gerarPreviaLoteAtendimentoDemo();
        }
        const extra = Math.min(180, Math.max(0, Number(this.atendLoteForm.tempo_adicional_minutos || 0)));
        const qtd = this.atendLoteForm.previa.itens.length;
        this.atendLoteForm.previa.itens.forEach((it, idx) => {
          this.atendimentos.unshift({
            id: Date.now() + idx,
            inscricao_id: 2000 + idx,
            protocolo: it.protocolo,
            candidato: it.candidato,
            programa_id: 1,
            programa: it.programa,
            situacao_analise: 'DEFERIDA',
            origem: this.rotuloOrigemAtendDemo(this.atendLoteForm.origem) + ' (Lote) · ' + it.sala_destino,
            importado: true,
            necessidades: {
              acessibilidade_fisica: Boolean(this.atendLoteForm.acessibilidade_fisica),
              mobilidade_reduzida: Boolean(this.atendLoteForm.mobilidade_reduzida),
              sala_individual: Boolean(this.atendLoteForm.sala_individual),
              lactante: Boolean(this.atendLoteForm.lactante),
              tempo_adicional_minutos: extra,
              outras_necessidades: ''
            }
          });
        });
        this.atendModalLote = false;
        this.atendLoteForm.previa = null;
        this.atendimentoAba = 'operacionais';
        this.notify(qtd + ' atendimento(s) registrado(s) em lote com transação atômica. A versão oficial vigente e o snapshot das inscrições permanecem preservados até a Retificação Oficial na Etapa 5.');
      },

      // --- ETAPA 4 ---
      prepararBaseEtapa4: function () {
        const salas = buildSalasSelecionadasPadrao(D);
        // Garante todos atendimentos deferidos importados para simulação limpa na Etapa 4
        const atends = D.clone(D.SOLICITACOES_ATENDIMENTO_INICIAIS).map(function (a) {
          if (a.situacao_analise === 'DEFERIDA' || a.situacao_analise === 'PARCIALMENTE_DEFERIDA') a.importado = true;
          return a;
        });
        this.atendimentos = atends;
        const sim = D.simularDistribuicao({
          modo: 'INICIAL',
          config: { editais_ids: [1], abrangencia: 'TODOS', agrupamento: 'PROGRAMA', composicao: 'COMPARTILHAMENTO_CONTROLADO', termino_prova: '12:00' },
          candidatos: this.candidatosBase,
          salas: salas,
          atendimentos: this.atendimentos
        });
        this.etapa4Simulacao = sim;
        if (this.tela === 'relatorios') {
          this.etapa4Alocacoes = sim.alocacoes;
          this.etapa4ResumoSalas = sim.resumo_salas;
          this.etapa4Pendencias = sim.pendencias;
        }
      },

      executarSimulacaoEtapa4: function () {
        if (this.etapa4Modo === 'REDISTRIBUICAO' && this.etapa4JustificativaRedist.trim().length < 10) {
          this.notify('A redistribuição exige justificativa operacional com pelo menos 10 caracteres.', 'error');
          return;
        }
        const salas = buildSalasSelecionadasPadrao(D);
        const listaCands = this.etapa4IncluiuTardios
          ? this.candidatosBase.concat(this.candidatosTardios)
          : this.candidatosBase;

        this.etapa4Simulacao = D.simularDistribuicao({
          modo: this.etapa4Modo,
          config: {
            editais_ids: [1],
            abrangencia: 'TODOS',
            agrupamento: 'PROGRAMA',
            composicao: 'COMPARTILHAMENTO_CONTROLADO',
            termino_prova: '12:00'
          },
          candidatos: listaCands,
          salas: salas,
          atendimentos: this.atendimentos,
          alocacoesAtuais: this.etapa4Alocacoes
        });
        this.notify('Simulação (' + this.etapa4Modo + ') concluída em memória — nenhuma alocação foi gravada ainda.');
      },

      confirmarExecucaoEtapa4: function () {
        if (!this.etapa4Simulacao) {
          this.notify('Execute a simulação antes de confirmar a distribuição.', 'error');
          return;
        }
        this.etapa4Alocacoes = D.clone(this.etapa4Simulacao.alocacoes);
        this.etapa4ResumoSalas = D.clone(this.etapa4Simulacao.resumo_salas);
        this.etapa4Pendencias = D.clone(this.etapa4Simulacao.pendencias);
        this.etapa4StatusApp = 'DISTRIBUIDO';
        this.etapa4Historico.unshift({
          data: 'Agora',
          acao: 'Distribuição ' + this.etapa4Modo + ' confirmada (' + this.etapa4Alocacoes.length + ' alocados, ' + this.etapa4Simulacao.preservados + ' preservados)',
          responsavel: 'Coordenação Modelo'
        });
        this.etapa4ModalConferencia = false;
        this.notify('Distribuição gravada com sucesso! Status alterado para Distribuído.');
      },

      simularHomologacaoTardiaEtapa4: function () {
        this.etapa4IncluiuTardios = true;
        this.etapa4Modo = 'COMPLEMENTAR';
        this.etapa4Pendencias = this.candidatosTardios.map((c) => ({
          inscricao_id: c.inscricao_id,
          protocolo: c.protocolo,
          candidato: c.nome_completo,
          programa_nome: c.programa_nome,
          motivo: c.origem + ' — aguardando encaixe ou Distribuição Complementar'
        }));
        this.etapa4Aba = 'pendencias';
        this.notify('2 candidatos homologados tardiamente adicionados às pendências. Utilize Encaixe Auto ou Distribuição Complementar.');
      },

      encaixeAutoPendencia: function (pend, idx) {
        const salaAlvo = this.etapa4ResumoSalas.find((s) => !s.exclusiva_individual && s.vagas_restantes > 0) || this.etapa4ResumoSalas[0];
        if (!salaAlvo) return;
        const cand = this.candidatosTardios.find((c) => c.inscricao_id === pend.inscricao_id) || {
          inscricao_id: pend.inscricao_id, protocolo: pend.protocolo, nome_completo: pend.candidato,
          cpf_mascarado: '***.900.100-**', edital_numero: '01/2027', programa_id: 1, programa_nome: pend.programa_nome, instituicao_sigla: 'HUM'
        };
        salaAlvo.alocados += 1;
        salaAlvo.vagas_restantes = Math.max(0, salaAlvo.vagas_restantes - 1);
        this.etapa4Alocacoes.unshift({
          inscricao_id: cand.inscricao_id,
          protocolo: cand.protocolo,
          nome_exibicao: cand.nome_completo,
          cpf_mascarado: cand.cpf_mascarado,
          programa_nome: cand.programa_nome,
          sala_id: salaAlvo.sala_id,
          sala_nome: salaAlvo.nome,
          bloco: salaAlvo.bloco,
          andar: salaAlvo.andar,
          ordem_sala: salaAlvo.alocados,
          preservado: false,
          atendimento_especial: false,
          atendimento_resumo: '—',
          tempo_adicional_minutos: 0,
          termino_individual: '12:00'
        });
        this.etapa4Pendencias.splice(idx, 1);
        this.etapa4Historico.unshift({ data: 'Agora', acao: 'Encaixe automático de ' + cand.nome_completo + ' na ' + salaAlvo.nome, responsavel: 'Coordenação Modelo' });
        this.notify('Candidato encaixado automaticamente na ' + salaAlvo.nome + ' sem mover alocações existentes.');
      },

      abrirTransferencia: function (aloc) {
        this.etapa4ModalTransferencia = aloc;
        this.etapa4TransferSalaId = aloc.sala_id;
      },

      confirmarTransferencia: function () {
        const aloc = this.etapa4ModalTransferencia;
        if (!aloc) return;
        const novaSala = this.etapa4ResumoSalas.find((s) => Number(s.sala_id) === Number(this.etapa4TransferSalaId));
        const antigaSala = this.etapa4ResumoSalas.find((s) => Number(s.sala_id) === Number(aloc.sala_id));
        if (novaSala && antigaSala && novaSala.sala_id !== antigaSala.sala_id) {
          antigaSala.alocados = Math.max(0, antigaSala.alocados - 1);
          antigaSala.vagas_restantes += 1;
          novaSala.alocados += 1;
          novaSala.vagas_restantes = Math.max(0, novaSala.vagas_restantes - 1);
          aloc.sala_id = novaSala.sala_id;
          aloc.sala_nome = novaSala.nome;
          aloc.bloco = novaSala.bloco;
          aloc.andar = novaSala.andar;
          this.etapa4Historico.unshift({ data: 'Agora', acao: 'Transferência de ' + aloc.nome_exibicao + ' para ' + novaSala.nome, responsavel: 'Coordenação Modelo' });
          this.notify('Candidato transferido para ' + novaSala.nome + '.');
        }
        this.etapa4ModalTransferencia = null;
      },

      desalocarCandidato: function (aloc) {
        const idx = this.etapa4Alocacoes.indexOf(aloc);
        if (idx === -1) return;
        this.etapa4Alocacoes.splice(idx, 1);
        const sala = this.etapa4ResumoSalas.find((s) => s.sala_id === aloc.sala_id);
        if (sala) {
          sala.alocados = Math.max(0, sala.alocados - 1);
          sala.vagas_restantes += 1;
        }
        this.etapa4Pendencias.unshift({
          inscricao_id: aloc.inscricao_id,
          protocolo: aloc.protocolo,
          candidato: aloc.nome_exibicao,
          programa_nome: aloc.programa_nome,
          motivo: 'Desalocado manualmente — vaga liberada'
        });
        this.etapa4Historico.unshift({ data: 'Agora', acao: 'Desalocação controlada de ' + aloc.nome_exibicao, responsavel: 'Coordenação Modelo' });
        this.notify('Candidato desalocado e vaga liberada na sala.');
      },

      get simulacaoCandidatosFiltrados() {
        if (!this.etapa4Simulacao) return [];
        return this.etapa4Simulacao.alocacoes.filter((a) => {
          if (this.etapa4ModalFiltroProg !== 'TODOS' && a.programa_nome !== this.etapa4ModalFiltroProg) return false;
          if (this.etapa4ModalFiltroSala !== 'TODOS' && a.sala_nome !== this.etapa4ModalFiltroSala) return false;
          return true;
        }).slice(0, 30);
      },

      get etapa4CandidatosFiltrados() {
        const q = this.etapa4BuscaCand.trim().toLowerCase();
        return this.etapa4Alocacoes.filter((a) => {
          if (this.etapa4FiltroSala !== 'TODOS' && a.sala_nome !== this.etapa4FiltroSala) return false;
          if (this.etapa4FiltroProg !== 'TODOS' && a.programa_nome !== this.etapa4FiltroProg) return false;
          if (q && (a.nome_exibicao + ' ' + a.protocolo + ' ' + a.sala_nome).toLowerCase().indexOf(q) === -1) return false;
          return true;
        }).slice(0, 30);
      },

      // --- ETAPA 5 ---
      executarValidacaoEtapa5: function () {
        this.etapa5ValidacaoEstado = 'PROCESSANDO';
        const self = this;
        setTimeout(function () {
          if (self.etapa5PendenciaImpeditivaAtiva) {
            self.etapa5ValidacaoEstado = 'IMPEDIDA';
            self.notify('Validação impedida: 1 pendência impeditiva detectada antes da publicação.', 'error');
          } else {
            self.etapa5ValidacaoEstado = 'APROVADA';
            self.etapa5ControleValidado = self.etapa5ControleAtual;
            self.etapa5Eventos.unshift({ data: 'Agora', evento: 'Validação pré-publicação aprovada (Controle #' + self.etapa5ControleAtual + ', 0 pendências impeditivas)', ator: 'Coordenação Modelo' });
            self.notify('Validação pré-publicação aprovada para publicação integral.');
          }
        }, 450);
      },

      simularAlteracaoAposValidacao: function () {
        this.etapa5ControleAtual += 1;
        this.etapa5ValidacaoEstado = 'DESATUALIZADA';
        this.notify('Alteração operacional simulada (Controle #' + this.etapa5ControleAtual + '). Execute nova validação antes de publicar.', 'error');
      },

      confirmarPublicacaoEtapa5: function () {
        if (this.etapa5PubJustificativa.trim().length < 10) {
          this.notify('Informe a justificativa administrativa (mínimo 10 caracteres).', 'error');
          return;
        }
        this.etapa5ModalPublicar = false;
        this.etapa5PubEmFila = true;
        this.notify('Solicitação aceita e enfileirada para processamento oficial (ainda não concluída).');
        const self = this;
        setTimeout(function () {
          self.etapa5PubEmFila = false;
          self.etapa5Status = 'PUBLICADO';
          self.etapa5ControleAtual += 1;
          self.etapa5VersaoVigente = {
            numero: 'v1',
            tipo: 'Publicação Inicial',
            publicada_em: 'Agora',
            convocados: 110,
            codigo: 'DEMO-SHA256-ENS1-V100'
          };
          self.etapa5ValidacaoEstado = 'PUBLICADA';
          self.etapa5CartoesLiberados = Boolean(self.etapa5PubAutorizarCartoes);
          self.etapa5Versoes.unshift(self.etapa5VersaoVigente);
          self.etapa5Eventos.unshift({
            data: 'Agora',
            evento: 'Publicação oficial inicial concluída — Versão v1 vigente (Cartões: ' + (self.etapa5CartoesLiberados ? 'disponibilização ativada' : 'não liberados') + ')',
            ator: 'Coordenação Modelo'
          });
          self.notify('Publicação oficial inicial concluída! Versão v1 vigente.');
        }, 700);
      },

      // --- CARTÃO ADMIN (ENS-UX-009) ---
      get cartaoAdminSituacaoCodigo() {
        if (this.cartaoAdminStatusApp === 'SUSPENSO') return 'BLOQUEADO_SUSPENSAO';
        if (!this.cartaoAdminLiberado) return 'NAO_LIBERADOS';
        const refNow = '2026-12-28T09:00';
        if (this.cartaoAdminInicioSalvo && refNow < this.cartaoAdminInicioSalvo) return 'LIBERACAO_PROGRAMADA';
        if (this.cartaoAdminFimSalvo && refNow >= this.cartaoAdminFimSalvo) return 'JANELA_ENCERRADA';
        return 'DOWNLOADS_DISPONIVEIS';
      },

      get cartaoAdminSituacaoLabel() {
        const mapa = {
          BLOQUEADO_SUSPENSAO: 'Downloads bloqueados por suspensão',
          NAO_LIBERADOS: 'Cartões não liberados',
          LIBERACAO_PROGRAMADA: 'Liberação programada',
          JANELA_ENCERRADA: 'Janela encerrada',
          DOWNLOADS_DISPONIVEIS: 'Downloads disponíveis'
        };
        return mapa[this.cartaoAdminSituacaoCodigo] || 'Cartões não liberados';
      },

      get cartaoAdminTemAlteracoes() {
        return (this.cartaoAdminInicio || '') !== (this.cartaoAdminInicioSalvo || '')
          || (this.cartaoAdminFim || '') !== (this.cartaoAdminFimSalvo || '');
      },

      simularSituacaoCartaoAdmin: function (modo) {
        this.cartaoAdminStatusApp = 'PUBLICADO';
        this.cartaoAdminLiberado = true;
        if (modo === 'PROGRAMADA') {
          this.cartaoAdminInicio = '2027-01-07T08:00';
          this.cartaoAdminFim = '2027-01-10T07:45';
        } else if (modo === 'VIGENTE') {
          this.cartaoAdminInicio = '2026-12-27T08:00';
          this.cartaoAdminFim = '2027-01-10T07:45';
        } else if (modo === 'ENCERRADA') {
          this.cartaoAdminInicio = '2026-12-20T08:00';
          this.cartaoAdminFim = '2026-12-26T18:00';
        }
        this.cartaoAdminInicioSalvo = this.cartaoAdminInicio;
        this.cartaoAdminFimSalvo = this.cartaoAdminFim;
      },

      ativarDisponibilizacaoCartoes: function () {
        if (this.cartaoAdminStatusApp !== 'PUBLICADO') {
          this.notify('Disponibilização bloqueada enquanto a aplicação não estiver publicada vigente.', 'error');
          return;
        }
        if (this.cartaoAdminInicio && this.cartaoAdminFim && this.cartaoAdminFim <= this.cartaoAdminInicio) {
          this.notify('O encerramento da janela deve ser posterior ao início.', 'error');
          return;
        }
        if (this.cartaoAdminLiberado && !this.cartaoAdminTemAlteracoes) {
          return;
        }
        this.cartaoAdminLiberado = true;
        this.cartaoAdminInicioSalvo = this.cartaoAdminInicio || '2026-12-28T09:00';
        this.cartaoAdminFimSalvo = this.cartaoAdminFim || '';
        this.cartaoAdminJustificativa = '';
        this.cartaoAdminHistorico.unshift({
          data: 'Agora',
          evento: 'Configuração de disponibilização salva (' + this.cartaoAdminSituacaoLabel + ' — America/Manaus)'
        });
        this.notify('Configuração de disponibilização dos cartões atualizada com sucesso (' + this.cartaoAdminSituacaoLabel + ').');
      },

      abrirModalDesativarCartaoAdmin: function (modo) {
        this.cartaoAdminModalModo = modo || 'DESATIVAR_ATIVA';
        this.cartaoAdminModalJustificativa = (this.cartaoAdminJustificativa || '').trim();
        this.cartaoAdminModalDesativar = true;
      },

      confirmarDesativarCartaoAdmin: function () {
        if ((this.cartaoAdminModalJustificativa || '').trim().length < 10) {
          this.notify('Informe uma justificativa administrativa com pelo menos 10 caracteres.', 'error');
          return;
        }
        this.cartaoAdminLiberado = false;
        this.cartaoAdminInicio = this.cartaoAdminInicioSalvo;
        this.cartaoAdminFim = this.cartaoAdminFimSalvo;
        this.cartaoAdminModalDesativar = false;
        this.cartaoAdminModalJustificativa = '';
        this.cartaoAdminJustificativa = '';
        this.cartaoAdminHistorico.unshift({
          data: 'Agora',
          evento: this.cartaoAdminModalModo === 'CANCELAR_PROGRAMADA'
            ? 'Liberação programada cancelada com datas preservadas.'
            : 'Disponibilização desativada — novos downloads bloqueados imediatamente (datas preservadas).'
        });
        this.notify(
          this.cartaoAdminModalModo === 'CANCELAR_PROGRAMADA'
            ? 'Liberação programada cancelada. As datas foram preservadas para eventual reativação.'
            : 'Disponibilização desativada. Novos downloads bloqueados imediatamente.'
        );
      },

      alternarSuspensaoCartaoAdmin: function () {
        if (this.cartaoAdminStatusApp === 'SUSPENSO') {
          this.cartaoAdminStatusApp = 'PUBLICADO';
          this.cartaoAdminLiberado = false;
          this.cartaoAdminHistorico.unshift({ data: 'Agora', evento: 'Aplicação restabelecida após revalidação.' });
          this.notify('Aplicação restabelecida.');
        } else {
          this.cartaoAdminStatusApp = 'SUSPENSO';
          this.cartaoAdminLiberado = false;
          this.cartaoAdminHistorico.unshift({ data: 'Agora', evento: 'Aplicação suspensa cautelarmente — downloads bloqueados imediatamente.' });
          this.notify('Suspensão cautelar ativada: downloads de cartões bloqueados imediatamente.', 'error');
        }
      },

      // --- RELATÓRIOS OPERACIONAIS ---
      solicitarExportacaoRelatorio: function (nome, formato, fonte) {
        this.relOpAtiva = {
          nome: nome,
          formato: formato,
          fonte: fonte,
          status: 'NA_FILA',
          progresso: 15,
          etapa: 'Na fila — preparando dados do relatório...'
        };
        const self = this;
        setTimeout(function () {
          if (!self.relOpAtiva) return;
          self.relOpAtiva.status = 'PROCESSANDO';
          self.relOpAtiva.progresso = 65;
          self.relOpAtiva.etapa = 'Gerando documento (' + formato + ') — 3 de 5 salas processadas...';
        }, 450);
        setTimeout(function () {
          if (!self.relOpAtiva) return;
          self.relOpAtiva.status = 'CONCLUIDO';
          self.relOpAtiva.progresso = 100;
          self.relOpAtiva.etapa = 'Arquivo pronto para download seguro (retenção 24h).';
          self.relExportacoes.unshift({
            id: Date.now(),
            nome: nome,
            formato: formato,
            fonte: fonte,
            registros: 110,
            tamanho: formato === 'ZIP' ? '824 KB' : (formato === 'PDF' ? '196 KB' : '152 KB'),
            status: 'CONCLUIDO',
            solicitado: 'Agora',
            validade: 'Expira em 24h (validação de integridade ativa)',
            expirado: false
          });
          self.notify(nome + ' (' + formato + ') concluído e pronto para download demonstrativo.');
        }, 1050);
      },

      baixarArquivoDemo: function (exp) {
        if (exp.expirado) {
          this.notify('Arquivo expirado (retenção de 24h encerrada). Solicite uma nova exportação.', 'error');
          return;
        }
        this.notify('Download demonstrativo iniciado: ' + exp.nome + ' (' + exp.formato + ') — arquivo fictício sem dados reais.');
      },

      // --- PÓS-PUBLICAÇÃO ---
      abrirModalPos: function (acao) {
        this.posModalAcao = acao;
        this.posJustificativa = '';
        this.posConfirmacaoTexto = '';
      },

      confirmarAcaoPos: function () {
        if (this.posJustificativa.trim().length < 10) {
          this.notify('Informe uma justificativa administrativa (mínimo 10 caracteres).', 'error');
          return;
        }
        if (this.posModalAcao === 'CANCELAR' && this.posConfirmacaoTexto.trim().toUpperCase() !== 'CANCELAR') {
          this.notify('Digite CANCELAR para confirmar o encerramento definitivo e irreversível.', 'error');
          return;
        }
        if (this.posModalAcao === 'COMPLEMENTAR') {
          this.posVersao += 1;
          this.posConvocados += 2;
          this.posHistorico.forEach((h) => { if (h.status === 'VIGENTE') h.status = 'ANTERIOR'; });
          this.posHistorico.unshift({ versao: 'v' + this.posVersao, tipo: 'Publicação Complementar', status: 'VIGENTE', data: 'Agora', convocados: this.posConvocados, resumo: this.posJustificativa });
          this.notify('Publicação Complementar emitida (v' + this.posVersao + '). Alocações anteriores preservadas.');
        } else if (this.posModalAcao === 'RETIFICAR') {
          this.posVersao += 1;
          this.posStatus = 'RETIFICADO';
          this.posHistorico.forEach((h) => { if (h.status === 'VIGENTE') h.status = 'SUBSTITUIDA'; });
          this.posHistorico.unshift({ versao: 'v' + this.posVersao, tipo: 'Retificação Oficial', status: 'VIGENTE', data: 'Agora', convocados: this.posConvocados, resumo: this.posJustificativa });
          this.notify('Retificação Oficial concluída (v' + this.posVersao + '). Cartões da versão anterior marcados como substituídos.');
        } else if (this.posModalAcao === 'SUSPENDER') {
          this.posStatus = 'SUSPENSO';
          this.posCartoesAtivos = false;
          this.posHistorico.unshift({ versao: 'v' + this.posVersao, tipo: 'Suspensão Cautelar', status: 'SUSPENSO', data: 'Agora', convocados: this.posConvocados, resumo: this.posJustificativa });
          this.notify('Aplicação suspensa cautelarmente. Emissão de cartões e listas bloqueada imediatamente.', 'error');
        } else if (this.posModalAcao === 'RESTABELECER') {
          this.posStatus = 'PUBLICADO';
          this.posCartoesAtivos = true;
          this.posHistorico.unshift({ versao: 'v' + this.posVersao, tipo: 'Restabelecimento Autorizado', status: 'VIGENTE', data: 'Agora', convocados: this.posConvocados, resumo: this.posJustificativa });
          this.notify('Aplicação restabelecida após revalidação oficial.');
        } else if (this.posModalAcao === 'CANCELAR') {
          this.posStatus = 'CANCELADO';
          this.posCartoesAtivos = false;
          this.posHistorico.unshift({ versao: 'v' + this.posVersao, tipo: 'Cancelamento Oficial (Irreversível)', status: 'CANCELADO', data: 'Agora', convocados: 0, resumo: this.posJustificativa });
          this.notify('Aplicação cancelada definitivamente. Estado terminal irreversível.', 'error');
        }
        this.posModalAcao = null;
      },

      // --- PENDÊNCIAS ---
      get pendenciaAtual() {
        return this.cenariosPendencia.find((p) => p.id === this.pendenciaSelecionadaId) || this.cenariosPendencia[0];
      },

      resolverPendenciaDemo: function (id) {
        this.pendenciasResolvidas[id] = true;
        this.notify('Ação corretiva executada na demonstração! Pendência resolvida.');
      },

      // --- CENÁRIOS PRÁTICOS A-F ---
      executarCenario: function (codigo) {
        this.cenarioAtivo = codigo;
        const salas = buildSalasSelecionadasPadrao(D);
        const atends = D.clone(D.SOLICITACOES_ATENDIMENTO_INICIAIS).map((a) => {
          if (a.situacao_analise === 'DEFERIDA' || a.situacao_analise === 'PARCIALMENTE_DEFERIDA') a.importado = true;
          return a;
        });

        if (codigo === 'A') {
          const sim = D.simularDistribuicao({
            modo: 'INICIAL',
            config: { editais_ids: [1], abrangencia: 'TODOS', agrupamento: 'PROGRAMA', composicao: 'COMPARTILHAMENTO_CONTROLADO', termino_prova: '12:00' },
            candidatos: this.candidatosBase, salas: salas, atendimentos: []
          });
          this.cenarioResultado = { titulo: 'Cenário A — Aplicação única simples (110 elegíveis, 4h)', resumo: '1 aplicação cobrindo todo o Edital 01/2027 (08:00–12:00), agrupada por programa sem pendências.', sim: sim };
        } else if (codigo === 'B') {
          const sim1 = D.simularDistribuicao({
            modo: 'INICIAL',
            config: { editais_ids: [1], abrangencia: 'PROGRAMAS_SELECIONADOS', programas_ids: [1, 2, 3, 4], agrupamento: 'PROGRAMA', composicao: 'COMPARTILHAMENTO_CONTROLADO', termino_prova: '12:00' },
            candidatos: this.candidatosBase, salas: salas.slice(0, 4), atendimentos: []
          });
          const sim2 = D.simularDistribuicao({
            modo: 'INICIAL',
            config: { editais_ids: [2], abrangencia: 'PROGRAMAS_SELECIONADOS', programas_ids: [5, 6], agrupamento: 'PROGRAMA', composicao: 'COMPARTILHAMENTO_CONTROLADO', termino_prova: '09:00' },
            candidatos: this.candidatosBase, salas: [salas[4]], atendimentos: []
          });
          this.cenarioResultado = { titulo: 'Cenário B — Duas modalidades simultâneas (4h e 1h)', resumo: 'Acesso Direto (110 candidatos, 08:00–12:00, Salas 101–104) e Pré-Requisito (10 candidatos, 08:00–09:00, Sala 105) sem conflito de sala.', sim: sim1, simExtra: sim2 };
        } else if (codigo === 'C') {
          const salasC = D.clone(salas);
          salasC.forEach((s) => { s.dedicada_atendimento_especial = false; });
          salasC[4].programas_ids = [5, 6];
          const cuc = D.LOCAIS_INICIAIS[1];
          salasC.push(Object.assign({}, cuc.salas[0], { local_id: cuc.id, local_nome: cuc.nome, capacidade_operacional: 40, vagas_reservadas: 2, ordem: 6, programas_ids: [], instituicoes_ids: [], editais_ids: [], dedicada_atendimento_especial: false }));
          const sim = D.simularDistribuicao({
            modo: 'INICIAL',
            config: { editais_ids: [1, 2], abrangencia: 'TODOS', agrupamento: 'PROGRAMA', composicao: 'EXCLUSIVA_POR_PROGRAMA', termino_prova: '12:00' },
            candidatos: this.candidatosBase, salas: salasC, atendimentos: []
          });
          this.cenarioResultado = { titulo: 'Cenário C — Salas exclusivas + compartilhamento controlado', resumo: 'Programas maiores em salas exclusivas e Anestesiologia (6) + Cardiologia (4) compartilhando a Sala 105 por autorização expressa.', sim: sim };
        } else if (codigo === 'D') {
          const sim = D.simularDistribuicao({
            modo: 'INICIAL',
            config: { editais_ids: [1], abrangencia: 'TODOS', agrupamento: 'PROGRAMA', composicao: 'COMPARTILHAMENTO_CONTROLADO', termino_prova: '12:00' },
            candidatos: this.candidatosBase, salas: salas, atendimentos: atends
          });
          this.cenarioResultado = { titulo: 'Cenário D — Atendimento especializado (+60 min, Sala Individual e Lactante)', resumo: 'Ana Clara alocada em sala individual exclusiva (término 13:00); Fábio e Renata em sala acessível com +30 min (término 12:30).', sim: sim };
        } else if (codigo === 'E') {
          const simBase = D.simularDistribuicao({
            modo: 'INICIAL',
            config: { editais_ids: [1], abrangencia: 'TODOS', agrupamento: 'PROGRAMA', composicao: 'COMPARTILHAMENTO_CONTROLADO', termino_prova: '12:00' },
            candidatos: this.candidatosBase, salas: salas, atendimentos: []
          });
          const simComp = D.simularDistribuicao({
            modo: 'COMPLEMENTAR',
            config: { editais_ids: [1], abrangencia: 'TODOS', agrupamento: 'PROGRAMA', composicao: 'COMPARTILHAMENTO_CONTROLADO', termino_prova: '12:00' },
            candidatos: this.candidatosBase.concat(this.candidatosTardios), salas: salas, atendimentos: [], alocacoesAtuais: simBase.alocacoes
          });
          this.cenarioResultado = { titulo: 'Cenário E — Homologação tardia + Distribuição e Publicação Complementar', resumo: '110 alocações originais preservadas integralmente + 2 novos candidatos homologados tardiamente encaixados nas vagas livres.', sim: simComp };
        } else {
          const sim = D.simularDistribuicao({
            modo: 'INICIAL',
            config: { editais_ids: [1], abrangencia: 'TODOS', agrupamento: 'PROGRAMA', composicao: 'COMPARTILHAMENTO_CONTROLADO', termino_prova: '12:00' },
            candidatos: this.candidatosBase, salas: salas, atendimentos: []
          });
          this.cenarioResultado = { titulo: 'Cenário F — Troca de sala pós-publicação + Retificação Oficial (v1 → v2)', resumo: 'Interdição simulada da Sala 103 → transferência dos candidatos para Auditório A → Validação → Retificação Oficial v2 (cartões v1 substituídos).', sim: sim };
        }
      },

      resumirAtend: function (nec) {
        return D.resumirAtendimento(nec);
      }
    };
  };
})();

/**
 * Manual AREMAN — Base Fictícia Compartilhada e Motor Local de Simulação de Ensalamento
 * 100% isolado (zero chamadas de rede, zero dados reais, CPFs exclusivamente mascarados ou autorizados).
 */
(function () {
  'use strict';

  const PROCESSO = {
    id: 2027,
    codigo: 'PSURM-MOD-2027',
    nome: 'PSURM Modelo 2027 — Processo Seletivo de Residência Médica (Demonstração)',
    ano: 2027
  };

  const EDITAIS = [
    { id: 1, numero: '01/2027', nome: 'Edital 01/2027 — Acesso Direto e Especialidades', cronograma: 'Prova Teórica Objetiva — 10/01/2027 (08:00–12:00)' },
    { id: 2, numero: '02/2027', nome: 'Edital 02/2027 — Pré-Requisito e Ano Adicional', cronograma: 'Prova Teórica Específica — 10/01/2027 (08:00–09:00)' }
  ];

  const INSTITUICOES = [
    { id: 1, sigla: 'HUM', nome: 'Hospital Universitário Modelo' },
    { id: 2, sigla: 'FHN', nome: 'Fundação Hospitalar Norte' },
    { id: 3, sigla: 'IMIM', nome: 'Instituto Materno-Infantil Modelo' }
  ];

  const PROGRAMAS = [
    { id: 1, edital_id: 1, nome: 'Clínica Médica', modalidade: 'Acesso Direto (4h)', elegiveis: 42 },
    { id: 2, edital_id: 1, nome: 'Cirurgia Geral', modalidade: 'Acesso Direto (4h)', elegiveis: 32 },
    { id: 3, edital_id: 1, nome: 'Pediatria', modalidade: 'Acesso Direto (4h)', elegiveis: 22 },
    { id: 4, edital_id: 1, nome: 'Ginecologia e Obstetrícia', modalidade: 'Acesso Direto (4h)', elegiveis: 14 },
    { id: 5, edital_id: 2, nome: 'Anestesiologia (Ano Adicional)', modalidade: 'Pré-Requisito (1h)', elegiveis: 6 },
    { id: 6, edital_id: 2, nome: 'Cardiologia (Pré-Requisito)', modalidade: 'Pré-Requisito (1h)', elegiveis: 4 }
  ];

  const LOCAIS_INICIAIS = [
    {
      id: 1,
      nome: 'Centro Educacional Amazonas Norte',
      sigla: 'CEAN',
      ativo: true,
      cep: '69020-000',
      logradouro: 'Alameda Treinamento Modelo',
      numero: '1200',
      complemento: 'Campus Norte',
      bairro: 'Praça 14 de Janeiro',
      municipio: 'Manaus',
      uf: 'AM',
      referencia: 'Próximo à Praça Central Modelo',
      orientacoes: 'Entrada exclusiva pelo Portão Principal (Bloco A). Chegar com 45 min de antecedência.',
      salas: [
        { id: 101, local_id: 1, codigo: '101', nome: 'Sala 101', bloco: 'Bloco A', andar: 'Térreo', capacidade_fisica: 40, acessivel_mobilidade: true, permite_atendimento_especial: true, ativo: true },
        { id: 102, local_id: 1, codigo: '102', nome: 'Sala 102', bloco: 'Bloco A', andar: 'Térreo', capacidade_fisica: 40, acessivel_mobilidade: false, permite_atendimento_especial: false, ativo: true },
        { id: 103, local_id: 1, codigo: '103', nome: 'Sala 103', bloco: 'Bloco A', andar: '1º Andar', capacidade_fisica: 38, acessivel_mobilidade: false, permite_atendimento_especial: false, ativo: true },
        { id: 104, local_id: 1, codigo: '104', nome: 'Sala 104', bloco: 'Bloco B', andar: 'Térreo', capacidade_fisica: 20, acessivel_mobilidade: true, permite_atendimento_especial: true, ativo: true },
        { id: 105, local_id: 1, codigo: '105', nome: 'Sala 105 (Apoio)', bloco: 'Bloco B', andar: 'Térreo', capacidade_fisica: 10, acessivel_mobilidade: true, permite_atendimento_especial: true, ativo: true }
      ]
    },
    {
      id: 2,
      nome: 'Campus Universitário Central Modelo',
      sigla: 'CUCM',
      ativo: true,
      cep: '69057-000',
      logradouro: 'Rua Demonstração Acadêmica',
      numero: '450',
      complemento: 'Prédio das Ciências',
      bairro: 'Adrianópolis',
      municipio: 'Manaus',
      uf: 'AM',
      referencia: 'Em frente ao Parque Educacional Modelo',
      orientacoes: 'Acesso de pedestres pelo Portão Sul com identificação oficial com foto.',
      salas: [
        { id: 201, local_id: 2, codigo: '201', nome: 'Auditório A', bloco: 'Bloco Único', andar: 'Térreo', capacidade_fisica: 40, acessivel_mobilidade: true, permite_atendimento_especial: false, ativo: true },
        { id: 202, local_id: 2, codigo: '202', nome: 'Sala 202', bloco: 'Bloco Único', andar: '1º Andar', capacidade_fisica: 25, acessivel_mobilidade: false, permite_atendimento_especial: false, ativo: true },
        { id: 203, local_id: 2, codigo: '203', nome: 'Sala 203 (Especial)', bloco: 'Bloco Único', andar: 'Térreo', capacidade_fisica: 15, acessivel_mobilidade: true, permite_atendimento_especial: true, ativo: true }
      ]
    },
    {
      id: 3,
      nome: 'Escola Estadual Exemplo Histórico',
      sigla: 'EEEH',
      ativo: false,
      cep: '69000-000',
      logradouro: 'Av. Exemplo Institucional',
      numero: '88',
      complemento: '',
      bairro: 'Centro',
      municipio: 'Manaus',
      uf: 'AM',
      referencia: 'Reforma programada — inativado no catálogo',
      orientacoes: 'Local temporariamente inativo para novos ensalamentos.',
      salas: [
        { id: 301, local_id: 3, codigo: '01', nome: 'Sala 01', bloco: 'Principal', andar: 'Térreo', capacidade_fisica: 30, acessivel_mobilidade: false, permite_atendimento_especial: false, ativo: false }
      ]
    }
  ];

  const CEPS_LOCAL = {
    '69020000': { logradouro: 'Alameda Treinamento Modelo', bairro: 'Praça 14 de Janeiro', municipio: 'Manaus', uf: 'AM' },
    '69057000': { logradouro: 'Rua Demonstração Acadêmica', bairro: 'Adrianópolis', municipio: 'Manaus', uf: 'AM' },
    '69000000': { logradouro: 'Av. Exemplo Institucional', bairro: 'Centro', municipio: 'Manaus', uf: 'AM' },
    '69037000': { logradouro: 'Av. Simulação Universitária', bairro: 'Nova Esperança', municipio: 'Manaus', uf: 'AM' }
  };

  const NOMES_FICTICIOS = [
    ['Adriana Lima Nogueira', null],
    ['Alexandre Costa Mendes', null],
    ['Aline Ferreira Cavalcante', null],
    ['Amanda Rocha Vasconcelos', null],
    ['Ana Clara Monteiro Dias', null],
    ['André Luiz Pinheiro', null],
    ['Beatriz Santos Alencar', null],
    ['Bruno Henrique Barros', null],
    ['Camila Duarte Tavares', null],
    ['Carlos Eduardo Peixoto', null],
    ['Carolina Ribeiro Siqueira', null],
    ['Daniel Augusto Queiroz', null],
    ['Daniela Martins Farias', null],
    ['Diego Santana Cardoso', null],
    ['Eduarda Almeida Correia', null],
    ['Eduardo Gomes Teixeira', null],
    ['Eliane Carvalho Bezerra', null],
    ['Fábio Henrique Moura', null],
    ['Fernanda Araújo Bastos', null],
    ['Felipe Nogueira Lopes', null],
    ['Gabriela Pereira Machado', 'Gabi Pereira Machado'],
    ['Gabriel Silva Campos', null],
    ['Giovana Castro Freitas', null],
    ['Guilherme Moraes Brito', null],
    ['Helena Barbosa Neves', null],
    ['Henrique Souza Rezende', null],
    ['Isabela Cunha Medeiros', null],
    ['Igor Nascimento Prado', null],
    ['Jéssica Rodrigues Costa', null],
    ['João Pedro Vieira Lima', null],
    ['Juliana Torres Aguiar', null],
    ['Larissa Oliveira Pinto', null],
    ['Leonardo Batista Ramos', null],
    ['Letícia Azevedo Braga', null],
    ['Lucas Fernandes Matos', null],
    ['Luana Gonçalves Silveira', null],
    ['Marcelo Teixeira Duarte', null],
    ['Mariana Souza Oliveira', null],
    ['Mateus Henrique Andrade', null],
    ['Natália Borges Santana', null],
    ['Otávio Pires Nogueira', null],
    ['Patrícia Gomes Monteiro', null],
    ['Paulo Ricardo Chaves', null],
    ['Priscila Moura Leite', null],
    ['Rafael Almeida Fonseca', null],
    ['Raquel Costa Amaral', null],
    ['Renata Dias Sampaio', null],
    ['Ricardo Alves Correia', null],
    ['Rodrigo Martins Pacheco', null],
    ['Sabrina Freitas Cardoso', null],
    ['Samuel Barros Magalhães', null],
    ['Simone Araújo Furtado', null],
    ['Tatiana Ribeiro Coelho', null],
    ['Thiago Mendes Cordeiro', null],
    ['Vanessa Rocha Salles', null],
    ['Victor Hugo Xavier', null],
    ['Vinícius Castro Paiva', null],
    ['Vitória Lima Moreira', null],
    ['Yara Nogueira Bentes', null],
    ['Yuri Santos Franco', null]
  ];

  function gerarCandidatosBase() {
    const lista = [];
    let seq = 1;
    PROGRAMAS.forEach(function (prog) {
      for (let i = 0; i < prog.elegiveis; i++) {
        const pair = NOMES_FICTICIOS[(seq - 1) % NOMES_FICTICIOS.length];
        const sufixo = seq > NOMES_FICTICIOS.length ? ' (T' + (Math.floor((seq - 1) / NOMES_FICTICIOS.length) + 1) + ')' : '';
        const inst = INSTITUICOES[(seq - 1) % INSTITUICOES.length];
        const cpfMid = String(100 + ((seq * 17) % 899)).padStart(3, '0');
        const cpfEnd = String(100 + ((seq * 29) % 899)).padStart(3, '0');
        lista.push({
          inscricao_id: 1000 + seq,
          protocolo: 'INS-2027-MOD' + String(seq).padStart(3, '0'),
          nome_completo: pair[0] + sufixo,
          nome_social: pair[1] ? pair[1] + sufixo : null,
          cpf_mascarado: '***.' + cpfMid + '.' + cpfEnd + '-**',
          edital_id: prog.edital_id,
          edital_numero: prog.edital_id === 1 ? '01/2027' : '02/2027',
          programa_id: prog.id,
          programa_nome: prog.nome,
          instituicao_id: inst.id,
          instituicao_sigla: inst.sigla,
          instituicao_nome: inst.nome,
          status: 'HOMOLOGADA',
          status_pagamento: seq % 7 === 0 ? 'ISENTO' : 'PAGO',
          elegivel: true,
          tardio: false
        });
        seq++;
      }
    });
    return lista;
  }

  const CANDIDATOS_TARDIOS = [
    {
      inscricao_id: 1901,
      protocolo: 'INS-2027-TAR001',
      nome_completo: 'Clarice Mendonça Vasques',
      nome_social: null,
      cpf_mascarado: '***.701.204-**',
      edital_id: 1,
      edital_numero: '01/2027',
      programa_id: 1,
      programa_nome: 'Clínica Médica',
      instituicao_id: 1,
      instituicao_sigla: 'HUM',
      instituicao_nome: 'Hospital Universitário Modelo',
      status: 'HOMOLOGADA',
      status_pagamento: 'PAGO',
      elegivel: true,
      tardio: true,
      origem: 'Homologação após recurso deferido'
    },
    {
      inscricao_id: 1902,
      protocolo: 'INS-2027-TAR002',
      nome_completo: 'Murilo Augusto Serafim',
      nome_social: null,
      cpf_mascarado: '***.814.339-**',
      edital_id: 1,
      edital_numero: '01/2027',
      programa_id: 3,
      programa_nome: 'Pediatria',
      instituicao_id: 3,
      instituicao_sigla: 'IMIM',
      instituicao_nome: 'Instituto Materno-Infantil Modelo',
      status: 'HOMOLOGADA',
      status_pagamento: 'ISENTO',
      elegivel: true,
      tardio: true,
      origem: 'Compensação tardia confirmada'
    }
  ];

  const SOLICITACOES_ATENDIMENTO_INICIAIS = [
    {
      id: 1,
      inscricao_id: 1005,
      protocolo: 'INS-2027-MOD005',
      candidato: 'Ana Clara Monteiro Dias',
      programa_id: 1,
      programa: 'Clínica Médica',
      situacao_analise: 'DEFERIDA',
      origem: 'Inscrição + Recurso Deferido',
      importado: false,
      necessidades: {
        acessibilidade_fisica: false,
        mobilidade_reduzida: false,
        sala_individual: true,
        lactante: false,
        tempo_adicional_minutos: 60,
        outras_necessidades: 'Necessita de sala individual silenciosa com tempo adicional de 60 minutos.'
      }
    },
    {
      id: 2,
      inscricao_id: 1018,
      protocolo: 'INS-2027-MOD018',
      candidato: 'Fábio Henrique Moura',
      programa_id: 1,
      programa: 'Clínica Médica',
      situacao_analise: 'DEFERIDA',
      origem: 'Solicitação na Inscrição',
      importado: true,
      necessidades: {
        acessibilidade_fisica: true,
        mobilidade_reduzida: true,
        sala_individual: false,
        lactante: false,
        tempo_adicional_minutos: 30,
        outras_necessidades: 'Sala no térreo com acesso sem escadas e carteira adaptada.'
      }
    },
    {
      id: 3,
      inscricao_id: 1047,
      protocolo: 'INS-2027-MOD047',
      candidato: 'Renata Dias Sampaio',
      programa_id: 2,
      programa: 'Cirurgia Geral',
      situacao_analise: 'PARCIALMENTE_DEFERIDA',
      origem: 'Análise da Comissão',
      importado: false,
      necessidades: {
        acessibilidade_fisica: false,
        mobilidade_reduzida: false,
        sala_individual: false,
        lactante: true,
        tempo_adicional_minutos: 30,
        outras_necessidades: 'Apoio para lactante com acompanhante em sala anexa e compensação de 30 min.'
      }
    },
    {
      id: 4,
      inscricao_id: 1076,
      protocolo: 'INS-2027-MOD076',
      candidato: 'Eduardo Gomes Teixeira (T2)',
      programa_id: 3,
      programa: 'Pediatria',
      situacao_analise: 'PENDENTE',
      origem: 'Aguardando decisão da comissão',
      importado: false,
      necessidades: {
        acessibilidade_fisica: true,
        mobilidade_reduzida: false,
        sala_individual: false,
        lactante: false,
        tempo_adicional_minutos: 0,
        outras_necessidades: 'Solicitou mesa com maior espaço lateral — pendente de parecer.'
      }
    },
    {
      id: 5,
      inscricao_id: 1098,
      protocolo: 'INS-2027-MOD098',
      candidato: 'Mariana Souza Oliveira (T2)',
      programa_id: 4,
      programa: 'Ginecologia e Obstetrícia',
      situacao_analise: 'INDEFERIDA',
      origem: 'Parecer da Comissão',
      importado: false,
      necessidades: {
        acessibilidade_fisica: false,
        mobilidade_reduzida: false,
        sala_individual: false,
        lactante: false,
        tempo_adicional_minutos: 60,
        outras_necessidades: 'Pedido sem comprovação exigida em edital.'
      }
    }
  ];

  const APLICACOES_LISTAGEM = [
    {
      id: 1,
      nome: 'PSURM Modelo 2027 — Prova Teórica — Acesso Direto (4h)',
      modalidade: 'Acesso Direto (4h)',
      processo: 'PSURM Modelo 2027',
      editais: ['01/2027'],
      abrangencia: '4 programas (Edital 01/2027)',
      data: '10/01/2027',
      turno: 'Manhã',
      horarios: 'Portões 07:00–07:45 · Prova 08:00–12:00',
      salas_qtd: 5,
      elegiveis: 110,
      alocados: 110,
      pendencias: 0,
      status: 'PUBLICADO',
      versao_vigente: 'v1',
      cartoes_ativos: true
    },
    {
      id: 2,
      nome: 'PSURM Modelo 2027 — Prova Teórica — Pré-Requisito (1h)',
      modalidade: 'Pré-Requisito e Ano Adicional (1h)',
      processo: 'PSURM Modelo 2027',
      editais: ['02/2027'],
      abrangencia: '2 programas selecionados (Anestesiologia, Cardiologia)',
      data: '10/01/2027',
      turno: 'Manhã',
      horarios: 'Portões 07:00–07:45 · Prova 08:00–09:00',
      salas_qtd: 1,
      elegiveis: 10,
      alocados: 10,
      pendencias: 0,
      status: 'DISTRIBUIDO',
      versao_vigente: null,
      cartoes_ativos: false
    },
    {
      id: 3,
      nome: 'PSURM Modelo 2027 — Simulado Interno de Conferência',
      modalidade: 'Prova Teórica Geral (4h)',
      processo: 'PSURM Modelo 2027',
      editais: ['01/2027', '02/2027'],
      abrangencia: 'Todos os programas dos editais',
      data: '17/01/2027',
      turno: 'Tarde',
      horarios: 'Portões 13:00–13:45 · Prova 14:00–18:00',
      salas_qtd: 4,
      elegiveis: 120,
      alocados: 0,
      pendencias: 0,
      status: 'RASCUNHO',
      versao_vigente: null,
      cartoes_ativos: false
    }
  ];

  function composicoesParaAgrupamento(agrupamento) {
    if (agrupamento === 'PROGRAMA') {
      return [
        { value: 'EXCLUSIVA_POR_PROGRAMA', label: 'Salas exclusivas por programa (permite compartilhamento expressamente autorizado)' },
        { value: 'COMPARTILHAMENTO_CONTROLADO', label: 'Salas compartilhadas com agrupamento por programa' }
      ];
    }
    if (agrupamento === 'INSTITUICAO') {
      return [
        { value: 'EXCLUSIVA_POR_INSTITUICAO', label: 'Salas exclusivas por instituição (1ª preferência)' },
        { value: 'COMPARTILHAMENTO_CONTROLADO', label: 'Salas compartilhadas agrupadas por instituição' }
      ];
    }
    if (agrupamento === 'EDITAL') {
      return [
        { value: 'EXCLUSIVA_POR_EDITAL', label: 'Salas exclusivas por edital' },
        { value: 'COMPARTILHAMENTO_CONTROLADO', label: 'Salas compartilhadas agrupadas por edital' }
      ];
    }
    return [
      { value: 'LIVRE_SEQUENCIAL', label: 'Preenchimento sequencial contínuo (sem exclusividade de grupo)' }
    ];
  }

  function somarMinutosHora(horaStr, minutos) {
    const m = String(horaStr || '12:00').match(/^(\d{2}):(\d{2})$/);
    if (!m) return horaStr || '12:00';
    const total = parseInt(m[1], 10) * 60 + parseInt(m[2], 10) + Number(minutos || 0);
    const hh = String(Math.floor(total / 60) % 24).padStart(2, '0');
    const mm = String(total % 60).padStart(2, '0');
    return hh + ':' + mm;
  }

  function nomeOrdenacao(cand, priorizarNomeSocial) {
    const base = (priorizarNomeSocial && cand.nome_social) ? cand.nome_social : cand.nome_completo;
    return String(base || '').toLocaleLowerCase('pt-BR');
  }

  function simularDistribuicao(opts) {
    const config = opts.config || {};
    const modo = opts.modo || 'INICIAL';
    const salas = (opts.salas || []).map(function (s, idx) {
      const capOp = Math.max(1, Number(s.capacidade_operacional || s.capacidade_fisica || 20));
      const res = Math.min(capOp, Math.max(0, Number(s.vagas_reservadas || 0)));
      return Object.assign({}, s, {
        ordem: s.ordem || (idx + 1),
        capacidade_operacional: capOp,
        vagas_reservadas: res,
        capacidade_automatica: Math.max(0, capOp - res),
        programas_ids: Array.isArray(s.programas_ids) ? s.programas_ids.slice() : [],
        instituicoes_ids: Array.isArray(s.instituicoes_ids) ? s.instituicoes_ids.slice() : [],
        editais_ids: Array.isArray(s.editais_ids) ? s.editais_ids.slice() : [],
        dedicada_atendimento_especial: Boolean(s.dedicada_atendimento_especial)
      });
    }).sort(function (a, b) { return a.ordem - b.ordem; });

    const atendimentosMap = {};
    (opts.atendimentos || []).forEach(function (at) {
      if (at && at.importado) {
        atendimentosMap[at.inscricao_id] = at;
      }
    });

    const preservadosMap = {};
    if (modo === 'COMPLEMENTAR' && Array.isArray(opts.alocacoesAtuais)) {
      opts.alocacoesAtuais.forEach(function (al) {
        preservadosMap[al.inscricao_id] = al;
      });
    }

    const candidatos = (opts.candidatos || []).filter(function (c) {
      if (!c.elegivel) return false;
      if (Array.isArray(config.editais_ids) && config.editais_ids.length && config.editais_ids.indexOf(c.edital_id) === -1) {
        return false;
      }
      if (config.abrangencia === 'PROGRAMAS_SELECIONADOS' && Array.isArray(config.programas_ids)) {
        if (config.programas_ids.indexOf(c.programa_id) === -1) return false;
      }
      return true;
    });

    const agrupamento = config.agrupamento || 'PROGRAMA';
    const composicao = config.composicao || composicoesParaAgrupamento(agrupamento)[0].value;
    const ordenacao = config.ordenacao || 'ALFABETICA_ASC';
    const priorizarNS = config.priorizar_nome_social !== false;
    const terminoRegular = config.termino_prova || '12:00';

    const ordenados = candidatos.slice().sort(function (a, b) {
      const atA = atendimentosMap[a.inscricao_id];
      const atB = atendimentosMap[b.inscricao_id];
      const prioA = atA ? (atA.necessidades.sala_individual ? 0 : 1) : 2;
      const prioB = atB ? (atB.necessidades.sala_individual ? 0 : 1) : 2;
      if (prioA !== prioB) return prioA - prioB;

      if (agrupamento === 'PROGRAMA' && a.programa_id !== b.programa_id) return a.programa_id - b.programa_id;
      if (agrupamento === 'INSTITUICAO' && a.instituicao_id !== b.instituicao_id) return a.instituicao_id - b.instituicao_id;
      if (agrupamento === 'EDITAL' && a.edital_id !== b.edital_id) return a.edital_id - b.edital_id;

      if (ordenacao === 'INSCRICAO_ASC') return a.inscricao_id - b.inscricao_id;
      const na = nomeOrdenacao(a, priorizarNS);
      const nb = nomeOrdenacao(b, priorizarNS);
      const cmp = na.localeCompare(nb, 'pt-BR');
      return ordenacao === 'ALFABETICA_DESC' ? -cmp : cmp;
    });

    const ocupacao = {};
    salas.forEach(function (s) {
      ocupacao[s.id] = {
        sala: s,
        itens: [],
        grupos_ativos: {},
        exclusiva_individual: false,
        comp_programas: {}
      };
    });

    const alocacoes = [];
    const pendencias = [];
    let preservadosCount = 0;

    // 1. Restaurar preservados em modo COMPLEMENTAR
    ordenados.forEach(function (cand) {
      const prev = preservadosMap[cand.inscricao_id];
      if (!prev || !ocupacao[prev.sala_id]) return;
      const st = ocupacao[prev.sala_id];
      const at = atendimentosMap[cand.inscricao_id] || null;
      const tempoAdd = at ? Number(at.necessidades.tempo_adicional_minutos || 0) : 0;
      const item = Object.assign({}, prev, {
        preservado: true,
        atendimento_especial: Boolean(at),
        tempo_adicional_minutos: tempoAdd,
        termino_individual: somarMinutosHora(terminoRegular, tempoAdd)
      });
      st.itens.push(item);
      st.grupos_ativos[grupoKey(cand, agrupamento)] = true;
      st.comp_programas[cand.programa_nome] = (st.comp_programas[cand.programa_nome] || 0) + 1;
      if (at && at.necessidades.sala_individual) st.exclusiva_individual = true;
      alocacoes.push(item);
      preservadosCount++;
    });

    function grupoKey(cand, agr) {
      if (agr === 'PROGRAMA') return 'P:' + cand.programa_id;
      if (agr === 'INSTITUICAO') return 'I:' + cand.instituicao_id;
      if (agr === 'EDITAL') return 'E:' + cand.edital_id;
      return 'ALL';
    }

    function salaAceitaCandidato(st, cand, at) {
      const s = st.sala;
      if (st.exclusiva_individual) return { ok: false, motivo: 'Sala reservada exclusivamente para atendimento individual' };
      if (st.itens.length >= s.capacidade_automatica) return { ok: false, motivo: 'Capacidade automática atingida' };

      if (at) {
        if ((at.necessidades.acessibilidade_fisica || at.necessidades.mobilidade_reduzida) && !s.acessivel_mobilidade) {
          return { ok: false, motivo: 'Sala sem acessibilidade física/mobilidade reduzida' };
        }
        if ((at.necessidades.sala_individual || at.necessidades.lactante || at.necessidades.tempo_adicional_minutos > 0) && !s.permite_atendimento_especial) {
          return { ok: false, motivo: 'Sala não habilitada para atendimento especial' };
        }
        if (at.necessidades.sala_individual && st.itens.length > 0) {
          return { ok: false, motivo: 'Sala individual requer ambiente exclusivo desocupado' };
        }
      } else if (s.dedicada_atendimento_especial) {
        return { ok: false, motivo: 'Sala dedicada exclusivamente a atendimento especial' };
      }

      if (s.editais_ids.length && s.editais_ids.indexOf(cand.edital_id) === -1) {
        return { ok: false, motivo: 'Restrição de edital da sala' };
      }
      if (s.programas_ids.length && s.programas_ids.indexOf(cand.programa_id) === -1) {
        return { ok: false, motivo: 'Restrição de programa da sala' };
      }
      if (s.instituicoes_ids.length && s.instituicoes_ids.indexOf(cand.instituicao_id) === -1) {
        return { ok: false, motivo: 'Restrição de instituição da sala' };
      }

      const gKey = grupoKey(cand, agrupamento);
      const gruposExistentes = Object.keys(st.grupos_ativos);
      const exigeExclusiva = composicao === 'EXCLUSIVA_POR_PROGRAMA' || composicao === 'EXCLUSIVA_POR_INSTITUICAO' || composicao === 'EXCLUSIVA_POR_EDITAL';
      const compartilhamentoAutorizadoNaSala =
        (composicao === 'EXCLUSIVA_POR_PROGRAMA' && s.programas_ids.length >= 2) ||
        (composicao === 'EXCLUSIVA_POR_INSTITUICAO' && s.instituicoes_ids.length >= 2) ||
        (composicao === 'EXCLUSIVA_POR_EDITAL' && s.editais_ids.length >= 2) ||
        (Boolean(at) && s.dedicada_atendimento_especial);

      if (exigeExclusiva && !compartilhamentoAutorizadoNaSala && gruposExistentes.length > 0 && !st.grupos_ativos[gKey]) {
        return { ok: false, motivo: 'Exclusividade de grupo na sala' };
      }

      return { ok: true };
    }

    // 2. Alocar demais elegíveis
    ordenados.forEach(function (cand) {
      if (preservadosMap[cand.inscricao_id]) return;
      const at = atendimentosMap[cand.inscricao_id] || null;
      let escolhida = null;
      let ultimoMotivo = 'Capacidade automática insuficiente nas salas compatíveis';

      // Para sala individual, prioriza a menor sala compatível (evita desperdiçar sala grande);
      // para demais atendimentos especiais, prioriza sala dedicada.
      const candidatasSalas = salas.slice().sort(function (a, b) {
        if (at && at.necessidades.sala_individual) {
          if (a.capacidade_automatica !== b.capacidade_automatica) {
            return a.capacidade_automatica - b.capacidade_automatica;
          }
        } else if (at) {
          if (a.dedicada_atendimento_especial !== b.dedicada_atendimento_especial) {
            return a.dedicada_atendimento_especial ? -1 : 1;
          }
        }
        return a.ordem - b.ordem;
      });

      for (let i = 0; i < candidatasSalas.length; i++) {
        const st = ocupacao[candidatasSalas[i].id];
        const check = salaAceitaCandidato(st, cand, at);
        if (check.ok) {
          escolhida = st;
          break;
        }
        ultimoMotivo = check.motivo;
      }

      if (!escolhida) {
        pendencias.push({
          inscricao_id: cand.inscricao_id,
          protocolo: cand.protocolo,
          candidato: cand.nome_completo,
          programa_nome: cand.programa_nome,
          motivo: at && at.necessidades.sala_individual
            ? 'Sem sala individual disponível habilitada para atendimento especial'
            : ultimoMotivo
        });
        return;
      }

      const tempoAdd = at ? Number(at.necessidades.tempo_adicional_minutos || 0) : 0;
      const item = {
        inscricao_id: cand.inscricao_id,
        protocolo: cand.protocolo,
        nome_exibicao: (priorizarNS && cand.nome_social) ? cand.nome_social : cand.nome_completo,
        nome_completo: cand.nome_completo,
        nome_social: cand.nome_social,
        cpf_mascarado: cand.cpf_mascarado,
        edital_numero: cand.edital_numero,
        programa_id: cand.programa_id,
        programa_nome: cand.programa_nome,
        instituicao_sigla: cand.instituicao_sigla,
        sala_id: escolhida.sala.id,
        sala_nome: escolhida.sala.nome,
        bloco: escolhida.sala.bloco,
        andar: escolhida.sala.andar,
        local_nome: escolhida.sala.local_nome || 'Centro Educacional Amazonas Norte',
        ordem_sala: escolhida.itens.length + 1,
        preservado: false,
        atendimento_especial: Boolean(at),
        atendimento_resumo: at ? resumirAtendimento(at.necessidades) : '—',
        tempo_adicional_minutos: tempoAdd,
        termino_individual: somarMinutosHora(terminoRegular, tempoAdd)
      };

      escolhida.itens.push(item);
      escolhida.grupos_ativos[grupoKey(cand, agrupamento)] = true;
      escolhida.comp_programas[cand.programa_nome] = (escolhida.comp_programas[cand.programa_nome] || 0) + 1;
      if (at && at.necessidades.sala_individual) escolhida.exclusiva_individual = true;
      alocacoes.push(item);
    });

    const resumoSalas = salas.map(function (s) {
      const st = ocupacao[s.id];
      const maxTempo = st.itens.reduce(function (acc, it) { return Math.max(acc, it.tempo_adicional_minutos || 0); }, 0);
      return {
        sala_id: s.id,
        nome: s.nome,
        local_nome: s.local_nome || 'Centro Educacional Amazonas Norte',
        bloco: s.bloco,
        andar: s.andar,
        capacidade_fisica: s.capacidade_fisica,
        capacidade_operacional: s.capacidade_operacional,
        vagas_reservadas: s.vagas_reservadas,
        capacidade_automatica: s.capacidade_automatica,
        alocados: st.itens.length,
        vagas_restantes: Math.max(0, s.capacidade_automatica - st.itens.length),
        ocupacao_pct: s.capacidade_operacional > 0 ? Math.round((st.itens.length / s.capacidade_operacional) * 100) : 0,
        atendimento_especial_qtd: st.itens.filter(function (it) { return it.atendimento_especial; }).length,
        exclusiva_individual: st.exclusiva_individual,
        termino_efetivo_sala: somarMinutosHora(terminoRegular, maxTempo),
        composicao_programas: Object.keys(st.comp_programas).map(function (k) {
          return { programa: k, qtd: st.comp_programas[k] };
        })
      };
    });

    const totalCapAuto = salas.reduce(function (acc, s) { return acc + s.capacidade_automatica; }, 0);

    return {
      modo: modo,
      elegiveis: ordenados.length,
      propostos_novos: alocacoes.length - preservadosCount,
      preservados: preservadosCount,
      total_alocados: alocacoes.length,
      pendencias: pendencias,
      vagas_restantes: Math.max(0, totalCapAuto - alocacoes.length),
      resumo_salas: resumoSalas,
      alocacoes: alocacoes,
      gerado_em: 'Agora (simulação local — válida por 30 min)'
    };
  }

  function resumirAtendimento(nec) {
    if (!nec) return '—';
    const tags = [];
    if (nec.sala_individual) tags.push('Sala individual');
    if (nec.acessibilidade_fisica) tags.push('Acessibilidade física');
    if (nec.mobilidade_reduzida) tags.push('Mobilidade reduzida');
    if (nec.lactante) tags.push('Lactante');
    if (Number(nec.tempo_adicional_minutos || 0) > 0) tags.push('+' + nec.tempo_adicional_minutos + ' min');
    return tags.length ? tags.join(' · ') : 'Atendimento operacional';
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  window.AREMAN_ENS_DEMO = {
    PROCESSO: PROCESSO,
    EDITAIS: EDITAIS,
    INSTITUICOES: INSTITUICOES,
    PROGRAMAS: PROGRAMAS,
    LOCAIS_INICIAIS: LOCAIS_INICIAIS,
    CEPS_LOCAL: CEPS_LOCAL,
    CANDIDATOS_BASE: gerarCandidatosBase(),
    CANDIDATOS_TARDIOS: CANDIDATOS_TARDIOS,
    SOLICITACOES_ATENDIMENTO_INICIAIS: SOLICITACOES_ATENDIMENTO_INICIAIS,
    APLICACOES_LISTAGEM: APLICACOES_LISTAGEM,
    composicoesParaAgrupamento: composicoesParaAgrupamento,
    somarMinutosHora: somarMinutosHora,
    resumirAtendimento: resumirAtendimento,
    simularDistribuicao: simularDistribuicao,
    clone: clone
  };
})();

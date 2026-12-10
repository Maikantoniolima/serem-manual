/**
 * Manual AREMAN — Catálogo Modular de Roteiros Guiados do Portal Público (Etapa 5)
 * Carregado sob demanda apenas nas demonstrações do Portal Público (prefixo `portal-`).
 * Reutiliza integralmente o motor compartilhado (treinamento-guiado.js) com padrão Etapa 3.1 / Etapa 5.
 * A demonstração de Autenticidade Documental reutiliza diretamente o roteiro `cand-autenticidade` sem duplicação.
 */
(function () {
  'use strict';

  const R = window.AREMAN_ROTEIROS_GUIADOS || {};

  // =========================================================================
  // 1. PÁGINA INICIAL DO PORTAL PÚBLICO
  // =========================================================================
  R['portal-inicio'] = {
    titulo: 'Navegação na Página Inicial do Portal Público',
    resumo: 'Você aprendeu a localizar processos seletivos na página inicial, consultar publicações e comunicados e identificar o acesso à Área do Candidato e à validação de autenticidade.',
    passos: [
      {
        titulo: 'Localize os processos em destaque',
        instrucao: 'Observe o cabeçalho institucional e o atalho principal para processos seletivos e clique em "Próximo".',
        porque: 'A página inicial reúne os processos em andamento e os filtros rápidos de situação (abertas, em breve, em andamento e finalizados).',
        tipo: 'observe',
        selector: ['a[href="#processos"]', 'main h1']
      },
      {
        titulo: 'Pesquise processos seletivos pelo nome ou edital',
        instrucao: 'Digite "Residência" no campo de busca de processos da página inicial e clique em "Próximo".',
        porque: 'A busca direta por nome ou código do edital agiliza a localização do processo seletivo desejado sem precisar percorrer toda a lista.',
        tipo: 'input',
        valorDemo: 'Residência',
        selector: ['input[type="search"][name="q"]', 'main input[name="q"]'],
        validar: (el) => (el.value || '').trim().length >= 3,
        mensagemErro: 'Digite ao menos 3 caracteres para pesquisar processos (ex.: Residência).'
      },
      {
        titulo: 'Identifique o bloco de validação e canais de apoio',
        instrucao: 'Observe a área de publicações, validação rápida de autenticidade e os links para Central de Ajuda e Suporte, depois clique em "Concluir".',
        porque: 'A partir do Portal Público qualquer cidadão pode consultar atos oficiais, verificar documentos e acessar a Área do Candidato.',
        tipo: 'observe',
        selector: ['input[name="codigo"]', 'a[href="#demo/ajuda"]']
      }
    ]
  };

  // =========================================================================
  // 2. LISTAGEM PÚBLICA DE PROCESSOS SELETIVOS
  // =========================================================================
  R['portal-processos'] = {
    titulo: 'Consulta e Filtragem de Processos Seletivos',
    resumo: 'Você praticou a pesquisa por texto, a abertura dos filtros por situação/ano/programa e a localização de processos públicos disponíveis.',
    passos: [
      {
        titulo: 'Pesquise pelo título ou código do processo',
        instrucao: 'Digite "PSU-2026" no campo de busca de processos e clique em "Próximo".',
        porque: 'A pesquisa por código do edital ou palavra-chave filtra rapidamente os processos seletivos publicados.',
        tipo: 'input',
        valorDemo: 'PSU-2026',
        selector: ['#q', 'input[name="q"]'],
        validar: (el) => (el.value || '').trim().length >= 3,
        mensagemErro: 'Digite ao menos 3 caracteres no campo de busca (ex.: PSU-2026).'
      },
      {
        titulo: 'Explore o filtro de situação do processo',
        instrucao: 'Clique no botão do seletor "Situação" para visualizar as opções de filtragem disponíveis.',
        porque: 'Combinar filtros de situação, ano e programa permite encontrar exatamente os certames com inscrições abertas ou em andamento.',
        tipo: 'click',
        selector: ['#situacao-btn']
      },
      {
        titulo: 'Confira a listagem de processos disponíveis',
        instrucao: 'Observe os cartões de processos seletivos com período, situação e link para os detalhes públicos, depois clique em "Concluir".',
        porque: 'Na página de detalhes você encontra edital, cronograma, vagas por instituição e o botão para iniciar a inscrição.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('main article, main section, main h1')
      }
    ]
  };

  // =========================================================================
  // 3. DETALHES PÚBLICOS DO PROCESSO SELETIVO
  // =========================================================================
  R['portal-processo-detalhe'] = {
    titulo: 'Consulta de Edital, Cronograma e Vagas do Processo',
    resumo: 'Você aprendeu a conferir os dados públicos de um processo seletivo: resumo, cronograma, quadro de vagas, publicações vinculadas e acesso à inscrição.',
    passos: [
      {
        titulo: 'Confira a identificação e situação do processo',
        instrucao: 'Observe o título do processo, o status atual e o botão de acesso à Área do Candidato no topo, depois clique em "Próximo".',
        porque: 'Antes de iniciar uma inscrição, confirme se o processo corresponde ao edital e ao ano letivo pretendidos.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('main h1')?.closest('div') || doc.querySelector('main article')
      },
      {
        titulo: 'Localize o botão de inscrição na Área do Candidato',
        instrucao: 'Observe o botão que direciona ao login da Área do Candidato para realizar ou acompanhar sua inscrição e clique em "Próximo".',
        porque: 'As inscrições são feitas exclusivamente na Área do Candidato mediante autenticação, preservando o histórico e os comprovantes.',
        tipo: 'observe',
        selector: ['a[href="#demo/login"]']
      },
      {
        titulo: 'Consulte o edital e publicações oficiais vinculadas',
        instrucao: 'Observe os links para o edital completo, retificações e atos oficiais vinculados a este certame e clique em "Próximo".',
        porque: 'Toda regra de vagas, cotas, bonificações, isenção e prazos é regida pelo edital oficial e suas retificações.',
        tipo: 'observe',
        selector: ['a[href*="#demo/publicacoes"]', 'main article']
      },
      {
        titulo: 'Verifique cronograma e quadro de vagas',
        instrucao: 'Observe as informações públicas de cronograma e distribuição de vagas/programas na página do processo e clique em "Concluir".',
        porque: 'Conferir datas-limite de inscrição, pagamento, isenção e envio documental evita perda de prazo.',
        tipo: 'observe',
        resolver: (doc) => {
          const sections = doc.querySelectorAll('main section');
          return sections[sections.length - 1] || doc.querySelector('main article');
        }
      }
    ]
  };

  // =========================================================================
  // 4. PUBLICAÇÕES OFICIAIS DO PORTAL PÚBLICO
  // =========================================================================
  R['portal-publicacoes'] = {
    titulo: 'Consulta e Filtragem de Publicações Oficiais',
    resumo: 'Você aprendeu a pesquisar editais, retificações e demais atos oficiais publicados no Portal Público utilizando busca textual e filtros.',
    passos: [
      {
        titulo: 'Pesquise por título ou identificador do ato',
        instrucao: 'Digite "Resultado" no campo de busca de publicações oficiais e clique em "Próximo".',
        porque: 'A busca textual localiza rapidamente editais, retificações, convocações e resultados sem precisar navegar página por página.',
        tipo: 'input',
        valorDemo: 'Resultado',
        selector: ['#q', 'input[name="q"]'],
        validar: (el) => (el.value || '').trim().length >= 3,
        mensagemErro: 'Digite ao menos 3 caracteres para pesquisar publicações (ex.: Resultado).'
      },
      {
        titulo: 'Filtre por processo seletivo',
        instrucao: 'Clique no seletor "Processo" para visualizar os processos seletivos disponíveis para filtragem.',
        porque: 'Filtrar pelo processo separa exclusivamente os documentos oficiais vinculados ao certame de seu interesse.',
        tipo: 'click',
        selector: ['#processo-btn']
      },
      {
        titulo: 'Acesse o documento oficial publicado',
        instrucao: 'Observe na listagem o título do ato oficial, a data de publicação e o link para leitura/download do arquivo, depois clique em "Concluir".',
        porque: 'Apenas documentos oficialmente publicados no Portal possuem validade pública para contagem de prazos e recursos.',
        tipo: 'observe',
        selector: ['main article a', 'main article']
      }
    ]
  };

  // =========================================================================
  // 5. RESULTADOS E CLASSIFICAÇÕES PÚBLICAS
  // =========================================================================
  R['portal-resultados'] = {
    titulo: 'Consulta Pública de Resultados e Classificações',
    resumo: 'Você praticou a filtragem de resultados oficiais no Portal Público por termo de busca, tipo de publicação e processo seletivo.',
    passos: [
      {
        titulo: 'Pesquise o resultado desejado',
        instrucao: 'Digite "Preliminar" no campo de busca de resultados e clique em "Próximo".',
        porque: 'A página de Resultados já aplica previamente o filtro de publicações do tipo Resultado para facilitar a conferência pública.',
        tipo: 'input',
        valorDemo: 'Preliminar',
        selector: ['#q', 'input[name="q"]'],
        validar: (el) => (el.value || '').trim().length >= 3,
        mensagemErro: 'Digite ao menos 3 caracteres no campo de busca (ex.: Preliminar).'
      },
      {
        titulo: 'Confira o filtro por processo seletivo',
        instrucao: 'Clique no botão do filtro "Processo" para visualizar como restringir os resultados a um certame específico.',
        porque: 'Em períodos com mais de um processo ativo, filtrar pelo processo evita consultar listas de classificação de outro edital.',
        tipo: 'click',
        selector: ['#processo-btn']
      },
      {
        titulo: 'Consulte a lista oficial publicada',
        instrucao: 'Observe o item de resultado listado com acesso ao documento oficial em PDF e clique em "Concluir".',
        porque: 'Os resultados oficiais publicados servem de referência formal para eventual interposição de recurso dentro do prazo previsto no cronograma.',
        tipo: 'observe',
        selector: ['main article a', 'main article']
      }
    ]
  };

  // =========================================================================
  // 6. CENTRAL DE AJUDA DO PORTAL PÚBLICO
  // =========================================================================
  R['portal-ajuda'] = {
    titulo: 'Pesquisa na Central de Ajuda do Portal Público',
    resumo: 'Você aprendeu a filtrar perguntas frequentes por categoria, buscar por palavra-chave, aplicar o filtro e consultar os canais oficiais de suporte.',
    passos: [
      {
        titulo: 'Filtre por categoria de dúvida',
        instrucao: 'Selecione uma categoria no seletor "Categoria" (ex.: Pagamento ou Inscrição) e clique em "Próximo".',
        porque: 'Agrupar as perguntas frequentes por tema ajuda a encontrar rapidamente respostas sobre inscrição, pagamento, documentos e recursos.',
        tipo: 'select',
        resolver: (doc) => doc.querySelector('#categoria, select[name="categoria"]'),
        executar: (target, _doc, helpers) => {
          const opt = Array.from(target.options || []).find((o) => o.value && o.value.trim() !== '');
          helpers.setInputValue(target, opt ? opt.value : target.value);
        },
        validar: (el) => (el.value || '').trim().length > 0,
        mensagemErro: 'Selecione uma categoria específica na lista.'
      },
      {
        titulo: 'Pesquise por palavra-chave',
        instrucao: 'Digite uma palavra-chave no campo de busca da Central de Ajuda (ex.: PIX) e clique em "Próximo".',
        porque: 'A busca textual localiza perguntas e respostas que contenham exatamente o termo pesquisado.',
        tipo: 'input',
        valorDemo: 'PIX',
        selector: ['main input[type="search"]', 'main input[type="text"]', 'main input[name="q"]'],
        validar: (el) => (el.value || '').trim().length >= 2,
        mensagemErro: 'Digite ao menos 2 caracteres na busca (ex.: PIX).'
      },
      {
        titulo: 'Aplique o filtro de perguntas frequentes',
        instrucao: 'Clique no botão de filtrar/buscar para atualizar a lista de perguntas exibidas.',
        porque: 'Após aplicar o filtro, você pode expandir cada pergunta ou limpar os filtros para visualizar todas as FAQs novamente.',
        tipo: 'click',
        selector: ['main button[type="submit"]', 'main form button']
      },
      {
        titulo: 'Identifique quando acionar o Suporte',
        instrucao: 'Observe os cartões de acesso ao Manual do Candidato e à abertura de chamado de suporte, depois clique em "Concluir".',
        porque: 'Quando sua dúvida envolver uma situação específica de inscrição, utilize a abertura de chamado autenticado na Área do Candidato.',
        tipo: 'observe',
        selector: ['a[href="#demo/candidato/suporte"]', 'main']
      }
    ]
  };

  window.AREMAN_ROTEIROS_GUIADOS = R;
})();

/**
 * Manual AREMAN — Catálogo Modular de Roteiros Guiados dos Avaliadores (Etapa 4)
 * Carregado sob demanda apenas nas demonstrações da área dos Avaliadores (prefixo `aval-`).
 * Contempla os dois perfis reais sem misturar responsabilidades:
 * - Avaliador de Banca Curricular (AVALIADOR)
 * - Avaliador / Analista de Recursos (ANALISTA_RECURSOS)
 * Reutiliza integralmente o motor compartilhado (treinamento-guiado.js) com padrão Etapa 3.1.
 */
(function () {
  'use strict';

  const R = window.AREMAN_ROTEIROS_GUIADOS || {};

  function findButtonByText(doc, regex) {
    const btns = Array.from(doc.querySelectorAll('main button, main a, [role="dialog"] button, form button'));
    return btns.find((b) => {
      const style = window.getComputedStyle(b);
      if (style.display === 'none' || style.visibility === 'hidden') return false;
      const rect = b.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && regex.test((b.textContent || '').trim());
    }) || null;
  }

  // =========================================================================
  // 1. VERIFICAÇÃO EM DOIS FATORES (2FA) — ANALISTA DE RECURSOS
  // =========================================================================
  R['aval-recursos-2fa'] = {
    titulo: 'Verificação em Dois Fatores (2FA) — Analista de Recursos',
    resumo: 'Você aprendeu a concluir a verificação em dois fatores (2FA) exigida para o acesso seguro à fila de recursos administrativos.',
    passos: [
      {
        titulo: 'Confira a exigência de 2FA do perfil',
        instrucao: 'Observe o aviso de verificação em dois fatores exibido antes da liberação da fila de recursos e clique em "Próximo".',
        porque: 'O perfil de Analista de Recursos acessa peças recursais e decisões sensíveis; por segurança, o sistema exige a confirmação periódica por código numérico de 6 dígitos.',
        tipo: 'observe',
        selector: ['main form', 'form']
      },
      {
        titulo: 'Informe o código numérico de 6 dígitos',
        instrucao: 'Digite o código demonstrativo de 6 dígitos (123456) no campo de verificação e clique em "Próximo".',
        porque: 'O código temporário é enviado ao e-mail institucional cadastrado e possui prazo de validade curto; nunca compartilhe o código com terceiros.',
        tipo: 'input',
        valorDemo: '123456',
        selector: ['#codigo', 'input[name="codigo"]'],
        validar: (el) => /^\d{6}$/.test((el.value || '').trim()),
        mensagemErro: 'Informe exatamente 6 dígitos numéricos no campo de código (ex.: 123456).'
      },
      {
        titulo: 'Confirme a verificação de acesso',
        instrucao: 'Clique no botão de confirmação do formulário 2FA para concluir o acesso demonstrativo.',
        porque: 'Somente após a validação do código o sistema libera a fila de recursos atribuídos ao analista.',
        tipo: 'click',
        selector: ['form button[type="submit"]', 'button[type="submit"]']
      }
    ]
  };

  // =========================================================================
  // 2. PRIMEIRO ACESSO — AVALIADOR DE BANCA CURRICULAR
  // =========================================================================
  R['aval-banca-primeiro-acesso'] = {
    titulo: 'Primeiro Acesso do Avaliador de Banca Curricular',
    resumo: 'Você conferiu as orientações iniciais do primeiro acesso e liberou o Painel do Avaliador de Banca com escopo restrito às suas atribuições.',
    passos: [
      {
        titulo: 'Leia as orientações iniciais da banca',
        instrucao: 'Observe o modal de boas-vindas apresentado no primeiro acesso do Avaliador de Banca Curricular e clique em "Próximo".',
        porque: 'O avaliador possui acesso restrito às fichas curriculares que lhe foram formalmente atribuídas, sem acesso a módulos administrativos globais.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('[role="dialog"], .fixed.inset-0 > div, main')
      },
      {
        titulo: 'Conclua o aviso inicial',
        instrucao: 'Clique no botão de confirmação do modal inicial para registrar a leitura e acessar o painel.',
        porque: 'Concluir o aviso libera a visualização completa dos indicadores, prazos e atalhos de avaliações atribuídas.',
        tipo: 'click',
        resolver: (doc) => doc.querySelector('button[\\@click*="concluir"]') || findButtonByText(doc, /entendi|acessar|continuar|concluir/i)
      },
      {
        titulo: 'Confira o painel inicial liberado',
        instrucao: 'Observe a área principal do painel do avaliador após o fechamento do modal e clique em "Concluir".',
        porque: 'A partir do painel você acompanha a faixa superior de avisos, o total de fichas pendentes e acessa rapidamente a tela Minhas Avaliações.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('main h1')?.closest('div') || doc.querySelector('main > div > div') || doc.querySelector('main')
      }
    ]
  };

  // =========================================================================
  // 3. PAINEL DO AVALIADOR DE BANCA
  // =========================================================================
  R['aval-banca-painel'] = {
    titulo: 'Painel do Avaliador de Banca Curricular',
    resumo: 'Você aprendeu a interpretar os indicadores de atribuições, consultar alertas no sino de notificações e localizar o acesso a Minhas Avaliações.',
    passos: [
      {
        titulo: 'Confira indicadores de atribuições e prazos',
        instrucao: 'Observe os cartões de resumo com avaliações atribuídas, pendências, prazos e concluídas no painel e clique em "Próximo".',
        porque: 'O painel consolida exclusivamente as suas atribuições de banca curricular, permitindo priorizar fichas com prazo mais próximo.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('main h1')?.closest('div') || doc.querySelector('main > div > div') || doc.querySelector('main')
      },
      {
        titulo: 'Consulte o sino de notificações',
        instrucao: 'Clique no ícone do sino de notificações no topo para verificar alertas recentes de atribuição ou reabertura.',
        porque: 'Comunicações operacionais sobre novas fichas distribuídas ou prazos de banca ficam centralizadas no painel de notificações.',
        tipo: 'click',
        selector: ['button[\\@click*="openNotifications"]']
      },
      {
        titulo: 'Localize o acesso a Minhas Avaliações',
        instrucao: 'Observe o atalho para "Minhas Avaliações" no menu lateral e clique em "Concluir".',
        porque: 'É em Minhas Avaliações que você filtra protocolos, verifica o status de cada ficha e inicia ou retoma a análise curricular.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('a[href*="banca-avaliacoes.html"]') || doc.querySelector('nav')
      }
    ]
  };

  // =========================================================================
  // 4. MINHAS AVALIAÇÕES — LOCALIZAÇÃO DA FICHA
  // =========================================================================
  R['aval-banca-avaliacoes'] = {
    titulo: 'Localização de Ficha Curricular em Minhas Avaliações',
    resumo: 'Você praticou a busca por protocolo, o uso do filtro de situação e a identificação de fichas em análise, bloqueadas e concluídas.',
    passos: [
      {
        titulo: 'Pesquise pela inscrição atribuída',
        instrucao: 'Digite o protocolo demonstrativo INS-2026-DEMO01 no campo de busca e clique em "Próximo".',
        porque: 'A busca por protocolo ou nome agiliza a localização de uma ficha específica quando há dezenas de candidatos atribuídos à banca.',
        tipo: 'input',
        valorDemo: 'INS-2026-DEMO01',
        selector: ['#busca', 'input[name="busca"]'],
        validar: (el) => (el.value || '').trim().length >= 3,
        mensagemErro: 'Digite ao menos 3 caracteres no campo de busca (ex.: INS-2026-DEMO01).'
      },
      {
        titulo: 'Confira o filtro por situação da ficha',
        instrucao: 'Clique no seletor de status para visualizar as opções de filtragem das avaliações curriculares.',
        porque: 'Filtrar por situação separa fichas pendentes e em análise das fichas já concluídas ou temporariamente bloqueadas.',
        tipo: 'click',
        selector: ['#status-btn']
      },
      {
        titulo: 'Identifique candidato, edital e situação',
        instrucao: 'Observe na listagem os dados do candidato, o edital vinculado e o indicador de situação de cada ficha e clique em "Próximo".',
        porque: 'Conferir edital e programa antes de abrir a ficha evita aplicar critérios ou tetos de pontuação de outro processo seletivo.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('main table, main tbody, main .divide-y, main')
      },
      {
        titulo: 'Identifique o botão de abertura da ficha',
        instrucao: 'Observe o botão de acesso à ficha em análise (diferente das fichas bloqueadas ou concluídas) e clique em "Concluir".',
        porque: 'Ao abrir uma ficha livre, o sistema registra reserva temporária de edição para evitar avaliações simultâneas.',
        tipo: 'observe',
        selector: ['a[href*="banca-ficha-em-analise.html"]']
      }
    ]
  };

  // =========================================================================
  // 5. FICHA DE AVALIAÇÃO CURRICULAR — VISUALIZAÇÃO OBRIGATÓRIA E PONTUAÇÃO (PRIORIDADE MÁXIMA)
  // =========================================================================
  R['aval-banca-ficha'] = {
    titulo: 'Avaliação Curricular: Visualização Obrigatória, Pontuação e Finalização',
    resumo: 'Você executou o fluxo completo da banca curricular: visualização obrigatória do PDF, liberação real do critério, validação de pontuação dentro do limite, parecer técnico e conferência da finalização.',
    passos: [
      {
        titulo: 'Confira a ficha e o bloqueio antes da leitura',
        instrucao: 'Observe os dados do candidato, o resumo de pontuação e note que o Item 2.1 está com a avaliação bloqueada até a visualização do comprovante. Clique em "Próximo".',
        porque: 'O AREMAN bloqueia a atribuição de nota de qualquer item enquanto o avaliador não abrir e conferir o documento anexado pelo candidato.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('main h1')?.closest('div') || doc.querySelector('main > div > div') || doc.querySelector('main')
      },
      {
        titulo: 'Abra o documento obrigatório do Item 2.1',
        instrucao: 'Clique no botão de visualizar o certificado do Item 2.1 (certificado_estagio_clinica_160h) para cumprir a visualização obrigatória.',
        porque: 'A visualização documental gera registro auditável de leitura e destrava os botões de avaliação exclusivamente para o item conferido.',
        tipo: 'click',
        resolver: (doc) => doc.querySelector('button[\\@click*="certificado-estagio-clinica-160h-demo.pdf"]')
      },
      {
        titulo: 'Confira o PDF e feche o visualizador',
        instrucao: 'Após conferir o comprovante no visualizador, clique no botão de fechar o visualizador para retornar à ficha.',
        porque: 'Ao concluir a visualização, o sistema libera automaticamente as ações de validação e pontuação do Item 2.1.',
        tipo: 'click',
        resolver: (doc) => doc.querySelector('button[\\@click*="fecharVisualizador"]')
      },
      {
        titulo: 'Abra a avaliação do Item 2.1 (agora liberado)',
        instrucao: 'Clique no botão de validar e pontuar o Item 2.1 (agora habilitado após a leitura do comprovante).',
        porque: 'Somente após cumprir a visualização obrigatória o botão de avaliação deixa de estar desabilitado.',
        tipo: 'click',
        resolver: (doc) => {
          const btns = Array.from(doc.querySelectorAll('button[\\@click*="abrirModalAvaliacao"]'));
          return btns.find((b) => {
            const attr = b.getAttribute('@click') || '';
            const r = b.getBoundingClientRect();
            return attr.includes('46') && attr.includes("'VALIDO'") && !b.disabled && r.width > 0 && r.height > 0;
          }) || btns.find((b) => {
            const attr = b.getAttribute('@click') || '';
            return attr.includes('46') && attr.includes("'VALIDO'");
          }) || null;
        }
      },
      {
        titulo: 'Atribua a pontuação respeitando o teto (máx. 2,00)',
        instrucao: 'Informe uma pontuação válida entre 0,00 e 2,00 (ex.: 1.50) no campo Pontuação Atribuída e clique em "Próximo".',
        porque: 'O sistema impede pontuações negativas ou superiores à nota máxima definida no edital para cada critério curricular.',
        tipo: 'input',
        valorDemo: '1.50',
        selector: ['input[name="nota_atribuida"]'],
        validar: (el) => {
          const v = parseFloat(String(el.value || '').replace(',', '.'));
          const max = parseFloat(el.getAttribute('max') || '2');
          return !Number.isNaN(v) && v >= 0 && v <= max;
        },
        mensagemErro: 'Informe uma pontuação numérica entre 0,00 e a nota máxima do critério (2,00).'
      },
      {
        titulo: 'Registre o parecer técnico do critério',
        instrucao: 'Preencha uma justificativa objetiva no campo Parecer / Observação (ex.: Certificado de estágio 160h conferido conforme edital) e clique em "Próximo".',
        porque: 'O parecer fundamentado fica gravado no histórico imutável da ficha e subsidia a análise de eventuais recursos futuros.',
        tipo: 'input',
        valorDemo: 'Certificado de estágio extracurricular (160h) conferido conforme requisitos do edital.',
        selector: ['[role="dialog"] textarea[name="parecer"]', 'textarea[name="parecer"]'],
        validar: (el) => (el.value || '').trim().length >= 10,
        mensagemErro: 'Informe um parecer objetivo com pelo menos 10 caracteres.'
      },
      {
        titulo: 'Confirme a avaliação do item',
        instrucao: 'Clique em "Registrar Decisão" para salvar a pontuação e o parecer do Item 2.1.',
        porque: 'O salvamento atualiza imediatamente a pontuação parcial da ficha e registra uma nova entrada no Histórico Imutável.',
        tipo: 'click',
        resolver: (doc) => {
          const dialog = Array.from(doc.querySelectorAll('[role="dialog"]')).find((d) => {
            const st = window.getComputedStyle(d);
            return st.display !== 'none' && d.querySelector('input[name="nota_atribuida"], textarea[name="parecer"]');
          });
          return (dialog && dialog.querySelector('button[type="submit"]')) || findButtonByText(doc, /registrar decisão/i);
        }
      },
      {
        titulo: 'Confira a consolidação e finalização da ficha',
        instrucao: 'Clique em "Finalizar e Consolidar Avaliação" para abrir o resumo de confirmação. Lembre-se: finalizar encerra a edição da banca, mas não publica o resultado automaticamente ao candidato.',
        porque: 'A publicação oficial das notas depende de etapa administrativa posterior após conferência e apuração consolidada.',
        tipo: 'click',
        resolver: (doc) => doc.querySelector('button[\\@click*="modalFinalizarAberto = true"]') || findButtonByText(doc, /finalizar e consolidar/i)
      }
    ]
  };

  // =========================================================================
  // 6. BLOQUEIO EXCLUSIVO DA FICHA CURRICULAR (LOCK)
  // =========================================================================
  R['aval-banca-bloqueada'] = {
    titulo: 'Bloqueio Exclusivo da Ficha (Reserva Temporária)',
    resumo: 'Você compreendeu como funciona a reserva exclusiva de edição, o modo somente consulta e o procedimento permitido para retomada.',
    passos: [
      {
        titulo: 'Identifique o aviso de ficha em uso',
        instrucao: 'Observe a faixa de alerta informando que esta ficha está em edição exclusiva por outro usuário e clique em "Próximo".',
        porque: 'O mecanismo de reserva exclusiva (lock) impede que dois avaliadores sobrescrevam notas e pareceres simultaneamente na mesma inscrição.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('main h1')?.closest('div') || doc.querySelector('main > div > div') || doc.querySelector('main')
      },
      {
        titulo: 'Verifique o modo somente consulta',
        instrucao: 'Observe que os critérios e o histórico permanecem visíveis apenas para leitura, sem liberação de edição, e clique em "Próximo".',
        porque: 'Durante a reserva ativa de outro avaliador, nenhuma alteração de pontuação ou parecer é aceita pelo servidor.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('main section, main .rounded-2xl, main')
      },
      {
        titulo: 'Conheça o procedimento permitido de retomada',
        instrucao: 'Observe o retorno para Minhas Avaliações e clique em "Concluir". Para retomar, aguarde a conclusão do outro usuário ou a expiração automática da reserva.',
        porque: 'O avaliador não possui comando de desbloqueio forçado; apenas a gestão administrativa pode intervir em casos excepcionais.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('a[href*="banca-avaliacoes.html"]') || doc.querySelector('main')
      }
    ]
  };

  // =========================================================================
  // 7. FILA DE RECURSOS — ANALISTA DE RECURSOS
  // =========================================================================
  R['aval-recursos-fila'] = {
    titulo: 'Fila de Recursos Atribuídos ao Analista',
    resumo: 'Você aprendeu a consultar os indicadores da fila recursal, pesquisar por protocolo e identificar categoria, prazo e acesso à ficha de análise.',
    passos: [
      {
        titulo: 'Confira o resumo e os prazos da fila',
        instrucao: 'Observe os contadores de recursos atribuídos, pendentes de parecer e prazos recursais no topo da fila e clique em "Próximo".',
        porque: 'O Analista de Recursos visualiza exclusivamente os recursos compatíveis com sua atribuição e período recursal.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('main h1')?.closest('div') || doc.querySelector('main > div > div') || doc.querySelector('main')
      },
      {
        titulo: 'Pesquise pelo protocolo do recurso',
        instrucao: 'Digite o protocolo demonstrativo REC-000024 no campo de pesquisa da fila e clique em "Próximo".',
        porque: 'A filtragem por protocolo, candidato ou categoria permite localizar rapidamente o recurso prioritário para relato.',
        tipo: 'input',
        valorDemo: 'REC-000024',
        selector: ['main input[type="search"]', 'main input[name="busca"]', 'main input[type="text"]'],
        validar: (el) => (el.value || '').trim().length >= 3,
        mensagemErro: 'Digite ao menos 3 caracteres no campo de pesquisa (ex.: REC-000024).'
      },
      {
        titulo: 'Identifique o acesso à ficha do recurso',
        instrucao: 'Observe o registro do recurso com categoria, situação e o link para abrir a ficha de parecer técnico, depois clique em "Concluir".',
        porque: 'Dentro da ficha você consulta a peça integral do candidato, anexos, notas internas e registra o parecer fundamentado.',
        tipo: 'observe',
        selector: ['a[href*="recursos-ficha-parecer.html"]', 'main table']
      }
    ]
  };

  // =========================================================================
  // 8. ANÁLISE E PARECER TÉCNICO DO RELATOR (SEM PERMISSÃO DE DECISÃO FORMAL)
  // =========================================================================
  R['aval-recursos-parecer'] = {
    titulo: 'Análise Técnica e Parecer do Relator de Recursos',
    resumo: 'Você revisou os dados e anexos do recurso, conferiu o papel restrito das notas internas e preencheu o parecer técnico, diferenciando parecer do relator de decisão administrativa e publicação.',
    passos: [
      {
        titulo: 'Confira protocolo, peça e anexos do candidato',
        instrucao: 'Observe as informações do recurso REC-000024, a fundamentação apresentada pelo candidato e eventuais documentos anexados, e clique em "Próximo".',
        porque: 'Todo parecer técnico deve responder diretamente ao pedido e aos comprovantes protocolados dentro do prazo recursal.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('main h1')?.closest('div') || doc.querySelector('main > div > div') || doc.querySelector('main')
      },
      {
        titulo: 'Conheça o registro de Nota Interna',
        instrucao: 'Clique em "Criar nota interna" para visualizar o espaço de comunicação restrito à equipe de análise.',
        porque: 'Notas internas auxiliam o diálogo técnico entre relatores e gestão e nunca são exibidas ao candidato.',
        tipo: 'click',
        resolver: (doc) => doc.querySelector('button[\\@click*="abrir-modal-nota-interna"]') || findButtonByText(doc, /criar nota interna/i)
      },
      {
        titulo: 'Feche o modal de nota interna',
        instrucao: 'Clique no botão de fechar o modal de nota interna para prosseguir ao formulário de parecer técnico.',
        porque: 'Quando o objetivo é emitir o posicionamento oficial da relatoria para a gestão, utilize a seção Parecer e Decisão.',
        tipo: 'click',
        resolver: (doc) => doc.querySelector('button[\\@click*="fecharModalNotaInterna"]') || findButtonByText(doc, /cancelar|fechar/i)
      },
      {
        titulo: 'Revise e fundamente o parecer técnico',
        instrucao: 'Confira ou complemente a fundamentação técnica no campo Parecer técnico fundamentado (mínimo 20 caracteres) e clique em "Próximo".',
        porque: 'Um parecer bem fundamentado permite à gestão deliberar com segurança e preserva a rastreabilidade jurídica do certame.',
        tipo: 'input',
        valorDemo: 'Em análise técnica, confirma-se dupla interpretação na Questão 14 conforme referência bibliográfica anexada. Sugere-se deferimento pela gestão.',
        selector: ['#parecer-texto', '#form-parecer-tecnico textarea[name="texto"]'],
        validar: (el) => (el.value || '').trim().length >= 20,
        mensagemErro: 'Informe uma análise técnica fundamentada com pelo menos 20 caracteres.'
      },
      {
        titulo: 'Selecione a sugestão técnica (opcional)',
        instrucao: 'Escolha a sugestão de decisão técnica em "Sugestão de decisão" (ex.: Deferido) e clique em "Próximo".',
        porque: 'A sugestão orienta o encaminhamento do relator, mas não substitui a deliberação formal nem altera a nota do candidato.',
        tipo: 'select',
        valorDemo: 'DEFERIDO',
        selector: ['#parecer-sugestao', 'select[name="decisao_sugerida"]'],
        validar: (el) => (el.value || '').trim().length > 0,
        mensagemErro: 'Selecione uma sugestão de decisão na lista.'
      },
      {
        titulo: 'Diferencie parecer técnico de decisão e publicação',
        instrucao: 'Observe os botões "Salvar rascunho" e "Registrar parecer" e o aviso de permissão abaixo deles, depois clique em "Concluir".',
        porque: 'Registrar o parecer encaminha o relato à gestão: ele não registra decisão formal, não aplica efeitos em notas e não publica o resultado ao candidato.',
        tipo: 'observe',
        selector: ['#parecer', '#form-parecer-tecnico']
      }
    ]
  };

  // =========================================================================
  // 9. DECISÃO FORMAL DE RECURSO (ANALISTA AUTORIZADO — pode_decidir)
  // =========================================================================
  R['aval-recursos-decisao'] = {
    titulo: 'Registro de Decisão Formal (Analista Autorizado)',
    resumo: 'Você percorreu o fluxo completo de decisão formal: seleção do resultado, fundamentação oficial, confirmação e distinção entre decisão registrada, aplicação de efeitos e publicação.',
    passos: [
      {
        titulo: 'Confirme a permissão e os pareceres prévios',
        instrucao: 'Observe a seção de decisão formal (disponível somente para analistas com permissão específica) e o botão "Aproveitar último parecer", depois clique em "Próximo".',
        porque: 'Apenas analistas formalmente autorizados no sistema visualizam o formulário de decisão; relatores sem essa permissão registram apenas parecer técnico.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('button[\\@click*="aproveitarUltimoParecer"]') || doc.querySelector('input[name="decisao"]')?.closest('form') || doc.querySelector('main')
      },
      {
        titulo: 'Selecione o resultado do julgamento',
        instrucao: 'Marque a opção de decisão formal "Deferido" nos botões de seleção.',
        porque: 'O sistema classifica formalmente o recurso em Deferido, Deferido parcialmente, Indeferido ou Não conhecido.',
        tipo: 'radio',
        selector: ['input[type="radio"][name="decisao"][value="DEFERIDO"]'],
        validar: (el) => Boolean(el.checked),
        mensagemErro: 'Selecione uma das opções de decisão formal (ex.: Deferido).'
      },
      {
        titulo: 'Redija a fundamentação oficial da decisão',
        instrucao: 'Preencha o texto oficial da decisão em "Fundamentação da decisão" (ex.: Recurso deferido com base no parecer técnico da banca.) e clique em "Próximo".',
        porque: 'Diferente das notas internas e pareceres, este texto é a resposta formal que ficará visível ao candidato após a publicação oficial.',
        tipo: 'input',
        valorDemo: 'Recurso deferido com base no parecer técnico fundamentado da banca examinadora. Encaminhe-se para aplicação de efeitos e publicação oficial.',
        selector: ['#dec-fund', 'textarea[name="fundamentacao_decisao"]'],
        validar: (el) => (el.value || '').trim().length >= 15,
        mensagemErro: 'Informe a fundamentação oficial com pelo menos 15 caracteres.'
      },
      {
        titulo: 'Confirme a revisão da decisão',
        instrucao: 'Marque a caixa de confirmação formal antes de registrar o julgamento.',
        porque: 'A confirmação explícita reduz o risco de registro acidental antes da conferência da fundamentação.',
        tipo: 'click',
        selector: ['input[type="checkbox"][name="confirmacao"]'],
        validar: (el) => Boolean(el.checked),
        mensagemErro: 'Marque a caixa de confirmação para habilitar o registro da decisão.'
      },
      {
        titulo: 'Registre a decisão formal (demonstrativo)',
        instrucao: 'Clique no botão de registrar a decisão formal para concluir o julgamento nesta demonstração.',
        porque: 'O registro grava a decisão e atualiza o histórico imutável do recurso, ainda sem expor automaticamente ao candidato antes da publicação.',
        tipo: 'click',
        resolver: (doc) => {
          const cb = doc.querySelector('input[name="confirmacao"]');
          const form = cb && cb.closest('form');
          return (form && form.querySelector('button[type="submit"]')) || findButtonByText(doc, /registrar decisão|salvar decisão|julgar/i);
        }
      },
      {
        titulo: 'Separe decisão, efeitos e publicação oficial',
        instrucao: 'Observe o retorno da simulação e clique em "Concluir". Lembre-se: após o julgamento, eventuais efeitos em notas e a publicação oficial ao candidato ocorrem em etapas próprias.',
        porque: 'Essa separação garante governança da comissão antes da divulgação pública do resultado definitivo.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('main h1')?.closest('div') || doc.querySelector('main > div > div') || doc.querySelector('main')
      }
    ]
  };

  // =========================================================================
  // 10. CONVOCAÇÃO PRESENCIAL / HETEROIDENTIFICAÇÃO E HISTÓRICO
  // =========================================================================
  R['aval-recursos-convocacao'] = {
    titulo: 'Convocação Presencial e Registro de Comparecimento',
    resumo: 'Você aprendeu a conferir uma convocação presencial vinculada ao recurso e a localizar o formulário de registro de comparecimento e o histórico.',
    passos: [
      {
        titulo: 'Confira os dados da convocação agendada',
        instrucao: 'Observe data, horário, local, orientações e situação de ciência do candidato na convocação presencial e clique em "Próximo".',
        porque: 'Em recursos de heteroidentificação ou perícia, o sistema mantém registro formal de convocação, ciência do candidato e composição da comissão.',
        tipo: 'observe',
        resolver: (doc) => doc.querySelector('main h1')?.closest('div') || doc.querySelector('main > div > div') || doc.querySelector('main')
      },
      {
        titulo: 'Abra o registro de comparecimento',
        instrucao: 'Clique no botão de registrar comparecimento para exibir os campos de presença e observação da banca.',
        porque: 'O registro de comparecimento ou ausência documenta o atendimento presencial e compõe a trilha auditável do recurso.',
        tipo: 'click',
        resolver: (doc) => doc.querySelector('button[\\@click*="comparecimento = !comparecimento"]') || findButtonByText(doc, /comparecimento/i)
      },
      {
        titulo: 'Confira opções de presença e histórico',
        instrucao: 'Observe os campos de presença/ausência e observação abertos no formulário e clique em "Concluir".',
        porque: 'Todas as ocorrências da convocação (agendamento, reagendamento, comparecimento ou cancelamento) ficam registradas no histórico do recurso.',
        tipo: 'observe',
        selector: ['form[action*="recurso-convocacao-comparecimento"]', 'main']
      }
    ]
  };

  // =========================================================================
  // 11. MINHA CONTA — PERFIL E SEGURANÇA DO AVALIADOR
  // =========================================================================
  R['aval-perfil-seguranca'] = {
    titulo: 'Perfil e Segurança da Conta do Avaliador',
    resumo: 'Você consultou os dados permitidos no perfil, acessou a aba Segurança e praticou a validação dos campos de alteração de senha com dados fictícios.',
    passos: [
      {
        titulo: 'Confira seus dados na aba Meu Perfil',
        instrucao: 'Observe os campos de identificação disponíveis na aba Meu Perfil (nome e e-mail institucional) e clique em "Próximo".',
        porque: 'Manter os dados corretos garante o recebimento de notificações de atribuição, prazos e códigos de verificação 2FA.',
        tipo: 'observe',
        selector: ['#name', 'main form']
      },
      {
        titulo: 'Acesse a aba Segurança',
        instrucao: 'Clique na aba "Segurança" para abrir o formulário de alteração de senha da conta.',
        porque: 'A troca periódica ou no primeiro acesso protege a conta do avaliador contra acessos não autorizados.',
        tipo: 'click',
        selector: ['button[\\@click*="selecionarAba(\'seguranca\')"]']
      },
      {
        titulo: 'Informe a senha atual (fictícia)',
        instrucao: 'Digite a senha demonstrativa SenhaAtual@2026 no campo Senha Atual e clique em "Próximo".',
        porque: 'O sistema exige confirmação da senha atual antes de autorizar qualquer redefinição.',
        tipo: 'input',
        valorDemo: 'SenhaAtual@2026',
        selector: ['#senha_atual', 'input[name="senha_atual"]'],
        validar: (el) => (el.value || '').trim().length >= 6,
        mensagemErro: 'Informe uma senha atual fictícia com pelo menos 6 caracteres.'
      },
      {
        titulo: 'Defina uma nova senha segura (fictícia)',
        instrucao: 'Digite a nova senha demonstrativa NovaSenha@2026 (mínimo 8 caracteres) no campo Nova Senha e clique em "Próximo".',
        porque: 'A nova senha deve atender ao tamanho mínimo de 8 caracteres e ser diferente da senha anterior.',
        tipo: 'input',
        valorDemo: 'NovaSenha@2026',
        selector: ['#password', 'input[name="password"]'],
        validar: (el) => (el.value || '').trim().length >= 8,
        mensagemErro: 'A nova senha deve ter pelo menos 8 caracteres.'
      },
      {
        titulo: 'Confirme a nova senha (fictícia)',
        instrucao: 'Repita exatamente NovaSenha@2026 no campo de confirmação e clique em "Concluir".',
        porque: 'A conferência em dobro evita erros de digitação que poderiam bloquear o próximo acesso ao painel do avaliador.',
        tipo: 'input',
        valorDemo: 'NovaSenha@2026',
        selector: ['#password_confirmation', 'input[name="password_confirmation"]'],
        validar: (el) => {
          const nova = document.querySelector('#password')?.value || '';
          return (el.value || '').trim().length >= 8 && el.value === nova;
        },
        mensagemErro: 'A confirmação deve coincidir exatamente com a nova senha informada.'
      }
    ]
  };

  window.AREMAN_ROTEIROS_GUIADOS = R;
})();

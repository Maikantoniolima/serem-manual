/**
 * Manual AREMAN — Adaptador Local de Interatividade e Fluxo Contínuo (Sem Backend)
 * Substitui exclusivamente chamadas HTTP e envios de formulário das telas reais sanitizadas
 * por respostas locais e navegação real entre as etapas da jornada dentro do iframe.
 */
(function () {
  'use strict';

  const FLASH_KEY = 'areman_demo_flash';

  const CEPS_DEMO = {
    '69000000': { logradouro: 'Av. Exemplo Institucional', bairro: 'Centro', localidade: 'Manaus', uf: 'AM', street: 'Av. Exemplo Institucional', neighborhood: 'Centro', city: 'Manaus', state: 'AM' },
    '69057000': { logradouro: 'Rua Demonstração Acadêmica', bairro: 'Adrianópolis', localidade: 'Manaus', uf: 'AM', street: 'Rua Demonstração Acadêmica', neighborhood: 'Adrianópolis', city: 'Manaus', state: 'AM' },
    '69020000': { logradouro: 'Alameda Treinamento Modelo', bairro: 'Praça 14 de Janeiro', localidade: 'Manaus', uf: 'AM', street: 'Alameda Treinamento Modelo', neighborhood: 'Praça 14 de Janeiro', city: 'Manaus', state: 'AM' }
  };

  function validarCpf(cpf) {
    const d = String(cpf || '').replace(/\D/g, '');
    if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
    let soma = 0;
    for (let i = 0; i < 9; i++) soma += parseInt(d.charAt(i), 10) * (10 - i);
    let resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(d.charAt(9), 10)) return false;
    soma = 0;
    for (let i = 0; i < 10; i++) soma += parseInt(d.charAt(i), 10) * (11 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    return resto === parseInt(d.charAt(10), 10);
  }

  function setFlash(message, type) {
    try {
      sessionStorage.setItem(FLASH_KEY, JSON.stringify({ message: message, type: type || 'success' }));
    } catch (_e) {}
  }

  function consumeFlash() {
    try {
      const raw = sessionStorage.getItem(FLASH_KEY);
      if (!raw) return;
      sessionStorage.removeItem(FLASH_KEY);
      const data = JSON.parse(raw);
      if (data && data.message) {
        showInlineNotice(data.message, data.type || 'success');
      }
    } catch (_e) {}
  }

  function navigateTo(nextFile, flashMessage, flashType) {
    if (window.__aremanGuiaEngine && window.__aremanGuiaEngine.ativo && !window.__aremanGuiaEngine.concluido) {
      if (flashMessage) showInlineNotice(flashMessage, flashType || 'success');
      return;
    }
    if (flashMessage) setFlash(flashMessage, flashType || 'success');
    window.location.href = nextFile;
  }

  function showInlineNotice(message, type) {
    const existing = document.getElementById('areman-demo-feedback');
    if (existing) existing.remove();

    const palette = type === 'error'
      ? 'bg-red-50 border-red-200 text-red-700'
      : 'bg-emerald-50 border-emerald-200 text-emerald-800';
    const icon = type === 'error' ? 'error' : 'check_circle';

    const box = document.createElement('div');
    box.id = 'areman-demo-feedback';
    box.className = 'mb-4 p-3.5 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 ' + palette;
    box.innerHTML =
      '<span class="material-symbols-outlined text-lg shrink-0 mt-0.5">' + icon + '</span>' +
      '<div class="flex-1 leading-relaxed">' + message + '</div>';

    const main = document.querySelector('main') || document.querySelector('form')?.parentElement || document.body;
    main.insertBefore(box, main.firstChild);
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    reportHeight();
  }

  function makeJsonResponse(data) {
    return Promise.resolve({
      ok: true,
      status: 200,
      json: function () { return Promise.resolve(data); },
      text: function () { return Promise.resolve(JSON.stringify(data)); }
    });
  }

  // Substituto 100% local para chamadas de rede presentes nos templates reais
  window.__aremanDemoFetch = function (url, options) {
    const strUrl = String(url || '');
    const cepMatch = strUrl.match(/(\d{8})/);

    if (strUrl.indexOf('demo://viacep/') === 0 || strUrl.indexOf('demo://brasilapi/') === 0) {
      const digits = cepMatch ? cepMatch[1] : '69000000';
      const data = CEPS_DEMO[digits] || {
        logradouro: 'Rua Exemplo (CEP ' + digits.slice(0, 5) + '-' + digits.slice(5) + ')',
        bairro: 'Centro',
        localidade: 'Manaus',
        uf: 'AM',
        street: 'Rua Exemplo',
        neighborhood: 'Centro',
        city: 'Manaus',
        state: 'AM'
      };
      return makeJsonResponse(data);
    }

    if (strUrl.indexOf('demo://email/status') === 0) {
      return makeJsonResponse({
        sucesso: true,
        status: 'ENVIADO',
        status_label: 'Código enviado para o e-mail informado (demonstração)',
        atualizado_em: 'Agora'
      });
    }

    if (strUrl.indexOf('demo://mensagens/abrir') === 0) {
      return makeJsonResponse({
        ok: true,
        total_nao_lidas: 1
      });
    }

    if (strUrl.indexOf('demo://pagamentos/detalhes') === 0) {
      return makeJsonResponse({
        sucesso: true,
        inscricao: {
          id: 1,
          protocolo: 'INS-2026-DEMO01',
          processo: 'Processo Seletivo Unificado de Residência Médica 2026 (Exemplo)',
          edital: 'Edital nº 01/2026 — Acesso Direto (Exemplo)',
          programa: 'Clínica Médica',
          valor_taxa_formatado: 'R$ 450,00',
          status_pagamento: 'PENDENTE',
          isento: false,
          prazo_limite_pagamento: '30/12/2026 às 23:59',
          prazo_encerrado: false
        },
        pagamento_ativo: {
          status: 'PENDENTE',
          valor_formatado: 'R$ 450,00',
          meio_pagamento: 'PagBank (PIX / Cartão de Crédito)',
          gateway: 'PAGBANK',
          checkout_url: '#pagbank-demo',
          expira_em: '30 minutos após geração'
        },
        timeline: [
          { titulo: 'Inscrição iniciada', data: 'Hoje', concluido: true },
          { titulo: 'Inscrição finalizada', data: 'Hoje', concluido: true },
          { titulo: 'Checkout gerado (PagBank)', data: 'Hoje', concluido: true }
        ],
        tentativas: []
      });
    }

    if (strUrl.indexOf('demo://pagamentos/pagar') === 0 || strUrl.indexOf('demo://pagamentos/novo-checkout') === 0) {
      showInlineNotice('No sistema real, o checkout seguro do PagBank é gerado (validade de 30 minutos) e aberto em nova aba para pagamento via PIX ou Cartão de Crédito.', 'success');
      return makeJsonResponse({
        sucesso: true,
        success: true,
        url: '#pagbank-demo',
        checkout_url: '#pagbank-demo',
        mensagem: 'Checkout demonstrativo simulado localmente.'
      });
    }

    if (strUrl.indexOf('demo://pagamentos/status') === 0) {
      return makeJsonResponse({
        sucesso: true,
        status: 'PENDENTE',
        pago: false
      });
    }

    if (strUrl.indexOf('demo://curricular/') === 0) {
      showInlineNotice('Operação da Avaliação Curricular executada no ambiente demonstrativo (nenhum arquivo real é enviado).', 'success');
      return makeJsonResponse({
        sucesso: true,
        success: true,
        message: 'Atualização curricular registrada no ambiente demonstrativo.'
      });
    }

    // Operações locais da Ficha de Avaliação Curricular (Avaliador de Banca)
    if (strUrl.indexOf('demo://avaliador/heartbeat') === 0) {
      return makeJsonResponse({ ok: true, renovado: true });
    }

    if (!window.__aremanAvaliadorEstado) {
      window.__aremanAvaliadorEstado = {
        45: { status: 'VALIDO', nota: 0, max: 0, condicionante: true, versao: 1 },
        46: { status: 'PENDENTE', nota: 0, max: 3, condicionante: false, versao: 1 },
        47: { status: 'VALIDO', nota: 1.5, max: 2, condicionante: false, versao: 1 }
      };
    }

    if (strUrl.indexOf('demo://avaliador/item/') === 0 && strUrl.indexOf('/avaliar') !== -1) {
      const telaAtual = document.documentElement.getAttribute('data-areman-tela') || '';
      if (telaAtual === 'banca-ficha-concluida.html') {
        return Promise.resolve({
          ok: false,
          status: 403,
          json: function () { return Promise.resolve({ message: 'Esta avaliação já foi concluída e está bloqueada para edição pelo avaliador. Alterações exigem revisão pós-finalização pela coordenação.' }); }
        });
      }

      const m = strUrl.match(/\/item\/(\d+)\/avaliar/);
      const cid = m ? Number(m[1]) : 1;
      const body = arguments[1] && arguments[1].body;
      const decisao = (body && typeof body.get === 'function' ? String(body.get('decisao') || 'VALIDO') : 'VALIDO').toUpperCase();
      const notaRaw = body && typeof body.get === 'function' ? Number(body.get('nota_atribuida') || 0) : 0;
      const parecer = body && typeof body.get === 'function' ? String(body.get('parecer') || '').trim() : '';
      const notaEfetiva = decisao === 'INVALIDO' ? 0 : Math.max(0, Number.isFinite(notaRaw) ? notaRaw : 0);

      if (decisao === 'INVALIDO' && !parecer) {
        return Promise.resolve({
          ok: false,
          status: 422,
          json: function () { return Promise.resolve({ message: 'Informe o parecer / justificativa obrigatória para invalidar ou indeferir o item.' }); }
        });
      }

      const estadoMap = window.__aremanAvaliadorEstado;
      const itemRef = estadoMap[cid];
      if (itemRef && decisao === 'VALIDO' && notaEfetiva > itemRef.max) {
        return Promise.resolve({
          ok: false,
          status: 422,
          json: function () { return Promise.resolve({ message: 'A pontuação atribuída excede a nota máxima do critério (' + itemRef.max.toFixed(2).replace('.', ',') + ' pts).' }); }
        });
      }

      let notaAnterior = null;
      let versaoNova = 2;
      if (itemRef) {
        if (decisao === 'INVALIDO' && itemRef.status === 'VALIDO') {
          notaAnterior = itemRef.nota;
        }
        itemRef.status = decisao;
        itemRef.nota = notaEfetiva;
        itemRef.versao = (itemRef.versao || 1) + 1;
        versaoNova = itemRef.versao;
      }

      const bloqueadoPorCondicionante = Object.keys(estadoMap).some(function (k) {
        return estadoMap[k].condicionante && estadoMap[k].status === 'INVALIDO';
      });
      const somaBruta = Object.keys(estadoMap).reduce(function (acc, k) {
        return acc + (estadoMap[k].status === 'VALIDO' ? estadoMap[k].nota : 0);
      }, 0);
      const totalNovo = itemRef
        ? (bloqueadoPorCondicionante ? 0 : Number(somaBruta.toFixed(2)))
        : Number((1.50 + notaEfetiva).toFixed(2));
      const itensAvaliadosCount = Object.keys(estadoMap).filter(function (k) {
        return estadoMap[k].status === 'VALIDO' || estadoMap[k].status === 'INVALIDO';
      }).length;

      const notaFmt = notaEfetiva.toFixed(2).replace('.', ',');
      const totalFmt = totalNovo.toFixed(2).replace('.', ',');
      return makeJsonResponse({
        sucesso: true,
        mensagem: decisao === 'INVALIDO'
          ? (bloqueadoPorCondicionante ? 'Item condicionante indeferido: total provisório zerado conforme regra do edital (demonstração).' : 'Item invalidado com justificativa registrada (demonstração).')
          : 'Decisão e pontuação salvas com sucesso (demonstração)!',
        item: {
          criterio_id: cid,
          status_validacao: decisao,
          nota_atribuida: notaEfetiva,
          nota_atribuida_formatada: notaFmt,
          nota_efetiva: notaEfetiva,
          nota_efetiva_formatada: notaFmt,
          nota_anterior_invalidacao: decisao === 'INVALIDO' ? (notaAnterior !== null ? notaAnterior : notaRaw) : null,
          versao_decisao: versaoNova,
          parecer: parecer,
          avaliado_em: 'Agora (Demo)',
          avaliador_por_nome: 'Dr. Carlos Eduardo Mendes'
        },
        avaliacao: {
          nota_total: totalNovo,
          nota_total_formatada: totalFmt,
          status_avaliacao: 'EM_ANALISE',
          concluida: false
        },
        painel_controle: {
          itens_avaliados: itensAvaliadosCount,
          itens_enviados: 3
        }
      });
    }

    if (strUrl.indexOf('demo://avaliador/item/') === 0 && strUrl.indexOf('/solicitar-comprovacao') !== -1) {
      const m = strUrl.match(/\/item\/(\d+)\/solicitar-comprovacao/);
      const cid = m ? Number(m[1]) : 1;
      const body = arguments[1] && arguments[1].body;
      const just = body && typeof body.get === 'function' ? String(body.get('justificativa') || '').trim() : '';
      if (just.length < 5) {
        return Promise.resolve({
          ok: false,
          status: 422,
          json: function () { return Promise.resolve({ message: 'Informe uma justificativa com pelo menos 5 caracteres.' }); }
        });
      }
      return makeJsonResponse({
        sucesso: true,
        mensagem: 'Solicitação de comprovação complementar enviada ao candidato (demonstração).',
        solicitacao: {
          criterio_id: cid,
          justificativa: just,
          prazo_limite_formatado: 'Em 3 dias às 17:00'
        }
      });
    }

    if (strUrl.indexOf('demo://avaliador/rascunho') === 0) {
      return makeJsonResponse({
        sucesso: true,
        mensagem: 'Rascunho e observação geral salvos com sucesso (demonstração).',
        avaliacao: { status_avaliacao: 'EM_ANALISE' }
      });
    }

    if (strUrl.indexOf('demo://avaliador/finalizar') === 0) {
      const telaAtual = document.documentElement.getAttribute('data-areman-tela') || '';
      const estadoMap = window.__aremanAvaliadorEstado || {};
      if (telaAtual === 'banca-ficha-em-analise.html') {
        const pendentes = Object.keys(estadoMap).filter(function (k) {
          return estadoMap[k].status !== 'VALIDO' && estadoMap[k].status !== 'INVALIDO';
        });
        if (pendentes.length > 0) {
          return Promise.resolve({
            ok: false,
            status: 422,
            json: function () { return Promise.resolve({ message: 'Não é possível finalizar: ainda existe(m) ' + pendentes.length + ' item(ns) com comprovante enviado pendente(s) de análise.' }); }
          });
        }
        const bloqueado = Object.keys(estadoMap).some(function (k) {
          return estadoMap[k].condicionante && estadoMap[k].status === 'INVALIDO';
        });
        const total = bloqueado ? 0 : Number(Object.keys(estadoMap).reduce(function (acc, k) {
          return acc + (estadoMap[k].status === 'VALIDO' ? estadoMap[k].nota : 0);
        }, 0).toFixed(2));
        return makeJsonResponse({
          sucesso: true,
          mensagem: 'Avaliação curricular finalizada e consolidada com sucesso (demonstração)!',
          avaliacao: {
            nota_total: total,
            nota_total_formatada: total.toFixed(2).replace('.', ','),
            status_avaliacao: 'CONCLUIDA',
            concluida: true
          }
        });
      }
      return makeJsonResponse({
        sucesso: true,
        mensagem: 'Avaliação curricular finalizada e consolidada com sucesso (demonstração)!',
        avaliacao: {
          nota_total: 4.50,
          nota_total_formatada: '4,50',
          status_avaliacao: 'CONCLUIDA',
          concluida: true
        }
      });
    }

    if (strUrl.indexOf('#demo/admin/pagamentos/69/conciliar') !== -1) {
      const rowHtml =
        '<tr data-pagamento-row="69" class="hover:bg-surface-container-low/40 transition-colors">' +
          '<td class="py-3.5 px-4 font-mono font-medium text-gray-600">#69<span class="block text-[10px] text-gray-400 font-mono">CHK-DEMO-0069</span></td>' +
          '<td class="py-3.5 px-4 font-bold text-gray-900"><span class="text-primary-800">INS-2026-DEMO01</span><span class="block text-[10px] text-gray-500 font-normal">Situação: EM ANÁLISE</span></td>' +
          '<td class="py-3.5 px-4"><span class="font-semibold text-gray-800 block">Mariana Souza Oliveira</span><span class="text-[11px] text-gray-500 block">CPF: 12345678909</span></td>' +
          '<td class="py-3.5 px-4 text-gray-700"><span class="font-medium block">PSU-2026-DEMO</span><span class="text-[10px] text-gray-400 block">Processo Seletivo Unificado de...</span></td>' +
          '<td class="py-3.5 px-4 font-bold text-gray-900 text-sm">R$ 350,00</td>' +
          '<td class="py-3.5 px-4"><span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border whitespace-nowrap bg-teal-50 text-teal-800 border-teal-200"><span class="material-symbols-outlined text-[13px]" aria-hidden="true">qr_code_2</span><span>PIX</span></span></td>' +
          '<td class="py-3.5 px-4"><span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200">SANDBOX</span></td>' +
          '<td class="py-3.5 px-4"><span data-pagamento-status="PAGO" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-900 border border-emerald-300"><span class="material-symbols-outlined text-[13px]">check_circle</span> <span>PAGO</span></span></td>' +
          '<td class="py-3.5 px-4 text-gray-600"><span class="block font-medium">08/12/2026 13:03</span><span class="block text-[10px] text-emerald-700 font-semibold">Compensado: Agora (Demo)</span></td>' +
          '<td class="py-3.5 px-4 text-right"><div class="inline-flex items-center gap-1.5">' +
            '<button type="button" data-guia-alvo="btn-detalhes-pagamento-69" @click="abrirDetalhes(\'#demo/admin/pagamentos/69\')" class="p-1.5 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-surface-container-high transition-colors cursor-pointer" title="Visualizar detalhes"><span class="material-symbols-outlined text-[18px]">visibility</span></button>' +
            '<button type="button" @click="abrirDebug(\'#demo/admin/pagamentos/69/debug\')" class="p-1.5 rounded-lg text-amber-700 hover:text-amber-900 hover:bg-amber-100 transition-colors cursor-pointer" title="Diagnóstico PagBank / Webhooks"><span class="material-symbols-outlined text-[18px]">bug_report</span></button>' +
            '<button type="button" data-guia-alvo="btn-conciliar-pagamento-69" @click="conciliarItem(69, \'#demo/admin/pagamentos/69/conciliar\')" class="p-1.5 rounded-lg text-primary-700 hover:text-primary-900 hover:bg-primary-50 transition-colors cursor-pointer" title="Verificar compensação"><span class="material-symbols-outlined text-[18px]">sync</span></button>' +
          '</div></td>' +
        '</tr>';
      return makeJsonResponse({
        sucesso: true,
        alterado: true,
        status_anterior: 'PENDENTE',
        status_novo: 'PAGO',
        mensagem: 'Conciliação concluída no PagBank (demonstração): pagamento #69 atualizado de PENDENTE para PAGO.',
        row_html: rowHtml,
        metricas: {
          valor_arrecadado: 350,
          total_pagos: 1,
          total_pendentes: 0,
          total_estornados_cancelados: 0
        }
      });
    }

    if (strUrl.indexOf('#demo/admin/pagamentos/69') !== -1 && strUrl.indexOf('/debug') === -1) {
      return makeJsonResponse({
        pagamento: {
          id: 69,
          status: 'PENDENTE',
          valor: 350,
          valor_formatado: 'R$ 350,00',
          ambiente: 'SANDBOX',
          gateway_checkout_id: 'CHK-DEMO-0069',
          gateway_order_id: 'ORDE-DEMO-0069',
          gateway_reference: 'INS-2026-DEMO01',
          created_at: '08/12/2026 13:03',
          pago_em: null,
          inscricao: {
            protocolo: 'INS-2026-DEMO01',
            candidato: { nome_completo: 'Mariana Souza Oliveira', cpf: '123.456.789-09' }
          }
        },
        modo_pagamento: { rotulo: 'PIX', icone: 'qr_code_2' },
        motivo_pagbank: 'Aguardando confirmação final do webhook PagBank. Acione Conciliar para consultar em tempo real.',
        eventos: [
          { id: 1, tipo: 'CHECKOUT_CRIADO', status: 'PENDENTE', criado_em: '08/12/2026 13:03', resumo: 'Checkout PIX gerado no PagBank (R$ 350,00).' },
          { id: 2, tipo: 'WEBHOOK_AGUARDANDO', status: 'PENDENTE', criado_em: '08/12/2026 13:15', resumo: 'Notificação pendente de confirmação oficial.' }
        ]
      });
    }

    if (strUrl.indexOf('/admin/apuracoes/itens/') !== -1 && strUrl.indexOf('/memoria') !== -1) {
      return makeJsonResponse({
        ok: true,
        sucesso: true,
        item: {
          protocolo: 'INS-2026-DEMO01',
          candidato_nome: 'Mariana Souza Oliveira',
          edital_nome: 'Edital nº 01/2026 — Acesso Direto (Exemplo)',
          programa_nome: 'Clínica Médica',
          posicao: 2,
          situacao: 'CONSOLIDADA',
          situacao_label: 'Consolidada',
          nota_teorica_original: '80,000',
          nota_teorica_normalizada: '8,0000',
          peso_teorico: '90%',
          nota_teorica_ponderada: '7,2000',
          nota_curricular_original: '8,50',
          nota_curricular_normalizada: '8,5000',
          peso_curricular: '10%',
          nota_curricular_ponderada: '0,8500',
          nota_sem_bonificacao: '8,0500',
          bonificacao_percentual: '10%',
          total_bonificacao: '0,8050',
          nota_final_bruta: '8,8550',
          nota_final: '8,86',
          teto_aplicado: false
        },
        memoria: {
          normalizacao: 'Proporcional para 0 a 10',
          arredondamento: 'Apenas na nota final (Arredondamento padrão, 2 casas)',
          politica_teto: 'Teto fixo informado (10,00)',
          etapas: [
            'Teórica normalizada: (80,000 ÷ 100) × 10 = 8,0000',
            'Curricular normalizada: (8,50 ÷ 10) × 10 = 8,5000',
            'Ponderação: (8,0000 × 90%) + (8,5000 × 10%) = 7,2000 + 0,8500 = 8,0500',
            'Bonificação deferida (+10%): 8,0500 × 10% = +0,8050',
            'Nota final bruta: 8,8550 (abaixo do teto 10,00) → Nota final exibida: 8,86'
          ]
        }
      });
    }

    if (/\/admin\/apuracoes\/processos\/\d+\/dados/.test(strUrl)) {
      return makeJsonResponse({
        ok: true,
        editais: [
          { id: 1145, nome: 'Edital nº 01/2026 — Acesso Direto (Exemplo)' }
        ],
        fontes_curriculares: {
          '1145': [
            { id: 201, titulo: 'Avaliação Curricular — Acesso Direto 2026 (Exemplo)', status: 'PUBLICADO', nota_maxima: 10 }
          ]
        },
        escalas_teoricas: {
          '1145': { nota_maxima: 100, publicados: 3 }
        },
        bonificacoes_processo: [
          { nome: 'PROVAB / PRMGFC (+10%)', percentual: '10.00', forma_aplicacao: 'POR_FASE' }
        ],
        pesos_cronograma: {
          origem_pesos: 'CRONOGRAMA',
          peso_teorico: 90,
          peso_curricular: 10
        }
      });
    }

    if (/\/admin\/apuracoes\/simular$/.test(strUrl)) {
      let bodySim = {};
      try {
        bodySim = options && options.body ? JSON.parse(options.body) : {};
      } catch (_e) {}

      const regrasSim = bodySim.regras || {};
      const notaTeorica = bodySim.nota_teorica === null ? null : Number(bodySim.nota_teorica ?? 88);
      const escTeorica = Number(bodySim.escala_teorica ?? 100) || 100;
      const notaCurricular = bodySim.nota_curricular === null ? null : Number(bodySim.nota_curricular ?? 9.5);
      const escCurricular = Number(bodySim.escala_curricular ?? 10) || 10;
      const pesoT = Number(regrasSim.peso_teorico ?? 90);
      const pesoC = Number(regrasSim.peso_curricular ?? 10);
      const modoNorm = String(regrasSim.modo_normalizacao || 'PROPORCIONAL_10').toUpperCase();
      const momentoArred = String(regrasSim.momento_arredondamento || 'APENAS_FINAL').toUpperCase();
      const modoArred = String(regrasSim.modo_arredondamento || 'HALF_UP').toUpperCase();
      const casasCalc = Math.max(0, Math.min(4, Number(regrasSim.casas_decimais_calculo ?? 2)));
      const precisaoClassif = Math.max(0, Math.min(6, Number(regrasSim.precisao_classificacao ?? 2)));
      const casasExib = Math.max(0, Math.min(4, Number(regrasSim.casas_decimais_exibicao ?? 2)));
      const tratExib = String(
        regrasSim.tratamento_excedentes_exibicao ||
        (momentoArred === 'NENHUM' ? 'TRUNCATE' : modoArred)
      ).toUpperCase();
      const politicaTeto = String(regrasSim.politica_teto || 'NAO_DEFINIDO').toUpperCase();
      const tetoFixo = Number(regrasSim.teto_valor_fixo ?? regrasSim.valor_teto_fixo ?? 0);
      const aplicarBonus = regrasSim.aplicar_bonificacoes !== false;
      const etapasBonus = Array.isArray(regrasSim.etapas_bonificacao)
        ? regrasSim.etapas_bonificacao.map(function (s) { return String(s).toUpperCase(); })
        : ['PROVA_TEORICA', 'AVALIACAO_CURRICULAR'];

      // Resolve percentual efetivo (suporta bônus único ou lista com regra acumulável vs não acumulável)
      function resolverPctBonus(formaAlvo) {
        if (!aplicarBonus) return 0;
        if (Array.isArray(bodySim.bonificacoes) && bodySim.bonificacoes.length > 0) {
          const elegiveis = bodySim.bonificacoes.filter(function (b) {
            return String(b.forma || 'POR_FASE').toUpperCase() === formaAlvo && Number(b.percentual || 0) > 0;
          });
          if (!elegiveis.length) return 0;
          const naoAcum = elegiveis.filter(function (b) { return !b.acumulavel; });
          const acum = elegiveis.filter(function (b) { return Boolean(b.acumulavel); });
          const maiorNaoAcum = naoAcum.length
            ? Math.max.apply(null, naoAcum.map(function (b) { return Number(b.percentual || 0); }))
            : 0;
          const somaAcum = acum.reduce(function (acc, b) { return acc + Number(b.percentual || 0); }, 0);
          return maiorNaoAcum + somaAcum;
        }
        const bonusPctUnico = Math.max(0, Number(bodySim.bonificacao_percentual ?? 0));
        const bonusFormaUnica = String(bodySim.bonificacao_forma || 'POR_FASE').toUpperCase();
        return bonusFormaUnica === formaAlvo ? bonusPctUnico : 0;
      }

      function arredSim(val, casas, modo) {
        const fator = Math.pow(10, casas);
        if (modo === 'TRUNCATE') {
          return Math.trunc(val * fator + 1e-12) / fator;
        }
        return Math.round((val + 1e-12) * fator) / fator;
      }

      const escalaDest = modoNorm === 'PROPORCIONAL_10' ? 10 : (modoNorm === 'PROPORCIONAL_100' ? 100 : null);
      const tNorm = notaTeorica === null ? null : (escalaDest ? (notaTeorica / escTeorica) * escalaDest : notaTeorica);
      const cNorm = notaCurricular === null ? null : (escalaDest ? (notaCurricular / escCurricular) * escalaDest : notaCurricular);

      let tPond = tNorm === null ? null : tNorm * (pesoT / 100);
      let cPond = cNorm === null ? null : cNorm * (pesoC / 100);
      if (momentoArred === 'POR_ETAPA') {
        if (tPond !== null) tPond = arredSim(tPond, casasCalc, modoArred);
        if (cPond !== null) cPond = arredSim(cPond, casasCalc, modoArred);
      }

      const pctPorFase = resolverPctBonus('POR_FASE');
      const pctNotaFinal = resolverPctBonus('NOTA_FINAL');

      const aplicaT = tPond !== null && pctPorFase > 0 && etapasBonus.includes('PROVA_TEORICA');
      const aplicaC = cPond !== null && pctPorFase > 0 && etapasBonus.includes('AVALIACAO_CURRICULAR');
      const bonifTPct = aplicaT ? pctPorFase : 0;
      const bonifCPct = aplicaC ? pctPorFase : 0;
      let bonifTVal = aplicaT ? tPond * (pctPorFase / 100) : 0;
      let bonifCVal = aplicaC ? cPond * (pctPorFase / 100) : 0;
      if (momentoArred === 'POR_ETAPA') {
        bonifTVal = arredSim(bonifTVal, casasCalc, modoArred);
        bonifCVal = arredSim(bonifCVal, casasCalc, modoArred);
      }

      const totalT = tPond === null ? null : (tPond + bonifTVal);
      const totalC = cPond === null ? null : (cPond + bonifCVal);
      const podeConsolidar = (pesoT <= 0 || totalT !== null) && (pesoC <= 0 || totalC !== null);

      const semBonus = podeConsolidar ? ((tPond ?? 0) + (cPond ?? 0)) : null;
      let bonifFinalVal = (podeConsolidar && pctNotaFinal > 0)
        ? semBonus * (pctNotaFinal / 100)
        : 0;
      if (momentoArred === 'POR_ETAPA') {
        bonifFinalVal = arredSim(bonifFinalVal, casasCalc, modoArred);
      }

      const totalBonus = bonifTVal + bonifCVal + bonifFinalVal;
      const bruta = podeConsolidar ? ((totalT ?? 0) + (totalC ?? 0) + bonifFinalVal) : null;

      let tetoAplicado = null;
      if (politicaTeto === 'VALOR_FIXO' && tetoFixo > 0) {
        tetoAplicado = tetoFixo;
      } else if (politicaTeto === 'LIMITAR_ESCALA') {
        tetoAplicado = escalaDest || (escTeorica === escCurricular ? escTeorica : null);
      }

      const posTeto = bruta === null ? null : ((tetoAplicado !== null && bruta > tetoAplicado) ? tetoAplicado : bruta);
      const notaFinal = posTeto === null ? null : (momentoArred === 'NENHUM'
        ? arredSim(posTeto, 4, 'TRUNCATE')
        : arredSim(posTeto, precisaoClassif, modoArred));
      const notaExib = posTeto === null ? null : arredSim(posTeto, casasExib, tratExib);
      const notaExibStr = notaExib === null ? '—' : (casasExib > 0
        ? notaExib.toFixed(casasExib).replace('.', ',')
        : String(Math.round(notaExib)));

      return makeJsonResponse({
        ok: true,
        simulacao: {
          nota_teorica_original: notaTeorica === null ? null : notaTeorica.toFixed(4),
          escala_teorica_origem: escTeorica.toFixed(4),
          nota_teorica_normalizada: tNorm === null ? null : tNorm.toFixed(6),
          peso_teorico: pesoT.toFixed(4),
          nota_teorica_ponderada: tPond === null ? null : tPond.toFixed(6),
          bonificacao_teorica_percentual: bonifTPct.toFixed(4),
          bonificacao_teorica_valor: bonifTVal.toFixed(6),
          total_teorico: totalT === null ? null : totalT.toFixed(6),
          nota_curricular_original: notaCurricular === null ? null : notaCurricular.toFixed(4),
          escala_curricular_origem: escCurricular.toFixed(4),
          nota_curricular_normalizada: cNorm === null ? null : cNorm.toFixed(6),
          peso_curricular: pesoC.toFixed(4),
          nota_curricular_ponderada: cPond === null ? null : cPond.toFixed(6),
          bonificacao_curricular_percentual: bonifCPct.toFixed(4),
          bonificacao_curricular_valor: bonifCVal.toFixed(6),
          total_curricular: totalC === null ? null : totalC.toFixed(6),
          nota_sem_bonificacao: semBonus === null ? null : semBonus.toFixed(6),
          total_bonificacao: totalBonus.toFixed(6),
          nota_final_bruta: bruta === null ? null : bruta.toFixed(6),
          nota_final: notaFinal === null ? null : notaFinal.toFixed(4),
          nota_apresentacao: notaExibStr,
          memoria: {
            teto_aplicado: (bruta !== null && tetoAplicado !== null && bruta > tetoAplicado) ? tetoAplicado.toFixed(4) : null
          }
        }
      });
    }

    if (/\/admin\/apuracoes(?:\/\d+)?\/validar/.test(strUrl)) {
      let bodyVal = {};
      try {
        bodyVal = options && options.body ? JSON.parse(options.body) : {};
      } catch (_e) {}

      const regrasVal = bodyVal.regras || {};
      const somaPesos = (Number(regrasVal.peso_teorico ?? 90) + Number(regrasVal.peso_curricular ?? 10));
      const pesoOk = Math.abs(somaPesos - 100) < 0.001;
      const arredOk = Boolean(regrasVal.arredondamento_confirmado);
      const desempOk = Boolean(regrasVal.desempate_confirmado) && Array.isArray(regrasVal.criterios_desempate) && regrasVal.criterios_desempate.length > 0;
      const tetoOk = String(regrasVal.politica_teto || 'VALOR_FIXO') !== 'NAO_DEFINIDO';
      const provisoria = Boolean(regrasVal.regras_provisorias);
      const areaPend = Array.isArray(regrasVal.criterios_desempate) && regrasVal.criterios_desempate.includes('MAIOR_NOTA_AREA_CONHECIMENTO');
      const regrasPendentes = (!pesoOk || !arredOk || !desempOk || !tetoOk || provisoria || areaPend) ? 1 : 0;

      const situacaoGeral = !pesoOk
        ? { status: 'INCONSISTENTE', titulo: 'Impedimento matemático detectado', descricao: 'A soma dos pesos das etapas deve totalizar exatamente 100%.' }
        : (regrasPendentes > 0
          ? { status: 'REQUER_AVALIACAO', titulo: 'Pronta para processamento provisório com avisos normativos', descricao: 'Fontes elegíveis validadas. O processamento provisório, a conferência e o fechamento preliminar estão liberados; confirme as regras definitivas antes do fechamento definitivo.' }
          : { status: 'VALIDADO', titulo: 'Fontes e regras validadas para consolidação', descricao: 'Todos os módulos de origem e parâmetros acadêmicos estão consistentes para processamento e fechamento.' });

      return makeJsonResponse({
        ok: true,
        desatualizacao: { desatualizada: false, modulos_alterados: [] },
        estado_operacional: { edicao_bloqueada: false, exige_reabertura: false, titulo: '', descricao: '' },
        diagnostico: {
          validado_em: 'Agora (Demonstração)',
          situacao_geral: situacaoGeral,
          pode_processar_provisorio: pesoOk,
          pode_fechar_preliminar: pesoOk,
          pode_fechar_definitivo: pesoOk && regrasPendentes === 0,
          inconsistencias: [],
          contagem_categorias: {
            VALIDADO: 5,
            AGUARDANDO_CONCLUSAO: 0,
            REQUER_AVALIACAO: regrasPendentes > 0 ? 1 : 0,
            INCONSISTENTE: pesoOk ? 0 : 1,
            INFORMATIVO: 1
          },
          resumo: {
            inscricoes_elegiveis: 3,
            notas_teoricas_disponiveis: 3,
            provas_aprovados: 3,
            provas_pendentes: 0,
            notas_curriculares_concluidas: 3,
            avaliacoes_curriculares_pendentes: 0,
            bonificacoes_deferidas: 1,
            bonificacoes_pendentes: 0,
            recursos_pendentes: 0,
            efeitos_recursos_pendentes: 0,
            periodos_recurso_abertos: 0,
            regras_pendentes_count: regrasPendentes,
            inconsistencias_impeditivas: pesoOk ? 0 : 1
          },
          grupos: [
            {
              chave: 'contexto',
              modulo: 'Processo e Elegibilidade',
              icone: 'badge',
              status: 'VALIDADO',
              resumo: '3 inscrição(ões) elegível(is) identificada(s)',
              expandido_padrao: false,
              itens: [{
                titulo: 'Inscrições homologadas aptas',
                status: 'VALIDADO',
                encontrado: '3 inscrições homologadas vinculadas ao Edital nº 01/2026.',
                contexto: 'Somente inscrições homologadas entram no cálculo de classificação.',
                avaliar: 'Conferir se há recursos de homologação pendentes antes do fechamento definitivo.',
                impacto: 'Base de elegíveis íntegra para geração da versão de trabalho.'
              }]
            },
            {
              chave: 'prova_teorica',
              modulo: 'Prova Teórica',
              icone: 'quiz',
              status: 'VALIDADO',
              resumo: '3 aprovado(s), 0 reprovado(s), 0 pendente(s)',
              expandido_padrao: false,
              itens: [{
                titulo: 'Notas publicadas da Prova Teórica',
                status: 'VALIDADO',
                encontrado: 'Todas as 3 inscrições elegíveis possuem nota publicada (escala máxima 100,00).',
                contexto: 'Peso configurado: ' + Number(regrasVal.peso_teorico ?? 90) + '%.',
                avaliar: 'Nenhuma pendência de lançamento ou publicação.',
                impacto: 'Compõe normalmente a nota consolidada.'
              }]
            },
            {
              chave: 'avaliacao_curricular',
              modulo: 'Avaliação Curricular',
              icone: 'fact_check',
              status: 'VALIDADO',
              resumo: '3 ficha(s) concluída(s), 0 pendente(s)',
              expandido_padrao: false,
              itens: [{
                titulo: 'Consolidação das fichas curriculares',
                status: 'VALIDADO',
                encontrado: '3 fichas finalizadas na Avaliação Curricular vinculada (escala máxima 10,00).',
                contexto: 'Peso configurado: ' + Number(regrasVal.peso_curricular ?? 10) + '%.',
                avaliar: 'Acompanhar eventuais revisões pós-finalização antes do fechamento definitivo.',
                impacto: 'Notas curriculares prontas para ponderação.'
              }]
            },
            {
              chave: 'compatibilidade_notas',
              modulo: 'Compatibilidade das Notas e Escalas',
              icone: 'straighten',
              status: pesoOk ? 'VALIDADO' : 'INCONSISTENTE',
              resumo: pesoOk ? ('Pesos ' + Number(regrasVal.peso_teorico ?? 90) + '% / ' + Number(regrasVal.peso_curricular ?? 10) + '% compatíveis') : 'Soma dos pesos diferente de 100%',
              expandido_padrao: !pesoOk,
              itens: [{
                titulo: 'Escalas e soma ponderada',
                status: pesoOk ? 'VALIDADO' : 'INCONSISTENTE',
                encontrado: 'Prova (0 a 100) e Currículo (0 a 10) ajustados pela normalização configurada.',
                contexto: 'Soma atual dos pesos: ' + somaPesos.toFixed(0) + '%.',
                avaliar: pesoOk ? 'Compatibilidade matemática confirmada.' : 'Ajuste os pesos na Etapa 2 para totalizar 100%.',
                impacto: pesoOk ? 'Permite processamento determinístico em BCMath.' : 'Bloqueia processamento enquanto pesos não somarem 100%.'
              }]
            },
            {
              chave: 'bonificacoes',
              modulo: 'Bonificações',
              icone: 'workspace_premium',
              status: 'INFORMATIVO',
              resumo: '1 deferida(s), 0 indeferida(s), 0 pendente(s)',
              expandido_padrao: false,
              itens: [{
                titulo: 'Bonificações deferidas elegíveis',
                status: 'INFORMATIVO',
                encontrado: '1 inscrição com bonificação PROVAB/PRMGFC (+10%) deferida.',
                contexto: 'Trava anti-duplicidade entre fases ativa para itens não acumuláveis.',
                avaliar: 'Conferir política de teto da nota final.',
                impacto: 'Percentual aplicado automaticamente no processamento.'
              }]
            },
            {
              chave: 'recursos',
              modulo: 'Recursos',
              icone: 'gavel',
              status: 'VALIDADO',
              resumo: '0 pendente(s) · 0 efeito(s) · 0 prazo(s) aberto(s)',
              expandido_padrao: false,
              itens: [{
                titulo: 'Situação dos recursos administrativos',
                status: 'VALIDADO',
                encontrado: 'Não há recursos em tramitação nem efeitos pendentes de aplicação.',
                contexto: 'Todos os efeitos deferidos já estão refletidos nos módulos de origem.',
                avaliar: 'Nenhuma ação adicional requerida.',
                impacto: 'Não bloqueia fechamento preliminar nem definitivo.'
              }]
            },
            {
              chave: 'regras_academicas',
              modulo: 'Regras Acadêmicas',
              icone: 'rule',
              status: regrasPendentes > 0 ? 'REQUER_AVALIACAO' : 'VALIDADO',
              resumo: regrasPendentes > 0 ? 'Regras provisórias ou critérios pendentes de confirmação para fechamento definitivo' : 'Todas as regras obrigatórias confirmadas',
              expandido_padrao: regrasPendentes > 0,
              itens: [{
                titulo: 'Confirmação para fechamento definitivo',
                status: regrasPendentes > 0 ? 'REQUER_AVALIACAO' : 'VALIDADO',
                encontrado: regrasPendentes > 0 ? 'Há regra marcada como provisória ou pendente de confirmação do edital (ou critério sem automação integral).' : 'Arredondamento, teto e desempate confirmados.',
                contexto: 'Regras provisórias permitem processar e fechar em caráter preliminar.',
                avaliar: 'Revise as caixas de confirmação na Etapa 2 antes do Fechamento Definitivo.',
                impacto: regrasPendentes > 0 ? 'Libera Fechamento Preliminar; bloqueia Fechamento Definitivo.' : 'Apto para Fechamento Definitivo.',
                etapa_voltar: 2,
                campo_alvo: 'secao_criterios_desempate',
                link_label: 'Revisar Etapa 2'
              }]
            }
          ],
          aptidao_operacional: [
            { chave: 'validacao_fontes', titulo: 'Diagnóstico das fontes', disponivel: true, com_avisos: false, motivo: 'Concluído com dados demonstrativos dos módulos de origem.' },
            { chave: 'simulacao_provisoria', titulo: 'Processamento provisório e reprocessamento', disponivel: pesoOk, com_avisos: regrasPendentes > 0, motivo: pesoOk ? 'Disponível para processamento provisório, conferência e memória de cálculo.' : 'Requer soma dos pesos igual a 100%.' },
            { chave: 'fechamento_preliminar', titulo: 'Fechamento preliminar', disponivel: pesoOk, com_avisos: false, motivo: 'Disponível após processamento e conferência administrativa.' },
            { chave: 'fechamento_definitivo', titulo: 'Fechamento definitivo', disponivel: pesoOk && regrasPendentes === 0, com_avisos: false, motivo: (pesoOk && regrasPendentes === 0) ? 'Apta para fechamento definitivo.' : 'Exige confirmação oficial das regras na Etapa 2 e ausência de empates pendentes.' }
          ]
        }
      });
    }

    if (/\/admin\/apuracoes\/\d+\/(processar|recuperar-processamento|conferir|fechar|reabrir)/.test(strUrl)) {
      return makeJsonResponse({
        ok: true,
        sucesso: true,
        modo: 'sincrono',
        mensagem: 'Operação de apuração executada no ambiente demonstrativo (sem alteração em produção).',
        progresso: {
          apuracao_id: 1,
          nome: 'Apuração Geral — Acesso Direto 2026 (Exemplo)',
          em_processamento: false,
          status: 'PROCESSADA',
          percentual: 100,
          total_elegiveis: 3,
          processados: 3,
          consolidadas: 3,
          pendencias: 0
        }
      });
    }

    if (strUrl.indexOf('#demo/admin/processos') === 0 || strUrl.indexOf('/admin/processos') !== -1) {
      return makeJsonResponse({
        ok: true,
        sucesso: true,
        success: true,
        id: 901,
        processo_id: 901,
        edital_id: 902,
        oferta_id: 903,
        valido: true,
        pode_publicar: true,
        pendencias: [],
        erros: [],
        mensagem: 'Etapa salva no ambiente demonstrativo (nenhum dado real foi enviado).',
        message: 'Etapa salva no ambiente demonstrativo (nenhum dado real foi enviado).',
        processo: {
          id: 901,
          nome: 'Processo Seletivo Demonstrativo 2027',
          codigo: 'PS-2027-001',
          ano: 2027,
          status: 'RASCUNHO'
        },
        stats: {
          total_editais: 1,
          total_programas: 1,
          total_instituicoes: 1,
          total_ofertas: 1,
          total_vagas: 10
        }
      });
    }

    if (strUrl.indexOf('#demo/admin/pagamentos') === 0 || strUrl.indexOf('/admin/pagamentos') !== -1) {
      return makeJsonResponse({
        ok: true,
        sucesso: true,
        success: true,
        status: 'PAGO',
        conciliado: true,
        mensagem: 'Conciliação demonstrativa concluída: cobrança confirmada como PAGO (sem chamada externa).',
        message: 'Conciliação demonstrativa concluída: cobrança confirmada como PAGO (sem chamada externa).'
      });
    }

    // Operações locais do módulo Configurações -> Integrações (SendPulse e SMTP Padrão)
    if (strUrl.indexOf('/integracoes/sendpulse/') !== -1 || strUrl.indexOf('/integracoes/smtp/') !== -1) {
      if (!window.__aremanDemoProvedores) {
        const init = window.__cermamConfigInit || {};
        window.__aremanDemoProvedores = {
          sendpulse: Object.assign({
            id: 29, provedor: 'SENDPULSE', nome_exibicao: 'SendPulse / SMTP Transacional',
            ativo: true, papel: 'principal', driver: 'api',
            client_id: 'demo_client_id_8b67_ficticio', has_client_secret: true, is_client_secret_descriptografavel: true,
            smtp_host: 'smtp-pulse.com', smtp_port: 587, smtp_encryption: 'tls',
            smtp_user: 'notificacoes@areman.exemplo.br', has_smtp_password: true, is_smtp_password_descriptografavel: true,
            remetente_email: 'notificacoes@areman.exemplo.br', remetente_nome: 'AREMAM — Processos Seletivos',
            email_resposta: 'atendimento@areman.exemplo.br',
            remetente_email_configurado: 'notificacoes@areman.exemplo.br', remetente_nome_configurado: 'AREMAM — Processos Seletivos',
            email_resposta_configurado: 'atendimento@areman.exemplo.br',
            status_verificacao: 'SUCESSO', verificado_em: '16/12/2026 09:30', verificado_em_formatado: '16/12/2026 09:30',
            mensagem_verificacao: 'Credenciais OAuth2 validadas no ambiente demonstrativo.',
            is_operacional: true, has_erro_criptografia: false,
            limite_hora: 50, limite_dia: 800, limite_provedor_hora: 50, limite_provedor_dia: 800,
            limites_origem: 'API', limites_origem_rotulo: 'Sincronizado via API SendPulse',
            limites_sincronizados_em_formatado: '16/12/2026 09:15',
            reserva_prioritaria: 10,
            has_webhook_secret: true, webhook_secret_origem: 'banco',
            has_webhook_signing_secret: true, webhook_signing_secret_origem: 'banco',
            webhook_exigir_assinatura: true, webhook_aceitar_segredo_url: false,
            webhook_modo_autenticacao: 'X-Webhook-Token + X-Signature (HMAC-SHA256)',
            webhook_diagnostico: { ultimo_evento_em: '16/12/2026 09:28', ultimo_evento_tipo: 'Entregue', ultima_atualizacao_seguranca_em: '15/12/2026 16:40' },
            webhook_url: '#demo/webhooks/sendpulse'
          }, init.sendPulseStatus || {}),
          smtp: Object.assign({
            id: 30, provedor: 'SMTP', nome_exibicao: 'SMTP Padrão Institucional',
            ativo: true, papel: 'secundario', driver: 'smtp',
            smtp_host: 'mail.areman.exemplo.br', smtp_port: 465, smtp_encryption: 'ssl',
            smtp_user: 'contingencia@areman.exemplo.br', has_smtp_password: true,
            remetente_email: 'contingencia@areman.exemplo.br', remetente_nome: 'AREMAM Contingência',
            email_resposta: 'atendimento@areman.exemplo.br',
            remetente_email_efetivo: 'contingencia@areman.exemplo.br', remetente_nome_efetivo: 'AREMAM Contingência',
            email_resposta_efetivo: 'atendimento@areman.exemplo.br',
            status_verificacao: 'SUCESSO', verificado_em: '16/12/2026 09:32',
            mensagem_verificacao: 'Handshake SMTP SSL validado no ambiente demonstrativo.',
            is_operacional: true, has_erro_criptografia: false
          }, Array.isArray(init.smtpStatus) ? {} : (init.smtpStatus || {}))
        };
      }

      const st = window.__aremanDemoProvedores;
      const reqOpts = arguments[1] || {};
      const body = reqOpts.body;
      const readField = function (name, fallback) {
        if (body && typeof body.get === 'function') {
          return body.has(name) ? body.get(name) : fallback;
        }
        if (typeof body === 'string') {
          try {
            const parsed = JSON.parse(body);
            return Object.prototype.hasOwnProperty.call(parsed, name) ? parsed[name] : fallback;
          } catch (_e) {}
        }
        return fallback;
      };

      if (strUrl.indexOf('/integracoes/sendpulse/salvar') !== -1) {
        const ativo = body && typeof body.has === 'function' ? body.has('ativo') : Boolean(readField('ativo', st.sendpulse.ativo));
        const papel = String(readField('papel', st.sendpulse.papel || 'principal'));
        const driver = String(readField('driver', st.sendpulse.driver || 'api'));
        const limH = readField('limite_hora', '') !== '' && readField('limite_hora', null) !== null ? Number(readField('limite_hora')) : null;
        const limD = readField('limite_dia', '') !== '' && readField('limite_dia', null) !== null ? Number(readField('limite_dia')) : null;
        const reserva = readField('reserva_prioritaria', '') !== '' && readField('reserva_prioritaria', null) !== null ? Number(readField('reserva_prioritaria')) : 0;

        if (limH !== null && limD !== null && limD < limH) {
          return Promise.resolve({
            ok: false, status: 422,
            json: function () { return Promise.resolve({ sucesso: false, mensagem: 'O limite por dia (UTC) deve ser maior ou igual ao limite por hora.' }); }
          });
        }
        const limRefH = limH !== null ? limH : st.sendpulse.limite_provedor_hora;
        if (limRefH !== null && reserva > limRefH) {
          return Promise.resolve({
            ok: false, status: 422,
            json: function () { return Promise.resolve({ sucesso: false, mensagem: 'A Reserva Prioritária não pode exceder o limite horário configurado (' + limRefH + '/h).' }); }
          });
        }

        st.sendpulse.ativo = ativo;
        st.sendpulse.papel = papel;
        st.sendpulse.driver = driver;
        st.sendpulse.client_id = String(readField('client_id', st.sendpulse.client_id) || '');
        if (String(readField('client_secret', '') || '').trim() !== '') st.sendpulse.has_client_secret = true;
        st.sendpulse.smtp_host = String(readField('smtp_host', st.sendpulse.smtp_host) || 'smtp-pulse.com');
        st.sendpulse.smtp_port = Number(readField('smtp_port', st.sendpulse.smtp_port) || 587);
        st.sendpulse.smtp_encryption = String(readField('smtp_encryption', st.sendpulse.smtp_encryption) || 'tls');
        st.sendpulse.smtp_user = String(readField('smtp_user', st.sendpulse.smtp_user) || '');
        if (String(readField('smtp_password', '') || '').trim() !== '') st.sendpulse.has_smtp_password = true;
        st.sendpulse.remetente_nome_configurado = String(readField('remetente_nome', st.sendpulse.remetente_nome_configurado) || '');
        st.sendpulse.remetente_email_configurado = String(readField('remetente_email', st.sendpulse.remetente_email_configurado) || '');
        st.sendpulse.email_resposta_configurado = String(readField('email_resposta', st.sendpulse.email_resposta_configurado) || '');
        st.sendpulse.remetente_nome = st.sendpulse.remetente_nome_configurado || 'Sistema de Seleção';
        st.sendpulse.remetente_email = st.sendpulse.remetente_email_configurado || 'contato@areman.exemplo.br';
        st.sendpulse.email_resposta = st.sendpulse.email_resposta_configurado || 'contato@areman.exemplo.br';
        st.sendpulse.limite_hora = limH;
        st.sendpulse.limite_dia = limD;
        st.sendpulse.reserva_prioritaria = reserva;
        st.sendpulse.limites_origem = 'MANUAL';
        st.sendpulse.limites_origem_rotulo = 'Definido manualmente pela administração';
        if (String(readField('webhook_secret', '') || '').trim() !== '') st.sendpulse.has_webhook_secret = true;
        if (body && typeof body.has === 'function' && body.has('remover_webhook_secret')) st.sendpulse.has_webhook_secret = false;
        if (String(readField('webhook_signing_secret', '') || '').trim() !== '') st.sendpulse.has_webhook_signing_secret = true;
        if (body && typeof body.has === 'function' && body.has('remover_webhook_signing_secret')) {
          st.sendpulse.has_webhook_signing_secret = false;
          st.sendpulse.webhook_exigir_assinatura = false;
        }
        st.sendpulse.is_operacional = st.sendpulse.ativo;
        if (papel === 'principal') st.smtp.papel = 'secundario';
        else st.smtp.papel = 'principal';

        return makeJsonResponse({
          sucesso: true,
          status: Object.assign({}, st.sendpulse),
          smtp_status: Object.assign({}, st.smtp),
          mensagem: 'Configurações do SendPulse salvas no ambiente demonstrativo (nenhuma credencial real foi alterada).'
        });
      }

      if (strUrl.indexOf('/integracoes/sendpulse/sincronizar-limites') !== -1) {
        st.sendpulse.limite_provedor_hora = 50;
        st.sendpulse.limite_provedor_dia = 800;
        if (!st.sendpulse.limite_hora) st.sendpulse.limite_hora = 50;
        st.sendpulse.limites_origem = 'API';
        st.sendpulse.limites_origem_rotulo = 'Sincronizado via API SendPulse';
        st.sendpulse.limites_sincronizados_em_formatado = 'Agora (Demo)';
        return makeJsonResponse({
          sucesso: true,
          status: Object.assign({}, st.sendpulse),
          mensagem: 'Limites sincronizados no ambiente demonstrativo (exemplo: 50/h e 800/dia).'
        });
      }

      if (strUrl.indexOf('/integracoes/sendpulse/testar') !== -1) {
        st.sendpulse.status_verificacao = 'SUCESSO';
        st.sendpulse.verificado_em = 'Agora (Demo)';
        st.sendpulse.mensagem_verificacao = 'Conexão SendPulse validada localmente (nenhuma chamada externa executada).';
        return makeJsonResponse({
          sucesso: true, status: 'SUCESSO', verificado_em: 'Agora (Demo)',
          mensagem: 'Conexão SendPulse validada no modo demonstrativo (OAuth2/SMTP sem tráfego externo).'
        });
      }

      if (strUrl.indexOf('/integracoes/sendpulse/enviar-teste') !== -1) {
        return makeJsonResponse({
          sucesso: true,
          mensagem: 'E-mail de teste simulado com sucesso via SendPulse (nenhuma mensagem real foi enviada).'
        });
      }

      if (strUrl.indexOf('/integracoes/sendpulse/remover-credencial') !== -1) {
        const tipo = String(readField('tipo', 'api'));
        if (tipo === 'api' || tipo === 'tudo') st.sendpulse.has_client_secret = false;
        if (tipo === 'smtp' || tipo === 'tudo') st.sendpulse.has_smtp_password = false;
        st.sendpulse.status_verificacao = 'PENDENTE';
        return makeJsonResponse({
          sucesso: true,
          status: Object.assign({}, st.sendpulse),
          mensagem: 'Credencial (' + tipo.toUpperCase() + ') removida apenas na demonstração local.'
        });
      }

      if (strUrl.indexOf('/integracoes/smtp/salvar') !== -1) {
        const ativo = body && typeof body.has === 'function' ? body.has('ativo') : Boolean(readField('ativo', st.smtp.ativo));
        const papel = String(readField('papel', st.smtp.papel || 'secundario'));
        st.smtp.ativo = ativo;
        st.smtp.papel = papel;
        st.smtp.smtp_host = String(readField('smtp_host', st.smtp.smtp_host) || '');
        st.smtp.smtp_port = Number(readField('smtp_port', st.smtp.smtp_port) || 465);
        st.smtp.smtp_encryption = String(readField('smtp_encryption', st.smtp.smtp_encryption) || 'ssl');
        st.smtp.smtp_user = String(readField('smtp_user', st.smtp.smtp_user) || '');
        if (String(readField('smtp_password', '') || '').trim() !== '') st.smtp.has_smtp_password = true;
        st.smtp.remetente_email = String(readField('remetente_email', st.smtp.remetente_email) || '');
        st.smtp.remetente_nome = String(readField('remetente_nome', st.smtp.remetente_nome) || '');
        st.smtp.email_resposta = String(readField('email_resposta', st.smtp.email_resposta) || '');
        st.smtp.is_operacional = st.smtp.ativo;
        if (papel === 'principal') st.sendpulse.papel = 'secundario';
        else st.sendpulse.papel = 'principal';

        return makeJsonResponse({
          sucesso: true,
          status: Object.assign({}, st.smtp),
          sendpulse_status: Object.assign({}, st.sendpulse),
          mensagem: 'Configurações do SMTP Padrão salvas no ambiente demonstrativo.'
        });
      }

      if (strUrl.indexOf('/integracoes/smtp/testar') !== -1) {
        st.smtp.status_verificacao = 'SUCESSO';
        st.smtp.verificado_em = 'Agora (Demo)';
        st.smtp.mensagem_verificacao = 'Handshake SMTP simulado com sucesso.';
        return makeJsonResponse({
          sucesso: true, status: 'SUCESSO', verificado_em: 'Agora (Demo)',
          mensagem: 'Conexão SMTP Padrão validada no modo demonstrativo (sem conexão de rede).'
        });
      }

      if (strUrl.indexOf('/integracoes/smtp/enviar-teste') !== -1) {
        return makeJsonResponse({
          sucesso: true,
          mensagem: 'E-mail de teste simulado com sucesso via SMTP Padrão (nenhum envio real realizado).'
        });
      }

      if (strUrl.indexOf('/integracoes/smtp/remover-senha') !== -1) {
        st.smtp.has_smtp_password = false;
        st.smtp.status_verificacao = 'PENDENTE';
        return makeJsonResponse({
          sucesso: true,
          status: Object.assign({}, st.smtp),
          mensagem: 'Senha SMTP removida apenas na demonstração local.'
        });
      }
    }

    // Operações locais do módulo Configurações -> Integrações (Cloudflare CDN / Cache)
    if (strUrl.indexOf('/integracoes/cloudflare/') !== -1) {
      const cfEventosCatalogo = {
        editais_publicacao: {
          rotulo: 'Publicação e alteração de editais',
          descricao: 'Invalida páginas de processos e endereços públicos de editais publicados ou alterados.',
          padrao: true
        },
        publicacoes_oficiais: {
          rotulo: 'Publicações oficiais, retificações e resultados',
          descricao: 'Invalida listagem, detalhe e páginas relacionadas ao publicar ou retificar documentos oficiais.',
          padrao: true
        },
        comunicados_avisos: {
          rotulo: 'Comunicados e avisos do portal',
          descricao: 'Invalida Home, listagem e páginas de comunicados ou avisos públicos.',
          padrao: true
        },
        paginas_institucionais: {
          rotulo: 'Páginas institucionais e FAQs',
          descricao: 'Invalida páginas institucionais, central de ajuda e sitemap público.',
          padrao: true
        },
        banners_midias: {
          rotulo: 'Banners e mídias públicas',
          descricao: 'Invalida a Home e endpoints públicos de mídia ao atualizar ou substituir arquivos públicos.',
          padrao: true
        },
        processos_cronogramas: {
          rotulo: 'Processos seletivos e cronogramas',
          descricao: 'Invalida listagem e páginas públicas de processos ao atualizar status, ofertas ou cronogramas.',
          padrao: true
        }
      };

      if (!window.__aremanDemoCloudflare) {
        const initCf = (window.__cermamConfigInit && window.__cermamConfigInit.cloudflareStatus) || {};
        window.__aremanDemoCloudflare = Object.assign({
          ativo: true,
          zone_name: 'exemplo.com.br',
          zone_id: '00001111222233334444555566667777',
          account_id: 'aaaa1111bbbb2222cccc3333dddd4444',
          hostname: 'inscricao.exemplo.com.br',
          plano: 'free',
          has_token: true,
          has_erro_criptografia: false,
          token_mascarado: '••••••••••••demo',
          credenciais_completas: true,
          auto_purge: true,
          timeout: 10,
          max_tentativas: 3,
          estado: 'VALIDACAO_PARCIAL',
          estado_rotulo: 'Validação parcial',
          diagnostico_atualizado: true,
          purga_autorizada: false,
          url_painel_zona: 'https://dash.cloudflare.com/aaaa1111bbbb2222cccc3333dddd4444/exemplo.com.br',
          sugestoes: {
            zona_sugerida: 'exemplo.com.br',
            hostname_sugerido: 'inscricao.exemplo.com.br'
          },
          links: {
            api_tokens_template: 'https://dash.cloudflare.com/profile/api-tokens'
          },
          eventos: {
            editais_publicacao: true,
            publicacoes_oficiais: true,
            comunicados_avisos: true,
            paginas_institucionais: true,
            banners_midias: true,
            processos_cronogramas: true
          },
          eventos_catalogo: cfEventosCatalogo,
          ultimo_diagnostico: {
            testado_em: '16/12/2026 09:35',
            tempo_ms: 142,
            cf_cache_status: 'DYNAMIC'
          }
        }, initCf);
      }

      const cf = window.__aremanDemoCloudflare;
      cf.eventos_catalogo = cfEventosCatalogo;

      const montarVerificacoesCf = function () {
        const rotulos = {
          NAO_CONFIGURADO: 'Não configurado',
          NAO_TESTADO: 'Não testado',
          VALIDADO: 'Validado',
          AUTORIZADO: 'Autorizado',
          NAO_AUTORIZADO: 'Não autorizado',
          NAO_LOCALIZADO: 'Não localizado',
          INATIVO: 'Inativo',
          DESATUALIZADO: 'Desatualizado',
          FALHA_COMUNICACAO: 'Falha de comunicação',
          ERRO: 'Erro'
        };
        const mk = function (rotulo, estado, detalhe) {
          return { rotulo: rotulo, estado: estado, estado_rotulo: rotulos[estado] || estado, detalhe: detalhe };
        };
        const hostOk = cf.hostname && cf.zone_name && (cf.hostname === cf.zone_name || cf.hostname.endsWith('.' + cf.zone_name));
        if (!cf.has_token) {
          return {
            credencial: mk('Credencial configurada', 'NAO_CONFIGURADO', 'Nenhum API Token configurado no ambiente demonstrativo.'),
            token: mk('Validade do token', 'NAO_TESTADO', 'Informe e salve um API Token antes de executar o diagnóstico.'),
            conectividade: mk('Conectividade API', 'NAO_TESTADO', 'Comunicação TLS com a API Cloudflare ainda não testada.'),
            permissao_leitura: mk('Permissão de leitura (Zone:Read)', 'NAO_TESTADO', 'Opcional no modo manual; necessária para localização automática da zona.'),
            identificacao_zona: mk('Identificação da zona', cf.zone_id ? 'NAO_TESTADO' : 'NAO_CONFIGURADO', cf.zone_id ? 'Aguardando validação.' : 'Zone ID ainda não informado.'),
            status_zona: mk('Status da zona', 'NAO_TESTADO', 'Estado operacional da zona ainda não consultado.'),
            autorizacao_purga: mk('Autorização de purga (Cache Purge)', 'NAO_TESTADO', 'Aguardando teste explícito de purga.'),
            hostname_autorizado: mk('Hostname autorizado', hostOk ? 'VALIDADO' : 'NAO_CONFIGURADO', hostOk ? ('Endereço ' + cf.hostname + ' validado dentro da zona ' + cf.zone_name + ' (restrição aplicada pelo AREMAN).') : 'Hostname autorizado não informado.'),
            cabecalhos_http: mk('Cabeçalhos HTTP (Portal Público)', 'NAO_TESTADO', 'Inspeção passiva de cabeçalhos HTTP ainda não executada.')
          };
        }
        if (!cf.diagnostico_atualizado) {
          return {
            credencial: mk('Credencial configurada', 'VALIDADO', 'API Token criptografado e armazenado no MySQL (simulação).'),
            token: mk('Validade do token', 'DESATUALIZADO', 'Configuração alterada após o último diagnóstico. Execute nova validação.'),
            conectividade: mk('Conectividade API', 'DESATUALIZADO', 'Configuração alterada após o último diagnóstico. Execute nova validação.'),
            permissao_leitura: mk('Permissão de leitura (Zone:Read)', 'DESATUALIZADO', 'Configuração alterada após o último diagnóstico. Execute nova validação.'),
            identificacao_zona: mk('Identificação da zona', 'DESATUALIZADO', 'Configuração alterada após o último diagnóstico. Execute nova validação.'),
            status_zona: mk('Status da zona', 'DESATUALIZADO', 'Configuração alterada após o último diagnóstico. Execute nova validação.'),
            autorizacao_purga: mk('Autorização de purga (Cache Purge)', 'DESATUALIZADO', 'Configuração alterada após o último diagnóstico. Execute nova validação e purga de teste.'),
            hostname_autorizado: mk('Hostname autorizado', hostOk ? 'VALIDADO' : 'ERRO', hostOk ? ('Endereço ' + cf.hostname + ' validado dentro da zona ' + cf.zone_name + ' (restrição aplicada pelo AREMAN).') : 'Hostname incompatível com a zona.'),
            cabecalhos_http: mk('Cabeçalhos HTTP (Portal Público)', 'DESATUALIZADO', 'Configuração alterada após o último diagnóstico. Execute nova validação.')
          };
        }
        return {
          credencial: mk('Credencial configurada', 'VALIDADO', 'API Token criptografado e armazenado no MySQL (ambiente demonstrativo).'),
          token: mk('Validade do token', 'VALIDADO', 'Token ativo confirmado na simulação local (sem envio de credencial externa).'),
          conectividade: mk('Conectividade API', 'VALIDADO', 'Comunicação TLS simulada com sucesso em 142 ms.'),
          permissao_leitura: mk('Permissão de leitura (Zone:Read)', 'VALIDADO', 'Permissão Zone:Read disponível para leitura de metadados da zona.'),
          identificacao_zona: mk('Identificação da zona', 'VALIDADO', 'Zona ' + cf.zone_name + ' correspondente ao Zone ID ' + cf.zone_id + '.'),
          status_zona: mk('Status da zona', 'VALIDADO', 'Zona ativa na Cloudflare (plano ' + String(cf.plano || 'free').toUpperCase() + ').'),
          autorizacao_purga: cf.purga_autorizada
            ? mk('Autorização de purga (Cache Purge)', 'AUTORIZADO', 'Permissão Cache Purge comprovada por purga de teste seletiva (sem purge_everything).')
            : mk('Autorização de purga (Cache Purge)', 'NAO_TESTADO', 'Aguardando teste explícito de purga para comprovar a permissão Cache Purge.'),
          hostname_autorizado: mk('Hostname autorizado', hostOk ? 'VALIDADO' : 'ERRO', hostOk ? ('Endereço ' + cf.hostname + ' validado dentro da zona ' + cf.zone_name + ' (restrição aplicada pelo AREMAN).') : 'Hostname incompatível com a zona.'),
          cabecalhos_http: mk('Cabeçalhos HTTP (Portal Público)', 'VALIDADO', 'Inspeção passiva demonstrativa concluída (CF-Cache-Status: DYNAMIC; áreas autenticadas com no-store).')
        };
      };

      const atualizarEstadoCf = function () {
        cf.credenciais_completas = Boolean(cf.has_token && cf.zone_name && cf.zone_id && cf.hostname);
        cf.url_painel_zona = (cf.account_id && cf.zone_name) ? ('https://dash.cloudflare.com/' + cf.account_id + '/' + cf.zone_name) : null;
        if (!cf.credenciais_completas) {
          cf.estado = 'NAO_CONFIGURADO';
          cf.estado_rotulo = 'Não configurado';
        } else if (!cf.ativo) {
          cf.estado = 'INATIVO';
          cf.estado_rotulo = 'Inativo';
        } else if (!cf.diagnostico_atualizado) {
          cf.estado = 'AGUARDANDO_VALIDACAO';
          cf.estado_rotulo = 'Aguardando validação';
        } else if (cf.purga_autorizada) {
          cf.estado = 'OPERACIONAL';
          cf.estado_rotulo = 'Operacional';
        } else {
          cf.estado = 'VALIDACAO_PARCIAL';
          cf.estado_rotulo = 'Validação parcial';
        }
        cf.verificacoes = montarVerificacoesCf();
        return Object.assign({}, cf);
      };

      const reqOptsCf = arguments[1] || {};
      let payloadCf = {};
      if (typeof reqOptsCf.body === 'string') {
        try { payloadCf = JSON.parse(reqOptsCf.body); } catch (_e) {}
      }

      if (strUrl.indexOf('/integracoes/cloudflare/localizar-zona') !== -1) {
        const zName = String(payloadCf.zone_name || '').trim().toLowerCase();
        const tok = String(payloadCf.api_token || '').trim();
        if (!zName || !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(zName)) {
          return Promise.resolve({
            ok: false, status: 422,
            json: function () { return Promise.resolve({ sucesso: false, codigo: 'DOMINIO_INVALIDO', mensagem: 'Informe apenas o domínio principal da zona (ex.: exemplo.com.br), sem https:// ou caminhos.' }); }
          });
        }
        if (tok === 'token-invalido') {
          return Promise.resolve({
            ok: false, status: 401,
            json: function () { return Promise.resolve({ sucesso: false, codigo: 'TOKEN_INVALIDO', token_estado: 'NAO_AUTORIZADO', leitura_estado: 'NAO_TESTADO', sugerir_modo_manual: false, mensagem: 'O API Token informado foi rejeitado ou está expirado/revogado. Gere um novo API Token na Cloudflare.' }); }
          });
        }
        if (zName === 'sem-leitura.exemplo.br') {
          return Promise.resolve({
            ok: false, status: 403,
            json: function () { return Promise.resolve({ sucesso: false, codigo: 'SEM_PERMISSAO_LEITURA', token_estado: 'VALIDADO', leitura_estado: 'NAO_AUTORIZADO', sugerir_modo_manual: true, mensagem: 'O token é válido, mas não possui permissão Zone:Read para localizar a zona automaticamente. Informe o Zone ID na seção Configuração manual avançada.' }); }
          });
        }
        if (zName === 'inexistente.exemplo.br') {
          return Promise.resolve({
            ok: false, status: 404,
            json: function () { return Promise.resolve({ sucesso: false, codigo: 'ZONA_NAO_ENCONTRADA', token_estado: 'VALIDADO', leitura_estado: 'VALIDADO', sugerir_modo_manual: true, mensagem: 'Nenhuma zona exata encontrada para "inexistente.exemplo.br" no escopo deste token. Verifique o domínio informado ou o Zone Resources do token.' }); }
          });
        }
        if (zName === 'ambigua.exemplo.br') {
          return Promise.resolve({
            ok: false, status: 422,
            json: function () {
              return Promise.resolve({
                sucesso: false,
                codigo: 'ZONA_AMBIGUA',
                token_estado: 'VALIDADO',
                leitura_estado: 'VALIDADO',
                sugerir_modo_manual: true,
                zonas_candidatas: [
                  { zone_id: '00001111222233334444555566667777', account_name: 'Instituição Exemplo — Principal', status: 'active' },
                  { zone_id: '88889999aaaabbbbccccddddeeeeffff', account_name: 'Instituição Exemplo — Homologação', status: 'pending' }
                ],
                mensagem: 'Foram encontradas múltiplas zonas para o mesmo nome. Nenhuma zona foi selecionada automaticamente por segurança.'
              });
            }
          });
        }
        const zonaInativa = zName === 'inativa.exemplo.br';
        return makeJsonResponse({
          sucesso: true,
          codigo: zonaInativa ? 'ZONA_INATIVA' : 'ZONA_LOCALIZADA',
          token_estado: 'VALIDADO',
          leitura_estado: 'VALIDADO',
          status_zona_estado: zonaInativa ? 'INATIVO' : 'VALIDADO',
          zona: {
            zone_name: zName,
            zone_id: '00001111222233334444555566667777',
            account_id: 'aaaa1111bbbb2222cccc3333dddd4444',
            account_name: 'Instituição Exemplo',
            plano: 'free',
            plano_rotulo: 'Free',
            status_zona_rotulo: zonaInativa ? 'Pendente (aguardando DNS)' : 'Ativa'
          },
          mensagem: zonaInativa
            ? 'Zona localizada no ambiente demonstrativo, porém com status pendente (aguardando ativação de DNS na Cloudflare).'
            : 'Token validado e zona "' + zName + '" localizada com sucesso no ambiente demonstrativo (nenhuma chamada externa realizada). Revise os dados e salve.'
        });
      }

      if (strUrl.indexOf('/integracoes/cloudflare/politicas') !== -1) {
        const cfStatusLabel = (cf.ultimo_diagnostico && cf.ultimo_diagnostico.cf_cache_status)
          ? ('Verificada (CF-Cache-Status: ' + cf.ultimo_diagnostico.cf_cache_status + ')')
          : 'Não verificada na Cloudflare';
        return makeJsonResponse({
          sucesso: true,
          status: atualizarEstadoCf(),
          politicas: [
            { categoria: 'Assets Vite (CSS/JS com hash)', politica_recomendada: 'Cache longo imutável (public, max-age=31536000, immutable)', ttl: '1 ano (cache busting por hash)', invalidacao: 'Versionamento automático pelo Vite (sem purga a cada deploy)', aplicacao_laravel: 'Aplicada via public/.htaccess (mod_headers em /build/assets)', situacao_cloudflare: 'Não verificada automaticamente (comportamento padrão Cloudflare cacheia CSS/JS)' },
            { categoria: 'Fontes estáticas (WOFF2/TTF)', politica_recomendada: 'Cache longo imutável (public, max-age=31536000)', ttl: '1 ano', invalidacao: 'Versionamento por nome de arquivo', aplicacao_laravel: 'Aplicada via public/.htaccess', situacao_cloudflare: 'Comportamento padrão Cloudflare (cache estático)' },
            { categoria: 'Banners e Imagens Públicas (/portal/midias/{id})', politica_recomendada: 'Cache controlado com revalidação (public, max-age=300, must-revalidate + ETag)', ttl: '5 min + ETag', invalidacao: 'Purga seletiva por URL ao alterar/excluir mídia ou banner', aplicacao_laravel: 'Aplicada pelo Laravel (PortalPublicController::stream)', situacao_cloudflare: cfStatusLabel },
            { categoria: 'Páginas Institucionais, Home e Processos', politica_recomendada: 'Cache interno seletivo versionado no Laravel; bypass de HTML autenticado ou com sessão/CSRF na CDN', ttl: '60s–120s no Laravel (HTML com sessão não cacheado na CDN)', invalidacao: 'PortalPublicoCacheService + purga seletiva Cloudflare', aplicacao_laravel: 'Aplicada pelo Laravel (PortalPublicoCacheService + Vary/no-store para autenticados)', situacao_cloudflare: cfStatusLabel },
            { categoria: 'Comunicados, Avisos e Cronogramas', politica_recomendada: 'Sem armazenamento compartilhado prolongado; invalidação imediata ao alterar', ttl: 'no-store no detalhe / 60s na listagem interna', invalidacao: 'Invalidação interna + purga seletiva automática por URL', aplicacao_laravel: 'Aplicada pelo Laravel (Cache-Control: no-store no detalhe)', situacao_cloudflare: 'Política recomendada — verificar Cache Rules na Cloudflare' },
            { categoria: 'Editais (/processos/{id}/editais/{editalId}/download)', politica_recomendada: 'Bypass estrito na CDN e navegador (private, no-store, CDN-Cache-Control: no-store)', ttl: '0s (sem cache compartilhado)', invalidacao: 'Bloqueio imediato no MySQL + purga obrigatória de segurança na revogação', aplicacao_laravel: 'Aplicada pelo Laravel (PortalPublicController::downloadEdital)', situacao_cloudflare: 'Recomendado reforçar Bypass em Cache Rule na Cloudflare' },
            { categoria: 'Publicações Oficiais e Anexos (/publicacoes/{uuid}/...)', politica_recomendada: 'Bypass estrito (private, no-store, CDN-Cache-Control: no-store)', ttl: '0s (documento oficial revogável)', invalidacao: 'Bloqueio na origem + purga prioritária obrigatória + verificação 404', aplicacao_laravel: 'Aplicada pelo Laravel (PublicacaoPublicaController::show/download)', situacao_cloudflare: 'Recomendado reforçar Bypass em Cache Rule na Cloudflare' },
            { categoria: 'Arquivos Revogáveis (PDFs em mídias públicas)', politica_recomendada: 'Bypass estrito (private, no-store, CDN-Cache-Control: no-store)', ttl: '0s', invalidacao: 'Bloqueio na origem (publico=false / exclusão) + purga obrigatória', aplicacao_laravel: 'Aplicada pelo Laravel (PortalPublicController::stream)', situacao_cloudflare: 'Não verificada na Cloudflare (exige conferência manual das Cache Rules)' },
            { categoria: 'Áreas Autenticadas, Login, Pagamentos e Webhooks', politica_recomendada: 'Proibição absoluta de cache compartilhado (private, no-store, max-age=0, CDN-Cache-Control: no-store)', ttl: '0s (nunca cachear)', invalidacao: 'N/A — nunca elegível a cache CDN', aplicacao_laravel: 'Aplicada globalmente pelo Laravel (SecurityHeadersMiddleware)', situacao_cloudflare: 'Obrigatório manter fora de qualquer regra Cache Everything' }
          ]
        });
      }

      if (strUrl.indexOf('/integracoes/cloudflare/salvar') !== -1) {
        const zName = String(payloadCf.zone_name || '').trim().toLowerCase();
        const zId = String(payloadCf.zone_id || '').trim().toLowerCase();
        const accId = String(payloadCf.account_id || '').trim().toLowerCase();
        const host = String(payloadCf.hostname || '').trim().toLowerCase();
        const newToken = String(payloadCf.api_token || '').trim();

        if (zId && accId && zId === accId) {
          return Promise.resolve({
            ok: false, status: 422,
            json: function () { return Promise.resolve({ sucesso: false, mensagem: 'O valor informado no campo Zone ID corresponde ao Account ID (ID da conta). Informe o ID da Zona (Zone ID) disponível na Visão geral do domínio na Cloudflare.' }); }
          });
        }
        if (zId && !/^[a-f0-9]{32}$/.test(zId)) {
          return Promise.resolve({
            ok: false, status: 422,
            json: function () { return Promise.resolve({ sucesso: false, mensagem: 'Zone ID inválido. Deve conter exatamente 32 caracteres hexadecimais (0-9 e a-f).' }); }
          });
        }
        if (host && zName && host !== zName && !host.endsWith('.' + zName)) {
          return Promise.resolve({
            ok: false, status: 422,
            json: function () { return Promise.resolve({ sucesso: false, mensagem: 'O hostname autorizado deve corresponder à própria zona ou ser um subdomínio válido dela.' }); }
          });
        }

        const mudouConexao = zName !== cf.zone_name || zId !== cf.zone_id || accId !== cf.account_id || host !== cf.hostname || newToken !== '';
        cf.ativo = Boolean(payloadCf.ativo);
        cf.zone_name = zName;
        cf.zone_id = zId;
        cf.account_id = accId;
        cf.hostname = host;
        cf.plano = String(payloadCf.plano || 'free');
        cf.auto_purge = Boolean(payloadCf.auto_purge);
        cf.timeout = Number(payloadCf.timeout || 10);
        cf.max_tentativas = Number(payloadCf.max_tentativas || 3);
        if (payloadCf.eventos && typeof payloadCf.eventos === 'object') {
          cf.eventos = Object.assign({}, cf.eventos, payloadCf.eventos);
        }
        if (newToken !== '') {
          cf.has_token = true;
          cf.token_mascarado = '••••••••••••' + newToken.slice(-4);
        }
        if (mudouConexao) {
          cf.diagnostico_atualizado = false;
          cf.purga_autorizada = false;
        }
        const stAtual = atualizarEstadoCf();
        return makeJsonResponse({
          sucesso: true,
          status: stAtual,
          mensagem: mudouConexao
            ? 'Configurações da Cloudflare CDN salvas no ambiente demonstrativo. Como parâmetros de conexão foram alterados, execute novamente o diagnóstico na aba Testar.'
            : 'Configurações da Cloudflare CDN salvas no ambiente demonstrativo (nenhuma credencial real foi alterada).'
        });
      }

      if (strUrl.indexOf('/integracoes/cloudflare/remover-token') !== -1) {
        cf.has_token = false;
        cf.token_mascarado = null;
        cf.ativo = false;
        cf.diagnostico_atualizado = false;
        cf.purga_autorizada = false;
        return makeJsonResponse({
          sucesso: true,
          status: atualizarEstadoCf(),
          mensagem: 'API Token removido e integração desativada apenas na demonstração local.'
        });
      }

      if (strUrl.indexOf('/integracoes/cloudflare/testar-purga') !== -1) {
        if (!cf.has_token || !cf.zone_id || !cf.hostname) {
          return Promise.resolve({
            ok: false, status: 422,
            json: function () { return Promise.resolve({ sucesso: false, status: atualizarEstadoCf(), mensagem: 'Configure e salve o API Token, Zone ID e Hostname autorizado antes de executar a purga de teste.' }); }
          });
        }
        const caminho = String(payloadCf.caminho_teste || '/sitemap.xml').trim() || '/sitemap.xml';
        cf.diagnostico_atualizado = true;
        cf.purga_autorizada = true;
        cf.ultimo_diagnostico = { testado_em: 'Agora (Demo)', tempo_ms: 118, cf_cache_status: 'DYNAMIC' };
        return makeJsonResponse({
          sucesso: true,
          status: atualizarEstadoCf(),
          mensagem: 'Purga de teste seletiva concluída para https://' + cf.hostname + (caminho.startsWith('/') ? caminho : '/' + caminho) + ' no ambiente demonstrativo (nenhuma purga real executada).'
        });
      }

      if (strUrl.indexOf('/integracoes/cloudflare/testar') !== -1) {
        if (!cf.has_token || !cf.zone_id || !cf.hostname) {
          return Promise.resolve({
            ok: false, status: 422,
            json: function () { return Promise.resolve({ sucesso: false, status: atualizarEstadoCf(), mensagem: 'Preencha e salve API Token, Zone ID e Hostname autorizado antes de diagnosticar.' }); }
          });
        }
        cf.diagnostico_atualizado = true;
        cf.ultimo_diagnostico = { testado_em: 'Agora (Demo)', tempo_ms: 142, cf_cache_status: 'DYNAMIC' };
        const stDiag = atualizarEstadoCf();
        return makeJsonResponse({
          sucesso: true,
          diagnostico: { status: stDiag.estado },
          status: stDiag,
          mensagem: cf.purga_autorizada
            ? 'Diagnóstico completo concluído no ambiente demonstrativo: todas as 9 verificações validadas.'
            : 'Diagnóstico concluído (sem purga): token, zona e cabeçalhos validados localmente. Execute a Purga de Teste Explícita para comprovar a permissão Cache Purge.'
        });
      }
    }

    // Operações locais do módulo E-mails e Campanhas
    if (strUrl.indexOf('/emails-campanhas/') !== -1) {
      if (strUrl.indexOf('buscar-pessoas') !== -1) {
        return makeJsonResponse([
          { id: 101, nome: 'Dra. Mariana Souza Oliveira', cpf_mascarado: '***.456.***-09', email: 'candidata.demo@areman.exemplo.br' },
          { id: 102, nome: 'Dr. Lucas Henrique Almeida', cpf_mascarado: '***.000.***-00', email: 'lucas.demo@areman.exemplo.br' }
        ]);
      }
      if (strUrl.indexOf('contar-audiencia') !== -1) {
        const ehOperacional = strUrl.indexOf('OPERACIONAL') !== -1;
        const temIndividual = strUrl.indexOf('candidato_id=10') !== -1;
        const total = temIndividual ? 1 : (ehOperacional ? 148 : 132);
        return makeJsonResponse({
          total: total,
          formatado: String(total),
          excede_limite: false
        });
      }
      if (strUrl.indexOf('teste-previa') !== -1) {
        return makeJsonResponse({
          sucesso: true,
          mensagem: 'Prévia de teste simulada localmente com CPF mascarado (***.456.***-09).'
        });
      }
      if (strUrl.indexOf('atualizar-eventos') !== -1) {
        return makeJsonResponse({
          sucesso: true,
          atualizados: 2,
          mensagem: 'Consulta simulada concluída: 2 eventos de entrega atualizados no histórico demonstrativo.'
        });
      }
      if (strUrl.indexOf('fila/processar') !== -1) {
        return makeJsonResponse({
          sucesso: true,
          processados: 2,
          mensagem: 'Lote demonstrativo de até 15 envios processado respeitando a cota horária e a Reserva Prioritária.'
        });
      }
    }

    const payload = {
      ok: true,
      sucesso: true,
      success: true,
      mensagem: 'Ação demonstrativa registrada localmente.',
      message: 'Ação demonstrativa registrada localmente.',
      versoes: [
        { versao: 1, nome_original: 'documento_exemplo_v1.pdf', tamanho_formatado: '214 KB', enviado_em: 'Hoje (Demonstração)', status: 'ENVIADO', versao_atual: true, download_url: '#' }
      ],
      boleto: {
        valor_formatado: 'R$ 450,00',
        vencimento_formatado: '20/12/2026',
        linha_digitavel: '00000.00000 00000.000000 00000.000000 0 00000000045000',
        pdf_url: '#'
      }
    };

    return makeJsonResponse(payload);
  };

  // Substituto 100% local para uploads assíncronos (simula barra de progresso 0% -> 100% sem rede)
  window.__aremanDemoXhr = function () {
    const fake = {
      status: 200,
      responseText: '',
      upload: {
        addEventListener: function (ev, fn) {
          if (ev === 'progress') fake._onProgress = fn;
        }
      },
      _listeners: {},
      addEventListener: function (ev, fn) {
        fake._listeners[ev] = fake._listeners[ev] || [];
        fake._listeners[ev].push(fn);
      },
      open: function () {},
      setRequestHeader: function () {},
      send: function (body) {
        let fileName = 'documento_exemplo.pdf';
        let fileSize = 214000;
        let tipoDocId = null;
        let procDocId = null;
        if (body && typeof body.get === 'function') {
          const f = body.get('arquivo');
          if (f && f.name) {
            fileName = f.name;
            fileSize = f.size || 214000;
          }
          if (body.get('tipo_documento_id')) tipoDocId = Number(body.get('tipo_documento_id'));
          if (body.get('processo_documento_id')) procDocId = Number(body.get('processo_documento_id'));
        }
        const kb = Math.max(1, Math.round(fileSize / 1024));
        const resp = {
          sucesso: true,
          success: true,
          mensagem: "Documento '" + fileName + "' enviado com sucesso (demonstração).",
          message: "Documento '" + fileName + "' enviado com sucesso (demonstração).",
          documento: {
            id: Math.floor(Math.random() * 9000) + 100,
            uuid: 'demo-doc-' + Date.now(),
            tipo_documento_id: tipoDocId,
            processo_documento_id: procDocId,
            nome_original: fileName,
            tamanho_bytes: fileSize,
            tamanho_kb: kb,
            tamanho_formatado: kb.toLocaleString('pt-BR') + ' KB',
            versao: 1,
            status: 'ENVIADO',
            enviado_em: 'Agora (Demo)',
            download_url: '#',
            remover_url: '#'
          }
        };
        fake.responseText = JSON.stringify(resp);
        setTimeout(function () {
          if (fake._onProgress) fake._onProgress({ lengthComputable: true, loaded: 55, total: 100 });
        }, 120);
        setTimeout(function () {
          if (fake._onProgress) fake._onProgress({ lengthComputable: true, loaded: 100, total: 100 });
          if (typeof fake.onload === 'function') fake.onload();
          (fake._listeners.load || []).forEach(function (fn) { fn(); });
          reportHeight();
        }, 320);
      }
    };
    return fake;
  };

  let lastReportedHeight = 0;
  let reportHeightTimer = null;

  function injectEmbeddedCompactStyle() {
    if (!(window.parent && window.parent !== window)) return;
    document.documentElement.classList.add('areman-embedded');
    if (document.getElementById('areman-embedded-height-fix')) return;
    const st = document.createElement('style');
    st.id = 'areman-embedded-height-fix';
    st.textContent =
      'html.areman-embedded:not(.areman-expanded-mode), html.areman-embedded:not(.areman-expanded-mode) body { min-height: 0 !important; height: auto !important; }' +
      'html.areman-embedded:not(.areman-expanded-mode) .admin-main-wrapper, html.areman-embedded:not(.areman-expanded-mode) [data-shell-wrapper] { min-height: 0 !important; height: auto !important; }' +
      'html.areman-embedded:not(.areman-expanded-mode) main[data-shell-main] { flex: 0 0 auto !important; min-height: 0 !important; }';
    document.head.appendChild(st);
  }

  function measureContentHeight() {
    const tela = document.documentElement.getAttribute('data-areman-tela') || '';
    const isAuth = tela === 'cadastro.html' || tela === 'login.html' || tela === 'esqueci-senha.html' || tela === 'verificar-email.html';
    if (isAuth) {
      const formWrap = document.querySelector('main, form, body > div');
      const authH = formWrap ? Math.ceil(formWrap.getBoundingClientRect().bottom + 24) : 760;
      return Math.max(540, Math.min(authH, 920));
    }

    // Mede a altura real do conteúdo sem considerar overlays fixos do treinamento guiado
    const wrapper = document.querySelector('.admin-main-wrapper, [data-shell-wrapper]');
    if (wrapper) {
      const rect = wrapper.getBoundingClientRect();
      const measured = Math.ceil(rect.height + Math.max(0, rect.top));
      if (measured >= 320) {
        return Math.max(480, Math.min(measured, 1280));
      }
    }

    let maxBottom = 0;
    const children = Array.from(document.body ? document.body.children : []);
    for (let i = 0; i < children.length; i++) {
      const el = children[i];
      if (!el || el.hasAttribute('data-areman-guia-ui')) continue;
      const cls = String(el.className || '');
      if (cls.indexOf('areman-guia-') !== -1) continue;
      const cs = window.getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
      const r = el.getBoundingClientRect();
      if (r.height > 0) {
        const b = r.bottom + (window.scrollY || 0);
        if (b > maxBottom) maxBottom = b;
      }
    }
    const fallback = maxBottom > 240 ? Math.ceil(maxBottom + 12) : Math.max(document.body ? document.body.scrollHeight : 640, 560);
    return Math.max(480, Math.min(fallback, 1280));
  }

  function reportHeight(force) {
    if (!(window.parent && window.parent !== window)) return;
    if (document.documentElement.classList.contains('areman-expanded-mode')) return;
    const h = measureContentHeight();
    if (!force && Math.abs(h - lastReportedHeight) < 8) return;
    lastReportedHeight = h;
    window.parent.postMessage({ type: 'areman-tela-height', height: h }, '*');
  }

  function scheduleReportHeight() {
    if (reportHeightTimer) clearTimeout(reportHeightTimer);
    reportHeightTimer = setTimeout(function () {
      reportHeight(false);
    }, 90);
  }

  window.__aremanReportHeight = reportHeight;

  function handleFormSubmission(form, submitter) {
    const tela = document.documentElement.getAttribute('data-areman-tela') || '';
    const method = String(form.getAttribute('method') || 'GET').toUpperCase();
    const action = form.getAttribute('action') || '';
    const isDraft = !!(
      (submitter && (submitter.value === 'salvar_rascunho' || /rascunho/i.test(submitter.textContent || ''))) ||
      (form.querySelector('input[name="acao"]') && form.querySelector('input[name="acao"]').value === 'salvar_rascunho')
    );

    if (method === 'GET' || form.hasAttribute('data-demo-partial-form')) {
      showInlineNotice('Filtro aplicado no ambiente demonstrativo.', 'success');
      return;
    }

    if (action === '#' && /sair/i.test(form.textContent || '')) {
      navigateTo('login.html', 'Sessão encerrada com sucesso.', 'success');
      return;
    }

    // Tela: Autenticador Público de Documentos (100% local, sem acesso à produção)
    if (tela === 'autenticidade.html') {
      const codigoRaw = (form.querySelector('[name="codigo"]')?.value || '').trim();
      const protoRaw = (form.querySelector('[name="protocolo"]')?.value || '').trim().toUpperCase();
      const codigoClean = codigoRaw.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();

      const oldResult = document.getElementById('areman-auth-result');
      if (oldResult) oldResult.remove();

      const container = document.createElement('div');
      container.id = 'areman-auth-result';
      container.className = 'mt-6';

      if (!codigoClean && !protoRaw) {
        showInlineNotice('Informe a Chave de Autenticação Digital ou o Protocolo para consultar.', 'error');
        return;
      }

      const isDemoInsc = (
        (codigoClean === 'DEMO2026AREM0001SIMULACA0000TEST' && (!protoRaw || protoRaw === 'INS-2026-DEMO01')) ||
        (!codigoClean && protoRaw === 'INS-2026-DEMO01')
      );
      const isDemoRec = (
        (codigoClean === 'REC02026AREM0001SIMULACA0000TEST' && (!protoRaw || protoRaw === 'REC-000001')) ||
        (!codigoClean && protoRaw === 'REC-000001')
      );

      if (isDemoInsc || isDemoRec) {
        const docTipo = isDemoInsc ? 'Comprovante Oficial de Inscrição' : 'Comprovante Oficial de Protocolo de Recurso Administrativo';
        const proto = isDemoInsc ? 'INS-2026-DEMO01' : 'REC-000001';
        const sit = isDemoInsc ? 'Inscrição Confirmada com Isenção Deferida' : 'Em Análise pela Comissão';
        const chave = isDemoInsc ? 'DEMO-2026-AREM-0001-SIMU-LACA-0000-TEST' : 'REC0-2026-AREM-0001-SIMU-LACA-0000-TEST';
        container.innerHTML =
          '<div class="bg-white rounded-2xl border border-emerald-200 shadow-sm overflow-hidden">' +
            '<div class="bg-emerald-600 text-white px-6 py-4 flex items-center gap-3">' +
              '<span class="material-symbols-outlined text-2xl">verified</span>' +
              '<div><p class="text-xs uppercase tracking-wider opacity-90">Autenticidade Confirmada (Demonstração)</p>' +
              '<h3 class="text-base font-bold">DOCUMENTO OFICIAL AUTÊNTICO E VÁLIDO</h3></div>' +
            '</div>' +
            '<div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">' +
              '<div><span class="text-xs text-slate-500 block">Documento Verificado</span><strong>' + docTipo + '</strong></div>' +
              '<div><span class="text-xs text-slate-500 block">Situação Registrada</span><span class="inline-flex px-2.5 py-0.5 rounded-md text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">' + sit + '</span></div>' +
              '<div><span class="text-xs text-slate-500 block">Protocolo Oficial</span><strong>' + proto + '</strong></div>' +
              '<div><span class="text-xs text-slate-500 block">Chave SHA-256 Confirmada</span><code class="text-xs font-mono">' + chave + '</code></div>' +
              '<div><span class="text-xs text-slate-500 block">Nome do Candidato (LGPD)</span><strong>M****** S**** O*******</strong></div>' +
              '<div><span class="text-xs text-slate-500 block">CPF do Titular (LGPD)</span><strong>***.456.789-**</strong></div>' +
              '<div><span class="text-xs text-slate-500 block">Processo Seletivo</span><strong>PSU-RM 2026 — Processo Seletivo Unificado de Residência Médica 2026 (Exemplo)</strong></div>' +
              '<div><span class="text-xs text-slate-500 block">Programa / Especialidade</span><strong>Clínica Médica (Ampla Concorrência)</strong></div>' +
            '</div>' +
          '</div>';
      } else {
        container.innerHTML =
          '<div class="bg-white rounded-2xl border border-rose-200 shadow-sm p-6">' +
            '<p class="text-xs font-bold uppercase tracking-wider text-rose-600">Consulta Não Confirmada</p>' +
            '<h3 class="text-base font-bold text-slate-900 mt-1">Documento Não Localizado ou Chave Inválida</h3>' +
            '<p class="text-sm text-slate-600 mt-2">Nenhum registro oficial foi localizado para a chave de autenticação ou protocolo informado. Certifique-se de que os dados foram digitados exatamente como constam no rodapé do comprovante.</p>' +
            '<p class="text-xs text-slate-500 mt-3">Para testar uma consulta válida nesta demonstração, informe o protocolo <strong>INS-2026-DEMO01</strong> (ou chave <code>DEMO-2026-AREM-0001-SIMU-LACA-0000-TEST</code>) ou <strong>REC-000001</strong>.</p>' +
          '</div>';
      }

      const card = form.closest('div') || form.parentElement;
      if (card && card.parentElement) {
        card.parentElement.insertBefore(container, card.nextSibling);
      } else {
        document.body.appendChild(container);
      }
      container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      reportHeight();
      return;
    }

    // Tela: Criar cadastro
    if (form.id === 'cadastroForm') {
      const cpf = (document.getElementById('cpf')?.value || '').trim();
      const nome = (document.getElementById('nome_completo')?.value || '').trim();
      const email = (document.getElementById('email')?.value || '').trim();
      const tel = (document.getElementById('telefone')?.value || '').replace(/\D/g, '');
      const pass = document.getElementById('password')?.value || '';
      const conf = document.getElementById('password_confirmation')?.value || '';
      const termos = !!document.getElementById('termos')?.checked;

      const erros = [];
      if (!validarCpf(cpf)) erros.push('O CPF informado é inválido.');
      if (nome.split(/\s+/).filter(Boolean).length < 2) erros.push('Por favor, informe seu nome completo (nome e sobrenome).');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) erros.push('Informe um endereço de e-mail válido.');
      if (tel.length < 10 || tel.length > 11) erros.push('Informe um número de telefone com DDD válido (10 ou 11 dígitos).');
      if (pass.length < 8) erros.push('A senha deve conter no mínimo 8 caracteres.');
      else if (pass !== conf) erros.push('A confirmação de senha não confere.');
      if (!termos) erros.push('Você precisa ler e aceitar os Termos de Uso e a Política de Privacidade para prosseguir.');

      if (erros.length > 0) {
        showInlineNotice('<strong>Corrija os erros abaixo para continuar:</strong><ul class="list-disc list-inside mt-1">' + erros.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul>', 'error');
        return;
      }
      navigateTo('meu-cadastro.html', 'Cadastro realizado com sucesso! Bem-vindo(a) à Área do Candidato.', 'success');
      return;
    }

    // Tela: Login
    if (tela === 'login.html') {
      const login = (document.getElementById('login')?.value || '').trim();
      const senha = document.getElementById('password')?.value || '';
      if (!login || !senha) {
        showInlineNotice(!login ? 'Informe seu CPF ou E-mail.' : 'Informe sua senha de acesso.', 'error');
        return;
      }
      navigateTo('painel.html', 'Acesso realizado com sucesso no ambiente demonstrativo.', 'success');
      return;
    }

    // Tela: Recuperar senha
    if (tela === 'esqueci-senha.html') {
      const email = (form.querySelector('input[type="email"]')?.value || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showInlineNotice('Informe um endereço de e-mail válido para receber as instruções de redefinição.', 'error');
        return;
      }
      showInlineNotice('Se o e-mail informado estiver cadastrado, enviaremos um link temporário para redefinição de senha (demonstração).', 'success');
      return;
    }

    // Tela: Verificação de e-mail
    if (tela === 'verificar-email.html') {
      const emailInput = form.querySelector('input[name="email"]');
      if (emailInput) {
        showInlineNotice('E-mail atualizado e novo código de 6 dígitos enviado (demonstração).', 'success');
        return;
      }
      const codeInput = form.querySelector('input[name="codigo"], input[name="code"]');
      if (codeInput) {
        const digits = (codeInput.value || '').replace(/\D/g, '');
        if (digits.length !== 6) {
          showInlineNotice('Informe o código numérico completo de 6 dígitos enviado para seu e-mail.', 'error');
          return;
        }
        navigateTo('painel.html', 'E-mail verificado com sucesso! Bem-vindo(a) ao Painel do Candidato.', 'success');
        return;
      }
      showInlineNotice('Novo código de 6 dígitos reenviado para seu e-mail (demonstração).', 'success');
      return;
    }

    if (isDraft) {
      showInlineNotice('Rascunho salvo com sucesso no ambiente demonstrativo.', 'success');
      return;
    }

    // Fluxo contínuo da jornada de inscrição
    if (tela === 'processos.html') {
      navigateTo('etapa1-conferencia.html', 'Inscrição iniciada com sucesso.', 'success');
      return;
    }
    if (tela === 'meu-cadastro.html') {
      showInlineNotice('Dados cadastrais salvos com sucesso!', 'success');
      return;
    }
    if (tela === 'etapa1-conferencia.html') {
      navigateTo('etapa2-programa.html', 'Dados cadastrais conferidos com sucesso! Escolha o programa, instituição e modalidade de concorrência.', 'success');
      return;
    }
    if (tela === 'etapa2-programa.html') {
      navigateTo('etapa3-cotas.html', 'Programa e hospital(is) selecionados com sucesso! Agora escolha a sua modalidade de concorrência.', 'success');
      return;
    }
    if (tela === 'etapa3-cotas.html') {
      navigateTo('etapa4-documentos.html', 'Modalidade de concorrência confirmada com sucesso! Prossiga com o envio da documentação.', 'success');
      return;
    }
    if (tela === 'etapa4-documentos.html') {
      navigateTo('etapa5-confirmacao.html', 'Documentação enviada e conferida com sucesso! Confira todas as informações antes de finalizar sua inscrição.', 'success');
      return;
    }
    if (tela === 'etapa5-confirmacao.html' || action === '#finalizar') {
      navigateTo('conclusao-pagamento.html', 'Inscrição finalizada com sucesso! Protocolo: INS-2026-DEMO01', 'success');
      return;
    }

    // Tela: Pendências (reenvio inline) e reenvio em Detalhes
    if (tela === 'pendencias.html' || tela === 'pendencias-excepcionais.html' || action === '#documento-reenviar') {
      showInlineNotice('Documento enviado com sucesso no ambiente demonstrativo! A versão anterior foi preservada no histórico e a nova versão seguiu para conferência da comissão.', 'success');
      return;
    }

    // Tela: Declaração complementar de bonificação administrativa
    if (action === '#bonificacao-declaracao') {
      const aceite = form.querySelector('[name="declaracao_aceita"]');
      if (aceite && !aceite.checked) {
        showInlineNotice('Marque a caixa de confirmação da declaração complementar antes de continuar.', 'error');
        return;
      }
      showInlineNotice('Declaração complementar de elegibilidade confirmada com sucesso no ambiente demonstrativo.', 'success');
      return;
    }

    // Tela: Reescolha Excepcional — Confirmar novas escolhas ou solicitar cancelamento
    if (action === '#reescolha-confirmar' || tela === 'reescolha-autorizada.html') {
      if (action === '#reescolha-cancelar') {
        const mot = (form.querySelector('[name="motivo"]')?.value || '').trim();
        if (mot.length < 5) {
          showInlineNotice('Informe o motivo do cancelamento (mínimo de 5 caracteres).', 'error');
          return;
        }
        showInlineNotice('Solicitação de cancelamento registrada no ambiente demonstrativo. No sistema real, o status da inscrição muda imediatamente para Cancelada.', 'success');
        return;
      }
      navigateTo('detalhes-retificada.html', 'Retificação de escolhas confirmada com sucesso! Versão 2 do snapshot registrada (demonstração).', 'success');
      return;
    }

    // Tela: Recursos — Solicitar
    if (tela === 'recursos-solicitar.html') {
      const assunto = (form.querySelector('[name="assunto"]')?.value || '').trim();
      const fund = (form.querySelector('[name="fundamentacao"]')?.value || '').trim();
      const pedido = (form.querySelector('[name="pedido"]')?.value || '').trim();
      const erros = [];
      if (!assunto) erros.push('Informe o assunto do recurso.');
      if (fund.length < 10) erros.push('A fundamentação deve conter pelo menos 10 caracteres.');
      if (pedido.length < 3) erros.push('Informe o pedido objetivo do recurso.');
      if (erros.length > 0) {
        showInlineNotice(erros.join(' '), 'error');
        return;
      }
      navigateTo('recursos-detalhe.html', 'Recurso protocolado com sucesso! Protocolo: REC-000001 (demonstração).', 'success');
      return;
    }

    // Tela: Mensagens — Marcar todas como lidas
    if (tela === 'mensagens.html' || action === '#ler-todas-demo') {
      showInlineNotice('Todas as mensagens foram marcadas como lidas.', 'success');
      return;
    }

    // Tela: Suporte
    if (action === '#suporte-preferencias') {
      showInlineNotice('Preferência de comunicação salva.', 'success');
      return;
    }
    if (action === '#suporte-responder') {
      const msg = (form.querySelector('[name="mensagem"]')?.value || '').trim();
      if (!msg) {
        showInlineNotice('Preencha este campo antes de enviar sua resposta.', 'error');
        return;
      }
      showInlineNotice('Mensagem registrada.', 'success');
      return;
    }
    if (action === '#suporte-reabrir') {
      const mot = (form.querySelector('[name="motivo"]')?.value || '').trim();
      if (!mot) {
        showInlineNotice('Informe o motivo da reabertura.', 'error');
        return;
      }
      showInlineNotice('Chamado atualizado.', 'success');
      return;
    }
    if (tela === 'suporte.html' || tela === 'suporte-novo.html') {
      const titulo = (form.querySelector('[name="titulo"]')?.value || '').trim();
      const msg = (form.querySelector('[name="mensagem"]')?.value || '').trim();
      if (!titulo || !msg) {
        showInlineNotice('Preencha o assunto, a categoria e a descrição da sua dúvida ou solicitação.', 'error');
        return;
      }
      navigateTo('suporte-detalhe.html', 'Chamado aberto. Guarde o protocolo SUP-000001 (demonstração).', 'success');
      return;
    }

    // Tela: Segurança (Candidato e Avaliador de Banca)
    if (tela === 'seguranca.html' || tela === 'banca-perfil-seguranca.html' || action === '#avaliador-senha' || action === '#avaliador-sessoes') {
      const atual = form.querySelector('[name="senha_atual"]');
      const nova = form.querySelector('[name="password"]');
      const conf = form.querySelector('[name="password_confirmation"]');
      if (atual && nova) {
        if (!atual.value) {
          showInlineNotice('Informe a sua senha atual.', 'error');
          return;
        }
        if ((nova.value || '').length < 8) {
          showInlineNotice('A nova senha deve conter no mínimo 8 caracteres.', 'error');
          return;
        }
        if (nova.value === atual.value) {
          showInlineNotice('A nova senha não pode ser igual à senha atual.', 'error');
          return;
        }
        if (conf && nova.value !== conf.value) {
          showInlineNotice('A confirmação da nova senha não confere.', 'error');
          return;
        }
        showInlineNotice('Sua senha de acesso foi atualizada com sucesso! Por segurança, as outras sessões ativas foram desconectadas.', 'success');
        return;
      }
      if (action === '#avaliador-sessoes' || form.querySelector('[name="senha_confirmacao"]')) {
        const sc = form.querySelector('[name="senha_confirmacao"]');
        if (sc && !sc.value) {
          showInlineNotice('Informe sua senha atual para confirmar o encerramento das outras sessões.', 'error');
          return;
        }
        showInlineNotice('Foram encerradas 1 sessão(ões) ativa(s) em outros dispositivos com sucesso (demonstração).', 'success');
        return;
      }
      if (tela === 'banca-perfil-seguranca.html') {
        showInlineNotice('Seus dados de perfil foram atualizados com sucesso (demonstração).', 'success');
        return;
      }
      showInlineNotice('As demais sessões ativas em outros dispositivos foram encerradas com sucesso.', 'success');
      return;
    }

    // Telas do Avaliador de Recursos (2FA, Tramitação, Notas, Parecer, Decisão e Convocação)
    if (action === '#2fa-verificar' || tela === 'recursos-2fa.html') {
      if (action === '#2fa-reenviar') {
        showInlineNotice('Novo código numérico de 6 dígitos reenviado para seu e-mail (demonstração).', 'success');
        return;
      }
      const cod = (form.querySelector('input[name="codigo"], input[name="code"]')?.value || '').replace(/\D/g, '');
      if (cod.length !== 6) {
        showInlineNotice('Informe o código numérico completo de 6 dígitos enviado para o seu e-mail.', 'error');
        return;
      }
      navigateTo('recursos-fila.html', 'Verificação em dois fatores concluída com sucesso (demonstração).', 'success');
      return;
    }
    if (action === '#recurso-status') {
      showInlineNotice('Situação da tramitação atualizada com sucesso no ambiente demonstrativo.', 'success');
      return;
    }
    if (action === '#recurso-nota') {
      const nota = (form.querySelector('[name="nota"]')?.value || '').trim();
      if (nota.length < 3) {
        showInlineNotice('Informe a nota interna (mínimo de 3 caracteres).', 'error');
        return;
      }
      showInlineNotice('Nota interna registrada no histórico restrito da equipe (não visível ao candidato).', 'success');
      return;
    }
    if (action === '#recurso-parecer') {
      const txt = (form.querySelector('[name="texto"]')?.value || '').trim();
      if (txt.length < 10) {
        showInlineNotice('O texto do parecer técnico deve conter pelo menos 10 caracteres.', 'error');
        return;
      }
      const isRasc = (submitter && submitter.value === 'rascunho');
      showInlineNotice(isRasc ? 'Rascunho privado de parecer salvo com sucesso (demonstração).' : 'Parecer técnico formal registrado e versionado com sucesso (demonstração).', 'success');
      return;
    }
    if (action === '#recurso-julgar') {
      const fund = (form.querySelector('[name="fundamentacao_decisao"]')?.value || '').trim();
      const confBox = form.querySelector('[name="confirmacao"]');
      const motRev = form.querySelector('[name="motivo_revisao"]');
      if (fund.length < 20) {
        showInlineNotice('A fundamentação da decisão formal deve conter pelo menos 20 caracteres.', 'error');
        return;
      }
      if (motRev && (motRev.value || '').trim().length < 10) {
        showInlineNotice('Informe o motivo da alteração ou reversão da decisão (mínimo de 10 caracteres).', 'error');
        return;
      }
      if (confBox && !confBox.checked) {
        showInlineNotice('Marque a caixa de confirmação antes de registrar a decisão formal.', 'error');
        return;
      }
      showInlineNotice('Decisão formal registrada (status Julgado). A decisão permanece restrita até publicação oficial pela gestão.', 'success');
      return;
    }
    if (action === '#recurso-convocar' || action === '#recurso-convocacao-reagendar' || action === '#recurso-convocacao-cancelar' || action === '#recurso-convocacao-comparecimento') {
      const labels = {
        '#recurso-convocar': 'Convocação presencial registrada. O status passa para Aguardando comparecimento e o candidato é notificado (demonstração).',
        '#recurso-convocacao-reagendar': 'Convocação reagendada e novo aviso registrado para o candidato (demonstração).',
        '#recurso-convocacao-cancelar': 'Convocação cancelada e situação do recurso restaurada (demonstração).',
        '#recurso-convocacao-comparecimento': 'Comparecimento registrado com sucesso. O recurso retorna para Em análise (demonstração).'
      };
      showInlineNotice(labels[action], 'success');
      return;
    }
    if (action === 'demo://curricular/reutilizar') {
      showInlineNotice('Aproveitamento confirmado no ambiente demonstrativo! O documento do seu cadastro foi vinculado ao critério curricular (nenhum arquivo real é transmitido).', 'success');
      return;
    }

    if (action === 'banca-avaliacoes.html') {
      navigateTo('banca-avaliacoes.html', 'Reserva exclusiva liberada ao retornar para a fila (demonstração).', 'success');
      return;
    }

    // Tela: Ficha do Candidato — Correção administrativa de CPF / E-mail
    if (action.indexOf('/corrigir-identificacao') !== -1) {
      const emailInput = form.querySelector('[name="email"]');
      const justInput = form.querySelector('[name="justificativa"]');
      const novoEmail = (emailInput && emailInput.value || '').trim();
      const just = (justInput && justInput.value || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(novoEmail)) {
        showInlineNotice('Informe um endereço de e-mail oficial válido.', 'error');
        return;
      }
      if (just.length < 5) {
        showInlineNotice('Informe a justificativa administrativa obrigatória (mínimo de 5 caracteres).', 'error');
        return;
      }
      const emailDisplay = document.querySelector('[data-guia-alvo="valor-email-cadastrado"]');
      if (emailDisplay) emailDisplay.textContent = novoEmail;
      const closeBtn = form.closest('[x-show="modalCorrigirCpf"]')?.querySelector('button[type="button"]');
      if (closeBtn) closeBtn.click();
      showInlineNotice('E-mail oficial atualizado para ' + novoEmail + ' com registro auditado (demonstração).', 'success');
      return;
    }

    showInlineNotice('Operação executada no ambiente demonstrativo.', 'success');
  }

  function interceptForms() {
    if (window.__aremanFormsIntercepted) return;
    window.__aremanFormsIntercepted = true;

    if (typeof HTMLFormElement !== 'undefined' && HTMLFormElement.prototype) {
      HTMLFormElement.prototype.submit = function () {
        handleFormSubmission(this, null);
      };
    }

    document.querySelectorAll('form').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        if (e.defaultPrevented) return;
        e.preventDefault();
        handleFormSubmission(form, e.submitter || null);
      });
    });
  }

  function resolveDemoRoute(href) {
    if (!href || href.indexOf('#demo/') !== 0) return null;
    const telaAtual = (document.documentElement && document.documentElement.getAttribute('data-areman-tela')) || '';
    const raw = href.slice(6); // remove '#demo/'
    const qIdx = raw.indexOf('?');
    const pathPart = (qIdx !== -1 ? raw.slice(0, qIdx) : raw).replace(/\/+$/, '');
    const queryPart = qIdx !== -1 ? raw.slice(qIdx + 1) : '';
    const isAdminTela = telaAtual.indexOf('admin-') === 0;
    const isPortalTela = telaAtual.indexOf('portal-') === 0;

    // Rotas do Painel Administrativo (37 telas reais interligadas)
    if (isAdminTela || pathPart === 'admin' || pathPart.indexOf('admin/') === 0) {
      const p = pathPart.replace(/^admin\/?/, '');
      const prefix = isAdminTela ? '' : '../administrador/';
      if (p === '' || p === 'dashboard') return prefix + 'admin-painel.html';
      if (p === 'processos/novo') return prefix + 'admin-processo-wizard.html';
      if (/^processos\/\d+\/editar$/.test(p)) return prefix + 'admin-processo-wizard.html';
      if (/^processos\/\d+/.test(p)) return prefix + 'admin-processo-detalhe.html';
      if (p === 'processos') return prefix + 'admin-processos.html';
      if (p.indexOf('editais') === 0) return prefix + 'admin-editais.html';
      if (p.indexOf('programas') === 0) return prefix + 'admin-programas.html';
      if (p.indexOf('instituicoes') === 0) return prefix + 'admin-instituicoes.html';
      if (p.indexOf('ofertas-vagas') === 0 || p.indexOf('ofertas') === 0) return prefix + 'admin-ofertas.html';
      if (p.indexOf('cotas') === 0) return prefix + 'admin-cotas.html';
      if (p.indexOf('bonificacoes') === 0) return prefix + 'admin-bonificacoes.html';
      if (/^inscricoes\/\d+/.test(p)) return prefix + 'admin-inscricao-detalhe.html';
      if (p === 'inscricoes') return prefix + 'admin-inscricoes.html';
      if (/^candidatos\/\d+/.test(p)) return prefix + 'admin-candidato-detalhe.html';
      if (p === 'candidatos') return prefix + 'admin-candidatos.html';
      if (p.indexOf('ensalamento') === 0) return prefix + 'admin-ensalamento-demo.html#listagem';
      if (p.indexOf('locais-prova') === 0) return prefix + 'admin-ensalamento-demo.html#locais';
      if (p.indexOf('prova-teorica') === 0) return prefix + 'admin-prova-teorica.html';
      if (p === 'avaliacoes/novo') return prefix + 'admin-avaliacao-criar.html';
      if (p.indexOf('avaliacoes') === 0) return prefix + 'admin-avaliacoes.html';
      if (p.indexOf('recursos/categorias') === 0) return prefix + 'admin-recursos-categorias.html';
      if (/^recursos\/recebidos\/[0-9a-f-]+/i.test(p)) return prefix + 'admin-recursos-detalhe.html';
      if (p.indexOf('recursos') === 0) return prefix + 'admin-recursos.html';
      if (p === 'apuracoes/nova' || /^apuracoes\/\d+\/editar$/.test(p)) return prefix + 'admin-apuracao-nova.html';
      if (p === 'apuracoes') {
        if (queryPart.indexOf('aba=notas') !== -1) return prefix + 'admin-apuracoes-notas.html';
        if (queryPart.indexOf('aba=classificacao') !== -1) return prefix + 'admin-apuracoes-classificacao.html';
        if (queryPart.indexOf('aba=historico') !== -1) return prefix + 'admin-apuracoes-historico.html';
        return prefix + 'admin-apuracoes.html';
      }
      if (p.indexOf('pagamentos') === 0) return prefix + 'admin-pagamentos.html';
      if (p.indexOf('relatorios/inteligencia-gerencial') === 0) return prefix + 'admin-relatorios.html';
      if (p.indexOf('relatorios') === 0) return prefix + 'admin-central-relatorios.html';
      if (p.indexOf('resultados-classificacao') === 0) return prefix + 'admin-resultados-item.html';
      if (p.indexOf('gestao-portal') === 0) return prefix + 'admin-portal.html';
      if (p.indexOf('publicacoes-oficiais') === 0) return prefix + 'admin-publicacoes.html';
      if (p.indexOf('emails-campanhas') === 0) return prefix + 'admin-emails.html';
      if (/^suporte\/\d+/.test(p)) return prefix + 'admin-suporte-detalhe.html';
      if (p.indexOf('suporte') === 0) return prefix + 'admin-suporte.html';
      if (p.indexOf('auditoria') === 0) return prefix + 'admin-auditoria.html';
      if (p.indexOf('configuracoes/tipos-documentos') === 0) return prefix + 'admin-tipos-documentos.html';
      if (p.indexOf('configuracoes') === 0) return prefix + 'admin-configuracoes.html';
    }

    // Rotas do Portal Público (10 telas reais + autenticidade interligadas)
    if (isPortalTela || !isAdminTela) {
      const pPrefix = isPortalTela ? '' : '../portal/';
      if (pathPart === '') return pPrefix + 'portal-inicio.html';
      if (/^processos\/\d+/.test(pathPart)) return pPrefix + 'portal-processo-detalhe.html';
      if (pathPart === 'processos') return pPrefix + 'portal-processos.html';
      if (/^publicacoes\/[0-9a-f-]+/i.test(pathPart)) return pPrefix + 'portal-publicacao-detalhe.html';
      if (pathPart === 'publicacoes') {
        if (queryPart.indexOf('tipo=RESULTADO') !== -1) return pPrefix + 'portal-resultados.html';
        return pPrefix + 'portal-publicacoes.html';
      }
      if (/^comunicados\/.+/.test(pathPart)) return pPrefix + 'portal-comunicado-detalhe.html';
      if (pathPart === 'comunicados') return pPrefix + 'portal-comunicados.html';
      if (pathPart === 'ajuda') return pPrefix + 'portal-ajuda.html';
      if (pathPart === 'autenticidade') return isPortalTela ? '../candidato/autenticidade.html' : 'autenticidade.html';
      if (pathPart.indexOf('paginas/') === 0) return pPrefix + 'portal-pagina-institucional.html';
      if (pathPart === 'login') return '../candidato/login.html';
      if (pathPart === 'cadastro' || pathPart === 'register') return '../candidato/cadastro.html';
      if (pathPart === 'esqueci-senha') return '../candidato/esqueci-senha.html';
    }

    return null;
  }

  window.__aremanResolveDemoRoute = resolveDemoRoute;

  function interceptLinks() {
    const DEMO_NOTICES = {
      '#comprovante-demo': 'No sistema real, este botão abre o Comprovante Oficial de Inscrição em PDF com protocolo e chave de autenticação.',
      '#pagbank-demo': 'No sistema real, este botão redireciona para o ambiente seguro do PagBank para pagamento via PIX ou Cartão de Crédito (nenhuma cobrança real é feita nesta demonstração).',
      '#cartao-resposta-demo': 'No sistema real, este botão abre ou baixa o Cartão-Resposta digitalizado da sua prova teórica.',
      '#comprovante-recurso-demo': 'No sistema real, este botão gera o Comprovante de Protocolo do Recurso em PDF com número REC e chave SHA-256.',
      '#comprovante-pagamento-demo': 'No sistema real, este botão baixa o Comprovante Oficial de Pagamento da Taxa em PDF.',
      '#documento-demo': 'No sistema real, este link abre o documento anexado em visualização segura.',
      '#comunicado-demo': 'No sistema real, este botão abre a página completa do comunicado oficial com eventuais anexos públicos.',
      '#notificacao-demo': 'No sistema real, esta opção abre a notificação em página dedicada e registra automaticamente a leitura.',
      '#ajuda-publica-demo': 'No sistema real, este link abre a Central de Ajuda pública (/ajuda) com perguntas frequentes.',
      '#pagina-institucional-demo': 'No sistema real, este link abre a página institucional correspondente (Termos de Uso ou Política de Privacidade).',
      '#portal-publico-demo': 'No sistema real, este link abre o Portal Público do processo seletivo em nova aba.'
    };

    document.addEventListener('click', function (e) {
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      const href = a.getAttribute('href') || '#';
      if (DEMO_NOTICES[href]) {
        e.preventDefault();
        showInlineNotice(DEMO_NOTICES[href], 'success');
        return;
      }
      if (href === '#') {
        e.preventDefault();
        return;
      }
      if (href.indexOf('#demo/') === 0) {
        if (a.hasAttribute('data-no-shell-nav')) return;
        const destino = resolveDemoRoute(href);
        e.preventDefault();
        if (destino) {
          window.location.href = destino;
        } else {
          showInlineNotice('Navegação demonstrativa local registrada (nenhuma chamada ao servidor real).', 'success');
        }
      }
    }, true);
  }

  function unlockRealSidebar() {
    document.documentElement.classList.remove('preload', 'sidebar-booting', 'sidebar-boot-pending', 'cermam-sidebar-booting');
    if (document.body) {
      document.body.classList.remove('preload', 'sidebar-booting', 'sidebar-boot-pending');
    }
    document.querySelectorAll('.sidebar-boot-skeleton, [data-sidebar-boot-skeleton]').forEach(function (el) {
      el.style.display = 'none';
    });
  }

  window.addEventListener('message', function (event) {
    if (event.data && event.data.type === 'areman-tela-reset') {
      try { sessionStorage.removeItem(FLASH_KEY); } catch (_e) {}
      try {
        sessionStorage.removeItem('areman_guia_replay_target');
        const sp = new URLSearchParams(window.location.search || '');
        const g = (sp.get('guia') || '').trim();
        const inst = (sp.get('inst') || '').trim();
        if (g) {
          sessionStorage.removeItem('areman_guia_replay_target::' + window.location.pathname + '::' + g);
          sessionStorage.removeItem('areman_guia_replay_target::' + window.location.pathname + '::' + g + '::' + inst);
        }
      } catch (_e) {}
      window.location.reload();
    } else if (event.data && event.data.type === 'areman-tela-expanded') {
      document.documentElement.classList.toggle('areman-expanded-mode', !!event.data.expanded);
      if (!event.data.expanded) {
        setTimeout(function () { reportHeight(true); }, 120);
      }
    }
  });

  // Fallback local para Inteligência Gerencial (admin-relatorios.html) no modo demonstrativo
  if (typeof window.cermamAnalyticsBi !== 'function') {
    window.cermamAnalyticsBi = function (bootstrapId) {
      let boot = {};
      try {
        const el = document.getElementById(bootstrapId || 'analytics-bi-bootstrap');
        if (el && el.textContent) boot = JSON.parse(el.textContent);
      } catch (_e) {}
      return {
        abaAtiva: boot.abaInicial || 'overview',
        abasPermitidas: boot.abasPermitidas || ['overview'],
        carregando: false,
        atualizando: false,
        erro: null,
        erroMensagem: '',
        estado: 'pronto',
        avisoReconciliacao: null,
        toastTipo: 'info',
        toastMensagem: '',
        filtros: boot.filtros || { processo_id: '', periodo: '30d', edital_id: '', programa_id: '', instituicao_id: '', cota_id: '' },
        processoId: (boot.filtros && boot.filtros.processo_id) || '',
        dados: boot.dadosIniciais || {},
        dadosAtuais: boot.dadosIniciais || {},
        meta: boot.meta || { atualizado_em: 'Agora (Demo)', origem: 'snapshot' },
        metaAtual: boot.meta || { atualizado_em: 'Agora (Demo)', origem: 'snapshot' },
        infraStatus: { snapshots_validos: 10, snapshots_desatualizados: 0, ultima_bem_sucedida: 'Hoje 09:00', versao_calculo: 'v1.0' },
        permissoes: boot.permissoes || { financial: true, candidates: true, academic: true, operational: true, compare: true, export: true, refresh: true, configure: true },
        configuracoes: Object.assign({ min_group_size: 5, cooldown_segundos: 60, sla_analise_horas: 48 }, boot.configuracoes || {}),
        programasLista: [],
        instituicoesLista: [],
        cotasLista: [],
        historicoSeries: [],
        respostasRapidas: {
          demanda: { titulo: 'Clínica Médica', sub: '14,2 candidatos/vaga' },
          procura: { titulo: 'Clínica Médica', sub: '312 inscrições ativas' },
          concorrencia: { titulo: '14,2 c/v', sub: 'Maior relação do certame' },
          arrecadacao: { titulo: 'R$ 128.400,00', sub: 'Taxa de conversão 89%' },
          perda: { titulo: '8,4%', sub: 'Inscrições não finalizadas' },
          risco: { titulo: 'Baixo', sub: 'Sem pendências críticas' }
        },
        resumoFiltrosExportacao: 'Todos os processos · Últimos 30 dias',
        nomeAbaAtiva: 'Visão Geral',
        expMenuOpen: false,
        expScope: 'aba',
        todosProcura: [],
        instituicaoDetalhe: null,
        modalInstituicaoAberto: false,
        modalInstituicaoCarregando: false,
        modalConfigAberto: false,
        modalAjudaAberto: false,
        salvandoConfig: false,
        openChartMenu: null,
        openTables: {},
        sortProc: { col: 'inscricoes', dir: 'desc' },
        podeExportar: true,
        podeAtualizar: true,
        podeConfigurar: true,
        init: function () {},
        exibirSecao: function () { return true; },
        formatNumber: function (v) { return Number(v || 0).toLocaleString('pt-BR'); },
        formatCurrency: function (v) { return Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); },
        trocarAba: function (aba) { this.abaAtiva = aba; },
        selecionarAba: function (aba) { this.abaAtiva = aba; },
        aplicarFiltros: function () {},
        limparFiltros: function () {},
        atualizarIndicadores: function () {},
        exportar: function () {},
        salvarConfiguracoes: function () { this.salvandoConfig = false; this.modalConfigAberto = false; },
        abrirAjuda: function () { this.modalAjudaAberto = true; },
        fecharAjuda: function () { this.modalAjudaAberto = false; }
      };
    };
  }

  document.addEventListener('alpine:initialized', function () {
    unlockRealSidebar();
    interceptForms();
    reportHeight();
  });

  function loadGuidedTrainingAssets() {
    try {
      const sp = new URLSearchParams(window.location.search || '');
      if (!sp.get('guia')) return;
      if (window.__aremanGuiaAssetsLoaded) return;
      window.__aremanGuiaAssetsLoaded = true;

      let basePath = '../../assets/telas/';
      const scripts = document.querySelectorAll('script[src]');
      for (let i = 0; i < scripts.length; i++) {
        const src = scripts[i].getAttribute('src') || '';
        const idx = src.indexOf('adaptador-tela.js');
        if (idx !== -1) {
          basePath = src.slice(0, idx);
          break;
        }
      }

      if (!document.querySelector('link[data-areman-guia-css]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = basePath + 'treinamento-guiado.css';
        link.setAttribute('data-areman-guia-css', '1');
        document.head.appendChild(link);
      }

      const guiaParam = (sp.get('guia') || '').trim();
      const roteirosFile = guiaParam.indexOf('ens-') === 0
        ? 'roteiros-ensalamento.js'
        : (guiaParam.indexOf('cand-') === 0
          ? 'roteiros-candidato.js'
          : (guiaParam.indexOf('aval-') === 0
            ? 'roteiros-avaliador.js'
            : (guiaParam.indexOf('portal-') === 0 ? 'roteiros-portal.js' : 'roteiros-guiados.js')));

      const s1 = document.createElement('script');
      s1.src = basePath + roteirosFile;
      s1.onload = function () {
        const s2 = document.createElement('script');
        s2.src = basePath + 'treinamento-guiado.js';
        document.body.appendChild(s2);
      };
      document.body.appendChild(s1);
    } catch (_e) {}
  }

  function initPesquisaGlobalDemo() {
    const inputs = Array.from(document.querySelectorAll('header input[placeholder*="Buscar"]'));
    if (inputs.length === 0) return;

    const telaName = (document.documentElement.getAttribute('data-areman-tela') || window.location.pathname || '').toLowerCase();
    const contexto = telaName.indexOf('recursos-') !== -1
      ? 'avaliador_recursos'
      : (telaName.indexOf('banca-') !== -1 || telaName.indexOf('avaliador-') !== -1
        ? 'avaliador_banca'
        : (telaName.indexOf('admin-') !== -1 ? 'admin' : 'candidato'));

    const CATALOGOS = {
      admin: {
        placeholder: 'Buscar no painel...',
        dica: 'Digite para filtrar módulos, configurações ou protocolos e registros fictícios.',
        categorias: [
          { chave: 'candidatos', rotulo: 'Candidatos', icone: 'groups' },
          { chave: 'inscricoes', rotulo: 'Inscrições', icone: 'how_to_reg' },
          { chave: 'processos', rotulo: 'Processos', icone: 'event_note' },
          { chave: 'editais', rotulo: 'Editais', icone: 'article' },
          { chave: 'programas', rotulo: 'Programas', icone: 'school' },
          { chave: 'instituicoes', rotulo: 'Instituições', icone: 'local_hospital' },
          { chave: 'locais_prova', rotulo: 'Locais de Prova', icone: 'location_city' },
          { chave: 'pagamentos', rotulo: 'Pagamentos', icone: 'payments' },
          { chave: 'recursos', rotulo: 'Recursos', icone: 'gavel' },
          { chave: 'chamados', rotulo: 'Chamados', icone: 'support_agent' },
        ],
        locais: [
          { id: 'adm-dash', titulo: 'Painel Geral', descricao: 'Indicadores consolidados e acompanhamento dos certames.', categoria: 'Funcionalidades', hierarquia: 'Visão Geral > Painel Geral', icone: 'space_dashboard', kw: ['dashboard', 'inicio', 'resumo', 'kpis'] },
          { id: 'adm-proc', titulo: 'Gestão de Processos', descricao: 'Configurar processos seletivos, cronogramas e editais.', categoria: 'Processos Seletivos', hierarquia: 'Processos Seletivos > Gestão de Processos', icone: 'event_note', kw: ['processo', 'certame', 'cronograma', 'edital'] },
          { id: 'adm-insc', titulo: 'Inscrições, Triagem e Homologação', descricao: 'Triagem documental, isenções, bonificações e homologações.', categoria: 'Processos Seletivos', hierarquia: 'Processos Seletivos > Inscrições', icone: 'how_to_reg', kw: ['inscricao', 'inscricoes', 'inscrito', 'inscritos', 'inscritos no processo', 'triagem', 'homologacao', 'isencao', 'documentos'] },
          { id: 'adm-cand', titulo: 'Gestão de Candidatos', descricao: 'Consultar cadastros, documentos, histórico e modo assistência.', categoria: 'Gestão de Candidatos', hierarquia: 'Gestão de Candidatos > Candidatos', icone: 'groups', kw: ['candidato', 'candidatos', 'cadastro', 'cadastros', 'cpf', 'assistencia'] },
          { id: 'adm-ens', titulo: 'Gestão de Ensalamento e Salas', descricao: 'Distribuição em locais de prova, atendimento especial e cartões.', categoria: 'Etapas de Seleção', hierarquia: 'Etapas de Seleção > Gestão de Ensalamento', icone: 'meeting_room', kw: ['ensalamento', 'sala', 'salas', 'local de prova', 'cartao'] },
          { id: 'adm-apur', titulo: 'Apuração de Resultados e Classificação', descricao: 'Consolidação de notas, bonificações, desempates e fechamento.', categoria: 'Etapas de Seleção', hierarquia: 'Etapas de Seleção > Apuração de Resultados', icone: 'calculate', kw: ['apuracao', 'resultado', 'resultados', 'classificacao', 'notas', 'ranking'] },
          { id: 'adm-pag', titulo: 'Pagamentos e Conciliação Financeira', descricao: 'Transações PagBank (PIX, Boleto, Cartão) e conciliação.', categoria: 'Gestão Financeira', hierarquia: 'Gestão Financeira > Pagamentos', icone: 'payments', kw: ['pagamento', 'boleto', 'pix', 'cartao', 'pagbank', 'conciliacao'] },
          { id: 'adm-cf', titulo: 'Cloudflare CDN e Purga de Cache', descricao: 'Configuração da zona Cloudflare, políticas e teste de purga.', categoria: 'Configurações', hierarquia: 'Administração > Configurações > Integrações > Cloudflare', icone: 'cloud_sync', kw: ['cloudflare', 'cdn', 'purga', 'cache portal'] },
          { id: 'adm-bkp', titulo: 'Armazenamento e Backup Externo (R2 / B2)', descricao: 'Uso de disco cPanel e backup externo Cloudflare R2 / Backblaze B2.', categoria: 'Configurações', hierarquia: 'Administração > Configurações > Armazenamento e Arquivos', icone: 'cloud_upload', kw: ['backup', 'backup externo', 'armazenamento', 'r2', 'b2'] },
          { id: 'adm-cache', titulo: 'Saúde do Sistema, Cache e Desempenho', descricao: 'Monitor de recursos, pré-cache e latência do banco.', categoria: 'Configurações', hierarquia: 'Administração > Configurações > Saúde do Sistema', icone: 'monitor_heart', kw: ['cache', 'precache', 'saude', 'desempenho', 'monitor'] },
          { id: 'adm-rbac', titulo: 'Usuários Internos e Permissões (RBAC)', descricao: 'Gerenciar perfis, permissões granulares e sessões ativas.', categoria: 'Configurações', hierarquia: 'Administração > Configurações > Usuários e Permissões', icone: 'admin_panel_settings', kw: ['usuario', 'usuarios', 'permissao', 'permissoes', 'rbac', 'senha'] },
        ],
        registros: [
          { id: 'reg-cand-1', categoria: 'candidatos', titulo: 'Mariana Costa (Exemplo)', descricao: 'CPF ***.456.789-** · ma***@areman.exemplo.br', icone: 'person', contexto: 'ATIVO', busca: 'mariana costa 12345678909 123.456.789-09 mariana@areman.exemplo.br' },
          { id: 'reg-ins-1', categoria: 'inscricoes', titulo: 'INS-2026-DEMO01 · Mariana Costa (Exemplo)', descricao: 'Residência Médica 2026 · CPF ***.456.789-**', icone: 'how_to_reg', contexto: 'FINALIZADA', busca: 'ins-2026-demo01 residencia medica mariana' },
          { id: 'reg-proc-1', categoria: 'processos', titulo: 'Processo Seletivo Residência Médica 2026', descricao: 'PROC-2026-DEMO · Ano 2026', icone: 'event_note', contexto: 'INSCRICOES_ABERTAS', busca: 'processo seletivo residencia medica 2026 proc-2026-demo' },
          { id: 'reg-prog-1', categoria: 'programas', titulo: 'Clínica Médica — Programa Exemplo', descricao: 'Código CM-2026 · Especialidade Demonstrativa', icone: 'school', contexto: 'ATIVO', busca: 'clinica medica programa cm-2026 residencia' },
          { id: 'reg-inst-1', categoria: 'instituicoes', titulo: 'Hospital Escola Exemplo (HE-AM)', descricao: 'HE-AM · Manaus/AM', icone: 'local_hospital', contexto: 'ATIVO', busca: 'hospital escola exemplo he-am instituicao manaus' },
          { id: 'reg-loc-1', categoria: 'locais_prova', titulo: 'Campus Central Manaus (Demonstrativo)', descricao: 'Campus Central · Manaus/AM', icone: 'location_city', contexto: 'ATIVO', busca: 'campus central manaus local sala' },
          { id: 'reg-rec-1', categoria: 'recursos', titulo: 'REC-000001 · Revisão da questão 14 (Prova Teórica)', descricao: 'Prova Teórica · Residência Médica 2026', icone: 'gavel', contexto: 'Em análise', busca: 'rec-000001 questao 14 prova teorica recurso' },
          { id: 'reg-sup-1', categoria: 'chamados', titulo: 'SUP-000001 · Dúvida sobre comprovante de pagamento', descricao: 'Mariana Costa · Pagamento', icone: 'support_agent', contexto: 'Aberto', busca: 'sup-000001 comprovante pagamento chamado' },
        ],
      },
      candidato: {
        placeholder: 'Buscar no portal do candidato...',
        dica: 'Encontre menus, suas inscrições, pagamentos, recursos ou processos disponíveis.',
        categorias: [
          { chave: 'inscricoes', rotulo: 'Minhas Inscrições', icone: 'how_to_reg' },
          { chave: 'pagamentos', rotulo: 'Meus Pagamentos', icone: 'payments' },
          { chave: 'recursos', rotulo: 'Meus Recursos', icone: 'gavel' },
          { chave: 'chamados', rotulo: 'Meus Chamados', icone: 'support_agent' },
          { chave: 'processos', rotulo: 'Processos Disponíveis', icone: 'explore' },
        ],
        locais: [
          { id: 'cand-dash', titulo: 'Painel do Candidato', descricao: 'Resumo das suas inscrições, prazos e pendências.', categoria: 'Visão Geral', hierarquia: 'Visão Geral > Painel', icone: 'space_dashboard', kw: ['painel', 'inicio', 'resumo'] },
          { id: 'cand-insc', titulo: 'Minhas Inscrições e Cartão de Confirmação', descricao: 'Comprovante PDF, cartão de confirmação e local de prova.', categoria: 'Visão Geral', hierarquia: 'Visão Geral > Minhas Inscrições', icone: 'how_to_reg', kw: ['inscricao', 'comprovante', 'cartao', 'local de prova', 'sala'] },
          { id: 'cand-cad', titulo: 'Meu Cadastro — Dados Pessoais, Endereço e Formação', descricao: 'Atualizar informações pessoais, CEP e registro CRM.', categoria: 'Meus Dados', hierarquia: 'Meus Dados > Meu Cadastro', icone: 'badge', kw: ['cadastro', 'dados pessoais', 'endereco', 'formacao', 'crm'] },
          { id: 'cand-doc', titulo: 'Meus Documentos', descricao: 'Enviar, substituir e acompanhar o status dos seus documentos.', categoria: 'Meus Dados', hierarquia: 'Meus Dados > Meus Documentos', icone: 'folder_shared', kw: ['documentos', 'anexos', 'upload', 'pdf', 'diploma'] },
          { id: 'cand-pag', titulo: 'Meus Pagamentos e Taxas', descricao: 'Pagar via PIX, Boleto ou Cartão e emitir comprovante.', categoria: 'Acompanhamento', hierarquia: 'Acompanhamento > Pagamentos', icone: 'payments', kw: ['pagamentos', 'boleto', 'pix', 'taxa', 'isencao'] },
          { id: 'cand-rec', titulo: 'Meus Recursos', descricao: 'Protocolar recursos nos períodos abertos e ver decisões publicadas.', categoria: 'Acompanhamento', hierarquia: 'Acompanhamento > Recursos', icone: 'gavel', kw: ['recursos', 'protocolo rec', 'parecer'] },
          { id: 'cand-seg', titulo: 'Segurança da Conta e Senha', descricao: 'Alterar senha e encerrar sessões em outros dispositivos.', categoria: 'Minha Conta', hierarquia: 'Minha Conta > Segurança', icone: 'security', kw: ['senha', 'seguranca', 'sessoes'] },
          { id: 'cand-sup', titulo: 'Meus Chamados e Suporte', descricao: 'Abrir novo chamado ou acompanhar atendimentos.', categoria: 'Minha Conta', hierarquia: 'Minha Conta > Suporte', icone: 'support_agent', kw: ['suporte', 'chamado', 'ajuda', 'manual'] },
        ],
        registros: [
          { id: 'creg-ins-1', categoria: 'inscricoes', titulo: 'INS-2026-DEMO01 · Residência Médica 2026', descricao: 'Programa: Clínica Médica (Própria inscrição)', icone: 'how_to_reg', contexto: 'FINALIZADA', busca: 'ins-2026-demo01 residencia medica clinica' },
          { id: 'creg-pag-1', categoria: 'pagamentos', titulo: 'Taxa · INS-2026-DEMO01', descricao: 'Residência Médica 2026 · R$ 350,00', icone: 'payments', contexto: 'PENDENTE', busca: 'ins-2026-demo01 taxa boleto pix pagamento' },
          { id: 'creg-rec-1', categoria: 'recursos', titulo: 'REC-000001 · Revisão da questão 14', descricao: 'Prova Teórica · Residência Médica 2026', icone: 'gavel', contexto: 'Em análise', busca: 'rec-000001 questao 14 recurso' },
          { id: 'creg-sup-1', categoria: 'chamados', titulo: 'SUP-000001 · Dúvida sobre envio de diploma', descricao: 'Categoria: Documentos', icone: 'support_agent', contexto: 'Aberto', busca: 'sup-000001 diploma chamado suporte' },
          { id: 'creg-proc-1', categoria: 'processos', titulo: 'Residência Médica 2026 — Edital 01/2026', descricao: 'Inscrições abertas no Portal do Candidato', icone: 'explore', contexto: 'INSCRICOES_ABERTAS', busca: 'residencia medica 2026 edital processo' },
        ],
      },
      avaliador_banca: {
        placeholder: 'Buscar avaliações ou funções...',
        dica: 'Localize funcionalidades ou protocolos atribuídos à sua fila da banca.',
        categorias: [
          { chave: 'atribuicoes', rotulo: 'Minhas Atribuições', icone: 'assignment' },
        ],
        locais: [
          { id: 'av-dash', titulo: 'Painel do Avaliador', descricao: 'Indicadores da banca, prazos críticos e fila recente.', categoria: 'Visão Geral', hierarquia: 'Visão Geral > Painel Geral', icone: 'space_dashboard', kw: ['painel', 'inicio', 'banca', 'prazos'] },
          { id: 'av-pend', titulo: 'Avaliações Pendentes', descricao: 'Filtrar atribuições que aguardam início de análise.', categoria: 'Banca Examinadora', hierarquia: 'Banca Examinadora > Minhas Avaliações > Pendentes', icone: 'pending_actions', kw: ['pendentes', 'atribuicoes', 'fila', 'avaliar'] },
          { id: 'av-and', titulo: 'Avaliações em Andamento', descricao: 'Atribuições iniciadas com rascunho salvo.', categoria: 'Banca Examinadora', hierarquia: 'Banca Examinadora > Minhas Avaliações > Em Análise', icone: 'rate_review', kw: ['andamento', 'analise', 'rascunho', 'lock'] },
          { id: 'av-conc', titulo: 'Avaliações Concluídas', descricao: 'Fichas já finalizadas e submetidas à banca.', categoria: 'Banca Examinadora', hierarquia: 'Banca Examinadora > Minhas Avaliações > Concluídas', icone: 'task_alt', kw: ['concluidas', 'finalizadas', 'historico'] },
          { id: 'av-par', titulo: 'Notas e Pareceres (Meu Histórico)', descricao: 'Extrato exclusivo das suas avaliações submetidas.', categoria: 'Banca Examinadora', hierarquia: 'Banca Examinadora > Notas e Pareceres', icone: 'grading', kw: ['notas', 'pareceres', 'extrato', 'historico'] },
          { id: 'av-seg', titulo: 'Perfil e Segurança da Conta', descricao: 'Atualizar perfil, senha e sessões conectadas.', categoria: 'Minha Conta', hierarquia: 'Minha Conta > Segurança', icone: 'security', kw: ['perfil', 'senha', 'seguranca', 'manual'] },
        ],
        registros: [
          { id: 'breg-1', categoria: 'atribuicoes', titulo: 'INS-2026-DEMO01 · CURRICULAR', descricao: 'Residência Médica 2026 · Clínica Médica · Prazo: 15/11/2026', icone: 'assignment', contexto: 'PENDENTE', busca: 'ins-2026-demo01 curricular clinica medica residencia' },
          { id: 'breg-2', categoria: 'atribuicoes', titulo: 'INS-2026-DEMO02 · CURRICULAR', descricao: 'Residência Médica 2026 · Cirurgia Geral · Prazo: 16/11/2026', icone: 'assignment', contexto: 'EM_ANALISE', busca: 'ins-2026-demo02 curricular cirurgia geral residencia' },
        ],
      },
      avaliador_recursos: {
        placeholder: 'Buscar recursos atribuídos...',
        dica: 'Localize filtros da fila ou protocolos atribuídos à sua relatoria.',
        categorias: [
          { chave: 'recursos', rotulo: 'Recursos Atribuídos', icone: 'gavel' },
        ],
        locais: [
          { id: 'rec-fila', titulo: 'Recursos Recebidos (Painel e Fila)', descricao: 'Visualizar protocolos de recursos atribuídos à sua relatoria.', categoria: 'Recursos', hierarquia: 'Recursos > Recursos Recebidos', icone: 'gavel', kw: ['painel', 'recursos', 'fila', 'relatoria', 'protocolos'] },
          { id: 'rec-pend', titulo: 'Recursos Recebidos (Aguardando Início)', descricao: 'Filtrar protocolos ainda não colocados em análise.', categoria: 'Recursos', hierarquia: 'Recursos > Recursos Recebidos > Recebidos', icone: 'inbox', kw: ['pendentes', 'recebidos', 'novos'] },
          { id: 'rec-anl', titulo: 'Recursos em Análise', descricao: 'Protocolos com elaboração de parecer técnico em andamento.', categoria: 'Recursos', hierarquia: 'Recursos > Recursos Recebidos > Em Análise', icone: 'rate_review', kw: ['analise', 'em analise', 'parecer', 'pareceres'] },
          { id: 'rec-conv', titulo: 'Aguardando Comparecimento Presencial', descricao: 'Protocolos com convocação presencial em aberto.', categoria: 'Recursos', hierarquia: 'Recursos > Recursos Recebidos > Aguardando Comparecimento', icone: 'event_note', kw: ['convocacao', 'comparecimento', 'presencial', 'heteroidentificacao'] },
          { id: 'rec-julg', titulo: 'Recursos Julgados e Concluídos', descricao: 'Consultar protocolos atribuídos que já receberam decisão.', categoria: 'Recursos', hierarquia: 'Recursos > Recursos Recebidos > Julgados', icone: 'task_alt', kw: ['julgados', 'concluidos', 'decisao', 'historico'] },
        ],
        registros: [
          { id: 'rreg-1', categoria: 'recursos', titulo: 'REC-000001 · Revisão da questão 14 (Prova Teórica)', descricao: 'Prova Teórica · Residência Médica 2026 · Inscrição INS-2026-DEMO01', icone: 'gavel', contexto: 'Em análise', busca: 'rec-000001 questao 14 prova teorica ins-2026-demo01' },
          { id: 'rreg-2', categoria: 'recursos', titulo: 'REC-000002 · Reavaliação de título curricular', descricao: 'Avaliação Curricular · Residência Médica 2026 · Inscrição INS-2026-DEMO02', icone: 'gavel', contexto: 'Recebido', busca: 'rec-000002 titulo curricular ins-2026-demo02' },
        ],
      },
    };

    const cfg = CATALOGOS[contexto] || CATALOGOS.candidato;
    const STOP_WORDS = { a: 1, as: 1, o: 1, os: 1, e: 1, em: 1, no: 1, na: 1, nos: 1, nas: 1, de: 1, do: 1, da: 1, dos: 1, das: 1, para: 1, por: 1, com: 1 };
    const norm = function (v) {
      return String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
    };

    const input = inputs[0];
    if (input.dataset.aremanGlobalSearchBound === '1') return;
    input.dataset.aremanGlobalSearchBound = '1';
    input.placeholder = cfg.placeholder;
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('data-areman-search-context', contexto);

    const host = input.closest('.relative') || input.parentElement;
    if (!host) return;
    host.style.position = 'relative';

    // Adiciona selo discreto Ctrl K se ainda não existir
    if (!host.querySelector('[data-areman-search-kbd]')) {
      const kbd = document.createElement('kbd');
      kbd.setAttribute('data-areman-search-kbd', '1');
      kbd.textContent = 'Ctrl K';
      kbd.style.cssText = 'position:absolute;right:8px;top:50%;transform:translateY(-50%);font-size:10px;font-family:monospace;font-weight:600;color:#64748b;background:#f1f5f9;border:1px solid #cbd5e1;border-radius:4px;padding:1px 5px;pointer-events:none;';
      host.appendChild(kbd);
      input.style.paddingRight = '56px';
    }

    const panel = document.createElement('div');
    panel.setAttribute('data-areman-search-panel', contexto);
    panel.setAttribute('role', 'listbox');
    panel.style.cssText = 'display:none;position:absolute;left:0;top:calc(100% + 8px);width:min(calc(100vw - 2rem), 35rem);max-height:460px;overflow-y:auto;background:#ffffff;border:1px solid #d7e0e4;border-radius:16px;box-shadow:0 20px 40px -12px rgba(0,31,36,0.18);z-index:999;font-family:Inter,sans-serif;';
    host.appendChild(panel);

    let selectedCat = '';
    let catMenuOpen = false;
    let activeIdx = -1;
    let currentOptions = [];
    let isOpen = false;

    function closePanel() {
      isOpen = false;
      catMenuOpen = false;
      selectedCat = '';
      activeIdx = -1;
      panel.style.display = 'none';
      input.setAttribute('aria-expanded', 'false');
    }

    function openPanel() {
      isOpen = true;
      panel.style.display = 'block';
      input.setAttribute('aria-expanded', 'true');
      renderPanel();
    }

    function renderPanel() {
      const q = norm(input.value);
      const rawTokens = q ? q.split(' ').filter(Boolean) : [];
      const meaningful = rawTokens.filter(function (t) { return !STOP_WORDS[t]; });
      const tokens = meaningful.length > 0 ? meaningful : rawTokens;
      panel.textContent = '';
      currentOptions = [];

      // Barra compacta de categorias: Tudo + até 2 principais + Seletor Dropdown (zero recorte horizontal)
      if (q && cfg.categorias.length > 1) {
        const barWrap = document.createElement('div');
        barWrap.style.cssText = 'border-bottom:1px solid #e2e8f0;background:#f8fafc;';

        const bar = document.createElement('div');
        bar.setAttribute('role', 'toolbar');
        bar.setAttribute('aria-label', 'Filtrar categoria de registros');
        bar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;';

        const left = document.createElement('div');
        left.style.cssText = 'display:flex;align-items:center;gap:6px;min-width:0;flex:1;';

        const principais = cfg.categorias.slice(0, 2);
        const ativaObj = cfg.categorias.find(function (c) { return c.chave === selectedCat; }) || null;
        const ativaSecundaria = Boolean(selectedCat && !principais.some(function (c) { return c.chave === selectedCat; }));

        const btnTudo = document.createElement('button');
        btnTudo.type = 'button';
        btnTudo.textContent = 'Tudo';
        btnTudo.setAttribute('data-areman-search-cat', '');
        const tudoAtivo = selectedCat === '';
        btnTudo.style.cssText = 'padding:4px 10px;border-radius:8px;font-size:11px;font-weight:600;cursor:pointer;white-space:nowrap;border:1px solid ' + (tudoAtivo ? '#001f24' : '#cbd5e1') + ';background:' + (tudoAtivo ? '#001f24' : '#ffffff') + ';color:' + (tudoAtivo ? '#ffffff' : '#475569') + ';';
        btnTudo.addEventListener('click', function () {
          selectedCat = '';
          catMenuOpen = false;
          renderPanel();
        });
        left.appendChild(btnTudo);

        if (ativaSecundaria && ativaObj) {
          const chip = document.createElement('span');
          chip.setAttribute('data-areman-search-cat-chip', ativaObj.chave);
          chip.style.cssText = 'display:inline-flex;align-items:center;gap:5px;padding:4px 8px 4px 10px;border-radius:8px;font-size:11px;font-weight:600;background:#001f24;color:#ffffff;white-space:nowrap;';
          const lbl = document.createElement('span');
          lbl.textContent = ativaObj.rotulo;
          const xBtn = document.createElement('button');
          xBtn.type = 'button';
          xBtn.textContent = '×';
          xBtn.setAttribute('aria-label', 'Voltar para Tudo');
          xBtn.style.cssText = 'border:none;background:rgba(255,255,255,0.2);color:#fff;width:16px;height:16px;border-radius:999px;font-size:12px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;';
          xBtn.addEventListener('click', function () {
            selectedCat = '';
            catMenuOpen = false;
            renderPanel();
          });
          chip.appendChild(lbl);
          chip.appendChild(xBtn);
          left.appendChild(chip);
        } else {
          principais.forEach(function (c) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = c.rotulo;
            btn.setAttribute('data-areman-search-cat', c.chave);
            const ativo = selectedCat === c.chave;
            btn.style.cssText = 'padding:4px 10px;border-radius:8px;font-size:11px;font-weight:600;cursor:pointer;white-space:nowrap;border:1px solid ' + (ativo ? '#001f24' : '#cbd5e1') + ';background:' + (ativo ? '#001f24' : '#ffffff') + ';color:' + (ativo ? '#ffffff' : '#475569') + ';';
            btn.addEventListener('click', function () {
              selectedCat = selectedCat === c.chave ? '' : c.chave;
              catMenuOpen = false;
              renderPanel();
            });
            left.appendChild(btn);
          });
        }

        bar.appendChild(left);

        if (cfg.categorias.length > 2) {
          const ddBtn = document.createElement('button');
          ddBtn.type = 'button';
          ddBtn.setAttribute('data-areman-search-cat-toggle', '1');
          ddBtn.setAttribute('aria-haspopup', 'menu');
          ddBtn.setAttribute('aria-expanded', catMenuOpen ? 'true' : 'false');
          ddBtn.textContent = 'Categorias (' + cfg.categorias.length + ') ' + (catMenuOpen ? '▴' : '▾');
          ddBtn.style.cssText = 'padding:4px 10px;border-radius:8px;font-size:11px;font-weight:600;cursor:pointer;white-space:nowrap;border:1px solid ' + (catMenuOpen ? '#0f766e' : '#cbd5e1') + ';background:' + (catMenuOpen ? '#ccf4f1' : '#ffffff') + ';color:#001f24;flex-shrink:0;';
          ddBtn.addEventListener('click', function () {
            catMenuOpen = !catMenuOpen;
            renderPanel();
          });
          bar.appendChild(ddBtn);
        }

        barWrap.appendChild(bar);

        if (catMenuOpen) {
          const menu = document.createElement('div');
          menu.setAttribute('data-areman-search-cat-menu', '1');
          menu.setAttribute('role', 'menu');
          menu.style.cssText = 'padding:8px 12px 10px;border-top:1px solid #e2e8f0;background:#ffffff;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;';
          const allOpts = [{ chave: '', rotulo: 'Todas as categorias (Tudo)' }].concat(cfg.categorias);
          allOpts.forEach(function (c) {
            const opt = document.createElement('button');
            opt.type = 'button';
            opt.setAttribute('role', 'menuitemradio');
            opt.setAttribute('data-areman-search-cat-opt', c.chave || 'tudo');
            const ativo = selectedCat === c.chave;
            opt.textContent = (ativo ? '✓ ' : '') + c.rotulo;
            opt.style.cssText = 'text-align:left;padding:6px 10px;border-radius:8px;font-size:11px;font-weight:600;cursor:pointer;border:none;background:' + (ativo ? '#001f24' : '#f1f5f9') + ';color:' + (ativo ? '#ffffff' : '#0f172a') + ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
            opt.addEventListener('click', function () {
              selectedCat = c.chave;
              catMenuOpen = false;
              renderPanel();
            });
            menu.appendChild(opt);
          });
          barWrap.appendChild(menu);
        }

        panel.appendChild(barWrap);
      }

      if (!q) {
        const hint = document.createElement('div');
        hint.style.cssText = 'padding:8px 14px;font-size:11px;color:#475569;background:#f8fafc;border-bottom:1px solid #e2e8f0;';
        hint.textContent = cfg.dica;
        panel.appendChild(hint);
      }

      const locais = selectedCat ? [] : cfg.locais.filter(function (it) {
        if (!q) return true;
        const hay = norm(it.titulo + ' ' + it.descricao + ' ' + it.hierarquia + ' ' + (it.kw || []).join(' '));
        return tokens.every(function (t) { return hay.indexOf(t) !== -1; });
      }).slice(0, q ? 6 : 5);

      const registros = !q ? [] : cfg.registros.filter(function (r) {
        if (selectedCat && r.categoria !== selectedCat) return false;
        const hay = norm(r.titulo + ' ' + r.descricao + ' ' + r.busca);
        return tokens.every(function (t) { return hay.indexOf(t) !== -1; });
      });

      function appendGroup(rotulo, items, isRemoto) {
        if (items.length === 0) return;
        const wrap = document.createElement('div');
        wrap.style.cssText = 'padding:6px 8px;border-bottom:1px solid #f1f5f9;';
        const title = document.createElement('div');
        title.style.cssText = 'padding:4px 8px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;';
        title.textContent = rotulo;
        wrap.appendChild(title);

        items.forEach(function (it) {
          const idx = currentOptions.length;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.setAttribute('role', 'option');
          btn.setAttribute('data-areman-search-option', String(idx));
          btn.setAttribute('data-areman-option-id', it.id);
          btn.style.cssText = 'width:100%;text-align:left;display:flex;align-items:flex-start;gap:10px;padding:8px 10px;border-radius:10px;border:none;background:transparent;cursor:pointer;transition:background 120ms;';

          const ic = document.createElement('span');
          ic.className = 'material-symbols-outlined';
          ic.textContent = it.icone || 'search';
          ic.style.cssText = 'font-size:17px;width:30px;height:30px;min-width:30px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;background:' + (isRemoto ? '#e6f7f6' : '#f1f5f9') + ';color:#001f24;border:1px solid #d7e0e4;';

          const txt = document.createElement('span');
          txt.style.cssText = 'flex:1;min-width:0;display:block;';
          const t1 = document.createElement('span');
          t1.style.cssText = 'display:block;font-size:12px;font-weight:600;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
          t1.textContent = it.titulo;
          const t2 = document.createElement('span');
          t2.style.cssText = 'display:block;font-size:11px;color:#475569;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
          t2.textContent = it.descricao + (it.contexto ? ' · ' + it.contexto : '');
          txt.appendChild(t1);
          txt.appendChild(t2);

          btn.appendChild(ic);
          btn.appendChild(txt);
          btn.addEventListener('mouseenter', function () { setActive(idx); });
          btn.addEventListener('click', function () {
            closePanel();
            showDemoFeedback('Pesquisa demonstrativa: destino "' + it.titulo + '" selecionado no contexto ' + contexto + ' (dados fictícios).');
          });

          wrap.appendChild(btn);
          currentOptions.push({ el: btn, item: it });
        });

        panel.appendChild(wrap);
      }

      appendGroup(q ? 'Funcionalidades e Atalhos (Local)' : 'Atalhos Rápidos do Portal', locais, false);
      appendGroup('Registros Fictícios Autorizados', registros, true);

      if (currentOptions.length === 0) {
        const empty = document.createElement('div');
        empty.setAttribute('data-areman-search-empty', '1');
        empty.style.cssText = 'padding:20px 16px;text-align:center;font-size:12px;color:#475569;';
        empty.textContent = 'Nenhum resultado encontrado neste portal para o termo informado.';
        panel.appendChild(empty);
      }

      const footer = document.createElement('div');
      footer.style.cssText = 'padding:7px 14px;background:#f8fafc;font-size:10px;color:#64748b;display:flex;justify-content:space-between;';
      footer.textContent = '↑↓ Navegar · Enter Abrir · Esc Fechar';
      panel.appendChild(footer);

      if (currentOptions.length > 0) {
        setActive(0);
      }
    }

    function setActive(idx) {
      activeIdx = idx;
      currentOptions.forEach(function (entry, i) {
        entry.el.style.background = i === idx ? '#ccf4f1' : 'transparent';
        entry.el.setAttribute('aria-selected', i === idx ? 'true' : 'false');
      });
    }

    input.addEventListener('focus', openPanel);
    input.addEventListener('click', openPanel);
    input.addEventListener('input', function () {
      catMenuOpen = false;
      if (!isOpen) openPanel();
      else renderPanel();
    });
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        if (catMenuOpen) {
          catMenuOpen = false;
          renderPanel();
        } else {
          closePanel();
        }
      } else if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        if (!isOpen) openPanel();
        if (currentOptions.length > 0) setActive((activeIdx + 1) % currentOptions.length);
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        if (!isOpen) openPanel();
        if (currentOptions.length > 0) setActive((activeIdx - 1 + currentOptions.length) % currentOptions.length);
      } else if (ev.key === 'Enter') {
        ev.preventDefault();
        if (activeIdx >= 0 && currentOptions[activeIdx]) {
          currentOptions[activeIdx].el.click();
        }
      }
    });

    document.addEventListener('keydown', function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && String(ev.key || '').toLowerCase() === 'k') {
        ev.preventDefault();
        input.focus();
        openPanel();
      }
    });

    document.addEventListener('click', function (ev) {
      if (isOpen && !host.contains(ev.target)) {
        closePanel();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    injectEmbeddedCompactStyle();
    unlockRealSidebar();
    consumeFlash();
    interceptLinks();
    initPesquisaGlobalDemo();
    loadGuidedTrainingAssets();
    reportHeight(true);
    if (typeof ResizeObserver !== 'undefined') {
      const roTarget = document.querySelector('.admin-main-wrapper, main, body');
      if (roTarget) {
        const ro = new ResizeObserver(function () {
          scheduleReportHeight();
        });
        ro.observe(roTarget);
      }
    }
    setTimeout(function () {
      unlockRealSidebar();
      interceptForms();
      reportHeight(true);
    }, 350);
    window.addEventListener('resize', scheduleReportHeight);
  });
})();

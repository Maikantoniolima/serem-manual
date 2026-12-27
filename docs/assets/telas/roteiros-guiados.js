/**
 * Manual AREMAN — Roteiros Declarativos de Treinamento Guiado
 * Estrutura preparada para todas as 4 áreas: Administrador, Candidato, Avaliador e Portal Público.
 * Etapa 2: 18 treinamentos administrativos completos (6 iniciais aprofundados + 12 novos)
 * reutilizando exclusivamente as telas HTML existentes, sem duplicação.
 */
(function () {
  'use strict';

  function isVisible(el) {
    if (!el || !el.isConnected) return false;
    const st = window.getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden' || st.opacity === '0') return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }

  function findButtonByText(doc, pattern, root) {
    const scope = root || doc;
    const btns = Array.from(scope.querySelectorAll('button, a'));
    return btns.find(function (b) {
      return isVisible(b) && pattern.test((b.textContent || '').replace(/\s+/g, ' ').trim());
    }) || btns.find(function (b) {
      return pattern.test((b.textContent || '').replace(/\s+/g, ' ').trim());
    }) || null;
  }

  window.AREMAN_ROTEIROS_GUIADOS = {
    /* ========================================================================
       BLOCO A — 6 PROCEDIMENTOS ADMINISTRATIVOS INICIAIS (APROFUNDADOS)
       ======================================================================== */

    'admin-homologacao': {
      area: 'administrador',
      titulo: 'Homologação de Inscrição',
      passos: [
        {
          id: 'conferir-resumo-homologacao',
          titulo: 'Confira a situação geral na Aba 1 — Resumo',
          instrucao: 'Antes de homologar, verifique nos 4 cartões do topo a Situação da Inscrição, Situação Documental, Situação Financeira e Aptidão para Homologação.',
          porque: 'Pagamento confirmado ou finalização da inscrição não equivalem à homologação; é preciso conferir o panorama cadastral, documental e financeiro antes da decisão.',
          selector: '[data-guia-alvo="cards-resumo-inscricao"]',
          tipo: 'observe',
          rotuloConfirmar: 'Conferi o resumo'
        },
        {
          id: 'abrir-aba-homologacao',
          titulo: 'Acesse a Aba 5 — Homologação',
          instrucao: 'Clique na aba "5. Homologação" para abrir o checklist automático de 8 requisitos obrigatórios e o painel de decisão.',
          porque: 'A decisão formal de homologação, pendência ou indeferimento ocorre exclusivamente na Aba 5.',
          selector: '[data-guia-alvo="aba-homologacao"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[data-guia-alvo="checklist-homologacao-8"]'));
          }
        },
        {
          id: 'conferir-checklist-8',
          titulo: 'Valide o Checklist de 8 condições obrigatórias',
          instrucao: 'Verifique se todas as 8 condições (finalização, cadastro, programa/instituições, cota, envio/aprovação documental, financeiro e declarações) estão cumpridas.',
          porque: 'O servidor valida transacionalmente os 8 critérios: qualquer impedimento pendente mantém o botão "Homologar Inscrição" bloqueado.',
          selector: '[data-guia-alvo="checklist-homologacao-8"]',
          tipo: 'observe',
          rotuloConfirmar: 'Checklist conferido'
        },
        {
          id: 'preencher-observacao-homologacao',
          titulo: 'Registre a observação de conferência',
          instrucao: 'Informe uma observação no cartão "1. Homologar Inscrição" (ex.: Checklist de 8 requisitos conferido pela comissão) e clique em "Próximo".',
          porque: 'Embora opcional na homologação, a observação documenta a conferência da equipe na linha do tempo e na auditoria.',
          selector: '[data-guia-alvo="input-obs-homologacao"]',
          tipo: 'input',
          valorDemo: 'Checklist de 8 requisitos conferido integralmente pela comissão.',
          validar: function (el) {
            const val = String(el.value || '').trim();
            if (val.length < 5) {
              return { ok: false, mensagem: 'Informe uma observação de conferência com pelo menos 5 caracteres.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'confirmar-homologacao',
          titulo: 'Confirme a homologação da inscrição',
          instrucao: 'Clique no botão verde "Homologar Inscrição" para efetivar o deferimento formal.',
          porque: 'A ação altera o status para HOMOLOGADA, grava auditoria (INSCRICAO_HOMOLOGADA) e atualiza imediatamente o painel do candidato.',
          selector: '[data-guia-alvo="btn-confirmar-homologacao"]',
          tipo: 'submit',
          verificarAvanco: function (_el, doc) {
            const badge = doc.querySelector('[data-guia-alvo="badge-status-homologacao"]');
            return !!(badge && /homologada/i.test(badge.textContent || ''));
          }
        },
        {
          id: 'verificar-historico-homologacao',
          titulo: 'Confira a rastreabilidade na Aba 6 — Histórico',
          instrucao: 'Clique na aba "6. Histórico" para conferir onde ficam registrados os marcos cronológicos e a trilha de auditoria da inscrição.',
          porque: 'Confirmar a linha do tempo garante que decisões formais e eventuais reavaliações fiquem auditáveis pela comissão.',
          selector: '[data-guia-alvo="aba-historico"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return /Linha do Tempo e Trilha de Auditoria/i.test(doc.body.innerText || '');
          }
        }
      ],
      resumoConclusao: [
        'Você conferiu a situação geral (Aba 1) e o checklist automático de 8 condições (Aba 5) antes de decidir.',
        'A inscrição foi formalmente homologada, alterando o status resultante para HOMOLOGADA.',
        'Você verificou a Aba 6 (Histórico), onde toda decisão e eventual reavaliação ficam auditadas.'
      ]
    },

    'admin-isencao': {
      area: 'administrador',
      titulo: 'Atribuição Administrativa de Isenção',
      passos: [
        {
          id: 'conferir-elegibilidade-isencao',
          titulo: 'Verifique a elegibilidade na Aba 1 — Resumo',
          instrucao: 'Observe os cartões do resumo: a isenção administrativa só é permitida quando a inscrição ainda não possui pagamento liquidado (PAGO).',
          porque: 'Por regra de integridade financeira, o sistema bloqueia a isenção administrativa se a taxa já estiver PAGA e não realiza estorno automático.',
          selector: '[data-guia-alvo="cards-resumo-inscricao"]',
          tipo: 'observe',
          rotuloConfirmar: 'Elegibilidade conferida'
        },
        {
          id: 'abrir-aba-pagamento',
          titulo: 'Acesse a Aba 4 — Pagamento',
          instrucao: 'Clique na aba "4. Pagamento" para inspecionar a situação financeira pendente da inscrição.',
          porque: 'A concessão administrativa de isenção fica centralizada na Aba 4, junto ao histórico de cobranças do PagBank.',
          selector: '[data-guia-alvo="aba-pagamento"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[data-guia-alvo="btn-isentar-inscricao"]'));
          }
        },
        {
          id: 'abrir-modal-isencao',
          titulo: 'Acione "Isentar Inscrição"',
          instrucao: 'Clique em "Isentar Inscrição" para abrir o modal de concessão administrativa.',
          porque: 'Permite conceder isenção por recurso deferido, decisão judicial ou despacho da comissão mesmo após o encerramento do prazo regular.',
          selector: '[data-guia-alvo="btn-isentar-inscricao"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('#isencao-admin-hipotese'));
          }
        },
        {
          id: 'selecionar-hipotese-isencao',
          titulo: 'Selecione o Motivo / Hipótese da Isenção',
          instrucao: 'Selecione "CadÚnico — Baixa Renda" para visualizar o campo condicional de NIS e a solicitação opcional de comprovantes.',
          porque: 'Cada hipótese do edital determina se há campo NIS e quais documentos comprobatórios podem ser solicitados ao candidato.',
          selector: '#isencao-admin-hipotese',
          tipo: 'select',
          valorDemo: 'CADUNICO',
          validar: function (el) {
            if (!el.value || el.value !== 'CADUNICO') {
              return { ok: false, mensagem: 'Selecione a hipótese "CadÚnico — Baixa Renda" para visualizar os campos condicionais.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'conferir-campos-condicionais-isencao',
          titulo: 'Confira o campo condicional NIS e comprovantes opcionais',
          instrucao: 'Observe que o campo NIS (11 dígitos) é opcional na concessão administrativa e que solicitar comprovantes de isenção não bloqueia a homologação.',
          porque: 'A Situação Financeira (ISENTO) é independente da conferência posterior de comprovantes no escopo ISENÇÃO.',
          selector: '[data-guia-alvo="bloco-nis-isencao"]',
          tipo: 'observe',
          rotuloConfirmar: 'Campos condicionais conferidos'
        },
        {
          id: 'preencher-justificativa-isencao',
          titulo: 'Informe a Justificativa Administrativa obrigatória',
          instrucao: 'Digite o fundamento formal da concessão (mínimo de 5 caracteres, ex.: Recurso deferido — Chamado SUP-000001) e clique em "Próximo".',
          porque: 'Toda concessão administrativa exige justificativa gravada de forma imutável na Auditoria.',
          selector: '#isencao-admin-justificativa',
          tipo: 'input',
          valorDemo: 'Recurso administrativo deferido pela comissão — Chamado SUP-000001.',
          validar: function (el) {
            const val = String(el.value || '').trim();
            if (val.length < 5) {
              return { ok: false, mensagem: 'A justificativa administrativa deve conter no mínimo 5 caracteres.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'confirmar-isencao',
          titulo: 'Confirme a concessão e verifique o status ISENTO',
          instrucao: 'Clique em "Confirmar Isenção" para efetivar a alteração financeira.',
          porque: 'A situação muda imediatamente para ISENTO, cobranças locais pendentes são canceladas e checkouts ativos no PagBank são inativados.',
          selector: '[data-guia-alvo="btn-confirmar-isencao"]',
          tipo: 'submit',
          verificarAvanco: function (_el, doc) {
            const status = doc.querySelector('[data-guia-alvo="status-financeiro-pag"]');
            return !!(status && /isento/i.test(status.textContent || ''));
          }
        }
      ],
      resumoConclusao: [
        'Você validou a elegibilidade (inscrição não paga), selecionou a hipótese CadÚnico e conferiu o campo condicional NIS e a solicitação opcional de comprovante.',
        'A situação financeira mudou imediatamente de PENDENTE para ISENTO e cobranças pendentes são canceladas.',
        'Eventuais comprovantes solicitados no escopo ISENÇÃO não bloqueiam a homologação geral da inscrição.'
      ]
    },

    'admin-bonificacao': {
      area: 'administrador',
      titulo: 'Atribuição Administrativa de Bonificação',
      passos: [
        {
          id: 'abrir-aba-documentos-bonif',
          titulo: 'Acesse a Aba 3 — Documentos',
          instrucao: 'Clique na aba "3. Documentos" para localizar o bloco "Bonificações e Pontuação Adicional".',
          porque: 'As bonificações ficam separadas dos documentos gerais de homologação e preservam intacto o snapshot original da inscrição.',
          selector: '[data-guia-alvo="aba-documentos"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[data-guia-alvo="btn-atribuir-bonificacao"]'));
          }
        },
        {
          id: 'abrir-modal-bonificacao',
          titulo: 'Clique em "Atribuir Bonificação"',
          instrucao: 'Acione o botão "Atribuir Bonificação" (requer permissão bonificacoes.conceder).',
          porque: 'Permite vincular bonificações ativas do edital quando o candidato esqueceu de solicitar ou teve o direito reconhecido por recurso.',
          selector: '[data-guia-alvo="btn-atribuir-bonificacao"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('#bonif-admin-tipo'));
          }
        },
        {
          id: 'conferir-tipo-bonificacao',
          titulo: 'Confira o tipo de bonificação e parâmetros fixos do edital',
          instrucao: 'Verifique a bonificação selecionada (PRMGFC +10,00%) e os quadros somente leitura de Percentual Configurado e Forma de Aplicação.',
          porque: 'O percentual e a forma de aplicação vêm da configuração oficial do processo (Etapa 7) e não podem ser alterados manualmente na ficha.',
          selector: '#bonif-admin-tipo',
          tipo: 'observe',
          rotuloConfirmar: 'Parâmetros conferidos'
        },
        {
          id: 'escolher-regra-liberacao',
          titulo: 'Escolha entre Aguardar comprovação e Liberar pontuação agora',
          instrucao: 'Clique em "Liberar pontuação agora" para praticar o deferimento imediato. Use "Aguardar comprovação" sempre que a pontuação depender do envio e validação prévia do comprovante pelo candidato.',
          porque: 'O AREMAN separa 4 estados (vinculação, comprovação, aprovação e aplicação na nota): somente bonificações DEFERIDAS entram na Nota Final.',
          selector: '[data-guia-alvo="label-bonif-imediata"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            const radio = doc.querySelector('input[name="modo_liberacao"][value="IMEDIATA"]');
            return !!(radio && radio.checked);
          }
        },
        {
          id: 'preencher-referencia-bonificacao',
          titulo: 'Informe a Referência à Autorização da Comissão',
          instrucao: 'Preencha a ata, despacho ou protocolo (ex.: Ata da Comissão nº 14/2026) e clique em "Próximo".',
          porque: 'Este campo é opcional durante o prazo regular de inscrições, mas torna-se obrigatório após o encerramento das inscrições.',
          selector: '#bonif-admin-referencia',
          tipo: 'input',
          valorDemo: 'Ata da Comissão CERMAM nº 14/2026',
          validar: function (el) {
            const val = String(el.value || '').trim();
            if (val.length < 3) {
              return { ok: false, mensagem: 'Informe a referência administrativa (ex.: Ata nº 14/2026).' };
            }
            return { ok: true };
          }
        },
        {
          id: 'preencher-justificativa-bonificacao',
          titulo: 'Preencha a Justificativa Administrativa obrigatória',
          instrucao: 'Descreva o fundamento da concessão (mínimo de 5 caracteres) e clique em "Próximo".',
          porque: 'A justificativa fica visível no cartão da bonificação e garante rastreabilidade completa na Auditoria.',
          selector: '#bonif-admin-justificativa',
          tipo: 'input',
          valorDemo: 'Direito ao PRMGFC (10%) reconhecido após análise documental pela comissão.',
          validar: function (el) {
            const val = String(el.value || '').trim();
            if (val.length < 5) {
              return { ok: false, mensagem: 'Informe a justificativa administrativa com pelo menos 5 caracteres.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'confirmar-bonificacao',
          titulo: 'Confirme a atribuição e verifique o cartão gerado',
          instrucao: 'Clique em "Atribuir e Liberar Nota" para vincular e deferir a bonificação.',
          porque: 'O snapshot original é preservado e, se a Apuração de Resultados já existir, ela será sinalizada como DESATUALIZADA (SHA-256) para recálculo.',
          selector: '[data-guia-alvo="btn-confirmar-bonificacao"]',
          tipo: 'submit',
          verificarAvanco: function (_el, doc) {
            return !isVisible(doc.querySelector('#bonif-admin-justificativa')) &&
              isVisible(doc.querySelector('[data-guia-alvo="card-bonificacao-atribuida"]'));
          }
        }
      ],
      resumoConclusao: [
        'Você compreendeu a diferença entre "Aguardar comprovação" e "Liberar pontuação agora".',
        'A bonificação PRMGFC (+10,00%) foi atribuída com referência da comissão e justificativa auditada.',
        'O snapshot original da inscrição permanece intacto e a pontuação passa a compor a Apuração de Resultados.'
      ]
    },

    'admin-reenvio-documento': {
      area: 'administrador',
      titulo: 'Solicitação de Reenvio Documental',
      passos: [
        {
          id: 'abrir-aba-documentos-reenvio',
          titulo: 'Acesse a Aba 3 — Documentos',
          instrucao: 'Clique na aba "3. Documentos" para conferir os arquivos enviados pelo candidato.',
          porque: 'A conferência de documentos gerais, alternativos, de cota e de programa ocorre na Aba 3, com controle de versões (v1, v2...).',
          selector: '[data-guia-alvo="aba-documentos"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[data-guia-alvo="item-doc-demo"]'));
          }
        },
        {
          id: 'identificar-documento-enviado',
          titulo: 'Identifique o documento e confira a versão atual',
          instrucao: 'Observe o item "Histórico Escolar de Graduação em Medicina" (v1, Aguardando Análise). Antes de decidir, utilize "Visualizar" para inspecionar o PDF enviado.',
          porque: 'A análise deve sempre recair sobre a versão atual ativa, verificando legibilidade, frente/verso e conformidade com o edital.',
          selector: '[data-guia-alvo="item-doc-demo"]',
          tipo: 'observe',
          rotuloConfirmar: 'Documento conferido'
        },
        {
          id: 'abrir-modal-analise-doc',
          titulo: 'Abra o modal de Análise e Parecer Documental',
          instrucao: 'Clique em "Analisar / Decidir" para registrar o parecer da comissão sobre a versão v1.',
          porque: 'O administrador nunca substitui o arquivo do candidato diretamente; a regularização ocorre via parecer formal auditado.',
          selector: '[data-guia-alvo="btn-analisar-doc-demo"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[data-guia-alvo="label-decisao-reenvio"]'));
          }
        },
        {
          id: 'selecionar-pedir-reenvio',
          titulo: 'Escolha a decisão "Pedir Reenvio"',
          instrucao: 'Clique em "Pedir Reenvio" para abrir a substituição de arquivo ao candidato.',
          porque: 'Diferente de "Recusar" (que não abre reenvio direto nem envia e-mail automático), "Pedir Reenvio" gera pendência inline e enfileira e-mail transacional (ALTA).',
          selector: '[data-guia-alvo="label-decisao-reenvio"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            const radio = doc.querySelector('input[name="decisao"][value="SOLICITAR_REENVIO"]');
            return !!(radio && radio.checked);
          }
        },
        {
          id: 'preencher-instrucao-reenvio',
          titulo: 'Escreva a instrução objetiva ao candidato',
          instrucao: 'Informe exatamente o que precisa ser corrigido (mínimo de 5 caracteres) e clique em "Próximo".',
          porque: 'Esta mensagem aparece diretamente na Central de Pendências do candidato e no e-mail de notificação.',
          selector: '[data-guia-alvo="textarea-motivo-doc"]',
          tipo: 'input',
          valorDemo: 'Arquivo cortado na margem inferior; reenviar frente e verso legíveis em único PDF.',
          validar: function (el) {
            const val = String(el.value || '').trim();
            if (val.length < 5) {
              return { ok: false, mensagem: 'Informe a instrução ao candidato com pelo menos 5 caracteres.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'preencher-obs-interna-doc',
          titulo: 'Registre a Observação Interna de Backoffice (opcional)',
          instrucao: 'Anote um registro interno para a equipe (ex.: Conferido pela triagem — aguardando v2) e clique em "Próximo".',
          porque: 'A observação interna fica restrita à equipe administrativa e não é exibida ao candidato.',
          selector: '[data-guia-alvo="textarea-obs-interna-doc"]',
          tipo: 'input',
          valorDemo: 'Conferido na triagem documental — aguardando envio da versão v2.',
          validar: function (el) {
            const val = String(el.value || '').trim();
            if (val.length < 3) {
              return { ok: false, mensagem: 'Digite uma breve anotação interna para praticar o uso do campo.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'salvar-decisao-reenvio',
          titulo: 'Salve a decisão e verifique a pendência resultante',
          instrucao: 'Clique em "Salvar Decisão Documental" para concluir a solicitação de reenvio.',
          porque: 'O status muda para REENVIO SOLICITADO, a v1 permanece preservada no histórico e a homologação fica bloqueada até aprovação da nova versão.',
          selector: '[data-guia-alvo="btn-salvar-analise-doc"]',
          tipo: 'submit',
          verificarAvanco: function (_el, doc) {
            const badge = doc.querySelector('[data-guia-alvo="badge-status-doc-demo"]');
            return !!(badge && /reenvio/i.test(badge.textContent || ''));
          }
        }
      ],
      resumoConclusao: [
        'Você conferiu o documento enviado, diferenciou "Pedir Reenvio" de "Recusar" e preencheu a instrução ao candidato + observação interna.',
        'O item mudou para REENVIO SOLICITADO preservando a v1 no histórico.',
        'No sistema real, o candidato recebe pendência inline e e-mail transacional para anexar a v2.'
      ]
    },

    'admin-correcao-email': {
      area: 'administrador',
      titulo: 'Correção Administrativa de E-mail',
      passos: [
        {
          id: 'conferir-cabecalho-candidato',
          titulo: 'Confirme a identidade do candidato no cabeçalho',
          instrucao: 'Verifique o nome completo, identificador (#1400), CPF mascarado e e-mail atual no cartão superior da ficha.',
          porque: 'Antes de alterar credenciais de autenticação, é obrigatório validar a identidade do solicitante no chamado de suporte.',
          selector: '[data-guia-alvo="cabecalho-candidato"]',
          tipo: 'observe',
          rotuloConfirmar: 'Identidade conferida'
        },
        {
          id: 'abrir-aba-dados-pessoais',
          titulo: 'Acesse a Aba 2 — Dados Pessoais',
          instrucao: 'Clique na aba "2. Dados Pessoais" para localizar o e-mail cadastrado e o botão de retificação.',
          porque: 'O campo de e-mail é bloqueado para o próprio candidato em contas ativas; somente operadores autorizados podem retificá-lo na Aba 2.',
          selector: '[data-guia-alvo="aba-dados-pessoais"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[data-guia-alvo="valor-email-cadastrado"]'));
          }
        },
        {
          id: 'conferir-email-atual',
          titulo: 'Verifique o e-mail atualmente registrado',
          instrucao: 'Confira o endereço atual (mariana.demo@areman.exemplo.br) antes de abrir a retificação.',
          porque: 'Confirmar o endereço antigo evita alterações indevidas e permite validar posteriormente que a troca surtiu efeito.',
          selector: '[data-guia-alvo="valor-email-cadastrado"]',
          tipo: 'observe',
          rotuloConfirmar: 'E-mail atual conferido'
        },
        {
          id: 'abrir-modal-corrigir-email',
          titulo: 'Acione "Corrigir CPF / E-mail"',
          instrucao: 'Clique em "Corrigir CPF / E-mail" para abrir o modal restrito de retificação civil/cadastral.',
          porque: 'O modal valida unicidade do novo e-mail nas tabelas de candidatos e usuários sem alterar snapshots de inscrições já finalizadas.',
          selector: '[data-guia-alvo="btn-corrigir-cpf-email"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[data-guia-alvo="input-email-corrigido"]'));
          }
        },
        {
          id: 'preencher-novo-email',
          titulo: 'Informe o novo E-mail Oficial Corrigido',
          instrucao: 'Substitua pelo novo e-mail exclusivo do candidato (ex.: mariana.corrigido@areman.exemplo.br) e clique em "Próximo".',
          porque: 'O login por e-mail, links de recuperação de senha e futuras notificações passam a ser enviados imediatamente para o novo endereço.',
          selector: '[data-guia-alvo="input-email-corrigido"]',
          tipo: 'input',
          valorDemo: 'mariana.corrigido@areman.exemplo.br',
          validar: function (el) {
            const val = String(el.value || '').trim();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
              return { ok: false, mensagem: 'Informe um endereço de e-mail válido.' };
            }
            if (val.toLowerCase() === 'mariana.demo@areman.exemplo.br') {
              return { ok: false, mensagem: 'Informe um endereço diferente do atual (ex.: mariana.corrigido@areman.exemplo.br).' };
            }
            return { ok: true };
          }
        },
        {
          id: 'preencher-justificativa-email',
          titulo: 'Registre a Justificativa Obrigatória',
          instrucao: 'Informe o número do chamado ou motivo administrativo (mínimo de 5 caracteres) e clique em "Próximo".',
          porque: 'Retificações de CPF e e-mail gravam evento imutável de nível WARNING (ADMIN_CANDIDATO_IDENTIFICACAO_CORRIGIDA) na Auditoria.',
          selector: '[data-guia-alvo="textarea-justificativa-email"]',
          tipo: 'input',
          valorDemo: 'Chamado SUP-000001 — candidato comprovou identidade e solicitou correção de e-mail.',
          validar: function (el) {
            const val = String(el.value || '').trim();
            if (val.length < 5) {
              return { ok: false, mensagem: 'Informe uma justificativa com pelo menos 5 caracteres.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'salvar-correcao-email',
          titulo: 'Confirme e verifique o novo e-mail na ficha',
          instrucao: 'Clique em "Confirmar Retificação de CPF / E-mail" para salvar.',
          porque: 'O endereço atualizado passa a constar imediatamente na ficha do candidato; se ele também esqueceu a senha, já pode usar "Recuperar Senha".',
          selector: '[data-guia-alvo="btn-salvar-correcao-email"]',
          tipo: 'submit',
          verificarAvanco: function (_el, doc) {
            const emailEl = doc.querySelector('[data-guia-alvo="valor-email-cadastrado"]');
            return !!(emailEl && emailEl.textContent.trim().toLowerCase() !== 'mariana.demo@areman.exemplo.br');
          }
        }
      ],
      resumoConclusao: [
        'Você conferiu a identidade do candidato e o endereço antigo na Aba 2 (Dados Pessoais).',
        'O novo e-mail foi validado, justificado e atualizado imediatamente na ficha do candidato.',
        'Os snapshots congelados de inscrições anteriores permanecem preservados e a ação fica auditada.'
      ]
    },

    'admin-verificacao-pagamento': {
      area: 'administrador',
      titulo: 'Verificação e Conciliação de Pagamento',
      passos: [
        {
          id: 'localizar-cobranca-69',
          titulo: 'Localize a cobrança pendente na listagem',
          instrucao: 'Observe a cobrança #69 da inscrição INS-2026-DEMO01: valor R$ 350,00, método PIX e situação atual PENDENTE.',
          porque: 'Antes de conciliar, verifique o valor, se há etiqueta de anomalia e o método (para Boletos, considere compensação bancária de 1 a 3 dias úteis).',
          selector: 'tr[data-pagamento-row="69"]',
          tipo: 'observe',
          rotuloConfirmar: 'Cobrança localizada'
        },
        {
          id: 'abrir-detalhes-cobranca',
          titulo: 'Abra os detalhes da transação',
          instrucao: 'Clique no ícone "Visualizar detalhes" (olho) na linha da cobrança #69.',
          porque: 'O modal exibe a linha do tempo completa da transação, identificador PagBank e eventos de webhook recebidos.',
          selector: '[data-guia-alvo="btn-detalhes-pagamento-69"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[data-guia-alvo="btn-fechar-detalhes-pagamento"]'));
          }
        },
        {
          id: 'inspecionar-detalhes-cobranca',
          titulo: 'Analise a linha do tempo e o motivo no PagBank',
          instrucao: 'Confira os dados da cobrança #69 e os eventos de webhook exibidos no modal.',
          porque: 'Quando o webhook ainda não retornou confirmação, a conciliação individual consulta diretamente a API oficial do PagBank.',
          selector: '[data-guia-alvo="modal-detalhes-pagamento-box"]',
          tipo: 'observe',
          rotuloConfirmar: 'Detalhes conferidos'
        },
        {
          id: 'fechar-detalhes-cobranca',
          titulo: 'Retorne à listagem de pagamentos',
          instrucao: 'Clique no botão "X" para fechar o modal de detalhes.',
          porque: 'Com a conferência prévia concluída, o próximo passo é acionar a consulta ativa de compensação na linha da cobrança.',
          selector: '[data-guia-alvo="btn-fechar-detalhes-pagamento"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return !isVisible(doc.querySelector('[data-guia-alvo="btn-fechar-detalhes-pagamento"]'));
          }
        },
        {
          id: 'conciliar-cobranca-69',
          titulo: 'Execute a conciliação individual e confira o retorno PAGO',
          instrucao: 'Clique no ícone "Verificar compensação" (setas circulares) na linha #69.',
          porque: 'O AREMAN não possui baixa manual: a confirmação vem exclusivamente do PagBank, atualizando a linha para PAGO, os indicadores do topo e enfileirando o e-mail PAGAMENTO_CONFIRMADO.',
          selector: '[data-guia-alvo="btn-conciliar-pagamento-69"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            const row = doc.querySelector('tr[data-pagamento-row="69"]');
            return !!(row && (row.querySelector('[data-pagamento-status="PAGO"]') || /\bPAGO\b/.test(row.innerText || '')));
          }
        }
      ],
      resumoConclusao: [
        'Você localizou a cobrança PENDENTE, verificou detalhes/webhooks e acionou a conciliação individual.',
        'A linha #69 foi atualizada de PENDENTE para PAGO e os indicadores financeiros do topo refletiram a compensação.',
        'Para múltiplas cobranças afetadas, utilize o botão "Motor de Compensação" em lote (até 500 itens por lote).'
      ]
    },

    /* ========================================================================
       BLOCO B — 12 NOVOS TREINAMENTOS ADMINISTRATIVOS (ETAPA 2 — 8 GRUPOS)
       ======================================================================== */

    'admin-painel-geral': {
      area: 'administrador',
      titulo: 'Navegação e Filtros do Painel Geral',
      passos: [
        {
          id: 'painel-conferir-filtros',
          titulo: 'Identifique o bloco de filtros operacionais',
          instrucao: 'Observe o painel de filtros no topo do Dashboard, que permite recortar os indicadores por processo seletivo, status e período.',
          porque: 'Filtrar o recorte correto evita misturar números de certames encerrados com o processo seletivo em andamento.',
          resolver: function (doc) {
            return doc.querySelector('main form[method="GET"]') || doc.querySelector('main form');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Filtros conferidos'
        },
        {
          id: 'painel-expandir-mais-filtros',
          titulo: 'Expanda os filtros avançados',
          instrucao: 'Clique no botão "Mais filtros" para exibir os critérios complementares do painel.',
          porque: 'Filtros secundários permitem refinar a leitura operacional sem poluir a barra principal do Dashboard.',
          resolver: function (doc) {
            return findButtonByText(doc, /mais filtros|ocultar filtros/i, doc.querySelector('main'));
          },
          tipo: 'click'
        },
        {
          id: 'painel-aplicar-filtro',
          titulo: 'Aplique o recorte nos indicadores',
          instrucao: 'Clique em "Filtrar" para atualizar os cartões e atalhos operacionais do painel.',
          porque: 'A atualização sincroniza todos os indicadores e listas de acompanhamento com o recorte selecionado.',
          resolver: function (doc) {
            return doc.querySelector('main form button[type="submit"]');
          },
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Você aprendeu a utilizar os filtros principais e avançados do Painel Geral.',
        'Os indicadores e atalhos operacionais refletem sempre o recorte filtrado para o certame em acompanhamento.'
      ]
    },

    'admin-processo-wizard': {
      area: 'administrador',
      titulo: 'Assistente de Processo Seletivo (9 Etapas)',
      passos: [
        {
          id: 'wizard-etapa-1',
          titulo: 'Confira a Etapa 1 — Dados Gerais',
          instrucao: 'Observe o assistente em 9 etapas: a Etapa 1 reúne código, título, ano, período de inscrições e taxa do certame.',
          porque: 'Todas as regras do certame são estruturadas sequencialmente no assistente, garantindo consistência antes da publicação.',
          resolver: function (doc) {
            return doc.querySelector('main button[\\@click="irPara(1)"]') || findButtonByText(doc, /1\.\s*Dados|Etapa 1/i, doc.querySelector('main'));
          },
          tipo: 'observe',
          rotuloConfirmar: 'Etapa 1 conferida'
        },
        {
          id: 'wizard-etapa-7',
          titulo: 'Acesse a Etapa 7 — Documentos e Bonificações',
          instrucao: 'Clique na Etapa 7 na barra do assistente para visualizar onde ficam vinculadas as exigências documentais e bonificações ativas.',
          porque: 'Sem vincular bonificações ativas na Etapa 7, a atribuição administrativa de bonificação na ficha da inscrição fica indisponível.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click="irPara(7)"]') || findButtonByText(doc, /7\b.*Doc/i, doc.querySelector('main'));
          },
          tipo: 'click'
        },
        {
          id: 'wizard-etapa-8',
          titulo: 'Acesse a Etapa 8 — Cronograma (Fases e JSON)',
          instrucao: 'Clique na Etapa 8 para acessar o construtor de cronograma, duplicação de fases e importação/exportação em JSON.',
          porque: 'A importação/exportação JSON reaproveita estruturas de cronograma entre certames (sem equivaler à duplicação completa de processo).',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click="irPara(8)"]') || findButtonByText(doc, /8\b.*Crono/i, doc.querySelector('main'));
          },
          tipo: 'click'
        },
        {
          id: 'wizard-etapa-9',
          titulo: 'Acesse a Etapa 9 — Revisão e Publicação',
          instrucao: 'Clique na Etapa 9 para conferir o resumo final de todas as configurações antes de publicar o processo no Portal Público.',
          porque: 'A revisão final evita publicar certames sem editais, ofertas de vagas ou cronograma configurados.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click="irPara(9)"]') || findButtonByText(doc, /9\b.*Revis/i, doc.querySelector('main'));
          },
          tipo: 'click'
        }
      ],
      resumoConclusao: [
        'Você percorreu os marcos críticos do Assistente de 9 Etapas (Dados Gerais, Documentos/Bonificações, Cronograma JSON e Revisão).',
        'A Etapa 7 habilita exigências documentais e bonificações; a Etapa 8 gerencia fases e cronograma em JSON.'
      ]
    },

    'admin-candidato-assistencia': {
      area: 'administrador',
      titulo: 'Modo Assistência e Ações da Ficha do Candidato',
      passos: [
        {
          id: 'assist-abrir-modal',
          titulo: 'Inicie o Modo Assistência na Ficha do Candidato',
          instrucao: 'Clique no botão "Modo Assistência" no cabeçalho da ficha do candidato.',
          porque: 'O Modo Assistência permite prestar suporte formal mantendo sua própria sessão administrativa, sem nunca assumir o login do candidato.',
          selector: '[data-guia-alvo="btn-modo-assistencia"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[x-show="modalAssistenciaAberta"] textarea'));
          }
        },
        {
          id: 'assist-preencher-justificativa',
          titulo: 'Informe a justificativa do atendimento administrativo',
          instrucao: 'Preencha o motivo do atendimento (mínimo de 5 caracteres, ex.: Chamado SUP-000001 — atualização assistida) e clique em "Próximo".',
          porque: 'Todas as edições feitas durante a sessão recebem a marcação em_modo_assistencia = true na Auditoria (LGPD).',
          selector: '[x-show="modalAssistenciaAberta"] textarea',
          tipo: 'input',
          valorDemo: 'Chamado SUP-000001 — atendimento assistido para conferência cadastral do candidato.',
          validar: function (el) {
            const val = String(el.value || '').trim();
            if (val.length < 5) {
              return { ok: false, mensagem: 'Informe a justificativa do atendimento com pelo menos 5 caracteres.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'assist-confirmar-inicio',
          titulo: 'Confirme o início da sessão de assistência',
          instrucao: 'Clique em "Confirmar e Iniciar Assistência" para registrar a sessão auditada.',
          porque: 'No sistema real, ativa o banner âmbar global (até 30 minutos) e registra ADMIN_ASSISTENCIA_CANDIDATO_INICIADA na Auditoria.',
          resolver: function (doc) {
            return findButtonByText(doc, /Confirmar e Iniciar Assistência/i, doc.querySelector('[x-show="modalAssistenciaAberta"]'));
          },
          tipo: 'submit'
        },
        {
          id: 'assist-conferir-recuperar-senha',
          titulo: 'Conheça o fluxo seguro de "Recuperar Senha"',
          instrucao: 'Observe o botão "Recuperar Senha" no cabeçalho: quando o candidato esquece a senha, dispare o link criptografado (30 min) sem nunca solicitar ou definir senha manual.',
          porque: 'O AREMAN nunca exibe senhas ou tokens em texto aberto; se o e-mail estiver errado, corrija-o primeiro na Aba 2.',
          selector: '[data-guia-alvo="btn-recuperar-senha"]',
          tipo: 'observe',
          rotuloConfirmar: 'Fluxo de acesso conferido'
        }
      ],
      resumoConclusao: [
        'Você iniciou o Modo Assistência com justificativa obrigatória sem assumir a conta do candidato.',
        'Todas as ações cadastrais permitidas ficam marcadas com em_modo_assistencia = true na Auditoria.',
        'Para redefinição de acesso, utiliza-se sempre "Recuperar Senha" (link de uso único válido por 30 minutos).'
      ]
    },

    'admin-prova-teorica': {
      area: 'administrador',
      titulo: 'Gestão da Prova Teórica (Resultados, Publicação e Auditoria)',
      passos: [
        {
          id: 'pt-conferir-resultados',
          titulo: 'Confira a aba Resultados da Prova Teórica',
          instrucao: 'Observe a aba "Resultados", onde são conferidas as notas importadas via CSV, ausências e eventuais divergências antes da publicação.',
          porque: 'A importação (CSV) e a conferência prévia são etapas separadas da publicação oficial para evitar exposição de notas inconsistentes.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click="trocarAba(\'resultados\')"]') || findButtonByText(doc, /Resultados/i, doc.querySelector('main'));
          },
          tipo: 'observe',
          rotuloConfirmar: 'Aba Resultados conferida'
        },
        {
          id: 'pt-abrir-publicacao',
          titulo: 'Alterne para a aba Publicação',
          instrucao: 'Clique na aba "Publicação" para acessar o controle de disponibilização das notas aos candidatos.',
          porque: 'Os candidatos só visualizam as notas da Prova Teórica na Área do Candidato após o ato explícito de publicação.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click="trocarAba(\'publicacao\')"]') || findButtonByText(doc, /Publicação/i, doc.querySelector('main'));
          },
          tipo: 'click'
        },
        {
          id: 'pt-abrir-auditoria',
          titulo: 'Confira a trilha na aba Auditoria',
          instrucao: 'Clique na aba "Auditoria" para verificar o histórico de importações, ajustes e publicações da Prova Teórica.',
          porque: 'Toda alteração de nota ou reimportação fica registrada com usuário, data e justificativa para transparência do certame.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click="trocarAba(\'auditoria\')"]') || findButtonByText(doc, /Auditoria/i, doc.querySelector('main'));
          },
          tipo: 'click'
        }
      ],
      resumoConclusao: [
        'Você percorreu as 3 abas operacionais da Prova Teórica: Resultados, Publicação e Auditoria.',
        'Notas importadas em CSV passam por conferência antes de ficarem visíveis ao candidato na aba Publicação.'
      ]
    },

    'admin-avaliacao-distribuicao': {
      area: 'administrador',
      titulo: 'Avaliação Curricular e Motor de Distribuição',
      passos: [
        {
          id: 'av-abrir-aba-distribuicao',
          titulo: 'Acesse a aba Distribuição de Avaliadores',
          instrucao: 'Clique na aba "Distribuição de Avaliadores" para habilitar o Motor de Distribuição e a gestão de bancas.',
          porque: 'A Avaliação Curricular separa configuração de processos/baremas, gestão de notas, distribuição de avaliadores e solicitações de comprovação.',
          resolver: function (doc) {
            return findButtonByText(doc, /Distribuição de Avaliadores/i, doc.querySelector('main'));
          },
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(findButtonByText(doc, /Motor de Distribuição/i, doc.querySelector('main')));
          }
        },
        {
          id: 'av-conferir-motor-distribuicao',
          titulo: 'Identifique o botão "Motor de Distribuição"',
          instrucao: 'Observe o botão "Motor de Distribuição" habilitado no topo da aba para balancear candidatos entre os avaliadores da banca.',
          porque: 'O Motor de Distribuição atribui fichas de forma equilibrada e auditável, respeitando especialidade e status ativo de cada avaliador.',
          resolver: function (doc) {
            return findButtonByText(doc, /Motor de Distribuição/i, doc.querySelector('main'));
          },
          tipo: 'observe',
          rotuloConfirmar: 'Motor conferido'
        },
        {
          id: 'av-abrir-aba-solicitacoes',
          titulo: 'Confira a aba Solicitações de Comprovação',
          instrucao: 'Clique na aba "Solicitações de Comprovação" para acompanhar pedidos de documentos complementares feitos pelos avaliadores.',
          porque: 'Quando a banca solicita comprovação complementar a um candidato, a coordenação acompanha prazos e respostas diretamente nesta aba.',
          resolver: function (doc) {
            return findButtonByText(doc, /Solicitações de Comprovação/i, doc.querySelector('main'));
          },
          tipo: 'click'
        }
      ],
      resumoConclusao: [
        'Você percorreu as abas de Distribuição de Avaliadores (com o Motor de Distribuição) e Solicitações de Comprovação.',
        'O balanceamento automatizado organiza a fila das bancas mantendo rastreabilidade integral.'
      ]
    },

    'admin-recurso-analise': {
      area: 'administrador',
      titulo: 'Tramitação e Julgamento de Recurso Administrativo',
      passos: [
        {
          id: 'rec-abrir-nota-interna',
          titulo: 'Registre uma Nota Interna (restrita à equipe)',
          instrucao: 'Clique no botão de "Nota Interna" para visualizar o canal de anotações restritas à equipe administrativa/banca.',
          porque: 'Notas internas auxiliam a comunicação entre secretaria e banca e nunca ficam visíveis para o candidato.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click*="abrir-modal-nota-interna"]') || findButtonByText(doc, /Nota Interna/i, doc.querySelector('main'));
          },
          tipo: 'click'
        },
        {
          id: 'rec-fechar-nota-ou-conferir',
          titulo: 'Feche o modal de Nota Interna para seguir ao julgamento',
          instrucao: 'Após conferir o formulário de nota interna, feche o modal para retornar à ficha do recurso.',
          porque: 'A decisão oficial do recurso é registrada separadamente no bloco de julgamento formal.',
          resolver: function (doc) {
            return findButtonByText(doc, /Cancelar|Fechar/i, doc.body) || doc.querySelector('button[aria-label*="Fechar"]');
          },
          tipo: 'click'
        },
        {
          id: 'rec-selecionar-decisao',
          titulo: 'Selecione a decisão formal do recurso',
          instrucao: 'Marque a opção "Deferido" no bloco de julgamento formal do recurso.',
          porque: 'A decisão formal define o resultado jurídico do recurso (Deferido, Deferido Parcialmente ou Indeferido) e só se torna pública após a publicação oficial pela gestão.',
          selector: 'input[type="radio"][name="decisao"][value="DEFERIDO"]',
          tipo: 'radio',
          verificarAvanco: function (el) {
            return !!(el && el.checked);
          }
        },
        {
          id: 'rec-conferir-efeitos',
          titulo: 'Confira a regra de restrição até publicação oficial',
          instrucao: 'Observe que a fundamentação é obrigatória e o resultado do recurso permanece restrito até a publicação oficial do resultado dos recursos.',
          porque: 'Efeitos sobre notas, documentos ou classificação são aplicados no módulo de origem com rastreabilidade ao protocolo do recurso.',
          resolver: function (doc) {
            const radio = doc.querySelector('input[type="radio"][name="decisao"][value="DEFERIDO"]');
            return (radio && radio.closest('form')) || doc.querySelector('main');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Regra de julgamento conferida'
        }
      ],
      resumoConclusao: [
        'Você diferenciou Nota Interna (restrita à equipe) do Julgamento Formal do recurso.',
        'A decisão formal exige fundamentação e permanece restrita ao candidato até a publicação oficial.'
      ]
    },

    'admin-apuracao-assistente': {
      area: 'administrador',
      titulo: 'Assistente de Apuração de Resultados (4 Etapas e Simulador)',
      passos: [
        {
          id: 'ap-nome',
          titulo: 'Etapa 1 — Identifique a apuração',
          instrucao: 'Informe um nome claro para a apuração (ex.: Apuração Final — Edital 01/2026) e clique em "Próximo".',
          porque: 'Nomes descritivos diferenciam apurações preliminares, pós-recursos e definitivas no histórico do certame.',
          selector: 'input[x-model="nome"]',
          tipo: 'input',
          valorDemo: 'Apuração Final — Edital nº 01/2026 (Treinamento)',
          validar: function (el) {
            const val = String(el.value || '').trim();
            if (val.length < 5) {
              return { ok: false, mensagem: 'Informe um nome com pelo menos 5 caracteres para a apuração.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'ap-ir-etapa-2',
          titulo: 'Avance para a Etapa 2 — Escopo e Fontes',
          instrucao: 'Clique na Etapa 2 na barra do assistente para configurar os editais incluídos e as fontes de notas.',
          porque: 'Na Etapa 2 você vincula os editais e define a origem da nota teórica e da avaliação curricular.',
          selector: 'button[\\@click="irParaEtapa(2)"]',
          tipo: 'click'
        },
        {
          id: 'ap-ir-etapa-3',
          titulo: 'Avance para a Etapa 3 — Regras, Pesos e Simulador',
          instrucao: 'Clique na Etapa 3 para conferir pesos (ex.: 90% teórica / 10% curricular), normalização, teto, bonificação e o Simulador em tempo real.',
          porque: 'O Simulador permite testar o cálculo matemático (paridade BCMath) antes de processar a classificação oficial.',
          selector: 'button[\\@click="irParaEtapa(3)"]',
          tipo: 'click'
        },
        {
          id: 'ap-ir-etapa-4',
          titulo: 'Avance para a Etapa 4 — Diagnóstico (7 Grupos)',
          instrucao: 'Clique na Etapa 4 para visualizar o diagnóstico pré-processamento dividido em 7 grupos de verificação.',
          porque: 'O diagnóstico antecipa inconsistências (notas faltantes, avaliações em aberto ou bonificações pendentes) antes da execução.',
          selector: 'button[\\@click="irParaEtapa(4)"]',
          tipo: 'click'
        }
      ],
      resumoConclusao: [
        'Você percorreu as 4 etapas do Assistente de Apuração: Identificação, Escopo/Fontes, Regras/Simulador e Diagnóstico.',
        'Conferir o Simulador na Etapa 3 e o Diagnóstico na Etapa 4 previne erros de cálculo e retrabalho.'
      ]
    },

    'admin-apuracao-operacao': {
      area: 'administrador',
      titulo: 'Validação e Reabertura Formal de Apuração',
      passos: [
        {
          id: 'apop-abrir-validacao',
          titulo: 'Inspecione a validação/diagnóstico da apuração',
          instrucao: 'Clique no botão de validação/diagnóstico da primeira apuração para conferir sua integridade.',
          porque: 'Antes de fechar ou reprocessar uma apuração, a validação verifica se houve alterações posteriores (hash SHA-256) que a tornaram DESATUALIZADA.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click*="abrir-modal-validacao"]');
          },
          tipo: 'click'
        },
        {
          id: 'apop-fechar-validacao',
          titulo: 'Feche o diagnóstico para testar a Reabertura Formal',
          instrucao: 'Clique no botão de fechar ("X") do modal de validação para retornar à lista de apurações.',
          porque: 'Apurações já fechadas ficam protegidas contra reprocessamento acidental e exigem reabertura formal auditada.',
          resolver: function (doc) {
            return doc.querySelector('[x-show="modalValidacaoAberto"] button[\\@click*="modalValidacaoAberto = false"]') || findButtonByText(doc, /^Fechar$|Cancelar/i, doc.querySelector('[x-show="modalValidacaoAberto"]') || doc.body);
          },
          tipo: 'click'
        },
        {
          id: 'apop-abrir-reabertura',
          titulo: 'Conheça o fluxo de Reabertura Formal',
          instrucao: 'Clique no botão de "Reabrir" da apuração fechada (#438) para visualizar a exigência de justificativa auditada.',
          porque: 'O fechamento da apuração é independente da publicação no Portal Público; reabrir uma apuração fechada exige justificativa formal registrada em Auditoria.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click*="abrir-modal-reabertura"]');
          },
          tipo: 'click'
        }
      ],
      resumoConclusao: [
        'Você aprendeu a conferir o diagnóstico de integridade de uma apuração e acionar o fluxo de Reabertura Formal.',
        'Alterações posteriores em notas ou bonificações marcam a apuração como DESATUALIZADA até novo processamento.'
      ]
    },

    'admin-resultados-item': {
      area: 'administrador',
      titulo: 'Resultados e Classificação por Item (Presets e Colunas)',
      passos: [
        {
          id: 'res-preset-avaliadas',
          titulo: 'Aplique o preset "Somente Avaliadas"',
          instrucao: 'Clique no botão de modelo rápido "Somente Avaliadas" para filtrar apenas inscrições já pontuadas.',
          porque: 'Os presets aplicam simultaneamente filtros de situação e seleção recomendada de colunas para análises recorrentes.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click*="aplicarModelo(\'avaliadas\'"]');
          },
          tipo: 'click'
        },
        {
          id: 'res-preset-pendentes',
          titulo: 'Alterne para o preset "Pendentes"',
          instrucao: 'Clique no preset "Pendentes" para isolar inscrições que ainda aguardam avaliação.',
          porque: 'Permite à coordenação monitorar gargalos de correção sem misturar itens já concluídos (nota 0,00 vs "—" pendente).',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click*="aplicarModelo(\'pendentes\'"]');
          },
          tipo: 'click'
        },
        {
          id: 'res-abrir-colunas',
          titulo: 'Personalize as colunas exibidas e exportadas',
          instrucao: 'Clique no botão "Colunas" para abrir o seletor de campos do relatório.',
          porque: 'As colunas marcadas determinam exatamente quais campos serão incluídos na visualização em tela e nas exportações PDF/XLSX.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click*="modalColunasAberto = true"]') || findButtonByText(doc, /Colunas/i, doc.querySelector('main'));
          },
          tipo: 'click'
        },
        {
          id: 'res-aplicar-colunas',
          titulo: 'Aplique a seleção de colunas',
          instrucao: 'Clique em "Aplicar" no modal de colunas para atualizar a grade do relatório.',
          porque: 'A configuração personalizada agiliza conferências por programa, instituição ou avaliador antes de exportar.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click="aplicarColunas()"]') || findButtonByText(doc, /Aplicar/i, doc.body);
          },
          tipo: 'click'
        }
      ],
      resumoConclusao: [
        'Você utilizou presets rápidos (Avaliadas e Pendentes) e personalizou as colunas do relatório.',
        'Lembre-se da diferença visual: "0,00" indica nota zero atribuída, enquanto "—" indica item ainda não avaliado.'
      ]
    },

    'admin-publicacoes-gestao': {
      area: 'administrador',
      titulo: 'Gestão e Desativação Auditada de Publicações Oficiais',
      passos: [
        {
          id: 'pub-buscar-ato',
          titulo: 'Localize uma publicação oficial pela busca',
          instrucao: 'Digite "Edital" no campo de pesquisa para filtrar os atos publicados e clique em "Próximo".',
          porque: 'Em certames com múltiplos editais, retificações e resultados, a busca textual localiza rapidamente o ato exato.',
          selector: 'input[placeholder*="Buscar por título"]',
          tipo: 'input',
          valorDemo: 'Edital',
          validar: function (el) {
            if (String(el.value || '').trim().length < 2) {
              return { ok: false, mensagem: 'Digite pelo menos 2 caracteres (ex.: Edital) para filtrar.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'pub-abrir-desativar',
          titulo: 'Acione a desativação de um ato publicado',
          instrucao: 'Clique no botão "Desativar" em uma publicação ativa para abrir o modal de justificativa.',
          porque: 'Publicações oficiais não são apagadas do histórico; quando necessário retirar do Portal Público, realiza-se a desativação auditada.',
          resolver: function (doc) {
            return findButtonByText(doc, /Desativar/i, doc.querySelector('main'));
          },
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[x-show="modalDesativar"] textarea'));
          }
        },
        {
          id: 'pub-justificativa-desativar',
          titulo: 'Preencha o motivo da desativação',
          instrucao: 'Informe a justificativa administrativa (mínimo de 5 caracteres) e clique em "Próximo".',
          porque: 'O motivo fica registrado na Auditoria e preserva a rastreabilidade de todos os atos oficiais do certame.',
          selector: '[x-show="modalDesativar"] textarea',
          tipo: 'input',
          valorDemo: 'Substituído por retificação oficial publicada pela comissão organizadora.',
          validar: function (el) {
            if (String(el.value || '').trim().length < 5) {
              return { ok: false, mensagem: 'Informe a justificativa com pelo menos 5 caracteres.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'pub-confirmar-desativar',
          titulo: 'Confirme a desativação e confira o reflexo nos KPIs',
          instrucao: 'Clique em "Confirmar Desativação" para retirar o ato do Portal Público mantendo o histórico.',
          porque: 'O status muda imediatamente para Inativa e os contadores de publicações ativas/inativas são atualizados.',
          resolver: function (doc) {
            return findButtonByText(doc, /Confirmar Desativação/i, doc.querySelector('[x-show="modalDesativar"]'));
          },
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Você filtrou os atos oficiais e executou uma desativação auditada com justificativa obrigatória.',
        'O histórico da publicação permanece preservado no painel, sendo apenas retirada a exibição no Portal Público.'
      ]
    },

    'admin-suporte-atendimento': {
      area: 'administrador',
      titulo: 'Atendimento e Resposta em Chamado de Suporte',
      passos: [
        {
          id: 'sup-conferir-chamado',
          titulo: 'Confira o protocolo e contexto do chamado',
          instrucao: 'Observe os dados do chamado (protocolo SUP-000001, categoria, candidato e histórico de mensagens) antes de responder.',
          porque: 'Identificar corretamente o candidato e a inscrição vinculada evita respostas genéricas ou intervenções no protocolo errado.',
          resolver: function (doc) {
            return doc.querySelector('main .bg-surface-container-lowest, main .bg-white');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Chamado conferido'
        },
        {
          id: 'sup-escrever-resposta',
          titulo: 'Redija a resposta oficial ao candidato',
          instrucao: 'Digite uma orientação objetiva no campo de resposta do chamado (mínimo de 10 caracteres) e clique em "Próximo".',
          porque: 'A resposta fica registrada no histórico do chamado e gera notificação ao candidato na Área do Candidato.',
          resolver: function (doc) {
            return doc.querySelector('main textarea');
          },
          tipo: 'input',
          valorDemo: 'Olá. Conferimos o protocolo INS-2026-DEMO01 e regularizamos a solicitação conforme orientações do edital.',
          validar: function (el) {
            if (String(el.value || '').trim().length < 10) {
              return { ok: false, mensagem: 'Digite uma resposta objetiva com pelo menos 10 caracteres.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'sup-enviar-resposta',
          titulo: 'Envie a resposta no chamado',
          instrucao: 'Clique no botão de envio para registrar a resposta no atendimento.',
          porque: 'Mantém todo o atendimento centralizado no protocolo oficial, dispensando trocas informais sem rastreabilidade.',
          resolver: function (doc) {
            const ta = doc.querySelector('main textarea');
            const form = ta && ta.closest('form');
            return (form && form.querySelector('button[type="submit"]')) || doc.querySelector('main button[type="submit"]');
          },
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Você conferiu o protocolo do chamado e registrou uma resposta formal rastreável.',
        'Lembre-se: iniciar assistência dentro do chamado registra auditoria do suporte, mas alterações cadastrais exigem abrir a Ficha do Candidato.'
      ]
    },

    'admin-config-emails': {
      area: 'administrador',
      titulo: 'Central de E-mails e Notificações (Configurações)',
      passos: [
        {
          id: 'cfg-abrir-aba-emails',
          titulo: 'Acesse a aba E-mails e Notificações',
          instrucao: 'Clique na aba "E-mails e Notificações" nas Configurações do Sistema.',
          porque: 'Esta aba centraliza todos os gatilhos transacionais em 9 categorias, deixando claro o que envia e-mail automático e o que atua apenas no Sino.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click="trocarAba(\'emails\')"]') || findButtonByText(doc, /E-mails/i, doc.querySelector('main'));
          },
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('#tab-container-emails'));
          }
        },
        {
          id: 'cfg-filtrar-seguranca',
          titulo: 'Filtre os eventos essenciais de Segurança',
          instrucao: 'Clique no filtro "Segurança" para visualizar os 3 gatilhos críticos que nunca devem ser desativados sem avaliação.',
          porque: 'Verificação de e-mail, recuperação de senha e 2FA garantem o acesso dos usuários e operam na reserva prioritária.',
          resolver: function (doc) {
            return findButtonByText(doc, /^Segurança/i, doc.querySelector('#tab-container-emails'));
          },
          tipo: 'click'
        },
        {
          id: 'cfg-buscar-reenvio',
          titulo: 'Localize o evento REENVIO_SOLICITADO',
          instrucao: 'Volte para "Todos" e pesquise por "REENVIO_SOLICITADO" no campo de busca (ou clique em "Mostrar para mim").',
          porque: 'A busca localiza rapidamente qualquer gatilho específico entre as 9 categorias para conferência de status ou prévia.',
          selector: '#tab-container-emails input[placeholder*="Buscar por nome"]',
          tipo: 'input',
          valorDemo: 'REENVIO_SOLICITADO',
          antesDeExibir: function (doc) {
            const todosBtn = findButtonByText(doc, /^Todos/i, doc.querySelector('#tab-container-emails'));
            if (todosBtn) todosBtn.click();
          },
          validar: function (el) {
            if (!/reenvio/i.test(String(el.value || ''))) {
              return { ok: false, mensagem: 'Digite "REENVIO_SOLICITADO" para localizar o gatilho de reenvio documental.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'cfg-alternar-toggle-reenvio',
          titulo: 'Teste a ativação independente de REENVIO_SOLICITADO',
          instrucao: 'Clique no interruptor do cartão REENVIO_SOLICITADO para observar a independência em relação à recusa definitiva (DOCUMENTO_PENDENTE).',
          porque: 'Na REV-003 Onda 1, Solicitar Reenvio e Recusa Documental possuem controles totalmente independentes.',
          selector: 'input[data-toggle-evento="REENVIO_SOLICITADO"]',
          tipo: 'click'
        },
        {
          id: 'cfg-abrir-previa-email',
          titulo: 'Visualize a prévia institucional (LGPD)',
          instrucao: 'Clique no botão de prévia do cartão REENVIO_SOLICITADO para conferir o modelo de e-mail com CPF mascarado.',
          porque: 'A prévia permite validar assunto, texto institucional e mascaramento LGPD (***.456.***-00) sem disparar e-mails reais.',
          selector: '[data-evento-card="REENVIO_SOLICITADO"] button[title*="prévia"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return /Prévia do E-mail Institucional/i.test(doc.body.innerText || '');
          }
        }
      ],
      resumoConclusao: [
        'Você explorou a Central de E-mails e Notificações (9 categorias, filtros de Segurança e busca).',
        'Confirmou a independência entre REENVIO_SOLICITADO e recusa definitiva e inspecionou a prévia institucional com CPF mascarado.'
      ]
    },

    'admin-config-integracoes': {
      area: 'administrador',
      titulo: 'Configurações do Sistema — Integrações',
      passos: [
        {
          id: 'cfg-int-abrir-aba',
          titulo: 'Acesse a aba Integrações',
          instrucao: 'Clique na aba "Integrações" no topo das Configurações do Sistema.',
          porque: 'É nesta aba que você gerencia PagBank, SendPulse, SMTP Padrão, Google reCAPTCHA v3 e Cloudflare CDN.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click*="integracoes"]') || findButtonByText(doc, /Integrações/i, doc.querySelector('main'));
          },
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('#tab-container-integracoes [data-card-sendpulse]'));
          }
        },
        {
          id: 'cfg-int-testar-sp',
          titulo: 'Execute Testar Conexão no SendPulse',
          instrucao: 'No cartão do SendPulse, clique em "Testar Conexão" para verificar credenciais sem enviar e-mail real.',
          porque: 'O teste valida credenciais e conectividade (ou libera a verificação após bloqueio de IP) sem gerar mensagens para candidatos.',
          selector: '[data-btn-testar-sendpulse]',
          tipo: 'click'
        },
        {
          id: 'cfg-int-ajustar-limites',
          titulo: 'Abra a aba Limites e Reserva Prioritária',
          instrucao: 'Clique em "Ajustar Limites" no cartão SendPulse para abrir diretamente a aba de cotas e reserva.',
          porque: 'Definir limites manuais menores ou iguais aos do plano e proteger vagas na Reserva Prioritária evita que campanhas bloqueiem códigos de acesso.',
          selector: '[data-btn-ajustar-limites]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return /Reserva Prioritária/i.test(doc.body.innerText || '');
          }
        },
        {
          id: 'cfg-int-aba-webhook',
          titulo: 'Confira a aba Webhook no modal do SendPulse',
          instrucao: 'Clique na aba "Webhook" do modal do SendPulse para inspecionar a URL canônica e as credenciais de assinatura.',
          porque: 'O webhook atualiza automaticamente eventos posteriores ao aceite (delivered, open, click, bounce e spam) com validação de segredo.',
          resolver: function (doc) {
            return doc.querySelector('[data-modal-sendpulse] [data-sendpulse-tab="webhook"]') || findButtonByText(doc, /Webhook/i, doc.querySelector('[data-modal-sendpulse]') || doc.body);
          },
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return /Secret Key do Webhook|Token de Autenticação/i.test(doc.body.innerText || '');
          }
        },
        {
          id: 'cfg-int-abrir-smtp',
          titulo: 'Confira o provedor SMTP Padrão e seu papel',
          instrucao: 'Clique em "Configurar" no cartão SMTP Padrão (ou use "Mostrar para mim") para verificar a contingência secundária.',
          porque: 'Quando ativo como Secundário, o SMTP Padrão possui sua própria identidade de remetente e assume apenas falhas elegíveis ou cota geral esgotada.',
          selector: '[data-btn-configurar-smtp]',
          tipo: 'click',
          antesDeExibir: function (doc) {
            const fecharModalSp = doc.querySelector('[data-modal-sendpulse] button[aria-label="Fechar"]');
            if (fecharModalSp && isVisible(fecharModalSp)) fecharModalSp.click();
          },
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('#smtp_padrao_host'));
          }
        }
      ],
      resumoConclusao: [
        'Você acessou a aba Integrações e validou a conexão do SendPulse sem disparar envios reais.',
        'Explorou as abas Limites (com Reserva Prioritária) e Webhook no modal do SendPulse, além da configuração independente do SMTP Padrão.'
      ]
    },

    'admin-config-cloudflare': {
      area: 'administrador',
      titulo: 'Configuração Assistida e Diagnóstico — Cloudflare CDN',
      passos: [
        {
          id: 'cf-abrir-modal',
          titulo: 'Abra o modal da integração Cloudflare CDN',
          instrucao: 'No cartão "Cloudflare CDN" (aba Integrações), clique em "Configurar".',
          porque: 'Toda a configuração, políticas de cache, automações, proteções estruturais e diagnósticos da Cloudflare ficam centralizados neste modal de 5 abas.',
          selector: '[data-btn-configurar-cloudflare]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[data-modal-cloudflare]'));
          }
        },
        {
          id: 'cf-instrucoes-token',
          titulo: 'Confira como gerar o API Token com escopo mínimo',
          instrucao: 'Na seção "1. Token de acesso (Bearer)", clique em "Como configurar o API Token" para expandir o guia rápido.',
          porque: 'O AREMAN usa um API Token personalizado (nunca Global API Key) com Cache Purge obrigatório e Zone:Read recomendado para localização automática.',
          selector: '[data-cf-toggle-instrucoes-token]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return /Create Custom Token/i.test(doc.querySelector('[data-cf-secao-token]')?.innerText || '');
          }
        },
        {
          id: 'cf-localizar-zona',
          titulo: 'Execute a identificação assistida da zona',
          instrucao: 'Na seção "2. Identificação da zona", clique em "Validar token e localizar zona" para preencher Zone ID, Account ID, plano e status automaticamente.',
          porque: 'O fluxo assistido evita erros de preenchimento manual e impede confundir Account ID com Zone ID.',
          selector: '[data-cf-btn-localizar-zona]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[data-cf-readonly-zone-id]'));
          }
        },
        {
          id: 'cf-conferir-resultado',
          titulo: 'Confira o Zone ID identificado automaticamente',
          instrucao: 'Observe o painel "Resultado da identificação" com Zone ID somente leitura e botão Copiar, depois clique em "Hostname autorizado" para avançar.',
          porque: 'Após a busca assistida, o painel expande automaticamente com zona, Zone ID, Account ID, plano, status e link contextual.',
          selector: '[data-cf-input-hostname]',
          tipo: 'click'
        },
        {
          id: 'cf-abrir-manual',
          titulo: 'Conheça a Configuração manual avançada e o guia de Zone ID',
          instrucao: 'Clique em "Configuração manual avançada" para expandir os campos manuais e o guia visual de diferença entre ID da Zona e ID da conta.',
          porque: 'Mesmo tokens sem permissão Zone:Read continuam funcionando ao informar o Zone ID manualmente com proteção contra inserção do Account ID.',
          selector: '[data-cf-toggle-manual]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[data-cf-input-zone-id]'));
          }
        },
        {
          id: 'cf-aba-cache',
          titulo: 'Consulte a matriz de políticas na aba Cache',
          instrucao: 'Clique na aba "Cache" no topo do modal.',
          porque: 'A matriz separa claramente o que é recomendado, o que o AREMAN aplica nos cabeçalhos HTTP e o que precisa de conferência nas Cache Rules da Cloudflare.',
          selector: '[data-cf-tab="cache"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return /Editais/i.test(doc.querySelector('[data-modal-cloudflare]')?.innerText || '');
          }
        },
        {
          id: 'cf-aba-automacao',
          titulo: 'Revise os eventos de invalidação na aba Automação',
          instrucao: 'Clique na aba "Automação" para conferir os grupos opcionais e a regra obrigatória de revogação.',
          porque: 'A revogação ou exclusão de editais, publicações oficiais e mídias sempre bloqueia a origem e dispara purga prioritária obrigatória.',
          selector: '[data-cf-tab="automacao"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return /Regra obrigatória de segurança/i.test(doc.querySelector('[data-modal-cloudflare]')?.innerText || '');
          }
        },
        {
          id: 'cf-aba-seguranca',
          titulo: 'Confira as 8 proteções permanentes na aba Segurança',
          instrucao: 'Clique na aba "Segurança".',
          porque: 'Bloqueio de cache privado, restrição ao hostname, proibição de purge_everything e preservação de SHA-256 são estruturais e permanentes.',
          selector: '[data-cf-tab="seguranca"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return /Proibição de purga global/i.test(doc.querySelector('[data-modal-cloudflare]')?.innerText || '');
          }
        },
        {
          id: 'cf-salvar-config',
          titulo: 'Salve as alterações antes de diagnosticar',
          instrucao: 'Clique em "Salvar Configurações" no rodapé do modal para consolidar os dados da simulação.',
          porque: 'Quando parâmetros de conexão mudam, o AREMAN invalida o diagnóstico anterior e exige nova validação dos parâmetros salvos.',
          selector: '[data-cf-btn-salvar]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return /salvas no ambiente demonstrativo/i.test(doc.querySelector('[data-cf-feedback]')?.innerText || '');
          }
        },
        {
          id: 'cf-aba-testar',
          titulo: 'Abra a aba Testar e execute o diagnóstico sem purga',
          instrucao: 'Clique na aba "Testar" no topo do modal.',
          porque: 'A aba Testar separa o diagnóstico seguro (9 verificações independentes sem purga silenciosa) da purga de teste explícita.',
          selector: '[data-cf-tab="testar"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[data-cf-btn-testar-conexao]'));
          }
        },
        {
          id: 'cf-executar-diagnostico',
          titulo: 'Execute Testar Conexão (9 verificações independentes)',
          instrucao: 'Clique em "Testar Conexão" para validar token, conectividade, zona e cabeçalhos sem disparar purga.',
          porque: 'O teste exibe cada verificação separadamente e deixa "Autorização de purga" como "Não testado" até o teste explícito.',
          selector: '[data-cf-btn-testar-conexao]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return /Diagnóstico concluído/i.test(doc.querySelector('[data-cf-feedback]')?.innerText || '');
          }
        },
        {
          id: 'cf-executar-purga-teste',
          titulo: 'Comprove a permissão com a Purga de Teste Explícita',
          instrucao: 'Clique em "Executar purga de teste" para validar a permissão Cache Purge em uma única URL pública (ex.: /sitemap.xml).',
          porque: 'Somente após essa purga controlada o sistema confirma "Autorização de purga: Autorizado" e promove o status para Operacional.',
          selector: '[data-cf-btn-purga-teste]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return /Operacional/i.test(doc.querySelector('[data-cf-modal-status]')?.innerText || '');
          }
        }
      ],
      resumoConclusao: [
        'Você percorreu o fluxo completo de configuração assistida, políticas de cache, automação, segurança e diagnóstico da Cloudflare CDN.',
        'Validou as 9 verificações independentes sem purga silenciosa e comprovou a permissão Cache Purge com a purga de teste controlada.'
      ]
    },

    'admin-emails-fila-falhas': {
      area: 'administrador',
      titulo: 'Monitoramento da Fila, Painel de Consumo e Resultado Incerto',
      passos: [
        {
          id: 'fila-abrir-aba',
          titulo: 'Abra a aba Fila, histórico e falhas',
          instrucao: 'Clique na aba "Fila, histórico e falhas" no topo de E-mails e Campanhas.',
          porque: 'Esta área concentra o Painel de Consumo SendPulse em tempo real, os envios aguardando processamento, o histórico aceito e as falhas.',
          selector: 'a[data-module-tab="fila"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[data-painel-consumo-sendpulse]'));
          }
        },
        {
          id: 'fila-subaba-falhas',
          titulo: 'Acesse a sub-aba Falhas e Incertos',
          instrucao: 'Clique no botão "Falhas e Incertos" para isolar mensagens que exigem atenção operacional.',
          porque: 'É fundamental distinguir FALHA (que permite usar Retomar após corrigir a causa) de INCERTO (bloqueado por risco de duplicidade).',
          resolver: function (doc) {
            return findButtonByText(doc, /Falhas e Incertos/i, doc.querySelector('[data-tab-panel="fila"]'));
          },
          tipo: 'click'
        },
        {
          id: 'fila-detalhes-incerto',
          titulo: 'Inspecione um envio com status INCERTO',
          instrucao: 'Clique em "Detalhes" no registro com status INCERTO para analisar a linha do tempo e o bloqueio de reenvio.',
          porque: 'Em timeout após início da transmissão, o provedor pode já ter aceitado a mensagem; reenviar automaticamente causaria duplicidade.',
          resolver: function (doc) {
            const linhas = Array.from(doc.querySelectorAll('[data-tab-panel="fila"] tbody tr'));
            const linhaIncerto = linhas.find(tr => /INCERTO/i.test(tr.textContent || ''));
            return linhaIncerto ? findButtonByText(doc, /Detalhes/i, linhaIncerto) : findButtonByText(doc, /Detalhes/i, doc.querySelector('[data-tab-panel="fila"]'));
          },
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return /Atenção — Resultado Incerto/i.test(doc.body.innerText || '');
          }
        },
        {
          id: 'fila-atualizar-eventos',
          titulo: 'Consulte Atualizar eventos do provedor',
          instrucao: 'Feche os detalhes ou clique diretamente em "Atualizar eventos do provedor" na barra superior da tabela (ou use "Mostrar para mim").',
          porque: 'Quando o webhook ainda não recebeu um retorno, a consulta sob demanda busca o status mais recente na API do provedor.',
          resolver: function (doc) {
            return findButtonByText(doc, /Atualizar eventos do provedor/i, doc.querySelector('[data-tab-panel="fila"]'));
          },
          tipo: 'click',
          antesDeExibir: function (doc) {
            const fecharBtn = findButtonByText(doc, /^Fechar$/i, doc.body);
            if (fecharBtn && isVisible(fecharBtn)) fecharBtn.click();
          }
        },
        {
          id: 'fila-processar-simulado',
          titulo: 'Execute Processar Fila manualmente (até 15)',
          instrucao: 'Volte para a sub-aba "Fila" e clique em "Processar Fila (até 15)" para simular o escoamento respeitando prioridade e cota.',
          porque: 'O processamento manual atende até 15 registros elegíveis por lote, priorizando mensagens CRITICA e ALTA antes de campanhas.',
          resolver: function (doc) {
            return findButtonByText(doc, /Processar Fila/i, doc.querySelector('[data-tab-panel="fila"]'));
          },
          tipo: 'click',
          antesDeExibir: function (doc) {
            const subFila = findButtonByText(doc, /^Fila\s*\(/i, doc.querySelector('[data-tab-panel="fila"]'));
            if (subFila) subFila.click();
          }
        }
      ],
      resumoConclusao: [
        'Você consultou o Painel de Consumo SendPulse (janela móvel de 60 min, dia UTC e Reserva Prioritária).',
        'Aprendeu a diferenciar FALHA de INCERTO, consultar a linha do tempo de logs_email e processar um lote manual simulado com segurança.'
      ]
    },

    'admin-emails-campanha-segmentada': {
      area: 'administrador',
      titulo: 'Criação de Campanha Segmentada e Revisão Obrigatória',
      passos: [
        {
          id: 'camp-abrir-modal',
          titulo: 'Inicie uma Nova campanha',
          instrucao: 'Certifique-se de estar na aba "Campanhas" e clique no botão "Nova campanha" no topo.',
          porque: 'O assistente em 3 etapas separa redação do conteúdo, cálculo de audiência elegível e confirmação consciente antes de enfileirar.',
          resolver: function (doc) {
            return findButtonByText(doc, /Nova campanha/i, doc.querySelector('main'));
          },
          tipo: 'click',
          antesDeExibir: function (doc) {
            const abaCamp = doc.querySelector('a[data-module-tab="campanhas"]');
            if (abaCamp) abaCamp.click();
          },
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('#formNovaCampanha input[name="nome"]'));
          }
        },
        {
          id: 'camp-preencher-nome',
          titulo: 'Informe o nome e o conteúdo da campanha',
          instrucao: 'Preencha o nome da campanha (ex.: "Aviso Simulado — Documentação") e confirme assunto e mensagem (ou use "Mostrar para mim").',
          porque: 'Definir corretamente a finalidade (INFORMATIVA respeita opt-out; OPERACIONAL aplica-se a comunicações necessárias) orienta a elegibilidade.',
          resolver: function (doc) {
            return doc.querySelector('#formNovaCampanha input[name="nome"], #formNovaCampanha input[x-model="form.nome"]');
          },
          tipo: 'input',
          valorDemo: 'Aviso Simulado — Cronograma',
          antesDeExibir: function (doc) {
            const assunto = doc.querySelector('#formNovaCampanha input[x-model="form.assunto"]');
            const corpo = doc.querySelector('#formNovaCampanha textarea[x-model="form.corpo"]');
            if (assunto && !assunto.value) {
              assunto.value = '[AREMAM] Atualização de cronograma';
              assunto.dispatchEvent(new Event('input', { bubbles: true }));
            }
            if (corpo && !corpo.value) {
              corpo.value = 'Prezado(a) {{nome}}, confira os novos horários no portal ({{url}}).';
              corpo.dispatchEvent(new Event('input', { bubbles: true }));
            }
          },
          validar: function (el) {
            if (!String(el.value || '').trim()) {
              return { ok: false, mensagem: 'Informe um nome para identificar a campanha.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'camp-ir-etapa2',
          titulo: 'Avance para Segmentação e Audiência (Etapa 2)',
          instrucao: 'Clique em "Continuar" para passar aos filtros de público e cálculo em tempo real.',
          porque: 'Os filtros combinam Processo, Edital, Status da Inscrição ou destinatário individual por interseção, com teto de 5.000 destinatários.',
          selector: '[data-btn-campanha-etapa1]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('#formNovaCampanha select[name="processo_id"]'));
          }
        },
        {
          id: 'camp-ir-etapa3',
          titulo: 'Avance para Revisão, Agendamento e Confirmação',
          instrucao: 'Clique em "Continuar para Revisão" após conferir a estimativa de audiência.',
          porque: 'Na Etapa 3 você pode enviar um e-mail de teste, agendar data/hora UTC ou salvar rascunho antes de autorizar a criação da fila.',
          selector: '[data-btn-campanha-etapa2]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('#formNovaCampanha input[x-model="confirmarRevisao"]')) || /Confirmo que revisei/i.test(doc.body.innerText || '');
          }
        }
      ],
      resumoConclusao: [
        'Você percorreu o fluxo seguro de criação de campanha: Conteúdo -> Segmentação com teto de 5.000 -> Revisão explícita.',
        'Campanhas confirmadas são enfileiradas para processamento assíncrono em prioridade BAIXA e nunca consomem a Reserva Prioritária.'
      ]
    },

    'admin-emails-templates': {
      area: 'administrador',
      titulo: 'Edição de Templates, Variáveis Canônicas e Histórico de Versões',
      passos: [
        {
          id: 'tpl-abrir-aba',
          titulo: 'Acesse a aba Templates',
          instrucao: 'Clique na aba "Templates" em E-mails e Campanhas.',
          porque: 'Aqui ficam os 40 templates centrais de eventos e modelos de campanha, com editor visual, prévia LGPD e versionamento.',
          selector: 'a[data-module-tab="templates"]',
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return isVisible(doc.querySelector('[data-tab-panel="templates"]'));
          }
        },
        {
          id: 'tpl-abrir-editor',
          titulo: 'Abra o editor de um modelo',
          instrucao: 'Clique em "Editar modelo e versões" no primeiro cartão exibido.',
          porque: 'O editor permite ajustar assunto e conteúdo com inserção segura apenas das 31 variáveis canônicas suportadas.',
          resolver: function (doc) {
            return findButtonByText(doc, /Editar modelo e versões/i, doc.querySelector('[data-tab-panel="templates"]'));
          },
          tipo: 'click',
          verificarAvanco: function (_el, doc) {
            return /Histórico de Versões/i.test(doc.body.innerText || '');
          }
        },
        {
          id: 'tpl-inserir-variavel',
          titulo: 'Insira uma variável canônica e confira a prévia',
          instrucao: 'Clique em um botão de variável (ex.: {{protocolo}}) para inseri-la no corpo e observar a prévia com CPF mascarado logo abaixo.',
          porque: 'Variáveis desconhecidas bloqueiam o salvamento; variáveis reconhecidas sem valor no contexto ficam vazias e o CPF é automaticamente mascarado.',
          resolver: function (doc) {
            return findButtonByText(doc, /\{\{protocolo\}\}/i, doc.body);
          },
          tipo: 'click'
        },
        {
          id: 'tpl-salvar-versao',
          titulo: 'Salve para registrar uma nova versão no histórico',
          instrucao: 'Clique em "Salvar nova versão" para gravar a edição e incrementar o histórico de versões.',
          porque: 'O histórico guarda o snapshot anterior para consulta e cópia manual; registros já enfileirados antes da edição mantêm o texto congelado.',
          resolver: function (doc) {
            return findButtonByText(doc, /Salvar nova versão/i, doc.body);
          },
          tipo: 'click'
        }
      ],
      resumoConclusao: [
        'Você abriu um modelo central, inseriu variável canônica e verificou a prévia automática com proteção LGPD de CPF.',
        'Também confirmou como o salvamento gera nova versão histórica preservando versões anteriores para cópia no editor.'
      ]
    }
  };
})();

/**
 * Manual AREMAN — Roteiros Declarativos de Treinamento Guiado (Área do Candidato)
 * Carregado sob demanda pelo adaptador-tela.js apenas em demonstrações com ?guia=cand-*
 * Linguagem acessível ao candidato, sem jargões técnicos internos e sem duplicação de HTML.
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

  window.AREMAN_ROTEIROS_GUIADOS = Object.assign(window.AREMAN_ROTEIROS_GUIADOS || {}, {
    /* 1. Criar cadastro */
    'cand-cadastro': {
      area: 'candidato',
      titulo: 'Criar Conta no AREMAN',
      passos: [
        {
          id: 'cad-cpf',
          titulo: 'Informe um CPF válido (use o CPF fictício)',
          instrucao: 'Digite o CPF demonstrativo 123.456.789-09 no campo CPF e clique em "Confirmar passo".',
          porque: 'Seu CPF é a chave principal de identificação no processo seletivo. Após o cadastro, ele fica protegido contra edição direta.',
          selector: '#cpf',
          tipo: 'input',
          valorDemo: '123.456.789-09',
          validar: function (el) {
            const d = String(el.value || '').replace(/\D/g, '');
            if (d.length !== 11) {
              return { ok: false, mensagem: 'Informe os 11 dígitos do CPF fictício (123.456.789-09).' };
            }
            return { ok: true };
          }
        },
        {
          id: 'cad-nome',
          titulo: 'Preencha seu nome completo',
          instrucao: 'Informe nome e sobrenome no campo Nome Completo (ex.: Mariana Souza Oliveira) e clique em "Confirmar passo".',
          porque: 'O nome completo constará no comprovante de inscrição, listas oficiais e resultados publicados.',
          selector: '#nome_completo',
          tipo: 'input',
          valorDemo: 'Mariana Souza Oliveira',
          validar: function (el) {
            const parts = String(el.value || '').trim().split(/\s+/).filter(Boolean);
            if (parts.length < 2) {
              return { ok: false, mensagem: 'Informe nome e sobrenome completos.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'cad-email',
          titulo: 'Informe seu e-mail principal',
          instrucao: 'Digite um endereço de e-mail válido (ex.: mariana.demo@areman.exemplo.br) e clique em "Confirmar passo".',
          porque: 'O código de confirmação de 6 dígitos, avisos de pendências e links de recuperação de senha são enviados para este e-mail.',
          selector: '#email',
          tipo: 'input',
          valorDemo: 'mariana.demo@areman.exemplo.br',
          validar: function (el) {
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(el.value || '').trim())) {
              return { ok: false, mensagem: 'Informe um endereço de e-mail válido.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'cad-telefone',
          titulo: 'Informe um telefone com DDD',
          instrucao: 'Preencha o campo Telefone com DDD (ex.: (92) 99999-0001) e clique em "Confirmar passo".',
          porque: 'O telefone permite contato rápido da coordenação em caso de orientações urgentes do certame.',
          selector: '#telefone',
          tipo: 'input',
          valorDemo: '(92) 99999-0001',
          validar: function (el) {
            const d = String(el.value || '').replace(/\D/g, '');
            if (d.length < 10) {
              return { ok: false, mensagem: 'Informe um número com DDD (10 ou 11 dígitos).' };
            }
            return { ok: true };
          }
        },
        {
          id: 'cad-termos',
          titulo: 'Aceite os Termos de Uso e Política de Privacidade',
          instrucao: 'Marque a caixa de aceite dos Termos de Uso e Política de Privacidade (e confira as senhas de exemplo preenchidas).',
          porque: 'O aceite formal é obrigatório para criação da conta em conformidade com a LGPD.',
          selector: '#termos',
          tipo: 'click',
          antesDeExibir: function (doc) {
            const p1 = doc.querySelector('#password');
            const p2 = doc.querySelector('#password_confirmation');
            if (p1 && !p1.value) { p1.value = 'SenhaDemo@2026'; p1.dispatchEvent(new Event('input', { bubbles: true })); }
            if (p2 && !p2.value) { p2.value = 'SenhaDemo@2026'; p2.dispatchEvent(new Event('input', { bubbles: true })); }
          },
          verificarAvanco: function (el) {
            return !!(el && el.checked);
          }
        },
        {
          id: 'cad-enviar',
          titulo: 'Conclua a criação da conta',
          instrucao: 'Clique no botão de finalizar cadastro para criar a conta demonstrativa.',
          porque: 'Em seguida, o sistema envia o código de 6 dígitos para o seu e-mail e libera o preenchimento completo em Meu Cadastro.',
          selector: '#cadastroForm button[type="submit"]',
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Você preencheu CPF, nome completo, e-mail, telefone e aceitou os Termos de Uso.',
        'Após criar a conta, confirme seu e-mail com o código de 6 dígitos e complete os dados em Meu Cadastro.'
      ]
    },

    /* 2. Verificação de e-mail */
    'cand-verificar-email': {
      area: 'candidato',
      titulo: 'Verificação de E-mail (Código de 6 Dígitos)',
      passos: [
        {
          id: 'ver-corrigir-opcao',
          titulo: 'Saiba onde corrigir o e-mail se digitou errado',
          instrucao: 'Observe o botão de corrigir/alterar e-mail antes da confirmação: enquanto o e-mail ainda não foi verificado, você mesmo pode corrigi-lo.',
          porque: 'Depois que a conta está ativa e verificada, alterações de e-mail passam a exigir solicitação pelo Suporte.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click*="mostrarEditarEmail"]') || findButtonByText(doc, /Corrigir|Alterar e-mail/i, doc.body);
          },
          tipo: 'observe',
          rotuloConfirmar: 'Entendi'
        },
        {
          id: 'ver-preencher-codigo',
          titulo: 'Digite o código de 6 dígitos recebido por e-mail',
          instrucao: 'Informe os 6 dígitos de exemplo (123456) no campo de verificação e clique em "Confirmar passo".',
          porque: 'A verificação confirma que sua caixa postal está ativa para receber avisos de homologação, pendências e resultados.',
          resolver: function (doc) {
            return doc.querySelector('input[inputmode="numeric"]') || doc.querySelector('input[name="codigo"]') || doc.querySelector('input[type="text"]');
          },
          tipo: 'input',
          valorDemo: '1',
          executar: function (_el, doc, helpers) {
            const digits = Array.from(doc.querySelectorAll('input[inputmode="numeric"]'));
            if (digits.length >= 6) {
              '123456'.split('').forEach(function (d, i) { helpers.setInputValue(digits[i], d); });
            } else {
              const hidden = doc.querySelector('#input_codigo_hidden') || doc.querySelector('input[name="codigo"]');
              if (hidden) helpers.setInputValue(hidden, '123456');
            }
          },
          validar: function (_el, doc) {
            const hidden = doc.querySelector('#input_codigo_hidden');
            const digits = Array.from(doc.querySelectorAll('input[inputmode="numeric"]')).map(function (i) { return i.value || ''; }).join('');
            const code = (hidden && hidden.value) ? hidden.value : digits;
            if (String(code).replace(/\D/g, '').length < 1) {
              return { ok: false, mensagem: 'Digite o código numérico (ou clique em "Mostrar para mim" para preencher 123456).' };
            }
            return { ok: true };
          }
        },
        {
          id: 'ver-confirmar',
          titulo: 'Confirme a verificação do e-mail',
          instrucao: 'Clique no botão "Verificar" / "Confirmar" para validar seu endereço de e-mail.',
          porque: 'Com o e-mail verificado, o acesso ao Painel do Candidato e às inscrições é liberado imediatamente.',
          resolver: function (doc) {
            return findButtonByText(doc, /Verificar|Confirmar código/i, doc.body) || doc.querySelector('form button[type="submit"]');
          },
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Você verificou como corrigir o e-mail antes da confirmação e como validar o código de 6 dígitos.',
        'Caso o código não chegue, confira a pasta de spam ou utilize o botão de reenviar código.'
      ]
    },

    /* 3. Recuperar senha */
    'cand-recuperar-senha': {
      area: 'candidato',
      titulo: 'Recuperação de Senha',
      passos: [
        {
          id: 'rec-senha-login',
          titulo: 'Informe seu CPF ou e-mail cadastrado',
          instrucao: 'Digite o e-mail fictício mariana.demo@areman.exemplo.br no campo de identificação e clique em "Confirmar passo".',
          porque: 'O sistema envia um link seguro e temporário de redefinição diretamente para o e-mail vinculado à sua conta.',
          selector: '#login',
          tipo: 'input',
          valorDemo: 'mariana.demo@areman.exemplo.br',
          validar: function (el) {
            if (String(el.value || '').trim().length < 5) {
              return { ok: false, mensagem: 'Informe seu CPF ou e-mail cadastrado.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'rec-senha-enviar',
          titulo: 'Solicite o link de redefinição',
          instrucao: 'Clique no botão de envio para solicitar as instruções no seu e-mail.',
          porque: 'Por segurança, o sistema nunca exibe nem informa sua senha antiga; você cria uma nova senha pelo link recebido.',
          selector: 'form button[type="submit"]',
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Você aprendeu a solicitar a redefinição de senha usando seu CPF ou e-mail.',
        'Se perdeu acesso definitivo ao e-mail antigo, entre em contato pelo canal oficial do edital para atualização cadastral.'
      ]
    },

    /* 4. Painel do Candidato */
    'cand-painel': {
      area: 'candidato',
      titulo: 'Entendendo o Painel do Candidato',
      passos: [
        {
          id: 'painel-visao',
          titulo: 'Acompanhe o resumo da sua jornada',
          instrucao: 'Observe o topo do Painel: aqui você visualiza rapidamente a situação do seu cadastro, inscrições ativas, pendências e pagamentos.',
          porque: 'O Painel centraliza tudo o que exige sua atenção imediata para não perder prazos do edital.',
          resolver: function (doc) {
            return doc.querySelector('#candidato-main-content > div > div') || doc.querySelector('#candidato-main-content');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Resumo conferido'
        },
        {
          id: 'painel-menu-pendencias',
          titulo: 'Identifique o atalho para Pendências e Mensagens',
          instrucao: 'Observe o sino de notificações no cabeçalho superior: ele avisa sobre documentos solicitados, confirmações de pagamento e comunicados.',
          porque: 'Acompanhar o sino e a Central de Pendências evita que uma solicitação de reenvio documental passe despercebida.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click*="openNotifications"]') || doc.querySelector('header');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Notificações conferidas'
        },
        {
          id: 'painel-proxima-acao',
          titulo: 'Localize sua próxima ação no Painel',
          instrucao: 'Confira os cartões principais do painel para acessar Processos Disponíveis, Minhas Inscrições ou Pagamentos.',
          porque: 'Cada botão leva diretamente à tela onde você pode iniciar uma inscrição, anexar um documento ou acompanhar sua homologação.',
          resolver: function (doc) {
            return doc.querySelector('#candidato-main-content a, #candidato-main-content button') || doc.querySelector('#candidato-main-content');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Painel compreendido'
        }
      ],
      resumoConclusao: [
        'Você aprendeu a ler os indicadores do Painel do Candidato e o sino de notificações.',
        'Sempre confira Pendências e Minhas Inscrições após finalizar uma inscrição.'
      ]
    },

    /* 5. Primeiro acesso e alertas */
    'cand-primeiro-acesso': {
      area: 'candidato',
      titulo: 'Primeiro Acesso e Alertas de Cadastro Incompleto',
      passos: [
        {
          id: 'pa-alerta-cadastro',
          titulo: 'Identifique o alerta de cadastro incompleto',
          instrucao: 'Observe o aviso no topo do painel indicando que há dados obrigatórios pendentes em Meu Cadastro.',
          porque: 'Antes de finalizar uma inscrição em qualquer processo seletivo, seu cadastro precisa estar completo.',
          resolver: function (doc) {
            return doc.querySelector('#candidato-main-content > div > div') || doc.querySelector('#candidato-main-content');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Alerta identificado'
        },
        {
          id: 'pa-proxima-acao',
          titulo: 'Localize o botão para completar o cadastro',
          instrucao: 'Confira o atalho destacado para acessar Meu Cadastro e preencher dados pessoais, endereço e formação acadêmica.',
          porque: 'Os dados salvos em Meu Cadastro são reaproveitados automaticamente em todas as suas inscrições futuras.',
          resolver: function (doc) {
            return findButtonByText(doc, /Completar|Meu Cadastro|Atualizar/i, doc.querySelector('#candidato-main-content')) || doc.querySelector('#candidato-main-content a');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Entendi o primeiro acesso'
        }
      ],
      resumoConclusao: [
        'Você identificou como o sistema sinaliza pendências iniciais logo no primeiro acesso.',
        'Complete as 3 abas de Meu Cadastro antes de iniciar sua inscrição.'
      ]
    },

    /* 6. Meu Cadastro (3 abas) */
    'cand-meu-cadastro': {
      area: 'candidato',
      titulo: 'Completar e Atualizar Meu Cadastro (3 Abas)',
      passos: [
        {
          id: 'mc-cpf-protegido',
          titulo: 'Observe os campos protegidos (CPF e E-mail)',
          instrucao: 'Veja o campo CPF: em contas ativas, CPF e e-mail ficam protegidos contra alteração direta. Caso haja erro, solicite correção pelo Suporte.',
          porque: 'Essa proteção impede inconsistências de identidade e duplicidade de contas no processo seletivo.',
          selector: '#cpf_display',
          tipo: 'observe',
          rotuloConfirmar: 'Entendi a proteção'
        },
        {
          id: 'mc-nome-social',
          titulo: 'Atualize um dado permitido na Aba Dados Pessoais',
          instrucao: 'Preencha ou confira o campo Nome Completo (ex.: Mariana Souza Oliveira) e clique em "Confirmar passo".',
          porque: 'Dados pessoais, telefone, endereço e formação podem ser atualizados por você sempre que necessário.',
          selector: '#nome_completo',
          tipo: 'input',
          valorDemo: 'Mariana Souza Oliveira',
          validar: function (el) {
            if (String(el.value || '').trim().split(/\s+/).length < 2) {
              return { ok: false, mensagem: 'Informe nome e sobrenome completos.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'mc-aba-endereco',
          titulo: 'Acesse a aba Endereço',
          instrucao: 'Clique na aba "Endereço" para conferir ou preencher seu CEP, logradouro, bairro e cidade.',
          porque: 'O endereço completo faz parte dos dados cadastrais obrigatórios conferidos para homologação.',
          selector: 'button[\\@click="aba = \'endereco\'"]',
          tipo: 'click'
        },
        {
          id: 'mc-aba-formacao',
          titulo: 'Acesse a aba Formação Acadêmica',
          instrucao: 'Clique na aba "Formação" para conferir instituição de ensino, curso, ano de conclusão e registro profissional (CRM).',
          porque: 'A formação acadêmica é conferida pela comissão na etapa de análise documental.',
          selector: 'button[\\@click="aba = \'formacao\'"]',
          tipo: 'click'
        },
        {
          id: 'mc-salvar',
          titulo: 'Salve as alterações do cadastro',
          instrucao: 'Clique em "Salvar" para gravar seus dados atualizados.',
          porque: 'Alterações salvas aqui passam a valer para novas inscrições (inscrições já finalizadas preservam o comprovante original).',
          resolver: function (doc) {
            return findButtonByText(doc, /Salvar/i, doc.querySelector('#candidato-main-content')) || doc.querySelector('#candidato-main-content button[type="submit"]');
          },
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Você percorreu as 3 abas de Meu Cadastro: Dados Pessoais, Endereço e Formação.',
        'CPF e e-mail em conta ativa são protegidos e só podem ser corrigidos via Suporte.'
      ]
    },

    /* 7. Meus Documentos */
    'cand-meus-documentos': {
      area: 'candidato',
      titulo: 'Acervo Permanente em Meus Documentos',
      passos: [
        {
          id: 'md-diferenca',
          titulo: 'Entenda a diferença entre Meus Documentos e documentos da inscrição',
          instrucao: 'Observe a lista de documentos do seu perfil permanente: arquivos enviados aqui podem ser reaproveitados ao iniciar novas inscrições.',
          porque: 'Alterar um documento em Meus Documentos NÃO substitui automaticamente um arquivo já enviado em uma inscrição finalizada; para isso, aguarde uma solicitação de reenvio na inscrição.',
          resolver: function (doc) {
            return doc.querySelector('#candidato-main-content .bg-white, #candidato-main-content .bg-surface-container-lowest') || doc.querySelector('#candidato-main-content');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Diferença compreendida'
        },
        {
          id: 'md-abrir-historico',
          titulo: 'Consulte o histórico de versões de um documento',
          instrucao: 'Clique no botão de histórico/versões de um documento enviado para ver como as versões anteriores (v1, v2...) ficam preservadas.',
          porque: 'O sistema mantém o histórico de versões para segurança e rastreabilidade durante todo o processo seletivo.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click*="abrirHistorico"]') || findButtonByText(doc, /Histórico|Versões/i, doc.querySelector('#candidato-main-content'));
          },
          tipo: 'click'
        },
        {
          id: 'md-fechar-historico',
          titulo: 'Feche o histórico de versões',
          instrucao: 'Clique em "Fechar" no modal de histórico para retornar à lista de documentos.',
          porque: 'Você pode consultar versões ou enviar novos arquivos sempre que precisar atualizar seu acervo pessoal.',
          resolver: function (doc) {
            return findButtonByText(doc, /Fechar|Cancelar/i, doc.body) || doc.querySelector('button[aria-label*="Fechar"]');
          },
          tipo: 'click'
        }
      ],
      resumoConclusao: [
        'Você conheceu o acervo permanente de Meus Documentos e a consulta de versões anteriores.',
        'Lembre-se: para atualizar um documento de uma inscrição já finalizada, use a opção de reenvio em Pendências ou Detalhes da Inscrição.'
      ]
    },

    /* 8. Processos disponíveis */
    'cand-processos': {
      area: 'candidato',
      titulo: 'Consultar Processos Seletivos e Iniciar Inscrição',
      passos: [
        {
          id: 'proc-buscar',
          titulo: 'Pesquise um processo seletivo',
          instrucao: 'Observe o campo de busca e o filtro de situação para localizar editais com inscrições abertas.',
          porque: 'Você pode consultar o edital completo, o cronograma e o período de inscrições antes de iniciar.',
          selector: 'input[name="busca"]',
          tipo: 'observe',
          rotuloConfirmar: 'Filtros conferidos'
        },
        {
          id: 'proc-iniciar',
          titulo: 'Inicie sua inscrição no processo aberto',
          instrucao: 'Clique no botão "Inscrever-se" / "Iniciar Inscrição" no cartão do processo seletivo disponível.',
          porque: 'Ao iniciar, você entra no assistente de 5 etapas (Conferência, Programa/Instituições, Cotas, Documentos e Confirmação).',
          resolver: function (doc) {
            return findButtonByText(doc, /Inscrever-se|Iniciar Inscrição|Continuar Inscrição/i, doc.querySelector('#candidato-main-content')) || doc.querySelector('#candidato-main-content form button[type="submit"]');
          },
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Você aprendeu a filtrar processos seletivos abertos e iniciar sua inscrição.',
        'Após iniciar, sua inscrição fica salva como rascunho até você concluir todas as 5 etapas.'
      ]
    },

    /* 9. Wizard Etapa 1 — Conferência cadastral */
    'cand-etapa1-conferencia': {
      area: 'candidato',
      titulo: 'Inscrição — Etapa 1: Conferência Cadastral',
      passos: [
        {
          id: 'e1-cpf',
          titulo: 'Confira seu CPF (protegido)',
          instrucao: 'Verifique se o CPF exibido está correto antes de avançar na inscrição.',
          porque: 'Ao finalizar a inscrição, seus dados cadastrais ficam congelados no comprovante oficial.',
          selector: '#cpf_display',
          tipo: 'observe',
          rotuloConfirmar: 'CPF conferido'
        },
        {
          id: 'e1-nome',
          titulo: 'Confirme seu nome completo',
          instrucao: 'Verifique o campo Nome Completo (ajuste se houver erro de digitação) e clique em "Confirmar passo".',
          porque: 'Os dados conferidos nesta etapa serão usados nos comprovantes e listas oficiais do certame.',
          selector: '#nome_completo',
          tipo: 'input',
          valorDemo: 'Mariana Souza Oliveira',
          validar: function (el) {
            if (String(el.value || '').trim().split(/\s+/).length < 2) {
              return { ok: false, mensagem: 'Informe seu nome completo (nome e sobrenome).' };
            }
            return { ok: true };
          }
        },
        {
          id: 'e1-avancar',
          titulo: 'Salve e avance para a Etapa 2',
          instrucao: 'Clique no botão "Continuar" / "Salvar e Avançar" para seguir para a escolha de programa e instituições.',
          porque: 'Você também pode salvar como rascunho para continuar depois, antes do encerramento das inscrições.',
          resolver: function (doc) {
            return findButtonByText(doc, /Continuar|Avançar|Próxima/i, doc.querySelector('#formConferencia')) || doc.querySelector('#formConferencia button[type="submit"]');
          },
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Etapa 1 concluída: você conferiu seus dados cadastrais e avançou para a escolha do programa.',
        'Continue para a Etapa 2 para selecionar a especialidade e a ordem de preferência das instituições.'
      ]
    },

    /* 10. Wizard Etapa 2 — Programa e instituições */
    'cand-etapa2-programa': {
      area: 'candidato',
      titulo: 'Inscrição — Etapa 2: Programa e Instituições',
      passos: [
        {
          id: 'e2-programa',
          titulo: 'Selecione o Programa / Especialidade',
          instrucao: 'Clique no cartão do programa desejado (ex.: Clínica Médica) para listar as instituições que oferecem vagas para ele.',
          porque: 'Somente as instituições participantes com oferta ativa para o programa escolhido aparecem habilitadas.',
          resolver: function (doc) {
            return doc.querySelector('#formOpcaoInscricao [\\@click*="selecionarPrograma"]') || findButtonByText(doc, /Clínica Médica/i, doc.querySelector('#formOpcaoInscricao'));
          },
          tipo: 'click'
        },
        {
          id: 'e2-instituicoes',
          titulo: 'Confira a ordem de preferência das instituições',
          instrucao: 'Observe as instituições ofertantes listadas e respeite o limite de escolhas e a ordem de preferência definidas no edital.',
          porque: 'A ordem de preferência é utilizada na classificação e convocação conforme as regras do processo seletivo.',
          resolver: function (doc) {
            return doc.querySelector('#formOpcaoInscricao');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Instituições conferidas'
        },
        {
          id: 'e2-avancar',
          titulo: 'Avance para a Etapa 3 — Cotas',
          instrucao: 'Clique em "Continuar" / "Salvar e Avançar" para confirmar o programa e seguir para a modalidade de concorrência.',
          porque: 'Você ainda pode revisar ou alterar escolhas enquanto a inscrição estiver em rascunho.',
          resolver: function (doc) {
            return findButtonByText(doc, /Continuar|Avançar|Próxima/i, doc.querySelector('#formOpcaoInscricao')) || doc.querySelector('#formOpcaoInscricao button[type="submit"]');
          },
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Etapa 2 concluída: você selecionou o programa e conferiu as instituições ofertantes em ordem de preferência.',
        'Siga para a Etapa 3 para definir sua modalidade de concorrência (Ampla Concorrência ou Cota).'
      ]
    },

    /* 11. Wizard Etapa 3 — Modalidade e cotas */
    'cand-etapa3-cotas': {
      area: 'candidato',
      titulo: 'Inscrição — Etapa 3: Modalidade de Concorrência e Cotas',
      passos: [
        {
          id: 'e3-selecionar-cota',
          titulo: 'Escolha sua modalidade de concorrência',
          instrucao: 'Clique em uma modalidade disponível (Ampla Concorrência ou cota prevista no edital) para conferir se há exigência de documento comprobatório.',
          porque: 'Cotas específicas exigem o envio de autodeclaração ou laudo na Etapa 4 para análise posterior da comissão.',
          resolver: function (doc) {
            return doc.querySelector('#formCotaInscricao [\\@click*="cotaId ="]') || doc.querySelector('#formCotaInscricao input[name="cota_id"]')?.closest('label, div');
          },
          tipo: 'click'
        },
        {
          id: 'e3-avancar',
          titulo: 'Confirme a modalidade e avance para a Etapa 4',
          instrucao: 'Clique em "Continuar" / "Salvar e Avançar" para seguir para Documentação e Bonificações.',
          porque: 'A modalidade escolhida ajusta automaticamente a lista de documentos obrigatórios exibida na Etapa 4.',
          resolver: function (doc) {
            return findButtonByText(doc, /Continuar|Avançar|Próxima/i, doc.querySelector('#formCotaInscricao')) || doc.querySelector('#formCotaInscricao button[type="submit"]');
          },
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Etapa 3 concluída: você escolheu sua modalidade de concorrência conforme as regras do edital.',
        'Na Etapa 4, você anexará ou reaproveitará os documentos exigidos e poderá solicitar bonificações.'
      ]
    },

    /* 12. Wizard Etapa 4 — Documentação e bonificações */
    'cand-etapa4-documentos': {
      area: 'candidato',
      titulo: 'Inscrição — Etapa 4: Documentação e Bonificações',
      passos: [
        {
          id: 'e4-docs-obrigatorios',
          titulo: 'Confira os documentos obrigatórios exigidos',
          instrucao: 'Observe a lista de documentos obrigatórios do edital (e eventuais arquivos reaproveitados do seu cadastro permanente).',
          porque: 'Todos os documentos obrigatórios precisam ser enviados e aprovados pela comissão para que a inscrição seja homologada.',
          resolver: function (doc) {
            return doc.querySelector('#candidato-main-content .bg-white, #candidato-main-content .bg-surface-container-lowest') || doc.querySelector('#candidato-main-content');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Documentos conferidos'
        },
        {
          id: 'e4-bonificacao',
          titulo: 'Saiba como solicitar bonificação (ex.: PRMGFC)',
          instrucao: 'Marque a opção de bonificação caso você atenda aos critérios do edital (lembre-se: solicitar bonificação exige envio de comprovante e deferimento da comissão).',
          porque: 'Solicitar bonificação não garante automaticamente a pontuação: a comissão precisa conferir e deferir o comprovante.',
          selector: 'input[name="bonificacoes[22][solicitada]"] + label',
          tipo: 'click'
        },
        {
          id: 'e4-avancar',
          titulo: 'Salve e avance para a Etapa 5 — Confirmação',
          instrucao: 'Clique em "Continuar" / "Salvar e Avançar" para revisar todos os dados antes de finalizar.',
          porque: 'Na última etapa você fará a conferência final, poderá solicitar isenção (se aberta) e aceitar as declarações obrigatórias.',
          resolver: function (doc) {
            return findButtonByText(doc, /Continuar|Avançar|Próxima/i, doc.querySelector('#form-etapa4-salvar') || doc.querySelector('#candidato-main-content')) || doc.querySelector('#form-etapa4-salvar button[type="submit"]');
          },
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Etapa 4 concluída: você conferiu a documentação obrigatória e a solicitação de bonificação.',
        'Lembre-se: bonificação é pontuação adicional (não se confunde com isenção de taxa) e depende de deferimento.'
      ]
    },

    /* 13. Wizard Etapa 5 — Confirmação, isenção e finalização */
    'cand-etapa5-confirmacao': {
      area: 'candidato',
      titulo: 'Inscrição — Etapa 5: Confirmação, Isenção e Finalização',
      passos: [
        {
          id: 'e5-revisao',
          titulo: 'Faça a revisão final antes de concluir',
          instrucao: 'Confira todos os dados resumidos (cadastro, programa, instituições, modalidade e documentos) na tela de confirmação.',
          porque: 'Após clicar em Finalizar Inscrição, não será mais possível editar livremente suas escolhas (salvo janela excepcional autorizada pela comissão).',
          resolver: function (doc) {
            return doc.querySelector('#formConfirmacaoInscricao') || doc.querySelector('#candidato-main-content');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Resumo revisado'
        },
        {
          id: 'e5-isencao',
          titulo: 'Conheça a solicitação de isenção de taxa (quando aberta)',
          instrucao: 'Observe o campo de solicitação de isenção: se o prazo estiver aberto e você se enquadrar no edital, marque esta opção e selecione a hipótese aplicável.',
          porque: 'Isenção refere-se à dispensa da taxa de inscrição (diferente de bonificação, que acrescenta percentual na nota).',
          selector: 'input[name="solicita_isencao"]',
          tipo: 'observe',
          rotuloConfirmar: 'Isenção compreendida'
        },
        {
          id: 'e5-declaracoes',
          titulo: 'Marque as declarações obrigatórias de veracidade e edital',
          instrucao: 'Confirme as duas declarações obrigatórias (Veracidade e Ciência do Edital) para habilitar o botão Finalizar Inscrição.',
          porque: 'O aceite das declarações é um dos 8 requisitos obrigatórios conferidos para homologação da inscrição.',
          resolver: function (doc) {
            return doc.querySelector('#formConfirmacaoInscricao input[x-model="declaracaoVeracidade"]')?.closest('label') || doc.querySelector('#formConfirmacaoInscricao input[type="checkbox"]');
          },
          tipo: 'click',
          executar: function (_el, doc) {
            ['declaracaoVeracidade', 'aceiteEdital'].forEach(function (model) {
              const cb = doc.querySelector('#formConfirmacaoInscricao input[x-model="' + model + '"]');
              if (cb && !cb.checked) cb.click();
            });
          }
        },
        {
          id: 'e5-finalizar',
          titulo: 'Finalize sua inscrição e gere o protocolo',
          instrucao: 'Clique em "Finalizar Inscrição" para abrir a confirmação final e emitir seu protocolo oficial.',
          porque: 'Atenção: finalizar a inscrição gera seu protocolo, mas ainda NÃO significa que ela está homologada — a homologação depende da confirmação financeira e da aprovação documental.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click="abrirModalFinalizar()"]') || findButtonByText(doc, /Finalizar Inscrição/i, doc.querySelector('#formConfirmacaoInscricao'));
          },
          tipo: 'click'
        }
      ],
      resumoConclusao: [
        'Você concluiu todas as 5 etapas da inscrição e emitiu o protocolo demonstrativo.',
        'Lembre-se da diferença: Inscrição Finalizada ≠ Pagamento Confirmado ≠ Inscrição Homologada.'
      ]
    },

    /* 14. Pagamentos */
    'cand-pagamentos': {
      area: 'candidato',
      titulo: 'Acompanhar e Pagar a Taxa de Inscrição',
      passos: [
        {
          id: 'pag-conferir-cobranca',
          titulo: 'Identifique sua cobrança, valor e vencimento',
          instrucao: 'Observe o cartão da inscrição INS-2026-DEMO01 com o valor da taxa, prazo limite e situação financeira atual.',
          porque: 'A inscrição só fica financeiramente regular quando o pagamento é confirmado pelo PagBank ou quando há isenção deferida.',
          resolver: function (doc) {
            return doc.querySelector('#candidato-main-content [id="148"]') || doc.querySelector('#candidato-main-content .bg-white');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Cobrança conferida'
        },
        {
          id: 'pag-abrir-detalhes',
          titulo: 'Consulte os detalhes e a linha do tempo do pagamento',
          instrucao: 'Clique em "Detalhes" para visualizar o histórico de tentativas e orientações da cobrança.',
          porque: 'Importante: enviar comprovante pelo suporte não quita automaticamente a taxa — a confirmação depende sempre do retorno oficial do PagBank (boletos levam 1 a 3 dias úteis).',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click*="abrirDetalhes(148)"]') || findButtonByText(doc, /Detalhes/i, doc.querySelector('#candidato-main-content'));
          },
          tipo: 'click'
        },
        {
          id: 'pag-fechar-detalhes',
          titulo: 'Feche o painel de detalhes',
          instrucao: 'Clique em "Fechar" para retornar à lista de pagamentos.',
          porque: 'Se o link do checkout de 30 minutos expirar ou o boleto vencer dentro do prazo do edital, você pode gerar uma nova cobrança nesta tela.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click*="fecharDetalhes"]') || findButtonByText(doc, /Fechar/i, doc.body);
          },
          tipo: 'click'
        },
        {
          id: 'pag-checkout-demo',
          titulo: 'Veja como iniciar o pagamento seguro (ambiente demonstrativo)',
          instrucao: 'Clique no botão de pagamento para ver a simulação local de redirecionamento ao PagBank (nenhuma cobrança real é gerada).',
          porque: 'No sistema real, o checkout seguro abre em nova aba oferecendo PIX ou Cartão de Crédito conforme o edital.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click*="iniciarCheckoutSeguro"]') || findButtonByText(doc, /Pagar|Gerar/i, doc.querySelector('#candidato-main-content'));
          },
          tipo: 'click'
        }
      ],
      resumoConclusao: [
        'Você conferiu detalhes, linha do tempo e o fluxo demonstrativo de pagamento sem gerar cobrança real.',
        'A confirmação financeira ocorre sempre pelo retorno oficial do PagBank (ou por isenção deferida).'
      ]
    },

    /* 15. Minhas Inscrições — Detalhes em 5 abas */
    'cand-detalhes-inscricao': {
      area: 'candidato',
      titulo: 'Acompanhar Detalhes da Inscrição (5 Abas)',
      passos: [
        {
          id: 'det-resumo',
          titulo: 'Confira protocolo, programa e situação na Aba Resumo',
          instrucao: 'Na aba Resumo, verifique seu número de protocolo, programa escolhido, instituições e os indicadores de situação documental, financeira e de homologação.',
          porque: 'Após a finalização, esta tela é o ponto central para acompanhar se sua inscrição está regular ou se possui pendências.',
          resolver: function (doc) {
            return doc.querySelector('#candidato-main-content');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Resumo conferido'
        },
        {
          id: 'det-aba-docs',
          titulo: 'Acesse a aba Documentos',
          instrucao: 'Clique na aba "Documentos" para conferir a situação de cada comprovante enviado e eventuais pedidos de reenvio.',
          porque: 'Se a comissão solicitar reenvio de algum arquivo, você pode enviar a nova versão diretamente nesta aba ou em Pendências.',
          selector: 'button[\\@click="activeTab = \'documentos\'"]',
          tipo: 'click'
        },
        {
          id: 'det-aba-pagamento',
          titulo: 'Acesse a aba Pagamento',
          instrucao: 'Clique na aba "Pagamento" para conferir a situação financeira da taxa ou o andamento de pedido de isenção.',
          porque: 'Permite acompanhar a confirmação do PagBank sem precisar sair da ficha da inscrição.',
          selector: 'button[\\@click="activeTab = \'pagamento\'"]',
          tipo: 'click'
        },
        {
          id: 'det-aba-historico',
          titulo: 'Consulte a aba Histórico',
          instrucao: 'Clique na aba "Histórico" para ver todos os marcos cronológicos da sua inscrição.',
          porque: 'Registra datas de finalização, análise documental, confirmação financeira e decisões administrativas.',
          selector: 'button[\\@click="activeTab = \'historico\'"]',
          tipo: 'click'
        }
      ],
      resumoConclusao: [
        'Você navegou pelas abas Resumo, Documentos, Pagamento e Histórico da sua inscrição.',
        'Lembre-se: após finalizada, a inscrição não pode ser editada livremente, exceto se a comissão liberar janela de reescolha.'
      ]
    },

    /* 16. Reescolha e alterações autorizadas */
    'cand-reescolha-autorizada': {
      area: 'candidato',
      titulo: 'Alteração de Escolhas Autorizada (Reescolha)',
      passos: [
        {
          id: 'ree-prazo',
          titulo: 'Confira o prazo e os campos liberados pela comissão',
          instrucao: 'Observe o aviso de autorização excepcional: somente os campos liberados (Especialidade, Instituições e/ou Cota) dentro do prazo informado podem ser alterados.',
          porque: 'Por segurança jurídica, o administrador autoriza a janela, mas quem escolhe e confirma a nova opção é sempre você.',
          resolver: function (doc) {
            return doc.querySelector('#candidato-main-content .bg-amber-50, #candidato-main-content .bg-white') || doc.querySelector('#candidato-main-content');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Autorização conferida'
        },
        {
          id: 'ree-escolher-programa',
          titulo: 'Selecione a nova escolha permitida',
          instrucao: 'Clique em uma opção de programa permitida para atualizar sua escolha (seu pagamento ou isenção já confirmado é preservado).',
          porque: 'A retificação gera uma nova versão do comprovante preservando integralmente sua regularidade financeira.',
          resolver: function (doc) {
            return doc.querySelector('[\\@click*="selecionarPrograma"]') || doc.querySelector('#candidato-main-content input[name="cota_id"]')?.closest('label');
          },
          tipo: 'click'
        },
        {
          id: 'ree-declaracao',
          titulo: 'Confirme a declaração de ciência da retificação',
          instrucao: 'Marque a caixa de declaração de aceite da alteração de escolhas.',
          porque: 'A declaração registra formalmente sua concordância com a substituição das escolhas anteriores.',
          selector: 'input[name="declaracao_aceite"]',
          tipo: 'click',
          verificarAvanco: function (el) {
            return !!(el && el.checked);
          }
        },
        {
          id: 'ree-confirmar',
          titulo: 'Confirme as novas escolhas',
          instrucao: 'Clique no botão de confirmar retificação para registrar a versão atualizada da sua inscrição.',
          porque: 'Após a confirmação, a comissão realiza nova conferência documental caso a troca exija novos comprovantes.',
          resolver: function (doc) {
            return findButtonByText(doc, /Confirmar|Salvar Novas Escolhas/i, doc.querySelector('#candidato-main-content')) || doc.querySelector('#candidato-main-content form button[type="submit"]');
          },
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Você aprendeu a utilizar a janela de reescolha autorizada respeitando prazo e campos liberados.',
        'Seu pagamento ou isenção permanece preservado e uma nova versão do comprovante é gerada.'
      ]
    },

    /* 17. Central de Pendências */
    'cand-pendencias': {
      area: 'candidato',
      titulo: 'Central de Pendências e Tarefas',
      passos: [
        {
          id: 'pend-acao-necessaria',
          titulo: 'Identifique itens em "Ação Necessária"',
          instrucao: 'Observe a aba "Ação Necessária": aqui ficam reunidos os itens que dependem diretamente de você (como reenvio de documento, pagamento pendente ou declaração complementar).',
          porque: 'Separar o que exige sua ação do que está aguardando a comissão ajuda você a priorizar o que precisa resolver primeiro.',
          selector: 'button[\\@click="abaAtiva = \'acao-necessaria\'"]',
          tipo: 'observe',
          rotuloConfirmar: 'Ação Necessária conferida'
        },
        {
          id: 'pend-aguardando',
          titulo: 'Consulte itens em "Aguardando Análise"',
          instrucao: 'Clique na aba "Aguardando Análise" para ver itens que você já enviou e agora aguardam conferência da comissão.',
          porque: 'Quando um item aparece nesta aba, não é necessário reenviar — basta aguardar o parecer da equipe.',
          selector: 'button[\\@click="abaAtiva = \'aguardando-analise\'"]',
          tipo: 'click'
        },
        {
          id: 'pend-historico',
          titulo: 'Confira o Histórico de pendências regularizadas',
          instrucao: 'Clique na aba "Histórico" para acompanhar todas as pendências já resolvidas e validadas.',
          porque: 'Permite confirmar que seus reenvios e regularizações foram concluídos com sucesso.',
          selector: 'button[\\@click="abaAtiva = \'historico\'"]',
          tipo: 'click'
        },
        {
          id: 'pend-voltar-acao',
          titulo: 'Retorne para Ação Necessária',
          instrucao: 'Clique novamente em "Ação Necessária" para manter visíveis os itens que pedem sua regularização.',
          porque: 'Sempre que receber um e-mail de pendência, acesse esta aba para resolver diretamente na inscrição correspondente.',
          selector: 'button[\\@click="abaAtiva = \'acao-necessaria\'"]',
          tipo: 'click'
        }
      ],
      resumoConclusao: [
        'Você aprendeu a diferenciar "Ação Necessária" (depende de você), "Aguardando Análise" (com a comissão) e "Histórico".',
        'Acompanhe a Central de Pendências regularmente até a homologação da sua inscrição.'
      ]
    },

    /* 18. Mensagens e comunicados */
    'cand-mensagens': {
      area: 'candidato',
      titulo: 'Consultar Mensagens e Comunicados Oficiais',
      passos: [
        {
          id: 'msg-abrir',
          titulo: 'Abra uma mensagem para leitura completa',
          instrucao: 'Clique em uma mensagem da caixa de entrada para ler as orientações completas e registrar a leitura.',
          porque: 'A caixa de mensagens é um canal informativo somente para leitura — para tirar dúvidas ou enviar solicitações, utilize o módulo Suporte.',
          resolver: function (doc) {
            return doc.querySelector('[\\@click*="abrirMensagem("]') || doc.querySelector('#candidato-main-content button');
          },
          tipo: 'click'
        },
        {
          id: 'msg-fechar',
          titulo: 'Feche o modal de leitura da mensagem',
          instrucao: 'Clique em "Fechar" para retornar à lista de mensagens e comunicados.',
          porque: 'Mensagens lidas permanecem salvas no seu histórico para consulta durante todo o processo seletivo.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click*="modalMensagemAberta = false"]') || findButtonByText(doc, /Fechar/i, doc.body);
          },
          tipo: 'click'
        },
        {
          id: 'msg-comunicados',
          titulo: 'Consulte a seção de Comunicados Oficiais',
          instrucao: 'Observe a área de Comunicados Oficiais do processo seletivo logo abaixo das mensagens individuais.',
          porque: 'Avisos gerais do edital (alterações de cronograma, locais de prova e resultados) são publicados nesta seção.',
          selector: '#comunicados-oficiais',
          tipo: 'observe',
          rotuloConfirmar: 'Comunicados conferidos'
        }
      ],
      resumoConclusao: [
        'Você abriu uma mensagem individual e localizou a seção de Comunicados Oficiais.',
        'Lembre-se: Mensagens é somente para leitura; para falar com a equipe, abra um chamado em Suporte.'
      ]
    },

    /* 19. Avaliação Curricular */
    'cand-avaliacao-curricular': {
      area: 'candidato',
      titulo: 'Submissão da Avaliação Curricular',
      passos: [
        {
          id: 'ac-resumo',
          titulo: 'Confira o resumo, prazo e critérios do barema',
          instrucao: 'Observe o cabeçalho da ficha curricular com o prazo de envio e os limites de pontuação de cada critério.',
          porque: 'Você anexa os comprovantes por critério, mas quem atribui a pontuação oficial é a banca avaliadora.',
          resolver: function (doc) {
            return doc.querySelector('#candidato-main-content .bg-white, #candidato-main-content .bg-surface-container-lowest') || doc.querySelector('#candidato-main-content');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Critérios conferidos'
        },
        {
          id: 'ac-visualizar',
          titulo: 'Visualize um comprovante já anexado',
          instrucao: 'Clique em "Visualizar" em um comprovante enviado para conferir se o PDF está legível.',
          porque: 'Conferir a legibilidade antes de finalizar evita indeferimento de itens pela banca.',
          resolver: function (doc) {
            return doc.querySelector('button[\\@click*="abrirVisualizador"]') || findButtonByText(doc, /Visualizar/i, doc.querySelector('#candidato-main-content'));
          },
          tipo: 'click'
        },
        {
          id: 'ac-fechar-pdf',
          titulo: 'Feche o visualizador do comprovante',
          instrucao: 'Clique em "Fechar" para retornar à ficha de critérios curriculares.',
          porque: 'Enquanto a ficha estiver aberta e dentro do prazo, você pode anexar ou substituir arquivos em cada critério.',
          resolver: function (doc) {
            return findButtonByText(doc, /Fechar/i, doc.body) || doc.querySelector('button[aria-label*="Fechar"]');
          },
          tipo: 'click'
        },
        {
          id: 'ac-bloqueio',
          titulo: 'Entenda a finalização e o bloqueio após envio',
          instrucao: 'Observe a área de envio/finalização: após finalizar a ficha ou encerrar o prazo, novos envios ficam bloqueados (salvo se um avaliador solicitar comprovação complementar).',
          porque: 'Isso garante a isonomia entre todos os candidatos durante a avaliação da banca.',
          resolver: function (doc) {
            return doc.querySelector('#candidato-main-content button[type="submit"]') || doc.querySelector('#candidato-main-content');
          },
          tipo: 'observe',
          rotuloConfirmar: 'Regras compreendidas'
        }
      ],
      resumoConclusao: [
        'Você conferiu os critérios, visualizou um comprovante anexado e entendeu as regras de prazo e finalização.',
        'Lembre-se: o candidato envia os comprovantes; a atribuição de notas é feita exclusivamente pela banca.'
      ]
    },

    /* 20. Recursos — Protocolar recurso */
    'cand-recursos-solicitar': {
      area: 'candidato',
      titulo: 'Protocolar Recurso Administrativo',
      passos: [
        {
          id: 'rec-categoria',
          titulo: 'Selecione a categoria do recurso',
          instrucao: 'Escolha uma categoria disponível para o período recursal aberto e clique em "Confirmar passo".',
          porque: 'A categoria direciona seu recurso para a banca ou comissão correta dentro do prazo do edital.',
          selector: '#categoria_id',
          tipo: 'select',
          executar: function (el, _doc, helpers) {
            const opt = Array.from(el.options).find(function (o) { return o.value && !o.disabled; });
            if (opt) helpers.setInputValue(el, opt.value);
          },
          validar: function (el) {
            if (!el.value) {
              return { ok: false, mensagem: 'Selecione uma categoria de recurso.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'rec-assunto',
          titulo: 'Informe o assunto objetivo do recurso',
          instrucao: 'Preencha o campo Assunto (ex.: Revisão de pontuação do item de monitoria acadêmica) e clique em "Confirmar passo".',
          porque: 'Um assunto claro facilita a triagem e a identificação do ponto contestado.',
          selector: '#assunto',
          tipo: 'input',
          valorDemo: 'Revisão de pontuação do item de monitoria acadêmica',
          validar: function (el) {
            if (String(el.value || '').trim().length < 5) {
              return { ok: false, mensagem: 'Informe o assunto do recurso (mínimo de 5 caracteres).' };
            }
            return { ok: true };
          }
        },
        {
          id: 'rec-fundamentacao',
          titulo: 'Escreva a fundamentação do recurso',
          instrucao: 'Explique detalhadamente os motivos do seu pedido (mínimo de 10 caracteres) e clique em "Confirmar passo".',
          porque: 'Após protocolado, o recurso não pode ser editado; capriche na clareza e objetividade dos argumentos.',
          resolver: function (doc) {
            return doc.querySelector('textarea[name="fundamentacao"]');
          },
          tipo: 'input',
          valorDemo: 'Solicito revisão do critério de monitoria acadêmica conforme certificado anexado com carga horária de 120 horas.',
          validar: function (el) {
            if (String(el.value || '').trim().length < 10) {
              return { ok: false, mensagem: 'A fundamentação deve conter pelo menos 10 caracteres.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'rec-pedido',
          titulo: 'Informe o pedido objetivo',
          instrucao: 'Resuma o que está sendo solicitado (ex.: Reconsideração da nota do critério) e clique em "Confirmar passo".',
          porque: 'O pedido objetivo deixa claro para a banca qual decisão você espera ao final da análise.',
          resolver: function (doc) {
            return doc.querySelector('textarea[name="pedido"], input[name="pedido"]');
          },
          tipo: 'input',
          valorDemo: 'Reconsideração da avaliação do critério de monitoria com atribuição da pontuação prevista no edital.',
          validar: function (el) {
            if (String(el.value || '').trim().length < 3) {
              return { ok: false, mensagem: 'Informe o pedido objetivo do recurso.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'rec-enviar',
          titulo: 'Protocole o recurso e guarde o comprovante',
          instrucao: 'Clique no botão de enviar/protocolar recurso para gerar o número de protocolo (REC-000001).',
          porque: 'O protocolo gera comprovante oficial com chave de autenticação e a decisão ficará disponível somente após a publicação oficial.',
          resolver: function (doc) {
            return findButtonByText(doc, /Protocolar|Enviar Recurso/i, doc.querySelector('#candidato-main-content')) || doc.querySelector('#candidato-main-content form button[type="submit"]');
          },
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Você preencheu categoria, assunto, fundamentação e pedido e protocolou o recurso demonstrativo.',
        'Após protocolado, não é possível editar o recurso; acompanhe a decisão após a publicação oficial.'
      ]
    },

    /* 21. Segurança da conta */
    'cand-seguranca': {
      area: 'candidato',
      titulo: 'Alterar Senha e Gerenciar Sessões',
      passos: [
        {
          id: 'seg-atual',
          titulo: 'Informe sua senha atual (exemplo fictício)',
          instrucao: 'Digite uma senha fictícia no campo Senha Atual (ex.: SenhaAtual@2026) e clique em "Confirmar passo".',
          porque: 'Confirmar a senha atual impede alterações não autorizadas caso você deixe o computador aberto.',
          selector: '#senha_atual',
          tipo: 'input',
          valorDemo: 'SenhaAtual@2026',
          validar: function (el) {
            if (!String(el.value || '').length) {
              return { ok: false, mensagem: 'Informe uma senha fictícia no campo Senha Atual.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'seg-nova',
          titulo: 'Defina uma nova senha (mínimo 8 caracteres)',
          instrucao: 'Digite uma nova senha fictícia diferente da atual (ex.: NovaSenha@2026) e clique em "Confirmar passo".',
          porque: 'Use pelo menos 8 caracteres combinando letras, números e símbolos para proteger sua conta.',
          selector: '#password',
          tipo: 'input',
          valorDemo: 'NovaSenha@2026',
          validar: function (el, doc) {
            const val = String(el.value || '');
            const atual = String(doc.querySelector('#senha_atual')?.value || '');
            if (val.length < 8) {
              return { ok: false, mensagem: 'A nova senha deve conter no mínimo 8 caracteres.' };
            }
            if (val === atual) {
              return { ok: false, mensagem: 'A nova senha precisa ser diferente da senha atual.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'seg-conf',
          titulo: 'Confirme a nova senha',
          instrucao: 'Repita exatamente a nova senha fictícia e clique em "Confirmar passo".',
          porque: 'A confirmação evita erros de digitação que impediriam seu próximo login.',
          selector: '#password_confirmation',
          tipo: 'input',
          valorDemo: 'NovaSenha@2026',
          validar: function (el, doc) {
            const nova = String(doc.querySelector('#password')?.value || '');
            if (String(el.value || '') !== nova) {
              return { ok: false, mensagem: 'A confirmação deve ser idêntica à nova senha.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'seg-salvar',
          titulo: 'Salve a alteração de senha',
          instrucao: 'Clique no botão de atualizar senha para concluir.',
          porque: 'Por segurança, ao trocar sua senha, o sistema encerra automaticamente eventuais sessões abertas em outros dispositivos.',
          resolver: function (doc) {
            const form = doc.querySelector('#senha_atual')?.closest('form');
            return (form && form.querySelector('button[type="submit"]')) || doc.querySelector('#candidato-main-content button[type="submit"]');
          },
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Você praticou a alteração segura de senha com validação de tamanho mínimo e confirmação.',
        'Ao atualizar a senha no sistema real, outras sessões ativas em outros aparelhos são desconectadas automaticamente.'
      ]
    },

    /* 22. Suporte — Abrir chamado */
    'cand-suporte-novo': {
      area: 'candidato',
      titulo: 'Abrir Chamado na Central de Suporte',
      passos: [
        {
          id: 'supn-titulo',
          titulo: 'Informe o assunto do chamado',
          instrucao: 'Digite um resumo claro do seu problema (ex.: Dúvida sobre confirmação de pagamento PIX) e clique em "Confirmar passo".',
          porque: 'Um assunto objetivo ajuda a equipe a priorizar e direcionar seu atendimento mais rapidamente.',
          selector: '#titulo',
          tipo: 'input',
          valorDemo: 'Dúvida sobre confirmação de pagamento PIX',
          validar: function (el) {
            if (String(el.value || '').trim().length < 5) {
              return { ok: false, mensagem: 'Informe um assunto com pelo menos 5 caracteres.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'supn-categoria',
          titulo: 'Selecione a categoria do atendimento',
          instrucao: 'Escolha a categoria correspondente ao seu pedido (ex.: Pagamento ou Cadastro) e clique em "Confirmar passo".',
          porque: 'Cada categoria encaminha o chamado para o setor de atendimento adequado (financeiro, documentação, cadastro etc.).',
          selector: '#categoria',
          tipo: 'select',
          executar: function (el, _doc, helpers) {
            const opt = Array.from(el.options).find(function (o) { return o.value && !o.disabled; });
            if (opt) helpers.setInputValue(el, opt.value);
          },
          validar: function (el) {
            if (!el.value) {
              return { ok: false, mensagem: 'Selecione uma categoria para o chamado.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'supn-mensagem',
          titulo: 'Descreva o ocorrido com clareza',
          instrucao: 'Detalhe sua dúvida ou solicitação (informe o protocolo da inscrição se houver, sem enviar senhas) e clique em "Confirmar passo".',
          porque: 'Quanto mais claro o relato, menos trocas de mensagens serão necessárias para resolver seu pedido.',
          selector: '#mensagem',
          tipo: 'input',
          valorDemo: 'Realizei o pagamento da inscrição INS-2026-DEMO01 via PIX e gostaria de confirmar o status no sistema.',
          validar: function (el) {
            if (String(el.value || '').trim().length < 10) {
              return { ok: false, mensagem: 'Descreva sua solicitação com pelo menos 10 caracteres.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'supn-enviar',
          titulo: 'Envie o chamado e guarde o protocolo',
          instrucao: 'Clique no botão de abrir chamado para registrar sua solicitação (SUP-000001).',
          porque: 'Você poderá acompanhar as respostas e responder novamente pela Central de Suporte (o encerramento definitivo é feito pela equipe).',
          resolver: function (doc) {
            const form = doc.querySelector('#titulo')?.closest('form');
            return (form && form.querySelector('button[type="submit"]')) || doc.querySelector('#candidato-main-content button[type="submit"]');
          },
          tipo: 'submit'
        }
      ],
      resumoConclusao: [
        'Você abriu um chamado completo com assunto, categoria e descrição clara.',
        'Guarde o protocolo SUP gerado para acompanhar as respostas da equipe na Central de Suporte.'
      ]
    },

    /* 23. Autenticidade de Documentos */
    'cand-autenticidade': {
      area: 'candidato',
      titulo: 'Validar Autenticidade de Comprovante Oficial',
      passos: [
        {
          id: 'aut-protocolo',
          titulo: 'Informe o protocolo do comprovante',
          instrucao: 'Digite o protocolo demonstrativo INS-2026-DEMO01 no campo Protocolo e clique em "Confirmar passo".',
          porque: 'Qualquer pessoa ou instituição pode verificar se um comprovante de inscrição ou de recurso emitido pelo AREMAN é autêntico.',
          selector: '#protocolo',
          tipo: 'input',
          valorDemo: 'INS-2026-DEMO01',
          validar: function (el) {
            if (String(el.value || '').trim().length < 5) {
              return { ok: false, mensagem: 'Informe o protocolo demonstrativo INS-2026-DEMO01.' };
            }
            return { ok: true };
          }
        },
        {
          id: 'aut-consultar',
          titulo: 'Consulte a autenticidade do documento',
          instrucao: 'Clique no botão de verificar/consultar para validar o registro oficial.',
          porque: 'O resultado exibe a situação do documento com dados pessoais parcialmente mascarados (LGPD) e confirmação da chave digital.',
          selector: 'main form button[type="submit"]',
          tipo: 'submit',
          verificarAvanco: function (_el, doc) {
            return Boolean(doc.querySelector('#areman-auth-result'));
          }
        },
        {
          id: 'aut-resultado',
          titulo: 'Confira o selo de autenticidade e proteção LGPD',
          instrucao: 'Observe o cartão verde de confirmação exibindo o protocolo, chave SHA-256 e nome/CPF mascarados.',
          porque: 'A consulta confirma a validade jurídica do comprovante sem expor dados pessoais completos publicamente.',
          selector: '#areman-auth-result',
          tipo: 'observe',
          rotuloConfirmar: 'Autenticidade conferida'
        }
      ],
      resumoConclusao: [
        'Você validou um comprovante oficial pelo protocolo e conferiu o retorno com proteção LGPD.',
        'Este mesmo serviço também valida comprovantes de protocolo de recurso (ex.: REC-000001).'
      ]
    }
  });
})();

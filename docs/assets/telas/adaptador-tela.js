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

  // Substituto 100% local para chamadas de rede presentes nos templates reais (CEP, upload, boleto, remoção)
  window.__aremanDemoFetch = function (url) {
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
      return Promise.resolve({
        ok: true,
        status: 200,
        json: function () { return Promise.resolve(data); },
        text: function () { return Promise.resolve(JSON.stringify(data)); }
      });
    }

    const payload = {
      ok: true,
      sucesso: true,
      success: true,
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

    return Promise.resolve({
      ok: true,
      status: 200,
      json: function () { return Promise.resolve(payload); },
      text: function () { return Promise.resolve(JSON.stringify(payload)); }
    });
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
        if (body && typeof body.get === 'function') {
          const f = body.get('arquivo');
          if (f && f.name) {
            fileName = f.name;
            fileSize = f.size || 214000;
          }
        }
        const resp = {
          sucesso: true,
          success: true,
          message: "Documento '" + fileName + "' enviado com sucesso (demonstração).",
          documento: {
            id: Math.floor(Math.random() * 9000) + 100,
            uuid: 'demo-doc-' + Date.now(),
            nome_original: fileName,
            tamanho_bytes: fileSize,
            tamanho_kb: Math.max(1, Math.round(fileSize / 1024)),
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

  function reportHeight() {
    if (window.parent && window.parent !== window) {
      const tela = document.documentElement.getAttribute('data-areman-tela') || '';
      const isAuth = tela === 'cadastro.html' || tela === 'login.html';
      const h = isAuth
        ? 820
        : Math.max(document.documentElement.scrollHeight, document.body.scrollHeight, 820);
      window.parent.postMessage({ type: 'areman-tela-height', height: Math.min(h, 1180) }, '*');
    }
  }

  function handleFormSubmission(form, submitter) {
    const tela = document.documentElement.getAttribute('data-areman-tela') || '';
    const method = String(form.getAttribute('method') || 'GET').toUpperCase();
    const action = form.getAttribute('action') || '';
    const isDraft = !!(
      (submitter && (submitter.value === 'salvar_rascunho' || /rascunho/i.test(submitter.textContent || ''))) ||
      (form.querySelector('input[name="acao"]') && form.querySelector('input[name="acao"]').value === 'salvar_rascunho')
    );

    // Formulários de filtro (GET) permanecem na mesma tela
    if (method === 'GET' || form.hasAttribute('data-demo-partial-form')) {
      showInlineNotice('Filtro aplicado no ambiente demonstrativo.', 'success');
      return;
    }

    // Formulários de saída (Sair) na sidebar/topbar
    if (action === '#' && /sair/i.test(form.textContent || '')) {
      navigateTo('login.html', 'Sessão encerrada com sucesso.', 'success');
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
      navigateTo('processos.html', 'Acesso realizado com sucesso no ambiente demonstrativo.', 'success');
      return;
    }

    // Rascunho em qualquer etapa mantém na própria tela
    if (isDraft) {
      showInlineNotice('Rascunho salvo com sucesso no ambiente demonstrativo.', 'success');
      return;
    }

    // Fluxo contínuo real da jornada de inscrição:
    // Processos -> Etapa 1 -> Etapa 2 -> Etapa 3 -> Etapa 4 -> Etapa 5 -> Conclusão & Pagamento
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

    showInlineNotice('Operação executada no ambiente demonstrativo.', 'success');
  }

  function interceptForms() {
    if (window.__aremanFormsIntercepted) return;
    window.__aremanFormsIntercepted = true;

    // Intercepta chamadas programáticas form.submit() feitas por Alpine após validações/modais reais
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

  function interceptLinks() {
    document.querySelectorAll('a[href="#"], a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        const href = a.getAttribute('href') || '#';
        if (href === '#comprovante-demo') {
          e.preventDefault();
          showInlineNotice('No sistema real, este botão abre o Comprovante Oficial de Inscrição em PDF com protocolo e chave de autenticação.', 'success');
        } else if (href === '#') {
          e.preventDefault();
        }
      });
    });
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
      window.location.reload();
    }
  });

  document.addEventListener('alpine:initialized', function () {
    unlockRealSidebar();
    interceptForms();
    reportHeight();
  });

  document.addEventListener('DOMContentLoaded', function () {
    unlockRealSidebar();
    consumeFlash();
    interceptLinks();
    reportHeight();
    setTimeout(function () {
      unlockRealSidebar();
      interceptForms();
      reportHeight();
    }, 350);
    window.addEventListener('resize', reportHeight);
  });
})();

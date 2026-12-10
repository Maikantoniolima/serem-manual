/**
 * Manual AREMAN — Controle discreto de telas reproduzidas em iframe.
 * Preserva o viewport desktop real (1280px) em escala proporcional dentro da coluna
 * do manual para exibir a tela inteira sem cortar painéis laterais; alterna para 1:1
 * ao expandir ou em telas móveis (< 640px).
 */
(function () {
  'use strict';

  const DESKTOP_WIDTH = 1280;
  const DEFAULT_HEIGHT = 820;

  function applyScale(box) {
    const wrap = box.querySelector('.areman-tela__frame-wrap');
    const iframe = box.querySelector('.areman-tela__iframe');
    if (!wrap || !iframe) return;

    if (box.classList.contains('is-expanded')) {
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.transform = 'none';
      wrap.style.height = '';
      return;
    }

    const availableWidth = wrap.clientWidth;
    if (!availableWidth) return;

    const baseHeight = Number(iframe.dataset.naturalHeight || iframe.dataset.designHeight || DEFAULT_HEIGHT);

    // Escala proporcional preservando a interface completa sem cortar barra lateral nem painéis
    const viewportWidth = window.innerWidth < 600 ? 1024 : DESKTOP_WIDTH;
    const scale = Math.min(1, availableWidth / viewportWidth);
    iframe.style.width = viewportWidth + 'px';
    iframe.style.height = baseHeight + 'px';
    iframe.style.transform = scale < 1 ? 'scale(' + scale.toFixed(4) + ')' : 'none';
    wrap.style.height = Math.ceil(baseHeight * scale) + 'px';
  }

  function buildIframeSrc(baseSrc, guiaId, modo) {
    if (!baseSrc) return '';
    if (!guiaId) return baseSrc;
    const parts = baseSrc.split('#');
    const clean = parts[0].split('?')[0];
    const hash = parts.length > 1 ? '#' + parts.slice(1).join('#') : '';
    const modeParam = modo === 'livre' ? 'livre' : 'guiado';
    return clean + '?guia=' + encodeURIComponent(guiaId) + '&modo=' + encodeURIComponent(modeParam) + hash;
  }

  function mountControlBar(box, iframe, guiaId) {
    if (box.querySelector('.areman-tela__controlbar')) return;

    const titulo = box.getAttribute('data-guia-titulo') || (iframe && iframe.getAttribute('title')) || 'Demonstração interativa';
    const bar = document.createElement('div');
    bar.className = 'areman-tela__controlbar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Controles da demonstração: ' + titulo);
    bar.innerHTML =
      '<div class="areman-tela__controlbar-info">' +
        '<span class="areman-tela__controlbar-title"></span>' +
        '<span class="areman-tela__controlbar-ficticio">Dados fictícios</span>' +
      '</div>' +
      '<div class="areman-tela__controlbar-actions">' +
        '<div class="areman-tela__mode-group" role="group" aria-label="Modo da demonstração">' +
          '<button type="button" class="areman-tela__mode-btn is-active" data-guia-mode="guiado" aria-pressed="true">Guiado</button>' +
          '<button type="button" class="areman-tela__mode-btn" data-guia-mode="livre" aria-pressed="false">Explorar livre</button>' +
        '</div>' +
        '<button type="button" class="areman-tela__btn" data-guia-action="restart">Recomeçar</button>' +
        '<button type="button" class="areman-tela__btn" data-tela-action="expand-top">Expandir</button>' +
      '</div>';

    bar.querySelector('.areman-tela__controlbar-title').textContent = titulo;
    box.insertBefore(bar, box.firstChild);
    box.dataset.guiaModo = 'guiado';

    const btnGuiado = bar.querySelector('[data-guia-mode="guiado"]');
    const btnLivre = bar.querySelector('[data-guia-mode="livre"]');
    const btnRestart = bar.querySelector('[data-guia-action="restart"]');
    const btnExpandTop = bar.querySelector('[data-tela-action="expand-top"]');

    function setModeUI(modo) {
      const isGuiado = modo !== 'livre';
      box.dataset.guiaModo = isGuiado ? 'guiado' : 'livre';
      btnGuiado.classList.toggle('is-active', isGuiado);
      btnGuiado.setAttribute('aria-pressed', isGuiado ? 'true' : 'false');
      btnLivre.classList.toggle('is-active', !isGuiado);
      btnLivre.setAttribute('aria-pressed', !isGuiado ? 'true' : 'false');
    }

    box.__setGuiaModeUI = setModeUI;

    function reloadIframe(modo) {
      const baseSrc = iframe.getAttribute('data-src') || iframe.getAttribute('src');
      if (!baseSrc) return;
      try {
        if (iframe.contentWindow) {
          iframe.contentWindow.postMessage({ type: 'areman-tela-reset' }, '*');
        }
      } catch (_e) {}
      const targetMode = modo || box.dataset.guiaModo || 'guiado';
      iframe.setAttribute('src', buildIframeSrc(baseSrc, guiaId, targetMode));
    }

    box.__reloadGuiaIframe = reloadIframe;

    btnGuiado.addEventListener('click', function () {
      setModeUI('guiado');
      try {
        if (iframe.contentWindow) {
          iframe.contentWindow.postMessage({ type: 'areman-guia-set-mode', modo: 'guiado' }, '*');
        }
      } catch (_e) {}
    });

    btnLivre.addEventListener('click', function () {
      setModeUI('livre');
      try {
        if (iframe.contentWindow) {
          iframe.contentWindow.postMessage({ type: 'areman-guia-set-mode', modo: 'livre' }, '*');
        }
      } catch (_e) {}
    });

    btnRestart.addEventListener('click', function () {
      reloadIframe(box.dataset.guiaModo || 'guiado');
    });

    btnExpandTop.addEventListener('click', function () {
      const btnExpandBottom = box.querySelector('[data-tela-action="expand"]');
      if (btnExpandBottom) {
        btnExpandBottom.click();
      } else {
        const expanded = box.classList.toggle('is-expanded');
        btnExpandTop.textContent = expanded ? 'Fechar' : 'Expandir';
        document.body.style.overflow = expanded ? 'hidden' : '';
        applyScale(box);
      }
    });
  }

  function initTelas() {
    document.querySelectorAll('.areman-tela').forEach(function (box) {
      if (box.dataset.ready === '1') return;
      box.dataset.ready = '1';

      const wrap = box.querySelector('.areman-tela__frame-wrap');
      const iframe = box.querySelector('.areman-tela__iframe');
      const btnReset = box.querySelector('[data-tela-action="reset"]');
      const btnExpand = box.querySelector('[data-tela-action="expand"]');
      const guiaId = (box.getAttribute('data-guia') || (iframe && iframe.getAttribute('data-guia')) || '').trim();

      if (iframe && !iframe.dataset.designHeight) {
        const inlineH = parseInt(iframe.style.height, 10);
        iframe.dataset.designHeight = String(Number.isFinite(inlineH) && inlineH >= 500 ? inlineH : DEFAULT_HEIGHT);
      }

      if (guiaId && iframe) {
        mountControlBar(box, iframe, guiaId);
        const baseSrc = iframe.getAttribute('data-src') || iframe.getAttribute('src');
        if (baseSrc) {
          const expectedSrc = buildIframeSrc(baseSrc, guiaId, 'guiado');
          if (iframe.getAttribute('src') !== expectedSrc) {
            iframe.setAttribute('src', expectedSrc);
          }
        }
      }

      applyScale(box);

      if (typeof ResizeObserver !== 'undefined' && wrap) {
        const ro = new ResizeObserver(function () {
          applyScale(box);
        });
        ro.observe(wrap);
      }

      if (btnReset && iframe) {
        btnReset.addEventListener('click', function () {
          if (guiaId && typeof box.__reloadGuiaIframe === 'function') {
            box.__reloadGuiaIframe(box.dataset.guiaModo || 'guiado');
            return;
          }
          try {
            if (iframe.contentWindow) {
              iframe.contentWindow.postMessage({ type: 'areman-tela-reset' }, '*');
            }
          } catch (_e) {}
          const baseSrc = iframe.getAttribute('data-src') || iframe.getAttribute('src');
          if (baseSrc) {
            iframe.setAttribute('src', baseSrc);
          }
        });
      }

      if (btnExpand) {
        btnExpand.addEventListener('click', function () {
          const expanded = box.classList.toggle('is-expanded');
          btnExpand.textContent = expanded ? 'Fechar' : 'Expandir';
          const btnExpandTop = box.querySelector('[data-tela-action="expand-top"]');
          if (btnExpandTop) btnExpandTop.textContent = expanded ? 'Fechar' : 'Expandir';
          document.body.style.overflow = expanded ? 'hidden' : '';
          try {
            if (iframe && iframe.contentWindow) {
              iframe.contentWindow.postMessage({ type: 'areman-tela-expanded', expanded: expanded }, '*');
            }
          } catch (_e) {}
          applyScale(box);
        });
      }
    });
  }

  window.addEventListener('message', function (event) {
    if (!event.data || typeof event.data !== 'object') return;

    if (event.data.type === 'areman-guia-state') {
      document.querySelectorAll('.areman-tela__iframe').forEach(function (iframe) {
        if (iframe.contentWindow === event.source) {
          const box = iframe.closest('.areman-tela');
          if (box && typeof box.__setGuiaModeUI === 'function') {
            box.__setGuiaModeUI(event.data.modo);
          }
        }
      });
      return;
    }

    if (event.data.type === 'areman-guia-request-restart') {
      document.querySelectorAll('.areman-tela__iframe').forEach(function (iframe) {
        if (iframe.contentWindow === event.source) {
          const box = iframe.closest('.areman-tela');
          if (box && typeof box.__reloadGuiaIframe === 'function') {
            if (typeof box.__setGuiaModeUI === 'function') box.__setGuiaModeUI(event.data.modo || 'guiado');
            box.__reloadGuiaIframe(event.data.modo || 'guiado');
          }
        }
      });
      return;
    }

    if (event.data.type !== 'areman-tela-height') return;
    const height = Number(event.data.height);
    if (!Number.isFinite(height) || height < 420 || height > 1400) return;

    document.querySelectorAll('.areman-tela__iframe').forEach(function (iframe) {
      if (iframe.contentWindow === event.source) {
        iframe.dataset.naturalHeight = String(Math.ceil(height));
        const box = iframe.closest('.areman-tela');
        if (box) applyScale(box);
      }
    });
  });

  window.addEventListener('resize', function () {
    document.querySelectorAll('.areman-tela').forEach(applyScale);
  });

  window.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    document.querySelectorAll('.areman-tela.is-expanded').forEach(function (box) {
      box.classList.remove('is-expanded');
      const btnExpand = box.querySelector('[data-tela-action="expand"]');
      if (btnExpand) btnExpand.textContent = 'Expandir';
      const btnExpandTop = box.querySelector('[data-tela-action="expand-top"]');
      if (btnExpandTop) btnExpandTop.textContent = 'Expandir';
      document.body.style.overflow = '';
      const iframe = box.querySelector('.areman-tela__iframe');
      try {
        if (iframe && iframe.contentWindow) {
          iframe.contentWindow.postMessage({ type: 'areman-tela-expanded', expanded: false }, '*');
        }
      } catch (_e) {}
      applyScale(box);
    });
  });

  const TOC_STORAGE_KEY = 'areman_manual_toc_hidden';

  function initTocToggle() {
    const secondary = document.querySelector('.md-sidebar--secondary');
    const tocNav = secondary && secondary.querySelector('.md-nav--secondary .md-nav__list');
    const article = document.querySelector('.md-content__inner');
    if (!secondary || !tocNav || !article || article.querySelector('.areman-toc-toggle')) return;
    if (!tocNav.querySelector('a')) return;

    let hidden = true;
    try {
      const saved = localStorage.getItem(TOC_STORAGE_KEY);
      if (saved === '0') hidden = false;
      else if (saved === '1') hidden = true;
    } catch (_e) {}

    const wrap = document.createElement('div');
    wrap.className = 'areman-toc-toggle-wrap';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'areman-toc-toggle';

    const iconSvg =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line>' +
      '<line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line>' +
      '</svg>';

    function syncState() {
      document.documentElement.classList.toggle('areman-toc-hidden', hidden);
      btn.setAttribute('aria-expanded', hidden ? 'false' : 'true');
      btn.innerHTML = iconSvg + '<span>' + (hidden ? 'Mostrar índice' : 'Ocultar índice') + '</span>';
      document.querySelectorAll('.areman-tela').forEach(applyScale);
    }

    btn.addEventListener('click', function () {
      hidden = !hidden;
      try {
        localStorage.setItem(TOC_STORAGE_KEY, hidden ? '1' : '0');
      } catch (_e) {}
      syncState();
    });

    wrap.appendChild(btn);
    article.insertBefore(wrap, article.firstChild);
    syncState();
  }

  function initSidebarAccordion() {
    const primaryNav = document.querySelector('.md-nav--primary');
    if (!primaryNav || primaryNav.dataset.accordionReady === '1') return;
    primaryNav.dataset.accordionReady = '1';

    // Mantém apenas o grupo ativo aberto no carregamento inicial (desktop)
    const activeTabList = primaryNav.querySelector('.md-nav__item--active > .md-nav > .md-nav__list');
    if (activeTabList) {
      const items = Array.from(activeTabList.children).filter(function (li) {
        return li.classList.contains('md-nav__item--nested');
      });
      items.forEach(function (li) {
        const toggle = li.querySelector(':scope > input.md-nav__toggle');
        if (!toggle) return;
        const isActiveGroup = li.classList.contains('md-nav__item--active');
        toggle.checked = isActiveGroup;
      });
    }

    // Comportamento estrito de acordeão: ao abrir um grupo, minimiza os grupos irmãos
    primaryNav.addEventListener('change', function (event) {
      const target = event.target;
      if (!target || !target.matches('input.md-nav__toggle') || !target.checked) return;

      const currentItem = target.closest('.md-nav__item--nested');
      const parentList = currentItem && currentItem.parentElement;
      if (!parentList) return;

      Array.from(parentList.children).forEach(function (sibling) {
        if (sibling === currentItem) return;
        const siblingToggle = sibling.querySelector(':scope > input.md-nav__toggle');
        if (siblingToggle && siblingToggle.checked) {
          siblingToggle.checked = false;
        }
      });
    });
  }

  function initAll() {
    initSidebarAccordion();
    initTocToggle();
    initTelas();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();

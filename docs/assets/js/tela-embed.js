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

  let instCounter = 0;

  function buildIframeSrc(baseSrc, guiaId, modo, instId) {
    if (!baseSrc) return '';
    if (!guiaId) return baseSrc;
    const parts = baseSrc.split('#');
    const qIndex = parts[0].indexOf('?');
    const clean = qIndex >= 0 ? parts[0].slice(0, qIndex) : parts[0];
    const existingQuery = qIndex >= 0 ? parts[0].slice(qIndex + 1) : '';
    const hash = parts.length > 1 ? '#' + parts.slice(1).join('#') : '';
    const params = new URLSearchParams(existingQuery);
    params.set('guia', guiaId);
    params.set('modo', modo === 'livre' ? 'livre' : 'guiado');
    if (instId) {
      params.set('inst', instId);
    } else {
      params.delete('inst');
    }
    return clean + '?' + params.toString() + hash;
  }

  function getParentHeaderOffset() {
    let topOffset = 0;
    const header = document.querySelector('.md-header');
    if (header) {
      const hr = header.getBoundingClientRect();
      if (hr.bottom > topOffset && hr.top <= 4) topOffset = Math.max(topOffset, hr.bottom);
    }
    const tabs = document.querySelector('.md-tabs');
    if (tabs) {
      const tr = tabs.getBoundingClientRect();
      const st = window.getComputedStyle(tabs);
      if (st.display !== 'none' && tr.height > 0 && tr.bottom > topOffset && tr.top < topOffset + 8) {
        topOffset = Math.max(topOffset, tr.bottom);
      }
    }
    return Math.ceil(topOffset);
  }

  function getIframeScale(iframe) {
    if (!iframe) return 1;
    const rect = iframe.getBoundingClientRect();
    const baseW = iframe.offsetWidth || rect.width || 1;
    const scale = rect.width / baseW;
    return Number.isFinite(scale) && scale > 0.1 ? scale : 1;
  }

  function sendVisibleBounds(box, iframe) {
    if (!box || !iframe || !iframe.contentWindow) return;
    const expanded = box.classList.contains('is-expanded');
    const scale = getIframeScale(iframe);
    const rect = iframe.getBoundingClientRect();
    const ifrW = iframe.offsetWidth || Math.round(rect.width / scale) || 1280;
    const ifrH = iframe.offsetHeight || Math.round(rect.height / scale) || 820;

    if (expanded) {
      try {
        iframe.contentWindow.postMessage({
          type: 'areman-guia-visible-bounds',
          top: 0,
          bottom: ifrH,
          left: 0,
          right: ifrW,
          expanded: true
        }, '*');
      } catch (_e) {}
      return;
    }

    const headerOffset = getParentHeaderOffset();
    const winTop = headerOffset + 6;
    const winBottom = window.innerHeight - 6;
    const visWinTop = Math.max(rect.top, winTop);
    const visWinBottom = Math.min(rect.bottom, winBottom);

    let top = Math.max(0, Math.round((visWinTop - rect.top) / scale));
    let bottom = Math.min(ifrH, Math.round((visWinBottom - rect.top) / scale));
    if (bottom - top < 180) {
      top = 0;
      bottom = ifrH;
    }

    try {
      iframe.contentWindow.postMessage({
        type: 'areman-guia-visible-bounds',
        top: top,
        bottom: bottom,
        left: 0,
        right: ifrW,
        expanded: false
      }, '*');
    } catch (_e) {}
  }

  function ensureIframeRegionVisible(box, iframe, payload) {
    if (!box || !iframe || box.classList.contains('is-expanded')) {
      sendVisibleBounds(box, iframe);
      return;
    }
    const scale = getIframeScale(iframe);
    const rect = iframe.getBoundingClientRect();
    const headerOffset = getParentHeaderOffset();
    const safeTop = headerOffset + 14;
    const safeBottom = window.innerHeight - 14;
    const availH = Math.max(240, safeBottom - safeTop);

    const tTop = Number(payload.targetTop);
    const tBot = Number(payload.targetBottom);
    const pTop = Number.isFinite(Number(payload.popTop)) ? Number(payload.popTop) : tTop;
    const pBot = Number.isFinite(Number(payload.popBottom)) ? Number(payload.popBottom) : tBot;
    if (!Number.isFinite(tTop) || !Number.isFinite(tBot)) {
      sendVisibleBounds(box, iframe);
      return;
    }

    const unionTopInWin = rect.top + Math.min(tTop, pTop) * scale;
    const unionBotInWin = rect.top + Math.max(tBot, pBot) * scale;
    const targetTopInWin = rect.top + tTop * scale;
    const targetBotInWin = rect.top + tBot * scale;
    const boxTopInWin = box.getBoundingClientRect().top;

    let deltaY = 0;
    if (payload.preferContainerTop && boxTopInWin < safeTop && (unionBotInWin - boxTopInWin) <= availH) {
      deltaY = boxTopInWin - safeTop;
    } else if (unionTopInWin < safeTop) {
      deltaY = unionTopInWin - safeTop - 12;
    } else if (unionBotInWin > safeBottom) {
      const neededDown = unionBotInWin - safeBottom + 12;
      // Nunca empurrar o alvo acima do cabeçalho fixo do MkDocs
      const maxDownWithoutClippingTarget = Math.max(0, targetTopInWin - safeTop - 12);
      deltaY = Math.min(neededDown, maxDownWithoutClippingTarget);
    }

    if (Math.abs(deltaY) > 6) {
      window.scrollBy({ top: Math.round(deltaY), behavior: 'auto' });
    }
    requestAnimationFrame(function () {
      sendVisibleBounds(box, iframe);
    });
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
      iframe.setAttribute('src', buildIframeSrc(baseSrc, guiaId, targetMode, box.dataset.guiaInst || ''));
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
        const instId = box.dataset.guiaInst || ('inst-' + (++instCounter));
        box.dataset.guiaInst = instId;
        mountControlBar(box, iframe, guiaId);
        const baseSrc = iframe.getAttribute('data-src') || iframe.getAttribute('src');
        if (baseSrc) {
          const expectedSrc = buildIframeSrc(baseSrc, guiaId, 'guiado', instId);
          if (iframe.getAttribute('src') !== expectedSrc) {
            iframe.setAttribute('src', expectedSrc);
          }
        }
        iframe.addEventListener('load', function () {
          setTimeout(function () { sendVisibleBounds(box, iframe); }, 180);
        });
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

    if (event.data.type === 'areman-guia-ensure-visible') {
      document.querySelectorAll('.areman-tela__iframe').forEach(function (iframe) {
        if (iframe.contentWindow === event.source) {
          const box = iframe.closest('.areman-tela');
          if (box) ensureIframeRegionVisible(box, iframe, event.data);
        }
      });
      return;
    }

    if (event.data.type === 'areman-guia-request-bounds') {
      document.querySelectorAll('.areman-tela__iframe').forEach(function (iframe) {
        if (iframe.contentWindow === event.source) {
          const box = iframe.closest('.areman-tela');
          if (box) sendVisibleBounds(box, iframe);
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

  let boundsRaf = null;
  function broadcastAllBounds() {
    if (boundsRaf) return;
    boundsRaf = requestAnimationFrame(function () {
      boundsRaf = null;
      document.querySelectorAll('.areman-tela[data-guia]').forEach(function (box) {
        const iframe = box.querySelector('.areman-tela__iframe');
        if (iframe) sendVisibleBounds(box, iframe);
      });
    });
  }

  window.addEventListener('scroll', broadcastAllBounds, { passive: true });
  window.addEventListener('resize', function () {
    document.querySelectorAll('.areman-tela').forEach(applyScale);
    broadcastAllBounds();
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

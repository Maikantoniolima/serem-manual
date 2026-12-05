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

    // Em celulares (< 600px), deixa a própria tela real exibir seu layout mobile nativo
    if (window.innerWidth < 600) {
      iframe.style.width = '100%';
      iframe.style.height = Math.min(baseHeight, 760) + 'px';
      iframe.style.transform = 'none';
      wrap.style.height = Math.min(baseHeight, 760) + 'px';
      return;
    }

    // Em desktop/tablet, renderiza no viewport desktop real (1280px) e escala proporcionalmente
    const scale = Math.min(1, availableWidth / DESKTOP_WIDTH);
    iframe.style.width = DESKTOP_WIDTH + 'px';
    iframe.style.height = baseHeight + 'px';
    iframe.style.transform = scale < 1 ? 'scale(' + scale.toFixed(4) + ')' : 'none';
    wrap.style.height = Math.ceil(baseHeight * scale) + 'px';
  }

  function initTelas() {
    document.querySelectorAll('.areman-tela').forEach(function (box) {
      if (box.dataset.ready === '1') return;
      box.dataset.ready = '1';

      const wrap = box.querySelector('.areman-tela__frame-wrap');
      const iframe = box.querySelector('.areman-tela__iframe');
      const btnReset = box.querySelector('[data-tela-action="reset"]');
      const btnExpand = box.querySelector('[data-tela-action="expand"]');

      if (iframe && !iframe.dataset.designHeight) {
        const inlineH = parseInt(iframe.style.height, 10);
        iframe.dataset.designHeight = String(Number.isFinite(inlineH) && inlineH >= 500 ? inlineH : DEFAULT_HEIGHT);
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
          document.body.style.overflow = expanded ? 'hidden' : '';
          applyScale(box);
        });
      }
    });
  }

  window.addEventListener('message', function (event) {
    if (!event.data || event.data.type !== 'areman-tela-height') return;
    const height = Number(event.data.height);
    if (!Number.isFinite(height) || height < 520 || height > 1400) return;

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
      document.body.style.overflow = '';
      applyScale(box);
    });
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTelas);
  } else {
    initTelas();
  }
})();

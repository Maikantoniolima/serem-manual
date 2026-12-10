/**
 * Manual AREMAN — Motor Compartilhado de Treinamento Guiado (Etapa 3.1)
 * - Navegação controlada pelo usuário: Anterior | Próximo (Concluir no último passo)
 * - Fechamento pelo botão X no cabeçalho (Tooltip + aria-label "Sair do guia")
 * - Mostrar para mim executa a ação real e habilita Próximo sem avançar sozinho
 * - Retorno seguro ao passo anterior (in-place quando visível ou replay determinístico limpo)
 * - Posicionamento inteligente nunca cortado pela viewport e sem sobrepor o alvo
 */
(function () {
  'use strict';

  function getReplayStorageKey(roteiroId, instId) {
    return 'areman_guia_replay_target::' + window.location.pathname + '::' + (roteiroId || '') + '::' + (instId || '');
  }

  function findScrollableAncestor(el) {
    let cur = el ? el.parentElement : null;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      const st = window.getComputedStyle(cur);
      const oy = st.overflowY;
      if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && cur.scrollHeight > cur.clientHeight + 4) {
        return cur;
      }
      cur = cur.parentElement;
    }
    return null;
  }

  function scrollInternalContainerTo(target) {
    if (!target || !target.isConnected) return;
    // 1. Se o alvo está dentro de um container rolável interno (ex.: modal longo), rola apenas esse container
    const scroller = findScrollableAncestor(target);
    if (scroller) {
      const sRect = scroller.getBoundingClientRect();
      const tRect = target.getBoundingClientRect();
      const pad = 28;
      if (tRect.top < sRect.top + pad) {
        scroller.scrollTop = Math.max(0, scroller.scrollTop + (tRect.top - sRect.top) - pad);
      } else if (tRect.bottom > sRect.bottom - pad) {
        scroller.scrollTop = scroller.scrollTop + (tRect.bottom - sRect.bottom) + pad;
      }
    }

    // 2. Se o documento interno do iframe possui rolagem própria e o alvo não é fixed, ajusta apenas o scroll interno
    // (nunca usar target.scrollIntoView(), pois o browser propaga a rolagem para a janela pai sem descontar o .md-header)
    const inFixed = Boolean(target.closest('[role="dialog"], .fixed'));
    const docEl = document.scrollingElement || document.documentElement;
    const vh = window.innerHeight || 800;
    if (!inFixed && docEl && docEl.scrollHeight > vh + 8) {
      const r = target.getBoundingClientRect();
      const pad = 40;
      if (r.top < pad) {
        window.scrollBy({ top: Math.round(r.top - pad), behavior: 'auto' });
      } else if (r.bottom > vh - pad) {
        const isTall = r.height > vh * 0.6;
        const delta = isTall ? (r.top - pad) : (r.bottom - (vh - pad));
        window.scrollBy({ top: Math.round(delta), behavior: 'auto' });
      }
    }
  }

  function evaluateValidation(step, target) {
    if (!step || typeof step.validar !== 'function') return { ok: true, mensagem: '' };
    const res = step.validar(target, document);
    if (res === false) {
      return { ok: false, mensagem: step.mensagemErro || 'Preencha corretamente este campo antes de avançar.' };
    }
    if (res && typeof res === 'object' && res.ok === false) {
      return { ok: false, mensagem: res.mensagem || step.mensagemErro || 'Preencha corretamente este campo antes de avançar.' };
    }
    return { ok: true, mensagem: '' };
  }

  function getParams() {
    try {
      const sp = new URLSearchParams(window.location.search || '');
      return {
        guia: (sp.get('guia') || '').trim(),
        modo: (sp.get('modo') || 'guiado').trim().toLowerCase(),
        inst: (sp.get('inst') || '').trim()
      };
    } catch (_e) {
      return { guia: '', modo: 'guiado', inst: '' };
    }
  }

  function isElementVisible(el) {
    if (!el || !el.isConnected) return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function findTarget(step) {
    if (!step) return null;
    if (typeof step.resolver === 'function') {
      return step.resolver(document);
    }
    const selectors = Array.isArray(step.selector) ? step.selector : [step.selector];
    for (let i = 0; i < selectors.length; i++) {
      const sel = selectors[i];
      if (!sel) continue;
      const nodes = document.querySelectorAll(sel);
      for (let j = 0; j < nodes.length; j++) {
        if (isElementVisible(nodes[j])) return nodes[j];
      }
    }
    for (let i = 0; i < selectors.length; i++) {
      const first = selectors[i] ? document.querySelector(selectors[i]) : null;
      if (first) return first;
    }
    return null;
  }

  function setInputValue(el, value) {
    if (!el) return;
    el.focus();
    const proto = el.tagName === 'TEXTAREA'
      ? window.HTMLTextAreaElement.prototype
      : (el.tagName === 'SELECT' ? window.HTMLSelectElement.prototype : window.HTMLInputElement.prototype);
    const desc = Object.getOwnPropertyDescriptor(proto, 'value');
    if (desc && typeof desc.set === 'function') {
      desc.set.call(el, value);
    } else {
      el.value = value;
    }
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function executeStepAction(step, target) {
    if (!step || !target) return;
    if (typeof step.executar === 'function') {
      step.executar(target, document, { setInputValue });
      return;
    }
    if (step.tipo === 'input') {
      setInputValue(target, step.valorDemo || '');
      return;
    }
    if (step.tipo === 'select') {
      const val = step.valorDemo || target.value;
      setInputValue(target, val);
      return;
    }
    if (step.tipo === 'radio') {
      target.click();
      target.dispatchEvent(new Event('change', { bubbles: true }));
      return;
    }
    if (step.tipo === 'observe') {
      return;
    }
    target.click();
  }

  class AremanTreinamentoGuiado {
    constructor(roteiroId, roteiro, initialMode, instId) {
      this.roteiroId = roteiroId;
      this.instId = instId || '';
      this.roteiro = roteiro;
      this.modo = initialMode === 'livre' ? 'livre' : 'guiado';
      this.passoAtual = 0;
      this.stepCompleted = false;
      this.concluido = false;
      this.ativo = false;
      this.replaying = false;
      this.ui = null;
      this.currentTarget = null;
      this.parentBounds = null;
      this.boundTargetListeners = [];
      this.rafId = null;
      this.observer = null;
      this.pendingVerifyTimer = null;
      this.ringStatusTimer = null;
      this.globalBound = false;

      this._onViewportChange = this._schedulePosition.bind(this);
      this._onKeyDown = this._handleKeyDown.bind(this);
      this._onMessage = this._handleMessage.bind(this);
    }

    init() {
      if (typeof this.roteiro.estadoInicial === 'function') {
        try {
          this.roteiro.estadoInicial(document);
        } catch (_e) {}
      }

      window.addEventListener('message', this._onMessage);

      // Verifica se há pedido de retorno determinístico (replay) após reload limpo (isolado por tela + roteiro + instância)
      let replayTarget = null;
      const replayKey = getReplayStorageKey(this.roteiroId, this.instId);
      try {
        const raw = sessionStorage.getItem(replayKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.guia === this.roteiroId && Number.isInteger(parsed.targetStep)) {
            sessionStorage.removeItem(replayKey);
            replayTarget = parsed.targetStep;
          }
        }
      } catch (_e) {}

      if (replayTarget !== null && replayTarget >= 0) {
        this._replayToStep(replayTarget);
        return;
      }

      if (this.modo === 'guiado') {
        this.start();
      } else {
        this._notifyParent();
      }
    }

    async _replayToStep(targetIndex) {
      this.replaying = true;
      this.modo = 'guiado';
      this.ativo = true;
      const passos = this.roteiro.passos || [];
      const clamped = Math.max(0, Math.min(targetIndex, passos.length - 1));

      for (let i = 0; i < clamped; i++) {
        const st = passos[i];
        if (typeof st.antesDeExibir === 'function') {
          try { st.antesDeExibir(document); } catch (_e) {}
        }
        let el = null;
        for (let t = 0; t < 15; t++) {
          el = findTarget(st);
          if (el && isElementVisible(el)) break;
          await new Promise((r) => setTimeout(r, 80));
        }
        if (el) {
          executeStepAction(st, el);
          await new Promise((r) => setTimeout(r, 220));
        }
      }

      this.replaying = false;
      this.passoAtual = clamped;
      this._ensureUI();
      this._attachGlobalObservers();
      this._renderStep(this.passoAtual, true);
      this._notifyParent();
    }

    start() {
      this.modo = 'guiado';
      this.concluido = false;
      this.ativo = true;
      this._ensureUI();
      this._attachGlobalObservers();
      this._renderStep(this.passoAtual, true);
      this._notifyParent();
    }

    stop(novoModo) {
      this.modo = novoModo || 'livre';
      this.ativo = false;
      this._clearTargetListeners();
      this._detachGlobalObservers();
      this._removeUI();
      this._notifyParent();
    }

    restart() {
      try { sessionStorage.removeItem(getReplayStorageKey(this.roteiroId, this.instId)); } catch (_e) {}
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({
          type: 'areman-guia-request-restart',
          guia: this.roteiroId,
          modo: 'guiado'
        }, '*');
      } else {
        window.location.reload();
      }
    }

    _notifyParent() {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({
          type: 'areman-guia-state',
          guia: this.roteiroId,
          titulo: this.roteiro.titulo || '',
          modo: this.modo,
          passoAtual: this.passoAtual + 1,
          totalPassos: (this.roteiro.passos || []).length,
          concluido: this.concluido
        }, '*');
      }
    }

    _handleMessage(event) {
      const data = event && event.data;
      if (!data || typeof data !== 'object') return;
      if (data.type === 'areman-guia-set-mode') {
        if (data.modo === 'livre') {
          this.stop('livre');
        } else if (data.modo === 'guiado') {
          if (this.concluido) {
            this.restart();
          } else {
            this.start();
          }
        }
      } else if (data.type === 'areman-guia-restart') {
        this.restart();
      } else if (data.type === 'areman-guia-visible-bounds') {
        const top = Number(data.top);
        const bottom = Number(data.bottom);
        if (Number.isFinite(top) && Number.isFinite(bottom) && bottom - top >= 140) {
          this.parentBounds = {
            top: Math.max(0, top),
            bottom: bottom,
            expanded: Boolean(data.expanded)
          };
          if (this.ativo) this._schedulePosition();
        }
      }
    }

    _notifyParentEnsureVisible(preferContainerTop) {
      if (!window.parent || window.parent === window || !this.currentTarget || !this.ui || !this.ui.popover) return;
      try {
        const tr = this.currentTarget.getBoundingClientRect();
        const pr = this.ui.popover.getBoundingClientRect();
        window.parent.postMessage({
          type: 'areman-guia-ensure-visible',
          targetTop: tr.top,
          targetBottom: tr.bottom,
          popTop: pr.top,
          popBottom: pr.bottom,
          preferContainerTop: Boolean(preferContainerTop)
        }, '*');
      } catch (_e) {}
    }

    _ensureUI() {
      if (this.ui) return;

      const makePart = (cls) => {
        const div = document.createElement('div');
        div.className = 'areman-guia-backdrop-part ' + cls;
        div.setAttribute('aria-hidden', 'true');
        div.setAttribute('data-areman-guia-ui', '1');
        div.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          this._showWrongActionFeedback();
        });
        document.body.appendChild(div);
        return div;
      };

      const top = makePart('areman-guia-backdrop-top');
      const right = makePart('areman-guia-backdrop-right');
      const bottom = makePart('areman-guia-backdrop-bottom');
      const left = makePart('areman-guia-backdrop-left');

      const ring = document.createElement('div');
      ring.className = 'areman-guia-ring';
      ring.setAttribute('aria-hidden', 'true');
      ring.setAttribute('data-areman-guia-ui', '1');
      document.body.appendChild(ring);

      const popover = document.createElement('div');
      popover.className = 'areman-guia-popover';
      popover.setAttribute('role', 'dialog');
      popover.setAttribute('aria-live', 'polite');
      popover.setAttribute('data-areman-guia-popover', '1');
      popover.setAttribute('data-areman-guia-ui', '1');
      popover.innerHTML =
        '<div class="areman-guia-popover__head">' +
          '<div class="areman-guia-popover__meta">' +
            '<span class="areman-guia-popover__step" data-guia-step-label></span>' +
            '<button type="button" class="areman-guia-popover__close" data-guia-action="exit" title="Sair do guia" aria-label="Sair do guia">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>' +
              '</svg>' +
            '</button>' +
          '</div>' +
          '<div class="areman-guia-popover__progress"><div class="areman-guia-popover__progress-fill" data-guia-progress></div></div>' +
        '</div>' +
        '<div class="areman-guia-popover__body">' +
          '<h4 class="areman-guia-popover__title" data-guia-title></h4>' +
          '<p class="areman-guia-popover__inst" data-guia-inst></p>' +
          '<div class="areman-guia-popover__why"><strong>Por quê?</strong><span data-guia-why></span></div>' +
          '<div class="areman-guia-popover__alert" data-guia-alert role="alert"></div>' +
          '<div class="areman-guia-popover__ok" data-guia-ok role="status"></div>' +
        '</div>' +
        '<div class="areman-guia-popover__aux" data-guia-aux>' +
          '<button type="button" class="areman-guia-btn areman-guia-btn--secondary" data-guia-action="auto">Mostrar para mim</button>' +
        '</div>' +
        '<div class="areman-guia-popover__foot">' +
          '<button type="button" class="areman-guia-btn areman-guia-btn--ghost" data-guia-action="prev">' +
            '<span aria-hidden="true">←</span><span>Anterior</span>' +
          '</button>' +
          '<button type="button" class="areman-guia-btn areman-guia-btn--primary" data-guia-action="next">' +
            '<span data-guia-next-label>Próximo</span><span aria-hidden="true" data-guia-next-icon>→</span>' +
          '</button>' +
        '</div>';
      document.body.appendChild(popover);

      // Impede que cliques no balão fechem modais abertos via @click.outside do Alpine
      ['click', 'mousedown', 'pointerdown'].forEach((evName) => {
        popover.addEventListener(evName, (e) => {
          e.stopPropagation();
        });
      });

      popover.querySelector('[data-guia-action="exit"]').addEventListener('click', () => this.stop('livre'));
      popover.querySelector('[data-guia-action="auto"]').addEventListener('click', () => this.showForMe());
      popover.querySelector('[data-guia-action="prev"]').addEventListener('click', () => this.goPrev());
      popover.querySelector('[data-guia-action="next"]').addEventListener('click', () => this.goNext());

      this.ui = { top, right, bottom, left, ring, popover, doneEl: null };
    }

    _removeUI() {
      if (!this.ui) return;
      [this.ui.top, this.ui.right, this.ui.bottom, this.ui.left, this.ui.ring, this.ui.popover, this.ui.doneEl].forEach((el) => {
        if (el && el.parentNode) el.parentNode.removeChild(el);
      });
      this.ui = null;
    }

    _attachGlobalObservers() {
      if (this.globalBound) return;
      this.globalBound = true;
      window.addEventListener('resize', this._onViewportChange, { passive: true });
      window.addEventListener('scroll', this._onViewportChange, { passive: true, capture: true });
      window.addEventListener('keydown', this._onKeyDown);
      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', this._onViewportChange, { passive: true });
        window.visualViewport.addEventListener('scroll', this._onViewportChange, { passive: true });
      }

      if (typeof MutationObserver !== 'undefined' && !this.observer) {
        this.observer = new MutationObserver(() => this._schedulePosition());
        this.observer.observe(document.body, {
          attributes: true,
          childList: true,
          subtree: true,
          attributeFilter: ['style', 'class', 'hidden', 'disabled']
        });
      }
    }

    _detachGlobalObservers() {
      if (!this.globalBound) return;
      this.globalBound = false;
      window.removeEventListener('resize', this._onViewportChange);
      window.removeEventListener('scroll', this._onViewportChange, true);
      window.removeEventListener('keydown', this._onKeyDown);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', this._onViewportChange);
        window.visualViewport.removeEventListener('scroll', this._onViewportChange);
      }
      if (this.observer) {
        this.observer.disconnect();
        this.observer = null;
      }
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      if (this.ringStatusTimer) {
        clearTimeout(this.ringStatusTimer);
        this.ringStatusTimer = null;
      }
    }

    _handleKeyDown(e) {
      if (!this.ativo) return;
      if (e.key === 'Escape' && this.ui && this.ui.doneEl) {
        e.preventDefault();
        this.stop('livre');
      }
    }

    _clearTargetListeners() {
      this.boundTargetListeners.forEach(({ el, event, fn, capture }) => {
        try {
          el.removeEventListener(event, fn, capture);
        } catch (_e) {}
      });
      this.boundTargetListeners = [];
      if (this.pendingVerifyTimer) {
        clearTimeout(this.pendingVerifyTimer);
        this.pendingVerifyTimer = null;
      }
    }

    _addTargetListener(el, event, fn, capture) {
      el.addEventListener(event, fn, !!capture);
      this.boundTargetListeners.push({ el, event, fn, capture: !!capture });
    }

    _showAlert(msg) {
      if (!this.ui || !this.ui.popover) return;
      const alertEl = this.ui.popover.querySelector('[data-guia-alert]');
      const okEl = this.ui.popover.querySelector('[data-guia-ok]');
      if (!alertEl) return;
      if (!msg) {
        alertEl.textContent = '';
        alertEl.classList.remove('is-visible');
        return;
      }
      if (okEl) {
        okEl.textContent = '';
        okEl.classList.remove('is-visible');
      }
      alertEl.textContent = msg;
      alertEl.classList.add('is-visible');
      if (this.ui.ring) {
        this.ui.ring.classList.remove('is-success');
        this.ui.ring.classList.add('is-warning');
        if (this.ringStatusTimer) clearTimeout(this.ringStatusTimer);
        this.ringStatusTimer = setTimeout(() => {
          if (this.ui && this.ui.ring) this.ui.ring.classList.remove('is-warning');
        }, 1200);
      }
      this._schedulePosition();
    }

    _showStepConfirmed(msg) {
      if (!this.ui || !this.ui.popover) return;
      const alertEl = this.ui.popover.querySelector('[data-guia-alert]');
      const okEl = this.ui.popover.querySelector('[data-guia-ok]');
      if (alertEl) {
        alertEl.textContent = '';
        alertEl.classList.remove('is-visible');
      }
      if (okEl) {
        okEl.textContent = msg || '';
        okEl.classList.toggle('is-visible', Boolean(msg));
      }
      if (this.ui.ring) {
        this.ui.ring.classList.remove('is-warning');
        this.ui.ring.classList.toggle('is-success', Boolean(msg));
      }
      this._syncNavButtons();
      this._schedulePosition();
    }

    _showWrongActionFeedback() {
      const step = this.roteiro.passos[this.passoAtual];
      const msg = (step && step.mensagemErroClique)
        ? step.mensagemErroClique
        : 'Ação fora do passo atual. Interaja com o elemento destacado ou clique em "Mostrar para mim".';
      this._showAlert(msg);
    }

    _markStepCompleted(source) {
      if (!this.ativo) return;
      this.stepCompleted = true;
      const isLast = this.passoAtual >= (this.roteiro.passos || []).length - 1;
      const nextWord = isLast ? 'Concluir' : 'Próximo';
      const msg = source === 'auto'
        ? '✓ Demonstração executada. Observe o resultado e clique em ' + nextWord + '.'
        : '✓ Ação validada. Clique em ' + nextWord + ' para continuar.';
      this._showStepConfirmed(msg);
    }

    _syncNavButtons() {
      if (!this.ui || !this.ui.popover) return;
      const passos = this.roteiro.passos || [];
      const isFirst = this.passoAtual <= 0;
      const isLast = this.passoAtual >= passos.length - 1;
      const step = passos[this.passoAtual];

      const prevBtn = this.ui.popover.querySelector('[data-guia-action="prev"]');
      const nextBtn = this.ui.popover.querySelector('[data-guia-action="next"]');
      const nextLabel = this.ui.popover.querySelector('[data-guia-next-label]');
      const nextIcon = this.ui.popover.querySelector('[data-guia-next-icon]');
      const auxWrap = this.ui.popover.querySelector('[data-guia-aux]');

      if (prevBtn) {
        prevBtn.disabled = isFirst;
      }
      if (nextBtn) {
        nextBtn.disabled = !this.stepCompleted;
        nextBtn.classList.toggle('areman-guia-btn--complete', isLast);
        nextBtn.classList.toggle('areman-guia-btn--primary', !isLast);
      }
      if (nextLabel) {
        nextLabel.textContent = isLast ? 'Concluir' : 'Próximo';
      }
      if (nextIcon) {
        nextIcon.textContent = isLast ? '✓' : '→';
      }
      if (auxWrap) {
        auxWrap.style.display = (step && step.tipo === 'observe') ? 'none' : 'flex';
      }
    }

    goNext() {
      if (!this.ativo) return;
      const step = this.roteiro.passos[this.passoAtual];
      const target = this.currentTarget || findTarget(step);

      // Revalida campos antes de permitir avanço
      if (step && (step.tipo === 'input' || step.tipo === 'select') && typeof step.validar === 'function' && target) {
        const res = evaluateValidation(step, target);
        if (!res.ok) {
          this.stepCompleted = false;
          this._syncNavButtons();
          this._showAlert(res.mensagem);
          try { target.focus(); } catch (_e) {}
          return;
        }
      }

      if (!this.stepCompleted) {
        this._showAlert('Conclua a ação destacada (ou clique em "Mostrar para mim") para habilitar Próximo.');
        return;
      }

      this._renderStep(this.passoAtual + 1, true);
    }

    goPrev() {
      if (!this.ativo || this.passoAtual <= 0) return;
      const targetIndex = this.passoAtual - 1;
      const prevStep = this.roteiro.passos[targetIndex];
      const currentStep = this.roteiro.passos[this.passoAtual];

      // Se o passo atual era apenas observação ou o alvo anterior continua visível no mesmo contexto
      // (sem mutação de aba/modal), volta imediatamente in-place sem recarregar.
      const prevTarget = findTarget(prevStep);
      const canReturnInPlace = prevStep && prevTarget && isElementVisible(prevTarget) &&
        (prevStep.tipo === 'observe' || prevStep.tipo === 'input' || prevStep.tipo === 'select') &&
        (!currentStep || currentStep.tipo === 'observe' || currentStep.tipo === 'input' || currentStep.tipo === 'select' || !this.stepCompleted);

      if (canReturnInPlace) {
        this._renderStep(targetIndex, true);
        return;
      }

      // Retorno seguro com reconstrução determinística do estado inicial até o passo anterior
      try {
        sessionStorage.setItem(getReplayStorageKey(this.roteiroId, this.instId), JSON.stringify({
          guia: this.roteiroId,
          targetStep: targetIndex
        }));
        window.location.reload();
      } catch (_e) {
        this._showAlert('Não foi possível restaurar automaticamente o passo anterior. Utilize "Recomeçar" na barra superior.');
      }
    }

    _renderStep(index, shouldScroll) {
      if (!this.ativo) return;
      const passos = this.roteiro.passos || [];
      if (index >= passos.length) {
        this._showCompletion();
        return;
      }

      this.passoAtual = index;
      const step = passos[index];
      this._clearTargetListeners();
      this._showAlert('');
      this._showStepConfirmed('');

      // Etapas de observação sem validação obrigatória habilitam Próximo imediatamente
      this.stepCompleted = (step.tipo === 'observe' && typeof step.validar !== 'function');

      if (typeof step.antesDeExibir === 'function') {
        try {
          step.antesDeExibir(document);
        } catch (_e) {}
      }

      const tryMount = (attempt) => {
        if (!this.ativo || this.passoAtual !== index) return;
        const target = findTarget(step);
        if (!target || !isElementVisible(target)) {
          if (attempt < 15) {
            setTimeout(() => tryMount(attempt + 1), 110);
            return;
          }
        }

        this.currentTarget = target;
        this._updatePopoverContent(step, index, passos.length);
        this._bindStepValidation(step, target);

        // Se o campo já estiver válido (ex.: ao voltar ao passo anterior), habilita Próximo
        if ((step.tipo === 'input' || step.tipo === 'select') && target && typeof step.validar === 'function') {
          const pre = evaluateValidation(step, target);
          if (pre.ok) {
            this.stepCompleted = true;
          }
        }
        this._syncNavButtons();

        if (target && shouldScroll) {
          scrollInternalContainerTo(target);
        }

        const preferTop = index === 0 || Boolean(target && target.closest('[role="dialog"], .fixed'));
        this._positionElements();
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (!this.ativo) return;
            this._positionElements();
            if (shouldScroll) {
              this._notifyParentEnsureVisible(preferTop);
            }
          });
        });
        setTimeout(() => {
          if (!this.ativo) return;
          this._positionElements();
        }, 200);
        if (typeof window.__aremanReportHeight === 'function') {
          setTimeout(() => window.__aremanReportHeight(false), 160);
        }
        this._notifyParent();
      };

      tryMount(0);
    }

    _updatePopoverContent(step, index, total) {
      if (!this.ui || !this.ui.popover) return;
      const p = this.ui.popover;
      p.querySelector('[data-guia-step-label]').textContent = 'Passo ' + (index + 1) + ' de ' + total;
      p.querySelector('[data-guia-progress]').style.width = Math.round(((index + 1) / total) * 100) + '%';
      p.querySelector('[data-guia-title]').textContent = step.titulo || '';
      p.querySelector('[data-guia-inst]').textContent = step.instrucao || '';
      p.querySelector('[data-guia-why]').textContent = step.porque || '';
      this._syncNavButtons();
    }

    _bindStepValidation(step, target) {
      if (!target) return;

      if (step.tipo === 'click' || step.tipo === 'submit' || step.tipo === 'radio') {
        const handler = () => {
          if (!this.ativo) return;
          if (typeof step.validar === 'function') {
            const res = evaluateValidation(step, target);
            if (!res.ok) {
              this.stepCompleted = false;
              this._syncNavButtons();
              this._showAlert(res.mensagem);
              return;
            }
          }
          this._waitAndVerifyCompletion(step, target, 0, 'manual');
        };
        this._addTargetListener(target, 'click', handler, false);
        if (step.tipo === 'radio') {
          this._addTargetListener(target, 'change', handler, false);
        }
      } else if (step.tipo === 'input') {
        const checkVal = (showErrorIfInvalid) => {
          if (!this.ativo) return;
          if (typeof step.validar === 'function') {
            const res = evaluateValidation(step, target);
            if (!res.ok) {
              this.stepCompleted = false;
              this._syncNavButtons();
              if (showErrorIfInvalid) {
                this._showAlert(res.mensagem);
              }
              return;
            }
          }
          this._markStepCompleted('manual');
        };
        this._addTargetListener(target, 'input', () => checkVal(false), false);
        this._addTargetListener(target, 'blur', () => checkVal(true), false);
        this._addTargetListener(target, 'keydown', (e) => {
          if (e.key === 'Enter' && target.tagName !== 'TEXTAREA') {
            e.preventDefault();
            checkVal(true);
          }
        }, false);
      } else if (step.tipo === 'select') {
        this._addTargetListener(target, 'change', () => {
          if (!this.ativo) return;
          if (typeof step.validar === 'function') {
            const res = evaluateValidation(step, target);
            if (!res.ok) {
              this.stepCompleted = false;
              this._syncNavButtons();
              this._showAlert(res.mensagem);
              return;
            }
          }
          this._markStepCompleted('manual');
        }, false);
      }
    }

    _waitAndVerifyCompletion(step, target, attempt, source) {
      if (!this.ativo || this.concluido) return;
      if (this.pendingVerifyTimer) {
        clearTimeout(this.pendingVerifyTimer);
        this.pendingVerifyTimer = null;
      }
      const checkDelay = attempt === 0 ? 140 : 120;
      this.pendingVerifyTimer = setTimeout(() => {
        if (!this.ativo || this.concluido) return;
        if (typeof step.verificarAvanco === 'function') {
          const ok = step.verificarAvanco(target, document);
          if (!ok) {
            if (attempt < 10) {
              this._waitAndVerifyCompletion(step, target, attempt + 1, source);
              return;
            }
            this.stepCompleted = false;
            this._syncNavButtons();
            this._showAlert(step.mensagemErroEstado || 'Complete a ação destacada para habilitar Próximo.');
            return;
          }
        }
        this._markStepCompleted(source);
      }, checkDelay);
    }

    showForMe() {
      if (!this.ativo) return;
      const step = this.roteiro.passos[this.passoAtual];
      const target = this.currentTarget || findTarget(step);
      if (!step || !target) return;

      this._showAlert('');

      if (step.tipo === 'observe') {
        this._markStepCompleted('auto');
        return;
      }

      executeStepAction(step, target);

      if (step.tipo === 'input' || step.tipo === 'select') {
        setTimeout(() => {
          if (!this.ativo) return;
          if (typeof step.validar === 'function') {
            const res = evaluateValidation(step, target);
            if (!res.ok) {
              this._showAlert(res.mensagem);
              return;
            }
          }
          this._markStepCompleted('auto');
        }, 120);
        return;
      }

      this._waitAndVerifyCompletion(step, target, 0, 'auto');
    }

    _showCompletion() {
      if (this.concluido) return;
      this.concluido = true;
      this._clearTargetListeners();
      this._detachGlobalObservers();

      if (this.ui) {
        [this.ui.top, this.ui.right, this.ui.bottom, this.ui.left, this.ui.ring, this.ui.popover].forEach((el) => {
          if (el) el.style.display = 'none';
        });

        const resumoItens = Array.isArray(this.roteiro.resumoConclusao) ? this.roteiro.resumoConclusao : [];
        const listHtml = resumoItens.length
          ? '<ul class="areman-guia-done-card__list">' + resumoItens.map((item) => '<li>' + item + '</li>').join('') + '</ul>'
          : '';

        const wrap = document.createElement('div');
        wrap.className = 'areman-guia-done-backdrop';
        wrap.setAttribute('role', 'dialog');
        wrap.setAttribute('aria-modal', 'true');
        wrap.setAttribute('data-areman-guia-done', '1');
        wrap.setAttribute('data-areman-guia-ui', '1');
        wrap.innerHTML =
          '<div class="areman-guia-done-card">' +
            '<div class="areman-guia-done-card__head">' +
              '<span class="areman-guia-done-card__icon" aria-hidden="true">✓</span>' +
              '<div>' +
                '<h3 class="areman-guia-done-card__title">Treinamento concluído</h3>' +
                '<p class="areman-guia-done-card__subtitle">' + (this.roteiro.titulo || 'Procedimento operacional') + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="areman-guia-done-card__body">' +
              '<p style="margin:0;">Você concluiu todas as etapas deste procedimento com segurança no ambiente demonstrativo.</p>' +
              listHtml +
            '</div>' +
            '<div class="areman-guia-done-card__foot">' +
              '<button type="button" class="areman-guia-btn areman-guia-btn--ghost" data-done-action="explore">Explorar livre</button>' +
              '<button type="button" class="areman-guia-btn areman-guia-btn--primary" data-done-action="restart">Recomeçar treinamento</button>' +
            '</div>' +
          '</div>';
        document.body.appendChild(wrap);
        this.ui.doneEl = wrap;

        wrap.querySelector('[data-done-action="explore"]').addEventListener('click', () => this.stop('livre'));
        wrap.querySelector('[data-done-action="restart"]').addEventListener('click', () => this.restart());
      }

      this._notifyParent();
    }

    _schedulePosition() {
      if (!this.ativo || this.concluido) return;
      if (this.rafId) return;
      this.rafId = requestAnimationFrame(() => {
        this.rafId = null;
        this._positionElements();
      });
    }

    _positionElements() {
      if (!this.ativo || !this.ui || this.concluido) return;
      const step = this.roteiro.passos[this.passoAtual];
      if (!step) return;

      const target = findTarget(step);
      this.currentTarget = target;
      const vv = window.visualViewport;
      const vw = vv ? Math.floor(vv.width) : window.innerWidth;
      const vh = vv ? Math.floor(vv.height) : window.innerHeight;
      const margin = 10;

      const pop = this.ui.popover;
      pop.style.maxHeight = Math.max(200, vh - margin * 2) + 'px';

      if (!target || !isElementVisible(target)) {
        this.ui.top.style.cssText = 'top:0;left:0;width:100vw;height:100vh;';
        this.ui.right.style.cssText = 'width:0;height:0;';
        this.ui.bottom.style.cssText = 'width:0;height:0;';
        this.ui.left.style.cssText = 'width:0;height:0;';
        this.ui.ring.style.display = 'none';
        const pw0 = Math.min(pop.offsetWidth || 360, vw - margin * 2);
        const ph0 = Math.min(pop.offsetHeight || 240, vh - margin * 2);
        pop.style.top = Math.max(margin, Math.round((vh - ph0) / 2)) + 'px';
        pop.style.left = Math.max(margin, Math.round((vw - pw0) / 2)) + 'px';
        return;
      }

      const pad = 6;
      const r = target.getBoundingClientRect();
      const top = Math.max(0, Math.round(r.top - pad));
      const left = Math.max(0, Math.round(r.left - pad));
      const right = Math.min(vw, Math.round(r.right + pad));
      const bottom = Math.min(vh, Math.round(r.bottom + pad));
      const width = Math.max(0, right - left);
      const height = Math.max(0, bottom - top);

      // 4 painéis ao redor do alvo — alvo permanece 100% interativo
      this.ui.top.style.top = '0px';
      this.ui.top.style.left = '0px';
      this.ui.top.style.width = vw + 'px';
      this.ui.top.style.height = top + 'px';

      this.ui.bottom.style.top = bottom + 'px';
      this.ui.bottom.style.left = '0px';
      this.ui.bottom.style.width = vw + 'px';
      this.ui.bottom.style.height = Math.max(0, vh - bottom) + 'px';

      this.ui.left.style.top = top + 'px';
      this.ui.left.style.left = '0px';
      this.ui.left.style.width = left + 'px';
      this.ui.left.style.height = height + 'px';

      this.ui.right.style.top = top + 'px';
      this.ui.right.style.left = right + 'px';
      this.ui.right.style.width = Math.max(0, vw - right) + 'px';
      this.ui.right.style.height = height + 'px';

      this.ui.ring.style.display = 'block';
      this.ui.ring.style.top = top + 'px';
      this.ui.ring.style.left = left + 'px';
      this.ui.ring.style.width = width + 'px';
      this.ui.ring.style.height = height + 'px';

      // Posicionamento inteligente dentro da área efetivamente visível (interseção iframe ∩ janela externa)
      const visTop = (this.parentBounds && !this.parentBounds.expanded)
        ? Math.max(margin, Math.min(vh - 180, this.parentBounds.top + margin))
        : margin;
      const visBottom = (this.parentBounds && !this.parentBounds.expanded)
        ? Math.min(vh - margin, Math.max(visTop + 170, this.parentBounds.bottom - margin))
        : (vh - margin);
      const visHeight = Math.max(170, visBottom - visTop);

      const gap = 12;
      const pw = Math.min(pop.offsetWidth || 360, vw - margin * 2);
      const naturalPh = pop.scrollHeight || pop.offsetHeight || 250;

      const spaceBelow = Math.max(0, visBottom - bottom - gap);
      const spaceAbove = Math.max(0, top - visTop - gap);
      const spaceRight = Math.max(0, vw - right - gap - margin);
      const spaceLeft = Math.max(0, left - gap - margin);

      let popTop = visTop;
      let popLeft = margin;
      let maxH = visHeight;

      if (spaceBelow >= naturalPh) {
        popTop = bottom + gap;
        popLeft = Math.min(Math.max(margin, left), vw - pw - margin);
      } else if (spaceAbove >= naturalPh) {
        popTop = top - gap - naturalPh;
        popLeft = Math.min(Math.max(margin, left), vw - pw - margin);
      } else if (spaceRight >= pw && visHeight >= Math.min(naturalPh, 220)) {
        popLeft = right + gap;
        const clampedH = Math.min(naturalPh, visHeight);
        popTop = Math.min(Math.max(visTop, top), visBottom - clampedH);
        maxH = visHeight;
      } else if (spaceLeft >= pw && visHeight >= Math.min(naturalPh, 220)) {
        popLeft = left - gap - pw;
        const clampedH = Math.min(naturalPh, visHeight);
        popTop = Math.min(Math.max(visTop, top), visBottom - clampedH);
        maxH = visHeight;
      } else if (spaceBelow >= spaceAbove && spaceBelow >= 170) {
        maxH = spaceBelow;
        popTop = bottom + gap;
        popLeft = Math.min(Math.max(margin, left), vw - pw - margin);
      } else if (spaceAbove >= 170) {
        maxH = spaceAbove;
        popTop = visTop;
        popLeft = Math.min(Math.max(margin, left), vw - pw - margin);
      } else {
        // Fallback responsivo em telas muito baixas ou elementos gigantes: encaixa na borda mais distante da faixa visível
        maxH = Math.max(170, Math.min(naturalPh, Math.floor(visHeight * 0.52)));
        const placeAtTop = (top - visTop) > (visBottom - bottom);
        popTop = placeAtTop ? visTop : Math.max(visTop, visBottom - maxH);
        popLeft = Math.min(Math.max(margin, Math.round((vw - pw) / 2)), vw - pw - margin);
      }

      pop.style.maxHeight = Math.max(160, Math.floor(maxH)) + 'px';
      const finalPh = Math.min(pop.offsetHeight || naturalPh, Math.floor(maxH));
      popTop = Math.min(Math.max(visTop, popTop), Math.max(visTop, visBottom - finalPh));
      popLeft = Math.min(Math.max(margin, popLeft), Math.max(margin, vw - pw - margin));

      pop.style.top = Math.round(popTop) + 'px';
      pop.style.left = Math.round(popLeft) + 'px';
    }
  }

  function boot() {
    const params = getParams();
    if (!params.guia) return;
    const registry = window.AREMAN_ROTEIROS_GUIADOS || {};
    const roteiro = registry[params.guia];
    if (!roteiro) return;

    const engine = new AremanTreinamentoGuiado(params.guia, roteiro, params.modo, params.inst);
    window.__aremanGuiaEngine = engine;
    engine.init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 240));
  } else {
    setTimeout(boot, 240);
  }
})();

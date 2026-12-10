/**
 * Manual AREMAN — Motor Compartilhado de Treinamento Guiado
 * Reutilizável em todas as 4 áreas (Administrador, Candidato, Avaliador, Portal Público)
 * sobre as telas reais capturadas, sem duplicação de HTML e sem chamadas externas.
 */
(function () {
  'use strict';

  function getParams() {
    try {
      const sp = new URLSearchParams(window.location.search || '');
      return {
        guia: (sp.get('guia') || '').trim(),
        modo: (sp.get('modo') || 'guiado').trim().toLowerCase()
      };
    } catch (_e) {
      return { guia: '', modo: 'guiado' };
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
    // Fallback: retorna o primeiro match mesmo se ainda estiver animando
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

  class AremanTreinamentoGuiado {
    constructor(roteiroId, roteiro, initialMode) {
      this.roteiroId = roteiroId;
      this.roteiro = roteiro;
      this.modo = initialMode === 'livre' ? 'livre' : 'guiado';
      this.passoAtual = 0;
      this.concluido = false;
      this.ativo = false;
      this.ui = null;
      this.currentTarget = null;
      this.boundTargetListeners = [];
      this.rafId = null;
      this.observer = null;
      this.pendingAdvanceTimer = null;
      this.warningTimer = null;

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

      if (this.modo === 'guiado') {
        this.start();
      } else {
        this._notifyParent();
      }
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
      }
    }

    _ensureUI() {
      if (this.ui) return;

      const makePart = (cls) => {
        const div = document.createElement('div');
        div.className = 'areman-guia-backdrop-part ' + cls;
        div.setAttribute('aria-hidden', 'true');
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
      document.body.appendChild(ring);

      const popover = document.createElement('div');
      popover.className = 'areman-guia-popover';
      popover.setAttribute('role', 'dialog');
      popover.setAttribute('aria-live', 'polite');
      popover.setAttribute('data-areman-guia-popover', '1');
      popover.innerHTML =
        '<div class="areman-guia-popover__head">' +
          '<div class="areman-guia-popover__meta">' +
            '<span class="areman-guia-popover__step" data-guia-step-label></span>' +
            '<span class="areman-guia-popover__badge">Treinamento guiado</span>' +
          '</div>' +
          '<div class="areman-guia-popover__progress"><div class="areman-guia-popover__progress-fill" data-guia-progress></div></div>' +
        '</div>' +
        '<div class="areman-guia-popover__body">' +
          '<h4 class="areman-guia-popover__title" data-guia-title></h4>' +
          '<p class="areman-guia-popover__inst" data-guia-inst></p>' +
          '<div class="areman-guia-popover__why"><strong>Por quê?</strong><span data-guia-why></span></div>' +
          '<div class="areman-guia-popover__alert" data-guia-alert role="alert"></div>' +
        '</div>' +
        '<div class="areman-guia-popover__foot">' +
          '<div class="areman-guia-popover__actions">' +
            '<button type="button" class="areman-guia-btn areman-guia-btn--secondary" data-guia-action="auto">Mostrar para mim</button>' +
            '<button type="button" class="areman-guia-btn areman-guia-btn--primary" data-guia-action="next" style="display:none;">Continuar</button>' +
          '</div>' +
          '<button type="button" class="areman-guia-btn areman-guia-btn--ghost" data-guia-action="exit">Sair do guia</button>' +
        '</div>';
      document.body.appendChild(popover);

      // Impede que cliques no balão fechem modais abertos via @click.outside do Alpine
      ['click', 'mousedown', 'pointerdown'].forEach((evName) => {
        popover.addEventListener(evName, (e) => {
          e.stopPropagation();
        });
      });

      popover.querySelector('[data-guia-action="auto"]').addEventListener('click', () => this.showForMe());
      popover.querySelector('[data-guia-action="next"]').addEventListener('click', () => this._tryValidateCurrentInput());
      popover.querySelector('[data-guia-action="exit"]').addEventListener('click', () => this.stop('livre'));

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
      window.addEventListener('resize', this._onViewportChange, { passive: true });
      window.addEventListener('scroll', this._onViewportChange, { passive: true, capture: true });
      window.addEventListener('keydown', this._onKeyDown);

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
      window.removeEventListener('resize', this._onViewportChange);
      window.removeEventListener('scroll', this._onViewportChange, true);
      window.removeEventListener('keydown', this._onKeyDown);
      if (this.observer) {
        this.observer.disconnect();
        this.observer = null;
      }
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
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
      if (this.pendingAdvanceTimer) {
        clearTimeout(this.pendingAdvanceTimer);
        this.pendingAdvanceTimer = null;
      }
    }

    _addTargetListener(el, event, fn, capture) {
      el.addEventListener(event, fn, !!capture);
      this.boundTargetListeners.push({ el, event, fn, capture: !!capture });
    }

    _showAlert(msg) {
      if (!this.ui || !this.ui.popover) return;
      const alertEl = this.ui.popover.querySelector('[data-guia-alert]');
      if (!alertEl) return;
      if (!msg) {
        alertEl.textContent = '';
        alertEl.classList.remove('is-visible');
        return;
      }
      alertEl.textContent = msg;
      alertEl.classList.add('is-visible');
      if (this.ui.ring) {
        this.ui.ring.classList.add('is-warning');
        if (this.warningTimer) clearTimeout(this.warningTimer);
        this.warningTimer = setTimeout(() => {
          if (this.ui && this.ui.ring) this.ui.ring.classList.remove('is-warning');
        }, 1200);
      }
      this._schedulePosition();
    }

    _showWrongActionFeedback() {
      const step = this.roteiro.passos[this.passoAtual];
      const msg = (step && step.mensagemErroClique)
        ? step.mensagemErroClique
        : 'Ação fora do passo atual. Interaja com o elemento destacado ou clique em "Mostrar para mim".';
      this._showAlert(msg);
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
            setTimeout(() => tryMount(attempt + 1), 120);
            return;
          }
        }

        this.currentTarget = target;
        this._updatePopoverContent(step, index, passos.length);
        this._bindStepValidation(step, target);

        if (target && shouldScroll) {
          try {
            target.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
          } catch (_e) {}
        }

        this._positionElements();
        setTimeout(() => this._positionElements(), 220);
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

      const nextBtn = p.querySelector('[data-guia-action="next"]');
      if (step.tipo === 'input' || step.tipo === 'select') {
        nextBtn.style.display = 'inline-flex';
        nextBtn.textContent = step.rotuloConfirmar || 'Confirmar passo';
      } else if (step.tipo === 'observe') {
        nextBtn.style.display = 'inline-flex';
        nextBtn.textContent = step.rotuloConfirmar || 'Conferi — avançar';
      } else {
        nextBtn.style.display = 'none';
      }
    }

    _bindStepValidation(step, target) {
      if (!target) return;

      if (step.tipo === 'click' || step.tipo === 'submit' || step.tipo === 'radio') {
        const handler = () => {
          if (!this.ativo) return;
          if (typeof step.validar === 'function') {
            const res = step.validar(target, document);
            if (res && res.ok === false) {
              this._showAlert(res.mensagem || 'Conclua a validação exigida antes de avançar.');
              return;
            }
          }
          // Aguarda a reação do Alpine/DOM e valida se o estado esperado foi atingido
          this._waitAndVerifyAdvance(step, target, 0);
        };
        this._addTargetListener(target, 'click', handler, false);
        if (step.tipo === 'radio') {
          this._addTargetListener(target, 'change', handler, false);
        }
      } else if (step.tipo === 'input') {
        this._addTargetListener(target, 'input', () => {
          if (typeof step.validar === 'function') {
            const res = step.validar(target, document);
            if (!res || res.ok !== false) {
              this._showAlert('');
            }
          }
        }, false);
        this._addTargetListener(target, 'keydown', (e) => {
          if (e.key === 'Enter' && target.tagName !== 'TEXTAREA') {
            e.preventDefault();
            this._tryValidateCurrentInput();
          }
        }, false);
      } else if (step.tipo === 'select') {
        this._addTargetListener(target, 'change', () => {
          this._tryValidateCurrentInput();
        }, false);
      }
    }

    _tryValidateCurrentInput() {
      if (!this.ativo) return;
      const step = this.roteiro.passos[this.passoAtual];
      const target = this.currentTarget || findTarget(step);
      if (!step || !target) return;

      if (typeof step.validar === 'function') {
        const res = step.validar(target, document);
        if (res && res.ok === false) {
          this._showAlert(res.mensagem || 'Preencha corretamente este campo para avançar.');
          try { target.focus(); } catch (_e) {}
          return;
        }
      }
      this._renderStep(this.passoAtual + 1, true);
    }

    _waitAndVerifyAdvance(step, target, attempt) {
      if (!this.ativo || this.concluido) return;
      if (this.pendingAdvanceTimer) {
        clearTimeout(this.pendingAdvanceTimer);
        this.pendingAdvanceTimer = null;
      }
      const checkDelay = attempt === 0 ? 140 : 120;
      this.pendingAdvanceTimer = setTimeout(() => {
        if (!this.ativo) return;
        if (typeof step.verificarAvanco === 'function') {
          const ok = step.verificarAvanco(target, document);
          if (!ok) {
            if (attempt < 10) {
              this._waitAndVerifyAdvance(step, target, attempt + 1);
              return;
            }
            this._showAlert(step.mensagemErroEstado || 'Complete a ação destacada para avançar para o próximo passo.');
            return;
          }
        }
        this._renderStep(this.passoAtual + 1, true);
      }, checkDelay);
    }

    showForMe() {
      if (!this.ativo) return;
      const step = this.roteiro.passos[this.passoAtual];
      const target = this.currentTarget || findTarget(step);
      if (!step || !target) return;

      this._showAlert('');

      if (typeof step.executar === 'function') {
        step.executar(target, document, { setInputValue });
        if (step.tipo === 'input' || step.tipo === 'select') {
          setTimeout(() => this._tryValidateCurrentInput(), 160);
        } else {
          this._waitAndVerifyAdvance(step, target, 0);
        }
        return;
      }

      if (step.tipo === 'observe') {
        this._renderStep(this.passoAtual + 1, true);
        return;
      }

      if (step.tipo === 'input') {
        setInputValue(target, step.valorDemo || '');
        setTimeout(() => this._tryValidateCurrentInput(), 180);
        return;
      }

      if (step.tipo === 'select') {
        setInputValue(target, step.valorDemo || target.value);
        return;
      }

      if (step.tipo === 'radio') {
        target.click();
        target.dispatchEvent(new Event('change', { bubbles: true }));
        return;
      }

      // click / submit
      target.click();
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
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (!target || !isElementVisible(target)) {
        this.ui.top.style.cssText = 'top:0;left:0;width:100vw;height:100vh;';
        this.ui.right.style.cssText = 'width:0;height:0;';
        this.ui.bottom.style.cssText = 'width:0;height:0;';
        this.ui.left.style.cssText = 'width:0;height:0;';
        this.ui.ring.style.display = 'none';
        this.ui.popover.style.top = '24px';
        this.ui.popover.style.left = Math.max(12, Math.round((vw - this.ui.popover.offsetWidth) / 2)) + 'px';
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

      // 4 painéis ao redor do alvo — alvo permanece 100% clicável e interativo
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

      // Posicionamento inteligente do balão sem sobrepor o alvo
      const pop = this.ui.popover;
      const pw = pop.offsetWidth || 356;
      const ph = pop.offsetHeight || 220;
      const gap = 14;

      let popTop = bottom + gap;
      let popLeft = left;

      if (bottom + gap + ph <= vh - 10) {
        popTop = bottom + gap;
        popLeft = Math.min(Math.max(12, left), vw - pw - 12);
      } else if (top - gap - ph >= 10) {
        popTop = top - gap - ph;
        popLeft = Math.min(Math.max(12, left), vw - pw - 12);
      } else if (right + gap + pw <= vw - 10) {
        popTop = Math.min(Math.max(12, top), vh - ph - 12);
        popLeft = right + gap;
      } else if (left - gap - pw >= 10) {
        popTop = Math.min(Math.max(12, top), vh - ph - 12);
        popLeft = left - gap - pw;
      } else {
        popTop = Math.max(12, vh - ph - 12);
        popLeft = Math.max(12, vw - pw - 12);
      }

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

    const engine = new AremanTreinamentoGuiado(params.guia, roteiro, params.modo);
    window.__aremanGuiaEngine = engine;
    engine.init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 260));
  } else {
    setTimeout(boot, 260);
  }
})();

/**
 * 3D 全息拆包舞台、手势撕裂物理与卡面翻转/收纳引擎（独立原创实现）
 */
import { RARITY_INFO } from './corpus-store.js';

export function speakEnglish(word) {
  if (!word || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(word);
    u.lang = 'en-US';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  } catch {}
}

export class PackStage {
  constructor({ store, audio, fx, onStateChange, onNeedSpellGate, onBanner }) {
    this.store = store;
    this.audio = audio;
    this.fx = fx;
    this.onStateChange = onStateChange;
    this.onNeedSpellGate = onNeedSpellGate;
    this.onBanner = onBanner;

    this.stageEl = document.getElementById('stageArea');
    this.packWrap = document.getElementById('packWrap');
    this.packEl = document.getElementById('boosterPack');
    this.packStrip = document.getElementById('packStrip');
    this.packLightJet = document.getElementById('packLightJet');
    this.packTearSlit = document.getElementById('packTearSlit');
    this.tearProgressBar = document.getElementById('tearProgressBar');
    this.packAura = document.getElementById('packAuraGlow');
    this.packTagEl = document.getElementById('packTag');
    this.packTitleEl = document.getElementById('packTitle');
    this.packFreqEl = document.getElementById('packFreq');
    this.packSubEl = document.getElementById('packSub');
    this.packCodeEl = document.getElementById('packCode');
    this.packCountEl = document.getElementById('packCountBadge');
    this.cardLayer = document.getElementById('cardLayer');
    this.zoomOverlay = document.getElementById('zoomOverlay');
    this.zoomSlot = document.getElementById('zoomSlot');
    this.binderBtn = document.getElementById('binderBtn');

    this.state = 'sealed'; // 'sealed' | 'opening' | 'spread' | 'retracting'
    this.godArmed = false;
    this.currentRoll = null;
    this.cards = [];
    this.tearDrag = null;
    this.lastTickStep = 0;

    this.bindEvents();
  }

  bindEvents() {
    // 桌面鼠标微倾斜交互
    this.packEl.addEventListener('pointermove', (e) => {
      if (this.state !== 'sealed' || this.tearDrag) return;
      const rect = this.packEl.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      this.packEl.style.setProperty('--rx', `${(-ny * 14).toFixed(2)}deg`);
      this.packEl.style.setProperty('--ry', `${(nx * 18).toFixed(2)}deg`);
      this.packEl.style.setProperty('--gx', `${((nx + 0.5) * 100).toFixed(1)}%`);
      this.packEl.style.setProperty('--gy', `${((ny + 0.5) * 100).toFixed(1)}%`);
    });

    this.packEl.addEventListener('pointerleave', () => {
      if (this.state !== 'sealed' || this.tearDrag) return;
      this.packEl.style.setProperty('--rx', '0deg');
      this.packEl.style.setProperty('--ry', '0deg');
    });

    // 按住横向拖动撕开封口，或轻点直接拆包
    this.packEl.addEventListener('pointerdown', (e) => {
      if (this.state !== 'sealed') return;
      e.preventDefault();
      this.audio.ensureContext();
      const rect = this.packEl.getBoundingClientRect();
      this.tearDrag = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        width: rect.width,
        progress: 0,
        moved: false,
      };
      this.lastTickStep = 0;
      this.packEl.setPointerCapture?.(e.pointerId);
      this.packEl.classList.add('is-dragging');
    });

    this.packEl.addEventListener('pointermove', (e) => {
      if (!this.tearDrag || e.pointerId !== this.tearDrag.id) return;
      const dx = Math.abs(e.clientX - this.tearDrag.startX);
      const dy = Math.abs(e.clientY - this.tearDrag.startY);
      if (dx > 8 || dy > 8) this.tearDrag.moved = true;

      const prog = Math.min(1, dx / (this.tearDrag.width * 0.72));
      this.tearDrag.progress = prog;
      this.applyTearProgress(prog);

      const step = Math.floor(prog * 10);
      if (step > this.lastTickStep) {
        this.lastTickStep = step;
        this.audio.playTearTick(prog);
        const rect = this.packStrip.getBoundingClientRect();
        this.fx.emitSparks(rect.left + rect.width * prog, rect.bottom, {
          count: 5,
          colors: ['#ffd454', '#ffffff', this.currentRoll?.pack?.accent || '#63b3ff'],
          speed: 140,
        });
      }

      if (prog >= 0.84) {
        this.tearDrag = null;
        this.packEl.classList.remove('is-dragging');
        this.openCurrentPack();
      }
    });

    const finishDrag = (e) => {
      if (!this.tearDrag || e.pointerId !== this.tearDrag.id) return;
      const drag = this.tearDrag;
      this.tearDrag = null;
      this.packEl.classList.remove('is-dragging');

      if (!drag.moved || drag.progress >= 0.55) {
        this.openCurrentPack();
      } else {
        // 未撕穿则弹性回弹
        this.applyTearProgress(0);
      }
    };

    this.packEl.addEventListener('pointerup', finishDrag);
    this.packEl.addEventListener('pointercancel', finishDrag);

    // 点击放大遮罩关闭 3D 检视
    this.zoomOverlay.addEventListener('click', (e) => {
      if (e.target.closest('.speak-btn')) return;
      this.audio.playClick();
      this.closeZoom();
    });

    window.addEventListener('resize', () => {
      if (this.state === 'spread') this.layoutCards();
    });
  }

  applyTearProgress(p) {
    this.packEl.style.setProperty('--tear', p.toFixed(3));
    if (this.tearProgressBar) {
      this.tearProgressBar.style.transform = `scaleX(${p.toFixed(3)})`;
    }
    if (this.packTearSlit) {
      this.packTearSlit.style.opacity = String(Math.min(1, p * 1.45));
      this.packTearSlit.style.transform = `scaleX(${Math.max(0.02, p).toFixed(3)})`;
    }
    if (this.packLightJet) {
      this.packLightJet.style.opacity = String(p > 0.08 ? Math.min(0.95, p * 1.15) : 0);
      this.packLightJet.style.transform = `translateX(-50%) scale(${(0.45 + p * 0.72).toFixed(3)}, ${(0.3 + p * 0.95).toFixed(3)})`;
    }
  }

  getPendingDuplicates() {
    if (!this.store.settings.spellGateEnabled) return [];
    return this.cards.filter((c) => c.revealed && c.isDuplicate && !c.spellPassed);
  }

  loadFreshPack(packId = this.store.settings.activePackId, { spin = false } = {}) {
    this.closeZoom();
    this.clearCardsImmediate();

    this.state = 'sealed';
    this.currentRoll = this.store.rollPack(packId, { forceGod: this.godArmed });
    const { pack, isGodPack } = this.currentRoll;

    document.documentElement.style.setProperty('--stage-tier-glow', isGodPack ? '#ffd454' : pack.accent);
    this.packEl.style.setProperty('--pack-color', pack.color);
    this.packEl.style.setProperty('--pack-highlight', pack.highlight);
    this.packEl.style.setProperty('--pack-shadow', pack.shadow);
    this.packEl.style.setProperty('--pack-accent', isGodPack ? '#ffd454' : pack.accent);
    this.packEl.classList.toggle('is-god', isGodPack);
    this.packEl.classList.remove('is-torn', 'is-shaking');
    this.applyTearProgress(0);

    this.packTagEl.textContent = isGodPack ? 'OMNI · 全闪' : pack.tag;
    this.packTitleEl.textContent = pack.name;
    this.packFreqEl.textContent = pack.kind === 'unit' ? `单元词量 ${pack.freqRange}` : `5年考频 ${pack.freqRange}`;
    this.packSubEl.textContent = pack.subtitle;
    this.packCodeEl.textContent = pack.code;
    this.packCountEl.textContent = `${this.currentRoll.entries.length} 张词卡`;

    this.packWrap.hidden = false;
    this.packWrap.classList.remove('entering', 'spinning');
    void this.packWrap.offsetWidth;
    this.packWrap.classList.add(spin ? 'spinning' : 'entering');

    this.onStateChange?.();
  }

  shakePeek() {
    if (this.state !== 'sealed' || !this.currentRoll) return;
    const { maxRank, topRarity, isGodPack } = this.currentRoll;
    const info = RARITY_INFO[topRarity];
    this.audio.playShake(maxRank);

    this.packEl.classList.remove('is-shaking');
    void this.packEl.offsetWidth;
    this.packEl.classList.add('is-shaking');

    const auraColor = isGodPack ? 'rgba(255, 212, 84, 0.8)' : info.aura;
    this.packAura.style.setProperty('--peek-aura', auraColor);
    this.packAura.classList.add('active');
    clearTimeout(this._auraTimer);
    this._auraTimer = setTimeout(() => this.packAura.classList.remove('active'), 1300);

    const rect = this.packEl.getBoundingClientRect();
    this.fx.emitSparks(rect.left + rect.width / 2, rect.top + 24, {
      count: 10 + maxRank * 3,
      colors: isGodPack ? ['#ffd454', '#ff7ae6', '#66e3ff', '#ffffff'] : [info.spark, '#ffffff'],
      speed: 220,
    });

    const label = isGodPack ? '全闪欧皇气息' : `${info.cn}微光`;
    this.onBanner?.('SHAKE PEEK', `验货感应：封口透出【${label}】`, 2000);
  }

  openCurrentPack() {
    if (this.state !== 'sealed' || !this.currentRoll) return;
    this.state = 'opening';
    this.applyTearProgress(1);
    this.packEl.classList.add('is-torn');

    const { entries, isGodPack, pack } = this.currentRoll;
    this.store.commitPackOpened(this.currentRoll);
    this.audio.playPackBurst(isGodPack);

    const rect = this.packEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.35;
    this.fx.emitSparks(cx, cy, {
      count: isGodPack ? 48 : 30,
      colors: ['#ffd454', '#66e3ff', '#ff7ae6', '#6ef0c2', '#ffffff'],
      speed: 380,
    });
    this.fx.emitRing(cx, cy, isGodPack ? '#ffd454' : pack.accent, 210);

    if (isGodPack) {
      this.onBanner?.('GOD PACK', '全闪欧皇包降临 · 精选高阶词汇', 2800);
    }

    setTimeout(() => {
      this.packWrap.hidden = true;
      this.spawnCards(entries);
    }, 340);
  }

  buildCardElement(entry, slotIndex) {
    const { card, foilVariant } = entry;
    const info = RARITY_INFO[card.rarity];
    const el = document.createElement('div');
    el.className = `holo-card rarity-${card.rarity} ${foilVariant ? `foil-${foilVariant.key}` : ''}`;
    el.tabIndex = 0;
    el.dataset.slot = String(slotIndex);

    const foilStamp = foilVariant ? `<span class="card-foil-tag">${foilVariant.label}</span>` : '';

    el.innerHTML = `
      <div class="card-3d-inner">
        <div class="card-face-back">
          <svg class="card-back-svg" viewBox="0 0 200 280" aria-hidden="true">
            <rect x="12" y="12" width="176" height="256" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.28" stroke-width="1"/>
            <rect x="19" y="19" width="162" height="242" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.15" stroke-width="0.7" stroke-dasharray="2.5 3"/>
            <circle cx="100" cy="134" r="62" fill="none" stroke="currentColor" stroke-opacity="0.2" stroke-width="0.8"/>
            <circle cx="100" cy="134" r="48" fill="none" stroke="currentColor" stroke-opacity="0.32" stroke-width="0.9" stroke-dasharray="2 3.5"/>
            <ellipse cx="100" cy="134" rx="60" ry="24" transform="rotate(-30 100 134)" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="0.8"/>
            <ellipse cx="100" cy="134" rx="60" ry="24" transform="rotate(30 100 134)" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="0.8"/>
            <polygon points="100,66 111,123 168,134 111,145 100,202 89,145 32,134 89,123" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-opacity="0.42" stroke-width="0.9"/>
          </svg>
          <span class="card-back-top">CET-4 · 2021–2025</span>
          <span class="card-back-gem">◆</span>
          <span class="card-back-label">HOLO VOCAB ARCHIVE</span>
          <span class="card-back-hint">点击翻开</span>
        </div>
        <div class="card-face-front">
          <span class="card-status-badge" hidden>NEW</span>
          ${foilStamp}
          <div class="card-window">
            <div class="card-starburst"></div>
            <div class="card-stardust"></div>
            <div class="card-top-pills">
              <span class="card-freq-pill">${card.source === 'unit' ? '单元重点' : `近5年 ${card.freq5y} 次`}</span>
              <span class="card-focus-pill">${card.examFocus}</span>
            </div>
            <div class="card-word-hero">
              <span class="card-pos-pill">${card.pos}</span>
              <strong class="card-word-main">${card.word}</strong>
              <div class="card-ipa-row">
                <span class="card-ipa">${card.phonetic}</span>
                <button class="speak-btn" type="button" data-speak="${card.word}" aria-label="朗读 ${card.word}" title="点击朗读">🔊</button>
              </div>
            </div>
            <div class="card-colloc-bar">${card.collocation}</div>
          </div>
          <div class="card-foil-layer"></div>
          <div class="card-glitter-layer"></div>
          <div class="card-glare-layer"></div>
          <div class="card-plaque">
            <div class="card-meaning-row">
              <strong class="card-meaning">${card.meaning}</strong>
              <span class="card-freq-tag">${card.freq5y}次</span>
            </div>
            <p class="card-example">${card.example}</p>
            <div class="card-foot-meta">
              <span>${card.serial}</span>
              <span>${info.badge} ${info.label}</span>
            </div>
          </div>
        </div>
      </div>
    `;

    // 全息跟随鼠标微倾斜与炫光
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      el.style.setProperty('--tilt-x', `${((0.5 - py) * 14).toFixed(2)}deg`);
      el.style.setProperty('--tilt-y', `${((px - 0.5) * 18).toFixed(2)}deg`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
    });

    return el;
  }

  spawnCards(entries) {
    this.cardLayer.innerHTML = '';
    this.cards = entries.map((entry, idx) => {
      const el = this.buildCardElement(entry, idx);
      const badgeEl = el.querySelector('.card-status-badge');
      const cardObj = {
        slot: idx,
        entry,
        card: entry.card,
        foilVariant: entry.foilVariant,
        el,
        badgeEl,
        revealed: false,
        isDuplicate: false,
        spellPassed: false,
      };

      el.addEventListener('click', (e) => {
        const spk = e.target.closest('.speak-btn');
        if (spk) {
          e.stopPropagation();
          speakEnglish(spk.dataset.speak);
          return;
        }
        e.stopPropagation();
        if (!cardObj.revealed) {
          this.flipCard(cardObj);
        } else {
          this.audio.playClick();
          this.openZoomCard(cardObj.entry);
        }
      });

      this.cardLayer.appendChild(el);
      return cardObj;
    });

    this.state = 'spread';
    // 先把 5 张卡聚在袋口中心，再以弹性弧线依次弹射展开
    this.cards.forEach((c, idx) => {
      c.el.style.setProperty('--tx', '0px');
      c.el.style.setProperty('--ty', '-28px');
      c.el.style.setProperty('--rot', `${(idx - 2) * 8}deg`);
      c.el.classList.add('is-emerging');
    });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        this.layoutCards();
        this.cards.forEach((c, idx) => {
          setTimeout(() => c.el.classList.remove('is-emerging'), idx * 55);
        });
      });
    });
    this.onStateChange?.();
  }

  layoutCards() {
    const total = this.cards.length;
    if (!total) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isPortrait = vh > vw * 1.12;

    if (isPortrait) {
      // 手机竖屏零重叠排布（<=3 单行，4 张 2+2，5 张上2下3，6 张 3+3）
      const availW = vw - 22;
      const availH = vh - 265;
      const cols = total <= 2 ? total : total === 4 ? 2 : 3;
      const cardW = Math.min(Math.floor((availW - (cols - 1) * 8) / cols), Math.floor(availH / 2.25 / 1.42), 132);
      const cardH = Math.round(cardW * 1.42);
      const colStep = cardW + 8;
      const rowY = Math.round(cardH * 0.54);

      this.cards.forEach((c, idx) => {
        let x = 0;
        let y = 0;
        let rot = 0;
        if (total <= 3) {
          x = (idx - (total - 1) / 2) * colStep;
          y = 6;
          rot = (idx - (total - 1) / 2) * 2.5;
        } else if (total === 4) {
          const row = idx < 2 ? -1 : 1;
          const col = idx % 2 === 0 ? -0.52 : 0.52;
          x = col * colStep;
          y = 8 + row * rowY;
          rot = col * 4;
        } else if (total === 5) {
          const coords = [
            [-colStep * 0.54, -rowY, -2.5],
            [colStep * 0.54, -rowY, 2.5],
            [-colStep, rowY, -3],
            [0, rowY - 4, 0],
            [colStep, rowY, 3],
          ][idx];
          [x, y, rot] = coords;
          y += 8;
        } else {
          const row = idx < 3 ? -1 : 1;
          const col = (idx % 3) - 1;
          x = col * colStep;
          y = 8 + row * rowY;
          rot = col * 2.5;
        }
        c.el.style.width = `${cardW}px`;
        c.el.style.height = `${cardH}px`;
        c.el.style.setProperty('--tx', `${x.toFixed(1)}px`);
        c.el.style.setProperty('--ty', `${y.toFixed(1)}px`);
        c.el.style.setProperty('--rot', `${rot.toFixed(1)}deg`);
      });
    } else {
      // 桌面横排扇形
      const maxCardW = Math.min(206, Math.floor((vw - 64 - (total - 1) * 14) / total));
      const cardW = Math.max(142, maxCardW);
      const cardH = Math.round(cardW * 1.42);
      const step = cardW + Math.min(18, Math.max(8, (vw - 80 - cardW * total) / Math.max(1, total - 1)));

      this.cards.forEach((c, idx) => {
        const offset = idx - (total - 1) / 2;
        const x = offset * step;
        const y = -10 + offset * offset * 5;
        const rot = offset * 1.8;
        c.el.style.width = `${cardW}px`;
        c.el.style.height = `${cardH}px`;
        c.el.style.setProperty('--tx', `${x.toFixed(1)}px`);
        c.el.style.setProperty('--ty', `${y.toFixed(1)}px`);
        c.el.style.setProperty('--rot', `${rot.toFixed(1)}deg`);
      });
    }
  }

  flipCard(cardObj, { silent = false } = {}) {
    if (!cardObj || cardObj.revealed) return;
    cardObj.revealed = true;
    cardObj.el.classList.add('is-revealed');

    const isNew = this.store.recordUnlock(cardObj.card, cardObj.foilVariant);
    if (isNew) {
      cardObj.badgeEl.textContent = 'NEW';
      cardObj.badgeEl.className = 'card-status-badge is-new';
      cardObj.badgeEl.hidden = false;
    } else {
      cardObj.isDuplicate = true;
      cardObj.spellPassed = !this.store.settings.spellGateEnabled;
      if (this.store.settings.spellGateEnabled) {
        cardObj.badgeEl.textContent = '重复 · 待拼写';
        cardObj.badgeEl.className = 'card-status-badge is-dup';
        cardObj.badgeEl.hidden = false;
      }
    }

    const info = RARITY_INFO[cardObj.card.rarity];
    if (!silent) {
      this.audio.playCardFlip(cardObj.card.rarity);
      const r = cardObj.el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      this.fx.emitSparks(cx, cy, {
        count: 8 + info.rank * 4,
        colors: [info.spark, '#ffffff'],
        speed: 190 + info.rank * 28,
      });
      if (info.rank >= 4) {
        this.fx.emitRing(cx, cy, info.spark, 160);
        this.onBanner?.(
          cardObj.card.rarity === 'secret' ? 'MYTHIC WORD' : 'ULTRA HIT',
          `${info.cn} · ${cardObj.card.word}（${cardObj.card.meaning}）`,
          2400
        );
      }
    }

    this.onStateChange?.();
  }

  flipAllCards() {
    const unrevealed = this.cards.filter((c) => !c.revealed);
    unrevealed.forEach((c, i) => {
      setTimeout(() => this.flipCard(c), i * 95);
    });
  }

  markDuplicatePassed(cardObj) {
    cardObj.spellPassed = true;
    if (cardObj.badgeEl) {
      cardObj.badgeEl.textContent = '✓ 已拼过';
      cardObj.badgeEl.className = 'card-status-badge is-passed';
      cardObj.badgeEl.hidden = false;
    }
    this.onStateChange?.();
  }

  openZoomCard(entry) {
    this.zoomSlot.innerHTML = '';
    const el = this.buildCardElement(entry, 0);
    el.classList.add('is-revealed', 'is-zoomed');
    el.querySelector('.speak-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      speakEnglish(entry.card.word);
    });
    this.zoomSlot.appendChild(el);
    this.zoomOverlay.hidden = false;
  }

  closeZoom() {
    if (!this.zoomOverlay || this.zoomOverlay.hidden) return;
    this.zoomOverlay.hidden = true;
    this.zoomSlot.innerHTML = '';
  }

  clearCardsImmediate() {
    this.cardLayer.innerHTML = '';
    this.cards = [];
  }

  retractAndLoadNext(nextPackId = this.store.settings.activePackId) {
    if (this.state === 'retracting') return;
    const pending = this.getPendingDuplicates();
    if (pending.length > 0) {
      this.onNeedSpellGate?.(nextPackId);
      return;
    }

    this.closeZoom();
    if (!this.cards.length) {
      this.loadFreshPack(nextPackId);
      return;
    }

    this.state = 'retracting';
    this.onStateChange?.();
    this.audio.playCollect();

    const bRect = this.binderBtn.getBoundingClientRect();
    const targetX = bRect.left + bRect.width / 2 - window.innerWidth / 2;
    const targetY = bRect.top + bRect.height / 2 - window.innerHeight / 2;

    const oldCards = this.cards;
    this.cards = [];

    oldCards.forEach((c, idx) => {
      c.el.style.pointerEvents = 'none';
      setTimeout(() => {
        c.el.classList.add('is-retracting');
        c.el.style.setProperty('--tx', `${targetX.toFixed(1)}px`);
        c.el.style.setProperty('--ty', `${targetY.toFixed(1)}px`);
        c.el.style.setProperty('--rot', `${(idx - 2) * 12}deg`);
        if (idx === oldCards.length - 1) {
          this.binderBtn.classList.add('collecting');
          setTimeout(() => this.binderBtn.classList.remove('collecting'), 500);
        }
      }, idx * 45);
    });

    setTimeout(() => {
      this.cardLayer.innerHTML = '';
      this.loadFreshPack(nextPackId);
    }, oldCards.length * 45 + 380);
  }
}

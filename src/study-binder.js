/**
 * 词频记忆词本、词本内单词详情卡、重复卡拼写关卡与教师单元备课中心（独立原创实现）
 */
import { RARITY_INFO, UNIT_COLOR_PRESETS } from './corpus-store.js';
import { speakEnglish } from './pack-stage.js';

const PAGE_SIZE = 60;

export class StudyController {
  constructor({ store, audio, stage, onPacksChanged, onHudUpdate, onBanner }) {
    this.store = store;
    this.audio = audio;
    this.stage = stage;
    this.onPacksChanged = onPacksChanged;
    this.onHudUpdate = onHudUpdate;
    this.onBanner = onBanner;

    // 词本状态
    this.scope = 'owned';
    this.tier = 'all';
    this.query = '';
    this.limit = PAGE_SIZE;
    this.detailList = [];
    this.detailIdx = -1;

    // 拼写关卡状态
    this.activeSpellCard = null;
    this.spellNextPackId = null;

    // 单元备课编辑状态
    this.editingUnitId = null;
    this.draftWords = [];

    this.cacheDom();
    this.bindBinderEvents();
    this.bindSpellGateEvents();
    this.bindUnitStudioEvents();
  }

  cacheDom() {
    // 词本
    this.binderModal = document.getElementById('binderModal');
    this.binderStats = document.getElementById('binderStats');
    this.binderSearch = document.getElementById('binderSearch');
    this.binderScopeTabs = document.getElementById('binderScopeTabs');
    this.binderTierTabs = document.getElementById('binderTierTabs');
    this.binderGrid = document.getElementById('binderGrid');
    this.binderMoreWrap = document.getElementById('binderMoreWrap');
    this.binderMoreBtn = document.getElementById('binderMoreBtn');
    this.importArchiveInput = document.getElementById('importArchiveInput');

    // 单词详情
    this.detailOverlay = document.getElementById('wordDetailOverlay');
    this.detailCard = document.getElementById('wordDetailCard');
    this.detailFreq = document.getElementById('detailFreq');
    this.detailRarity = document.getElementById('detailRarity');
    this.detailPos = document.getElementById('detailPos');
    this.detailWord = document.getElementById('detailWord');
    this.detailIpa = document.getElementById('detailIpa');
    this.detailMeaning = document.getElementById('detailMeaning');
    this.detailFocus = document.getElementById('detailFocus');
    this.detailColloc = document.getElementById('detailColloc');
    this.detailExample = document.getElementById('detailExample');
    this.detailPrevBtn = document.getElementById('detailPrevBtn');
    this.detailNextBtn = document.getElementById('detailNextBtn');
    this.detailMasterBtn = document.getElementById('detailMasterBtn');

    // 重复卡拼写关卡
    this.spellModal = document.getElementById('spellGateModal');
    this.spellProgress = document.getElementById('spellProgress');
    this.spellPos = document.getElementById('spellPos');
    this.spellFreq = document.getElementById('spellFreq');
    this.spellMeaning = document.getElementById('spellMeaning');
    this.spellClue = document.getElementById('spellClue');
    this.spellColloc = document.getElementById('spellColloc');
    this.spellForm = document.getElementById('spellForm');
    this.spellInput = document.getElementById('spellInput');
    this.spellFeedback = document.getElementById('spellFeedback');

    // 教师单元备课中心
    this.studioModal = document.getElementById('unitStudioModal');
    this.unitListEl = document.getElementById('studioUnitList');
    this.unitNameInput = document.getElementById('unitNameInput');
    this.unitTagInput = document.getElementById('unitTagInput');
    this.unitSubInput = document.getElementById('unitSubInput');
    this.unitCountSelect = document.getElementById('unitCountSelect');
    this.unitThemeSwatches = document.getElementById('unitThemeSwatches');
    this.unitBulkInput = document.getElementById('unitBulkInput');
    this.unitWordListEl = document.getElementById('unitDraftWords');
    this.unitWordCountEl = document.getElementById('unitWordCount');
    this.unitDeleteBtn = document.getElementById('unitDeleteBtn');
    this.importUnitsInput = document.getElementById('importUnitsInput');
  }

  /* ======================== 词频记忆词本 ======================== */
  bindBinderEvents() {
    document.getElementById('closeBinderBtn').addEventListener('click', () => {
      this.audio.playClick();
      this.closeBinder();
    });
    document.getElementById('binderBackdrop').addEventListener('click', () => this.closeBinder());

    document.getElementById('resetBinderBtn').addEventListener('click', () => {
      this.audio.playClick();
      this.store.resetArchive();
      this.onHudUpdate?.();
      this.renderBinder();
    });

    document.getElementById('exportBinderBtn').addEventListener('click', () => {
      this.audio.playClick();
      this.downloadJson(this.store.archive, `cet4-vocab-archive-${new Date().toISOString().slice(0, 10)}.json`);
    });

    document.getElementById('importBinderBtn').addEventListener('click', () => {
      this.audio.playClick();
      this.importArchiveInput.click();
    });

    this.importArchiveInput.addEventListener('change', async () => {
      const f = this.importArchiveInput.files?.[0];
      if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        if (data && data.owned) {
          this.store.archive = {
            packsOpened: Number(data.packsOpened) || 0,
            pityCounter: Number(data.pityCounter) || 0,
            owned: data.owned,
          };
          this.store.saveArchive();
          this.onHudUpdate?.();
          this.renderBinder();
          this.onBanner?.('IMPORTED', `已恢复 ${Object.keys(data.owned).length} 个已收录词卡`, 2400);
        }
      } catch {
        this.onBanner?.('ERROR', '词本 JSON 格式无效', 2200);
      }
      this.importArchiveInput.value = '';
    });

    this.binderSearch.addEventListener('input', () => {
      this.query = this.binderSearch.value;
      this.limit = PAGE_SIZE;
      this.renderBinder();
    });

    this.binderScopeTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip-btn');
      if (!btn) return;
      this.audio.playClick();
      this.scope = btn.dataset.scope;
      this.limit = PAGE_SIZE;
      this.binderScopeTabs.querySelectorAll('.chip-btn').forEach((b) => b.classList.toggle('active', b === btn));
      this.renderBinder();
    });

    this.binderTierTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip-btn');
      if (!btn) return;
      this.audio.playClick();
      this.tier = btn.dataset.tier;
      this.limit = PAGE_SIZE;
      this.binderTierTabs.querySelectorAll('.chip-btn').forEach((b) => b.classList.toggle('active', b === btn));
      this.renderBinder();
    });

    this.binderMoreBtn.addEventListener('click', () => {
      this.audio.playClick();
      this.limit += PAGE_SIZE;
      this.renderBinder();
    });

    this.binderGrid.addEventListener('click', (e) => {
      const spk = e.target.closest('[data-speak]');
      if (spk) {
        e.stopPropagation();
        speakEnglish(spk.dataset.speak);
        return;
      }
      const mst = e.target.closest('[data-master]');
      if (mst) {
        e.stopPropagation();
        this.audio.playClick();
        this.store.toggleMastered(mst.dataset.master);
        this.renderBinder();
        return;
      }
      const slot = e.target.closest('.binder-card.is-unlocked');
      if (!slot) return;
      this.audio.playClick();
      this.openWordDetail(slot.dataset.id);
    });

    // 单词详情弹窗
    document.getElementById('detailCloseBtn').addEventListener('click', () => {
      this.audio.playClick();
      this.closeWordDetail();
    });
    document.getElementById('wordDetailBackdrop').addEventListener('click', () => this.closeWordDetail());
    document.getElementById('detailSpeakBtn').addEventListener('click', () => {
      const c = this.detailList[this.detailIdx];
      if (c) speakEnglish(c.word);
    });
    this.detailPrevBtn.addEventListener('click', () => {
      if (this.detailIdx <= 0) return;
      this.audio.playClick();
      this.detailIdx -= 1;
      this.renderWordDetail(this.detailList[this.detailIdx]);
    });
    this.detailNextBtn.addEventListener('click', () => {
      if (this.detailIdx >= this.detailList.length - 1) return;
      this.audio.playClick();
      this.detailIdx += 1;
      this.renderWordDetail(this.detailList[this.detailIdx]);
    });
    this.detailMasterBtn.addEventListener('click', () => {
      const c = this.detailList[this.detailIdx];
      if (!c) return;
      this.audio.playClick();
      this.store.toggleMastered(c.id);
      this.renderWordDetail(c);
      this.renderBinder();
    });
    document.getElementById('detail3dBtn').addEventListener('click', () => {
      const c = this.detailList[this.detailIdx];
      if (!c) return;
      this.audio.playClick();
      this.closeWordDetail();
      this.closeBinder();
      this.stage.openZoomCard({ card: c, foilVariant: null });
    });

    window.addEventListener('keydown', (e) => {
      if (!this.detailOverlay.hidden) {
        if (e.key === 'Escape') this.closeWordDetail();
        else if (e.key === 'ArrowLeft' && this.detailIdx > 0) {
          this.detailIdx -= 1;
          this.renderWordDetail(this.detailList[this.detailIdx]);
        } else if (e.key === 'ArrowRight' && this.detailIdx < this.detailList.length - 1) {
          this.detailIdx += 1;
          this.renderWordDetail(this.detailList[this.detailIdx]);
        }
      } else if (!this.spellModal.hidden && e.key === 'Escape') {
        this.closeSpellGate();
      } else if (!this.studioModal.hidden && e.key === 'Escape') {
        this.closeUnitStudio();
      } else if (!this.binderModal.hidden && e.key === 'Escape') {
        this.closeBinder();
      }
    });
  }

  getFilteredCards() {
    const q = this.query.trim().toLowerCase();
    const allCards = [...this.store.byId.values()];
    let list = allCards;

    if (this.scope === 'owned') {
      list = list.filter((c) => Boolean(this.store.archive.owned[c.id]));
    } else if (this.scope === 'learning') {
      list = list.filter((c) => this.store.archive.owned[c.id] && !this.store.archive.owned[c.id].mastered);
    } else if (this.scope === 'mastered') {
      list = list.filter((c) => this.store.archive.owned[c.id]?.mastered);
    }

    if (this.tier !== 'all') {
      list = list.filter((c) => c.rarity === this.tier);
    }

    if (q) {
      // 未抽中词卡防剧透：仅检索已收录单词
      list = list.filter(
        (c) => Boolean(this.store.archive.owned[c.id]) && (c.word.toLowerCase().includes(q) || c.meaning.toLowerCase().includes(q))
      );
    }

    if (this.scope !== 'all') {
      list.sort(
        (a, b) => (this.store.archive.owned[b.id]?.lastSeen || 0) - (this.store.archive.owned[a.id]?.lastSeen || 0) || b.freq5y - a.freq5y
      );
    }
    return list;
  }

  openBinder() {
    this.limit = PAGE_SIZE;
    this.renderBinder();
    this.binderModal.hidden = false;
  }

  closeBinder() {
    this.closeWordDetail();
    this.binderModal.hidden = true;
  }

  renderBinder() {
    const ownedVals = Object.values(this.store.archive.owned);
    const unlockedCount = ownedVals.length;
    const masteredCount = ownedVals.filter((r) => r.mastered).length;
    const totalWords = this.store.corpus.length;
    this.binderStats.textContent = `已收录 ${unlockedCount} / ${totalWords} · 已掌握 ${masteredCount} 词 · 已拆 ${this.store.archive.packsOpened} 包`;

    const list = this.getFilteredCards();
    if (!list.length) {
      const msg =
        this.scope === 'owned' && unlockedCount === 0
          ? '还没有收录词卡，先撕开一包四级或单元词卡吧！'
          : '当前筛选条件下暂无已解锁匹配词卡。';
      this.binderGrid.innerHTML = `<div class="binder-empty">${msg}</div>`;
      this.binderMoreWrap.hidden = true;
      return;
    }

    const slice = list.slice(0, this.limit);
    this.binderGrid.innerHTML = slice.map((c) => {
      const rec = this.store.archive.owned[c.id];
      const unlocked = Boolean(rec);
      const mastered = Boolean(rec?.mastered);
      const info = RARITY_INFO[c.rarity];

      if (!unlocked) {
        return `
          <div class="binder-card is-locked" data-id="${c.id}">
            <div class="binder-card-top">
              <span class="binder-pill-lock">LOCKED</span>
              <strong class="binder-word-locked">???</strong>
              <span class="binder-sub-locked">5年考频 ${c.freq5y} 次</span>
              <span class="binder-tag-locked">未抽中</span>
            </div>
            <div class="binder-card-bottom">
              <span class="binder-meaning-locked">未解锁词卡</span>
              <div class="binder-meta-line"><span>${c.serial}</span><span>${info.badge}</span></div>
            </div>
          </div>
        `;
      }

      return `
        <div class="binder-card is-unlocked rarity-${c.rarity} ${mastered ? 'is-mastered' : ''}" data-id="${c.id}">
          <div class="binder-card-top">
            <span class="binder-freq-chip">${c.freq5y}次</span>
            <span class="binder-count-chip">x${rec.count}</span>
            <strong class="binder-word-text">${c.word}</strong>
            <span class="binder-ipa-text">${c.phonetic}</span>
            <div class="binder-mini-bar">
              <button class="mini-pill-btn" type="button" data-speak="${c.word}" title="朗读">🔊</button>
              <button class="mini-pill-btn ${mastered ? 'active' : ''}" type="button" data-master="${c.id}">${mastered ? '✓ 已掌握' : '记住了'}</button>
            </div>
          </div>
          <div class="binder-card-bottom">
            <span class="binder-meaning-text">${c.pos} ${c.meaning}</span>
            <div class="binder-meta-line"><span>${c.serial}</span><span>${info.badge}</span></div>
          </div>
        </div>
      `;
    }).join('');

    const rem = list.length - slice.length;
    this.binderMoreWrap.hidden = rem <= 0;
    if (rem > 0) this.binderMoreBtn.textContent = `加载更多（剩余 ${rem} 词）`;
  }

  openWordDetail(cardId) {
    if (!this.store.archive.owned[cardId]) return;
    this.detailList = this.getFilteredCards().filter((c) => Boolean(this.store.archive.owned[c.id]));
    this.detailIdx = this.detailList.findIndex((c) => c.id === cardId);
    const card = this.detailIdx >= 0 ? this.detailList[this.detailIdx] : this.store.byId.get(cardId);
    if (!card) return;
    this.renderWordDetail(card);
    this.detailOverlay.hidden = false;
  }

  renderWordDetail(card) {
    const info = RARITY_INFO[card.rarity];
    const mastered = Boolean(this.store.archive.owned[card.id]?.mastered);
    this.detailCard.className = `word-detail-card rarity-${card.rarity}`;
    this.detailFreq.textContent = card.source === 'unit' ? '单元重点词' : `近5年 ${card.freq5y} 次`;
    this.detailRarity.textContent = `${info.badge} ${info.label}`;
    this.detailPos.textContent = card.pos;
    this.detailWord.textContent = card.word;
    this.detailIpa.textContent = card.phonetic;
    this.detailMeaning.textContent = card.meaning;
    this.detailFocus.textContent = card.examFocus;
    this.detailColloc.textContent = card.collocation;
    this.detailExample.textContent = card.example;
    this.detailMasterBtn.textContent = mastered ? '✓ 已掌握' : '记住了';
    this.detailMasterBtn.classList.toggle('is-mastered', mastered);
    this.detailPrevBtn.disabled = this.detailIdx <= 0;
    this.detailNextBtn.disabled = this.detailIdx < 0 || this.detailIdx >= this.detailList.length - 1;
  }

  closeWordDetail() {
    this.detailOverlay.hidden = true;
  }

  /* ======================== 重复卡拼写校验关卡 ======================== */
  bindSpellGateEvents() {
    document.getElementById('spellCloseBtn').addEventListener('click', () => {
      this.audio.playClick();
      this.closeSpellGate();
    });
    document.getElementById('spellBackdrop').addEventListener('click', () => this.closeSpellGate());
    document.getElementById('spellSpeakBtn').addEventListener('click', () => {
      if (this.activeSpellCard) speakEnglish(this.activeSpellCard.card.word);
    });
    document.getElementById('spellReviewBtn').addEventListener('click', () => {
      const id = this.activeSpellCard?.card?.id;
      this.audio.playClick();
      this.closeSpellGate();
      if (id) {
        this.scope = 'owned';
        this.tier = 'all';
        this.query = '';
        this.binderSearch.value = '';
        this.binderScopeTabs.querySelectorAll('.chip-btn').forEach((b) => b.classList.toggle('active', b.dataset.scope === 'owned'));
        this.binderTierTabs.querySelectorAll('.chip-btn').forEach((b) => b.classList.toggle('active', b.dataset.tier === 'all'));
        this.openBinder();
        this.openWordDetail(id);
      }
    });

    this.spellForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!this.activeSpellCard) return;
      const typed = this.spellInput.value.trim().toLowerCase();
      const expected = this.activeSpellCard.card.word.trim().toLowerCase();

      if (typed === expected) {
        this.audio.playSuccess();
        this.stage.markDuplicatePassed(this.activeSpellCard);
        this.spellInput.classList.remove('is-error');
        this.spellInput.classList.add('is-ok');
        this.spellFeedback.textContent = `拼写正确！${this.activeSpellCard.card.word}`;
        this.spellFeedback.className = 'spell-feedback is-ok';
        setTimeout(() => this.renderSpellStep(), 380);
      } else {
        this.audio.playError();
        this.spellInput.classList.remove('is-ok', 'is-error');
        void this.spellInput.offsetWidth;
        this.spellInput.classList.add('is-error');
        this.spellFeedback.textContent = '拼写有误！请重试，或点击「📖 回词本复习」查看后再回来挑战';
        this.spellFeedback.className = 'spell-feedback is-error';
        this.spellInput.select();
      }
    });
  }

  openSpellGate(nextPackId = null) {
    this.spellNextPackId = nextPackId;
    this.spellModal.hidden = false;
    this.renderSpellStep();
  }

  renderSpellStep() {
    const pending = this.stage.getPendingDuplicates();
    if (!pending.length) {
      this.closeSpellGate();
      this.onBanner?.('SPELLING PASSED', '重复词拼写全部通过 · 已解锁下一包！', 2200);
      const nextId = this.spellNextPackId || this.store.settings.activePackId;
      this.spellNextPackId = null;
      this.stage.retractAndLoadNext(nextId);
      return;
    }

    this.activeSpellCard = pending[0];
    const { card } = this.activeSpellCard;
    const total = this.stage.cards.filter((c) => c.revealed && c.isDuplicate).length;
    const done = total - pending.length;

    this.spellProgress.textContent = `重复卡拼写挑战 · 第 ${done + 1} / ${total} 词`;
    this.spellPos.textContent = card.pos;
    this.spellFreq.textContent = card.source === 'unit' ? '单元重点词' : `近5年 ${card.freq5y} 次`;
    this.spellMeaning.textContent = card.meaning;

    const w = card.word;
    const clue = w.length <= 2 ? `${w.length} 个字母` : `提示：${w.length} 个字母 · ${w[0]} ${'_ '.repeat(w.length - 2).trim()} ${w[w.length - 1]}`;
    this.spellClue.textContent = clue;

    const escaped = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const maskedColloc = (card.collocation || '').replace(new RegExp(escaped, 'gi'), '_____');
    this.spellColloc.textContent = maskedColloc ? `搭配提示：${maskedColloc}` : '';
    this.spellColloc.hidden = !maskedColloc;

    this.spellInput.value = '';
    this.spellInput.classList.remove('is-error', 'is-ok');
    this.spellFeedback.textContent = '';
    this.spellFeedback.className = 'spell-feedback';
    setTimeout(() => this.spellInput.focus(), 50);
  }

  closeSpellGate() {
    this.spellModal.hidden = true;
    this.activeSpellCard = null;
  }

  /* ======================== 教师单元备课中心 ======================== */
  bindUnitStudioEvents() {
    document.getElementById('closeStudioBtn').addEventListener('click', () => {
      this.audio.playClick();
      this.closeUnitStudio();
    });
    document.getElementById('studioBackdrop').addEventListener('click', () => this.closeUnitStudio());

    document.getElementById('newUnitBtn').addEventListener('click', () => {
      this.audio.playClick();
      this.loadUnitIntoEditor(null);
    });

    document.getElementById('exportUnitsBtn').addEventListener('click', () => {
      this.audio.playClick();
      this.downloadJson({ version: 1, units: this.store.units }, `cet4-classroom-units-${new Date().toISOString().slice(0, 10)}.json`);
    });

    document.getElementById('importUnitsBtn').addEventListener('click', () => {
      this.audio.playClick();
      this.importUnitsInput.click();
    });

    this.importUnitsInput.addEventListener('change', async () => {
      const f = this.importUnitsInput.files?.[0];
      if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        const arr = Array.isArray(data) ? data : data?.units;
        if (Array.isArray(arr) && arr.length) {
          for (const u of arr) this.store.upsertUnit(u);
          this.renderUnitList();
          this.onPacksChanged?.();
          this.onBanner?.('UNITS IMPORTED', `已导入 ${arr.length} 个课堂单元包`, 2400);
        }
      } catch {
        this.onBanner?.('ERROR', '单元包 JSON 格式无效', 2200);
      }
      this.importUnitsInput.value = '';
    });

    this.unitListEl.addEventListener('click', (e) => {
      const item = e.target.closest('[data-unit-id]');
      if (!item) return;
      this.audio.playClick();
      const unit = this.store.units.find((u) => u.id === item.dataset.unitId);
      if (unit) this.loadUnitIntoEditor(unit);
    });

    // 渲染配色板
    this.unitThemeSwatches.innerHTML = UNIT_COLOR_PRESETS.map(
      (p) => `<button class="theme-swatch" type="button" data-theme="${p.id}" style="--sw:${p.color};--sw-ac:${p.accent}" title="${p.name}">${p.name}</button>`
    ).join('');

    this.unitThemeSwatches.addEventListener('click', (e) => {
      const sw = e.target.closest('.theme-swatch');
      if (!sw) return;
      this.audio.playClick();
      this.selectedThemeId = sw.dataset.theme;
      this.syncThemeSwatchUI();
    });

    // 批量智能匹配四级词库并加入单元
    document.getElementById('unitBulkAddBtn').addEventListener('click', () => {
      const text = this.unitBulkInput.value.trim();
      if (!text) return;
      this.audio.playClick();
      const matched = this.store.matchWordsFromText(text);
      const existing = new Set(this.draftWords.map((w) => w.word.toLowerCase()));
      let added = 0;
      for (const m of matched) {
        if (!existing.has(m.word.toLowerCase())) {
          this.draftWords.push(m);
          existing.add(m.word.toLowerCase());
          added++;
        }
      }
      this.unitBulkInput.value = '';
      this.renderDraftWords();
      this.onBanner?.('WORDS ADDED', `已智能匹配并加入 ${added} 个词汇`, 1800);
    });

    // 手动添加空白自定义词条
    document.getElementById('unitAddManualBtn').addEventListener('click', () => {
      this.audio.playClick();
      this.draftWords.unshift({
        word: '',
        pos: 'n.',
        meaning: '',
        phonetic: '',
        collocation: '',
        example: '',
        rarity: 'holo',
        freq5y: 15,
      });
      this.renderDraftWords();
    });

    // 词条列表内即时编辑与删除
    this.unitWordListEl.addEventListener('input', (e) => {
      const row = e.target.closest('.draft-word-row');
      if (!row) return;
      const idx = Number(row.dataset.idx);
      const field = e.target.dataset.field;
      if (this.draftWords[idx] && field) {
        this.draftWords[idx][field] = e.target.value;
      }
    });

    this.unitWordListEl.addEventListener('click', (e) => {
      const del = e.target.closest('[data-del-idx]');
      if (!del) return;
      this.audio.playClick();
      this.draftWords.splice(Number(del.dataset.delIdx), 1);
      this.renderDraftWords();
    });

    // 保存并立即切换到该单元包上课
    document.getElementById('unitSaveUseBtn').addEventListener('click', () => {
      const validWords = this.draftWords.filter((w) => String(w.word || '').trim().length > 0);
      if (!validWords.length) {
        this.onBanner?.('NOTICE', '请先为该单元添加至少 1 个单词', 2000);
        return;
      }
      this.audio.playSuccess();
      const saved = this.store.upsertUnit({
        id: this.editingUnitId,
        name: this.unitNameInput.value.trim() || `Unit ${this.store.units.length + 1}`,
        tag: this.unitTagInput.value.trim() || `UNIT ${this.store.units.length + 1}`,
        subtitle: this.unitSubInput.value.trim() || '课堂自定义单元包',
        themeId: this.selectedThemeId || 'emerald',
        cardsPerPack: Number(this.unitCountSelect.value) || 5,
        words: validWords,
      });
      this.editingUnitId = saved.id;
      this.store.settings.activePackId = saved.id;
      this.store.saveSettings();
      this.onPacksChanged?.();
      this.closeUnitStudio();
      this.stage.loadFreshPack(saved.id, { spin: true });
      this.onBanner?.('UNIT READY', `已切换至【${saved.name}】（共 ${validWords.length} 词）`, 2400);
    });

    this.unitDeleteBtn.addEventListener('click', () => {
      if (!this.editingUnitId) return;
      this.audio.playClick();
      this.store.deleteUnit(this.editingUnitId);
      this.onPacksChanged?.();
      this.renderUnitList();
      if (this.store.units.length) this.loadUnitIntoEditor(this.store.units[0]);
      else this.loadUnitIntoEditor(null);
      this.stage.loadFreshPack(this.store.settings.activePackId);
    });
  }

  openUnitStudio() {
    this.renderUnitList();
    const activeUnit = this.store.units.find((u) => u.id === this.store.settings.activePackId) || this.store.units[0] || null;
    this.loadUnitIntoEditor(activeUnit);
    this.studioModal.hidden = false;
  }

  closeUnitStudio() {
    this.studioModal.hidden = true;
  }

  renderUnitList() {
    this.unitListEl.innerHTML = this.store.units.length
      ? this.store.units.map(
          (u) => `
            <button class="studio-unit-item ${u.id === this.editingUnitId ? 'active' : ''}" type="button" data-unit-id="${u.id}">
              <strong>${u.name}</strong>
              <span>${u.tag} · ${(u.words || []).length} 词</span>
            </button>
          `
        ).join('')
      : `<div class="studio-empty">暂无自定义单元，点击「＋ 新建单元」开始备课</div>`;
  }

  loadUnitIntoEditor(unit) {
    if (unit) {
      this.editingUnitId = unit.id;
      this.unitNameInput.value = unit.name || '';
      this.unitTagInput.value = unit.tag || '';
      this.unitSubInput.value = unit.subtitle || '';
      this.unitCountSelect.value = String(unit.cardsPerPack || 5);
      this.selectedThemeId = unit.themeId || 'emerald';
      this.draftWords = structuredClone(unit.words || []);
      this.unitDeleteBtn.hidden = false;
    } else {
      const nextNum = this.store.units.length + 1;
      this.editingUnitId = null;
      this.unitNameInput.value = `Unit ${nextNum} 新课词汇`;
      this.unitTagInput.value = `UNIT ${nextNum}`;
      this.unitSubInput.value = '课堂教学 · 单元精讲';
      this.unitCountSelect.value = '5';
      this.selectedThemeId = UNIT_COLOR_PRESETS[nextNum % UNIT_COLOR_PRESETS.length].id;
      this.draftWords = [];
      this.unitDeleteBtn.hidden = true;
    }
    this.syncThemeSwatchUI();
    this.renderUnitList();
    this.renderDraftWords();
  }

  syncThemeSwatchUI() {
    this.unitThemeSwatches.querySelectorAll('.theme-swatch').forEach((el) => {
      el.classList.toggle('active', el.dataset.theme === this.selectedThemeId);
    });
  }

  renderDraftWords() {
    this.unitWordCountEl.textContent = `当前单元共 ${this.draftWords.length} 词`;
    if (!this.draftWords.length) {
      this.unitWordListEl.innerHTML = `<div class="studio-empty">上方粘贴本单元英文单词后点「智能匹配加入」，或点「＋ 手动添加词条」</div>`;
      return;
    }
    this.unitWordListEl.innerHTML = this.draftWords.map(
      (w, idx) => `
        <div class="draft-word-row" data-idx="${idx}">
          <input class="draft-in word" data-field="word" value="${this.escapeAttr(w.word)}" placeholder="英文单词">
          <input class="draft-in pos" data-field="pos" value="${this.escapeAttr(w.pos)}" placeholder="词性">
          <input class="draft-in meaning" data-field="meaning" value="${this.escapeAttr(w.meaning)}" placeholder="中文释义">
          <select class="draft-in rarity" data-field="rarity">
            <option value="common" ${w.rarity === 'common' ? 'selected' : ''}>基石</option>
            <option value="rare" ${w.rarity === 'rare' ? 'selected' : ''}>核心</option>
            <option value="holo" ${w.rarity === 'holo' ? 'selected' : ''}>全息</option>
            <option value="ultra" ${w.rarity === 'ultra' ? 'selected' : ''}>金卡</option>
            <option value="secret" ${w.rarity === 'secret' ? 'selected' : ''}>词王</option>
          </select>
          <button class="draft-del-btn" type="button" data-del-idx="${idx}" title="移除">✕</button>
        </div>
      `
    ).join('');
  }

  escapeAttr(v) {
    return String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
}

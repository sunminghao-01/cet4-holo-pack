/**
 * 大学英语四级课堂词频互动记忆系统 — 主入口（独立原创实现）
 */
import { CorpusStore, PITY_THRESHOLD } from './corpus-store.js';
import { AudioSynth } from './audio-synth.js';
import { FxCanvas } from './fx-canvas.js';
import { PackStage } from './pack-stage.js';
import { StudyController } from './study-binder.js';

const store = new CorpusStore();
const audio = new AudioSynth();
const fx = new FxCanvas(document.getElementById('fxCanvas'));

const packBar = document.getElementById('packSelectorBar');
const bannerEl = document.getElementById('toastBanner');
const bannerKicker = document.getElementById('toastKicker');
const bannerTitle = document.getElementById('toastTitle');
const hintEl = document.getElementById('stageHint');
const binderCountEl = document.getElementById('binderCount');
const pityTextEl = document.getElementById('pityText');
const shakeBtn = document.getElementById('shakeBtn');
const flipAllBtn = document.getElementById('flipAllBtn');
const nextPackBtn = document.getElementById('nextPackBtn');
const spellToggleBtn = document.getElementById('spellToggleBtn');
const spellToggleLabel = document.getElementById('spellToggleLabel');
const themeBtn = document.getElementById('themeBtn');
const themeLabel = document.getElementById('themeLabel');
const muteBtn = document.getElementById('muteBtn');
const unitStudioBtn = document.getElementById('unitStudioBtn');

let bannerTimer = null;
function showBanner(kicker, title, ms = 2400) {
  clearTimeout(bannerTimer);
  bannerKicker.textContent = kicker;
  bannerTitle.textContent = title;
  bannerEl.hidden = false;
  bannerTimer = setTimeout(() => {
    bannerEl.hidden = true;
  }, ms);
}

function applyTheme(mode) {
  const next = mode === 'day' ? 'day' : 'dark';
  document.documentElement.dataset.theme = next;
  themeLabel.textContent = next === 'dark' ? '暗房聚光' : '白昼展台';
  store.settings.theme = next;
  store.saveSettings();
}

function syncSpellToggleUI() {
  const on = store.settings.spellGateEnabled;
  spellToggleBtn.setAttribute('aria-pressed', String(on));
  spellToggleBtn.classList.toggle('is-on', on);
  spellToggleLabel.textContent = on ? '拼写关卡 开' : '拼写关卡 关';
}

function renderPackSelector() {
  const packs = store.getAllPacks();
  const activeId = store.settings.activePackId;
  packBar.innerHTML = packs.map((p) => {
    const isActive = p.id === activeId;
    const isUnit = p.kind === 'unit';
    return `
      <button
        class="pack-tab ${isActive ? 'active' : ''} ${isUnit ? 'is-unit' : ''}"
        type="button"
        data-pack-id="${p.id}"
        style="--tab-accent:${p.accent}"
        aria-pressed="${isActive}"
      >
        <span class="pack-tab-tag">${p.tag}</span>
        <strong class="pack-tab-name">${p.name}</strong>
        <span class="pack-tab-meta">${p.freqRange}</span>
      </button>
    `;
  }).join('');
}

let stage;
let study;

function updateHudAndDock() {
  const unlocked = Object.keys(store.archive.owned).length;
  binderCountEl.textContent = `${unlocked} / ${store.corpus.length}`;

  const remain = Math.max(1, PITY_THRESHOLD - store.archive.pityCounter);
  pityTextEl.textContent = remain === 1 ? '本包必出金' : `${remain} 包内必金`;

  const pack = store.getPackById(store.settings.activePackId);

  if (stage.state === 'sealed') {
    shakeBtn.hidden = false;
    flipAllBtn.hidden = true;
    nextPackBtn.hidden = true;
    hintEl.textContent = `当前【${pack.name} · ${pack.freqRange}】· 横向拖动封口或点击卡包拆开`;
  } else if (stage.state === 'spread') {
    shakeBtn.hidden = true;
    const unrevealed = stage.cards.filter((c) => !c.revealed).length;
    const pendingDups = stage.getPendingDuplicates().length;

    if (unrevealed > 0) {
      flipAllBtn.hidden = false;
      flipAllBtn.textContent = `一键翻开 (${unrevealed})`;
      nextPackBtn.hidden = false;
      nextPackBtn.textContent = pendingDups > 0 ? `✍️ 拼写解锁 (${pendingDups})` : '收起换包';
      nextPackBtn.className = `dock-btn secondary ${pendingDups > 0 ? 'spell-locked' : ''}`;
      hintEl.textContent = '点击单张翻开或点「一键翻开」· 点击已翻开词卡可 3D 放大跟读';
    } else if (pendingDups > 0) {
      flipAllBtn.hidden = true;
      nextPackBtn.hidden = false;
      nextPackBtn.textContent = `✍️ 拼写解锁下一包 (${pendingDups})`;
      nextPackBtn.className = 'dock-btn primary spell-locked';
      hintEl.textContent = `抽到 ${pendingDups} 张重复词卡 · 拼写通过后才可拆下一包（不会可回词本复习）`;
    } else {
      flipAllBtn.hidden = true;
      nextPackBtn.hidden = false;
      nextPackBtn.textContent = '收纳入册 · 下一包';
      nextPackBtn.className = 'dock-btn primary';
      hintEl.textContent = '全部词卡已自动存入词本 · 点卡片放大跟读，或点「收纳入册 · 下一包」';
    }
  } else {
    shakeBtn.hidden = true;
    flipAllBtn.hidden = true;
    nextPackBtn.hidden = true;
  }
}

async function bootstrap() {
  await store.init();
  applyTheme(store.settings.theme);
  syncSpellToggleUI();
  muteBtn.setAttribute('aria-pressed', String(audio.muted));

  stage = new PackStage({
    store,
    audio,
    fx,
    onStateChange: updateHudAndDock,
    onNeedSpellGate: (nextId) => study.openSpellGate(nextId),
    onBanner: showBanner,
  });

  study = new StudyController({
    store,
    audio,
    stage,
    onPacksChanged: renderPackSelector,
    onHudUpdate: updateHudAndDock,
    onBanner: showBanner,
  });

  renderPackSelector();
  stage.loadFreshPack(store.settings.activePackId);

  // 顶部卡包切换（支持内置 4 级频次包 + 所有教师自定义单元包）
  packBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.pack-tab');
    if (!btn) return;
    const nextId = btn.dataset.packId;
    if (!nextId || nextId === store.settings.activePackId) return;

    if (stage.getPendingDuplicates().length > 0) {
      audio.playError();
      study.openSpellGate(nextId);
      return;
    }

    audio.playClick();
    store.settings.activePackId = nextId;
    store.saveSettings();
    renderPackSelector();

    if (stage.state === 'sealed') {
      stage.loadFreshPack(nextId, { spin: true });
    } else {
      stage.retractAndLoadNext(nextId);
    }
  });

  unitStudioBtn.addEventListener('click', () => {
    audio.playClick();
    study.openUnitStudio();
  });

  document.getElementById('binderBtn').addEventListener('click', () => {
    audio.playClick();
    study.openBinder();
  });

  shakeBtn.addEventListener('click', () => stage.shakePeek());
  flipAllBtn.addEventListener('click', () => {
    audio.playClick();
    stage.flipAllCards();
  });
  nextPackBtn.addEventListener('click', () => {
    audio.playClick();
    stage.retractAndLoadNext(store.settings.activePackId);
  });

  spellToggleBtn.addEventListener('click', () => {
    audio.playClick();
    store.settings.spellGateEnabled = !store.settings.spellGateEnabled;
    store.saveSettings();
    syncSpellToggleUI();
    updateHudAndDock();
    showBanner(
      'CLASSROOM MODE',
      store.settings.spellGateEnabled ? '已开启重复卡拼写关卡（适合听写巩固）' : '已关闭拼写关卡（适合课堂快速过词）',
      2200
    );
  });

  themeBtn.addEventListener('click', () => {
    audio.playClick();
    applyTheme(store.settings.theme === 'dark' ? 'day' : 'dark');
  });

  muteBtn.addEventListener('click', () => {
    const isMuted = audio.toggleMute();
    muteBtn.setAttribute('aria-pressed', String(isMuted));
  });
}

bootstrap();

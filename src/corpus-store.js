/**
 * 词库数据、内置四级5年频次卡包、教师自定义单元卡包及本地存档管理（独立原创实现）
 */

export const RARITY_ORDER = ['common', 'rare', 'holo', 'ultra', 'secret'];

export const RARITY_INFO = {
  common: { rank: 1, cn: '常考基石', badge: '◆', label: '常考基石 · BASE', aura: 'rgba(130, 184, 255, 0.42)', spark: '#a8d1ff' },
  rare:   { rank: 2, cn: '高频核心', badge: '◆◆', label: '高频核心 · CORE', aura: 'rgba(139, 108, 255, 0.52)', spark: '#b59cff' },
  holo:   { rank: 3, cn: '必考全息', badge: '◆◆◆', label: '必考全息 · HOLO', aura: 'rgba(56, 214, 255, 0.58)', spark: '#66e3ff' },
  ultra:  { rank: 4, cn: '压轴金卡', badge: '★', label: '压轴金卡 · ULTRA', aura: 'rgba(255, 192, 54, 0.65)', spark: '#ffd454' },
  secret: { rank: 5, cn: '殿堂词王', badge: '✦✦✦', label: '殿堂词王 · SECRET', aura: 'rgba(255, 92, 214, 0.72)', spark: '#ff8ae5' },
};

export const UNIT_COLOR_PRESETS = [
  { id: 'cobalt',   name: '钴蓝教研', color: '#1b499e', highlight: '#79b0ff', shadow: '#08183d', accent: '#63b3ff' },
  { id: 'violet',   name: '曜紫精讲', color: '#5a28c9', highlight: '#bc96ff', shadow: '#1a0842', accent: '#b48bff' },
  { id: 'crimson',  name: '绯金冲刺', color: '#b82534', highlight: '#ff9068', shadow: '#3b070e', accent: '#ffbe45' },
  { id: 'emerald',  name: '翡翠新课', color: '#0d7556', highlight: '#6ef0c2', shadow: '#04261c', accent: '#4ce6b0' },
  { id: 'obsidian', name: '黑金典藏', color: '#1b1f30', highlight: '#ffd875', shadow: '#07080f', accent: '#ffd454' },
  { id: 'rose',     name: '玫瑰专题', color: '#b52a6b', highlight: '#ff96c8', shadow: '#38091f', accent: '#ff85c0' },
];

export const BUILTIN_PACKS = [
  {
    id: 'tier-foundation',
    kind: 'builtin',
    tag: 'TIER I',
    name: '基础夯实包',
    freqRange: '2–17 次',
    subtitle: '常考基石 + 高频核心',
    code: 'LV1-BASE',
    cardsPerPack: 5,
    ...UNIT_COLOR_PRESETS[0],
    isGodStyle: false,
    weights: [
      [['common', 74], ['rare', 26]],
      [['common', 68], ['rare', 28], ['holo', 4]],
      [['common', 56], ['rare', 36], ['holo', 8]],
      [['rare', 70], ['holo', 26], ['ultra', 4]],
      [['rare', 48], ['holo', 40], ['ultra', 10], ['secret', 2]],
    ],
    pityHit: [['holo', 45], ['ultra', 45], ['secret', 10]],
  },
  {
    id: 'tier-core',
    kind: 'builtin',
    tag: 'TIER II',
    name: '真题核心包',
    freqRange: '10–26 次',
    subtitle: '高频核心 + 必考全息',
    code: 'LV2-CORE',
    cardsPerPack: 5,
    ...UNIT_COLOR_PRESETS[1],
    isGodStyle: false,
    weights: [
      [['common', 24], ['rare', 66], ['holo', 10]],
      [['rare', 66], ['holo', 30], ['ultra', 4]],
      [['rare', 50], ['holo', 42], ['ultra', 8]],
      [['holo', 66], ['ultra', 28], ['secret', 6]],
      [['holo', 42], ['ultra', 44], ['secret', 14]],
    ],
    pityHit: [['ultra', 72], ['secret', 28]],
  },
  {
    id: 'tier-sprint',
    kind: 'builtin',
    tag: 'TIER III',
    name: '压轴冲刺包',
    freqRange: '18–37 次',
    subtitle: '必考全息 + 压轴金卡',
    code: 'LV3-APEX',
    cardsPerPack: 5,
    ...UNIT_COLOR_PRESETS[2],
    isGodStyle: false,
    weights: [
      [['rare', 22], ['holo', 64], ['ultra', 14]],
      [['holo', 64], ['ultra', 30], ['secret', 6]],
      [['holo', 48], ['ultra', 42], ['secret', 10]],
      [['holo', 32], ['ultra', 54], ['secret', 14]],
      [['ultra', 64], ['secret', 36]],
    ],
    pityHit: [['ultra', 48], ['secret', 52]],
  },
  {
    id: 'tier-mythic',
    kind: 'builtin',
    tag: 'TIER IV',
    name: '词王典藏包',
    freqRange: '27–46+ 次',
    subtitle: '全闪压轴金卡 + 殿堂词王',
    code: 'LV4-KING',
    cardsPerPack: 5,
    ...UNIT_COLOR_PRESETS[4],
    isGodStyle: true,
    weights: [
      [['holo', 38], ['ultra', 50], ['secret', 12]],
      [['holo', 24], ['ultra', 60], ['secret', 16]],
      [['ultra', 68], ['secret', 32]],
      [['ultra', 52], ['secret', 48]],
      [['ultra', 28], ['secret', 72]],
    ],
    pityHit: [['secret', 100]],
  },
];

// 默认预置 1 个课堂教学示范单元包，方便老师直接体验与修改
const DEFAULT_SAMPLE_UNITS = [
  {
    id: 'unit-demo-1',
    kind: 'unit',
    tag: 'UNIT 1',
    name: 'Unit 1 示范课',
    subtitle: '课堂精讲 · 科技与生活',
    themeId: 'emerald',
    cardsPerPack: 5,
    words: [
      { word: 'sustainable', pos: 'adj.', meaning: '可持续的；环保的', phonetic: '/səˈsteɪnəbl/', collocation: 'sustainable development', example: 'Sustainable cities balance economic growth with ecology.', rarity: 'secret', freq5y: 38 },
      { word: 'approach', pos: 'n./v.', meaning: '方法；途径；接近', phonetic: '/əˈprəʊtʃ/', collocation: 'an approach to sth.', example: 'Universities are adopting a practical approach to teaching.', rarity: 'ultra', freq5y: 36 },
      { word: 'significant', pos: 'adj.', meaning: '重要的；显著的', phonetic: '/sɪɡˈnɪfɪkənt/', collocation: 'a significant increase', example: 'The survey revealed a significant shift in reading habits.', rarity: 'holo', freq5y: 26 },
      { word: 'contribute', pos: 'v.', meaning: '贡献；促成；导致', phonetic: '/kənˈtrɪbjuːt/', collocation: 'contribute to growth', example: 'Regular exercise contributes to better sleep quality.', rarity: 'rare', freq5y: 15 },
      { word: 'adapt', pos: 'v.', meaning: '适应；改编', phonetic: '/əˈdæpt/', collocation: 'adapt to changes', example: 'Students must adapt to the new learning environment quickly.', rarity: 'common', freq5y: 9 },
      { word: 'consumer', pos: 'n.', meaning: '消费者；用户', phonetic: '/kənˈsjuːmə(r)/', collocation: 'consumer behavior', example: 'Modern consumers value both quality and sustainability.', rarity: 'secret', freq5y: 46 },
      { word: 'impact', pos: 'n./v.', meaning: '影响；冲击', phonetic: '/ˈɪmpækt/', collocation: 'have an impact on', example: 'Short videos have a huge impact on how youth learn.', rarity: 'holo', freq5y: 23 },
      { word: 'opportunity', pos: 'n.', meaning: '机会；时机', phonetic: '/ˌɒpəˈtjuːnəti/', collocation: 'equal opportunities', example: 'Studying abroad provides a valuable opportunity to grow.', rarity: 'rare', freq5y: 14 },
    ],
  },
];

const ARCHIVE_KEY = 'cet4-classroom-archive-v1';
const UNITS_KEY = 'cet4-classroom-units-v1';
const SETTINGS_KEY = 'cet4-classroom-settings-v1';

export const PITY_THRESHOLD = 3;

const FOIL_TREATMENTS = [
  { key: 'reverse', label: '逆闪异画' },
  { key: 'prism', label: '棱镜星尘' },
];

export class CorpusStore {
  constructor() {
    this.corpus = [];
    this.byId = new Map();
    this.byRarity = { common: [], rare: [], holo: [], ultra: [], secret: [] };
    this.archive = this.loadArchive();
    this.units = this.loadUnits();
    this.settings = this.loadSettings();
  }

  async init() {
    const resp = await fetch(new URL('./cet4-corpus.json', import.meta.url));
    const tuples = await resp.json();
    const total = tuples.length;

    this.corpus = tuples.map((t, idx) => {
      const [word, pos, meaning, freq5y, rIdx, examFocus, collocation, phonetic, example] = t;
      const rarity = RARITY_ORDER[rIdx] || 'common';
      const id = word.toLowerCase();
      const card = {
        id,
        word,
        pos: pos || 'n.',
        meaning: meaning || '四级考纲词汇',
        freq5y: Number(freq5y) || 5,
        rarity,
        examFocus: examFocus || 'CET-4 真题词汇',
        collocation: collocation || `CET-4 · ${pos || 'n.'} ${word}`,
        phonetic: phonetic || `CET-4 #${idx + 1}`,
        example: example || `真题考频：近5年约 ${freq5y} 次 · 释义：${pos || 'n.'} ${meaning}`,
        serial: `${String(idx + 1).padStart(4, '0')}/${total}`,
        source: 'cet4',
      };
      this.byId.set(id, card);
      this.byRarity[rarity].push(card);
      return card;
    });

    // 确保自定义单元里的非四级词也能被词本详情索引
    this.syncUnitWordsToIndex();
  }

  syncUnitWordsToIndex() {
    for (const unit of this.units) {
      for (const w of unit.words || []) {
        const id = String(w.word || '').trim().toLowerCase();
        if (!id) continue;
        if (!this.byId.has(id)) {
          this.byId.set(id, this.normalizeUnitWord(w, unit.name));
        }
      }
    }
  }

  normalizeUnitWord(w, unitName = '自定义单元') {
    const word = String(w.word || '').trim();
    const id = word.toLowerCase();
    const rarity = RARITY_INFO[w.rarity] ? w.rarity : 'holo';
    const freq5y = Number(w.freq5y) || 15;
    return {
      id,
      word,
      pos: String(w.pos || 'n.').trim(),
      meaning: String(w.meaning || '课堂自定义词汇').trim(),
      freq5y,
      rarity,
      examFocus: unitName,
      collocation: String(w.collocation || `${word} · 课堂重点`).trim(),
      phonetic: String(w.phonetic || '').trim() || unitName,
      example: String(w.example || `${unitName} 重点词汇：${word} (${w.meaning || ''})`).trim(),
      serial: `UNIT`,
      source: 'unit',
    };
  }

  loadArchive() {
    try {
      const raw = JSON.parse(localStorage.getItem(ARCHIVE_KEY) || 'null');
      if (raw && typeof raw === 'object' && raw.owned) {
        return {
          packsOpened: Number(raw.packsOpened) || 0,
          pityCounter: Number(raw.pityCounter) || 0,
          owned: raw.owned,
        };
      }
    } catch {}
    return { packsOpened: 0, pityCounter: 0, owned: {} };
  }

  saveArchive() {
    try {
      localStorage.setItem(ARCHIVE_KEY, JSON.stringify(this.archive));
    } catch {}
  }

  loadUnits() {
    try {
      const raw = JSON.parse(localStorage.getItem(UNITS_KEY) || 'null');
      if (Array.isArray(raw)) return raw;
    } catch {}
    return structuredClone(DEFAULT_SAMPLE_UNITS);
  }

  saveUnits() {
    this.syncUnitWordsToIndex();
    try {
      localStorage.setItem(UNITS_KEY, JSON.stringify(this.units));
    } catch {}
  }

  loadSettings() {
    try {
      const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        return {
          theme: raw.theme === 'day' ? 'day' : 'dark',
          spellGateEnabled: raw.spellGateEnabled !== false,
          activePackId: raw.activePackId || BUILTIN_PACKS[0].id,
        };
      }
    } catch {}
    return { theme: 'dark', spellGateEnabled: true, activePackId: BUILTIN_PACKS[0].id };
  }

  saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings));
    } catch {}
  }

  getAllPacks() {
    const unitPacks = this.units.map((u, idx) => {
      const preset = UNIT_COLOR_PRESETS.find((p) => p.id === u.themeId) || UNIT_COLOR_PRESETS[idx % UNIT_COLOR_PRESETS.length];
      return {
        ...preset,
        id: u.id,
        kind: 'unit',
        tag: u.tag || `UNIT ${idx + 1}`,
        name: u.name,
        freqRange: `${(u.words || []).length} 词`,
        subtitle: u.subtitle || '教师自定义单元包',
        code: `U${String(idx + 1).padStart(2, '0')}-CLASS`,
        cardsPerPack: Math.min(Math.max(Number(u.cardsPerPack) || 5, 1), Math.max(1, (u.words || []).length)),
        isGodStyle: u.themeId === 'obsidian',
        words: u.words || [],
      };
    });
    return [...BUILTIN_PACKS, ...unitPacks];
  }

  getPackById(packId) {
    const all = this.getAllPacks();
    return all.find((p) => p.id === packId) || all[0];
  }

  upsertUnit(unitData) {
    const clean = {
      id: unitData.id || `unit-${Date.now().toString(36)}`,
      kind: 'unit',
      tag: String(unitData.tag || 'UNIT').trim().slice(0, 12),
      name: String(unitData.name || '未命名单元').trim().slice(0, 24),
      subtitle: String(unitData.subtitle || '课堂自定义单元包').trim().slice(0, 32),
      themeId: UNIT_COLOR_PRESETS.some((p) => p.id === unitData.themeId) ? unitData.themeId : 'emerald',
      cardsPerPack: Math.min(6, Math.max(1, Number(unitData.cardsPerPack) || 5)),
      words: Array.isArray(unitData.words) ? unitData.words : [],
    };
    const idx = this.units.findIndex((u) => u.id === clean.id);
    if (idx >= 0) this.units[idx] = clean;
    else this.units.push(clean);
    this.saveUnits();
    return clean;
  }

  deleteUnit(unitId) {
    this.units = this.units.filter((u) => u.id !== unitId);
    if (this.settings.activePackId === unitId) {
      this.settings.activePackId = BUILTIN_PACKS[0].id;
      this.saveSettings();
    }
    this.saveUnits();
  }

  /**
   * 批量解析老师粘贴的单词文本（逗号/空格/换行分隔），自动从 4,544 四级词库匹配释义与频次
   */
  matchWordsFromText(rawText) {
    const tokens = String(rawText || '')
      .split(/[\n,，;；\t]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const results = [];
    const seen = new Set();

    for (const line of tokens) {
      // 支持 "word 中文释义" 或纯 "word"
      const parts = line.split(/\s+/);
      const word = parts[0].replace(/[^a-zA-Z\-']/g, '');
      if (!word) continue;
      const key = word.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);

      const extraMeaning = parts.slice(1).join(' ').trim();
      const found = this.byId.get(key);
      if (found) {
        results.push({
          word: found.word,
          pos: found.pos,
          meaning: extraMeaning || found.meaning,
          phonetic: found.phonetic,
          collocation: found.collocation,
          example: found.example,
          rarity: found.rarity,
          freq5y: found.freq5y,
        });
      } else {
        results.push({
          word,
          pos: 'n.',
          meaning: extraMeaning || '（请补充中文释义）',
          phonetic: '',
          collocation: `${word} · 单元重点`,
          example: '',
          rarity: 'holo',
          freq5y: 15,
        });
      }
    }
    return results;
  }

  recordUnlock(card, foilVariant) {
    const prev = this.archive.owned[card.id];
    const isNew = !prev;
    const rec = prev || { count: 0, foils: [], mastered: false, lastSeen: 0 };
    rec.count += 1;
    rec.lastSeen = Date.now();
    if (typeof rec.mastered !== 'boolean') rec.mastered = false;
    if (foilVariant && !rec.foils.includes(foilVariant.label)) {
      rec.foils.push(foilVariant.label);
    }
    this.archive.owned[card.id] = rec;
    this.saveArchive();
    return isNew;
  }

  toggleMastered(cardId) {
    const rec = this.archive.owned[cardId];
    if (!rec) return false;
    rec.mastered = !rec.mastered;
    this.saveArchive();
    return rec.mastered;
  }

  resetArchive() {
    this.archive = { packsOpened: 0, pityCounter: 0, owned: {} };
    this.saveArchive();
  }

  rollPack(packId, { forceGod = false } = {}) {
    const pack = this.getPackById(packId);
    const usedIds = new Set();
    let cards = [];
    let isGodPack = forceGod || Boolean(pack.isGodStyle);

    if (pack.kind === 'unit') {
      const unitPool = (pack.words || []).map((w) => this.normalizeUnitWord(w, pack.name));
      const count = Math.min(pack.cardsPerPack || 5, unitPool.length);
      // 优先抽取本单元中尚未掌握的单词，保证课堂覆盖率
      const unmastered = unitPool.filter((c) => !this.archive.owned[c.id]?.mastered);
      const mastered = unitPool.filter((c) => this.archive.owned[c.id]?.mastered);
      const shuffled = [
        ...unmastered.sort(() => Math.random() - 0.5),
        ...mastered.sort(() => Math.random() - 0.5),
      ];
      cards = shuffled.slice(0, count);
    } else {
      const hitPity = this.archive.pityCounter >= PITY_THRESHOLD - 1;
      const pickByRarity = (rarity) => {
        const pool = this.byRarity[rarity]?.length ? this.byRarity[rarity] : this.corpus;
        const fresh = pool.filter((c) => !usedIds.has(c.id));
        const src = fresh.length ? fresh : pool;
        const chosen = src[Math.floor(Math.random() * src.length)];
        usedIds.add(chosen.id);
        return chosen;
      };

      const rollWeight = (weights) => {
        const sum = weights.reduce((a, [, w]) => a + w, 0);
        let r = Math.random() * sum;
        for (const [k, w] of weights) {
          r -= w;
          if (r <= 0) return k;
        }
        return weights[weights.length - 1][0];
      };

      if (forceGod) {
        const rarities = ['holo', 'ultra', 'ultra', 'ultra', Math.random() < 0.78 ? 'secret' : 'ultra'];
        cards = rarities.map(pickByRarity);
      } else {
        cards = pack.weights.map((slotW, i) => {
          if (i === pack.weights.length - 1 && hitPity) {
            return pickByRarity(rollWeight(pack.pityHit));
          }
          return pickByRarity(rollWeight(slotW));
        });
      }
    }

    // 按稀有度排序后将最高罕居中呈现，增强开包仪式感
    const sorted = [...cards].sort((a, b) => RARITY_INFO[a.rarity].rank - RARITY_INFO[b.rarity].rank);
    if (sorted.length >= 3) {
      const top = sorted.pop();
      sorted.sort(() => Math.random() - 0.5);
      sorted.splice(Math.floor(sorted.length / 2), 0, top);
    }

    const entries = sorted.map((card) => {
      const foilChance = isGodPack ? 0.55 : card.rarity === 'common' ? 0.14 : 0.28;
      const foilVariant = Math.random() < foilChance ? FOIL_TREATMENTS[Math.floor(Math.random() * FOIL_TREATMENTS.length)] : null;
      return { card, foilVariant };
    });

    let maxRank = 1;
    let topRarity = 'common';
    for (const e of entries) {
      const rk = RARITY_INFO[e.card.rarity].rank;
      if (rk > maxRank) {
        maxRank = rk;
        topRarity = e.card.rarity;
      }
    }

    return { pack, entries, isGodPack, maxRank, topRarity };
  }

  commitPackOpened(roll) {
    this.archive.packsOpened += 1;
    if (roll.maxRank >= 4) this.archive.pityCounter = 0;
    else this.archive.pityCounter += 1;
    this.saveArchive();
  }
}

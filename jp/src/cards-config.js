/**
 * 日语 JLPT N4 完整词库（632 词）与课堂单元备课配置（独立日语模块，不与英语混用）
 */

export const PACK_BRAND = {
  logo: 'JLPT N4',
  seriesCode: 'NIHONGO · N4',
  tearHint: '◀ TEAR SEAL ⟶',
  footerLeft: 'JLPT N4 CORPUS // 632 WORDS',
  footerRight: '5 VOCAB CARDS',
  microSpec: 'JAPANESE N4 EDITION · HOLO VOCAB',
  backHeadline: '632 JLPT N4 Words\nGraded by Difficulty',
  backSpec: 'AUTHENTIC FOIL STUDY PACK · JLPT N4',
};

export const PACK_TIERS = [
  {
    id: 'jlpt-n4-all',
    tierRoman: 'JLPT N4',
    label: 'N4 全词库',
    freqRange: '632 词',
    subtitle: 'JLPT N4 难度 5 阶全息卡池',
    code: 'JLPT-N4',
    color: '#2b337a',
    highlight: '#ff9ec7',
    shadow: '#0c1033',
    accent: '#ff8fb8',
    isGodStyle: false,
    weights: [
      [['common', 34], ['rare', 44], ['holo', 22]],
      [['common', 22], ['rare', 40], ['holo', 30], ['ultra', 8]],
      [['rare', 32], ['holo', 42], ['ultra', 20], ['secret', 6]],
      [['holo', 40], ['ultra', 42], ['secret', 18]],
      [['holo', 26], ['ultra', 48], ['secret', 26]],
    ],
    pityHit: [['ultra', 64], ['secret', 36]],
  },
];

export const PACK_THEMES = PACK_TIERS.map((t) => ({
  name: t.label,
  code: t.code,
  color: t.color,
  highlight: t.highlight,
  shadow: t.shadow,
}));

export const RARITY_KEYS = ['common', 'rare', 'holo', 'ultra', 'secret'];

export const RARITY_META = {
  common: { rank: 1, aura: 'rgba(148, 190, 255, 0.25)', shockColor: '#cfe2ff', autoFlip: true, cn: '入门基石' },
  rare:   { rank: 2, aura: '#7c6bff', shockColor: '#9b8cff', autoFlip: false, cn: '常用核心' },
  holo:   { rank: 3, aura: '#3ad8ff', shockColor: '#5ce6ff', autoFlip: false, cn: '进阶全息' },
  ultra:  { rank: 4, aura: '#ffbe2e', shockColor: '#ffd454', autoFlip: false, cn: '高难金卡' },
  secret: { rank: 5, aura: '#ff5cd6', shockColor: '#ff7ae6', autoFlip: false, cn: 'N4 词王' },
};

const TIER_STYLES = {
  common: {
    rarityMark: '◆',
    rarityLabel: '入门基石 · BASE',
    palettes: [
      {
        frameBg: 'linear-gradient(155deg, #f0dfe6 0%, #c9a7b8 48%, #8f6c7d 100%)',
        plaqueBg: 'linear-gradient(180deg, rgba(253, 246, 249, 0.95), rgba(240, 226, 232, 0.97))',
        edgeColor: '#876374',
        textColor: '#26141d',
        windowBg: 'radial-gradient(85% 65% at 50% 24%, rgba(255,240,248,0.8) 0%, rgba(255,156,198,0.4) 52%, transparent 80%), linear-gradient(170deg, #b54c7c 0%, #6b2649 58%, #300f22 100%)',
      },
      {
        frameBg: 'linear-gradient(155deg, #dbe6f2 0%, #aebfd4 48%, #7388a1 100%)',
        plaqueBg: 'linear-gradient(180deg, rgba(246, 250, 255, 0.95), rgba(226, 236, 247, 0.97))',
        edgeColor: '#62768f',
        textColor: '#132030',
        windowBg: 'radial-gradient(85% 65% at 50% 24%, rgba(255,255,255,0.75) 0%, rgba(128,186,255,0.35) 52%, transparent 80%), linear-gradient(170deg, #3b76b8 0%, #1d4475 58%, #0e223d 100%)',
      },
    ],
  },
  rare: {
    rarityMark: '◆◆',
    rarityLabel: '常用核心 · CORE',
    palettes: [
      {
        frameBg: 'linear-gradient(155deg, #3a2b7d 0%, #1e1547 50%, #0f0a26 100%)',
        plaqueBg: 'linear-gradient(180deg, rgba(28, 21, 61, 0.94), rgba(16, 11, 36, 0.97))',
        edgeColor: '#18103b',
        textColor: '#f3f0ff',
        windowBg: 'radial-gradient(75% 60% at 50% 35%, rgba(176,142,255,0.68) 0%, rgba(88,52,196,0.42) 54%, transparent 82%), linear-gradient(175deg, #321f7a 0%, #190e47 62%, #0a0521 100%)',
      },
      {
        frameBg: 'linear-gradient(155deg, #1b4b63 0%, #0d2838 50%, #06141f 100%)',
        plaqueBg: 'linear-gradient(180deg, rgba(14, 37, 51, 0.94), rgba(8, 21, 31, 0.97))',
        edgeColor: '#091b26',
        textColor: '#e9faff',
        windowBg: 'radial-gradient(80% 55% at 50% 25%, rgba(112,238,255,0.58) 0%, rgba(28,145,194,0.35) 54%, transparent 80%), linear-gradient(175deg, #10607d 0%, #083247 60%, #041521 100%)',
      },
    ],
  },
  holo: {
    rarityMark: '◆◆◆',
    rarityLabel: '进阶全息 · HOLO',
    palettes: [
      {
        frameBg: 'linear-gradient(155deg, #214e8a 0%, #112854 48%, #08122e 100%)',
        plaqueBg: 'linear-gradient(180deg, rgba(16, 32, 68, 0.94), rgba(9, 17, 41, 0.97))',
        edgeColor: '#1a4278',
        textColor: '#edf6ff',
        windowBg: 'radial-gradient(circle, rgba(255,255,255,0.85) 0 1px, transparent 1.6px) 0 0 / 28px 28px, radial-gradient(76% 58% at 50% 42%, rgba(74,218,255,0.62) 0%, rgba(36,96,214,0.38) 54%, transparent 82%), linear-gradient(170deg, #0b1c47 0%, #163d85 55%, #071029 100%)',
      },
      {
        frameBg: 'linear-gradient(155deg, #5e2469 0%, #30113d 48%, #160721 100%)',
        plaqueBg: 'linear-gradient(180deg, rgba(44, 16, 56, 0.94), rgba(22, 8, 31, 0.97))',
        edgeColor: '#4e1d5c',
        textColor: '#fdf0ff',
        windowBg: 'radial-gradient(circle, rgba(255,214,255,0.8) 0 1px, transparent 1.6px) 8px 6px / 26px 26px, radial-gradient(76% 58% at 50% 42%, rgba(235,112,255,0.58) 0%, rgba(114,44,196,0.38) 54%, transparent 82%), linear-gradient(170deg, #240c3d 0%, #4b1870 55%, #120621 100%)',
      },
    ],
  },
  ultra: {
    rarityMark: '★',
    rarityLabel: '高难金卡 · ULTRA',
    palettes: [
      {
        frameBg: 'linear-gradient(145deg, #ffe294 0%, #d49a35 45%, #805212 100%)',
        plaqueBg: 'linear-gradient(180deg, rgba(44, 29, 10, 0.94), rgba(24, 15, 5, 0.97))',
        edgeColor: '#c9932e',
        textColor: '#fff6db',
        windowBg: 'radial-gradient(70% 58% at 50% 44%, rgba(255,244,186,0.88) 0%, rgba(245,164,46,0.62) 44%, rgba(176,66,32,0.42) 74%, transparent 94%), linear-gradient(165deg, #5e2412 0%, #a85418 48%, #2e1108 100%)',
      },
    ],
  },
  secret: {
    rarityMark: '✦✦✦',
    rarityLabel: 'N4 词王 · SECRET',
    palettes: [
      {
        frameBg: 'linear-gradient(135deg, #242038 0%, #503a7a 28%, #171426 52%, #31476e 76%, #181529 100%)',
        plaqueBg: 'linear-gradient(180deg, rgba(24, 20, 38, 0.95), rgba(13, 11, 23, 0.98))',
        edgeColor: '#e0b85c',
        textColor: '#fff5d6',
        windowBg: 'radial-gradient(circle, rgba(255,232,166,0.85) 0 1px, transparent 1.7px) 4px 6px / 24px 24px, radial-gradient(68% 56% at 50% 46%, rgba(255,214,118,0.58) 0%, rgba(186,84,245,0.48) 46%, rgba(42,188,235,0.3) 74%, transparent 92%), linear-gradient(165deg, #0d0b1a 0%, #261647 52%, #090814 100%)',
      },
    ],
  },
};

const corpusResp = await fetch(new URL('./jp-n4-corpus.json?v=20261127jp1', import.meta.url));
const rawTuples = await corpusResp.json();
const totalCount = rawTuples.length;

export const CARD_POOL = rawTuples.map((t, idx) => {
  const [word, kana, romaji, pos, meaning, rIdx, diffScore] = t;
  const rarity = RARITY_KEYS[rIdx] || 'common';
  const tierStyle = TIER_STYLES[rarity];
  const palette = tierStyle.palettes[idx % tierStyle.palettes.length];
  const id = word;
  return {
    id,
    word,
    name: word,
    kana,
    romaji,
    phonetic: kana,
    pos: pos || 'N4語彙',
    meaning,
    freq5y: diffScore,
    rarity,
    examFocus: 'JLPT N4',
    collocation: romaji,
    example: `${word}（${kana}）· ${meaning}`,
    tag: `难度 ${diffScore}`,
    trait: `${pos} ${meaning}`,
    serial: `${String(idx + 1).padStart(3, '0')}/${totalCount}`,
    rarityMark: tierStyle.rarityMark,
    rarityLabel: tierStyle.rarityLabel,
    ...palette,
    character: null,
  };
});

export const CARD_BY_ID = new Map(CARD_POOL.map((c) => [c.id, c]));

/* ==========================================================================
   日语教师自定义单元卡包（完全独立存储，不与英语冲突）
   ========================================================================== */
const UNITS_STORAGE_KEY = 'jlpt-n4-custom-units-v1';

export const UNIT_THEME_PRESETS = [
  { id: 'sakura',   name: '樱绯和风', color: '#a82c64', highlight: '#ff9ec7', shadow: '#380a20', accent: '#ff8fb8' },
  { id: 'indigo',   name: '绀青典雅', color: '#2b337a', highlight: '#93a6ff', shadow: '#0c1033', accent: '#8ca0ff' },
  { id: 'matcha',   name: '抹茶新课', color: '#1b6e4f', highlight: '#7be8be', shadow: '#08291c', accent: '#5be0ae' },
  { id: 'crimson',  name: '朱红冲刺', color: '#b82534', highlight: '#ff9068', shadow: '#3b070e', accent: '#ffbe45' },
  { id: 'obsidian', name: '黑金词王', color: '#1b1f30', highlight: '#ffd875', shadow: '#07080f', accent: '#ffd454' },
];

const DEFAULT_JP_UNITS = [
  {
    id: 'jp-unit-1',
    tag: '第1課',
    name: '第1課 N4 示范',
    subtitle: 'JLPT N4 课堂高频核心词',
    themeId: 'sakura',
    words: [
      { word: '一生懸命', kana: 'いっしょうけんめい', romaji: 'isshoukenmei', pos: 'N4語彙', meaning: '拼命地；尽最大努力', rarity: 'secret', freq5y: 95 },
      { word: '習慣', kana: 'しゅうかん', romaji: 'shuukan', pos: 'N4語彙', meaning: '习惯；风俗', rarity: 'ultra', freq5y: 78 },
      { word: '経験', kana: 'けいけん', romaji: 'keiken', pos: 'N4語彙', meaning: '经验；经历', rarity: 'ultra', freq5y: 74 },
      { word: '準備', kana: 'じゅんび', romaji: 'junbi', pos: 'サ変動詞', meaning: '准备', rarity: 'holo', freq5y: 64 },
      { word: '説明する', kana: 'せつめいする', romaji: 'setsumei suru', pos: 'サ変動詞', meaning: '说明；解释', rarity: 'holo', freq5y: 62 },
      { word: '会場', kana: 'かいじょう', romaji: 'kaijou', pos: 'N4語彙', meaning: '会场；会议场所', rarity: 'rare', freq5y: 52 },
      { word: '生きる', kana: 'いきる', romaji: 'ikiru', pos: '動詞', meaning: '活着；生活', rarity: 'rare', freq5y: 44 },
      { word: 'パソコン', kana: 'パソコン', romaji: 'pasokon', pos: '外来語', meaning: '个人电脑', rarity: 'common', freq5y: 30 },
    ],
  },
];

export function loadCustomUnits() {
  try {
    const raw = JSON.parse(localStorage.getItem(UNITS_STORAGE_KEY) || 'null');
    if (Array.isArray(raw)) return raw;
  } catch {}
  return structuredClone(DEFAULT_JP_UNITS);
}

let customUnits = loadCustomUnits();

export function getCustomUnits() {
  return customUnits;
}

export function saveCustomUnits() {
  syncCustomUnitWords();
  try {
    localStorage.setItem(UNITS_STORAGE_KEY, JSON.stringify(customUnits));
  } catch {}
}

export function normalizeUnitWord(w, unitName = '自定义单元', idx = 0) {
  const word = String(w.word || '').trim();
  const kana = String(w.kana || w.phonetic || word).trim();
  const romaji = String(w.romaji || w.collocation || '').trim();
  const id = word;
  const rarity = TIER_STYLES[w.rarity] ? w.rarity : 'holo';
  const tierStyle = TIER_STYLES[rarity];
  const palette = tierStyle.palettes[idx % tierStyle.palettes.length];
  const freq5y = Number(w.freq5y) || 55;
  const pos = String(w.pos || 'N4語彙').trim();
  const meaning = String(w.meaning || '日语课堂词汇').trim();
  return {
    id,
    word,
    name: word,
    kana,
    romaji,
    phonetic: kana,
    pos,
    meaning,
    freq5y,
    rarity,
    examFocus: unitName,
    collocation: romaji || kana,
    example: `${word}（${kana}）· ${meaning}`,
    tag: `难度 ${freq5y}`,
    trait: `${pos} ${meaning}`,
    serial: `JP-${String(idx + 1).padStart(2, '0')}`,
    rarityMark: tierStyle.rarityMark,
    rarityLabel: tierStyle.rarityLabel,
    ...palette,
    character: null,
  };
}

export function syncCustomUnitWords() {
  for (const unit of customUnits) {
    (unit.words || []).forEach((w, idx) => {
      const id = String(w.word || '').trim();
      if (id && !CARD_BY_ID.has(id)) {
        const card = normalizeUnitWord(w, unit.name, idx);
        CARD_BY_ID.set(id, card);
        CARD_POOL.push(card);
      }
    });
  }
}

syncCustomUnitWords();

export function upsertCustomUnit(unitData) {
  const clean = {
    id: unitData.id || `jp-unit-${Date.now().toString(36)}`,
    tag: String(unitData.tag || '課').trim().slice(0, 12),
    name: String(unitData.name || '未命名单元').trim().slice(0, 24),
    subtitle: String(unitData.subtitle || '日语课堂自定义单元包').trim().slice(0, 32),
    themeId: UNIT_THEME_PRESETS.some((p) => p.id === unitData.themeId) ? unitData.themeId : 'sakura',
    skipSpelling: Boolean(unitData.skipSpelling),
    words: Array.isArray(unitData.words) ? unitData.words : [],
  };
  const idx = customUnits.findIndex((u) => u.id === clean.id);
  if (idx >= 0) customUnits[idx] = clean;
  else customUnits.push(clean);
  saveCustomUnits();
  return clean;
}

export function encodeUnitShare(unit) {
  const compact = {
    n: unit.name,
    t: unit.tag,
    s: unit.subtitle,
    c: unit.themeId,
    k: unit.skipSpelling ? 1 : 0,
    w: (unit.words || []).map((x) => [x.word, x.kana || '', x.romaji || '', x.pos || '', x.meaning || '', x.rarity || 'holo']),
  };
  const bytes = new TextEncoder().encode(JSON.stringify(compact));
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeUnitShare(encoded) {
  try {
    const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : '';
    const bin = atob(b64 + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const obj = JSON.parse(new TextDecoder().decode(bytes));
    if (!obj || !Array.isArray(obj.w)) return null;
    return {
      name: obj.n || '分享日语单元',
      tag: obj.t || 'SHARED',
      subtitle: obj.s || '好友分享的日语 N4 单元包',
      themeId: obj.c || 'sakura',
      skipSpelling: Boolean(obj.k),
      words: obj.w.map((arr) => ({
        word: arr[0] || '',
        kana: arr[1] || arr[0] || '',
        romaji: arr[2] || '',
        pos: arr[3] || 'N4語彙',
        meaning: arr[4] || '',
        rarity: arr[5] || 'holo',
      })),
    };
  } catch {
    return null;
  }
}

export function deleteCustomUnit(unitId) {
  customUnits = customUnits.filter((u) => u.id !== unitId);
  saveCustomUnits();
}

export function matchUnitWords(rawText) {
  const tokens = String(rawText || '')
    .split(/[\n,，;；、\t]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const results = [];
  const seen = new Set();

  for (const line of tokens) {
    const parts = line.split(/\s+/);
    const key = parts[0].trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);

    const extraMeaning = parts.slice(1).join(' ').trim();
    const lower = key.toLowerCase();
    const found =
      CARD_BY_ID.get(key) ||
      CARD_POOL.find((c) => c.kana === key || c.romaji.toLowerCase() === lower);

    if (found) {
      results.push({
        word: found.word,
        kana: found.kana,
        romaji: found.romaji,
        pos: found.pos,
        meaning: extraMeaning || found.meaning,
        rarity: found.rarity,
        freq5y: found.freq5y,
      });
    } else {
      results.push({
        word: key,
        kana: key,
        romaji: '',
        pos: 'N4語彙',
        meaning: extraMeaning || '（请补充中文释义）',
        rarity: 'holo',
        freq5y: 55,
      });
    }
  }
  return results;
}

export function getAllPackTiers() {
  const unitTiers = customUnits.map((u, idx) => {
    const preset = UNIT_THEME_PRESETS.find((p) => p.id === u.themeId) || UNIT_THEME_PRESETS[idx % UNIT_THEME_PRESETS.length];
    return {
      id: u.id,
      kind: 'unit',
      tierRoman: u.tag || `第${idx + 1}課`,
      label: u.name,
      freqRange: `${(u.words || []).length} 词`,
      subtitle: u.subtitle || '日语课堂自定义单元包',
      code: `JP-U${String(idx + 1).padStart(2, '0')}`,
      color: preset.color,
      highlight: preset.highlight,
      shadow: preset.shadow,
      accent: preset.accent,
      isGodStyle: u.themeId === 'obsidian',
      skipSpelling: Boolean(u.skipSpelling),
      words: u.words || [],
    };
  });
  return [...PACK_TIERS, ...unitTiers];
}

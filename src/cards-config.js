/**
 * 大学英语四级（CET-4）全词库（4,544 词）近5年（2021–2025）真题词频分层配置
 *
 * 稀有度 ↔ 近5年真题考察频次映射：
 * - common (常考基石): 2–9 次
 * - rare   (高频核心): 10–17 次
 * - holo   (必考全息): 18–26 次
 * - ultra  (压轴金卡): 27–37 次
 * - secret (殿堂词王): 38–46+ 次
 */

export const PACK_BRAND = {
  logo: 'CET-4',
  seriesCode: '2021–2025 · 5Y FREQ',
  tearHint: '◀ TEAR SEAL ⟶',
  footerLeft: 'CET-4 FULL CORPUS // 4,544 WORDS',
  footerRight: '5 VOCAB CARDS',
  microSpec: 'COMPLETE CET-4 SYLLABUS · 5Y EXAM FREQUENCY',
  backHeadline: '4,544 Full CET-4 Words\nGraded by 5-Year Exam Frequency',
  backSpec: 'AUTHENTIC FOIL STUDY PACK · 2021–2025',
};

export const PACK_TIERS = [
  {
    id: 'foundation',
    tierRoman: 'TIER I',
    label: '基础夯实包',
    freqRange: '2–17 次',
    subtitle: '常考基石 + 高频核心',
    code: 'LV1-BASE',
    color: '#1b499e',
    highlight: '#79b0ff',
    shadow: '#08183d',
    accent: '#63b3ff',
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
    id: 'core',
    tierRoman: 'TIER II',
    label: '真题核心包',
    freqRange: '10–26 次',
    subtitle: '高频核心 + 必考全息',
    code: 'LV2-CORE',
    color: '#5a28c9',
    highlight: '#bc96ff',
    shadow: '#1a0842',
    accent: '#b48bff',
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
    id: 'sprint',
    tierRoman: 'TIER III',
    label: '压轴冲刺包',
    freqRange: '18–37 次',
    subtitle: '必考全息 + 压轴金卡',
    code: 'LV3-APEX',
    color: '#b82534',
    highlight: '#ff9068',
    shadow: '#3b070e',
    accent: '#ffbe45',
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
    id: 'mythic',
    tierRoman: 'TIER IV',
    label: '词王典藏包',
    freqRange: '27–46+ 次',
    subtitle: '全闪压轴金卡 + 殿堂词王',
    code: 'LV4-KING',
    color: '#1b1f30',
    highlight: '#ffd875',
    shadow: '#07080f',
    accent: '#ffd454',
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

export const PACK_THEMES = PACK_TIERS.map((t) => ({
  name: t.label,
  code: t.code,
  color: t.color,
  highlight: t.highlight,
  shadow: t.shadow,
}));

export const RARITY_KEYS = ['common', 'rare', 'holo', 'ultra', 'secret'];

export const RARITY_META = {
  common: { rank: 1, aura: 'rgba(148, 190, 255, 0.25)', shockColor: '#cfe2ff', autoFlip: true, cn: '常考基石' },
  rare:   { rank: 2, aura: '#7c6bff', shockColor: '#9b8cff', autoFlip: false, cn: '高频核心' },
  holo:   { rank: 3, aura: '#3ad8ff', shockColor: '#5ce6ff', autoFlip: false, cn: '必考全息' },
  ultra:  { rank: 4, aura: '#ffbe2e', shockColor: '#ffd454', autoFlip: false, cn: '压轴金卡' },
  secret: { rank: 5, aura: '#ff5cd6', shockColor: '#ff7ae6', autoFlip: false, cn: '殿堂词王' },
};

const TIER_STYLES = {
  common: {
    rarityMark: '◆',
    rarityLabel: '常考基石 · BASE',
    palettes: [
      {
        frameBg: 'linear-gradient(155deg, #dbe6f2 0%, #aebfd4 48%, #7388a1 100%)',
        plaqueBg: 'linear-gradient(180deg, rgba(246, 250, 255, 0.95), rgba(226, 236, 247, 0.97))',
        edgeColor: '#62768f',
        textColor: '#132030',
        windowBg: 'radial-gradient(85% 65% at 50% 24%, rgba(255,255,255,0.75) 0%, rgba(128,186,255,0.35) 52%, transparent 80%), linear-gradient(170deg, #3b76b8 0%, #1d4475 58%, #0e223d 100%)',
      },
      {
        frameBg: 'linear-gradient(155deg, #d8eae2 0%, #a5c4b6 48%, #6a8d7e 100%)',
        plaqueBg: 'linear-gradient(180deg, rgba(245, 251, 248, 0.95), rgba(224, 239, 231, 0.97))',
        edgeColor: '#577a6b',
        textColor: '#12241d',
        windowBg: 'radial-gradient(80% 60% at 50% 24%, rgba(190,255,224,0.6) 0%, rgba(72,188,142,0.32) 52%, transparent 80%), linear-gradient(170deg, #278062 0%, #124a39 58%, #07241c 100%)',
      },
    ],
  },
  rare: {
    rarityMark: '◆◆',
    rarityLabel: '高频核心 · CORE',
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
    rarityLabel: '必考全息 · HOLO',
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
    rarityLabel: '压轴金卡 · ULTRA',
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
    rarityLabel: '殿堂词王 · SECRET',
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

const corpusResp = await fetch(new URL('./cet4-corpus.json', import.meta.url));
const rawTuples = await corpusResp.json();
const totalCount = rawTuples.length;

export const CARD_POOL = rawTuples.map((t, idx) => {
  const [word, pos, meaning, freq5y, rIdx, examFocus, collocation, phonetic, example] = t;
  const rarity = RARITY_KEYS[rIdx] || 'common';
  const tierStyle = TIER_STYLES[rarity];
  const palette = tierStyle.palettes[idx % tierStyle.palettes.length];
  const id = word.toLowerCase();
  return {
    id,
    word,
    name: word,
    pos,
    meaning,
    freq5y,
    rarity,
    examFocus: examFocus || 'CET-4 真题词汇',
    collocation: collocation || `CET-4 · ${pos} ${word}`,
    phonetic: phonetic || `CET-4 #${idx + 1}`,
    example: example || `真题考频：近5年约 ${freq5y} 次 · 释义：${pos} ${meaning}`,
    tag: `${freq5y}次`,
    trait: `${pos} ${meaning}`,
    serial: `${String(idx + 1).padStart(4, '0')}/${totalCount}`,
    rarityMark: tierStyle.rarityMark,
    rarityLabel: tierStyle.rarityLabel,
    ...palette,
    character: null,
  };
});

export const CARD_BY_ID = new Map(CARD_POOL.map((c) => [c.id, c]));

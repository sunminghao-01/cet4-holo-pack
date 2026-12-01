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
    id: 'cet4-all',
    tierRoman: 'CET-4',
    label: '四级全词库',
    freqRange: '4,544 词',
    subtitle: '近5年全频次 · 5阶全息卡池',
    code: 'CET4-ALL',
    color: '#1b499e',
    highlight: '#79b0ff',
    shadow: '#08183d',
    accent: '#63b3ff',
    isGodStyle: false,
    weights: [
      [['common', 50], ['rare', 40], ['holo', 10]],
      [['common', 38], ['rare', 46], ['holo', 14], ['ultra', 2]],
      [['rare', 52], ['holo', 36], ['ultra', 10], ['secret', 2]],
      [['rare', 34], ['holo', 46], ['ultra', 16], ['secret', 4]],
      [['holo', 44], ['ultra', 40], ['secret', 15.5], ['mythic', 0.5]],
    ],
    pityHit: [['ultra', 67], ['secret', 31.5], ['mythic', 1.5]],
  },
];

export const PACK_THEMES = PACK_TIERS.map((t) => ({
  name: t.label,
  code: t.code,
  color: t.color,
  highlight: t.highlight,
  shadow: t.shadow,
}));

export const RARITY_KEYS = ['common', 'rare', 'holo', 'ultra', 'secret', 'mythic'];

export const RARITY_META = {
  common: { rank: 1, aura: 'rgba(148, 190, 255, 0.25)', shockColor: '#cfe2ff', autoFlip: true, cn: '常考基石' },
  rare:   { rank: 2, aura: '#7c6bff', shockColor: '#9b8cff', autoFlip: false, cn: '高频核心' },
  holo:   { rank: 3, aura: '#3ad8ff', shockColor: '#5ce6ff', autoFlip: false, cn: '必考全息' },
  ultra:  { rank: 4, aura: '#ffbe2e', shockColor: '#ffd454', autoFlip: false, cn: '压轴金卡' },
  secret: { rank: 5, aura: '#ff5cd6', shockColor: '#ff7ae6', autoFlip: false, cn: '殿堂词王' },
  mythic: { rank: 6, aura: '#ff4d6d', shockColor: '#ffd76a', autoFlip: false, cn: '至臻隐藏' },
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

const corpusResp = await fetch(new URL('./cet4-corpus.json?v=20261201a', import.meta.url));
const rawTuples = await corpusResp.json();
const totalCount = rawTuples.length;

const MYTHIC_CHASE_CARDS = [
  {
    id: 'ink-koi-nosb',
    word: 'Ink Koi · 墨韵锦鲤',
    name: '墨韵锦鲤 No.sb',
    pos: 'MYTHIC',
    meaning: '水墨奇缘 · 锦鲤护体 · 锦鲤跃龙门（四级必过至臻隐藏卡）',
    freq5y: 99,
    rarity: 'mythic',
    examFocus: '水墨全息典藏 · 0.5% 超稀有',
    collocation: '泼墨成渊 · 好运连连',
    phonetic: 'No.sb · HOLOGRAPHIC',
    example: '以参考人物为原型创作的东方水墨风锦鲤全息闪卡，编号 No.sb，四级全词库抽取难度最高的唯一至臻隐藏神卡！',
    tag: '0.5% 至臻',
    trait: '水墨奇缘 · 锦鲤跃龙门',
    serial: 'No.sb',
    rarityMark: '♛♛♛',
    rarityLabel: '至臻隐藏 · MYTHIC',
    frameBg: 'linear-gradient(135deg, #2b1d12 0%, #c99846 28%, #141218 52%, #a83232 76%, #241911 100%)',
    plaqueBg: 'linear-gradient(180deg, rgba(20, 16, 14, 0.95), rgba(10, 8, 8, 0.98))',
    edgeColor: '#e5ba62',
    textColor: '#fff4d2',
    windowBg: 'radial-gradient(circle at 50% 45%, rgba(255, 214, 128, 0.35), rgba(14, 16, 20, 0.95))',
    fullArtImage: 'assets/cards/ink-koi-nosb.jpg',
    character: null,
  },
];

export const CARD_POOL = [
  ...MYTHIC_CHASE_CARDS,
  ...rawTuples.map((t, idx) => {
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
  }),
];

export const CARD_BY_ID = new Map(CARD_POOL.map((c) => [c.id, c]));


/* ==========================================================================
   教师自定义单元卡包（Unit Booster Packs）数据与持久化管理
   ========================================================================== */

const UNITS_STORAGE_KEY = 'cet4-custom-units-v1';

export const UNIT_THEME_PRESETS = [
  { id: 'emerald',  name: '翡翠新课', color: '#0d7556', highlight: '#6ef0c2', shadow: '#04261c', accent: '#4ce6b0' },
  { id: 'cobalt',   name: '钴蓝教研', color: '#1b499e', highlight: '#79b0ff', shadow: '#08183d', accent: '#63b3ff' },
  { id: 'violet',   name: '曜紫精讲', color: '#5a28c9', highlight: '#bc96ff', shadow: '#1a0842', accent: '#b48bff' },
  { id: 'crimson',  name: '绯金冲刺', color: '#b82534', highlight: '#ff9068', shadow: '#3b070e', accent: '#ffbe45' },
  { id: 'obsidian', name: '黑金典藏', color: '#1b1f30', highlight: '#ffd875', shadow: '#07080f', accent: '#ffd454' },
  { id: 'rose',     name: '玫瑰专题', color: '#b52a6b', highlight: '#ff96c8', shadow: '#38091f', accent: '#ff85c0' },
];

const DEFAULT_DEMO_UNITS = [
  {
    id: 'unit-5',
    tag: 'UNIT 5',
    name: 'Unit 5',
    subtitle: '课堂精讲 · 春节与年兽传说（按难度分级）',
    themeId: 'cobalt',
    skipSpelling: true,
    words: [
      // ---- SECRET · 殿堂词王（高阶低频/拼写与词义双难，2 词） ----
      { word: 'synonymous', pos: 'adj.', meaning: '同义的；近义的', phonetic: '/sɪˈnɑːnɪməs/', collocation: 'be synonymous with', example: 'Red lanterns are synonymous with Chinese New Year.', rarity: 'secret', freq5y: 25 },
      { word: 'couplet', pos: 'n.', meaning: '对联', phonetic: '/ˈkʌplət/', collocation: 'Spring Festival couplets', example: 'Families paste red couplets on both sides of the door.', rarity: 'secret', freq5y: 22 },

      // ---- ULTRA · 压轴金卡（熟词生义/一词多义核心难点，4 词） ----
      { word: 'observe', pos: 'vt.', meaning: '遵守，奉行（习俗）；庆祝', phonetic: '/əbˈzɜːrv/', collocation: 'observe a custom / festival', example: 'People around the world observe the Lunar New Year.', rarity: 'ultra', freq5y: 30 },
      { word: 'charge', pos: 'n./v.', meaning: '猛攻，猛冲；费用，收费；指控，控告', phonetic: '/tʃɑːrdʒ/', collocation: 'charge forward / in charge of', example: 'The fierce beast charged toward the village at night.', rarity: 'ultra', freq5y: 29 },
      { word: 'ward', pos: 'v./n.', meaning: '防止，抵挡（疾病、危险、攻击等）；病房', phonetic: '/wɔːrd/', collocation: 'ward off evil spirits', example: 'Loud firecrackers were used to ward off bad luck.', rarity: 'ultra', freq5y: 26 },
      { word: 'wit', pos: 'n.', meaning: '理解力；颖悟力；机智', phonetic: '/wɪt/', collocation: 'quick wit / keep one\'s wits', example: 'The villagers outsmarted the monster with their wit.', rarity: 'ultra', freq5y: 24 },

      // ---- HOLO · 必考全息（多义/派生/文化特色词，6 词） ----
      { word: 'relative', pos: 'n./adj.', meaning: '亲戚，亲属；相对的，比较的；(relative to)与……有关的', phonetic: '/ˈrelətɪv/', collocation: 'visit relatives / relative to', example: 'People travel home to reunite with family and relatives.', rarity: 'holo', freq5y: 22 },
      { word: 'original', pos: 'adj./n.', meaning: '起初的，原来的；原作的；原作，原稿', phonetic: '/əˈrɪdʒənl/', collocation: 'the original legend', example: 'The original story of Nian has been told for centuries.', rarity: 'holo', freq5y: 21 },
      { word: 'explosion', pos: 'n.', meaning: '爆炸（声）', phonetic: '/ɪkˈsploʊʒn/', collocation: 'a loud explosion', example: 'The sudden explosion of firecrackers filled the night sky.', rarity: 'holo', freq5y: 19 },
      { word: 'lunar', pos: 'adj.', meaning: '月亮的；月球的；农历的', phonetic: '/ˈluːnər/', collocation: 'the lunar calendar / Lunar New Year', example: 'Spring Festival falls on the first day of the lunar year.', rarity: 'holo', freq5y: 18 },
      { word: 'firecracker', pos: 'n.', meaning: '爆竹；鞭炮', phonetic: '/ˈfaɪərkrækər/', collocation: 'set off firecrackers', example: 'Children love watching adults set off firecrackers.', rarity: 'holo', freq5y: 18 },
      { word: 'horned', pos: 'adj.', meaning: '有角的；有角状物的', phonetic: '/hɔːrnd/', collocation: 'a horned monster', example: 'Legend describes Nian as a fierce horned beast.', rarity: 'holo', freq5y: 16 },

      // ---- RARE · 高频核心（常用核心实词，7 词） ----
      { word: 'survive', pos: 'v.', meaning: '幸存，幸免于难；仍然存在，保存下来', phonetic: '/sərˈvaɪv/', collocation: 'survive the winter', example: 'Ancient traditions still survive in modern celebrations.', rarity: 'rare', freq5y: 16 },
      { word: 'custom', pos: 'n.', meaning: '风俗，习俗；日常习惯', phonetic: '/ˈkʌstəm/', collocation: 'traditional custom', example: 'Giving red envelopes is a cherished festival custom.', rarity: 'rare', freq5y: 15 },
      { word: 'weapon', pos: 'n.', meaning: '武器，兵器；手段，工具', phonetic: '/ˈwepən/', collocation: 'a powerful weapon', example: 'Light and noise became their best weapon against fear.', rarity: 'rare', freq5y: 14 },
      { word: 'frighten', pos: 'vt.', meaning: '使害怕；使惊吓', phonetic: '/ˈfraɪtn/', collocation: 'frighten away', example: 'Bright red paper helped frighten the monster away.', rarity: 'rare', freq5y: 13 },
      { word: 'cattle', pos: 'n.', meaning: '牛', phonetic: '/ˈkætl/', collocation: 'herd of cattle', example: 'The villagers hid their cattle safely inside the barn.', rarity: 'rare', freq5y: 12 },
      { word: 'beggar', pos: 'n.', meaning: '乞丐', phonetic: '/ˈbeɡər/', collocation: 'an old beggar', example: 'A mysterious old beggar revealed the secret to the village.', rarity: 'rare', freq5y: 11 },
      { word: 'robe', pos: 'n.', meaning: '长袍', phonetic: '/roʊb/', collocation: 'a red silk robe', example: 'The old man wore a bright red robe that night.', rarity: 'rare', freq5y: 10 },

      // ---- COMMON · 常考基石（基础日常高频词，8 词） ----
      { word: 'allow', pos: 'vt.', meaning: '允许，准许；留出，给予', phonetic: '/əˈlaʊ/', collocation: 'allow sb. to do sth.', example: 'The holiday allows families to spend quality time together.', rarity: 'common', freq5y: 9 },
      { word: 'celebrate', pos: 'v.', meaning: '庆祝', phonetic: '/ˈselɪbreɪt/', collocation: 'celebrate the New Year', example: 'Everyone gathered to celebrate the arrival of spring.', rarity: 'common', freq5y: 9 },
      { word: 'monster', pos: 'n./adj.', meaning: '怪物，恶人，恶魔；巨大的，庞大的', phonetic: '/ˈmɑːnstər/', collocation: 'a legendary monster', example: 'The monster Nian feared bright light and loud noises.', rarity: 'common', freq5y: 8 },
      { word: 'evil', pos: 'adj./n.', meaning: '恶魔的，罪恶的；邪恶，恶行', phonetic: '/ˈiːvl/', collocation: 'evil spirits', example: 'Red decorations symbolize driving away evil forces.', rarity: 'common', freq5y: 8 },
      { word: 'eve', pos: 'n.', meaning: '前夕；前一天', phonetic: '/iːv/', collocation: 'New Year\'s Eve', example: 'Families share a reunion dinner on New Year\'s Eve.', rarity: 'common', freq5y: 7 },
      { word: 'bottom', pos: 'n.', meaning: '底部，最下部；水底', phonetic: '/ˈbɑːtəm/', collocation: 'at the bottom of the sea', example: 'Legend says the beast lived at the bottom of the sea.', rarity: 'common', freq5y: 7 },
      { word: 'shore', pos: 'n.', meaning: '岸；滨', phonetic: '/ʃɔːr/', collocation: 'come up to the shore', example: 'Every winter, the beast climbed up onto the shore.', rarity: 'common', freq5y: 6 },
      { word: 'cloth', pos: 'n.', meaning: '布料；(作某一用途的)一块布', phonetic: '/klɔːθ/', collocation: 'a piece of red cloth', example: 'They hung red cloth across the doorway for protection.', rarity: 'common', freq5y: 6 },
    ],
  },
];

const UNIT5_SYNC_KEY = 'cet4-unit5-graded-v2';

export function loadCustomUnits() {
  try {
    const raw = JSON.parse(localStorage.getItem(UNITS_STORAGE_KEY) || 'null');
    if (Array.isArray(raw)) {
      if (!localStorage.getItem(UNIT5_SYNC_KEY)) {
        const gradedU5 = structuredClone(DEFAULT_DEMO_UNITS[0]);
        const idx = raw.findIndex((u) => /unit\s*5/i.test(u.name || '') || /unit\s*5/i.test(u.tag || ''));
        if (idx >= 0) raw[idx] = { ...gradedU5, id: raw[idx].id, skipSpelling: true };
        else raw.push(gradedU5);
        localStorage.setItem(UNITS_STORAGE_KEY, JSON.stringify(raw));
        localStorage.setItem(UNIT5_SYNC_KEY, '1');
      }
      return raw;
    }
  } catch {}
  return structuredClone(DEFAULT_DEMO_UNITS);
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
  const id = word.toLowerCase();
  const rarity = TIER_STYLES[w.rarity] ? w.rarity : 'holo';
  const tierStyle = TIER_STYLES[rarity];
  const palette = tierStyle.palettes[idx % tierStyle.palettes.length];
  const freq5y = Number(w.freq5y) || 15;
  const pos = String(w.pos || 'n.').trim();
  const meaning = String(w.meaning || '课堂自定义词汇').trim();
  return {
    id,
    word,
    name: word,
    pos,
    meaning,
    freq5y,
    rarity,
    examFocus: unitName,
    collocation: String(w.collocation || `${word} · 单元重点`).trim(),
    phonetic: String(w.phonetic || '').trim() || unitName,
    example: String(w.example || `${unitName} 课堂词汇：${word} (${meaning})`).trim(),
    tag: `${freq5y}次`,
    trait: `${pos} ${meaning}`,
    serial: `UNIT-${String(idx + 1).padStart(2, '0')}`,
    rarityMark: tierStyle.rarityMark,
    rarityLabel: tierStyle.rarityLabel,
    ...palette,
    character: null,
  };
}

export function syncCustomUnitWords() {
  for (const unit of customUnits) {
    (unit.words || []).forEach((w, idx) => {
      const id = String(w.word || '').trim().toLowerCase();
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
    id: unitData.id || `unit-${Date.now().toString(36)}`,
    tag: String(unitData.tag || 'UNIT').trim().slice(0, 12),
    name: String(unitData.name || '未命名单元').trim().slice(0, 24),
    subtitle: String(unitData.subtitle || '课堂自定义单元包').trim().slice(0, 32),
    themeId: UNIT_THEME_PRESETS.some((p) => p.id === unitData.themeId) ? unitData.themeId : 'emerald',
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
    w: (unit.words || []).map((x) => [x.word, x.pos || '', x.meaning || '', x.rarity || 'holo', x.phonetic || '', x.collocation || '', x.example || '']),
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
      name: obj.n || '分享单元',
      tag: obj.t || 'SHARED',
      subtitle: obj.s || '好友分享的单元词包',
      themeId: obj.c || 'emerald',
      skipSpelling: Boolean(obj.k),
      words: obj.w.map((arr) => ({
        word: arr[0] || '',
        pos: arr[1] || 'n.',
        meaning: arr[2] || '',
        rarity: arr[3] || 'holo',
        phonetic: arr[4] || '',
        collocation: arr[5] || '',
        example: arr[6] || '',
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
    .split(/[\n,，;；\t]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const results = [];
  const seen = new Set();

  for (const line of tokens) {
    const parts = line.split(/\s+/);
    const word = parts[0].replace(/[^a-zA-Z\-']/g, '');
    if (!word) continue;
    const key = word.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    const extraMeaning = parts.slice(1).join(' ').trim();
    const found = CARD_BY_ID.get(key);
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

export function getAllPackTiers() {
  const unitTiers = customUnits.map((u, idx) => {
    const preset = UNIT_THEME_PRESETS.find((p) => p.id === u.themeId) || UNIT_THEME_PRESETS[idx % UNIT_THEME_PRESETS.length];
    return {
      id: u.id,
      kind: 'unit',
      tierRoman: u.tag || `UNIT ${idx + 1}`,
      label: u.name,
      freqRange: `${(u.words || []).length} 词`,
      subtitle: u.subtitle || '教师自定义单元包',
      code: `U${String(idx + 1).padStart(2, '0')}-UNIT`,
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

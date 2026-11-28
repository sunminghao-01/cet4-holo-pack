#!/usr/bin/env node
/**
 * 将 JLPT N4 词库清洗为紧凑元组格式 jp/src/jp-n4-corpus.json：
 * [0] word      日文汉字/表记（如 会場 / 生きる / パソコン）
 * [1] kana      假名读音（如 かいじょう / いきる / パソコン）
 * [2] romaji    罗马音（如 kaijou / ikiru）
 * [3] pos       词类标签（動詞 / 形容詞 / 外来語 / 語彙）
 * [4] meaning   中文释义
 * [5] rarityIdx 难度分级（0=common, 1=rare, 2=holo, 3=ultra, 4=secret）
 * [6] difficultyScore 难度分（1–100，用于展示与排序）
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RAW_PATH = path.join(ROOT, 'scripts', 'raw-jp-n4.json');
const OUT_PATH = path.join(ROOT, 'jp', 'src', 'jp-n4-corpus.json');

const isKanji = (ch) => /[\u4e00-\u9faf\u3400-\u4dbf]/.test(ch);
const isKatakanaOnly = (s) => /^[\u30a0-\u30ffー・]+$/.test(s);

function parseNotation(notation) {
  const cleanNote = String(notation || '').replace(/・/g, '').trim();
  // 1) Surface word: remove all (...) furigana
  const word = cleanNote.replace(/\([^)]*\)/g, '').replace(/（[^）]*）/g, '').trim();

  // 2) Kana reading: replace Kanji+(kana) with kana
  let kana = cleanNote
    .replace(/[\u4e00-\u9faf\u3400-\u4dbf々]+\(([^)]+)\)/g, '$1')
    .replace(/[\u4e00-\u9faf\u3400-\u4dbf々]+（([^）]+)）/g, '$1')
    .replace(/[()（）]/g, '')
    .trim();

  // Fallback if notation had no furigana parens
  if (!kana) kana = word;
  return { word, kana };
}

function inferPos(word, kana, meaning) {
  if (isKatakanaOnly(word)) return '外来語';
  if (/する$/.test(word) || /する$/.test(kana)) return 'サ変動詞';
  if (/[うくぐすつぬぶむる]$/.test(kana) && /(做|去|来|看|听|说|写|读|买|卖|吃|喝|走|跑|开|关|给|拿|变|成|使|让|感到|觉得|活|死|赢|输|哭|笑|忘|记|问|答|帮|等|找|送|借|还|住|工作|学习|结束|开始)/.test(meaning)) {
    return '動詞';
  }
  if (/い$/.test(word) && /(的|很|非常|高|低|长|短|大|小|新|旧|好|坏|快|慢|早|晚|多|少|近|远|重|轻|冷|热|难|易|甜|苦|辣|酸|痛|美|丑|可怕|有趣|无聊|危险|安全|方便|便宜|贵)/.test(meaning)) {
    return 'い形容詞';
  }
  return 'N4語彙';
}

const raw = JSON.parse(fs.readFileSync(RAW_PATH, 'utf8'));
const seen = new Set();
const entries = [];

for (const item of raw) {
  const { word, kana } = parseNotation(item.notation || '');
  if (!word) continue;
  if (seen.has(word)) continue;
  seen.add(word);

  const romaji = String(item.name || '').replace(/\//g, ' ').trim();
  const meaning = (Array.isArray(item.trans) ? item.trans.join('；') : String(item.trans || '')).trim() || 'JLPT N4 核心词';
  const pos = inferPos(word, kana, meaning);

  const kanjiCount = [...word].filter(isKanji).length;
  const kanaLen = kana.length;

  // 按 N4 教学难度综合评分（汉字数量、读音长度、抽象度/复合词）
  let score = 20;
  if (isKatakanaOnly(word)) score += 6 + Math.min(18, word.length * 2);
  else score += kanjiCount * 18 + Math.min(26, kanaLen * 4);
  if (/する$/.test(word)) score += 10;
  if (meaning.length >= 8) score += 8;
  score = Math.min(99, Math.max(12, score));

  let rIdx = 0;
  if (score >= 76) rIdx = 4;      // secret 殿堂难点
  else if (score >= 62) rIdx = 3; // ultra  高难核心
  else if (score >= 48) rIdx = 2; // holo   进阶全息
  else if (score >= 34) rIdx = 1; // rare   常用核心
  else rIdx = 0;                  // common 基础基石

  entries.push([word, kana, romaji, pos, meaning, rIdx, score]);
}

entries.sort((a, b) => b[6] - a[6] || a[2].localeCompare(b[2]));

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(OUT_PATH, JSON.stringify(entries), 'utf8');

const counts = [0, 0, 0, 0, 0];
for (const e of entries) counts[e[5]]++;
const kb = (fs.statSync(OUT_PATH).size / 1024).toFixed(1);
console.log(`Generated ${entries.length} JLPT N4 words -> ${OUT_PATH} (${kb} KB)`);
console.log(`Tiers: common=${counts[0]}, rare=${counts[1]}, holo=${counts[2]}, ultra=${counts[3]}, secret=${counts[4]}`);

// Video figure / animation policy check for future papers.
//
// New videos should carry a figure (solid3d / plane2d / graph) and at least
// one animated fig/cam action.  A lesson may explicitly opt out for a pure
// algebra / non-geometric explanation with:
//     "meta": { ..., "figurePolicy": "board-only", "figureReason": "..." }
//
// Legacy board-only videos that were already published before this policy are
// listed below so this check can be introduced without rewriting them.
//
// Usage (from the project root):
//   node src/check-video-figures.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SRC_DIR, '..');
const BANK_PATH = path.join(SRC_DIR, 'data', 'bank.json');

const LEGACY_BOARD_ONLY = new Set([
  '2026-n1-math/q17',
  '2026-n1-math/q18',
  '2026-n1-math/q19',
  '2025-n1-math/q15',
  '2025-n1-math/q16',
  '2025-n1-math/q18',
  '2025-n1-math/q19',
]);

const FIGURE_TYPES = new Set(['solid3d', 'plane2d', 'graph']);
const bank = JSON.parse(fs.readFileSync(BANK_PATH, 'utf8'));
const rows = [];
const failures = [];

function checkLesson(paper, question) {
  const key = `${paper.id}/${question.id}`;
  const videoRoot = (paper.videoRoot || 'videos').replace(/[\\/]+$/, '');
  const file = path.join(ROOT, videoRoot, question.id, 'lesson.json');
  if (!fs.existsSync(file)) return;

  let lesson;
  try {
    lesson = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    failures.push(`${key}: lesson.json 不是合法 JSON（${error.message}）`);
    return;
  }

  const meta = lesson.meta || {};
  const figure = lesson.figure || null;
  const policy = meta.figurePolicy || '';
  const reason = String(meta.figureReason || '').trim();
  const figureType = figure && figure.type ? String(figure.type) : '';
  const scenes = Array.isArray(lesson.scenes) ? lesson.scenes : [];
  let figActions = 0;
  let camActions = 0;
  for (const scene of scenes) {
    for (const beat of scene.beats || []) {
      for (const action of beat.do || []) {
        if (action && typeof action === 'object') {
          if (Object.prototype.hasOwnProperty.call(action, 'fig')) figActions += 1;
          if (action && action.cam) camActions += 1;
        }
      }
    }
  }
  const animated = figActions + camActions > 0;

  let status;
  let message = '';
  if (figure) {
    if (!FIGURE_TYPES.has(figureType)) {
      status = 'FAIL';
      message = `未知 figure.type=${figureType || '(空)'}（应为 solid3d / plane2d / graph）`;
      failures.push(`${key}: ${message}`);
    } else if (!animated) {
      status = 'FAIL';
      message = '有 figure 但没有任何 fig/cam 动画动作';
      failures.push(`${key}: ${message}`);
    } else {
      status = 'OK';
      message = `${figureType}；fig=${figActions}，cam=${camActions}`;
    }
  } else if (LEGACY_BOARD_ONLY.has(key)) {
    status = 'LEGACY';
    message = '历史存量纯板书视频（允许）';
  } else if (policy === 'board-only' && reason) {
    status = 'WAIVED';
    message = `已登记豁免：${reason}`;
  } else {
    status = 'FAIL';
    message = '缺少 figure；请加图示动画，或设置 meta.figurePolicy="board-only" 并填写 meta.figureReason';
    failures.push(`${key}: ${message}`);
  }

  rows.push({ key, status, figureType, message, style: meta.style || '', tts: meta.tts || '' });
}

const seenRoots = new Set();
for (const paper of bank.papers || []) {
  const root = paper.videoRoot || 'videos';
  if (seenRoots.has(root)) {
    failures.push(`${paper.id}: paper.videoRoot 重复：${root}`);
  }
  seenRoots.add(root);
  for (const question of paper.questions || []) {
    checkLesson(paper, question);
  }
}

for (const row of rows) {
  console.log(`${row.status.padEnd(6)} ${row.key.padEnd(18)} ${row.figureType || '-'.padEnd(8)}  ${row.message}`);
}
const ok = rows.filter((row) => row.status === 'OK').length;
const legacy = rows.filter((row) => row.status === 'LEGACY').length;
const waived = rows.filter((row) => row.status === 'WAIVED').length;
console.log(`\nfigures=${ok}  legacy=${legacy}  waived=${waived}  checked=${rows.length}`);
if (failures.length) {
  console.log('\nFAILURES:');
  for (const failure of failures) console.log(' - ' + failure);
  process.exitCode = 1;
} else {
  console.log('PASS: 所有非存量视频均带图示动画，或已明确登记 board-only 原因。');
}

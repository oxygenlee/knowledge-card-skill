/**
 * 图库整理检查：按「科目/章节」两层目录，检查散图数量、命名规范与 README 索引。
 * 用法：node 检查整理.mjs <图库根目录>
 * 退出码 1 表示有需要处理的项目。
 *
 * 两个阈值改这里就行：
 *   FLAT_MAX —— 章节目录「直接」放了多少张散图，超过就该拆子目录
 *   SUB_MAX  —— 单个子目录里多少张，超过就值得再拆一层
 */
import { readdirSync, statSync, existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = process.argv[2] || process.env.CARD_LIBRARY_ROOT;
if (!ROOT) {
  console.error('用法：node 检查整理.mjs <图库根目录>');
  process.exit(2);
}
const ROOT_ABS = resolve(ROOT);
const FLAT_MAX = 10;
const SUB_MAX = 20;
const BT = String.fromCharCode(96);   // 反引号，用来匹配 README 里的路径
const C = { r: '\x1b[31m', y: '\x1b[33m', g: '\x1b[32m', d: '\x1b[90m', b: '\x1b[1m', x: '\x1b[0m' };

const pngs = (dir) => readdirSync(dir).filter((f) => f.toLowerCase().endsWith('.png') && statSync(join(dir, f)).isFile());
const dirs = (dir) => readdirSync(dir).filter((f) => statSync(join(dir, f)).isDirectory());

const problems = [];
const notes = [];
let total = 0;
const diskKeys = [];

if (!existsSync(ROOT_ABS)) { console.log(C.r + '找不到 ' + ROOT_ABS + C.x); process.exit(1); }

for (const subject of dirs(ROOT_ABS)) {
  const sPath = join(ROOT_ABS, subject);
  for (const chapter of dirs(sPath)) {
    const cPath = join(sPath, chapter);
    const loose = pngs(cPath);
    const subs = dirs(cPath);
    const subCounts = subs.map((s) => ({ name: s, n: pngs(join(cPath, s)).length }));
    const all = loose.length + subCounts.reduce((a, b) => a + b.n, 0);
    if (all === 0) continue;
    total += all;

    // ① 章节目录散图过多
    if (loose.length > FLAT_MAX) {
      problems.push(subject + ' / ' + chapter + '：章节目录下直接放了 ' + loose.length + ' 张（上限 ' + FLAT_MAX + '）→ 该拆子目录了');
    } else if (loose.length >= 5 && subs.length > 0) {
      notes.push(subject + ' / ' + chapter + '：章节目录下还有 ' + loose.length + ' 张散图（其余已分到 ' + subs.length + ' 个子目录）');
    }

    // ② 子目录过大
    for (const s of subCounts) {
      if (s.n > SUB_MAX) problems.push(subject + ' / ' + chapter + ' / ' + s.name + '：' + s.n + ' 张（上限 ' + SUB_MAX + '）→ 考虑再拆一层');
    }

    // ③ 命名不规范 + 记录磁盘上的编号路径
    const checkName = (f, where) => {
      if (!/^\d{2}_/.test(f)) problems.push(where + ' / ' + f + '：文件名不是「NN_主题」格式');
      diskKeys.push(where + '/' + f.slice(0, 2));
    };
    for (const f of loose) checkName(f, subject + '/' + chapter);
    for (const s of subs) for (const f of pngs(join(cPath, s))) checkName(f, subject + '/' + chapter + '/' + s);

    const line = C.b + subject + ' / ' + chapter + C.x + '  共 ' + all + ' 张';
    const detail = subs.length
      ? C.d + '  ├ ' + subCounts.map((s) => s.name + '(' + s.n + ')').join(' · ') + (loose.length ? ' · 根层散图(' + loose.length + ')' : '') + C.x
      : C.d + '  └ 平铺' + C.x;
    console.log(line + detail);
  }
}

// ④ README 索引与磁盘是否对得上
const README = join(ROOT_ABS, 'README.md');
if (existsSync(README)) {
  const text = readFileSync(README, 'utf8');
  const re = new RegExp(BT + '([^' + BT + ']*?/\\d{2})' + BT + '\\s*\\|', 'g');
  const indexed = [...text.matchAll(re)].map((m) => m[1]);
  const set = new Set(diskKeys);
  if (indexed.length !== diskKeys.length) {
    notes.push('README 索引收录 ' + indexed.length + ' 条，磁盘上有 ' + diskKeys.length + ' 张 → 两边对不上');
  }
  const notIndexed = [...new Set(diskKeys.filter((k) => !indexed.includes(k)))];
  for (const k of notIndexed.slice(0, 8)) problems.push('这张卡没进 README 索引：' + k);
  if (notIndexed.length > 8) notes.push('另有 ' + (notIndexed.length - 8) + ' 张也没进索引');
}

console.log('\n' + '─'.repeat(60));
if (problems.length === 0) {
  console.log(C.g + '✓ 全部合规' + C.x + C.d + '（共 ' + total + ' 张；章节散图上限 ' + FLAT_MAX + '，子目录上限 ' + SUB_MAX + '）' + C.x);
} else {
  console.log(C.r + C.b + '✗ 需要处理 ' + problems.length + ' 项：' + C.x);
  for (const x of problems) console.log('  ' + C.y + '· ' + x + C.x);
}
for (const n of notes) console.log('  ' + C.d + '· ' + n + C.x);

process.exit(problems.length ? 1 : 0);
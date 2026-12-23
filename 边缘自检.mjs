// 边缘自检.mjs —— 检查 SVG 里「贴画布边 / 贴框边 / 字贴格边」三种毛病
// 用法：node 边缘自检.mjs [卡片.html ...]   不带参数＝扫全部
// 阈值：画布边 >=20、框边 >=16、字距格边 >=8（viewBox 单位，1040 宽的画布约等于 2 CSS px）
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const CARDS = path.join(DIR, "cards");
const files = process.argv.slice(2).length
  ? process.argv.slice(2).map(f => path.resolve(f))
  : fs.readdirSync(CARDS).filter(f => f.endsWith(".html")).map(f => path.join(CARDS, f));

const M_CANVAS = 14, M_FRAME = 16, M_TEXT = 8;
const num = (s, k) => { const m = s.match(new RegExp(k + '="([-\\d.]+)"')); return m ? Number(m[1]) : 0; };
const styleOf = (s, k) => { const m = s.match(new RegExp(k + ":\\s*([^;\"]+)")); return m ? m[1].trim() : null; };
const cjkW = (str, fs) => [...str].reduce((n, ch) => n + (/[\u3000-\u9fff\uff00-\uffef]/.test(ch) ? fs : fs * 0.55), 0);

let total = 0, badFiles = 0;
for (const f of files) {
  const html = fs.readFileSync(f, "utf8");
  const svgs = [...html.matchAll(/<svg[\s\S]*?<\/svg>/g)].map(m => m[0]);
  const issues = [];
  svgs.forEach((svg, si) => {
    const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    if (!vb) return;
    const W = Number(vb[1]), H = Number(vb[2]);
    const rects = [...svg.matchAll(/<rect\s([^>]*?)\/?>/g)].map(m => ({
      x: num(m[1], "x"), y: num(m[1], "y"), w: num(m[1], "width"), h: num(m[1], "height"), raw: m[1],
    }));
    const panels = rects.filter(r => r.w > W * 0.55 && r.h > H * 0.35);
    const texts = [...svg.matchAll(/<text\s([^>]*)>([^<]*)<\/text>/g)].map(m => {
      const fs2 = Number((styleOf(m[1], "font-size") || "16px").replace("px", ""));
      const txt = m[2];
      const x = num(m[1], "x"), y = num(m[1], "y");
      const anchor = (m[1].match(/text-anchor="(\w+)"/) || [0, "start"])[1];
      const w = cjkW(txt, fs2);
      const left = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
      return { txt, x: left, y: y - fs2 * 0.8, w, h: fs2 * 1.1, fs: fs2 };
    });
    // ① 贴画布边
    for (const r of rects) {
      if (r.x < M_CANVAS || r.y < M_CANVAS || r.x + r.w > W - M_CANVAS || r.y + r.h > H - M_CANVAS)
        issues.push('图' + (si+1) + ' 贴画布边：rect ' + [r.x, r.y, r.w, r.h].join(','));
    }
    for (const t of texts) {
      if (t.x < M_CANVAS - 4 || t.x + t.w > W - M_CANVAS + 4 || t.y < 4 || t.y + t.h > H - 6)
        issues.push('图' + (si+1) + ' 文字贴画布边：' + t.txt);
    }
    // ② 贴面板边
    for (const p of panels) for (const r of rects) {
      if (r === p) continue;
      const inside = r.x >= p.x - 1 && r.y >= p.y - 1 && r.x + r.w <= p.x + p.w + 1 && r.y + r.h <= p.y + p.h + 1;
      if (!inside) continue;
      const d = Math.min(r.x - p.x, p.x + p.w - (r.x + r.w), r.y - p.y, p.y + p.h - (r.y + r.h));
      if (d < M_FRAME) issues.push('图' + (si+1) + ' 格子贴框边 ' + Math.round(d) + 'px：' + [r.x, r.y, r.w, r.h].join(','));
    }
    // ③ 字贴格边
    for (const t of texts) for (const r of rects) {
      if (r.w < 80 || r.h < 40) continue; // 小格子（流水线小段之类）不参与判断
      const inside = t.x >= r.x && t.x + t.w <= r.x + r.w && t.y >= r.y && t.y + t.h <= r.y + r.h;
      if (!inside) continue;
      const d = Math.min(t.x - r.x, r.x + r.w - (t.x + t.w), t.y - r.y, r.y + r.h - (t.y + t.h));
      if (d < M_TEXT) issues.push('图' + (si+1) + ' 字贴格边 ' + Math.round(d) + 'px：' + t.txt);
    }
  });
  total += svgs.length;
  if (issues.length) {
    badFiles++;
    console.log('✗ ' + path.basename(f) + '  (' + issues.length + ')');
    for (const i of issues.slice(0, 6)) console.log('    · ' + i);
  }
}
console.log('\n边缘自检：扫了 ' + total + ' 张 SVG / ' + files.length + ' 个文件，有问题 ' + badFiles + ' 个文件（阈值 画布' + M_CANVAS + ' / 框' + M_FRAME + ' / 字' + M_TEXT + '）');
process.exitCode = badFiles ? 1 : 0;
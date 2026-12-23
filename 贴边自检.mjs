// 贴边自检.mjs —— 检查 SVG 里「文字 / 小图」离它所在的容器框边是否太近（<12px）
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.join(ROOT, "cards");
const ONLY = process.env.ONLY || "";
const MIN = Number(process.env.MIN || 10);
const args = process.argv.slice(2);
const files = args.length
  ? args.map(p => path.resolve(p))
  : fs.readdirSync(DIR).filter(n => n.endsWith(".html") && (!ONLY || n === ONLY + ".html" || n === ONLY)).map(n => path.join(DIR, n));
const cjk = s => [...s].reduce((n, ch) => n + (/[\u4e00-\u9fa5\uff00-\uffef]/.test(ch) ? 1 : 0.55), 0);

let svgN = 0, bad = 0;
const issues = [];
for (const fp of files) {
  const f = path.basename(fp);
  const html = fs.readFileSync(fp, "utf8");
  const svgs = [...html.matchAll(/<svg[\s\S]*?<\/svg>/g)].map(m => m[0]);
  svgN += svgs.length;
  for (const svg of svgs) {
    const rects = [...svg.matchAll(/<rect\s([^>]*?)\/?>/g)].map(m => {
      const g = k => Number((m[1].match(new RegExp(k + '="([-\\d.]+)"')) || [0, 0])[1]);
      return { x: g("x"), y: g("y"), w: g("width"), h: g("height"), rx: (m[1].match(/rx="([\d.]+)"/) || [0, 0])[1], raw: m[0] };
    });
    // 容器框：有圆角、够大
    const panels = rects.filter(r => Number(r.rx) >= 6 && r.w >= 120 && r.h >= 50);
    const texts = [...svg.matchAll(/<text\s([^>]*)>([^<]*)<\/text>/g)].map(m => {
      const at = k => (m[1].match(new RegExp(k + '="([-\\d.]+)"')) || [0, 0])[1];
      const fs_ = Number((m[1].match(/font-size:([\d.]+)px/) || [0, 11])[1]);
      const anchor = (m[1].match(/text-anchor="(\w+)"/) || [0, "start"])[1];
      return { x: Number(at("x")), y: Number(at("y")), f: fs_, anchor, t: m[2] };
    });
    for (const p of panels) {
      for (const t of texts) {
        const wpx = cjk(t.t) * t.f;
        const left = t.anchor === "middle" ? t.x - wpx / 2 : t.anchor === "end" ? t.x - wpx : t.x;
        const right = left + wpx, top = t.y - t.f, bottom = t.y + t.f * 0.25;
        if (!(t.x > p.x && t.x < p.x + p.w && t.y > p.y && t.y < p.y + p.h)) continue;
        const gaps = { 左: left - p.x, 上: top - p.y, 右: p.x + p.w - right, 下: p.y + p.h - bottom };
        for (const [k, v] of Object.entries(gaps)) {
          if (v < MIN) { issues.push(f + " | 框(" + p.w + "x" + p.h + ") 距" + k + "沿 " + v.toFixed(1) + "px | \"" + t.t.slice(0, 18) + "\""); bad++; }
        }
      }
    }
  }
}
console.log("贴边自检：" + svgN + " 张 SVG，问题 " + bad + " 个（阈值 " + MIN + "px）");
if (bad === 0) console.log("✓ 没有贴边的");
else { [...new Set(issues)].slice(0, 15).forEach(s => console.log("  ✗ " + s)); process.exitCode = 1; }

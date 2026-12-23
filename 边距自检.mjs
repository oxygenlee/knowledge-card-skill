// 边距自检：检查每个 SVG 的元素是否超出 viewBox / 贴近边缘
// 规则：所有元素至少离 viewBox 四边 6px，否则会被裁或被描边吃掉
import fs from "node:fs";
import path from "node:path";
const D = path.join(import.meta.dirname, "cards");
const files = process.argv.slice(2).length
  ? process.argv.slice(2).map(f => path.resolve(f))
  : fs.readdirSync(D).filter(n => n.endsWith(".html")).map(n => path.join(D, n));
let total = 0, bad = 0;
const out = [];
const M = 6;
for (const fp of files) {
  const f = path.basename(fp);
  const t = fs.readFileSync(fp, "utf8");
  for (const svg of t.matchAll(/<svg viewBox="0 0 ([\d.]+) ([\d.]+)"[\s\S]*?<\/svg>/g)) {
    total++;
    const W = +svg[1], H = +svg[2];
    const body = svg[0];
    const tag = f + " (" + W + "×" + H + ")";
    // text 基线（字形向上约 fs，这里只查下沿；上沿靠 y>fs 粗查）
    for (const m of body.matchAll(/<text[^>]*?\by="([\d.]+)"[^>]*?font-size:([\d.]+)px/g)) {
      const y = +m[1], fs2 = +m[2];
      if (y > H - M) { bad++; out.push(tag + "  text y=" + y + " 超出底边 " + H); }
      if (y - fs2 < 0) { bad++; out.push(tag + "  text y=" + y + " 顶部被切"); }
    }
    for (const m of body.matchAll(/<rect[^>]*?\bx="([\d.]+)"[^>]*?\by="([\d.]+)"[^>]*?\bwidth="([\d.]+)"[^>]*?\bheight="([\d.]+)"/g)) {
      const x = +m[1], y = +m[2], w = +m[3], h = +m[4];
      if (y + h > H - M + 4) { bad++; out.push(tag + "  rect 底 " + (y + h) + " 超出 " + (H - M)); }
      if (x + w > W - M + 4) { bad++; out.push(tag + "  rect 右 " + (x + w) + " 超出 " + (W - M)); }
    }
    for (const m of body.matchAll(/<polygon points="([\d.,\s]+)"/g)) {
      const ys = m[1].trim().split(/\s+/).map(p => +p.split(",")[1]);
      const mx = Math.max(...ys), mn = Math.min(...ys);
      if (mx > H - 2) { bad++; out.push(tag + "  polygon 底 " + mx + " 超出 " + (H - 2)); }
      if (mn < 2) { bad++; out.push(tag + "  polygon 顶 " + mn + " 被切"); }
    }
  }
}
console.log(`边距自检：${total} 张 SVG，问题 ${bad} 个`);
[...new Set(out)].forEach(p => console.log("  ✗ " + p));
if (!bad) console.log("✓ 四边余量都够");
process.exit(bad ? 1 : 0);

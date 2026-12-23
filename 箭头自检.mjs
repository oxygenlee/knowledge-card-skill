// 箭头自检：扫描 cards/*.html 里所有「箭杆 + 箭头」组合，检查三件事
//   1. 方向一致：杆往哪走，箭头就朝哪
//   2. 共线：箭头底边中点必须落在杆的终点上
//   3. 尺寸：头长 6~12px、头宽 6~12px
import fs from "node:fs";
import path from "node:path";

const D = path.join(import.meta.dirname, "cards");
const files = process.argv.slice(2).length
  ? process.argv.slice(2).map(f => path.resolve(f))
  : fs.readdirSync(D).filter(n => n.endsWith(".html")).map(n => path.join(D, n));
let total = 0, bad = 0;
const problems = [];

for (const fp of files) {
  const f = path.basename(fp);
  const t = fs.readFileSync(fp, "utf8");

  const grab = (m, axis) => {
    const pts = m.trim().split(/\s+/).map(p => p.split(",").map(Number));
    const vals = [...new Set(pts.map(p => p[axis]))];
    if (vals.length !== 2) return null;
    const apex = vals.find(v => pts.filter(p => p[axis] === v).length === 1);
    const base = vals.find(v => pts.filter(p => p[axis] === v).length === 2);
    return { apex, base, pts };
  };

  // 垂直：M x y1 V ye
  for (const m of t.matchAll(/<path d="M ([\d.]+) ([\d.]+) V ([\d.]+)"[^>]*\/><polygon points="([\d.,\s]+)"/g)) {
    const [, , y1s, yes, pt] = m;
    const y1 = +y1s, ye = +yes;
    const h = grab(pt, 1); if (!h) continue;
    total++;
    const shaft = Math.sign(ye - y1), head = Math.sign(h.apex - ye);
    const len = Math.abs(h.apex - h.base);
    const wid = Math.max(...h.pts.filter(p => p[1] === h.base).map(p => p[0])) - Math.min(...h.pts.filter(p => p[1] === h.base).map(p => p[0]));
    const errs = [];
    if (shaft !== 0 && head !== 0 && shaft !== head) errs.push(`方向反了（杆${shaft > 0 ? "下" : "上"}，头朝${head > 0 ? "下" : "上"}）`);
    if (h.base !== ye) errs.push(`不共线（杆终点 ${ye}，箭头底 ${h.base}）`);
    if (len < 6 || len > 12) errs.push(`头长 ${len}px 越界`);
    if (wid < 6 || wid > 12) errs.push(`头宽 ${wid}px 越界`);
    if (errs.length) { bad++; problems.push(`${f}  垂直 x=${m[1]}  ` + errs.join("；")); }
  }
  // 水平：M x1 y H xe
  for (const m of t.matchAll(/<path d="M ([\d.]+) ([\d.]+) H ([\d.]+)"[^>]*\/><polygon points="([\d.,\s]+)"/g)) {
    const x1 = +m[1], xe = +m[3];
    const h = grab(m[4], 0); if (!h) continue;
    total++;
    const shaft = Math.sign(xe - x1), head = Math.sign(h.apex - xe);
    const len = Math.abs(h.apex - h.base);
    const wid = Math.max(...h.pts.filter(p => p[0] === h.base).map(p => p[1])) - Math.min(...h.pts.filter(p => p[0] === h.base).map(p => p[1]));
    const errs = [];
    if (shaft !== 0 && head !== 0 && shaft !== head) errs.push(`方向反了（杆${shaft > 0 ? "右" : "左"}，头朝${head > 0 ? "右" : "左"}）`);
    if (h.base !== xe) errs.push(`不共线（杆终点 ${xe}，箭头底 ${h.base}）`);
    if (len < 6 || len > 12) errs.push(`头长 ${len}px 越界`);
    if (wid < 6 || wid > 12) errs.push(`头宽 ${wid}px 越界`);
    if (errs.length) { bad++; problems.push(`${f}  水平 y=${m[2]}  ` + errs.join("；")); }
  }
}

console.log(`箭头自检：共 ${total} 个，问题 ${bad} 个`);
problems.forEach(p => console.log("  ✗ " + p));
if (bad === 0) console.log("✓ 全部符合规范");
process.exit(bad ? 1 : 0);
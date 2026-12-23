// 发布.mjs —— 渲染 + 六项自检 + 复制 + 哈希校验，一条命令完成
// 用法：node 发布.mjs <卡片.html> <目标.png>
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const [cardArg, destArg] = process.argv.slice(2);
if (!cardArg || !destArg) {
  console.error("用法：node 发布.mjs <卡片.html> <目标.png>");
  process.exit(2);
}
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const card = path.resolve(cardArg);
const dest = path.resolve(destArg);
if (!fs.existsSync(card)) { console.error("找不到卡片: " + card); process.exit(2); }
const out = path.join(ROOT, "out", path.basename(card, ".html") + ".png");

function run(file, args = []) {
  try {
    return { ok: true, text: execFileSync(process.execPath, [path.join(ROOT, file), ...args], { encoding: "utf8", stdio: "pipe" }) };
  } catch (e) {
    return { ok: false, text: String(e.stdout || "") + String(e.stderr || "") };
  }
}

console.log("① 渲染…");
const r = run("render.mjs", [card, out]);
const renderKey = r.text.trim().split("\n").filter(l => /尺寸|体检|浏览器/.test(l)).join(" | ");
console.log("   " + renderKey);
if (!r.ok || /⚠/.test(r.text)) { console.error("✗ 渲染或版式体检未通过\n" + r.text); process.exit(1); }

console.log("② 自检…");
const checks = ["结构自检.mjs", "箭头自检.mjs", "边距自检.mjs", "贴边自检.mjs", "遮挡自检.mjs", "边缘自检.mjs"];
let fail = false;
for (const f of checks) {
  const c = run(f, [card]);
  const bad = !c.ok || /问题 [1-9]|✗|需要处理 [1-9]/.test(c.text);
  const first = c.text.trim().split("\n")[0] || "（无输出）";
  console.log("   " + (bad ? "✗ " : "✓ ") + f.replace(".mjs", "") + "：" + first);
  if (bad) { console.log(c.text); fail = true; }
}
if (fail) { console.error("✗ 自检不通过，已中止（未复制）"); process.exit(1); }

console.log("③ 复制到目标目录…");
fs.mkdirSync(path.dirname(dest), { recursive: true });
let copied = false;
for (let i = 0; i < 12 && !copied; i++) {
  try { fs.copyFileSync(out, dest); copied = true; }
  catch { const t = Date.now(); while (Date.now() - t < 400) {} }
}
if (!copied) { console.error("复制失败（文件被占用？）"); process.exit(1); }

const h = p => crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex").slice(0, 16);
const ok = h(out) === h(dest);
const st = fs.statSync(dest);
console.log("④ 校验…");
console.log("   " + path.basename(dest) + " | " + st.size + " B | " + h(dest));
console.log(ok ? "\n✅ 已发布（哈希一致）" : "\n❌ 哈希不一致！");
process.exit(ok ? 0 : 1);

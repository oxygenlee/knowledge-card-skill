import fs from "node:fs";
import path from "node:path";

// 结构自检：div 必须配平；.figure 不许套 .figure；.sec 不许出现在 .figure 里面
const DIR = path.join(import.meta.dirname, "cards");
const files = process.argv.slice(2).length
  ? process.argv.slice(2).map((f) => path.resolve(f))
  : fs.readdirSync(DIR).filter((f) => f.endsWith(".html")).map((f) => path.join(DIR, f));

let bad = 0;
for (const f of files) {
  const html = fs.readFileSync(f, "utf8");
  const name = path.basename(f);
  const stack = [];
  let depth = 0;
  const problems = [];
  for (const m of html.matchAll(/<div\b([^>]*)>|<\/div>/g)) {
    if (m[0] === "</div>") {
      depth--;
      if (depth < 0) { problems.push("多余的 </div>"); depth = 0; }
      stack.pop();
    } else {
      const cls = (m[1].match(/class="([^"]*)"/) || [, ""])[1].trim();
      if (cls.split(/\s+/).includes("figure") && stack.some((c) => c.split(/\s+/).includes("figure"))) {
        problems.push(".figure 套 .figure（第 " + (stack.filter((c) => c.includes("figure")).length + 1) + " 层）");
      }
      if (cls.split(/\s+/).includes("sec") && stack.some((c) => c.split(/\s+/).includes("figure"))) {
        problems.push("小节标题 .sec 被塞进了 .figure 里面：" + cls);
      }
      if (cls.split(/\s+/).includes("foot") && stack.length > 1) {
        problems.push(".foot 没有挂在 canvas 下（当前深度 " + (stack.length + 1) + "）");
      }
      stack.push(cls);
      depth++;
    }
  }
  if (depth !== 0) problems.push("div 不配平，结束时深度 " + depth);
  if (problems.length) {
    bad++;
    console.log("  ✗ " + name);
    for (const q of [...new Set(problems)]) console.log("     " + q);
  }
}
console.log("\n结构自检：" + files.length + " 个文件，问题 " + bad + " 个");
process.exit(bad ? 1 : 0);

import fs from "node:fs";
import path from "node:path";

const DIR = path.join(import.meta.dirname, "cards");
const files = process.argv.slice(2).length
  ? process.argv.slice(2).map((f) => path.resolve(f))
  : fs.readdirSync(DIR).filter((f) => f.endsWith(".html")).map((f) => path.join(DIR, f));

const CJK = (ch) => ch.codePointAt(0) > 0x2e7f;
const attr = (s, n) => { const m = s.match(new RegExp("\\b" + n + '\\s*=\\s*"([^"]*)"')); return m ? m[1] : null; };
const styleOf = (s, k) => { const m = s.match(new RegExp(k + "\\s*:\\s*([^;\"]+)")); return m ? m[1].trim() : null; };

function elements(svg) {
  const list = [];
  for (const m of svg.matchAll(/<rect\b([^>]*?)\/>/g)) list.push({ i: m.index, type: "rect", a: m[1] });
  for (const m of svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)) list.push({ i: m.index, type: "text", a: m[1], c: m[2] });
  return list.sort((x, y) => x.i - y.i);
}

function box(el) {
  const a = el.a;
  if (el.type === "rect") {
    const x = parseFloat(attr(a, "x")), y = parseFloat(attr(a, "y"));
    const w = parseFloat(attr(a, "width")), h = parseFloat(attr(a, "height"));
    if ([x, y, w, h].some(Number.isNaN)) return null;
    let fill = styleOf(a, "fill") || attr(a, "fill") || "";
    fill = fill.replace(/\s+/g, " ");
    const hidden = fill && fill !== "none" && !/transparent/.test(fill) && !/fill-opacity\s*:\s*0(?![.\d])/.test(a);
    return { x, y, w, h, hidden, fill };
  }
  const x = parseFloat(attr(a, "x")), y = parseFloat(attr(a, "y"));
  if ([x, y].some(Number.isNaN)) return null;
  const size = parseFloat(styleOf(a, "font-size") || "12");
  const mono = /mono/i.test(styleOf(a, "font-family") || "");
  const anchor = attr(a, "text-anchor") || "start";
  const txt = el.c.replace(/<[^>]*>/g, "");
  let w = 0;
  for (const ch of txt) w += CJK(ch) ? size * 1.0 : size * (mono ? 0.60 : 0.55);
  let x0 = x;
  if (anchor === "middle") x0 = x - w / 2;
  else if (anchor === "end") x0 = x - w;
  return { x: x0, y: y - size * 0.80, w, h: size * 0.98, hidden: false, text: txt };
}

const inter = (A, B, pad) => A.x < B.x + B.w - pad && B.x < A.x + A.w - pad && A.y < B.y + B.h - pad && B.y < A.y + A.h - pad;

let bad = 0, svgCount = 0, scanned = 0;
for (const f of files) {
  const html = fs.readFileSync(f, "utf8");
  const svgs = [...html.matchAll(/<svg\b[\s\S]*?<\/svg>/g)].map((m) => m[0]);
  svgCount += svgs.length;
  svgs.forEach((svg, si) => {
    const els = elements(svg).map((e) => ({ ...e, b: box(e) })).filter((e) => e.b);
    for (let i = 0; i < els.length; i++) {
      scanned++;
      const t = els[i];
      if (t.type !== "text") continue;
      for (let j = i + 1; j < els.length; j++) {
        const s = els[j];
        if (s.type !== "rect" || !s.b.hidden) continue;
        if (s.b.w < 8 || s.b.h < 8) continue;
        if (inter(t.b, s.b, 2)) {
          bad++;
          console.log("  ✗ " + path.basename(f) + "  svg#" + (si + 1) + "  文字「" + t.b.text.slice(0, 18) + "」被后画的实心矩形盖住");
          console.log("     文字盒 " + [t.b.x, t.b.y, t.b.w, t.b.h].map((v) => v.toFixed(0)).join(",") +
                      "   矩形 " + [s.b.x, s.b.y, s.b.w, s.b.h].map((v) => v.toFixed(0)).join(",") + "  fill=" + s.b.fill.slice(0, 40));
        }
      }
    }
  });
}
console.log("\n遮挡自检：扫了 " + svgCount + " 张 SVG / " + files.length + " 个文件，问题 " + bad + " 个");
process.exit(bad ? 1 : 0);

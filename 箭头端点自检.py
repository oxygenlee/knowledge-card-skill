# -*- coding: utf-8 -*-
"""找出"悬空箭头"：箭头端点既不在任何实心格子边框上，也不在任何生命线上。
用法: python 箭头端点自检.py [卡片.html ...]
"""
import re, sys, glob, math

LINE = re.compile(r'<line x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"[^>]*?marker-end')
RECT = re.compile(r'<rect x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)"([^>]*)>')
VPATH = re.compile(r'<path d="M ([\d.]+) ([\d.]+) V ([\d.]+)"([^>]*)>')

def dist_to_rect(px, py, x, y, w, h):
    # 点到矩形（视为实心块）的距离：在内部就是到最近边，在外部就是到矩形
    dx = max(x - px, 0, px - (x + w))
    dy = max(y - py, 0, py - (y + h))
    return math.hypot(dx, dy)

def main(files):
    total = bad = 0
    for f in sorted(files):
        html = open(f, encoding='utf-8').read()
        rects, vlines, lines = [], [], []
        for m in RECT.finditer(html):
            x, y, w, h = map(float, m.groups()[:4])
            rest = m.group(5) or ''
            if x == 20 and y == 20:            # 整张图的外框
                continue
            if 'stroke-dasharray' in rest:     # 虚线区域框，不是端点
                continue
            rects.append((x, y, w, h))
        for m in VPATH.finditer(html):
            x, a, b = float(m.group(1)), float(m.group(2)), float(m.group(3))
            vlines.append((x, min(a, b), max(a, b)))
        for m in LINE.finditer(html):
            lines.append(tuple(map(float, m.groups()[:4])))
        # 折线箭头：只看首尾两点
        for m in re.finditer(r'<path d="((?:M|L) [\d.]+ [\d.]+(?: L [\d.]+ [\d.]+)*)"[^>]*marker-end', html):
            pts = [(float(a), float(b)) for a, b in re.findall(r'[ML] ([\d.]+) ([\d.]+)', m.group(1))]
            if len(pts) >= 2:
                lines.append((pts[0][0], pts[0][1], pts[-1][0], pts[-1][1]))
        for (x1, y1, x2, y2) in lines:
            total += 1
            for (px, py) in ((x1, y1), (x2, y2)):
                d = min([dist_to_rect(px, py, *r) for r in rects] or [999])
                for (vx, a, b) in vlines:
                    if a - 10 <= py <= b + 10:
                        d = min(d, abs(px - vx))
                if d > 10:
                    bad += 1
                    print('  ✗ %-26s 端点 (%g, %g) 悬空 %dpx' % (f.split('/')[-1].split('\\')[-1], px, py, round(d)))
                    break
    print('\n共检查 %d 个箭头，悬空 %d 个' % (total, bad))

if __name__ == '__main__':
    main(sys.argv[1:] or glob.glob('cards/*.html'))

// 应用层卡片 · 第 4 批（16-19）
import { card, save, FIG, SVG, P, BX, B2, TX, HR, AR, PL, ink } from '../lib/appkit.mjs';

const OUT = 'examples/';
const PILL = [['计算机网络'], ['应用层']];

/* ---------- 16 连接方式与页面时延 ---------- */
{
  const g = [];
  const X0 = 320, STEP = 130;
  const tick = (i) => X0 + i * STEP;
  // 时间轴
  g.push(`<path d="M ${X0} 62 H ${tick(4)}" style="fill:none;stroke:var(--line-strong);stroke-width:1.4"/>`);
  for (let i = 0; i <= 4; i++) {
    g.push(`<path d="M ${tick(i)} 57 V 67" style="fill:none;stroke:var(--line-strong);stroke-width:1.4"/>`);
    g.push(TX(tick(i), 50, i === 0 ? '开始' : `${i} RTT`, { anchor: 'middle', size: 12.5, w: 700, fill: 'var(--muted)' }));
  }
  const rowLab = [
    ['HTTP/1.0', '非持续连接', '每个对象各建一次连接'],
    ['HTTP/1.1', '持续 · 非流水线', '建一次连接，一个一个来'],
    ['HTTP/1.1', '持续 · 流水线', '建一次连接，一起请求'],
  ];
  rowLab.forEach(([v, t, d], i) => {
    const y = 110 + i * 96;
    g.push(TX(40, y - 4, v, { size: 15, w: 900, fill: 'var(--brand-ink)' }));
    g.push(TX(40, y + 20, t, { size: 14.5, w: 900, fill: 'var(--ink)' }));
    g.push(TX(40, y + 40, d, { size: 12.5, w: 600, fill: 'var(--ink-2)' }));
  });
  const bar = (x, y, w, h, t, c, dash) => BX(x, y, w, h, { c, dash }) + TX(x + w / 2, y + h / 2 + 4.5, t, { anchor: 'middle', size: 12.5, w: 800, fill: ink(c) });
  // 行 1：每个对象 2 RTT
  let y = 92;
  g.push(bar(tick(0), y, STEP, 56, '握手', 'M'));
  g.push(bar(tick(1), y, STEP, 56, '请求 + 响应', 'B'));
  g.push(bar(tick(2), y, STEP, 56, '握手', 'M'));
  g.push(bar(tick(3), y, STEP, 56, '请求 + 响应', 'B'));
  // 行 2：建一次连接，每对象 1 RTT
  y = 188;
  g.push(bar(tick(0), y, STEP, 56, '握手', 'M'));
  g.push(bar(tick(1), y, STEP, 56, '对象 1', 'T'));
  g.push(bar(tick(2), y, STEP, 56, '对象 2', 'T'));
  g.push(bar(tick(3), y, STEP, 56, '对象 3', 'T'));
  // 行 3：流水线，全部 1 RTT
  y = 284;
  g.push(bar(tick(0), y, STEP, 56, '握手', 'M'));
  g.push(bar(tick(1), y, STEP * 1, 56, '全部对象', 'A'));
  g.push(TX(tick(2) + 6, y + 34, '← 一口气发，一共只要 1 个 RTT', { size: 12.5, w: 700, fill: 'var(--amber-ink)' }));
  const fig = SVG(1040, 386, P(1040, 386) + g.join(''));
  const body = `
  <div class="sec">① 三种连接方式，时间差在这</div>
  ${FIG(fig, '每一格是一个 RTT。非持续连接每多一个对象就多 2 个 RTT；持续连接省掉重复握手；流水线再省掉“等一个再要下一个”。')}

  <div class="sec t">② 三条要背的数</div>
  <div class="kvs">
    <div class="k">非持续</div><div class="v">一个对象 = <b>2 RTT</b>（1 个建连接 + 1 个请求响应）+ 传输时间；所以 1.0 页面元素越多越慢</div>
    <div class="k">持续非流水线</div><div class="v">建一次连接，之后<b>每个对象 1 RTT</b>；服务器发完一个就干等，连接闲着</div>
    <div class="k">流水线</div><div class="v">请求连着发、响应连着回，<b>全部对象只要 1 RTT</b></div>
    <div class="k">别高兴太早</div><div class="v">HTTP 基于 TCP，初始拥塞窗口往往只有 <b>1 个 MSS</b>，数据量大时实际仍要多个 RTT</div>
  </div>`;
  save(OUT + 'app-16-http-rtt.html', card({
    pills: [...PILL, '6.5 万维网'], title: '一个对象，几个 RTT',
    sub: '1.0 每个对象 2 个 RTT；1.1 非流水线每个 1 个；流水线全部只要 1 个 —— 差在握手和等待',
    strip: ['一句话', ['2 RTT', '非持续每对象'], ['1 RTT', '持续非流水线'], ['1 RTT', '流水线全部']],
    body, foot: 'HTTP 连接方式与时延',
  }));
}

/* ---------- 17 HTTP 报文结构 ---------- */
{
  const g = [];
  const colX = [60, 550];
  const mkBand = (x, y, w, h, lab, lines, c) => {
    const out = [BX(x, y, w, h, { c })];
    out.push(TX(x + 18, y + 24, lab, { size: 12, w: 800, fill: ink(c) }));
    lines.forEach((ln, i) => out.push(TX(x + 18, y + 46 + i * 20, ln, { size: 12.5, w: 700, mono: true, fill: 'var(--ink)' })));
    return out.join('');
  };
  colX.forEach((x, i) => {
    const request = i === 0;
    g.push(BX(x, 56, 430, 328, { c: request ? 'B' : 'T', dash: '6 4', op: '.5' }));
    g.push(TX(x + 215, 84, request ? '请求报文' : '响应报文', { anchor: 'middle', size: 15, w: 900, fill: ink(request ? 'B' : 'T') }));
    g.push(mkBand(x + 20, 96, 390, 64, request ? '开始行：请求行' : '开始行：状态行',
      [request ? 'GET /bbs/index.htm HTTP/1.1' : 'HTTP/1.1 200 OK'], request ? 'B' : 'T'));
    g.push(mkBand(x + 20, 168, 390, 104, '首部行：字段名: 值',
      request
        ? ['Host: www.cskaoyan.com', 'Connection: keep-alive', 'User-Agent: Mozilla/5.0']
        : ['Content-Type: text/html', 'Content-Length: 2048', 'Last-Modified: ...'], 'M'));
    g.push(BX(x + 20, 280, 390, 32, { c: 'M', dash: '3 3' }));
    g.push(TX(x + 215, 301, request ? '空行（只有一个 CRLF）' : '空行（只有一个 CRLF）', { anchor: 'middle', size: 12, w: 700, fill: 'var(--muted)' }));
    g.push(mkBand(x + 20, 320, 390, 64, '实体主体', [request ? '（请求里通常没有）' : '<html> 网页内容 </html>'], request ? 'M' : 'A'));
  });
  const fig = SVG(1040, 420, P(1040, 420) + g.join(''));
  const body = `
  <div class="sec">① 两份报文，长得一模一样</div>
  ${FIG(fig, '两边都是「开始行 → 首部行 → 空行 → 实体主体」；唯一区别是第一行：请求报文写方法和 URL，响应报文写状态码。')}

  <div class="sec t">② 方法</div>
  <div class="chips">
    <span class="chip"><b>GET</b>读取 URL 标识的信息</span>
    <span class="chip"><b>HEAD</b>只要首部，不要内容</span>
    <span class="chip a"><b>POST</b>给服务器添信息</span>
    <span class="chip a"><b>PUT</b>在指定 URL 存文档</span>
    <span class="chip r"><b>DELETE</b>删掉资源</span>
    <span class="chip t"><b>CONNECT</b>给代理服务器用</span>
  </div>

  <div class="sec t">③ 状态码</div>
  <div class="chips">
    <span class="chip"><b>200</b>OK</span>
    <span class="chip"><b>202</b>已接受</span>
    <span class="chip a"><b>301</b>永久移动</span>
    <span class="chip a"><b>304</b>未修改（可用缓存）</span>
    <span class="chip r"><b>400</b>错误请求</span>
    <span class="chip r"><b>404</b>找不到页面</span>
  </div>`;
  save(OUT + 'app-17-http-msg.html', card({
    pills: [...PILL, '6.5 万维网'], title: 'HTTP 报文：三段一条',
    sub: '开始行、首部行、空行、实体主体；请求与响应只差开始行 —— 一个是请求行，一个是状态行',
    strip: ['一句话', ['3 段', '报文结构'], ['1 行', '空行分隔'], ['6 个', '常用方法']],
    body, foot: 'HTTP 报文结构',
  }));
}

/* ---------- 18 代理服务器 ---------- */
{
  const g = [];
  g.push(B2(60, 110, 140, 64, '浏览器', '要一个网页', { c: 'M', ts: 15, tc: 'var(--ink)', ds: 12 }));
  g.push(B2(400, 110, 180, 64, '代理服务器', '本地磁盘存近期响应', { c: 'T', ts: 15, ds: 12 }));
  g.push(B2(830, 110, 160, 64, '原始服务器', '真正的源', { c: 'B', ts: 15, ds: 12 }));
  g.push(AR(206, 128, 394, 128, { c: 'B', sw: 1.8 }));
  g.push(TX(300, 116, '① 请求', { anchor: 'middle', size: 12.5, w: 700, fill: 'var(--brand-ink)' }));
  g.push(AR(394, 158, 206, 158, { c: 'T', sw: 1.8 }));
  g.push(TX(300, 146, '③ 命中就回它', { anchor: 'middle', size: 12.5, w: 700, fill: 'var(--teal-ink)' }));
  g.push(AR(586, 128, 824, 128, { c: 'A', sw: 1.8 }));
  g.push(TX(705, 116, '② 没命中才出去', { anchor: 'middle', size: 12.5, w: 700, fill: 'var(--amber-ink)' }));
  g.push(AR(824, 158, 586, 158, { c: 'A', sw: 1.8, dash: '5 4' }));
  g.push(TX(705, 146, '取回来顺手存一份', { anchor: 'middle', size: 12.5, w: 700, fill: 'var(--amber-ink)' }));
  g.push(PL([[490, 108], [490, 56], [130, 56], [130, 108]], { c: 'T', sw: 1.6, dash: '5 4' }));
  g.push(TX(310, 46, '命中：一个报文都不用出内网', { anchor: 'middle', size: 12.5, w: 800, fill: 'var(--teal-ink)' }));
  const fig = SVG(1040, 216, P(1040, 216) + g.join(''));
  const body = `
  <div class="sec">① 命中就不出门</div>
  ${FIG(fig, '上方的虚线是命中时的捷径；下方这条才是没命中时的完整往返 —— 取回来的响应会同时写进代理的磁盘。')}

  <div class="sec t">② 三个考点</div>
  <div class="kvs">
    <div class="k">叫什么</div><div class="v">代理服务器（proxy server），也叫<b>万维网高速缓存</b>（web cache）</div>
    <div class="k">放哪儿</div><div class="v">可以放在<b>客户端、服务器端或网络中间节点</b>；内网放一台，就能把大量流量关在内网里</div>
    <div class="k">省什么</div><div class="v">减少内网通往互联网的<b>链路负载</b>，同时<b>降低访问延迟</b></div>
  </div>`;
  save(OUT + 'app-18-proxy.html', card({
    pills: [...PILL, '6.5 万维网'], title: '代理服务器：把回答存在门口',
    sub: '请求先问代理：命中就直接回，没命中才替你跑一趟原始服务器，回来顺手存一份',
    strip: ['一句话', ['1 台', '代理挡住内网'], ['命中', '不出内网'], ['存一份', '下次更快']],
    body, foot: '代理服务器与 Web 缓存',
  }));
}

/* ---------- 19 疑难点 ---------- */
{
  const body = `
  <div class="sec">① 三个最容易记混的地方</div>
  <div class="cols3">
    <div class="px p3"><div class="bhead"><i>服务器端口 vs 客户端口</i><b>固定 / 临时</b></div><span>服务器用熟知端口（21、25、80…）让客户找得到；客户端口由操作系统临时分配，只在本次通信有效，客户会在连接时把它告诉服务器。</span></div>
    <div class="px p1"><div class="bhead"><i>互联网 vs 万维网</i><b>路 / 车</b></div><span>互联网是 TCP/IP 连起来的全球网络，提供主机间连通性；万维网是跑在它上面的一套应用（URL + HTTP + HTML）。</span></div>
    <div class="px p2"><div class="bhead"><i>1.1 也躲不过多 RTT</i><b>拥塞窗口</b></div><span>持续连接只是省了重复握手；TCP 初始拥塞窗口常只有 1 MSS，数据量大时仍要多个 RTT 才能发完。</span></div>
  </div>

  <div class="sec t">② 一台新机器上网，按这个顺序跑</div>
  <div class="line">
    <span class="st"><b>DHCP</b>要一个 IP</span><i>→</i>
    <span class="st"><b>DNS</b>把域名换成 IP</span><i>→</i>
    <span class="st"><b>ARP</b>换网关的 MAC</span><i>→</i>
    <span class="st"><b>TCP</b>握手到 80</span><i>→</i>
    <span class="st"><b>HTTP</b>取网页</span>
  </div>`;
  save(OUT + 'app-19-doubts.html', card({
    pills: [...PILL, '6.6 小结与疑难点'], title: '三个疑问，一句话定论',
    sub: '客户用临时端口、服务器用熟知端口；互联网是路、万维网是车；1.1 也躲不开拥塞窗口',
    strip: ['一句话', ['0–1023', '服务器熟知端口'], ['>1023', '客户临时端口'], ['5 步', '开机上网顺序']],
    style: `
.line{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:16px 18px;
  background:var(--surface);border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow);}
.line .st{display:inline-flex;align-items:baseline;gap:7px;font-size:14.5px;color:var(--ink-2);
  background:var(--surface-2);border:1px solid var(--line);border-radius:999px;padding:7px 14px;}
.line .st b{font-family:var(--mono);font-size:15px;font-weight:900;color:var(--brand-ink);}
.line i{font-style:normal;color:var(--faint);font-weight:900;}`,
    body, foot: '本章疑难点',
  }));
}
console.log('batch4 ok');

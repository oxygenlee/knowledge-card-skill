// 应用层卡片 · 第 3 批（11-15）
import { card, save, FIG, SVG, P, BX, B2, TX, HR, AR, PL, ink } from '../lib/appkit.mjs';

const OUT = 'examples/';
const PILL = [['计算机网络'], ['应用层']];

/* ---------- 11 SMTP 三阶段 ---------- */
{
  const L = 300, R = 900, XC = 294, XS = 906;   // 两条生命线，箭头贴着线走
  const g = [];
  // 三个阶段：外框 y/h、第一条消息的 y、客户在这一段发的命令
  const PH = [
    { name: '① 连接建立', y: 90, h: 91, first: 120, c: 'B', cmds: [['HELO', '报名字']],
      msgs: [['S', '220 服务就绪'], ['C', 'HELO <自己的主机名>'], ['S', '250 认识你了']] },
    { name: '② 邮件传送', y: 195, h: 221, first: 225, c: 'A', cmds: [['MAIL FROM', '发件人'], ['RCPT TO', '收件人'], ['DATA', '开始发正文']],
      msgs: [['C', 'MAIL FROM <发件人>'], ['S', '250 OK'],
        ['C', 'RCPT TO <收件人>'], ['S', '250 有效 / 550 查无此人'],
        ['C', 'DATA'], ['S', '354 开始发，单独一行「.」结束'],
        ['C', '正文（可多行）'], ['S', '250 已收到']] },
    { name: '③ 连接释放', y: 429, h: 65, first: 459, c: 'T', cmds: [['QUIT', '说再见']],
      msgs: [['C', 'QUIT'], ['S', '221 同意关闭']] },
  ];

  // 三个框先画，垫在箭头和文字底下
  PH.forEach((p) => g.push(BX(206, p.y, 794, p.h, { c: p.c, flat: true, sw: 1.2, rx: 14, st: 'var(--line-strong)' })));
  [XC, XS].forEach((x) => g.push(`<path d="M ${x} 82 V 500" style="fill:none;stroke:var(--line-strong);stroke-width:1.2;stroke-dasharray:5 5"/>`));

  PH.forEach((p) => {
    p.msgs.forEach(([who, lab], i) => {
      const y = p.first + i * 26;
      const c = who === 'C' ? 'B' : 'T';
      g.push(who === 'C' ? AR(L, y, R, y, { c, sw: 1.7 }) : AR(R, y, L, y, { c, sw: 1.7 }));
      g.push(TX(600, y - 7, lab, { anchor: 'middle', size: 12.5, w: 800, fill: ink(c) }));
    });
    // 左侧：阶段名 + 这一段的客户命令
    const cy = p.y + p.h / 2;
    const top = cy - (20 + p.cmds.length * 17) / 2 + 5;
    g.push(TX(40, top, p.name, { size: 14, w: 900, fill: ink(p.c) }));
    p.cmds.forEach(([cmd, note], i) => {
      const yy = top + 21 + i * 17;
      g.push(TX(40, yy, cmd, { size: 11.5, mono: true, w: 700, fill: 'var(--ink-2)' }));
      g.push(TX(46 + cmd.length * 6.9, yy, note, { size: 11.5, w: 700, fill: 'var(--muted)' }));
    });
  });

  g.push(B2(240, 36, 108, 44, 'SMTP 客户', '', { c: 'B', ts: 13 }));
  g.push(B2(852, 36, 108, 44, 'SMTP 服务器', '', { c: 'T', ts: 13 }));
  g.push(TX(596, 62, '蓝线：客户发的命令', { anchor: 'end', size: 11.5, w: 800, fill: 'var(--brand-ink)' }));
  g.push(TX(604, 62, '青线：服务器回的应答', { anchor: 'start', size: 11.5, w: 800, fill: 'var(--teal-ink)' }));

  const fig = SVG(1040, 536, P(1040, 536) + g.join(''));
  const body = `
  <div class="sec">① 一次投递的完整对话</div>
  ${FIG(fig, '三个框就是三个阶段；横线的起点决定谁在说话——从左边客户出发的是命令，从右边服务器出发的是应答。数下来客户只主动说 6 句，服务器回 7 句，一问一答从没断过。')}

  <div class="sec t">② 三条硬规矩</div>
  <div class="kvs">
    <div class="k">传输层</div><div class="v">基于 <b>TCP</b>，服务器端口 <b>25</b>；命令和应答全是 ASCII 文本</div>
    <div class="k">不用中转</div><div class="v">发送端与接收端服务器<b>直接建 TCP 连接</b>，不管隔多远、过多少个路由器</div>
    <div class="k">RCPT 的意义</div><div class="v">先逐个验证收件人地址，<b>避免整封长信发完才发现查无此人</b>；一封多收件人就发多条 RCPT</div>
  </div>`;
  save(OUT + 'app-11-smtp.html', card({
    pills: [...PILL, '6.4 电子邮件'], title: 'SMTP：三个阶段，十三条消息',
    sub: '服务器先报 220，客户 HELO 报到，MAIL FROM 与 RCPT TO 填好信封，正文以「.」收尾，QUIT 换 221',
    strip: ['一句话', ['25', 'TCP 端口'], ['220', '服务器先开口'], ['221', '同意关闭']],
    body, foot: 'SMTP',
  }));
}

/* ---------- 12 POP3 与 IMAP ---------- */
{
  const g = [];
  g.push(B2(60, 76, 150, 64, '浏览器', '手机上也能收信', { c: 'M', ts: 15, tc: 'var(--ink)', ds: 12 }));
  g.push(B2(400, 76, 180, 64, '自己的邮件服务器', '收发都归它管', { c: 'T', ts: 15, ds: 12 }));
  g.push(B2(760, 76, 180, 64, '对方的邮件服务器', '只负责收下', { c: 'B', ts: 15, ds: 12 }));
  g.push(AR(216, 108, 394, 108, { c: 'A', sw: 1.9 }));
  g.push(TX(305, 96, 'HTTP', { anchor: 'middle', size: 13, w: 900, fill: 'var(--amber-ink)' }));
  g.push(AR(586, 108, 754, 108, { c: 'B', sw: 1.9 }));
  g.push(TX(670, 96, 'SMTP', { anchor: 'middle', size: 13, w: 900, fill: 'var(--brand-ink)' }));
  g.push(TX(520, 190, '网页版邮箱：浏览器只跟自己的邮件服务器说 HTTP', { anchor: 'middle', size: 13, w: 700, fill: 'var(--ink-2)' }));
  g.push(TX(520, 216, '只有两台服务器之间传信，才轮到 SMTP 出场', { anchor: 'middle', size: 13, w: 700, fill: 'var(--ink-2)' }));
  const fig = SVG(1040, 268, P(1040, 268) + g.join(''));
  const body = `
  <div class="sec">① 两种读取方式</div>
  <div class="cmp">
    <div>维度</div><div class="hh">POP3</div><div class="hh t">IMAP</div>
    <div>端口</div><div><b>110</b>，基于 TCP</div><div><b>143</b>，基于 TCP</div>
    <div>方向</div><div>拉：UA 主动向服务器要信</div><div>拉：同上，但操作都在服务器上做</div>
    <div>信在哪</div><div>下载到本地，两种模式：下载并删除 / 下载并保留</div><div>信留在服务器，能建文件夹、移动、搜索</div>
    <div>能力</div><div>结构简单、功能有限，只管把信拿走</div><div>能只下载首部或某个 MIME 部分，低带宽下省流量</div>
    <div>状态</div><div>不需要记住会话状态</div><div>服务器要维护用户的会话状态</div>
  </div>

  <div class="sec t">② 网页邮箱走的是另一条路</div>
  ${FIG(fig, '同一个人用浏览器收信时，浏览器与自己的邮件服务器之间根本不是 POP3/IMAP，而是 HTTP。')}`;
  save(OUT + 'app-12-pop3-imap.html', card({
    pills: [...PILL, '6.4 电子邮件'], title: 'POP3 与 IMAP：拿走还是留着',
    sub: 'POP3 把信拉到本地（可删可留）；IMAP 把信留在服务器上操作，还能只取首部',
    strip: ['一句话', ['110', 'POP3'], ['143', 'IMAP'], ['HTTP', '网页邮箱用它']],
    body, foot: 'POP3 与 IMAP',
  }));
}

/* ---------- 13 WWW 三标准与 URL ---------- */
{
  const g = [];
  g.push(`<text x="60" y="60" style="font-family:var(--mono);font-size:17px;font-weight:900;fill:var(--ink)"><tspan style="fill:var(--brand-ink)">http://</tspan><tspan>www.cskaoyan.com</tspan><tspan style="fill:var(--amber-ink)">:80</tspan><tspan style="fill:var(--teal-ink)">/bbs/index.html</tspan></text>`);
  g.push(B2(60, 88, 140, 64, 'http', '协议', { c: 'B', ts: 16, ds: 12 }));
  g.push(B2(220, 88, 300, 64, 'www.cskaoyan.com', '主机：域名或 IP', { c: 'B', ts: 15, ds: 12 }));
  g.push(B2(540, 88, 130, 64, ':80', '端口（可省）', { c: 'A', ts: 16, ds: 12, dash: '6 4' }));
  g.push(B2(690, 88, 290, 64, '/bbs/index.html', '路径（可省）', { c: 'T', ts: 15, ds: 12, dash: '6 4' }));
  g.push(HR(60, 176, 980, { dash: '6 5' }));
  g.push(TX(60, 206, 'URL 字符通常不区分大小写；不写端口就是 80，不写路径就是根目录', { size: 13, w: 700, fill: 'var(--ink-2)' }));
  const fig = SVG(1040, 262, P(1040, 262) + g.join(''));
  const body = `
  <div class="sec">① URL 拆成四段</div>
  ${FIG(fig, '实线框是必须有的一段，虚线框是可以省略的一段；省略不等于没有，只是取默认值。')}

  <div class="sec t">② 万维网的三根柱子</div>
  <div class="cols3">
    <div class="px p3"><div class="bhead"><i>URL</i><b>指路</b></div><span>统一资源定位符，让每个文档在万维网上有唯一地址。</span></div>
    <div class="px p1"><div class="bhead"><i>HTTP</i><b>送货</b></div><span>浏览器与服务器之间必须遵守的通信协议，基于 TCP 保证可靠。</span></div>
    <div class="px p2"><div class="bhead"><i>HTML</i><b>排版</b></div><span>超文本标记语言，用标记把文字、声音、图像组织成一页。</span></div>
  </div>`;
  save(OUT + 'app-13-www-url.html', card({
    pills: [...PILL, '6.5 万维网'], title: '万维网：三根柱子，一个地址',
    sub: '协议://主机:端口/路径 —— 端口不写就是 80，路径不写就是根目录，字符不分大小写',
    strip: ['一句话', ['3 标准', 'URL · HTTP · HTML'], ['80', 'HTTP 默认端口'], ['唯一', '每个资源一个 URL']],
    body, foot: '万维网组成与 URL',
  }));
}

/* ---------- 14 HTTP 操作过程 ---------- */
{
  const rows = [
    ['1', '在地址栏敲下网址', '用户动作', 'b'],
    ['2', '把域名解析成 IP', 'DNS · UDP 53', 't'],
    ['3', '和服务器建 TCP 连接', 'TCP 三次握手 · 80', 'b'],
    ['4', '发出 HTTP 请求', 'GET /index.html', 'a'],
    ['5', '服务器回 HTTP 响应', '200 OK + 网页内容', 'a'],
    ['6', '释放 TCP 连接', '四次挥手', 't'],
    ['7', '解析 HTML，再取引用的图片等', '每个资源再来一轮', 'c'],
    ['8', '把页面渲染给用户', '浏览器自己的活', 'b'],
  ];
  const tl = rows.map(([n, t, s, c]) => `
    <div class="item ${c}"><b>${t}</b><span>${s}</span><em>${n}</em></div>`).join('');
  const body = `
  <div class="sec">① 从敲网址到看见页面</div>
  <div class="cols w64">
    <div class="tlx">${tl}
    </div>
    <div class="stack">
      <div class="ly app"><b>应用层</b>DHCP · DNS · HTTP</div>
      <div class="ly tra"><b>传输层</b>UDP 53 · TCP 80</div>
      <div class="ly net"><b>网络层</b>IP · ARP</div>
      <div class="ly lnk"><b>链路层</b>以太网 MAC 帧</div>
    </div>
  </div>`;
  save(OUT + 'app-14-http-flow.html', card({
    pills: [...PILL, '6.5 万维网'], title: '点一个链接，八步走完',
    sub: '先解析域名、再建 TCP 连接、然后一问一答取文档，最后断开连接并渲染页面',
    strip: ['一句话', ['8 步', '从 DNS 到渲染'], ['80', '默认端口'], ['1 次', '每资源一次请求']],
    style: `
.tlx{position:relative;margin:0;padding-left:52px;}
.tlx::before{content:"";position:absolute;left:17px;top:14px;bottom:26px;width:2px;
  background:linear-gradient(180deg,var(--brand),var(--teal) 55%,var(--rose));opacity:.32;}
.tlx .item{position:relative;padding:7px 0 11px;}
.tlx .item em{position:absolute;left:-52px;top:5px;width:34px;height:34px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;font-style:normal;font-family:var(--mono);
  font-size:14px;font-weight:900;background:var(--surface);border:1.4px solid var(--line-strong);color:var(--ink);}
.tlx .item b{display:block;font-size:16px;font-weight:900;color:var(--ink);line-height:1.4;}
.tlx .item span{display:block;font-size:14.5px;color:var(--ink-2);margin-top:1px;}
.tlx .item.b em{border-color:var(--brand);color:var(--brand-ink);background:var(--brand-soft);}
.tlx .item.t em{border-color:var(--teal);color:var(--teal-ink);background:var(--teal-soft);}
.tlx .item.a em{border-color:var(--amber);color:var(--amber-ink);background:var(--amber-soft);}
.tlx .item.c em{border-color:var(--rose);color:var(--rose-ink);background:var(--rose-soft);}
.stack{display:flex;flex-direction:column;gap:10px;}
.stack .ly{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--brand);
  border-radius:12px;box-shadow:var(--shadow);padding:10px 14px;font-size:14.5px;color:var(--ink-2);line-height:1.45;}
.stack .ly b{display:block;font-size:15.5px;font-weight:900;color:var(--ink);margin-bottom:2px;}
.stack .ly.tra{border-left-color:var(--teal);} .stack .ly.tra b{color:var(--teal-ink);}
.stack .ly.net{border-left-color:var(--amber);} .stack .ly.net b{color:var(--amber-ink);}
.stack .ly.lnk{border-left-color:var(--rose);} .stack .ly.lnk b{color:var(--rose-ink);}
`,
    body, foot: 'HTTP 的操作过程',
  }));
}

/* ---------- 15 无连接无状态与 Cookie ---------- */
{
  const g = [];
  g.push(B2(50, 60, 170, 64, '浏览器', 'UA', { c: 'M', ts: 15, tc: 'var(--ink)', ds: 12 }));
  g.push(B2(820, 60, 170, 64, '服务器', '无状态', { c: 'B', ts: 15, ds: 12 }));
  g.push(B2(420, 210, 210, 64, '本地 Cookie 文件', '按域名存识别码', { c: 'T', ts: 15, ds: 12 }));
  g.push(AR(226, 84, 814, 84, { c: 'B', sw: 1.8 }));
  g.push(TX(520, 72, '① 首次请求 GET /index.html', { anchor: 'middle', size: 12.5, w: 700, fill: 'var(--brand-ink)' }));
  g.push(AR(814, 116, 226, 116, { c: 'A', sw: 1.8 }));
  g.push(TX(520, 104, '② 响应里多一行 Set-Cookie: 12345', { anchor: 'middle', size: 12.5, w: 700, fill: 'var(--amber-ink)' }));
  g.push(PL([[150, 128], [150, 242], [414, 242]], { c: 'T', sw: 1.6, dash: '5 4' }));
  g.push(TX(160, 200, '存下来', { size: 12.5, w: 800, fill: 'var(--teal-ink)' }));
  g.push(PL([[636, 242], [905, 242], [905, 128]], { c: 'T', sw: 1.6, dash: '5 4' }));
  g.push(TX(650, 200, '下次自动带上 Cookie: 12345', { size: 12.5, w: 800, fill: 'var(--teal-ink)' }));
  const fig = SVG(1040, 312, P(1040, 312) + g.join(''));
  const body = `
  <div class="sec">① 先说清楚两个词</div>
  <div class="cmp">
    <div>维度</div><div class="hh">无连接</div><div class="hh t">无状态</div>
    <div>说的是</div><div>交换报文前不必先建一条“HTTP 连接”</div><div>服务器不记之前的交互历史</div>
    <div>别搞混</div><div>底层照样用 <b>TCP</b>，TCP 是有连接的</div><div>不是“不响应”，而是每次响应都一样</div>
    <div>好处</div><div>协议简单，服务器不必为每条连接养状态</div><div>更容易支撑大量并发请求</div>
  </div>

  <div class="sec t">② Cookie 把“记性”补上</div>
  ${FIG(fig, '三步：服务器发识别码 → 浏览器按域名存进本地 Cookie 文件 → 之后每次请求自动带上。服务器拿着这个码去数据库翻记录，才认得出「还是刚才那个人」。')}`;
  save(OUT + 'app-15-cookie.html', card({
    pills: [...PILL, '6.5 万维网'], title: '无状态：服务器不记得你',
    sub: 'HTTP 无连接也无状态；Cookie 走三步，让服务器靠一个识别码查库把你认回来',
    strip: ['一句话', ['2 个', '概念：无连接 / 无状态'], ['1 个', '识别码'], ['每轮', '自动带 Cookie']],
    body, foot: 'HTTP 特点与 Cookie',
  }));
}
console.log('batch3 ok');

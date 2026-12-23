// 应用层卡片 · 第 2 批（06-10）
import { card, save, FIG, SVG, P, BX, B2, TX, HR, AR, ink } from '../lib/appkit.mjs';

const OUT = 'examples/';
const PILL = [['计算机网络'], ['应用层']];

/* ---------- 06 DNS 解析全过程 ---------- */
{
  const g = [];
  const lanes = [92, 341, 561, 771, 949];
  const heads = ['主机', '本地域名服务器', '根域名服务器', '顶级域名服务器', '权限域名服务器'];
  lanes.forEach((x, i) => {
    g.push(B2(x - 54, 36, 108, 44, heads[i], '', { c: i === 1 ? 'R' : 'B', ts: 13, tc: i === 1 ? ink('R') : 'var(--ink)' }));
    g.push(`<path d="M ${x} 84 V 404" style="fill:none;stroke:var(--line-strong);stroke-width:1.2;stroke-dasharray:5 5"/>`);
  });
  const steps = [
    [0, 1, '① 查 y.abc.com', 'B', false],
    [1, 2, '② 帮我查一下', 'B', false],
    [2, 1, '③ 去问 .com 服务器', 'A', true],
    [1, 3, '④ 帮我查一下', 'B', false],
    [3, 1, '⑤ 去问 abc.com 服务器', 'A', true],
    [1, 4, '⑥ 帮我查一下', 'B', false],
    [4, 1, '⑦ 它的 IP 是 1.2.3.4', 'A', true],
    [1, 0, '⑧ 结果给你', 'A', true],
  ];
  steps.forEach(([a, b, lab, c, dash], i) => {
    const y = 104 + i * 40;
    const [x1, x2] = [lanes[a], lanes[b]];
    g.push(AR(x1 + (b > a ? 6 : -6), y, x2 + (b > a ? -6 : 6), y, { c, sw: 1.7, dash: dash ? '5 4' : '' }));
    g.push(TX((x1 + x2) / 2, y - 8, lab, { anchor: 'middle', size: 12.5, w: 700, fill: dash ? 'var(--amber-ink)' : 'var(--brand-ink)' }));
  });
  const fig = SVG(1040, 440, P(1040, 440) + g.join(''));
  const body = `
  <div class="sec">① 一次解析的完整报文账</div>
  ${FIG(fig, '实线（蓝）是询问，虚线（琥珀）是回答；每个箭头就是一个独立的 UDP 报文，一问一答永远成对出现。')}

  <div class="sec t">② 三句话收尾</div>
  <div class="kvs">
    <div class="k">报文总数</div><div class="v">最多 <b>8 个 UDP 报文</b> = 4 个查询 + 4 个回答（主机↔本地 1 组，本地↔根 / 顶级 / 权限各 1 组）</div>
    <div class="k">缓存</div><div class="v">每条记录带 <b>TTL</b>，到期失效；主机本地也留一份缓存，命中就从缓存拿，一个报文都不用发</div>
    <div class="k">为什么不用 TCP</div><div class="v">解析可以重复做，丢了再问一次没有副作用，用不着 TCP 的重传和连接开销</div>
  </div>`;
  save(OUT + 'app-06-dns-flow.html', card({
    pills: [...PILL, '6.2 域名系统'], title: '一次解析：最多八个报文',
    sub: '本地问根、问顶级、问权限各一次，加上主机与本地的一问一答 —— 四问四答正好八个',
    strip: ['一句话', ['8 个', 'UDP 报文'], ['4 组', '一问一答'], ['TTL', '缓存到期就重问']],
    body, foot: '域名解析过程',
  }));
}

/* ---------- 07 FTP 两个连接 ---------- */
{
  const g = [];
  const xC = 149, xS = 891;   // 两条生命线的横坐标
  // 两端进程
  g.push(B2(64, 44, 170, 62, '客户', '控制 + 数据 两进程', { c: 'M', ts: 15, tc: 'var(--ink)', ds: 12 }));
  g.push(B2(806, 44, 170, 62, '服务器', '主进程 + 从属进程', { c: 'T', ts: 15, ds: 12 }));
  // 时间轴：竖着往下
  g.push(AR(48, 112, 48, 362, { c: 'M', sw: 1.3, dash: '3 4' }));
  g.push(TX(48, 386, '时间', { anchor: 'middle', size: 12.5, w: 800, fill: 'var(--muted)' }));
  // 两条生命线
  [xC, xS].forEach((x) => g.push(`<path d="M ${x} 106 V 378" style="fill:none;stroke:var(--line-strong);stroke-width:1.3;stroke-dasharray:6 5"/>`));
  // ① 控制连接
  g.push(TX(520, 138, '① 控制连接：命令和应答都走它（服务器 21 号端口）', { anchor: 'middle', size: 13, w: 800, fill: 'var(--brand-ink)' }));
  g.push(AR(xC + 7, 158, xS - 7, 158, { c: 'B', sw: 1.9 }));
  g.push(AR(xS - 7, 176, xC + 7, 176, { c: 'B', sw: 1.9 }));
  g.push(TX(520, 206, '登录、列目录、传文件指令都从这条过 —— 整个会话一直开着', { anchor: 'middle', size: 12.5, w: 600, fill: 'var(--ink-2)' }));
  // ② 数据连接
  g.push(TX(520, 256, '② 数据连接：只搬文件内容（服务器 20 号端口）', { anchor: 'middle', size: 13, w: 800, fill: 'var(--amber-ink)' }));
  g.push(AR(xC + 7, 276, xS - 7, 276, { c: 'A', sw: 1.9 }));
  g.push(AR(xS - 7, 294, xC + 7, 294, { c: 'A', sw: 1.9 }));
  g.push(TX(520, 324, '每传一个文件单独建一条 —— 传完就关，从属进程一起结束', { anchor: 'middle', size: 12.5, w: 600, fill: 'var(--ink-2)' }));
  const fig = SVG(1040, 432, P(1040, 432) + g.join(''));
  const body = `
  <div class="sec">① 两条 TCP 连接，各干各的</div>
  ${FIG(fig, '竖着的两条虚线是两个进程的生命线，往下就是时间流；每条横箭头，就是那一刻从一端发给另一端的一个 TCP 报文。')}

  <div class="sec t">② 控制连接 vs 数据连接</div>
  <div class="cmp">
    <div>维度</div><div class="hh">控制连接</div><div class="hh a">数据连接</div>
    <div>端口</div><div>服务器 <b>21</b>，客户用临时端口</div><div>服务器 <b>20</b>（主动模式）</div>
    <div>传什么</div><div>命令和应答：登录、列目录、传送指令</div><div>文件内容本身</div>
    <div>活多久</div><div>整个会话期间一直打开</div><div>一个文件一次，传完即关</div>
    <div>谁发起</div><div>客户主动连服务器 21</div><div>主动模式由服务器发起，被动模式由客户发起</div>
  </div>`;
  save(OUT + 'app-07-ftp.html', card({
    pills: [...PILL, '6.3 文件传输协议'], title: 'FTP：两条 TCP，各干各的',
    sub: '21 号端口只传命令、20 号端口只搬文件；控制连接全程不关，数据连接用完就断',
    strip: ['一句话', ['21', '控制连接'], ['20', '数据连接'], ['带外', '命令走另一条线']],
    body, foot: 'FTP 的工作原理',
  }));
}

/* ---------- 08 FTP 主动与被动 ---------- */
{
  const g = [];
  const panel = (y0, mode, c, txt1, txt2, dir2) => {
    g.push(BX(44, y0 + 16, 952, 152, { c, dash: '6 4', op: '.6', flat: true }));
    g.push(TX(60, y0 + 42, mode === 'PORT' ? '主动模式 PORT' : '被动模式 PASV', { size: 15, w: 900, fill: ink(c) }));
    g.push(TX(1000, y0 + 42, mode === 'PORT' ? '服务器来找客户' : '客户来找服务器', { anchor: 'end', size: 13, w: 700, fill: 'var(--muted)' }));
    // 两个进程画成左右两列，箭头才落在框边上，不是飘在框下面的空白里
    g.push(B2(62, y0 + 56, 146, 92, '客户', mode === 'PORT' ? '随机本地端口' : '临时端口', { c: 'M', ts: 15, tc: 'var(--ink)', ds: 12 }));
    g.push(B2(834, y0 + 56, 146, 92, '服务器', '21 号端口', { c, ts: 15, ds: 12 }));
    // ① 控制连接：两种模式都一样，客户 → 服务器
    g.push(TX(519, y0 + 74, txt1, { anchor: 'middle', size: 12.5, w: 700, fill: 'var(--brand-ink)' }));
    g.push(AR(214, y0 + 86, 828, y0 + 86, { c: 'B', sw: 1.8 }));
    // ② 数据连接：方向由模式决定
    if (dir2 === 'left') g.push(AR(828, y0 + 118, 214, y0 + 118, { c, sw: 1.8 }));
    else g.push(AR(214, y0 + 118, 828, y0 + 118, { c, sw: 1.8 }));
    g.push(TX(519, y0 + 140, txt2, { anchor: 'middle', size: 12.5, w: 700, fill: ink(c) }));
  };
  panel(20, 'PORT', 'T', '① 客户先连 21 号端口登录', '② 服务器从 20 号端口回来连客户', 'left');
  panel(208, 'PASV', 'A', '① 客户先连 21 号端口登录', '② 客户去连服务器给的那个端口', 'right');
  const fig = SVG(1040, 420, P(1040, 420) + g.join(''));
  const body = `
  <div class="sec">① 两种模式，箭头方向正好相反</div>
  ${FIG(fig, '两种模式的登录段完全一样，差别只在“第二条连接由谁发起”；用哪种由客户的一条命令决定。')}

  <div class="sec t">② 一句话分辨</div>
  <div class="kvs">
    <div class="k">主动 PORT</div><div class="v">客户说“我在这个端口等你”，<b>服务器用 20 号端口主动连过来</b>；客户在防火墙后面时容易被挡</div>
    <div class="k">被动 PASV</div><div class="v">服务器说“我开了个随机端口”，<b>客户主动连过去</b>；穿防火墙更容易</div>
    <div class="k">考场默认</div><div class="v">题目没特别说明时，<b>按主动模式</b>算：数据连接用服务器的 20 号端口</div>
  </div>`;
  save(OUT + 'app-08-ftp-mode.html', card({
    pills: [...PILL, '6.3 文件传输协议'], title: '主动与被动：谁先伸手',
    sub: 'PORT 模式服务器用 20 号端口来找客户；PASV 模式服务器报个端口，客户自己连过去',
    strip: ['一句话', ['PORT', '服务器主动'], ['PASV', '客户主动'], ['决定权', '在客户手里']],
    body, foot: '控制连接与数据连接',
  }));
}

/* ---------- 09 邮件系统组成 ---------- */
{
  const g = [];
  const bx = [40, 300, 560, 820];
  const lb = [
    ['发件人 UA', '撰写、显示、处理邮件', 'M', '邮箱客户端软件'],
    ['发送端邮件服务器', '先进缓存队列等发送', 'B', 'SMTP 客户'],
    ['接收端邮件服务器', '收下存进收件人邮箱', 'B', 'SMTP 服务器'],
    ['收件人 UA', '从邮箱里读出来看', 'M', '邮箱客户端软件'],
  ];
  bx.forEach((x, i) => {
    const [t, d, c, s] = lb[i];
    g.push(B2(x, 96, 170, 68, t, d, { c, ts: 15, ds: 12, tc: c === 'M' ? 'var(--ink)' : undefined }));
    g.push(TX(x + 85, 186, s, { anchor: 'middle', size: 12.5, w: 700, fill: 'var(--muted)' }));
  });
  const gaps = [[210, 296, 'SMTP 推', 'B'], [470, 556, 'SMTP 推', 'B'], [730, 816, 'POP3 拉', 'A']];
  gaps.forEach(([a, b, lab, c]) => {
    g.push(AR(a, 130, b, 130, { c, sw: 1.9 }));
    g.push(TX((a + b) / 2, 116, lab, { anchor: 'middle', size: 12.5, w: 800, fill: ink(c) }));
  });
  g.push(HR(40, 214, 980, { dash: '6 5' }));
  g.push(TX(40, 244, '发信全程“推”：UA 推给服务器，服务器再推给对方的服务器', { size: 13, w: 700, fill: 'var(--ink-2)' }));
  g.push(TX(40, 272, '收信才“拉”：只有读信这一步，是 UA 主动向自己的服务器要', { size: 13, w: 700, fill: 'var(--ink-2)' }));
  const fig = SVG(1040, 320, P(1040, 320) + g.join(''));
  const body = `
  <div class="sec">① 一封信从写到读，走四个节点</div>
  ${FIG(fig, '注意中间这段：两台邮件服务器之间直接建 TCP 连接，不经过任何中转；发送端服务器这时扮演 SMTP 客户。')}

  <div class="sec t">② 三个组成部分</div>
  <div class="cols3">
    <div class="px p3"><div class="bhead"><i>用户代理 UA</i><b>人机接口</b></div><span>Outlook、Foxmail 这类客户端。至少能干三件事：撰写、显示、处理邮件。</span></div>
    <div class="px p1"><div class="bhead"><i>邮件服务器</i><b>双重角色</b></div><span>既能收（当 SMTP 服务器），也能发（当 SMTP 客户）；还要把投递结果告诉发件人。</span></div>
    <div class="px p2"><div class="bhead"><i>两个协议</i><b>推 + 拉</b></div><span>发送用 SMTP（推），读取用 POP3 / IMAP（拉）。发和收用的是两套协议。</span></div>
  </div>`;
  save(OUT + 'app-09-mail-sys.html', card({
    pills: [...PILL, '6.4 电子邮件'], title: '邮件系统：三段路，一推一拉',
    sub: 'UA 推给发送端服务器、服务器再推给接收端；只有读信那一步，是 UA 自己把信拉下来',
    strip: ['一句话', ['3 部分', 'UA + 服务器 + 协议'], ['SMTP', '推（发）'], ['POP3', '拉（收）']],
    body, foot: '电子邮件系统组成',
  }));
}

/* ---------- 10 邮件格式与 MIME ---------- */
{
  const g = [];
  g.push(B2(40, 76, 190, 120, '信封', '由系统自动生成', { c: 'M', ts: 17, tc: 'var(--ink)', ds: 12.5 }));
  g.push(BX(260, 56, 300, 260, { c: 'B' }));
  g.push(TX(410, 84, '内容', { anchor: 'middle', size: 16, w: 900, fill: 'var(--brand-ink)' }));
  g.push(BX(280, 100, 260, 86, { c: 'T' }));
  g.push(TX(410, 128, '首部', { anchor: 'middle', size: 15, w: 900, fill: 'var(--teal-ink)' }));
  g.push(TX(410, 152, 'To · From · Subject', { anchor: 'middle', size: 12.5, w: 700, fill: 'var(--ink-2)' }));
  g.push(TX(410, 170, '一行一个「关键字: 值」', { anchor: 'middle', size: 12.5, w: 600, fill: 'var(--ink-2)' }));
  g.push(BX(280, 200, 260, 96, { c: 'A' }));
  g.push(TX(410, 230, '主体', { anchor: 'middle', size: 15, w: 900, fill: 'var(--amber-ink)' }));
  g.push(TX(410, 254, '用户自由撰写，可以是', { anchor: 'middle', size: 12.5, w: 600, fill: 'var(--ink-2)' }));
  g.push(TX(410, 276, '中文、图片、附件…', { anchor: 'middle', size: 12.5, w: 600, fill: 'var(--ink-2)' }));
  g.push('<path d="M 285 193 H 545" style="fill:none;stroke:var(--rose);stroke-width:1.6;stroke-dasharray:6 4"/>');
  g.push(TX(572, 198, '必空一行', { size: 12.5, w: 900, fill: 'var(--rose-ink)' }));
  const my = [72, 156, 240, 324];
  const mtn = [['非 ASCII 内容', '中文 / 图片 / 附件', 'A'], ['MIME 编码', '转成 7 位 ASCII', 'B'], ['SMTP 传输', '25 号端口，只认 7 位', 'T'], ['对方 MIME 解码', '还原成原来的内容', 'A']];
  mtn.forEach(([t, d, c], i) => g.push(B2(660, my[i], 300, 64, t, d, { c, ts: 15, ds: 12 })));
  for (let i = 0; i < 3; i++) g.push(AR(810, my[i] + 66, 810, my[i + 1] - 4, { c: 'M', sw: 1.6 }));
  g.push(TX(620, 48, '一封邮件 vs 一次 MIME 往返', { size: 13, w: 800, fill: 'var(--muted)' }));
  const fig = SVG(1040, 428, P(1040, 428) + g.join(''));
  const body = `
  <div class="sec">① 邮件由信封和内容两部分组成</div>
  ${FIG(fig, '左边是信的内部结构：内容 = 首部 + 主体，两者用一个空行隔开。右边是 MIME 的存在意义：SMTP 只会搬 7 位 ASCII，别的都得先编码。')}

  <div class="sec t">② 三个必记点</div>
  <div class="kvs">
    <div class="k">地址格式</div><div class="v"><b>收件人邮箱名@邮箱所在主机的域名</b>；邮箱名在同一台邮件服务器上唯一，整个地址才在全网唯一</div>
    <div class="k">必填与选填</div><div class="v"><b>To</b> 必填、<b>From</b> 由系统自动填、<b>Subject</b> 选填；信封由系统从首部里提取生成</div>
    <div class="k">MIME 干了什么</div><div class="v">没有取代 SMTP，只是<b>加编码</b>：新增 5 个首部字段（版本、内容描述、内容标识、传送编码、内容类型）+ 统一格式 + 传送编码机制</div>
  </div>`;
  save(OUT + 'app-10-mail-mime.html', card({
    pills: [...PILL, '6.4 电子邮件'], title: '邮件格式与 MIME：只认 7 位',
    sub: '信封、首部、主体，首部与主体之间空一行；非 ASCII 内容先由 MIME 编码再交给 SMTP',
    strip: ['一句话', ['1 行', '首部与主体之间留空'], ['7 位', 'SMTP 只认 ASCII'], ['5 个', 'MIME 新增首部字段']],
    body, foot: '电子邮件格式与 MIME',
  }));
}
console.log('batch2 ok');

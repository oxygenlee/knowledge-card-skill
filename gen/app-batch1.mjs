// 应用层卡片 · 第 1 批（01-05）
import { card, save, FIG, SVG, P, BX, B2, TX, ND, AR, PL, HR, C, ink, IC } from '../lib/appkit.mjs';

const OUT = 'examples/';
const PILL = [['计算机网络'], ['应用层']];

/* ---------- 01 协议全景 ---------- */
{
  const rows = [
    ['DNS', 'globe', 'B', '53', 'UDP', '把域名翻成 IP：问一次答一次'],
    ['FTP', 'swap', 'T', '21 / 20', 'TCP', '21 管命令、20 搬文件，两条连接'],
    ['SMTP', 'mail', 'A', '25', 'TCP', '把邮件推向对方的邮件服务器'],
    ['POP3', 'inbox', 'A', '110', 'TCP', '把邮件拉回本地；可删可留'],
    ['IMAP', 'list2', 'A', '143', 'TCP', '邮件留在服务器，能建文件夹'],
    ['HTTP', 'win', 'B', '80', 'TCP', '浏览器要网页：一问一答'],
    ['HTTPS', 'lock', 'T', '443', 'TCP', 'HTTP 外面套一层 TLS 加密'],
    ['DHCP', 'plug', 'R', '67 / 68', 'UDP', '开机第一件事：要一个 IP'],
    ['TFTP', 'disk', 'R', '69', 'UDP', '只用 UDP 的简易文件传输'],
  ];
  const g = [];
  rows.forEach(([nm, icon, c, port, tp, desc], i) => {
    const x = 38 + (i % 3) * 328;
    const y = 36 + Math.floor(i / 3) * 138;
    g.push(BX(x, y, 310, 124, { c }));
    g.push(IC(icon, x + 20, y + 20, c));
    g.push(TX(x + 64, y + 46, nm, { size: 17, w: 900, fill: ink(c) }));
    g.push(TX(x + 20, y + 74, desc, { size: 13, w: 600, fill: 'var(--ink-2)' }));
    g.push(TX(x + 20, y + 106, port, { size: 21, w: 900, mono: true, fill: ink(c) }));
    g.push(TX(x + 290, y + 105, tp, { size: 13, w: 800, anchor: 'end', fill: 'var(--muted)' }));
  });
  const fig = SVG(1040, 480, P(1040, 480) + g.join(''));
  const body = `
  <div class="sec">① 九个协议，九个数字</div>
  ${FIG(fig, '读法：名字 → 端口 → 传输层。凡是 20、21、25、80、110、143、443 这类“大数字”，背后都是 TCP 连接。')}

  <div class="sec t">② 三条能反推的规律</div>
  <div class="kvs">
    <div class="k">走 UDP 的</div><div class="v"><b>DNS 53 · DHCP 67/68 · TFTP 69</b> —— 都是“一问一答就完事”，丢了重问一次不心疼</div>
    <div class="k">要登录的</div><div class="v"><b>FTP · SMTP · POP3 · IMAP</b> —— 都要确认“你是谁”，所以必须基于 <b>TCP</b></div>
    <div class="k">服务器先动手的</div><div class="v">只有 <b>FTP 主动模式</b>：服务器用 20 号端口反过来连客户</div>
  </div>`;
  save(OUT + 'app-01-proto.html', card({
    pills: [...PILL, '第 6 章 · 全景'], title: '应用层：九个协议，九个数字',
    sub: '大数字全是 TCP：20 21 25 80 110 143 443；走 UDP 的只有 53、67·68、69',
    strip: ['一句话', ['7 个', '服务用 TCP'], ['3 个', '服务用 UDP'], ['0–1023', '熟知端口']],
    body, foot: '协议全景',
  }));
}

/* ---------- 02 C/S 与 P2P ---------- */
{
  const g = [];
  // 左：C/S
  g.push('<text x="265" y="50" text-anchor="middle" style="font-family:var(--font);font-size:15px;font-weight:900;fill:var(--brand-ink)">C/S：一台常开的服务器</text>');
  g.push(B2(185, 62, 160, 64, '服务器', '一直开着、被动等', { c: 'B' }));
  g.push('<path d="M 60 176 H 470" style="fill:none;stroke:var(--brand);stroke-width:1.6;opacity:.55"/>');
  g.push(AR(265, 176, 265, 130, { c: 'B' }));
  const cx = [88, 206, 324, 442];
  const names = ['客户 A', '客户 B', '客户 C', '客户 D'];
  cx.forEach((x, i) => {
    g.push(B2(x - 48, 218, 96, 50, names[i], '', { c: 'M', ts: 14, tc: 'var(--ink)' }));
    g.push(AR(x, 216, x, 178, { c: 'B', sw: 1.5 }));
  });
  // 右：P2P
  g.push('<text x="775" y="50" text-anchor="middle" style="font-family:var(--font);font-size:15px;font-weight:900;fill:var(--teal-ink)">P2P：谁都可以是服务器</text>');
  const px = [549, 643, 737, 831, 925];
  px.forEach((x) => g.push(B2(x, 150, 76, 58, '节点', '', { c: 'T', ts: 14 })));
  for (let i = 0; i < 4; i++) {
    const a = px[i] + 76, b = px[i + 1];
    g.push(`<line x1="${a + 1}" y1="179" x2="${b - 1}" y2="179" style="stroke:var(--teal);stroke-width:1.7" marker-start="url(#arwT)" marker-end="url(#arwT)"/>`);
  }
  g.push('<text x="775" y="250" text-anchor="middle" style="font-family:var(--font);font-size:14px;font-weight:700;fill:var(--ink-2)">任意两点直连，没有中心节点</text>');
  g.push('<text x="775" y="276" text-anchor="middle" style="font-family:var(--font);font-size:13px;font-weight:600;fill:var(--muted)">下发文件时当客户，供文件时当服务器</text>');
  const fig = SVG(1040, 318, P(1040, 318) + g.join(''));
  const body = `
  <div class="sec">① 两种模型长什么样</div>
  ${FIG(fig, '左图每个客户都只跟服务器说话，客户之间不直接通信；右图节点之间两两直连，同一个节点既下载也上传。')}

  <div class="sec t">② 逐项对照</div>
  <div class="cmp">
    <div>维度</div><div class="hh">C/S 模型</div><div class="hh t">P2P 模型</div>
    <div>角色</div><div>客户请求、服务器响应，位置固定不变</div><div>没有固定角色，一次传输里两种身份都用</div>
    <div>地址</div><div>客户必须事先知道服务器地址</div><div>靠覆盖网发现对等方，谁都不用先知道</div>
    <div>管理</div><div>集中在少数服务器，权限好控</div><div>完全分散，几乎没法统一管理</div>
    <div>扩展性</div><div>差：性能取决于服务器，用户一多就成瓶颈</div><div>好：容量随节点数自然增长</div>
    <div>可靠性</div><div>单点故障影响全局</div><div>单个节点退出，别人照常跑</div>
  </div>`;
  save(OUT + 'app-02-models.html', card({
    pills: [...PILL, '6.1 网络应用模型'], title: 'C/S 与 P2P：谁当服务器',
    sub: 'C/S 里服务器常开、客户先知道地址；P2P 里每个节点下载时当客户、上传时当服务器',
    strip: ['一句话', ['本质', 'P2P 仍是 C/S'], ['瓶颈', 'C/S 在服务器'], ['考场', '看有没有常开的中心']],
    body, foot: '网络应用模型',
  }));
}

/* ---------- 03 域名空间 ---------- */
{
  const g = [];
  // 三段式拆解
  const seg = [['www', '三级域名', 'B'], ['cskaoyan', '二级域名', 'T'], ['com', '顶级域名', 'A']];
  seg.forEach(([t, lab, c], i) => {
    const x = 110 + i * 250;
    g.push(B2(x, 84, 200, 58, t, '', { c, ts: 19, tc: ink(c) }));
    g.push('<text x="' + (x + 100) + '" y="164" text-anchor="middle" style="font-family:var(--font);font-size:13px;font-weight:800;fill:var(--muted)">' + lab + '</text>');
    if (i < 2) g.push('<circle cx="' + (x + 225) + '" cy="113" r="3.5" style="fill:var(--ink)"/>');
  });
  g.push('<path d="M 110 66 H 910" style="fill:none;stroke:var(--line-strong);stroke-width:1.3"/>');
  g.push('<text x="110" y="56" style="font-family:var(--font);font-size:13px;font-weight:800;fill:var(--muted)">整个域名（含点）≤ 255 字符 · 每个标号 ≤ 63 字符</text>');
  // TLD 三类
  g.push(HR(44, 196, 996, { dash: '6 5' }));
  const tld = [
    ['国家顶级域名 ccTLD', 'cn · us · uk', '按国家划分，该国自管', 'B'],
    ['通用顶级域名 gTLD', 'com · org · edu · gov · net', '按机构性质划分', 'T'],
    ['基础结构域名 arpa', 'arpa', '专用于反向解析：IP → 域名', 'A'],
  ];
  tld.forEach(([t, e, d, c], i) => {
    const x = 50 + i * 320;
    g.push(BX(x, 214, 290, 88, { c }));
    g.push(TX(x + 145, 242, t, { anchor: 'middle', size: 15, w: 900, fill: ink(c) }));
    g.push(TX(x + 145, 266, e, { anchor: 'middle', size: 12.5, w: 700, fill: 'var(--ink)', mono: true }));
    g.push(TX(x + 145, 288, d, { anchor: 'middle', size: 12.5, w: 600, fill: 'var(--ink-2)' }));
  });
  const fig = SVG(1040, 344, P(1040, 344) + g.join(''));
  const body = `
  <div class="sec">① 一个域名怎么读</div>
  ${FIG(fig, 'www.cskaoyan.com 从右读是 com → cskaoyan → www，级别由高到低；标号里只许出现字母、数字和连字符。')}

  <div class="sec t">② 上下级靠“授权”串起来</div>
  <div class="kvs">
    <div class="k">顶级域归谁</div><div class="v">全部由 <b>ICANN</b> 管；国家顶级域下的二级域由该国自定，例如 <b>edu.cn</b> 授权给 CERNET</div>
    <div class="k">区 ≠ 域</div><div class="v">域是名字空间的一段，<b>区</b>是实际被授权的管辖范围，<b>区 ≤ 域</b>；一个区里的所有节点必须连通</div>
    <div class="k">谁是“权限”</div><div class="v">每个区至少配 <b>两台</b> 权限（授权）域名服务器，主机必须在所属区的权限服务器上登记</div>
  </div>`;
  save(OUT + 'app-03-dns-name.html', card({
    pills: [...PILL, '6.2 域名系统'], title: '域名：从右往左读',
    sub: 'www.cskaoyan.com —— 最右是顶级域、最左才是主机；每段 ≤63 字符，全名 ≤255',
    strip: ['一句话', ['右 → 左', '级别由高到低'], ['≤63', '每个标号'], ['≤255', '整个域名']],
    body, foot: '层次域名空间',
  }));
}

/* ---------- 04 四类域名服务器 ---------- */
{
  const g = [];
  g.push(B2(40, 56, 130, 52, '主机', '', { c: 'M', ts: 14, tc: 'var(--ink)' }));
  g.push(B2(40, 148, 130, 64, '本地', '域名服务器', { c: 'R', ts: 15, ds: 12 }));
  g.push(AR(105, 110, 105, 144, { c: 'B', sw: 1.6 }));
  g.push(B2(380, 56, 600, 64, '根域名服务器', '13 组集群 · 只知道各个顶级域服务器在哪', { c: 'B', ts: 17, ds: 13 }));
  g.push(B2(430, 152, 500, 64, '顶级域名服务器', '管 .com / .cn 下注册的所有二级域', { c: 'T', ts: 17, ds: 13 }));
  g.push(B2(480, 248, 400, 64, '权限（授权）域名服务器', '管一个区，本区主机名一定能解析出来', { c: 'A', ts: 17, ds: 13 }));
  g.push(AR(680, 122, 680, 150, { c: 'B' }));
  g.push(AR(680, 218, 680, 246, { c: 'T' }));
  g.push(PL([[172, 180], [260, 180], [260, 88], [376, 88]], { c: 'R', dash: '6 4' }));
  g.push('<text x="270" y="76" style="font-family:var(--font);font-size:13px;font-weight:800;fill:var(--rose-ink)">代主机从根问起</text>');
  const fig = SVG(1040, 356, P(1040, 356) + g.join(''));
  const body = `
  <div class="sec">① 四级身份，各自只认一段</div>
  ${FIG(fig, '实线是“下一级是谁”的回答关系；虚线是本地域名服务器代主机发起的查询，它自身不在 DNS 的层级里。')}

  <div class="sec t">② 四个角色，一句话记住</div>
  <div class="cols">
    <div class="px p3"><div class="bhead"><i>根域名服务器</i><b>13 组</b></div><span>全球 13 个，每个都是集群。不管要解析什么，本地服务器先问它，它只回“去找哪个顶级域服务器”。</span></div>
    <div class="px p1"><div class="bhead"><i>顶级域名服务器</i><b>管二级域</b></div><span>管 com、cn 这些域下注册的所有二级域。回答可能是最终 IP，也可能只是下一步该问谁。</span></div>
    <div class="px p2"><div class="bhead"><i>权限域名服务器</i><b>本区必答</b></div><span>一个区一台（实际至少两台），区里每台主机都在它这里登记，所以它一定能给出 IP。</span></div>
    <div class="px p4"><div class="bhead"><i>本地域名服务器</i><b>ISP / 学校</b></div><span>主机上网配置里填的那个 DNS 地址就是它。缓存放在它这里，命中就不用再问出去。</span></div>
  </div>`;
  save(OUT + 'app-04-dns-servers.html', card({
    pills: [...PILL, '6.2 域名系统'], title: '四类域名服务器：一级管一段',
    sub: '根知道顶级在哪、顶级知道权限在哪、权限认得本区每台主机、本地替你跑腿',
    strip: ['一句话', ['13', '个根（集群）'], ['≥2', '每区的权限服务器'], ['4 类', '各管一段']],
    body, foot: '域名服务器',
  }));
}

/* ---------- 05 递归与迭代 ---------- */
{
  const g = [];
  // 左：递归
  g.push('<text x="260" y="48" text-anchor="middle" style="font-family:var(--font);font-size:15px;font-weight:900;fill:var(--brand-ink)">递归：把活整个交出去</text>');
  const names = ['主机', '本地域名服务器', '根域名服务器', '顶级域名服务器', '权限域名服务器'];
  const ys = [56, 134, 212, 290, 368];
  names.forEach((n, i) => g.push(B2(185, ys[i], 150, 44, n, '', { c: i === 0 ? 'M' : 'B', ts: i === 0 ? 14 : 15, tc: i === 0 ? 'var(--ink)' : undefined })));
  for (let i = 0; i < 4; i++) {
    g.push(AR(248, ys[i] + 46, 248, ys[i + 1] - 4, { c: 'B', sw: 1.6 }));
    g.push(AR(272, ys[i + 1] - 2, 272, ys[i] + 44, { c: 'A', sw: 1.6, dash: '5 4' }));
  }
  // 右：迭代
  g.push('<text x="775" y="48" text-anchor="middle" style="font-family:var(--font);font-size:15px;font-weight:900;fill:var(--teal-ink)">迭代：只告诉你下一站</text>');
  g.push(B2(520, 180, 64, 80, '主机', '', { c: 'M', ts: 13, tc: 'var(--ink)' }));
  g.push(B2(620, 56, 110, 356, '本地', '域名服务器', { c: 'T', ts: 16, ds: 12 }));
  const srv = [['根域名服务器', 56, 'B'], ['顶级域名服务器', 196, 'T'], ['权限域名服务器', 336, 'A']];
  g.push(AR(586, 220, 616, 220, { c: 'R', sw: 1.6 }));
  srv.forEach(([n, y, c]) => {
    g.push(B2(850, y, 150, 64, n, '', { c, ts: 14 }));
    g.push(AR(734, y + 24, 846, y + 24, { c: 'T', sw: 1.6 }));
    g.push(AR(846, y + 44, 734, y + 44, { c: 'A', sw: 1.6, dash: '5 4' }));
  });
  const fig = SVG(1040, 452, P(1040, 452) + g.join(''));

  const body = `
  <div class="sec">① 两种走法，差别在“谁接着问”</div>
  ${FIG(fig, '蓝色实线向下是询问，琥珀虚线向上是回答。左图本地服务器只问了一次根，剩下由各级服务器自己接力；右图每次都由本地服务器亲自出马。')}

  <div class="sec t">② 三条结论</div>
  <div class="cmp">
    <div>维度</div><div class="hh">递归查询</div><div class="hh t">迭代查询</div>
    <div>谁出力</div><div>被你问的那台，负责问出最终结果</div><div>问的人自己一站一站跑</div>
    <div>根的压力</div><div>极大，等于把所有活压给根</div><div>小，只回一句“去问谁”</div>
    <div>实践中</div><div>只用在<b>主机 → 本地</b>这一段</div><div>本地 → 根 / 顶级 / 权限，都用它</div>
  </div>`;
  save(OUT + 'app-05-dns-resolve.html', card({
    pills: [...PILL, '6.2 域名系统'], title: '递归与迭代：谁替谁跑腿',
    sub: '主机问本地一定递归；本地问根一贯迭代 —— 一个把活交出去，一个只告诉你下一站',
    strip: ['一句话', ['递归', '问到底'], ['迭代', '指路'], ['8 个', 'UDP 报文最多']],
    body, foot: '域名解析过程',
  }));
}
console.log('batch1 ok');

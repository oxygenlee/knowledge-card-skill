# 示例卡片库

共 **272** 张历史示例卡，按文件名排序。它们覆盖多种题型、版式和结构，适合参考写法与风格。

> 这些卡片是历史上生成的示例，**不是**新卡的默认自检范围；其中部分早期卡片可能不满足最新版严格阈值。新卡请放在 `cards/`，用模板文件起步，并用 `发布.mjs` / 自检脚本检查。

| 文件 | 标题 |
|---|---|
| [app-01-proto.html](app-01-proto.html) | 应用层：九个协议，九个数字 |
| [app-02-models.html](app-02-models.html) | C/S 与 P2P：谁当服务器 |
| [app-03-dns-name.html](app-03-dns-name.html) | 域名：从右往左读 |
| [app-04-dns-servers.html](app-04-dns-servers.html) | 四类域名服务器：一级管一段 |
| [app-05-dns-resolve.html](app-05-dns-resolve.html) | 递归与迭代：谁替谁跑腿 |
| [app-06-dns-flow.html](app-06-dns-flow.html) | 一次解析：最多八个报文 |
| [app-07-ftp.html](app-07-ftp.html) | FTP：两条 TCP，各干各的 |
| [app-08-ftp-mode.html](app-08-ftp-mode.html) | 主动与被动：谁先伸手 |
| [app-09-ftp-type.html](app-09-ftp-type.html) | FTP：先谈类型和格式，再搬字节 |
| [app-09-mail-sys.html](app-09-mail-sys.html) | 邮件系统：三段路，一推一拉 |
| [app-10-mail-mime.html](app-10-mail-mime.html) | 邮件格式与 MIME：只认 7 位 |
| [app-11-smtp.html](app-11-smtp.html) | SMTP：三个阶段，十三条消息 |
| [app-12-pop3-imap.html](app-12-pop3-imap.html) | POP3 与 IMAP：拿走还是留着 |
| [app-13-www-url.html](app-13-www-url.html) | 万维网：三根柱子，一个地址 |
| [app-14-http-flow.html](app-14-http-flow.html) | 点一个链接，八步走完 |
| [app-15-cookie.html](app-15-cookie.html) | 无状态：服务器不记得你 |
| [app-16-http-rtt.html](app-16-http-rtt.html) | 一个对象，几个 RTT |
| [app-17-http-msg.html](app-17-http-msg.html) | HTTP 报文：三段一条 |
| [app-18-proxy.html](app-18-proxy.html) | 代理服务器：把回答存在门口 |
| [app-19-doubts.html](app-19-doubts.html) | 三个疑问，一句话定论 |
| [app-20-rtt-total.html](app-20-rtt-total.html) | 总时延：一个来回一格 |
| [bus-burst.html](bus-burst.html) | 一次缺失要等 17 个周期：1 + 8 + 8 |
| [bus-no-burst.html](bus-no-burst.html) | 无突发传送：8 个总线事务，一共 80 个周期 |
| [cache-access-core.html](cache-access-core.html) | Cache 访问三步：选行 → 验身份 → 取字节 |
| [cache-addr-core.html](cache-addr-core.html) | 主存地址的三段切分：Tag、索引、块内偏移 |
| [cache-map-core.html](cache-map-core.html) | 三种映射的区别：索引指向「行」还是「组」 |
| [cache-map-detail.html](cache-map-detail.html) | Cache 标记阵列：索引位数与 Tag 的算法 |
| [cache-miss-flow.html](cache-miss-flow.html) | Cache 缺失处理：CPU 发起访问，Cache 跑总线 |
| [cache-miss-roles.html](cache-miss-roles.html) | 一次缺失的分工：CPU 发起并等待，Cache 跑总线搬块 |
| [co-01-float-add.html](co-01-float-add.html) | 浮点加减：五步流水，溢出只看阶码 |
| [co-02-float-from-hex.html](co-02-float-from-hex.html) | 浮点数反推：切三段，减 127，补个 1 |
| [co-03-interleave.html](co-03-interleave.html) | 交叉编址：低位提速，高位扩容 |
| [cpu-registers.html](cpu-registers.html) | CPU 里的器件：寄存器分「可见」和「透明」两类 |
| [cpu-two-units.html](cpu-two-units.html) | CPU 的两大部件：控制部件发令，数据通路干活 |
| [critical-section.html](critical-section.html) | 临界资源 vs 临界区：被保护的对象 vs 保护它的代码 |
| [deadlock-avoid.html](deadlock-avoid.html) | 避免死锁：分配前先算一遍安不安全 |
| [deadlock-minres.html](deadlock-minres.html) | 不死锁的最少资源：n(m−1)+1 |
| [deadlock-prevent-vs-avoid.html](deadlock-prevent-vs-avoid.html) | 预防 vs 避免：改规则，还是改选择 |
| [deadlock-prevent.html](deadlock-prevent.html) | 预防死锁：破坏四个条件里的任意一个 |
| [deadlock-release.html](deadlock-release.html) | 死锁的解除：抢、撤、退 |
| [deadlock.html](deadlock.html) | 死锁：四个必要条件，三种处理策略 |
| [disk-format.html](disk-format.html) | 低级格式化、分区、高级格式化 —— 各自写了什么 |
| [disk-manage.html](disk-manage.html) | 磁盘的管理与固态硬盘：三道工序，一个换代 |
| [disk-sched.html](disk-sched.html) | 六个磁盘调度算法：同一组请求，六种走法 |
| [disk-struct.html](disk-struct.html) | 磁盘的结构：一圈磁道、一段扇区、一个柱面 |
| [dist-code.html](dist-code.html) | 码距：加 1 位校验，凭什么就能查错 |
| [dram-chip-core.html](dram-chip-core.html) | 行缓冲器：一排灵敏放大器，暂存被选中的一整行 |
| [dram-rowbuffer.html](dram-rowbuffer.html) | 行缓冲器：紧贴阵列下沿，装的是被选中的一整行 |
| [ds-01-asl.html](ds-01-asl.html) | 查找与平均查找长度：比较次数按概率加权 |
| [ds-02-seq-search.html](ds-02-seq-search.html) | 顺序查找：哨兵只省越界判断 |
| [ds-03-ordered-seq-search.html](ds-03-ordered-seq-search.html) | 有序表顺序查找：失败也能提前停 |
| [ds-04-binary-search.html](ds-04-binary-search.html) | 折半查找：树高就是最多比较次数 |
| [ds-05-block-search.html](ds-05-block-search.html) | 分块查找：s 取 √n 时 ASL 最小 |
| [ds-06-bst.html](ds-06-bst.html) | 二叉排序树：插入顺序决定形状 |
| [ds-07-bst-delete.html](ds-07-bst-delete.html) | 二叉排序树删除：效率只认树高 |
| [ds-08-avl-rotations.html](ds-08-avl-rotations.html) | 平衡二叉树旋转：只调最小不平衡子树 |
| [ds-09-avl-height.html](ds-09-avl-height.html) | 平衡二叉树：高度由最少结点数封顶 |
| [ds-10-redblack.html](ds-10-redblack.html) | 红黑树：最长路径不超过最短的两倍 |
| [ds-11-btree-def.html](ds-11-btree-def.html) | B树：结点至少半满，高度被两头夹住 |
| [ds-12-btree-ops.html](ds-12-btree-ops.html) | B树：插入靠分裂长高，删除靠借与合并 |
| [ds-13-bplus.html](ds-13-bplus.html) | B+树：关键字全下放到叶，非叶只当索引 |
| [ds-14-hash-func.html](ds-14-hash-func.html) | 散列函数四种构造：除留余数最常用 |
| [ds-15-linear-probe.html](ds-15-linear-probe.html) | 线性探测：表尾回绕，堆积越积越长 |
| [ds-16-chaining.html](ds-16-chaining.html) | 拉链法与装填因子：ASL 当场数 |
| [ds-17-sort-stability.html](ds-17-sort-stability.html) | 排序稳定性：相等元素次序不变 |
| [ds-18-insert-sort.html](ds-18-insert-sort.html) | 直接插入排序：前面有序，插一个扩一格 |
| [ds-19-binsert-sort.html](ds-19-binsert-sort.html) | 折半插入排序：比较省了，移动没省 |
| [ds-20-shell-sort.html](ds-20-shell-sort.html) | 希尔排序：缩小增量，组内插入排序 |
| [ds-21-bubble-sort.html](ds-21-bubble-sort.html) | 冒泡排序：一趟浮一个最值 |
| [ds-22-quick-sort-v2.html](ds-22-quick-sort-v2.html) | 快速排序：一趟钉死一个枢轴 |
| [ds-22-quick-sort.html](ds-22-quick-sort.html) | 快速排序：划分让枢轴一次归位 |
| [ds-23-select-sort.html](ds-23-select-sort.html) | 简单选择排序：比较次数与初态无关 |
| [ds-24-heap-sort.html](ds-24-heap-sort.html) | 堆排序：顶上换堆底，余下再下沉 |
| [ds-25-heap-insert-delete.html](ds-25-heap-insert-delete.html) | 堆的插入删除：建堆是 O(n) |
| [ds-26-merge-sort.html](ds-26-merge-sort.html) | 归并排序：⌈log₂n⌉ 趟并一个有序表 |
| [ds-27-radix-sort.html](ds-27-radix-sort.html) | 基数排序：按位分配收集，不比关键字 |
| [ds-28-counting-sort.html](ds-28-counting-sort.html) | 计数排序：数次数、累加成位置 |
| [ds-29-internal-sort-compare.html](ds-29-internal-sort-compare.html) | 内部排序总比较：只有归并既快又稳 |
| [ds-30-external-merge-sort.html](ds-30-external-merge-sort.html) | 外部排序：少一趟，就少读一遍全表 |
| [ds-31-loser-tree.html](ds-31-loser-tree.html) | 败者树：根记冠军，内部结点记败者 |
| [ds-32-replacement-selection.html](ds-32-replacement-selection.html) | 置换-选择：段长不再看内存大小 |
| [ds-33-optimal-merge-tree.html](ds-33-optimal-merge-tree.html) | 最佳归并树：短段先归并，虚段补满叉 |
| [file-comic.html](file-comic.html) | 同一个 inode，两次打开：五格连环画 |
| [file-fcb-inode.html](file-fcb-inode.html) | 目录、FCB、inode：谁装名字，谁装元数据 |
| [file-freespace.html](file-freespace.html) | 空闲空间怎么管：四张表，一条链 |
| [file-fs-components.html](file-fs-components.html) | 文件系统到底由什么组成 |
| [file-fs-types.html](file-fs-types.html) | 四种文件系统：骨架不一样，找块的路子就不一样 |
| [file-inode-vs-index.html](file-inode-vs-index.html) | inode 与索引块：一个身份证，一个小本本 |
| [file-logical.html](file-logical.html) | 文件是什么，用户怎么看待它 |
| [file-ops-dir.html](file-ops-dir.html) | 目录能做的六件事 |
| [file-ops.html](file-ops.html) | 文件的基本操作：五个动词，两张表 |
| [file-partition.html](file-partition.html) | 磁盘到文件系统：中间隔了三道工序 |
| [file-physical.html](file-physical.html) | 文件在磁盘上怎么放：连续、链接、索引 |
| [file-protect.html](file-protect.html) | 文件的访问，到底被谁限制 |
| [file-refcount.html](file-refcount.html) | 硬链接与软链接：同一张 inode 图上的两条路 |
| [file-rwseek.html](file-rwseek.html) | 读、写、定位：指针到底怎么走 |
| [file-share.html](file-share.html) | 文件共享与保护：指过去，还是记路径 |
| [file-syscall.html](file-syscall.html) | open / read / close：请求在几张表之间怎么走 |
| [file-vfs.html](file-vfs.html) | 虚拟文件系统 VFS：上层一套接口，下层各自实现 |
| [file-vfs2.html](file-vfs2.html) | VFS 怎么干活：三大特点，两个三步 |
| [flash-nand.html](flash-nand.html) | 固态硬盘 SSD：408 是这么讲的 |
| [hyperthreading.html](hyperthreading.html) | 超线程（SMT）：复制线程上下文，共享执行部件 |
| [interleave4-ratio.html](interleave4-ratio.html) | 四体低位交叉：一轮最少 = 占用最多的那个体 × T |
| [interrupt-types.html](interrupt-types.html) | 中断分类：内中断跟指令有关，外中断无关 |
| [io-api.html](io-api.html) | I/O 的两层接口：上面给程序员，下面给厂商 |
| [io-buffer.html](io-buffer.html) | 缓冲区管理：快慢设备之间的减速带 |
| [io-bus-lines.html](io-bus-lines.html) | I/O 总线：凡是“内容”都走数据线 |
| [io-channel.html](io-channel.html) | 通道控制方式：CPU 只发一条命令，剩下它自己跑 |
| [io-control.html](io-control.html) | 四种 I/O 控制方式：谁在搬数据 |
| [io-controller.html](io-controller.html) | 设备控制器：CPU 和硬件之间的翻译官 |
| [io-devalloc.html](io-devalloc.html) | 设备的分配与回收：四张表，一条链 |
| [io-devidx.html](io-devidx.html) | 设备独立性软件：管「与硬件无关」的那一半 |
| [io-devtables.html](io-devtables.html) | 四张表到底装什么：SDT / DCT / COCT / CHCT |
| [io-dma.html](io-dma.html) | DMA 控制器：让数据绕开 CPU 的那套硬件 |
| [io-interface.html](io-interface.html) | I/O 接口：数据、状态、控制 三个端口各管一件事 |
| [io-scanf.html](io-scanf.html) | scanf(&quot;%c&quot;, &amp;d) 按下回车之后，系统做了什么 |
| [io-spooling.html](io-spooling.html) | 脱机与假脱机：让 CPU 别去等慢设备 |
| [isa-core.html](isa-core.html) | ISA：规定“能做什么”，不规定“怎么做” |
| [job-vs-process.html](job-vs-process.html) | 作业 vs 进程：用户看是作业，系统看是进程 |
| [mem-2level.html](mem-2level.html) | 两级页表：为什么非得分成两级 |
| [mem-addr-handshake.html](mem-addr-handshake.html) | 程序以为的地址，不是真正的地址 |
| [mem-addr.html](mem-addr.html) | 重定位：静态与动态，贯穿整章 |
| [mem-algo.html](mem-algo.html) | 动态分区算法：四种挑法 |
| [mem-alloc.html](mem-alloc.html) | 页面分配策略：给每个进程分几块 |
| [mem-bits.html](mem-bits.html) | 访问位：谁置 1，谁清 0 |
| [mem-cache-tlb.html](mem-cache-tlb.html) | 一次访存，地址被切了几刀 |
| [mem-capacity.html](mem-capacity.html) | 虚拟内存有多大（以及它不是 Cache） |
| [mem-contig.html](mem-contig.html) | 连续分配：三种方式，两种碎片 |
| [mem-cross-course.html](mem-cross-course.html) | 一次访存的完整链路：从虚拟地址到数据 |
| [mem-hierarchy.html](mem-hierarchy.html) | 存储层次：越靠近 CPU，越快越小越贵 |
| [mem-image.html](mem-image.html) | 进程的内存映像：七层，各有各的住户 |
| [mem-intro.html](mem-intro.html) | 内存管理：四件事，一个都不少 |
| [mem-link.html](mem-link.html) | 定位的时机：编译 · 装入 · 运行 |
| [mem-mmap.html](mem-mmap.html) | 内存映射文件：把文件挂进地址空间 |
| [mem-pagefault.html](mem-pagefault.html) | 一次缺页，走完七个步骤 |
| [mem-pagetable.html](mem-pagetable.html) | 页表的查询：两条流程，差一个快表 |
| [mem-paging.html](mem-paging.html) | 基本分页：页、页框、页表 |
| [mem-pgvsseg.html](mem-pgvsseg.html) | 分页 vs 分段：六个轴 |
| [mem-reclaim-case.html](mem-reclaim-case.html) | 回收一个分区：一道真题走完 |
| [mem-reclaim.html](mem-reclaim.html) | 动态分区：回收时看邻居是谁 |
| [mem-replace.html](mem-replace.html) | 页面置换算法：踢谁出去 |
| [mem-seg.html](mem-seg.html) | 基本分段：按程序的逻辑结构切 |
| [mem-segpage.html](mem-segpage.html) | 段页式：先分段，段内再分页 |
| [mem-shared-seg.html](mem-shared-seg.html) | 共享段：一份内容，两个进程指过去 |
| [mem-sharedseg-link.html](mem-sharedseg-link.html) | 共享段怎么查：段表项里的那一跳 |
| [mem-vm.html](mem-vm.html) | 虚拟内存：不用一次全装进来 |
| [mem-vs-ssd.html](mem-vs-ssd.html) | 内存芯片和 SSD，到底差在哪 |
| [mem-wss.html](mem-wss.html) | 驻留集 vs 工作集：装着的 和 要用的 |
| [microinstr-format.html](microinstr-format.html) | 微指令格式：拿字长换并行度的三种取舍 |
| [mmu-core.html](mmu-core.html) | MMU 内存管理单元：把虚拟地址换成物理地址的硬件 |
| [mutex-check-first.html](mutex-check-first.html) | 双标志先检查法：先看后锁，两个一起进 |
| [mutex-hw.html](mutex-hw.html) | 硬件互斥三招：关中断 · TestAndSet · Swap |
| [mutex-layers.html](mutex-layers.html) | 互斥的三层实现：软件绕、硬件焊、OS 让你睡 |
| [mutex-lock.html](mutex-lock.html) | 互斥锁：加锁进、解锁出，抢不到时两种等法 |
| [mutex-map.html](mutex-map.html) | 互斥四层：软件 → 硬件 → 互斥锁 → 信号量 |
| [mutex-peterson.html](mutex-peterson.html) | Peterson 算法：主动让权，四个里唯一对的 |
| [mutex-set-first.html](mutex-set-first.html) | 双标志后检查法：先锁后看，两个都进不去 |
| [mutex-single.html](mutex-single.html) | 单标志法：轮流用，谁不进来谁就被卡住 |
| [mutex-summary.html](mutex-summary.html) | 软件互斥四法：先看后锁都会进，先锁后看都进不去 |
| [net-80211-addr.html](net-80211-addr.html) | 802.11 四地址：信封上写谁 |
| [net-80211-frame.html](net-80211-frame.html) | 802.11 帧：跟以太网差在哪 |
| [net-80211-frames.html](net-80211-frames.html) | 802.11 三类帧：谁进网，谁带货 |
| [net-aloha.html](net-aloha.html) | 随机访问：ALOHA 与 CSMA |
| [net-arp.html](net-arp.html) | ARP：把 IP 换成 MAC，只换下一跳 |
| [net-backoff.html](net-backoff.html) | 二进制指数退避 |
| [net-bgp.html](net-bgp.html) | BGP：不找最优，只找一条能到的路 |
| [net-cdca.html](net-cdca.html) | CSMA/CD 与 CSMA/CA 的对比 |
| [net-cdm.html](net-cdm.html) | 码分复用 CDM |
| [net-cidr.html](net-cidr.html) | CIDR 无分类编址 |
| [net-csmaca.html](net-csmaca.html) | CSMA/CA 协议 |
| [net-csmacd.html](net-csmacd.html) | CSMA/CD 协议 |
| [net-datagram.html](net-datagram.html) | 数据报与虚电路 |
| [net-devices.html](net-devices.html) | 中继器与集线器：只会「整形再生」，不会「筛选」 |
| [net-dhcp.html](net-dhcp.html) | DHCP 动态主机配置 |
| [net-encap.html](net-encap.html) | 数据封装：一层套一层，头加在哪 |
| [net-encoding.html](net-encoding.html) | 五种编码：只看「位中间变不变」 |
| [net-error.html](net-error.html) | 差错控制：能「发现」和能「改好」是两回事 |
| [net-eth-name.html](net-eth-name.html) | 以太网代号：三段读完就是参数 |
| [net-flow.html](net-flow.html) | 流量控制与可靠传输 |
| [net-framing.html](net-framing.html) | 组帧：怎么让接收方知道「帧从哪开始、到哪结束」 |
| [net-gbn.html](net-gbn.html) | 后退 N 帧协议 GBN |
| [net-hdlc.html](net-hdlc.html) | HDLC 与 PPP 对比 |
| [net-icmp.html](net-icmp.html) | ICMP 网际控制报文 |
| [net-ipaddr-special.html](net-ipaddr-special.html) | 特殊用途的 IP 地址 |
| [net-ipclass.html](net-ipclass.html) | IP 地址的五类 |
| [net-ipv4.html](net-ipv4.html) | IPv4 数据报 |
| [net-ipv6-addr.html](net-ipv6-addr.html) | IPv6 地址：128 位拆成 8 组 |
| [net-ipv6-header.html](net-ipv6-header.html) | IPv6 首部：固定 40 字节 |
| [net-mac-div.html](net-mac-div.html) | 信道划分介质访问控制 |
| [net-macframe.html](net-macframe.html) | 以太网 MAC 帧 |
| [net-media.html](net-media.html) | 传输介质：绞合、屏蔽、全反射 |
| [net-mobileip.html](net-mobileip.html) | 移动 IP：地址不动，路径跟着人走 |
| [net-modulation.html](net-modulation.html) | 调制：把比特「载」到正弦波上 |
| [net-mtu-frag.html](net-mtu-frag.html) | MTU 与分片：链路定上限，网络层动刀 |
| [net-multicast.html](net-multicast.html) | IP 多播：一份分组，只在分叉处复制 |
| [net-nat.html](net-nat.html) | NAT：一个公网地址换下整个内网 |
| [net-osi-compare.html](net-osi-compare.html) | OSI 七层、TCP/IP 四层、教学五层 —— 怎么对上 |
| [net-osi-layers.html](net-osi-layers.html) | OSI 七层：每一层到底能干什么 |
| [net-osi.html](net-osi.html) | OSI 七层：一层加一个「信封」 |
| [net-ospf.html](net-ospf.html) | OSPF：人人一张全网图，各算各的最短路 |
| [net-rip.html](net-rip.html) | RIP：跳数说了算，16 就是不可达 |
| [net-route-3proto.html](net-route-3proto.html) | RIP、OSPF、BGP：各占一格，各算一路 |
| [net-route-algo.html](net-route-algo.html) | 路由算法：局部报数，全局画图 |
| [net-route-hier.html](net-route-hier.html) | 分层路由：域内算最短，域间讲策略 |
| [net-route-static-dyn.html](net-route-static-dyn.html) | 静态 vs 动态：谁在给路由器算路 |
| [net-router.html](net-router.html) | 路由器：两个平面，干三层的活 |
| [net-sdn.html](net-sdn.html) | SDN 软件定义网络 |
| [net-sendflow.html](net-sendflow.html) | 数据怎么发出去 |
| [net-sr.html](net-sr.html) | 选择重传协议 SR |
| [net-subnet-bisect.html](net-subnet-bisect.html) | 子网二分法：切一半、拿一半、接着切 |
| [net-subnet.html](net-subnet.html) | 子网划分 |
| [net-sw.html](net-sw.html) | 停止等待协议 S-W |
| [net-switch.html](net-switch.html) | 以太网交换机 |
| [net-tcp-congest.html](net-tcp-congest.html) | 拥塞控制管网络，流量控制管对方 |
| [net-tcp-connect.html](net-tcp-connect.html) | 三次握手：每句话换来一个确认 |
| [net-tcp-fastrecovery.html](net-tcp-fastrecovery.html) | 快恢复：不必退回起点 |
| [net-tcp-feature.html](net-tcp-feature.html) | TCP 的五个特点，条条带代价 |
| [net-tcp-flow.html](net-tcp-flow.html) | 流量控制：接收方用窗口踩刹车 |
| [net-tcp-header.html](net-tcp-header.html) | TCP 首部：20 字节，六个控制位 |
| [net-tcp-puzzles.html](net-tcp-puzzles.html) | 六个疑难点，一句话定论 |
| [net-tcp-release.html](net-tcp-release.html) | 四次挥手：两个方向各关一次 |
| [net-tcp-retrans.html](net-tcp-retrans.html) | 两种重传：等超时，还是数三个 ACK |
| [net-tcp-seq.html](net-tcp-seq.html) | 序号按字节编，确认号要下一个 |
| [net-tcp-slowstart.html](net-tcp-slowstart.html) | 慢开始：慢在起点，快在翻倍 |
| [net-token.html](net-token.html) | 令牌环协议 |
| [net-trans-port.html](net-trans-port.html) | 端口：16 位、本地有效、TCP/UDP 各一套 |
| [net-trans-role.html](net-trans-role.html) | 传输层：服务的是进程，不是主机 |
| [net-trans-tcpudp.html](net-trans-tcpudp.html) | TCP 与 UDP：一个补窟窿，一个只送信 |
| [net-trans-wellknown.html](net-trans-wellknown.html) | 熟知端口：八堆用途，十二个数字 |
| [net-udp-check.html](net-udp-check.html) | UDP 检验和：先借 12 字节假头 |
| [net-udp-header.html](net-udp-header.html) | UDP 数据报：8 字节四个字段 |
| [net-udp-why.html](net-udp-why.html) | UDP：只干三件事，所以快 |
| [net-vlan.html](net-vlan.html) | VLAN 虚拟局域网 |
| [net-wan-base.html](net-wan-base.html) | 广域网 |
| [net-wan.html](net-wan.html) | PPP 协议 |
| [oneway.full.html](oneway.full.html) | 单行线：完整解析（答案 B） |
| [oneway.interleave.html](oneway.interleave.html) | 一个进程顺序，两个进程交错 |
| [os-big-vs-micro.html](os-big-vs-micro.html) | 大内核 vs 微内核：一次系统调用要穿几次态边界 |
| [os-history.html](os-history.html) | OS 三大类：批处理拼吞吐，分时拼交互，实时拼及时 |
| [os-instr.html](os-instr.html) | 指令分三档：特权碰硬件、普通动数据、陷入管换态 |
| [os-interrupt.html](os-interrupt.html) | 中断处理全流程：硬件三步打底，软件七步分三段 |
| [os-layered.html](os-layered.html) | 分层结构：单向依赖 —— 好换层，但不灵活 |
| [os-modular.html](os-modular.html) | 模块化：模块能互相调，但全都住在核里 |
| [os-privilege.html](os-privilege.html) | 用户态和内核态：换态只有一条路，叫中断 |
| [os-structure.html](os-structure.html) | OS 的四种结构：分层、模块化、宏内核、微内核 |
| [os-switch.html](os-switch.html) | 只有中断返回，才把 CPU 交回用户态 |
| [os-trap.html](os-trap.html) | 陷入指令 trap：唯一能在用户态“主动换态”的指令 |
| [polar-arc-vs-chord.html](polar-arc-vs-chord.html) | 微元法：在无穷小尺度上，弧就是直线 |
| [polar-arc.html](polar-arc.html) | 极坐标弧长：一个微元三角形就够了 |
| [polar-radian.html](polar-radian.html) | 弧度制：角度是个纯数字，所以 ρ·dθ 是长度 |
| [polar-rightangle.html](polar-rightangle.html) | 极坐标的两个方向天生垂直：切线垂直于半径 |
| [proc-ipc.html](proc-ipc.html) | 进程间通信：三条路走得通，全局变量走不通 |
| [proc-pcb.html](proc-pcb.html) | PCB：进程的"户口本"，进程存在的唯一标志 |
| [proc-segments.html](proc-segments.html) | 进程的四段存储：PCB、正文段、堆段、栈段 |
| [proc-signal.html](proc-signal.html) | 信号：谁发的、怎么处理、哪两个不能自定义 |
| [proc-vs-thread.html](proc-vs-thread.html) | 进程和线程各管什么：资源归进程，调度归线程 |
| [pv-patterns.html](pv-patterns.html) | PV 三种样式：初值就是 1 / 0 / n |
| [rag-usage.html](rag-usage.html) | 资源分配图：怎么检测死锁 |
| [safe-state-parse.html](safe-state-parse.html) | 安全状态判断：一个瓶颈，两条死路 |
| [sched-three-levels.html](sched-three-levels.html) | 三级调度：高级调作业，中级调内存，低级调 CPU |
| [sem-core.html](sem-core.html) | 信号量：一个值 + 一个队列，P 申请 V 释放 |
| [sem-monitor.html](sem-monitor.html) | 管程：一个「同一时刻只能进一个人」的房间 |
| [sem-multipc.html](sem-multipc.html) | 多生产者-多消费者：缓冲区只有 1 格时，一个 plate 就够 |
| [sem-philosopher.html](sem-philosopher.html) | 哲学家进餐：5 个人抢 5 根筷子，怎么才不死锁 |
| [sem-prodcons.html](sem-prodcons.html) | 生产者-消费者：两个 P 的先后，就是死锁的分界线 |
| [sem-rw.html](sem-rw.html) | 读者-写者：第一个读者挡门，最后一个读者开门 |
| [sem-vs-mutex.html](sem-vs-mutex.html) | 信号量 vs 互斥锁：初值 1 的特例，但多了「归属」 |
| [ssd-special.html](ssd-special.html) | 固态硬盘 SSD 专项 |
| [store-units.html](store-units.html) | 芯片的「字」、磁盘的「扇区」、OS 的「页框」 |
| [superscalar-vs-superpipeline.html](superscalar-vs-superpipeline.html) | 超标量与超流水线：并发执行 vs 分时发射 |
| [switch-context.html](switch-context.html) | 切换换什么：换的永远是「私有的」 |
| [sync-pv-vs-monitor.html](sync-pv-vs-monitor.html) | PV 模型 vs 管程：一个靠自觉，一个靠编译器 |

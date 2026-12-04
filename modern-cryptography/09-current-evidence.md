# 附录 B · 密码学公开证据核查

*公开资料核查日期为 2026 年 12 月 3 日（新加坡时间）。*

这一轮消息涉及三类结果。经典算法的渐近界变了，一些原来归在「后量子」旗下的格问题有了新的量子算法，现有公钥密码的量子运行资源估算也在下降。截至核查日，在下列公开资料中没有看到对随机生成的标准规模 RSA-2048、P-256 或 secp256k1 密钥的通用、可独立复核的实际破解。旧尺寸挑战数已有实算。最明确的新例子是 2026 年分解的 896 位挑战数，两项已公布因子可以直接乘回原模数。 [RSA-896 原始公告](https://saweis.net/posts/rsa-896)

## 这轮消息分别证实了什么

| 时间 | 公开结果 | 能据此判断什么 |
| --- | --- | --- |
| 9 月 | Eric Lu 公布 RSA-260 的分解，Stephen Weis 随后公布 RSA-896 的两个因子。 | 862 位和 896 位挑战数被实际分解，AI 分别帮助开发或调度 GPU 计算。这两项提供的是具体实例。 [Cognition 记录](https://cognition.com/blog/factoring-rsa-260) · [Weis 公告](https://saweis.net/posts/rsa-896) |
| 10 月首发，12 月 2 日修订 | Akshima 等人在素域椭圆曲线离散对数上提出新的经典亚指数算法，利用布尔张量收缩结果。Kaarelson 随后报告了同方向的随机算法及 Lean 工件。 | 一般素域 ECDLP 的经典渐近分析有新路径。论文的规模门槛远超部署曲线。 [Akshima 等](https://github.com/bochum-crypto/subexponential-ecdl) · [Kaarelson](https://github.com/kaarelkaarelson/fast-ecdlp) |
| 11 月 24 日收录、28 日修订 | Liu、Zhang、Ren 给出一个带前提的确定性离散对数时间界，涉及素数阶椭圆曲线群及素域乘法群。 | 这是不同于上列随机算法的确定性结果，前提和适用的群都写在定理中。 [IACR ePrint 2026/3020](https://eprint.iacr.org/2026/3020) |
| 11 月 25 日 | Google Research 公开 Cogentic 的整数分解预印本，报告无未经证明的数论假设的 $L_N[1/3,105]$ 最坏情形期望时间界。 | 贡献在于严格证明的渐近阶，公开材料没有给出实际分解 RSA-2048 的实例。 [论文记录](https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/README.md) |
| 11 月 26 日至 12 月 2 日 | 上海交大等团队与跟进作者陆续公开多层下降法的预印本、勘误和改进。 | 讨论的是严格期望时间界中的常数。理解各版的前提是比较结果的一部分。 [团队论文与修订记录](https://github.com/ai4crypt/factoring) · [经典复杂度进阶](10-classical-research.md) |
| 11 月 30 日 | 路透社报道德国 BSI 正在审查 RSA-2048 被破解的说法。 | 可以确认审查发生；报道没有给出可核对的 RSA-2048 分解结果。 [路透社](https://www.reuters.com/business/media-telecom/german-cybersecurity-agency-examines-claim-rsa-2048-encryption-was-cracked-2026-11-30/) |
| 11 月 30 日 | Anthropic 公开四篇格密码论文和形式化材料。主论文提出某些结构化格问题的量子算法，CIRG 给出初评。 | 披露的数学目标是格问题。对 ML-KEM 和 ML-DSA 的现行参数，初评中的成本仍远高于此前已知攻击。 [论文与 Lean](https://github.com/anthropics/formal-math/tree/main/lattices) · [CIRG 初评](https://cirg.org/statements/1/) |
| 12 月 1 日 | 英国 NCSC 发布对上述格论文的评估。 | 该机构认为所发表结果没有实际危及已部署的 ML-KEM、ML-DSA，维持迁移建议。 [NCSC 声明](https://www.ncsc.gov.uk/sites/default/files/2026-12/NCSC-statement-on-recent-post-quantum-cryptography-research_0.pdf) |
| 12 月 2 日 | ONCD、NSA 与 CISA 发布联合声明。同日 NSA 单独发布面向美国国家安全系统的迁移建议。 | 联合声明确认有影响部分在用密码的发现被披露给美方，目前评估无迫切而广泛的威胁。各公告均未公开相关算法、参数或可验证的实例。NSA 的单独公告针对国家安全系统，强调尽快迁移。 [联合声明](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) · [NSA 公告](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) |

讨论谁先受影响，要分别问哪类问题先有新的证明、哪种参数先跑出有效攻击、哪个系统先承受后果。第一项已有时间线，后两项要先确定攻击模型与目标。 [量子资源与系统影响](../connections/02-resource-estimates.md)

## RSA 的新结果好在哪里

令 $N$ 是待分解整数，$b\approx\log_2N$ 是它的位数。常用的亚指数记号为

$$
L_N[\alpha,c] =
\exp\!\big((c+o(1))(\ln N)^\alpha(\ln\ln N)^{1-\alpha}\big).
$$

当 $\alpha=1/3$ 时，指数是 $O(b^{1/3}(\ln b)^{2/3})$。它比线性函数 $cb$ 增长慢，比任何固定倍数的 $\ln b$ 增长快。**亚指数**和**多项式**因此差着一层。实际应用里使用的一般数域筛法已长期采用 $L_N[1/3,(64/9)^{1/3}]$ 的启发式时间描述。新预印本报告的严格上界把 $1/3$ 放到了可以证明的分析中，常数上界是 $105$。前者是启发式模型、后者是图灵机上的渐近上界，两者都不能直接换算成分解某个 2048 位模数的时间。 [数域筛法的综述](https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1993e/art.pdf) · [Cogentic 的定理与模型](https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/README.md)

若公开给出一个预先选定的 2048 位随机 RSA 模数的两个素因子，乘法和素性验证足以核验该实例。要从一个实例推广到正常生成的同规模密钥，还需要了解选样方式、有没有特殊结构、算法的资源消耗、成功率和可重复性。已公开的实算展示了这一点。挑战数名字有两种计量口径，RSA-260 中的 260 是十进制位数，RSA-896 中的 896 是二进制位数。

| 挑战数 | 二进制位数 | 公布的计算 |
| --- | --- | --- |
| RSA-250 | 829 | 2020 年 Boudot 等人公布分解。 [原作者记录](https://members.loria.fr/PZimmermann/records/factor.html) |
| RSA-260 | 862 | 2026 年 Eric Lu 公开分解及 GPU 筛选和线性代数的运行记录。 [Cognition](https://cognition.com/blog/factoring-rsa-260) |
| RSA-896 | 896 | 2026 年 Stephen Weis 公布两个各 448 位的因子，乘积给出原模数。据其报告，分解在 10 天量级完成。 [原始公告](https://saweis.net/posts/rsa-896) |

硬件并行的收益、数域筛法的渐近复杂度、以及部署密钥是否能被恢复，是三项可分别核对的命题。新理论常数如何追到近似 $1.94$，以及这些界用到的分析前提，放在[经典复杂度进阶](10-classical-research.md)中。

## ECC 的新结果跨过的是哪一条线

在阶约为 $2^{256}$ 的理想循环群上，通用 Pollard rho 的生日碰撞规模约为 $2^{128}$ 次群操作。通用群模型只允许通过群运算接口接触对象。有限域椭圆曲线还给出具体坐标，因此一个借助坐标表示的算法并不受同样的通用模型限制。十月论文的切入点正是利用素域和曲线的显式代数表示，以新的计数子程序改进分解关系的搜索。 [通用群下界](https://doi.org/10.1007/3-540-69053-0_18) · [Akshima 等的论文](https://github.com/bochum-crypto/subexponential-ecdl/blob/main/subexponential-ecdl.pdf)

Kaarelson 报告对每个固定 $m$ 的期望时间 $p^{2/m+o(1)}$。这里的大 $p$ 极限随 $m$ 的固定取值理解，保证压过 rho 的尺寸门槛极高，不能把 $m$ 调大后直接代入 256 位估算。Liu 等的 11 月修订版改用确定性算法，在其引用的 Cauchy–Hermite 布尔张量收缩构造下给出 $2^{O(b/\sqrt{\log\log b})}$ 的最坏时间界，其中 $b=\lceil\log_2p\rceil$，并给出空间界。对素数阶曲线和素域乘法群的论述是两个不同的群问题。形式化能帮助核对定理和假设，具体曲线上能跑到哪里还要靠实际成本和实例验证。 [Kaarelson 的复杂度与门槛说明](https://github.com/kaarelkaarelson/fast-ecdlp#readme) · [Liu 等的摘要与版本记录](https://eprint.iacr.org/2026/3020) · [所引用的布尔张量收缩工作](https://github.com/openai/math/blob/main/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf)

以能在公开记录上复核的经典实验为例，研究者确实在一个 112 位素域的曲线上解出了离散对数。这个实证与部署用 256 位曲线分属不同规模。 [Bos、Kleinjung 与 Lenstra 的实验](https://www.joppebos.com/files/noan112.pdf)

## 后量子格论文为什么重要

一种模块格把元素写成多项式向量。环次数 $n$ 决定每个多项式有多少系数，模秩 $k$ 决定向量有多少项。主论文中的量子时间改善依赖这个分解：CIRG 给出的摘要是，忽略输入长度的多项式因子，一类问题的时间形如 $n^{\operatorname{poly}(k)\log n}$，固定 $k$ 时关于 $n$ 是准多项式。ML-KEM 与 ML-DSA 的现行标准固定 $n=256$，提高参数等级时改变的是模秩和其他参数。前者的渐近取极限和后者的工程参数路线是两回事。 [主论文](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf) · [CIRG 初评及脚注](https://cirg.org/statements/1/) · [FIPS 203](https://doi.org/10.6028/NIST.FIPS.203) · [FIPS 204](https://doi.org/10.6028/NIST.FIPS.204)

CIRG 用最小的 ML-KEM-512 与 ML-DSA-44 参数举例。其初估显示，即使按对攻击者有利的假设，$2^{1000}$ 次量子操作也远低于该算法的成本。这个参照仅用于说明量级，精确成本和安全下界需要另行计算或证明。研究价值在于找到了结构化格可以被哪些量子技术利用，为后续改进与异构方案提供了理由。其余论文也包括关于格问题归约的正面理论进展。[(n,k) 与标准参数的代入](11-lattice-research.md)在原理进阶章中展开。 [CIRG 成本说明](https://cirg.org/statements/1/) · [四篇论文的范围](https://github.com/anthropics/formal-math/tree/main/lattices)

## 已经实证失效的旧构造

| 例子 | 实证或标准结论 | 影响的安全目标 |
| --- | --- | --- |
| DES | 56 位有效密钥允许专用硬件穷举。1998 年 EFF 公开过实机。 [EFF 的 DES 记录](https://w2.eff.org/Privacy/Crypto/Crypto_misc/DESCracker/index.html) | 密钥搜索与保密性。 |
| TLS 中的 RC4 | 已知密码流偏差能危及特定重复数据的保密性，IETF 自 2015 年起禁止在 TLS 协商 RC4。 [RFC 7465](https://www.rfc-editor.org/rfc/rfc7465.html) | 对称加密保密性。 |
| SHA-1 | 2017 年公布完整 SHA-1 的碰撞，2020 年公布选定前缀碰撞。这里要区分碰撞、给定摘要的原像和有密钥的认证。 [2017 年论文](https://eprint.iacr.org/2017/190) · [2020 年论文](https://www.usenix.org/conference/usenixsecurity20/presentation/leurent) | 碰撞抗性，以及依赖它的部分签名用途。 |
| SIDH / SIKE | 2022 年 Castryck 与 Decru 公布高效的经典密钥恢复结果。SIDH 公布的辅助点信息和它依赖的同源问题与 ECDSA 的离散对数不同。 [原论文](https://eprint.iacr.org/2022/975) | SIDH 密钥交换与据此实例化的 SIKE。 |

曲线章把同源定义为在两条曲线之间保持无穷远点的非恒定代数映射。它诱导点加法的群同态。SIDH 的公开接口涉及这样的曲线映射及辅助点像，ECDSA 的公开关系则是在固定曲线上给出 $G$ 与 $[d]G$。要评估一个结果覆盖哪些构造，可以从它接收的数学对象和输出目标开始。 [曲线同源、点数与群运算](05-elliptic-curves.md)

## 如何继续更新这张表

一次可核实的进展至少应给出这些信息。

| 字段 | 需要知道的内容 |
| --- | --- |
| 目标 | RSA-2048 的随机模数，某项离散对数挑战，某个标准参数，或某段实现。 |
| 结果 | 已知消息对产生碰撞，一次密钥恢复、可验证的伪造，或只有成本模型。 |
| 假设 | 证明用的是经典计算还是量子电路，允许什么输入分布、预处理和内存。 |
| 成本 | 输入位长、成功率、门数与门深度、误差模型或传统机器的实际时间。 |
| 可复核性 | 独立选取的实例、能验证的输出、论文版本及第三方复核的范围。 |

美国 NIST 在 2026 年 10 月把 IR 8547 定稿。其迁移表对有至少 112 位经典安全强度的若干现用量子脆弱方案给出 2030 年后弃用、2035 年后在相关 NIST 标准和指南下不再允许使用的时间线。特定系统与保密需求有更早的迁移窗口；时间表服务于迁移规划。因此，评估历史流量、证书签名和设备升级时，仍要回到各自的期限和协议角色。 [NIST IR 8547 最终版](https://csrc.nist.gov/pubs/ir/8547/final) · [书内的协议和迁移推导](08-post-quantum.md)

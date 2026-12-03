# 整数分解与曲线离散对数的经典算法

通用群模型的下界、素域椭圆曲线的亚指数算法和数域筛法的启发式时间，可以同时成立。它们分别约束黑箱查询、显式坐标上的位运算和随机性模型下的预估成本。要比较 2026 年的几篇论文，先把这些量写进同一个问题，再看每项结果改动了哪条等式、哪项前提和哪一部分开销。本文按 2026 年 12 月 3 日可查的文本版本讨论。 [公开进展核查](09-current-evidence.md)

## 从随机标号推出平方根下界

令 $G=\langle P\rangle$ 为素数阶 $r$ 的循环群。输入含 $P$ 和 $Q=[x]P$ 的标号，且 $x$ 在 $\mathbb F_r$ 中均匀选取。对每个群元素分配独立于其数学含义的随机唯一标号。算法可以比较所持有的标号，也可以提交手中的标号给加减法接口。先考虑只通过接口获得新标号的模型。这个模型允许不限量地计算标号字节，但同一元素的标号复用之外，标号内容不给曲线坐标或整数代表元。

每个接口输出都可记为形式对象

$$
A_i(X)=a_i+b_iX,\qquad a_i,b_i\in\mathbb F_r .
$$

这来自归纳。单位元是 $0$，$P$ 是 $1$，$Q$ 是 $X$，群加减只做线性组合。将 $X$ 换成真实秘密 $x$ 后，$A_i(x)$ 就是对应群元素相对于 $P$ 的系数。

构造一个模拟接口。它完全忽略 $x$，给每个新出现的形式对象分配一个新随机标号，给完全相同的形式对象复用标号。算法看到模拟标号后仍可自适应提问，整条模拟轨迹却与 $x$ 无关。真实接口和模拟接口可以耦合，直到第一次有两个**不同**形式对象在 $x$ 处相等。对给定的模拟轨迹，每一对这样的对象至多排出一个可能的坏值，因为

$$
A_i(x)=A_j(x)
\ \Longleftrightarrow\
(b_i-b_j)x=a_j-a_i .
$$

若 $b_i=b_j$ 且 $a_i\ne a_j$，等式无解。如果 $b_i-b_j$ 可逆，等式唯一确定 $x$。经过 $t$ 次接口调用，连初始对象至多有 $t+3$ 个记录，故碰撞事件的概率上界是 $\binom{t+3}{2}/r$。模拟接口里的最终猜测与均匀的 $x$ 独立，正确率至多 $1/r$。由耦合和并集界，

$$
\Pr(\text{输出 }x)\ \le\ \frac{1+\binom{t+3}{2}}{r}.
$$

于是若要求某个固定的正成功概率，$t$ 必须为 $\Omega(\sqrt r)$。证明中可以出现自适应算法，因为我们先在与 $x$ 独立的模拟轨迹上数碰撞候选，再对轨迹取期望。一般阶数和编码接口的正式模型请见 Shoup 的结果。 [Shoup，Lower Bounds for Discrete Logarithms and Related Problems](https://www.shoup.net/papers/dlbounds1.pdf)

在实际曲线上，$Q$ 给出的是满足方程的坐标。可以检验坐标的区间，或者把坐标作为域上的方程变量。这两种操作在随机置换标号后都会丢失含义。一个显式曲线算法可以用坐标承载算术约束，并在约束上直接计数。这里变化的是可用的信息和操作。平方根下界仍约束上述黑箱模型。 [有限域曲线和点加法](05-elliptic-curves.md)

## ETH、精确计数与网络规模

常见的确定性 ETH 断言，变量数为 $n$ 的 3-SAT 在最坏情况下不能用 $2^{o(n)}$ 乘输入规模多项式的时间决定。这里 $n$ 是变量数，3 是固定的子句宽度。精确计数问题 #$k$-SAT 要求给出 $k$-CNF 的满足赋值数 $Z$。比较 $Z>0$ 就能解决判定，因此若 #3-SAT 的精确计数可在 $2^{o(n)}$ 时间完成，判定版 ETH 也失败。

OpenAI 论文标注 2026 年 10 月 17 日、10 月 25 日修订。其定理 1.1 对任意固定宽度 $k$ 和 $M$ 个子句，报告确定性的精确计数时间

$$
(n+M)^{O_k(1)}\,2^{O_k(n\log\log n/\sqrt{\log n})},
$$

并给出多项式空间界。固定子句密度 $M\le Dn$ 时，指数改进为 $O_{k,D}(n/\sqrt{\log n})$。这些指数除以 $n$ 趋于零，但仍远大于 $\log n$。该成果触及的是指数时间假说，$P$ 与 $NP$ 的关系仍需多项式时间层面的结论。普通多项式归约也会放大参数，例如把 $n$ 变成 $n^2$，可能耗尽亚指数节省。 [OpenAI，The Exponential Time Hypothesis is False，定理 1.1、附录 D](https://github.com/openai/math/blob/main/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf)

布尔张量网络把相邻局部谓词共用的位放在边上。设边数为 $s$，顶点 $v$ 的入射边集是 $\partial v$，顶点函数是 $T_v\in\{0,1\}$. 收缩值写为

$$
Z=\sum_{z\in\{0,1\}^{s}}\prod_v T_v(z|_{\partial v}).
$$

每个满足所有局部关系的位串对和贡献 1。这种表示还可承载更一般的环值权重。OpenAI 附录 D.1 的定理对满足其二部图、端口数、局部函数可计算性等条件的网络给出 $2^{O(s/\sqrt{\log s})}$ 乘多项式的时间与多项式空间界。一个常用的布尔特例要求每个顶点的度至多 $O(s^{9/10})$，局部谓词描述和求值量为多项式。将一条边用一个相等谓词顶点分成两条，收缩不变，又把图改成二部图。若环选为 $\mathbb Z/2^{s+1}\mathbb Z$，计数落在 $[0,2^s]$，因此模结果足够确定真实计数。 [OpenAI 附录 D.1](https://github.com/openai/math/blob/main/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf) · [Akshima 等，定理 1 与注记 1](https://github.com/bochum-crypto/subexponential-ecdl/blob/de03d4b7e49c94086d2132d87af71a3fbb7b528d/subexponential-ecdl.pdf)

这里适合追问两层规模。验证某个标量 $x$ 的确只有 $b$ 位秘密，但直接展开 $[x]P=Q$ 要串接 $\Theta(b)$ 次点运算。每次点运算的输入输出本身就由 $\Theta(b)$ 个坐标位组成，按这个路线搭出的网络有 $\Theta(b^2)$ 条边。代入收缩上界会出现 $2^{O(b^2/\sqrt{\log b})}$，这个量甚至无法证明快过直接枚举。索引演算法换了计数对象，让收缩引擎只解短关系。 [Akshima 等，§1.3](https://github.com/bochum-crypto/subexponential-ecdl/blob/de03d4b7e49c94086d2132d87af71a3fbb7b528d/subexponential-ecdl.pdf)

## Akshima 等 12 月修订版的两个成本项

原稿首发于 10 月 28 日。12 月 2 日 v1.0 给出一般阿贝尔群的定理，再把它用于任意余因子的素域椭圆曲线和固定亏格的超椭圆曲线 Jacobian。椭圆曲线推论中 $p>3$，$b=\lceil\log_2p\rceil$，基点 $P$ 的阶 $r$ 已知，目标 $Q\in\langle P\rangle$。一般主定理以群和基点的阶已知为条件，椭圆曲线场景可先计算群的阶。论文报告的输出为精确离散对数，时间是经典随机算法的期望界。 [Akshima 等 v1.0，定理 2、4，推论 2 与 §5.3](https://github.com/bochum-crypto/subexponential-ecdl/blob/de03d4b7e49c94086d2132d87af71a3fbb7b528d/subexponential-ecdl.pdf)

把短关系想成 $[u]P+[v]Q=A_1+\cdots+A_m$。每个 $A_i$ 来自一个含约 $|G|^{1/m}$ 个元素的因子基，因子基由坐标标号上的随机哈希阈值选取。单个加法关系可以用 $O(b)$ 条共享位边表示，且最大度受控。于是由 $m$ 项组成的关系有 $O(mb)$ 条边。这里直接利用坐标的作用是提供能紧凑验证的成员资格、点加和因子基条件。这些谓词在随机标号的群黑箱内没有这样的表示。 [Akshima 等 v1.0，§1.3、§4.2 与 §5.1](https://github.com/bochum-crypto/subexponential-ecdl/blob/de03d4b7e49c94086d2132d87af71a3fbb7b528d/subexponential-ecdl.pdf)

许多短关系可以写成一个线性方程组。以素数阶情形为例，设 $\mathbf x$ 记录因子基元素对 $P$ 的离散对数，关系写为 $A\mathbf x=\mathbf u+\xi\mathbf v$。若 $w^{\mathsf T}A=0$，则 $w^{\mathsf T}\mathbf u+\xi\,w^{\mathsf T}\mathbf v=0$。有一个组合使第二个系数非零，就唯一确定 $\xi$。论文用二阶矩保证找到足够关系，并论证随机性如何使消去后的系数可逆。这个论证是必要的，方程个数超过未知数只能保证有线性依赖，不能保证依赖包含想要的未知量。 [Akshima 等 v1.0，§5.1](https://github.com/bochum-crypto/subexponential-ecdl/blob/de03d4b7e49c94086d2132d87af71a3fbb7b528d/subexponential-ecdl.pdf)

Hasse 界给出 $\log_2 |G|=\Theta(b)$。按文章的推导，关系个数及线性代数的开销贡献指数项 $O(b/m)$，一次收缩的代价贡献 $O(mb/\sqrt{\log b})$。平衡两项，

$$
\frac{b}{m}\asymp\frac{mb}{\sqrt{\log b}}
\quad\Longrightarrow\quad
m\asymp(\log b)^{1/4},
\qquad
\mathbb E T=2^{O(b/(\log b)^{1/4})}.
$$

这是一个可在 $b$ 上定量读出的亚指数界。如果基点阶只占群参数很小的一部分，仍要具体比较 $r$ 与 $b$，因为 rho 的基准按 $\sqrt r$ 计算。该论文的渐近时间依赖计数引擎。v1.0 提及独立的 Anthropic 计数结果也能提供相应阶的收缩界。附录 D 形式化了算法正确性与收缩调用界，收缩引擎与端到端时间界另依赖纸面论证。 [Akshima 等 v1.0，§1.2、§5、附录 D](https://github.com/bochum-crypto/subexponential-ecdl/blob/de03d4b7e49c94086d2132d87af71a3fbb7b528d/subexponential-ecdl.pdf)

v1.0 §1.4 用七个因子基做过一组交叉点估算，关系收集开销的二进制对数约为 $b/7+10^7b/\sqrt{\log_2 b}$。与 rho 的 $b/2$ 基线比较，得到 $\log_2 b$ 约为 $10^{15}$。这项估算对编码常数和收缩器的成本敏感，且只是特定实现的理论核算。它说明证明中的 $o(b)$ 降到足够小所需的尺度，也解释了为何不能把渐近改进直接换算成标准 256 位曲线的成本。 [Akshima 等 v1.0，§1.4](https://github.com/bochum-crypto/subexponential-ecdl/blob/de03d4b7e49c94086d2132d87af71a3fbb7b528d/subexponential-ecdl.pdf)

## Kaarelson 的每个固定参数保证

11 月 1 日 v2 的定理 1 对每个固定的整数 $m\ge2$，给定满足 $\lfloor p^{1/m}\rfloor\ge\max(12m,300)$ 的素数 $p>3$，以及非奇异素域曲线上的 $P,Q\in\langle P\rangle$ 所需输入，报告期望时间 $p^{2/m+o(1)}$ 的 Las Vegas 算法。严格的点条件是 $P$ 在曲线上、目标点 $Q\in\langle P\rangle$。允许任意曲线群阶与结构。对 $r$ 与 $p$ 同阶的平方根比较，$m=5$ 已把主指数降到 $2/5$，但 $o(1)$ 的收敛速度依赖 $m$。 [Kaarelson v2，定理 1](https://github.com/kaarelkaarelson/fast-ecdlp/blob/main/v2/paper.pdf)

它沿用 Semaev 的因子基想法，要求短关系中的点满足较小的整数横坐标条件。要保证因子基覆盖足够多的点，论文对**同一条曲线的同构模型**平均。$(x,y)\mapsto(u^2x,u^3y)$ 把曲线参数变成 $(u^4a,u^6b)$，群的数学结构仍相同。与此同时，哪些点被搬进小横坐标区间随 $u\in\mathbb F_p^\times$ 改变。v2 的覆盖定理用这种变化和二阶矩分析给出概率界，处理的是固定曲线上的分解机会。计数和寻找分解构成另一部分定理，依赖局部位约束和相应的形式化收缩引擎。 [Kaarelson v2，定理 2、3 与 §5.3](https://github.com/kaarelkaarelson/fast-ecdlp/blob/main/v2/paper.pdf)

固定 $m$ 的论证允许为每个 $\varepsilon>0$ 选一个算法的参数，然后等 $p$ 足够大，使 $2/m+o(1)<\varepsilon$。若想用同一个算法在输入增长时改变 $m$，还需要对常数和计数时间的增长做统一控制。论文把这个结论单列成定理 7，明写引擎条件 (E) 与网络命题 (N)。v2 的 Lean 工件验证了计数与分解搜索等具体声明。索引演算法形式化中保留了覆盖、群阶及其分解、线性代数成本等命名条件，主定理由相应纸面证明衔接。 [Kaarelson v2，§7–8](https://github.com/kaarelkaarelson/fast-ecdlp/blob/main/v2/paper.pdf) · [形式化说明](https://github.com/kaarelkaarelson/fast-ecdlp/blob/main/v2/README.md)

项目 v2 更新中的一档有保证成本交叉核算给出 $\log_2\log_2p\ge6.292\times10^7$，不同以附加前提换速度的排程给出不同数字。256 位素域的 $\log_2\log_2p$ 约为 8。排程的 Lean 检查覆盖列明的不等式，网络尺寸、基础情形与相应引擎仍按文件所分的证明范围阅读。 [Kaarelson v2，§8、§10 与项目记录](https://github.com/kaarelkaarelson/fast-ecdlp/blob/main/v2/README.md)

## Liu、Zhang、Ren 怎样去掉随机性

IACR ePrint 2026/3020 收录于 11 月 24 日，11 月 28 日修订。定理 1.1 假定 OpenAI 附录 D 的 Cauchy–Hermite 收缩构造。它在统一的确定性多带图灵机模型下给出最坏情形时间和空间界

$$
T=2^{O(b/\sqrt{\log\log b})},\qquad
S=2^{O(b/(\log b)^{1/4})}.
$$

椭圆曲线部分要求**整条曲线的点群为素数阶**，输入基点生成该群。素域乘法群部分给任意 $g,t\in\mathbb F_p^\times$，要判定 $t\in\langle g\rangle$，成立时输出模 $\operatorname{ord}(g)$ 的唯一标准代表。时间界以指定的收缩构造为前提。论文的结论不再使用随机位、GRH 或平滑性启发式。确定性意味着固定输入没有随机运行时可供平均。 [IACR 的版本记录](https://eprint.iacr.org/2026/3020) · [正文定理 1.1](https://opencryptology.org/2026/3020.pdf)

它对因子基的处理可以压缩成一段计算。记 $D=F_1+\cdots+F_m$，$f(x)$ 是元素 $x$ 作为一组因子基元素之和的表示数。二阶矩给出

$$
\left(\sum_x f(x)\right)^2
=\left(\sum_{x\in D} f(x)\right)^2
\le |D|\sum_x f(x)^2.
$$

如果一种确定性选取能使右侧的碰撞数足够小，就能迫使 $D$ 覆盖大半个群。对任意目标 $X$，$D$ 与 $X-D$ 大小相同，若 $2|D|>|G|$，两者必有交点。取交点即知 $X$ 是两个 $D$ 元素之和，因此有一个 $2m$ 项分解。论文用条件期望构造使 $D$ 至少覆盖群的 $7/8$，从而把「随机目标经常有分解」改成统一的确定性保证。 [Liu、Zhang、Ren，定理 3.1](https://opencryptology.org/2026/3020.pdf)

另一个障碍是因子基候选标号的查表顶点。单个地址的长度为 $\Theta(b/m)$，在论文的参数下可超过通用收缩定理的度上限。论文利用所有地址边合计 $\Theta(b)$ 的结构，先把低度算术子网络做部分收缩，同时保留连接查表的边，再对所得表达式作精确收缩与一致性检验。这个步骤说明，拿到一个亚指数引擎后仍须证明自己的网络确实落在引擎允许的实例范围内。 [Liu、Zhang、Ren，§1.3、定理 4.3、§5](https://opencryptology.org/2026/3020.pdf)

对于 $b\to\infty$，$\sqrt{\log\log b}$ 增长慢于 $(\log b)^{1/4}$，所以这里展示的是条件性的**确定性最坏界**，和前面随机期望界各有比较对象。对较小的 $b$ 应另行列出常数、内存、输入范围与可复核实例。

## 数域筛法的 $1/3$ 指数从何而来

令 $N$ 为待分解整数，$b=\lceil\log_2 N\rceil$，此处 $b$ 衡量整数位长。记 $L=\ln N$、$\ell=\ln\ln N$。写 $T(N)\le L_N[\alpha,c]$ 的渐近含义是

$$
\limsup_{N\to\infty}
\frac{\ln T(N)}{L^\alpha\ell^{\,1-\alpha}}\le c .
$$

不同 $\alpha$ 改变指数增长的形状。同一个 $\alpha$ 下的 $c$ 约束最高阶项。比较复杂度界还要读该界是在给定输入上对随机位取期望、对输入分布取平均，还是对每个执行耗时取最坏值。 [Cogentic 预印本，定理 1.1](https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/paper.pdf)

一般数域筛法（GNFS）依赖收集大量平滑关系。$B$-平滑的整数只有不超过 $B$ 的素因子，数域一侧还有对应的素理想关系。作量级分析时，先把考察的值当成大小 $X$ 附近的随机整数，取 $u=\ln X/\ln B$。在相应的平滑数近似范围内，Dickman 函数给出对数概率尺度 $\ln\rho(u)=-(1+o(1))u\ln u$。把候选数值的对数尺度取为 $\ln X=\Theta(L^{2/3}\ell^{1/3})$。待选参数 $0<\gamma<2/3$ 控制因子基大小。设 $\ln B=L^{\gamma}\ell^{1-\gamma}$，则

$$
\begin{aligned}
u&=\Theta\bigl((L/\ell)^{2/3-\gamma}\bigr),\\
\ln u&=(2/3-\gamma)(\ell-\ln\ell)+O(1),\\
u\ln u&=\Theta\bigl(L^{2/3-\gamma}\ell^{1/3+\gamma}\bigr).
\end{aligned}
$$

平滑事件少，收集一条关系所需尝试次数的对数就在 $u\ln u$ 的量级。另一方面，在关系数量与矩阵操作对 $B$ 呈多项式增长的近似下，对数成本为 $\Theta(\ln B)$。前一项缩小需要更大的 $\gamma$，后一项则随 $\gamma$ 增大。平衡这两个量级要令 $2/3-\gamma=\gamma$，得到 $\gamma=1/3$，此时两个 $\ell$ 的指数也都等于 $2/3$。

$$
\ln B\asymp u\ln u\asymp L^{1/3}\ell^{2/3}.
$$

这就推出 $L_N[1/3,O(1)]$ 中的 $1/3$ 尺度。要算出首项常数，还须同时追踪候选数值大小、线性代数和两边同时平滑的概率。标准 GNFS 的 $c=(64/9)^{1/3}\approx1.923$ 来自进一步的启发式分析，其中固定多项式取值的平滑模型有独立的论证要求。 [Lenstra，数域筛法的复杂度](https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1993e/art.pdf) · [Banks、Luca、Shparlinski，关于平滑数的估计](https://www.labmath.uqam.ca/~annales/volumes/29-2/PDF/131-145.pdf)

关系的可得性之外，还有输出有效性。设两个单位满足 $U^2\equiv V^2\pmod N$，且 $U$ 不等于模 $N$ 的 $V$ 或 $-V$。因为 $N\mid (U-V)(U+V)$，$\gcd(U-V,N)$ 若为 1 就会推出 $U\equiv -V$，若为 $N$ 就会推出 $U\equiv V$。因此它必为真因子。仅构造出平方同余还缺少排除平凡符号的概率论证。Lee 与 Venkatesan 已在随机数域筛法上证明一项平方同余的 $L_N[1/3,(64/9)^{1/3}]$ 期望界，针对其指定半素数族推出非平凡输出的界还使用额外猜想。 [Lee 与 Venkatesan，定理 2.1、2.3 与猜想 7.1](https://arxiv.org/abs/1805.08873) · [KeyBreak Part I，§1](https://github.com/ai4crypt/factoring/blob/main/factoring.pdf)

## 两条 11 月分解路线各自保证了什么

**Cogentic，11 月 25 日。** 主定理 1.1 在单一经典概率多带图灵机上给出完整分解。对每个固定 $N\ge2$，期望只对内部随机位取。预印本报告最坏情形期望位时间上界 $L_N[1/3,105]$，并在每条随机带上给出 $L_N[1/3,40]$ 的工作空间上界。算法以概率 1 停机，无错误输出，各素因子和重数可通过素性检验与相乘验证。文章将运行时间论证表述为无额外数论猜想。 [Cogentic，定理 1.1 与注记 1.2](https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/paper.pdf)

该证明瞄准的是 GNFS 启发式分析遗留的困难。它以权重计数代替直接把固定多项式取值当作均匀随机数，随机化两侧的定义多项式，并安排较大素理想经过多级下降逐步落进因子基。关键的一步是控制**条件分布**。下降的下一节点来自上一步已经成功选出的关系，后者会偏向某些素理想。若简单地在每层乘一个平均平滑概率，忽略的偏差会随层数累积。该文构造带权选择和逆向望远镜估计来抵消这类概率损耗，并另外证明代数平方证书与最终真因子的出现概率。 [Cogentic，§1.2、引理 4.6、引理 5.3](https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/paper.pdf)

**KeyBreak Part I，11 月 26 日。** 正文定理 1.1 报告完整分解的无条件 $L_N[1/3,1013]$ 期望位时间界。定理 1.2 在 Dirichlet $L$ 函数的广义黎曼假设（GRH）下给出 $L_N[1/3,2.97]$。输入是任意固定 $N\ge2$，这些时间均包含辅助整数分解成本。文章用同一随机多项式下的关系供应和加权出现频率，控制逐级生成的素理想请求。发布仓库的简述对 $2.97$ 的前提与原文有出入，定理 1.2 明列了 GRH。 [KeyBreak Part I，§1.1–1.2](https://github.com/ai4crypt/factoring/blob/main/factoring.pdf) · [项目记录](https://github.com/ai4crypt/factoring)

**接近启发式常数的后续结果。** Sulmone 11 月 29 日稿给出 $L_N[1/3,1.9431417]$ 的期望位时间，前提含 RH、Dirichlet GRH、修订后的 KeyBreak 分析估计，以及所引用的 Dedekind ζ 函数无零区域结论。KeyBreak 12 月 2 日 Part III 的定理 1.1 在 Dirichlet GRH（含 ζ）下报告 $L_N[1/3,1.943136523798923759]$ 上界，直接输出是每个合数的一个经验证的真因子。对半素数，取商即可得到另一因子。这里的定理 1.2 是限定公共终端因子基、两次剩余量递归补全的排程优化界。其无条件性只约束这组不等式的最优值，算法时间仍须满足定理 1.1 的条件。 [Sulmone，摘要、§3–4](https://hexagonmath.org/pdf/2611.01427v1) · [KeyBreak Part III，定理 1.1–1.2](https://github.com/ai4crypt/factoring/blob/main/factoring_multilevel_1.9431.pdf)

这些分解预印本之间，最先比较的量是 $\alpha$、$c$、是否要数论猜想、输出是完整分解还是真因子、以及所计入的成本。$1.9431365$ 说明在给定条件下，证明中的上界常数接近经典启发式基准。它无法单凭首项常数给出一台机器分解固定模数的工时。实证方面，2026 年 9 月已有 RSA-260（862 位）和 RSA-896（896 位）的公布结果，可直接复核报告中的因子乘积。实算依托已有数域筛法的工程路线，与证明一般输入时间上界的工作并行。 [RSA-260 计算报告](https://cognition.com/blog/factoring-rsa-260) · [RSA-896 计算报告](https://saweis.net/posts/rsa-896) · [证据与范围的对照](09-current-evidence.md)

## 同样的「亚指数」有不同的尺度

| 结果 | 关键量 | 模型与范围 |
| --- | --- | --- |
| 通用离散对数下界 | $\Omega(\sqrt r)$ | 素数阶 $r$ 的群，随机不透明标号，常数成功率所需的经典查询 |
| Akshima 等 v1.0 | $2^{O(b/(\log b)^{1/4})}$ | $b$ 位素域坐标上的随机期望时间，前提为指定收缩算法 |
| Kaarelson v2 固定 $m$ | $p^{2/m+o(1)}$ | 素域曲线，固定 $m$ 及定理的输入范围，Las Vegas 期望时间 |
| Liu、Zhang、Ren | $2^{O(b/\sqrt{\log\log b})}$ | 素数阶素域曲线及素域乘法群，条件性的确定性最坏时间 |
| 九月实际分解与十一月一般分解界 | 实测时间，或 $L_N[1/3,c]$ | 前者是指定整数和硬件的记录，后者按输入规模与假设约束一般算法 |

在密钥级论证中，可复核的离散对数输出满足 $[x]P=Q$，可复核的完整分解输出满足素性与乘积检查。由一次输出过渡到正常生成参数族上的经验能力，还缺具体规模下的可复现实验、耗时、内存和样本说明。量子算法也需回答规模问题，只是成本要从位运算换成逻辑电路、物理纠错与时间。 [量子资源估算](../connections/02-resource-estimates.md)

<div data-mb-exercise="classical-crossover-algebra">

**练习。** 用 Akshima 等 v1.0 给出的近似项 $b/7+10^7b/\sqrt{\log_2 b}$ 对比简化的 rho 指数 $b/2$。只比较这两个式子，前者严格更小时，$\log_2 b$ 要超过多少？256 位素域的该量是多少？

</div>

<div data-mb-solution="classical-crossover-algebra-answer" data-mb-for="classical-crossover-algebra">

**解答。** 消去正因子 $b$ 后，要求 $10^7/\sqrt{\log_2 b}<1/2-1/7=5/14$。所以 $\log_2 b>(14\cdot 10^7/5)^2=7.84\cdot10^{14}$。而 $b=256$ 时 $\log_2b=8$。这只是从预印本的近似式读数，两个实现的实际单位成本、额外项和内存仍需单独核算。

</div>

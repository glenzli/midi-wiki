# 模格密码与准多项式量子算法

同样长的整数向量可以来自不同的代数构造。一个 768 维的向量可以有 768 个直接取模的坐标，也可以由三个次数小于 256 的多项式拼成。后一种表示还规定了怎样乘以 $X$，怎样使不同坐标同步移动。2026 年 11 月 30 日公开的格论文用到了这种额外结构。它的时间上界由多项式次数和模秩分别控制。理解这两个参数，才能把论文的数学增量、标准参数和实际攻击成本放在一起看。[后量子密码基础](08-post-quantum.md) · [Anthropic，主论文](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)

## 从商环到带有约束的线性方程

取 $n=2^a$，令 $R=\mathbb Z[X]/(X^n+1)$，以及 $R_q=R/qR$。因为约化关系是 $X^n=-1$，在系数向量上乘 $X$ 等同于一次带符号的轮换

$$
S(v_0,\ldots,v_{n-1})=(-v_{n-1},v_0,\ldots,v_{n-2}).
$$

于是 $S^n=-I$。乘任意多项式 $u(X)=\sum_{i=0}^{n-1}u_iX^i$ 的矩阵是 $M_u=\sum_i u_i S^i$。显式地，以 $0$ 开始计行列索引，

$$
(M_u)_{ij}=\begin{cases}
u_{i-j},&i\ge j,\\
-u_{n+i-j},&i<j.
\end{cases}
$$

例如 $n=4$ 时，$(1+X)X^3$ 约化为 $X^3-1$，正好得到 $M_{1+X}$ 的最后一列 $(-1,0,0,1)^{\mathsf T}$。一个 $n\times n$ 乘法块由 $n$ 个系数完全决定，各列是首列的带符号轮换。环的运算比普通矩阵乘法有更多约束，这种约束也贯穿密码样本。[Langlois–Stehlé §3.1，旋转矩阵](https://eprint.iacr.org/2012/090.pdf#page=11) · [FIPS 203 §2.4](https://doi.org/10.6028/NIST.FIPS.203)

设公开矩阵 $A\in R_q^{m\times d}$，秘密 $s\in R^d$，误差 $e\in R^m$。公开样本是

$$
(A,b),\qquad b=As+e\pmod q.
$$

展开多项式，得到一个 $mn\times dn$ 的标量矩阵 $\overline A$。整块矩阵含 $mdn$ 个可独立选取的系数，一般的同形标量矩阵则有 $mdn^2$ 个位置。此处 $n$ 是环的次数，$d$ 是秘密所在的模的秩，$m$ 是方程的多项式行数。系数一展开，$R^d$ 的整数格维数为 $dn$。秘密与观测各只有一个多项式时，方程具有单样本 Ring-LWE 的形式。取 $n=1$ 时，乘法块退化为标量。比较不同体制时，仍要给出各自的采样分布与样本数。

以系数的欧氏范数为例，选取 $\overline A$ 和 $b$ 的任意整数提升 $\widetilde A,\widetilde b$，构造

$$
\begin{aligned}
\Lambda_A
&=\{(u,v)\in\mathbb Z^{dn}\times\mathbb Z^{mn}:
              \widetilde A u+v\equiv0\pmod q\},\\
B_A
&=\begin{pmatrix}I_{dn}&0\\-\widetilde A&qI_{mn}\end{pmatrix}.
\end{aligned}
$$

$B_A$ 的整数列组合恰好是 $\Lambda_A$，因为 $v\equiv-\widetilde A u$ 等价于 $v=-\widetilde A u+qw$。因此 $\Lambda_A$ 的维数为 $(d+m)n$，余体积是 $|\det B_A|=q^{mn}$。公开的 $b$ 选择陪集 $(0,\widetilde b)+\Lambda_A$，短的 $(s,e)$ 则落在这个陪集里。也可以从目标 $(0,\widetilde b)$ 找一个邻近的格点，借它得到这个短余量。对不同大小的秘密和误差，用加权范数 $\|(\omega u,v)\|$ 调整两部分在“短”里的权重。后文的 $r=d+m$ 指这个格的模秩，标准表中的秘密秩另用 $d$ 或 $\ell$。[Anthropic，主论文 §9，quotient 与 decoding](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)

这个格对同时作用在全部多项式坐标上的 $S$ 封闭，因为环元素乘以 $X$ 与乘以 $A$ 可交换。格点几何可以携带环结构的信息。欧氏嵌入与模 $q$ 的快速乘法分别使用下面两种坐标。

### 环的欧氏嵌入与模数域中的变换

当 $n$ 是二的幂时，$X^n+1$ 是第 $2n$ 个分圆多项式。设 $\xi_j=\exp(\pi i(2j+1)/n)$，$0\le j<n$，把 $u$ 送到 $(u(\xi_j))_j$ 是这里的标准嵌入。坐标成复共轭对时，用每对的实部和虚部乘 $\sqrt2$ 即可转成实坐标并保留同一欧氏范数。对 $u=\sum_i u_i X^i$，展开平方得到

$$
\sum_{j=0}^{n-1}|u(\xi_j)|^2
=\sum_{i,k}u_i\overline{u_k}\sum_j \xi_j^{i-k}
=n\sum_{i=0}^{n-1}|u_i|^2 .
$$

内层和在 $i=k$ 时等于 $n$，其余情形由等比级数为零。因此这族环的两种欧氏长度只相差 $\sqrt n$。读以嵌入空间定义的高斯宽度或格长度时要对齐这个尺度。 [Langlois–Stehlé §2.1–2.2](https://eprint.iacr.org/2012/090.pdf)

ML-KEM 的数论变换在 $\mathbb F_{3329}$ 内运算。乘法群的阶为 $3328=13\cdot256$，$\zeta=17$ 的阶是 $256$。多项式 $Y^{128}+1$ 的根恰为 $\zeta^{2j+1}$，把 $Y$ 换为 $X^2$ 就得到

$$
X^{256}+1=\prod_{j=0}^{127}\bigl(X^2-\zeta^{2j+1}\bigr).
$$

这些奇次幂的阶都是 $256$，而任意非零平方的阶都整除 $1664$，所以每个二次因子都不可约。由多项式中国剩余定理，一个多项式可唯一表示为对这 $128$ 个互素因子的余式。第 $j$ 个余式是 $a_0+a_1X$，其中乘法采用 $X^2=\zeta^{2j+1}$。例如两份余式相乘后常数项为 $a_0b_0+\zeta^{2j+1}a_1b_1$，一次项系数为 $a_0b_1+a_1b_0$。这说明 FIPS 203 的变换结果为何是成对的系数，以及怎样在变换域按块相乘。标准把二次因子按比特反转次序排列。这里保留的是模 $q$ 的环运算，定义噪声大小时要回到所规定的系数或嵌入坐标。 [FIPS 203 §4.3，式 (4.10)–(4.11)](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf#page=33)

## 平均实例、误差分布与归约的方向

Search-Module-LWE 的典型实例要求在规定的生成分布下由 $(A,b)$ 找到秘密。Decision-Module-LWE 则比较 $(A,As+e)$ 与 $(A,U)$，其中 $U$ 是独立均匀的随机向量。要陈述某个求解器的适用范围，需要给出 $A$ 的分布、秘密和误差的分布、列数、方程数、模数，以及成功概率取平均的对象。标准使用由短种子经算法展开的公开矩阵。论文分析中的均匀矩阵是相应的理想化模型。

### 对偶格和离散高斯的平滑尺度

对满秩欧氏格 $\Lambda=B\mathbb Z^D$，**对偶格**由与每个原格点内积为整数的向量构成。检验 $B$ 的各列即得 $\Lambda^*=B^{-\mathsf T}\mathbb Z^D$。记 $\rho_s(x)=\exp(-\pi\|x\|^2/s^2)$，$\rho_s(S)$ 为在离散集合 $S$ 上的这个权重之和。格或格陪集上的**离散高斯**把点 $x$ 赋予概率 $\rho_s(x)/\rho_s(S)$。给定 $\varepsilon>0$，平滑参数 $\eta_\varepsilon(\Lambda)$ 是使下式成立的最小正数 $s$。

$$
\sum_{w\in\Lambda^*\setminus\{0\}}e^{-\pi s^2\|w\|^2}\le\varepsilon .
$$

对平移 $\Lambda+t$ 使用 Poisson 求和，高斯的傅里叶变换给出

$$
\frac{\det\Lambda}{s^D}\rho_s(\Lambda+t)
=1+\sum_{w\in\Lambda^*\setminus\{0\}} e^{-\pi s^2\|w\|^2}e^{2\pi i\langle w,t\rangle}.
$$

因此当 $s\ge\eta_\varepsilon(\Lambda)$，左边对所有 $t$ 都在 $1\pm\varepsilon$ 内。例如先在 $\mathbb Z$ 上抽离散高斯，再只观测奇偶。偶数与奇数分别是 $2\mathbb Z$ 的两个陪集，取宽度超过 $2\mathbb Z$ 的平滑参数，就能使这两个陪集的质量接近。平滑控制的是这种取模后的分布。 [Micciancio 与 Regev，定义 3.1、引理 4.1](https://cseweb.ucsd.edu/~daniele/papers/Gaussian.pdf)

### 独立短向量问题怎样进入归约

给定 $D$ 维模格 $\Lambda$，$\mathrm{Mod\text{-}GIVP}^{\eta_\varepsilon}_{\gamma}$ 要产出 $D$ 个线性无关格向量，每个长度至多 $\gamma\eta_\varepsilon(\Lambda)$。近似 SIVP 的长度标尺是 $\lambda_D(\Lambda)$，即最小能容纳 $D$ 个线性无关格点的球半径。比较两个问题的近似因子时，要同时比较 $\eta_\varepsilon(\Lambda)$ 和 $\lambda_D(\Lambda)$。

Langlois 与 Stehlé 的定理 4.7 给出从最坏情形 $\mathrm{Mod\text{-}GIVP}^{\eta_\varepsilon}_{\gamma}$ 到平均情形模块 LWE **搜索问题**的量子归约。具体地，给定满足论文误差族 $\Psi_{\le\alpha}$ 的搜索求解器，若它能以不可忽略概率找回秘密，归约便能以高概率求解相应模格上的 $\mathrm{Mod\text{-}GIVP}^{\eta_\varepsilon}_{\gamma}$。论文取 $D=nd$、$\varepsilon=D^{-\omega(1)}$，已知模数 $q$ 的素因子分解，要求 $\alpha q>2\sqrt d\,\omega(\sqrt{\ln n})$，对应的近似因子写为 $\gamma=\sqrt{8Dd}\,\omega(\sqrt{\ln n})/\alpha$。这里 $\omega(g)$ 表示与 $g$ 的比例趋于无穷的渐近量。定理 4.7 中由搜索到判定的另一步还要求 $q$ 为关于 $D$ 的多项式规模的素数且 $q\equiv1\pmod{2n}$。例如模数 $3329$ 在 $n=256$ 时给出 $q\equiv257\pmod{512}$，代入前应核对该步适用的归约。要判断理论能否覆盖某个带离散小噪声、固定模数的标准实例，还要核对噪声族、维数和归约开销。 [Langlois–Stehlé §2.2、§4，尤其定理 4.7 与 4.8](https://doi.org/10.1007/s10623-014-9938-4) · [预印本](https://eprint.iacr.org/2012/090.pdf#page=17)

若研究显著改善了相关最坏情形问题的复杂度上界，原来借助该问题获得的困难性证据就值得重审。这与直接求解平均情形样本是两项工作。前者削弱了某条困难性证据，后者提供了求解器及其适用条件。它们又各自隔着一层“能否以现实成本求出具体标准方案的密钥”。

## 定理 9.1 的条件与时间上界

主论文的定理 9.1 给出了短秘密版的搜索算法。令 $n$ 是二的幂，$r=d+m$，$q$ 是素数。矩阵 $A$ 均匀，$(s,e)$ 的整数系数彼此独立。用 $\sigma$ 统一上界各系数的均方根，用 $B\ge1$ 控制其最大绝对值，即对任一系数 $Z$ 要求 $\mathbb E Z^2\le\sigma^2$ 和 $|Z|\le B\sigma$。另外两条假设是

$$
q^{dm/r}\ \ge\ 2 \bigl(10(\ln n+2)\bigr)^r,\qquad
3\sigma\sqrt{rn}\ \le\ q^{m/r}.
$$

若输入至多 $\beta$ 比特，单次执行以至多

$$
2^{C(r^2\log_2 n+r^4)^2}\,\beta^C
$$

步结束，其中 $C$ 是绝对常数。算法可以返回“失败”，该概率至多 $1/2$。在随机实例 $(A,s,e)$ 的空间中，除去概率质量至多 $13(3/2)^r\ln(2q)\exp(-n/(10B^4))$ 的实例之外，算法只要给出解，给出的就是原始 $(s,e)$。前一项概率约束说的是一次运行，后一项约束说的是实例分布。这两层保证分别决定重复求解的意义和覆盖范围。[主论文 §9.1 定理 9.1、§12.4 证明](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf) · [作者公开的 Lean 命题](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/PaperDefs/P01/PartTwo.lean)

固定 $r$ 时，时间关于 $n$ 的因子是 $2^{O((\log n)^2)}=n^{O(\log n)}$。对任一固定 $c>0$，若 $r\le(\log n)^c$，指数仍由 $\log n$ 的固定次幂控制，也属于准多项式。在固定 $n$ 而提高 $r$ 的序列里，$(r^2\log_2 n+r^4)^2$ 对 $r$ 的依赖依然存在。若再把 $n$ 取成 $1$，使标量坐标占据全部秩，就无法由这个上界得到一般 LWE 的次指数时间。这里的准多项式取决于环次数和模秩如何一起增长。[主论文 §9.6](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf) · [CIRG 初评脚注 1、3](https://cirg.org/statements/1/)

## 过滤、采样和解码怎样接起来

论文用 $\operatorname{nd}(W)=(\det W)^{1/\operatorname{rk}_{\mathbb Z} W}$ 衡量非零子格 $W$ 的密度尺度，$\det W$ 是子格在其张成空间的余体积。它比较的是每一维上的长度尺度。取达到最小 $\operatorname{nd}$ 的最大子格，以正交投影形成商格，再在商格中重复，就得到**典范滤过**。这里的投影有一个格论前提。若 $V=\operatorname{span}_{\mathbb R}W$，将 $W$ 扩为 $V\cap\Lambda$ 称为饱和。真扩张会按有限指数缩小同维余体积，因而达到最小 $\operatorname{nd}$ 的 $W$ 已经饱和。饱和保证 $\Lambda/W$ 无挠，故可在 $W$ 的基后接上商群基的提升，得到 $\Lambda$ 的基。把这些提升投影到 $V^\perp$ 就给出商格的基。按 $V\oplus V^\perp$ 写列矩阵时，求块三角矩阵的行列式有 $\det\Lambda=\det W\,\det(\pi_{V^\perp}\Lambda)$。例如格 $\mathbb Z\times3\mathbb Z$ 的第一层是水平单位步长格，投影后的下一层是竖直的 $3\mathbb Z$。最密一层的最大成员由滤过的定义及其唯一性定理确定，格的等距变换必须保留它。乘 $X$ 的带符号轮换在这里正是一个等距变换，所以这些层是模的子对象。定理 A 的 Find 用离散高斯采样预言机找滤过，另有确定性的 Verify 检查滤过证书。推论 9.9 用论文第一部分构造的量子高斯采样器实例化这个预言机。那部分先利用格基的量子叠加处理有限商中由等距变换诱导的隐藏子群，再借助对偶格上的短向量和采样步骤获得所需的高斯样本。根据论文图 1，模格解码使用的是这条采样链路。[主论文定义 9.3、定理 A、推论 9.9 及 §24](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)

陪集条件把 $(s,e)$ 映射到某个目标附近的格点。最近向量问题（CVP）寻求与目标距离最短的格点。如果事先承诺存在格点落在半径 $\lambda_1(\Lambda)/2$ 的开球内，三角不等式排除了两点同时落入这个球，得到一个有唯一解保证的有界距离译码实例。更宽的搜索半径可以容纳多个候选，处理它们就需要列表译码。推论 12.2 调用滤过，在给定半径内返回所有候选，或者返回一个归一化行列式足够小的非零子格。后一类输出是几何上的密度见证。定理 C 的关键是证明对典型的随机 $A$，这类过密子格以很高概率不会出现，同时真正的短余量会落进解码半径。纸面上解码有两个出口，统计论证使一个出口在特定参数下成为少数情形。[主论文推论 12.2、命题 12.7、定理 C(a)](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)

固定 $u\in R^d$，令 $I_u=(u_1R+\cdots+u_dR+qR)/qR$。映射 $a\mapsto au$ 把均匀的一行 $a\in R_q^d$ 送到 $I_u$，且每个纤维都是同一个核的陪集。所以一行命中指定值的概率是 $1/|I_u|$ 或零。乘上 $m$ 行独立的概率，便有

$$
\Pr_A[(u,v)\in\Lambda_A]=
\begin{cases}
|I_u|^{-m},&(-v\bmod q)\in I_u^m,\\
0,&\text{其他情形}.
\end{cases}
$$

若某个 $u_i$ 在 $R_q$ 中可逆，则 $I_u=R_q$，每行命中某一目标的概率为 $q^{-n}$。也有更小的像。取 $R_5=\mathbb F_5[X]/(X^2+1)$，用在 $2,-2$ 两点的取值将它分解成 $\mathbb F_5^2$。单个坐标 $u=X-2$ 对应 $(0,1)$，乘后的像只有 $\{0\}\times\mathbb F_5$。所以一行命中概率为 $1/5$，条件是目标在第一坐标为零。对这个例子一律套用 $1/25$ 会误计格中候选的数量。

定理的集中性论证沿 $I_u$ 分类求和，再以逆 Minkowski 定理约束理想和对偶的高斯质量。该定理的一种表述是，若 $D$ 维格的每个非零子格余体积至少为 $1$，那么在 $t=10(\ln D+2)$ 处，非零点的总权重 $\sum_{w\ne0}e^{-\pi t^2\|w\|^2}$ 至多为 $1/2$。原点额外贡献 $1$。例如已知 $\Lambda^*$ 的所有非零子格都满足 $\operatorname{nd}\ge a>0$，可对 $\Lambda^*/a$ 应用定理，得到 $\eta_{1/2}(\Lambda)\le 10(\ln D+2)/a$。这说明如何从所有子格的密度限制转到高斯质量界。命题 12.7 将随机格的最小归一化行列式集中到其体积给出的尺度附近。 [Regev 与 Stephens-Davidowitz，逆 Minkowski 定理](https://doi.org/10.4007/annals.2024.199.1.1)另一边，秘密与误差系数的平方和决定目标落入解码半径的概率。大模数和小噪声条件分别控制密度和短余量。[主论文 §12.2–§12.4](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)

定理 C 允许秘密和误差有不同的均方根界 $\sigma_s\le\sigma_e$。它以 $\omega=\sigma_e/\sigma_s$ 加权秘密，令

$$
\sigma_*=\sigma_s^{d/r}\sigma_e^{m/r},\qquad
\lambda_q=\omega^{d/r}q^{m/r}.
$$

秘密侧的 $dn$ 个坐标统一乘 $\omega$，把余体积 $q^{mn}$ 乘以 $\omega^{dn}$。取 $1/(rn)$ 次方得到 $\lambda_q$。加权后的 $u$ 系数与误差的均方根都至多 $\sigma_e$，所以由平方和的期望得到 $\mathbb E\|(\omega s,e)\|^2\le rn\sigma_e^2$。选 $\gamma_0>1$ 和 $0<\delta\le1$ 后，小比率条件可以写成

$$
\frac{\sigma_*}{q}
  \ \le\ \frac{q^{-d/r}}{2^\delta\gamma_0\sqrt{rn}}
 \qquad\Longleftrightarrow\qquad
 \sigma_e\sqrt{rn}\ \le\ \frac{\lambda_q}{2^\delta\gamma_0}.
$$

第二种写法中，左边是加权短余量的均方根尺度，右边用随机格的密度尺度控制解码半径。定理还要求

$$
(q/\omega)^{dm/r}\ge \theta_q\bigl(10(\ln n+2)\bigr)^r,\qquad
\theta_q^n=\#\{\mathfrak a\subset R:\mathfrak a\mid(q)\}.
$$

这里的理想除数 $\mathfrak a$ 满足 $(q)=\mathfrak a\mathfrak b$，因而包含 $(q)$。在分圆整数环中，理想的素因子分解还给出反向蕴含。所以也可在 $R_q$ 中数中间理想。比如上文的 $q=3329,n=256$，$R_q$ 是 $128$ 个域的直积。用坐标幂等元逐一取出分量，每个理想就对应在各域上选零理想或全域，总计 $2^{128}$ 种，得到 $\theta_{3329}=\sqrt2$。对一般素数 $q$，论文给出 $\theta_q\le2$。$\gamma_0>2$ 时，条件成立下典型实例可得到单元素列表。$\gamma_0$ 接近 1 时可以覆盖更大的噪声比率，列表和内部计算所需的模秩则可能增长。定理 C(c) 还允许某些按系数舍入后的观测，这要另给出有关舍入大小和分布的条件。[主论文定义 12.8、定理 C(a)(c)、定理 9.1 的归约](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)

同一工具链也提供了其他几何结果。例如定理 B(b)(c) 在这里讨论的模格上，以同类准多项式时间做近似 SIVP 和 CVP，近似因子是实际格维数的线性量级。SIVP 要产出整组短的独立向量，CVP 要找接近目标的格点，搜索 Module-LWE 则要求找回满足指定分布的秘密。近似因子、解码半径和成功概率决定这些结果怎样在特定归约里拼接。想核对形式证明时，可以先看资料包中各论文编号对应的 Lean 命题，再看作者记录的模型与清单差异。[主论文定理 B](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf) · [形式化说明](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/README.md) · [形式化与论文表述差异](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/docs/departures.md)

## 把标准参数代回去

下表用本章的 $m\times d$ 表示公开矩阵形状。FIPS 203 将方阵的两边都记为 $k$。FIPS 204 记行数为 $k$、列数为 $\ell$。表中的维数按系数展开，未计为解码而增加的坐标。[FIPS 203 §8 表 2](https://doi.org/10.6028/NIST.FIPS.203) · [FIPS 204 §4 表 1、§6.1](https://doi.org/10.6028/NIST.FIPS.204)

| 参数集 | $n$ | $q$ | $(m,d)$ | 向量 $s$ 或 $s_1$ 的系数数目 $dn$ | 陪集格维数 $(m+d)n$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| ML-KEM-512 | 256 | 3329 | $(2,2)$ | 512 | 1024 |
| ML-KEM-768 | 256 | 3329 | $(3,3)$ | 768 | 1536 |
| ML-KEM-1024 | 256 | 3329 | $(4,4)$ | 1024 | 2048 |
| ML-DSA-44 | 256 | 8,380,417 | $(4,4)$ | 1024 | 2048 |
| ML-DSA-65 | 256 | 8,380,417 | $(6,5)$ | 1280 | 2816 |
| ML-DSA-87 | 256 | 8,380,417 | $(8,7)$ | 1792 | 3840 |

ML-KEM 的密钥生成使用中心二项分布，$\eta_1$ 依序为 $3,2,2$。一个系数相当于两组各 $\eta_1$ 个独立公平比特的和相减，取值介于 $-\eta_1$ 和 $\eta_1$，方差是 $\eta_1/2$。加密中还会用到 $\eta_2=2$ 的样本和压缩误差。ML-DSA 的两个秘密向量分别有 $d$ 和 $m$ 个多项式，系数由拒绝采样在 $\{-\eta,\ldots,\eta\}$ 中产生，三个设置的 $\eta$ 是 $2,4,2$。在均匀模型里方差为 $\eta(\eta+1)/3$。公钥只公布 $t=As_1+s_2$ 经处理得到的高位 $t_1$，外部可以得到的是舍入后的 $2^{13}t_1=As_1+s_2-t_0$，其中 $t_0$ 是根据 $t$ 计算出的低位部分。因此应用求解定理时，需要将 $s_2-t_0$ 作为与舍入有关的有效误差处理。[FIPS 203 §4.2.2、§5.1、§8](https://doi.org/10.6028/NIST.FIPS.203) · [FIPS 204 §4、算法 6、33、35](https://doi.org/10.6028/NIST.FIPS.204)

ML-KEM-768 公钥的理想模型取 $r=6$、$\sigma=1$、$B=2$。定理 9.1 第一条条件的左侧是 $3329^{3/2}\approx1.92\times10^5$，所需的右侧约为 $3.69\times10^{11}$。第二条要求

$$
3\sqrt{6\cdot256}\ \le\ \sqrt{3329},
$$

两侧分别约为 $117.6$ 和 $57.7$。这个例子里两条定理条件都落空。它划出了这条简化定理的适用范围。更一般的定理 C 还需要分别核对列表、舍入、概率和具体的滤过计算规模。[主论文 §9.1 与 §12.5 表 12.1](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)

§12.5 给每套标准参数定义了一个随 $n$ 增长的模型族。它固定模秩和舍入前的分布，把 $q$ 取为随 $n$ 增长且至多多项式规模的素数，要求 ML-KEM 类族 $q\ge13n$、ML-DSA 类族 $q\ge32736n$，并控制舍入误差的范围和二阶矩。论文在 $n$ 充分大时应用定理 C。FIPS 203 和 204 的各参数集均固定 $n=256$。实行标准给出的等级切换时会改变模秩及某些其他参数。两个方向上的复杂度需要分别分析。[主论文 §9.6、§12.5](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf) · [CIRG 初评脚注 3](https://cirg.org/statements/1/)

论文取 ML-KEM-512 举例。$d=m=2$ 的陪集格模秩为 4，解码需要计算模秩 $d+m+1=5$ 的嵌入格滤过。论文按 §23.9 的构造指出，其中一些采样实例的整数秩超过

$$
256^{52\cdot 5^2}=2^{10400}.
$$

这个指数衡量所述构造中的采样格维数。一次量子运算需要多少门、多少纠错空间，以及是否还有更快的算法，都是另行评估的问题。对于三套 ML-DSA 舍入参数，作者指出定理 C 的相应概率上界的一项已经超过 1，因而这里的界给不出有限参数上的有效成功保证。CIRG 另从运算成本核算，认为现行参数上该算法远慢于已有方法。英国 NCSC 在 12 月 1 日的判断也以这一范围为据，保持了原有的迁移建议。[主论文 §9.6、§12.5、Remark 23.9](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf) · [CIRG 初评](https://cirg.org/statements/1/) · [NCSC 12 月 1 日声明](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research)

## 不同困难性来源怎样分担结构风险

两种体制即使都能建立密钥，也可能依靠截然不同的数学假设。2026 年 12 月 3 日的标准状态与假设来源如下。

| 机制 | 主要问题与额外结构 | 标准进度 |
| --- | --- | --- |
| ML-KEM | 带符号轮换的多项式模，依赖 Module-LWE 相关的困难性 | NIST FIPS 203 已发布 |
| ML-DSA | 同类多项式模，安全分析还涉及短整数解相关问题 | NIST FIPS 204 已发布 |
| FrodoKEM | 普通取模矩阵和代数无结构的 LWE，缺少上述固定轮换块 | 2026 年 6 月随 ISO/IEC 18033-2:2006/Amd 2:2026 发布 |
| HQC | 二元准循环码与低汉明重量的综合译码问题 | NIST 已选定，HQC-KEM 的 FIPS 仍在制定 |
| SLH-DSA | 域分离的哈希运算、哈希签名及认证树 | NIST FIPS 205 已发布 |

[FIPS 203–205 与 NIST 项目进度](https://csrc.nist.gov/projects/post-quantum-cryptography/publications) · [FrodoKEM 作者说明](https://frodokem.org/) · [ISO/IEC 修正案](https://www.iso.org/standard/86890.html) · [NIST IR 8547 §2.1.2、§4.1.2](https://csrc.nist.gov/pubs/ir/8547/final)

FrodoKEM 保留普通 LWE 的核心关系，随机矩阵按普通标量条目组织。公开矩阵也能用种子扩展，环结构的块压缩与快速乘法则不在此设计里。带宽和矩阵运算的额外开销换来了不同的代数面。一般 LWE 仍可受到适用于普通格的组合、归约与量子算法研究。论文针对模格的准多项式结果需要的秩约束，不能靠给一般矩阵的坐标重新分组得到。[FrodoKEM 规范及设计说明](https://frodokem.org/) · [主论文 §9.6](https://github.com/anthropics/formal-math/blob/487d55985d80f85f6b749248c513ec43eae38336/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)

HQC 自己也使用循环多项式乘法，环可写作 $\mathbb F_2[X]/(X^N-1)$。其公钥关系含 $s=x+h y$，私有的 $x,y$ 是汉明重量固定的小重量向量，重量就是 1 的个数。安全分析涉及区分准循环码下稀疏误差产生的综合与相应随机综合，规范还把奇偶性和截断纳入具体问题。这里的度量由二元向量上非零坐标的个数给出。准循环性提供矩阵的紧凑描述，也应纳入独立的攻击分析。[HQC v5.1，§2.3 与密钥生成](https://pqc-hqc.org/doc/hqc_specifications_v5.1.pdf)

SLH-DSA 提供的是公开可验证的签名。它由哈希树、有限次签名结构和带域分离的内部哈希函数构成，攻击成本需要按原像、第二原像和多目标等具体安全性质评估。选用不同假设的两种签名可以分散签名一侧的数学风险。密钥建立一侧则取决于实际选用的 KEM 与组合器。[FIPS 205](https://csrc.nist.gov/pubs/fips/205/final) · [RFC 9958 §§3–5](https://www.rfc-editor.org/rfc/rfc9958.html#section-3)

<div data-mb-exercise="module-lwe-negacyclic">

**练习。** 在 $R_{17}=\mathbb F_{17}[X]/(X^4+1)$ 中取

$$
 A=\begin{pmatrix}1+X&2-X\\X^2&1-X^3\end{pmatrix},\qquad
 s=\begin{pmatrix}1-X\\X^2\end{pmatrix},\qquad
 e=\begin{pmatrix}1\\-X\end{pmatrix}.
$$

求 $b=As+e$ 的两个分量。再数一数展开后的 $\overline A$ 大小，以及 $\Lambda_A$ 的维数和余体积。

</div>

<div data-mb-solution="module-lwe-negacyclic-answer" data-mb-for="module-lwe-negacyclic">

**解答。** 第一行是 $(1-X^2)+(2X^2-X^3)+1=2+X^2-X^3$。第二行是 $(X^2-X^3)+(X^2-X^5)-X=2X^2-X^3$，这里用了 $X^5=-X$。$d=m=2$ 且 $n=4$，所以 $\overline A$ 是 $8\times8$ 矩阵，$\Lambda_A$ 的维数是 16，余体积为 $17^8$。把 $b$ 换成另一组观测只改变陪集，$\Lambda_A$ 本身由 $A$ 决定。

</div>

相关研究的时间线见 [公开进展核查](09-current-evidence.md)。密码体制如何用这些困难问题构造封装与签名，见 [后量子密码为何换了数学问题](08-post-quantum.md)。

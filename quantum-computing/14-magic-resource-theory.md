# 魔态资源理论与 Mana

论文里真的有 **magic state** 和 **mana**。前者是魔态，指能为稳定子电路提供非稳定子资源的量子态。后者是一个具体的数。在常用的奇素数维离散相空间里，量子态可以写成一张总和为 $1$ 的表，其中有些格子允许为负。把所有格子取绝对值、求和、取对数，得到的就是 mana。

为什么要数负号？假设一张表上有一堆正权重和一堆负权重，最后要靠相消得到一个小差值。用随机抽样估计该差值时，正负两部分越大，估计越不稳定。对一类经典模拟算法，这个额外的方差可以用负权重的总量来计算。多个独立状态的绝对权重会相乘，取对数以后就能相加。

这里的资源和纠缠各有各的判准。一个 Bell 对有纠缠，却是稳定子态，Clifford 电路可以制备它。一串互相独立的 $T|+\rangle$ 没有比特之间的纠缠，却能逐个消耗，用 Clifford 操作给数据施加 $T$ 门。在硬件上，造态和用态分别涉及蒸馏与注入。这个问题已有单独的电路推导。[魔态怎样供给容错计算](12-magic-and-non-clifford.md)

本章用 $\log_2$。先用奇素数维系统说明 mana，再回到二能级量子比特，推导经典模拟与实验里常用的其他量。Clifford 门和稳定子表已在第二编引入。[经典模拟的边界](11-classical-simulability.md)

## 哪些运算算作免费

一个资源理论需要指定免费操作。这里用稳定子操作（stabilizer operations），即允许准备稳定子辅助态、施加 Clifford 门、做 Pauli 测量、丢弃子系统，并按经典随机性和前面的测量结果决定后续步骤。免费状态是纯稳定子态的凸包

$$
\mathsf{STAB}=\operatorname{conv}\{|\phi\rangle\langle\phi|:\phi\ \text{为纯稳定子态}\}.
$$

带经典结果的操作称为**量子仪器**。它由完全正、迹不增的映射 $\{\Lambda_j\}$ 组成，且 $\sum_j\Lambda_j$ 迹保持。输入 $\rho$ 时，第 $j$ 个结果的概率和非零分支的条件态分别是 $p_j=\operatorname{Tr}\Lambda_j(\rho)$ 和 $\rho_j=\Lambda_j(\rho)/p_j$。保留经典标签时，净输出为 $\sum_j|j\rangle\langle j|\otimes \Lambda_j(\rho)$，忘掉标签才得到不带结果的信道。

稳定子操作组成的仪器，对免费输入的每个非零概率分支仍给出免费态。对量子比特，Pauli 测量的这条保证来自[稳定子表的生成元更新](11-classical-simulability.md#稳定子表为何只需多项式空间)。丢弃部分系统时，在纯稳定子态的群平均里，只有丢弃系统上为恒等的项能在部分迹后留下。归一化后得到一个较小稳定子码的混合态，即公共本征空间上的均匀态。将其对易生成元补成一组最大对易约束，可以把均匀混合分解成纯稳定子态。Clifford 共轭、附加免费态、以及对前述步骤的条件组合也都保留分支的免费性。

检查分支很重要。例如一个仪器忽略输入，等概率制备 $|A\rangle$ 或 $Z|A\rangle$ 并报告选择。它的无标记信道总输出 $I/2$。带标记的两支输出都是魔态。免费性的保证须由实际允许的操作推出。免费是资源账的约定，硬件上每次门与测量仍要花时间并承担误差。

称 $M$ 为资源单调量，至少要指定它对哪些确定性操作满足 $M(\Lambda(\rho))\le M(\rho)$。若还对带结果标签的输出满足 $M(\rho)\ge\sum_j p_jM(\rho_j)$，就称它满足强单调性。成功分支的数值可能较高，求和时要把成功率和其他分支一并带上。mana、鲁棒性和稳定子 Rényi 熵在这里用的是不同的定义，因而它们对分支的保证也要分别证明。[Veitch 等，稳定子计算的资源理论](https://doi.org/10.1088/1367-2630/16/1/013009)

## 从密度矩阵算离散 Wigner 表

取一个局部维数 $d$ 为奇素数的系统。基状态用 $q\in\mathbb F_d$ 标记，令 $\omega=e^{2\pi i/d}$。对 $\rho$ 定义

$$
W_\rho(q,p)=\frac1d\sum_{x\in\mathbb F_d}
\omega^{-px}\left\langle q+\frac{x}{2}\middle|\rho\middle|q-\frac{x}{2}\right\rangle,\qquad
q,p\in\mathbb F_d.
$$

$x/2$ 使用域中的逆元。配对 $x$ 与 $-x$，可见结果为实数。沿 $p$ 求和只剩 $x=0$，所以 $\sum_p W_\rho(q,p)=\langle q|\rho|q\rangle$，进而 $\sum_{q,p}W_\rho(q,p)=1$。沿任一轴求和得到相应基的测量分布。单个格子则包含非对角矩阵元，可以为负。

对基态 $|0\rangle$，$W(q,p)=\delta_{q,0}/d$，是一条竖线上的均匀分布。对 $d^{-1/2}\sum_q|q\rangle$，代入后得到 $\delta_{p,0}/d$。单个 qudit 的纯稳定子态为什么对应仿射直线，可以从测量投影算出来。定义 $X|q\rangle=|q+1\rangle$、$Z|q\rangle=\omega^q|q\rangle$，令 $D_{a,b}=\omega^{ab/2}X^aZ^b$。由 $ZX=\omega XZ$ 得 $D_{a,b}^j=D_{ja,jb}$。非零标签 $(a,b)$ 的 $\omega^s$ 本征投影为 $M_s=d^{-1}\sum_{j\in\mathbb F_d}\omega^{-sj}D_{ja,jb}$。只有恒等项有迹，因此 $M_s$ 秩为一。在线性延拓的 Wigner 公式中，只在 $x=a$ 时能取到 $D_{a,b}$ 的非零矩阵元，于是

$$
 W_{D_{a,b}}(q,p)=d^{-1}\omega^{bq-ap},
 \qquad W_{M_s}(q,p)=d^{-1}\mathbf1_{\{bq-ap=s\}} .
$$

改变非零标签和本征值就走遍仿射直线。多份系统使用直积相空间，独立态的表逐格相乘，例如 $W_{\rho\otimes\sigma}(u,v)=W_\rho(u)W_\sigma(v)$。

Clifford 共轭对这些格子作仿射辛置换。这里的辛形式是标签间的交替配对 $[(a,b),(a',b')]=ba'-ab'$，其值决定两个 $D$ 交换时的相位。把标签看成向量，仿射辛置换写成 $u\mapsto Su+t$，其中线性部分 $S$ 保持这个配对，$t$ 是平移。位置和动量因而可以相混，配对关系保持。可手算一个例子，令 $U_a|q\rangle=\omega^{aq^2/2}|q\rangle$。矩阵元获得的相位是 $\omega^{aqx}$，于是 $W_{U_a\rho U_a^\dagger}(q,p)=W_\rho(q,p-aq)$。在这套表示下，Gross 的离散 Hudson 定理说明，纯态的 Wigner 表非负，当且仅当它是稳定子态。稳定子混合也有非负表。把这个等价推广到所有混态时会遇到反例，后章会算一张具体的表。[Gross，有限维 Hudson 定理](https://arxiv.org/abs/quant-ph/0602001) · [束缚魔态与态转化](15-magic-transformations.md)

## Mana 为何可加，又为何平均不增

用 $N(\rho)$ 表示所有负格子的绝对值之和，$L(\rho)=\sum_u|W_\rho(u)|$。因为全部格子之和为 $1$，

$$
L(\rho)=1+2N(\rho),\qquad
\mathcal M(\rho)=\log_2 L(\rho).
$$

张量积公式给出 $L(\rho\otimes\sigma)=L(\rho)L(\sigma)$，所以 $\mathcal M(\rho\otimes\sigma)=\mathcal M(\rho)+\mathcal M(\sigma)$。

稳定子操作在这个相空间表示下可写成非负核。Clifford 对格子作置换，附加免费态相当于乘上一张非负表，部分迹沿被丢弃的坐标求和。把计算基测量也写成这样的式子。设测第一位得到 $q_0$，未测系统的未归一化态为 $\tau_{q_0}=\langle q_0|\rho|q_0\rangle$。对联合 Wigner 表固定第一位的位置、累加其动量时，用到

$$
\frac1d\sum_{p\in\mathbb F_d}\omega^{-px}
=\mathbf1_{\{x=0\}},
\qquad
W_{\tau_{q_0}}(u)=\sum_{p\in\mathbb F_d} W_\rho(q_0,p,u).
$$

第一式让被测位的两个矩阵指标都成为 $q_0$，留下的和就是未测系统上 $\tau_{q_0}$ 的 Wigner 表。对所有 $q_0$ 分支，每个格子的权重恰好被记入一次。一般 Pauli 测量可经 Clifford 化到这一计算基。

沿一条测量历史把这些规则按顺序复合，就得到该分支 $\Lambda_j(\rho)=p_j\rho_j$ 的非负核 $K_j(v,u)$。在每一步计入所有结果及最终相空间点后，每个输入格子的核列和为 $1$，故整次仪器也满足 $\sum_{j,v}K_j(v,u)=1$。对非零概率分支归一化后，三角不等式给出

$$
\begin{aligned}
\sum_jp_j L(\rho_j)
&=\sum_{j,v}\left|\sum_u K_j(v,u)W_\rho(u)\right|\\
&\le\sum_u |W_\rho(u)|\sum_{j,v}K_j(v,u)=L(\rho).
\end{aligned}
$$

再用对数的凹性，得到 $\sum_jp_j\mathcal M(\rho_j)\le\log_2\sum_jp_j L(\rho_j)\le\mathcal M(\rho)$。从这条式子也能看见，保留少数成功分支允许提高条件 mana，代价是别的分支占据了概率权重。[Veitch 等，第 IV 节与附录 B](https://arxiv.org/abs/1307.7171)

## 负性、语境性与二能级边界

测量语境（context）是一起测量的一组相容观测量。所谓非语境的预赋值，是同一个观测量进入不同相容组时仍取同一个值，并且组内确定的乘积关系也应成立。在奇素数维的稳定子测量下，非负 Wigner 表可充当这些实验的隐藏变量分布，稳定子测量按相空间坐标给出对应的响应规则。对单个奇素数维辅助态，Howard 等的框架把负格子同违背相应的非语境不等式联系起来。[Howard 等，稳定子测量中的语境性](https://arxiv.org/abs/1401.4174)

二能级系统里，$2$ 在 $\mathbb F_2$ 中没有逆，而且即使输入和测量都在稳定子模型内，也能呈现与态无关的 Kochen–Specker 语境性。看两量子比特的 Peres–Mermin 魔方阵（magic square），$XI$ 表示 $X\otimes I$。

| 第一列 | 第二列 | 第三列 |
| --- | --- | --- |
| $XI$ | $IX$ | $XX$ |
| $IY$ | $YI$ | $YY$ |
| $XY$ | $YX$ | $ZZ$ |

每行、每列内的三个观测量彼此对易。三行的算子乘积都是 $+I$。前两列也是 $+I$，第三列因 $XX\cdot YY=-ZZ$ 而得到 $-I$。若提前给九个观测量各赋一个与语境无关的 $\pm1$，三个行乘积相乘和三个列乘积相乘都应等于九个赋值的积，却分别要求 $+1$ 和 $-1$。这个矛盾与输入态无关。模拟器仍可以在每次给定的测量语境中用稳定子表生成正确统计。两条结论约束的是不同的模型，量子比特上的非稳定性需要用适合该操作集的判据来检验。[Howard 等，讨论与补充材料](https://doi.org/10.1038/nature13460)

## 量子比特的魔态鲁棒性与抽样方差

对量子比特，可用纯稳定子态的带符号分解来定义 **robustness of magic**。本文用总绝对权重的约定，

$$
\mathcal R(\rho)=
\min_{\rho=\sum_j a_j\sigma_j,\ a_j\in\mathbb R}
\sum_j|a_j|,\qquad \sigma_j\ \text{为纯稳定子态}.
$$

取迹给出 $\sum_j a_j=1$，因此 $\mathcal R\ge1$，且等于 $1$ 当且仅当 $\rho$ 有非负的凸组合。这样的带符号分解总存在。单比特 Pauli 矩阵可写成对应纯本征投影的差，恒等矩阵可写成它们的和。再取张量积，便能用纯稳定子投影张成全部厄米矩阵。从凸几何看，$\mathcal R(\rho)$ 是对称凸体 $\operatorname{conv}\{\sigma_j,-\sigma_j\}$ 需要放大多少倍才能含有 $\rho$，见证 $H$ 给出这个凸体上的线性不等式。令 $a_j=a_j^+-a_j^-$，其中 $a_j^\pm\ge0$，则目标写成 $\sum_j(a_j^++a_j^-)$，成为线性规划。对矩阵等式引入厄米乘子 $H$，$a_j^+,a_j^-$ 的系数分别为 $1-\operatorname{Tr}(H\sigma_j)$ 与 $1+\operatorname{Tr}(H\sigma_j)$。要求关于所有非负系数的下确界有限，便得到约束。有限维线性规划的强对偶给出

$$
\mathcal R(\rho)=\max_{H=H^\dagger}
\bigl\{\operatorname{Tr}(H\rho):\
|\operatorname{Tr}(H\sigma_j)|\le1\ \text{对所有纯稳定子态 }\sigma_j\bigr\}.
$$

一个分解给出上界，一个这样的观测算符给出可测下界。单比特的 $|A\rangle=T|+\rangle$ 的 Bloch 坐标为 $(1/\sqrt2,1/\sqrt2,0)$。记 $\sigma_{\pm X},\sigma_{\pm Y}$ 为对应 Pauli 本征态的密度矩阵，有分解

$$
|A\rangle\langle A|=
\frac{1+\sqrt2}{4}(\sigma_{+X}+\sigma_{+Y})
+\frac{1-\sqrt2}{4}(\sigma_{-X}+\sigma_{-Y}).
$$

右边的绝对权重和是 $\sqrt2$。反过来，$X+Y$ 在任一纯稳定子态上的期望的绝对值至多为 $1$，而在 $|A\rangle$ 上等于 $\sqrt2$。将这个期望作用到任意分解，可得 $\sqrt2\le\sum_j|a_j|$。两式合起来给出精确的 $\mathcal R(|A\rangle)=\sqrt2$。[Howard 与 Campbell，魔态鲁棒性](https://doi.org/10.1103/PhysRevLett.118.090501)

它也满足强单调性。将一个最优带符号分解传过测量分支 $j$，第 $i$ 项变为 $a_i p(j|i)\tau_{j,i}$，其中 $\tau_{j,i}$ 仍是免费态。若该分支总概率为 $p_j$，归一化后有 $p_j\mathcal R(\rho_j)\le\sum_i |a_i|p(j|i)$。再对 $j$ 求和就得到 $\sum_j p_j\mathcal R(\rho_j)\le\mathcal R(\rho)$。

这个范数直接出现在一类模拟算法里。设 $\lambda=\sum_j|a_j|$，按照 $|a_j|/\lambda$ 选中第 $j$ 个分量，用稳定子模拟器运行一次，得到一个在 $[-1,1]$ 中的读数 $f_j$。报告 $Y=\lambda\operatorname{sgn}(a_j)f_j$。取期望后，每个分量被还原为 $a_j\mathbb E[f_j]$。所以 $Y$ 的平均值正是原态的目标期望，而 $Y$ 的绝对值上界为 $\lambda$。Hoeffding 不等式给出独立抽样次数的充分条件

$$
m\ \ge\ \frac{2\lambda^2}{\epsilon^2}\ln\frac{2}{\delta},
$$

它保证加性误差在 $\epsilon$ 内的概率至少为 $1-\delta$。给 $t$ 个单独的 $T$ 态用其最优单比特分解再取乘积，会得到 $\lambda=(\sqrt2)^t$。整批资源另做联合分解，还有改进这个上界的空间。对奇维 Wigner 模拟，也可按 $|W|/L$ 抽样并把符号乘回读数，此时由输入态贡献的方差界带有 $L^2=2^{2\mathcal M}$。这些是特定估计器的误差保证。具体线路若有可利用的结构，还可以选择其他算法。[Pashayan、Wallman、Bartlett，带符号轨迹的估计](https://arxiv.org/abs/1503.07525)

## 稳定子秩为什么另有一套算法

带符号概率展开的是密度矩阵。模拟纯态时，可以直接展开波函数

$$
|\psi\rangle=\sum_j c_j|\phi_j\rangle,\qquad c_j\in\mathbb C,
$$

其中 $|\phi_j\rangle$ 为归一化纯稳定子态。稳定子秩 $\chi(\psi)$ 是所需非零项数的最小值。计算输出概率时，分量的振幅必须相干相加。另一个量 **stabilizer extent** 记为 $\xi(\psi)$，是所有此类展开中 $(\sum_j|c_j|)^2$ 的最小值。它给出了近似稀疏化的一种代价。

给定一组系数，记 $C=\sum_j|c_j|$。依 $|c_j|/C$ 抽出一个向量 $V=C e^{i\arg c_j}|\phi_j\rangle$，就有 $\mathbb E[V]=|\psi\rangle$ 和 $\|V\|_2^2=C^2$。平均 $k$ 个独立向量，所得 $|\widetilde\psi\rangle$ 至多含 $k$ 个稳定子分量，且

$$
\mathbb E\!\left[\big\||\widetilde\psi\rangle-|\psi\rangle\big\|_2^2\right]
=\frac{C^2-1}{k}.
$$

于是对误差容许量 $\epsilon>0$，取 $k\ge(\xi(\psi)-1)/\epsilon^2$ 且 $k\ge1$，至少存在一个误差不超过 $\epsilon$ 的近似展开。严格最少项数、系数总量与实际模拟时间因此各有其角色。[Bravyi 等，低秩稳定子分解与稀疏化](https://doi.org/10.22331/q-2019-09-02-181)

也可把 $|A\rangle$ 的 extent 精确算出。令 $|+i\rangle=(|0\rangle+i|1\rangle)/\sqrt2$，则

$$
|A\rangle=\frac{e^{i\pi/8}|+\rangle+e^{-i\pi/8}|+i\rangle}{2\cos(\pi/8)}.
$$

任意纯稳定子态与 $|A\rangle$ 的重叠模长至多 $\cos(\pi/8)$。这是因为六个 Pauli 本征态中，最大的平方重叠为 $(1+1/\sqrt2)/2$。将 $\langle A|$ 作用到任意展开，得到 $1\le\cos(\pi/8)\sum_j|c_j|$。上面的两项展开取到下界，故 $\xi(A)=1/\cos^2(\pi/8)=4-2\sqrt2$，而 $\chi(A)=2$。这里最小化的是波函数系数，和上一节的密度矩阵分解是不同的优化问题。

## 稳定子 Rényi 熵看的是 Pauli 谱

令 $D=2^n$，$\mathcal P_n=\{I,X,Y,Z\}^{\otimes n}$。对纯态 $|\psi\rangle$，设 $r_P=\langle\psi|P|\psi\rangle$。由 Pauli 基的正交性，$\sum_P r_P^2=D\operatorname{Tr}(\rho^2)=D$，所以 $p_P=r_P^2/D$ 给出一个概率分布。它的 Rényi 熵扣去 $n$，就是

$$
M_\alpha(\psi)=\frac{1}{1-\alpha}\log_2\left(\sum_P p_P^\alpha\right)-n.
$$

纯稳定子态恰有 $D$ 个 Pauli 期望的绝对值为 $1$，其余为 $0$，故上式给出 $0$。对于 $|A\rangle$，$r_I=1,\ r_X=r_Y=1/\sqrt2,\ r_Z=0$，从而

$$
M_2(A)=-\log_2\left[\frac{1+(1/\sqrt2)^4+(1/\sqrt2)^4}{2}\right]
=\log_2(4/3).
$$

Clifford 门只带符号地排列 Pauli 字，因此 $M_\alpha$ 在 Clifford 共轭下不变。纯乘积态的 $p_P$ 分布相乘，所以该熵可加。单调性还需要处理测量与丢弃。在 $\alpha=1$ 时用连续极限得到 Shannon 熵，在 $\alpha=0$ 时用右极限，只计非零概率的格子。对初态、末态均纯的确定性稳定子协议，$0\le\alpha<2$ 有反例，整数 $\alpha\ge2$ 有单调性证明。在后一范围内，线性版本 $1-D^{-1}\sum_P r_P^{2\alpha}$ 满足强单调性，取了对数的 $M_\alpha$ 则有强单调性反例。这里的概率归一化用了 $\operatorname{Tr}(\rho^2)=1$，输入有噪声时需要单独选择混态定义或检验条件。[Leone 等，稳定子 Rényi 熵](https://doi.org/10.1103/PhysRevLett.128.050402) · [Haug 与 Piroli，测量反例](https://arxiv.org/abs/2303.10152) · [Leone 与 Bittel，单调性定理](https://doi.org/10.1103/PhysRevA.110.L040403)

### 两量子比特的极值

考虑 $|\psi_*\rangle=(|00\rangle+|01\rangle+|10\rangle+i|11\rangle)/2$。十六个 Pauli 期望中，恒等项为 $1$，十二个非恒等项的绝对值为 $1/2$，剩下三个为 $0$。所以

$$
M_2(\psi_*)=-\log_2 \frac{1+12/16}{4}=\log_2(16/7).
$$

这个直接计算只说明某个态能达到该数值。2026 年 11 月 27 日登记的 Lean 形式化结果还给出全局上界，确认它是纯两量子比特态的最大值。证明使用精确平方和证书，代码采用自然对数，换成本章的单位需除以 $\ln 2$。同一 Clifford 轨道上的态都达到该值，纠缠仍可改变。例如先在首比特施加 $H$，再以首比特为控制做 CNOT，系数矩阵行列式的绝对值从 $\sqrt2/4$ 变成 $1/4$。两个态的约化谱随之改变，但 $M_2$ 相同。[Palomar 登记](https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-27-000019&version=1) · [固定版本的形式化定理](https://github.com/LingyeNBird/two-qubit-maximal-magic/blob/3841a9177d7f5ffde6b2abeef7022cc3b1312ec6/Challenge.lean)

### 怎样从多份态测这个量

$M_2$ 背后的 Pauli 四阶矩可以写成四份态上的期望。定义 $\Omega_4=D^{-1}\sum_P P^{\otimes4}$，则 $\operatorname{Tr}(\Omega_4\rho^{\otimes4})=2^{-M_2(\psi)}$。把四份态的同一物理位置排在一起，$\Omega_4$ 按位置分解，每一项因子为

$$
\frac{I^{\otimes4}+X^{\otimes4}+Y^{\otimes4}+Z^{\otimes4}}{2}
=\frac{(I^{\otimes4}+X^{\otimes4})(I^{\otimes4}+Z^{\otimes4})}{2}.
$$

$X^{\otimes4}$ 和 $Z^{\otimes4}$ 对易，右边是其共同 $+1$ 子空间投影的两倍。因此全部位置都通过的概率为 $2^{-n-M_2(\psi)}$。这是一条测量表达式，也展示了直接计数稀有事件时精度为何会吃掉样本。实际可以设计更合适的检验。2026 年 Haug 与 Tarabunga 在 IonQ 设备上用处理混态的见证检验了有噪随机电路的 magic。Bittel 与 Leone 则从另一侧给出操作解释，研究持有同一个未知纯态的若干副本时，怎样区分给定态的随机 Clifford 轨道和 Haar 随机态。两种工作分别问能否从数据见证资源，以及资源量怎样控制特定的状态鉴别任务。[混态 magic 的实验检验](https://doi.org/10.1038/s41534-026-01189-z) · [稳定子熵的操作解释](https://doi.org/10.22331/q-2026-04-15-2069)

<div data-mb-exercise="magic-robustness-phase-flip">

对于 $\rho_p=(1-p)|A\rangle\langle A|+pZ|A\rangle\langle A|Z$，取 $0\le p\le1/2$。用[魔态鲁棒性一节](#量子比特的魔态鲁棒性与抽样方差)中的分解和 $X+Y$ 见证算 $\mathcal R(\rho_p)$，再求进入稳定子凸包的临界 $p$。

</div>

<div data-mb-solution="magic-robustness-phase-flip-answer" data-mb-for="magic-robustness-phase-flip">

$Z$ 翻转 $X,Y$ 两个分量，令 $r=\sqrt2(1-2p)$，把 $|A
angle\langle A|$ 分解中的两对系数分别换成 $(1+r)/4$、$(1-r)/4$，可得正确的 Bloch 向量。绝对权重和等于 $\max(1,r)$。取迹与 $X+Y$ 分别给出下界 $1$ 和 $r$，故 $\mathcal R(\rho_p)=\max(1,\sqrt2(1-2p))$。临界值是 $p=(1-1/\sqrt2)/2\approx14.64\%$。这个临界点给出任何稳定子协议都不能跨过的免费边界。具体蒸馏协议的有效阈值由它自己的误差递推决定。

</div>

当问题从度量变成资源转化时，单调量能排除某些路线。两种不同态的 mana 相同，是否能换成彼此，还需要更多信息。[束缚魔态与态转化](15-magic-transformations.md)

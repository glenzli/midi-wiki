# 束缚魔态、转化与催化

两种魔态的 mana 一样，能一对一换成彼此吗？分数一样仍可能换不成。一个度量只约束转化的某个方面，跟它相等的状态可以有不同的稳定子重叠、不同的测量响应。

蒸馏是用一批带噪的态，配合可用的纠错检查，换取更少但更纯的态。有一种更硬的限制叫束缚魔态（bound magic）。它已经超出免费状态的范围，但只靠稳定子操作，任意增加这种态的副本也蒸不出一份纯魔态。催化（catalysis）则是另一种账，额外借一份资源来完成转化，理想协议在结束时还回这一份。它能改变可行的路线，也需要在噪声模型里追踪催化剂是否积累错误。

沿用[魔态资源理论与 Mana](14-magic-resource-theory.md)中的稳定子操作。蒸馏、催化与不可提纯都针对这些操作。若允许额外量子门或输入别的非稳定子资源，转化问题也会随之改变。

## 用 mana 限制成功率

假设用 $n$ 份 $\rho$，以概率 $p$ 精确得到 $m$ 份目标态 $\sigma$。按 mana 的强单调性与可加性，

$$
n\mathcal M(\rho)\ \ge\ p\,m\mathcal M(\sigma).
$$

若 $p>0$，且失败就丢弃并用新输入独立重试，平均消耗 $n/p$ 份输入。只要 $\mathcal M(\rho)>0$，就有 $n/p\ge m\mathcal M(\sigma)/\mathcal M(\rho)$。直接用未取对数的限制，有时还能得到更紧的成功率上界。写 $L(\rho)=\|W_\rho\|_1$。所有失败输出归一化后都有 $L\ge1$，故

$$
L(\rho)^n\ \ge\ p L(\sigma)^m+(1-p),
\qquad
p\ \le\ \frac{L(\rho)^n-1}{L(\sigma)^m-1}\quad\text{若 }L(\sigma)>1.
$$

这两个界只给出不能超越的数值。证明某个 $p$ 可达到，还需要实际协议。若目标只近似等于 $\sigma^{\otimes m}$，则先要控制近似输出的资源量。mana 的迹距离连续性会随维数变差。这个问题在误差趋于零时仍可能出现。用一个 $L(\psi)>1$ 的态和一个 $L(\tau)=1$ 的免费态，令 $t_n=n^{-2}$，混合出 $\omega_n=(1-t_n)\tau^{\otimes n}+t_n\psi^{\otimes n}$。两态 $\omega_n$ 与 $\tau^{\otimes n}$ 的迹距离至多 $t_n$。但由 Wigner 表的线性以及正、反三角不等式，

$$
t_n L(\psi)^n-(1-t_n)
\ \le\ L(\omega_n)\ \le\
t_n L(\psi)^n+(1-t_n).
$$

因此 $\mathcal M(\omega_n)/n\to\log_2 L(\psi)>0$，而 $\mathcal M(\tau^{\otimes n})/n=0$。这就是渐近连续性失败的具体含义。对近似转化，需要给出随输出维数有效的误差与资源量的关系，才能把精确转化的界变成速率界。[Veitch 等，第 IV 节与附录 B](https://arxiv.org/abs/1307.7171)

## 同样的 mana，还要比较什么

在三能级系统中，取文献里的两类纯态代表

$$
|S\rangle=\frac{|1\rangle-|2\rangle}{\sqrt2},
\qquad
|N\rangle=\frac{-|0\rangle+2|1\rangle-|2\rangle}{\sqrt6}.
$$

它们分别叫 Strange 态和 Norrell 态。代入上一章的离散 Wigner 公式，得到两张表，行是位置 $q$，每行三列依次为 $p=0,1,2$。

| $q$ | Strange 态的三个格子 | Norrell 态的三个格子 |
| --- | --- | --- |
| $0$ | $(-1/3,\ 1/6,\ 1/6)$ | $(-1/6,\ 1/6,\ 1/6)$ |
| $1$ | $(1/6,\ 1/6,\ 1/6)$ | $(1/3,\ 1/6,\ 1/6)$ |
| $2$ | $(1/6,\ 1/6,\ 1/6)$ | $(-1/6,\ 1/6,\ 1/6)$ |

例如 $W_S(0,p)=-(\omega^p+\omega^{-p})/6$，所以三个值依次为 $-1/3,1/6,1/6$。两态的负值总量都为 $1/3$，mana 都为 $\log_2(5/3)$。[Veitch 等，三能级的两个极大 mana 态](https://arxiv.org/abs/1307.7171)

再量它们与免费态的最大保真度。令 $F_{\rm stab}(\rho)=\max_{\tau\in\mathsf{STAB}}F(\rho,\tau)$，其中 $F(\rho,\tau)=\|\sqrt\rho\sqrt\tau\|_1^2$ 是平方保真度。对纯态，最大值可以只在纯稳定子态上取，因为被优化的量 $\langle\psi|\tau|\psi\rangle$ 是线性的。保真度在同一个量子信道作用到两边时不会降低，而确定性稳定子操作会把免费态送到免费态。因此 $F_{\rm stab}$ 在这类转化下不会降低。

$|N\rangle$ 与 $|1\rangle$ 的平方重叠为 $2/3$。$|S\rangle$ 和计算基的最大平方重叠为 $1/2$。余下的单 qutrit 纯稳定子基由等幅二次相位态给出，在 $|1\rangle,|2\rangle$ 上的相对相位是三次单位根之一。和 $|S\rangle$ 的平方重叠为 $\lvert u-v\rvert^2/6$，其中 $u,v$ 是三次单位根，也至多为 $1/2$。所以 $F_{\rm stab}(N)\ge2/3>F_{\rm stab}(S)=1/2$，确定性地将一份 Norrell 态变成一份 Strange 态不可行。mana 的等号没有排除这个方向，保真度给出了排除证据。

## Mana 为零的混态还能在免费集合外

用上面的 $|S\rangle$，记 $\rho_S=|S\rangle\langle S|$。在三能级上定义平移 $X|q\rangle=|q+1\rangle$，相位 $Z|q\rangle=\omega^q|q\rangle$。取等权混合

$$
\rho_*=\frac13\bigl(\rho_S+X\rho_S X^\dagger+Z\rho_S Z^\dagger\bigr).
$$

三份 Wigner 表的负格分别位于 $(0,0),(1,0),(0,1)$。在这些位置，三项取平均变为 $0$。其余六格都是 $1/6$。因此 $\rho_*$ 的 Wigner 表非负，mana 为 $0$。

假如它是稳定子混合，它的表就是若干仿射直线上的均匀分布的凸组合。任何穿过一个零点的直线都不能取正权重。枚举三阶相空间的十二条线，只剩 $q=2$、$p=2$ 与 $q+p=2$ 三条线可用。点 $(2,1)$、$(1,2)$、$(1,1)$ 分别只在其中一条线上，且其值都是 $1/6$，于是三条线各需占 $1/2$ 的混合权重。总和大于 $1$，矛盾。

这给出一个明确的束缚例子。$\rho_*$ 在稳定子凸包外，任意多份的 Wigner 表仍处处非负。上一章的非负核保留了每个非零概率分支的非负性。还可以算出这样的输出离目标多远。对单个维数为奇素数 $d$ 的系统，把 Wigner 公式写成 $W_\sigma(q,p)=\operatorname{Tr}(A_{q,p}\sigma)/d$，其中

$$
A_{q,p}=\sum_x\omega^{-px}\,|q-x/2\rangle\langle q+x/2|,
\qquad A_{q,p}^\dagger=A_{q,p},\qquad A_{q,p}^2=I .
$$

最后两个等式来自配对 $x,-x$。设目标 $\psi$ 有一个值为 $-w<0$ 的格子，该格对任一非负输出 $\sigma$ 之差至少为 $w$。由于 $\|A_{q,p}\|_\infty=1$，

$$
dw\le\big|\operatorname{Tr}\big[A_{q,p}(\sigma-\psi)\big]\big|
\le\|\sigma-\psi\|_1.
$$

因此固定目标的迹距离 $\|\sigma-\psi\|_1/2$ 至少是 $dw/2$。例如 $|S\rangle$ 的负格为 $-1/3$，故下界是 $1/2$。这一步约束所有保留分支，与保留概率大小无关。[Gross，第 V 节的混态构造](https://arxiv.org/abs/quant-ph/0602001) · [Veitch 等，负性与束缚魔态](https://arxiv.org/abs/1201.1256)

## 2026 年的三量子比特构造

奇维的证明依赖相空间正性。Kitzinger、Eisert 与 Kunjwal 在 2026 年 11 月 25 日的预印本给出了一个适用于量子比特的闭合集合。关键工具是信道的 Choi 矩阵和部分转置。[量子信道的 Choi 构造](17-channel-capacity.md) · [多量子比特束缚魔态，预印本 v1](https://arxiv.org/abs/2611.34872v1)

设 $\mathcal E(\rho)=\sum_a p_a P_a\rho P_a$ 是 Pauli 信道，$p_a\ge0$ 且和为 $1$。这里用 $\mathcal T$ 记计算基的矩阵转置。若 $\mathcal T\circ\mathcal E$ 完全正，就称 $\mathcal E$ 为 PPT Pauli 信道，等价于其 Choi 态在输出系统上的部分转置为正。令

$$
\mathcal B_n=
\operatorname{conv}\bigl\{\mathcal E(\omega):
\mathcal E\text{ 为 }n\text{ 比特 PPT Pauli 信道},\
\omega\text{ 为 }n\text{ 比特态}\bigr\}.
$$

**为什么多份输入和后选择也逃不出这个集合。** 转置在张量积上因子化，故两条 PPT Pauli 信道的张量积仍满足条件。Clifford 共轭把 Pauli 误差换成另一组 Pauli 误差，且转置把酉共轭 $U(\cdot)U^\dagger$ 换成 $\overline U(\cdot)\overline U^\dagger$，所以也保留条件。附加 $|0\rangle$ 可用完全去相位信道的输出来表示。关键在测量。对最后一比特测 $Z$ 并保留结果 $s$，按最后一位的 Pauli 误差是否翻转计算基分成两项。第 $x$ 项的剩余信道可写为

$$
\mathcal E_x(\tau)=
\langle s|\mathcal E(\tau\otimes|s\oplus x\rangle\langle s\oplus x|)|s\rangle,
\qquad x\in\{0,1\}.
$$

第 $x$ 项只收集最后一比特翻转标志为 $x$ 的 Pauli 项，权重之和与 $\tau$ 无关。非零时，除以权重即可把 $\mathcal E_x$ 归一化成 Pauli 信道。计算基向量的分量为实数，转置可穿过最后的投影，$\mathcal T_{n-1}\circ\mathcal E_x$ 仍完全正。初始状态的两个对角区块分别用这两条子信道处理，再相加归一化，于是每个结果仍在 $\mathcal B_{n-1}$。若保留被测比特，可以加回已知的 $|s\rangle$。一般 Pauli 测量可经 Clifford 化为这个形式，丢弃等价于求和不读结果。[预印本定理 2 与附录 I.2](https://arxiv.org/html/2611.34872v1)

**为什么单量子比特出不了免费八面体。** 一比特 Pauli 信道把 Bloch 三个坐标分别乘上 $\lambda_X,\lambda_Y,\lambda_Z$。其四个 Pauli 误差概率为 $(1\pm\lambda_X\pm\lambda_Y\pm\lambda_Z)/4$，取偶数个负号。转置再翻转 $\lambda_Y$ 的符号，于是 PPT 条件要求两组共八个不等式都成立，等价于
$\lvert\lambda_X\rvert+\lvert\lambda_Y\rvert+\lvert\lambda_Z\rvert\le1$。任何输入的输出 Bloch 向量都落在稳定子八面体内。反过来，各 Pauli 轴上的去相位信道可输出八面体顶点，故 $\mathcal B_1=\mathsf{STAB}_1$。

**怎样确知三量子比特已经越出免费集合。** 沿用[Pauli 的二进制标签](08-error-correction.md#稳定子逻辑算符与距离)，用 $a,b\in\mathbb F_2^3$ 表示 Pauli 串 $P_{a,b}$。每个位置的 $(a_i,b_i)$ 分别以 $(0,0),(1,0),(1,1),(0,1)$ 对应 $I,X,Y,Z$。选 $a,b$ 都非零且 $a\cdot b=0$ 的 21 个标签。取信道 $\mathcal F$ 以 $1/8$ 概率施加恒等，另外每种所选 Pauli 以 $1/24$ 概率共轭。一个标签 $P_{c,d}$ 的特征值由误差反对易时的负号给出，

$$
\lambda_{c,d}=\frac18+\frac1{24}
\sum_{\substack{a\ne0,\ b\ne0\\ a\cdot b=0}}
(-1)^{a\cdot d+b\cdot c}.
$$

固定非零 $a$，内层和为 $4\mathbf1_{\{c\in\{0,a\}\}}-1$。代回便得恒等项特征值 $1$，21 个所选标签上为 $1/3$，其余为 $0$。有非零特征值的标签都含偶数个 $Y$，转置保持它们。因此 $\mathcal T\circ\mathcal F=\mathcal F$，确为 PPT Pauli 信道。

取 $u=|000\rangle$、$v=|+++\rangle$，令 $t=\langle u|v\rangle=1/\sqrt8$，以及 $\phi_\pm=(u\pm v)/\sqrt{2(1\pm t)}$。$\rho_B=\mathcal F(|\phi_+\rangle\langle\phi_+|)$ 属于 $\mathcal B_3$。所选 Pauli 是实对称的，且在 $u$ 和 $v$ 上的对角期望都为零，所以 $\langle\phi_-|P_{a,b}|\phi_+\rangle=0$。恒等也满足这个式子。于是 $\langle\phi_-|\rho_B|\phi_-\rangle=0$，而恒等项单独就使 $\langle\phi_+|\rho_B|\phi_+\rangle\ge1/8$。

若 $S$ 是纯稳定子态的投影，其矩阵元在 $\mathbb Q(i)$ 中，因为它是带符号 Pauli 串的有理平均。把 $v$ 写为 $tw$，其中 $w$ 的各分量为 $1$，就有

$$
\langle u\pm v|S|u\pm v\rangle=A\pm t B,\qquad A,B\in\mathbb Q.
$$

$t$ 无理，故负号式等于 $0$ 就迫使 $A=B=0$，正号式也等于 $0$。若 $\rho_B$ 是稳定子混合，在 $\phi_-$ 上的零期望会迫使每个取正权重的投影都满足这条零条件，于是在 $\phi_+$ 上的期望也为零，矛盾。[预印本命题 5 与附录 I.3](https://arxiv.org/html/2611.34872v1)

结合论文调用的纯态归约定理，任意纯的多量子比特非稳定子态都能经稳定子操作归约出一份单比特魔态。$\mathcal B_1$ 中没有这样的输出，因此任何 $\mathcal B_n$ 输入都无法蒸馏出纯魔态。对每个固定的输出比特数 $m$，允许的 PPT Pauli 概率向量是单纯形与闭的 Choi 正性约束的交集，和输入态空间都紧。$\mathcal E(\omega)$ 因而遍历一个紧集。由 Carathéodory 定理，取凸包时在 $m$ 比特的态空间里至多要混合 $4^m$ 个这样的态，故 $\mathcal B_m$ 也紧。与固定纯魔态的保真度是连续函数，只在输出等于目标时为 $1$，于是在 $\mathcal B_m$ 上有严格小于 $1$ 的最大值。这个界适用于任意输入副本数及所有非零概率保留分支。三比特态 $\rho_B$ 就给出例子，附加免费比特可延伸到更多比特。这里证明了某些非稳定子态不可蒸馏。要决定给定混态能否蒸馏，还需要检验它属于哪个区域，以及哪些条件能给出正向协议。[预印本推论 3 与讨论](https://arxiv.org/abs/2611.34872v1) · [Reichardt 的纯态归约](https://arxiv.org/abs/quant-ph/0608085)

## 催化剂改变转化线路，仍要还账

理想的催化转化有形如 $\rho\otimes\gamma\longrightarrow\sigma\otimes\gamma$ 的输入输出。末尾的 $\gamma$ 必须可以独立回收。只检查催化剂的边缘态会漏掉它与已交付输出的相关性。例如两位等权的 $00,11$ 经典混合，两侧边缘均为 $I/2$，联合态距两个边缘的乘积的迹距离却为 $1/2$。

一个可复用的近似保证可以写在完整的输出上。设协议每次加入一份新输入，对理想输入 $\rho\otimes\gamma$ 的输出与 $\sigma\otimes\gamma$ 的迹距离至多 $\varepsilon$，并以迹保持信道运行。保留先前交付的输出，再把一次协议作用到催化剂与新输入上。由距离的信道收缩性，当前实际联合态与理想联合态的偏差在这一步至多保持原值。再用一次 $\varepsilon$ 的保证作三角估计，$N$ 轮之后与 $\sigma^{\otimes N}\otimes\gamma$ 的总迹距离至多 $\min(1,N\varepsilon)$。若实验有拒收分支，应用这一论证时要把失败标志也纳入输出。对成功分支另行条件化时，还要处理成功概率与条件误差。[态距离和信道收缩](../appendices/quantum-information-tools.md)

Gidney 和 Fowler 给出一个量子比特工厂里的具体例子。以 $|\mathrm{CCZ}\rangle=\mathrm{CCZ}|+\rangle^{\otimes3}$ 为原料，再借一份 $|T\rangle=T|+\rangle$，理想转化交付两份新的 $|T\rangle$ 并返还一份，即

$$
|\mathrm{CCZ}\rangle\otimes|T\rangle\ \longrightarrow\ |T\rangle^{\otimes3}.
$$

这让已经擅长生产 CCZ 资源的架构有了一条生产 $T$ 态的路线。若一个单调量对张量积严格可加，且对整次转化单调，就可将两边共有的 $M(\gamma)$ 化去，仍得 $M(\rho)\ge M(\sigma)$。催化的价值在于无辅助转化可能还有别的约束。实际工厂要另外计再用过程中催化剂的错误、输出之间的相关性和更换周期。[Gidney 与 Fowler，CCZ 到两份 T 态的催化转化](https://doi.org/10.22331/q-2019-04-30-135) · [魔态工厂的预算](12-magic-and-non-clifford.md)

另一个术语叫魔态稀释（magic state dilution）。小角旋转需要的辅助态会随角度趋零而趋近稳定子态。针对这些态的方案可以换一种制备路径，降低每次小角旋转消耗的昂贵输入份数。这里变化的是目标态和角度。蒸馏同一种目标态时，压低的是围绕该目标的噪声。[Campbell 与 O’Gorman，小角旋转与魔态稀释](https://arxiv.org/abs/1603.04230)

<div data-mb-exercise="mana-qutrit-success-bound">

设 $0\le t\le1$ 且 $\rho_t=(1-t)I/3+t|S\rangle\langle S|$。先算哪段 $t$ 使 $\mathcal M(\rho_t)=0$。再取 $t=1/2$，若一个稳定子协议尝试用一份 $\rho_t$ 精确制备一份 $|S\rangle$，用 $L$ 的强单调性给出成功率上界。

</div>

<div data-mb-solution="mana-qutrit-success-bound-answer" data-mb-for="mana-qutrit-success-bound">

$I/3$ 的 Wigner 表每格为 $1/9$。原来唯一负格的新值为 $(1-4t)/9$，其余始终为正，故 $0\le t\le1/4$ 时 mana 为零。$t=1/2$ 时 $L=1+2/9=11/9$，目标 $L=5/3$。即使所有失败态的 $L$ 都等于 $1$，仍有 $11/9\ge p(5/3)+(1-p)$，因此 $p\le1/3$。这只排除了更高的概率。

</div>

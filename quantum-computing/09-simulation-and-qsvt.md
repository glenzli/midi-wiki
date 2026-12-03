# 量子模拟、块编码与 QSVT

把一条自旋链都初始化为向上，突然打开横向磁场和相邻自旋之间的耦合。过一段时间再看链中央，向上的比例是多少？这个问题给出了量子模拟的完整接口。要指定动力学和初态，还要告诉装置测哪一项、容许多大误差。以下沿用[量子态与测量](04-state-measurement.md)、[酉电路](05-gates-circuits.md)以及[相位估计](06-quantum-algorithms.md)中的记号。

用可控的量子系统模拟另一套量子动力学，是 Feynman 在 1982 年提出的研究方向。接下来从这条自旋链算起，再把同样的输入、误差与读出问题带到更一般的算法表示里。[Feynman，Simulating physics with computers](https://doi.org/10.1007/BF02650179)

## 自旋链的输入与可测输出

以开放边界的横场 Ising 链为例。取 $\hbar=1$，$X_j$ 和 $Z_j$ 分别表示作用于第 $j$ 个自旋的两个 Pauli 算子，$J$ 和 $g$ 给出能量尺度。

$$
H=J\sum_{j=1}^{n-1} Z_jZ_{j+1}+g\sum_{j=1}^{n}X_j,\qquad
U(t)=e^{-iHt}.
$$

这里的经典输入包括链长 $n$、耦合参数 $J,g$、时间 $t$、测量位置 $\ell$ 和误差要求。输入还要说明如何制备初态。选 $\lvert\psi_0\rangle=\lvert0\rangle^{\otimes n}$ 时，只需初始化。其他输入可以给出制备电路，制备本身的成本要计入。模型的每一项作用在至多两个自旋上，输入可以按位置和系数列出。直接给出一个无结构的 $2^n\times 2^n$ 矩阵，意味着另一种完全不同的输入规模。

要估计的输出是局部磁化

$$
m_\ell(t)=
\langle\psi_0\rvert U(t)^\dagger Z_\ell U(t)\lvert\psi_0\rangle.
$$

可以先用一项手算结果标定电路。取 $J=0$，各单比特的演化相互独立。由 $X^2=I$，指数的偶数次幂和奇数次幂分别合并为余弦和正弦。

$$
e^{-igtX}|0\rangle=\cos(gt)|0\rangle-i\sin(gt)|1\rangle,
\qquad m_\ell(t)=\cos^2(gt)-\sin^2(gt)=\cos(2gt).
$$

对一般的 $J$，每次重新制备、演化和测量，仍得到 $\pm1$ 中的一个，读到向上的概率是 $(1+m_\ell(t))/2$。对 $N$ 次独立、同分布的读数取均值 $\widehat m$，Hoeffding 不等式给出

$$
\Pr\!\left(\left\lvert \widehat m-m_\ell(t)\right\rvert>\epsilon_{\rm stat}\right)
\le 2e^{-N\epsilon_{\rm stat}^2/2}.
$$

为了把失败概率控制到 $\delta$ 以下，可以取 $N\ge 2\epsilon_{\rm stat}^{-2}\log(2/\delta)$。这是测量固定单点期望值的采样上界。若可相干调用整个状态制备与演化、其逆以及所需的反射，振幅估计能在固定成功概率下把精度对应的调用次数降到 $O(1/\epsilon_{\rm stat})$。这会改变电路深度和控制要求。应区分单次演化多深、实验要重复多少次、最后读多少个量。[Hoeffding，有界变量的概率不等式](https://doi.org/10.1080/01621459.1963.10500830) · [Brassard 等，量子振幅估计](https://arxiv.org/abs/quant-ph/0005055)

实际读数围绕装置的平均值波动。理想算法近似、模型认知偏差以及实验装置误差都可以让这个平均值偏离目标。设实现的理想酉矩阵 $\widetilde U$ 与目标 $U$ 的算符范数差不超过 $\eta$。对 $\|O\|\le1$ 的可观测量，

$$
\left\|\widetilde U^\dagger O\widetilde U-U^\dagger OU\right\|
\le
\left\|\widetilde U^\dagger O(\widetilde U-U)\right\|
+\left\|(\widetilde U^\dagger-U^\dagger)OU\right\|
\le 2\eta.
$$

因此演化的误差上界可以转成读数平均值的误差预算。把重复次数加倍会减少采样波动。电路近似造成的偏差需要通过更精细的模拟来控制，硬件误差则需要另做校准和验证。

## Trotter 公式把局域项变成可执行门

写成 $H=A+B$，其中 $A$ 含所有 $ZZ$ 项，$B$ 含所有 $X$ 项。两组内部各自对易，所以每组演化可以精确分解成局部门。在同一条边上实施 $e^{-i\theta Z_jZ_{j+1}}$，可以先做一个 CNOT，把奇偶信息写到目标位，然后做 $R_z(2\theta)=e^{-i\theta Z}$，再用 CNOT 复原。$X$ 项则由单比特旋转实现。若硬件只允许每个比特同一时刻参与一个两比特门，可以把链上的边按奇偶交替排成两层。

一阶 Lie–Trotter 公式把时间 $t\ge0$ 分成 $r$ 个小步，令 $h=t/r$，用

$$
S(h)^r,\qquad S(h)=e^{-iAh}e^{-iBh},
$$

近似 $e^{-i(A+B)t}$。两组的非对易性恰好决定了误差。把中间变量写成 $s$，微分得

$$
S'(s)=-i\left(A+e^{-iAs}Be^{iAs}\right)S(s).
$$

把 $S(s)$ 看作带时间依赖生成元的演化，其与目标生成元 $A+B$ 的差来自共轭的 $B$。由于

$$
e^{-iAs}Be^{iAs}-B
=-i\int_0^s e^{-iAu}[A,B]e^{iAu}\,du,
$$

这个生成元差的范数至多为 $s\|[A,B]\|$，其中 $[A,B]=AB-BA$。取比较过程 $e^{i(A+B)s}S(s)$，对其导数从 $0$ 到 $h$ 积分。乘在导数两边的演化算子是酉的，保留算符范数，从而得到

$$
\|S(h)-e^{-i(A+B)h}\|
\le \frac{h^2}{2}\|[A,B]\|.
$$

令 $T=e^{-i(A+B)h}$ 并记 $S=S(h)$。在 $r$ 步乘积里依次替换单步，得到

$$
S^r-T^r=\sum_{j=0}^{r-1}S^{r-1-j}(S-T)T^j.
$$

每个单步误差的左右因子都是酉矩阵，范数为 $1$。将三角不等式和上面的单步界合起来，便有

$$
\left\|S(t/r)^r-e^{-i(A+B)t}\right\|
\le \frac{t^2}{2r}\|[A,B]\|.
$$

对这条链，每个 $Z_jZ_{j+1}$ 只与 $X_j$、$X_{j+1}$ 有非零对易子。每个带系数的对易子范数为 $2\lvert Jg\rvert$，所以 $\|[A,B]\|\le4(n-1)\lvert Jg\rvert$。对易子界保留了模型的局域结构。两组完全对易时，一步就是精确演化。对一个局部可观测量，还可以利用有限时间内影响传播的范围，给出比全链算符范数更有针对性的误差界。[Childs 等，Trotter 误差和对易子标度](https://doi.org/10.1103/PhysRevX.11.011020)

二阶对称公式把 $A$ 分成前后两个半步。

$$
S_2(h)=e^{-iAh/2}\,e^{-iBh}\,e^{-iAh/2}.
$$

乘开到 $h^2$ 阶，可以看到二阶交叉项按 $AB+BA$ 出现，和目标指数的展开一致。严格的单步上界可用三重乘积中的二重对易子表示。

$$
\|S_2(h)-e^{-i(A+B)h}\|
\le h^3
\left(\frac{\|[A,[A,B]]\|}{24}
     +\frac{\|[B,[A,B]]\|}{12}\right).
$$

对固定 $A,B$，重复 $r$ 步给出 $O(t^3/r^2)$ 的全局误差。乘积公式适合能便宜地实施局部演化的设备。提高阶数或缩短步长会改变门数和调度，实际选择取决于误差需求与线路代价。[Childs 等，命题 16](https://arxiv.org/abs/1912.08854)

## 把哈密顿量放进一个酉矩阵的块里

另一条路线直接对 $H$ 的谱做函数变换。$H$ 本身通常是厄米矩阵，其算符范数也可能大于 $1$。取 $\alpha>0$ 且 $\alpha\ge\|H\|$，引入 $a$ 个辅助量子比特，构造一个更大的酉矩阵 $V$，使其在辅助寄存器全为零的对应块上等于 $H/\alpha$。

$$
(\langle 0^a\rvert\otimes I)V(\lvert 0^a\rangle\otimes I)
=H/\alpha.
$$

这称为 $H$ 的精确**块编码**。如果制备 $\lvert0^a\rangle\lvert\psi\rangle$，做 $V$ 后测量辅助位，得到全零的概率是 $\|(H/\alpha)\lvert\psi\rangle\|^2$。模拟算法通常保持辅助位相干，在多轮调用中组织各块的干涉。

给定简洁描述 $H=\sum_{j=0}^{L-1}h_j P_j$，其中 $P_j$ 是 Pauli 串，$h_j$ 为非零实数，可以按下列方式实现块编码。取 $\alpha=\sum_j |h_j|$，设计制备门 $P$ 和选择门 $S$。

$$
\begin{aligned}
P\lvert0^a\rangle&=\sum_{j=0}^{L-1}\sqrt{|h_j|/\alpha}\,\lvert j\rangle,\\
S(\lvert j\rangle\lvert\psi\rangle)&=\lvert j\rangle\,\operatorname{sgn}(h_j)P_j\lvert\psi\rangle,\\
V&=(P^\dagger\otimes I)\,S\,(P\otimes I).
\end{aligned}
$$

未用到的标签可让 $S$ 作恒等操作。夹取辅助零块时，制备振幅和它的共轭相乘，得到权重 $|h_j|/\alpha$。接口于是确实给出 $\sum_j h_j P_j/\alpha$。这里的 $S$ 和 $V$ 都是厄米幺正，满足 $V^2=I$。系数表怎样转成 $P$、位置怎样控制 $S$、实现精度是多少，都影响实际成本。归一化系数 $\alpha$ 也参与算法步数。在 $H$ 的各项发生抵消时，$\sum_j |h_j|$ 可能明显大于 $\|H\|$。[Low 与 Chuang，Qubitization](https://doi.org/10.22331/q-2019-07-12-163) · [Gilyén 等，块编码与奇异值变换](https://arxiv.org/abs/1806.01838)

## Qubitization 把每个能量变成二维转角

先处理上面的厄米块编码 $V^2=I$。令信号投影 $\Pi=\lvert0^a\rangle\langle0^a\rvert\otimes I$，反射 $R=2\Pi-I$，令 $W=RV$。取一个归一化本征态 $H\lvert E\rangle=E\lvert E\rangle$，记 $x=E/\alpha$。信号态是 $\lvert q\rangle=\lvert0^a\rangle\lvert E\rangle$，满足 $\Pi V\lvert q\rangle=x\lvert q\rangle$。若 $\lvert x\rvert<1$，定义 $y=\sqrt{1-x^2}$，把 $V\lvert q\rangle$ 的剩余部分归一化为

$$
\lvert b\rangle=\frac{V\lvert q\rangle-x\lvert q\rangle}{y}.
$$

于是 $\Pi\lvert b\rangle=0$，且 $\lvert b\rangle$ 与 $\lvert q\rangle$ 正交。由 $V^2=I$ 可以直接算出 $V\lvert b\rangle=y\lvert q\rangle-x\lvert b\rangle$。两向量张成的空间对 $V$ 和 $R$ 都不变，按 $(\lvert q\rangle,\lvert b\rangle)$ 排列，有

$$
V=\begin{pmatrix}x&y\\y&-x\end{pmatrix},\qquad
R=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad
W=\begin{pmatrix}x&y\\-y&x\end{pmatrix}.
$$

这正是一个平面旋转。令 $\theta=\arccos x$，$W$ 的两个本征值是 $e^{\pm i\theta}$。在 $x=\pm1$ 时，信号态本身生成一个不变的一维空间。多个能量的信号态叠加时，对所有正交能量本征向量可以同时应用同一组门，每个分量在自己的不变空间里演化。这里的结构和[Grover 的二维旋转](06-quantum-algorithms.md)有相同的几何起点。此处角度携带的是能量。

做 $k$ 次 $W$，回到信号方向的振幅是 $\cos(k\theta)=T_k(x)$，其中 $T_k$ 是第一类 Chebyshev 多项式。试取单比特 $H=3Z+4X$，其平方是 $25I$，本征值为 $\pm5$，用上面的构造有 $\alpha=7$。在 $E=5$ 的空间内，$x=5/7$，$y=\sqrt{24}/7$。两次 $W$ 的左上角是

$$
T_2(5/7)=(5/7)^2-(\sqrt{24}/7)^2=\frac{1}{49}.
$$

这里出现的是返回信号块的振幅 $1/49$。直接测辅助寄存器，得到全零的概率则是 $1/2401$。量子信号处理要控制的是前一个数。得到 $T_k(H/\alpha)$ 的块，也不妨碍另用相位估计从 $W$ 的本征相位读取能量。两种做法对应不同的输出任务。[Low 与 Chuang，二维不变子空间与谱变换](https://doi.org/10.22331/q-2019-07-12-163)

## 相位门怎样合成一个谱函数

在二维空间内可以靠辅助寄存器这一侧选择相位 $\phi$，施加

$$
D_\phi=e^{i\phi R}=
\begin{pmatrix}e^{i\phi}&0\\0&e^{-i\phi}\end{pmatrix}.
$$

例如交替实施两次 $W$ 与一个 $D_\phi$，矩阵的左上角变为

$$
\langle q\rvert W D_\phi W\lvert q\rangle
=e^{i\phi}x^2-e^{-i\phi}(1-x^2)
=\cos\phi\,T_2(x)+i\sin\phi.
$$

所以只改变一个相位，就能在相同的查询次数下改变多项式。要看到一般次数的规律，设 $U_d$ 是执行 $d$ 次 $W$ 后的二维酉矩阵，第一列写成 $(P_d(x),yQ_d(x))^{\mathsf T}$。从 $U_0=I$ 开始，每次左乘 $W D_{\phi_d}$，矩阵乘法给出

$$
\begin{aligned}
P_{d+1}(x)&=xe^{i\phi_d}P_d(x)+(1-x^2)e^{-i\phi_d}Q_d(x),\\
Q_{d+1}(x)&=-e^{i\phi_d}P_d(x)+xe^{-i\phi_d}Q_d(x),\\
P_0(x)&=1,\qquad Q_0(x)=0 .
\end{aligned}
$$

对 $d\ge1$ 归纳得到 $\deg P_d\le d$、$\deg Q_d\le d-1$，两者奇偶性分别为 $d$ 和 $d-1$ 的奇偶性。第一列的范数为 $1$，进一步要求

$$
|P_d(x)|^2+(1-x^2)|Q_d(x)|^2=1,\qquad -1\le x\le1.
$$

特别地，$|P_d(\pm1)|=1$。例如 $x^2/2$ 有适当的次数、奇偶性和区间内模长，却不能成为这列中的 $P_2$。下一步用辅助维度和投影提取有界实多项式，单独提取的算子块可以有小于一的端点模长。

这套单个二维空间的相位设计称为**量子信号处理**（QSP）。把它应用到大酉矩阵中由各奇异值定义的二维空间，就得到**量子奇异值变换**（QSVT）。一般矩形块 $A=\sum_j\sigma_j\lvert u_j\rangle\langle v_j\rvert$ 上，奇多项式可以在对应投影之间实现 $\sum_j p(\sigma_j)\lvert u_j\rangle\langle v_j\rvert$，偶多项式在输入侧或输出侧的奇异向量子空间内作用。对厄米 $H$，可组织出保留带符号能量的本征值变换，即把 $E/\alpha$ 映到 $p(E/\alpha)$。例如 Gilyén 等给出实多项式的任意奇偶性构造，当 $\max_{x\in[-1,1]}|p(x)|\le1/2$ 时，可以额外用辅助位组合奇、偶部分。需要出口投影的结果是一个算子块，执行完整算法需继续管理该块的归一化、成功概率和辅助位。[Gilyén 等，量子奇异值变换与定理 56](https://arxiv.org/abs/1806.01838)

要模拟动力学，目标函数是 $f(x)=e^{-i\alpha t x}$。余弦和正弦分别为偶函数和奇函数，可以分开进行多项式近似，再用额外辅助位相干组合。标准模拟构造通过振幅放大把组合时引入的常数缩放恢复到接近单位振幅，避免为每一步单独做后选择。Chebyshev 多项式之所以自然，是因为 $x=\cos\theta$ 时，目标函数的 Fourier 展开直接变成

$$
e^{-izx}=J_0(z)+2\sum_{k=1}^{\infty}(-i)^kJ_k(z)T_k(x),
\qquad z=\alpha t,
$$

其中 $J_k$ 是第一类 Bessel 函数。截断时控制系数尾部，就能控制整个区间的逼近误差。谱分解把函数逼近误差逐项变成算符误差，因为

$$
\bigl\|p(H/\alpha)-e^{-iHt}\bigr\|
   =\max_{E\in\operatorname{spec}(H)}|p(E/\alpha)-e^{-iEt}|
   \le\max_{x\in[-1,1]}|p(x)-e^{-i\alpha tx}|.
$$

实际构造通过相位序列和辅助位实现这个近似，而多项式的次数控制调用块编码的次数。

在精确块编码作为已给定酉查询、精度为 $\epsilon$ 的模型中，有 $O(\alpha|t|+\log(1/\epsilon))$ 的上界。更精确地，对非平凡的最坏情况查询问题，Gilyén 等的推论 60 给出

$$
\Theta\!\left(
\alpha|t|+
\frac{\log(1/\epsilon)}
     {\log\!\left(e+\log(1/\epsilon)/(\alpha|t|)\right)}
\right).
$$

在只需极粗精度或时间极短时，也可以先检查 $\|e^{-iHt}-I\|\le |t|\|H\|$。查询上界和相应下界都依赖接口。在只给出一般 Pauli 项表时，要把一次块编码的门数、受控操作、额外辅助位、相位编译精度，以及之后的测量次数都算进去。相比之下，乘积公式可以直接用硬件熟悉的局部演化，也容易利用并行性。两种方法在同一误差目标下的端到端比较，要求对同一个输入模型和观测量算账。[Gilyén 等，定理 58 与推论 60](https://arxiv.org/abs/1806.01838)

## 基态能量需要另一个输入条件

有了受控 $e^{-iH\tau}$，就可以从本征相位 $-E\tau$ 估计能量。需要先知道足以消除相位回绕的能谱范围。若该范围的宽度乘 $\tau$ 小于 $2\pi$，可以从估计角定位相应的能量区间。用标准相位估计的 $m$ 位相位寄存器，受控演化时长最长为 $2^{m-1}\tau$，分辨率量级是 $1/(2^m\tau)$。这样得到的相干演化时间与目标能量分辨率的倒数同阶，此外还要为电路误差和置信度安排预算。

初态有多少基态成分是另一个量。设基态投影为 $\Pi_0$，制备态为 $\lvert\psi_{\rm prep}\rangle$，则抽到基态分量的概率为

$$
p_0=\|\Pi_0\lvert\psi_{\rm prep}\rangle\|^2.
$$

在正确识别相位的概率有固定下界时，反复制备以至少一次抽到基态分量，一般要按 $1/p_0$ 量级付费。可以使用可实现的谱过滤与振幅放大，但它们需要相干制备、足够的谱分辨率或合适的已知能量窗。得到一个低能量候选之后，仍要说明依据什么能判断它接近全局最低。对一般二局域哈密顿量，若承诺最低本征值要么 $\le a$、要么 $\ge b$，且两个判定阈值相差 $b-a\ge1/\operatorname{poly}(n)$，区分两种情形是 QMA 完全问题。这个区间描述判定精度。这个结论针对一般实例。具体材料、模型或对称性约束可以显著改变制备难度和可用的经典基线。[Kempe、Kitaev 与 Regev，局域哈密顿量问题的复杂度](https://arxiv.org/abs/quant-ph/0406180)

## 2025–2026 年的实机证据说明了什么

这条一维最近邻横场 Ising 链本身有很强的经典基线。将自旋变量变换为费米子后，哈密顿量可以用自由费米子方法处理，基态能量等量可据此求解。它适合检验电路和误差分析。若要论证计算优势，应选定具体的输入、可观测量和误差，再检查相应经典算法能利用多少结构。[Pfeuty，一维横场 Ising 模型的精确解](https://doi.org/10.1016/0003-4916(70)90270-8)

**数字模拟的精度如何验证。** Fischer 等发表于 2026 年 *Nature Physics* 的实验，用 $91$ 个超导量子比特运行离散时间的多体电路。目标量是特定的关联函数。实验先选择 kicked Ising 模型的双酉点，此时电路张量在时空两种方向上均具相应的酉结构，某些关联函数有解析答案。可以用这些答案检查硬件噪声学习和误差缓解是否有效。研究者再偏离双酉点，与可算范围内的张量网络模拟进行比较。这支持了在相应线路、观测量和误差缓解设置下的模拟能力。给定点上的解析基线同时说明，量子比特数和演化看起来复杂，仍可以伴随可高效计算的特定观测量。[Fischer 等，数字模拟多体量子混沌](https://doi.org/10.1038/s41567-025-03144-9)

**模拟器实现了哪个模型。** Kraft 等发表于 2026 年 *Physical Review X* 的工作，让离子阱装置原生实现长程 Ising 型相互作用，并从实验数据学习有效哈密顿量以及描述开放系统耗散的 Lindbladian。在最多 $51$ 个离子的实验中，他们还将学习得到的参数不确定性传播到所选观测量，并用独立运行的测量做交叉检查。关键限制可以从论文图 8 读出。该规模上给出的预测区间借助张量网络演化构造，且传播误差时采用了只用哈密顿量部分演化的近似。某些读数与预测存在偏差。统计区间度量所选模型内的不确定性，模型遗漏、正则化和未充分描述的退相干还可能带来系统偏差。这是对模拟器及其误差的量化证据。[Kraft 等，带误差界的量子模拟，图 8 与模型限制](https://arxiv.org/abs/2511.23392)

**速度比较可以在哪个范围内成立。** Google Quantum AI 等于 2025 年发表量子回波实验。装置交替运行正向与反向电路，加入局部扰动，通过回波估计高阶时间乱序关联函数。论文图 4 报告了 $65$ 比特布局的硬件读数，并用至多 $40$ 比特的多组实验估计误差表现。作者同时评估特定精度下经典算法的计算成本，给出针对选定任务和实例的性能比较。要复核这样的比较，需分别追问大规模读数的精度如何建立、经典用时是直接实测还是根据计算代价估算、哪些张量收缩和近似方法进入了比较。对随机电路上一个回波量的证据，直接覆盖的是这一类任务。化学基态或材料动力学各自需要可制备的输入、可核验的输出与匹配的经典基线。[Google Quantum AI 等，量子回波原始论文，图 4 与方法](https://doi.org/10.1038/s41586-025-09526-6)

因此读实验时，应当明示三种预算。哈密顿量模拟算法的误差界描述电路离目标演化多近。实机验证描述实际装置在特定时间、输入和观测量下表现如何。速度比较则要求对同一个精度指标交付同一个答案，同时计入制备、校准、采样、后处理以及经典计算的整条执行链。 [怎样选择经典基线](11-classical-simulability.md)

<div data-mb-exercise="simulation-trotter-budget">

**练习。** 在上述开放链中取 $n=6$，$J=0.5$，$g=0.8$，演化到 $t=2$。用一阶乘积公式和本章的全链误差界，给出保证 $\eta\le0.02$ 的步数。这个结果可为 $\|O\|\le1$ 的局部可观测量保证多大的近似偏差？

</div>

<div data-mb-solution="simulation-trotter-budget-answer" data-mb-for="simulation-trotter-budget">

有 $\|[A,B]\|\le4(n-1)|Jg|=8$，所以一阶公式的上界为 $2^2\cdot8/(2r)=16/r$，取 $r=800$ 足够。演化近似导致的可观测量偏差至多 $2\eta=0.04$。实验总误差还要加上采样、制备、读出和其他硬件项。若只关心某个局部观测量，可尝试使用它的特定误差界再选择步数。

</div>

[前置　量子态、测量与纠缠](04-state-measurement.md) · [前置　从酉矩阵到可执行电路](05-gates-circuits.md) · [前置　量子算法怎样提取答案](06-quantum-algorithms.md) · [相关原理　硬件与噪声](07-hardware-noise.md)

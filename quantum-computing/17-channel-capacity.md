# 信道、环境与量子容量

上一章用弛豫和退相干描述硬件噪声。要判断一段噪声能否纠正，还要追踪噪声怎样作用在与别处纠缠的输入上。我们从这种联合输入出发引入完全正性，用同一个等距演化同时描述接收端和环境，再计算一个可以精确求解的量子容量例子。

## 完全正性来自与参考系的纠缠

设 $\mathcal N:A\to B$ 是对密度矩阵作线性延拓得到的映射。迹保持保证每次使用后总概率为 $1$。当 $A$ 可能与任意参考系统 $R$ 纠缠时，还要求 $\operatorname{id}_R\otimes\mathcal N$ 把正半定算子送到正半定算子。这就是完全正性。

矩阵转置说明只检查孤立输入为什么会漏掉条件。转置保持单个密度矩阵的特征值，但对二比特 Bell 态 $|\Phi^+\rangle=(|00\rangle+|11\rangle)/\sqrt2$ 的第二个因子做转置，会得到交换算符的一半。

$$
(\operatorname{id}\otimes T)(|\Phi^+\rangle\langle\Phi^+|)
=\frac12\sum_{i,j=0}^1 |ij\rangle\langle ji|.
$$

反对称向量 $(|01\rangle-|10\rangle)/\sqrt2$ 的特征值为 $-1/2$，沿该方向投影所得数值为负，违反了概率非负性。

有限维中可以用一张矩阵检查所有参考系统。取未归一化的 $|\Omega\rangle=\sum_{j=1}^{d_A}|j\rangle_R|j\rangle_A$，定义信道的 Choi 矩阵

$$
J_{\mathcal N}
=(\operatorname{id}_R\otimes\mathcal N)(|\Omega\rangle\langle\Omega|)
=\sum_{i,j}|i\rangle\langle j|_R\otimes\mathcal N(|i\rangle\langle j|).
$$

完全正性给出 $J_{\mathcal N}\succeq0$。反过来，若 $J_{\mathcal N}=\sum_\ell|v_\ell\rangle\langle v_\ell|$，把每个 $v_\ell$ 写成 $\sum_j |j\rangle_R\otimes K_\ell |j\rangle_A$，逐块比较 $(i,j)$ 位置就得到

$$
\mathcal N(\rho)=\sum_\ell K_\ell\rho K_\ell^\dagger.
$$

将此式扩展到任意参考系，每项仍由 $I_R\otimes K_\ell$ 作共轭，故有完全正性。再计算对输出求迹的矩阵元，

$$
\langle i|\operatorname{Tr}_B J_{\mathcal N}|j\rangle
=\operatorname{Tr}\mathcal N(|i\rangle\langle j|)
=\sum_\ell\langle j|K_\ell^\dagger K_\ell|i\rangle .
$$

迹保持可在矩阵单位 $|i\rangle\langle j|$ 上逐一检查，要求这个值等于 $\delta_{ij}$。因此 $\operatorname{Tr}_B J_{\mathcal N}=I_R$ 和 $\sum_\ell K_\ell^\dagger K_\ell=I_A$ 都是迹保持的判准。由谱分解得到的 Kraus 算符恰有 $\operatorname{rank}J_{\mathcal N}$ 个。含 $m$ 个 Kraus 算符的表示把 $J_{\mathcal N}$ 写成至多 $m$ 个秩一项之和，因此 $m\ge\operatorname{rank}J_{\mathcal N}$。谱分解恰好达到这个下界。[IBM Quantum Learning，三种信道表示的等价性](https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/quantum-channels/representation-equivalence)

Stinespring 表示把系统嵌入包含环境的更大空间。令 $V|\psi\rangle=\sum_\ell K_\ell|\psi\rangle_B|\ell\rangle_E$。Kraus 完备条件给出 $V^\dagger V=I_A$。从 $V\rho V^\dagger$ 丢掉 $E$，得到接收方看见的 $\mathcal N(\rho)$。丢掉 $B$，则得到环境看见的互补信道 $\mathcal N^c(\rho)$。纠错时，环境留下多少与逻辑态有关的信息，决定了接收端能保住多少相干性。[Knill–Laflamme 条件的推导](10-scalable-fault-tolerance.md)

这个表示也为下一章的纠错条件给出直观的代数形式。环境的矩阵元为

$$
[\mathcal N^c(\rho)]_{ab}=\operatorname{Tr}(\rho K_b^\dagger K_a).
$$

设 $P$ 投影到保存逻辑态的码空间，且 $\rho=P\rho P$。若每个压缩算子 $PK_b^\dagger K_aP$ 都是 $P$ 的标量倍数，环境矩阵元就与所编码的具体态无关。下一章将给出可纠错的判准，证明这个条件还足以构造恢复操作。[量子纠错与容错计算](08-error-correction.md)


## 接收方与环境之间的熵差

设输入 $\rho_A$ 的纯化为 $|\psi\rangle_{RA}$，即对 $R$ 取部分迹后得到 $\rho_A$。施加 $V$ 得到三个系统上的纯态。由于 $RB$ 和 $E$ 的非零谱相同，相干信息可以写成

$$
I_{\mathrm c}(\rho,\mathcal N)
=S(B)-S(E)=S(B)-S(RB)=-S(R|B).
$$

熵 $S(\sigma)=-\operatorname{Tr}(\sigma\log_2\sigma)$ 以位计。若 $RB$ 是纯 Bell 对，则 $S(B)=1,\ S(E)=0$，接收方完整保有一个量子比特与参考系的纠缠。若同一个 Bell 对落在 $RE$，熵差就是 $-1$。

无记忆信道允许使用 $n$ 次 $\mathcal N^{\otimes n}$，编码可以把输入纠缠在这 $n$ 次使用之间。无额外通信辅助的量子容量，是可靠传输未知量子态的渐近速率，允许译码误差趋于零，并要求保住所传状态和参考系的纠缠。量子信道编码定理给出

$$
Q(\mathcal N)=
\lim_{n\to\infty}\frac1n\max_{\rho_{A^n}}
I_{\mathrm c}(\rho_{A^n},\mathcal N^{\otimes n}).
$$

设 $a_n$ 为第 $n$ 个最大值。两块各用自己的最优输入时，联合输出和环境分别都是乘积态，熵直接相加，因此 $a_{m+n}\ge a_m+a_n$。纯输入给出相干信息 $0$，同时接收端熵至多为 $n\log_2 d_B$，故 $0\le a_n\le n\log_2 d_B$。取 $a_0=0$。固定块长 $m$，将 $n$ 写成 $qm+r$（$0\le r<m$），用 $q$ 个长为 $m$ 的块和一个剩余块得到 $\liminf_n a_n/n\ge a_m/m$。再对 $m$ 取上确界，就得到有限的极限 $Q=\sup_m a_m/m$。这条超可加序列的论证解释了为什么要比较整块的单位速率。

直接优化单次输入一般只给出可达下界。一个能够消去极限的条件是**可降级**，即存在信道 $\mathcal D$ 使 $\mathcal N^c=\mathcal D\circ\mathcal N$。对两次使用，把联合输入的熵差拆开，有

$$
I_{\mathrm c}(\rho_{12},\mathcal N^{\otimes2})
=I_{\mathrm c}(\rho_1,\mathcal N)+I_{\mathrm c}(\rho_2,\mathcal N)
-I(B_1:B_2)+I(E_1:E_2).
$$

这里 $I(U:W)=S(U)+S(W)-S(UW)$ 是量子互信息。施加局部信道不能增大互信息，故可降级信道满足 $I(E_1:E_2)\le I(B_1:B_2)$。重复这个二分论证，多次使用的最大相干信息至多是单次最优值之和。使用乘积输入就取到该和。反向关系称为**反可降级**，即 $B$ 可由 $E$ 模拟。对固定的参考系 $R$，有 $I_{\mathrm c}(\rho,\mathcal N)=I(R:B)-S(R)$，这把相干信息的比较化为对接收端的互信息数据处理。由 $I(R:B)\le I(R:E)$ 及 $I_{\mathrm c}(\rho,\mathcal N^c)=-I_{\mathrm c}(\rho,\mathcal N)$，得到每个输入的 $I_{\mathrm c}(\rho,\mathcal N)\le0$。[相对熵与互信息的数据处理](../appendices/quantum-information-tools.md)同一模拟能逐次使用，容量便为零。[Devetak，量子信道容量定理](https://arxiv.org/abs/quant-ph/0304127) · [Devetak 与 Shor，可降级信道](https://arxiv.org/abs/quant-ph/0311131)

## 可精确求解的擦除信道

擦除意味着接收方能区分收到一份状态和此次丢失。设输入维数为 $d$，擦除概率为 $p$，将正交的擦除旗标记为 $|e\rangle$。等距嵌入可写成

$$
V|\psi\rangle
=\sqrt{1-p}\,|\psi\rangle_B|e\rangle_E+
\sqrt p\,|e\rangle_B|\psi\rangle_E .
$$

对 $E$ 取迹时，两条分支的环境支撑正交，交叉项消失，故 $\rho_B=(1-p)\rho\oplus p|e\rangle\langle e|$。记 $\rho$ 的特征值为 $\lambda_i$，则 $\rho_B$ 的特征值为 $(1-p)\lambda_i$ 与 $p$。代入熵的定义时，将 $\log_2[(1-p)\lambda_i]$ 拆成两项，得到 $h_2(p)+(1-p)S(\rho)$。对 $B$ 取迹则交换 $p$ 与 $1-p$，所以

$$
S(B)=h_2(p)+(1-p)S(\rho),\qquad
S(E)=h_2(p)+p S(\rho),\qquad
I_{\mathrm c}=(1-2p)S(\rho).
$$

若 $p\le1/2$，从 $B$ 模拟 $E$ 时保留原本收到的状态，条件概率取 $p/(1-p)$，其余输出旗标。若 $p\ge1/2$，可由 $E$ 对称地模拟 $B$，条件保留概率为 $(1-p)/p$。分别应用可降级与反可降级的结论，就有

$$
Q(\mathcal E_p)=\max\{0,1-2p\}\log_2 d.
$$

若另允许免费的双向经典通信，双方可在每次成功时共享一对 $d$ 维最大纠缠态，得到每次使用平均 $(1-p)\log_2 d$ 个 ebit，并用它们做隐形传态。这也给出上界。用与输入独立的随机标志模拟擦除，成功时消费一对最大纠缠态来模拟一次传态，失败时输出旗标。对两端而言，这就模拟了原信道，包括它与参考系统的关联。局域操作和经典通信无法凭空增加纠缠，因而该模拟所用纠缠率也上界了原信道的双向辅助容量。经典消息可以用正交态承载并用经典擦除码达到速率 $(1-p)\log_2d$。反过来，即使联合编码多次输入，擦除位置也与消息独立。给定具体成功位置，设其中有 $k$ 次成功，接收端得到维数为 $d^k$ 的系统。若均匀消息 $X$ 对应状态 $\rho_x$，量测读数 $Y$ 的互信息满足 Holevo 界 $I(X:Y)\le S(\sum_x p_x\rho_x)-\sum_x p_xS(\rho_x)\le k\log_2d$。第一步是对接收系统做量测的数据处理。擦除位置和消息独立，所以对旗标平均就得到 $n(1-p)\log_2d$ 的信息上界。若消息有 $M\ge2$ 种、译码错误率为 $\epsilon$，按正误分支估计条件熵给出 $H(X|Y)\le h_2(\epsilon)+\epsilon\log_2(M-1)$，从而把信息上界变成可靠传输的速率上界。[Bennett、DiVincenzo、Smolin，量子擦除信道的各类容量](https://doi.org/10.1103/PhysRevLett.78.3217)

| 资源和目标 | 每次信道使用的渐近速率 | $d=2,\ p=0.75$ |
| --- | --- | --- |
| 无辅助，传经典消息 | $(1-p)\log_2 d$ bit | $0.25$ bit |
| 无辅助，保真传量子态 | $\max(0,1-2p)\log_2 d$ qubit | $0$ qubit |
| 有双向经典通信，生成纠缠或传量子态 | $(1-p)\log_2 d$ ebit 或 qubit | $0.25$ ebit 或 qubit |

这张表适用于独立、有旗标的有限维擦除。把等待反馈时钟、探测暗计数或光子损失之外的退相干放进模型，实际速率会随协议改变。玻色纯损耗链路的密钥率上界用每个光学模计量，也有自己的信道假设。[量子密钥分发中的 PLOB 界](../connections/06-quantum-key-distribution.md)

### 两条单独容量为零的信道为何可能互补

设 $\mathcal N$ 的一组带概率输入是 $\{p_x,\rho_x^A\}$。取各自的纯化 $|\psi_x\rangle_{AW}$，并在 $W$ 上为不同 $x$ 分配互相正交的子空间，总维数取 $\sum_x\operatorname{rank}\rho_x$ 即可。把混态 $\sum_x p_x|\psi_x\rangle\langle\psi_x|$ 分别送入 $A$ 上的 $\mathcal N$ 和 $W$ 上的半擦除信道。擦除旗标各有一半概率。成功时接收端有 $BW$，环境有 $E$，失败时接收端有 $B$，环境有 $EW$。两边旗标的熵相消，故

$$
I_{\mathrm c}=\frac12\big[S(BW)-S(E)+S(B)-S(EW)\big].
$$

给定 $x$ 后，$BEW$ 为纯态，故 $S(BW|X=x)=S(E|X=x)$，$S(EW|X=x)=S(B|X=x)$。由于 $W$ 中的正交区块能读出 $x$，例如 $S(BW)=H(X)+\sum_xp_xS(E|X=x)$。把两个区块熵代回去，就得到

$$
I_{\mathrm c}=\frac12\big[I(X:B)-I(X:E)\big].
$$

Smith 与 Yard 用一个量子容量为零的 Horodecki 信道和一组使右侧为正的输入，证明它与半擦除信道并行使用时，联合量子容量为正。此处第一条信道的零容量来自一个单独的判准。设 $\mathcal T$ 是输出侧矩阵转置。若 $\mathcal T\circ\mathcal N$ 完全正，那么用 $\mathcal N^{\otimes n}$ 后，参考系与接收端的联合态在接收端部分转置后仍为正。接收方的译码也保留这个性质，因为若 $\mathcal D$ 有 Kraus 算符 $K_a$，则 $\mathcal T_{\rm out}\circ\mathcal D\circ\mathcal T_{\rm in}$ 的 Kraus 算符为 $\overline K_a$。令 $\Phi_D$ 为译码目标的最大纠缠态投影，每端维数为 $D>1$。其部分转置是交换算符除以 $D$，因此任何部分转置为正的归一化态 $\sigma$ 都满足 $\operatorname{Tr}(\Phi_D\sigma)\le1/D$。这个上界使纠缠保真度无法趋于 $1$，正是这条信道单独没有量子容量的原因。这里用到的是一对不同信道的联合编码，和同一个擦除信道自身的多次使用有区别。右侧出现接收方相对环境的私密信息差，把量子传输与经典消息保密放进了同一条熵恒等式。[Smith 与 Yard，零容量信道的超激活](https://arxiv.org/abs/0807.4935)

这章把噪声写成了一个能追踪接收端、参考系和环境的映射。下面把作用在一个逻辑子空间上的信道固定下来，看看可以从哪些测量读数恢复被扰动的态。[量子纠错与容错计算](08-error-correction.md)

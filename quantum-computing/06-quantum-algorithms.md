# 相位估计、Shor 与 Grover

电路可以把 $n$ 个比特放在 $2^n$ 个计算基态的叠加上。每次末端测量只返回一个比特串。设计的难处是让振幅在可读结果上叠加，在其余结果上相消。下面两种算法分别利用周期结构和可逆的判定函数。它们所需的操作、能够保证的加速和输出类型都不同。

## 量子傅里叶变换与相位估计

给定 $Q=2^m$，使用以下离散傅里叶变换的符号约定

$$
F_Q|x\rangle=\frac1{\sqrt Q}\sum_{y=0}^{Q-1}e^{2\pi i xy/Q}|y\rangle.
$$

对两个基下标 $x,x'$ 取变换后的内积，有限几何和给出

$$
\langle x'|F_Q^\dagger F_Q|x\rangle
=\frac1Q\sum_{y=0}^{Q-1}e^{2\pi i (x-x')y/Q}
=
\begin{cases}
1,& x=x',\\
0,& x\ne x'.
\end{cases}
$$

所以 $F_Q$ 的列向量正交归一，$F_Q$ 是酉矩阵。把 $y=\sum_k2^ky_k$ 代入公式，发现第 $k$ 个输出位的 $|1\rangle$ 分量相位为 $e^{2\pi i x/2^{m-k}}$。对计算基输入，这个公式因而分解成 $m$ 个一比特态的张量积。电路可以依次用 Hadamard 和角度按二进制分数取值的受控相位门实现这些相位，再按照位序交换输出，总计 $O(m^2)$ 个理想单比特与双比特门。这个电路将傅里叶变换施加在**已有的量子态**上，末端读出也仍是一项抽样结果。[Watrous 的相位估计与量子傅里叶变换](https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure)

设 $U|u\rangle=e^{2\pi i\varphi}|u\rangle$，$0\le\varphi<1$。将 $m$ 位控制寄存器用 $H^{\otimes m}$ 变成均匀叠加，由第 $j$ 位控制 $U^{2^j}$ 作用在目标寄存器上。根据[相位回传](05-gates-circuits.md)，结果为

$$
\frac1{\sqrt Q}\sum_{x=0}^{Q-1}e^{2\pi i x\varphi}|x\rangle|u\rangle.
$$

在控制寄存器施加 $F_Q^\dagger$，得到读出 $y$ 的振幅

$$
A_y=\frac1Q\sum_{x=0}^{Q-1}e^{2\pi i x(\varphi-y/Q)}.
$$

当 $\varphi=k/Q$ 时，第 $k$ 项的所有相位一致，其它项因几何和而恰为零，一次就读出 $k$。其他情况下，定义 $\delta=\varphi-y/Q$，并利用相位按整数周期取模，则

$$
|A_y|^2
=\frac{\sin^2(\pi Q\delta)}{Q^2\sin^2(\pi\delta)} .
$$

记 $y_\ast$ 为按周期取最近的格点下标，对该点选取 $\delta$，有 $|\delta|\le1/(2Q)$。当 $\delta\ne0$ 时，分子里的 $|\sin(\pi Q\delta)|\ge2Q|\delta|$，而 $|\sin(\pi\delta)|\le\pi|\delta|$，从而

$$
|A_{y_\ast}|^2\ge
\frac{(2Q|\delta|)^2}{Q^2(\pi|\delta|)^2}
=\frac4{\pi^2}.
$$

$\delta=0$ 时概率为 $1$。增大 $m$ 给出更细的相位网格，却也要实现更大的 $U$ 的幂。如果 $U$ 只有黑箱调用接口，实现 $U^{2^j}$ 通常就需要 $2^j$ 次应用。Shor 算法利用了底层模运算的结构，使这些幂可以更快地单独构建。[IBM Quantum Learning 的相位估计过程](https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure)

## Shor 算法从模幂的周期得到因子

对待分解的奇合数 $N$，先选 $1<a<N$，算 $\gcd(a,N)$。若最大公约数大于 $1$，已有一个非平凡因子。其余情形 $a$ 在模 $N$ 的单位群中有一个有限的乘法阶 $r$，即满足 $a^r\equiv1\pmod N$ 的最小正整数。给定一个偶数阶 $r$，令 $b=a^{r/2}\bmod N$，则

$$
(b-1)(b+1)\equiv0\pmod N.
$$

最小性排除了 $b\equiv1\pmod N$。若也有 $b\not\equiv-1\pmod N$，这两个因子都不会被 $N$ 整除，但其乘积被整除，所以 $\gcd(b-1,N)$ 给出非平凡因子。若 $N=pq$ 是两个不同奇素数的乘积，并能为每个模 $N$ 的可逆底数提供它的准确阶，则至少一半的底数能拆出因子。第四编用两个素数模下的局部阶推导精确概率。算法的整体成功率还取决于相位采样和后处理。偶数与完全幂可先用经典方法处理。[底数的成功概率](../connections/01-shor-and-public-keys.md) · [Shor 的原始论文](https://arxiv.org/abs/quant-ph/9508027)

### 找阶为什么等于估计本征相位

在由模 $N$ 余数标签构成的寄存器中，以 $U_a|z\rangle=|az\bmod N\rangle$ 表示乘以 $a$。因为 $a$ 与 $N$ 互素，它置换这些基态，扩张到整块寄存器时可在未用的标签上取恒等。$|1\rangle$ 在 $U_a$ 下的轨道由 $r$ 个态组成。在轨道子空间取

$$
|u_s\rangle=\frac1{\sqrt r}\sum_{k=0}^{r-1}
e^{-2\pi i sk/r}|a^k\bmod N\rangle,\qquad 0\le s<r .
$$

乘以 $a$ 相当于把索引 $k$ 循环前移一格。改用 $k'=k+1$ 作求和索引，立刻得到 $U_a|u_s\rangle=e^{2\pi i s/r}|u_s\rangle$。把所有 $s$ 的向量求和并用单位根几何和，得到 $|1\rangle=r^{-1/2}\sum_s|u_s\rangle$。因此用容易制备的 $|1\rangle$ 开始运行相位估计，控制寄存器的概率等于从 $s=0,\ldots,r-1$ 均匀抽一个 $s$ 再估计 $s/r$ 的概率。这一步依赖 $|u_s\rangle$ 两两正交，所以对目标寄存器取部分迹时交叉项消失。

经典部分用逐次平方算出 $a^{2^j}\bmod N$，然后量子部分对目标寄存器作由控制位条件触发的模乘。这个实现直接构造 $U_a^{2^j}$，可以把常规模运算编译成输入位数的多项式大小的可逆电路。取 $Q>N^2$ 且为 $2$ 的幂，于是从最近网格点读出的 $y$ 满足

$$
\left|\frac{y}{Q}-\frac{s}{r}\right|
\le \frac{1}{2Q}<\frac{1}{2r^2}.
$$

连分数近似定理保证约分后的 $s/r$ 会出现在 $y/Q$ 的收敛分数中。若 $s$ 和 $r$ 互素，分母就是 $r$。若两者有公因子，分母会变小。例如读到接近 $2/6$ 的值只给出 $1/3$。可通过校验模幂、重复抽样或合并不同分母筛出足够的信息。$s=0$ 提供了一个可能完全无用的样本。算法的时间界包括重复运行和经典后处理。[Shor 原始论文中的找阶分析](https://arxiv.org/abs/quant-ph/9508027)

### 手算 $21$，相位落在网格之间

取 $N=21,a=2$，从 $2^0$ 开始，其轨道是 $1,2,4,8,16,11$，下一步回到 $1$。为演示后处理，假设相位估计选中了 $s=1$ 且读出最近网格点。取 $Q=512$，$512/6=85\frac13$，所以读出 $y=85$。$85/512$ 的连分数为 $[0;6,42,2]$，其收敛分数之一是 $1/6$。用 $2^6\equiv1\pmod{21}$ 检验分母 $6$，再令 $b=2^3=8$，得到

$$
\gcd(8-1,21)=7,\qquad \gcd(8+1,21)=3.
$$

这里相位没有恰好落在二进制网格上。量子部分给的是足以让经典算法恢复精确有理数的粗略读数。若在真实设备上演示一个小例子，还要看它是否执行了可推广的可逆模算术、是否给定了阶的先验知识，以及有效电路的深度和成功率。

Shor 也给出离散对数的量子算法。有限域 Diffie–Hellman 与椭圆曲线群上的公钥体制因此受影响。其共性是借傅里叶抽样读出群结构，所需的群运算及硬件账本各异。见[联读中的椭圆曲线离散对数与资源估计](../connections/01-shor-and-public-keys.md)。

## Grover 搜索是二维平面中的旋转

设共有 $N$ 个候选，$M$ 个满足谓词 $f(x)=1$，且 $0<M<N$。这里可把候选空间编码为 $n$ 比特并取 $N=2^n$。分别用 $|g\rangle$ 与 $|b\rangle$ 表示好、坏候选上的等幅叠加。初态为

$$
|s\rangle=\frac1{\sqrt N}\sum_x|x\rangle
=\sin\theta\,|g\rangle+\cos\theta\,|b\rangle,\qquad
\sin\theta=\sqrt{\frac{M}{N}}.
$$

把 $|g\rangle,|b\rangle$ 当成有序正交基。一次 Grover 迭代先用标记门 $O_f|x\rangle=(-1)^{f(x)}|x\rangle$，再用 $D=2|s\rangle\langle s|-I$ 关于 $|s\rangle$ 反射。记 $u=\sin\theta,w=\cos\theta$。标记门翻转好分量，反射门的矩阵由 $|s\rangle\langle s|$ 逐项写出。两步相乘为

$$
DO_f=
\begin{pmatrix}2u^2-1&2uw\\2uw&2w^2-1\end{pmatrix}
\begin{pmatrix}-1&0\\0&1\end{pmatrix}
=\begin{pmatrix}
\cos(2\theta)&\sin(2\theta)\\
-\sin(2\theta)&\cos(2\theta)
\end{pmatrix}.
$$

角度加法公式给出 $(\sin\gamma,\cos\gamma)^{\mathsf T}\mapsto(\sin(\gamma+2\theta),\cos(\gamma+2\theta))^{\mathsf T}$。从 $\gamma=\theta$ 开始，$k$ 轮后的好分量对应

$$
p_{\rm good}(k)=\sin^2((2k+1)\theta).
$$

取 $k$ 为最接近 $\pi/(4\theta)-1/2$ 的非负整数，末态与好态方向的角度误差至多 $\theta$，所以 $p_{\rm good}(k)\ge \cos^2\theta=1-M/N$。当 $M/N$ 较小，$\theta$ 与 $\sqrt{M/N}$ 同阶，调用次数为 $O(\sqrt{N/M})$。越过接近 $\pi/2$ 的第一处峰值后，成功率会回落。$M$ 未知时要用随机迭代次数或其他调度方法，不能假定最佳次数已知。[Grover 原始算法](https://arxiv.org/abs/quant-ph/9605043) · [Boyer 等关于未知解数的分析](https://arxiv.org/abs/quant-ph/9605034)

四个候选中恰一项被标记时，初始每项振幅 $1/2$，标记门把其中一项变为 $-1/2$。新的平均振幅为 $1/4$，$D$ 把任一分量 $a_x$ 映成 $2(1/4)-a_x$。于是三个坏分量全变为 $0$，好分量变为 $1$。代入二维公式也得到 $\theta=\pi/6$，$k=1$，即 $\sin^2(3\theta)=1$。

对于唯一标记的无结构搜索，经典随机算法要作 $\Theta(N)$ 次黑箱查询才有固定成功概率，而量子查询的 $\Theta(\sqrt N)$ 已是最优量级。若候选数是 $2^n$，量子查询数仍按 $2^{n/2}$ 指数增长。查询复杂度还把一次调用的内部成本抽象为 $1$。真实实现要加上构造相干的 $f$、清理辅助寄存器、制备数据和纠错的开销。经典方案若能借索引或代数结构跳过绝大多数候选，公平比较应使用那个更好的基线。[Zalka 的量子搜索最优性证明](https://arxiv.org/abs/quant-ph/9711070)

让 $N=4,M=1$，看 $k=1$ 处的成功概率。换成 $N=16$，靠近首峰所需的步数就会改变。图中的圆点对应可执行的整数步数。

<div data-mb-component="grover-rotation">

![Grover 的成功概率随整数迭代次数振荡。图示 16 个候选中有一个标记项，第三步的成功率约为百分之九十六。](../figures/grover-rotation.svg)

</div>

## 从算法到问题类别

**量子模拟。** 把哈密顿量写为几项可实现的局部算子之和，在计算单位取 $\hbar=1$。例如 $H=A+B$ 且两个分项的指数容易实现。对固定的有界 Hermite 算子和固定时间 $t$，一阶乘积公式使用

$$
e^{-it(A+B)}
\approx \bigl(e^{-itA/m}e^{-itB/m}\bigr)^m .
$$

每小步的分裂误差始于二阶交换子，固定 $A,B,t$ 时，算子范数总误差随 $m$ 增加而按 $O(t^2/m)$ 下降。如果 $A,B$ 对易，表达式精确。实际模拟还要把物理哈密顿量映射到量子比特、制备初态与估计相关观测量。要用相位估计求能量，还需要初态在所目标的能量本征态上有足够重叠，选择能区分特征相位的模拟时间，并分配误差预算。[Lloyd 的通用量子模拟](https://doi.org/10.1126/science.273.5278.1073)

**复杂度边界。** BQP 是量子模型上的有界错误多项式时间**判定**类。对每个输入，使用由经典多项式时间统一生成的多项式大小电路，在是实例上接受概率至少 $2/3$，在否实例上至多 $1/3$。固定的正间隙可以借独立重复和多数表决放大。已知 $\mathrm{BPP}\subseteq\mathrm{BQP}\subseteq\mathrm{PP}$，前一包含关系是否严格仍未知。分解本身有多位输出，常说的是 Shor 给出了有界错误的多项式时间量子算法。关于一般经典分解所需的时间，目前没有证明表明它必然超多项式。也没有已知的通用量子多项式时间算法可解所有 NP 完全问题。黑箱模型中的 Grover 下界受模型条件约束，不能直接变成对所有具有结构的经典或量子算法的下界。[Bernstein 与 Vazirani 的量子复杂度](https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf) · [Arora 与 Barak 的量子计算章节](https://theory.cs.princeton.edu/complexity/ab_quantumchap.pdf)

<div data-mb-exercise="grover-overrotation">

**练习。** 四项中一项被标记的例子，执行两次 Grover 迭代时成功概率是多少？请同时用角度公式和分量更新核对。

</div>

<div data-mb-solution="grover-overrotation-answer" data-mb-for="grover-overrotation">

**解。** 两次迭代后是 $\sin^2(5\pi/6)=1/4$。第一次后只有好项振幅 $1$。第二次先变号，这时四项平均值是 $-1/4$，再作关于均值的反射。好项变成 $1/2$，其它项各变成 $-1/2$，测量时四项重新等概率。

</div>

接下来把这些理想门落到[硬件、控制和噪声](07-hardware-noise.md)。

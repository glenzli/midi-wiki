# 量子门与可逆电路

量子门是作用在少数量子比特上的酉变换。电路把这些局部变换按时间排列，输入可以是给定的经典比特串，末端可以读出比特串或估计某个观测量。位于中间的是可逆的线性演化。它可以先把输入分散到多个振幅，再通过选择相位和测量基，把待求信息集中到少数可读结果上。[IBM Quantum 的比特、门和电路课程](https://qiskit.qotlabs.org/learning/courses/utility-scale-quantum-computing/bits-gates-and-circuits)

## 酉演化的线性和可逆性

固定内积后，$U^\dagger U=I$ 使 $\langle U\phi|U\psi\rangle=\langle\phi|\psi\rangle$。于是范数保持，单位向量的测量概率之和始终为 $1$。在密度矩阵上，同样的作用是 $\rho\mapsto U\rho U^\dagger$。给定完整量子系统，逆运算由 $U^\dagger$ 实现。若某步发生读出、丢弃或复位，可用密度矩阵与测量仪器描述其后续作用，见[量子态与测量](04-state-measurement.md)。

电路按时间从左到右画，矩阵乘法则先作用右端。先 $U_1$ 后 $U_2$ 的总作用是 $U_2U_1$。若两个门同时作用于不同量子比特，使用张量积。例如对首比特施加 $H$，第二比特空闲，算符是 $H\otimes I$。本文总按 $|00\rangle,|01\rangle,|10\rangle,|11\rangle$ 的顺序写二比特矩阵。

## 把相位变成确定或偏置的比特

Hadamard 门和一个可调相位门写成

$$
H=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},
\qquad
P(\varphi)=\begin{pmatrix}1&0\\0&e^{i\varphi}\end{pmatrix}.
$$

从 $|0\rangle$ 开始，执行 $H,P(\varphi),H$，第二个 $H$ 把两条振幅加在一起或相减。

$$
HP(\varphi)H|0\rangle
=\frac{1+e^{i\varphi}}2|0\rangle
 +\frac{1-e^{i\varphi}}2|1\rangle.
$$

因此 $p(0)=\cos^2(\varphi/2)$，$p(1)=\sin^2(\varphi/2)$。取 $\varphi=0$，两个 $H$ 合起来是 $I$。取 $\varphi=\pi$，中门成为 $Z$，整个 $HZH=X$。取 $\varphi=\pi/2$，单次结果随机，重复后才能估计概率。改变参考脉冲还可以检测相位的正弦。这个例子既是最小的干涉电路，也是用硬件测相位的基本思路。

相位只有成为分支之间的差异才可读。例如 $U$ 和 $e^{i\gamma}U$ 对单独目标系统给出同一演化。然而有控制线时，实现的是 $|0\rangle\langle0|\otimes I+|1\rangle\langle1|\otimes U$。若把右边的 $U$ 换为 $e^{i\gamma}U$，控制线两个分支便获得相对相位。比较受控门时，应保留所指定条件操作的相位约定。

## 受控门产生可测相关

受控非门 $\operatorname{CNOT}$ 把 $|a,b\rangle$ 变为 $|a,b\oplus a\rangle$。它在控制位为 $1$ 时交换 $|10\rangle$ 与 $|11\rangle$。

$$
\operatorname{CNOT}=
\begin{pmatrix}
1&0&0&0\\0&1&0&0\\
0&0&0&1\\0&0&1&0
\end{pmatrix}.
$$

于是 $\operatorname{CNOT}(H\otimes I)|00\rangle=(|00\rangle+|11\rangle)/\sqrt2$，恰好是上一章的 Bell 态。先以局部门制备等幅分支，再以二比特门把目标系统与分支关联。测一个比特可以看到公平随机，联合测量才会看到相关。

这个电路也给出不可克隆的线性反证。假设同一酉变换 $V$ 能对任意纯态实施 $V|\psi,0\rangle=|\psi,\psi\rangle$。它必须把 $|00\rangle$ 映到 $|00\rangle$，把 $|10\rangle$ 映到 $|11\rangle$。线性性强迫 $V|+,0\rangle$ 成为 Bell 态，而目标 $|+,+\rangle$ 有四个非零分量。即使允许输出携带任意全局相位，内积模长也必须满足 $|\langle\alpha|\beta\rangle|=|\langle\alpha|\beta\rangle|^2$，所以只可能同时克隆彼此正交或物理上相同的态。量子纠错利用的正是 Bell 态例子里那类编码关联。[Wootters 与 Zurek，不可克隆定理](https://doi.org/10.1038/299802a0)

## 经典函数如何进入量子电路

普通逻辑门的真值表可能多对一。例如 $a\land b$ 等于 $0$ 有三个输入，用酉矩阵把三个正交基态全送到同一态会破坏内积。可以保留输入，把输出写到另一个寄存器。

$$
U_f|x\rangle|y\rangle=|x\rangle|y\oplus f(x)\rangle.
$$

每个固定 $x$ 下，异或一次置换 $y$，再异或一次恢复，因此 $U_f$ 是一个自逆的置换矩阵。经典与运算的对应门是 Toffoli，作用为 $|a,b,c\rangle\mapsto|a,b,c\oplus(a\land b)\rangle$。用 $c=0$ 就得到正确的第三比特，同时保留 $a,b$。准备大量干净辅助比特可以逐步把既有经典电路嵌入可逆电路，具体实现还要为清理临时结果安排逆计算。

以一比特输出 $f(x)$ 为例，令目标寄存器从 $|-\rangle$ 出发。由于 $X|-\rangle=-|-\rangle$，

$$
U_f|x\rangle|-\rangle=(-1)^{f(x)}|x\rangle|-\rangle.
$$

若 $x$ 在叠加中，符号随 $x$ 改变，而目标寄存器保持 $\lvert-\rangle$。这叫**相位回传**。它可推广到任意本征相位。设 $U\lvert u\rangle=e^{i\theta}\lvert u\rangle$，令 $C_U$ 表示由首位控制的 $U$，则

$$
\begin{aligned}
C_U(\lvert+\rangle\lvert u\rangle)
  &=\frac{\lvert0\rangle\lvert u\rangle+\lvert1\rangle U\lvert u\rangle}{\sqrt2}\\
  &=\frac{\lvert0\rangle+e^{i\theta}\lvert1\rangle}{\sqrt2}\otimes\lvert u\rangle.
\end{aligned}
$$

最后在控制位做 $H$ 并读数，得到 $0$ 的概率为 $(1+\cos\theta)/2$。用几个控制位和 $U$ 的不同幂，可以在一轮电路里同时编码多个相位尺度。[Watrous 的相位回传、搜索和相位估计](https://arxiv.org/abs/2507.11536)

### 清理临时结果以恢复干涉

可逆计算留下的临时寄存器可能保存分支信息。联合态 $\sum_x a_x\lvert x\rangle\lvert g(x)\rangle$ 的规约密度矩阵为

$$
(\rho_{\rm data})_{x,x'}=a_x\overline{a_{x'}}\langle g(x')|g(x)\rangle.
$$

例如两个等幅分支上留下了 $\lvert g_0\rangle,\lvert g_1\rangle$。对数据位做 $H$ 后读到 $0$ 的概率是 $\tfrac12(1+\operatorname{Re}\langle g_0|g_1\rangle)$。临时态正交时交叉项为零，同为 $\lvert0\rangle$ 时概率为 $1$。清理临时标签可以恢复这部分干涉。

设可逆电路 $C$ 把经典基输入 $x$ 计算成 $\lvert x,f(x),g(x)\rangle$，其中 $g(x)$ 是临时结果。准备第四个全零寄存器，用按位 CNOT 写入第二个寄存器的内容，再对前三个寄存器执行 $C^\dagger$。

$$
\lvert x,0,0,0\rangle
\xrightarrow{\,C\,}
\lvert x,f(x),g(x),0\rangle
\xrightarrow{\,\mathrm{CNOT}\,}
\lvert x,f(x),g(x),f(x)\rangle
\xrightarrow{\,C^\dagger\,}
\lvert x,0,0,f(x)\rangle .
$$

线性性把整条流程延伸到叠加输入。清零的两个寄存器与其余系统分离，数据位和保留的输出仍可能纠缠。若只需一位 $f(x)$ 对应的相位，把中间 CNOT 换成作用于第二个寄存器的 $Z$，则

$$
C^\dagger(I\otimes Z\otimes I)C\lvert x,0,0\rangle
=(-1)^{f(x)}\lvert x,0,0\rangle .
$$

后续轮次可以复用这些已恢复为零的寄存器。[Bennett 的可逆计算](https://doi.org/10.1147/rd.176.0525)

## 通用门集与其边界

允许任意单比特酉门和 CNOT 时，可以把任意有限多比特酉门分解为这类局部操作。若改用固定有限门集，达到任意精度通常靠近似。例如 $\{H,T,\operatorname{CNOT}\}$ 是常见的近似通用集合，其中 $T=P(\pi/4)$，$S=T^2=P(\pi/2)$。$H,T$ 在忽略单比特全局相位的意义下生成稠密变换，再借 CNOT 实现有纠缠能力的电路。对固定的单比特目标和精度 $\epsilon$，Solovay–Kitaev 定理给出以 $\log(1/\epsilon)$ 的多项式增长的合成长度。其前提包括选用满足稠密生成且能实现逆元的有限门集。[Barenco 等的初等门分解](https://arxiv.org/abs/quant-ph/9503016) · [Dawson 与 Nielsen 的 Solovay–Kitaev 算法](https://arxiv.org/abs/quant-ph/0505030)

忽略全局相位后，$n$ 比特门可用特殊酉群 $\mathrm{SU}(2^n)$ 描述。单位元附近可写为 $e^{iK}$，其中 $K$ 为无迹 Hermite 矩阵，因此群的实维数为 $4^n-1$。若允许任意一、二比特门，单个局部门相应最多有 $\dim\mathrm{SU}(4)=15$ 个实参数。给定门的位置与顺序，$m$ 个局部门的乘积是参数空间到 $\mathrm{SU}(2^n)$ 的光滑映射。在覆盖参数空间的有限张有界坐标图中，把网格加细到网格距 $h$，需要 $O(h^{-15m})$ 个小块，而每块的像可放进半径 $O(h)$ 的球。若 $15m<4^n-1$，这些球的总目标体积随 $h\to0$ 降到零。固定门数下只有有限种位置与顺序，合起来仍覆盖不了任意全局门。这个下界针对一般门的精确合成。具体算法的任务是找到目标操作的结构，使它可以用短线路实现。若电路共有 $m$ 个门，第 $j$ 个收到算子范数至多 $\epsilon_j$ 的近似误差，借助酉算子范数为 $1$ 和乘积的逐项替换，有

$$
\|\widetilde U_m\cdots\widetilde U_1-U_m\cdots U_1\|
\le \sum_{j=1}^m\epsilon_j.
$$

因此合成一个长电路时，要给每个近似旋转分配一部分总精度。若理想电路的 $m$ 个局部门都可由该定理所需的固定门集合成，令各门的误差预算为 $\epsilon/m$，整条理想电路的算符误差便至多为 $\epsilon$。若每门的合成长度为 $O(\log^c(m/\epsilon))$，则总门数上界为 $O(m\log^c(m/\epsilon))$。使用近似到全局相位的门时，可以比较整条线路到一个共同全局相位的距离。若原门本身还要被相干控制，则须保留其条件相位，按所需的受控门合成。

只用 $H,S,\operatorname{CNOT}$ 可以产生纠缠，也会出现复杂的多比特关联。这组门都把 Pauli 算符在共轭下送到另一个 Pauli 算符，称为 Clifford 门。从稳定子初态如 $|0\cdots0\rangle$ 开始，只用 Clifford 门与 Pauli 测量的电路可由经典计算机高效模拟，见 Gottesman–Knill 定理。加入合适的非 Clifford 门即可越过这个限制。对 $T$，有 $TXT^\dagger=(X+Y)/\sqrt2$，可直接看见 Pauli 描述不再闭合。[Aaronson 与 Gottesman 的稳定子电路模拟](https://arxiv.org/abs/quant-ph/0406196)

## 同一电路的四种成本

| 量 | 描述 | 一个影响因素 |
| --- | --- | --- |
| 宽度 | 同时使用的数据和辅助量子比特数 | 临时结果能否早些逆计算或测量复位 |
| 门数 | 组成电路的门的总数，常单列双比特门和非 Clifford 门 | 目标芯片的本征门集 |
| 深度 | 互不冲突的门并行后需要的时间层数 | 多个操作是否占同一比特、耦合器或控制线 |
| 采样次数 | 得到概率、期望值或置信度需要多少次完整执行 | 单次成功率、观测量方差与允许误差 |

物理运行还要把逻辑线映射到器件。若芯片仅连接 $0$–$1$–$2$，而程序需要 $0$ 控 $2$，一种实现是先交换 $0,1$，然后做相邻 CNOT，最后交换回来。每个理想 SWAP 可展开成三个交替方向的 CNOT，所以朴素方案可能把一个逻辑 CNOT 变为七个。编译器可以在后续门允许时保留新的映射，省去一次交换。栅格上的连线数、门的时长、噪声和重复执行次数都会改变实际成本。[IBM Quantum 的电路转译阶段](https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages)

<div data-mb-exercise="which-path-uncompute">

**练习。** 从 $|00\rangle$ 出发，先做首位 $H$，再做首位控制次位的 CNOT，再做首位 $H$。测首位会得到什么？若在最后的 $H$ 前再加一次相同 CNOT，有何变化？

</div>

<div data-mb-solution="which-path-uncompute-answer" data-mb-for="which-path-uncompute">

**解。** 第一次 CNOT 后是 Bell 态，首位规约状态 $I/2$ 经 $H$ 仍是 $I/2$。读出是两种结果各一半。插入第二次 CNOT 会取消关联，恢复 $|+\rangle|0\rangle$，最后的 $H$ 把首位送回 $|0\rangle$。这两种电路的差别就在于读出前有没有清除第二位的分支记录。

</div>

[量子算法](06-quantum-algorithms.md)将用相位回传提取周期，并用两个反射迭代提高一次测量命中目标的概率。

上面的双比特电路制备了一个可远程分发的 Bell 对。下一章改变两端的测量基，检验这对比特能产生怎样的联合统计，再用它传送未知态。[贝尔检验与量子传态](16-bell-and-teleportation.md)

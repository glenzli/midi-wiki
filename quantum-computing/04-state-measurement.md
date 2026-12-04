# 量子态、测量与复合系统

一个量子电路可以先写成三个对象。输入用密度矩阵 $\rho$ 表示，中间的理想演化用酉矩阵 $U$ 表示，末端读出用一组测量效应 $E_j$ 表示。实验重复多次，结果 $j$ 的频率趋向

$$
p(j)=\operatorname{Tr}(E_jU\rho U^\dagger).
$$

这条式子给出读数概率。计算涉及多个寄存器时，还需要从联合态算各端的统计，并给出测量后继续演化的状态。 [Watrous《The Theory of Quantum Information》](https://johnwatrous.com/wp-content/uploads/TQI.pdf)

## 复数振幅与相对相位

量子比特的状态空间是 $\mathcal H=\mathbb C^2$。选正交归一的计算基 $|0\rangle,|1\rangle$，纯态可写为

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle,\qquad
|\alpha|^2+|\beta|^2=1.
$$

$\langle\psi|$ 表示共轭转置。沿计算基测量，Born 规则给出 $p(0)=|\alpha|^2$ 与 $p(1)=|\beta|^2$。若整个向量乘以 $e^{i\gamma}$，任意投影测量的概率都保持相同，因为 $|\langle v|e^{i\gamma}\psi\rangle|^2=|\langle v|\psi\rangle|^2$。因此纯态对应的是一条复射线。对两个分量**分别**施加相位，则可能改变别的测量基下的统计。

令 $|\pm\rangle=(|0\rangle\pm|1\rangle)/\sqrt2$，对

$$
|\psi_\varphi\rangle=\frac{|0\rangle+e^{i\varphi}|1\rangle}{\sqrt2}
$$

作 $X$ 基测量，得到 $+$ 的振幅为 $(1+e^{i\varphi})/2$，故 $p(+)=(1+\cos\varphi)/2$。计算基只看两个分量的模长，概率恒为 $1/2$。只须在读出前切换基，就可以把可控相位交换成可量出的频率。特别地，$\varphi=0$ 与 $\varphi=\pi$ 在 $X$ 基下可一次确定地区分。[量子比特与复向量，Watrous 的课程讲义](https://arxiv.org/abs/2507.11536)

## 密度矩阵记录哪些测量统计

对纯态定义 $\rho_\psi=|\psi\rangle\langle\psi|$。若实验每次以概率 $w_i$ 制备 $|\psi_i\rangle$，读出端看不到制备标签，测量统计由 $\rho=\sum_i w_i\rho_{\psi_i}$ 汇总。对于投影 $P$，由 Born 规则和迹的线性性，

$$
p(P)=\sum_i w_i\langle\psi_i|P|\psi_i\rangle
    =\operatorname{Tr}(P\rho).
$$

状态条件为 $\rho=\rho^\dagger$、$\rho\succeq 0$ 和 $\operatorname{Tr}\rho=1$。谱分解说明满足这些条件的有限维矩阵都可以用某个纯态系综制备。不同系综可以得到同一个矩阵。例如，等概率挑 $|0\rangle$ 或 $|1\rangle$，与等概率挑 $|+\rangle$ 或 $|-\rangle$，都得到 $I/2$。在系统之外保存制备标签才能区分这两个过程。同一个 $\rho$ 对系统上的任意测量给出相同统计。

带相位的纯态和等概率混合态则可区分。$|+\rangle\langle+|$ 与 $I/2$ 的对角元相同，可是第一个矩阵的非对角元为 $1/2$，第二个为 $0$。测量 $X$ 时前者必出 $+$，后者均匀。非对角元表示**相对于指定基**的相干性，换基后其数值会变。

对一个量子比特，把 $I$ 与三个 Pauli 矩阵当作 Hermite 矩阵空间的实基，

$$
X=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad
Y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad
Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.
$$

利用 $\operatorname{Tr}(\sigma_i\sigma_j)=2\delta_{ij}$ 展开得

$$
\rho=\frac{I+r_xX+r_yY+r_zZ}{2},
\qquad r_j=\operatorname{Tr}(\rho\sigma_j).
$$

Pauli 矩阵各自平方为 $I$，不同矩阵的反对易子为零。这给出 $(\mathbf r\cdot\boldsymbol\sigma)^2=\|\mathbf r\|^2 I$。因此 $\rho$ 的特征值为 $(1\pm\|\mathbf r\|)/2$。正半定性要求 $\|\mathbf r\|\le1$，在 Bloch 球图中球面对应纯态，球心对应 $I/2$。

对单位方向 $\mathbf n$，观测量 $\mathbf n\cdot\boldsymbol\sigma$ 的本征值是 $\pm1$。投影到两个本征空间的算符为 $(I\pm\mathbf n\cdot\boldsymbol\sigma)/2$，于是

$$
p_{\mathbf n}(\pm)=\operatorname{Tr}\!\left[
\frac{I\pm\mathbf n\cdot\boldsymbol\sigma}{2}
\frac{I+\mathbf r\cdot\boldsymbol\sigma}{2}\right]
=\frac{1\pm\mathbf n\cdot\mathbf r}{2}.
$$

前一节的相位态有 $\mathbf r=(\cos\varphi,\sin\varphi,0)$。例如把测量方向从 $\mathbf n=(1,0,0)$ 换成 $\mathbf n=(0,1,0)$，期望值便从 $\cos\varphi$ 变成 $\sin\varphi$。单比特层析类似，在三批独立制备的样本上分别测 $X,Y,Z$。测 $\sigma_j$ 的 $\pm1$ 读数均值为 $r_j$、方差为 $1-r_j^2$。每批各 $M$ 次独立同分布读数，样本均值的标准差为 $\sqrt{(1-r_j^2)/M}$。[IBM Quantum Learning 的密度矩阵与一般测量课程](https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/introduction)

## 张量积描述联合系统

两个量子比特的空间是 $\mathcal H_A\otimes\mathcal H_B$。若分别制备 $a_0|0\rangle+a_1|1\rangle$ 与 $b_0|0\rangle+b_1|1\rangle$，联合系数满足 $c_{ij}=a_ib_j$。一个非零二比特向量可以分解成两个局域向量的充要条件，是系数矩阵 $C=(c_{ij})$ 的秩为 $1$。如果秩大于 $1$，两个系统形成了纯态纠缠。

更一般地，$C$ 的奇异值分解给出 Schmidt 分解

$$
|\Psi\rangle=\sum_k\sqrt{\lambda_k}|u_k\rangle_A|v_k\rangle_B,\qquad
\lambda_k\ge 0,\quad\sum_k\lambda_k=1.
$$

两组局域向量分别正交归一，非零的 $\lambda_k$ 个数就是 Schmidt 秩。这里需要把系数矩阵奇异值分解的右奇异向量取复共轭，才能得到上式所写的 $B$ 系统 ket。混态的可分性定义则看是否存在积态密度矩阵的凸组合 $\sum_i w_i\rho_{A,i}\otimes\rho_{B,i}$。即使不能写成单个张量积，也可能只含经典相关。

局部观测只作用于 $A$ 时，任意局部效应 $E_A$ 的概率为 $\operatorname{Tr}[(E_A\otimes I_B)\rho_{AB}]$。定义部分迹

$$
\rho_A=\operatorname{Tr}_B(\rho_{AB})
=\sum_j(I_A\otimes\langle j|)\rho_{AB}(I_A\otimes|j\rangle).
$$

插入 $I_B=\sum_j |j\rangle\langle j|$，逐项取迹就得到 $\operatorname{Tr}(E_A\rho_A)=\operatorname{Tr}[(E_A\otimes I_B)\rho_{AB}]$。这个恒等式对所有 $E_A$ 成立，右边不依赖选用的 $B$ 基，因此规约态本身也不依赖这组基。

对联合纯态 $\lvert\Psi\rangle=\sum_{i,j}c_{ij}\lvert i,j\rangle$，$A$ 端的矩阵元可以直接从 $C$ 算出。

$$
(\rho_A)_{ik}=\sum_j c_{ij}\overline{c_{kj}},
\qquad \rho_A=CC^\dagger.
$$

若 $C=U\,\operatorname{diag}(\sqrt{\lambda_k})V^\dagger$，便有 $\rho_A=U\,\operatorname{diag}(\lambda_k)U^\dagger$。所以纯态的 Schmidt 秩等于 $\rho_A$ 的秩，联合纯态也可以有混合的局部状态。反过来，对任意具有谱分解 $\rho_A=\sum_k\lambda_k|u_k\rangle\langle u_k|$ 的状态，构造

$$
|\Psi\rangle_{AR}=\sum_k\sqrt{\lambda_k}|u_k\rangle_A|k\rangle_R
\qquad\Longrightarrow\qquad
\operatorname{Tr}_R|\Psi\rangle\langle\Psi|=\rho_A.
$$

这样的联合纯态称为 $\rho_A$ 的**纯化**，$R$ 是参考系统。只保留 $\lambda_k>0$ 的项时，$\dim\mathcal H_R=\operatorname{rank}\rho_A$ 已经足够。Schmidt 秩给出必要的维数下界。在固定 $\rho_A$ 的同一组正交本征基中展开任意纯化，参考侧的系数向量内积必须等于 $\lambda_k\delta_{k\ell}$。因此同样足够大的参考空间内，两种纯化可以仅靠改变参考侧的正交向量来互相转换。后面算信道的相干信息时，会让参考侧留在信道外，以区分局部的混合和环境引入的关联。

对纯的联合态，$S(\rho_A)=-\sum_k\lambda_k\log_2\lambda_k$ 是常用的纠缠量，积态为 $0$，二比特最大纠缠态为 $1$。混合的联合态中，局部熵也会计入统计混合。用它衡量纠缠需要额外条件。[Watrous 的部分迹、规约态和纯化](https://johnwatrous.com/wp-content/uploads/TQI.pdf)

## 算一次 Bell 态的测量

取 $|\Phi^+\rangle=(|00\rangle+|11\rangle)/\sqrt2$。若两边都测 $Z$，只出现 $00$ 与 $11$，各有一半概率。部分迹给出 $\rho_A=\rho_B=I/2$，因为 $|00\rangle\langle 11|$ 的部分迹含有因子 $\langle1|0\rangle=0$。所以双方当地的序列都是均匀的，即使联合结果完全一致。

考虑经典混合态 $\rho_c=(|00\rangle\langle00|+|11\rangle\langle11|)/2$。它也有上述 $Z$ 统计。现在改让双方都测 $X$。展开基变换可得 $|\Phi^+\rangle=(|++\rangle+|--\rangle)/\sqrt2$，仍只得相同结果。对 $\rho_c$，从 $|00\rangle$ 或 $|11\rangle$ 出发各自的 $X$ 测量都是两枚独立公平硬币，四种组合各有 $1/4$。这是联合态里那两个非对角项的物理效应。

实验中可以用多个观测构造纠缠见证。因为

$$
|\Phi^+\rangle\langle\Phi^+|
=\frac{I\otimes I+X\otimes X-Y\otimes Y+Z\otimes Z}{4},
$$

测出三组相关量便能算出与此 Bell 态的重叠概率。任意归一化积向量 $|u\rangle|v\rangle$ 的重叠概率至多 $1/2$，因为 $|u_0v_0+u_1v_1|^2\le1$。凸组合也满足此上界，故结果显著高于 $1/2$ 即证明所制备状态有纠缠。这个判据只针对与选定 Bell 态足够接近的纠缠态。

## 从概率走到测量后的状态

投影测量 $\{P_j\}$ 由互相正交、总和为 $I$ 的投影组成。理想的 Lüders 更新在报告结果 $j$ 后，把保留的系统改为

$$
\rho_{|j}=\frac{P_j\rho P_j}{\operatorname{Tr}(P_j\rho)}
\qquad\bigl(p(j)>0\bigr).
$$

丢掉测量记录后，应对这些后续状态按出现概率求和，得到 $\sum_jP_j\rho P_j$。例如在 $Z$ 基测 $|+\rangle$，保存结果则能说每轮后续状态是 $|0\rangle$ 或 $|1\rangle$。忽略记录，密度矩阵变成 $I/2$。这说明一次中途读出足以改变后续干涉。

一般测量用正算子值测度（POVM）$\{E_j\}$ 给出统计，要求 $E_j\succeq0$、$\sum_jE_j=I$。后续状态还需要测量仪器的信息。可以为每个结果指定一组 Kraus 算子 $M_{j,a}$，使 $E_j=\sum_a M_{j,a}^\dagger M_{j,a}$。未归一化的后续状态是 $\sum_a M_{j,a}\rho M_{j,a}^\dagger$，其迹正是结果概率，因此除以迹即可得到条件状态。举例说，投影读出后再施加 $X$ 会保持当轮测量的概率，却翻转读出的比特状态。就这一点而言，$\{E_j\}$ 仅确定仪器的报告分布。

任意有限结果的 POVM 都可以借辅助寄存器实现。令 $\{|j\rangle\}$ 是记录结果的正交基，定义等距映射

$$
V|\psi\rangle=\sum_j |j\rangle\otimes E_j^{1/2}|\psi\rangle.
$$

因为 $V^\dagger V=\sum_jE_j=I$，可以把 $V$ 实现为给系统加一个初始化的辅助寄存器，再施加酉门。随后投影测量记录寄存器，$j$ 分支的范数平方为 $\|E_j^{1/2}\psi\|^2=\langle\psi|E_j|\psi\rangle$。这称为 **Naimark 扩张**。实现不同测量设置时，可以在同样大小的辅助空间上换用不同的酉门。需要实现一般仪器时，可以再加一个记录 $a$ 的寄存器，把 $E_j^{1/2}$ 换成 $M_{j,a}$ 并在读出时丢掉 $a$，就得到预定的条件状态。[Watrous，Naimark 定理与广义测量](https://johnwatrous.com/wp-content/uploads/TQI.pdf)

现在回看 Bell 态。$A$ 测 $Z$ 后，若把结果告诉 $B$，$B$ 可以按结果分组得到相应条件态。若 $B$ 没收到记录，她的任何效应 $E_B$ 的概率仍是

$$
\sum_j\operatorname{Tr}[(P_j\otimes E_B)\rho_{AB}]
=\operatorname{Tr}[(I_A\otimes E_B)\rho_{AB}].
$$

更一般地，若 $A$ 端忽略其局部仪器的所有结果，合并标号后的 Kraus 算子满足 $\sum_\mu K_\mu^\dagger K_\mu=I_A$。于是

$$
\begin{aligned}
\sum_\mu\operatorname{Tr}\!\left[
   (I_A\otimes E_B)(K_\mu\otimes I_B)\rho_{AB}
   (K_\mu^\dagger\otimes I_B)\right]
   &=\operatorname{Tr}\!\left[\left(\sum_\mu K_\mu^\dagger K_\mu\otimes E_B\right)\rho_{AB}\right]\\
   &=\operatorname{Tr}[(I_A\otimes E_B)\rho_{AB}].
\end{aligned}
$$

这个恒等式给出了无信号性质。如果 $B$ 要按 $A$ 的测量结果分组，仍需通过经典通信取得标签。[IBM Quantum Learning 的测量概率与条件状态](https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/general-measurements/formulations-of-measurements)

## 两个非正交态能区分到什么程度

准备者以相同概率送来 $\rho_0$ 或 $\rho_1$，接收者需要猜是哪一种。二结果测量可写成 $\{E,I-E\}$，其中 $0\preceq E\preceq I$。看到第一种结果就猜 $0$，成功概率为

$$
p_{\mathrm{succ}}
=\frac12\operatorname{Tr}(E\rho_0)+\frac12\operatorname{Tr}[(I-E)\rho_1]
=\frac12\bigl[1+\operatorname{Tr}(E(\rho_0-\rho_1))\bigr].
$$

在 $\Delta=\rho_0-\rho_1$ 的本征基中，每个 $\langle i|E|i\rangle$ 都在 $[0,1]$。取 $E$ 为正特征值子空间的投影，就恰好收下所有正特征值的贡献。$\Delta$ 迹为零，所以正特征值之和为迹范数 $\|\Delta\|_1$ 的一半。最优成功概率由此为 $\tfrac12(1+\|\Delta\|_1/2)$。

对纯态 $|\psi\rangle,|\phi\rangle$，$\Delta$ 只支撑在两者张成的空间上。用 $\operatorname{Tr}(\Delta^2)=2(1-|\langle\psi|\phi\rangle|^2)$ 可知非重合时两个非零特征值是 $\pm\sqrt{1-|\langle\psi|\phi\rangle|^2}$。例如，辨认等概率的 $|0\rangle$ 与 $|+\rangle$，任何一次测量的成功概率至多为 $\tfrac12(1+1/\sqrt2)\approx85.36\%$。用不同基的态编码时，接收方对未知基的测量因此有明确的分辨限制。量子密钥分发还会用完整的误差统计与安全证明来估计泄露。[Helstrom–Holevo 判别定理](https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/general-measurements/discrimination-and-tomography)

<div data-mb-exercise="qubit-relative-phase-check">

**练习。** 把 $|\psi_\varphi\rangle$ 改为 $|\psi_{\varphi+\pi}\rangle$。分别给出 $X$ 和 $Y$ 测量的结果概率。有没有一个测量基能一次区分这两个已知候选态？

</div>

<div data-mb-solution="qubit-relative-phase-check-answer" data-mb-for="qubit-relative-phase-check">

**解。** $X$ 测量的 $+$ 概率从 $(1+\cos\varphi)/2$ 变为 $(1-\cos\varphi)/2$。$Y$ 测量的 $+$ 概率从 $(1+\sin\varphi)/2$ 变为 $(1-\sin\varphi)/2$。两向量的内积是 $(1-1)/2=0$，因此按它们自己组成的已知正交基测量，一次就能区分。这个基随 $\varphi$ 变化。

</div>

下一章把这里的矩阵变成可以逐步执行的[量子门和电路](05-gates-circuits.md)。

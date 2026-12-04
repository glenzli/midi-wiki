# 附录 C　概率距离、量子信道与熵

比较真实协议与理想协议时，可以问两种实验产生的记录有多容易区分。计算信道容量时，要量化接收方和环境各自保留了多少关联。以下在有限维和有限字母表下处理这两类问题，沿用密度算子、部分迹、谱分解与张量积的记号。对数取底 $2$，信息量以比特计。 [量子态与测量](../quantum-computing/04-state-measurement.md)

## 全变差和迹距离怎样对应一次判别

有限字母表上的分布 $p,q$ 有全变差距离 $\operatorname{TV}(p,q)=\frac12\sum_x|p(x)-q(x)|$。由 $\sum_x(p(x)-q(x))=0$，正差值的和恰是这个距离。在事件 $A$ 上求和时，差值最大的选择便是取所有正差值所在的点。因此 $\operatorname{TV}(p,q)=\max_A|p(A)-q(A)|$。确定要比较的是最终输出还是完整记录，再在对应的字母表上用这个式子。

量子版本把分布差换成 $\Delta=\rho-\sigma$。设 $\|X\|_1=\operatorname{Tr}\sqrt{X^\dagger X}$ 为迹范数。二元测量由一个**效应** $M$ 决定，$0\preceq M\preceq I$，两个结果的概率分别是 $\operatorname{Tr}M\rho$ 和 $\operatorname{Tr}(I-M)\rho$。$A\preceq B$ 表示 $B-A$ 半正定。由 $\Delta$ 的正负谱分解，两个态的**迹距离**满足

$$
T(\rho,\sigma)=\tfrac12\|\rho-\sigma\|_1
=\max_{0\preceq M\preceq I}\big|\operatorname{Tr}M(\rho-\sigma)\big|.
$$

最大值由投影到正谱子空间取得。这个式子给出等先验单次判别的成功率 $(1+T(\rho,\sigma))/2$。当 $\rho,\sigma$ 在同一基中对角时，迹距离就是其对角分布的全变差。 [态判别的推导](../quantum-computing/04-state-measurement.md)

物理信道 $\mathcal N$ 的伴随按 $\operatorname{Tr}[M\mathcal N(X)]=\operatorname{Tr}[\mathcal N^\dagger(M)X]$ 定义。正性和保迹性使 $\mathcal N^\dagger$ 保正且 $\mathcal N^\dagger(I)=I$，因此把效应送回效应。信道输出上的每项二元测试，都能改写为输入上的一项测试。对全部测试取最大值便得

$$
T(\mathcal N(\rho),\mathcal N(\sigma))\le T(\rho,\sigma).
$$

这种把信息处理后的观察拉回处理前的论证，称为数据处理。用测量信道输出一个经典寄存器时，它还说明任何测量所得两种分布的全变差都不超过原态的迹距离。

同一测量作用在两个输入态上时，要把经典标记和条件输出一并比较。设两组输出写作 $\bigoplus_s p_s\rho_s$ 与 $\bigoplus_s q_s\sigma_s$，权重为零的块记为零算子。整个带标记的测量是信道，所以分块的迹范数满足

$$
\tfrac12\sum_s\|p_s\rho_s-q_s\sigma_s\|_1\le T(\rho,\sigma).
$$

归一化一个成功分支会改变问题。例如两种输出以 $1-\eta$ 的相同概率给出同一个失败旗标，而在概率 $\eta>0$ 的成功块交付正交态。完整输出的迹距离是 $\eta$，只看归一化成功态则为 $1$。读魔态蒸馏或有限密钥证明时，应先核对比较的状态是否保留成功概率。 [魔态的保留率](../quantum-computing/12-magic-and-non-clifford.md) · [QKD 的有限样本保证](../connections/06-quantum-key-distribution.md)

## 比较信道时为什么要保留参考系统

两个具有同一输入 $A$ 和同一输出的信道 $\mathcal N,\mathcal M$ 的半钻石距离取为

$$
d_\diamond(\mathcal N,\mathcal M)
=\tfrac12\|\mathcal N-\mathcal M\|_\diamond
=\max_{\rho_{AR}}
T\big((\mathcal N\otimes\operatorname{id}_R)(\rho_{AR}),
     (\mathcal M\otimes\operatorname{id}_R)(\rho_{AR})\big).
$$

这个最大值遍历 $AR$ 上的态，取 $\dim R=\dim A$ 就已足够。一般映射 $\Lambda$ 的完全有界迹范数先在任意有限维参考系 $R$ 和任意非零矩阵 $W$ 上取 $\|(\Lambda\otimes\operatorname{id}_R)(W)\|_1/\|W\|_1$ 的上确界。对保 Hermite 性的 $\Lambda=\mathcal N-\mathcal M$，可以加一位标记，把 $W$ 变成 Hermite 矩阵

$$
\widehat W=\begin{pmatrix}0&W\\W^\dagger&0\end{pmatrix}.
$$

由于两个副对角块互为伴随，输入与输出的迹范数都正好变为原来的两倍，商不变。再把 Hermite 输入按正负谱拆开，其迹范数等于两部分的迹之和。应用三角不等式，每个非零部分归一化后都是态，故只在态上优化已足够。迹范数的凸性又允许只看纯态输入。纯态的 Schmidt 秩至多为 $\dim A$，以此压缩参考系，输出的迹范数在等距嵌入下不变。 [Watrous，《The Theory of Quantum Information》，§3.3](https://johnwatrous.com/wp-content/uploads/TQI.pdf#page=174)

例如比较单比特恒等信道 $\mathcal I$ 与总输出 $I/2$ 的信道 $\mathcal R$。只送一个不带参考系的比特时，$\max_\rho T(\rho,I/2)=1/2$。若送入 Bell 态的一半并保留另一半，联合输出分别为 $\lvert\Phi^+\rangle\langle\Phi^+\rvert$ 和 $I_4/4$。其差的谱为 $3/4,-1/4,-1/4,-1/4$，迹距离达到 $3/4$。同一对设备，允许保留的参考信息改变了能认证的误差。

若两段理想操作为 $\mathcal N_1,\mathcal N_2$，实际各段由固定的信道 $\mathcal M_1,\mathcal M_2$ 描述，则

$$
d_\diamond(\mathcal M_2\circ\mathcal M_1,\mathcal N_2\circ\mathcal N_1)
\le d_\diamond(\mathcal M_1,\mathcal N_1)
   +d_\diamond(\mathcal M_2,\mathcal N_2).
$$

在中间插入 $\mathcal M_2\circ\mathcal N_1$ 用三角不等式。第一项中，相同的后处理由迹距离收缩消去。第二项中，相同的前处理产生某个合法输入，仍受最大值约束。这样可逐段累积最坏情形的判别误差。实际计算中，须把跨段保留的记忆及经典分支放入所比较的系统，才能按这一模型拆分。 [硬件噪声的积累](../quantum-computing/07-hardware-noise.md)

## 相对熵的单调性怎样变成信息不等式

冯诺依曼熵 $S(\rho)=-\operatorname{Tr}\rho\log_2\rho$ 是 $\rho$ 的谱的 Shannon 熵，约定 $0\log_2 0=0$。**量子相对熵**比较两个态，

$$
D(\rho\Vert\sigma)=
\begin{cases}
\operatorname{Tr}\rho(\log_2\rho-\log_2\sigma),&
\operatorname{supp}\rho\subseteq\operatorname{supp}\sigma,\\
+\infty,&\text{否则}.
\end{cases}
$$

支撑是对应非零特征值的子空间。第一行对数在相应支撑上取。共用对角基时，它退化为 $\sum_x p_x\log_2(p_x/q_x)$。相对熵有方向，而且可能无穷大。**数据处理不等式**说，共同经过完全正保迹信道 $\mathcal N$ 后，相对熵不增：

$$
D(\mathcal N(\rho)\Vert\mathcal N(\sigma))\le D(\rho\Vert\sigma).
$$

一个证明用到相对熵的联合凸性，即把两组态用同一组权重混合，所得相对熵至多是各对相对熵的加权和。要看它怎样用于丢弃系统，在 $d$ 维的 $B$ 上定义移位 $X\lvert j\rangle=\lvert j+1\bmod d\rangle$ 与相位 $Z\lvert j\rangle=e^{2\pi i j/d}\lvert j\rangle$。对 $X^uZ^v$ 的共轭均匀平均，先用 $v$ 的求和消去非对角矩阵元，再用 $u$ 的移位平均所有对角元。因此对任意 $AB$ 的态 $\omega$，这个平均把 $\omega$ 送到 $\omega_A\otimes I_B/d$。用联合凸性和相对熵的酉不变性，即得

$$
D(\rho_A\Vert\sigma_A)
=D(\rho_A\otimes I_B/d\Vert\sigma_A\otimes I_B/d)
\le D(\rho_{AB}\Vert\sigma_{AB}).
$$

一般信道可以分成等距嵌入与随后丢弃环境。相对熵在同一等距嵌入下保持，故化为上面的部分迹情形。 [Watrous，§5.2 的联合凸性和信道单调性](https://johnwatrous.com/wp-content/uploads/TQI.pdf) · [信道的等距表示](../quantum-computing/17-channel-capacity.md)

写 $S(A)=S(\rho_A)$。互信息与条件熵是

$$
I(A:B)=D(\rho_{AB}\Vert\rho_A\otimes\rho_B)=S(A)+S(B)-S(AB),
\qquad H(A\mid B)=S(AB)-S(B).
$$

若在 $B$ 上施加信道得 $B'$，对 $\rho_{AB}$ 和 $\rho_A\otimes\rho_B$ 作同一个局部处理，所以 $I(A:B')\le I(A:B)$。又因 $H(A\mid B)=S(A)-I(A:B)$，故 $H(A\mid B')\ge H(A\mid B)$。这也给出**强次可加性**，取输入旁信息为 $BC$、输出为 $B$，就有

$$
I(A:C\mid B)
=I(A:BC)-I(A:B)
=S(AB)+S(BC)-S(B)-S(ABC)\ge0.
$$

条件熵本身可以为负。Bell 对满足 $S(AB)=0$、$S(B)=1$，故 $H(A\mid B)=-1$。信道章采用的相干信息就是参考系统条件熵的相反数 $-H(R\mid B)$。当接收端对手中的信息再作局部处理，这一量不会增加。 [相干信息与信道容量](../quantum-computing/17-channel-capacity.md)

### 一组量子态能向接收方传多少经典信息

给定经典标签 $X$，其值 $x$ 的概率为 $p_x$，接收端得到 $\rho_B^x$。联合态 $\rho_{XB}=\sum_x p_x\lvert x\rangle\langle x\rvert\otimes\rho_B^x$ 是分块对角的。各块特征值由 $\rho_B^x$ 的特征值乘上 $p_x$ 得到，拆开乘积的对数便有 $S(XB)=H(p)+\sum_x p_x S(\rho_B^x)$。因此

$$
I(X:B)=S\!\left(\sum_x p_x\rho_B^x\right)-\sum_x p_x S(\rho_B^x)=:\chi.
$$

这是该集合的 Holevo 量。若接收端测量得到经典值 $Y$，数据处理给出 $I(X:Y)\le\chi$。若 $B$ 的维数为 $d_B$，由 $S(B)\le\log_2 d_B$ 和各项熵非负，可知 $\chi\le\log_2 d_B$。在无预共享纠缠的擦除信道里，这便是按成功传递的系统维数核查经典容量上界的依据。 [Wilde，§11.9 的量子数据处理与 Holevo 界](https://www.markwilde.com/qit-notes.pdf#page=350)

## 有限样本为什么用到条件最小熵

冯诺依曼条件熵适用于多处容量与渐近论证。有限密钥证明还需要直接约束一次实验中猜中整个经典串的概率。对联合态 $\rho_{AE}$，定义

$$
2^{-H_{\min}(A\mid E)_\rho}
=\min\{\operatorname{Tr}Y_E:\ Y_E\succeq0,\ 
                         \rho_{AE}\preceq I_A\otimes Y_E\}.
$$

若 $A=X$ 是经典寄存器，同一不等式按 $x$ 分块正好是 $Y_E\succeq p_x\rho_E^x$。对手选一组正算子 $M_x$，满足 $\sum_x M_x=I_E$，并把测量得到的 $x$ 当作猜测。由逐块的序关系可知

$$
\sum_x p_x\operatorname{Tr}(M_x\rho_E^x)
\le\sum_x\operatorname{Tr}(M_xY_E)=\operatorname{Tr}Y_E .
$$

两个最优值实际上相等。以 $Y_E$ 为约束 $\sum_x M_x=I_E$ 的拉格朗日乘子，对 $M_x\succeq0$ 取上确界，只有 $Y_E\succeq p_x\rho_E^x$ 时才有有限值 $\operatorname{Tr}Y_E$，正好得到上面的最小化。测量一侧有严格可行点 $M_x=I_E/|\mathcal X|$，半正定规划的强对偶定理允许将这个上界取紧。所以对于经典 $X$，

$$
H_{\min}(X\mid E)_\rho=-\log_2 p_{\mathrm{guess}}(X\mid E).
$$

例如等先验的 $\lvert0\rangle,\lvert+\rangle$ 两种编码，最优猜中率是 $(1+1/\sqrt2)/2$，相应的条件最小熵约为 $0.228$ 比特。若对手的两种状态完全相同，只能依照原先的公平分布猜，条件最小熵为 $1$ 比特。 [König、Renner 与 Schaffner，条件最小熵的操作含义](https://arxiv.org/abs/0807.1338)

### 怎样计入公开记录

若旁信息多出经典记录 $C$，取值至多 $m$ 个，令 $M_x^c$ 是读到 $c$ 时使用的最优猜测测量。没看到记录时，也能均匀选择一个标签 $c'$ 并使用 $M_x^{c'}$。选中真实 $c$ 的分支保留了原有猜中率的 $1/m$，其他分支只会贡献非负概率。故

$$
p_{\rm guess}(X\mid E,C)\le m\,p_{\rm guess}(X\mid E),\qquad
H_{\min}(X\mid E,C)\ge H_{\min}(X\mid E)-\log_2 m.
$$

这条非平滑的界按全部可能公开记录计数，固定长度 $L$ 的二进制串至多损失 $L$ 比特。可变长记录还要计入可观察到的长度、分支与其他消息。 [量子密钥分发的公开协调与有限密钥](../connections/06-quantum-key-distribution.md)

### 平滑所允许改变的是哪个状态

有限样本中，可以引入一个小的距离预算来定义**平滑最小熵**。对半正定且迹至多为 $1$ 的算子，采用根保真度的约定

$$
\begin{aligned}
\overline F(\rho,\sigma)
 &=\|\sqrt\rho\sqrt\sigma\|_1
   +\sqrt{(1-\operatorname{Tr}\rho)(1-\operatorname{Tr}\sigma)},\\
P(\rho,\sigma)&=\sqrt{1-\overline F(\rho,\sigma)^2}.
\end{aligned}
$$

第二个量是纯化距离。缺失的迹相当于放在一个额外的联合标记里。两态都归一化时，消去这项便回到根保真度 $F$，且 $1-F\le T\le P$。因此距离预算有实际判别意义。定义

$$
H_{\min}^{\varepsilon}(A\mid E)_\rho
=\sup_{\substack{\tilde\rho\succeq0,\ \operatorname{Tr}\tilde\rho\le1\\
                   P(\rho,\tilde\rho)\le\varepsilon}}
 H_{\min}(A\mid E)_{\tilde\rho}.
$$

例如归一化的 $\rho$ 带有一个经典事件标记，坏事件的总权重为 $0\le q<1$。保留好事件分块原有权重，所得 $\tilde\rho$ 的迹为 $1-q$。两态在好块相同，在坏块的乘积为零，所以 $\overline F(\rho,\tilde\rho)=1-q$，纯化距离为 $\sqrt{2q-q^2}$。若改用归一化的好事件条件态，距离则是 $\sqrt q$，两者刻画不同的状态。有限密钥证明要说明使用哪一个状态、是否以通过测试为条件，以及误差怎样合入整体安全参数。 [Tomamichel、Colbeck 与 Renner，纯化距离与平滑熵](https://arxiv.org/abs/0907.5238)

量子密钥分发用纠错公开的信息与相位错误来限制条件最小熵，再用通用哈希把它变成可以提取的密钥长度。多轮的联合估计依赖各协议的测试与旁信息假设。 [有限样本怎样进入密钥长度](../connections/06-quantum-key-distribution.md)

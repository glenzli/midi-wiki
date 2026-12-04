# 贝尔检验与量子传态

上章把 $|00\rangle$ 经一个 Hadamard 门和一个 CNOT 变成了 $|\Phi^+\rangle=(|00\rangle+|11\rangle)/\sqrt2$。把两个比特分送到相隔很远的两处，双方选同一测量基，有时能读到完全一致的结果。两台事先共享一张随机表的设备也可能给出一致读数。要把这两类解释分开，实验需要改变各自的测量设置，并比较四组联合统计。

在 $Z$ 基只看结果一致时，Bell 态与 $\tfrac12(|00\rangle\langle00|+|11\rangle\langle11|)$ 给出一样的联合分布。将这两种准备改用 $X$ 基，Bell 态仍得到同号结果，混合态在每端都给出独立的均匀读数。信任测量基时，这已能区分这两种指定准备。下面还要排除更一般的局域解释。

同一对 Bell 比特还有另一种用途。若先把它分送到两地，后来只发两个经典比特，就能把一个未知量子态转移到远方。本章从可复核的测量统计讲起，再算这个传态电路。

## 四组测量怎样排除局域模型

Alice 和 Bob 每轮独立选一个设置 $x,y\in\{0,1\}$，各输出 $a,b\in\{-1,+1\}$。两方汇总数据，估计相关量

$$
E_{xy}=\mathbb E[ab\mid x,y],\qquad
S=E_{00}+E_{01}+E_{10}-E_{11}.
$$

在局域隐藏变量模型中，用 $\lambda$ 表示源和两端预先共享的信息。给定它之后，双方的响应分开，且 $\lambda$ 的分布不随本轮测量设置变化。

$$
p(a,b\mid x,y)=\int \mu(d\lambda)\,
p_A(a\mid x,\lambda)\,p_B(b\mid y,\lambda).
$$

对固定 $\lambda$，把局部随机性纳入 $\lambda$ 后，可以只看四个预先决定的符号 $A_0,A_1,B_0,B_1$。此时四项结合为

$$
A_0(B_0+B_1)+A_1(B_0-B_1).
$$

两个括号恰有一个为 $0$，另一个为 $\pm2$。平均不同的预先策略仍有 $\lvert S\rvert\le2$。这就是 CHSH 不等式。该推导允许双方预先共享任意长的随机记录，限制在于本轮选项独立，且各端的输出只依赖本端选项与共享记录。[Clauser、Horne、Shimony 和 Holt 的原始论文](https://doi.org/10.1103/PhysRevLett.23.880)

同一统计量可写成合作游戏。两人收到均匀的 $x,y$，交出二进制答案 $u,v$，满足 $u\oplus v=xy$ 就赢。取 $a=(-1)^u,b=(-1)^v$，有

$$
P_{\mathrm{win}}=\frac14\sum_{x,y}\frac{1+(-1)^{xy}E_{xy}}2
=\frac12+\frac S8.
$$

因此局域经典策略至多赢四分之三。后面讲验证量子计算时，这种把题目、回答和得分规则分开写的形式还会用到。[经典验证者怎样使用非局域游戏](../connections/05-verifying-quantum-computations.md)

## Bell 态能达到多少

对量子投影测量，令 $A_x,B_y$ 是本端的厄米观测量，满足 $A_x^2=B_y^2=I$。CHSH 算符为

$$
\mathcal B=A_0\otimes(B_0+B_1)+A_1\otimes(B_0-B_1).
$$

取 $A_0=Z,A_1=X$，以及 $B_0=(Z+X)/\sqrt2,B_1=(Z-X)/\sqrt2$。这四个量都只有 $\pm1$ 特征值。

更一般地，在 $XZ$ 平面选测量方向 $A(\alpha)=\cos\alpha\,Z+\sin\alpha\,X$ 和 $B(\beta)=\cos\beta\,Z+\sin\beta\,X$。$Z\otimes Z$ 与 $X\otimes X$ 都固定 $|\Phi^+\rangle$，混合项把它送到正交态，因此

$$
\langle\Phi^+|A(\alpha)\otimes B(\beta)|\Phi^+\rangle
   =\cos\alpha\cos\beta+\sin\alpha\sin\beta
   =\cos(\alpha-\beta).
$$

代入 $\alpha_0=0,\alpha_1=\pi/2,\beta_0=\pi/4,\beta_1=-\pi/4$，四个相关量依次为 $(1,1,1,-1)/\sqrt2$。所以 $S=2\sqrt2$，赢率为 $(2+\sqrt2)/4\approx85.36\%$。

上界也可由同一算符得到。展开平方，同端的平方项合成 $4I$，两项交叉项给出对易子的乘积，

$$
\mathcal B^2=4I-[A_0,A_1]\otimes[B_0,B_1].
$$

因为 $\|A_x\|=\|B_y\|=1$，两个对易子的算符范数都至多是 $2$，从而 $\|\mathcal B\|^2\le8$。$\operatorname{Tr}(\rho\mathcal B)$ 的绝对值至多是 $\|\mathcal B\|$，所以前面的选择已经达到量子上界。二值 POVM 的情形可用上一章的 [Naimark 扩张](04-state-measurement.md)代入同一计算。Alice 和 Bob 各自添一个固定为 $|0\rangle$ 的辅助位，每个设置通过各自的酉门得到扩张空间上的测量投影。相减得到扩张后的 $\pm1$ 观测量，其平方确为 $I$。固定的扩张初态仍是「原共享态加两个独立辅助位」，四组联合统计与原 POVM 一致，因此 $2\sqrt2$ 同样是其上界。[IBM Quantum Learning，CHSH 的经典和量子策略](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/chsh-game)

## 纠缠见证和 Bell 检验的两道门槛

用一个能完全算清的噪声模型比较两种结论。令 $\Phi=|\Phi^+\rangle\langle\Phi^+|$，

$$
\rho_v=v\Phi+(1-v)I/4,\qquad 0\le v\le1.
$$

对 Bob 的因子做矩阵转置，把 $\lvert i\rangle\langle j\rvert$ 变成 $\lvert j\rangle\langle i\rvert$，可得

$$
\Phi^{T_B}=\frac12\sum_{i,j=0}^1\lvert i,j\rangle\langle j,i\rvert .
$$

它是交换算符的一半，在对称子空间取特征值 $+1/2$，在反对称态 $(|01\rangle-|10\rangle)/\sqrt2$ 上取 $-1/2$。因此 $\rho_v^{T_B}$ 的最小特征值是 $(1-v)/4-v/2=(1-3v)/4$。积态经部分转置仍为正半定，积态的凸组合也一样，所以 $v>1/3$ 时一定纠缠。

这个例子的可分边界也能直接做到。记 $\sigma_{P,\pm}=(I\pm P)/2$。在 $X,Z$ 基分别等概率准备同号的两个乘积态，在 $Y$ 基准备异号的两个乘积态，共六种准备等权混合，得到

$$
\rho_{1/3}=\frac14\left(I+\frac{X\otimes X-Y\otimes Y+Z\otimes Z}{3}\right).
$$

再与 $I/4$ 混合就得到 $0\le v\le1/3$ 的情形。另一方面，上节四组测量在 $I/4$ 上的相关量为零，因此用这组测量得到 $S=2\sqrt2\,v$，需 $v>1/\sqrt2$ 才能违反 CHSH。这个间隔里可以证明态已纠缠，而这组测量还未越过局域界。实验若只测到这组设置下没有违反，能够声称的结论也只到这组统计为止。[Peres，部分转置的可分必要条件](https://doi.org/10.1103/PhysRevLett.77.1413)

拖动 $v$ 经过 $1/3$ 和 $1/\sqrt2$。第一处改变部分转置特征值的符号，第二处让固定的四组测量达到局域上界。

<div data-mb-component="bell-visibility">

![噪声 Bell 态的两道门槛。默认 v=0.60，最小部分转置特征值为负，CHSH 值约为 1.697，低于局域上界 2。](../figures/bell-visibility.svg)

</div>

## 两个经典比特怎样和纠缠一起传态

设未知输入在 $U$，Alice 和 Bob 分别持有 Bell 对的 $A$、$B$。取 Bell 基 $|\Phi_{ab}\rangle=(I\otimes X^aZ^b)|\Phi^+\rangle$，这里 $a,b$ 是两个二进制标签。将前三个系统按 $(U,A,B)$ 排列，直接换基可得

$$
|\psi\rangle_U|\Phi^+\rangle_{AB}
=\frac12\sum_{a,b\in\{0,1\}}
|\Phi_{ab}\rangle_{UA}\otimes X^aZ^b|\psi\rangle_B.
$$

展开 $|\psi\rangle=\sum_i\psi_i|i\rangle$ 与 $|\Phi_{ab}\rangle=2^{-1/2}\sum_i(-1)^{bi}|i,i\oplus a\rangle$。对 $U,A$ 取内积，$A$ 的指标只留下 $i\oplus a$，所以 Bob 的未归一化分支为

$$
(\langle\Phi_{ab}|_{UA}\otimes I_B)
   (|\psi\rangle_U|\Phi^+\rangle_{AB})
=\frac12\sum_{i=0}^1\psi_i(-1)^{bi}|i\oplus a\rangle_B
=\frac12X^aZ^b|\psi\rangle_B .
$$

例如 $(a,b)=(1,1)$ 时，投影基向量是 $(|01\rangle-|10\rangle)/\sqrt2$，Bob 得到 $(\psi_0|1\rangle-\psi_1|0\rangle)/2$。四支结果的概率都为 $1/4$，与未知态内容无关。收到两个标签后，Bob 施加 $Z^b X^a$，得到原始状态。各支本地修正都在 $U$ 上实现到 $B$ 的同一个恒等映射，因此输入若与外界参考比特纠缠，这种纠缠也被转移。Alice 的两个比特已被联合测量，手中没有留下输入态的一份副本。[Bennett 等，量子隐形传态](https://doi.org/10.1103/PhysRevLett.70.1895)

在收到标签以前，Bob 看到的是

$$
\rho_B=\frac14\sum_{a,b} X^aZ^b\rho\, Z^bX^a=I/2.
$$

四次共轭平均消去了 Bloch 向量的非恒等部分。于是 Bob 的本地结果与 Alice 想传的态无关。协议消费一对预先分发的纠缠和两比特经典通信。当中间节点对分属两条链路的本地比特做同一种 Bell 测量时，协议又变成纠缠交换。[纠缠交换与量子中继](13-channels-and-repeaters.md)

## 从统计拒绝到实验声明

贝尔实验要记录怎样计试验次数、两端设置何时选择、哪些数据允许在事前规则下成为有效试验。如果一次试验能否入选取决于实验者事后看到的设置和结果，剩余样本的 $S$ 可能不再检验前面写出的模型。可预告方案先用触发信号确认准备成功，再由两端选择各自设置，并在所分析的时序内保证两端操作类空间隔。触发可以改变被选中试验里的隐变量分布。给定触发后，本轮的设置仍须独立于隐变量。

### 设备记得历史时怎样计算尾概率

设试验按预先选定的固定轮数 $n$ 运行，每轮设置在给定过去与本轮隐变量后仍然独立、均匀，且每轮在看到设置前已确定是否计为有效。记 $C_i\in\{0,1\}$ 为第 $i$ 轮是否赢得前面的 CHSH 游戏，$\mathcal F_{i-1}$ 为过去轮次的记录。允许两端把全部历史带进当前策略。局域上界可以在给定历史后逐轮使用，所以 $\Pr(C_i=1\mid\mathcal F_{i-1})\le3/4$。

令 $b_i(k)$ 是在已赢 $k$ 轮时，未来 $n-i$ 枚独立、胜率 $3/4$ 的硬币把总胜场推到至少 $s$ 的概率。$b_i(k)$ 随 $k$ 递增，且 $b_n(k)=\mathbf1_{\{k\ge s\}}$。如果未来第 $i+1$ 轮的条件胜率为 $p\le3/4$，则

$$
p\,b_{i+1}(k+1)+(1-p)b_{i+1}(k)
\le \tfrac34 b_{i+1}(k+1)+\tfrac14 b_{i+1}(k)
=b_i(k).
$$

从最后一轮向前归纳，任意允许记忆的局域策略都满足

$$
\Pr\left(\sum_{i=1}^n C_i\ge s\right)
\le \sum_{k=s}^n\binom nk(3/4)^k(1/4)^{n-k}.
$$

右侧给出在局域假设下观察到至少这么多胜场的概率上界。若设置选择有偏、入选条件使用了当轮设置或结果，或根据数据决定何时停止，应按实验的抽样和停止规则重新论证适用的检验。[Elkouss 与 Wehner，含记忆的贝尔检验与尾概率](https://arxiv.org/abs/1510.07233)

Hensen 等人在 2015 年让相距约 $1.3$ 公里的电子自旋参与这类贝尔检验。论文用 245 次有效试验估得 $S=2.42\pm0.20$，并在其能允许设备记忆的检验中报告局域模型的尾概率上界 $0.039$。相关量、误差条和假设检验各有自己的含义。要把检验进一步用于密钥分发，还需要对安全参数、泄露校正和样本量作单独分析。[Hensen 等，贝尔实验](https://doi.org/10.1038/nature15759) · [设备无关的量子密钥分发](../connections/06-quantum-key-distribution.md)

<div data-mb-exercise="bell-noisy-visibility">

取上面的 $\rho_v$，令 $v=3/5$。计算部分转置的最小特征值和这组 CHSH 测量的 $S$。它们分别给出什么结论？若将 $v$ 提高到 $4/5$，同一组测量的游戏赢率是多少？

</div>

<div data-mb-solution="bell-noisy-visibility-answer" data-mb-for="bell-noisy-visibility">

$v=3/5$ 时最小特征值为 $-1/5$，所以状态纠缠。$S=6\sqrt2/5<2$，这组 CHSH 测量未给出违反。$v=4/5$ 时 $S=8\sqrt2/5$，赢率为 $1/2+\sqrt2/5\approx78.28\%$，高于经典局域上界 $75\%$。

</div>

<div data-mb-exercise="phase-on-bell-pair">

**练习。** 准备贝尔态之后，给第二位做一次 $Z$。两位直接读数的统计会怎样？随后分别做一次 $H$ 再读数，又会怎样？

</div>

<div data-mb-solution="phase-on-bell-pair-answer" data-mb-for="phase-on-bell-pair">

直接读还是 $00$ 和 $11$ 各半，因为 $Z$ 只翻转了 $\lvert 11\rangle$ 项的符号。两位都做 $H$ 时，此前相长和相消的两组结果交换，变为 $01$ 和 $10$ 各半。这个小改动把问题和答案接在同一个例子上。相位改变发生于 $Z$，最终读得到的差异来自随后的干涉。

</div>

这里的协议通过经典标签和预先约定的本地操作处理未知态。接下来把另一个经典接口放进电路，研究相干查询怎样将函数性质写入相位。[从经典函数到量子查询](02-plain-computing.md)

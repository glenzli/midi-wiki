# 量子门的硬件实现与噪声

数学电路中的 $|0\rangle$ 与 $|1\rangle$，在实验台上对应物理系统的两个已约定的正交态。一次运行大致经过制备、驱动、耦合、读出与复位。控制器送进去的是随时间变化的电压、微波或激光脉冲。探测器送回的是微波信号、光子计数等经典数据。量子算法的寄存器和门，介于这两端之间。

## 从哈密顿量到脉冲面积

隔离系统的演化由薛定谔方程决定，

$$
i\hbar\frac{\mathrm d}{\mathrm dt}|\psi(t)\rangle=H(t)|\psi(t)\rangle .
$$

若等待区间内 $H$ 恒定，则 $U(t)=e^{-iHt/\hbar}$。硬件的控制模型常写成 $H(t)=H_0+\sum_j u_j(t)H_j$。$H_0$ 包含未驱动时的能级和固定耦合，$H_j$ 描述可控通道，$u_j(t)$ 是脉冲包络。不同时间的 $H(t)$ 可能不对易，实际演化要按时间顺序组合。编译器先选逻辑门的本征操作组合，低层控制再按标定结果选择脉冲幅度、频率、相位和持续时间。

以一个受近谐振微波驱动的两能级模型为例。实验系的哈密顿量取为 $\hbar\omega_0 Z/2+\hbar\Omega(t)\cos(\omega_d t+\phi)X$。令 $V(t)=e^{-i\omega_d t Z/2}$，将旋转系的态定义为 $V^\dagger|\psi(t)\rangle$。对这个乘积求导，旋转系哈密顿量为 $V^\dagger H V-i\hbar V^\dagger\dot V$。第一项中的 $X$ 变成 $\cos(\omega_d t)X-\sin(\omega_d t)Y$，再与驱动余弦相乘，分出慢项和频率为 $2\omega_d$ 的快项。近谐振弱驱动下，失谐与 Rabi 频率远小于 $\omega_d$，且包络在一个载波周期内变化很小。旋波近似保留慢项，得到

$$
H_{\mathrm{eff}}(t)=\frac{\hbar}{2}
\bigl[\Omega(t)(\cos\phi\,X+\sin\phi\,Y)+\Delta Z\bigr].
$$

$\Omega$ 是 Rabi 角频率，$\phi$ 是驱动相位，$\Delta=\omega_0-\omega_d$ 是这里的角频率失谐。这个近似的准确度依赖脉冲和时间尺度，短而强的脉冲还需计入被略去的快项及更高能级。设 $\Delta=0$、$\phi$ 恒定，各时刻的哈密顿量沿同一轴，转角为 $\theta=\int\Omega(t)\,\mathrm dt$。令 $\phi=0$，则

$$
U=R_X(\theta)=\cos(\theta/2)I-i\sin(\theta/2)X.
$$

若方波驱动的 $\Omega/(2\pi)=10\,\mathrm{MHz}$，作用 $25\,\mathrm{ns}$ 就积累 $\theta=\pi/2$。从 $|0\rangle$ 得到 $(|0\rangle-i|1\rangle)/\sqrt2$，计算基读出各半，$Y$ 基的读出确定为 $-1$。设脉冲从 $|0\rangle$ 出发，只变持续时间再测激发概率，可看到近似 $\sin^2(\Omega t/2)$ 的 Rabi 振荡，据此校准门角度。[Krantz 等的超导量子比特工程综述](https://doi.org/10.1063/1.5089550)

## 一种具体器件如何完成一轮电路

### 编码与制备

Transmon 是一种常见的超导量子比特。弱非线性来自约瑟夫森结，常用有效哈密顿量为

$$
H=4E_C(\hat n-n_g)^2-E_J\cos\hat\varphi .
$$

$E_C$ 是由电容决定的充电能，$E_J$ 是约瑟夫森能，$\hat n$ 和 $\hat\varphi$ 表示电荷数和超导相位自由度，$n_g$ 是无量纲偏置电荷。器件有多个能级，最低两级用作计算空间。在 $n_g=0$、$E_J/E_C\gg1$ 且只看低能级时，可把余弦势在最低点附近保留到四次。二次部分是谐振子，间隔为 $\sqrt{8E_JE_C}$。用其升降算符写 $\hat\varphi=(2E_C/E_J)^{1/4}(a+a^\dagger)$，四次项便是 $-E_C(a+a^\dagger)^4/12$。在编号为 $m$ 的谐振子态上，四次项的矩阵元可由 $(a+a^\dagger)^2|m\rangle$ 的范数平方读出，为 $-E_C(6m^2+6m+3)/12$。加上一阶能量修正，便有

$$
E_1-E_0\simeq\sqrt{8E_JE_C}-E_C,\qquad
E_2-E_1\simeq\sqrt{8E_JE_C}-2E_C.
$$

这个近似给出两种跃迁的频率差约为 $E_C/\hbar$，因此能用频率分辨 $|0\rangle\leftrightarrow|1\rangle$ 与 $|1\rangle\leftrightarrow|2\rangle$。加快脉冲时频谱通常会展开，泄漏风险上升，工程上用整形和标定平衡速度与选择性。

器件放在低温环境中，借低热激发概率和主动复位制备近似 $|0\rangle$。对理想热平衡的两能级系统，概率比为 $p_1/p_0=\exp[-h\nu_{01}/(k_BT)]$。实际装置仍受热辐射、非平衡噪声和控制误差影响，复位保真度要独立测量。[Koch 等对 transmon 的分析](https://doi.org/10.1103/PhysRevA.76.042319)

### 实现纠缠门

双比特门需要可控的相互作用。一个有效模型是

$$
H_{\mathrm{int}}=\hbar J|11\rangle\langle11| .
$$

若把它保持 $t$，只有 $|11\rangle$ 乘以 $e^{-iJt}$，选择 $Jt=\pi$ 得到 $\operatorname{CZ}=\operatorname{diag}(1,1,1,-1)$。在目标位两侧各加一个 $H$，就得到 CNOT。芯片通常借直接耦合、可调耦合器或共享谐振模式实现合适的条件相位，标定后抵消附带的单比特相位。这个模型刻画门的目标作用，具体器件的有效模型和误差通道要看耦合结构。

### 把物理响应判为比特

一种超导读出使用与量子比特失谐耦合的微波谐振腔。把读出频移的项写为 $H_\text{disp}=\hbar\chi Z a^\dagger a$，$a^\dagger a$ 是谐振腔光子数算符。$Z$ 两个本征值让谐振频率偏移到不同方向。送入探测微波，放大并解调返回信号，通过波形的两个正交分量判断最可能的比特值。该模型中的相互作用与 $Z$ 对易，有利于重复读出本征态，但测量超位置态时仍会把分支信息交给读出端。物理装置也可能在测量期间发生弛豫、错误判决或泄漏。[Blais 等的电路量子电动力学综述](https://doi.org/10.1103/RevModPhys.93.025005)

设真实激发概率为 $p$，读出分别以 $e_0,e_1$ 的概率误判真实 $0,1$。以标定值 $e_0,e_1$ 固定且模型正确为条件，可从报告 $1$ 的概率 $q$ 反推 $p$。

$$
q=(1-e_1)p+e_0(1-p),
\qquad
p=\frac{q-e_0}{1-e_0-e_1}
\quad(e_0+e_1\ne1).
$$

例如 $e_0=0.02,e_1=0.06,p=0.5$ 时，$q=0.48$。把 $N$ 次独立采样的频率代入反推公式，会把频率方差放大到原来的 $(1-e_0-e_1)^{-2}$ 倍。当 $e_0+e_1=1$ 时，$q$ 与真实 $p$ 无关，这组读出无法分辨两种布居。制备、门和读出的误差还要靠不同对照实验区分。

## 其它平台如何表示与读出比特

| 平台 | 两态如何编码 | 操作与读出 | 扩展时要特别处理 |
| --- | --- | --- | --- |
| 超导电路 | 人工电路的最低两个能级 | 微波驱动，耦合器产生双比特门，谐振腔色散读出 | 低温线路和热负荷、芯片连通性、频率拥挤、泄漏 |
| 囚禁离子 | 单个离子的超精细能级或窄光学跃迁两级 | 激光或微波旋转，借离子链的集体振动产生耦合，态依赖荧光读出 | 大系统中的振动模、离子搬运和多通道光学控制 |
| 中性原子 | 光镊中的单个原子，以内部长寿命态编码 | 光学和微波控制，短暂激发 Rydberg 态引入强相互作用，光学成像读出 | 原子装载和丢失，快速重排、Rydberg 操作与中途读出 |
| 光子 | 例如双轨编码，一个光子在两个光学模式之间叠加 | 分束器和移相器变换模式，可用辅助光子、条件探测和经典前馈构造纠缠操作 | 高质量光源、不可区分性、光路及探测损耗、前馈和资源态消耗 |

囚禁离子用相互作用的离子共享运动模，利用依赖内态的驱动让运动和内态短暂关联，再在合适时刻脱离，使内态留下受控相位。中性原子的典型 Rydberg 阻塞使用一个原子的激发改变邻近原子的激发条件。光学双轨编码里 $|0\rangle$ 和 $|1\rangle$ 可以分别取两个模式的占据态 $|1,0\rangle$ 和 $|0,1\rangle$。相同的二比特逻辑操作，在这些装置中的物理实现和时间资源差别很大。[Bruzewicz 等的囚禁离子综述](https://arxiv.org/abs/1904.04178) · [Bluvstein 等的可重构中性原子阵列](https://doi.org/10.1038/s41586-023-06927-3) · [Knill、Laflamme 与 Milburn 的线性光学方案](https://www.nature.com/articles/35051009)

电路模型把目标算法编译成通用门。模拟型装置也可直接调出特定模型哈密顿量并观察其动力学。量子退火通常让系统沿一族随时间变化的哈密顿量演化，再从测量结果读候选解。相关数学保证依赖谱隙、初态、噪声与调度。证明一个算法适用于门模型设备时，应另外核对目标设备是否提供那个操作模型和接口。

## 噪声是作用在密度矩阵上的信道

设系统输入为 $\rho$，环境从一个与输入独立的固定纯态 $|e_0\rangle$ 开始。混合环境态也可通过加上纯化系统写成这种形式。两者共同经历酉演化 $U$，实验端只保留系统。沿环境的正交基 $\{|\mu\rangle\}$ 取部分迹，得到

$$
\begin{aligned}
\mathcal E(\rho)
&=\operatorname{Tr}_E\!\left[U(\rho\otimes|e_0\rangle\langle e_0|)U^\dagger\right]
 =\sum_\mu K_\mu\rho K_\mu^\dagger,\\
K_\mu&=(I\otimes\langle\mu|)U(I\otimes|e_0\rangle),\qquad
\sum_\mu K_\mu^\dagger K_\mu=I .
\end{aligned}
$$

最后一个等式用到 $\sum_\mu|\mu\rangle\langle\mu|=I_E$ 和 $U^\dagger U=I$，因此 $\operatorname{Tr}\mathcal E(\rho)=\operatorname{Tr}\rho$。若把 $\mathcal E$ 施加到纠缠态的一侧，每一项仍是由 $I_R\otimes K_\mu$ 作的共轭，联合态保持正半定。若前一门已使系统与环境相关，后一门的初始联合态未必能写成这一步的乘积，逐门独立信道就需要另行验证。[Watrous 的量子信道表示](https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/quantum-channels/representations-of-channels) · [完全正性的推导与信道容量](17-channel-capacity.md)

### 从无记忆信道到 Lindblad 生成元

一种连续时间模型把系统的状态变化写成一族有限维信道 $\mathcal E_t$，满足 $\mathcal E_0=\operatorname{id}$、$\mathcal E_{t+s}=\mathcal E_t\mathcal E_s$，并在 $t=0$ 连续。这称为量子动力学半群。时间均匀且环境记忆可忽略时，可以用它表示空闲演化。生成元 $\mathcal L$ 给出 $\dot\rho=\mathcal L(\rho)$，由 Gorini–Kossakowski–Sudarshan–Lindblad 定理可写成

$$
\mathcal L(\rho)=-\frac i\hbar[H,\rho]
+\sum_j\gamma_j\left(L_j\rho L_j^\dagger
-\frac12\{L_j^\dagger L_j,\rho\}\right),
\qquad \gamma_j\ge0 .
$$

$\{A,B\}=AB+BA$，各耗散项中，反对易部分的迹恰好抵消 $L_j\rho L_j^\dagger$ 的迹。取 $H=0$、唯一的跃迁算符 $L=|0\rangle\langle1|$ 和 $\gamma=1/T_1$，代入便有 $\dot\rho_{11}=-\gamma\rho_{11}$、$\dot\rho_{01}=-\gamma\rho_{01}/2$。所以布居和相干项的衰减率差一倍，下面的有限时间信道也将给出这个关系。[Gorini、Kossakowski 和 Sudarshan，有限能级系统的完全正动力学半群](https://doi.org/10.1063/1.522979)

### 能量弛豫 $T_1$

在零温、指数衰减的近似模型下，设 $\gamma=1-e^{-t/T_1}$。用一个环境比特记录是否释放了能量。取环境初始为 $|0\rangle_E$，联合演化将 $|0,0\rangle$ 保持为自身，将 $|1,0\rangle$ 送到 $\sqrt{1-\gamma}|1,0\rangle+\sqrt\gamma|0,1\rangle$。分别投影到两种环境记录，得到

$$
\begin{aligned}
K_0&=\begin{pmatrix}1&0\\0&\sqrt{1-\gamma}\end{pmatrix},&
K_1&=\sqrt\gamma\,|0\rangle\langle1|,\\
\mathcal E(\rho)
&=\begin{pmatrix}
\rho_{00}+\gamma\rho_{11}&\sqrt{1-\gamma}\,\rho_{01}\\
\sqrt{1-\gamma}\,\rho_{10}&(1-\gamma)\rho_{11}
\end{pmatrix}.
\end{aligned}
$$

从 $|1\rangle$ 出发，等待 $t$ 后的激发概率是 $e^{-t/T_1}$，可按这条衰减曲线拟合 $T_1$。叠加态的非对角元也受影响，乘上 $\sqrt{1-\gamma}=e^{-t/(2T_1)}$。

### 纯退相干和实测相干时间

另一个模型是概率以 $(1-e^{-t/T_\phi})/2$ 对态施加 $Z$，其余时候恒等。它保持 $\rho_{00}$ 与 $\rho_{11}$，把 $\rho_{01}$ 乘以 $e^{-t/T_\phi}$。这可表示一类相位弥散。若弛豫与纯退相干可独立地用这两个指数模型描述，总的相干包络遵循

$$
\frac1{T_2}=\frac1{2T_1}+\frac1{T_\phi}.
$$

一次 Ramsey 实验先制备 $|+\rangle$。取空闲期的额外相位为 $U_\theta=e^{-i\theta Z/2}$，其中 $\theta=\Delta t$，等待后 $\rho_{01}=\tfrac12e^{-t/T_2}e^{-i\Delta t}$。分析脉冲相当于测 $A_\phi=\cos\phi\,X+\sin\phi\,Y$ 的正负号，其中 $\phi$ 可调。正号投影为 $(I+A_\phi)/2$，直接给出

$$
\Pr[+\mid t,\phi]=\frac{1+\operatorname{Tr}(\rho A_\phi)}{2}
=\frac{1+e^{-t/T_2}\cos(\Delta t-\phi)}2 .
$$

同一 $t$ 扫 $\phi$ 时，最高与最低概率之差就是 $e^{-t/T_2}$。若漂移不遵循单指数模型，要用测到的包络另作拟合。对于近似恒定的失谐，回波在等待正中插入 $X$。由 $XZ=-ZX$ 得 $U_{\theta/2}XU_{\theta/2}=X$，累积的失谐相位消失。能量弛豫仍会影响回波读数，比较相干时间须注明实验序列。[Krantz 等对弛豫、退相干和测量的综述](https://doi.org/10.1063/1.5089550)

### 同样的单门误差可能累积得很不同

假设每个理想恒等门都意外夹了同方向的微小旋转 $R_X(\delta)$。连续 $m$ 次的实际作用是 $R_X(m\delta)$。从 $|0\rangle$ 出发，得到错误比特的概率为 $\sin^2(m\delta/2)$。当 $m|\delta|\ll1$ 时，它随 $m^2$ 增长。若每步以独立概率 $p$ 随机翻转，最终为 $1$ 等价于翻转次数为奇数，概率为 $\bigl[1-(1-2p)^m\bigr]/2$，当 $mp\ll1$ 时约为 $mp$。两种单门误差确实可以有相同的平均门保真度。对理想恒等和纯输入 $|\psi\rangle$，令 $x=\langle\psi|X|\psi\rangle$。相干旋转的输出保真度为 $1-\sin^2(\delta/2)(1-x^2)$，随机翻转的为 $1-p(1-x^2)$。在 Bloch 球上均匀平均，$\mathbb E x^2=1/3$，故取 $p=\sin^2(\delta/2)$ 时，两者的平均不保真度都等于 $2p/3$。

要给任意输入和后续测量加预算，可改用允许参考系的最坏情形距离 $d_\diamond$。这个例子里相干旋转距恒等信道为 $|\sin(\delta/2)|=\sqrt p$，而随机翻转为 $p$。前者可在联合纯态上优化，其两支输出的内积模长平方就是上面的保真度，取 $x=0$ 时距离最大。后者用信道差关于 $p$ 的线性性，并选一个与 $X$ 翻转后的态正交的输入即可取到。即使平均不保真度一致，最坏情形的单步距离也可以差一个平方根。[信道距离及其操作解释](../appendices/quantum-information-tools.md)

在能分解为逐步信道的模型里，若第 $j$ 步与理想操作的距离不超过 $\eta_j$，逐一替换各步再用三角不等式，得到任意末端事件概率偏差至多 $\min(1,\sum_j\eta_j)$。测量与前馈也应把结果写入寄存器，作为同一线路的信道计入。这里的 $\eta_j$ 是包括参考系的距离。校准得到的平均门不保真度、某种指定状态的测错率和码的随机故障概率各有不同的定义。若环境在步骤间保有相关记录，需要验证逐步信道假设，或将带记忆的系统一并纳入分析。[信道的组合误差界](../appendices/quantum-information-tools.md)

<div data-mb-exercise="relaxation-versus-dephasing">

**练习。** 在这一章的指数模型中，制备 $|+\rangle$，取 $T_1=100\,\mu\mathrm s$、$T_\phi=200\,\mu\mathrm s$，空闲 $100\,\mu\mathrm s$。在无额外相位漂移下，分别计算测 $Z$ 得到 $1$ 和测 $X$ 得到 $+$ 的概率。

</div>

<div data-mb-solution="relaxation-versus-dephasing-answer" data-mb-for="relaxation-versus-dephasing">

**解。** 激发概率从 $1/2$ 变为 $e^{-1}/2$，纯退相干不改变它。非对角元从 $1/2$ 乘上 $e^{-1/2}$ 再乘上 $e^{-1/2}$，所以 $\operatorname{Tr}(X\rho)=e^{-1}$，得到 $+$ 的概率为 $(1+e^{-1})/2$。两个读数检查的是不同的矩阵元素。

</div>

接着在包含参考系和环境的模型里看噪声，问哪些信息还能完整恢复。[信道、环境与量子容量](17-channel-capacity.md)

# 量子比特、相位与干涉

设想桌上有一个量子比特。我们把它初始化为 $0$，对它做一次叫作 Hadamard 的操作，简称 $H$。现在读数，$0$ 和 $1$ 各有一半概率。把实验改为先做两次 $H$，中间保持量子比特不受扰动，最后读数，理想结果是每次都得到 $0$。如果在两次 $H$ 中间读了一次，即使丢掉那次记录，最终结果又变成一半 $0$、一半 $1$。同一台装置足以做出这三种实验。理解它们为什么给出不同分布，就掌握了量子计算最常用的机制。

## 读数和状态

经典比特可以取 $0$ 或 $1$。准备一枚公平硬币，正面记 $0$，反面记 $1$，就能生成同样各半的随机比特。这个实验当然可以用概率描述。量子比特还有一层结构。它的两个标准状态记作 $\lvert 0\rangle$ 和 $\lvert 1\rangle$，读数仪器把它们分别识别为 $0$ 和 $1$。当系统被相干地准备为一个纯量子态时，可以给它写出两个**概率幅**。概率幅是用复数表示的量，拥有大小和相位。标准读数的概率等于对应概率幅大小的平方。这个规则称为玻恩规则。[IBM Quantum Learning，单系统的量子信息](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information)

| 准备方式 | $0$ 的概率幅 | $1$ 的概率幅 | 直接读到 $0$ 和 $1$ 的概率 |
| --- | ---: | ---: | --- |
| 标准态 $\lvert 0\rangle$ | $1$ | $0$ | $100\%$，$0\%$ |
| 标准态 $\lvert 1\rangle$ | $0$ | $1$ | $0\%$，$100\%$ |
| 加号态 $\lvert +\rangle$ | $1/\sqrt2$ | $1/\sqrt2$ | $50\%$，$50\%$ |
| 减号态 $\lvert -\rangle$ | $1/\sqrt2$ | $-1/\sqrt2$ | $50\%$，$50\%$ |

考虑表中最后两行。负号对应半圈相位差，平方后都变成正的 $1/2$，因此直接读数无法区分这两种准备。若先做一次 $H$，再用同一个仪器读数，两行就会给出截然不同的结果。加号态每次读到 $0$，减号态每次读到 $1$。相位通过操作改变了可观察的概率。我们把“先做 $H$，再作标准读数”称为在**加号与减号这组基底**上测量。换基底可以理解为换一种提问方式。提问仍然只返回两个可能的答案之一。[IBM Quantum Learning，量子电路的表述](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/introduction)

## 两次 $H$ 之间发生了什么

$H$ 对 $\lvert 0\rangle$ 的作用是把概率幅均分到两个标准态，贡献都取正号。它对 $\lvert 1\rangle$ 也均分，通向 $\lvert 0\rangle$ 的贡献取正号，通向 $\lvert 1\rangle$ 的贡献取负号。一个量子门对各项的贡献可以逐项算，再把通向同一输出的**概率幅先加起来**。最后一步读数才取平方。

第一次 $H$ 把初始的 $\lvert 0\rangle$ 变成加号态。第二次 $H$ 把两个中间项各分成两份。每份的大小是 $(1/\sqrt2)^2=1/2$。接下来只需要做两次加法。

| 第二次 $H$ 的目标 | 中间 $\lvert 0\rangle$ 项的贡献 | 中间 $\lvert 1\rangle$ 项的贡献 | 总概率幅 | 最终概率 |
| --- | ---: | ---: | ---: | ---: |
| $\lvert 0\rangle$ | $+1/2$ | $+1/2$ | $1$ | $100\%$ |
| $\lvert 1\rangle$ | $+1/2$ | $-1/2$ | $0$ | $0\%$ |

同号的贡献相长，反号的贡献相消。这就是**干涉**。令 $h_{yx}$ 表示 $H$ 从 $x$ 到 $y$ 的振幅。不做中途读数时先加幅度。中途读数时，结果 $x$ 有概率 $|h_{x0}|^2$，之后得到 $y$ 的条件概率为 $|h_{yx}|^2$，所以先取平方再加。

$$
\begin{aligned}
p_{\rm coh}(y)&=|h_{y0}h_{00}+h_{y1}h_{10}|^2,\\
p_{\rm meas}(y)&=|h_{y0}h_{00}|^2+|h_{y1}h_{10}|^2.
\end{aligned}
$$

两条表达式相差一个交叉项。以 $y=1$ 为例，第一行是 $|1/2-1/2|^2=0$，第二行是 $|1/2|^2+|-1/2|^2=1/2$。删掉中途读数的日志，第二行的统计依然成立。[IBM Quantum Learning，测量与量子操作](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information)

保持实验相干，并在两次 $H$ 中间施加相位门 $Z$。它把中间的 $\lvert1\rangle$ 项乘以 $-1$，两种读数现在分别合并成 $|1/2-1/2|^2=0$ 与 $|1/2+1/2|^2=1$。三个对照如下。

| 从 $\lvert 0\rangle$ 开始的步骤 | 最后读到 $0$ | 最后读到 $1$ |
| --- | ---: | ---: |
| $H$，然后再做 $H$ | $100\%$ | $0\%$ |
| $H$，中间作标准读数，再做 $H$ | $50\%$ | $50\%$ |
| $H$，中间做相位门 $Z$，再做 $H$ | $0\%$ | $100\%$ |

掷硬币后准备 $\lvert0\rangle$ 或 $\lvert1\rangle$，给出的是等概率混合。直接读出时，它与 $\lvert+\rangle$ 频率相同。补做一次 $H$ 后，其频率仍由全概率公式给出，$P(0)=\tfrac12\cdot\tfrac12+\tfrac12\cdot\tfrac12=\tfrac12$。相同的初始直方图可以对应不同的后续实验。

## 相位可以转任意角度

可以把复数概率幅在纸上画成小箭头。箭头的长度决定单独取平方时给出多大概率，箭头的方向决定它与另一项相加时的结果。两支等长箭头方向一致时加到最长，反向时抵消，夹角介于两者之间时保留一部分。把所有箭头一起旋转，相互夹角不变。这个共同变化叫作**全局相位**，对整个量子态统一施加时不会改变任何后续读数。对其中一项单独旋转则改变了**相对相位**，后续操作可以把这个变化反映到频率上。[IBM Quantum Learning，全局相位](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/limitations-on-quantum-information)

在第一次 $H$ 后，把 $\lvert1\rangle$ 的概率幅乘以 $e^{i\phi}$。第二次 $H$ 用前表的正负系数把它与 $\lvert0\rangle$ 的贡献合并。

$$
\frac{\lvert0\rangle+e^{i\phi}\lvert1\rangle}{\sqrt2}
\ \xrightarrow{\ H\ }\ 
\frac{1+e^{i\phi}}2\lvert0\rangle
+\frac{1-e^{i\phi}}2\lvert1\rangle .
$$

平方时交叉项留下 $\cos\phi$，所以

$$
\begin{aligned}
P(0)&=\frac{(1+e^{i\phi})(1+e^{-i\phi})}{4}
     =\frac{1+\cos\phi}{2}=\cos^2(\phi/2),\\
P(1)&=\frac{1-\cos\phi}{2}=\sin^2(\phi/2).
\end{aligned}
$$

从 $\phi=0$ 调到 $\pi$，$P(0)$ 从 $1$ 连续降到 $0$，在 $\pi/2$ 经过 $1/2$。这条曲线是**干涉条纹**。单光子的两条路径也能充当 $\lvert0\rangle,\lvert1\rangle$，在一路加相位，再用分束器重新合并两路。[IBM Quantum Learning，量子态与幺正操作](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information) · [Knill、Laflamme 与 Milburn，线性光学量子计算](https://doi.org/10.1038/35051009)

旋转 $\phi$，同时看左边的复平面与右边的输出概率。先试 $0^\circ$ 和 $180^\circ$，再试 $90^\circ$ 和 $270^\circ$。

<div data-mb-component="interference-phase">

![相对相位为 90 度时，复平面的相对相位指向虚轴正向，经第二次 H 后读到 0 和 1 的概率各为一半。](../figures/interference-phase.svg)

</div>

## 从一次读数到一组数据

重复 $n$ 次独立的准备和读数，记读到 $0$ 的次数为 $K$。若 $p=P(0)$，则 $K$ 的均值为 $np$、方差为 $np(1-p)$，所以用 $K/n$ 估计的概率标准差是 $\sqrt{p(1-p)/n}$。每轮要从准备开始。对已读出的同一份状态重复标准测量，只能重现第一次结果。

原设置下 $2p-1=\cos\phi$，所以 $\phi$ 与 $-\phi$ 有相同的统计。在最后一次 $H$ 前给 $\lvert1\rangle$ 再转 $-\pi/2$，第二组实验有 $2p'-1=\cos(\phi-\pi/2)=\sin\phi$。合用两组独立制备得到的频率，可估计 $(\cos\phi,\sin\phi)$，将相位定位到模 $2\pi$。

<div data-mb-exercise="phase-rotation">

**练习 1.** 第一个 $H$ 之后，把 $\lvert 1\rangle$ 项的相位转过 $60^\circ$。最后一个 $H$ 之后，如果运行 $400$ 次，理想结果中有约多少次会读到 $1$？

</div>

<div data-mb-solution="phase-rotation-answer" data-mb-for="phase-rotation">

因为 $\cos^2(30^\circ)=3/4$，所以每轮读到 $1$ 的概率是 $1/4$。运行 $400$ 次，读到 $1$ 的期望次数是 $100$，单次实验批次的实际计数会波动。改成在最后一个 $H$ **之前**读数，同样的相位设置会给出各半。数值预测依赖操作和读数的先后顺序。

</div>

两次 $H$ 的实验把相位差变成了读数差。下一章要描述一般的测量、混合准备和两个比特组成的系统。[量子态、测量与复合系统](04-state-measurement.md)

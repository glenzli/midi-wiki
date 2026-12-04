# 分解、离散对数与隐藏子群

## 周期与曲线上的重复关系

每次把一个余数乘上 $a$，或在曲线上迈一步，重复计算都可能回到原点。在模 $N$ 的乘法里，回到 $1$ 所需的最少步数是 $a$ 的阶。对曲线点 $Q=dG$，每走一步 $Q$ 就等于走 $d$ 步 $G$。两类问题都藏在「什么时候两条路径落到同一点」这条关系里。傅里叶变换把路径的等价关系变成测量读数必须满足的频率约束。[RSA 中的模运算](../modern-cryptography/04-rsa.md) · [有限域上的曲线群](../modern-cryptography/05-elliptic-curves.md) · [量子干涉](../quantum-computing/01-plain-qubits.md)

| 寻找的结构 | RSA | ECC |
| --- | --- | --- |
| 公开运算 | $x\mapsto a^x\bmod N$ | $(a,b)\mapsto aG+bQ$ |
| 重复的形式 | 指数相差某个未知阶的整数倍 | 两组步数之差落在一条循环方向上 |
| 量子测量给出的信息 | 接近 $s/r$ 的频率读数 | 曲线秘密标量满足的一条模线性关系 |
| 经典后处理 | 确定候选阶，尝试导出因子 | 用模逆从关系中恢复标量 |

## 有限阿贝尔群上的傅里叶抽样

### 特征标为什么能用作测量基

记 $\widehat A$ 为 $A$ 到复单位圆的全部群同态。这些同态称为**特征标**，按逐点相乘组成群。写 $\mathbb Z_m=\mathbb Z/m\mathbb Z$。若 $A=\mathbb Z_m$，一个特征标由生成元 $1$ 的像决定。这个像的 $m$ 次方为 $1$，所以所有特征标恰为 $\chi_k(x)=\exp(2\pi i kx/m)$，其中 $k\in\mathbb Z_m$。有限阿贝尔群的结构定理把一般的 $A$ 分成若干循环群的直积。将直积元素写为各因子上的分量之和，说明每个特征标都是它在这些因子上的限制的乘积。各因子独立选择，因此共有 $|A|$ 个特征标。

对非平凡特征标 $\chi$，选 $\chi(u)\ne1$ 的 $u$。平移求和指标把 $\sum_x\chi(x)$ 乘以 $\chi(u)$，和式的值却保留，所以这个和为零。对 $\chi\overline\psi$ 用同一论证可得

$$
\frac{1}{|A|}\sum_{x\in A}\chi(x)\overline{\psi(x)}=\delta_{\chi,\psi}.
$$

因此以下方阵的行构成正交归一组，它定义了一个酉变换。这里沿用正相位约定，

$$
F_A|x\rangle=\frac1{\sqrt{|A|}}\sum_{\chi\in\widehat A}\chi(x)|\chi\rangle.
$$

这是有限群上的傅里叶变换。电路只要能实现这个变换，测量计算基就给出一个特征标标签。矩阵是酉的这一事实保证概率归一化，实现所需的门数仍取决于群及编码。 [Ettinger、Høyer 与 Knill，有限群上的隐藏子群问题](https://arxiv.org/abs/quant-ph/0401083)

### 陪集态怎样选出允许的频率

令 $A$ 是有限阿贝尔群，$H\le A$。设函数 $f$ 在每个 $H$ 的陪集恒定，在不同陪集取不同值。这里的陪集 $x+H$ 是把子群 $H$ 整体平移后的集合。若 $f$ 本身是到某个群 $B$ 的同态，记 $B$ 的单位元为 $e_B$，就有

$$
f(x)=f(y)\quad\Longleftrightarrow\quad f(x-y)=e_B
\quad\Longleftrightarrow\quad x-y\in\ker f.
$$

所以像中的每个值，其原像恰好是核的一个陪集。在下面的指数和曲线例子中，秘密结构就是这个核。 [子群、陪集与同态](../modern-cryptography/02-plain-rsa-ecc.md)

量子电路可逆地计算 $f$，把均匀叠加变成

$$
\frac1{\sqrt{|A|}}\sum_{x\in A}|x\rangle|f(x)\rangle .
$$

把第二个寄存器测得的值记作 $f(x_0)$。第一个寄存器的条件态为

$$
|x_0+H\rangle=\frac1{\sqrt{|H|}}\sum_{h\in H}|x_0+h\rangle .
$$

应用 $F_A$ 后，测到 $\chi$ 的振幅是

$$
\frac{\chi(x_0)}{\sqrt{|A||H|}}\sum_{h\in H}\chi(h).
$$

若 $\chi$ 在 $H$ 上恒等于 $1$，求和给出 $|H|$。其余情形下，$\chi$ 在 $H$ 上的限制是非平凡特征标，由上面的平移论证可知和为零。于是抽样均匀落在**消去子群**

$$
H^\perp=\{\chi\in\widehat A:\chi(h)=1\text{ 对所有 }h\in H\}.
$$

每个容许的标签概率都是 $|H|/|A|$，归一化给出 $|H^\perp|=|A|/|H|$。也能从商群看出这个数。$\chi$ 在 $H$ 上恒为 $1$ 时，$\chi(x+h)=\chi(x)$，所以 $x+H\mapsto\chi(x)$ 良定义。反过来，任意 $A/H$ 上的特征标与商映射复合，就得到 $H^\perp$ 的元素。因此 $H^\perp\cong\widehat{A/H}$，其大小等于商群的阶。$x_0$ 只出现在整体相位里，所以各陪集产生同一个概率分布。是否真的读出第二个寄存器，或者径直对它取部分迹，都会给出同样的傅里叶标签分布。一次测量抽到的标签必定属于由隐藏关系决定的集合。 [Shor 原论文](https://doi.org/10.1137/S0097539795293172) · [复合态和部分迹](../quantum-computing/04-state-measurement.md)

### RSA 一侧 · 在指数轴上找阶

取 $a\in(\mathbb Z/N\mathbb Z)^\times$。记 $r=\operatorname{ord}_N(a)$，则

$$
a^x\equiv a^y\pmod N
\quad\Longleftrightarrow\quad
x-y\in r\mathbb Z .
$$

实际电路准备长度 $M=2^m$ 的指数窗口。给定第二寄存器读到 $a^{x_0}$，取 $0\le x_0<r$ 为窗口内最小的相容指数。第一寄存器等幅叠加 $x_0+jr$，项数 $L=1+\lfloor(M-1-x_0)/r\rfloor$。傅里叶抽样读到 $k$ 的概率为

$$
\begin{aligned}
\Pr(k\mid x_0)&=\frac{1}{ML}\left|\sum_{j=0}^{L-1}e^{2\pi i krj/M}\right|^2\\
&=\begin{cases}
L/M,&kr\equiv0\pmod M,\\[3pt]
\displaystyle\frac{\sin^2(\pi Lkr/M)}{ML\sin^2(\pi kr/M)},&\text{其他情形}.
\end{cases}
\end{aligned}
$$

第二个等号来自有限几何级数。若 $r\mid M$，则 $L=M/r$，所以只在 $k/M=s/r$ 时有非零概率，每个峰的概率都是 $1/r$。否则截断的和式在 $kr/M$ 接近整数时形成峰。格点精度足够时，连分数给出约分后的 $s/r$。分母可能只给出 $r$ 的因子，还须校验与重复。相位估计版本的采样精度、常数成功率和一个手算例子见[找阶、相位估计和连分数](../quantum-computing/06-quantum-algorithms.md)。

若得到的 $r$ 是偶数，令 $w=a^{r/2}\bmod N$，便有

$$
(w-1)(w+1)\equiv0\pmod N.
$$

当 $N=pq$ 是两个不同奇素数之积且 $w\not\equiv\pm1\pmod N$，$w$ 在两个素因子模数下必须取相反符号。因此 $\gcd(w-1,N)$ 和 $\gcd(w+1,N)$ 分别给出 $p,q$ 中的一个。[RSA 与中国剩余定理](../modern-cryptography/04-rsa.md)

均匀抽取一个单位 $a$，并假设已得到它的准确阶。写 $r_\ell=\operatorname{ord}_{\ell}(a)$、$j_\ell=v_2(r_\ell)$，其中 $\ell\in\{p,q\}$，$v_2$ 表示整数中因子 $2$ 的次数。中国剩余定理给出 $r=\operatorname{lcm}(r_p,r_q)$。当 $j_p,j_q$ 同为零时，$r$ 为奇数。当二者中至少一个大于零时，$r/2$ 包含两边阶的全部奇因子，把全局阶里因子 $2$ 的次数减去一。因此在取到最大 $j_\ell$ 的一侧，$a^{r/2}\equiv-1\pmod\ell$。在较小的一侧，$r_\ell\mid r/2$，故结果为 $+1$。分解失败恰好对应 $j_p=j_q$。

令 $\alpha_\ell=v_2(\ell-1)$。模 $\ell$ 的乘法群是循环群，其二次幂阶分量有 $2^{\alpha_\ell}$ 个元素。阶等于 $1$ 的元素恰有一个，阶等于 $2^j$ 的元素有 $2^{j-1}$ 个。因此

$$
\Pr(j_\ell=0)=2^{-\alpha_\ell},\qquad
\Pr(j_\ell=j)=2^{j-1-\alpha_\ell}\quad (1\le j\le\alpha_\ell).
$$

中国剩余定理还保证两个分量独立。取 $m_0=\min(\alpha_p,\alpha_q)$，可将失败概率写成

$$
\Pr(j_p=j_q)=2^{-\alpha_p-\alpha_q}
\left(1+\sum_{j=1}^{m_0}4^{j-1}\right)
=\frac{4^{m_0}+2}{3\cdot 2^{\alpha_p+\alpha_q}}
\le \frac12.
$$

最后一步用到 $2^{\alpha_p+\alpha_q}\ge 4^{m_0}\ge4$。例如 $N=35$ 时，两侧的 $\alpha_\ell$ 是 $2,1$，有准确阶时，均匀单位中有 $3/4$ 能拆出因子。这个概率只计随机底数的适用性，仍须另计量子采样得到准确阶的概率与时间。[Shor 原论文第 5 节](https://arxiv.org/abs/quant-ph/9508027)

### ECC 一侧 · 从二维频率读线性关系

设 $\langle G\rangle$ 的已知阶为素数 $n$，$Q=dG$。记 $\mathbb Z_n=\mathbb Z/n\mathbb Z$，用两个标量作定义域，

$$
f:\mathbb Z_n^2\to \langle G\rangle,\qquad
f(a,b)=aG+bQ=(a+db)G .
$$

于是 $f$ 的核为 $H=\{(-dt,t):t\in\mathbb Z_n\}$。定义

$$
\chi_{u,v}(a,b)=\exp\big(2\pi i(ua+vb)/n\big).
$$

它沿 $H$ 的相位为 $\exp(2\pi it(v-du)/n)$，因而测得的 $(u,v)$ 必须满足 $v\equiv du\pmod n$。$u$ 在 $\mathbb Z_n$ 中均匀分布，当 $u\ne0$ 时，

$$
d\equiv vu^{-1}\pmod n .
$$

例如用一个 19 阶的玩具群。测到 $(u,v)=(3,2)$ 时，$3^{-1}\equiv13\pmod{19}$，所以 $d\equiv 2\cdot13\equiv7\pmod{19}$。随后在群中核对 $7G=Q$。读数 $(0,0)$ 合法但不给比例，出现概率为 $1/19$。式子里的第二个坐标 $v$ 是频率标签，与只取曲线上点的某个坐标无关。

上述推导用了理想的 $\mathbb Z_n$ 傅里叶变换。量子比特电路需要把模 $n$ 的寄存器编码、准备范围内的叠加，并以足够精度实现变换和可逆曲线运算。代数描述给出了可抽样的关系，电路设计负责这些关系的取得成本。 [椭圆曲线量子电路的资源估计](https://research.google/pubs/securing-elliptic-curve-cryptocurrencies-against-quantum-vulnerabilities-resource-estimates-and-mitigations-2/)

## 从数学答案到协议后果

分解 RSA 模数会获得重建私钥指数所需的因子。若同一个公钥负责签名，风险落在真实性。若某个旧协议用同一公钥直接保护会话秘密，历史密文也可能受影响。对椭圆曲线，找回一个公开点对应的标量可以支持伪造相关曲线签名，或由相应 ECDH 握手记录导出共享点，随后还要按协议派生流量密钥。因而证书用了哪个签名、密钥协商用了什么、正文又用什么 AEAD，必须逐项识别。 [TLS 握手与记录层](../modern-cryptography/06-protocols.md)

对称密钥搜索适用的是不同的模型。Grover 将大小为 $2^k$ 的无结构搜索在理想查询模型中的代价降为 $O(2^{k/2})$ 次查询。每一次查询仍需用可逆电路实现条件判定，物理时间、并行效率和内存要另算。Shor 的多项式算法对应有特定代数结构的难题。格密码、哈希签名所依赖的问题需要另找结构和算法，证据随具体变种和参数而变。 [Grover 与查询复杂度](../quantum-computing/06-quantum-algorithms.md) · [后量子密码](../modern-cryptography/08-post-quantum.md)

下一步要问的是「多项式」对应多少逻辑操作、怎样把错误率压到所需水平、这台机器得连续做多久。 [量子资源估算](02-resource-estimates.md)

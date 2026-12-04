# 后量子密码与混合握手

Shor 算法为整数分解和离散对数提供了量子多项式时间算法。具备足够容错资源的量子计算机，可借此从 RSA 公钥的模数求出因子，也可从常用椭圆曲线公钥求出秘密标量。把这些公钥做大，仍会增加资源预算，却不会恢复经典模型下的复杂度标度。后量子密码（PQC）换用目前已知量子算法也难以实用求解的问题，在传统计算机上运行。算法复杂度、量子电路资源估算与真实机器运行是三类证据。 [Shor 原始论文](https://arxiv.org/abs/quant-ph/9508027) · [Shor 算法怎样触及两类公钥](../connections/01-shor-and-public-keys.md)

## 量子加速怎样影响不同的原语

Shor 的加速用到了群的周期结构。[对称加密与哈希](07-security.md)需要分别评估，尤其要区分具体代数攻击与通用搜索。Grover 在大小 $N$ 的无结构空间对唯一标记项使用约 $O(\sqrt N)$ 次量子查询。把 $k$ 位密钥搜索写成这种模型，查询量级从 $2^k$ 变成 $2^{k/2}$。一次查询本身必须是一段可相干运行的可逆电路，还要计算总门数、顺序深度、纠错与并行代价。查询指数会指导强度讨论，单凭它无法给出机器的破译时间。 [Grover 原始论文](https://arxiv.org/abs/quant-ph/9605043) · [RFC 9958 §3](https://www.rfc-editor.org/rfc/rfc9958.html#section-3)

后量子密码也有别于量子密钥分发（QKD）。QKD 在特定物理模型、设备和已认证经典信道条件下建立密钥，安全依据涉及量子态和测量。PQC 通过数学困难问题和经典网络协议提供密钥建立或签名，部署在已有的计算与通信硬件上。两者要解决的基础设施问题不同。 [BB84 的原理、证明和实际密钥率](../connections/06-quantum-key-distribution.md)

## LWE 把线性方程变成带误差的观测

设秘密 $\mathbf s\in\mathbb Z_q^d$，公开样本包括均匀选取的 $\mathbf a_i$ 以及

$$
b_i=\langle\mathbf a_i,\mathbf s\rangle+e_i\pmod q,
$$

其中 $e_i$ 是从集中在零附近的分布独立抽出的未知小量。假如 $e_i=0$，且 $q$ 为素数，收集足够多组独立方程即可经高斯消元求出 $\mathbf s$。引入小误差后，消元组合也会组合误差，并在模 $q$ 下绕回。要求找一个秘密，使许多余数 $\{b_i-\langle\mathbf a_i,\mathbf s\rangle\}$ 同时接近零，就成了不同的计算任务。

Search-LWE 的目标是找秘密。Decision-LWE 的目标是区分带误差的样本和均匀随机样本。模数、维度、噪声分布和能拿到的样本数都会改变问题的难度。Regev 的工作在指定参数和分布下建立了 LWE 与某些最坏情形格问题的归约。这是困难性证据，也说明分析需要把归约的范围和具体部署参数注明。 [Regev，On Lattices, Learning with Errors, Random Linear Codes, and Cryptography](https://doi.org/10.1145/1060590.1060603)

对 ML-KEM，参与矩阵运算的条目变成多项式剩余类。取

$$
R_q=\mathbb Z_q[X]/(X^{256}+1),\qquad q=3329.
$$

加法逐系数取模。乘法先进行多项式乘法，再按 $X^{256}=-1$ 约化。公开矩阵 $\mathbf A\in R_q^{k\times k}$ 可由种子展开，短系数的秘密向量 $\mathbf s$ 和误差向量 $\mathbf e$ 给出 $\mathbf t=\mathbf A\mathbf s+\mathbf e$。这样保留了「看见带噪线性关系」的形状，并引入环和模的结构。这里的模块秩 $k$ 由参数集决定。模结构压缩了表示并加速运算，也意味着安全分析要考察能利用这层结构的算法。ML-KEM 的实现可通过数论变换（NTT）表示这些多项式，从而加速运算。 [FIPS 203 §2.4、§4.3、§5](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf)

## 为什么接收人能去掉大项

先在系数表示下写出 K-PKE 的密文等式，随后计入压缩。发送人取新的短向量 $\mathbf r,\mathbf e_1$ 和短多项式 $e_2$。将一个消息位编码成相隔约半个模数的两个候选值，以 $\mu$ 表示编码后的消息。实际多项式方案可按系数承载一串位。密文的代数形状为

$$
\mathbf u=\mathbf A^{\mathsf T}\mathbf r+\mathbf e_1,\qquad
v=\mathbf t^{\mathsf T}\mathbf r+e_2+\mu .
$$

持有 $\mathbf s$ 的接收人计算

$$
\begin{aligned}
v-\mathbf s^{\mathsf T}\mathbf u
&=(\mathbf A\mathbf s+\mathbf e)^{\mathsf T}\mathbf r+e_2+\mu
 -\mathbf s^{\mathsf T}(\mathbf A^{\mathsf T}\mathbf r+\mathbf e_1)\\
&=\mu+\mathbf e^{\mathsf T}\mathbf r+e_2-\mathbf s^{\mathsf T}\mathbf e_1.
\end{aligned}
$$

大项精确抵消。传输时，每个系数 $x\in\mathbb Z_q$ 以 $d$ 位表示，先压缩再解压，得到

$$
\operatorname{Compress}_d(x)
  =\left\lfloor \frac{2^d x}{q}\right\rceil\bmod 2^d,\qquad
\operatorname{Decompress}_d(y)
  =\left\lfloor \frac{q y}{2^d}\right\rceil .
$$

这里的 $\lfloor x\rceil$ 取最近整数，恰在两个整数中间时取较大的那个。在模 $q$ 圆周上，压缩选的是相距 $q/2^d$ 的最近网格点。解压时再取最近整数。因此重建值相对 $x$ 的居中误差 $\xi$ 满足 $|\xi|\le q/2^{d+1}+1/2$。把重建的两部分写作 $\widehat{\mathbf u}=\mathbf u+\boldsymbol\xi_u$、$\widehat v=v+\xi_v$，代回消项式可得

$$
\begin{aligned}
\widehat v-\mathbf s^{\mathsf T}\widehat{\mathbf u}&=\mu+\Delta ,\\
\Delta&=\mathbf e^{\mathsf T}\mathbf r+e_2-\mathbf s^{\mathsf T}\mathbf e_1\\
&\phantom{={}}+\xi_v-\mathbf s^{\mathsf T}\boldsymbol\xi_u .
\end{aligned}
$$

单个位 $b\in\{0,1\}$ 的编码是 $\mu=\operatorname{Decompress}_1(b)$。将它加上偏差 $\Delta$ 后，$\operatorname{Compress}_1$ 比较其系数更靠近圆周上的 $0$ 还是 $q/2$。编码取整误差最多 $1/2$，因此 $|\Delta_i|<q/4-1/2$ 对每个居中系数成立时，一定解出原位。以 ML-KEM-768 为例，$q=3329$ 时 $|\Delta_i|\le831$ 已足够，$d_u=10,d_v=4$ 给出 $|\xi_{u,i}|\le2$、$|\xi_{v,i}|\le104$。解密关注的是包含多项式乘法后的总残差 $\Delta$。给每项取绝对值再相加会丢掉系数抵消，故实际失败率还要按参数和联合分布估计。[FIPS 203 §4.2.1、§5、§8](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf)

一维玩具中取 $q=17,a=6,s=3,e=1$，公开 $t=as+e=2\bmod17$。暂不计压缩，发送方选择 $r=2,e_1=1,e_2=-1$，用 $\mu=\operatorname{Decompress}_1(1)=9$ 表示位 1。计算得到 $u=13,v=12$。接收方算 $12-3\cdot13\equiv7\pmod{17}$，$\operatorname{Compress}_1(7)=\lfloor14/17\rceil=1$。残留误差 $1\cdot2-1-3\cdot1=-2$，正好解释从 9 到 7 的偏差。这个标量模型只演示正确性。

## ML-KEM 如何封装一个抗选择密文的秘密

上节的 K-PKE 是内部公钥加密组件。标准再加入重加密检查，把它用于选择密文环境。记封装公钥为 $\mathsf{ek}$，内部加解密为 $E,D$。发送端抽取均匀的 32 字节消息 $m$，计算 $(K,r)=G(m\parallel H(\mathsf{ek}))$，并送出 $c=E(\mathsf{ek},m;r)$。接收端对通过接口输入检查的 $c$ 做如下计算。

$$
\begin{aligned}
m'&=D(\mathsf{dk}_{\rm PKE},c),\\
(K',r')&=G(m'\parallel H(\mathsf{ek})),\\
c'&=E(\mathsf{ek},m';r'),\\
\widehat K&=\begin{cases}
K',&c'=c,\\
J(z\parallel c),&c'\ne c .
\end{cases}
\end{aligned}
$$

其中 $z$ 是解封装密钥中的私有后备值。对正确解密的合法封装，$m'=m$ 使 $K'=K$ 且 $r'=r$，于是新算的密文与原密文一致。内部重加密不一致时，接口仍返回一个按后备路径导出的秘密，这就是隐式拒绝。实现须保护比较结果与其他中间值，避免通过时间等侧信道公开检查分支。[FIPS 203 §6、§7](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf) · [NIST SP 800-227](https://csrc.nist.gov/pubs/sp/800/227/final)

| FIPS 203 参数集 | NIST 类别 | 封装公钥 | 封装密文 | 共享秘密 |
| --- | --- | --- | --- | --- |
| ML-KEM-512 | 1 | 800 字节 | 768 字节 | 32 字节 |
| ML-KEM-768 | 3 | 1184 字节 | 1088 字节 | 32 字节 |
| ML-KEM-1024 | 5 | 1568 字节 | 1568 字节 | 32 字节 |

参数集名称用于区分配置。表中固定的共享秘密长度也不能代替安全类别。NIST 类别由指定的攻击成本参照和比较模型定义。用于协议时还需要相应参数、编码、应用认证和密钥派生。 [FIPS 203 §8](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf) · [NIST PQC 评估标准](https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization/evaluation-criteria/security-(evaluation-criteria))

## 后量子签名为什么还要另做一套

KEM 产生共享秘密。签名提供可公开验证的消息认证。NIST 在 2024 年发布的两个主要签名标准，用了不同的困难性来源。

**ML-DSA（FIPS 204）** 源自 Dilithium，采用模块格相关问题。可用一条简化等式理解签名构造。忽略舍入时，公开关系写成 $\mathbf t=\mathbf A\mathbf s_1+\mathbf s_2$。签名先用短的掩码向量 $\mathbf y$ 为自己做承诺，再把消息和承诺的相应信息哈希成挑战 $c$。由响应 $\mathbf z=\mathbf y+c\mathbf s_1$ 可以推得验证中的组合

$$
\mathbf A\mathbf z-c\mathbf t=\mathbf A\mathbf y-c\mathbf s_2 .
$$

验证者可据此重建承诺的相关高位信息。实际标准还要处理公钥的舍入、提示信息、响应大小和挑战校验。 [FIPS 204 §3、§6–7](https://csrc.nist.gov/pubs/fips/204/final)

### 拒绝采样怎样截去平移留下的边缘

把签名响应先看成 $Z=Y+u$。在整数玩具模型里，$Y$ 在 $\{-B,\ldots,B\}^D$ 中均匀，位移 $u$ 固定且 $\|u\|_\infty\le S\le B$，其中 $B,S$ 是非负整数。各个 $u$ 会平移响应的支撑。统一只接受 $Z\in T=\{-B+S,\ldots,B-S\}^D$ 时，对每个 $z\in T$ 及每个允许的 $u$，$z-u$ 都是掩码集合里的唯一原像。因此

$$
\Pr[Z=z\mid u,Z\in T]=\frac1{|T|},\qquad
\Pr[Z\in T\mid u]=\frac{|T|}{(2B+1)^D}
  =\left(\frac{2(B-S)+1}{2B+1}\right)^D.
$$

例如 $D=1,B=3,S=1$ 时，保留的整数总是 $-2,-1,0,1,2$，接受概率为 $5/7$。代价是有些候选响应必须丢弃重抽。

在 ML-DSA 中，挑战多项式 $c$ 有 $\tau$ 个 $\pm1$ 系数，若秘密系数的绝对值至多 $\eta$，则卷积 $c\mathbf s_1$ 的每个系数绝对值至多 $\beta=\tau\eta$。约化 $X^{256}=-1$ 决定折回项的符号。这个位移界进入 $\|\mathbf z\|_\infty<\gamma_1-\beta$ 的检查。真实挑战来自承诺的哈希，签名还有低位和提示等检查。把上述条件分布用于安全论证，需要同时说明怎样模拟挑战及其与掩码的依赖。 [FIPS 204 表 1、§6.2、算法 7](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf#page=34) · [量子随机预言机](../connections/04-quantum-adversaries.md)

**SLH-DSA（FIPS 205）** 源自 SPHINCS+，主要依赖哈希安全性。根哈希承诺了树中的许多子结构。签名提供相应的一次性或少次签名材料和认证路径，验证者可逐层重算节点，最后与公钥中的根值核对。实际构造用 FORS 签署消息相关摘要，并用 WOTS+ 与多层树认证所需的公钥。私钥按规范导出子密钥和索引相关数据，签名者无须在每次签署后持久维护一个只能向前推进的叶节点编号。无状态运行带来的部署便利，与签名体积、签名速度等取舍同时存在。 [FIPS 205 §4、§6–10](https://csrc.nist.gov/pubs/fips/205/final)

**HQC** 是 NIST 在 2025 年选定进入制标的另一种 KEM。它用准循环结构和汉明重量下的译码困难性，为密钥建立提供与模块格不同的假设来源。合法接收有办法对一个专门编码的结构纠错。外部观察者要从公开关系恢复隐藏的低重量组合，面对的是另一项译码任务。NIST 2026 年 10 月的最终迁移报告仍将 HQC 描述为待标准化的备选。选择制标、正式发布和协议部署分别需要对应的证据。 [NIST IR 8545](https://csrc.nist.gov/pubs/ir/8545/final) · [NIST IR 8547 §4.2](https://csrc.nist.gov/pubs/ir/8547/final)

要进一步算出 HQC 的密文消项和 SLH-DSA 的签名字节数，可以读[编码型密钥封装与哈希型签名](13-code-and-hash-cryptography.md)。

## 混合握手与迁移时间的逻辑

混合交换给同一次握手加入传统和后量子两类秘密。以 X25519MLKEM768 为例，客户端给出临时 X25519 公值和 ML-KEM-768 封装公钥。服务端给出自己的 X25519 公值和用前述公钥生成的封装密文。两边得到两个共享秘密，再按 RFC 10024 的组定义组合成 TLS 1.3 密钥调度的输入。该组客户端份额为 $1184+32=1216$ 字节，服务端份额为 $1088+32=1120$ 字节，均未计 TLS 字段开销。 [RFC 10024 §§4.1–4.3](https://www.rfc-editor.org/rfc/rfc10024.html#section-4.1)

设计目标是在组合器与协议的模型条件成立时，两种秘密有一个仍安全即可保护合成的会话秘密。这个命题依赖确切的组合、认证、上下文绑定和协商行为。若会话退回纯传统组，或实现混用不配套的参数与错误路径，应按实际协商结果重新分析。混合交换同时改变握手尺寸、实现复杂度和互操作性。迁移证书签名是另一件事。后量子密钥交换保护数据所用秘密，用传统签名认证握手时，未来身份的抗伪造性仍由那份签名承担。 [RFC 9954 §4](https://www.rfc-editor.org/rfc/rfc9954.html#section-4) · [RFC 10024 §5](https://www.rfc-editor.org/rfc/rfc10024.html#section-5)

把仍需保密的时间记为 $x$，迁移还需的时间记为 $y$，距有能力解密历史流量的机器出现还剩 $z$。当 $x+y>z$，在旧方案停用前录下的某些会话，到机器出现时仍有保密价值。这个不等式解释了为什么迁移时间可能早于量子机器的可验证演示。$z$ 本身不确定，数据寿命与迁移范围也因系统而异。 [RFC 9958 §3](https://www.rfc-editor.org/rfc/rfc9958.html#section-3)

2026 年 10 月 27 日定稿的 NIST IR 8547 给出美国 NIST 标准体系的时间表。其中列出的至少 112 位经典强度的一些 RSA 与椭圆曲线密钥建立方案，安排在 2030 年之后弃用、2035 年之后不允许继续用于相应标准的用途。具体用途、参数和高敏感数据的较早迁移安排以报告中的表和政策为准。这个时间表描述了迁移安排。数学问题当前的证据需要另读，尤其是 2026 年新发表的素域离散对数与格问题成果。 [NIST IR 8547 §§4.1–4.2](https://csrc.nist.gov/pubs/ir/8547/final) · [公开进展核查](09-current-evidence.md)

<div data-mb-exercise="mlwe-noise-budget">

**练习。** 仍用上面的模 17 玩具模型，把发送方误差 $e_2$ 从 $-1$ 改成 $-4$，其余保持不变。按 $\operatorname{Compress}_1$ 解码得到哪个位？这一结果揭示了加密正确性的哪一条件？

</div>

<div data-mb-solution="mlwe-noise-budget-answer" data-mb-for="mlwe-noise-budget">

**解答。** 合并误差变成 $1\cdot2-4-3\cdot1=-5$，还原值是 $9-5=4$，而 $\operatorname{Compress}_1(4)=\lfloor8/17\rceil=0$，于是解出位 0。要使接收人正确，合并误差与压缩等带来的偏差须共同落在原码字的判决区域。真实方案按噪声分布和参数估计失败概率。

</div>

# RSA 的模幂、陷门与编码

RSA 的底层运算是一对互逆的模幂。要解释它为何能解密，只需知道有限群的阶与中国剩余定理。要解释它为何能保密或签名，还要规定消息怎样编码、对手能调用哪些接口，以及私钥运算的中间信息是否可见。

## 从整数乘法到模幂

对正整数 $n$，余数集合 $\mathbb Z/n\mathbb Z$ 是环。能乘法求逆的元素组成单位群 $(\mathbb Z/n\mathbb Z)^\times$。$a$ 在其中当且仅当 $\gcd(a,n)=1$。这个条件把「取幂是否可以按周期化简」和「所有密文能否还原」区分开来。

经典的双素数 RSA 选取不同的奇素数 $p,q$，定义

$$
n=pq,\qquad
\varphi(n)=(p-1)(q-1),\qquad
\lambda(n)=\operatorname{lcm}(p-1,q-1).
$$

$\varphi(n)$ 是单位群的阶，$\lambda(n)$ 是单位群的指数，也就是所有单位的阶的最小公倍数。把余数同时送到模 $p$ 和模 $q$ 的两个分量，

$$
\mathbb Z/n\mathbb Z \longrightarrow \mathbb F_p\times\mathbb F_q,\qquad
[x]_n\longmapsto([x]_p,[x]_q).
$$

这个映射保加法和乘法。若两个整数在两分量都相等，它们的差同时被 $p,q$ 整除，故被 $n$ 整除。两边大小相同，所以这是环同构。限制到单位群时，像正好是非零分量的全部组合。两个有限域的乘法群分别是阶为 $p-1$、$q-1$ 的循环群，因此共同指数的最小值是 $\operatorname{lcm}(p-1,q-1)$。均匀选择单位时，两分量也分别均匀且独立，这是第四编计算 Shor 后处理成功率的条件。 [有限域乘法群与元素的阶](02-plain-rsa-ecc.md)

取与 $\lambda(n)$ 互素的公钥指数 $e$，求私钥指数 $d$ 使 $ed\equiv 1\pmod{\lambda(n)}$。公钥包含 $(n,e)$，实际私钥通常保存 $d$ 和加速运算用的素因子相关参数。生产密钥的常见公钥指数是 $65537$。这里把教材 RSA 的两个映射写为

$$
\operatorname{E}(m)=m^e\bmod n,\qquad
\operatorname{D}(c)=c^d\bmod n.
$$

算 $m^e\bmod n$ 时，逐次平方并在每一步取模，整个过程只需按指数的二进制位扫描。知道 $e$ 和 $n$ 的任何人都能做这个方向的计算。扩展欧几里得算法同样能快速求逆，但求 $d$ 的逆元模数是 $\lambda(n)$，公钥只给了 $n$。这种对照是 RSA 陷门的核心。 [RFC 8017 §3–5](https://www.rfc-editor.org/rfc/rfc8017.html#section-3)

## 为什么互逆，包括与模数不互素的整数

写 $ed=1+t\lambda(n)$。先看模 $p$。若 $p\mid m$，$m^{ed}$ 与 $m$ 同为零。对于 $p\nmid m$ 的情形，费马小定理和 $p-1\mid \lambda(n)$ 给出

$$
m^{ed}=m\left(m^{p-1}\right)^{t\lambda(n)/(p-1)}
\equiv m\pmod p.
$$

同理 $m^{ed}\equiv m\pmod q$。因为 $p$ 与 $q$ 互素，两个同余合成 $m^{ed}\equiv m\pmod{pq}$。所以 $\operatorname{D}(\operatorname{E}(m))=m$ 对每个 $0\le m<n$ 都成立。模幂可以交换先后，同一个证明也给出反向的复合等式。只在单位群里套用欧拉定理，会漏掉一部分合法的整数代表元。

这里中国剩余定理（CRT）有两种用途。证明时，用它把模 $p$ 与模 $q$ 的等式合起来。计算时，可以实际先算两个较小的模幂，再重建模 $n$ 的结果。令 $d_P=d\bmod(p-1)$、$d_Q=d\bmod(q-1)$，$m_P=c^{d_P}\bmod p$、$m_Q=c^{d_Q}\bmod q$。对常规奇素数 RSA 密钥，两小指数皆非零，所以同样覆盖零余数。由

$$
m=m_Q+q\left((m_P-m_Q)q^{-1}\bmod p\right)
$$

直接读出 $m\bmod q=m_Q$。再对 $p$ 取模便得 $m_P$。模 $p$、模 $q$ 的运算可以并行，操作数也比 $n$ 小。在真实设备上，采用 CRT 时仍须按规范保护私钥运算，并考虑错误计算或侧信道可能泄露的中间信息。 [RFC 8017 §5.1.2](https://www.rfc-editor.org/rfc/rfc8017.html#section-5.1.2)

### 一条可以手算的完整轨迹

取 $p=11,\ q=17,\ e=3$，得到 $n=187,\ \lambda(n)=80,\ d=27$。故 $ed=81$。选择 $m=22$，它恰好能被 $p$ 整除。

| 步骤 | 值 |
| --- | --- |
| 原始整数 | $22$ |
| 公开模幂 | $22^3\bmod187=176$ |
| 私钥运算模 $11$ | $176^{27}\bmod11=0$ |
| 私钥运算模 $17$ | $176^{27}\bmod17=5$ |
| CRT 重建 | $5+17\bigl((0-5)\cdot2\bmod11\bigr)=22$ |

第 4 行可先把底数降成 $6$，指数降成 $27\bmod16=11$。由 $6^2\equiv2$、$6^8\equiv16$，得 $6^{11}\equiv 16\cdot2\cdot6\equiv5\pmod{17}$。第 5 行用了 $17^{-1}\equiv2\pmod{11}$。在这么小的模数上，知道 $n$ 后直接求因子也很容易。例子只展示正确性。

## 分解问题与 RSA 反演问题

给定 $n$ 的素因子，可以计算 $\lambda(n)$，再在模 $\lambda(n)$ 下求 $e$ 的逆元 $d$。知道完整的欧拉函数值 $\varphi(n)$ 也足够。对这里的双素数模数，展开 $(p-1)(q-1)=n-(p+q)+1$ 可得

$$
S=n+1-\varphi(n),\qquad
X^2-SX+n=(X-p)(X-q),\qquad
p,q=\frac{S\pm\sqrt{S^2-4n}}2.
$$

根式内恰为 $(p-q)^2$，故求整数平方根就能恢复两个素因子。两条推导都使用了公钥 $(n,e)$ 之外的信息，分别为因子和完整的 $\varphi(n)$。

另一种问题直接问，在给定 $(n,e,c)$ 后能否求出 $m$ 使 $m^e\equiv c\pmod n$。这称为 RSA 反演。因子分解可以解决它，数学上尚无一般结果表明能反演 RSA 幂就能高效分解相应的模数。第三类结果甚至可能只利用某种编码、消息分布、接口或密钥生成方式破坏一个部署。因此，看见「破解 RSA」时，要区分求因子、直接反演、伪造签名，以及特定系统泄露。 [Boneh 与 Shoup，《A Graduate Course in Applied Cryptography》](https://crypto.stanford.edu/~dabo/cryptobook/) · [破解的证据如何分级](07-security.md)

## OAEP 把消息封装成可加密的整数

裸模幂的确定性已足以否定一般消息保密。设消息只可能是「同意」或「拒绝」，旁观者有公钥，可以对两个候选分别施加同样的公开运算，然后对照密文。这个例子甚至不需要分解任何数。完善的公钥加密还要能经受主动对手选择密文并观察处理结果的情形。

RSAES-OAEP 先给消息 $M$ 加上一层带随机性的字节编码。记模数字节长为 $k$，哈希输出长度为 $h$，协议所用标签为 $L$，$\operatorname{MGF}(x,\ell)$ 为输出 $\ell$ 字节的掩码生成函数。令 $\Vert$ 表示串接，$\mathtt{00}$ 和 $\mathtt{01}$ 各表示一个字节。取均匀的 $h$ 字节种子 $s$，构造

$$
\begin{aligned}
D &= H(L)\mathbin{\Vert}0^{\,k-|M|-2h-2}
       \mathbin{\Vert}\mathtt{01}\mathbin{\Vert}M,\\
U &= D\oplus\operatorname{MGF}(s,k-h-1),\\
V &= s\oplus\operatorname{MGF}(U,h),\\
\mathrm{EM} &= \mathtt{00}\mathbin{\Vert}V\mathbin{\Vert}U .
\end{aligned}
$$

这里 $0^j$ 表示 $j$ 个零字节，故 $|D|=k-h-1$，整个编码正好长 $k$ 字节。编码首字节为零，视为大端整数后小于 $2^{8(k-1)}\le n$，于是可作为 RSA 公开模幂的输入。解密方先用私钥模幂恢复 $\mathrm{EM}$，再按相反次序恢复数据。

$$
s=V\oplus\operatorname{MGF}(U,h),\qquad
D=U\oplus\operatorname{MGF}(s,k-h-1).
$$

每个掩码在相应的等式里出现两次，按 $x\oplus z\oplus z=x$ 消去。接收方检查首字节、标签摘要、零填充和 $\mathtt{01}$ 分隔，才读出消息。对固定消息，不同种子产生不同编码，因为从一个有效编码可以还原其种子，而 RSA 模幂在代表元上是置换。这一步证明了编码与解码的正确性。安全证明还要分析对手获得密文和查询接口后能区分什么。

零填充长度必须非负，所以 $|M|\le k-2h-2$。2048 位模数配 SHA-256 时，一次最多装 $256-2\cdot32-2=190$ 字节。大批量数据通常由对称认证加密承担，公钥机制负责建立短会话秘密。 [RFC 8017 §7.1、§B.2](https://www.rfc-editor.org/rfc/rfc8017.html#section-7.1) · [混合加密与 TLS](06-protocols.md)

RSA-OAEP 的自适应选择密文安全证明有模型和假设，标准专门解释了随机预言机分析及其归约的定量松紧。数学保证还假定实现按规范对待失败。若外部可以从不同错误、耗时或状态变化判断解码走到哪一步，程序就提供了模型之外的查询接口。 [RFC 8017 §7.1](https://www.rfc-editor.org/rfc/rfc8017.html#section-7.1)

## PSS 把签名验证绑定到消息

RSA 签名也复用模幂，输入编码和安全目标已经换了。RSASSA-PSS 先对消息求摘要，再把摘要和盐等信息送进 EMSA-PSS 编码，生成受长度、位布局与检查规则约束的整数代表元 $\mathrm{EM}$。签名值可抽象写成 $s=\mathrm{EM}^d\bmod n$。验证方利用 $s^e\bmod n$ 得到候选编码，检查编码和给定消息是否匹配。带随机盐时，同一消息可以有不同的有效签名，盐的使用与长度遵循具体算法配置。盐无须保密。 [RFC 8017 §8.1、§9.1](https://www.rfc-editor.org/rfc/rfc8017.html#section-8.1)

| 方案 | 谁使用私钥 | 外界能看到什么 | 主要安全目标 |
| --- | --- | --- | --- |
| RSAES-OAEP | 接收者解密 | 密文 | 隐藏所选的明文 |
| RSASSA-PSS | 签署者签名 | 消息与签名可以一起公开 | 使未获授权的新消息签名难以伪造 |

「用私钥加密」会把编码、安全目标和接口混成同一件事。对签名来说，任何人都能执行公开验证恰好就是设计目的。能验证某把公钥对应的签名，仍需另外判断公钥属于谁。证书链和名称匹配承担的是这条身份关系。 [TLS 的身份校验](06-protocols.md)

<div data-mb-exercise="rsa-nonunit">

**练习。** 在上面的玩具密钥中，$m=22$ 与 $n=187$ 不互素。能否直接援引欧拉定理得到 $22^{80}\equiv1\pmod{187}$？试先只看模 $11$。

</div>

<div data-mb-solution="rsa-nonunit-answer" data-mb-for="rsa-nonunit">

**解答。** $22^{80}\equiv0\pmod{11}$，而 $1\equiv1\pmod{11}$，所以同余式不成立。解密正确性要求的是 $22^{81}\equiv22\pmod{187}$。模 $11$ 的两边同为零。模 $17$ 的两边用费马小定理得到相等，最后用 CRT 合成。

</div>

RSA 借素因子得到求逆所需的指数周期。下一章换一个公开群，讨论把终点倒推回秘密步数的难度。[椭圆曲线、密钥交换与签名](05-elliptic-curves.md)

# 附录 A · 联读习题与解答

这些题把数学答案、测量读数和系统后果接起来。题里的数只用于手算。

<div data-mb-exercise="joint-two-periods">

**习题 1．为什么找到了阶也可能拆不开？**

在模 $21$ 的单位群里，分别用 $a=2$ 和 $a=20$ 作底。求两者的阶，以一半的阶作指数，指出哪一个能用前章的步骤拆出因子。

</div>

<div data-mb-solution="joint-two-periods-answer" data-mb-for="joint-two-periods">

**解答 1．** $2$ 的幂依次是 $2,4,8,16,11,1$，故阶为 $6$。$w=8$，$\gcd(7,21)=7$，$\gcd(9,21)=3$。$20\equiv-1\pmod{21}$ 的阶为 $2$，此时 $w\equiv-1$，两次最大公因数给出 $1$ 与 $21$。模 $3$ 和模 $7$ 都得同一个符号，便无法靠符号把二者分开。 [找阶与中国剩余定理](01-shor-and-public-keys.md)

</div>

<div data-mb-exercise="joint-fourier-labels">

**习题 2．合数阶上的一个频率够不够？**

把 [椭圆曲线的二维抽样例](01-shor-and-public-keys.md) 中的子群阶改为 $15$。假设抽到了 $(u,v)=(6,9)$，求所有可能的 $d$。若再得到 $(u,v)=(5,5)$，还可能有哪些 $d$？

</div>

<div data-mb-solution="joint-fourier-labels-answer" data-mb-for="joint-fourier-labels">

**解答 2．** 第一条关系 $6d\equiv9\pmod{15}$ 除以公因子 $3$，得 $2d\equiv3\pmod5$，即 $d\equiv4\pmod5$，所以 $d$ 的模 $15$ 候选是 $4,9,14$。第二条给 $d\equiv1\pmod3$，只留下 $d=4$。两个频率各自只给部分信息，合起来才确定了解。对素数阶，任何非零 $u$ 都可逆，单个非零样本即可。 [曲线基点与阶](../modern-cryptography/05-elliptic-curves.md)

</div>

<div data-mb-exercise="joint-old-handshake">

**习题 3．同一张 RSA 证书后来泄露了私钥。**

两场被记录的会话都用了这张证书。会话甲用旧版 TLS 的 RSA 密钥传输，会话乙用 TLS 1.3 的临时椭圆曲线协商。假设服务器私钥在五年后泄露，且临时密钥已销毁。仅凭这次泄露，哪场的历史密文会受影响？如果又有能力从乙的公开临时点解离散对数呢？

</div>

<div data-mb-solution="joint-old-handshake-answer" data-mb-for="joint-old-handshake">

**解答 3．** 甲的 RSA 私钥能恢复当时记录的预主秘密，再按原协议派生密钥。乙的 RSA 私钥承担认证，记录里临时 ECDH 的秘密由另一对密钥决定，因此已有会话享有针对长效认证密钥泄露的前向保密。题设新增的能力直接作用于乙的临时协商点，此时即使 RSA 私钥安全，也能重新算出该会话的共享秘密。 [TLS、签名与协商](../modern-cryptography/06-protocols.md)

</div>

<div data-mb-exercise="joint-magic-throughput">

**习题 4．逻辑比特够用之后，运行还要多久？**

某玩具资源表给出 $M=3\times10^7$ 个需要资源态的操作，工厂每秒提供 $R=10^5$ 份，关键路径 $D=4\times10^6$ 层，每层至少要 $20\,\mu\text{s}$。分别算吞吐下界与关键路径下界。工厂吞吐扩充到四倍后会怎样？

</div>

<div data-mb-solution="joint-magic-throughput-answer" data-mb-for="joint-magic-throughput">

**解答 4．** $M/R=300$ 秒，$D\tau=80$ 秒。取较大者，当前两项给出的下界为 300 秒。四倍吞吐后第一项降到 75 秒，第二项仍为 80 秒，下界由关键路径决定。这个切换可以解释为何同等的物理比特投入，在不同调度阶段带来的收益很不一样。 [资源估算模型](02-resource-estimates.md)

</div>

<div data-mb-exercise="joint-asymptotic-evidence">

**习题 5．怎样核对「准多项式攻破现行标准」？**

论文指出一类模块格问题在固定 $k$ 时可以在 $n^{C(k)\log n}$ 的时间内求解。某标准的三个方案分别有 $(n,k)=(256,2),(256,3),(256,4)$。从这条公式能否直接排出现行三个参数的破解成本，又能否用固定 $k$ 的复杂度直接评价标准提高安全等级的方式？

</div>

<div data-mb-solution="joint-asymptotic-evidence-answer" data-mb-for="joint-asymptotic-evidence">

**解答 5．** 需要知道 $C(k)$ 的显式行为、有限规模的前因子和变种的适用条件，随后要计算量子门数、深度、成功率与物理资源。固定 $k$ 的界描述沿 $n$ 增长的序列，标准在不同等级下改变的是 $k$ 及其他参数。沿另一条序列作比较需要说明额外的依赖关系。 [格论文与现行参数的公开证据](../modern-cryptography/09-current-evidence.md)

</div>

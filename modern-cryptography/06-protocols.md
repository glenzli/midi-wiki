# TLS 握手、身份与会话密钥

选了安全的加密、签名和哈希，仍要解决这些算法怎样协作。签名需要证明通信对端是谁，协商需要让另一端得到同一个秘密，记录层还要知道每条数据该用哪把密钥和哪个随机数。TLS 1.3 把这些职责编排成一条可验证的消息序列。下文依据 2026 年 7 月取代 RFC 8446 的 RFC 9846，以普通服务端证书认证、带临时密钥交换的握手为例。 [RFC 9846 §2](https://www.rfc-editor.org/rfc/rfc9846.html#section-2)

## 四个接口回答四个不同的问题

| 接口 | 输入与输出 | 在完整系统中的职责 |
| --- | --- | --- |
| 密钥交换或 KEM | 公钥消息与本端秘密 $\rightarrow$ 共享秘密 | 建立只有预期各方能计算的原料 |
| 数字签名 | 私钥及握手相关消息 $\rightarrow$ 可公开验证的签名 | 把握手绑定到身份密钥 |
| KDF | 共享秘密、标签、上下文 $\rightarrow$ 分用途的密钥材料 | 隔离不同方向、阶段和用途 |
| AEAD | 密钥、nonce、明文、关联数据 $\rightarrow$ 密文和认证标签 | 保护后续通信的机密性和完整性 |

KEM（key-encapsulation mechanism，密钥封装机制）的发送方用接收方公钥执行 $\operatorname{Encaps}(pk)\to(c,K)$，得到封装密文 $c$ 和共享秘密 $K$。接收方执行 $\operatorname{Decaps}(sk,c)\to K'$。有效封装应产生一致的秘密。应用消息可以随后用 KDF 派生的 AEAD 密钥保护。KEM 封装与 DH 的双方群运算都可以嵌入完整握手，各有相应的接口。HPKE 以 KEM、KDF 和 AEAD 组合出一个通用加密接口。TLS 定义了认证通信所需的握手、密钥调度和记录层。 [NIST SP 800-227](https://csrc.nist.gov/pubs/sp/800/227/final) · [RFC 9180 §4–5](https://www.rfc-editor.org/rfc/rfc9180.html#section-4)

## 从 ClientHello 到 Finished

| 阶段 | 典型消息 | 这一阶段得到了什么 |
| --- | --- | --- |
| 客户端发起 | ClientHello | 宣布版本、密码套件、可用群及签名算法等，常带客户端临时公值 |
| 服务端选择 | ServerHello | 返回协商选择和服务端临时公值，双方可导出握手流量密钥 |
| 服务端认证 | 加密的 EncryptedExtensions、Certificate、CertificateVerify、Finished | 验证证书与预期域名，验证服务端对本次握手的签名和密钥确认 |
| 客户端确认 | 客户端 Finished | 服务端验证客户端也得到本次握手密钥。客户端证书认证另有相应消息 |
| 应用通信 | Application Data | 使用分方向和阶段的流量密钥保护记录 |

采用 X25519 时，双方各发送一个临时公开值，在本地算出同样的 32 字节共享输出。收到服务端证书后，客户端先检查证书路径与目标域名，再验证 CertificateVerify。记 $T_{\rm cert}$ 为截至服务端 Certificate 的握手消息编码串接，$T_{\rm cv}$ 为再接上一条 CertificateVerify 得到的记录，$H$ 为套件指定的哈希。记录计入每条握手消息的类型和长度字段。TLS 记录层的头部在记录认证时另行处理。

$$
\begin{aligned}
M_{\rm cv}&=\mathtt{20}^{64}\mathbin{\Vert}\mathrm{ctx}_{s}
   \mathbin{\Vert}\mathtt{00}\mathbin{\Vert}H(T_{\rm cert}),\\
\sigma&=\operatorname{Sign}_{sk_{\rm cert}}(M_{\rm cv}),\\
K_{\rm fin}&=\operatorname{ExpandLabel}\bigl(
   S^{\rm hs}_{s},\text{finished},\epsilon,h\bigr),\\
\mathrm{verify\_data}&=\operatorname{HMAC}_H(K_{\rm fin},H(T_{\rm cv})).
\end{aligned}
$$

这里 $\mathtt{20}^{64}$ 是 64 个值为十六进制 $\mathtt{20}$ 的字节，$\mathrm{ctx}_s$ 是固定的 ASCII 字符串「TLS 1.3, server CertificateVerify」，$\epsilon$ 为空字节串，$h$ 为哈希输出字节长。$S^{\rm hs}_{s}$ 是下文派生的服务端握手流量秘密。客户端使用证书公钥验证 $\sigma$，再按自己的握手记录和派生秘密重算 $\mathrm{verify\_data}$。前一步将两个临时公开值连同握手选择绑定到证书私钥，后一步检验服务端也获得了本次握手秘密。上表省去了重试、恢复、客户端认证与某些握手后消息。 [RFC 9846 §4.1、§4.5.2–4.5.3](https://www.rfc-editor.org/rfc/rfc9846.html#section-4.5.2) · [RFC 9525 §6](https://www.rfc-editor.org/rfc/rfc9525.html#section-6)

## 证书链和域名检查为何都要做

签名给出公钥与消息间的可验证关系。浏览器还要把这把公钥对应到地址栏上访问的主机名。X.509 证书将公钥和身份等信息放进签发者签名的结构。典型的路径从站点证书经一个或多个中间 CA 到本地信任锚。路径验证要看签名、有效期、约束等，还要按应用规则检查站点证书中的服务身份。信任锚来自浏览器或系统的信任配置，根证书的自签名本身不会产生信任。签名有效却指向另一个域名的证书，无法认证当前站点。 [RFC 5280 §6](https://www.rfc-editor.org/rfc/rfc5280.html#section-6) · [RFC 9525](https://www.rfc-editor.org/rfc/rfc9525.html)

证书签名、握手签名和密钥交换可以用三个有不同用途的算法。一台服务器的终端证书可以含 RSA 公钥，由持有 ECC 密钥的 CA 签发。握手的 CertificateVerify 可以使用 RSA-PSS，临时交换可以使用 X25519，记录可以选择 AES-GCM。分析某一算法失效的影响时，应先问它在这一连接里承担哪一项职责。 [RFC 9846 §4.3.3、§4.5.2](https://www.rfc-editor.org/rfc/rfc9846.html#section-4.3.3)

## 从一个秘密派生不同的密钥

TLS 1.3 使用 HKDF。它的有键哈希接口是 HMAC。设 $\widehat K$ 为按 HMAC 规则规范化后的密钥。若原密钥长于哈希输入块长，先对其求摘要，再补零到块长。其余密钥直接补零。令 $\mathrm{ipad},\mathrm{opad}$ 为同长度、分别重复字节 $\mathtt{36}$ 和 $\mathtt{5c}$ 得到的掩码。定义

$$
\operatorname{HMAC}_H(K,M)=
H\big((\widehat K\oplus\mathrm{opad})\mathbin{\Vert}
       H((\widehat K\oplus\mathrm{ipad})\mathbin{\Vert} M)\big).
$$

在其伪随机函数用法中，密钥分布与允许查询范围决定可用的优势界。对密钥调度用到的哈希 $H$，提取操作采用

$$
\operatorname{Extract}(\mathrm{salt},\mathrm{IKM})
=\operatorname{HMAC}_H(\mathrm{salt},\mathrm{IKM}),
$$

其中 $\mathrm{IKM}$ 是输入密钥材料。提取步骤的目标是从带有未知性的材料得到可用的短密钥。相应的分析要指定输入分布和盐的条件。若在给定公开盐和上下文后，输入只有 $2^a$ 种可能，则确定性映射的 $b$ 位输出也至多落在 $2^a$ 个值上。对这个输出支持集，实际分布的概率为 $1$，均匀分布的概率至多是 $2^{a-b}$。所以在 $a<b$ 时，两分布的全变差距离至少为 $1-2^{a-b}$。这个计算给出了提取步骤依赖输入未知性的原因。扩展阶段则使用已经得到的密钥与 HMAC 的计算假设，为不同上下文派生输出。 [RFC 2104 §2，HMAC](https://www.rfc-editor.org/rfc/rfc2104.html#section-2) · [RFC 5869 §3，HKDF 的用法和假设](https://www.rfc-editor.org/rfc/rfc5869.html#section-3)

给定扩展密钥 $K$、字节串 $\mathrm{info}$ 和输出长度 $\ell$，令 $T_0=\epsilon$，逐块计算

$$
T_i=\operatorname{HMAC}_H\bigl(K,T_{i-1}
   \mathbin{\Vert}\mathrm{info}\mathbin{\Vert}\operatorname{byte}(i)\bigr),
\qquad i=1,\ldots,\lceil\ell/h\rceil .
$$

将 $T_1,T_2,\ldots$ 串接，取前 $\ell$ 字节。计数器只有一个字节，故 $\ell\le255h$。TLS 的 $\operatorname{ExpandLabel}(K,\lambda,C,\ell)$ 先把长度 $\ell$、由前缀「tls13 」加用途标签 $\lambda$ 得到的字节串、上下文 $C$ 编码为规范里的 $\mathrm{HkdfLabel}$，把它作为 $\mathrm{info}$。TLS 从带标签的握手记录派生固定长度秘密时，再定义

$$
\operatorname{Derive}(K,\lambda,T)
=\operatorname{ExpandLabel}(K,\lambda,H(T),h).
$$

因此 $\operatorname{Derive}$ 在 $T=\epsilon$ 时传入的是空串的哈希，而上式的 $K_{\rm fin}$ 直接使用空上下文。 [RFC 5869 §2–3](https://www.rfc-editor.org/rfc/rfc5869.html#section-2) · [RFC 9846 §7.1](https://www.rfc-editor.org/rfc/rfc9846.html#section-7.1)

记 $Z$ 为非对称密钥交换的共享秘密，$0$ 为规定的 $h$ 字节全零输入。没有预共享密钥时，同样用这串零字节代替 $\mathrm{PSK}$。提取链为

$$
\begin{aligned}
\mathrm{early}&=\operatorname{Extract}(0,\mathrm{PSK}),\\
\mathrm{handshake}&=\operatorname{Extract}\bigl(
   \operatorname{Derive}(\mathrm{early},\text{derived},\epsilon),Z\bigr),\\
\mathrm{main}&=\operatorname{Extract}\bigl(
   \operatorname{Derive}(\mathrm{handshake},\text{derived},\epsilon),0\bigr).
\end{aligned}
$$

普通握手中，令 $T_{\rm sh}$、$T_{\rm sf}$ 分别是到 ServerHello、服务端 Finished 为止的握手记录。用 $r=c$ 表示客户端发送方向，$r=s$ 表示服务端发送方向。关键的流量秘密可按同一个式子读出两个方向。

$$
\begin{aligned}
S^{\rm hs}_r&=\operatorname{Derive}(\mathrm{handshake},
   r\mathbin{\Vert}\text{ hs traffic},T_{\rm sh}),\\
S^{\rm app}_{r,0}&=\operatorname{Derive}(\mathrm{main},
   r\mathbin{\Vert}\text{ ap traffic},T_{\rm sf}),\\
K_r&=\operatorname{ExpandLabel}(S^{\rm app}_{r,0},\text{key},\epsilon,\ell_K),\\
\mathrm{IV}_r&=\operatorname{ExpandLabel}(S^{\rm app}_{r,0},\text{iv},\epsilon,\ell_{\rm IV}).
\end{aligned}
$$

前两个标签分别由角色字母和带前导空格的阶段串拼出，例如「s hs traffic」。后面两个扩展输入的用途标签不同，密钥与 IV 的长度由 AEAD 决定。客户端写入使用 $c$ 方向的材料，服务端读取这些记录也使用 $c$ 方向的材料。记录进入另一方向、另一阶段或另一个用途，就从相应的上下文派生。协议还定义了从旧应用流量秘密派生下一代秘密的方法。 [RFC 9846 §7.1–7.3](https://www.rfc-editor.org/rfc/rfc9846.html#section-7.1)

## AEAD 怎样保护每一条记录

AEAD 表示带关联数据的认证加密。写 $P$ 为明文，$A$ 为关联数据，$N$ 为 nonce，$K$ 为密钥。简化的接口是

$$
(C,T)=\operatorname{Seal}_K(N,A,P),\qquad
\operatorname{Open}_K(N,A,C,T)\in\{P,\bot\}.
$$

$T$ 是认证标签，$\bot$ 表示验证失败。标准允许在输出格式中把标签附在密文上。$A$ 可见，其有效值受标签检查。在 TLS 1.3 中，外层记录头充当关联数据。协议为读、写各维护记录序号，把序号编码到规定长度后与相应 IV 异或，得到这条记录的 nonce。常用的 AES-GCM 与 ChaCha20-Poly1305 都对同一密钥下的 nonce 重用很敏感，还各有密钥使用量界限。保证输入约束是协议与实现的共同工作。 [RFC 5116 §2–3](https://www.rfc-editor.org/rfc/rfc5116.html#section-2) · [RFC 9846 §5.2–5.5](https://www.rfc-editor.org/rfc/rfc9846.html#section-5.2)

AEAD 保护的是记录层配置覆盖的数据。网络观察者仍可看到连接端点、时序和记录大小的某些信息，端点应用也会得到解密后的内容。防止一笔业务重复执行还需要应用层语义。同一笔操作在两个连接中分别发送时，要由应用判断它代表一笔还是两笔交易。

### AES-GCM 的两层有限域运算

这里沿用[多项式商域的构造](02-plain-rsa-ecc.md)。AES 把字节的第 $i$ 个低位读成 $X^i$ 的系数，用模 $X^8+X^4+X^3+X+1$ 的乘法。例如十六进制字节 $\mathtt{83}$ 对应 $X^7+X+1$，乘以 $\mathtt{02}$ 再取余得到

$$
X(X^7+X+1)\equiv X^4+X^3+X^2+1,
$$

即字节 $\mathtt{1d}$。GHASH 的域则以 $X^{128}+X^7+X^2+X+1$ 为模，其字符串最左位对应常数项。域的加法在这两种表示中都是异或。二者的模多项式、长度和位序各自决定乘法怎样落实到字节。 [FIPS 197 更新版，§4](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.197-upd1.pdf) · [SP 800-38D，§6.3](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-38d.pdf)

AES 将一个 128 位数据块排成 $4\times4$ 字节的状态。它从主密钥展开轮密钥，起始时先加一次轮密钥。每轮分别做字节替换、行移位、列混合和轮密钥异或，最后一轮省去列混合。字节替换先在 $\mathbb F_{2^8}$ 中求逆（对 0 另外定义），再做仿射变换，引入非线性。行移位和列混合把原本局部的字节变化扩散到整个块。AES-128、AES-192、AES-256 的数据块大小都为 128 位。名称中的数字指密钥位数，三种配置分别采用 10、12、14 轮。 [NIST FIPS 197 §5](https://csrc.nist.gov/pubs/fips/197/final)

GCM 用 AES 的正向块运算生成计数器密钥流。把初始计数块记为 $J_0$，后续计数块记为 $J_i$，则各完整明文块按 $C_i=P_i\oplus \operatorname{AES}_K(J_i)$ 加密。认证由 GHASH 与标签掩码完成。设 $H=\operatorname{AES}_K(0^{128})$，关联数据、密文和长度字段按规范编码成 128 位块 $X_1,\ldots,X_m$。GHASH 从 $Y_0=0$ 起迭代

$$
Y_i=(Y_{i-1}\oplus X_i)\cdot H
\qquad\text{in }\mathbb F_{2^{128}} .
$$

展开递推即得 $Y_m=\sum_{i=1}^m X_i H^{m-i+1}$，加法为异或，乘法及位序由 GCM 规定。比较两个相异的、等长的编码块序列时，摘要之差是关于 $H$ 的非零多项式，次数至多 $m$。若模型中 $H$ 是均匀域元素，那么由多项式根数上界，碰撞的概率至多 $m/2^{128}$。这个推导说明了 GHASH 的多项式结构如何约束碰撞。完整 GCM 的安全界还要计入 AES、标签的截断、记录总量及 nonce 条件。

GCM 将 $Y_m$ 与 $\operatorname{AES}_K(J_0)$ 异或后截取作为标签。AES 借 $\mathbb F_{2^8}$ 构造块变换，GHASH 在 $\mathbb F_{2^{128}}$ 中处理整条记录。若同一密钥下 nonce 重复，计数块可重复，保密性与认证的既定安全界都会失效。 [NIST SP 800-38D §6–8、附录 B](https://csrc.nist.gov/pubs/sp/800/38/d/final)

## 前向保密的边界

旧式 TLS 的 RSA 密钥传输把预主秘密加密给服务器长期 RSA 私钥。若攻击者记录了该握手和密文，又在以后获得这把长期密钥，就可以重建相应会话密钥。普通 ECDHE 握手的长期签名私钥用于认证临时交换。如果临时秘密已清除，攻击者仅在事后取得长期签名私钥，且交换困难问题仍成立，那么旧会话秘密可保持机密。这就是这里的前向保密。TLS 1.3 移除了静态 RSA 密钥交换。 [RFC 9846 §1.2、附录 E.1](https://www.rfc-editor.org/rfc/rfc9846.html#section-1.2)

若未来可以从记录中的两个临时公开值直接解出 ECDH 共享秘密，经典前向保密的假设已经改变。攻击者不必等证书私钥泄露。对需要多年保密的数据，这就是「先收集，后解密」的时间差。把密钥交换迁到适合的后量子或混合方案，主要处理这条风险。迁移证书与签名，则关系到未来身份和内容验证。 [RFC 9958 §3](https://www.rfc-editor.org/rfc/rfc9958.html#section-3) · [后量子密钥封装](08-post-quantum.md)

会话恢复还有细分。纯 PSK 方式只从 PSK 等输入派生握手密钥。结合非对称临时交换的 PSK 模式引入新秘密，所得保证也随之变化。0-RTT 早期数据从已有 PSK 等导出，发送时尚未纳入本次服务端临时交换，且天然有重放限制。握手的一般结论需要同时注明是否讨论恢复、是否启用早期数据，以及攻击者何时获得哪一把钥匙。 [RFC 9846 §2.2–2.3、§8](https://www.rfc-editor.org/rfc/rfc9846.html#section-2.2)

<div data-mb-exercise="tls-role-separation">

**练习。** 一台使用 RSA 证书和 X25519 临时交换的网站，长期 RSA 签名私钥在会话结束后泄露。攻击者之前被动保存了完整流量，未取得临时私钥或会话密钥，并且 X25519 的困难假设仍成立。证书私钥泄露对过去数据和未来身份分别有什么影响？

</div>

<div data-mb-solution="tls-role-separation-answer" data-mb-for="tls-role-separation">

**解答。** 对正常完成并清除了临时秘密的 ECDHE 会话，RSA 签名私钥没有给出交换共享秘密，故不足以解密旧流量。若相应身份密钥仍受客户端信任，且攻击者能充当通信对端，它可用于生成新的认证握手签名。两项判断的目标分别是过去流量的机密性、未来握手的真实性。

</div>

握手说明每一把钥匙的职责。由此可以看出，签名密钥泄露、临时交换被逆算和业务明文被记录，发生在不同的环节。[网站连接、链上授权与密钥寿命](03-plain-web-and-change.md)

# 第四编　量子威胁与密码迁移

第一编把 RSA 和椭圆曲线的安全问题写成了一组公开的输入和难以得到的输出。第二编说明量子电路可以相干访问某些函数，第三编说明执行一条长电路要为纠错和逻辑门付出成本。这一编从同一份公钥出发，把三层结果放在一起计算。

先用[隐藏子群与傅里叶抽样](01-shor-and-public-keys.md)写清分解与曲线离散对数各自隐藏的重复结构。再问[量子对手能访问什么](04-quantum-adversaries.md)，以及这种访问会怎样改变查询下界、安全归约和混合协商。比较[针对 RSA 与 ECC 的运行成本](02-resource-estimates.md)时，还需要给出要完成的任务、同一口径下的硬件条件，以及协议允许的时间。

随后进入[后量子密钥封装、签名和混合握手](../modern-cryptography/08-post-quantum.md)。这些方案可以在经典系统上部署，改变的是所依赖的难题和消息格式。后两章分别把[模格的新算法](../modern-cryptography/11-lattice-research.md)代回标准参数，以及研究[编码型封装和哈希型签名](../modern-cryptography/13-code-and-hash-cryptography.md)如何提供不同的假设来源。

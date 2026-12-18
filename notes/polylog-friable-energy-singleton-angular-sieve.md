# Disjoint marked frequencies: a low-amplitude saving and a sharp-sieve obstruction

18 December 2026 UTC. This pays a signed angular part of the actual singleton term in the [random-order Mellin increment](polylog-friable-energy-private-mellin-random-order.md). It does not bound the remaining angular part or prove an energy saving.

## The genuine low-amplitude contribution

Fix the actual old palette \(\mathcal B\) and a prime bank \(J\subset[P,2P]\), with \(N=|J|\), \(J'=J\setminus\mathcal B\), \(m=|J'|\). On the joint measure \(d\mu=d\theta\,H^{-\lambda}dH/H\), \(1\le H\le V\), put
\[
 F=F_{H,\mathcal B}(\theta),\qquad
 K_p=F_{H/p,\mathcal B}(p\theta),\qquad
 M=\int|F|^4\,d\mu,\qquad Z_2=\int|F|^2\,d\mu.
\]
Write \(G=|F|^2F\) and take the exact signed split \(G_{\mathrm{lo}}=G\,1_{\{|F|\le A_0M^{1/4}\}}\), \(G_{\mathrm{hi}}=G-G_{\mathrm{lo}}\). At each \(H\), \(K_p\) and \(K_q\) have disjoint Fourier supports for distinct missing \(p,q\), since a frequency \(pa\) has all prime divisors of its cofactor \(a\) in the actual old palette. Consequently Parseval and the true height change give
\[
 \Big\|\sum_{p\in J'} K_p\Big\|_2^2
 =\sum_{p\in J'}\|K_p\|_2^2
 \le mP^{-\lambda}Z_2.
\]
Also \(\|G_{\mathrm{lo}}\|_2\le A_0M^{3/4}\), and \(Z_2\le \lambda^{-1/2}M^{1/2}\). Thus, for the same \(\mathcal B\),
\[
 \frac{|\langle\sum_{p\in J'}K_p,G_{\mathrm{lo}}\rangle|}{M}
 \ll_\lambda A_0m^{1/2}P^{-\lambda/2}.
\]
The random-order integral gives \(O_\lambda(A_0N^{1/2}P^{-\lambda/2})\), using \(\mathbf E\sqrt m\le\sqrt{(1-t)N}\) and integrating \((1-t)^{-1/2}\). In particular \(A_0=P^{1/6+\lambda/2-\eta}\) for a fixed \(\eta>0\) costs at most \(P^{2/3-\eta}/\sqrt{\log P}\) in the band, summably \(o(\log V)\) over dyadic banks. At the limiting \(\lambda=3/4\), the exponent for \(A_0\) before the margin is \(13/24\). This uses the signed sum before absolute values and does not count a positive subset of physical words. The high part on the same palette remains.

## Bandlimited obstruction to a generic exact-one-divisor projection

This is an arbitrary Fourier-input counterexample, **not** a counterexample on the actual cubic \(G\) or the true old-smooth cofactor support. Even in the correct positive frequency band \(1\le n\le V\), agreement with the sharp condition \(p_0\mid n,\ q\nmid n\ (q\in J\setminus\{p_0\})\) forces an \(L^{4/3}\) operator norm larger than any fixed power of \(L=\log V\), for \(P\asymp L^{3/2}\), a full bank \(J\), and \(p_0\in J\). The same proof works if the bank is a subset with at least \(C_A\log L+1\) primes for the desired lower bound \(L^A\).

Choose \(k=\lceil C_A\log L\rceil\) primes \(K\subset J\setminus\{p_0\}\) and \(Q=\prod_{q\in K}q\); thus \(Q=\exp(O_A((\log L)^2))\). On the normalized finite group \(\mathbb Z/Q\mathbb Z\simeq\prod_{q\in K}\mathbb Z/q\mathbb Z\), forbidding all \(q\mid h\) in the frequency is the tensor product of \(I-E_q\), with \(E_q\) averaging the coordinate \(q\). In each coordinate take the indicator of a subset of proportion tending to \(1/4\) and subtract the constant minimizing its \(L^{4/3}\) norm. That constant is not the mean: for a Bernoulli variable of fixed mean \(u\ne 1/2\) it is \(u^3/(u^3+(1-u)^3)\). Centering instead at the mean strictly increases this norm. By continuity the gain is at least \(c_0>1\) per coordinate for large \(P\), and the ratio of the \(L^2\) and \(L^{4/3}\) input norms is at most \(C_0\) per coordinate. Taking tensors gives a gain at least \(c_0^k\) with bounded ratio \(C_0^k\).

Interpolate that finite function at the \(Q\) equally spaced points by the trigonometric polynomial \(f\) on centered frequencies \(|h|\le (Q-1)/2\). The classical [Marcinkiewicz–Zygmund norm equivalence](https://www.impan.pl/en/publishing-house/journals-and-series/fundamenta-mathematicae/all/28/0/93381/mean-values-of-trigonometrical-polynomials) at exponent \(4/3\) and Parseval transfer the gain and the norm ratio with constants independent of \(Q\). The finite frequency mask remains the same on the centered representatives.

To handle all other bank primes while staying bandlimited, apply the proposed circle multiplier to \(e(p_0Qz\theta) f(p_0\theta)\) for \(1\le z\le Z=\lfloor V/(2p_0Q)\rfloor\). Every frequency \(p_0(h+Qz)\) is positive and at most \(V\). The mask for \(K\) is unchanged. For any subset of the other primes \(q\in J\setminus(K\cup\{p_0\})\), simultaneous divisibility of \(h+Qz\) requires one residue class of \(z\) modulo their product; its relative frequency in \([1,Z]\) differs from the reciprocal product by at most \(1/Z\). By Bonferroni to neighboring depths \(R,R+1\), the probability of avoiding these primes is
\[
 c+O_B(L^{-B}),\qquad c=\prod_{q\in J\setminus(K\cup\{p_0\})}(1-1/q)\gg1,
\]
uniformly in \(h\), for any fixed \(B\). Indeed the remainder is bounded by a constant times \((\sum_{q\in J}1/q)^R/R!+(2N)^{R+1}/Z\), and \(R\asymp_B\log L/\log\log L\) suffices.

Undo the modulation of each output and average in \(z\). The averaged multiplier on \(f(p_0\theta)\) is \(c\) times the \(K\)-mask, with error of \(L^{4/3}\) norm at most \(O_B(L^{-B})\|f\|_2\) by Parseval. Take \(C_A\) large enough that \(c_0^k\) exceeds \(L^A\) with a fixed margin and then \(B\) large enough to absorb \(C_0^k\). By the triangle inequality some original input attains that norm gain. This does not require the frequency period of the whole bank. It rules out a generic bounded sharp correction justified only by the true bandwidth and disjointness; a bound that actually uses the smooth cofactor or the cubic structure is not covered by this obstruction.

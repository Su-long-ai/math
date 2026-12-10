# Additive energy does not force a low-rank effective cubic-score carrier

This comparison concerns the logical input to an inverse theorem, not a construction of actual cubic chord labels. It is compatible with the unrestricted cubic eighth moment being true. Its scale matches the integer height and positive power energy excess of the current real dyad argument.

## 1. Primary inverse theorems and their exact loss

Suppose the dominant real dyad has \(m=n^{\alpha+o(1)}\) true labels, \(\alpha\le2\), and energy \(\gg n^{5+\delta-o(1)}\). Write \(K=m^3/E(D)\); the available information allows \(K\) as large as \(n^{3\alpha-5-\delta+o(1)}\), including \(n^{1-\delta+o(1)}\) at \(\alpha=2\).

* [Reiher–Schoen](https://arxiv.org/abs/2308.10245) gives a subset of size \(\gg K^{-1/2}m\), with difference ratio \(O(K^4)\). The guaranteed fraction can be as small as \(n^{-(1-\delta)/2+o(1)}\) and the guaranteed doubling can remain a fixed power of \(n\).
* [Bloom, Theorem 8](https://arxiv.org/html/2501.09470v1#S1.SS3) gives a difference ratio \(O_\varepsilon(K^{100/27+\varepsilon})\) at the cost of only \(K^{-100/81-\varepsilon}m\) retained labels. The two favorable exponents do not belong to the same selector. Neither theorem supplies bounded rank at polynomial \(K\); the same Bloom section describes genuine \(K^{2.649-o(1)}\) barriers for general difference ratios even after extracting very large subsets.
* [Sanders's Bogolyubov–Ruzsa lemma](https://arxiv.org/abs/1011.0107) finds a controlled progression inside an iterated difference set, with polylogarithmic dimension and quasipolynomial density in the small sumset parameter. It neither captures fixed mass of the original real dyad at polynomial \(K\) nor yields an absolute rank bound there.
* [Tao, Theorem 1.12](https://arxiv.org/html/1507.01276v3#S1.SS1) is a genuine multiscale alternative. On a symmetric probability \(p\), it requires \(a_j^{-1}\le j^C a_1^{-1}\) at a growing walk length \(j\), where \(a_j=\|p^{*j}\|_2^2\); it bounds the normal progression's volume by \(O_C(a_j^{-1})\), then places almost all step mass in a bounded union of its near-\(j^{-1/2}\) dilates. The physical dyad's flattening is a **lower** bound on \(a_j^{-1}\), not the needed upper. If one merely chooses \(j=n^\beta\) and invokes physical support \([-B,B]\), \(B\asymp n^6\), even the variance estimate only gives \(a_j^{-1}\ll B\sqrt j\): by Chebyshev, constant mass lies in \(O(B\sqrt j)\) integers, and Cauchy finishes. This satisfies a fixed-\(C\) hypothesis, but the resulting inverse estimate allows a one-long-axis carrier of length about \(B\) after contraction, far larger than the paid ordinary AP length \(n^{3+3\delta}\). Rank at most \(O_C(1)\) does not force a second or third long axis or a useful size bound at the shorter scale. The spectral Jensen estimate \(a_j\ge\mu\tau^{2j}\) does not improve this for polynomially small \(\tau\) and \(j=n^\beta\).
* [Bloom–Green's inverse Littlewood theorem](https://arxiv.org/html/2602.16482v1#S1) starts with \(\|\widehat{1_D}\|_1\le K\log m\) and finds an initial segment with normalized additive energy \(\gg(\eta/K)^2\). An energy lower bound is not that \(L^1\) upper bound, and the result does not infer a quantitative rank directly from high energy. The new algorithmic [Zhao Song BSG result](https://eccc.weizmann.ac.il/report/2026/148/) concerns algorithmic runtime, not a new effective-dimensional theorem.

### A multiscale theorem that does apply after a later walk step

[Shmerkin, Theorem 1.2 and Remark 1.4](https://arxiv.org/html/2308.09846v3#S1) is a clean alternative to a progression claim. It applies to the original true dyad after passing to one bounded convolution index, even though its condition is not implied for the first convolution.

Given a fixed small loss parameter \(\eta>0\), fix \(L\) and a small positive anisotropy tolerance \(\epsilon_0\) allowed by Shmerkin with loss \(\eta/7\) and \(q=2\). By the true polynomial width, for fixed \(J\) one has \(a_J\gg_J n^{-6}\) at critical height, while \(a_1\le1\). Telescoping gives some \(1\le j<J\) with
\[
a_{j+1}/a_j\gg_J n^{-6/(J-1)}.
\]
Take \(J\) sufficiently large depending on \(\epsilon_0\), then affinely embed the supports of \(p^{*j}\) and \(p\) on the exact same \(2^{-m_0}\)-mesh with \(m_0\) a multiple of \(L\) and \(m_0=6\log_2 n+O_{J,L}(1)\). Integer scores are scaled and translated, never rounded, so this preserves both norms and the convolution norm. Put \(\mu=p^{*j},\nu=p\) in the embedded coordinates. The theorem's hypothesis \(\|\mu*\nu\|_2\ge2^{-\epsilon_0 m_0}\|\mu\|_2\) now holds.

It yields a subset of the original dyad with \(p\)-mass at least \(2^{-(\eta/7)m_0}\gg n^{-\eta}\), and a common sequence of binary scale types \(k_s\in\{0,1\}\). When \(k_s=0\), each occupied parent dyadic interval for this subset has exactly one occupied child; when \(k_s=1\), each occupied parent of the selected almost-uniform convolution layer has at least \(2^{(1-\eta/7)L}\) occupied children. The original dyad subset and convolution layer may be very different. This is a \(O(\log n)\)-depth interval tree, not a fixed-rank progression; active scales may alternate frequently and the location of an occupied child is allowed to depend on its parent. The theorem captures power-close-to-full size, not a fixed fraction of the original probability or of its original energy. This is the verified multiscale output left available to an approach that uses further physical cubic information.

## 2. Absolute polynomial-height obstruction to a black-box energy receiver

Let \(d\) tend to infinity through even integers, \(n=2^{d/2}\), and put
\[
D=\left\{\sum_{i=0}^{d-1}\epsilon_i8^i:\epsilon_i\in\{-1,1\}\right\}.
\]
It is symmetric, all labels are nonzero, and it has exactly \(n^2\) distinct integers of magnitude \(O(n^6)\); even its global gcd is 1. A sum of \(1\le k\le7\) labels, after a uniform affine change, has base-eight digits in \([0,k]\). No coefficient carries occur. Consequently
\[
E_k(D)=\#\{d_1+\cdots+d_k=d_{k+1}+\cdots+d_{2k}:d_i\in D\}
       =\binom{2k}{k}^{d}.
\]
In particular \(E_2(D)=6^d=n^{5.169925\ldots}\), genuinely above \(n^5\). For the uniform probability, \(a_1^{-1}=n^2\) and \(a_k^{-1}=(4^k/\binom{2k}{k})^d\) for \(k\le7\), so the basic near-quadratic flattening requirement is already satisfied at the first step.

For any \(S\subseteq D\) with \(|S|\ge\rho |D|\), Cauchy on its actual sevenfold sumset gives
\[
|7S|
\ge \frac{|S|^{14}}{E_7(D)}
\ge \rho^{14}\left(\frac{4^7}{\binom{14}{7}}\right)^d
=\rho^{14}n^{4.510332\ldots}.
\]
If \(S\) lies in an arbitrary, possibly nonproper, rank-\(r\) integer progression of coefficient volume \(V\), the elementary sevenfold coefficient enlargement gives \(|7S|\le7^r V\). Thus for fixed \(r\) no progression of volume \(\le n^{4.50}\) captures even a fixed fraction of \(D\). More generally any \(V\le n^\beta\) with \(\beta<4.510332\ldots\) captures at most \(O_r(n^{-(4.510332\ldots-\beta)/14})\) of \(D\).

This disproves a black-box implication from polynomial-height integer labels, a power energy excess, and the already-known early integer-walk flattening to a sufficiently short constant-rank carrier. The example does not assert that these labels come from differences \(P(x)-P(y)\) of one physical alphabet, or that their weights are the actual positive Fourier readings of a dominant cubic band. Any successful inverse must use additional such data.

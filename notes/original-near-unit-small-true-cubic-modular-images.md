# Wide near-unit bands force small cube-modular images of the same actual pair palette

**Proved structural consequences; unrestricted scalar moment remains OPEN.** The bounds below are not a supply of fixed-rank modular progressions or polynomial-width arcs. They sharpen what can be received from the [sampled quadratic chart](original-polylog-near-unit-width-via-sampled-bohr.md), and keep the original integer roots and their actual pair scores.

Let \(f\in\mathbb Z[X]\) be cubic, \(X\subset[-M,M]\cap\mathbb Z\), \(n=|X|\), \(M\le n^{O(1)}\), \(F(t)=\sum_Xe(tf(x))\) and \(\Omega=\{t:|F(t)|\ge(1-u)n\}\). Write \(\mu=|\Omega|>0\). Fix a sufficiently small constant \(u_0\ge u\), and use \(L=\log(3M)\). All moduli in the first statement refer to a **single** chart and a **single** actual pair palette.

## 1. One chart, all moduli, same true pair scores

There exist a symmetric address body \(C\), lattice \(\Gamma\), integer reading \(\pi\), rank \(r\ll 1+\log(3M)/\log(1/u_0)\) and \(P=\pi(\Gamma\cap C)\), with
\[
             n^2/L^2\ll_f |P|,\qquad
          |\pi(\Gamma\cap3C)|\ll_{u_0} 1/\mu .
\]
Indeed use the same sampled construction as in §1 of the near-unit note. When rejecting nonexceptional scores, use the larger squared sample radius \(9\cdot8Ju_0\), and allow the scores to lie in \([-3H_0,3H_0]\). This only changes fixed constants in the arc size, the number of Fejér harmonics and the sample count. The original smaller ball still retains at least half the genuine four-lag law by the same Markov argument. The lower bound for \(|P|\) follows because the largest four-lag atom is \(O_f(L^2/n^2)\) by the scalar fourth moment.

Fixing three true lag slots exhibits at least \(n/2\) genuine cubic scores in one translate or reflection of \(P\). By the [one-modulus Hermite occupancy theorem](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-cubic-occupancy-hermite-physical-kernel.md), for every \(1\le d\le M\) the **unexpanded** body has
\[
 D_d:=|P\cap d^3\mathbb Z|
       \gg (n/d)\,\mathcal L_d^{-1},\qquad
 \mathcal L_d=\exp\!\left(O\left((r+1)\log\left(2+
                    \frac{\log(3M/d)}{r+1}\right)\right)\right).
\]
Choose one representative for each class from the modular image of \(P\), and add to it each score of \(P\cap d^3\mathbb Z\). These are distinct integers in \(2P\). Hence
\[
                          |P\bmod d^3|\ll_{u_0} d\mathcal L_d/(n\mu).           \tag{1}
\]
The local doubling has the elementary bound
\[
          \frac{|(P+P)\bmod d^3|}{|P\bmod d^3|}
                 \le \frac{|3P|}{|P|}\ll_{f,u_0}\frac{L^2}{n^2\mu}.
\]
For the first inequality choose one representative of each residue of \(2P\) and add every element from a largest \(d^3\)-residue fibre of \(P\); the outputs inject into \(3P\). The size of that largest fibre is at least \(|P|/|P\bmod d^3|\). This is not an inference that an arbitrary homomorphic image preserves the same doubling constant.

There are two ways to keep an actual pair palette. Keep the **two positive slots** of the retained four-lag law and fix the two negative slots, once and before any modulus. The resulting set \(B\) of true pair scores from at least \(n^2/2\) ordered pairs lies in one translate of \(P\), and \(|B|\gg_f n^2/L^2\) by Cauchy and the fourth moment. Alternatively use the actual \(X'\) obtained by pinning three slots above: its **whole** \(2f(X')\) lies in a translate of \(2P\). Add the same \(D_d\) multiples to representatives of \(2P\bmod d^3\) and use \(|3P|\ll 1/\mu\), which gives the bound (1) with a different fixed constant. The original \(\Omega\) is still near-unit for this \(X'\), at deficit at most \(2u\): the squared phase distances to the original optimal unit constant average at most \(2u\) on \(X\), and restricting to \(|X'|\ge n/2\) doubles this loss. Thus the same modular bound applies to either pair palette at **every modulus**. For example if \(\mu\ge n^{-2-o(1)}\), any fixed \(1/2<a<b<1\) and sufficiently small fixed \(u_0\) give
\[
              |B\bmod p^3|\le n^{1+\epsilon}p\le p^{3-\Delta}
                 \qquad(n^a\le p\le n^b)
\]
for any preassigned \(0<\epsilon<2a-1\) and some fixed \(\Delta>0\), for large \(n\). Here one first chooses \(u_0\) so the rank loss costs less than \(n^{\epsilon/2}\). The small doubling conclusion belongs to the chart image, not necessarily to this chosen subset of pair scores.

## 2. A pointwise cap on true grid fibres with raw near-Sidon energy

Assume in addition \(M\le n^{2+o(1)}\) and
\[
 E_{\rm raw}(X)=\sum_g|\{(x,y)\in X^2:x-y=g\}|^2\le n^{2+o(1)}.
\]
One way to supply this is the [actual small-score-fold near-Sidon bound](original-small-score-fold-forces-raw-sidon-energy.md) for a near-sixth core at the critical height. Fix \(\eta>0\) and a dyad \(P_0\ge n^{1/2+\eta}\) of polynomial height. Except for \(o(1)\) of the primes \(p\in[P_0,2P_0]\), **all** real base angles \(\theta\) satisfy
\[
                   \#\{a\bmod p^3:\theta+a/p^3\in\Omega\}
                         \ll_{u_0}p^3/n.                                      \tag{2}
\]
Use integers \(g\ne0\) in the raw difference support. At most \(O(M/P_0^2)\) possible \(g\)'s have a cube divisor \(p^3\) in the bank, by counting multiples for each prime, and each such \(g\) has \(O(1)\) relevant prime divisors. If \(p^3>2M\) there are simply no such raw off-diagonals. Cauchy bounds the sum over the bank of all these off-diagonal raw pairs by \(n^{2+o(1)}/P_0\). Since the bank has \(\gg P_0/\log P_0\) primes, almost every prime has \(o(n)\) raw off-diagonal pairs with equal residues mod \(p^3\).

For \(f'(x)\ne0\), the bounded number of bank primes dividing \(f'(x)\) follows from its fixed polynomial height; there are at most two roots with \(f'(x)=0\) integrally. Delete the \(o(n)\) roots at which \(p\mid f'(x)\), for almost every \(p\). On the remaining roots, any one score class \(s\bmod p^3\) receives at most three raw residue classes: there are at most three simple roots mod \(p\), with a unique lift for each by Hensel. This handles different raw classes with the same score without requiring them to be rare. Quadratic Cauchy on these classes bounds the score-residue collision sum by \(3(n+o(n))\). For every real \(\theta\), the exact discrete Parseval sum of \(|F_{\rm good}(\theta+a/p^3)|^2\) is at most \(p^3\) times that collision sum. Each point of the original \(\Omega\) has the good-root sum of magnitude at least \((1-u_0)n-o(n)\), proving (2).

The [near-unit overlap lower bound](original-polylog-near-unit-width-via-sampled-bohr.md#4-a-converse-supply-at-individual-cubic-moduli) integrates this same fibre multiplicity over the original \(\Omega\), giving normalized mean \(\gg_{u_0}p^2 n\mu/\mathcal L_p\). Even when \(\mu=n^{-2+o(1)}\), summing the means over \(p\sim P_0\) reaches, up to factors and losses, only the size \(P_0^3/n\) of the cap of **one** prime. Thus aggregate mean and the cap alone do not force one base angle to have many different prime-grid directions at once. Equations (1)--(2) are not a proof that a cubic near-sixth or fifth-scale excess closes.

The [finite regression](../experiments/original-near-unit-small-true-cubic-modular-images.py) checks the exact quotient injection and nonpure clean residue/Parseval steps. It is not evidence for the asymptotic scale claims.

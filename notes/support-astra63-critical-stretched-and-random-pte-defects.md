# Genuine PTE defects: stretched folding at the critical height and an arbitrary-density random control

Two rigorous controls on the Prouhet–Tarry–Escott obstruction for the actual raw set. **Neither proves fixed-fold defect supply for arbitrary polynomial-height raw sets or the scalar \(T_8\) theorem.**

For \(H\subset[1,B]\cap\mathbb Z\), \(m=|H|\), write \(V(H)=\{(x,x^2,x^3):x\in H\}\). Let \(D_\ell(H)\) be the distinct values of the third power-sum difference between two ordered \(\ell\)-tuples from \(H\) for which the first and second sums agree exactly. Repetitions are permitted unless explicitly excluded.

The later integrated [logarithmic-order vertical theorem](https://github.com/Su-long-ai/math/blob/main/notes/original-logarithmic-fold-vertical-cubic-expansion.md) improves the arbitrary-input fold length in §1 and works at any fixed polynomial height. The geometric calculation here is an independent baseline; §2 remains at a **fixed** order and gives a different, random-control conclusion.

## 1. Critical-height arbitrary inputs, with a growing fold

For every \(m\ge4\) and positive integer \(k\),
\[
             1+\big|D_{6k}(H)\setminus\{0\}\big|
                 \gg \frac{k m^6}{B^3 E(B)},\qquad
 E(B)=\exp\!\left(C\frac{\log(3B)}{\log\log(9B)}\right) .
\]
This is not just a higher-order sign relation without a known nonzero third reading.

Indeed [Schippa’s real cubic decoupling bound, Theorem 1.7](https://arxiv.org/html/2302.10884v3#S1.Thmthm1.7), by the usual weighted discrete restriction specialization to the points \(x/B\), gives
\(\int_{\mathbb T^3}|\sum_{x\in H}e(\alpha_1 x+\alpha_2x^2+\alpha_3 x^3)|^{12}\ll m^6E(B)\).
One can take a ball of radius \(O(B^3)\) after writing the phases with normalized curve coordinates; the periods in the three rescaled axes are \(B,B^2,B^3\). The decoupling factor to the twelfth power is absorbed in the absolute \(C\). Cauchy gives \(|Y|\gg m^6/E(B)\) for \(Y=6V(H)\). The set \(Y\) affinely spans \(\mathbb R^3\), since it contains \(6(x,x^2,x^3)\) for four distinct roots and their Vandermonde determinant is nonzero. In fact \(|Y|\ge\binom{9}{3}\) from these four roots alone. [Freiman–Matolcsi–Ruzsa, Corollary 2](https://www.renyi.hu/~carlos/sumset-convexhull-final.pdf#page=2), gives
\[
 |kY|\ge \binom{k+2}{3}|Y|-(k-1)\binom{k+2}{2}
       \gg k^3 |Y|.
\]
Projection to the first two coordinates has at most \(O(k^2 B^3)\) points by the two integer height boxes. Some one genuine fibre thus contains \(\gg k m^6/(B^3 E(B))\) distinct third coordinates. Subtract one of its members to finish. No modulo relation is used.

Consequently if \(B\le m^{2+o(1)}\), choose \(k\) a sufficiently large constant times \(1+B^3 E(B)/m^6\), still \(m^{o(1)}\), to force at least one nonzero third difference. Larger subpower multiples give more distinct readings. For a concrete \(B\ll m^2\) the displayed effective arity is at most \(\exp(O(\log B/\log\log B))\), not claimed to be \(O(\log B)\). For \(B\le m^C\) with \(C>2\), the extra \(B^3/m^6\) cost generally need not be subpower. The slow fixed-fold diagonalization in the power-modulus argument does not guarantee validity up to this explicit growing arity, so this is not a contradiction to the hard low-fold branch.

## 2. Uniform sparse random sets generate almost the full cube-difference exponent at a fixed order

Fix \(\delta>0\). Let \(H\) be uniformly sampled from the \(m\)-subsets of \([B]\), \(B^\delta\le m\le B\). Take a fixed \(\ell\ge7\) with \(2\ell-11>6/\delta\). Then with probability tending to one,
\[
       \big|\{d\ne0:d\in D_\ell(H)\text{ using }2\ell
                     \text{ pairwise distinct true roots}\}\big|=B^{3-o(1)}.
\]
As usual the assertion denotes lower bound \(B^{3-\epsilon}\) with probability tending to one for each fixed \(\epsilon>0\), and the immediate \(O_\ell(B^3)\) upper bound.

Here is an overlap calculation that does not assume random independence of the Diophantine equations. Put \(u=2\ell\), \(\alpha=m/B\), and consider the ordered signed \(u\)-tuples in the ambient interval with first and second sums matching, all roots distinct, and nonzero cube difference. Their number \(\mathcal N\) satisfies \(B^{u-3}\ll_\ell\mathcal N\ll_{\ell,\epsilon}B^{u-3+\epsilon}\). For the lower bound apply Cauchy on the first two sums (at most \(O_\ell(B^3)\) outputs), then delete repeated roots and the true cube-equality cases. The repeated-root contribution is \(O_{\ell,\epsilon}(B^{u-4+\epsilon})\): fix the common value of two slots, then complete the remaining \(u-2\) slots with the quadratic VMVT bound. The cube-equality contribution is \(O_{\ell,\epsilon}(B^{u-6+\epsilon})\) by the [cubic critical mean value](https://arxiv.org/abs/1401.3150).

The uniform completion estimate used here is as follows. With \(v\) free slots of any fixed signs and any chosen right-hand sides in the first \(j\) powers, \(j=2,3\), the count is at most \(O_\epsilon(B^{v-K_j+\epsilon})\) when \(v\ge2K_j\), \(K_j=j(j+1)/2\). Take absolute values inside the orthogonality formula, use the critical \(2K_j\)-th Vinogradov mean value on \([B]\), and bound the other factors trivially by \(B\). When \(v<2K_j\) we only use the trivial \(B^v\).

Let \(N\) count admitted tuples in \(H\). Its expectation is \((1+o(1))\mathcal N\alpha^u\). Patterns with disjoint roots have nonpositive covariance for the fixed \(m\)-subset sampling. For pairs sharing \(j\) roots, fix the first tuple and the (at most constantly many) identifications, then apply the uniform quadratic completion bound to the second tuple. After dividing by \((\mathbb EN)^2\), the contribution is \(O_\epsilon(B^\epsilon m^{-j})\) for \(1\le j\le u-6\). For \(j\ge u-5\) the trivial completion costs \(O(B^3m^{-j})\). Both sums tend to zero by the assumed \(u\), and thus \(N\gg m^u/B^3\) with high probability.

Now write the counted stock as \(\sum_{d\ne0}N_d\), and set \(Z=\sum_d N_d^2\). When two tuples also share the **actual** third difference, the second tuple has all three right-hand sides fixed. The ambient first-tuple bound followed by the uniform cubic completion bound gives a total expectation \(O_{\ell,\epsilon}(m^{2u}B^{-9+2\epsilon})\) for overlaps \(0\le j\le u-12\); the factor \(m^{-j}\) is summable. For \(j\ge u-11\), trivial completion yields at worst that same scale times \(O(B^6m^{-j})\). This tends to zero because \(u-11>6/\delta\). In both counts the chance that \(2u-j\) specific roots are all in \(H\) is at most \(\alpha^{2u-j}\). Markov now gives \(Z\ll_{\ell,\epsilon}m^{2u} B^{-9+3\epsilon}\) with probability tending to one. The desired lower bound follows by \(N^2/Z\).

Random sets here are genuine sparse integers, not lifted modular examples. The conclusion need not hold for every large adversarial subset of a random draw, and does not make a short PTE-free endpoint construction at prescribed polynomial height impossible. The [fixed short-order strict-Sidon examples](support-astra63-strict-sidon-pte-short-order-endpoints.md) concern different quantifiers. Conversely the fixed order in this §2 is independent of \(B\), unlike §1 at the critical density.

**Provenance:** Astra63 adversarial endpoint line. Proof uses the stated primary mean-value and sumset theorems; no numerical assertion or external submission.

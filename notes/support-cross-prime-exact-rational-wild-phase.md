# A common exact integer phase on the existing prime bank, and its honest lift depth

This concerns unchanged native \((H',\mathcal A)\) labels from
[the empirical-base lift](https://github.com/Su-long-ai/math/blob/80fefd31ed199babfddab2ed7fb29e947a8bbaa8/notes/support-old-canonical-superlinear-live-lifted-null.md) and
[the original same-tame stock](https://github.com/Su-long-ai/math/blob/781f9775/notes/original-same-prime-high-wild-canonical-mellin.md).
It does not make the actual prime marks independent or replace their common integer lag by extra divisibility. It gives a common phase on the exact positive rational labels, not a single Dirichlet character of different specified prime-power conductors with one common local value. No main-moment bound follows.

## 1. Exact finite moment comparison, for every odd prime and every real stock

Fix an odd \(p\), any actual marked unit integer stock \(|I|\le H\), and all old additive frequencies, unit phases, masks and physical weights before the wild draw. Here \(I=\mathcal A\); any rational label of numerator and denominator at most \(H\) also works. Let \(\Psi_{p,j}\) be the uniform primitive wild group choices at conductor \(p^j\), \(j\ge2\): the character is trivial on \(\mu_{p-1}\), and nontrivial on \(1+p^{j-1}\mathbb Z_p\). Independently define one Haar character \(g\) on \(\mathbb Q_{>0}^{\times}\) by assigning all rational primes independent uniform circle phases. Both phase laws ignore the sign of a rational label.

For actual labels \(I_1,\ldots,I_s\) and integers \(e_i\) with \(\sum_i|e_i|\le d\), the two monomial averages coincide if
\[
                p^{j-1}> 2 H^{d(p-1)}.                                      \tag{1}
\]
Write \(\prod_i I_i^{e_i}=a/b\) in lowest terms. Both \(|a|,|b|\le H^d\). On the wild quotient, the primitive average is the Ramanujan mean, equal to \(1\) if \( (a/b)^{p-1}\equiv1\bmod p^j\), to \(-1/(p-1)\) if that congruence holds exactly through \(p^{j-1}\), and to \(0\) otherwise. Its possibly nonzero cases force \(p^{j-1}\mid a^{p-1}-b^{p-1}\), hence \(a=\pm b\) by (1). In the latter case every wild character equals \(1\). This is exactly the rational Haar average. For a fixed tuple the same conclusion eventually holds even without a universal height bound.

Consequently the joint vector of \(\Psi_{p,j}(I)\) on the finite actual stock converges weakly to the restriction of \(g\) as \(j\to\infty\). The proof is just density of trig polynomials on the product circle; it makes no equidistribution claim at merely \(p^j>M^{O(1)}\) for growing \(p\). Both laws may be supported on a proper subgroup when the actual values have exact multiplicative relations.

One can make the following simultaneous approximation fully finite. Fix any \(g\), \(0<\epsilon\le1/2\), and let \(s\) be the number of distinct positive labels seen at \(p\). If (1) holds with
\[
          d=sk,\qquad k=\left\lceil C\, \epsilon^{-2}
                       (s+1)\log\!\left(2(s+1)/\epsilon\right)\right\rceil ,
\]
then some primitive \(\psi_p\) at conductor \(p^j\) satisfies
\[
              \max_{I}|\psi_p(I)-g(|I|)|<\epsilon .                          \tag{2}
\]
Indeed use the nonnegative polynomial \(\prod_i ((1+\Re(z_i/g(|I_i|)))/2)^k\).
Outside the \(\epsilon\)-box it is at most \(\exp(-k\epsilon^2/4)\). The Haar probability on its compact subgroup that all \(z_i\) lie within chord distance \(1/\sqrt{ks}\) of \(g(|I_i|)\) is at least \((c/\sqrt{ks})^s\): cover the ambient torus by boxes of diameter at most \(1/\sqrt{ks}\) and translate every nonempty intersecting box into this neighborhood by a subgroup element. There the polynomial is at least an absolute constant. The claimed \(k\), with sufficiently large absolute \(C\), makes its Haar mean exceed \(\exp(-k\epsilon^2/4)\). By the finite matching, its primitive mean is identical, proving (2). Choose \(j\) satisfying all the finitely many inequalities (1) to realize (2) at once on each prime in the given bank. Already the degree-two sufficient depth here can have \(p^j\) far above polynomial height. It is a sufficient bound, not a lower bound on necessary depth.

## 2. Common source comparison, keeping the original conditioned null

For each already supplied prime \(p\) retain its actual roster and its fixed empirical coefficient \(B_p(E,F)\), including the old additive frequency, the old tame phase and all previous masks. Let
\[
 b_{p,E,m}=\sum_{F:\ |\mathcal A(E,F)|=m}w_F B_p(E,F),
 \quad V_p=\sum_E w_E\left(\sum_m|b_{p,E,m}|^2\right)^{1/2},
 \quad X_p(g)=\sum_E w_E\left|\sum_m b_{p,E,m}g(m)\right|. 
\]
All other native tests can be part of the old \(B_p\); this does not make the \(p\)-dependent rosters equal. The equality \(\|\sum_m b_{p,E,m}g(m)\|_2=\|b_{p,E,\bullet}\|_2\) uses the exact signed coefficients grouped by \(|\mathcal A|\). The fourth moment is at most \(\mathscr L\|b_{p,E,\bullet}\|_2^4\) by product-divisor Cauchy (for each nonzero integer product \(\le H^2\) there are at most \(\mathscr L=M^{o(1)}\) ordered integer factorizations). Thus
\[
       \mathscr L^{-1/2} V_p\le\mathbf E_g X_p,\qquad
       \|X_p\|_2\le V_p .
\]
Write \(\mathscr L\) sufficiently large across the whole finite bank. For each \(p\) with \(V_p>0\), Paley--Zygmund in the first/second moment form gives
\(\Pr_g(X_p(g)\ge V_p/(2\sqrt{\mathscr L}))\ge1/(4\mathscr L)\).
For arbitrary predetermined nonnegative prime weights, Fubini selects ONE \(g\) successful on at least this fraction of the weighted bank restricted to \(V_p>0\).
If at most \(R_p\) real targets occur per source, then on the completely unchanged stock \(V_p\ge X_p(1)/\sqrt{R_p}\); no assumption on cancellation of equal exact integer labels is used. Alternatively a deterministic earlier singleton cut per \((p,|\mathcal A|)\) retains at least \(1/\mathscr L\) of the mass by the exact decoder; on that different true stock, if \(|B_p|=1\), \(V_p\ge W_p/\sqrt{R_p}\). These alternatives cannot be interchanged silently.

Use (2), with \(\epsilon\) smaller than the positive margin divided by \(\sum_{E,F} w_Ew_F |B_p(E,F)|\), to replace this same rational \(g\) by a primitive local component on each successful prime, keeping its old additive and tame tests. The canonical lifted reference is exactly zero there, **even with each actual source's own empirical base masses, its old phases, and no additional \(p^j\mid t\) condition**. This is the tangent submersion of the original unit word, not the occasionally critical paired alternate integer. The positive size is a variance-scale comparison with the genuine null. The same conclusion can hold at the fifth-power baseline.

For comparison, all already proved fixed-order absolute multiplicative moment estimates with exact rational cycle conditions also hold for this single \(g\) simultaneously on the bank: apply each genuine \(p\)-stock estimate at its own unchanged coefficients and then Minkowski with the given nonnegative prime weights. One cannot apply independence between \(p\) and \(q\) to gain another power: exactly equal true integer labels across the two stocks carry identical \(g\)-phase, and true products can coincide even without individual equality. Conversely, exact primitive/conductor resonance at merely polynomial height cannot be treated as an integer equality using (1). A useful new cross-prime price would have to exploit the actual mark relation \(p\mid t\), or the physical original roots decoded by \(\mathcal A\), beyond this universal exact-integer comparison.

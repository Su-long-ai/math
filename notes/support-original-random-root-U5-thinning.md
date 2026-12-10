# Random thinning gives a genuine sixth-slope receiver on a high-tail cubic alphabet

This is the actual same-score eighth-moment population after removing original roots, not a new set of formal score labels. No assumption of a critical-height relation for the thinned set is made. Throughout \(F_A(\theta)=\sum_{x\in A}e(f(x)\theta)\), \(f\) is a fixed integral cubic (not necessarily pure), \(n=|A|\) and \(M=n^{O(1)}\). Losses denoted \(L\) are subpower in \(n\). We use \(T_k(A)=\int|F_A|^k\) and \(T_4(A)\le Ln^2\). The last estimate is the ordinary nonzero-difference divisor bound for the cubic, with bounded raw-root multiplicity. The \(U^5\) seminorm is on the circle with normalized Haar measure.

## Correct source exponents

Suppose \(T_8(A)=n^{5+\delta+o(1)}\) with \(\delta>3/5\). Equivalently, one can use the observed exponent \(\delta=\log_n T_8(A)-5\) separately on each input, bounded away from \(3/5\). Choose
\[
       1-\delta/3<\alpha<(7-\delta)/8,\qquad
       q=n^{\alpha-1},\quad m=qn.
\]
There is a genuine subalphabet \(B\subset A\) of size \((1+o(1))m\) with both
\[
 T_8(B)\ge (1-o(1))q^8 T_8(A)\gg m^{5+c},\qquad
 \|F_B/\sqrt{|B|}\|_{U^5}\le n^{-c'}
\]
for some positive \(c,c'\) after fixing margins. In particular every root, and every retained score-equality record, comes from the original population. If using separate lower and upper estimates \(n^{5+\delta_- -o(1)}\le T_8(A)\le n^{5+\delta_++o(1)}\), use instead \(1-\delta_-/3<\alpha<(7-\delta_+)/8\), a nonempty interval iff \(8\delta_--3\delta_+>3\). Do not substitute a lower bound for the required upper estimate. If only the lower bound with \(\delta_0>3/5\) is specified, the observed \(\delta\ge\delta_0\), together with \(T_8\le Ln^6\), provides the interval without assuming the given lower bound is saturated.

## Two estimates for the random sample

For the deterministic density term one has
\[
 \|F_A\|_{U^5}\le \|F_A\|_{16/3}
 \le (T_4(A)^{2/3}T_8(A)^{1/3})^{3/16}.
\]
For a direct proof of the first step, use the 32 integer forms \((1,\omega)\), \(\omega\in\{0,1\}^5\), on six circle variables. Choose one independent six-form basis. Its orbit under Boolean-coordinate flips has a uniform \(6/32\) incidence at each of the 32 vertices. Take absolute values, write the integrand as the geometric mean of products on those bases with each factor raised to \(32/6=16/3\), and apply Hölder. Each basis maps the six-torus onto itself; its determinant need not be a unit. The second step is ordinary interpolation of the integrals. Thus
\[
 \|qF_A/\sqrt m\|_{U^5}\le L n^{(8\alpha-7+\delta)/16},
\]
a power saving by the upper endpoint. If the observed \(T_6(A)=n^{\tau+o(1)}\) is better, \(T_{16/3}\le T_4^{1/3}T_6^{2/3}\) instead allows \(\alpha<(7-\tau)/4\).

Independently sample each actual raw root by \(\xi_x\sim\mathrm{Bernoulli}(q)\) and write \(F_B=qF_A+R\), where \(R=\sum_x(\xi_x-q)e(f(x)\theta)\). In the Fourier expansion of \(\mathbb E\|R/\sqrt m\|_{U^5}^{32}\), independence kills any term with a raw-root singleton; no quotient/collision does this for us. For a partition of 32 slots into \(r\le16\) actual-root labels, each surviving moment of one centered Bernoulli variable is \(O(q)\), and for \(r<16\) the contribution is \(O(m^{r-16})\). For \(r=16\) all groups are pairs. In the six exact orthogonality equations any pair of different Boolean indices has a nonzero signed coefficient column, since two distinct \((1,\omega)\)'s cannot be equal or negatives. Read a nonzero entry of such a column and fix the other 15 actual roots. The last score is uniquely prescribed, with at most three raw preimages. This costs \(O(n^{15}q^{16}/m^{16})=O(1/n)\), including noninjective cubics. All partitions are from a fixed finite collection, so
\[
        \mathbb E\|R/\sqrt m\|_{U^5}^{32} \ll 1/m.
\]
Here the signs, all six exact Fourier constraints, and the actual raw-root dependence are kept. Markov, the triangle inequality, and concentration of \(|B|\) give a good event \(\mathcal G\) with probability \(1-o(1)\), on which the claimed norm bound and size both hold.

## Retain the original eight-root population

Let \(E\) denote the original ordered eight-distinct score-equality stock. Repeated-root records cost \(Ln^5\): choose the two repeated slots and their common real root and bound the remaining six-root signed coefficient by \(T_6\le\|F\|_\infty^2 T_4\le Ln^4\). This bound does not depend on the sign pattern. Thus \(|E|=(1-o(1))T_8(A)\).

Fix **any one** actual record \(e\in E\) and condition its eight roots to be included. This does not condition the other Bernoulli variables. Couple to the unconditional sample by forcing just those eight to one. It adds at most eight characters to \(F_B\), so its normalized \(U^5\) cost is at most \(8/\sqrt m\), and it changes the size by at most eight. Take the thresholds defining \(\mathcal G\) with constant slack. The same \(1-o(1)\) probability for \(\mathcal G\) holds uniformly after this forcing. Therefore
\[
 \mathbb E\bigl[|E\cap B^8|\mathbf1_{\mathcal G}\bigr]
   = q^8\sum_{e\in E}\Pr(\mathcal G\mid e\subset B)
   =(1-o(1))q^8T_8(A).
\]
Choosing a good sample attaining at least this expectation proves the assertion. The excess relative to \(m^5\) grows as \(n^{3\alpha-3+\delta+o(1)}\). This need not preserve the numerical excess exponent on the smaller alphabet. It preserves the polynomial-height regime but even \(M\asymp n^2\) for the source does not imply \(M\asymp |B|^2\).

## Which receiver follows, and what coefficients do not do

On this \(B\), six remaining slots with six distinct rational normalized slopes, two exact target constraints, and arbitrary earlier true anchors admit a per-reading saving over \(|B|^3\). Clear the slope denominator. Remove the two targets by modulating each factor using any one actual completion (or the count is zero). Under the two Haar angles, retain a chosen signed normalized factor uncut, and truncate the other five at \(K\). Eliminating the five other one-dimensional slope classes by Cauchy-Schwarz gives \(K^5\|F_B/\sqrt{|B|}\|_{U^5}\); nonzero integer shift factors preserve Haar. To estimate one tail, use exponent \(4/3\) on the high factor and 4 on each of the other five. Their reciprocals sum to 2 and are a convex combination of incidence vectors of distinct-slope pairs. Apply weighted Hölder on the two-torus and the full-rank pair maps. A high factor has \(L^{4/3}\) tail \(\ll L K^{-2}\) by \(L^4\); the rest are bounded in the required norms. The total normalized estimate is \(L(K^5 n^{-c'}+K^{-2})\). This is a local receiver on one actual excess-preserving subalphabet. It does not force the original excess to present a small menu of such readings, does not control the whole original alphabet, and does not close the main scalar estimate.

There is a general coefficient version of the **centered estimate alone**. Let independent \(\xi_x\sim\mathrm{Bernoulli}(p_x)\), \(m=\sum p_x\), and any deterministic complex \(|a_x|\le1\). For \(R=\sum a_x(\xi_x-p_x)e(f(x)\theta)\), the same estimate \(\mathbb E\|R/\sqrt m\|_{U^5}^{32}\ll1/m\) holds. In the proof sum \(\prod p_x\) over each actual-label partition; when \(r=16\) the one locked root costs at most \(3\max_x p_x\) and all other roots cost at most \(m^{15}\). Bounded independent centered coefficients with moments \(\mathbb E|R_x|^j\ll p_x\) for \(2\le j\le32\) work the same way. This removes the excess threshold for the random signed polynomial, **not** for simultaneously preserving positive original octets: a product of eight independent centered coefficients on eight distinct roots has zero expectation. For a noncentered independent model, the expected proper weight is exactly the product of its eight deterministic means; both preservation and the norm of this deterministic mean polynomial still need proof. Taking absolute values to restore positivity does not retain the centered argument; with uniform Bernoulli it restores mean \(2q(1-q)\). A common score character preserves all signed original products but only translates the circle polynomial, leaving its \(U^5\) unchanged. Nonuniform probabilities can help if a true lower bound for the retained stock and a separate bound on the mean's \(U^5\) are supplied; there is no such unconditional input here.

This obstruction also rules out a sparse correlated substitute. Suppose the centered root weights have a dependency graph of maximum degree \(D\), in the sense that subsets with no edges between them have independent weight vectors. A proper original eight-root record can have nonzero expected weight only if its induced graph on eight **distinct** roots has no singleton component. Fix a rooted spanning forest of that graph, having \(r\le4\) components. Choose the \(r\) roots in \(n^r\) ways, then choose all but one non-root leaf along graph edges in at most \((1+D)^{7-r}\) ways. The remaining leaf is prescribed by the original score equation up to at most three raw preimages. Summing over finitely many forests gives \(O(n^4(1+D)^3)\) such actual records. Thus weights of uniformly bounded magnitude with locally sparse dependence cannot retain a stock of size \(n^{5+\delta}\) in expectation unless \(1+D\gtrsim n^{(1+\delta)/3}\). Independent centered packets of bounded size are a special case.

For a possible genuinely global substitute, quotient the free abelian group on the actual roots by the signed incidence vectors of the original records to be preserved. A random Haar character of this quotient preserves every such record exactly; its averaged \(U^5\) Fourier count retains only the 32-root incidences in the relation lattice. This extra gate can be vacuous if the lattice already contains every total-and-score-zero incidence. No usable global bound for this correlated construction follows from the divisor argument above.

## A strict weak-Sidon-only barrier

For odd prime \(p=n\), let \(B_*=\{2pi+(i^2\bmod p):0\le i<p\}\subset[0,2p^2]\). Its nonzero integer differences have multiplicity one: the residual is in \((-p,p)\), so a difference determines \(i-j\); modulo \(p\) it then determines \(i+j\). This is an abstract integer example, not a cubic image.

Take any integer \(Q>16\operatorname{span}(B_*)\) with \(Q\asymp n^2\). Each of the six signed Fourier constraints for \(U^5\) has absolute height at most \(16\operatorname{span}(B_*)\) after a score translation, so exact circle orthogonality agrees with \(\mathbb Z/Q\). In the squared-inner-average representation
\[
 \|g\|_{U^5}^{32}
   =\mathbb E_{h_2,h_3,h_4,h_5}
     \left|\mathbb E_x\Delta_{h_2}\Delta_{h_3}\Delta_{h_4}\Delta_{h_5}g(x)\right|^2,
 \quad g=F_{B_*}/\sqrt n,
\]
the four zero shifts give the nonnegative summand \(Q^{-4}(\mathbb E|g|^{16})^2\). Its \(x=0\) term alone gives \(Q^{-6}n^{16}\gg n^4\). Thus weak Sidon \(+\Lambda(4)\) by themselves cannot even bound the normalized \(U^5\). This does not refute a separate U5 estimate on actual cubic alphabets. The proof above uses the original cubic only through cardinal/divisor and stock bounds, and the successful thinning necessarily has the stated excess and height qualifications.

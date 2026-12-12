# Fixed-deficit true grid fibres do not in general sharpen to polynomial-width arcs

**Abstract integer-score obstruction, NOT a cubic counterexample.** This complements the [sampled cubic near-unit chart](original-polylog-near-unit-width-via-sampled-bohr.md) and its true cubic-modulus fibre supply. A simultaneous finite bank of coprime prime-power grids can have large true fixed-deficit fibres well beyond pigeonhole, while the same score palette sees every power-small arc on those grids only with power-small mass. This stays true for near-Sidon fourth energy and near-sixth eighth energy, and all fixed folds of quadratic cardinality. It does not cover a growing bank of all moduli or preserve the identity \(Y=f(X)\) with \(f\) cubic.

## Statement

Let \(C>1,\ 0<\alpha\le \zeta<1,\ \delta>0\) be fixed. There exist \(N\to\infty\) and sets \(Y\) of positive integers of polynomial height, with \(n=|Y|=(1+o(1))N\), satisfying
\[
 E_4(Y)\ll n^2,\qquad E_8(Y)=n^{6-o(1)},\qquad
                      |hY-hY|\le n^{2+o(1)}
\]
for every fixed positive integer \(h\). Here \(E_{2k}(Y)=\int_{\mathbb T}|\sum_{y\in Y}e(\theta y)|^{2k}\,d\theta\). For any fixed \(0<u<1/8\), the original, continuous near-unit set
\[
 \Omega_u(Y)=\{\theta:|\textstyle\sum_{y\in Y}e(\theta y)|\ge(1-u)n\}
\]
has \(|\Omega_u(Y)|\ge n^{-2-2/C+o(1)}\).

At each \(N\), prescribe **any bounded number** of pairwise coprime prime powers \(q_j=p_j^{k_j}\), with \(p_j\ge N^\alpha\) and \(N^\zeta\le q_j\le N^{2-\zeta}\), and choose the construction below using that bank. For every such \(j\), the **same** true \(q_j\)-grid contains at least \(n^{\zeta/2-o(1)}\) points of \(\Omega_u(Y)\), while \(q_j|\Omega_u(Y)|=o(1)\). But for every nonzero \(a\bmod q_j\), any arc of length \(2p_j^{-\delta}\) contains at most \(n^{1-\gamma}\) of the values \(ay/q_j\bmod1\) for \(y\in Y\), for some constant \(\gamma>0\). No primitivity requirement on \(a\) is needed. In particular many genuine fixed-deficit rational rows and polynomial-width compression of a nonnegligible portion of their common palette are not interchangeable facts.

## 1. Global properness, with fewer directions on each prescribed grid

Take \(r\to\infty\), \(L=\lceil r^C\rceil\), \(N=L^{r/2}\), \(Q=\prod_j q_j=N^{O(1)}\). Fix \(0<\lambda<\zeta/[4(1+1/C)]\) and put \(s=\lfloor\lambda r\rfloor\). Independently on each grid choose \(b_{j1},\ldots,b_{js}\) uniformly and independently modulo \(q_j\). The first \(s\) integer strides \(w_i\) must reduce to these residues; the remaining strides must reduce to repeats of them, according to any fixed map \(\iota:\{1,\ldots,r\}\to\{1,\ldots,s\}\) equal to the identity for \(i\le s\). Use the Chinese remainder theorem, then choose the additive multiples of \(Q\) for the \(w_i\)'s independently and uniformly from \(Q[1,\lceil N^4\rceil]\). They are positive and polynomial-height.

The box \(B=\{\sum_{i=1}^r d_iw_i:0\le d_i<L\}\) is proper with probability \(1-o(1)\). Indeed each nonzero digit-difference template has at most one forbidden lift for one stride when all other lifts are fixed, and there are at most \((2L)^r=N^{2+o(1)}\) templates. In this event \(|B|=L^r=N^2\), and all fixed folds lie in larger boxes of size \(N^{2+o(1)}\).

## 2. One block prevents fine concentration for every individual slope

Split the first \(s\) independent directions into \(K\) disjoint blocks of almost equal size, where \(K\) will be a sufficiently large fixed integer. For fixed \(j\) and \(a\ne0\bmod q_j\), reduce \(a/q_j\) to a unit numerator over \(p_j^\ell\) with \(\ell\ge1\). For a nonzero digit-difference template inside one block, some nonzero coefficient has absolute value \(<L<p_j\) and is a unit modulo \(p_j^\ell\). Its phase modulo one is uniform on the grid with denominator \(p_j^\ell\), so its probability of lying within \(4p_j^{-\delta}\) of zero is \(O(p_j^{-\min(\delta,1)})\).

A block has at most \(N^{2\lambda/K+o(1)}\) nonzero templates, and distinct blocks use independent residues. Thus the probability that **every** block contains a short collision at one slope is
\[
 N^{2\lambda-K\alpha\min(\delta,1)+o(1)}.
\]
Choose \(K\) so large that after union over all \(O(N^{2-\zeta})\) slopes this probability is \(o(1)\). Fix strides for which both the good-block property and global properness hold. At every slope a good block has all \(L^{\lfloor s/K\rfloor}=N^{2\lambda/K+o(1)}\) digit sums pairwise separated by \(>4p_j^{-\delta}\) on the circle. Fixing the other digits gives the bound
\[
 |B\cap\{y:ay/q_j\in I\}|\le N^{2-2\lambda/K+o(1)}
\]
for every arc \(I\) of length \(2p_j^{-\delta}\). This counts distinct true integer scores, not formal positions of a nonproper progression.

Take \(Y\) by independent thinning from \(B\) with probability \(1/N\). Concentration gives \(|Y|=(1+o(1))N\). A Chernoff bound for the above arc intersections, then a union bound over the polynomially many slope and arc traces on the \(q_j\)-grids, gives the stated power-small counts, for instance with any fixed \(0<\gamma<\lambda/K\). The expected fourth energy is \(O(N^2)\): four-distinct solutions number at most \(|B|^3\) before thinning; genuine three-distinct ones have one repeated same-side term and number \(O(|B|^2)\); the two-distinct and one-distinct steps are diagonal. Thus there is one such \(Y\) with \(E_4(Y)=O(N^2)\). Cauchy on its actual four-scores gives \(E_8(Y)\ge |Y|^8/|4Y|\ge N^{6-o(1)}\), and \(|F|\le n\) with the fourth bound gives the matching \(O(n^6)\) upper.

## 3. Wide real band and true dense but subcritical rational fibres

Fix \(\varepsilon=c\sqrt u\) with a sufficiently small absolute constant. If all \(r\) phases \(\theta w_i\) have distance at most \(\varepsilon/(rL)\) to integers, then the phase of every \(y\in B\) has distance at most \(\varepsilon\) to zero. This gives \(|F_Y(\theta)|\ge(1-u/2)n\) and holds for every true subset \(Y\). Partition the \(r\)-torus into boxes of side at most \(\varepsilon/(rL)\); one box captures at least \((c'\varepsilon/(rL))^r\) of the measure of the physical interval \(\theta\in\mathbb T\). Subtraction of one true angle of that box puts all the differences into the above band, with the same measure. Since \(r\log r=(2/C+o(1))\log n\), this proves the claimed continuous lower bound.

On the \(q_j\)-grid use the same pigeonhole in only \(s\) torus coordinates, given by \(ab_{j1}/q_j,\ldots,ab_{js}/q_j\). One box holds at least
\[
 q_j(c'\varepsilon/(rL))^s
       \ge n^{\zeta-2\lambda(1+1/C)-o(1)}
       \ge n^{\zeta/2-o(1)}
\]
actual residues; subtract one from those residues. The same \(r\)-coordinate phase test holds for all the differences, since the other strides on this grid repeat the first \(s\). They are all genuine high angles in one true \(q_j\)-grid fibre, in fact with margin in the cutoff. By continuity a small common real displacement still gives one fibre of the same size. Yet Markov with \(E_4(Y)\ll n^2\) gives \(|\Omega_u(Y)|\ll n^{-2}\), so \(q_j|\Omega_u(Y)|\ll n^{-\zeta+o(1)}\). This is not a pigeonhole consequence of a total spectral measure exceeding one grid spacing.

The [finite regression](../experiments/original-digital-obstruction-fixed-deficit-grid-refinement.py) checks the exact CRT stride reductions, a true shared grid fibre with phase margin, and a literal no-more-than-one per digit fibre using a separated block. The probability estimates and limiting powers above are analytical. There is no implication that these arbitrary integer scores are the image of one fixed cubic, or that a bank growing with \(n\) could be imposed by this CRT construction.

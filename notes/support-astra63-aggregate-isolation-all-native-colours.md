# Aggregate isolation forces almost every pair of native colours

**An original same-real-displacement lower, not a fifth-scale upper.** There is a useful dichotomy at a typical old prime: if the genuinely noncentral rational neighbours of the *unmarked* \(H\) carry little total mass, then almost all prescribed pairs of score colours carry the natural proper signed lower, not only one favoured pair. Pointwise smallness of individual neighbours alone is not sufficient for this conclusion.

Let \(A\) be \(n\) actual roots of polynomial height for a fixed integral cubic \(f\), injective on the alphabet. Write \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), \(G=|F|^4\), \(T=\int G^2\ge n^{5+\delta}\), \(H(d)=\int G(\theta)G(\theta+d)\). Fix \(\delta,\gamma>0\) and \(L_0=n^{o(1)}\). At a typical old prime \(p\asymp n\), assume the **aggregate** isolation
\[
              \sum_{j=1}^{p-1} H(j/p)\le Tn^{-\gamma}.          \tag{1}
\]
For a nonzero native colour \(a\in\mathbb F_p^*\) let
\[
 Z_a(\theta)=\sum_{f(x)-f(y)\equiv a\bmod p}
                           e(\theta(f(x)-f(y))),
 \qquad |Z_a|^2=\sum_v C_a(v)e(\theta v).
\]
Thus \(C_a(v)\) counts pairs of literal \(a\)-coloured score chords at exact difference \(v\); each such book has two positive and two negative roots. For every real \(d\) with \(H(d)\ge T/L_0\), there are two colour sets each missing only a power-small fraction of the \(p\) colours, and **every pair in their Cartesian product** satisfies, on its proper original octets,
\[
 \Re\sum_{\substack{v\ne0,\ p\mid v\\
                  \text{two actual books of colours }a,b\\
                  \text{all eight physical roots distinct}}}
             e(-dv)\ \gg\ H(d)/p^3 .                           \tag{2}
\]
The exceptional pairs may depend on \(d\). The relevant native good-prime property and the degree pruning are independent of \(d\). No interval, near-unit, or bottom-amplitude condition is needed.

## 1. The original isolated angle and the native Fourier transform

Put
\[
 E=\{\theta:G(\theta)>0,\ \sum_{j=1}^{p-1}G(\theta+j/p)
                                   \le n^{-\gamma/2}G(\theta)\}.
\]
By (1), the \(G^2\)-mass on its complement is at most \(Tn^{-\gamma/2}\). Its \(p\) translates by \(j/p\) are pairwise disjoint: if two positive teeth in the same fibre were in \(E\), each would be less than \(n^{-\gamma/2}\) times the other. Therefore \(E_d=E\cap(E-d)\) has actual \(G(\theta)G(\theta+d)\)-mass \(H(d)-O(Tn^{-\gamma/4})\) by Cauchy. We do not move \(d\) to a nearby rational value.

Native colour orthogonality gives
\[
 p Z_a(\theta)=\sum_{j\bmod p}|F(\theta+j/p)|^2e(-aj/p)
\]
for all colours, including the zero colour if literal diagonals are included only in this identity. Consequently
\[
  \frac1p\sum_a|pZ_a(\theta)-|F(\theta)|^2|^2
                        =\sum_{j=1}^{p-1}G(\theta+j/p).
\]
At \(\theta\in E_d\), except for a fraction \(O(n^{-\gamma/2})\) of all pairs \(a,b\), both
\[
 |Z_a(\theta)|\ge |F(\theta)|^2/(2p),\qquad
 |Z_b(\theta+d)|\ge |F(\theta+d)|^2/(2p)
\]
hold. Apply weighted Fubini and Markov to each endpoint **separately**: delete the \(O(n^{-\gamma/4})p\) colours in each book for which its own bad set has too much \(G(\theta)G(\theta+d)\)-mass. For every pair in the product of the two remaining colour sets, both inequalities then hold on a subset of \(E_d\) carrying \((1-o(1))H(d)\). Since each \(|Z_a|^2\) has period \(1/p\), the disjoint \(p\) translates of that subset then prove
\[
           \int |Z_a(\theta)|^2|Z_b(\theta+d)|^2\,d\theta
                           \gg H(d)/p^3.                       \tag{3}
\]
This is a statement about the original real displacement, not merely about an expected colour norm. In particular almost every colour on the graph \(b=\Psi(a)\) of **any prescribed permutation** still has this property; notable cases are \(b=a\), \(b=-a\), and a fixed nonzero multiplicative rescaling.

## 2. Remove the center and every repeated physical root

Let \(d_r\) be the number of actual roots with score residue \(r\bmod p\). A nonzero true score gap has subpower prime divisor multiplicity. Hence for typical \(p\asymp n\) we have \(\sum_r d_r^2\le Ln\), with \(L=n^{o(1)}\). No root is deleted: such a deletion would require rechecking the aggregate isolation in (1), since removing even a small eighth moment need not preserve the unnormalized sum of \(p\) correlations.

The number of literal chords of any fixed \(a\ne0\) is \(\sum_r d_r d_{r-a}\le Ln\). The nonzero cubic difference divisor bound gives \(\int |Z_a|^2\le Ln\) uniformly. Thus the \(v=0\) term of (3) costs at most \(Ln^2\). It is power-small relative to (3).

View the ordered chords of colour \(a\) as a directed graph. Let \(d_a(x)\) be the degree counting both directions, so for \(f(x)\equiv r\) it is \(d_{r-a}+d_{r+a}\). Its degree-square sum \(W_a=\sum_x d_a(x)^2\) obeys
\[
 \mathbb E_{a\bmod p} W_a
       \le \frac{4n}{p}\sum_r d_r^2\le Ln .
\]
Fix \(0<\varepsilon<\delta/3\) and keep only colours with \(W_a\le Ln^{1+\varepsilon}\), which discards a power-small fraction. For a specified coincidence of two slots in one book, their joined wave is bounded in modulus by \(W_a\) using degrees, and the other book contributes its \(L^2\) mass \(\ll Ln\). For a coincidence across books the joined wave is bounded by \((W_aW_b)^{1/2}\); the other two chord waves together cost at most \(Ln\) after Cauchy in the actual angle. Thus every single equality costs at most \(Ln^{2+\varepsilon}\) as a signed sum.

For a higher intersection use a finite equality pattern on the original eight slots, four edges for the four chords, no self loops and at most six vertices. Parallel edges can be assigned in \(Ln\) ways, and the remaining edge pair in \(Ln\) ways by choosing one chord and solving a prescribed nonzero true chord for the other. Without parallel edges, a two-edge path has at most \((W_iW_j)^{1/2}\le Ln^{1+\varepsilon}\) assignments, and two disjoint paths cost at most \(Ln^{2+2\varepsilon}\). A three-edge tree costs at most \(Ln^{3/2+3\varepsilon/2}\): for a star use a maximum degree \(\le\sqrt{W_i}\) and the two degree-square sums, and for a path use Cauchy over the middle edge and the same maximum-degree bound. A triangle is bounded by a two-edge tree. A three-edge component with one other edge therefore affords the final prescribed genuine nonzero chord by the divisor bound. With one connected component use a spanning tree on at most four vertices; if it is a five-vertex tree, strip a leaf and determine that actual root from exact conservation and injectivity. These exhaust the patterns, since four simple edges split \(2+1+1\) would require at least seven vertices. Absolute inclusion-exclusion for the higher terms then costs \(Ln^{2+2\varepsilon}\). Combined with the single signed bounds and the center, this is \(o(H(d)/p^3)\) as \(T\ge n^{5+\delta}\).

This establishes (2) on the same official integer score ledger and the same \(d\). In particular almost all these literal \(D_a\) have true energy \(\gg T/p^3\) at \(d=0\). It gives no upper on that fixed-colour energy. If (1) fails instead, the aggregate of the noncentral real shifts \(j/p\) is itself \(>Tn^{-\gamma}\); it does not follow that one shift is \(\gg T/n^{o(1)}\).

## Supplement: weaker dispersion without aggregate isolation

At a typical old prime, after absolute removal of the center, the nonzero native score ledger has squared \(\ell^2\) norm \(\ll LT/p\) by the actual divisor average and signed numerator \(\gg H(d)/p\) by the nonnegative native average of \(H(d+j/p)\). Since \(\|C_a\|_2\le Ln^{3/2}\), all colours with \(\|C_a\|_2^2\le n^{2+\delta-2\varepsilon}\) can be discarded from both books at power-small signed cost by triangle and Cauchy. At least \(n^{(1+\delta)/2}/L\) high colours must jointly remain. More precisely a dyad of \(k\) such colours with common energy scale \(E_*\) has \(k\sqrt{E_*}\ge n^{2+\delta/2}/L\). And any fixed graph of \(O(n^{1+\delta-\varepsilon})\) forbidden colour pairs costs at most \(Ln^{4+\delta-\varepsilon}\), since each individual signed fibre is bounded by \(Ln^3\). These weaker unconditional dispersion statements do not give the almost-every-pair conclusion of (2).

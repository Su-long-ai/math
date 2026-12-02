# Honest gap-product squareclass energy at fifth scale

**Unconditional for the actual cubic roots, with no modular restriction or norm deletion.** In any prescribed pairing of the scalar eighth-moment records into two equal-score four-root blocks, the total in which the true signed gap-product classes match costs \(M^\epsilon n^5\). More generally a two-sided relative-class menu with operator norm \(J\) costs \(M^\epsilon Jn^5\), even if the menu changes at every exact score. On a hypothesized eighth-moment excess this gives weighted squareclass diversity on the **same true octuples**. A sharper cut removes both individual small gap-product classes. No implication for a free unrestricted class menu, or for a separately normalized B10 trace, is assumed.

## 1. Aggregate squareclass census for actual chords

Use the integral affine depression \(f(z)=z^3+\kappa z\) for the fixed integral cubic, with the \(n\) actual integral coordinates of height \(O_P(M)\). Roles can be restricted to separate source books, all within the same set. For a nonzero integer \(d\) let \(\operatorname{sf}(d)\) be its **signed** squarefree representative. Write \(B_c\) for the number of actual ordered pairs \((x,y)\) with nonzero gap and \(\operatorname{sf}(x-y)=c\). In estimates below \(M^{o(1)}\) denotes a uniform \(O_{P,\epsilon}(M^\epsilon)\) for each \(\epsilon>0\).

For each \(x,c\) use the degree \(b_c(x)\) of actual endpoints \(y\) in that class. Two different tails \(y,z\) sharing the same actual \(x,c\) have \(z-y=c(u^2-v^2)\ne0\), where \(u,v\) are positive integers. At fixed \(y,z\) choose signed \(c\mid z-y\) and then factor \((z-y)/c=(u-v)(u+v)\). This supplies only \(M^{o(1)}\) possibilities and fixes \(x\). The coincident-tail terms cost at most \(n^2\). Thus
\[
\sum_{x,c} b_c(x)^2\ll M^{o(1)}n^2,\qquad
\sum_c B_c^2\ll M^{o(1)}n^3,\qquad
\max_c B_c\ll M^{o(1)}n^{3/2}.                         \tag{1}
\]
The second inequality is just Cauchy in the actual \(n\) heads. This simultaneous bound is stronger than using a separate square-difference KST estimate at each class.

For a positive integer \(s\) and signed squarefree \(c\), let \(B_{s,c}\) count actual ordered chords with gap \(s c u^2\), \(u\ge1\); at this stage no gcd relation between two chords is imposed. The needed row and column budgets are
\[
 \sum_{s,c} B_{s,c}\ll M^{o(1)}n^2,\quad
 \sup_s\sum_c B_{s,c}^2\ll M^{o(1)}n^3,\quad
 \sup_c\sum_s B_{s,c}^2\ll M^{o(1)}n^3.                    \tag{2}
\]
For the first, a given nonzero gap \(d\) supplies only \(s\mid |d|\) and then the unique class \(\operatorname{sf}(d/s)\). For the second, \(c\mapsto\operatorname{sf}(s c)\) is injective and \(B_{s,c}\le B_{\operatorname{sf}(s c)}\). For the third, a pair of ordered gaps counted for the same \(s,c\) must have the same signed class; moreover any admissible \(s\) divides both nonzero gaps, a divisor-sized menu. Sum first over the genuine chord pairs and use (1). In particular \(\sup_{s,c} B_{s,c}\ll M^{o(1)}n^{3/2}\) and \(\sup_c\sum_s B_{s,c}^3\ll M^{o(1)}n^{9/2}\).

## 2. Four-block score and signed gap-product label

For a nonzero-gap four-block write
\[
 T=f(x)-f(y)+f(z)-f(w),\quad
 g_1=x-y,\quad g_2=z-w,\quad D=\operatorname{sf}(g_1g_2).
\]
Let \(C_D(T)\) be its multiplicity in any prescribed actual subset, possibly with disjoint endpoint roles or further positive restrictions. Bound it by the unrestricted count on these same roots. For \(T\ne0\), the actual \(s=\gcd(|g_1|,|g_2|)\) divides \(|T|\). Then \(g_1=s c_1 u^2,g_2=s c_2 v^2\) with coprime signed squarefree factors \(c_1c_2=D\). The number of such \((s,c_1,c_2)\) at this \(T,D\) is \(M^{o(1)}\). This is an exact common-level division, not cancellation of dependent residue labels.

For each \(s,c\) let \(r_{s,c}(e)\) count exact cubic scores of its ordered chords. Its \(\ell^1\) norm is \(B_{s,c}\); \(\|r_{s,c}\|_\infty\ll M^{o(1)}\) since a nonzero actual gap divides a nonzero score and a quadratic in the midpoint remains. At \(e=0\) the nonzero gaps give only \(O_P(1)\) ordered roots by \(x^2+xy+y^2=-\kappa\). Hence \(\|r_{s,c}\|_2^2\ll M^{o(1)}B_{s,c}\). For fixed \((s,c_1,c_2)\) relax the exact gcd condition and use ordinary integer convolution in the **real exact score**:
\[
 \|r_{s,c_1}*r_{s,c_2}\|_2^2
 \ll M^{o(1)}\min(B_{s,c_1}^2 B_{s,c_2},\,B_{s,c_1}B_{s,c_2}^2)
 \le M^{o(1)}(B_{s,c_1}B_{s,c_2})^{3/2}.                    \tag{3}
\]
Here Young's inequality follows by summing the translated \(\ell^2\) norms of one factor with the positive coefficients of the other.

Cauchy in the divisor-sized menu at each \(T,D\), then (3) and (2), yield
\[
\begin{split}
 \sum_{T\ne0,D} C_D(T)^2
 &\ll M^{o(1)}\sum_s\left(\sum_c B_{s,c}^{3/2}\right)^2\\
 &\le M^{o(1)}\sum_s\left(\sum_c B_{s,c}\right)\left(\sum_c B_{s,c}^2\right)
 \ll M^{o(1)} n^5.                                         \tag{4}
\end{split}
\]
This does not re-sum the divisor factor \(\tau(D)\) as the number of all \(D\)'s: each admissible \((s,c_1,c_2)\) has a unique actual \(D\). For fixed \(D\), its divisor-sized factor menu together with Cauchy in \(s\) gives
\[
 \sum_{T\ne0}C_D(T)^2
 \ll M^{o(1)}\max_{c_1c_2=D}
       \left(\sum_s B_{s,c_1}^3\sum_s B_{s,c_2}^3\right)^{1/2}
 \ll M^{o(1)}n^{9/2}.                                     \tag{5}
\]
At \(T=0\) the scalar multiplicity with two nonzero gaps is \(O(M^{o(1)}n^2)\), by the same nonzero score divisor count plus the fixed zero-score exception. Squaring this adds only \(M^{o(1)}n^4\); the assertions can either include or omit that level.

## 3. Original eight-root mass and its true levelwise diversity

Fix one pairing of an eight-root scalar collision into two four-blocks of the same \(T\). In the last two slots reverse both chords if needed: this does not change their signed product class. Each original collision with nonzero paired gaps is a pair of actual records in those exact fibres. Previously cancelled equal roots cost at most \(O(n E_6)\ll M^{o(1)}n^5\), since \(E_6\le n^2E_4\) and the nonzero binary score divisor bound gives \(E_4\ll M^{o(1)}n^2\). In particular the argument needs no assertion that all roots in the convolution majorant are private; it bounds the genuine subset as is.

For any specified signed relative class \(d(T)\), potentially different at every true \(T\), multiplication by \(d(T)\) is a permutation of the rational squareclass group. Thus (4) bounds
\[
 \sum_T\sum_D C^{(1)}_D(T) C^{(2)}_{\operatorname{sf}(d(T)D)}(T)
 \ll M^{o(1)}n^5.                                         \tag{6}
\]
Different endpoint-role restrictions or actual first/second subsets are permitted, by Cauchy and their separate versions of (4). More generally one may impose any nonnegative relation \(K_T(D,D')\) between classes with \(\ell^2\) operator norm \(\le J\), for example a menu of \(J\) relative classes at each \(T\), or any relation with both incoming and outgoing degrees \(\le J\). The resulting count is \(\ll M^{o(1)}Jn^5\). This is **not** the claim for an arbitrary list of targets chosen independently at each first physical record without a column bound.

For the full genuine nonzero-gap fibre put \(s_T=\sum_D C_D(T)\) and \(q_T=\sum_D C_D(T)^2\). On an excess \(E_8\ge n^{5+\delta}\) in the polynomial-height regime, using the original positive level weight \(s_T^2\) gives
\[
 \mathbb E_{T\sim s_T^2/\sum_R s_R^2}\frac{q_T}{s_T^2}
 =\frac{\sum_T q_T}{\sum_T s_T^2}\ll n^{-\delta+o(1)}.
\]
For any fixed \(0<\xi<\delta\), except an \(n^{-\xi+o(1)}\) fraction of the same level mass, \(s_T^2/q_T\ge n^{\delta-\xi}\). At such a \(T\) the matching relative product class of two independent actual records has point mass at most \(q_T/s_T^2\) (any class, not just the identity). In particular arbitrary \(T\)-dependent relative menus of \(n^{\delta-\xi}\) classes are power-negligible by (6). The statements concern true integer classes, not Legendre signs. An intersection with other positive retained subsets is valid if their lower mass dominates the same absolute removal bound; no transfer through a different normalization is automatic.

## 4. Absolute small classes: dyadic gain on the same octuples

An arbitrary predeclared set of \(J\) absolute classes on **one** four-block contributes at most
\[
 M^{o(1)}\min(J n^{9/4},\sqrt J n^{5/2})\sqrt{E_8},
\]
by (4)--(5) and Cauchy against the whole scalar fibre. For the natural magnitude band \(|D|\le Y\) one can do better than counting its \(Y\) classes separately.

Put \(L_s(U)=\sum_{|c|\in[U,2U)} B_{s,c}\) for dyadic \(U\ge1\). Equations (1)--(2) imply
\[
 \sup_s L_s(U)\ll M^{o(1)}U^{1/2}n^{3/2},\quad
 \sum_s L_s(U)^2\ll M^{o(1)}U^2n^3,\quad
 \sum_s L_s(U)\ll M^{o(1)}n^2.                              \tag{7}
\]
For the middle inequality apply Cauchy to the \(O(U)\) classes and sum the fixed-\(c\) column estimate of (2). Split \(|c_1|,|c_2|\) into bands \(U\le V\), \(UV\le Y\), exchanging slots if needed. At fixed \(s\), sum the score multiplicities over each whole class band. Each actual chord enters at most one class for this \(s\), so even the merged score multiplicity is still uniformly bounded by the exact score divisor estimate. For \(T\ne0\), choose \(s\mid |T|\), relax to these two actual merged score banks and apply Young. One band costs at most \(M^{o(1)}\sum_s L_s(U)^2 L_s(V)\). By (7) this is at most
\[
 M^{o(1)}\min(U n^5,\ U^2 V^{1/2} n^{9/2})
 \le M^{o(1)}\min(Y^{1/2}n^5,\ Y^{5/4}n^{9/2}).
\]
There are only logarithmically many dyadic band pairs since \(|D|\ll_P M^2\). The \(\ell^2\) triangle inequality or one last Cauchy in those pairs loses only a subpower. Thus
\[
 \sum_{T\ne0}\left(\sum_{|D|\le Y} C_D(T)\right)^2
 \ll M^{o(1)}\min(Y^{1/2}n^5,\ Y^{5/4}n^{9/2}).            \tag{8}
\]
Cauchy across the two true blocks now deletes the entire \(|D|\le Y\) band on **either** block at fixed power loss from any \(n^{5+\delta}\) original excess, provided
\[
  Y\ \le\ n^{\max(2\delta,\ 2/5+4\delta/5)-\zeta}
\]
for any fixed \(\zeta>0\) (when the exponent is nonnegative). Correctly comparing to \(E_8\) means comparing the right side of (8) to \(n^{5+\delta}\) **before** taking square roots. For finitely many canonical pairings the same original excess survives all these deletions by union bound. We do not claim independence of the surviving labels in the different pairings.

This is a genuine first-stage unmodulated structural constraint on the unrestricted problem: a fixed quadratic algebra, a small height list of such algebras, or a tiny relative menu cannot account for the excess. The surviving superlinear class menu is not yet summed. In particular this note does not infer a common critical-prime ratio for the [private alternating B10 turns](support-alternating-cycle-gap-census-and-turn-obstruction.md), and none of the known codegrees is replaced by a decay theorem for their normalized trace.

[Exact finite regression](../experiments/check_support_true_gap_squareclass_energy.js) checks the literal census, factor grouping, convolution bounds and \(T\)-adaptive class alignment. It does not implement a residue box or substitute for the all-height proof.

# Fourth-scale energy for two adjacent true gap classes and both physical recuts

**Unconditional on actual cubic roots, including the off-affine and common-translate sectors.** For the four-block with true signed scalar level
\[
 t=f(x)-f(y)-f(u)+f(v),\qquad f(z)=z^3+\kappa z,
\]
the two signed square classes of the incident gaps at \(x\),
\[
             \lambda=(\operatorname{sf}(x-y),\operatorname{sf}(x-u)),
\]
have joint exact-level energy \(O_{\epsilon}(M^\epsilon n^4)\). This gives the same fourth-scale bound when both of the two actual recut **gap-product** classes match:
\[
 D_1=\operatorname{sf}((x-y)(u-v)),\qquad
 D_2=\operatorname{sf}((x-u)(y-v)).
\]
In either case use only nonzero gaps for the indicated labels. This improves the fifth-scale [single recut-class bound](support-actual-gap-squareclass-energy.md). It is a new absolute cut on the original unweighted eight-root set, not a prediction of either partner label for a generic record and not the unrestricted scalar eighth.

Work in an actual set \(A\) of \(n\) integer coordinates of height \(M^{O(1)}\), including signed coordinates if desired, and allow polynomial-height integral \(\kappa\). The usual affine depression of a fixed integral cubic is included. Constants may depend on the uniform height exponent. Ordered sign roles can be projected to an arbitrary subset afterwards.

## 1. The true lifted two-edge walk costs only \(n^4\)

For \(x\in A\) and signed squarefree class \(c\), let \(b_c(x)\) count actual \(y\in A\) with \(x-y=c r^2\) for some \(r\ge1\). A double count gives
\[
           \sum_{x,c} b_c(x)^2 \ll M^{o(1)}n^2 .
\]
Indeed for \(y=z\) in an ordered pair of tails, there are \(O(n^2)\) terms. For fixed actual \(y\ne z\), the shared signed \(c\) divides \(z-y\) in the equation \(z-y=c(r^2-s^2)\). Factoring \((r-s)(r+s)\) leaves only \(M^{o(1)}\) choices and fixes \(x=y+c r^2\). Here and below \(M^{o(1)}\) means \(O_\epsilon(M^\epsilon)\) for each \(\epsilon>0\).

Use the genuine product vertex set \(A\times A\), with an undirected edge between \(P=(x,x')\) and \(Q=(y,y')\) precisely when
\[
     x\ne y,\qquad x'\ne y',\qquad
     \operatorname{sf}(x-y)=\operatorname{sf}(x'-y').
\]
Equivalently the two signed gaps have a nonzero square product. Reversing both endpoints changes both signed classes by minus, hence gives the same edge condition. Write \(d(x,x')=\sum_cb_c(x)b_c(x')\) for the exact degree. The number of oriented edges and the number of ordered length-two walks, allowing repeated endpoints, obey
\[
        \sum_{x,x'}d(x,x')=\sum_c\left(\sum_x b_c(x)\right)^2
                         \ll M^{o(1)}n^3,
 \qquad
        \sum_{x,x'}d(x,x')^2
             \le \left(\sum_{x,c}b_c(x)^2\right)^2
                         \ll M^{o(1)}n^4 .
\]
The second inequality is Cauchy in \(c\) before summing the two actual centers. Thus a *shared vertex between the two class constraints* gives the essential gain. Two disjoint labeled edges do not give this \(n^4\) walk budget.

## 2. The scalar condition completes the true fourth lifted vertex

Write \(\Phi(x,x')=f(x)-f(x')\). For **off-diagonal** actual points \(x\ne x'\), fixing \(\Phi\) gives at most \(M^{o(1)}\) ordered points. For a nonzero value use \((x-x')\mid\Phi\) and the remaining quadratic. At zero the distinct-root equation is \(x^2+xx'+x'^2=-\kappa\); a nonzero right side is the definite quadratic norm \((2x+x')^2+3x'^2=-4\kappa\), with divisor-size representations, and at zero there are no distinct points. A diagonal point has \(\Phi=0\) and costs at most \(n\), so it must not be included in the off-diagonal assertion.

Let \(X,Y,U,V\) be the four actual lifted points formed from two blocks at the same exact \(t\) and same \(\lambda\). Then \(Y-X-U\) is a length-two walk of the preceding graph, and the equality of scalar levels is exactly
\[
                         \Phi(X)+\Phi(V)=\Phi(Y)+\Phi(U).
\]
There are three disjoint cases.
* If \(V\) is off diagonal, choose the actual labeled walk and then the remaining exact off-diagonal \(\Phi(V)\)-fibre. This costs \(M^{o(1)}n^4\).
* If \(V\) is diagonal and at least one of \(Y,U\) is off diagonal, keep the other incident edge as a true lifted edge, and choose the literal diagonal root of \(V\) in at most \(n\) ways. The missing off-diagonal neighbor's exact score is forced, and gives \(M^{o(1)}\) choices. There are \(M^{o(1)}n^3\) incidences for the kept edge, so this again costs \(M^{o(1)}n^4\), with at most two choices of which neighbor to solve.
* If \(V,Y,U\) are all diagonal, \(\Phi(X)=0\), with at most \(n+M^{o(1)}\) true choices for \(X\); the three diagonal choices cost at most \(n^3\).

Thus with \(W(t,\lambda)\) the exact true multiplicity,
\[
                         \sum_{t,\lambda}W(t,\lambda)^2\ll M^{o(1)}n^4.
\]
The diagonal accounting is needed to use the bound on unthinned energy and under later Cauchy--Schwarz; no assumption that squaring a thinned block pool preserves eight distinct roots is made. Affine-related copies and common translations are included as actual points of this graph.

## 3. Two true recut-product classes suffice

For any true \(t\ne0,D_1,D_2\), the gcd of the two gaps of either recut divides \(|t|\), because each gap divides its true cubic chord score. In the first recut write \(g_1=g\,c_1 r^2\) and \(g_2=g\,c_2 s^2\), where \(g\) is the positive gcd, the \(c_i\)'s are signed squarefree with coprime magnitudes, and \(c_1c_2=D_1\). Thus for the **specific first incident gap** \(x-y\) only divisor-many \(\operatorname{sf}(g c_1)\) are possible. Applying the other recut at the same exact scalar level gives the same divisor-size menu for the second incident gap \(x-u\), now with \(D_2\). Their joint menu is \(M^{o(1)}\); the same argument applies with one of the \(D_i\)'s replaced by its literal adjacent individual class.

Let \(C(t,D_1,D_2;\lambda)\) count the actual simultaneous subcell. Cauchy in the divisor menu followed by positivity gives
\[
 \sum_{t\ne0,D_1,D_2} C(t,D_1,D_2)^2
  \ll M^{o(1)}\sum_{t,\lambda}\sum_{D_1,D_2} C(t,D_1,D_2;\lambda)^2
  \le M^{o(1)} \sum_{t,\lambda} W(t,\lambda)^2
  \ll M^{o(1)}n^4.
\]
No injectivity from the adjacent labels to the product labels is asserted; the second inequality aggregates their disjoint true subcells *before* squaring. At \(t=0\), choose a literal first chord; its exact score pins the other nonzero-gap chord up to divisor cost, including an exact zero score with distinct endpoints by the definite norm. Thus all records at \(t=0\) have total \(\ll M^{o(1)}n^2\), and even their total square fits \(M^{o(1)}n^4\).

## 4. Relative and genuinely record-dependent allowances

Align the two actual four-blocks in any prescribed pairing of an eight-root collision (reverse both chords in the second block if that is how its t sign is set; the recut product class does not change when both signs reverse). The result implies the global \(M^{o(1)}n^4\) count where both product classes match on the two blocks, or both adjacent individual classes match. A nonnegative relation of \(\ell^2\) norm \(J\) between the two **joint class labels** at each actual \(t\) similarly costs \(M^{o(1)}Jn^4\), by Cauchy across the two unrestricted energy bounds. Each fixed relative pair of classes induces a permutation of the joint label space; the argument applies to a \(t\)-adaptive menu of J such pairs, as well as other two-sided relations of that norm.

A different estimate does not require a column bound: **each literal first block** may name its own list of at most \(J\) permitted joint partner labels, even if many first blocks use the same list. At level \(t\) write \(c_t\) for the total actual first-block multiplicity and \(q_t\) for the \(\ell^2\) square of the actual partner joint-label multiplicities. Cauchy first on each list and then across \(t\) gives
\[
     \sum_{\text{literal first blocks}}\#\text{admitted partners}
          \le \sum_t c_t\sqrt{Jq_t}
          \ll M^{o(1)} n^2\sqrt{J E_8}.
\]
Here \(E_8\) is the complete original raw scalar eighth (or replace it by \(\sum_t c_t^2\) for this first-block source). This is an incidence upper, not a uniform count of the choices for a single label at a single t. Relative to a genuine \(E_8\ge n^{5+\delta}\), such an adaptive menu is negligible with fixed exponent slack when \(J\le n^{1+\delta-\xi}\). In the true positive level weights \(c_t^2\), the \(\ell^2\) effective population of joint labels must likewise exceed \(n^{1+\delta-\xi}\) outside a power-small share of mass (for a common first/partner support), by Markov and the fourth-scale bound. No independence of the two marginal classes follows.

An original labeled two-prime subfamily which lies in a *pre-prime* such cut still has at most divisor-many labels from its true nonzero subtotals; multiplying by original pad floors is legitimate on the positive atoms. A menu that can read the unexposed partner's switched prime or its actual q-dependent branch is not automatically supplied by this raw estimate. In particular neither a small label menu on the full residual nor a solution to the unrestricted scalar target has been shown.

[Exact finite regression](../experiments/check_support_adjacent_gap_class_energy.js) checks all true colored-product degrees, the three diagonal completion alternatives, simultaneous recut-cell refinement, and a distinct-root zero-score case on signed nonpure test sets.

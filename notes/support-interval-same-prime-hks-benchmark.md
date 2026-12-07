# The literal same-prime Hks benchmark on an actual critical-height interval

**Main scalar eighth moment OPEN.** The exact physical crossed partition, lag \(C\), old mark \(p\mid t\), and old mixed word \(e_p(\xi H)\chi_p(Hks)\) are those in [the literal crossed Jacobi theorem](https://github.com/Su-long-ai/math/blob/cec6df5bd4271d2e2a0f34f825e049a89cbbc03b/notes/support-native-h-gap-crossed-jacobi.md). Here a genuine fifth-scale integer input attains the original same-prime positive mass, but does not have a larger-than-natural Jacobi signal. For *unmodified unit row weights and a literal quadratic character* it in fact has smaller signal. This is not an excess example or a statement for \(p=n^\beta\).

Take pure cubes, the genuine root palette \([1,n]\), padded by a single \(n^2\) (outside the unchanged stock) if critical ambient height is desired. Let \(p\equiv2\bmod3\) grow with \(p\le(\log n)^{1/6}\). Form the original pairs of crossed four-root rows with exact common nonzero integer \(C\). Write \(G,G-C\) for the scores of the two directed chords of the first crossed row, and \(h,h-C\) on the other. Their original common score is \(t=G-h\). Work in the physical unit chart \(C,G,G-C,j,r,k,s,j-r,k-s\) units at \(p\) (and analogous second-shore scores); all raw residues are units. Use \(A=r/j,\ B=s/k\). The following bounds hold on this original stock:
* The genuine **positive** weight with \(p\mid t\) is \(\asymp n^5/p\), even with all eight residues distinct up to sign, \(t\ne0\), and \(AB\ne1\).
* For any crossed-unilateral weights of absolute value at most one and any genuinely nonprincipal \(\chi_p\), the original signed mixed sum is \(O(n^5/p^{3/2})\), even taking absolute values separately over the true \(C\) and co-bin \(G\bmod p\), and choosing \((\xi,\chi_p)\) at those bins. A pairwise edge mask is not inserted into the Jacobi operator. The specific global removals in the first bullet cost \(O(n^5/p^2)\) in absolute weight, so they preserve the bound.
* On this actual population a deliberately chosen **crossed-unilateral gauge** can attain \(\gg n^5/p^{3/2}\) at any prescribed field mode \((\xi,\chi_p)\), \(\chi_p\ne1\). This is a benchmark, not an ungauged positive-to-signed transfer.
* For the unmodified, symmetric unit row weights and the genuine quadratic \(\chi_2(Hks)\), the stronger uniform upper \(O(n^5/p^2)\) holds, even choosing \(\xi\) separately at each actual \(C,G\bmod p\) and summing absolute bin contributions. This is a literal upper, not the bound for arbitrary unilateral weighted selections.

## 1. The two crossed raw coordinates are nearly flat at the exact local scale

Put \(e_p(z)=\exp(2\pi i z/p)\). In \(\mathbb F_p\), fix \(a=G\), \(b=G-C\), \(c=a-b\) all nonzero. For a fixed \(A\ne0,1\), the count \(N_{a,b}(A)\) of crossed rows of raw **unit** residues with those scores and gap ratio \(A\) is
\[
 \sum_{j\ne0}\left(1+\chi_2\!\left(\frac{4a-j^3}{3j}\right)\right)
               \left(1+\chi_2\!\left(\frac{4b-A^3j^3}{3Aj}\right)\right)+O(1).
 \tag{1}
\]
The two squares are the true two squared midpoints of chords of gaps \(j,Aj\); each choice of signed midpoint reads its two actual raw residues. Restricting to unit raw residues changes the count by \(O(1)\): a zero endpoint forces the corresponding \(j^3\) to be one specified signed nonzero score, hence at most three \(j\)'s per slot. The two single character terms are characters of squarefree polynomials of degree four after clearing denominators up to squares. Unless \(A^3=b/a\), the product has disjoint simple finite nonzero roots from the two cubics, and Weil again applies after clearing the \(j^2\) denominator. Otherwise use the trivial \(O(p)\) bound. Inertness gives just one such \(A\), even before removing 1. Therefore
\[
          N_{a,b}(A)\ll p,\qquad
          \left\|N_{a,b}-p\mathbf 1_{A\ne0,1}\right\|_{\ell^2_A}\ll p .
 \tag{2}
\]
In particular, local folds are of the natural size, with \(\asymp p^2\) rows at each such \(a,c\). This calculation refers to the actual paired score/ratio map and not to a model making the two coordinates independent by definition.

In the local old-mark subspace the two crossed rows have the **same** \(c,a,b\), and a total \(\asymp p^6\) field pairs result. The fold collision has the additional equality \(A=B\), so there are \(\ll p^5\) field pairs. The actual zero word \(AB=1\) also has \(\ll p^5\). Raw signed repeats take \(\ll p^5\) pairs: at fixed \(a,c\) a repeat between the two chords of one row gives \(O(p)\) affected rows (choose its shared actual root and read both mates by the injectivity of cubing), while a within-chord equality is excluded by its nonzero score and a within-chord antipodal alias fixes its raw root by that score up to a bounded choice, and a cross-shore repeat leaves \(O(p)\) targets per chosen full first row by reading that chord's mate and allowing the other at its fixed score. These are the true intersections with the same co-bin, not independent forbidden events.

## 2. Exact-integer transfer; all unary gauges are bounded

For each compatible eight-raw-unit tuple modulo \(p\) the number of its **actual interval octets** with the equal exact crossed lag is
\[
             \mathcal K_p(1+O(\epsilon_n)),\qquad
 \mathcal K_p=n^5p^{-7}\mathfrak J\!\prod_{\ell\ne p}\sigma_\ell\asymp n^5p^{-7},
 \qquad
 \epsilon_n\ll p^{14}(\log n)^{-3+\varepsilon}.
 \tag{3}
\]
This is [the already verified actual-integer interval law, §1](https://github.com/Su-long-ai/math/blob/7d13491766c82d78c17ed2455bd5feab6bb842fa/notes/support-interval-second-recut-sharpness.md#1-a-uniform-actual-integer-local-law-in-this-small-range) at \(U=p^2\), summed over the \(p^7\) smooth lifts of the raw tuple. Apply it with a fixed \(\varepsilon<1/4\); in this window \(\epsilon_n=o(p^{-1})\). Exact crossed equality is simply a permutation of the original four-plus/four-minus cube equation. The usual \(t=0\) binary-score collision contributes \(n^{4+o(1)}\), smaller than \(n^5/p^2\). If desired, the previously paid global crossed norm-zero deletion costs \(n^{4+o(1)}\) as in the [Jacobi note §3](https://github.com/Su-long-ai/math/blob/cec6df5bd4271d2e2a0f34f825e049a89cbbc03b/notes/support-native-h-gap-crossed-jacobi.md#3-relative-cancellation-averaged-over-a-typical-common-prime).

Let \(m_{C,a,A}\) be the actual unweighted row count at its integer \(C\) and two residues \(a,A\), before cross-shore masks. The finite count in §1 and (3) give
\[
                       \sum_{C,a,A}m_{C,a,A}^2\ll n^5/p^2 .
 \tag{4}
\]
Thus the previous Jacobi norm \(\sqrt p\) at the same true \(C,a\) co-bin gives the asserted \(O(n^5/p^{3/2})\) absolute aggregate with all bounded crossed-unilateral weights and mode choices. The unsigned and exception counts follow using the other finite counts and (3). In particular no estimate for an arbitrary new coupled edge mask is meant: remove the stipulated joint old aliases only at their actual absolute cost after the comparison.

## 3. The natural gauged norm really is attained on those same integers

Let \(\chi_p\ne1\), and choose a multiplicative character \(\rho\) with \(\rho,\rho\chi_p\ne1\). By the actual old word identity (3) of the Jacobi note, one can multiply the two crossed-unilateral weights by explicit unit factors which remove the original additive phase and the unary factors of \(\chi_p(Hks)\). The remaining field kernel tested against legitimate unary gauges \(\rho(A)\rho(B)\) is
\[
                       \rho(A)\rho(B)\chi_p(1-AB).
\]
The factors removed include the true \(k^2\) for nonquadratic \(\chi_p\) and the scalar depending on \(c\). Under the flat profile \(p\,\mathbf 1_{A\ne0,1}\) on both shores, its sum at one \(a,c\) is
\[
            p^2(p-1)J(\rho,\chi_p)+O(p^3),
            \qquad J(\rho,\chi_p)=\sum_{z\ne0}\rho(z)\chi_p(1-z).
\]
Indeed on the full two unit axes it is exactly the displayed main term; the two excluded coordinate lines each cost \(O(p^3)\). Passing to the true count profile in (2) changes it by \(O(p^3)\), since the complete operator norm is \(\sqrt p\), the flat vector has norm \(O(p^{3/2})\), and the difference has norm \(O(p)\). The same complex main term aligns across all \(a,c\) (the scalar \(c\) factor was included in the one-sided gauge). The count of these bins is \((p-1)(p-2)\), and \(|J|=\sqrt p\). The field sum is consequently of magnitude \(\asymp p^{11/2}\).

These unary gauges depend only on actual field residues, so (3) transfers the **signed complex sum** to the same integer stock with error \(O(\epsilon_n n^5/p)\), negligible here. The old genuine jointly masked holes total \(O(n^5/p^2)\), again smaller. This proves the gauge-attainment assertion. The allowed gauge has deliberately removed \(e_p(\xi H)\) from the kernel and compensated other unary factors; this does not assert any unmodified prescribed Hks mode is large.

## 4. A stronger barrier for the unmodified quadratic port

An exact-level weighted comparison is needed before allowing the analyst to choose \(\xi\) depending on unbounded integer \(C\). A flat grand histogram modulo \(p\) alone does not justify that choice.

For each fixed \(c\ne0\), let \(\mathcal R_c\) be all eligible unit raw crossed quadruple states at lag \(c\bmod p\) and let \(m_{\gamma}(\rho)\) denote the actual number of rows with integer lag \(\gamma\equiv c\) and raw state \(\rho\in\mathcal R_c\). Write \(\bar m_\gamma=|\mathcal R_c|^{-1}\sum_{\rho\in\mathcal R_c}m_{\gamma}(\rho)\). Equation (3) gives **every** raw-state Gram entry
\[
      \sum_{\gamma\equiv c}m_\gamma(\rho)m_\gamma(\sigma)
                           =\mathcal K_p(1+O(\epsilon_n)).
\]
Therefore
\[
 \sum_{\gamma\equiv c}|m_\gamma(\rho)-\bar m_\gamma|^2
       \ll\epsilon_n\mathcal K_p,\qquad
 \sum_\gamma\bar m_\gamma^2\ll p\mathcal K_p .
\]
This is a centered real variance after exact lag aggregation; the shared main term cancels in the norm square. Fold back to \((a,A)\) with at most \(O(p)\) raw states per cell by (2). Since \(\sum_c|\mathcal R_c|\le p^4\), the squared error between the true folded roster and the reference \(N_{a,a-c}(A)\bar m_C\) is \(O(\epsilon_n n^5/p^2)\) across **the actual** \(C,a,A\). Both whole folded norms are \(O(n^5/p^2)\) in square, by (4), (2) and the bound on \(\sum\bar m_C^2\). The same operator estimate now bounds the signed replacement error by \(O(\sqrt{\epsilon_n}\,n^5/p^{3/2})=O(n^5/p^2)\), permitting arbitrary mode choice separately at each true \(C,a\).

It remains to test the ideal profile at a fixed \(a,c\). Put \(u=(1-A)^{-1},v=(1-B)^{-1}\) and \(\alpha=\xi c\). The unmodified quadratic word is
\[
  \chi_2(c)\,e_p(\alpha(u+v-1))\,
         \chi_2(u+v-1)\chi_2(v(v-1)).
\]
This uses the exact real-port factor \(Hks=Hk^2B\), with the original unit lower gap \(k\), and hence requires a **quadratic** character. In the flat profile \(p\) at each \(u,v\ne0,1\), divide out \(p^2\chi_2(c)\). Write \(g(\alpha)=\sum_z e_p(\alpha z)\chi_2(z)\). Summing over all \(u\) first gives \(-g(\alpha)\), since \(\sum_v\chi_2(v(v-1))=-1\). Removing the \(u=0,1\) lines gives the exact remaining sum
\[
           -(1+e_p(\alpha)+e_p(-\alpha))g(\alpha)+1+\chi_2(-1).
 \tag{5}
\]
For example at \(\alpha=0\) it is zero for \(p\equiv3\bmod4\). Uniformly it is \(O(\sqrt p)\). Formula (2) and the operator norm again change the ideal word sum by \(O(p^3)\) when the true local profile \(N_{a,b}\) replaces \(p\). Since \(\sum_C\bar m_C^2\ll n^5p^{-6}\) and there are \(O(p)\) bins \(a\) per \(C\), the actual reference contribution is \(O(n^5/p^2)\); the error and stipulated jointly masked holes have already been paid at that same size.

**Remaining gate.** Genuine same-prime positive mass and a cold folded label, by themselves, cannot support a uniform principle supplying a larger-than-natural Jacobi correlation, even allowing legal unary gauges. For the unmodified quadratic word even natural-scale signal need not follow from those facts. An affirmative excess theorem would need a genuinely new \(T/n^5\)-sensitive statistic on the same weights or a globally affordable early prediction, not a normalization change from the literal old port. The construction is deliberately only fifth-scale and logarithmic-prime-scale.

[Finite exact-formula regression](../experiments/check_support_interval_same_prime_hks.js) checks the literal full quadratic formula, all crossed local ratio chart multiplicities with units, the exceptional contact and the sharp finite-field Jacobi scale.

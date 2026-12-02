# Cross-window scalar fourth cuts and an exact alignment control

This is a continuation of the [short-window scalar AP theorem](support-scalar-short-window-ap.md). It does not turn the unconditional scalar fourth on an arbitrary native bank into a sum of single-window fourths.

## 1. A weighted cross-window bound with anchored menus

Keep one fixed integral cubic and \(p\asymp n\), root height \(O(n^2)\), and all true normalized positive lengths in a fixed macroscopic range \(c n\le h\le C n\). Let \(W_p\) be the number of actual ordered chords in a bank, and allow weights of absolute value at most one on them, or different signed roles drawn from that bank. For each anchor \(e_1\), before seeing \(e_3\), supply at most \(J\) rectangles for \(e_3\), each with a horizontal interval of width \(n^\sigma\) and an arbitrary-step scalar AP of at most \(n^\ell\) terms, where \(D^2\sigma+(D+1)\ell<D-4\). Positions, steps and coefficient data may depend on \(e_1\) and \(p\). This is a **union** of allowed targets; multiple incidences can also be counted by adding the \(J\) individual bounds. The degree into actual chords is at most \(n^{o(1)}J(1+n^{\ell/2})\) for every \(e_1\), by the short-window theorem.

For the exact scalar fourth \(k_1+k_2=k_3+k_4\), after choosing admissible \(e_1,e_3\), choose \(e_2\) and then the fourth scalar score is fixed. A nonzero score has at most \(2\tau(|k_4|)\) chord lifts since \(h_4\mid k_4\) and the fixed-\(h_4\) score is a genuine quadratic. The zero score has \(O_P(1)\) lifts on the positive integer domain by eventual injectivity of a fixed cubic. Taking absolute values of the actual weights gives the bound
\[
     \#_{\mathrm{weighted}}\{k_1+k_2=k_3+k_4,\ (h_3,k_3)\text{ allowed by }e_1\}
       \le n^{o(1)} J(1+n^{\ell/2})\,W_p^2 .
\]
It also applies to any other signed slot choices by reflection. If \(W_p\le n^{1+o(1)}\) for \(O(n)\) complementary primes, their total is at most \(n^{3+o(1)}J(1+n^{\ell/2})\). At a conditional same-prime excess of size \(n^{3+\delta}\), any forecast \(J\le n^\kappa\) with \(\kappa+\ell/2<\delta\) is therefore power-small. An example is the joint condition that \(e_3\) lies near an anchor-dependent physical gap and that its true score difference from \(e_1\) belongs to an anchor-dependent short affine progression. This uses the original collision and does not first discard all cross-window terms. It does **not** provide the forecasts.

## 2. A global algebraic-carrier cut on the graph of index versus true gap

Suppose a supplied AP has \(O(n)\) indices, and some actual lifts in the above native bank have pairs \((i,h)\) lying on the union of \(J\) real algebraic plane curves of degree bounded by a fixed \(d_0\). The curves need not have rational or small-height coefficients. A curve of fixed degree is a union of \(O_{d_0}(1)\) coordinate-monotone graph portions plus \(O_{d_0}(1)\) vertical components and exceptional points. To see this, factor and discard multiplicities over \(\mathbb C\). Constant-coordinate lines are immediate. For any other real irreducible factor with a one-dimensional real locus (and hence an absolutely irreducible factor there), remove singular points and points on either coordinate partial derivative's zero set. Neither derivative is identically zero, and Bézout gives \(O_{d_0}(1)\) exceptional points. Their index values partition the real line into intervals. At each such interval the real branches in a compact rectangle are separate smooth graphs over the index axis, with both derivative signs fixed; add intersections with the sides of the rectangle as partition points. Any nonreal conjugate factors can contribute real points only in their finite intersection. The number of branches is bounded by the degree per interval. This proves the claim without any parameter dependence on the curve coefficients.

Take \(H=L=n^\beta\), with any fixed \(\beta<5/91\), using \(D=9\) and rounding down. Every monotone graph portion crosses \(O_{d_0}(n^{1-\beta})\) coarse rectangles in the index-by-gap grid, with a harmless fixed multiplicity at grid boundaries. A constant-index component can be counted using fixed-score divisor thinness, and a constant-length component satisfies the one-column bound block by block. Every intersected coarse rectangle contains at most \(n^{\beta/2+o(1)}\) true lifts by the short-window AP theorem. Thus for every fixed \(c<5/182\),
\[
      \#\{\mathrm{actual\ supplied\ AP\ hits\ on\ these\ curves}\}
                 \ll_{P,d_0,c} J n^{1-c}.
\]
The estimate works across the entire macroscopic horizontal range with no Minkowski sum of all possible windows. The same argument allows nonalgebraic graphs partitionable into a supplied bounded number of monotone sections. There is no implication from AP membership alone that any fixed-degree graph is present.

## 3. Why a direct window orthogonality assertion fails

For the pure cube let \(p\ge101\) be prime, \(h=p-1\), and \(1\le t\le R=\lfloor p/30\rfloor\). Choose \(B=2(20ph+\lfloor p/4\rfloor)\), set \(W_t=B+2t\), and take two true chords of lengths \(ph\) and \(4ph\) with centers (sum of roots) \(2W_t\) and \(W_t\), respectively. Both lengths and centers are even. All roots have size \(O(p^2)\); for \(t\) in the stated range the two windows use disjoint classes modulo \(p\), and each class contains exactly one of the selected endpoint pairs. The classes have residues \(B+2t\) and \(B/2+t\), respectively, which lie in disjoint ranges modulo \(p\). Thus the displayed chords form a true matching on a critical-size set.

Their actual normalized cubic scores are
\[
 k_1(t)=3hW_t^2+p^2h^3/4,\qquad
 k_2(t)=3hW_t^2+16p^2h^3.
\]
They differ by the **same** integer \(63p^2h^3/4\); in particular the two complete scalar difference histograms coincide. For \(s\ne t\),
\(k_1(s)+k_2(t)=k_1(t)+k_2(s)\) gives \(\gg p^2\) ordered mixed collisions with eight distinct true roots. No nontrivial separation of scalar Fourier correlations follows merely from being in two far-apart positive ordinary-length windows.

The fixture is a repeated-length/singular-norm control, well below the superquadratic one-prime residual. It does not refute a saving on the branch with four well-separated lengths. The unresolved next point is to either produce an anchored menu of Section 1 on a substantial portion of that genuinely dispersed branch, or bound non-singular cross-window correlations directly while keeping the full original weights. [Exact regression](../experiments/support_scalar_cross_window_alignment_checks.py) tests the translation and full difference histograms on actual prime matchings.

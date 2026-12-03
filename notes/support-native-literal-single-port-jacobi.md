# Literal one-port B09 Jacobi bounds with a true target score row, and a small-prime probe without averaging shifts

**Proved.** On one genuine target active score row \(D\ne0\), the literal B09 port quotient has only boundedly many arbitrary-source raw pairs per geometric divisor parity class, after an independently payable list of old row exclusions. Its actual second-port gauge admits the same bound. This yields a weighted old-prime Jacobi upper **when the named target row is thick**. Alternatively independent smaller prime banks can probe both literal port factors on a heavy actual first-prime cohort, with no fabricated score bins or shift average. Neither statement gives the untagged old two-port upper at arbitrary sparsity, or a coherent lower for the original operator.

## 1. Literal rational functions, not a discriminant substitute

For a true forward source \((x,y)\) and target \((a,b)\) over the good field \(k=\mathbf F_p\), put
\[
 j=x-y,\quad G=f(x)-f(y),\quad c=G/j^2,\qquad
 R(a,b)=a^2+ab+b^2+\kappa .
\]
As in the [literal crossing audit](support-c08-cross-partition-phase-transport.md), up to the unit source gauge \(j/G\), the original forward quotient is
\[
 F_x(a,b)=\frac{(f(a)-f(x))N_c(a,b)}{B_{x,y}(a,b)},\qquad
 N_c=R(a,b)-c(a-b),\quad
 B_{x,y}=(a-x)R(b,y)-(b-y)R(a,x).                              \tag{1}
\]
The actual second port has the extra factor
\[
 (f(y)-f(b))/(f(x)-f(a)).
\]
This **replaces the vertical factor by \(f(b)-f(y)\)** in (1), still with the original source gauge. The remaining second score reversal \(G_2/D_2\) is a source/target gauge. At the original good \(p\mid t\) it equals \(G_1/D_1\), but this latter simplification is not valid at an independent smaller probe where \(p\mid t\) is not the marked equation. These statements use the actual endpoint reversal and reversal of both chord roles, not a freely chosen Jacobi discriminant.

## 2. Two separate true branches on a fixed target active score curve

Fix a genuine target active score \(D=f(a)-f(b)\ne0\). Its affine cubic is geometrically integral. In coordinates \(q=a-b,m=(a+b)/2\), it is the curve
\[
 q\left(3m^2+q^2/4+\kappa\right)=D,
\]
and \(m^2=D/(3q)-q^2/12-\kappa/3\) has a simple pole at \(q=0\). Its normalization has bounded genus, and the complement of the live affine chart has bounded cardinality before the further fixed-degree row cuts.

**Vertical branch in the first literal port.** Exclude \(f'(x)=0\) and the bounded set of \(x\) with \(f(x)-D\) a critical value of \(f\). At \(a=x\) there are three distinct geometric choices of \(b\), where \(a-x\) is a local parameter. We need one with \(b\ne y\) and \(N_c\ne0\); \(B_{x,y}(x,b)=-(b-y)f'(x)\). The test \(N_c=0\) here is equivalent to \(D=c(x-b)^2\), excluding at most two choices. If \(b=y\) is also on the target curve, then \(D=G\) and it is already one of those two choices. At a surviving point \(F_x\) has simple vanishing. The second port uses the analogous horizontal branch \(b=y\), after excluding \(f'(y)=0\) and critical \(D+f(y)\).

**Moving branch for either port.** The points \(N_c=0\) on the target cubic have \(q^2=D/c\), and on them
\[
 m^2=cq/3-q^2/12-\kappa/3 .
\]
Outside a fixed-degree algebraic exceptional condition in \(x,y,D\), all four geometric points have \(m\ne0\) and nonvanishing \(B_{x,y},f(a)-f(x),f(b)-f(y)\). Both port variants have a simple zero there, because \(N_c=(D-cq^2)/q\) and \(q\) is a local parameter when \(m\ne0\).

The exceptional condition is effective: take the product of norms of these four expressions in the degree-four quotient with \(q^2=D/c\) and \(m^2=cq/3-q^2/12-\kappa/3\), multiply away the bounded-degree denominators, and test that the norm is nonzero. For fixed \(x,D\ne0\), no component over the generic \(y\) can identically violate it. At any place above \(y=\infty\), \(c\sim-y\), \(q\) has size \(y^{-1/2}\), and \(m,a,b\) have size \(y^{1/4}\), with nonzero leading coefficients. The term \((a-x)R(b,y)\) has pole order corresponding to \(y^{9/4}\), whereas \((b-y)R(a,x)\) has order \(y^{3/2}\); both score factors are nonzero by their different leading orders. These are valuations of algebraic functions, not a real estimate. Hence at most \(O(1)\) actual \(y\) are exceptional for each fixed \(x,D\). Conversely, for fixed live \(x,y\) with \(c\ne0\), send \(D\) to infinity. Then \(q\) has size \(D^{1/2}\), \(m/q\) tends to one of the two nonzero square roots of \(-1/12\), and \(a,b,a-b\) all have size \(q\). The leading term of \(B_{x,y}\) is \(ab(b-a)\), so the same norm polynomial is nontrivial in \(D\). There are \(O(1)\) exceptional true \(D\) for each source. The two simple-branch proofs use only characteristic \(>3\); finitely many small primes can be discarded.

A fixed geometric divisor parity class therefore has only \(O(1)\) source raw pairs. Its support contains the row's own simple vertical (or horizontal) branch; that point is among at most a fixed number in the prescribed support, and its first (or second) coordinate recovers \(x\) (or \(y\)). Its own simple moving branch gives \(c=D/q^2\) from another point in the same fixed support. After fixing one source root and \(c\), the ratio \(R(x,y)/(x-y)=c\) is a quadratic equation in the other root. The support size is bounded by rational function degree on the cubic, not by the source set size. This proof neither assumes all rows share a source score nor treats two geometrically equivalent rational divisors as distinct merely because their raw score differs.

## 3. The shared old-prime literal upper with exact weight placement

Let \(F_i\) denote either one literal variant with arbitrary deterministic complex input coefficients \(a_i\), folded by true source raw residue pair. On a fixed target \(D\)-curve, every genuine geometric square product of a \(2k\)-tuple of rows has even valuation at every geometric point. Model those parities by independent uniform signs per point. Distinct parity classes give orthogonal sign monomials, each of bounded degree, with the bounded row multiplicity just proved. The [weighted Walsh argument of the raw-endpoint Jacobi sieve](support-raw-endpoint-chaos-offset-jacobi-sieve.md) gives
\[
 \sum_{d\text{ of active score }D}
       \left|\sum_i a_i\chi_p(F_i(d))\right|^{2k}
 \ll_k p\|a\|_2^{2k}+\sqrt p\|a\|_1^{2k}.                       \tag{2}
\]
For a nontrivial geometric parity product use quadratic Weil on the normalized cubic with bounded conductor, including the finite restored chart holes of each tuple. A parity-trivial function need not itself be a square on a positive-genus base; the Walsh construction counts it as a **positive upper** for the square part, so no converse or genus-zero claim is needed. Ordinary fixed-degree one-port live flags delete at most boundedly many target points per row, or discard the entire row if its scalar \(G-D\) is zero and that edge flag is required. This does not authorize arbitrary extra edge masks.

On the genuine old fixed-carry corpus with globally raw-injective first-prime support, a specified raw port pair fixes both physical roots. The other pair's score is then fixed as an exact nonzero binary difference (or a binary sum if the physical role is recut), with divisor multiplicity \(M^{o(1)}\). Thus the weight folded on any one raw residue pair is at most \(b_*:=M^{o(1)}\max_i b_i\); the old reciprocal pads have not been replaced by new row populations. Let the total source weight be \(B_S\); let \(B_D\) be the true target weight in the named active row. For the corresponding separable port matrix, input \(u\) has \(\|a\|_2\le\sqrt{b_*}\|u\|\), \(\|a\|_1\le\sqrt{B_S}\|u\|\). Applying weighted Hölder to (2) gives
\[
 \|M_D\|_{\rm op}^2
 \ll_k B_S B_D
 \left[
   \left(\frac{p b_*}{B_D}\right)^{1/k}\frac{b_*}{B_S}
   +\left(\frac{\sqrt p b_*}{B_D}\right)^{1/k}
 \right].                                                       \tag{3}
\]
Here a fixed target \(D\) has weight \(n^{-2+o(1)}\) or less under the original pads, as in the [literal untagged two-port audit](support-native-literal-q-untagged-relative-fourth-root-scale.md). The source exceptions above cost \(O(p)b_*\) per \(D\) and, except the fixed critical-root pre-cut, only \(O(1)\) native \(D\)'s per source. Thus their separable-envelope Schur cost is the geometric mean of the old forward and backward weighted degrees; it does not multiply (3) by a plane count. In (3) the terms displayed apply to the retained live rows; any restored error is charged separately by that Schur estimate.

One gains on rows with \(B_D/b_*>p^{1/2+\epsilon}\) and on a genuine thick source. A single deterministic actual source vector may be used over disjoint true target \(D\)'s, summing \(\|M_Du\|^2\) without a triangle cost. But on an original merely \(n^{1+\eta}\)-sized source the typical active row can have only \(n^\eta\) physical records. Neither (2) nor a free completion makes such thin target rows satisfy the threshold. Also the second full port cannot be a deterministic vertex gauge as its variables co-vary on both sides. The [actual corrected-sign obstruction](support-corrected-moment-literal-q-gauge-obstruction.md) excludes replacing it by a universal function of the corrected moment sign bits.

## 4. No-shift alternative on a genuinely thick source at independent small primes

Prior to any late canonical q mask, on an actual fixed-\((p,t)\) cohort of \(N\ge n^{1+\eta}\) vertices, the [weighted two-dimensional inverse sieve](support-native-small-q-weighted-inverse-sieve-and-separable-upper.md) applies to the true raw coordinates of **either actual port**. Fixing those two roots fixes the opposite exact nonzero chord score, giving the same \(d\,n^{1+o(1)}/N\) curve-mass bound for a degree \(d\) polynomial on \(A^2\). Take auxiliary \(r\asymp n^\gamma\), \(\gamma\ll\eta\), and fold actual old weights with maximum \(W/r^{2-\sigma}\) per port raw residue type.

Over the entire raw target pair plane at \(r\), a first-port coefficient row with \(f'(x)\ne0\) has the simple vertical branch \(a=x\) when \(b\) lies outside a bounded list. Indeed \(B_{x,y}(x,b)=-(b-y)f'(x)\), and \(N_c\) remains a genuine quadratic in \(b\). For every different row with \(f(x')\ne f(x)\), the branch cannot be canceled except at finitely many \(b\): its own numerator has no fixed vertical factor there, \(N_{c'}\) is monic in \(b^2\), and \(B_{x',y'}(x,b)\) has nonzero \(b^2\)-coefficient \(x-x'\). Completing first in \(a\) and summing in \(b\) gives a Gram coefficient \(O(r^{3/2})\) outside \(O(r)\) exceptional rows with \(f(x')=f(x)\), where the bound \(O(r^2)\) suffices. For the second port use the horizontal branch and swap the two completion coordinates. Thus raw \(\|K\|_{S_4}^4\ll r^7\) and raw \(\|K\|_{\rm op}^2\ll r^{7/2}\). Standard fixed-degree **single-port** flags delete only boundedly many \(a\)'s at each completed \(b\), except for boundedly many bad \(b\), or fixed row/column exclusions; no arbitrary late old edge mask is presumed.

Folding these matrices with the genuine weight caps gives \(\|M\|_{S_4}^4\ll W^4r^{-1+4\sigma}\) and \(\|M\|_{\rm op}^2\ll W^2r^{-1/2+2\sigma}\). Two disjoint smaller banks may test one **actual literal** port each: condition on the first pair's true residues (at most \(O(r_1^2)\) cells), discard light cells, and run the second inverse sieve on the other physical port within each surviving conditional cohort, as in the [nested true two-colour lemma](support-native-two-prime-weighted-discriminant-folding.md). Choose \(\gamma_1+\gamma_2<\eta/20\), so all conditional curve-mass inputs remain valid. The joint cap is \(W/(r_1r_2)^{2-\sigma}\), the weighted raw operator folds into a compression of the **tensor** of the two literal kernels at their separate primes, and these same bounds hold with \(r_1r_2\) in place of \(r\). One uses the true second gauge at its own prime, with its true \(G_2/D_2\). This adds no fabricated score bins and does not average free shifts. It also does **not** insert both factors at the same original \(p\), or identify the new two-prime phase with the old \(Q\) character. The scalar target remains open.

[Finite regression](../experiments/check_support_native_literal_single_port_jacobi.js) checks the exact gauge cancellation, genuine \(N_c\) closure condition, and four-branch exceptional norm on three fields (pure and non-pure). The counts test algebra and liveliness, not an asymptotic signed lower.

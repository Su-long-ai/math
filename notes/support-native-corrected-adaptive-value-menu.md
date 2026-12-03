# An old-prime adaptive menu bound for the corrected quartic value

**Proved.** At the original first prime, the corrected quartic value itself (not just its splitting sign) has a Fourier-small nonprincipal additive transform. This controls **source-adaptive actual value menus**, with arbitrary old complex phases or later edge exclusions on the menu-restricted submatrix. It doubles the useful menu exponent from the immediate one-value geometric degree estimate. It also supplies a stacked operator bound when an already existing output direct sum partitions each source's targets into short menus. It does not show that the original generic B09 output possesses that coarse menu structure.

## 1. All additive frequencies of the genuine corrected value

Keep the exact normalization from the [old native planar signs](support-original-first-prime-corrected-discriminant-planar-convolution.md),
\[
  \Lambda(l,y)=(l^2+2\kappa)^2+3y^2
\]
on the difference of the two actual binary ordinary-moment vectors. Thus \(\Lambda=12(K+hL/3)+4\kappa^2\) with the *corrected* resultant at unequal raw scores. For any \(\zeta\ne0\) and \(p>3\), the complete additive Fourier transform of \(K_\zeta(l,y)=e_p(\zeta\Lambda(l,y))\) factors:
\[
 \widehat K_\zeta(\alpha,\beta)
 =\sum_l e_p(\zeta(l^2+2\kappa)^2+\alpha l)
    \sum_y e_p(3\zeta y^2+\beta y).
\]
The second sum is a complete Gauss sum of absolute value \(\sqrt p\); the first is a nondegenerate univariate quartic additive sum of absolute value at most \(3\sqrt p\) by the polynomial Weil bound. Hence the ambient convolution norm is at most \(3p\), for all \(\kappa\), without a separate torus calculation or any choice of new prime.

On actual old shores in the fixed-\((p,t)\) cell let weights be \(b_i,c_j\), totals \(W_S,W_T\), and let \(B_S,B_T\) be the maximum folded weights per actual ordinary-moment residue type on either shore. The original raw-injective support and exact opposite score divisor lift give \(B_S,B_T\le M^{o(1)}\max(b_i,c_j)\) on the valid chart, precisely as in the old native planar note. (With asymmetric weights take the respective maxima.) Write
\[
 T_\zeta(i,j)=\sqrt{b_i c_j}\,e_p(\zeta\Lambda_{ij}).
\]
Physical lifting and aggregation give \(\|T_\zeta\|\le3p\sqrt{B_SB_T}\) for \(\zeta\ne0\), whereas \(T_0\) is rank one with norm \(\sqrt{W_SW_T}\). Both statements hold for arbitrary deterministic input vector and original separately selected vertex sets.

## 2. A source-adaptive menu operator, even with an arbitrary original phase on it

For each true source \(i\) let \(\mathcal M_i\subset\mathbf F_p\) be any menu with \(|\mathcal M_i|\le L\). It may be chosen adaptively with full knowledge of the old physical source, prime and data; the same finite menu must be used for that source, not changed across its possible target entries. Define
\[
 A(i,j)=\sqrt{b_i c_j}\,{\bf1}_{\Lambda_{ij}\in\mathcal M_i}.
\]
For the **same** arbitrary actual vector \(v\), resolve the output at each source by the exact folded value \(u\):
\[
 H_{i,u}(v)=\sqrt{b_i}\sum_{\Lambda_{ij}=u}\sqrt{c_j}\,v_j.
\]
Cauchy first in the menu and then genuine additive Parseval give
\[
 \|A v\|^2\le L\sum_{i,u}|H_{i,u}(v)|^2
   =\frac Lp\sum_{\zeta\in\mathbf F_p}\|T_\zeta v\|^2
   \le L\big(W_SW_T/p+9p^2B_SB_T\big)\|v\|^2 .                   \tag{1}
\]
There is no triangle sum over the \(p\) possible values or Fourier labels. Moreover (1) applies to **every complex matrix \(E\) with \(|E_{ij}|\le A(i,j)\)**: pointwise \(|Ev|\le A|v|\). Thus the original literal H/Q phase and old late mask may be completely arbitrary *inside this already identified short-menu sector*; this is a domination bound on a positive short-menu matrix, not the false claim that an arbitrary phase preserves the planar convolution norm.

On comparable old first-prime shores of size \(N_t\), the usual \(n^{-3+o(1)}\) pad gives \(p\sqrt{B_SB_T}/\sqrt{W_SW_T}\ll n^{o(1)}p/N_t\). Relative to the positive mass \(W_SW_T\), the menu sector occupies at most
\[
 O\!\left(\sqrt{L/p}+\sqrt L\, n^{o(1)}p/N_t\right).
\]
At \(N_t\ge n^{1+\eta}\), any \(L\le n^{\min(1,2\eta)-\epsilon}\) is paid with a fixed-power gain. The immediate bound for \(L\) values from \(O(p)\) points per level loses \(L\), not \(\sqrt L\), in the sparse regime. Exact integer value menus also satisfy this implication after reduction. It applies to the affine \(K^\dagger\) values, and to the nonsingular rational \(j\)-value of the same quartic: each named \(j\) specifies at most three \(\Lambda\)'s by its cubic numerator and quadratic denominator. It does not replace \(\Lambda\) by the literal B09 Q (their gauge obstruction is [here](support-corrected-moment-literal-q-gauge-obstruction.md)).

## 3. A genuine physical stack, and the limitation of current B09 slices

More generally suppose the actual edges are partitioned into slices \(\sigma\), and for each original source \(i\) the genuine targets in **one** slice expose at most \(L\) values of \(\Lambda_{ij}\). The menus may differ for every \((i,\sigma)\) and there is no bound on the number of slices. For arbitrary complex amplitudes inside the same old envelope, let \(E_\sigma\) be the corresponding slice matrix. Pointwise Cauchy in each short menu and positive disjointness within each true value give
\[
 \sum_\sigma\|E_\sigma v\|^2
 \le L\sum_{i,u}|H_{i,u}(|v|)|^2
 \le L( W_SW_T/p+9p^2 B_SB_T)\|v\|^2 .                          \tag{2}
\]
This applies to an actual direct-sum **output** in \((i,\sigma)\), not to the coherent sum \(\sum_\sigma E_\sigma v\). A bounded physical multiplicity may be separately charged, but one cannot obtain a new independent copy of the input per slice at no cost.

For clarity, one existing **too fine** old B09 slice does supply menus, but that fact alone is not useful. Fix the actual complete source \(r=(x,y;x',y')\) of the [first-pair covariance](https://github.com/Su-long-ai/math/blob/research/aux-b09-anchored-conic-incidence/auxiliary/B09/checkpoint-11-two-pairing-prime-transport.md) and the first active residue \(\delta\) and cofactor sum \(S_+\). Then \(D=f(u)-f(v)\bmod p=g-\delta\) on the true target first port \((u,v)\), with \(D\ne0\). On its genuine integral cubic
\[
 q(3m^2+q^2/4+\kappa)=D,\quad q=u-v,\quad m=(u+v)/2,
\]
the first B09 cofactor sum, up to its fixed leading normalization, is
\[
 S_+=(x-v)(y-u)(x+v-y-u)
   =(j-q)\left[(X-m)^2-(j+q)^2/4\right],
 \quad j=x-y,\ X=(x+y)/2.
\]
At the place \(q\to0\), \(m^2\sim D/(3q)\), so this polynomial has a genuine pole since \(j\ne0\). It is nonconstant on the cubic, and the fiber has at most nine isolated affine intersections. Old raw injectivity reads those physical \((u,v)\), then the true exact carry fixes the opposite exact score with divisor-many lifts. Thus **the whole target** is already \(O(M^{o(1)})\) in this source/slice, not just \(\Lambda\). The direct \(O(M^{o(1)} W_S\max_j c_j)\) squared stacked bound on that fine output is better than (2) in the small-excess regime. A useful splice would require an already present **coarser** label carrying \(\Lambda\) without fixing almost every target, or a genuinely supported short adaptive menu in a coherent class; it is not justified merely by the old phase-slice refinement or by quoting the atomwise Bessel norm as a stacked output. No scalar closure follows here.

## 4. Simultaneous original-small-place patterns and the multiplicative scope

For the two [independent true small-probe banks](support-native-two-prime-weighted-discriminant-folding.md), write \(R=q_+q_-\). In a symmetric heavy cell, put \(W_C=\sum_{J_i\bmod R=C}b_i\), \(\mathcal B=\sum_C W_C^2\). Applying the positive menu argument separately at each true CRT score cell and Cauchy once over cells costs
\[
 \sqrt{L W\left(\sum_C W_C^3/p+9p^2 B_*^2W\right)} ,
\]
where here \(B_*\) is the **old-p** folded cap, and \(W=\sum b_i\) at the original first-prime cell. Every additional positive pattern or late mask is a subset for this bound; no Schur multiplier cost is needed merely to price its positive bad-menu mass. If \(W_C\ll W/R^{1-\sigma}\) and \(\mathcal B\gg W^2/R\) from the small-prime cap, the relative cost is
\[
 O\left(\sqrt L\,[R^\sigma/\sqrt p+ RpB_*/W]\right).
\]
This permits arbitrary menus chosen separately for every true small-prime choice. If instead the source menus were chosen independently of the auxiliary primes (for example using just the original \(p,t\) and physical source), summing over both small banks eliminates any fixed power of this \(R\) loss: each true nonzero integer \(h\) has only \(O(1)\) divisor pairs in those polynomial-size blocks, while the total good Cartesian supply across the pair bank is \(\gg W^2/\log^2n\). For a specific signed-pattern subgraph one needs its genuine positive lower on those same cells; no pattern survival follows merely from the menu upper.

There is also a uniform *one-value* Mellin variant on \(\Lambda-c\) for all nontrivial multiplicative characters \(\psi\), with \(c\ne0\) or \(c=\kappa=0\). For an additive frequency \((\alpha,\beta)\) with \(\beta\ne0\), expand \(\psi\) by its nonzero Gauss sum, and complete the \(y\)-square. The toric transform from the old quadratic proof is unchanged except for the Kummer factor \((\chi_2\bar\psi)(v)\), and the prefactor has modulus one. The same Newton faces verified there give \(O(p)\) by [Lei Fu, *Twisted Exponential Sums*, arXiv:math/0607164v2, Corollary 0.2](https://arxiv.org/pdf/math/0607164). For \(\beta=0\), if \(\omega=\chi_2\bar\psi\) is principal, the direct quadratic calculation applies. Otherwise the transform is a unit times \(\sqrt p\) times the single-variable character sum of \(\bar\omega((l^2+2\kappa)^2-c)e_p(\alpha l)\). For \(c\ne0\) a simple geometric root of the quartic gives \(O(\sqrt p)\). In the pure case the only exception is order-four \(\psi\) and \((\alpha,\beta)=(0,0)\): its total really has modulus \((p-1)\sqrt p\). This is a single constant Fourier mode, so after subtracting the exact mean the kernel still has \(O(p)\) convolution norm. At primes \(p\equiv3\bmod4\) these two order-four characters are absent. This is not the two-value/two-shore Mellin product of two independent translates; the additive value histogram above avoids any such assumption.

[Exact check and finite spectral replay](../experiments/check_support_native_corrected_adaptive_value_menu.js) verifies the raw additive separation, the nonprincipal Mellin cases and the genuine pure quartic exception, and the same-weight conditional histogram identity under a sample nonseparable type-selector. The unrestricted scalar eighth remains open.

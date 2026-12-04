# No-displacement-loss ordinary Fourier cut from both true domino holes

**Status.** Proved on the actual parallel private three-transition word. Gives a genuine nonprincipal **ordinary score Fourier** supplier with no further sum-over-displacement loss, for the same selected pairs and original weights. It does not give a gain over the one-word hard \(R\) scale, a native B09 supplier, or the scalar eighth.

## 1. Keep the exact integer holes and the weights before projecting

Use the [two-row induced domino](https://github.com/Su-long-ai/math/blob/57ae727e/notes/support-general-private-necklace-induced-domino-hard-hard-rectangles.md) and [original parallel chain pairs](https://github.com/Su-long-ai/math/blob/57ae727e/notes/integrator-parallel-full-label-common-level-bundles.md). Let \(r(s)\) be the full number of actual ordered witness root pairs at the nonzero integer score \(s\), and set \(r(0)=0\). Put \(L=\|r\|_\infty=M^{o(1)}\). Write the fixed true increment word as \((a,b,c)\), to distinguish \(a\) from the actual input root set. Of its \(K\) selected canonical true chains let \(N(d)\) start at exact integer score \(d\).

Extend the integer sequence \(w(d)=r(d)r(d+a)\) by zero. Every selected \(d\) has \(w(d)>0\), and the two propagated full-support holes imply
\[
 w(d+b)=w(d+c)=0.
\]
The first uses \(r(d+b)=0\); the second uses \(r(d+a+c)=0\), not a supposed hole at \(d+c\). Define \((D_e w)(d)=w(d)-w(d+e)\). On the selected \(d\),
\[
 x_1(d):=(D_b w)(d)=w(d),\qquad
 x_2(d):=(D_bD_c w)(d)=w(d)+w(d+b+c)\ge w(d).
\tag{1}
\]
In both cases \(N(d)\le L^2w(d)\) by paying the other two actual positions. Zero scores, the original root-private restriction and all extra inherited masks stay deleted throughout.

Let \(a_{ij}\) be the original nonnegative weight on the ordered pair of true chains \(i,j\), including any authentic restriction (which may depend on the entire pair, not just the two first scores). For \(N(d)N(d')>0\) take \(A_{dd'}\) to be the mean of these very weights over the two chain lists; set it to zero otherwise. This is only exact aggregation, not a replacement by a different row weight. Write
\[
 h_\nu(d)=\frac{N(d)}{x_\nu(d)} \quad(N(d)>0),\quad h_\nu(d)=0\ \text{otherwise},
 \qquad T_\nu(d,d')=h_\nu(d)A_{dd'}h_\nu(d').
\]
Both \(h_\nu\le L^2\) and \(\sum_d h_\nu(d)^2\le L^2K\) follow from (1), \(N\le L^2w\), and the integer \(w\ge1\) on the support. In particular, retaining **all** allowed displacements \(\Delta=d'-d\) without counting how many they are,
\[
 \boxed{\quad \sum_{ij} a_{ij}=\langle x_\nu,T_\nu x_\nu\rangle
 \le\|T_\nu\|_{2\to2}\int_{\mathbb T}
   |1-e(b\theta)|^2 |1-e(c\theta)|^{2(\nu-1)}
   |\widehat w(\theta)|^2\,d\theta. \quad}
\tag{2}
\]
The equality is literal; it also works for complex \(a_{ij}\) if an absolute value is placed on the left of the inequality. The double difference uses \(h_2\); using \(h_1\) there gives a one-sided inequality for nonnegative weights, not equality. The integral has both indicated resonances killed, on the ordinary Fourier transform of the **integer score** sequence.

If \(a_{ij}\le \alpha\), the positive entrywise rank-one envelope gives \(\|T_\nu\|\le\alpha\sum h_\nu^2\le\alpha L^2 K\). If the original mask requires \(p\mid d'-d\) at a specified actual prime \(p\), it improves to
\[
 \|T_\nu\|\le\alpha\max_{\rho\bmod p}\sum_{d\equiv\rho(p)} h_\nu(d)^2 .
\tag{3}
\]
This is a block decomposition of the **pair-weight matrix in the integer variables**. No fold of \(x_\nu\) modulo \(p\) has been made. A nonzero-displacement restriction, actual p-labeling or additional edge-specific original mask only zeros entries of the rank-one envelopes. The identity works for a fixed displacement too, but (2) pays no extra factor for summing them. For example, unit weights on all allowed private pairs give \(K^2-O(KnM^{o(1)})\), hence lower \(\gg K/L^2\) if \(K\gg n^{1+\eta}\).

## 2. Exact covariance at one displacement and the remaining scale

Write \(R(\Delta)=\sum_d w(d)w(d+\Delta)=\mathcal R(a,\Delta)\), the original hard-hard rectangle correlation. The full, unmasked ordinary Fourier covariance satisfies
\[
 \sum_d x_1(d)x_1(d+\Delta)=2R(\Delta)-R(\Delta+b)-R(\Delta-b).
\tag{4}
\]
For \(x_2\) it equals
\[
 4R(\Delta)-2\sum_{e\in\{b,-b,c,-c\}} R(\Delta+e)
   +\sum_{s,t\in\{\pm1\}} R(\Delta+sb+tc).
\tag{5}
\]
These identities follow by expanding the autocorrelations, equivalently by Fourier insertion of the multipliers from (2) before applying the \(\Delta\) coefficient. Selected actual domino terms are nonnegative, but (4) without the actual mask need not dominate them: the rest has no fixed sign. A sufficient additional input for a *positive unmasked* coefficient of order \(R(\Delta)\) is \(R(\Delta+b)+R(\Delta-b)\le (2-\tau)R(\Delta)\) for fixed \(\tau>0\); neither exact hole asserts that soft-neighbour estimate.

An exact regression below in §3 also gives both coefficients (4) and (5) **negative on the very same actual displacement** despite positive private domino contributions and all required holes. In particular their nonnegativity is not implied by real cubic input alone.

Unconditionally
\[
 \int |1-e(b\theta)|^2|1-e(c\theta)|^{2(\nu-1)}
       |\widehat w(\theta)|^2\,d\theta
 \le4^\nu\|w\|_2^2 \le4^\nu L^2 R_a,
 \qquad R_a=\sum_d r(d)r(d+a).
\tag{6}
\]
Thus (2) is a source-preserving nonprincipal lower at the existing \(K\) vs. \(R_a\) one-word scale, not a new upper or an \(n^{-1}\) global improvement. The envelope for unit pair weights is of order at most \(K M^{o(1)}\), not constant: even for an ideal complete outer square a unit vector comparison cannot gain another factor of \(K\) for free. With numerous cubic words, either a proof of a new upper for the indicated **weighted** ordinary covariance or cancellation of actual shared masks across words is still needed. The fact that \(\theta=0\) (and the other exact resonances) vanishes does not by itself control its complement.

## 3. A genuine native folding obstruction, with the same old displacement

The [integer regression](../experiments/check_domino_hole_fourier_native_alias.mjs) verifies two full-induced, private, positive-input \(C_6\) necklaces for \(f(x)=x^3-3x\), on one ambient root set. Their three-transition prefixes carry \((a,b,c)=(-9180,-24192,-8300)\), starts \(d_0=-28816,d_1=44176\), and the same nonzero \(\Delta=72992=32p\), \(p=2281\). The sixteen prefix witness roots are globally private. All of the original prefix holes, and indeed all six skipped nonzero corners of the two full cycles, are checked in the full ambient difference support, even after adjoining the two additional genuine roots \(4429,5404\).

For the native common-level **four-record bundle** take the physical bank consisting of its sixteen original roots, \(3,21\), and those two added roots. The raw and polynomial score maps on both signs of this bank are injective mod \(p\); we do not need the native bank to contain the other unused full-necklace anchors. The actual ambient holes persist on that bank. In either the full ambient root set or this native bank, let \(w_a(s)=r(s)r(s+a)\) for that root set and \(\bar w_a(\rho)=\sum_{s\equiv\rho(p)}w_a(s)\). These are **first form the exact product, then fold**; no extra alias from taking the product of folded marginals is used. Both starts have residue \(837\), with \(w_a(d_i)=1\) and \(w_a(d_i+b)=0\). Yet
\[
 \bar w_a(837)=\bar w_a(1736)=2,\qquad
 \overline{D_b w_a}(837)=0.
\]
The two actual lifts \(-157814153854,86879432284\), each with weight 1, fill the shifted residue \(1736\). Each lift is one of the exact shared-endpoint translations generated by the actual secant \(f(3)-f(21)=a\); neither is equal to either of the missing scores. In particular the localized native additive projection at these positive start residues is zero, while the selected two-row integer derivative product is 1. This is an obstruction to replacing (2) by the naive native residue fold even with the same true \(p\mid\Delta\) and clean bank. It is not an assertion that the total mod-\(p\) derivative norm vanishes, a counterexample to a global averaged sampling theorem, or a hard-dyad construction. The \(H,Q\) phase in B09 is yet another actual action, not \(\theta\) in (2).

On this same full ambient set the two unmasked covariances (4) and (5) actually have **negative** coefficients at the old \(\Delta=72992\). In order
\[
\begin{array}{c|rrrrrrrrr}
 h & \Delta & \Delta+b & \Delta-b & \Delta+c & \Delta-c &
  \Delta+b+c & \Delta+b-c & \Delta-b+c & \Delta-b-c\\ \hline
 R(h)& 4&8&2&0&2&4&0&0&0 .
\end{array}
\]
Thus (4) is \(-2\) and (5) is \(-4\), while the two actual localized derivative products are both 1. The ten ordinary roots
\(\{2,7,8,18,19,25,43,49,50,54\}\) in the ambient set supply the offending off-shift correlations and lie in \([2,90]\); their inclusion does not create a missing corner, which is checked in the full resulting input. The regression anchors all counts in actual cubic differences. This refutes a pointwise unmasked-covariance lower, not an averaged theorem that proves some true soft-neighbour mass.

**Successor.** A useful extension would require a comparison for the selected old weighted \(T_\nu\) and the same projected long B09 action; neither an unconditioned modulus average nor a new stand-alone nonprincipal projector meets that requirement. Alternatively prove a true soft-neighbour condition in (4) on enough actual same-word mass, without deriving availability from abstract holes alone.

# Original private turns cannot host the single-state all-frequency Gram

**Status: proved native mate rigidity, an exact original private-cycle placement obstruction, and the bank-wide zero-potential cut at the raw fifth scale.** Complements the [weighted half-trace receiver](support-weighted-alternating-twisted-half-trace.md). The unrestricted scalar eighth remains OPEN. In particular this does not rule out an actual **aggregate** mixed-state switch or a suitably correlated two-cycle source.

## 1. The full Gram relation fixes the score mate of each supplied physical root

Use one original root-scale mark \(p\) on the bank-first globally signed root/**score**-injective tail; the score injectivity is important for the exact zero statements below. Write a true same-row state \(e=((x,y),(x',y'))\) and its pair partition
\[
 U(e)=(x,y'),\qquad V(e)=(y,x'),\qquad
 T(a,b)=P(a)+P(b),\quad \Phi(a,b)=\phi(a)+\phi(b),
 \quad \phi(a)=3a_3a^2+2a_2a .
\]
For the opposite convention \(U,V\) can be swapped; they are still disjoint pairs of the same four roots. The genuine full-frequency C01 \((\gamma,r,s)\) Gram relation, across all crossed rows and scalings, has
\[
 T(U(e))=T(V(e))=T(U(f))=T(V(f))=C\pmod p
\]
and equal products \(\Phi(U)\Phi(V)=\Pi\pmod p\). The following is a consequence of the common \(C\) alone:

* If the two states share an actual root \(z\), its actual pair mate in either state has score \(C-P(z)\bmod p\). The original score-injective mask makes that mate identical in the two states. Thus a shared root is always a shared physical **alternate pair**; in particular intersections of exactly one or three roots are impossible on the all-distinct four-root chart.
* If two shared roots belong to different alternate pairs of one state, both of their mates are fixed and the two states use the same four physical roots, with at most the finite role orderings.
* With one prescribed root and \(\Pi\ne0\), fixing \(C,\Pi\) allows at most an absolute number of physical opposite states: the root's mate is fixed, so its nonzero potential is fixed, and the other pair has prescribed score and potential, giving the usual at-most-six residue pairs. Root injection suffices for this \(O_P(1)\) upper even without score injection (the first mate then has up to three choices). At fixed **same literal nonzero level** \(t\), knowing the full shared alternate pair also fixes the other pair's exact integer score, with the appropriate sign/orientation, so the usual binary divisor bound works even for \(\Pi=0\) on the nonzero opposite score chart.

Thus if an actual non-diagonal closure in a different source really shares a physical side vertex, its relative Schur norm is naturally controlled by the retained star fractions, not by the old unanchored \(O(n)\) degree. Indeed, if \(K(e,f)=\sqrt{b_e b_f}\,u(e,f)\) on such a relation, \(|u|\le1\), and the common side is \(X\), then \(\mathscr D_X^{-1/2}K\mathscr D_X^{-1/2}\) has entries bounded by
\[
 \sqrt{\frac{b_e}{d_X(X(e))}\frac{b_f}{d_X(X(f))}};
\]
the two absolute degree bounds give \(O_P(\sup_e b_e/d_X(X(e)))\) in the nonzero-product case. On a comparable original-row dyad with true minimum star degree \(n^\eta\), the [replacement bound](support-weighted-alternating-twisted-half-trace.md) would give \(M^{o(1)}n^{-\eta+3/(2k)}\) if the actual source has this closure. The next section explains why a single old private turn does **not**.

## 2. Exact consequence for one original private weighted cycle

In the original simple private graph the two graph roots are the chosen chord slots and the other two roots are its endpoint-private witness. Adjacent distinct edges have exactly one shared graph root. All six other slots are distinct, as required by the real private necklacing. Therefore the full-frequency native single-state Gram kernel is identically zero between these adjacent states, independent of its phase or the product \(\Pi\).

A same-root re-pairing of the two adjacent records cannot make this a live two-state Gram closure while keeping the original eight slots: only one raw root is repeated. If both its occurrences are placed in one output state, that state is not all-distinct. Otherwise the two new states share exactly one root and the mate obstruction applies. This does not use a conjecture about density, nor estimates on denominators.

The **extra insertion** version on a closed single original cycle also has to be typed: the ordinary fully closed \(2k\)-turn walk has already returned to its initial physical edge. An inserted single-state Gram there is diagonal (a constant-size exact same-root fibre if orientations are retained) and, with the native counting-space kernel \(\sqrt{b_e b_f}\), inserts another copy of its distinguished weight. It is not the old single-cycle product unless a real scalar identity supplies that additional atom or its normalization. Dropping the return condition instead gives a genuine open \(2k\)-turn path before using the external Gram, with a different physical endpoint equation. The [intercycle marginal theorem](https://github.com/Su-long-ai/math/blob/3591c10c/notes/bank-raw-bin-and-intercycle-gram-marginal.md) separately treats independent product pairs; it neither imposes nor rules out a correlated intercycle kernel.

The exact surviving placement possibilities are genuinely distinct states **without** shared roots, states sharing a full actual alternate pair in a carrier that supplies it, or a higher aggregate projector like the real mixed-row ladder switch. In the latter the aggregates, not the four individual pair scores of the two physical graph edges, are equal; it is outside this obstruction. No polarity or original-weight change turns these into a private adjacent replacement.

## 3. The potential-zero axis is globally paid even for the bank raw excess

On one original native score row \(g\), fix a true chord \(c=(x,y)\). If \(\Phi(x,y')=0\bmod p\), at most two actual \(y'\) are possible by the quadratic residue equation and root injection. Once \(y'\) is specified, \(c'=(x',y')\) in the same original row gives \(P(x')\equiv g+P(y')\bmod p\), with at most three possibilities. The other alternate pair is symmetric. Thus \(\sum_t A_t^{0}\le 12p\) with the **ambient original** \(1/N_g\), without moving any charge to a different row.

More importantly the same axis is globally fifth-scale for the raw marked bank:
\[
 \sum_{p,t\ne0}R^{0}_{p,t}\ll M^{o(1)}n^3.
\]
Expose the actual \(x,y,y'\). If the integer \(\Phi(x,y')\ne0\), \(p\) is attached by its divisors and the remaining \(x'\) has at most three choices on the exact bank support. The factors have polynomial height. If \(\Phi(x,y')=0\) as an integer, then
\[
 (3a_3x+a_2)^2+(3a_3y'+a_2)^2=2a_2^2
\]
has only \(M^{o(1)}\) ordered integer solutions (when \(a_2=0\) it is a point). Choose the remaining two actual roots, then attach the native bank prime by the true nonzero \(t\). Repeat for the other alternate pair. Using the original divisor bound \(\sup_t R_t\ll M^{o(1)}n^2\) on this same live chart, the square mass discarded is at most
\[
 2(\sup_t R_t)\sum_{p,t}R^{0}_{p,t}\ll M^{o(1)}n^5 .
\]
Thus a fixed-power excess in the bank can be pretrimmed to \(\Pi\ne0\) while keeping the original masked positive lower. This does not produce the missing centered signed comparison.

## 4. Two literal tests

The [exact two-case regression](../experiments/support_original_private_turn_native_gram.py) checks the original \(p=173\) path \((12,133,10)\) with witness chords \((2,29),(30,37)\). At its true \(t=-2375290\), the two adjacent graph records share only 133 and have distinct native alternate sums \(6,147\). It also checks actual unanchored native Gram states \((38,6;27,12)\), \((33,43;17,44)\) modulo 107, with disjoint physical roots at true \(t=36701\), common alternate score 104, nonzero product 13, and valid common scaling 40. Thus this is an obstruction to the *private local turn*, not the assertion that the native Gram has no off-diagonal physical support at all.

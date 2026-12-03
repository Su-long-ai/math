# Near-zero scalar excess survives the complete large-stationary cap of two

**Proved, conditional only on scalar excess:** for fixed \(P\), \(A\subset[X,2X]\), \(n=|A|\), \(X\asymp n^2\), an \(E_8(P,A)\ge n^{5+\delta}\) source gives \(n^{4+\delta-o(1)}\) literal eight-distinct score collisions with \(|d|\le J\asymp n\), and with **at most two stationary slots at every good \(p>C_P\sqrt X\)**. Here \(d\) is the ordinary signed root difference, and stationary means \(p\mid P'(x)\) on the actual root. Any additional fixed list of actual ordered pair relations of size at most \(n^{1+\sigma}\), \(\sigma<\delta/2\), may simultaneously be excluded. This is a preprojection reduction of a hypothetical excess, not an unconditional \(n^4\) upper for every removed near-zero collision family.

Throughout, a fixed large constant in the prime threshold ensures \(p^2>X\) and \(pq>X\) for different retained primes. Good primes avoid the fixed bad factors defined in [the stationary cut](support-scalar-large-stationary-prime-collision-cuts.md). Write \(A_p=\{x\in A:p\mid P'(x)\}\), \(m_p=|A_p|\). Each literal root has \(O_P(1)\) such attached primes, and \(\sum_p m_p=O_P(n)\).

## 1. Clean the literal source four-tuples before projecting

Let \(F\) be the scalar exponential sum over \(A\); \(F_p\) is its restriction to \(A_p\). The [uniform local estimate](support-scalar-large-stationary-prime-collision-cuts.md#2-three-stationary-slots), which splits the one or two true critical residue classes and counts in the compressed index, gives
\[
 E_p:=\|F_p\|_8^8\ll M^\epsilon(1+X/p)m_p^4\ll M^\epsilon n m_p^4.
\]
Let \(r(s)\) count the true ordered four-tuples of scalar score \(s\). Call a tuple good if no two of its roots are stationary at a common retained prime. If \(B(s)\) counts the bad tuples, then coefficientwise \(B(s)\le 6\sum_p [F_p^2 F^2](s)\). By the triangle inequality, orthogonality, and Hölder,
\[
 \|B\|_{\ell^2}\le6\sum_p\|F_p^2F^2\|_2
 \le 6E_8^{1/4}\sum_p E_p^{1/4}
 \ll M^\epsilon n^{5/4}E_8^{1/4}.
\]
Its ratio to \(\|r\|_2=E_8^{1/2}\) is \(O(M^\epsilon n^{-\delta/4})\). Thus the self-collision count of actual good four-tuples is \((1-o(1))E_8\). No scalar atoms already projected onto a narrow ordinary interval were used in this subtraction.

Use the nonnegative Fejér weight
\[
 w(\beta)=J^{-2}\big|\sum_{k=1}^J e(k\beta)\big|^2,
 \qquad \widehat w(d)=(J-|d|)_+/J^2.
\]
Let \(U\) be the sum of \(\widehat w(d)\) over the actual ordered scalar \(4+4\) collisions with **total** occupancy at every retained prime at most two, not yet required to be private. A pair of good true four-tuples necessarily lies in this invariant total cap. For each scalar score partition the ordinary four-root sums into intervals of integer length \(\lfloor J/2\rfloor\). There are \(O(X/J)\) bins; two sums in the same bin give a weight \(\gg1/J\). Cauchy within each exact score proves \(U\gg E_8/X\), so
\[
                       JU\gg n^{4+\delta}.
\]
In particular, this is compatible with every subsequent permutation of the physical signed slots which preserves the original exact scalar and ordinary differences.

## 2. Remove arbitrary small actual pair relations inside the capped projection

Fix two prescribed slots to have specified actual values (their signs are fixed). On the other six slots use the graph joining two positions if their roots share any retained stationary prime. In a retained atom every prime labels at most one edge. We upper bound the original weighted contribution for this fixed pair by
\[
              \ll M^\epsilon J^{-1}\{n\sqrt{JU}+n^3\}.                 \tag{1}
\]
There are three alternatives, and all read only the original six physical roots.

* **An independent four-set.** Choose one of the boundedly many ways to select its slots. Retain the four with their existing signs in the signed four-root exponential polynomial \(G_4\), summing only over tuples which are independent; the other two factors form \(G_2=F^{a}\overline F^{2-a}\) in the two frequency variables. The scalar/ordinary twist from the fixed slots has modulus one. We may drop the cap on the two other slots here: after expansion against \(w\), all tuple weights are nonnegative. The absolute integral is at most \(\|G_4\|_{L^2(w)}\|G_2\|_{L^2(w)}\). Each pair of tuples in \(\|G_4\|_{L^2(w)}^2\) has at most two total stationary positions at any prime because each of its two literal four-tuples is independent. Rearranging the fixed signs and conjugate signs gives a bijective ordering as a true \(4+4\) atom with the **same** ordinary difference; this proves \(\|G_4\|_{L^2(w)}^2\le U\). The sign pattern need not match the two original shores in this step, which is why a separately demanded *one stationary per original shore* would not be valid for this argument. Likewise \(\|G_2\|_{L^2(w)}^2\le M^\epsilon n^2/J\) by the usual scalar fourth bound. This is the first term in (1).

* **A vertex of degree at least two.** At a literal path of length two the two edge primes \(p,q\) are different by the total cap. Expose the two endpoint roots, at cost \(n^2\); each names \(O_P(1)\) possible stationary primes. The middle root is stationary at the two actual primes, so the at most two critical residues at each and \(pq>X\) recover it up to a constant by CRT. Expose one of the other roots at cost \(n\). The remaining signed pair has a prescribed exact score and lifts at divisor cost, subject to the zero exception below.

* **Maximum degree one and no independent four-set.** This is exactly a perfect matching of three actual pairs with different stationary primes \(p,q,r\). Use \(m_p\ge m_q\ge m_r\) after reordering the pairs. Expose the two \(r\)-pair roots and one \(q\)-pair root at cost \(m_r^2m_q\). The two actual \(p\)-critical residues determine the \(p\)-pair signed score modulo \(p^2\), by Taylor expansion. The one unexposed \(q\)-root is **nonstationary at \(p\)** because the two \(p\)-positions already exhaust its total cap. Its score residue modulo \(p^2\) is specified by the exact equation, and simple Hensel lifting together with \(p^2>X\) recovers it up to a constant. The \(p\)-pair now has a fixed exact signed score, for divisor lifting as in the previous case. Summing the choices costs only
\[
      \sum_{p,q,r}m_r^2m_q\le\sum_{p,q,r}m_pm_qm_r\ll_P n^3.
\]
This does **not** require \(p^2q^2\) to exceed the score range, or an exact value of \(d\) to be supplied. Dropping \(d\) in these last two upper bounds is harmless because their Fejér weights are at most \(1/J\).

The divisor lifting exception is when the final pair has opposite signs and true score zero, so its two physical endpoints coincide. With the two original fixed slots unchanged, independently expose this additional repeated root (\(n\) choices). The remaining four real roots have a fixed signed scalar score, not necessarily homogeneous or with two positive slots. Its representation count is bounded by \(\int |F|^4\ll M^\epsilon n^2\), by Fourier orthogonality and an absolute value, uniformly in the prescribed exact score. This gives the same \(M^\epsilon n^3/J\) budget for this exceptional contribution. A same-sign pair has divisor cost on the one-sign macro interval as in the previous stationary lemma. This proves (1) without a prior assumption excluding multiple repeated slots.

For an actual relation of cardinality \(L\), sum (1) over its ordered pairs. The relative share of \(U\) is
\[
             \ll M^\epsilon\{L n/\sqrt{JU}+L n^3/(JU)\}.
\]
For \(L=n\) (literal repetitions) this is power-small. The same holds for \(L\le n^{1+\sigma}\) with \(\sigma<\delta/2\), for a bounded number of slot placements and relations. Since the retained \(w\)-coefficients are at most \(1/J\) and vanish outside the stated physical small window, the remaining number of actual atoms is \(\gg JU\), proving the claim.

## 3. Common finite colour biases

The proof also holds when the *same* score function at all eight positions is \(\widetilde P(x)=P(x)+b_{\mathrm{col}(x)}\), for a bounded number of fixed colour constants. Stationarity always refers to the true original derivative \(P'\), not a derivative of the piecewise score. For \(E_p\) use Minkowski over the finitely many critical-residue and colour pieces; a constant score shift does not change each piece's norm. The same argument bounds the scalar fourth norm for all of \(\widetilde P\). In every two-root divisor readout, fix the two colours, so their offsets are known and the literal pair equation concerns \(P\). For the Hensel step, likewise fix the relevant colours and subtract the one known colour bias of the unexposed root before reading the \(P\)-score residue. The last exact zero branch is true equality of original \(P\)-scores in opposite signs, hence is still a literal repeated root.

This applies in particular to a later common two-colour score tilt when the accepted eight slots really have equal colour counts on both signs. Alternatively, the **unshifted** excess is enough for Sections 1–2 first, after which one keeps the same capped actual atoms through the later private colour and prime prescreening; no hypothesis of excess for the tilted score is needed for that order of operations. The proof neither supplies a squareclass menu nor pays every remaining nonstationary/mixed-double family.


## 4. Extension slightly below the square-root scale

For a threshold \(P_0\ge n^{1-\kappa}\) with fixed \(0\le\kappa<1/2\), the same proof uses \(1+X/P_0\ll n^{1+\kappa}\) in Section 1 and \(D=1+X/P_0^2\ll n^{2\kappa}\) in Section 2. Each literal derivative has still only boundedly many prime divisors in the bank. In the two nonindependent cases, the actual CRT recovery of the middle root or the actual simple Hensel recovery of the fourth exposed root has \(O(D)\) lifts in the macroscopic interval; no other local lift has this cost. Hence the right side of (1) is \(M^\epsilon J^{-1}(n\sqrt{JU}+Dn^3)\). The preprojection removal has relative cost \(M^\epsilon n^{(\kappa-\delta)/4}\). Consequently the same private supply holds for every good \(p\ge n^{1-\kappa}\) if \(2\kappa<\delta\). The simultaneous optional relation deletion in this range requires both \(\sigma<\delta/2\) and \(\sigma+2\kappa<\delta\). The threshold uses only one \(O(D)\) recovery, not a product of independent high-digit costs.

Regression: [exact small physical cap tests](../experiments/verify_support_private_stationary_cap_two.js).
Finite replay: all 32,768 labelled six-vertex graphs (15 exceptional perfect matchings), a true nonpure pair-matching at \((p,q,r)=(13,11,7)\) where \(p^2q^2<X^3\), a genuine nonzero-d path, and 138,592 exact weighted sign recuts through all sixteen sign profiles. The nonpure matching has a unique actual simple Hensel lift (45).

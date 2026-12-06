# Product-PSD on two complementary physical faces: one superlinear pole and a second true numerator prime

**Unrestricted scalar E8 remains OPEN.** This extends [the single complementary PSD](https://github.com/Su-long-ai/math/blob/8dd6abd7edca8acb0aa58c2438a530ee5dd04338/notes/support-superlinear-psd-complementary-bank.md) by putting two different genuine marks on the **same** eight roots, without reindexing the exact original scalar level. Unlike an additional old-raw congruence only, the second prime divides a nonzero literal determinant on the other face. Its numerator \(N\) is not assumed a unit at that prime. This is not the separate large-by-large same-row colour/reversal sampling.

## 1. Positive identity and weights

Let \(f=x^3+\kappa x\) on the usual injective strict positive tail, with \(\kappa\) fixed. For the two original ordered quartets work throughout with
\[
 E=(x,y,u,v),\quad F=(X,Y,U,V),\qquad t=f(x)-f(y)-f(u)+f(v)=t(F).
\]
The two actual corresponding faces are \(e_1=(x,y;X,Y)\) and \(e_2=(u,v;U,V)\). For either face let \(a=X-x,b=Y-y\) in its own letters, \(Q_f(z,w)=z^2+zw+w^2+\kappa\), and use the literal
\[
  D=aQ_f(y,Y)-bQ_f(x,X),\quad
  N=(x-y)Q_f(X,Y)-(X-Y)Q_f(x,y),\quad
  R=D/(ab),\quad R\Phi=Q_f(x,X)Q_f(y,Y)N^2/D .
\]
The last identity is the actual [both-directions reversed face product](support-fresh-dual-denominator-and-second-jets.md).

Use the exact same nonnegative weights on all slots. Write \(S_w(\theta)=\sum_z w_z e(\theta f(z))\), \(G=|S_w|^2\), \(G_j=\sum_{\lambda\bmod j}|S_{w,\lambda\bmod j}|^2\). At a prime \(q\), let \(M_{q,k}\) be the weighted binary crossing Fourier sum over \(q\nmid Z-z\) with \(Q_f(z,Z)/(Z-z)=k\bmod q\), using the frequency \(f(z)-f(Z)\). Put \(C_q=\sum_k |M_{q,k}|^2\). For any two distinct primes \(q,r\),
\[
 \int C_q C_r
   =\text{actual mass of }q\mid D_1,\ \ r\mid D_2,\ \ q\nmid a_1b_1,\ \ r\nmid a_2b_2
   \ \ge\frac{1}{qr}\int (G-G_q)^2(G-G_r)^2.
 \tag{1}
\]
For the equality, use \(C_q\) on the first face, the conjugate of \(C_r\) on the second; the product is unchanged since each is real, and the surviving exact orthogonality is \(t(E)=t(F)\). Both compared secants within each face are genuine \((z,Z)\) rather than two within-row chord scores. Pointwise Cauchy proves the inequality because \(\sum_k M_{q,k}=G-G_q\), and similarly for \(r\). In contrast, squaring a one-face marked mass at fixed \(t\) would in general introduce extra outer roots.

Here is a model supporting the needed small-\(r\) raw cutoff while respecting the positive row law. Let \(w\) be the original normalized optimizer at \(\ell^\tau\), \(\tau=8/(5+\lambda)\), \(\lambda>0\) fixed and small, \(\sum w^\tau=1\), \(K=E_8(w)\ge M^\eta\) for fixed \(\eta>0\). The optimization inequality for every actual raw subpalette \(B\) is
\[
 E_8(w1_B)^{1/4}\le K^{1/4}\left(\sum_{z\in B}w_z^\tau\right)^{2/\tau}.
 \tag{2}
\]
A common true weight dyad \(w_*=w1_{A_*}\) with \(m=|A_*|\) has \(K_*=E_8(w_*)\ge K/L\), \(L=M^{o(1)}\). Indeed first remove sufficiently small weights by the Fourier triangle bound, then apply the \(L^8\) triangle inequality to the \(O(\log M)\) dyads. This is one common dyad in **all** slots, needed for (1), not an asymmetric row pattern. If \(w_*\) has largest weight \(b\), then \(m b^\tau\ll1\), \(K_*\ll m^{8-8/\tau}\), and \(K_*/b^8\gg (K/L)m^{5+\lambda}\). Thus \(m\ge M^c\) for a fixed \(c>0\) and \(K_*/b^8\ge m^{5+\delta}\) for some fixed \(\delta>0\) after slack. The argument also works for a real unweighted hereditary extremizer satisfying (2) with its normalized indicator; it does not claim this small-\(r\) reduction for arbitrary unweighted sets without a hereditary inequality.

For \(q\sim Q=m^{1+\gamma}\) and \(r\sim B=m^\beta\), use any fixed positive-density prime banks. For a typical prime of either bank the off-diagonal raw collision count is
\[
 \ll m^2\log(2Q)/Q\quad\hbox{or}\quad \ll m^2\log(2B)/B,
\]
respectively, by bounded divisor attachments of each nonzero actual difference. At \(q\) also require the analogous bound for the actual score differences, again with a positive fraction of the bank by Markov. For each such modulus \(j\) let \(\mu_j(a)=\sum_{z\in A_*:\ z\equiv a(j)}w_z^\tau\). The squared sum \(\sum_a\mu_j(a)^2\) is at most
\(L(m^{-1}+j^{-1})\) by dyad comparability and the raw collision bound. This makes \(\max_a\mu_j(a)\) power-small. The conclusion remains true for the maximum at any refinement of the same modulus, without claiming a new whole-residue cap. From (2) and Minkowski,
\[
 \|G_j(w_*)\|_4
 \le K^{1/4}\sum_a \mu_j(a)^{2/\tau}
 \le K^{1/4}(\max_a\mu_j(a))^{2/\tau-1}=o(K_*^{1/4}).
 \tag{3}
\]
All moments in (1) are now taken again at these **actual** dyad weights. Hölder applied to the difference of \((G-G_q)(G-G_r)\) and \(G^2\) proves that (1) is \(\gg K_* /(qr)\) uniformly in the two true typical banks. No phase or residue reweighting is needed.

## 2. Exact zero bills, two bounded prime names, and an all-fixed-cubic large-q pole

Take \(\gamma+\beta<\delta\) with fixed slack. We state costs in indicators on the dyad; multiplying upper bounds by \(b^8\) preserves actual weights and is compared using \(K_*/b^8\ge m^{5+\delta}\). For either face the exact \(D_i=0\) hole with raw cross gaps nonzero costs \(L m^4\) **per measuring choice**, by the two-sided exact denominator Schur calculation in [the single mark proof](https://github.com/Su-long-ai/math/blob/8dd6abd7edca8acb0aa58c2438a530ee5dd04338/notes/support-superlinear-psd-complementary-bank.md#2-root-scale-q-and-exact-holes), including true raw-diagonal possibilities. This is below the per-choice lower even before using a divisor attachment. In particular a zero determinant does not supply a free prime.

A sharper check isolates the exact double-zero degeneracy. In one face with \(D=0\), \(a,b\ne0\), put \(a=h a_0,b=h b_0\), \(h=\gcd(|a|,|b|)\), and write
\[
 k=Q_f(x,X)/a=Q_f(y,Y)/b,\qquad N_0=h k\in\mathbb Z,\qquad
 d=f(X)-f(x)-f(Y)+f(y)=N_0 h(a_0-b_0)(a_0+b_0).
 \tag{4}
\]
The integrality follows from \(\gcd(a_0,b_0)=1\). A fixed nonzero \(d\) leaves only \(L\) signed divisor choices for the four factors in (4); these determine \(a,b,k\), and the two quadratic \(Q_f\) equations read both roots. At \(d=0\), positivity of \(Q_f\) on the strict tail gives \(a,b\) of the same sign, hence \(a=b\); with this fixed displacement \(Q_f(x,x+a)=Q_f(y,y+a)\) on positive endpoints forces \(x=y,X=Y\). This is a true exact \(m^2\) face diagonal, and the uncut double face diagonal can have order \(m^4\). Away from \(d=0\) the double-zero two-face mass is only \(L m^2\) by (4) and the exact one-face binary degree bound. This sharpening is not needed to delete both holes at the chosen separated scales, but explains why one cannot call the doubly measured PSD “clean” before paying the genuine diagonal.

For \(q\) on face \(e_1\), also delete \(q\mid N_1\) and internal raw residue aliases at the costs from the single-mark proof. In full, \(D_1=N_1=0\) on non-diagonal residue pairs is a bounded-degree graph on genuine raw two-coordinate pairs, by the explicit resultant with leading coefficient \(3(x-y)^2\), and symmetry; its Schur price is \(O((m+C_q^{\rm raw})^2 Lm^2)\). An internally aliased but physically distinct raw pair has \(C_q^{\rm raw}\) actual choices; its opposite face pairs lie on a union of the identity and at most one permutation because \(c(z,X)=c(z,Y)\) reduces to \(X=Y\) or \((X-z)(Y-z)=f'(z)\). This costs at most \(L m^5/Q\) including the true opposite E4 completion. Actual exact repeats are addressed separately below. These bounds need no independent \((q,r)\) root model.

To keep both \(Q_f\) factors nonzero at \(q\) for an **arbitrary fixed** \(\kappa\), use the typical score-collision bound. The marked equation with both raw gaps \(q\)-units forces either both \(Q_f\) factors to vanish or neither. In the zero case the two crossing binary scores are both congruent to zero modulo \(q\), despite the two exact scores being nonzero by actual injectivity. There are at most \((C_q^{\rm score})^2\) such four-root choices. The other four at the forced exact lag cost at most E4, giving \(L m^6/Q^2\). This, \(L m^5/Q\), and \(L m^4\) per measuring choice are all negligible at the stated slack.

After these deletions \(D_1,D_2\) are nonzero. Both actual distinct measured names \(q,r\) now attach boundedly often to any physical octet, even if we later change which labels are reported. Only **after** that, delete exact true repeats and original \(t=0\), using their full original \(O(LT m^{-1/2})\) and \(L m^4\) budgets, and the bounded two-name attachment. Here \(T\) is the indicator moment of the dyad, comparable to \(K_*/b^8\). The optional exact zero lag \(d=0\) has the same \(E_4^2\) bound, since the exact original equality determines the other directed crossing lag. These aggregate holes do not see an extra \(Q B\).

The resulting mass is \(\gg K_*/(\log Q\,\log B)\) as a true marked sum. At the **superlinear** \(q\),
\[
 v_q(\operatorname{den}(R_1\Phi_1))=v_q(D_1)>0,\qquad
 q\nmid\operatorname{den}R_1.
\]
At the other genuine \(r\),
\[
                 v_r(R_2)=v_r(D_2)>0 .
\]
This second mark is a divisor of the reduced nonzero **numerator of \(R_2\)**, not merely a chosen phase label. Neither \(N_2\) nor either \(Q_f\) factor is assumed a unit at small \(r\). In particular we do not write \(r\mid\operatorname{den}(R_2\Phi_2)\). The known characteristic-subset cap on most small-prime/exact-level cells is not enough by post-cut subtraction to prove that stronger statement: its exceptional mass is not known to be \(o(K_*/r)\) on this frozen product source. Nor does generic rank two at two unrelated primes imply a common-track operator upper.

## 3. Optional same-first-signature old p, and two literal angular ratios there

Here restrict to pure cubes and choose a third disjoint bank \(p\sim P=m^\alpha,\ p\equiv2\bmod 3\), with \(\alpha>0\) sufficiently small after \(\beta,\gamma,\delta\). Impose actual corresponding raw gap divisibility by \(p\) in **both** sets of crossing binary sums. Their colour-free sums are now \(G_p-G_{pq}\) and \(G_p-G_{pr}\). Equality of exact \(t\) determines the fourth raw residue from the first three at inert \(p\); genuine original bin Cauchy gives \(\|G_p\|_4^4\ge K_*/p^3\). Refined-residue bounds (3) for \(G_{pq},G_{pr}\) are uniform in \(p\) and are \(o(\|G_p\|_4)\) by the small choice of \(\alpha\). Thus the same product identity supplies \(\gg K_*/(p^3qr)\) with **all four** actual raw coincidences modulo \(p\). The old prime is not required to divide the original \(t\); on the nonzero original \(d\) it really does divide \(d\). The exceptional \(d=0\) costs \(L m^4|\mathcal P|\) after the two already-bounded \(q,r\) attachments; after deleting \(d=0\), the third name \(p\) also attaches boundedly often. The \(t=0\) budget includes the double zero and may be paid after this deletion. All exact holes stay negligible by taking \(\alpha\) small enough.

One may also put **literal nonprincipal angular curvature ratios** at this same measured \(p\) on both faces. Exclude the actual p-critical raw roots in every slot before any projection. Each nonzero-height raw derivative excludes only boundedly many p's, so for a positive fraction of the bank the actual dyad mass \(K_{*,p}\) remains \(\gg K_*\) by averaging each original octet's eligibility; use those p's. Decompose the binary sums into exact common depth on each of the two faces, independently of the other face. There are \(O_{\alpha}(1)\) nonzero depths because the displacements are physical and bounded-height. For a crossing of depth \(e\), use the prescribed common nonprincipal character \(\chi_p\) and the exact angular calibration of [the original one-face lemma, §4](https://github.com/Su-long-ai/math/blob/8dd6abd7edca8acb0aa58c2438a530ee5dd04338/notes/support-superlinear-psd-complementary-bank.md#4-a-genuine-nonprincipal-angular-ratio-at-p-on-this-signed-large-q-stock): with \(z=(Z-z_{\rm raw})/p^e\bmod p\) and \(A=f'(z_{\rm raw})\bmod p\), multiply the binary summand by
\[
 \chi_p(c_0/z)\,e_p(a A(1/z-1/c_0)+b(z-c_0)).
\]
Its complete boxed mean, with all three nonzero parameters as there, is \((p-2)/p^2\) before renormalizing omitted cases. Jensen for the squared colour sum and Cauchy in the bounded depth list retain a constant times \(p^{-2}\) of the unmodulated first-face colour square, pointwise in the common Fourier angle. Use an **independent global coefficient box** for the second physical face; the product expectation is thus the product of these two pointwise nonnegative lower estimates. Neither the \(p\)-character nor the parameters are allowed to depend on unseen roots. Sum depths, \(p,q,r\), and select one global pair of parameter triples and two fixed depths attaining the real average. Long polynomial-size integer boxes approximate the residue-average identities simultaneously, without requiring statistical independence of reductions at different p's. The per-choice loss relative to (1) is \(p^7\); after both actual denominator-label openings and the \(d=0\) gate, absolute deleted masses are negligible, e.g. with \(\gamma+\beta+7\alpha<\delta\) and \(6\alpha<1/2\) with slack. The resulting genuine angular lower is
\[
                       \gg \frac{K_*}{P^6\log P\,\log Q\,\log B}.
\]
This permits prescribed same \(\chi_p\) on both ratios but uses **independent parameter triples**. It is neither a diagonal same-additive-parameter Haar assertion nor a p-pole lower of the differences \(R_i\), and of course not a comparison to a matching original signed upper.

[Exact regression](../experiments/check_support_two_face_complementary_psd.js): weighted PSD equals the literal physical octet count on five true private fixtures (three fixed cubics, two additional old inert p coincidences), direct integer gap/colour and numerator checks, and 68 nonzero-lag/546 diagonal exact D-zero divisor cases. That both N factors happen to be units in these finite fixtures does not supply the extra small-r condition in the theorem.

## 4. Concrete obstruction to a direct overheight use of this product PSD

The physical diagonal \(x=y,\ X=Y,\ u=v,\ U=V\), with \(x\ne X,u\ne U\), has \(t=d=0\) identically. Its two determinants vanish exactly, its two colour comparisons are automatically true, and the modulation cancels literally within each face (also for any of the angular parameter choices in §3). Thus it is not an abstract arbitrary-channel countermodel. At fixed \(q,r\), its actual contribution before the exact exclusions is
\[
 \left(\sum_{\substack{x\ne X\\q\nmid X-x}} w_x^2w_X^2\right)
 \left(\sum_{\substack{u\ne U\\r\nmid U-u}} w_u^2w_U^2\right).
\]
For the true dyad and typical scales of (1) this is \(\gg b^8m^4\): the early raw duplicate budget is \(o(m^2)\). With the old-p same-signature condition it becomes \(\gg b^8m^4/p^2\) whenever \(p=o(m)\) and the two cross-gap alias counts are \(o(m^2/p)\). Indeed Cauchy gives at least \(m^2/p-m\) raw off-diagonal p-coincidences, after which those two small budgets may be subtracted. These inequalities also hold in the attempted symmetric large-by-large regimes at typical superlinear measuring primes. For sums over all allowed depth pairs the angular terms preserve this true diagonal exactly; an individual depth only gets the part of the same physical diagonal at those exact depths.

Therefore an uncentered lower at its **natural** scale \(T/(p^3qr)\), followed only by absolute exact-zero removal, cannot certify any surviving mass once \(p\,q\,r\gg T/m^4\); take \(p=1\) for the uncoincided version. A larger lower might in principle exist, but it is not shown by this product-Cauchy bound. In particular when the original deficit is small, two superlinear primes or an overheight product in the critical raw height can put the natural lower below the counted exact baseline. Removing the colour diagonal before invoking Cauchy is not a free repair: \(|\sum_j z_j|^2-\sum_j|z_j|^2\) for genuine distinct binary entries is not itself a positive square, even one colour at a time. A workable overheight successor needs a genuine off-diagonal surplus or a different physical prime law, not just iterating the original uncentered product projector.

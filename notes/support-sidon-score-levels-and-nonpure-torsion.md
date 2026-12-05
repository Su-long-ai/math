# Positive full-level payment for Sidon score names, including all nonpure elliptic torsion

Let \(f(x)=x^3+\kappa x\) on the actual finite integer stock \(A\) of \(n\) physical roots of height \(O(M^{O(1)})\), and let \(r_t\) count original ordered signed quartets with score \(f(a)+f(b)-f(c)-f(d)=t\). Multiplicities are the actual multiplicities before any auxiliary marking or conditioning. For every integer set \(S\) of possible scores of polynomial height such that
\[
  \sup_{d\ne0}\#\{(s,s')\in S^2:s-s'=d\}\le L,\qquad L=M^{o(1)},
\]
one has the global original scalar bound
\[
                       \sum_{t\in S}r_t^2\ll n^5M^{o(1)}.                 \tag{1}
\]
Only the finite support of \(r_t\) matters, and the bound is uniform in the score set once the stated difference bound holds. More generally, with \(E_4(A)\le L_A n^2\) and a bounded score-fibre multiplicity \(D_0=\max_c\#\{a:f(a)=c\}\), one obtains
\[
                 \sum_{t\in S}r_t^2\ll n^5 \log(2n)\,L_A(D_0+L+L_A),
\]
regardless of how \(S\) was selected from the exact levels.

In particular for **every** smooth nonzero level of the fixed nonpure cubic where its actual Eckardt factor \(E_t(\mathbb Q)\) has nontrivial torsion, the total original octet count is \(\ll_\kappa n^5M^{o(1)}\). This includes the whole \(t=2f(r)\) sequence, not merely packets at those levels. It does not restrict varying-fibre rank or prove that any positive excess lies on torsion levels.

## 1. Mixed energy on the same literal dyad

Write \(F(\alpha)=\sum_{a\in A}e(\alpha f(a))\), with normalized Lebesgue Haar measure on the circle. Then \(|F|^4=\sum_t r_t e(\alpha t)\), and \(r_t\le r_0=E_4(A)\) since the coefficients are Fourier coefficients of a nonnegative function. The nonzero binary gap count for \(f\) is \(M^{o(1)}\): the integer gap \(a-b\) divides the fixed nonzero score difference, and for a fixed gap the remaining equation is quadratic. The zero difference has at most \(D_0 n\) ordered physical pairs, \(D_0\le3\), and consequently \(E_4(A)\ll n^2M^{o(1)}\). Also \(E_6(A)\le n^2 E_4(A)\) trivially.

In one positive dyad \(B\le r_t<2B\), let \(S_B\subseteq S\) denote its actual scores, \(J=|S_B|\), and \(H(\alpha)=\sum_{t\in S_B}e(\alpha t)\). The exact source identity and Cauchy–Schwarz give
\[
 BJ\ \le\ \sum_{t\in S_B}r_t
 =\int |F|^4\overline H
 \ \le\ E_6(A)^{1/2}\Big(\int |F|^2|H|^2\Big)^{1/2}.
\]
The mixed integral counts actual physical root-pairs and independently chosen signed score-pairs:
\[
                \int |F|^2|H|^2\le D_0nJ+L n^2.
\]
The first term is the explicit common-score diagonal and is not dropped. The second follows by summing over the actual ordered physical root-pairs of nonzero score difference and attaching at most \(L\) ordered score-label pairs. If \(J\ge n\), division of the squared inequality by \(J\) yields \(B^2J\ll L_A(D_0+L)n^5\). If \(J<n\), the elementary individual bound \(B\le r_0\le L_A n^2\) gives \(B^2J\le L_A^2 n^5\). As \(\sum_{t\in S_B}r_t^2\le4B^2J\), dyadic summation proves (1). No average or tensor is taken over unrelated copies of the original quartet gains.

## 2. Apply to actual polynomial levels

For a nonconstant integral polynomial \(Q\) of degree at least two and any polynomial-height integer parameter roster, each ordered pair of distinct output scores \(Q(u),Q(v)\) with fixed difference \(d\ne0\) has \(u-v\mid d\). For a fixed nonzero parameter difference \(h\), \(Q(v+h)-Q(v)-d\) is a nonconstant polynomial of degree \(\deg Q-1\). Thus the output score set has \(L\le2(\deg Q-1)\tau(|d|)\) for each \(d\ne0\); repeated parameter values or scores do not enlarge the count of distinct ordered score-pairs. For bounded degree and polynomial heights (1) pays this entire set, even if its size vastly exceeds \(n\) or the parameter roster is determined by the target data. A union of a subpower menu of such families can be paid by summing (1) over the separate families. No claim is made for an arbitrary record-dependent family of unrelated polynomials.

The [actual signed torsion-cover calculation](support-nonpure-elliptic-torsion-level-cut.md) shows that for fixed integral \(\kappa\ne0\), the levels with \(E_t(\mathbb Q)_{\rm tors}\) larger than order two form a subpower menu, individually paid by \(r_t^2\le E_4(A)^2\). Every level with a rational order-two point is precisely \(t=Q(r)=2(r^3+\kappa r)\), \(r\in\mathbb Z\). Since the physical \(t\)'s are polynomial height, their parameters are polynomial height as well (a monic cubic root bound, or growth outside a fixed interval). Apply (1) to this entire score set. The proof is entirely positive after Fourier orthogonality and retains the original octet ordering and original dyad weights; the Mordell–Weil rank and signed-phase transfer are immaterial to this particular payment.

[Exact regression](../experiments/support_sidon_score_torsion_levels.js) checks the literal quartets, actual mixed difference integral, diagonal ledger, and weighted dyad inequality on repeat-output and monotone stocks and on sparse-level menus from more than one polynomial. Neither the finite samples nor this theorem close the main unrestricted question.

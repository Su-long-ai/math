# Surface-plane incidences improve the arbitrary hyperplane rejection to \(\delta>1/7\)

**Unrestricted cubic eighth moment OPEN.** This strengthens [the genuine projected-wire bound](https://github.com/Su-long-ai/math/blob/dab5b6a35ad3d45181230ba8d784f115e45edec3/notes/support-arbitrary-hyperplane-projected-wire-price.md) for the arbitrary adaptive hyperplane alternative, without a fixed normal, designated modulus, or change to the original opposite weights. The stronger estimate comes from the **anchored ternary cubic surface**, not from treating projected plane sections as lines.

Use the notation and cuts of the linked result. Thus \(W\ge Tn^{-o(1)}\) of original opposite-weighted mass is carried by at most \(J\) genuine affine hyperplanes per exact nonzero \(C\), \(m_C\asymp m\ge T/n^{4+o(1)}\) on the selected level dyad of size \(N\), and the retained groups \((C,H)\) have initial mass \(\asymp\mu\ge m/(Jn^{o(1)})\). Use a floor \(\mu'\) smaller by another small power. When \(J=n^{o(1)}\), all displayed \(n^{o(1)}\) losses mean arbitrarily small fixed margins. The \(J\)-dependencies are kept below to permit a sufficiently small fixed positive \(J\)-exponent. Hyperplanes of support at most two, zero scores and cancelling pairs are paid just as in the linked paper. A fixed pigeonhole exposes an active physical head \(i\), with at least two other active coefficients. We use the same dynamic peel by \((P,v)\), the ordered true complementary raw triple and the normalized projected direction \(v\), together with the \(\mu'\) group floor.

## 1. The incidence bound on the entire dynamically deleted graph

At a fixed true \(K=C-f(x_i)\), the actual complementary triples lie on the anchored affine cubic surface
\[
                         X_K:\ \sum_{j\ne i} f(P_j)=K .
\]
Use the standard actual integer anchored exceptions of the [rank-one Picard cut](https://github.com/Su-long-ai/math/blob/5af71c47440395027dba16c27e0eb16746d5822c/notes/support-ternary-one-pole-and-nonpure-picard.md#2-a-nonpure-rank-one-criterion-with-a-globally-paid-exception). The remaining projective surface is smooth, geometrically integral and has no rational affine line. It is nonlinear and not a cone: its smooth projective cubic has only finitely many geometric lines. Every real line contained in it meets the actual rational point set in **at most one** point (two rational points would define a rational line). This is an arithmetic line charge, not a claim that the surface has no real lines at all.

Let \(r_K\) be the number of distinct actual complementary triples in the deleted graph, and let \(t_K\) be the number of actual descriptions \((C,x_i,H)\). As before \(t_K\ll Jn,\ \sum_Kt_K\ll JnN\). A description has the literal anchored plane \(v\cdot P=b-a x_i\). Several descriptions can have the same plane \(\Pi\); they are not identified in the original mass. Let \(c_\Pi\) be their number. Each weighted edge has weight at most one, and the **total** deleted weight on any \((P,\Pi)\) is at most \(d\): it is part of the fixed \((P,v)\) wire-deleted set, bounded by considering its first deletion. Hence in a repetition dyad \(c\le c_\Pi<2c\), that total per single point-plane incidence is at most \(\min(2c,d)\) and there are at most \(t_K/c\) distinct planes.

Apply [Sharir–Solomon, Theorem 1.1](https://arxiv.org/pdf/1603.04823#page=2) to the distinct real planes and the true points on \(X_K\). Its complete-bipartite line terms in this rational setting cost \(O(t_K/c)\), either from \(\sum_\ell|H_\ell|=O(t_K/c)\) and at most one point on each \(\ell\), or directly from the at most 27 geometric lines. The logarithm in the algebraic incidence bound is a subpower factor; in the very small point regime its proof uses the separate \(O(t_K/c)\) estimate plus the same line terms. Thus in one repetition dyad the incidence weight is at most
\[
 L\min(2c,d)\left(
 r_K^{2/3}(t_K/c)^{2/3}
 + r_K^{6/11}(t_K/c)^{9/11}
 +r_K+t_K/c\right).
\]
This uses the full real incidence graph only as an **upper** bound on the stated actual restricted pairs. Summing dyads and applying \(\min(2c,d)/c^\beta\ll d^{1-\beta}\) yields the true deleted incidence bound
\[
 I_K\ll L\left(d^{1/3}r_K^{2/3}t_K^{2/3}
       +d^{2/11}r_K^{6/11}t_K^{9/11}+d r_K+t_K\right).
\]

Now put \(U=\sum_K r_K^2\) on this particular actual deleted triple dictionary and \(\sum_K r_K\ll n^3\). Hölder with \(Nm^2\ll T\) and the \(t_K\) caps, then multiplication by the original opposite \(m\), gives
\[
 W_{\rm wire}\ll L\left[
   \frac{JnT}{m}+d m n^3+
   \frac{d^{1/3}(Jn)^{2/3}U^{1/3}T^{2/3}}{m^{1/3}}+
   \frac{d^{2/11}(Jn)^{9/11}U^{3/11}T^{8/11}}{m^{5/11}}
                       \right].                                      \tag{1}
\]
For the first nonlinear term, \(\sum_Kr_K^{2/3}t_K^{2/3}\le U^{1/3}(\sum_Kt_K)^{2/3}\). For the other, use \(U^{3/11}(\sum_Kt_K^{9/8})^{8/11}\le U^{3/11}(Jn)^{9/11}N^{8/11}\). In both, the original positive weight is \(m\), not a fresh product of normalized plane-profile measures.

## 2. Force the true sixth-moment anomaly and reject large excess

Use the unchanged opposite incidence receiver of the linked proof: a surviving core would have
\(\mu'\ll L(n^{3/2}/\sqrt d+n)\), hence \(\mu'^2 d\ll Ln^3\) on the thick stock. Its two-anchor multiplicity comes from the true nonzero \(f(x_i)-f(x_i')=K'-K\); the original \((P,v)\) wire includes potentially different actual full normals. To choose a threshold independently of \(U\), first test a small fixed-power \(d_0\) with the safe old triple incidence loss and \(U\le Ln\sqrt T\). The core exists at this scale, so \(\mu'^2 d_0\ll Ln^3\). Now choose \(d=n^{3+\epsilon}/\mu'^2\), rounded if desired, with \(\epsilon>0\) sufficiently small relative to the genuine excess. This is a power-sized threshold below \(n\) because the actual \(\mu'\gg n^{1+\delta-o(1)}/J\). At such \(d\) no core survives, and the \(\mu'\)-group deletions still cost only a small fraction. Thus (1) must account for at least \(Tn^{-o(1)}\) of wire-deleted mass. This order of estimates never uses a statistic of a future peeled graph to pick its threshold.

The first term of (1) is negligible since \(m\gg n^{1+\delta-o(1)}\) and \(J\) is subpower or has sufficiently small fixed exponent. The second is at most \(L n^{6+\epsilon}m/\mu'^2\ll L J^2 n^{6+\epsilon}/m\), also negligible against the original \(Tn^{-o(1)}\). If the remaining term with exponent \(1/3\) accounts for that mass, cubing yields
\[
 U\ \ge\ \frac{T m\mu'^2}{J^2 n^{5+o(1)}}
       \ \ge\ \frac{T^4}{J^4 n^{17+o(1)}}.
\]
If the term with exponent \(2/11\) accounts for it, taking power \(11/3\) instead yields
\[
 U\ \ge\ \frac{T m^{5/3}\mu'^{4/3}}{J^3 n^{5+o(1)}}
       \ \ge\ \frac{T^4}{J^{13/3} n^{17+o(1)}}.
\]
Both are on the actually incurred deleted ternary dictionaries. The small \(\epsilon\) can be chosen within any strict power margin. In particular, for subpower \(J\), the assumed adaptive hyperplane excess forces
\[
                             U\ge n^{3+4\delta-o(1)}.
\]
But the genuine ambient sixth moment satisfies \(U\le Ln\sqrt T\), from Hölder and the true binary fourth-moment divisor bound. Hence \(T^{7/2}\le J^{13/3}n^{18+o(1)}\) on this purported alternative. For subpower \(J\) it cannot occur when \(\delta>1/7\); for \(J=n^{3b+o(1)}\), the sufficient margin is \(\delta>1/7+(26/7)b\), with \(b\) chosen sufficiently small to pay the two linear terms and the actual group floors. This also improves the [concentrated-branch splice](https://github.com/Su-long-ai/math/blob/49a7fbc784bf49d63c56d1ddf10a8d4a4e3cf8e2/notes/support-concentrated-branch-large-excess-exclusion.md) to \(\delta>\max(1/7,C_0/6)\); the non-planar affine curve bound and the diffuse branch are unchanged.

An anomaly in this actual sixth-moment dictionary is a necessary condition, not a general sixth-moment theorem, and still leaves the arbitrarily small-excess main problem open. The [existing projected-wire regression](../experiments/check_hyperplane_projected_wire_price.py) covers the unchanged physical part; the [exponent check](../experiments/check_hyperplane_surface_incidence_exponents.py) verifies both terms' thresholds with exact rational arithmetic.

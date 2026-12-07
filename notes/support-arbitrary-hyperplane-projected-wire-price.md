# Actual projected-normal wires pay the arbitrary-hyperplane branch above \(\delta=3/11\)

**Unrestricted cubic eighth moment OPEN.** This is an original-weight bound for an arbitrary varying menu of genuine affine hyperplanes, **without any locus, height or fixed palette for their normals**. It does not pay the diffuse branch, other surface types, or hypothetical excess below the displayed threshold. It strengthens the [fixed-full-normal wire argument](https://github.com/Su-long-ai/math/blob/cd86464bdded47ef699f4be03e13f69ecec88f58/notes/support-hyperplane-normal-wire-core.md) by changing the actual wire and then exploiting exact cubics in the *opposite* orientation of the incidence graph.

Use the same signed genuine integer dictionary \(A\) of size \(O(n)\), \(f(x)=x^3+\kappa x\), \(M\le n^{C_0}\), \(L=M^{o(1)}\), injective score trim, original true four-root level counts \(m_C\), and \(T=\sum_Cm_C^2\ge n^{5+\delta}\). Suppose \(W\ge T n^{-o(1)}\) of original opposite-weighted mass is on a menu of \(J=n^{o(1)}\) rational affine hyperplanes per exact nonzero \(C\). Individual original rows have weights \(0<w_R\le1\), and their opposite side remains \(m_C\). The proof also works with sufficiently small fixed power losses relative to a strict margin over the stated thresholds, with the explicit \(J\)-loss below.

After the [standard actual anchored exceptions](https://github.com/Su-long-ai/math/blob/7f3f704004473587efa90459db98259f91968351/notes/support-hyperplane-anchored-true-fans.md), line intersections in each genuine ternary level have at most three true triples (there is no rational affine line in that level), and signed raw cancellations are paid. Directions with at most two nonzero coefficients cost \(LJn^5\): the hyperplane fixes one root, or reads a second after one choice. Solve the remaining binary nonzero score by divisors, exposing one more root in the support-one case, and charge the previously removed cancellation separately. By a fixed pigeonhole select one physical head \(i\) with nonzero coefficient and with at least two nonzero complementary coefficients. Write each remaining hyperplane as
\[
                                 a x_i+v\cdot P=b,\qquad a\ne0 ,
\]
where \(P\) is the other three genuine roots in their ordered signs and \(v\) is the uniquely normalized **projected** projective direction (with the same rational scaling applied to \(a,b\)). No statement of same full direction is made.

## 1. Dynamic projected-normal wires on the real high stock

Choose an original level dyad \(m_C\asymp m\ge n^{1+\delta-o(1)}\) with \(N\) exact levels and \(N m^2\ll T\). Assign each true row one of its genuine hyperplanes. Keep only hyperplane groups \((C,H)\) with initial assigned mass above \(m n^{-o(1)}\), and dyad their initial masses to \(\asymp\mu\ge m n^{-o(1)}\). The thin group cost at cutoff \(\mu_0\) is at most \(J N m\mu_0\), against the selected true opposite-weighted mass. Set \(\mu'=\mu n^{-o(1)}\) sufficiently smaller than the retained margins.

Iteratively delete any row whose current weighted fibre \((P,v)\) has mass \(<d\), or delete any entire original \((C,H)\) group whose current mass is \(<\mu'\). The latter deletions are at most \(O(\mu'/\mu)\) of the original selected weight. In the entire set of rows ever deleted for the first reason, the weight per fixed \((P,v)\) is at most \(d\), by looking at its first such deletion. All comparisons hold even if a different full normal and intercept carry that row.

At fixed exact \(K=C-f(x_i)\), re-use the *actual* graph of complementary triples \(P\) and descriptors \(q=(C,x_i,H)\), with \(\ll Jn\) descriptions at \(K\) and \(\ll JnN\) in total. A common descriptor of three noncollinear distinct triples determines its unique anchored affine plane and hence **one** \(v\). Thus their total weighted codegree in the entire wire-deleted graph is at most \(d\), by the first-deletion argument just proved (other row weights are \(\le1\)). The collinear and repeated triples cost \(O(b_q^2)\) at descriptor mass \(b_q\). The linked [true fan third-moment calculation](https://github.com/Su-long-ai/math/blob/7f3f704004473587efa90459db98259f91968351/notes/support-hyperplane-anchored-true-fans.md#2-weighted-price-of-the-cold-incidence-graph) therefore gives the genuine total loss
\[
        W_{\mathrm{wire}}\ll L\left(J n T/m+d^{1/3}J^{2/3}n^{7/6} T^{3/4}\right).
\]
In particular take \(d=n^{1/4+3\delta/4-o(1)}\) with a strict loss margin (more precisely choose it sufficiently below \(W^3/(LJ^2 n^{7/2}T^{9/4})\) after the dyads); positive original weight survives. Every surviving \((P,v)\) has weight at least \(d\) and every surviving \((C,H)\) has weight at least \(\mu'\), **simultaneously in the same final core**. If exactly two complementary coefficients are nonzero, the price improves to the earlier genuine pair bound: a distinct triple pair at exact \(K\) determines \(v\) on those two slots (if both active coordinates agree, injectivity reads the third, so they were not distinct). In this case \(W_{\mathrm{wire}}\ll L(JnT/m+(dJ)^{1/2}nT^{3/4})\), and one can use \(d=n^{1/2+\delta/2-o(1)}\).

## 2. Actual integer incidences, not unrestricted full curves

Fix any surviving projected \(v\). Let \(\mathcal L\) be the \(B_v>0\) distinct genuine labels \((C,a,b)\) of its surviving hyperplanes, in the same fixed scaling of \(v\). For each label draw the cubic graph in real anchor coordinates \((s,K)\)
\[
                     K=C-f((b-s)/a)=C+\lambda^3(s-b)^3+\kappa\lambda(s-b),
                  \qquad \lambda=1/a .
\]
Distinct labels give distinct curves: the cubic and quadratic coefficients read \(a\) (over the reals) and \(b\), then the constant reads \(C\). Any two distinct curves intersect at most three times. For an actual complement \(P\) put \(s=v\cdot P\), \(K=\sum_{j\ne i}f(P_j)\). Mark a curve-point incidence only when there is an actual core row with that complement profile and label. It recovers the genuine raw head \(x_i=(b-s)/a\). In particular two distinct actual points on one label cannot share \(K\), since score injectivity would give \(x_i=x'_i\) and hence \(s=s'\).

There is an essential improvement over the complete real cubic family: **any two distinct anchor points have at most \(L\) common actual labels**. Indeed their two true heads satisfy the nonzero exact divisor equation
\[
                        f(x_i)-f(x'_i)=K'-K\ne0 .
\]
For each of its \(L\) actual solutions, \(s'-s=a(x_i-x'_i)\) reads \(a\), and \(C,b\) follow. Do not count field-valued or arbitrary real solutions of the two profile equations. Pair multiplicity \(L\) applies only to the genuine incidences under consideration.

For completeness draw edges between consecutive **actual marked points** along each of the simple graph curves in any finite restricted point set. There are at most \(B_v\) singleton/end losses, at most \(L\) parallel edges, and at most \(O(B_v^2)\) crossings. An edge that passes through a different curve's vertex can be routed in a small neighbourhood without more than the bounded pair intersection charges: subdivide around the finitely many non-designated vertices and choose local perturbations; each pair of distinct curves meets at most three times and each arc is interior-disjoint from its own other arcs. The standard crossing lemma applied after parallel-edge removal gives
\[
 I_{\rm actual}(X,\mathcal L)\ll L\left(|X|^{2/3}B_v^{2/3}+|X|+B_v\right).
\]
One may absorb fixed powers of the original \(L\) into \(L\). Equivalently, for a sufficiently power-sized true incidence degree \(k\), the number of anchor points of degree at least \(k\) is
\[
                               \ll L\left(B_v^2/k^3+B_v/k\right).             \tag{*}
\]
This simple crossing proof is the two-degrees-of-freedom [Pach–Sharir argument](https://doi.org/10.1017/S0963548397003192) on an explicitly restricted integer incidence set; the complete real family need not satisfy the same two-point bound.

Each counted anchor \((K,s)\) has actual degree at least \(d\): one real \(P\) in that profile has \((P,v)\)-wire weight at least \(d\), and a given label has at most one row with this same \(P\) by the head readout. Let \(r(K,s)\) count actual distinct \(P\)'s in that profile. The true moment bounds are
\[
                       r(K,s)\ll Ln,\qquad \sum_{K,s}r(K,s)^2\ll Ln^3 .
\]
These include exactly two active complementary coefficients, by the [binary-on-line and actual singleton calculation](https://github.com/Su-long-ai/math/blob/cd86464bdded47ef699f4be03e13f69ecec88f58/notes/support-hyperplane-normal-wire-core.md#2-real-same-direction-graph-points-pay-a-nonzero-wire-head). The total true rows at an anchor and label are at most \(r(K,s)\); one is not multiplying incidences with independently sampled triples.

Split each true-degree dyad \(k\ge d/2\) in (*) into the two terms. For \(O(L B_v^2/k^3)\) points use the \(\ell^2\) bound, and for \(O(L B_v/k)\) use the pointwise multiplicity. Their weighted row mass is at most
\[
                     L\left(n^{3/2}B_v/\sqrt k+n B_v\right).
\]
Sum the dyads (there are \(O(\log n)\)); each surviving label has actual assigned mass at least \(\mu'\), so
\[
                        \mu'\ll L(n^{3/2}/\sqrt d+n).
\]
Thus at every surviving \(v\), \(\mu'\gg Ln\) forces the **same-stock** inequality \(\mu'^2d\ll Ln^3\). It contradicts \(\delta>3/11\) with the triple core, since \(2+2\delta+1/4+3\delta/4>3\). When the actual full support has exactly three nonzero coefficients, the pair core already contradicts \(\delta>1/5\). These thresholds are genuine partial prices on the arbitrary adaptive hyperplane branch. No count of the unknown directions was used.

[Exact regression](../experiments/check_hyperplane_projected_wire_price.py) verifies distinct changing full normals in one physical projected wire, dynamic deletions with original weights, and the two-point global raw divisor readout on genuine multianchor labels.

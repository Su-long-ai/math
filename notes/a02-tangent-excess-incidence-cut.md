# A02 — a target-scale tangent-excess incidence cut

**Status: PROVED.**

Work on one fixed pure-cubic scalar level \(t\).  For a nondegenerate
four-root block write its full-moment cell as
\[
p=(h,q,R),\qquad 12R=h^4+3q^2-4th.
\]
For a second block on the same level write
\[
p'=(H,Q,R'),\qquad 12R'=H^4+3Q^2-4tH.
\]

The quartic surface is the graph
\[
R=f_t(h,q)=\frac{h^4+3q^2-4th}{12}.
\]

## 1. Exact tangent excess

Define twelve times the vertical excess of \(p'\) above the tangent plane at
\(p\):
\[
\mathcal E_p(p')
=
12(R'-R)-4(h^3-t)(H-h)-6q(Q-q).
\tag{1}
\]
The exact Bregman identity from the surface calculation gives
\[
\boxed{
\mathcal E_p(p')
=(H-h)^2(H^2+2hH+3h^2)+3(Q-q)^2.
}
\tag{2}
\]
Equivalently,
\[
\mathcal E_p(p')
=(H^2-h^2)^2+2h^2(H-h)^2+3(Q-q)^2.
\tag{3}
\]

Thus \(\mathcal E_p(p')\) is a nonnegative integer and it vanishes only when
\[
(H,Q)=(h,q),
\]
hence also \(R'=R\).  Equal full-moment cells are already part of the paid
equal-resultant diagonal.

Put
\[
d=H-h,\qquad s=Q-q.
\]
Since
\[
H^2+2hH+3h^2
=6h^2+4hd+d^2
\ge \frac{d^2}{3},
\]
we have the two independent lower bounds
\[
\boxed{\mathcal E_p(p')\ge \frac{d^4}{3}},
\qquad
\boxed{\mathcal E_p(p')\ge 3s^2}.
\tag{4}
\]
There is also the anchor-sensitive bound from (3),
\[
\mathcal E_p(p')\ge 2h^2d^2+3s^2.
\tag{5}
\]

## 2. Counting near-tangent full-moment cells

Let \(K\ge1\).  If
\[
0\le \mathcal E_p(p')\le K,
\]
then by (4)
\[
|H-h|\le (3K)^{1/4},
\qquad
|Q-q|\le (K/3)^{1/2}.
\]
Therefore the number of possible integer defect pairs \((H,Q)\) is
\[
O\!\left((1+K^{1/4})(1+K^{1/2})\right)
=
O(1+K^{3/4}).
\tag{6}
\]

For each prescribed \((t,H,Q)\), the resultant \(R'\) is fixed by the quartic
identity.  On the four-distinct branch \(R'\ne0\), and the existing fixed
resultant shape theorem gives
\[
\#\{\text{actual blocks in this full cell}\}
\ll_\eta M^\eta.
\tag{7}
\]
Hence for **every fixed first block**
\[
\boxed{
\#\{p':0\le\mathcal E_p(p')\le K\}
\ll_\eta M^\eta(1+K^{3/4}).
}
\tag{8}
\]

The refined version from (5), for \(h\ne0\), is
\[
\ll_\eta
M^\eta
(1+K^{1/2})
\left(
1+\min\!\left(K^{1/4},\frac{K^{1/2}}{|h|}\right)
\right).
\tag{9}
\]
No average over \(h\) is used.

## 3. Mixed eight-point consequence

There are at most \(n^4\) choices for the first actual block.  Summing (8),
the number of ordered same-level four-distinct block pairs satisfying
\[
\mathcal E_p(p')\le K
\]
is
\[
\boxed{
N_{\rm tan}(K)
\ll_\eta M^\eta n^4(1+K^{3/4}).
}
\tag{10}
\]

At the critical density \(M\asymp n^2\), taking
\[
K=n^{4/3}
\]
gives exactly
\[
\boxed{N_{\rm tan}(n^{4/3})\ll_\eta M^\eta n^5.}
\tag{11}
\]

Thus the target-scale residual may delete the entire near-tangent region
\[
\mathcal E_p(p')\le n^{4/3-o(1)}
\]
without spending more than the allowed fifth scale.

More generally, if a hypothetical branch contributes \(n^{5+\delta}\), then
choosing for example
\[
K=n^{4/3+\delta}
\]
gives
\[
N_{\rm tan}(K)
\ll_\eta M^\eta n^{5+3\delta/4},
\tag{12}
\]
which is power-smaller than \(n^{5+\delta}\).  With arbitrary fixed
\(\rho>0\), one may push to
\[
K=n^{4/3+4\delta/3-\rho}
\]
and still obtain a factor \(n^{-3\rho/4+o(1)}\) below the excess scale.

Consequently a genuine \(n^{5+\delta}\) excess can be trimmed so that every
retained pair satisfies the additional separation
\[
\boxed{
\mathcal E_p(p')
>
n^{4/3+\delta}
}
\tag{13}
\]
using the convenient nonoptimal choice above.

## 4. Relation to existing resultant cuts

This is not the same as a small resultant-difference cut.  By (1),
\(\mathcal E_p(p')\) subtracts the complete tangent-linear prediction
\[
4(h^3-t)(H-h)+6q(Q-q)
\]
from \(12(R'-R)\).  Large \(|R'-R|\) can coexist with small tangent excess,
and conversely.

So (10) adds a genuinely different separation condition to the already paid
branches:

* equal / short-list resultant differences;
* small reduced resultant ratios;
* cross-gap divisibility;
* now, small quartic tangent excess.

It also does not assume that the partner lies on a preselected algebraic
curve.  The whole interval \(0\le\mathcal E\le K\), containing \(K+1\)
possible integer level curves, is counted simultaneously.  At
\(K=n^{4/3}\) this is much larger than the subpower curve menus allowed by
the generic adaptive bounded-degree-curve theorem.

## 5. Exact limit of the argument

The exponent \(3/4\) in (10) comes from a genuinely anisotropic lattice box:
\[
|H-h|\ll K^{1/4},
\qquad
|Q-q|\ll K^{1/2}.
\]
Without further arithmetic input, counting all integer pairs in this box
cannot be replaced by a subpower bound.  The result therefore gives a strong
**exclusion cut**, not a proof that a generic collision must have small
tangent excess.

The next A02 question is whether many pairs with simultaneously

* large \(|R-R'|\),
* large reduced resultant ratio,
* no cross-gap divisibility,
* and large \(\mathcal E_p(p')\)

can coexist on the same broad heavy levels.  That is the genuine
two-cell-incidence remainder.

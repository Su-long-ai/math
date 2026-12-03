# C01 checkpoint — exact weighted first-difference decomposition of the J17 theta

**Status: PROVED weighted replacement for the unweighted prefix-tree extraction. Scalar eighth remains OPEN at operator placement of the selected return coordinate.**

C08 checkpoint 38 extracts a fixed first nonzero Laurent return order
\[
2\le m\le17
\]
by an unweighted prefix-tree argument on pairwise distinct truncated jets
\[
J_{17}(F)=(c_2,\ldots,c_{17}).
\]

For the scalar problem, the physically relevant arm masses are not uniform.  This checkpoint gives an exact weighted replacement which does **not** choose one representative per prefix child and therefore does not lose unknown reciprocal-row mass.

The key observation is elementary but strong:

> every ordered pair of arms with different full \(J_{17}\)-jets has one unique first differing order \(m\) and one unique common prefix node.

Hence the entire weighted off-diagonal arm-pair mass decomposes **exactly** over the 16 possible first-return orders.

Because a fixed full jet has only \(M^{o(1)}\) physical arms at a fixed source root, its diagonal jet mass is controlled by the original arm \(\ell^2\) mass.

Therefore any polynomial coherence
\[
\left(\sum_i w_i\right)^2
\gg
M^{o(1)}
\sum_i w_i^2
\]
forces one fixed order \(m\le17\) to carry a constant fraction of the genuine weighted pair mass.

This removes the weighted/unweighted gap in the **fixed-order extraction itself**.

No regularization and no choice of one heavy arm per jet is needed.

---

## 1. Physical arm weights and full-jet cells

Let
\[
\mathcal A
\]
be a common-boundary physical theta at one fixed source root, and give every arm
\[
F\in\mathcal A
\]
a nonnegative physical mass
\[
w_F\ge0.
\]

The weight may contain the original reciprocal-row factors and every already-retained deterministic coefficient.

Put
\[
W=\sum_{F\in\mathcal A}w_F,
\qquad
Q=\sum_{F\in\mathcal A}w_F^2.
\tag{1}
\]

For one full truncated jet
\[
j=(c_2,\ldots,c_{17}),
\]
let
\[
\mathcal A_j
=
\{F:J_{17}(F)=j\}
\]
and
\[
W_j
=
\sum_{F\in\mathcal A_j}w_F.
\tag{2}
\]

C08 checkpoint 38 uses the local full-jet fibre theorem:
\[
\boxed{
|\mathcal A_j|
\le
K,
\qquad
K=M^{o(1)}.
}
\tag{3}
\]

By Cauchy inside one jet cell,
\[
W_j^2
\le
|\mathcal A_j|
\sum_{F\in\mathcal A_j}w_F^2
\le
K
\sum_{F\in\mathcal A_j}w_F^2.
\]

Summing all full jets,
\[
\boxed{
\sum_jW_j^2
\le
KQ.
}
\tag{4}
\]

Thus concentration on identical full jets is already charged by the original arm square function.

---

## 2. Prefix nodes

For
\[
m\in\{2,\ldots,17\},
\]
a prefix node at depth \(m-1\) is a fixed vector
\[
v=(c_2,\ldots,c_{m-1}).
\]

Let
\[
\mathcal J(v)
\]
be the full jets below \(v\).

For one next-coordinate value
\[
a\in\mathbf F_p,
\]
write
\[
\mathcal J(v,a)
=
\{j\in\mathcal J(v):c_m(j)=a\}.
\]

Define the aggregated physical masses
\[
W_v
=
\sum_{j\in\mathcal J(v)}W_j,
\]
and
\[
W_{v,a}
=
\sum_{j\in\mathcal J(v,a)}W_j.
\tag{5}
\]

---

## 3. Pair mass whose first difference occurs at one node

Two full jets \(j,j'\) have first differing coordinate exactly \(m\) with common prefix \(v\) iff:
- both lie below \(v\);
- their \(c_m\) child values differ.

Therefore the total **ordered** physical pair mass at that prefix node is
\[
\boxed{
P_v
=
W_v^2
-
\sum_aW_{v,a}^2.
}
\tag{6}
\]

Indeed \(W_v^2\) counts all ordered pairs of physical mass below \(v\), and the second term removes pairs which remain in the same \(c_m\)-child.

Every pair counted by \(P_v\) has:
\[
c_2(F)=c_2(G),\ldots,c_{m-1}(F)=c_{m-1}(G),
\]
but
\[
c_m(F)\ne c_m(G).
\]

Hence its exact relative return has first nonzero Laurent order \(m\) and coefficient
\[
c_m(G)-c_m(F).
\tag{7}
\]

---

## 4. Exact partition of all unequal-jet pair mass

Every ordered pair of **distinct full jets**
\[
(j,j')
\]
has a unique first differing coordinate
\[
m\in\{2,\ldots,17\}
\]
and a unique common prefix \(v\) at depth \(m-1\).

Therefore
\[
\boxed{
W^2-\sum_jW_j^2
=
\sum_{m=2}^{17}
\sum_{v\in\mathcal P_{m-1}}
P_v.
}
\tag{8}
\]

There is no inequality and no combinatorial thinning in (8).

This is the weighted analogue of the prefix-tree first-difference principle.

---

## 5. One fixed return order carries a sixteenth of the off-diagonal mass

There are exactly sixteen candidate orders \(m=2,\ldots,17\).

Hence by (8), some
\[
m_*\in\{2,\ldots,17\}
\]
satisfies
\[
\boxed{
\sum_{v\in\mathcal P_{m_*-1}}
P_v
\ge
\frac1{16}
\left(
W^2-\sum_jW_j^2
\right).
}
\tag{9}
\]

Using (4),
\[
\boxed{
\sum_vP_v
\ge
\frac1{16}
\left(
W^2-KQ
\right).
}
\tag{10}
\]

Thus whenever the physical theta is coherent at a polynomial scale,
\[
W^2
\ge
n^\sigma KQ
\qquad(\sigma>0),
\tag{11}
\]
one gets
\[
\boxed{
\sum_vP_v
\ge
\left(\frac1{16}-o(1)\right)W^2
}
\tag{12}
\]
on one fixed return order \(m_*\).

This is a genuine weighted fixed-order inverse.

---

## 6. Lower-prefix nodes may remain distributed

Equation (12) does **not** force one single prefix node \(v\) to carry all the mass.

That is a feature, not a defect.

The weighted scalar trace need not choose one node if the lower prefix
\[
(c_2,\ldots,c_{m_*-1})
\]
can be retained as a deterministic/Hilbert decoration.

At the purely combinatorial level, (12) proves that the total physical mass of first-order-\(m_*\) returns is large even if it is spread across many prefix cells.

Any later operator argument may sum those cells only in a way justified by its actual retained labels.

This avoids the false step of declaring all prefixes orthogonal.

---

## 7. m=2, m=5, m=8 specialization

The low-order B04 classification proves that if
\[
m_*<9,
\]
then
\[
m_*\in\{2,5,8\}.
\]

So (10) gives a weighted routing directly to the three concrete physical return coordinates:

- \(m=2\): first multilevel B04 voltage, already an existing additive spectral coordinate;
- \(m=5\): second additive voltage, an exact bounded transfer of the determinant palette but not an existing Fourier coordinate;
- \(m=8\): Heisenberg central return, genuinely order-sensitive.

In particular the \(m=5\) branch now inherits real weighted pair mass from the original theta; it is not merely an unweighted polynomial family.

---

## 8. Combine with weighted B_h partition after fixing one prefix node

The separate weighted \(B_h\)-partition checkpoint applies inside any fixed node \(v\) once its child return colours
\[
a=c_m
\]
are viewed as the colour set.

If a later operator argument needs one node rather than the distributed sum in (12), it may:
- dyadically localize the node masses \(P_v\);
- select a contributing node;
- then use the weighted \(B_h\) partition with a completely quantified loss.

The important point is that the earlier fixed-order step has already preserved the total physical pair mass exactly up to the factor \(16\).

---

## 9. Consequence for the operator-placement question

The former unweighted prefix-tree argument left open a possible loophole:

> perhaps all physically important reciprocal-row weight lies on the arms discarded when choosing distinct full jets / one child per prefix.

Equations (4)--(12) close that loophole.

A fixed full jet can hide only \(M^{o(1)}\) times the original arm square function. Therefore any polynomial coherent theta mass must appear in unequal-jet pairs, and one fixed return order captures a constant fraction of it.

Thus the remaining branch-B obstruction is genuinely operator placement of the selected physical return coordinate; it is **not** loss of weight in the fixed-order combinatorics.

No global STATUS.md or HANDOFF.md edit is made.

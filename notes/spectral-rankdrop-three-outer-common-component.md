# Spectral branch — boundary-square rank-drop inverse via three outer pairs

**Branch:** \`research/spectral-signed-positive-transfer\`  
**Status: PROVED book-local boundary-square dichotomy. The unrestricted scalar eighth remains OPEN.**

The fixed-outer Jacobian program has reached a sharp normalization gate.

For one actual ordered outer pair \(b=(s,u)\), let \(c_b\) be the number of
center leaves in a dyadic root-private synchronized \(K\)-book which lie on
the live rank-drop / denominator-degenerate center carrier after the finite
two-port role refinement.

The global seven-root Schwartz--Zippel theorem gives an \(n^{-1}\) raw
occupancy saving, but it does not imply any sublinear bound on one selected
\(K\)-book: an arbitrary \(K\)-point matching may lie on one bounded-degree
surface.

The correct object is the **boundary square**
\[
\sum_b c_b^2.
\]

This note proves the following local inverse.

> For every fixed \(0<\alpha<1/3\), either
> \[
> \sum_b c_b^2\le K^{4-\alpha},
> \]
> which is already a \(K^{-\alpha}\) saving at the positive common-boundary
> square level, or there exist three distinct actual ordered outer pairs
> \(b_1,b_2,b_3\) such that their three specialized center rank-drop
> polynomials have
> \[
> \gg K^{1-3\alpha-o(1)}
> \]
> common physical centers.
>
> For polynomial \(K\), those three bounded-degree surfaces therefore share
> a positive-dimensional algebraic component in center space.

Taking \(\alpha=1/4\) gives the clean dichotomy
\[
\boxed{
K^{-1/4}\text{ boundary-square saving}
\quad\text{or}\quad
\text{three outer pairs share a rank-drop center curve carrying }
K^{1/4-o(1)}\text{ centers}.
}
\]

This is strictly stronger than the previous one-outer specialization split
and preserves the original common-boundary square.

---

## 1. Exact dyadic boundary-square normalization

Work in one root-private synchronized book
\[
\mathcal B=\{R_1,\ldots,R_K\}
\]
after the genuine row-population dyadic refinement
\[
N_{g(R)}\asymp G.
\]

Every retained two-port walk has the original weight
\[
\omega(W)\asymp G^{-4}.
\]

There are
\[
B=K(K-1)\asymp K^2
\]
ordered outer pairs
\[
b=(s,u),
\qquad s\ne u.
\]

For one \(b\), the eligible center set has size at most
\[
K-2<K.
\]

Let
\[
c_b
=
\#\{\text{critical center leaves for }b\}
\]
after all live physical restrictions.

Then the critical part of the positive common-boundary square satisfies
\[
\mathcal C_{\rm crit}
\asymp
G^{-8}\sum_b c_b^2
\tag{1}
\]
up to the already-present fixed role and \(M^{o(1)}\) factors.

The complete-book positive scale is
\[
\mathcal C_{\rm pos}
\asymp
K^4G^{-8}.
\tag{2}
\]

Thus
\[
\boxed{
\frac{\mathcal C_{\rm crit}}{\mathcal C_{\rm pos}}
\asymp
\frac{\sum_b c_b^2}{K^4}.
}
\tag{3}
\]

No raw seven-root ambient count appears in (3).

---

## 2. Finite role refinement does not change the exponent

For a fixed actual outer pair \(b=(s,u)\), the deterministic two-port
construction chooses one target chord from \(s\) and one from \(u\).

There are only \(O(1)\) role pairs; in the current implementation at most
\(16\).

For each \(b\), choose one role pair which maximizes the number of critical
centers and write that refined number as \(\widetilde c_b\). Then
\[
\widetilde c_b\ge c_b/O(1).
\tag{4}
\]

Hence
\[
\sum_b\widetilde c_b^2
\gg
\sum_bc_b^2
\tag{5}
\]
up to a fixed constant.

For the rest of the proof replace \(c_b\) by this role-refined count.  The
two actual target chords
\[
d_1(b),d_2(b)
\]
are now literally fixed for every center counted by \(c_b\).

Therefore one specialized denominator-cleared rank-drop polynomial
\[
\boxed{
F_b(X,j_1,j_2)
}
\tag{6}
\]
is attached to the actual outer pair \(b\).

Its degree is bounded only in terms of the fixed cubic \(P\).

---

## 3. Large square mass forces large first incidence mass

Let
\[
I
=
\sum_b c_b
\tag{7}
\]
be the number of critical outer-pair/center incidences.

Since
\[
0\le c_b\le K,
\]
\[
c_b^2\le Kc_b.
\]

Therefore
\[
\boxed{
I
\ge
K^{-1}\sum_b c_b^2.
}
\tag{8}
\]

Fix
\[
0<\alpha<1/3.
\]

If
\[
\sum_b c_b^2
<
K^{4-\alpha},
\tag{9}
\]
then by (1)--(3)
\[
\boxed{
\mathcal C_{\rm crit}
\le
K^{-\alpha+o(1)}
\mathcal C_{\rm pos},
}
\tag{10}
\]
which already pays the critical branch by a fixed power whenever
\(K\ge n^{\delta-o(1)}\).

So assume from now on
\[
\boxed{
\sum_b c_b^2
\ge
K^{4-\alpha}.
}
\tag{11}
\]

Then
\[
\boxed{
I\ge K^{3-\alpha}.
}
\tag{12}
\]

---

## 4. View criticality as a bipartite incidence graph

Let the left vertex set be the ordered outer pairs
\[
\mathscr B
=
\{(s,u)\in\mathcal B^2:s\ne u\},
\qquad
|\mathscr B|\asymp K^2.
\]

Let the right vertex set be the center leaves
\[
\mathcal B.
\]

Join
\[
b\sim r
\]
iff the center \(r\) is critical for the role-refined outer pair \(b\), i.e.
\[
F_b(r)=0
\]
on the live chart.

For one center \(r\), put
\[
d_r
=
\#\{b\in\mathscr B:b\sim r\}.
\tag{13}
\]

Then
\[
\sum_rd_r=I.
\tag{14}
\]

The total number of ordered triples of outer pairs together with a common
critical center is
\[
\sum_r d_r^3.
\tag{15}
\]

Convexity gives
\[
\sum_rd_r^3
\ge
K\left(\frac IK\right)^3
=
\frac{I^3}{K^2}.
\tag{16}
\]

Using (12),
\[
\boxed{
\sum_rd_r^3
\ge
K^{7-3\alpha}.
}
\tag{17}
\]

---

## 5. Repeated outer pairs are negligible

Equation (17) counts ordered triples
\[
(b_1,b_2,b_3)
\]
with possible repetitions.

The number of ordered triples with at least one equality among
\(b_1,b_2,b_3\) is
\[
O(|\mathscr B|^2)
=
O(K^4).
\]

Each such triple has at most \(K\) common center leaves.

Hence all repeated-boundary triples contribute at most
\[
\boxed{
O(K^5)
}
\tag{18}
\]
to (15).

Since
\[
\alpha<1/3<2/3,
\]
\[
K^{7-3\alpha}\gg K^5.
\]

Thus for large polynomial \(K\), a fixed positive proportion at the exponent
level of (17) comes from triples of **three distinct actual outer pairs**.

There are at most
\[
|\mathscr B|^3
\ll
K^6
\]
such ordered triples.

Therefore some three distinct actual outer pairs
\[
\boxed{
b_1,b_2,b_3
}
\tag{19}
\]
have at least
\[
\boxed{
\gg
K^{1-3\alpha}
}
\tag{20}
\]
common critical center leaves, up to the existing subpower provenance
factor.

For \(\alpha=1/4\),
\[
\boxed{
\#\bigl(
N(b_1)\cap N(b_2)\cap N(b_3)
\bigr)
\gg
K^{1/4-o(1)}.
}
\tag{21}
\]

---

## 6. Physical centers give many distinct residue center triples

The center map uses the actual center variables
\[
(X,j_1,j_2)
\]
or equivalently
\[
(X,Y_1,Y_2),
\qquad
j_i=X-Y_i.
\]

On the historical critical scale
\[
p\asymp M,
\]
the residue multiplicity of the physical root set is
\[
\lambda_p\le1+M/p=O(1).
\]

The fixed exact center level recovers the fourth center root with bounded
degree, and the finite role/provenance multiplicity is \(M^{o(1)}\).

Therefore the common physical center set in (20) supplies
\[
\boxed{
K^{1-3\alpha-o(1)}
}
\tag{22}
\]
distinct residue center triples.

Every one of them lies on the three specialized bounded-degree surfaces
\[
F_{b_1}=0,
\qquad
F_{b_2}=0,
\qquad
F_{b_3}=0.
\tag{23}
\]

---

## 7. Bézout forces a common positive-dimensional component

Let
\[
D
\]
be a common degree bound for all live-chart specialized polynomials
\(F_b\).

If the affine common zero set
\[
V(F_{b_1},F_{b_2},F_{b_3})
\subset\overline{\mathbf F}_p^3
\]
is zero-dimensional, standard Bézout gives
\[
\boxed{
\#V(F_{b_1},F_{b_2},F_{b_3})
\le
D^3
}
\tag{24}
\]
counting multiplicity.

But (22) tends to infinity polynomially for every
\[
\alpha<1/3.
\]

Hence, outside the finite bad-prime set already excluded throughout the
Jacobian theory, (24) is impossible for large \(n\).

Therefore
\[
\boxed{
\dim
V(F_{b_1},F_{b_2},F_{b_3})
\ge1.
}
\tag{25}
\]

Equivalently, the three distinct actual outer pairs share a
positive-dimensional rank-drop component in the genuine center variables.

Moreover that component contains at least
\[
K^{1-3\alpha-o(1)}
\]
physical centers from the same root-private synchronized book.

---

## 8. Resulting book-local dichotomy

Combining Sections 3--7:

For every fixed
\[
0<\alpha<1/3,
\]
one of the following holds.

### A. Boundary-square payment

\[
\boxed{
\mathcal C_{\rm crit}
\le
K^{-\alpha+o(1)}
\mathcal C_{\rm pos}.
}
\tag{26}
\]

This is a genuine fixed-power gain because the heavy-strip inverse gives
\[
K\ge n^{\delta-o(1)}.
\]

### B. Common-component inverse

There are three distinct actual ordered outer pairs
\[
b_1,b_2,b_3
\]
such that
\[
F_{b_1},F_{b_2},F_{b_3}
\]
share a positive-dimensional center component and that component carries
\[
\boxed{
\gg
K^{1-3\alpha-o(1)}
}
\tag{27}
\]
actual center leaves from the same synchronized root-private book.

Taking
\[
\alpha=\frac14
\]
gives
\[
\boxed{
\text{either }K^{-1/4+o(1)}\text{ critical-square saving,}
}
\]
or
\[
\boxed{
\text{three outer pairs share a center rank-drop curve with }
K^{1/4-o(1)}\text{ physical centers.}
}
\tag{28}
\]

---

## 9. Why this is stronger than the previous specialization split

The previous fixed-outer theorem had two possibilities:

1. \(F_b\not\equiv0\), but an arbitrary \(K\)-point center set may still lie
   on \(F_b=0\);
2. \(F_b\equiv0\), forcing a bounded-degree outer carrier.

The present argument does not require one \(F_b\) to vanish identically.

Instead, if critical mass is large **at the true squared boundary
normalization**, it synchronizes three different actual outer pairs onto the
same positive-dimensional center component.

Thus the obstruction has changed from

\[
\text{one arbitrary surface containing one matching}
\]

to

\[
\boxed{
\text{three distinct physical outer pairs sharing one rank-drop center
component.}
}
\]

That is a much more rigid algebraic object.

---

## 10. Exact successor

The next arithmetic theorem is now localized to the common-component branch.

For three actual outer pairs
\[
b_1,b_2,b_3,
\]
classify the condition
\[
\dim V(F_{b_1},F_{b_2},F_{b_3})\ge1.
\]

Because all \(F_b\) have bounded degree and their coefficients are
bounded-degree functions of the actual outer roots, this is a bounded
algebraic-dependence condition in the outer data.

A successful successor may take either form:

1. prove that common-component triples lie in an already-paid
   affine/reflection/repeated-score/cross-prime carrier;
2. construct a finite Macaulay/subresultant certificate for
   positive-dimensional common intersection and apply the existing
   characteristic-zero / finite-field incidence machinery to the actual
   outer roots;
3. show that a polynomial family of outer triples sharing one component
   forces one specialized \(F_b\) to be identically critical, reducing to
   the already isolated outer-specialization carrier.

The important normalization point is already closed:

> no local sublinear estimate for one rank-drop surface is needed.
> The boundary square itself amplifies a genuinely bad branch until three
> independent outer specializations must share algebraic center geometry.

The unrestricted scalar eighth remains OPEN.


---

## 11. The three outer pairs may be chosen on six distinct book leaves

The conclusion in Section 5 can be strengthened in a way that matters for
the next algebraic step.

A boundary is an ordered outer pair
\[
b=(s,u),
\qquad s\ne u.
\]

Call an ordered boundary triple
\[
(b_1,b_2,b_3)
\]
**outer-disjoint** if its six outer slots are six distinct leaves of the
root-private synchronized book.

The number of ordered boundary triples which are not outer-disjoint is
\[
\boxed{O(K^5).}
\tag{29}
\]

Indeed, choose which two of the six slots are equal in \(O(1)\) ways and
then choose the remaining at most five leaf values in \(O(K^5)\) ways.

Every boundary triple has at most \(K\) common center leaves.  Therefore the
total contribution to the triple-incidence sum
\[
\sum_r d_r^3
\]
from non-outer-disjoint boundary triples is at most
\[
\boxed{O(K^6).}
\tag{30}
\]

On the bad square branch, Section 4 gives
\[
\sum_r d_r^3
\ge
K^{7-3\alpha}.
\tag{31}
\]

For every
\[
\alpha<1/3,
\]
\[
7-3\alpha>6.
\]

Hence (30) is lower order at the exponent scale.  Consequently the triple
in Sections 5--7 may be chosen so that
\[
\boxed{
b_1=(s_1,u_1),\quad
b_2=(s_2,u_2),\quad
b_3=(s_3,u_3)
}
\tag{32}
\]
with
\[
\boxed{
s_1,u_1,s_2,u_2,s_3,u_3
\text{ all distinct.}
}
\tag{33}
\]

The same averaging gives
\[
\boxed{
\#\bigl(
N(b_1)\cap N(b_2)\cap N(b_3)
\bigr)
\gg
K^{1-3\alpha-o(1)}.
}
\tag{34}
\]

Because a center used by a walk is distinct from both outer leaves of that
walk, any center common to all three boundaries is also distinct from all
six leaves in (33).

Thus the exceptional configuration contains

- six pairwise distinct outer book leaves;
- one polynomial family of additional center leaves;
- all seven leaf roles lying in the same root-private synchronized book;
- hence pairwise disjoint physical root sets between every distinct leaf;
- the same exact nonzero strip level and the same original two-row CRT
  provenance.

For \(\alpha=1/4\), the common component contains
\[
K^{1/4-o(1)}
\]
centers while the six outer leaves are completely independent at the book
level.

This removes a potential false explanation of the common component:
it cannot be caused merely by reusing one outer record across the three
specializations.

The properness/classification successor should therefore use the
**six-outer-leaf specialization** from the start.

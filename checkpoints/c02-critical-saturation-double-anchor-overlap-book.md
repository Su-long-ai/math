# C02 checkpoint — near-critical pair saturation forces a double-anchor outer-overlap book

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED second-stage stability inverse at the physical pair critical line. Scalar eighth remains OPEN.

Let \(\mathcal R_G,\mathcal R_H\) be the two dyadic fixed-\(t\) record blocks
from the critical-line comparison, with
\[
R_G=|\mathcal R_G|,\qquad
R_H=|\mathcal R_H|,
\]
and let
\[
N=N_{G,H}
\]
be the number of ordered endpoint-disjoint live record pairs
\[
(q,s)\in\mathcal R_G\times\mathcal R_H.
\]

Assume the near-critical condition
\[
\boxed{
\frac{N^2}{R_GR_H}\ge n^{4-\varepsilon}.
}
\tag{1}
\]

Then there exist

- one physical root \(x_*\);
- one fixed role of \(x_*\) in the \(G\)-records;
- one physical \(H\)-record \(s_*\);
- a family \(\mathcal F\subset\mathcal R_G\)

such that
\[
\boxed{
|\mathcal F|
\ge n^{1-3\varepsilon-o(1)},
}
\tag{2}
\]
and:

1. every \(q\in\mathcal F\) contains \(x_*\) in the same role;
2. distinct \(q,q'\in\mathcal F\) share no physical root other than \(x_*\);
3. the ordinary defects \(h(q)\) are pairwise distinct;
4. every \(q\in\mathcal F\) is endpoint-disjoint from the same record \(s_*\).

Thus the near-\(n^4\) edge-uniform extremizer contains a **double-anchor
book**:

- one common physical root on the outer \(G\)-records;
- one common endpoint-disjoint \(H\)-record on the other side.

Equivalently, if \(s_*\) is used as the center of a Cartesian two-neighbor
wedge, every pair of distinct arms from \(\mathcal F\) lies in the
**outer-overlap** branch of C02 checkpoint 22, and the overlap root is
exactly \(x_*\).

---

## 1. Near-criticality already forces near-maximal pair count

Since
\[
N\le R_GR_H,
\]
we have
\[
\frac{N^2}{R_GR_H}\le N.
\]
Therefore (1) implies
\[
\boxed{
N\ge n^{4-\varepsilon}.
}
\tag{3}
\]

The fixed-\(t\) translation-degree bound gives
\[
R_G,R_H\le n^{2+o(1)}.
\tag{4}
\]

---

## 2. Find a root carrying \(n^{3-\varepsilon}\) pair incidences

For \(q\in\mathcal R_G\), write
\[
d_H(q)
=
\#\{s\in\mathcal R_H:q\cap s=\varnothing
\text{ and }(q,s)\text{ is live}\}.
\]

Then
\[
N=\sum_{q\in\mathcal R_G}d_H(q).
\]

For a physical root \(x\), define
\[
E(x)
=
\sum_{\substack{q\in\mathcal R_G\\x\in V(q)}}d_H(q).
\]
Every \(G\)-record contributes its degree to four root buckets, so
\[
\sum_{x\in A}E(x)=4N.
\]
Hence some root \(x_*\) satisfies
\[
E(x_*)\ge\frac{4N}{n}
\ge n^{3-\varepsilon-o(1)}.
\tag{5}
\]

Fixing one of the four record roles loses only a constant, so there is a
same-role rooted family \(\mathcal Q_0\) with
\[
\boxed{
\sum_{q\in\mathcal Q_0}d_H(q)
\ge n^{3-\varepsilon-o(1)}.
}
\tag{6}
\]

---

## 3. The rooted family has only \(n^{1+o(1)}\) records

At one fixed nonzero exact level \(t\), one fixed physical root in one fixed
role belongs to at most
\[
M^{o(1)}n
\]
clean records.

Indeed, choose one of the other physical roots in \(n\) ways; the final two
roots then lie in one prescribed nonzero binary cubic sum/difference fibre,
which has only \(M^{o(1)}\) completions.

Therefore
\[
\boxed{
|\mathcal Q_0|\le n^{1+o(1)}.
}
\tag{7}
\]

---

## 4. Most useful rooted records have near-quadratic endpoint-disjoint degree

Put
\[
T=n^{2-2\varepsilon}.
\]
The contribution of records in \(\mathcal Q_0\) with
\[
d_H(q)<T
\]
is at most
\[
|\mathcal Q_0|T
\le
n^{3-2\varepsilon+o(1)},
\]
which is lower order than (6).

Hence the high-degree rooted subfamily
\[
\mathcal Q_1
=
\{q\in\mathcal Q_0:d_H(q)\ge n^{2-2\varepsilon}\}
\]
still satisfies
\[
\sum_{q\in\mathcal Q_1}d_H(q)
\ge
n^{3-\varepsilon-o(1)}.
\tag{8}
\]

Since each \(d_H(q)\le R_H\le n^{2+o(1)}\),
\[
\boxed{
|\mathcal Q_1|
\ge n^{1-\varepsilon-o(1)}.
}
\tag{9}
\]

Every member of \(\mathcal Q_1\) has
\[
\boxed{
d_H(q)\ge n^{2-2\varepsilon}.
}
\tag{10}
\]

---

## 5. Make the rooted family outer-private and defect-rainbow

The two-root codegree theorem from the preceding checkpoint says that, after
\(x_*\) and any second physical root are fixed in prescribed roles, only
\(M^{o(1)}\) records remain.

Therefore the greedy outer-root-disjoint extraction loses only
\(M^{o(1)}\).

Likewise, for fixed
\[
x_*,\quad t,\quad h,
\]
only \(M^{o(1)}\) records remain by the signed-triple divisor identity.

Hence from \(\mathcal Q_1\) we may choose
\[
\mathcal Q_2
\]
such that
\[
\boxed{
|\mathcal Q_2|
\ge n^{1-\varepsilon-o(1)},
}
\tag{11}
\]
the records are pairwise disjoint outside \(x_*\), and their \(h\)-values are
pairwise distinct.

Because this only deletes records, every survivor still satisfies (10).
Thus
\[
\sum_{q\in\mathcal Q_2}d_H(q)
\ge
n^{3-3\varepsilon-o(1)}.
\tag{12}
\]

---

## 6. Find one common outer record \(s_*\)

Swap the order of summation in (12):
\[
\sum_{s\in\mathcal R_H}
\#\{q\in\mathcal Q_2:q\sim s\}
\ge
n^{3-3\varepsilon-o(1)}.
\]

Since
\[
R_H\le n^{2+o(1)},
\]
some record \(s_*\in\mathcal R_H\) has
\[
\boxed{
\#\{q\in\mathcal Q_2:q\sim s_*\}
\ge
n^{1-3\varepsilon-o(1)}.
}
\tag{13}
\]

Let that neighbor family be \(\mathcal F\).

Every \(q\in\mathcal F\) is endpoint-disjoint from \(s_*\) by definition,
while different \(q\)'s share exactly \(x_*\) and have distinct defects.
This proves the theorem.

---

## 7. Exact interface with C02 checkpoint 22

Take two distinct arms
\[
q_i,q_j\in\mathcal F
\]
and regard
\[
q_i-s_*-q_j
\]
as a Cartesian two-neighbor wedge centered at \(s_*\).

The center is endpoint-disjoint from each outer record.  However
\[
q_i\cap q_j=\{x_*\}.
\]

Therefore this wedge fails the good-sector role-switch hypothesis of
\`c02-cartesian-good-wedge-role-switch.md\`
in exactly one way:
\[
\boxed{
\text{the two outer records share the single physical root }x_*.
}
\tag{14}
\]

There is no diffuse or multi-root overlap left.

So a near-critical edge-uniform extremizer is forced into the sharply typed
outer-overlap branch which checkpoint 22 had isolated but not quantified.

---

## 8. Why this is useful

The old outer-overlap alternative could in principle have been a complicated
mixture of many roots and many center records.

Near critical saturation collapses it to:

- one center record \(s_*\);
- one overlap root \(x_*\);
- \(n^{1-o(1)}\) pairwise private petals;
- pairwise distinct exact defects \(h\).

This is exactly the format in which a rooted book / common-anchor trace can
retain all petal arithmetic labels without a boundary-pair pigeonhole.

The original dyadic reciprocal-row weights are constant up to factors of two
on the selected block, so the extraction preserves the same polynomial
exponent in weighted mass.

---

## 9. Successor

Work directly on this double-anchor book rather than forcing an
outer-disjoint role-switch.

For every arm \(q_i\), keep the covariance atom
\[
(q_i,s_*),
\]
its physical B09 crossed transition, exact defect \(h_i\), and canonical
phase/lift labels.

The next target is a **rooted book trace**:

> compare two arms \(q_i,q_j\) through the common record \(s_*\) and common
> root \(x_*\); prove that a fixed physical B09/B04 return label has
> \(M^{o(1)}\) arm-pair multiplicity, or else classify the resulting
> one-root resonance into the already-paid shared-root / split-slope lanes.

This avoids the false same-\((p,t)\) A05 role-switch and uses the exact
structure forced by critical saturation.

No global STATUS.md or HANDOFF.md edit is made.

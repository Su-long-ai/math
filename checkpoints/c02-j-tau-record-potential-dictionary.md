# C02 checkpoint 25 — \((\tau,J)\) is a two-dimensional record-potential difference; coboundary alone is not enough

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact two-potential dictionary + no-go. Scalar eighth remains open.

Checkpoint 24 showed that on one fixed exact-level record graph,
the switching frequency \(\tau\) is the difference of an exact record
potential.

The same is true for the C02 potential difference \(J\).

Thus the joint frequency
\[
(\tau,J)
\]
from the Pach--Sharir theorem is exactly a two-dimensional vertex-potential
difference on the physical record graph.

This gives two automatic exact cycle laws, but it also gives a sharp warning:
two coboundary laws by themselves cannot close the problem.  Generic
polygons in \(\mathbb Z^2\) have pairwise distinct edge differences and
still telescope in both coordinates.

Therefore the next cycle saving must use one of the genuinely
**non-coboundary** B03/A05 invariants before absolute values.

## 1. First record potential: alternate pair score

Fix the exact nonzero record level
\[
t.
\]

For
\[
q=(x,y,x',y')
\]
use the alternate outer pair
\[
U(q)=(x,y')
\]
and define
\[
\boxed{
A(q)=T(U(q))=P(x)+P(y').
}
\tag{1}
\]

For two same-\(t\) records,
\[
\boxed{
\tau(q,q')=A(q')-A(q).
}
\tag{2}
\]

This is checkpoint 24.

## 2. Second record potential: the quartic defect potential

After depressed-cubic normalization
\[
P_\kappa(z)=z^3+\kappa z,
\]
write for one signed block

\[
h=x+y'-y-x',
\]
\[
k=x^2+(y')^2-y^2-(x')^2,
\]
and
\[
R=(x-y)(x-x')(y'-y)(y'-x')
\]
in the corresponding ordered two-plus/two-minus convention.

The exact invariant identity is

\[
12R
=
h^4+4\kappa h^2+3k^2-4th.
\tag{3}
\]

Hence

\[
\begin{aligned}
4R-k^2
&=
\frac13\left(
h^4+4\kappa h^2+3k^2-4th
\right)-k^2\\
&=
\frac{h^4+4\kappa h^2-4th}{3}.
\end{aligned}
\]

Define the exact integer record potential

\[
\boxed{
B_t(q)
=
4R(q)-k(q)^2
=
\Psi_t(h(q)),
}
\tag{4}
\]

where

\[
\boxed{
\Psi_t(h)
=
\frac{h^4+4\kappa h^2-4th}{3}.
}
\tag{5}
\]

The right side is automatically integral on every physical record because
it equals \(4R-k^2\).

For two same-level records the C02 joint label is

\[
J(q,q')
=
4(R(q)-R(q'))
-
(k(q)^2-k(q')^2).
\]

Therefore

\[
\boxed{
J(q,q')
=
B_t(q)-B_t(q').
}
\tag{6}
\]

This explains algebraically why the fixed-\(J\) identity eliminates the
quadratic defect \(k\): \(J\) is already the difference of a potential
depending only on \(t\) and the ordinary defect \(h\).

## 3. Joint frequency as a planar difference vector

Define the two-dimensional record potential

\[
\boxed{
\mathcal P_t(q)
=
\big(A(q),B_t(q)\big)
\in\mathbb Z^2.
}
\tag{7}
\]

Then every covariance edge \(q\to q'\) at the same exact level satisfies

\[
\boxed{
\mathcal P_t(q')-\mathcal P_t(q)
=
\big(\tau,-J\big)
}
\tag{8}
\]

under the sign convention (2), (6).

Thus the exact joint cell \((J,\tau)\) from checkpoints 18--20 is literally a
difference-vector cell of the physical record-potential set.

The Pach--Sharir estimate

\[
\mathcal E(J,\tau)
\ll
n^{8/3+o(1)}
\]

is therefore a nontrivial fixed-vector multiplicity theorem for the special
record-potential image.

## 4. Two exact cycle laws

Let

\[
q_1q_2\cdots q_\ell q_1
\]

be any oriented physical record cycle at level \(t\).

Put

\[
\tau_i=A(q_{i+1})-A(q_i),
\]

\[
J_i=B_t(q_i)-B_t(q_{i+1}).
\]

Then

\[
\boxed{
\sum_{i=1}^{\ell}\tau_i=0,
}
\tag{9}
\]

and

\[
\boxed{
\sum_{i=1}^{\ell}J_i=0.
}
\tag{10}
\]

These are exact integer identities.

Checkpoint 24 gives a bounded cycle on which the \(\tau_i\)'s may be chosen
pairwise distinct.  The joint color
\[
(\tau_i,J_i)
\]
is then automatically pairwise distinct as well.

## 5. Fixed B-potential fibres

For later use, note that fixed
\[
B_t(q)=B_0
\]
forces
\[
\Psi_t(h)=B_0,
\]
a quartic equation in \(h\).

Thus there are at most four possible ordinary defects \(h\) before the
known split degeneracies.

For one fixed \((t,h)\), the physical record multiplicity is
\[
M^{o(1)}n
\]
by the existing fixed-defect theorem.

Therefore
\[
\boxed{
\#\{q:B_t(q)=B_0\}
\le
M^{o(1)}n.
}
\tag{11}
\]

In contrast, fixed \(A(q)\) has only \(M^{o(1)}\) records by checkpoint 24.
This asymmetry explains why exact \(\tau\) is locally much easier to
properize than exact \(J\).

## 6. No-go: two coboundary equations do not create cycle saving

The identities (9)--(10) are useful bookkeeping but cannot by themselves
produce a contradiction.

Take any simple integer polygon

\[
v_1,\ldots,v_\ell\in\mathbb Z^2
\]

and define edge differences

\[
d_i=v_{i+1}-v_i.
\]

Automatically

\[
\sum_i d_i=0.
\]

For a generic choice of the vertices, all \(d_i\) are pairwise distinct.

For example, one may choose the first \(\ell-1\) differences as arbitrary
distinct vectors with no partial sum collision and take the last vector to
be their negative sum; after a generic perturbation it is also distinct.

Hence:

> **No-go.** Pairwise distinct joint frequencies together with
> \[
> \sum\tau_i=0,\qquad\sum J_i=0
> \]
> are compatible with completely generic planar potential polygons.
> A cycle-counting proof cannot obtain a power saving from the two
> coboundary constraints alone.

This rules out a tempting but false successor to checkpoint 24.

## 7. What must be added

A successful bounded-cycle theorem must retain at least one invariant that
is not a vertex-potential difference.

The live candidates already present in the repository are:

1. the B03 exact turn vector / cross-edge companion-pair data;
2. the A05 primitive determinant or cross-ratio voltage;
3. the cofactor phase before absolute values;
4. the exact first-lift \(U\) holonomy;
5. an A02 centered switching invariant such as \(W_\square\), provided its
   cycle role is proved rather than assumed.

The canonical high-slope voltage from checkpoint 14 is especially natural:
it is a rational closure law in the actual edge slopes/lifts and is not a
tautological difference of the two record potentials above.

## 8. Updated cycle frontier

The maximal-band survivor now yields a bounded clean physical record cycle
carrying

- pairwise distinct exact \(\tau_i\);
- pairwise distinct joint vectors \((\tau_i,J_i)\);
- exact telescoping in both \(\tau\) and \(J\);
- the genuine first-prime row labels and weights;
- all B03/A05 physical labels surviving the standard conflict thinning.

The next theorem should combine this record-potential polygon with one
non-coboundary edge voltage.  Another positive support count in \(J\) or
\(\tau\) alone is now strictly weaker.

No scalar-eighth closure is claimed.

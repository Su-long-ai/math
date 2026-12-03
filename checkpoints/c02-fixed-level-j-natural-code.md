# C02 checkpoint 03 — a near-linear joint \((J,\Delta\Sigma,\Delta\Tau)\) fibre on one exact level

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED bridge to the live A05 fixed-\((p,t)\) cell. Scalar eighth remains open.

Checkpoint 02 showed that a nonzero potential difference \(J\) forces
\(\delta=h-h'\mid3J\).  Combining that divisor relation with A02's natural
record coordinates gives a substantially sharper statement on one fixed
nonzero exact scalar level:

\[
\boxed{
(D,J,\Delta\Sigma,\Delta\Tau)\text{ fixed},\quad D\ne0,\ J\ne0
\Longrightarrow
\#\{(q,q')\}\ll M^{o(1)}n.
}
\]

This is the first C02 code that is simultaneously adapted to the direct
projected-fiber formulation and to the exact \(t\)-cell used by A01/A05.

## 1. Natural coordinates

For one signed four-root record \(q\), use A02's coordinates
\[
\Sigma(q)=x+y+z+w,\qquad
h(q)=x-y-z+w,
\]
\[
\Tau(q)=x^2+y^2+z^2+w^2,\qquad
k(q)=x^2-y^2-z^2+w^2.
\]
Up to the fixed role permutation, this is the same signed block used in C02.

A02 proves that
\[
(\Sigma,h,\Tau,k)
\]
determines the ordered physical record with absolute multiplicity at most
four.  On the depressed cubic \(P_\kappa(X)=X^3+\kappa X\), the exact scalar
level satisfies
\[
\boxed{
8D
=
-h^3-3h\Sigma^2+6h\Tau+6k\Sigma+8\kappa h.
}
\tag{1}
\]
On the retained positive physical tail \(\Sigma>0\), so prescribed
\[
(D,\Sigma,h,\Tau)
\]
determines \(k\) uniquely, and hence determines the physical record up to
four ordered realizations.

For two same-\(D\) records \(q,q'\), write
\[
u=\Delta\Sigma=\Sigma(q')-\Sigma(q),
\qquad
z=\Delta\Tau=\Tau(q')-\Tau(q).
\tag{2}
\]

## 2. \(D,J\) leave only divisor-many defect pairs

Recall
\[
\Psi(q)=4R(q)-k(q)^2
=
\frac{h^4+4\kappa h^2-4Dh}{3}
\]
and
\[
J=\Psi(q)-\Psi(q').
\]
For \(J\ne0\), put
\[
\delta=h-h'\ne0.
\]
Checkpoint 02 gives
\[
\delta\mid3J
\tag{3}
\]
and
\[
\frac{3J}{\delta}
=
(h+h')(h^2+h'^2+4\kappa)-4D.
\tag{4}
\]

Now fix \(D,J,\delta\) and substitute \(h'=h-\delta\).  Equation (4) becomes
\[
(2h-\delta)\bigl(h^2+(h-\delta)^2+4\kappa\bigr)
=
4D+\frac{3J}{\delta}.
\tag{5}
\]
The left side is a genuine cubic polynomial in \(h\), with leading
coefficient \(4\).  Thus
\[
\boxed{
\#\{(h,h'):D,J,\delta\text{ fixed}\}\le3.
}
\tag{6}
\]
Since \(J\) has polynomial height,
\[
\#\{\delta:\delta\mid3J\}=M^{o(1)}.
\]
Therefore
\[
\boxed{
(D,J)\text{ fixed},\quad J\ne0
\Longrightarrow
\#\{(h,h')\}=M^{o(1)}.
}
\tag{7}
\]

This is stronger than the degree-four graph statement when the exact scalar
level is retained.

## 3. Add \((u,z)\): each first record has only \(O(1)\) partners

Fix one admissible defect pair \((h,h')\) from (7), and fix exact
\[
u=\Delta\Sigma,\qquad z=\Delta\Tau.
\]

Take one physical first record \(q\).  Then
\[
\Sigma'=\Sigma+u,\qquad
\Tau'=\Tau+z
\]
are fixed.  Together with the already fixed \(D,h'\), equation (1) fixes
\(k'\) uniquely.  A02's natural-coordinate fibre theorem then leaves at
most four ordered realizations of \(q'\).

Hence, on each admissible \((h,h')\),
\[
\boxed{
q\text{ fixed and }(D,J,u,z)\text{ fixed}
\Longrightarrow
\#\{q'\}\le4.
}
\tag{8}
\]

## 4. Global fibre on one nonzero exact level

For \(D\ne0\), the direct C02 fixed-\((D,h)\) factorization gives
\[
c_D(h)\ll M^{o(1)}n;
\tag{9}
\]
the only thick exceptional cell is \((D,h)=(0,0)\), so it is absent here.

For each of the \(M^{o(1)}\) possible pairs \((h,h')\) in (7), choose the
first record in at most \(M^{o(1)}n\) ways and then use (8).  Thus
\[
\boxed{
N(D,J,u,z)
:=
\#\left\{
(q,q'):
\begin{array}{l}
D(q)=D(q')=D\ne0,\\
J(q,q')=J\ne0,\\
\Delta\Sigma=u,\ \Delta\Tau=z
\end{array}
\right\}
\ll M^{o(1)}n.
}
\tag{10}
\]

Endpoint-disjointness, first-prime conditions, A02/B09 genericity, and any
other live restrictions only decrease this fibre.

At the critical scale this is
\[
N(D,J,u,z)\le n^{1+o(1)}.
\]

## 5. Constant local degree at a fixed record

Equation (8) gives a stronger local form that does not use (9):
\[
\boxed{
q\text{ fixed},\ D,J,u,z\text{ fixed}
\Longrightarrow
\#\{q'\}=M^{o(1)}
}
\tag{11}
\]
(the only subpower factor is the divisor menu for \(\delta\); for one fixed
\(\delta\) it is at most \(12\), from three \(h\)-branches and four ordered
partner lifts).

Thus the joint code
\[
\lambda(q,q')=(J,\Delta\Sigma,\Delta\Tau)
\tag{12}
\]
has subpower local conflict degree on the graph of same-\(D\) records.

This is exactly the type of local colour needed by a Janzer/conflict-cycle
extraction, provided the original reciprocal row weights are preserved when
the record graph is regularized.

## 6. Interface with A05's maximal-excess cell

A05 proves that a scalar counterexample with fixed power excess yields one
nonzero exact cell \((p_0,t_0)\) whose endpoint-disjoint row-normalized
covariance satisfies
\[
E^{\rm disj}_{p_0,t_0}
\ge n^{-2+\eta-o(1)}
\]
for the relevant excess exponent \(\eta>0\).  In unnormalized row-weighted
mass,
\[
\mathfrak F_{p_0,t_0}
=
n^4E^{\rm disj}_{p_0,t_0}
\ge n^{2+\eta-o(1)}.
\tag{13}
\]

Every atom in this cell is a pair of four-root records on the same exact
nonzero level
\[
D=t_0.
\]
Checkpoint 02 already pays \(J=0\).  On \(J\ne0\), (10) says that one
\((J,u,z)\)-code contains at most \(n^{1+o(1)}\) physical atoms.  Since each
original reciprocal row weight is at most \(1\), its weighted mass is no
larger than its physical multiplicity.  Therefore (13) forces
\[
\boxed{
\#\{(J,\Delta\Sigma,\Delta\Tau)\text{ codes in the live cell}\}
\ge
n^{1+\eta-o(1)}.
}
\tag{14}
\]

So the bad A05 cell is not merely superlinear in active rows: it is
simultaneously **superlinear in an exact C02/A02 transition code**.

No row weight has been discarded in deriving the lower mass (13); the
inequality “weighted code mass \(\le\) physical code multiplicity” is used
only in the final support lower bound.

## 7. Important negative result: \(J\) itself is a coboundary

Because
\[
J(q,q')=\Psi(q)-\Psi(q'),
\]
the signed \(J\)-sum around every closed record cycle telescopes:
\[
J(q_1,q_2)+J(q_2,q_3)+\cdots+J(q_m,q_1)=0.
\tag{15}
\]

Therefore **do not** try to close C02 by treating the signed sum of \(J\)'s
as a new cycle phase.  It is exactly a vertex potential difference.

The value of \(J\) is its support/divisor rigidity and its interaction with
the independent A02 shifts \((u,z)\), not a non-cocyclic holonomy.

This mirrors the earlier warning that exact carries on A05 cycles are
coboundaries.

## 8. Successor

The remaining high-value step is now sharply localized:

> Build the fixed-\(t_0\) record-pair graph with the original
> \(1/(N_gN_h)\) weights, use (11) to add
> \((J,\Delta\Sigma,\Delta\Tau)\) as a subpower local conflict colour, and
> prove a weight-preserving regularization / cycle extraction.  On the
> resulting root-private cycle or common-boundary theta, combine this code
> with B03's near-injective exact turn vector.

A failure of that step should produce an explicit weighted concentration
counterexample; pointwise fixed-\(J\), fixed-\((J,\delta)\), and fixed
\((D,J,u,z)\) fibres are now all closed.

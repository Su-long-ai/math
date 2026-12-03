# Adversarial verifier — one generic fixed-outer rank-drop surface is an irreducible degree-28 carrier

**Status:** exact symbolic specialization / adversarial evidence for the shape of the remaining fixed-outer critical locus. This is not a uniform theorem in the target chords.

Continue from the proved generic-rank theorem for
\[
\Phi_{d_1,d_2}(X,j_1,j_2)=(C,Z,Q).
\]

Use the same target chords employed in the repository's universal-Jacobian certification,
\[
d_1=(11,7),\qquad d_2=(13,9),
\]
and take
\[
P(X)=X^3+X
\qquad(\kappa=1).
\]

The center chords are
\[
c_1=(X,X-j_1),\qquad c_2=(X,X-j_2).
\]

With the literal repository definitions
\[
C=P(X-j_1)+P(X-j_2),
\]
\[
Z=-\zeta(c_1,d_1)+\zeta(c_2,d_2),
\]
\[
Q=\theta(c_2,d_2)\theta(c_1,d_1)^{-1},
\]
form
\[
\mathfrak J
=
\det\frac{\partial(C,Z,Q)}{\partial(X,j_1,j_2)}.
\]

Write the reduced rational functions
\[
Z=Z_n/Z_d,\qquad Q=Q_n/Q_d.
\]
Instead of expanding rational derivatives, use the polynomial rows
\[
R_Z=
Z_d\nabla Z_n-Z_n\nabla Z_d
=
Z_d^2\nabla Z,
\]
\[
R_Q=
Q_d\nabla Q_n-Q_n\nabla Q_d
=
Q_d^2\nabla Q.
\]
Then
\[
F(X,j_1,j_2)
=
\det(\nabla C,R_Z,R_Q)
=
Z_d^2Q_d^2\mathfrak J.
\tag{1}
\]

For this specialization, exact symbolic computation over \(\mathbf Q\) gives:

\[
\boxed{
\deg F=28,
\qquad
\#\operatorname{supp}(F)=2619.
}
\tag{2}
\]

More importantly,
\[
\boxed{
F=-4\,F_{28},
\qquad
F_{28}\in\mathbf Z[X,j_1,j_2]
\text{ irreducible over }\mathbf Q.
}
\tag{3}
\]

There is exactly one nonconstant factor, with exponent one.

## Consequence

For this generic target specialization, the rank-drop locus on the live rational chart is one irreducible degree-28 surface after denominator clearing.

In particular it is **not** a union of obvious low-degree center-only lanes such as

- \(j_1=j_2\);
- one fixed center gap;
- one fixed native score;
- one linear/quadratic role-degeneracy factor;

unless such a lane is already part of a denominator chart excluded before (1).

This does not prove that every target specialization has an irreducible critical surface. It does prove that a universal strategy which hopes to factor the Jacobian rank-drop into a fixed menu of simple center degeneracies cannot be correct.

Any universal factor with positive center degree that remained nonconstant under this specialization would force a nontrivial factorization of \(F\), contradicting (3).

## Verifier implication

The fixed-outer P0 should be treated as a genuine bounded-degree surface-incidence problem, not as another finite case split over the standard zero-gap/zero-score masks.

Useful next attacks are:

1. bound actual-root points on the critical surface while both the center exact level and the synchronized p/q provenance are retained;
2. intersect the degree-28 carrier with the exact cubic center-level equation and test whether the remaining curves are generically high genus / non-group-like;
3. identify target-chord specializations where the degree drops or factors, and charge those target pairs separately;
4. use a second independent prime only if its critical equation is attached before the center completion; do not exactify one modular degree-28 equation for free.

No scalar-eighth closure is claimed.

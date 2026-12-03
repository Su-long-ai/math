# C01 checkpoint — one A01 score row has a uniformly sparse gap/cofactor operator

**Status: PROVED exact row-conditioned operator theorem. Scalar eighth remains OPEN only after coupling the two chords of a record and the opposite covariance row.**

A01's complete cofactor-chirp identity is exact for separable coefficients,
but the unrestricted gap kernel has an arbitrary-coefficient obstruction.

On one genuine first-prime **score row**, that unrestricted obstruction
disappears at the single-chord level.

Fix a good prime \(p>3\), the cleaned A01 root core on which
\[
P(A_p)\pmod p
\]
is injective, and one nonzero score row
\[
\mathcal R_g
=
\{(x,y)\in A_p^2:
P(x)-P(y)\equiv g\pmod p\}.
\]

For a chord put
\[
j=x-y.
\]

Then:

1. every physical root \(y\) occurs in at most one chord of
   \(\mathcal R_g\);
2. every gap \(j\) occurs in at most two chords of
   \(\mathcal R_g\).

Therefore for **arbitrary complex multipliers**
\[
|\omega_{x,y}|\le1
\]
the row-conditioned incidence operator
\[
\boxed{
(T_gf)(j)
=
\sum_{\substack{(x,y)\in\mathcal R_g\\x-y=j}}
\omega_{x,y}f(y)
}
\tag{1}
\]
satisfies
\[
\boxed{
\|T_g\|_{\ell^2(A_p)\to\ell^2(\mathbf F_p)}
\le\sqrt2.
}
\tag{2}
\]

In particular one may insert any cofactor chirp
\[
\omega_{x,y}
=
e_p(sq_j(y)),
\qquad s\ne0,
\]
or any additional unit physical phase without changing (2).

Thus the phase-rich small-row obstruction cannot come from a single A01
row's gap/cofactor matrix.  It must be created only after

- the two chords of one exact-\(t\) record are tied together through their
  shared frequencies / line label; or
- different original score rows are coupled in the covariance edge.

This is the exact local operator input needed before attacking C02's
line-pair \(L^2\) measure.

---

## 1. Column degree one from score injectivity

Fix
\[
y\in A_p.
\]
If
\[
(x,y)\in\mathcal R_g,
\]
then
\[
P(x)\equiv P(y)+g\pmod p.
\]

Because \(P\) is injective on the cleaned root core modulo \(p\), there is
at most one such \(x\).

Therefore
\[
\boxed{
\deg_y\mathcal R_g\le1.
}
\tag{3}
\]

The same statement holds with the endpoint roles reversed.

---

## 2. Gap degree at most two

Fix
\[
j\in\mathbf F_p.
\]
Write
\[
x=y+j.
\]

The row equation is
\[
P(y+j)-P(y)\equiv g\pmod p.
\tag{4}
\]

For
\[
P(X)=aX^3+bX^2+cX+d
\]
and \(j\ne0\),
\[
P(y+j)-P(y)
=
j\,q_j(y),
\]
where
\[
q_j(y)
=
3ay^2+(3aj+2b)y+(aj^2+bj+c).
\tag{5}
\]

Since
\[
p\nmid 3aj,
\]
equation
\[
j q_j(y)=g
\]
is a genuine quadratic in \(y\).

Hence it has at most two residue solutions:
\[
\boxed{
\#\{(x,y)\in\mathcal R_g:x-y=j\}\le2.
}
\tag{6}
\]

The zero-gap case is absent on the cleaned nonzero-chord support.

---

## 3. Schur operator norm

The matrix of \(T_g\) has:

- at most two nonzero entries in every gap row \(j\);
- at most one nonzero entry in every physical-root column \(y\);
- entry modulus at most one.

Thus
\[
\sup_j\sum_y|T_g(j,y)|\le2,
\tag{7}
\]
\[
\sup_y\sum_j|T_g(j,y)|\le1.
\tag{8}
\]

Schur gives
\[
\boxed{
\|T_g\|_{2\to2}
\le
\sqrt{2\cdot1}
=
\sqrt2.
}
\tag{9}
\]

No complete-field summation is needed.

This estimate is valid after arbitrary support deletion and arbitrary unit
phase twisting.

---

## 4. Vector-valued version

Let \(\mathcal H\) be any Hilbert space and replace the scalar input by
\[
f(y)\in\mathcal H.
\]

Because the proof uses only row/column absolute sums, exactly the same
bound holds:
\[
\boxed{
\sum_j
\left\|
\sum_{(x,y)\in\mathcal R_g\atop x-y=j}
\omega_{x,y}f(y)
\right\|_{\mathcal H}^2
\le
2
\sum_y\|f(y)\|_{\mathcal H}^2.
}
\tag{10}
\]

Therefore the entire opposite covariance endpoint, B09/A02 code, lift
coordinate, or row label may remain inside \(\mathcal H\) at zero power
cost.

This is stronger than merely retaining an opposite endpoint as a scalar
parameter.

---

## 5. Two-chord tensor before the shared-frequency identification

For two independent chord copies in the same row, the tensor product
satisfies
\[
\boxed{
\|T_g\otimes T_g\|_{2\to2}\le2.
}
\tag{11}
\]

Hence two independent gap coordinates are also harmless.

The only subtlety is precisely the one already isolated by the corrected
A01 scaled-Gram audit: in the real conditional-state kernel the two chord
factors share the same Fourier-frequency pair and later satisfy the exact
same-\(t\) record relation.

So (11) must not be misused as two independent copies of the old
one-chord Gram theorem.

It says only that **support geometry of one row is not the source of the
power loss**.

---

## 6. Interface with the C02 line-pair block

C02's hard small-row bad-edge block is partitioned by exact B01 line labels
\[
\ell=(k,m,U).
\]

Its line-pair masses obey
\[
\sum_{\ell,\ell'}D_{\ell,\ell'}^2
\ll
M^{o(1)}
\frac{n^2}{GH}
D_{G,H}(t).
\tag{12}
\]

The theorem above permits any single-row gap/cofactor transform to be
performed **before** the opposite-line label \(\ell'\), opposite row and
physical bad-edge data are summed: keep all of those as Hilbert
coordinates in (10).

Therefore a future failure of the phase-rich route cannot be blamed on
arbitrary \(y\)-dependent coefficients inside one row.  The only remaining
nonseparability is the genuine two-chord / cross-row relation.

This narrows C02's requested “row-conditioned bipartite cofactor chirp” to
one precise task:

> control the shared-frequency coupling of the two bounded-degree
> single-row operators after they are paired across the actual
> endpoint-disjoint covariance edge.

---

## 7. Mandatory controls

The A08 matching families remain allowed.

A long one-line family may contain linearly many **records**, because the
record couples two chords and the other coordinates vary.

Equation (9) concerns only the map from one physical chord endpoint to its
gap inside one fixed score row.  It makes no false claim that a complete
B01 line label has sublinear record fibre.

Thus this theorem does not contradict A08.17 or A08.20.

---

## 8. Successor

Write one exact-\(t\) record as two row-\(g\) chords
\[
c_0,c_1
\]
and retain their shared A01 frequency pair.

Apply (10) to the first chord while keeping

- the second chord,
- its exact B01 line data,
- the opposite covariance record,
- and the line-pair cell \((\ell,\ell')\)

as Hilbert coordinates.

Then apply the symmetric row-\(h\) theorem on the opposite side.

The only term not automatically contracted is the shared-frequency
identification tying the two chords in each record.

The next exact target is therefore a **four-operator shared-frequency
trace**, not another one-row large-sieve theorem.

No global STATUS.md or HANDOFF.md edit is made.

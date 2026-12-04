# Spectral branch — exact row-wise physical centering under the original reciprocal-row weights

**Branch:** research/spectral-signed-positive-transfer  
**Status: PROVED exact Hilbert decomposition / zero-mode placement. The unrestricted scalar eighth remains OPEN.**

The current C01/full-frequency conditional-state space has an unusually favorable
normalization.

For one original first-prime score row \(g\), let
\[
\mathcal R_g
\]
be the retained physical chord roster and
\[
N_g=|\mathcal R_g|.
\]
The C01 conditional states are ordered pairs
\[
e=(c_0,c_1)\in\mathcal R_g^2
\]
with native atom
\[
\boxed{
\omega_e=\frac1{n^2N_g}.
}
\tag{1}
\]

Thus, inside one fixed original row, the weighted measure on conditional
states is exactly uniform. This allows a canonical row-wise orthogonal
centering before any cross-row synthesis.

The purpose of this note is narrow:

> isolate the row-constant direction as an exact Hilbert projection, prove
> that the row-centered component kills the true full-zero
> \((\gamma,r,s)=(0,0,0)\) coefficient in every original row separately,
> and show that all original weights / outer records / exact-level data may
> remain untouched.

This does **not** claim that the row-principal block is small, nor that
centering can be inserted inside a positive path count.

---

## 1. Weighted row Hilbert space

For one row \(g\), put
\[
\mathsf H_g
=
\ell^2(\mathcal R_g^2,\omega_g),
\qquad
\omega_g=\frac1{n^2N_g}.
\tag{2}
\]

The constant function \(\mathbf1_g\) has norm
\[
\|\mathbf1_g\|_{\mathsf H_g}^2
=
N_g^2\frac1{n^2N_g}
=
\boxed{\frac{N_g}{n^2}}.
\tag{3}
\]

Its normalized version is
\[
c_g
=
\frac{n}{\sqrt{N_g}}\mathbf1_g.
\tag{4}
\]

Let
\[
P_g=|c_g\rangle\langle c_g|
\]
be the orthogonal projection onto the row-constant direction and
\[
Q_g=I-P_g.
\tag{5}
\]

For an arbitrary coefficient \(f\in\mathsf H_g\),
\[
\boxed{
(P_gf)(e)
=
\frac1{N_g^2}
\sum_{e'\in\mathcal R_g^2}f(e')
}
\tag{6}
\]
for every state \(e\) in the row.

So the projection uses the **actual physical row**, not a copied uniform
model.

---

## 2. Exact orthogonal ledger

Let
\[
\mathsf H_{\rm row}
=
\bigoplus_g\mathsf H_g
\]
and
\[
P=\bigoplus_gP_g,
\qquad
Q=I-P.
\tag{7}
\]

Then
\[
\boxed{
\|f\|^2
=
\|Pf\|^2+\|Qf\|^2
}
\tag{8}
\]
exactly.

No factor involving

- the number of rows;
- the number of exact levels incident to one state;
- the number of row differences \(\delta\);
- or the number of first-prime names

appears.

This is different from the invalid direct-sum shortcuts audited in
C01 checkpoints 07 and the row-pair direct-sum correction: those promote an
**edge label** such as \(t\) or \(\delta\) to an endpoint coordinate and
thereby copy endpoint coefficients. Here \(g\) is already a genuine
vertex/state label and the decomposition is internal to its native row.

---

## 3. The full-zero three-frequency coefficient is exactly the row constant

Recall
\[
L_g(\gamma,r,s)
=
\sum_{(x,y)\in\mathcal R_g}
e_p\!\left(-\gamma P(x)-r\phi(x)-s\phi(y)\right)
\]
and
\[
A_g(\gamma,r,s)
=
\frac1{N_g}L_g(\gamma,r,s)L_g(\gamma,s,r).
\tag{9}
\]

Expanding \(A_g\) over a conditional state
\[
e=((x,y),(x',y'))
\]
gives a unit character of the three physical feature coordinates.

At
\[
(\gamma,r,s)=(0,0,0),
\]
every state contributes \(1\). Therefore the corresponding row functional is
precisely
\[
f\longmapsto
\sum_{e\in\mathcal R_g^2} f(e).
\tag{10}
\]

By (6),
\[
Q_gf
\]
has zero unweighted state sum:
\[
\boxed{
\sum_{e\in\mathcal R_g^2}(Q_gf)(e)=0.
}
\tag{11}
\]

Hence the genuine full-zero three-frequency coefficient vanishes
**row by row** on the centered subspace:
\[
\boxed{
\widehat{Q_gf}(0,0,0)=0.
}
\tag{12}
\]

This is stronger than a global cancellation
\(\sum_g\widehat f_g(0)=0\): no coherent reuse of different original rows
can recreate the full-zero coefficient.

---

## 4. No statement about the partial zero axes

Equation (12) removes only the true common constant direction.

It does **not** say that
\[
A_g(\gamma,0,0),\qquad
A_g(0,r,0),\qquad
A_g(0,0,s)
\]
vanish for nonzero remaining frequencies.

Those are genuine oscillatory row features, not the row-constant vector.

This distinction matters because one must not replace a three-frequency
Gram theorem by an informal “all nonprincipal axes” statement.

The existing full-frequency all-\(\delta\) theorem already handles the
actual \((\gamma,r,s)\) relation once the source is placed there; no extra
axis deletion is asserted here.

---

## 5. Operator block decomposition

Let
\[
\mathsf A:\mathsf H_{\rm row}\to\mathsf H_{\rm row}
\]
be any physical operator carrying the original outer records, exact-level
constraints, B09 phases and full-frequency data.

Then
\[
\boxed{
\mathsf A
=
P\mathsf AP
+
P\mathsf AQ
+
Q\mathsf AP
+
Q\mathsf AQ.
}
\tag{13}
\]

Every projection has norm one:
\[
\|P\|=\|Q\|=1.
\tag{14}
\]

Therefore no block has a larger operator norm than \(\mathsf A\).

More importantly, the \(QQ\) block is exactly the part for which the
row-constant zero mode has been removed on both physical sides before any
cross-row synthesis.

---

## 6. Compatibility with the all-\(\delta\) physical contraction

The root-scale all-\(\delta\) theorem is stable under arbitrary Hilbert
coefficients and norm-one physical decorations.

Thus, **once** the \(QQ\) block has been legitimately placed inside the
genuine shared \((\gamma,r,s)\) Gram relation,
\[
\boxed{
\|K_{\rm all-\delta}^{QQ}\|
\ll
M^{o(1)}n^{-1}.
}
\tag{15}
\]

The projections \(Q_g\) act on original row-state coefficients; they do not
change

- \(\omega_e=1/(n^2N_g)\);
- the physical support relation;
- the outer record;
- B09/carry phases;
- sampling normalization.

So row centering creates no new placement loss on the upper side.

---

## 7. The row-principal block is an explicit surviving obstruction

For a coefficient \(f\),
\[
P_gf
=
\bar f_g\,\mathbf1_g,
\qquad
\bar f_g
=
\frac1{N_g^2}\sum_{e\in\mathcal R_g^2}f(e).
\tag{16}
\]

Its weighted norm is
\[
\boxed{
\|P_gf\|^2
=
\frac{N_g}{n^2}|\bar f_g|^2.
}
\tag{17}
\]

Thus the remaining principal data are the actual row means
\[
(\bar f_g)_g
\]
with their genuine reciprocal-row normalization.

There is no theorem here forcing them to be small.

In particular, the A1/Ceva principal mode cannot simply be substituted for
(17): the C4 double-principal rank calculation proves that source-\(\mu\)
coordinates and switched hard levels remain locally independent on a real
principal hollow.

So “same Fourier measure \(\mu\)” is not an operator identification of the
two principal spaces.

---

## 8. Cross blocks are not a hidden new difficulty if the source is a true Gram norm

If a future legal scalar-to-Hilbert placement writes the relevant positive
quantity as
\[
\|f\|_{\mathsf H_{\rm row}}^2,
\]
then (8) shows that the principal/centered split has **no cross term**:
\[
\|f\|^2=\|Pf\|^2+\|Qf\|^2.
\tag{18}
\]

This is the preferred form of a final source theorem.

By contrast, for a general bilinear physical operator \(\mathsf A\), the
mixed blocks \(P\mathsf AQ\) and \(Q\mathsf AP\) in (13) are real and must
be controlled or shown absent by the exact factorization. They cannot be
deleted by positivity.

---

## 9. Relation to the fixed-potential/row fibre theorem

C01 proves that one fixed natural potential point \(P=(\Tau,k)\) and one
original row \(g\) contain at most
\[
36M^{o(1)}
\]
physical records, with one-record mass
\[
1/(n^2N_g).
\]

This gives a bounded-degree physical change of coordinates between

- original row color \(g\);
- potential point;
- and the genuine cofactor phase.

It is compatible with the projection \(Q_g\), because all of those labels
remain attached to the same physical state.

However bounded fibres do not imply that the principal norm (17) is small.
They only guarantee that retaining the full feature coordinate after
row-centering does not require copying one state into a polynomial number of
physical representatives.

---

## 10. Exact remaining principal-routing problem

After this row-wise decomposition, the spectral source arrow can be written
more sharply as

\[
\boxed{
\text{original scalar excess}
\longrightarrow
\underbrace{\text{row-principal Gram}}_{\text{must be paid/routed}}
\oplus
\underbrace{\text{row-centered full-frequency source}}_{\text{all-\(\delta\) upper }n^{-1}}.
}
\tag{19}
\]

The second summand has no remaining normalization or zero-mode placement
problem.

The first summand is **not** known to equal the already-paid A1/Ceva
principal direction, despite the shared scalar measure \(\mu\).

A closing theorem must therefore do one of:

1. build an actual physical intertwiner from the row-principal Gram into an
   already-paid principal carrier;
2. prove that a fixed-power large row-principal mass forces one of the
   characteristic-zero / secant / incidence carriers;
3. formulate the original scalar startup directly as a Gram norm in which
   its principal component is separately target-scale.

This is now a strictly more localized obstruction than generic
“signed-to-positive transfer.”

**Unrestricted scalar eighth remains OPEN.**

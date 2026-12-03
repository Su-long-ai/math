# C02 checkpoint — the genuine native/B09 recoupling residual has a uniform 90-fibre after the legal vertex coordinates are fixed

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact algebraic fibre theorem for the current C01/C02 nonprincipal middle-operator successor. Scalar eighth remains OPEN at global operator insertion.

The latest C01 typing audit proves that the native A03 character cannot be
replaced, up to vertex gauges, by any natural product of the crossed B09
phases.  For one fixed source conditional record \(q\), one crossed
transition, and the actual first-transition quotient-phase factor, the
remaining nonseparable scalar may be written as
\[
L_q(d)
=
\operatorname{const}_{q,s_1(d)}
\,
W_\square(q,d)\frac{k_1(d)}{k_0(d)}
\tag{1}
\]
on the live chart; see
\`c01-native-vs-two-opposite-phase-recoupling-obstruction.md\`.

C01 identifies the following sufficient local target:
\[
(q,\ C_d,\ s_1(d),\ L_q(d))
\quad\Longrightarrow\quad
M^{o(1)}\text{ physical target states}.
\tag{2}
\]

This checkpoint proves a stronger residue statement.

After depressing the cubic to
\[
P_\kappa(X)=X^3+\kappa X
\]
and deleting the standard zero-gap/zero-phase denominators, fix

- one source record \(q\);
- one target native alternate score \(C_d=D\);
- one live opposite normalized-row value
  \[
  s_1(d)=\sigma;
  \]
- one prescribed recoupling residual
  \[
  L_q(d)=\rho.
  \]

Then over the algebraic closure,
\[
\boxed{
\#\{d:\ C_d=D,\ s_1(d)=\sigma,\ L_q(d)=\rho\}
\le 90.
}
\tag{3}
\]

Consequently on the retained large-first-prime physical chart,
\[
\boxed{
(q,D,\sigma,\rho)
\Longrightarrow
M^{o(1)}
\text{ physical target states}.
}
\tag{4}
\]

In particular the forward mass cell appearing in C01's proposed estimate is
\[
\ll M^{o(1)}n^{-2},
\]
which is stronger than the requested \(n^{-1+o(1)}\) local mass scale.

The proof is a projective no-common-component argument.  Its decisive point
is that the fifth equation has **no point at infinity** on the first three
target equations.

---

## 1. Target record coordinates

Write the target conditional record as two same-row oriented chords
\[
d=((u,v),(u',v')).
\]
Put
\[
k_0=u-v,
\qquad
k_1=u'-v',
\]
and let their common exact row score be
\[
h=P_\kappa(u)-P_\kappa(v)
 =P_\kappa(u')-P_\kappa(v').
\tag{5}
\]

The native alternate score is
\[
\boxed{
C_d=P_\kappa(u)+P_\kappa(v')
    =P_\kappa(v)+P_\kappa(u').
}
\tag{6}
\]
The equality of the two expressions is exactly (5).

Thus fixing
\[
C_d=D
\]
is equivalent to the two cubic equations
\[
\boxed{
P_\kappa(u)+P_\kappa(v')=D,
}
\tag{7}
\]
\[
\boxed{
P_\kappa(v)+P_\kappa(u')=D.
}
\tag{8}
\]

No target original row has been fixed.

---

## 2. Fixed opposite normalized row is one conic

By definition,
\[
s_1(d)=\frac{h}{k_1^2}.
\tag{9}
\]
On the live chart \(k_1\ne0\).

Since
\[
h
=
k_1 P_\kappa[u',v'],
\]
fixing
\[
s_1(d)=\sigma
\]
is equivalent to
\[
P_\kappa[u',v']
=
\sigma k_1.
\]

For the depressed cubic,
\[
P_\kappa[u',v']
=
u'^2+u'v'+v'^2+\kappa.
\]
Hence
\[
\boxed{
u'^2+u'v'+v'^2+\kappa
-\sigma(u'-v')
=0.
}
\tag{10}
\]

So the legal vertex coordinate \(s_1\) is a genuine quadratic constraint,
not an additional row sum.

---

## 3. Native product label

For the depressed cubic the one-root potential may be taken, up to the
irrelevant common additive constant, as
\[
\phi(z)=3z^2.
\]

For the fixed source record write its two native potential values as
\[
A_q,\qquad B_q.
\]

The target values are
\[
A_d=3u^2+3v'^2,
\qquad
B_d=3v^2+3u'^2.
\tag{11}
\]

Therefore the exact native A03 product label is
\[
\boxed{
W_\square(q,d)
=
-\bigl(3u^2+3v'^2-A_q\bigr)
 \bigl(3v^2+3u'^2-B_q\bigr).
}
\tag{12}
\]

C01's recoupling calculation gives, after \(q\) and
\[
s_1(d)=\sigma
\]
are fixed,
\[
L_q(d)
=
\gamma_{q,\sigma}\,
W_\square(q,d)\frac{k_1}{k_0},
\qquad
\gamma_{q,\sigma}\ne0
\tag{13}
\]
on the live branch.

Absorb the fixed nonzero factor \(\gamma_{q,\sigma}\) into the prescribed
value \(\rho\).  Then fixing \(L_q(d)\) is exactly
\[
\boxed{
W_\square(q,d)(u'-v')
-\rho(u-v)=0.
}
\tag{14}
\]

This is a polynomial equation of total degree five.

---

## 4. Homogenize

Introduce a projective coordinate \(T\) on
\[
\mathbf P^4_{[u:v:u':v':T]}.
\]

The homogenizations of (7), (8), (10) are
\[
F_1
=
u^3+v'^3
+\kappa(u+v')T^2
-DT^3,
\tag{15}
\]
\[
F_2
=
v^3+u'^3
+\kappa(v+u')T^2
-DT^3,
\tag{16}
\]
\[
F_3
=
u'^2+u'v'+v'^2
-\sigma(u'-v')T
+\kappa T^2.
\tag{17}
\]

For (14), put
\[
\Delta A_h
=
3u^2+3v'^2-A_qT^2,
\]
\[
\Delta B_h
=
3v^2+3u'^2-B_qT^2.
\]
Then the degree-five homogenization is
\[
\boxed{
F_4
=
-\Delta A_h\Delta B_h(u'-v')
-\rho(u-v)T^4.
}
\tag{18}
\]

The affine live solutions of (7), (8), (10), (14) lie in
\[
F_1=F_2=F_3=F_4=0.
\]

---

## 5. The first three equations have only finitely many directions at infinity

Set
\[
T=0.
\]

Then
\[
u^3+v'^3=0,
\tag{19}
\]
\[
v^3+u'^3=0,
\tag{20}
\]
\[
u'^2+u'v'+v'^2=0.
\tag{21}
\]

Equation (21) cannot have
\[
v'=0,
\]
because then \(u'=0\), and (19)--(20) force \(u=v=0\), impossible in
projective space.

So normalize
\[
v'=1.
\]
Put
\[
r=u',
\qquad
a=u,
\qquad
b=v.
\]

Equation (21) gives
\[
\boxed{
r^2+r+1=0,
}
\tag{22}
\]
hence
\[
r^3=1,
\qquad
r\ne1.
\tag{23}
\]

Equations (19)--(20) give
\[
\boxed{
a^3=-1,
\qquad
b^3=-1.
}
\tag{24}
\]

Thus \(F_1=F_2=F_3=T=0\) is a finite set of at most
\[
2\cdot3\cdot3=18
\]
projective directions.

In particular the first three equations have no positive-dimensional
component contained in the hyperplane at infinity.

---

## 6. The recoupling equation has no point at infinity on those directions

At \(T=0\), (18) becomes
\[
F_4
=
-9(u^2+v'^2)(v^2+u'^2)(u'-v').
\tag{25}
\]

Under the normalization above,
\[
F_4
=
-9(a^2+1)(b^2+r^2)(r-1).
\tag{26}
\]

Every factor is nonzero.

### The factor \(r-1\)

By (23),
\[
r\ne1.
\]

### The factor \(a^2+1\)

If
\[
a^2=-1
\]
together with
\[
a^3=-1,
\]
then
\[
a=\frac{a^3}{a^2}=1,
\]
contradicting
\[
a^3=-1
\]
in characteristic different from \(2\).

Hence
\[
a^2+1\ne0.
\]

### The factor \(b^2+r^2\)

If
\[
b^2=-r^2,
\]
put
\[
c=b/r.
\]
Since \(r^3=1\),
\[
c^3=b^3/r^3=-1,
\qquad
c^2=-1.
\]
The preceding argument again forces \(c=1\), contradiction.

Thus
\[
b^2+r^2\ne0.
\]

Therefore
\[
\boxed{
F_1=F_2=F_3=T=0
\Longrightarrow
F_4\ne0.
}
\tag{27}
\]

So the four-equation projective intersection has **no point at infinity**.

---

## 7. No positive-dimensional affine component

Suppose the affine common zero set of
\[
F_1,F_2,F_3,F_4
\]
contained a positive-dimensional irreducible component.

Its projective closure inside \(\mathbf P^4\) is a positive-dimensional
projective variety.  Every positive-dimensional projective variety meets
the hyperplane
\[
T=0
\]
unless it is contained entirely in the affine chart, which is impossible
for a projective closed positive-dimensional variety.

But (27) says there is no common point at \(T=0\).

Contradiction.

Hence the common zero set is zero-dimensional:
\[
\boxed{
\dim V(F_1,F_2,F_3,F_4)=0.
}
\tag{28}
\]

This conclusion is uniform in
\[
q,D,\sigma,\rho
\]
on the live characteristic-\(\ne2,3\) chart.

---

## 8. Bézout gives 90

The four projective equations have degrees
\[
3,\quad3,\quad2,\quad5.
\]

Since the common zero set is zero-dimensional, projective Bézout gives
\[
\boxed{
\deg V(F_1,F_2,F_3,F_4)
\le
3\cdot3\cdot2\cdot5
=
90.
}
\tag{29}
\]

Therefore the number of geometric affine target records is at most \(90\),
counting without multiplicity:
\[
\boxed{
\#\{d:\ C_d=D,\ s_1(d)=\sigma,\ L_q(d)=\rho\}
\le90.
}
\tag{30}
\]

Every live restriction only deletes points.

---

## 9. Physical lift and weighted consequence

On the retained large-first-prime chart, one fixed residue four-tuple has
only \(M^{o(1)}\) physical integer lifts under the existing project
conventions.

Hence (30) gives
\[
\boxed{
\#\{\text{physical }d:
q,D,\sigma,\rho\text{ fixed}\}
\le
M^{o(1)}.
}
\tag{31}
\]

A physical target conditional state has weight
\[
b_d
=
\frac{1}{n^2N_{h(d)}}
\le
n^{-2}.
\]
Therefore
\[
\boxed{
\sup_{q,D,\sigma,\rho}
\sum_{\substack{d:\\
C_d=D,\ s_1(d)=\sigma,\ L_q(d)=\rho}}
b_d
\le
n^{-2+o(1)}.
}
\tag{32}
\]

This is stronger than the \(n^{-1+o(1)}\) forward cell-mass estimate
requested in C01's recoupling checkpoint.

---

## 10. What this closes and what remains

Closed locally:

- the native character / crossed-B09 recoupling residual cannot hide on a
  positive-dimensional target family after the legal coordinates
  \[
  (q,C_d,s_1,L_q)
  \]
  are retained;
- no exceptional algebraic parameter locus remains;
- the exact forward recoupling cell has subpower physical multiplicity.

This does **not** by itself assert that the scalar centered variance has
already been factored through these four coordinates.

The current global task is now purely operator-order/typing:

> expand the fixed-\((\gamma_*,\chi_*)\) anchor--leaf row-pair correlation
> through the actual A03/A04/B09 role switch so that
> \(C_d\) remains the already-orthogonal score coordinate,
> \(s_1\) is handled by the legal row-to-cofactor vertex analysis,
> and \(L_q\) is the same one-character recoupling scalar appearing in the
> physical middle kernel.

If that factorization is exact before synthesis, (32) supplies the needed
forward Bessel/Schur cell bound.  If not, the first non-isometric map needed
to form \(L_q\) is the exact next obstruction.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.

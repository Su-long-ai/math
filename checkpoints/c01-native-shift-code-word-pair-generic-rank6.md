# C01 checkpoint — native center shift completes the synchronized code/word pair map to generic rank six

**Status: PROVED universal generic 6-to-6 pair transversality. Scalar eighth remains OPEN on the bounded-degree pair-critical locus / exact synchronized aggregation.**

The previous ambient audit proves that
\[
(\delta,H,\nu)
\]
alone cannot generically determine a center pair: two fixed-level centers carry six algebraic degrees of freedom, while these labels provide only five scalar coordinates.

The canonical CRT word already carries one further deterministic coordinate:
the genuine q-native center score shift
\[
\boxed{
\tau_C=C(r')-C(r).
}
\tag{1}
\]

This is not a new projector. It is the literal q-column difference of the two centers and is already attached to every word atom.

After adding this existing coordinate, the physical pair map becomes
\[
\boxed{
\Phi_2(r,r')
=
\bigl(
\tau_C,\,
\delta,\,
H,\,
\nu
\bigr),
}
\tag{2}
\]
where
\[
\delta=\mathcal C(r)-\mathcal C(r')
\in\mathbf A^3,
\]
\[
H=Z(r)-Z(r'),
\qquad
\nu=Q(r)Q(r')^{-1}.
\]

For every fixed rational depressed cubic
\[
P_\kappa(X)=X^3+\kappa X,
\]
and for generic fixed target-chord data, the map (2) has generic rank six on the equal-exact-level center-pair variety.

Hence outside one bounded-degree pair-critical locus and the standard pole/zero-phase charts,
\[
\boxed{
t,\ d_1,d_2,\ 
\tau_C,\delta,H,\nu
\text{ fixed}
\Longrightarrow
O_P(1)
\text{ center-pair residue configurations}.
}
\tag{3}
\]

After restoring the fourth roots, exact lifts, roles and provenance, the physical fibre is \(M^{o(1)}\).

This is the first correctly typed theorem which simultaneously keeps

- the native center matching coordinate \(\tau_C\);
- the exact synchronized C02 code shift \(\delta\);
- the genuine word voltage \(H\);
- the genuine B09 word phase \(\nu\).

No auxiliary spectral variable is introduced.

---

## 1. Two local coordinate systems on one center

Fix the two target chords
\[
d_1=(11,7),
\qquad
d_2=(13,9)
\]
for the universal witness calculation.

Write the center positive root and two source gaps as
\[
c_1=(X,X-j_1),
\qquad
c_2=(X,X-j_2),
\]
and let the fourth positive root be \(X_2\).

The exact record level is
\[
D
=
P_\kappa(X)+P_\kappa(X_2)
-P_\kappa(X-j_1)-P_\kappa(X-j_2).
\tag{4}
\]

On one fixed level, use the genuine two-port coordinates
\[
F=(C,Z,\log Q)
\tag{5}
\]
at the differential level, where
\[
C=P_\kappa(X-j_1)+P_\kappa(X-j_2),
\]
\(Z\) is the genuine two-port voltage, and
\[
Q=\theta(c_2,d_2)\theta(c_1,d_1)^{-1}.
\]

The notation \(\log Q\) is only differential shorthand:
\[
d\log Q=dQ/Q.
\]
No logarithm is added to the finite-field operator.

The main integrator theorem proves
\[
dF
\]
has rank three generically on the fixed-level tangent space.

The exact C02 single-record code potential is
\[
\mathcal C=(-\Psi,\Sigma,\Tau),
\tag{6}
\]
with
\[
\Sigma=X+(X-j_1)+(X-j_2)+X_2,
\]
\[
\Tau=X^2+(X-j_1)^2+(X-j_2)^2+X_2^2,
\]
and
\[
\Psi
=
\frac{h^4+4\kappa h^2-4Dh}{3},
\qquad
h=X-(X-j_1)-(X-j_2)+X_2.
\tag{7}
\]

Its fixed-level physical fibre is bounded, so \(d\mathcal C\) also has generic rank three.

Therefore, on the common generic chart, \(\mathcal C\) is locally a rational/algebraic coordinate change
\[
\mathcal C=\phi(F).
\tag{8}
\]

---

## 2. Pair Jacobian reduces to a two-point differential difference

Take two same-level centers \(r,r'\).

In local \(F\)-coordinates, the pair map records

\[
F(r')-F(r)
\]
in the first two additive coordinates and the differential multiplicative ratio in the third coordinate, together with
\[
\phi(F(r))-\phi(F(r')).
\]

At the differential level its \(6\times6\) Jacobian is equivalent, up to invertible row/column factors, to
\[
\begin{pmatrix}
I&-I\\
D\phi(r)&-D\phi(r')
\end{pmatrix}.
\tag{9}
\]

Therefore
\[
\boxed{
\det D\Phi_2
\ne0
\iff
\det\bigl(D\phi(r)-D\phi(r')\bigr)\ne0.
}
\tag{10}
\]

This is the exact two-point transversality criterion.

The use of \(d\log Q\), rather than \(dQ\), is essential for matching the physical multiplicative output
\[
\nu=Q(r)Q(r')^{-1}.
\]

---

## 3. Fixed-level tangent derivative

Use \((X,j_1,j_2)\) as tangent variables and eliminate \(X_2\) infinitesimally through
\[
dD=0.
\]

Thus
\[
\frac{\partial X_2}{\partial v}
=
-\frac{\partial_vD}{\partial_{X_2}D},
\qquad
v\in\{X,j_1,j_2\}.
\tag{11}
\]

Let
\[
J_F
=
\frac{\partial(C,Z,\log Q)}
{\partial(X,j_1,j_2)}
\tag{12}
\]
on this fixed-level tangent space, and let
\[
J_{\mathcal C}
=
\frac{\partial(-\Psi,\Sigma,\Tau)}
{\partial(X,j_1,j_2)}
\Big|_{D=\mathrm{const}}.
\tag{13}
\]

Then
\[
\boxed{
D\phi
=
J_{\mathcal C}J_F^{-1}.
}
\tag{14}
\]

So one exact witness requires only two \(3\times3\) matrices.

---

## 4. Three universal same-level witness pairs

The symbolic regression uses three pairs of centers.

### Witness A
\[
r_A=(X,y_1,y_2,X_2)=(1,2,4,5),
\]
\[
r_A'=(3,4,5,6).
\]
Both have
\[
\boxed{D=54}
\]
for every \(\kappa\).

### Witness B
\[
r_B=(1,2,4,9),
\]
\[
r_B'=(8,5,9,10).
\]
Both have
\[
\boxed{D=658+4\kappa}.
\]

### Witness C
\[
r_C=(1,2,7,4),
\]
\[
r_C'=(2,5,8,7).
\]
Both have
\[
\boxed{D=-286-4\kappa}.
\]

For each pair form
\[
\Delta_i(\kappa)
=
\det\bigl(
D\phi(r_i)-D\phi(r_i')
\bigr).
\tag{15}
\]

Write
\[
\Delta_i=N_i(\kappa)/D_i(\kappa)
\]
in lowest rational form.

Exact SymPy arithmetic gives:

- each \(N_i\) is a nonzero polynomial;
- each \(D_i\) is a nonzero polynomial;
- the gcd of the three bad polynomials
  \[
  N_iD_i
  \]
  is constant:
  \[
  \boxed{
  \gcd_{\mathbf Q[\kappa]}
  (N_AD_A,N_BD_B,N_CD_C)=1.
  }
  \tag{16}
  \]

Therefore for every fixed algebraic, in particular rational, value \(\kappa_0\), at least one witness pair is simultaneously

- on a defined rational chart;
- same-level;
- and satisfies
  \[
  \Delta_i(\kappa_0)\ne0.
  \]

For example at \(\kappa=1\), Witness A gives
\[
\boxed{
\Delta_A(1)
\approx -0.07054231346487042\ne0.
}
\tag{17}
\]

Thus the universal pair Jacobian is not identically zero for any fixed rational cubic coefficient.

As usual, finite-field use excludes only the finite set of primes dividing the fixed resultants/content introduced by these universal certificates. This is a no-exponent refinement of the existing root-scale prime bank.

---

## 5. Generic finite pair fibre

On the open locus where

- both one-center \(J_F\) matrices are invertible;
- the pair determinant (10) is nonzero;
- the physical B09/B04 denominators are nonzero;

the map
\[
(r,r')
\mapsto
(\tau_C,\delta,H,\nu)
\]
has rank six.

After clearing the bounded-degree denominators, fixing the six outputs gives a zero-dimensional algebraic fibre. Bézout yields
\[
\boxed{
\#\{(r,r')\}_{\rm residue}
=
O_P(1).
}
\tag{18}
\]

Restoring literal fourth-root choices and exact provenance contributes only the already-standard \(M^{o(1)}\).

This proves (3).

---

## 6. Why this does not violate the native-shift gauge no-go

The additive native shift
\[
\tau_C=C(r')-C(r)
\]
is a center coboundary. Its Fourier multiplier is a diagonal gauge and therefore cannot by itself provide a spectral gain.

The present theorem does **not** use it as an additional Fourier saving.

Instead, \(\tau_C\) is retained as an already-existing deterministic word label while the physical fibre is counted.

That is exactly the distinction required by the C02 word-level criticality checkpoint:

- spectral strictness from \(\tau_C\): false;
- geometric codegree after retaining \(\tau_C\): valid.

Without \(\tau_C\), the pair map is 6-to-5 and ambient finiteness is impossible.
With \(\tau_C\), the map is 6-to-6 and is generically finite.

So the dimension no-go and the current theorem are sharp complements.

---

## 7. Interaction with fixed-\(\tau\) matching synthesis

For one fixed native shift \(\tau\), the canonical CRT book already makes the center-pair graph a directed matching.

The C02 word-level synthesis bound loses one factor \(K\) by Cauchy across that matching.

Equation (18) now says that, after also retaining the **already-present** exact code shift \(\delta\) and genuine word label \((H,\nu)\), every generic joint cell contains only \(M^{o(1)}\) center pairs.

Thus the critical \(K\)-fold coherent pile-up inside one fixed-\(\tau\) matching can occur only on

1. the pair-Jacobian critical locus
   \[
   \det(D\phi(r)-D\phi(r'))=0;
   \]
2. one-center rank-drop / denominator / zero-phase exceptional loci;
3. finite bad target-role specializations.

This identifies a concrete bounded-degree exceptional carrier for any failure of generic fixed-\((\tau,\delta,H,\nu)\) codegree.

What is **not** yet automatic is that forgetting \(\delta\) preserves the saving. A heavy \((\tau,H,\nu)\) cell may still merge many distinct generic \(\delta\)-values.

So the remaining strictness question is now a broad-\(\delta\) inverse on the pair-critical-free book, not local center-pair multiplicity.

---

## 8. Exact successor

Split each fixed-\(\tau\) matching into:

### Generic pair sector
\[
\det(D\phi(r)-D\phi(r'))\ne0.
\]
Here
\[
(\delta,H,\nu)
\]
has \(M^{o(1)}\) physical multiplicity.

A large synthesized \((H,\nu)\) cell therefore forces a polynomial menu of distinct exact code shifts \(\delta\).

Use the existing exact-code matching energy
\[
\sum_\delta m(\delta)^2\le M^{o(1)}K^3
\]
together with the word weights to test whether broad-\(\delta\) merging can still saturate the Cauchy factor \(K\).

### Critical pair sector
\[
\det(D\phi(r)-D\phi(r'))=0.
\]
This is now an explicit bounded-degree algebraic condition on two physical centers.

The next arithmetic question is whether polynomial occupancy of this locus on one synchronized p-row/q-level CRT strip forces an exact bounded-degree carrier chargeable by the existing cross-prime theorem.

No further local fixed-label fibre theorem is needed.

No global STATUS.md / HANDOFF.md edit is made.

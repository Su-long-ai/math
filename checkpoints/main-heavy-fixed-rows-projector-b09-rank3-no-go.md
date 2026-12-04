# Heavy-strip fixed-row no-go: complete secant projector data and literal B09 remain rank three

**Branch:** research/main-three-record-primitive-determinant-20261204  
**Date:** 2026-12-04  
**Status:** PROVED characteristic-zero differential-rank obstruction on the exact fixed-two-score-row carrier. The unrestricted scalar eighth remains **OPEN**.

This strengthens the adversarial complete-projector/B09 rank-three no-go.

That verifier showed on the unrestricted clean fixed-level pair variety that

\[
(C_1,s,H_{\rm B09})
\]

has differential rank three, where the complete projector tuple is
algebraically equivalent to \((C_1,s)\).

A possible escape remained relevant to the CRT heavy-strip source:

> two heavy-strip leaves do not merely have the same exact record level;
> their first constituent binary chords lie in one fixed score row and their
> second constituent chords lie in another fixed score row. Perhaps these
> extra two equations force \(H_{\rm B09}\) to become algebraic over the
> complete projector data.

The answer is **no**. Rank three survives even when the four constituent
chord scores are fixed individually over characteristic zero.

This permanently rules out a pairwise deterministic
complete-projector/secant \(\to\) literal-B09 bridge on the heavy-strip
fixed-row geometry. Any successful bridge must use a genuinely multi-record
constraint, a higher closed configuration, or a source theorem which does
not identify the two observables pointwise.

## 1. Exact fixed-row fixture

Work with

\[
P(X)=X^3.
\]

Take the two true conditional records

\[
E=\bigl((-6,-5),(-3,5)\bigr),
\]

\[
F=\bigl((-4,3),(4,6)\bigr).
\]

Their four constituent chord scores are

\[
P(-6)-P(-5)=-91,
\]

\[
P(-3)-P(5)=-152,
\]

\[
P(-4)-P(3)=-91,
\]

\[
P(4)-P(6)=-152.
\]

Thus the first chord of both records lies in the **same exact score row**
\(-91\), and the second chord of both records lies in the **same exact score
row** \(-152\).

In particular both records have the same exact nonzero level

\[
\boxed{
-152-(-91)=-61.
}
\tag{1}
\]

All eight roots

\[
-6,-5,-3,5,-4,3,4,6
\]

are distinct.

So this is stronger than the modular heavy-strip requirement: the two
original score rows agree over \(\mathbf Z\), not merely modulo a native
prime.

## 2. Complete-projector coordinates

For one record \(R=((x,y),(X,Y))\), put

\[
m_R=(X-Y)-(x-y),
\]

\[
Q_R=(X^2-Y^2)-(x^2-y^2),
\qquad
\rho_R=Q_R/m_R.
\]

At the fixture,

\[
m_E=-7,\qquad Q_E=-27,\qquad \rho_E=27/7,
\]

\[
m_F=5,\qquad Q_F=-27,\qquad \rho_F=-27/5.
\]

Hence the exact moment secant is

\[
\boxed{
s
=
\frac{\rho_E-\rho_F}{m_E-m_F}
=
-\frac{27}{35}\ne0.
}
\tag{2}
\]

The complete-projector scale is

\[
\boxed{
C_1
=
m_Em_F(m_E-m_F)
=
420.
}
\tag{3}
\]

As on the verifier branch, every fixed complete projector tuple

\[
N_\lambda=C_1(s+\lambda)
\]

with at least two distinct labels is algebraically equivalent to
\((C_1,s)\).

## 3. Literal B09 is live

Use the literal checkerboard phase

\[
\phi((x,y),(z,w))
=
(P(z)-P(x))
\frac{
(x-y)Q_2(z,w)-(z-w)Q_2(x,y)
}{
(z-x)Q_2(w,y)-(w-y)Q_2(z,x)
},
\]

where

\[
Q_2(u,v)=u^2+uv+v^2.
\]

Define

\[
H_{\rm B09}
=
\frac{
\phi((x,y),(X,Y))
\phi((z,w),(Z,W))
}{
\phi((x,y),(z,w))
\phi((X,Y),(Z,W))
}.
\tag{4}
\]

At the fixture all four phase numerators and denominators are nonzero, and

\[
\boxed{
H_{\rm B09}
=
\frac{2152524}{868205}.
}
\tag{5}
\]

Thus the point lies on the clean live B09 chart.

## 4. Tangent space preserving all four chord scores

For one cubic chord \((a,b)\), preserving

\[
a^3-b^3
\]

to first order means

\[
a^2\,da=b^2\,db.
\tag{6}
\]

Therefore the exact fixed-score-row pair variety has the following four
independent tangent directions at the fixture.

### First chord of E

\[
T_{xy}:
\qquad
dx=1,
\qquad
dy=\frac{36}{25}.
\tag{7}
\]

### Second chord of E

\[
T_{XY}:
\qquad
dX=1,
\qquad
dY=\frac9{25}.
\tag{8}
\]

### First chord of F

\[
T_{zw}:
\qquad
dz=1,
\qquad
dw=\frac{16}{9}.
\tag{9}
\]

### Second chord of F

\[
T_{ZW}:
\qquad
dZ=1,
\qquad
dW=\frac49.
\tag{10}
\]

Each direction fixes **all four** constituent chord scores to first order,
not merely their two record-level differences.

## 5. Exact derivatives

Differentiate the three observables

\[
(C_1,s,H_{\rm B09})
\]

along these four directions.

One gets

\[
T_{xy}
=
\left(
-\frac{209}{5},
-\frac{472}{6125},
\frac{3784187033}{11243254750}
\right),
\tag{11}
\]

\[
T_{XY}
=
\left(
-\frac{304}{5},
-\frac{1132}{6125},
\frac{42199733851}{28108136875}
\right),
\tag{12}
\]

\[
T_{zw}
=
\left(
\frac{833}{9},
\frac{97}{225},
-\frac{741928087}{296926110}
\right),
\tag{13}
\]

\[
T_{ZW}
=
\left(
\frac{595}{9},
\frac{41}{315},
-\frac{828886937}{2078482770}
\right).
\tag{14}
\]

Every \(3\times3\) minor formed from three of the four tangent columns is
nonzero:

\[
\det(T_{xy},T_{XY},T_{zw})
=
\frac{59930763953173}{10540551328125},
\tag{15}
\]

\[
\det(T_{xy},T_{XY},T_{ZW})
=
\frac{2231359732493}{2951354371875},
\tag{16}
\]

\[
\det(T_{xy},T_{zw},T_{ZW})
=
-\frac{4244790222941}{2059924888125},
\tag{17}
\]

\[
\det(T_{XY},T_{zw},T_{ZW})
=
-\frac{106249147979756}{10299624440625}.
\tag{18}
\]

Therefore

\[
\boxed{
\operatorname{rank}
d(C_1,s,H_{\rm B09})
=
3
}
\tag{19}
\]

on the exact fixed-two-score-row tangent space.

The computation is independently stored in the experiment
main_heavy_fixed_rows_projector_b09_rank3.py.

## 6. Algebraic consequence

The pair variety obtained by fixing the four chord scores is smooth in the
displayed tangent directions at this clean point. Equation (19) implies
that on the corresponding component the three rational observables

\[
C_1,\qquad s,\qquad H_{\rm B09}
\]

have joint transcendence rank three.

In particular \(H_{\rm B09}\) is not finite over the complete-projector
coordinates \((C_1,s)\) on this heavy-strip-type component.

Hence the following hoped-for implication is false even after fixing both
physical score rows:

\[
\boxed{
\text{fixed two score rows}
+
\text{complete projector tuple}
\not\Longrightarrow
\text{literal B09 observable}.
}
\tag{20}
\]

The earlier rank-three verifier obstruction was therefore not an artefact of
letting the two constituent score rows move.

## 7. Consequence for the heavy-strip source

The newest heavy-strip theorem already supplies on the same ordered
leaf-pair atoms

- the genuine q-native nonprincipal character;
- the three-code additive \(\gamma\);
- relative graph-voltage frequency;
- a nontrivial exact secant-Haar character.

The present theorem shows that no deterministic pairwise algebraic recoding
of that complete secant/projector information can manufacture the missing
literal B09 / full potential observable, even on the exact fixed-row
geometry from which the strip arose.

So the remaining bridge cannot be repaired by:

1. keeping more projector labels;
2. retaining the projector scale \(C_1\);
3. fixing the two original score rows;
4. replacing modular row equality by exact integer row equality.

All four have now been tested.

## 8. Updated P0

The highest-value successors are genuinely multi-record.

### A. Three-record / four-leaf selector

Use the already-proved primitive three-record eliminant

\[
\mathcal P_{\lambda,\mu}(E;F,G)
\]

together with one additional physical equation from a shared rectangle,
common boundary, or transverse selector. The extra equation must cut the
rank-three pair map before the final companion is forgotten.

### B. Covariance source theorem without pointwise identification

Keep the heavy-strip q-native/secant signed mode as a Hilbert coordinate and
prove a direct covariance/full-frequency trace inequality. This route must
use the four-leaf structure; pairwise algebraic identification is now
ruled out.

### C. Exact-carrier inverse

If the four-leaf covariance source fails to enter the controlled operator,
extract a bounded-degree characteristic-zero carrier or a prefix-visible
selector and route it to the cross-prime incidence ledger.

Another pairwise decoder or projector refinement cannot resolve (20).

No scalar-eighth closure is claimed.

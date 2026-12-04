# Same-score B09 compression: literal chord phase collapses to a kappa-free short kernel, and even closed words lose the row score

**Branch:** research/main-three-record-primitive-determinant-20261204  
**Date:** 2026-12-04  
**Status:** PROVED exact same-score phase formula and closed-word consequence. Scalar eighth remains **OPEN**.

This is the first genuinely multi-record structure found after the
heavy-fixed-row projector/B09 rank-three no-go.

The pairwise obstruction remains true: complete secant/projector data do not
determine one literal checkerboard B09 value, even after the two physical
score rows are fixed.

However, a synchronized heavy book uses many records whose **upper chords all
lie in one native cubic score row and lower chords all lie in another**.
On one such row the literal B09 chord phase simplifies drastically.

For
\[
P_\kappa(X)=X^3+\kappa X
\]
the \(\kappa\)-dependence disappears completely after the same-score
constraint is imposed.  On an even alternating closed chain the remaining
common score factor also cancels.

Thus the multi-record closed B09 observable is much simpler than the
pairwise B09 observable on which the rank-three no-go was proved.

## 1. Literal chord phase

For oriented chords
\[
c=(x,y),\qquad d=(z,w)
\]
write
\[
Q_\kappa(u,v)=u^2+uv+v^2+\kappa.
\]

Use the literal phase
\[
\phi(c,d)
=
\bigl(P_\kappa(z)-P_\kappa(x)\bigr)
\frac{
(x-y)Q_\kappa(z,w)-(z-w)Q_\kappa(x,y)
}{
(z-x)Q_\kappa(w,y)-(w-y)Q_\kappa(z,x)
}.
\tag{1}
\]

This is the same physical phase used in the current B09 checkerboard and
closed-word line.

Put
\[
j=x-y,\qquad \ell=z-w,
\]
\[
r=x+y,\qquad s=z+w.
\tag{2}
\]

Assume the two chords have the same nonzero cubic score
\[
\boxed{
P_\kappa(x)-P_\kappa(y)
=
P_\kappa(z)-P_\kappa(w)
=
g\ne0.
}
\tag{3}
\]

Work on the live chart where the displayed denominators below are nonzero.
The omitted axes are precisely bounded-degree B09/score degeneracies already
separated elsewhere.

## 2. Short-kernel formula

The exact simplification is

\[
\boxed{
\phi((x,y),(z,w))
=
-g\,
\frac{
(j+\ell)(x-z)(w-y)
}{
j\ell(r-s)
}.
}
\tag{4}
\]

Equivalently,

\[
\boxed{
\phi((x,y),(z,w))
=
-\frac g4\,
\frac{
(j+\ell)\bigl((j-\ell)^2-(r-s)^2\bigr)
}{
j\ell(r-s)
}.
}
\tag{5}
\]

Apart from the common score factor \(g\), the right side is independent of
\(\kappa\).

This is substantially shorter than the ambient B09 rational function.

## 3. Direct proof

The equal-score condition (3) is

\[
jQ_\kappa(x,y)
=
\ell Q_\kappa(z,w)
=
g.
\tag{6}
\]

Therefore the numerator bracket in (1) is

\[
\begin{aligned}
jQ_\kappa(z,w)-\ell Q_\kappa(x,y)
&=
g\left(\frac j\ell-\frac\ell j\right)\\
&=
g\frac{(j-\ell)(j+\ell)}{j\ell}.
\end{aligned}
\tag{7}
\]

For the B09 denominator
\[
D
=
(z-x)Q_\kappa(w,y)-(w-y)Q_\kappa(z,x),
\]
one has the polynomial identity

\[
\boxed{
D(w-y)
-
Q_\kappa(z,x)(j-\ell)(r-s)
=
-(x-z)
\Bigl[
P_\kappa(x)-P_\kappa(y)
-P_\kappa(z)+P_\kappa(w)
\Bigr].
}
\tag{8}
\]

Hence on (3),

\[
D(w-y)
=
Q_\kappa(z,x)(j-\ell)(r-s).
\tag{9}
\]

Also

\[
P_\kappa(z)-P_\kappa(x)
=
(z-x)Q_\kappa(z,x).
\tag{10}
\]

Substitute (7), (9), and (10) into (1).  The factors
\(Q_\kappa(z,x)\), \(j-\ell\), and \(z-x=-(x-z)\) cancel and give (4).

Finally,

\[
x-z=\frac{(r-s)+(j-\ell)}2,
\]

\[
w-y=\frac{(j-\ell)-(r-s)}2,
\]

so

\[
(x-z)(w-y)
=
\frac{(j-\ell)^2-(r-s)^2}{4},
\]

which gives (5).

The exact symbolic and integer regression is stored in
main_same_score_b09_short_kernel.py.

## 4. Same-score antisymmetry

Swap the two chords in (4).

The numerator acquires one net minus sign while the denominator is
unchanged, so

\[
\boxed{
\phi(d,c)=-\phi(c,d)
}
\tag{11}
\]

on the same-score live chart.

Thus the literal phase itself is already gauge-free antisymmetric on one
fixed cubic score row.  No additional diagonal correction is needed there.

## 5. Score-free even one-chain invariant

Let
\[
\mathcal C=(c_0,c_1,\ldots,c_{2m-1})
\]
be an even cyclic chain of true chords, all in the same score row (3), with
\(c_{2m}=c_0\).

Define the alternating one-chain invariant

\[
\mathfrak h_g(\mathcal C)
=
\prod_{a=0}^{2m-1}
\phi(c_a,c_{a+1})^{(-1)^a}.
\tag{12}
\]

Write

\[
\Psi(c,d)
=
\frac{
[(x-y)+(z-w)](x-z)(w-y)
}{
(x-y)(z-w)(x+y-z-w)
}
\tag{13}
\]

for \(c=(x,y),d=(z,w)\).

By (4),

\[
\phi(c,d)=-g\,\Psi(c,d).
\]

Because the chain length is even,

\[
\sum_{a=0}^{2m-1}(-1)^a=0.
\]

Therefore all factors \(-g\) cancel:

\[
\boxed{
\mathfrak h_g(\mathcal C)
=
\prod_{a=0}^{2m-1}
\Psi(c_a,c_{a+1})^{(-1)^a}.
}
\tag{14}
\]

Consequently the alternating one-chain invariant is independent of both

- the common cubic score \(g\), and
- the depressed-cubic coefficient \(\kappa\).

Only the actual physical chord geometry remains.

## 6. Application to a synchronized heavy book

Write one heavy-book leaf as

\[
R_j=(a_j,b_j),
\]

where all \(a_j\)'s lie in one fixed native score row and all \(b_j\)'s lie
in the other fixed native score row.

For two leaves, the literal local checkerboard is

\[
H_{jk}
=
\frac{
\phi(a_j,b_j)\phi(a_k,b_k)
}{
\phi(a_j,a_k)\phi(b_j,b_k)
}.
\tag{15}
\]

Take an even cyclic leaf chain

\[
R_0,R_1,\ldots,R_{2m-1},R_{2m}=R_0
\]

and form

\[
\mathcal H_{\rm alt}
=
\prod_{a=0}^{2m-1}
H_{a,a+1}^{(-1)^a}.
\tag{16}
\]

Every cross-row vertex factor
\[
\phi(a_j,b_j)
\]
occurs in the two adjacent cells with opposite exponents.  Hence it cancels
exactly.

Thus

\[
\boxed{
\mathcal H_{\rm alt}
=
\left[
\prod_a\phi(a_a,a_{a+1})^{(-1)^a}
\right]^{-1}
\left[
\prod_a\phi(b_a,b_{a+1})^{(-1)^a}
\right]^{-1}.
}
\tag{17}
\]

Apply (14) separately on the two fixed score rows:

\[
\boxed{
\mathcal H_{\rm alt}
=
\left[
\prod_a\Psi(a_a,a_{a+1})^{(-1)^a}
\right]^{-1}
\left[
\prod_a\Psi(b_a,b_{a+1})^{(-1)^a}
\right]^{-1}.
}
\tag{18}
\]

So the complete alternating B09 holonomy of the synchronized book is
described by two copies of one universal short rational kernel \(\Psi\).

The moving cross-row B09 factors responsible for the pairwise rank-three
obstruction have disappeared.

## 7. Why this escapes the pairwise no-go

The fixed-row rank-three theorem concerns one pair of records and the
observable

\[
H_{jk}.
\]

Its independent degree is carried partly by the two cross-row factors

\[
\phi(a_j,b_j),\qquad \phi(a_k,b_k).
\]

Equation (17) shows that an even alternating closed word cancels every such
factor before any estimate is taken.

Therefore the previous differential-rank obstruction does **not** imply
that the closed heavy-book holonomy is independent of the secant/switching
structure.

The correct multi-record object is (18), not a product of unrelated
pairwise B09 values after absolute values.

## 8. Updated algebraic successor

The short kernel (13) makes the next resultant finite and explicit.

For the minimal four-leaf cycle

\[
R_0,R_1,R_2,R_3,R_0,
\]

the row invariant is

\[
\frac{
\Psi(c_0,c_1)\Psi(c_2,c_3)
}{
\Psi(c_1,c_2)\Psi(c_3,c_0)
}.
\tag{19}
\]

A useful next theorem is now:

> combine the exact four leaf-pair secant/switching data with (19), clear
> only the visible gap/sum denominators, and test whether fixing the
> secant/switching closed-word data leaves (19) with bounded algebraic
> degree.  If not, identify the first surviving primitive resultant.

Unlike the original literal B09 formula, (19) is small enough for exact
symbolic elimination and direct countermodel search.

This is the current highest-value multi-record bridge on the synchronized
heavy book.

No scalar-eighth closure is claimed.

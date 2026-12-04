# C03 pair-state R1 phase-cancellation terminal: every reduced Möbius solution is reflected

**Branch:** \`research/c03-r1-common-component-classification-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED. Combined with the preceding note, the regular--regular R1 common-component branch is CLOSED for all good bank primes.

This closes the only exception left by
\`c03-r1-regular-common-component-elimination.md\`.

That note proves that, away from the one-port phase-cancellation divisor
\[
\mathfrak C(x,j,z;\kappa)=0,
\]
the nontrivial regular--regular R1 symmetry is zero-dimensional and has only
the bounded reflection pattern
\[
c_2=-c_1,\qquad z_2=-z_1,\qquad16\kappa+21z_1^2=0.
\]

It remained possible that on
\[
\mathfrak C_1=\mathfrak C_2=0
\]
the quadratic numerator and denominator of the one-port B09 phase cancel a
common linear factor, leaving a Möbius phase with a new positive-dimensional
R1 symmetry.

This does not happen.

After exact cancellation, every algebraic solution of the R1 voltage
symmetry plus translated Möbius-phase identity is either

- on the already-separated reflected pole-cancelled branch
  \(E(c,z)=0\), or
- an algebraic artifact of dividing by the vanishing leading coefficient.

Hence there is **no live regular--regular R1 solution on the
phase-cancellation divisor**.

---

## 1. Recall the one-port quadratic factors

For
\[
c=(x,x-j)
\]
and boundary root \(z\), write
\[
Q(a,b)=a^2+ab+b^2+\kappa.
\]

Up to nonzero scalar factors independent of the moving target companion
\(v\), the exact B09 quotient phase is
\[
\theta(v)
\sim
\frac{\Lambda(v)}{M(v)},
\]
where
\[
\Lambda(v)
=
jQ(z,v)-Q(x,x-j)(z-v),
\tag{1}
\]
and
\[
M(v)
=
(z-x)Q(v,x-j)-Q(z,x)(v-x+j).
\tag{2}
\]

Their resultant is
\[
\operatorname{Res}_v(\Lambda,M)
=
-3j(x-z)(x-j-z)^2(x-j+z)\,
\mathfrak C,
\tag{3}
\]
with
\[
\begin{aligned}
\mathfrak C
={}&j^2x-j^2z+j\kappa-2jx^2+4jxz+jz^2\\
&+\kappa x-\kappa z+3x^3-3x^2z.
\end{aligned}
\tag{4}
\]

Work on the usual live chart
\[
j\ne0,\qquad x\ne z,\qquad x-j\ne z.
\]

The regular--regular branch also has
\[
E(c,z)\ne0.
\]
For the cubic,
\[
E(c,z)
=
3j(x-z)(x-j+z),
\tag{5}
\]
so regularity excludes
\[
x-j=-z.
\]

Therefore on this chart a numerator/denominator cancellation is exactly
\[
\boxed{\mathfrak C=0.}
\tag{6}
\]

---

## 2. The common factor is the repeated companion \(v=x\)

Assume first
\[
j+x-z\ne0.
\tag{7}
\]

Equation (6) solves for
\[
\kappa
=
-\frac{
j^2x-j^2z-2jx^2+4jxz+jz^2+3x^3-3x^2z
}{
j+x-z
}.
\tag{8}
\]

Substitute (8) into (1)--(2).  They factor exactly as
\[
\boxed{
\Lambda(v)
=
\frac{-j(x-v)}{j+x-z}\,
L(v),
}
\tag{9}
\]
\[
\boxed{
M(v)
=
\frac{-(x-z)(x-v)}{j+x-z}\,
N(v),
}
\tag{10}
\]
where
\[
L(v)
=
(j+x-z)v
+
j^2-2jx+jz+3x^2-xz-2z^2,
\tag{11}
\]
and
\[
N(v)
=
-(j+x-z)v
+
2j^2-4jx-jz+xz-z^2.
\tag{12}
\]

Thus the canceled common root is
\[
\boxed{v=x.}
\tag{13}
\]

It is precisely a repeated source endpoint, already absent from the live
physical companion set.

The reduced phase is the genuine Möbius function
\[
\boxed{
\theta_{\rm red}(v)
\sim
\frac{L(v)}{N(v)}.
}
\tag{14}
\]

---

## 3. The apparent denominator \(j+x-z=0\) is reflected, not a missing branch

If
\[
j+x-z=0,
\tag{15}
\]
then substituting
\[
z=x+j
\]
directly into (4) gives
\[
\boxed{
\mathfrak C=6j^2x.
}
\tag{16}
\]

For a live nonzero gap, (6) forces
\[
x=0.
\]

Then
\[
z=j,\qquad
x-j=-j=-z,
\]
so by (5)
\[
E(c,z)=0.
\]

Hence (15) has no regular solution.  It belongs to the already-separated
reflected branch.

So the use of (8) loses no live regular state.

---

## 4. R1 variables

Use the regular R1 affine voltage symmetry from C03 checkpoint 50:
\[
z_2=-z_1,
\qquad
j_2-j_1=-\frac32z_1,
\qquad
w=v-\frac12z_1.
\tag{17}
\]

Write
\[
z=z_1,\qquad
j=j_1,\qquad
d=x_2-x_1.
\]

The R1 branch also requires equality of finite-pole residues
\[
j_2E(c_2,z_2)=j_1E(c_1,z_1).
\tag{18}
\]

Assume now
\[
\mathfrak C_1=\mathfrak C_2=0.
\]

Both phases reduce to Möbius functions (14).

The translated phase identity
\[
\theta_{2,\rm red}(v-z/2)
\equiv
C\theta_{1,\rm red}(v)
\tag{19}
\]
is equivalent to equality of their zero and pole locations after the
translation.

Equivalently, the two reduced numerator linear polynomials are
proportional, and the two reduced denominator linear polynomials are
proportional.

---

## 5. Normalize by the nonzero boundary

The nontrivial R1 branch has
\[
z\ne0.
\]

Scale
\[
X=\frac{x_1}{z},
\qquad
D=\frac{d}{z},
\qquad
J=\frac{j}{z}.
\tag{20}
\]

Use \(\mathfrak C_1=0\) to eliminate \(\kappa/z^2\).

Then impose simultaneously

1. \(\mathfrak C_2=0\);
2. reduced numerator proportionality in (19);
3. reduced denominator proportionality in (19);
4. the voltage pole-residue equality (18).

After clearing only the live denominators, elimination of \(D,J\) gives
the exact univariate factor
\[
\boxed{
X(X-1)(2X-1)(2X+1)(4X-1)^3(4X+1)=0.
}
\tag{21}
\]

This is a characteristic-zero identity.  The finite list of coefficient-bad
primes may be removed from the bank once and for all.

The live regular chart already has
\[
X\ne1.
\]

The \(X=0\) branch is reflected by Section 3.

It remains to test
\[
X=\pm\frac12,\qquad
X=\pm\frac14.
\]

---

## 6. Exact candidate list

Substitution into the full system gives the following normalized solutions.

### Candidate A
\[
X=\frac12,\qquad
J=\frac32,\qquad
D=-\frac32,
\qquad
\frac{\kappa}{z^2}=-\frac94.
\tag{22}
\]

But
\[
\frac{x_1-j_1}{z}
=
\frac12-\frac32
=
-1.
\]
Hence
\[
\boxed{x_1-j_1=-z_1,}
\]
so
\[
E(c_1,z_1)=0.
\]

This is reflected.

### Candidate B
\[
X=-\frac12,\qquad
J=\frac12,\qquad
D=\frac12,
\qquad
\frac{\kappa}{z^2}=-\frac94.
\tag{23}
\]

Again
\[
X-J=-1,
\]
hence
\[
x_1-j_1=-z_1.
\]

Reflected.

### Candidate C
\[
X=-\frac14,\qquad
J=\frac34,\qquad
D=\frac12,
\qquad
\frac{\kappa}{z^2}=-\frac{33}{16}.
\tag{24}
\]

Again
\[
X-J=-1.
\]

Reflected.

### Apparent candidate \(X=1/4\)

The elimination polynomial also contains
\[
X=\frac14.
\]

The corresponding solution of the cleared proportionality system has
\[
J=\frac34.
\]

But then
\[
J+X-1=0,
\]
which is precisely the forbidden denominator
\[
j+x-z=0
\]
from Section 3.

Direct substitution into \(\mathfrak C\) gives a nonzero value on the live
chart, so this is an artifact of the elimination after clearing the
denominator.  It is not a phase-cancellation state.

Thus all actual candidates from (21) are reflected.

---

## 7. Phase-cancellation R1 is empty on the regular chart

Sections 3 and 6 prove
\[
\boxed{
\mathfrak C_1=\mathfrak C_2=0
\quad+\quad
\text{R1 common component}
\quad\Longrightarrow\quad
E(c_1,z_1)E(c_2,z_2)=0.
}
\tag{25}
\]

Therefore there is no live regular--regular R1 state on the
phase-cancellation divisor.

Combining with
\`c03-r1-regular-common-component-elimination.md\`:

\[
\boxed{
\textbf{the entire regular--regular R1 common-component branch is closed.}
}
\tag{26}
\]

The only reduced-phase residue pattern from the preceding note already had
bounded \(O(1)\) residue support; the present note removes the sole algebraic
exception.

---

## 8. Updated pair-state exceptional list

C03 checkpoint 50's four common-component mechanisms now reduce to:

1. **constant-phase critical reflection** — bounded per boundary;
2. **identical same-gap/same-score/boundary state** — diagonal/same-code;
3. **regular--regular R1** — CLOSED by the present two notes;
4. **reflected--reflected resonance** — the only nontrivial
   common-component geometry still requiring classification.

Hence, outside the reflected--reflected branch,
\[
\boxed{
\text{joint physical }(H,\nu)\text{ pair-state fibre}
\le
M^{o(1)}.
}
\tag{27}
\]

The next highest-value local theorem is therefore to classify the explicit
reflected--reflected Möbius phase identity from C03 checkpoint 50.

**Main scalar eighth remains OPEN.**

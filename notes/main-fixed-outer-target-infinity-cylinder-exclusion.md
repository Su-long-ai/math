# Target-infinity jet excludes live one-sided rank-drop cylinders

**Status: PROVED uniform cylinder exclusion on the genuine fixed-outer center
Jacobian, outside the standard source-derivative/denominator lanes. Scalar
eighth remains OPEN only on the two-sided chord-curve product / exact-lift
branch.**

Continue

- \`notes/main-fixed-outer-rankdrop-common-carrier-inverse.md\`;
- \`notes/main-fixed-outer-dense-carrier-chord-product.md\`;
- \`notes/integrator-center-score-two-port-generic-rank.md\`.

The full-variety product theorem shows that near-maximal book-local critical
mass can only survive through

\[
Y_\Gamma=\mathbf A^4,
\qquad
C_L\times\mathbf A^2\subset Y_\Gamma,
\qquad
\mathbf A^2\times C_R\subset Y_\Gamma,
\qquad
C_L\times C_R\subset Y_\Gamma.
\]

This note removes the first three alternatives on the live synchronized
carrier.

The proof is elementary and uniform in the fixed depressed cubic

\[
P(z)=z^3+\kappa z.
\]

It uses the first two coefficients at target infinity.  No exactification of
the modular Jacobian is needed.

---

## 1. The genuine center map

Use the real source ports

\[
c_1=(X,Y_1),
\qquad
Y_1=X-j_1,
\]

\[
c_2=(X,Y_2),
\qquad
Y_2=X-j_2.
\]

Fix the second physical target chord \(d_2\), and let the first target chord
move.

The center state is

\[
C=P(Y_1)+P(Y_2),
\]

\[
Z=-\zeta(c_1,d_1)+\zeta(c_2,d_2),
\]

\[
Q=\theta(c_2,d_2)\theta(c_1,d_1)^{-1}.
\]

On the live chart \(Q\ne0\), rank drop is equivalently

\[
\boxed{
J
=
\det
\begin{pmatrix}
\nabla C\\
\nabla Z\\
\nabla\log Q
\end{pmatrix}
=0,
}
\tag{1}
\]

because replacing \(\nabla Q\) by \(\nabla\log Q=Q^{-1}\nabla Q\)
multiplies the determinant by the nonzero unit \(Q^{-1}\).

All gradients below are in

\[
(X,j_1,j_2).
\]

---

## 2. Send the first target to infinity along a nonzero slope

Fix a constant

\[
\rho\ne0,1,
\qquad
d_\rho:=1+\rho+\rho^2\ne0,
\]

and put

\[
d_1(t)=(A,V)=(t,\rho t).
\]

Write

\[
s=1-\rho.
\]

The target gap and score are

\[
r=st,
\qquad
D=P(t)-P(\rho t)
=s\,d_\rho t^3+\kappa s t.
\]

For the first source port put

\[
G_1=P(X)-P(Y_1),
\qquad
Q_1=X^2+XY_1+Y_1^2+\kappa.
\]

The literal graph voltage is

\[
\zeta_1
=
(G_1-D)\frac r{j_1-r}
=
\frac{D-G_1}{1-j_1/(st)}.
\]

Hence

\[
\boxed{
\zeta_1
=
s d_\rho t^3
+
d_\rho j_1t^2
+
\left(
\frac{d_\rho j_1^2}s+\kappa s
\right)t
+
O(1).
}
\tag{2}
\]

In particular

\[
\boxed{
\partial_{j_1}Z
=
-d_\rho t^2
-\frac{2d_\rho j_1}s\,t
+O(1),
}
\tag{3}
\]

while the \(X\)- and \(j_2\)-components of \(\nabla Z\) are only \(O(1)\).

---

## 3. First two target-infinity coefficients of the B09 phase

Use the exact one-port formula

\[
\theta(c,d)=
\frac{\lambda(c,d)}{\mu(c,d)}
\]

with

\[
\lambda
=
\frac{Q_\kappa(A,V)}{Q_\kappa(X,Y)}
-\frac rj,
\]

\[
\mu
=
\frac{Q_\kappa(V,Y)}{Q_\kappa(A,X)}
-\frac{V-Y}{A-X}.
\]

Along \(d_1(t)=(t,\rho t)\),

\[
\lambda_1
=
\frac{d_\rho}{Q_1}t^2
\left[
1-
\frac{sQ_1}{d_\rho j_1}\frac1t
+O(t^{-2})
\right].
\tag{4}
\]

Also

\[
\mu_1
=
-\rho s
+
(\rho+1)(sX-j_1)t^{-1}
+
O(t^{-2}).
\tag{5}
\]

Therefore

\[
\log\theta_1
=
2\log t
-
\log Q_1
+
\operatorname{const}_\rho
+
\frac{a_\rho(X,j_1)}t
+
O(t^{-2}),
\tag{6}
\]

where

\[
\boxed{
a_\rho
=
-\frac{sQ_1}{d_\rho j_1}
+
\frac{(\rho+1)(sX-j_1)}{\rho s}.
}
\tag{7}
\]

Since

\[
\log Q
=
\log\theta_2-\log\theta_1,
\]

we have

\[
\nabla\log Q
=
L_0+\frac{L_1}{t}+O(t^{-2}),
\tag{8}
\]

with

\[
L_0
=
\nabla\log\theta_2+\nabla\log Q_1,
\]

\[
\boxed{
L_1=-\nabla a_\rho.
}
\tag{9}
\]

Crucially \(a_\rho\) depends only on \(X,j_1\), so

\[
(L_1)_{j_2}=0.
\tag{10}
\]

---

## 4. The \(t^2\) and \(t\) Jacobian coefficients

Put

\[
M(t)
=
C_X(\log Q)_{j_2}
-
C_{j_2}(\log Q)_X.
\]

Because the only \(t^2,t\)-large entry of the second Jacobian row is
\(\partial_{j_1}Z\), equations (3) and (8) give

\[
J
=
-d_\rho t^2 M_0
+
t\left[
-\frac{2d_\rho j_1}s M_0
-d_\rho M_1
\right]
+
O(1),
\tag{11}
\]

where

\[
M_0
=
C_X(L_0)_{j_2}-C_{j_2}(L_0)_X
\]

and, by (10),

\[
M_1
=
-C_{j_2}(L_1)_X.
\]

If \(J\) vanishes identically in the moving target parameter \(t\), first

\[
M_0=0,
\]

and then the \(t\)-coefficient gives

\[
\boxed{
C_{j_2}(L_1)_X=0.
}
\tag{12}
\]

But

\[
C_{j_2}
=
-P'(Y_2),
\tag{13}
\]

and

\[
(L_1)_X=-\partial_Xa_\rho.
\]

A direct differentiation of (7), using

\[
\partial_XQ_1=3(2X-j_1),
\]

gives

\[
\boxed{
\partial_Xa_\rho
=
-\frac{3(1-\rho)(2X-j_1)}
{(1+\rho+\rho^2)j_1}
+
\frac{\rho+1}{\rho}.
}
\tag{14}
\]

Thus, on the live source-derivative chart

\[
P'(Y_2)\ne0,
\tag{15}
\]

target-line rank drop forces

\[
\boxed{
\frac X{j_1}
=
\Lambda(\rho)
:=
\frac{\rho^3-\rho^2+5\rho+1}
{6\rho(1-\rho)}.
}
\tag{16}
\]

No \(\kappa\) remains in this condition.

---

## 5. Two target directions contradict each other

A left-target cylinder means rank drop for **every** first target chord.
In particular it holds on both algebraic target lines

\[
d_1(t)=(t,2t)
\]

and

\[
d_1(t)=(t,-t).
\]

For \(\rho=2\),

\[
\Lambda(2)=-\frac54.
\tag{17}
\]

For \(\rho=-1\),

\[
\Lambda(-1)=\frac12.
\tag{18}
\]

Hence every live center on such a cylinder would satisfy simultaneously

\[
4X+5j_1=0
\]

and

\[
2X-j_1=0.
\]

Their determinant is \(-14\) after the first equation is primitive, or
equivalently the unsimplified coefficient determinant is \(-42\).

Therefore for every sufficiently large good prime

\[
\boxed{
p\nmid42,
}
\tag{19}
\]

and with the standard nonzero source gap

\[
j_1\ne0,
\tag{20}
\]

the two conditions are incompatible.

Thus:

\[
\boxed{
\text{left-target cylinder}
\Longrightarrow
P'(Y_2)=0
\text{ or a standard nonlive chart}.
}
\tag{21}
\]

The argument is symmetric.  Varying the second target while fixing the first
gives

\[
\boxed{
\text{right-target cylinder}
\Longrightarrow
P'(Y_1)=0
\text{ or a standard nonlive chart}.
}
\tag{22}
\]

---

## 6. The derivative-zero escape is negligible on the actual book

The synchronized book is built on the globally root-injective native
support.  The equation

\[
P'(y)=3y^2+\kappa=0
\]

has at most two residue roots at every good prime.

Hence, after the already-used root-injective refinement, only \(O_P(1)\)
actual book leaves can occupy the derivative-zero escape on a fixed port.
They cannot support a \(K^{1-o(1)}\) center carrier.

At an injective historical prime the same conclusion is immediate.
With only bounded residue multiplicity, it remains \(M^{o(1)}\), still
exponent-negligible.

Therefore the cylinder escape in (21)--(22) is not an exponent-relevant
branch of the broad fixed-outer inverse.

---

## 7. Cylinder theorem

> **Theorem (target-infinity cylinder exclusion).**
> On the genuine live two-port chart of the fixed-outer center map, for every
> sufficiently large good prime \(p\nmid42\), no positive-dimensional center
> carrier with polynomial physical occupancy can be rank-critical for all
> target chords on either port.
>
> More precisely, a one-sided target cylinder forces the opposite source
> root into \(P'=0\) (or into one of the standard denominator/gap
> degeneracies), hence contains only exponent-negligible actual leaves on the
> root-injective synchronized book.

Consequently the alternatives

\[
Y_\Gamma=\mathbf A^4,
\qquad
C_L\times\mathbf A^2\subset Y_\Gamma,
\qquad
\mathbf A^2\times C_R\subset Y_\Gamma
\]

from the full-variety product theorem are all removed from the exponent-
relevant live branch.

---

## 8. New exact frontier

Near-maximal critical boundary-square mass can therefore survive only through

\[
\boxed{
C_L\times C_R
\subset
Y_\Gamma,
}
\tag{23}
\]

where

- \(\Gamma\) is a bounded-degree positive-dimensional center carrier with
  \(K^{1-o(1)}\) actual centers;
- \(C_L,C_R\) are bounded-degree target-chord curves;
- each chord curve contains \(K^{1-o(1)}\) actual root-private outer chords;
- and for **every**
  \[
  (d_1,d_2)\in C_L\times C_R,
  \]
  one has
  \[
  F_{d_1,d_2}|_\Gamma\equiv0.
  \]

This is now a genuinely two-sided algebraic degeneracy.  Neither side can be
discarded or made arbitrary.

The next successor should exploit the infinity divisors of
\(C_L,C_R\) and the fixed exact-level/CRT provenance of their physical
points.  In particular, the same target-infinity expansion gives one
source-ratio constraint for every nonexceptional branch direction at
infinity; multiple incompatible directions immediately kill a product
branch.

No unrestricted scalar theorem is claimed.

# Two-sided target-infinity jets: generic chord products are impossible for nonpure cubics

**Status: PROVED generic-infinity elimination of the remaining two-sided
rank-drop product. Scalar eighth remains OPEN only on fixed exceptional
infinity-direction / pure-cube product branches and their exact lifts.**

Continue

- \`notes/main-fixed-outer-dense-carrier-chord-product.md\`;
- \`notes/main-fixed-outer-target-infinity-cylinder-exclusion.md\`.

After the cylinder theorem, an exponent-relevant critical boundary square
can survive only if

\[
\boxed{
C_L\times C_R\subset Y_\Gamma,
}
\tag{1}
\]

where \(C_L,C_R\) are bounded-degree target-chord curves and
\(\Gamma\) is a bounded-degree positive-dimensional center carrier.

This note uses independent target-infinity parameters on the two factors.
For the nonpure depressed cubic

\[
P(z)=z^3+\kappa z,
\qquad
\kappa\ne0,
\]

a product with ordinary infinity directions on both sides is impossible.

---

## 1. One generic infinity direction

For a source port

\[
c=(X,Y),\qquad Y=X-j,
\]

let a target branch have

\[
A=t,\qquad
V=\rho t+o(t),
\tag{2}
\]

at one place at infinity, with

\[
\rho\ne0,1,
\qquad
d_\rho=1+\rho+\rho^2\ne0.
\tag{3}
\]

The \(o(t)\) term may be Puiseux/algebraic.  It does not change the first
center-sensitive correction below: the leading center-gradient of the B09
phase is \(-\nabla\log Q_\kappa(X,Y)\), independent of the target slope.

As in the cylinder checkpoint,

\[
\log\theta(c,d(t))
=
2\log t-\log Q_\kappa(X,Y)
+\operatorname{const}(t)
+\frac{a_\rho(X,j)}t
+o(t^{-1}),
\tag{4}
\]

where target-only terms have been absorbed in \(\operatorname{const}(t)\),
and

\[
\boxed{
a_\rho
=
-\frac{(1-\rho)Q_\kappa(X,Y)}
{(1+\rho+\rho^2)j}
+
\frac{(\rho+1)((1-\rho)X-j)}
{\rho(1-\rho)}.
}
\tag{5}
\]

The target branch also has

\[
\partial_j\zeta
=
d_\rho t^2+o(t^2).
\tag{6}
\]

All statements are in the corresponding completed local function field.
Slope drift \(V/t-\rho=o(1)\) changes only target-only leading terms or
terms strictly below the displayed first center-sensitive orders.

Define

\[
\boxed{
\Lambda(\rho)
=
\frac{\rho^3-\rho^2+5\rho+1}
{6\rho(1-\rho)}.
}
\tag{7}
\]

From

\[
\partial_Xa_\rho
=
-\frac{3(1-\rho)(2X-j)}
{(1+\rho+\rho^2)j}
+
\frac{\rho+1}{\rho},
\tag{8}
\]

the single-side next coefficient gives, away from the opposite
\(P'=0\) lane,

\[
\boxed{
X=\Lambda(\rho)j.
}
\tag{9}
\]

This applies to every center point of \(\Gamma\).

---

## 2. Put both target curves at infinity independently

Choose a generic infinity branch of \(C_L\) with slope \(\rho\) and a generic
infinity branch of \(C_R\) with slope \(\sigma\).

Use independent local large parameters \(t,u\).  Write

\[
a_1=a_\rho(X,j_1),
\qquad
a_2=a_\sigma(X,j_2).
\]

The two-port logarithmic Mellin row has the expansion

\[
\nabla\log Q
=
\nabla\log Q_1-\nabla\log Q_2
-\frac{\nabla a_1}{t}
+\frac{\nabla a_2}{u}
+\cdots.
\tag{10}
\]

The voltage row has

\[
Z_{j_1}
=
-d_\rho t^2+o(t^2),
\qquad
Z_{j_2}
=
+d_\sigma u^2+o(u^2),
\tag{11}
\]

while its \(X\)-component is lower order.

Because \(t,u\) are independent product parameters, the mixed valuations
\(t^2/u\) and \(u^2/t\) in the Jacobian must vanish separately.

Together with the single-side equations

\[
(a_1)_X=(a_2)_X=0,
\tag{12}
\]

the mixed coefficients give

\[
\boxed{
C_X(a_1)_{j_1}=0,
\qquad
C_X(a_2)_{j_2}=0,
}
\tag{13}
\]

on the live chart where

\[
P'(Y_1)P'(Y_2)\ne0.
\]

Here

\[
C=P(Y_1)+P(Y_2),
\qquad
C_X=P'(Y_1)+P'(Y_2).
\]

Thus there are only two cases:

1. \(C_X=0\) on the carrier;
2. both
   \[
   (a_i)_X=(a_i)_{j_i}=0.
   \]

---

## 3. Solve the two first-jet equations on one port

For a generic slope \(\rho\),

\[
(a_\rho)_{j}
=
\frac{(1-\rho)(3X^2+\kappa-j^2)}
{(1+\rho+\rho^2)j^2}
-
\frac{\rho+1}{\rho(1-\rho)}.
\tag{14}
\]

Equation \((a_\rho)_X=0\) is exactly (9).  Put

\[
X=\Lambda(\rho)j.
\]

Then \((a_\rho)_j=0\) becomes

\[
\boxed{
(1-\rho)\kappa
=
j^2\,B(\rho),
}
\tag{15}
\]

where

\[
B(\rho)
=
3(2\Lambda(\rho)-1)
-
(1-\rho)(3\Lambda(\rho)^2-1).
\tag{16}
\]

A direct simplification gives

\[
\boxed{
B(\rho)
=
\frac{
E(\rho)
}{
12\rho^2(\rho-1)
},
}
\tag{17}
\]

with the explicit reciprocal sextic

\[
\boxed{
E(T)
=
T^6-2T^5-13T^4-8T^3-13T^2-2T+1.
}
\tag{18}
\]

This formula is uniform in \(\kappa\).

---

## 4. Nonpure cubic: the \(C_X\ne0\) branch is zero-dimensional

Assume

\[
\kappa\ne0
\]

and \(C_X\ne0\) generically on \(\Gamma\).

Then (13) gives both first-jet equations on both ports.

For the left port:

- if \(B(\rho)=0\), equation (15) would give
  \[
  (1-\rho)\kappa=0,
  \]
  impossible on the generic slope chart;
- otherwise (15) fixes \(j_1^2\) to one nonzero constant.

Equation (9) then fixes \(X\) to finitely many values.

The right port gives the same conclusion for \(j_2\).

Therefore the common center set is zero-dimensional:

\[
\boxed{
\kappa\ne0,\ C_X\ne0
\Longrightarrow
\text{no positive-dimensional }\Gamma.
}
\tag{19}
\]

---

## 5. Nonpure cubic: the \(C_X=0\) escape is also zero-dimensional

Still assume \(\kappa\ne0\), but now suppose

\[
C_X=0
\]

identically on the positive-dimensional carrier.

From the single-side equations,

\[
X=\Lambda(\rho)j_1,
\qquad
X=\Lambda(\sigma)j_2.
\tag{20}
\]

Exclude the finite additional slope menu on which one of the displayed
\(\Lambda\)'s is zero or undefined.

Then

\[
Y_1
=
\alpha_\rho X,
\qquad
Y_2
=
\alpha_\sigma X,
\]

where

\[
\alpha_\rho
=
1-\Lambda(\rho)^{-1}.
\tag{21}
\]

Now

\[
0=C_X
=
3(\alpha_\rho^2+\alpha_\sigma^2)X^2+2\kappa.
\tag{22}
\]

If

\[
\alpha_\rho^2+\alpha_\sigma^2=0,
\]

equation (22) says \(2\kappa=0\), impossible at a good odd prime.

Otherwise (22) fixes \(X^2\), and then (20) fixes \(j_1,j_2\) up to a finite
menu.

Thus

\[
\boxed{
\kappa\ne0,\ C_X=0
\Longrightarrow
\text{no positive-dimensional }\Gamma.
}
\tag{23}
\]

---

## 6. Nonpure generic-product theorem

Let

\[
\mathcal E
\]

be the fixed finite set of projective target directions consisting of

- \(0,1,\infty\);
- the roots of
  \[
  1+T+T^2;
  \]


The preceding argument proves:

> **Theorem.**
> For \(\kappa\ne0\), if each of the two populated target-chord curves
> \(C_L,C_R\) has at least one place at infinity whose direction is outside
> \(\mathcal E\), then
> \[
> C_L\times C_R\subset Y_\Gamma
> \]
> is impossible for a positive-dimensional live center carrier
> \(\Gamma\).

Therefore, after Section 6.1 below, any surviving nonpure product must
satisfy the sharper statement that at least one of (C_L,C_R) has its
entire infinity divisor supported on the genuinely singular inventory
(mathcal E_{m sing}) of (42).

This is a fixed finite boundary-direction obstruction, independent of the
input set \(A\), the book and the observing prime, apart from the fixed
finite bad-prime exclusions.

---

## 6.1 The double-\(\Lambda=0\) escape is killed by the next mixed jet

Section 5 was deliberately conservative when both ordinary infinity slopes
satisfy

\[
\Lambda(\rho)=\Lambda(\sigma)=0.
\tag{28}
\]

Write

\[
N(T)=T^3-T^2+5T+1,
\]

so (28) is

\[
N(\rho)=N(\sigma)=0.
\]

Then the first mixed jet gives only

\[
X=0,
\qquad
C_X=3(j_1^2+j_2^2)+2\kappa=0.
\tag{29}
\]

To continue, write the one-port phase expansion one order farther:

\[
\log\theta
=
2\log t-\log Q_\kappa(X,X-j)
+\operatorname{const}_\rho
+\frac{a_\rho}{t}
+\frac{b_\rho}{t^2}
+O(t^{-3}).
\tag{30}
\]

In the two-parameter Jacobian, once

\[
C_X=0,\qquad
(a_\rho)_X=(a_\sigma)_X=0,
\]

the mixed coefficients \(t^2/u^2\) and \(u^2/t^2\) force, on the live
opposite-source-derivative chart,

\[
\boxed{
(b_\rho)_X=(b_\sigma)_X=0.
}
\tag{31}
\]

A direct exact expansion of the literal B09 formula gives, at \(X=0\),

\[
\boxed{
(b_\rho)_X
=
\frac{
j^2 A(\rho)
+
3\kappa\rho^2(\rho-1)^3
}{
j\,\rho^2(\rho-1)(1+\rho+\rho^2)^2
},
}
\tag{32}
\]

where

\[
A(T)
=
8T^5+2T^4+26T^3+10T^2+7T+1.
\tag{33}
\]

Modulo \(N(T)=0\),

\[
A(T)\equiv -52T^2+17T+5,
\tag{34}
\]

and

\[
3T^2(T-1)^3
\equiv
6(2T^2+11T+2).
\tag{35}
\]

The denominator and the reduced numerator factors are nonzero on the
\(N=0\) roots outside a fixed finite prime set; for example

\[
\operatorname{Res}(N,-52T^2+17T+5)
=
-11178.
\]

Put

\[
R(T)
=
-\frac{6(2T^2+11T+2)}
{-52T^2+17T+5}.
\tag{36}
\]

Then (31)--(32) imply

\[
j_1^2=\kappa R(\rho),
\qquad
j_2^2=\kappa R(\sigma).
\tag{37}
\]

Since \(\kappa\ne0\), equation (29) becomes

\[
\boxed{
3(R(\rho)+R(\sigma))+2=0.
}
\tag{38}
\]

Clear denominators in (38) and reduce modulo

\[
N(\rho)=N(\sigma)=0.
\]

The reduced numerator is

\[
\begin{aligned}
2(&4576\rho^2\sigma^2
+3958\rho^2\sigma
+586\rho^2
+3958\rho\sigma^2\\
&-3077\rho\sigma
-716\rho
+586\sigma^2
-716\sigma
-155).
\end{aligned}
\tag{39}
\]

Eliminating \(\rho\) gives, up to the nonzero scalar \(-1944\),

\[
\begin{aligned}
&11248688\sigma^6
-40199520\sigma^5
-64863744\sigma^4
-49153981\sigma^3\\
&\qquad
-16870713\sigma^2
-2588583\sigma
-145897.
\end{aligned}
\tag{40}
\]

This polynomial is coprime over \(\mathbf Q[T]\) to

\[
N(T)=T^3-T^2+5T+1.
\]

Their resultant is

\[
\boxed{
-52956197205290118310425845760
}
\tag{41}
\]

with prime support

\[
\{2,3,5,7,11,23,269\}.
\]

Hence after one fixed no-exponent prime refinement, (38) has no pair of
geometric solutions with

\[
N(\rho)=N(\sigma)=0.
\]

Therefore the double-\(\Lambda=0\) branch does not support a
positive-dimensional live center carrier for a nonpure cubic.

The nonpure exceptional infinity inventory can consequently be sharpened
to

\[
\boxed{
\mathcal E_{\rm sing}
=
\{0,1,\infty\}
\cup
\{\rho:1+\rho+\rho^2=0\}.
}
\tag{42}
\]

Any surviving nonpure two-sided product must have at least one chord curve
whose entire infinity divisor is supported on this genuinely singular
four-direction inventory.

---

## 7. Pure cubic residual is also explicit

Now let

\[
\kappa=0.
\]

On the branch \(C_X\ne0\), equation (15) with \(j\ne0\) forces

\[
\boxed{
E(\rho)=0,
\qquad
E(\sigma)=0.
}
\tag{25}
\]

Thus both generic infinity slopes belong to an explicit six-element
geometric menu.

On the branch \(C_X=0\), equations (20)--(22) give the explicit relation

\[
\boxed{
\alpha_\rho^2+\alpha_\sigma^2=0.
}
\tag{26}
\]

So even in the pure cubic case the two-sided product is not arbitrary.
Its infinity data lie on one of two fixed algebraic exceptional sets:

1. the sextic slope menu (25);
2. the paired slope relation (26).

The special directions in \(\mathcal E\) remain separate local charts.

---

## 8. Why this materially narrows the exact-lift problem

Before the target-infinity analysis, the residual allowed arbitrary
bounded-degree chord curves on both sides.

For nonpure cubics that is no longer possible.

Any surviving product has a chord curve whose projective boundary is
supported on one fixed finite direction set \(\mathcal E\).

For pure cubics, ordinary directions are confined by the explicit sextic
or paired-slope relation.

This is exactly the kind of boundary control needed by the repository's
existing rational-curve / fixed-boundary deletion technology.  Those older
results cannot yet be applied blindly because the present chord curves may
have positive genus and are initially modular rather than exact
characteristic-zero curves.

But the remaining lift problem has changed from

\[
\text{arbitrary modular chord curve}
\]

to

\[
\boxed{
\text{bounded-degree modular chord curve with a fixed finite infinity
direction inventory}.
}
\tag{27}
\]

That is the new P0 on the nonpure product branch.

---

## 9. Successor

There are now two high-value continuations.

### A. Exact-lift / determinant route

Use the synchronized exact-\(h\), fixed-row CRT sampling to prove that a
\(K^{1-o(1)}\)-populated bounded-degree chord curve whose infinity divisor is
supported on \(\mathcal E\) either

- lifts to a bounded-degree exact characteristic-zero carrier, or
- has a power-saving book-local incidence count.

Once an exact curve is extracted above the known square-root occupancy
threshold, the existing cross-prime rich-carrier theorem pays it.

### B. Exceptional-direction local jets

Analyze the finitely many remaining target directions

\[
0,\ 1,\ \infty,\quad 1+\rho+\rho^2=0,
\quad \Lambda(\rho)=0,
\]

with the same literal B09 formula.  The \(0\) and \(\infty\) charts already
have different phase pole orders and yield additional source equations; the
near-diagonal direction \(1\) and the cubic-cancellation directions are the
only genuinely new local profiles.

No unrestricted scalar theorem is claimed.

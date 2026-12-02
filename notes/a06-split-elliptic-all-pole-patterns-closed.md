# A06 — every split rational-infinity elliptic pole pattern is curve-level closed

Status: **PROVED structural + arithmetic closure for the entire split genus-one branch.**

This upgrades the r=2 argument in
`a06-split-r2-entire-branch-closed.md` to all the rational-infinity
pole patterns in
`a06-split-infinity-elliptic-normal-forms.md`.

Let
[
\psi^2=F_4(x),\qquad F_4\in\mathbb Q[x]
]
be squarefree quartic with split rational infinities (P,Q).
Write
[
F_4=G_2^2+R_1,qquad
\deg G_2=2,\quad \deg R_1\le1,\quad R_1\ne0.
]
After one fixed rational scaling, arrange
[
\Psi^2=\mathcal F(x)=G(x)^2+R(x),qquad
G,R,\mathcal F\in\mathbb Z[x],
]
and put
[
U=\Psi-G(x).
]
Then
[
oxed{U(U+2G(x))=R(x).}                                \tag{1}
]
For an actual integer point, (x,s\in\mathbb Z).  In every
non-affine split pole pattern, the exact Riemann--Roch normal forms
give one of
[
s=\alpha U+\beta,
\qquad
s=(\alpha x+\beta)U+\gamma,
\qquad
s=\alpha U+\beta x+\gamma,
\tag{2}
]
with rational coefficients and the displayed coefficient of (U)
not identically zero.  The mirrored (Q)-patterns use
(\Psi+G(x)) instead.

Except at the at-most-one integer root of (alpha x+eta) in
the middle case, (2) makes (U) rational.  Since
[
U+G(x)=\Psi,\qquad \Psi^2=\mathcal F(x)\in\mathbb Z,
]
a rational (Psi) must be an integer.  Thus
[
oxed{x,U\in\mathbb Z}
]
for every actual point outside a bounded exceptional set.  The map
((x,U)) is birational onto the quartic model because
(Psi=U+G(x)).

## 1. Nonzero resultant

If
[
\mathfrak R=\operatorname{Res}(R,2G)\ne0,
]
then (1) and (V=U+2G(x)) give
[
U\mid R(x),\qquad U\mid 2G(x).
]
The common divisor of two polynomial values divides their fixed
resultant, so
[
oxed{U\mid\mathfrak R.}                             \tag{3}
]
There are (M^{o(1)}) possible (U)-values because
(mathfrak R) has polynomial height.  For each (U\ne0),
(1) is a nonzero quadratic in (x), with at most two roots;
for (U=0), (R(x)=0) has at most one root.  Hence
[
oxed{\#C(\mathbb Z)_{\rm actual}\ll M^{o(1)}.}      \tag{4}
]

## 2. Zero resultant forces rational 3-torsion

If (mathfrak R=0), (R) is nonconstant linear and shares a
rational root (x_0) with (G).  Put (R_0=(x_0,0)).
Squarefreeness of (mathcal F=G^2+R) gives
[
mathcal F(x_0)=0,qquad
mathcal F'(x_0)=R'(x_0)\ne0,
]
so (R_0) is a rational simple branch point.

The function (U=Psi-G) has pole divisor (2P).  At (Q),
[
U=\frac{R(x)}{\Psi+G(x)}
]
has a simple zero (numerator pole order one, denominator pole
order two).  At (R_0), (Psi) is a local parameter and
(G(x)=O(x-x_0)=O(\Psi^2)), so (U) also has a simple zero.
Thus
[
\operatorname{div}(U)=Q+R_0-2P.                        \tag{5}
]
Also
[
\operatorname{div}(x-x_0)=2R_0-P-Q.                   \tag{6}
]
In (operatorname{Pic}^0(C)), (5)--(6) imply
[
3[R_0-P]=0,qquad 3[Q-P]=0.                             \tag{7}
]

Now use the birational integer model ((x,U)), not the original
short-coordinate model.  The rational 3-torsion translation gives
a rational function (z) with
(operatorname{div}(z)=3(Q-P)).  Both (z,z^{-1}) are units
on (C\setminus\{P,Q\}).  The existing torsion-unit argument
clears fixed polynomial-height denominators, evaluates at integer
((x,U)), and yields a fixed nonzero integer product
(Z_+Z_-=D_+D_-).  Hence only (M^{o(1)}) values of (z)
occur, each with at most three preimages.  This proves (4) in
the zero-resultant case too.

## 3. Scope

The Riemann--Roch list in
`a06-split-infinity-elliptic-normal-forms.md` consists of
[
2P, 2Q, 3P, 3Q, 2P+Q, P+2Q.
]
Every non-affine short-coordinate form in this list is covered by
(2); a zero of its linear coefficient contributes only (O(1))
exceptional points because (x) has degree two.

Therefore **all split rational-infinity elliptic subsidiary curves,
including r=2, split one-place r=3, and mixed r=3, contribute
(M^{o(1)}) actual points per curve.**  The earlier (x^3s)
and mixed (x^3) lopsided cuts remain valid independent checks,
but are no longer needed for this split genus-one branch.

This does not close ramified elliptic patterns (the (3O) Weierstrass
case), nor the global weight-15/18 continuum coverage.

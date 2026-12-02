# A06 — the entire split one-place elliptic r=2 branch is closed

Status: **PROVED curve-level closure, including the formerly nontorsion case.**

This combines the integral quartic normalization in
`a06-split-r2-integral-quartic-full-pitch.md` with the torsion
translation cut in `a06-split-r2-torsion-translation-cut.md`.

Use the integral split model
[
\Psi^2=\mathcal F(x)=G(x)^2+R(x),qquad
U=\Psi-G(x),
]
where
[
G,R\in\mathbb Z[x],\quad \deg G=2,\quad
0\ne R,\quad \deg R\le1,
]
and actual integer points have (x,U\in\mathbb Z).  The exact equation is
[
oxed{U(U+2G(x))=R(x).}                                \tag{1}
]
Put (V=U+2G(x)\in\mathbb Z).

## 1. Nonzero resultant: both factors divide one fixed integer

If
[
\mathfrak R=\operatorname{Res}(R,2G)\ne0,
]
then (1) and (V-U=2G(x)) give
[
U\mid R(x),\qquad U\mid 2G(x).
]
The gcd of the values of two fixed integer polynomials divides
their resultant.  Hence
[
oxed{U\mid\mathfrak R.}                             \tag{2}
]
This also covers constant nonzero (R), for which the resultant
is nonzero.

The resultant has polynomial height in the A06 data, so it has
(M^{o(1)}) divisors.  For each fixed (U\ne0), (1) is a
nonzero quadratic equation in (x), hence has at most two roots.
For (U=0), it reduces to (R(x)=0), with at most one root.
Therefore
[
oxed{\#C(\mathbb Z)_{\rm actual}\ll M^{o(1)}.}      \tag{3}
]
No torsion assumption and no estimate for the effective numerator
are needed in this case.

## 2. Zero resultant: it forces rational 3-torsion

Suppose instead
[
\operatorname{Res}(R,2G)=0.
]
Then (R) must be linear (a nonzero constant has nonzero
resultant), and its rational root (x_0) is also a root of (G):
[
R(x)=r(x-x_0),\qquad G(x_0)=0,qquad r\ne0.
]
Because (mathcal F=G^2+R) is squarefree,
[
mathcal F(x_0)=0,qquad
mathcal F'(x_0)=R'(x_0)=r\ne0.
]
Thus (R_0=(x_0,0)) is a rational simple branch point of the
quartic double cover.

Let (P,Q) be the two rational points at infinity, with (U)
having pole divisor (2P).  At (Q), the identity
[
U=\frac{R(x)}{\Psi+G(x)}
]
shows that (U) has a simple zero: the numerator has pole order
one and the denominator pole order two.  At (R_0), (U=Psi-G)
also has a simple zero, since (Psi) is a local parameter and
(G(x)=O(x-x_0)=O(\Psi^2)).  These are the two zeros of the
degree-two function (U).  Hence
[
\operatorname{div}(U)=Q+R_0-2P.                       \tag{4}
]
Also (x-x_0) has a double zero at the simple branch point and
simple poles at both infinities:
[
\operatorname{div}(x-x_0)=2R_0-P-Q.                  \tag{5}
]
In (operatorname{Pic}^0(C)), (4) and (5) imply
[
[Q-P]=-[R_0-P]=2[R_0-P],
]
so
[
oxed{3[R_0-P]=0,qquad 3[Q-P]=0.}                    \tag{6}
]
Thus the relative translation point (Q-P) of the two degree-two
maps is rational 3-torsion.

The existing torsion-translation argument now applies with (m=3):
there is a rational function with divisor (3(Q-P)), its value
and inverse become integral after fixed polynomial-height
denominator clearing, and the divisor equation leaves only
(M^{o(1)}) possible values.  Each value has at most three
preimages.  Therefore (3) holds in the zero-resultant case as well.

## 3. Closure statement

The split one-place elliptic r=2 branch has exactly two cases:

1. (operatorname{Res}(R,2G)\ne0): the anti-invariant integer
   (U) divides a fixed nonzero resultant.
2. (operatorname{Res}(R,2G)=0): the common rational root forces
   the relative infinity translation to be 3-torsion.

Both give (M^{o(1)}) actual points per curve, below the A06
per-curve budget.  The former small-effective-numerator obstruction
is therefore removed **for the entire split one-place r=2 branch**.

This does not close the remaining split r=3 one-place branch,
ramified elliptic patterns, mixed r=3 residual (b\le2u), or
the global weight-15/18 continuum audit.

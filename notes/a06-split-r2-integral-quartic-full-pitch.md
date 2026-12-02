# A06 — rational-square integrality upgrades split elliptic r=2 to a full numerator pitch

Status: **PROVED arithmetic strengthening.**  This supersedes the
square-root pitch bound for the split one-place r=2 branch, but does
not close its small effective-numerator range.

Use the rational-infinity split quartic
[
\psi^2=F_4(x),\qquad
F_4=G_2^2+R_1,qquad
\deg G_2=2,\quad \deg R_1\le1,
]
with (F_4) squarefree and (R_1\not\equiv0).  In the r=2
one-place branch,
[
u=\psi-G_2(x),\qquad s=\alpha u+\beta,
\qquad \alpha\ne0,quad \alpha,\beta\in\mathbb Q.
]

## 1. Normalize the quartic without losing rationality

Choose one positive integer (c) so that
[
\Psi=c\psi,qquad G=cG_2,qquad
\mathcal F=c^2F_4,qquad \mathcal R=c^2R_1
]
satisfy
[
G,\mathcal F,\mathcal R\in\mathbb Z[x],
\qquad \Psi^2=\mathcal F(x)=G(x)^2+\mathcal R(x).
]
This is always possible by taking (c) divisible by the
denominators of (G_2) and (F_4).  Put
[
U=cu=\Psi-G(x).
]

At an actual integer point, (x,s\in\mathbb Z).  Since
(s=\alpha u+\beta) and (alpha\ne0), the value (u), hence
(Psi=cu+G(x)), is rational.  But
[
\Psi^2=\mathcal F(x)\in\mathbb Z.
]
A rational number whose square is an integer is an integer.
Therefore
[
oxed{\Psi\in\mathbb Z,\qquad U\in\mathbb Z.}       	ag{1}
]

This is stronger than reducing the quadratic equation modulo the
numerator: the actual one-place function (u) becomes integral after
one fixed model scaling.

## 2. Full numerator progression

Write the original slope and offset with a common primitive triple
[
\alpha=A/D,\qquad \beta=B/D,qquad
D>0,\quad \gcd(A,B,D)=1.
]
Since (s=(A U+cB)/(cD)), set
[
g_0=\gcd(|A|,c),\qquad
A_0=A/g_0,quad B_0=cB/g_0,quad D_0=cD/g_0.
]
The identity (gcd(A,B,D)=1) gives
[
\gcd(A_0,B_0,D_0)=1,
qquad
D_0s-B_0=A_0U.                                      	ag{2}
]

If a prime divided both (A_0,D_0), it would not divide (B_0)
by the primitive-triple condition, while (2) would force it to
divide (D_0s-B_0), a contradiction.  Thus every actual point
forces
[
\boxed{\gcd(A_0,D_0)=1.}                             	ag{3}
]
Consequently
[
oxed{s\equiv D_0^{-1}B_0\pmod {A_0}.}              	ag{4}
]
All actual short coordinates on the entire curve lie in one
progression modulo
[
A_0=\frac{|A|}{\gcd(|A|,c)}.
]

For a fixed (s), equation
[
U^2+2G(x)U-\mathcal R(x)=0
]
has at most two integer (x)-solutions: if (U\ne0), its
(x^2)-coefficient is (2U\operatorname{lc}(G)\ne0);
if (U=0), it is the nonzero linear-or-constant polynomial
(-\mathcal R(x)).  Hence
[
oxed{
\#C(\mathbb Z)_{\rm actual}
\ll 1+L_u/A_0.
}                                                       	ag{5}
]
In particular the whole split r=2 one-place curve contributes
(O(1)) whenever (A_0\ge L_u), with no torsion assumption.

The earlier square-root modulus (A_\sharp) remains an independent
weaker consequence.  Since both (A_0) and (A_\sharp) give
one compatible residue class whenever actual points exist, one may
use their least common multiple as the pitch.

## 3. What remains

The only arithmetic range not improved by (5) is the small
effective numerator
[
A_0<L_u.
]
This is exactly where the denominator (D_0) can be large while
the short coordinate still ranges over many integers.  The
denominator quadratic and the face-coordinate resultant should
now be studied with the normalized integral model above; any
claimed modulus must be independent of the graph denominator.

This argument does not use a torsion assumption, a generic
elliptic integral-point theorem, or a bound on the height of the
normalization coefficients.

# A06 — torsion translation closes the split one-place elliptic r=2 branch

Status: **PROVED curve-level subcase.**

This continues `a06-split-infinity-elliptic-normal-forms.md`.
The only branch considered here is
[
D_x=P+Q,qquad (s)_infty=2P,
]
with (P,Qin C(mathbf Q)) distinct and
[
s=alpha u+eta
]
the non-affine split one-place degree-two short coordinate.

## 1. The two degree-two involutions differ by a rational translation

Use (P) as the origin of the elliptic curve (C).

Because (s) has pole divisor (2P), its degree-two map is the standard
quotient by negation:
[
iota_s(R)=-R.                                            	ag{1}
]

The physical root function (x) has pole divisor (P+Q).  For any
degree-two function on an elliptic curve, the two points in a generic fibre
have constant group sum equal to the divisor sum of a pole fibre.
Therefore the deck involution of (x) is
[
iota_x(R)=Q-R.                                           	ag{2}
]

Consequently
[
oxed{iota_xcirciota_s(R)=R+Q.}                       	ag{3}
]
Thus the relative position of the two degree-two maps is exactly the
rational translation point (Q).

This recovers the biquadratic relation between (x) and (s) in
group-theoretic form and makes the torsion obstruction intrinsic; it does
not depend on a chosen split quartic equation.

## 2. Torsion gives an affine algebraic unit

Assume (Q) is torsion of order (m).  Since (Qin C(mathbf Q)),
Mazur's theorem gives
[
mle12.                                                   	ag{4}
]

There is a rational function (zinmathbf Q(C)^	imes) with
[
oxed{operatorname{div}(z)=m(Q-P).}                    	ag{5}
]
Indeed (m(Q-P)=0) in (operatorname{Pic}^0(C)).

Hence both (z) and (z^{-1}) are regular on the affine normalization
[
C^circ=Csetminus{P,Q}.                               	ag{6}
]
Moreover
[
deg(z:C	omathbf P^1)=m.                               	ag{7}
]

The function (z) may be chosen with polynomial-height coefficients in the
A06 data.  One direct construction is to work in the bounded-dimensional
Riemann--Roch space (L(mP)).  Requiring a zero of order (m) at the
rational point (Q) is a fixed-size rational linear system in a basis of
bounded pole order.  The curve, (P,Q), and the basis all have polynomial
height by the standard bounded-degree A06 elimination/minor argument, so a
nonzero solution has polynomial height by Cramer's rule.  The same applies
to (z^{-1}).

## 3. Integer points force a divisor equation

Let
[
A=mathbf Z[x,s]/(F)
]
be an integral affine model of the plane image after clearing its
polynomial-height denominators, and let (widetilde A) be its
normalization.  The actual A06 points have integer (x,s), outside a
bounded exceptional set coming from the birational plane model.

Because (z,z^{-1}) are regular on (C^circ), they lie in
(widetilde Aotimesmathbf Q).  The normalization is finite over the
affine coordinate ring.  Therefore there are nonzero integers
(D_+,D_-), of polynomial height, such that
[
D_+z,qquad D_-z^{-1}
]
are integral over (A).  Concretely, take monic integral-dependence
equations for (z,z^{-1}) over (mathbf Q[x,s]/(F)) and clear their
fixed bounded denominators by rescaling the unknown.

Evaluate at an actual integer point.  The values of (z) are rational,
because the point and the function are rational.  Thus
[
Z_+=D_+z,qquad Z_-=D_-z^{-1}
]
are rational algebraic integers, hence ordinary integers.  They satisfy
[
oxed{Z_+Z_-=D_+D_-
e0.}                               	ag{8}
]

The right side has polynomial height.  Therefore (8) has only
[
M^{o(1)}
]
possible values of (Z_+), by the divisor bound.

For each such value, (7) gives at most (mle12) geometric points of
(C).  Adding the bounded plane-model exceptional set yields
[
oxed{
#C(mathbf Z)_{m actual}ll M^eta
qquad(eta>0).
}                                                        	ag{9}
]

This is far below the A06 per-curve budget.

## 4. Exact remaining r=2 obstruction

The split one-place degree-two elliptic branch is therefore closed whenever
the relative translation point (Q) is torsion.

The only branch left here is
[
oxed{Qin C(mathbf Q) 	ext{nontorsion}.}             	ag{10}
]
This is a genuine obstruction to the algebraic-unit method: units of the
normal affine curve (Csetminus{P,Q}) have divisors supported on
(P,Q), hence a nonconstant unit would give a nonzero relation
[
r(Q-P)=0
]
in (operatorname{Pic}^0(C)).  No such relation exists when (Q) is
nontorsion.

Thus further progress on the r=2 split branch must use the A06 coefficient
box / primitive-face arithmetic, not another hidden affine unit.

The (r=3) split branches remain governed by the separate coprime-map
lopsided cut and the explicit equations in
`a06-split-infinity-elliptic-normal-forms.md`.

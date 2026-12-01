# A06 — low-pole hyperelliptic reduction after the short-coordinate projection

Continue from `a06-short-coordinate-degree-six-projection.md`.
The hard weight-16 curve has normalization of genus one or two and
(deg(x)=2).  This note records a further exact reduction in genus two.

## 1. Degree-two short coordinate on a genus-two curve

Let (C/mathbb Q) have genus two.  Its degree-two map to
(mathbb P^1) is unique up to a Möbius change of target.  Hence if the
short coefficient coordinate (s) also has degree
[
[mathbb Q(C):mathbb Q(s)]=2,
]
then
[
s=rac{ax+b}{cx+d}
]
for rational (a,b,c,d) with (ad-bc
e0).

Clear a common denominator and take (a,b,c,dinmathbb Z) primitive.

For actual A06 points both (x) and (s) are integers.  The defining
identity gives
[
s(cx+d)=ax+b.
]
If (c
e0), multiply by (c) and rearrange:
[
oxed{(cs-a)(cx+d)=bc-ad.} 	ag{1}
]
The right hand side is one fixed nonzero integer of polynomial height.
Thus the number of integer pairs ((x,s)), and hence the number of
actual coefficient points on this curve, is
[
O_eta(M^eta).
]
Indeed every solution determines a divisor (cs-a) of the fixed
integer (bc-ad), and then determines both (s) and (x) up to a
fixed bounded multiplicity.  This is uniform in the locations of the
root and coefficient intervals.

Therefore the non-affine Möbius branch of the genus-two (r=2) case is
already much cheaper than the required weight-16 curve budget.

## 2. The only genus-two degree-two branch that survives

If (c=0), nonconstancy forces (a
e0,d
e0), and
[
s=alpha x+eta,qquad alpha=a/d
e0. 	ag{2}
]
After splitting the simultaneous integrality condition into
(M^eta) complete arithmetic progressions, (2) becomes an affine
integer correspondence between the actual root and the short
coefficient coordinate.

This branch is not removed by (1): it is exactly the case where the
fixed divisor on the right degenerates into the constant identity
((-a)d=-ad).

Consequently the genus-two (r=2) obstruction has been reduced to the
single affine model (2).  In that model the other coefficient
coordinate realizes an ordinary genus-two hyperelliptic sextic over the
short integer coordinate; a generic (b/6) determinant charge alone
does not improve.

## 3. Combined low-pole frontier

After the rectangular projection lemma and (1), a genuinely unresolved
weight-16 curve can only be one of:

1. genus two, (r=2), with the short coefficient affine in the actual
   root as in (2);
2. genus two, (r=3);
3. genus one with (rle3);
4. a high-(u) endpoint where the exact staircase must still be checked
   against the (u/4) or (u/5) rectangular charge.

For genus two, every (r=3) short coordinate (s) has trace and norm
under the hyperelliptic involution in (mathbb Q(x)) with pole degree
at most three.  Hence after clearing fixed denominators it has a model
[
s^2-T_3(x)s+N_3(x)=0,qquad deg T_3,deg N_3le3. 	ag{3}
]
Equation (3) is a genuine hyperelliptic/triangular residual, not an
arbitrary degree-six plane curve.  A uniform improvement of its integer
point count must use the A06 score/stride arithmetic; merely replacing
Bombieri--Pila by a positive-genus rational-point theorem is invalid.

## 4. External-boundary check

Ellenberg--Venkatesh gives a uniform fixed-power improvement over
(H^{2/d}) for rational points of bounded projective height on
non-rational plane curves.  Their paper explicitly notes that the
analogous uniform improvement over the integral (H^{1/d}) exponent is
a different open problem.  Hence that theorem cannot be used to replace
the current (b/6) integral curve charge.

The next A06 step must therefore exploit either the affine score identity
in case (1), the cubic trace/norm structure (3), or the special
weight-16 equation itself.

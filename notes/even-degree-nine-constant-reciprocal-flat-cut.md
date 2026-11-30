# The constant reciprocal part of the even degree-nine flat stratum

For the actual rational even-(t) degree-nine chart, suppose the
reciprocal (W^{-1}mod V) in the
[contact-divisor derivative](even-degree-nine-noncube-quotient-and-cyclic-shapes.md#4-a-nonflat-contact-divisor-coordinate-and-a-uniform-chart-cap)
is **constant**. Then either this is the full cyclic branch already
paid for regular native square contacts, or the actual pure triple
score lies in a fixed finite set of rational cubeclasses, independently
of all coefficient heights and the native labels. The latter is an
absolute sixth-scale cut even without a shared curve or a (q^2)
contact. The other flat case, a genuinely linear reciprocal, is not
covered by this argument.

We take the true affine-immersive branch, so the two cubics (V,W)
are coprime and squarefree; the other factors are handled by the
[affine calibrated branch cut](elliptic-affine-branch-velocity-and-nonpencil.md).
After making both monic independently, the constant reciprocal
hypothesis says (W-V) is a constant, because (W) and (V) have
equal degrees and (W) is a nonzero constant modulo (V). Thus
the true degree-nine (t^2) polynomial is a cubic polynomial in
one monic cubic, a condition independent of its leading scalar.

## 1. The exact polynomial decomposition test

In the canonical quotient use the notation of
[the noncube normal form](even-degree-nine-noncube-quotient-and-cyclic-shapes.md#1-the-canonical-quotient-in-the-s0-cubic-field):
[
 S=sigma(u^3-3 h u-j),quad
 Z=(u+ell)S+c_2(u^2-2h)+c_1u,quad
 h=A_0 B_0 L,quad j=A_0^3 L+B_0^3L^2 .
]
Here (L) is a nonzero noncube rational score,
(c_2=-B_0/(A_0^3-B_0^3L)) and
(c_1=A_0^2/(A_0^3-B_0^3L)).
As proven there, the polynomial for (t^2) is
(-4/3) times ((Z^3-L)/S+S^2/4). Subtracting the fixed
constant (L) affects only the remainder in polynomial division
by (S); the quotient can be computed using (Z^3).

For any monic degree-nine polynomial (F(x)) that is a cubic in
a monic cubic, the latter may be taken to have constant coefficient
zero by absorbing a translation into the outer cubic. If it is
(V_0=x^3+v_2x^2+v_1x), degrees eight and seven force
[
 v_2=[x^8]F/3,qquad v_1=[x^7]F/3-v_2^2 .
]
Subtract (V_0^3), then a multiple of (V_0^2) eliminating degree
six, then a multiple of (V_0) eliminating degree three. The
remaining coefficients in degrees (5,4,2,1) must vanish. This is
only a test for the true constant reciprocal subcase, not an
extra necessary condition for every elliptic quotient.

## 2. Either pure field coordinate

When (h=0), exactly one field coefficient (A_0,B_0) is zero.
Divide out the leading scalar; apply the test to
[
 F=operatorname{quo}_x!left(((x+ell)S_0+c x^2+d x)^3,S_0ight)
      +S_0^2/4,quad S_0=x^3-j,quad
 c=c_2/sigma, d=c_1/sigma .
]
Its residual degree-five equation is ((4j+1)ell=0).
If (B_0=0), then (c=0); with (ell
e0) the degree-four
equation at (j=-1/4) has nonzero coefficient (3ell^2/4),
impossible. Thus (ell=0) and this case is the
[full cyclic regular square-contact cut](even-degree-nine-cyclic-coupled-spacing-closure.md).
If (A_0=0), then (c
e0,d=0). For (ell=0), degree
four gives (j=1/2); degree two is then (3c^2/4
e0).
For (ell
e0), degrees five and four give (j=-1/4)
and (c=ell^2), where degree two instead equals
(-ell^4/2
e0).
So (A_0=0) cannot occur in this true subcase.

## 3. Both field coordinates: a fixed exact elimination

Assume (A_0 B_0
e0). Set
[
 v=c_1/c_2=-A_0^2/B_0,quad
 H=h/v^2=B_0^3 L/A_0^3,quad
 C=c_2/(sigma v^2),quad l=ell/v,quad K=1/(4v^3).
]
In the variable (x=u/v), after dividing out the leading
scalar, the exact test polynomial is
[
 S_0=x^3-3Hx+H(H+1),quad
 Z_0=(x+l)S_0+C(x^2+x-2H),quad
 F=operatorname{quo}_x(Z_0^3,S_0)+K S_0^2.
]
This follows directly by substituting (h=v^2H) and
(j=-v^3H(H+1)); thus (H) is in the **same rational
cubeclass as the true score**. There is no freely chosen
affine model in this computation.

The first two coefficients force (V_0=x^3+l x^2+(C-2H)x).
Let (f_5,f_4,f_2,f_1) be the residual coefficients of the
test in §1. Here
[
 f_5=-3CH+2H(H+1)l-3H^2-2Kl .
]
Since (H
e0) this determines (C=C_*(H,l,K)).
For (l=0), substitute (C=-H) into (f_4); it becomes
(3H^3), impossible. Thus (l
e0).

Substitute (C_*) and clear denominators, defining
[
 A=(3H)^2 f_4(C_*),qquad
 B=(3H)^3 f_2(C_*),qquad
 G=(3H)^3 f_1(C_*).
]
These are actual integer polynomials in (K,l,H).
Take the fixed polynomials
[
 R_1=l^{-3}operatorname{Res}_{K}(A,B),qquad
 R_2=l^{-2}operatorname{Res}_{K}(A,G).
]
The divisions are exact (an exact polynomial calculation
audited below). Because (l
e0), any true rational shape
gives a common root (l) of these two polynomials at its
actual (H). Their resultant in (l) is not identically zero.
Here is a reproducible finite-field certificate, avoiding a
large printed eliminant. Their (l)-degrees are 8 and 9.
Specialize (H=2), reduce modulo 101, and the respective
coefficient vectors in **descending** order are
[
 (38,46,-26,20,49,29,35,-12,33),qquad
 (-24,-37,3,33,-28,8,27,12,-46,14).
]
Their degrees are unchanged and their resultant in that
field is (82
e0).
Therefore the true (H) must be a rational root of one
fixed nonzero integer polynomial (operatorname{Res}_l(R_1,R_2)).
The [exact regression](../experiments/even_degree_nine_constant_reciprocal_checks.py)
computes both Sylvester resultants, the specialization and the
two pure field coordinate cases directly from the true formula.

The resulting score cubeclass list is finite even over all
actual scores and charts. For each fixed class choose two
actual signed roots. If their pure sum is nonzero, the
remaining root and the multiplier of the class solve a
[nonzero binary cubic norm](pure-secant-conics-cubic-score-class-closure.md#2-exact-ideal-norm-completion)
of polynomial height, giving divisor-many possibilities.
If the first two roots cancel, they supply only (O(n))
actual pairs and the last root at most (n) choices, already
sufficient. A fixed rational cubeclass for integral scores
can be represented by a fixed cube-free integer so the
multiplier has a fixed denominator lattice. Thus there
are (O_eta(M^eta n^2)) such source triples, and at every
nonzero exact score an actual mate costs (O_eta(M^eta n))
via nonzero binary completion (any zero binary sum reduces
to one fixed root and a cancelling pair). This is the
absolute (O_eta(M^eta n^3)) cut of the genuinely
noncyclic constant reciprocal locus. There is no claim
that arbitrary flat reciprocals are constant.

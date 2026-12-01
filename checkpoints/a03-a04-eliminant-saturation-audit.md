# A03 checkpoint 9 — A04 second eliminant is scalar-square saturated

## CLAIM

PROVED.

Let K(D1,D2) be A04's root-free second eliminant for three fixed outer
pairs, and pull it back through the two actual achieved row-resultant
differences:

Q(Y,Z)=K(D1(Y,Z),D2(Y,Z)).

With

G(Y,Z)=P(Y)+P(Z)-T0,

one has

G(Y,Z)^2 | Q(Y,Z)

over characteristic zero (up to the fixed integral content).

Reason: on the score curve G=0, each first eliminant H_i(S,D_i(Y,Z))
vanishes at BOTH S=Y and S=Z.  Hence the two Sylvester polynomials defining
K have a common factor of degree at least two modulo every irreducible factor
of the squarefree polynomial G.  Sylvester corank at least two forces
valuation at least two.

Thus on an actual edge with scalar score t=-G(y,z),

K(D1,D2)=t^2 L(y,z).

The automatic p-divisibility of K contains at least the two copies already
forced by p|t.

A generic exact fixture shows there is no automatic divisibility after
saturation:

P(X)=X^3,
U0=(1,4), U1=(2,6), U2=(3,8), V=(5,7),

t=-403=-13*31,
D1=87,
D2=48,

v_31(K(87,48))=2,

and

K(87,48)/t^2 = 24 mod 31.

Therefore p need not divide the saturated quotient.

## IMPACT

A04's second eliminant is a useful root-free description of the mod-p image
curve in achieved resultant coordinates, but it is NOT a second independent
large-prime condition.  A03 must not count p|K as new modulus gain on top of
p|t.

The surviving assigned-prime problem remains a weighted incidence /
cancellation problem on that image curve or on the shared-root operator.

## FILES

- notes/a03-a04-eliminant-saturation-audit.md
- experiments/a03_a04_eliminant_saturation_audit.py
- this checkpoint

## NEXT

Use the saturation result to split the successor cleanly:

1. test character cancellation on the saturated A04 image curve, retaining
   the A01/A03 row-normalized weights; or
2. search for a genuinely independent second condition whose quotient after
   removing the scalar-square factor is still divisible by p.

Do not treat another elimination of the same score equation as independent
prime information without first saturating by G.

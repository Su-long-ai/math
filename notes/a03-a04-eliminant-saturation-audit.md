# A03 — saturation audit of the A04 second eliminant

Status: PROVED.

This note audits the newest A04 root-free first-prime transfer against the
actual scalar equation.  The conclusion is precise:

The A04 second eliminant does give a bounded-degree polynomial relation in
two achieved resultant differences, but after pulling it back to the true
inner roots it always contains the original scalar score polynomial with
multiplicity at least two.  Therefore its automatic divisibility by the
assigned first prime does not, by itself, supply an independent modulus
condition beyond p | t.

This does not make the A04 eliminant useless: it is a root-free algebraic
description of the mod-p image of the score curve.  It does mean that A03
must not count p | K(D1,D2) as a second independent prime constraint unless
the scalar factor is first saturated out.

## 1. A04 notation

Fix three distinct outer pairs U_0,U_1,U_2 and write

A_i(Z)=(Z-x_i)(Z-w_i),
T_0=P(x_0)+P(w_0).

For an inner pair (Y,Z), put

G(Y,Z)=P(Y)+P(Z)-T_0,

D_i(Y,Z)=A_0(Y)A_0(Z)-A_i(Y)A_i(Z),  i=1,2.

A04 defines

H_i(S,D)
=
Res_T(
 A_0(S)A_0(T)-A_i(S)A_i(T)-D,
 P(S)+P(T)-T_0
),

and then

K(D_1,D_2)=Res_S(H_1(S,D_1),H_2(S,D_2)).

The actual pullback is

Q(Y,Z)=K(D_1(Y,Z),D_2(Y,Z)).

For a marked edge (U_0,(y,z)), the exact scalar score is

t=T_0-P(y)-P(z)=-G(y,z),

and the first prime satisfies p | t.

## 2. The scalar score polynomial is squarefree

Over characteristic zero,

G(Y,Z)=P(Y)+P(Z)-T_0

is squarefree.

Indeed a repeated irreducible factor would divide G and both partial
derivatives P'(Y), P'(Z).  No nonconstant irreducible polynomial can divide
both a nonzero polynomial in Y alone and a nonzero polynomial in Z alone.
Thus gcd(G,G_Y,G_Z)=1.

It is therefore enough to work at the generic point of each irreducible
factor of G.

## 3. On the score curve the two first eliminants share TWO roots

Work modulo one irreducible factor of G, in its function field.  Denote the
images of Y,Z by y,z.

For the actual values d_i=D_i(y,z), symmetry gives

A_0(y)A_0(z)-A_i(y)A_i(z)-d_i=0,

and the score equation gives

P(y)+P(z)-T_0=0.

Hence H_i(S,d_i) vanishes at S=y: in the first resultant, T=z is a common
root.

The same argument with y and z interchanged shows that H_i(S,d_i) also
vanishes at S=z.

The generic score curve is not contained in Y=Z, since
G(Y,Y)=2P(Y)-T_0 is not the zero polynomial.  Thus y and z are distinct in
the function field, and for i=1,2,

(S-y)(S-z) divides H_i(S,d_i).

Therefore the two univariate polynomials whose Sylvester determinant defines
K have a common gcd of degree at least two after reduction modulo every
height-one prime factor of G.

## 4. Sylvester corank gives a square factor

Localize the coefficient ring at one irreducible factor f of G.  This is a
DVR at the generic point.  Modulo f, the Sylvester matrix of

H_1(S,D_1(Y,Z)), H_2(S,D_2(Y,Z))

has nullity at least two because the two polynomials have a common factor of
degree at least two.

In Smith normal form, at least two invariant factors are divisible by the
uniformizer f.  Consequently the determinant has f-adic valuation at least
two.

Since G is squarefree and this holds for every irreducible factor f of G,

boxed:
G(Y,Z)^2 divides Q(Y,Z)=K(D_1(Y,Z),D_2(Y,Z))
over Q[Y,Z].

After clearing the fixed coefficient denominator, the same statement holds
integrally up to a fixed constant depending only on P and the chosen outer
pairs.

Thus on every actual marked inner pair,

K(D_1,D_2)=t^2 L(Y,Z)

for a polynomial/rational-integral quotient L of polynomial height.

In particular p^2 | K is already forced by p | t.  The raw divisibility
p | K contains no independent p-adic gain.

## 5. The saturated quotient is NOT automatically divisible by p

The square factor is not merely formal.  There are generic fixtures where
the entire p-adic valuation of the second eliminant is exactly the two
copies coming from t.

Take

P(X)=X^3,
U_0=(1,4),
U_1=(2,6),
U_2=(3,8),
V=(5,7).

Then

T_0=65,
t=65-5^3-7^3=-403=-13*31,

and the achieved row-resultant differences are

D_1=87,
D_2=48.

All six outer roots and both inner roots are distinct; the three outer sums
are 5,8,11, so this is outside A04's equal-sum degeneracy.  The p=31 cross
gaps from U_0 to V are -4,-6,-1,-3, all units mod 31.

For this fixture the exact second eliminant value is

K(87,48)
=
2065881796677792405226666572470021504730429782545620369676819210844687999749324800.

Its 31-adic valuation is exactly

v_31(K)=2,

whereas v_31(t)=1.  Moreover

K/t^2
=
12720242084353652846989185158889110238536225101722320620635674198133650227200

and

K/t^2 = 24 mod 31.

Therefore after dividing out the unavoidable scalar square, no factor of the
assigned prime remains in this generic example.

This proves that the implication

p | t  =>  p | K(D_1,D_2)

cannot be upgraded, in general, to

p | K(D_1,D_2)/t^2.

Any useful modulus-transfer theorem must use additional structure beyond the
bare second eliminant.

## 6. Impact on A03

A03's current blocker is assigned-prime nonzero centered correlation.  The
A04 second eliminant should therefore be interpreted as follows.

What it DOES provide:
- a bounded-degree root-free equation describing the mod-p image of a common
  neighbor score curve in the achieved (D_1,D_2) coordinates;
- a useful algebraic carrier on which one may try a genuine incidence or
  character-sum theorem.

What it does NOT provide:
- an independent prime divisor after the original scalar conductor is
  removed;
- a second large modulus that can simply be multiplied with the first-prime
  condition;
- an automatic divisibility of A03's centered W label.

Thus the next useful A03/A04 interface is not another resultant of the same
score equation.  It must either:

1. prove cancellation for the image curve in (D_1,D_2) while retaining the
   row-normalized physical weights; or
2. construct a second algebraically independent condition whose saturated
   quotient remains divisible by p; or
3. return to the shared-root signed operator and use the A04 image curve only
   as a geometric coordinate change.

This saturation audit prevents counting the original p | t information
twice.

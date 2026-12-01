# Integral directional cross-area on true curves closes both variable-linear weight-nine profiles
This is in the same balanced critical macro model as the two-/three-scale
notes, with the same coarse unique mixed irreducible hypersurface, the
fixed exceptional base curves handled once, and tiny parameter losses.
We count distinct actual x; use any assigned true k for each. Let
L~n^(2/3), X~L³, D~L^8, U0=L² n^-s0, with n^O(sigma) shell losses.

## Planar true curves whose full coefficient projection is birational
Suppose the coefficients of a bounded-degree irreducible mixed true
curve are confined to an integral affine plane b.k=j, b primitive,
K=|b|. On the generic non-base locus x is rational in k. For constant
x there is at most one root. Otherwise the full projected curve degree
e>=3 by deg(P(x))>=3. The uniform bound here, for ANY such plane and
any subset of an original coarse bin, is
                          O_eta(n^eta L^(1/5)).                      (1)
e>=5 follows from the usual integer plane curve estimate (or generic
coordinate projection if the ambient three coordinates not identified
with planar ones; choose a coordinate projection injective on the
affine plane where a component of b is nonzero). If e=3 or 4, the
degree of the linear score z=P(x) on the projected curve is a positive
multiple of 3 <=e. Thus deg x=1; x parametrizes the normalized curve.
The pole divisor of z is 3[infinity_x]. Each affine k coordinate has
its poles dominated by the hyperplane-at-infinity pullback of degree e.
For e=3 every k_i is polynomial of degree <=3; for e=4 at worst there
is one extra simple pole, common to the pole divisors as an allowable
point for all three. If it is finite, it is rational (the divisor
difference of degree one is Galois invariant on the rational curve).
At least one k_i is nonpolynomial; otherwise there is no genuine
additional finite pole. Express it as u(x)/v(x), coprime integer
polynomials, with v affine nonconstant. Integrality implies v(x)
divides the nonzero integer resultant, giving only n^eps distinct x.
Heights are polynomial: if sufficiently many rational true points
exist, reconstruct any rational parametrizing coordinate of bounded
degree by rational interpolation from those (x,k_i); the fixed-size
integer minors are polynomial-height. Points at poles are removed.
Otherwise there are already O(1) roots. If the extra pole is infinity
all k_i are polynomials of degree <=4 with at least one quartic; as
usual the parametrization degree cannot drop below the curve degree.

For polynomials with simultaneous integral outputs split x=r+h t into
n^eps complete APs (as in the third-scale note). On such a progression
the coefficient vector polynomial k(r+h t) is integer-valued, hence
its vector coefficient denominators divide 6 (cubic) or 24 (quartic).
If it gives m>10 distinct actual t in the bin, take the extreme true
root span W<=U0 and select four (or five in the quartic case) points
with successive integer t gaps >=c m by order-index quantiles. Thus
hm<<W, and each vector divided difference of order r at chosen points
has norm O(L/m^r) for r>=1; subtract an arbitrary bounded k baseline.
All positive-order differences lie in b^perp. Let d_t be the projection
of d onto this plane. Since P' has magnitude comparable to X² on the
high bin, the extreme pair implies |d_t| >> X² W/L.

For a cubic put V3=k[t1,t2,t3,t4] and V2=k[t1,t2,t3]. The first is
the third coefficient vector; the second is the second coefficient
vector plus (t1+t2+t3) V3. If their cross product is nonzero, its
norm is >=K/36: after multiplying by 36 this is an integer multiple
of the primitive b. The two-dimensional identity for u,v,w in the
same Euclidean plane says |w||u cross v|=|(w.u)v-(w.v)u|. Here
 d.V3=p3 h³,   d.V2=h²[p2+p3(x1+x2+x3)],
so it implies
 |d_t|K << h³ L/m² + Xh² L/m³ << Xh² L/m³,
using hm<=O(W)<=O(X). The earlier bounds now give
                  m^5 << W L²/(XK) << L n^-s0/K.                   (2)
If the cross vanishes the top cubic and quadratic coefficient vectors
are proportional. As P=d.k+B0 has nonzero cubic leading coefficient,
the quadratic/cubic ratio is the one in P(r+h t), so k_i=lambda_i
P(x)+mu_i x+nu_i on the whole curve, with some lambda_i nonzero.
The integer-valued AP has |lambda_i p3 h³|>=1/6. Its second divided
difference at any three distinct actual t has magnitude >>X/h>>L
for h<=U0, impossible for coordinates in an interval of width L.
Thus this case costs just O(1) per complete AP.

For a quartic take the top vector V4 and third-order difference V3
at four of the five selected points. The vectors have denominators
at most 24, and d.V4=0, d.V3=p3 h³!=0, so their cross is nonzero
and has norm >=K/(24²). The same planar identity now yields
 |d_t|K << h³ L/m^4,   whence    m^7 << W² L²/(X² K)
                                  << n^(-2s0+O(sigma))/K.
For sufficiently small sigma compared with s0 a rich quartic is thus
impossible. This proves (1), with a stronger conditional bound (2)
for true planar cubics. No assumption that the coefficient plane has
large gcd or lies away from the score direction entered this estimate.

## Weight-nine variable quadratic denominator profile (3,2,-1)
Here H=A(k)x+C(k), deg A=2, deg C=3. Remove the fixed all-coefficient
base locus before refining s=1/10. Good fine bins cost L^(1/3+eps).
On any bad fine bin, use the tangential jet formula from the mixed
tangential note with (m0,m1)=(3,2): its N_t-1 for t=0,1,2 are 6,4,2.
For the quadratic tensor Atop this gives bounds on all, single-, and
double-tangential arguments L n^-3s, L^-1 n^-5s, L^-3 n^-7s. All
2x2 minors vanish by the integer wedge argument. Thus Atop=c(b.k)²,
b primitive, c nonzero integer, K<=sqrt(L)n^(-3s/2), and
 delta=dist(b,Rd)<<L^-1 n^-5s/(|c|K).
The number of occupied integral planes is O(1+K n^-s+L delta)
 <<1+sqrt(L)n^(-5s/2).
Each intersection with the fixed mixed irreducible H is proper on the
graph (a coefficient plane is not that native component); apart from
the already removed base the curves are genuinely birational. Use (1)
on each to bound the total on a bad fine bin by
 n^eps L^(1/5)[1+sqrt(L)n^(-5s/2)] << n^(13/60+eps)
strictly below n^(1/3-s)=n^(7/30) for s=1/10. This component is paid
without needing a small-volume Remez exceptional fraction.

## Weight-nine variable affine denominator profile (3,1,-1)
For H=A(k)x+C(k), deg A=1, deg C=3, the original mixed component again
has only L^(1/3+eps) points on each generic subsidiary curve. If all
s2=1/10 bins succeed in the second determinant, this suffices. Otherwise
use a bad s2-bin: write linear part of A as g b, g>=1 integer, b
primitive. Original and once-tangential jet indices are 5 and 3; thus
 K<<L n^-4s2/g,   delta<<L^-1 n^-6s2/g.                            (3)
These conditions apply on the whole coarse box. On a subsidiary curve
with full coefficient degree e=3, k_i are polynomials of degree <=3
in x, and the same argument as in the constant-quadratic third-scale
note shows j=b.k is affine on every rich integral AP: its second
divided differences have denominator <=6, but are bounded by
 O(K X U0²/D+L delta)<<1 on actual triples. If constant, take (1).
If nonconstant, x is affine in the integral j. The inverse-root tube
has width W2<<L³ delta/K<<L² n^-6s2/(gK), which is o(X); its inverse
second derivative has constant sign/magnitude asymptotic to L/K²,
up to tiny losses. Therefore a nonconstant affine line can contain at
most O(1+sqrt(W2 K²/L)) actual integral j by the convex sublevel bound.
By (3) this is O(1+sqrt(LK)n^-3s2/sqrt(g))=O(1+L n^-5s2), i.e.
at most n^(1/6+eps). For every e>=4 the same n^(1/6+eps) is the direct
affine integer curve estimate. We can thus rebin to s3=3/20<1/6;
all successful local determinant bins at this scale are payable.

On bad s3-bins reapply (3) at s3 in place of s2. The number of integer
planes j=b.k on each such bin is O(1+K n^-s3+L delta)=O(1) up to tiny
losses since 5s3>2/3. On them (1) yields at most n^(2/15+eps) roots,
strictly below n^(1/3-s3). This pays the last affine-denominator case.

Together with the polynomial-root-graph and two-/three-scale quadratic
notes this removes **every weight-nine profile** of the native surface
model. It does not control all higher weights, the passage to carriers,
or the unrestricted scalar energy theorem.

# Quadratic mixed native surfaces: rank-one matrices and smaller bins
Use the notation and fixed-degree parameter conventions of the saturated
local determinant and high-real-root projection notes. This is a
conditional structural cut, not an unrestricted eighth-moment estimate.
At weight nine consider intrinsic canonical generators
  H=A(k)x²+B(k)x+C(k),  deg C=3, deg B=2, deg A=r in {0,1,2}.
Let L~n^(2/3), X~L³ n^O(sigma), D~L^8, U~L² n^(-s),
T0=X³/D~L n^O(sigma), theta=U/X~L^-1 n^(-s+O(sigma)).
Assume ||Hloc||<=E=n^(-9s+tau). Constants depend only on P and
degree; below, powers n^O(sigma+tau) are suppressed.

## Integer rank-one forced by tangential jets
Write u=d/|d| and T=u^perp. Any fixed t<=2 derivative with unit
k-directions in T commutes exactly with graph parametrization at fixed
x and costs at most O(E/L^t) on the whole enlarged local chart; this
is bounded-degree polynomial differentiation on a bounded normalized
box. In particular, directional derivatives do not differentiate x.
For each such derivative apply the radial jet estimate of the
saturated-local-norm note to the remaining profile at the original
anchor, along k=k*+e(P(x)-P(x*))/(d.e). One can take e in any fixed
open cone d.e~D, with unit bounded lengths. Polynomial norm interpolation
in e there controls all tensor components uniformly (rotation compact).
Even if some differentiated coefficients vanish, the full profile
Vandermonde can be used since zero coefficients are harmless. Its
index is N_t-1, where N_t=sum_i max(m_i-t+1,0), for m=(3,2,r).
Consequently if S is the symmetric tensor of the degree-m_i part of
H_i (factorials harmless), then for unit tangential v1,...,vt and
arbitrary unit residual arguments one has

 |S(v1,...,vt,...)| << (E/L^t) / (X^i T0^(m_i-t) theta^(N_t-1)).    (1)

For the quadratic tensor Btop when r=0, the t=0,1,2 bounds are
 L² n^(-2s), L^-1 n^(-5s), L^-3 n^(-7s).
For Btop when r=1, they are
 L³ n^(-s), n^(-4s), L^-3 n^(-7s).
For Atop when r=2, they are
 L, L^-2 n^(-3s), L^-5 n^(-6s).
All these allow the n^O(sigma+tau) prefactor noted above. In an
orthonormal normal-plus-two-tangent frame, the exterior-square matrix
is bounded by O(first*third+second²): in a 2x2 minor a normal row
and column can appear only once. Each displayed bound makes this o(1)
when sigma,tau are sufficiently smaller than s. An orthogonal rotation
has only fixed dimension, so the same is o(1) in the integer coordinate
basis. Multiply by 2 if necessary to clear symmetric coefficient
halves. Every 2x2 integer minor is then zero. Thus the indicated
nonzero integral quadratic form equals c(b.k)², b integral primitive,
c a nonzero rational of bounded denominator (indeed integral by
primitivity of (b.k)²). In the r=1 case the same t=0,1 jet argument
for the linear tensor a of A gives |a|<<L n^-s and dist(a,Rd)
<<L^-2 n^-4s. These rank restrictions are not themselves a bound
for the number of true roots on every such mixed surface.

## Generic full-coefficient curves cost only L^(1/3+epsilon)
Use all three k coordinates, not one of the eliminated coefficient
charts. For any fixed mixed linear or quadratic H, remove the base
locus D on its coefficient image where all its coefficients in x
vanish. On an irreducible native hypersurface this is proper (unless
the native generator were coefficient-only); finite preimage puts
it inside fixed bounded-degree curves. Bound these once per original
coarse bin by the true-curve exit. On the remaining large positive
true roots the quadratic pseudo-remainder gives x=-V/U with U != 0
if A(k)!=0. If A=0 and B!=0 there is directly x=-C/B; this lies in
a proper fixed exceptional locus, or is the generic chart in the
linear case. On every bounded-degree irreducible subsidiary true
curve outside the fixed exception, having infinitely many algebraic
points in the rational chart, x is therefore a rational function
of the full coefficient projection. In the case of finitely many
actual points on the discarded closed complement, Bezout suffices.
If x is constant that curve supplies at most one distinct root.
Otherwise on the normalization of the projected irreducible curve
D' the function z=B0+d.k=P(x) has degree >=3 as a map to P1,
by multiplicativity of field extension degrees in characteristic 0.
Being an affine linear function of the coefficient coordinates,
its degree is no larger than deg D' by a generic hyperplane section.
Hence deg D'>=3, and uniform bounded-degree affine integer curve
counting (generic bounded small integral projection to a birational
plane curve of the same degree, then Bombieri--Pila) gives
O_eta(L^(1/3+eta)) distinct points. The generic projection can be
chosen from a finite set depending only on the degree by standard
bounded-degree generic-projection avoidance: the projective center
at infinity misses the curve and its generic secants; all but a
proper bounded-degree algebraic set of such centers works.

Thus INSIDE a fixed first-bin bad mixed component one may reapply
the same native local determinant with U=L² n^-s2 for any fixed
s2<1/9: any secondary cuts on the non-base component now cost
O(n^(2/9+eta)) per finer bin. The number of such bins on the whole
high shell is O(n^(2/3+s2)), so the exponent remains strictly <1.
The original first-bin curves and fixed exceptional base curves
are paid ONLY once using the original tiny s0 and its guarantees;
we claim no improved exponent for those base curves. This calculation
alone does not handle the bins where the refined norm test also fails.

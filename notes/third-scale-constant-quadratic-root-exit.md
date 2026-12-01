# The remaining quadratic-in-x weight-nine profile, via three scales

In the setting of the preceding two-scale note consider the primitive
irreducible canonical H=a x²+B(k)x+C(k), a a nonzero INTEGER,
deg B=2, deg C=3, i.e. profile (3,2,0). The single coarse surface
throughout this argument is fixed. Initially remove the fixed base
curves as in the mixed-tangential-jet note. Write s0 for the original
tiny coarse scale and use s2=1/10, s3=31/200, binwidth L² n^-s.
As before every power estimate allows n^O(sigma+tau+eps), taken much
smaller than every strict numerical margin below. No claim is made
for (3,1,-1), (3,2,-1) or higher weights in this note.

If no s2-bin on this coarse surface fails the local determinant,
all points are put on curves at cost L^(1/3+eps) per s2-bin and
we are done. Otherwise select one bad s2-bin. The quadratic tensor
of B equals c(b.k)², c nonzero integer, b primitive, K=|b|. Its
length and angular error delta=dist(b,Rd) obey at *any* bad s-bin
for this same surface
 K << L n^-s/sqrt(|c|),  delta << L^-1 n^-5s/(|c|K).                (1)
There is also comparability, not just an upper bound,
                         |c|K² ~ |a|L.                               (2)
The comparison includes the same tiny X/L³=n^O(sigma) losses.
Indeed the restriction to a radial coefficient line through a true
anchor, with e a unit vector in a fixed cone about d, has eight
normalized columns x^i S^j with i=0, j=0,...,3; i=1, j=0,...,2;
i=2, j=0. Here S=(P(x)-P(x*))/X³, z=(x-x*)/x*, scaled x/x*=1+z.
On either removing column (2,0) or removing column (1,2), the
first seven jets of the other seven columns have uniformly bounded
inverse. In the limit X->infinity, S is a nonzero constant times
(1+z)^3-1, and the two truncated lists in their groups are triangular
changes of distinct powers (1+z)^(i+3j), whose jets are Vandermonde.
The first seven jets of the sum cost O(E theta^-6); this is o(|a|X²),
since E theta^-6/X² << n^(-3s+O(sigma+tau)), |a|>=1. Removing the
last column bounds all the other scaled coefficients by O(|a|X²).
Removing the (1,2) column shows its scaled coefficient has size at
least c0 |a|X². Its size is X T0² |c|(b.e)^2 times constants
depending boundedly on (d.e)/D; taking e parallel to d, where
|b.e|~K by (1), proves (2). Inverting the approximate integer
normal b on the entire original dyadic high shell gives the uniform
per-j root width, where j=b.k,
 W_s << L³ delta/K << L² n^-5s/(|c|K²) << L n^-5s/|a|.             (3)
The slope center, i.e. the affine constant in j-alpha P(x), is fixed
throughout the original coarse box by any anchor; |j-alpha P(x)-c0|
<<L delta since all k coordinates range in the same O(L)-box.

## After one bad s2-bin generic true curves cost only n^(1/6+eps)
Take any bounded-degree subcurve outside the fixed base, obtained
in ANY smaller bin on the same coarse surface. Its full coefficient
projection degree e is at least 3 and the curve is birational to it,
unless x is constant or there are O(1) exceptional points. For e>=4,
standard affine integer curve counting already costs L^(1/4+eps).
For e=3 and x nonconstant, z=P(x)=B0+d.k has degree exactly three
as a function on the normalized projected curve; hence x itself has
degree one, rationally parametrizing that curve. All k_i are rational
polynomials in x of degree <=3: the pole divisor of z=linear(k)
is bounded by the pullback hyperplane at infinity, of degree three;
since z=P(x) has its unique triple pole at x=infinity the divisors
are identical. Each k_i has its poles bounded by the same divisor.
The polynomial coefficients have polynomial height in n for bounded
input degrees and polynomial-height curve equations: equivalently,
if there are four distinct true points, interpolate k_i from the four
integral pairs to obtain the same height bound immediately. Curves
with fewer than four distinct roots do not need this parametrization.

For clarity, simultaneous integrality of these rational polynomials
splits x into n^eps complete integer residue progressions x=r+h t,
as in the earlier polynomial-root-graph note: take a common polynomial-
height denominator; at each p divide coefficient content and cover
f=0 mod p^e by at most deg(f) complete p-adic balls via the closest
root argument over an algebraic closure. For several conditions refine
by intersections; at most a bounded constant per prime (bounded degrees
and three coordinates), hence n^eps by the divisor estimate. On each
complete residue progression all k_i(r+h t) are integer-valued for
all integer t, and so j(t)=b.k(r+h t) has monomial coefficients in
(1/6)Z by the degree-three integer-valued binomial basis.

If at least four distinct true t are present in the considered bin,
h<=U0. For ANY three such distinct t1,t2,t3, take the second divided
difference of j(t). Its value is in (1/6)Z (for a cubic its exact
value is the quadratic coefficient plus the cubic coefficient times
t1+t2+t3). On true points j(t)=alpha P(r+ht)+constant+O(L delta),
|alpha|~K/D. Since the denominators of the divided difference are
products of nonzero integer gaps, they affect the error by only an
absolute factor. The cubic second difference of P equals
 h²[p2+p3(x1+x2+x3)], so
  |j[t1,t2,t3]| << K X U0² /D + L delta
                   << (K/L)n^-2s0 + L delta = o(1),
by (1) with s=s2 (incorporating n^O(sigma+tau)). It is therefore
ZERO. With four distinct t, two different triple sums force both
the quadratic and cubic coefficients of j to vanish. In particular
j is an affine integer-valued function on this progression.

If it is constant, (3) bounds the number of distinct roots by
1+W_s2 << n^(1/6+eps). If it is nonconstant, x is an affine real
function of j and those j are separate integers. Its distance to
the smooth inverse of alpha P(x)+c0 is O(W_s2) throughout the
part of the coarse bin containing actual hits. Here W_s2<<X permits
O(W_s2) expansion at endpoints. The second derivative of that
inverse has constant sign and size ~L/K² up to fixed n^O(sigma).
The sublevel set of the distance of a function with second derivative
>=lambda>0 to an affine line is covered by at most two intervals of
length O(sqrt(W_s2/lambda)) (apply the positive midpoint second
difference on each component). It follows that the number of labels
is O(1+sqrt(W_s2 K²/L)) << 1+sqrt(L) n^(-5s2/2)/sqrt(|c|),
which is n^(1/12+eps). This establishes the uniform n^(1/6+eps)
curve bound, including the n^eps residue-cover loss. This proof needs
(1)-(2) already extracted from the selected coarser bad bin; it is
not claiming this strong curve exit on every first-stage mixed surface.

## Third scale
Third-scale good bins now cost n^(1/6+eps) each, acceptable since
 2/3+31/200+1/6<1.
On a bad third-scale bin take s=s3 in (1)-(3). In particular W_s=o(1)
since 5s>2/3, and J<<1+K n^-s possible integer labels. When K<=sqrt(L)
this is already O(1+sqrt(L)n^-s), including the bound for each fibre.
When K>sqrt(L), apply the averaged quadratic Weyl lemma in the
two-scale note to the inverse on these J~K n^-s labels, where
Q0~K²/L, and the cubic approximation error is O(n^-3s). The terms in
that bound are, omitting negligible errors,
 W_s J << L² n^-6s/(|c|K) <= L^(3/2)n^-6s << sqrt(L)n^-s,
 n^-3s J << L n^-5s << sqrt(L)n^-s,
 sqrt(J) << sqrt(L)n^-s (by (1)),   J/sqrt(Q0)<<sqrt(L)n^-s.
Thus the third-scale bound is critical. The whole original coarse
surface has only the Remez fraction n^(-s3+2/27+O(s0+sigma+tau))
of bad third-scale bins (the coarse jet deficit remains exactly one).
Their total is therefore strictly sublinear after the summation.
This proves the conditional (3,2,0) exit. In particular, together
with the preceding note, all three weight-nine quadratic-in-x
profiles are removed. The proof does NOT rely on linearity in the
transverse variable or on a generic nonsquare discriminant.

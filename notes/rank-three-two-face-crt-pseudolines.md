# Two true face residues and inverse-cubic pseudoline incidences

An unconditional joint cut for *a class* of balanced rank-three carriers.
This does not demand a four-cycle in a graph of N^{3/2} edges, and does
not follow from simply multiplying the one-face root-count bounds.

## 1. Actual model, prime moduli and thick-curve statement

Suppose x is a positive integer on a monotone dyadic high tail [X,2X]
for a fixed cubic P. Its actual score has a presentation

  P(x)=B+d1 i+d2 j+d3 k,   0<=i<I, 0<=j<J, 0<=k<H,

where d1 d2!=0. Put Delta=|d3|H, assume Delta<=c_P X³, and let
distinct primes q1,q2 satisfy

  q1 | gcd(d2,d3),    q2 | gcd(d1,d3).   Write Q=q1 q2.

Exclude the fixed bad primes at which P is a constant polynomial.
For integers 1<=S<=I, 1<=T<=J satisfying

  S T >= C_P (1+Delta X³/|d1 d2|),                              (1)

the number of such distinct roots is at most

  O_P( (1+X/Q) [ (I J)^{2/3}(S T)^{1/3} + I T + J S ] ).       (2)

It is enough that S T>=1 and S T > C_P Delta X³/|d1 d2| instead.
The dyadic restriction, spacing and modulus conditions are explicit,
not consequences claimed for arbitrary coefficients.

For fixed i there are at most 3 possible root residues x mod q1,
since P(x)=B+d1 i mod q1; the same holds for given j mod q2. Order
the possible residues separately at each i and j; split all
representations into the <=9 choices of their two indices. Select
one valid triple per retained actual x. In one index choice let U_i be
the integer in [0,Q) with the chosen row residue mod q1 and 0 mod q2;
let V_j have 0 mod q1 and the chosen column residue mod q2. Then

  x=U_i+V_j+e Q

for O(1+X/Q) choices of e, even when the residues are adversarially
correlated. Fix e. At most one true x is now associated to a pair i,j.

For t on an interval containing both P([X,2X]) and the corresponding
t=B+d1i+d2j that occur on actual edges, define phi=P^{-1} on the
selected real branch. By taking X large and c_P small, this interval
lies in P([X/2,3X]) (with orientation corrected in the decreasing
case). There |phi'|~_P X^{-2} and phi''=-P''/(P')³ has constant
sign, |phi''|~_P X^{-5}. Extend to the entire real line by a quadratic
at each endpoint with the endpoint's value, first and second derivatives.
Only the uniform sign and lower bound on |phi''| are used outside the
actual inverse interval. Bounded/singleton X can be treated separately.
An actual edge gives

  |V_j - G_i(j)| <= C_P Delta/X²,
  G_i(t)=phi(B+d1 i+d2 t)-U_i-eQ.                               (3)

Partition row/column indices into residue classes modulo S,T, respectively.
Within a Cartesian subgrid, take two distinct rows i,i' and two
consecutive selected columns j,j+T. The difference

   (G_i-G_i')(j+T) - (G_i-G_i')(j)

has one fixed sign for each ordered i,i'. Its absolute value is at
least c_P |d1 d2| |i-i'| T X^{-5}, by the integral of phi'' over
the rectangle in the two index coordinates. By (1) this is larger than
4 times the bound on error in (3). On every edge replace G_i(j) at
the column by the actual V_j; leave all other sampled values unchanged.
Interpolate linearly between successive columns. Each difference of
two adjusted graphs remains strictly monotone, so two row curves
intersect at most once, even at the marked points. A subgrid with at
most one row or column satisfies the same incidence bound trivially.
Each actual edge is an exact incidence of one adjusted graph with
a point (j,V_j). Thus the pseudoline incidence bound gives
O((I' J')^{2/3}+I'+J') in a subgrid with I' rows, J' columns.
For the standard incidence theorem with two simple curves intersecting
at most once and at most one curve through any two points, see
L. Szekely, *Crossing Numbers and Hard Erdos Problems in Discrete
Geometry*, Theorem 7 / its incidence corollary:
https://www.cs.tau.ac.il/~michas/szekely.pdf .
The second condition follows from the first for distinct points.
Summation over subgrids and e proves (2).
(The wrap factor in (2) is deliberately the elementary separate-e
bound; no simultaneous-incidence wrap improvement is assumed.)

## 2. Extension to legitimate critical composite residues

For general coprime q1,q2 with the same divisibility relations and
polynomial height, (2) need not hold on all roots with the bare Q.
For a *near-linear subset* of a balanced-volume near-maximal carrier,
the two modulus states regularize correctly. Suppose n~sqrt M,
W=I J H<=n^{2+o(1)}, each side >=n^lambda for a fixed lambda>0,
and the gcd of the three coefficients is n^{o(1)}. If at least
n^{1-o(1)} true roots are present, restrict to a high dyadic tail
X=n^{2-o(1)} as in balanced-rank-three-oblique-fibre.md.
For each of q1,q2 split into the actual valuation/horizontal states
from translated-comb-local-restriction.md. The simultaneous number is
M^{o(1)}, so some state-pair retains n^{1-o(1)} roots. At each modulus
q, the entire state fixes one true score residue mod g' (up to a fixed
factor for a rationally affine pure cube), with g'=(q,h^3) in the
double case or (q,h²) in the simple case. The whole-box coset bound
(1) of balanced-rank-three-oblique-fibre.md forces g'=n^{o(1)}.
The state gives at most M^{o(1)} possible true root classes for each
fixed score residue modulo q, all at a fixed pitch q'=h q/g' dividing
q (up to the fixed affine-coordinate adjustment). Hence q'>=q n^{-o(1)}.
For instance in the affine case reduce y=3a x+b=k mod pitch to x mod
pitch/gcd(pitch,3a); the resulting modulus still divides q.
The two effective root pitches are coprime; their product is Q n^{-o(1)}.
The numbered-residue selection costs M^{o(1)}, not one independent
residue factor at every row. Apply (2) with these actual root pitches.
Any fixed-power improvement over n in that bound contradicts near-linear
occupancy. No relaxation to virtual CRT roots or independent random
coordinates was made.

## 3. Proper balanced witness outside the individual coordinate-face test

Let I=J=H=floor(n^{2/3}), M~n². Choose distinct primes q1,q2 of order
n^{11/10}, distinct primes u,v of order n^{127/30}, and a prime w
of order n². Choose e.g. disjoint fixed-multiple dyadic intervals as
required by Bertrand's theorem. Put

   d1=q2 u,   d2=q1 v,   d3=q1 q2 w.

Then d1,d2~n^{16/3}, d3~n^{21/5}, Delta~n^{73/15},
Q~n^{11/5}>M. The box is truly proper: reducing a zero difference
modulo q1 forces i to agree (q1>L, d1 a unit); modulo q2 forces j
to agree, hence k agrees as well. This remains true after uniform
dilation by n^a with any fixed a<11/10-2/3, showing it is not contained
in a rank-at-most-two GAP of volume n^{2+o(1)} (compare growth of the
m-fold sumsets for m between 1 and n^a). Its three coordinate-face
widths are each of order n^6, and their pitch gcds are respectively
q1, q2, 1. They separately pass f>=5+gamma-2/3 and gamma<=5/3;
each individual root-residue test still allows many more than n roots.
Global gcd is 1; physical diameter of the box is of order M³.
This benchmark compares explicitly with the individual coordinate
face tests, not with every conceivable exclusion.

In (1), the needed product has order n^{1/5+o(1)} for the two
long physical strides. Take S,T of order n^{1/10} (large fixed
constant enough). Then (2) on every near-maximal high tail gives

   O_P(n^{43/45+o(1)} + n^{23/30+o(1)}),

since 8/9+1/15=43/45<1. A near-linear population would first
force the high tail, so this supplies a real fixed-power exclusion
with *two* interacting constraints even where each of the specified
individual coordinate faces passes. In the general macro-stride
case put f=log_n Delta and beta=max(0,2-log_n Q); a sufficient
strict-margin criterion from (2) is
3 beta+max(0,f-14/3)<1/3. This is not a proof for balanced
third strides of full macroscopic size or generic pairwise-coprime
triples with no effective pair of face moduli.

For this *prime* witness the full occupied root count actually satisfies
O_{P,eta}(n^{43/45+eta}), not only the high-tail part. Indeed take
X0=n^{9/5}. The roots below X0 have four-fold scores in a fixed-rank
box of volume O(n²), so Cauchy and the localized scalar Hughes--Wooley
bound give m0^8/O(n²)<=E8(A_low)<<M^eta X0 m0^4, or
m0<<M^eta n^{19/20}. On all remaining dyadic intervals Delta<<X³
because 73/15<27/5, Q>X and the spacing product in (1) is worst
when X~M. Sum (2) over the logarithmically many high dyadics.
Here 19/20<43/45. None of this uses a presumed global n^5 estimate.

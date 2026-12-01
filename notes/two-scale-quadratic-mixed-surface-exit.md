# Two-scale exit for the native profiles (3,2,1) and (3,2,2)
All notation is that of `mixed-tangential-jet-and-birational-rebin.md`.
This pays two specified native surface branches of the balanced high
critical carrier, not all bounded-degree surfaces or the scalar theorem.
Take s=1/10 for the second binning; the first bin parameter s0, sigma,
tau and all fixed epsilon losses are sufficiently small relative to
s-2/27 and 1/9-s. Suppress n^O(sigma+tau+eps) below. Bin widths are
U0=L² n^-s0 and U=L² n^-s, respectively; X~L³ up to n^O(sigma).

## Fraction of bad bins, by polynomial small values
For any of the six weight-nine remaining native profiles the radial
jet index exceeds max(3i+m_i) by precisely one. Thus the supremum on
the whole normalized coarse graph is at least L^-1 n^-O(s0+sigma), by
the coarse radial jet theorem and a nonzero integer leading coefficient.
Choose fixed transverse coordinates (v,w) and a fixed bounded interval
of the coarse root coordinate where this lower bound holds; alternatively
take the chart as a fixed enlarged cube containing all actual points.
For each bad fine bin the local graph polynomial is uniformly O(n^-9s+tau)
on that entire fine interval at these same transverse coordinates:
normalizing each transverse coordinate at a different box center just
translates v,w by bounded constants. Select bins inside the coarse bin,
ignoring harmless endpoint fragments (or extend to a full endpoint bin).
On their union the fixed univariate polynomial in the coarse root variable
has degree <=9 (substitution of the cubic graph into a weight-9 native
polynomial raises horizontal degree no further). Its sup on the coarse
interval is >=c L^-1 n^-O(s0+sigma), after constant-factor expansion
of the interval if required. If E has length fraction rho in that
interval one may select ten points from E separated by c rho (greedy
exclusion); Lagrange interpolation gives sup<=C rho^(-9) sup_E.
Hence the fraction of bad fine bins inside a coarse bin is

 rho << n^(-s+2/27+O(s0+sigma+tau)).                                 (1)

The endpoint 1-bin rounding error as a fraction is O(n^(-s+s0)),
smaller than (1). This is a statement about the continuous graph on
which the local norm is measured; a small number of isolated true
zeros alone gives no Remez conclusion.

Remove the fixed base curves of the coarse mixed surface once and
for all, using the old coarse true-curve exit. All good fine bins
(second intrinsic determinant succeeds) now cost only L^(1/3+eta)
per fine bin by full-coefficient birationality. The number of fine
bins in the whole high dyadic shell is O(n^(2/3+s)); since s<1/9
these are paid. It remains enough to show the *critical*, not strict,
per-fine-bin bound sqrt(L) n^-s up to the tiny suppressed errors in
bad fine bins, since their fraction has the fixed saving (1).

## Full integer count on a thin rational normal
If b is a primitive nonzero integral vector of norm K and angle
error delta=dist(b,Rd), put alpha=(b.d)/|d|² (sign immaterial).
For a true anchor x*,k*, all actual j=b.k satisfy
 |(j-j*)-alpha(P(x)-P(x*))| << L delta;
there are O(1+K n^-s+L delta) possible j in this fine bin. If b is
very close to the d-line as below then |alpha|~K/D. Inverting on the
high cubic branch, each j allows an x interval of width
 W << (D/X²) L delta/K << L³ delta/K.
For inverse estimates with j at the extreme ends, if W<<1 and
K>=sqrt(L) the inverse of the central real score stays in the same
high shell after O(1) padding; otherwise one can use just the
uniform derivative bound on the actual bin for the fibre interval.

For (3,2,2) the rank-one tensor Atop=c(b.k)² gives
 K<<sqrt(L), delta<<L^-2 n^-3s/(|c|K), |c|>=1.
If K<=n^s, there are O(1) planes up to tiny suppressed powers, each
meeting H properly on bounded-degree curves: the mixed irreducible
H is not a coefficient plane. Their non-base portions cost L^(1/3)
per plane. If K>=n^s, K n^-s>=1, and counting all j and their integer
intervals costs
 K n^-s (1+L n^-3s/K²) << sqrt(L) n^-s + L n^-5s.
Since n^(2/3-5s)<n^(1/3-s) when s=1/10, this proves the critical
bound. The original (3,2,2) native branch is thereby paid.

For (3,2,1), write the nonzero linear coefficient-vector of A as g b,
g>=1, so K<<L n^-s/g and delta<<L^-2 n^-4s/g by the jet bounds.
Again K<=n^s costs just the curve bound on O(1) planes. For
n^s<=K<=sqrt(L) counting each inverse fibre gives
 K n^-s (1+L n^-4s/(gK)) << sqrt(L) n^-s + L n^-5s.
When K>sqrt(L) the width W<<L n^-4s/K=o(1). On the whole consecutive
interval of J~K n^-s possible integer labels, one can replace the
inverse root x=g0(j) by a real quadratic polynomial Q(j), with error
O(n^-3s), since |g0'''| << D³/(K³ X^8) << 1/K³. Its quadratic
coefficient lambda satisfies |lambda|~D²/(K² X^5)~L/K², up to tiny
n^O(sigma) factors, by the inverse derivative identities for a cubic
on a high dyadic branch. Put Q0=1/(2|lambda|), so Q0~K²/L;
Q0 may exceed J by n^O(sigma+tau), absorbed below. For each j
there is at most one integral root when n is large (otherwise use
O(1)). The remaining issue is the number with ||Q(j)||<<W+n^-3s.

### Averaged quadratic Weyl lemma (including arbitrary linear term)
For J positive integer, 1/C<=Q0<=CJ, 2|lambda|=1/Q0, and real
beta,gamma, throughout any interval of J consecutive integers,
 # {j : ||lambda j²+beta j+gamma||<=w}
 <<_eps C^O(1) J^eps (wJ + sqrt(J) + J/sqrt(Q0) + 1).               (2)
Here one can take C=n^O(sigma+tau) in the application. If Q0<1
use the trivial bound J (when Q0=O(1)); if J is bounded there is
nothing to prove. For h in a dyadic block [H,2H) and the usual
quadratic exponential sum S_h, differencing and the geometric series
inequality imply
 sum_h |S_h|² << HJ + (HJ)^eps sum_{1<=k<=2HJ} min(J,||2lambda k||^-1).
The divisor bound counts representations k=hr (1<=r<J); there is
no assumption on beta,gamma. By Dirichlet choose p/q approximating
2lambda with q<=C' HJ and |q(2lambda)-p|<=1/(C'HJ), where
C'>=4C is a fixed sufficiently large multiple of C. Since Q0<=CJ,
p cannot be zero; for small Q0 one may just use J. Thus q>>Q0.
For k in any block of length <=q/2 the fractional parts are
c/q-separated (coprime p,q and error at most 1/q²); their min-sum
is O(J+q log(2q)). Partition into such blocks (q=1 trivial),
using q≲C' HJ, to get total O(C' HJ (1+J/Q0) log(2C'HJ)).
Erdos--Turan with frequencies through J, then Cauchy on each dyadic
block, proves (2). All constants lost with slow C are polynomial;
if desired the elementary trigonometric majorant proof gives the
same inequality. This is NOT an assertion that quadratic sums have
square-root cancellation at each individual frequency.

Apply (2) with w~W+n^-3s and J~K n^-s. The four contributions are
 bounded respectively by L n^-5s + L n^-5s (as K<=L n^-s),
 sqrt(L) n^-s, sqrt(L) n^-s, and 1, up to the suppressed errors.
This gives the critical fine-bin bound. The small-but-fixed factor
(1) now pays the entire (3,2,1) branch, including resonances such
as rational quadratics with square denominators. No unjustified
root independence or equidistribution is assumed.

# Long true product tapes: critical block width and local completion

2026-12-16 UTC. This continues the
[genuine growing product supply](polylog-friable-energy-growing-balanced-collisions.md).
It gives arithmetic rigidity for actual words and identifies
why local rigidity cannot simply be multiplied. It gives
no original additive-energy upper.

## 1. The critical aggregation width of shared prime mass

Suppose \(M=L^c\) with \(L=\log T\), \(1/2<c<1\), and fix
an arbitrary exact two-shore product collision of squarefree
words with fixed disjoint role palettes. Uniformly independently
permute each shore and divide them into paired blocks of
width \(m=L^d\), \(1/2<d<c\), with one last shorter pair
if needed. For a prime appearing in \(n_p\) of the words
on each shore in its role, the difference of its counts
in the two blocks has expected absolute value
\(O(\sqrt{m n_p/M})\), by hypergeometric variance. Therefore
expected total log of reduced role-boundary numerators and
denominators is
\[
 O\!\left(\sqrt{M/m}\sum_p\log p\,\sqrt{n_p}\right)
  =O\!\left(M L\, L^{(1/2-d)/2}\right)=o(ML).
\]
The second step is Cauchy using
\(\sum_{p\le y}\log p\ll L^{3/2}\) and
\(\sum_p n_p\log p\ll ML\); four roles only change constants.
This is a deterministic supply of a small-cut partition for
every such collision, and most random partitions also
have a small cut. It is about prime inventories, not an
extra additive relation between blocks.

The width \(\sqrt L\) cannot be lowered using the equal
product tapes and smoothness of the factors alone.
Choose \(k\asymp L/\log L\) disjoint near-top prime bins
of relative length \(O(1/k)\), each with \(\gg\sqrt L\)
literal primes per role, and use one prime per bin in
each squarefree root. Existence of enough bins follows
from the prime number theorem on a fixed top band and
the uniform Brun–Titchmarsh upper bound in each of a
large fixed multiple of \(k\) short bins. The fixed
relative lengths can be chosen sufficiently small
that all such roots lie in one dyad at height \(T^{1+o(1)}\)
and below the original prime cutoff (keep a fixed top
margin). Split each selected bin into four disjoint
role banks. In each role and bin, take the same nearly
balanced multiset of \(M\) prime labels on both shores
and permute it independently. These are genuine smooth
factor inventories with equal products.

For any fixed pair of subcritical row sets of size
\(b\le L^{d_0}\), \(d_0<1/2\), each negative slot,
conditioned on the positive sets and earlier negative
positions of its bin, hits the positive label set with
probability \(O(b/\sqrt L)\). The total number of
possible hits is \(kb\) and an actual common prime
product between subsets is bounded by their hits.
For any small \(\epsilon>0\) the selected-position
bound
\(\binom{kb}{\lceil\epsilon kb\rceil}
        (O(b/\sqrt L))^{\lceil\epsilon kb\rceil}\)
is exponentially smaller than the number
\(\exp(O(b\log L))\) of row-set choices, still taking
\(\epsilon\to0\) slowly. Union over all such sizes,
blocks and roles. There exist true smooth equal tapes
whose *every* subcritical pair catches only \(o(bL)\)
common prime log-mass. The example does not satisfy
the original four-term additive equations.

## 2. Short switches on true private additive words

Take the actual high-energy private additive word stock
\(W\) of mass \(T^{\beta-o(1)}\), \(\beta>2/3\).
For all but \(T^{-\epsilon}\) of this mass with a
suitable fixed exponent, no word \(x=(x_i)\) satisfies
an independent second linear equation
\[
                    \sum_i \epsilon_i a_i x_i=0
\]
whose nonzero positive rational coefficients \(a_i\)
have genuine smooth numerators and denominators and
total reduced log-height \(\le\tau L\),
where \(0<\tau<3\beta-2\).
Indeed the true coefficient inventory has
\(T^{\tau/3+o(1)}\) possibilities by a single smooth
Rankin sum on the eight integer components.
If the second coefficient vector is not proportional
to the original signed row, some two-coordinate minor
is nonzero. Fix the other two actual smooth roots
at a cost \(T^{2/3+o(1)}\) and solve literally.
Union gives the fixed-power saving.
Consequently varying a collection of matched edge factors
whose total numerator/denominator log-change fits this
budget cannot change the true root word while preserving
additivity. Otherwise the ratios \(a_i=x'_i/x_i\)
would give such a relation. In the proportional case
primitive positive words are identical.
This is root-word uniqueness, not uniqueness of
repeated-prime routing with unchanged root labels.

There is a stronger two-endpoint local check. For fixed
genuine private \(x\) and another actual word \(y\ne x\)
let \(\Delta_{ij}=x_i y_j-x_j y_i\) and \(G=\gcd_{i,j}\Delta_{ij}\).
The nonproportional words with \(G\ge T^\lambda\)
number at most \(T^{1-\min(\lambda,1)/3+o(1)}\):
choose two coordinates with \(\Delta_{ij}\ne0\),
then \(G\mid\Delta_{ij}\) at divisor cost.
By a Bézout combination using the actual subpower
pair gcd of \(x_i,x_j\), the third coordinate of
\(y\) is fixed in a progression of modulus
\(G/T^{o(1)}\), and the last is forced. The words
with all minors \(|\Delta_{ij}|\le T^{2-\eta}\)
number at most \(T^{1-2\eta/3+o(1)}\):
fix one true coordinate of \(y\) and read the other
two in actual intervals of length \(O(T^{1-\eta})\).
Taking \(\lambda>3(1-\beta)\) below 1 and
\(\eta>3(1-\beta)/2\) with \(2-\lambda-\eta>0\)
makes both exceptional tests fixed-power rare under
independent true rows.

Condition the actual arrays on an exact product collision
at the critical-scale order or above. Its probability before
conditioning is at least \(\exp(-o(ML))\), by the product
inventory bound. Thus any fixed-power rare cross-pair test
can occur on at most \(o(M)\) **disjoint** pairs, on all
but \(o(1)\) of the supplied collisions: independent tests
on disjoint row pairs cost a fixed power per pair, while
all matchings cost only \(\exp(O(M\log M))\).
Delete endpoints of a maximal matching of exceptional edges.
Every cross-pair on survivors has polynomial primitive
normal-wedge height.

On one surviving actual routing edge let \(e_i\) be the
genuine factors in its four role slots, with subpower
heights. Freeze all other factors. Both endpoint
additive equations in a proposed new edge tuple \(t\)
are homogeneous, with respective coefficients
\(\epsilon_i x_i/e_i,\epsilon_i y_i/e_i\).
The new primitive normal wedge still has polynomial height:
each rational minor has only a subpower divisor removed,
and the new integer gcd divides the original \(G\).
The complementary kernel cannot have two independent
integer points of subpower height, since those would
give small primitive Plücker coordinates.
Thus a positive primitive prospective edge tuple is
proportional to the actual \(e\) and therefore identical.
True disjoint role palettes guarantee this edge primitivity.

## 3. No multiplicative pooling of local uniqueness

Local completions do not add independently over an entire
dense graph. There is a simple exact affine comparison:
in an \(M\times M\) array take two integer choice labels
\((u_{ij},v_{ij})\in[1,H]^2\) per edge. Prescribe the \(M\)
row sums of \(u+v\) and the \(M\) column sums of \(u-v\).
Given all other labels the two equations for an edge have
invertible coefficient matrix, so every edge is conditionally
unique. Yet some fixed fiber has size at least
\(H^{2M^2}/(C M H)^{2M}\) by pigeonhole, losing only
\(O(M\log(MH))\) total log-cardinality.
This remains sharp for the small-edge-versus-whole-row
scaling \(H=\exp(O(L/M))\); a matching of \(O(M)\)
genuinely independent edge completions can save only \(O(L)\),
not \(O(ML)\).

One can choose the labels here to be genuine short
squarefree smooth numbers with disjoint palettes:
take products of \(\lfloor\log H/\log y\rfloor\) near-top
primes per label, avoiding repeats in a row or column.
At \(M=L^c,\ c<1\), each step excludes at most
\(O(L/\log L)\) palette primes for the row and column,
negligible against the near-top bank; pigeonhole the
same integer sums after this choice. Row and column
products are then squarefree genuine smooth tapes.
The imposed equations are **sum constraints on edge
labels**, not the original additive equations on
entire product words. This construction tests only the
local-to-global inference, not the target inequality.
A solution still needs collective arithmetic control
at the critical block scale or a same-source signed
cutoff receiver.

# Primitive stride and integral volume on spatial polynomial root curves
A full-coefficient curve on the high cubic graph P(x)=B+d.k, with
primitive integral d, |d|~D~L^8, |k_i|<=L, x~X~L³, bin width
U=L² n^-s and 0<s<1/3. The shell X/L³ can differ by n^O(sigma).
This note concerns curves on the generic birational high-real part
of a mixed native surface, after its fixed base exceptions have been
removed. It gives the **weight-independent good-fine-bin threshold
s<2/9**, not a universal bound for all triples on arbitrary surfaces.

## Spatial integral polynomial maps are expensive in determinant
Suppose the full coefficient coordinates k_i are rational functions
of x of bounded degree on a curve. If any is nonpolynomial write it
u(x)/v(x) in coprime primitive integer data with v nonconstant:
for integral k_i and x, v(x) divides Res(u,v)!=0. This costs n^eps
values including the bounded-multiplicity equation v(x)=dr for each
divisor. Heights are polynomial for the applications; otherwise if
one has sufficiently many true points, the bounded-degree rational
function can be reconstructed by interpolation with polynomial-
height minors from their small integral x,k_i. Curves with fewer
points already cause no issue, and finitely many poles are discarded.

Thus suppose the three functions are polynomials of bounded degree E.
As in earlier notes split the simultaneous-integrality condition into
n^eps complete progressions x=r+h t, on each of which all k_i(r+ht)
are integer-valued polynomials. Their monomial coefficient denominators
therefore divide E!, since the binomial polynomials form an integer
basis for integer-valued polynomials. If m>2(E+1) distinct actual
t occur, select E+1 ordered sample points with all consecutive integer
t gaps >=c_E m. Form the vector divided differences V_j at the first
j+1 points, for j=1,...,E. In the Newton interpolation expansion they
are triangular changes of the ordinary nonconstant coefficient vectors,
so they span exactly the direction space of the affine coefficient
curve. Each V_j has entries in (1/E!)Z: divided differences of a
monomial T^b at integral nodes are complete homogeneous symmetric
polynomials at the nodes, hence integers. Since all sample k coordinates
lie in a real box of width O(L), subtraction of an arbitrary constant
and the elementary divided difference formula give
                  |V_j| <<_E L/m^j,      h m << U <= O(X).            (1)
The exact score gives for 1<=j<=3
       d.V_j in h^j Z,    |d.V_j| <<_P X^(3-j)h^j,
and d.V_j=0 for j>=4. Indeed P(r+h t) has all nonconstant ordinary
coefficients of order i divisible by h^i; the size bound follows from
the true-root derivative bound or the explicit cubic formulas.

For a NONPLANAR coefficient curve choose three independent vectors
V_p,V_q,V_r with p>q>r>=1. Necessarily r<=3. Let N be the integral
matrix whose columns are E! times these three vectors. Then the
entries of d^tN are all divisible by h^r. Multiplying by adj(N) and
using gcd(d_i)=1 gives h^r | det N. In particular the nonzero real
volume |det(V_p,V_q,V_r)| is at least h^r/(E!)³. Cramer's vector
identity recovers d times this same determinant as the signed sum of
the three cofactor cross products times the corresponding contractions
d.V_i. By (1) and hm<<X, this implies
 |d| h^r <<_E X^(3-r)h^r L²/m^(p+q),
where a nonzero term with contraction of order i>r differs from the
displayed upper bound by at most O((hm/X)^(i-r)). Thus
       m^(p+q) <<_E X^(3-r) L² / |d| <<_P 1,                       (2)
using X<=O(L³) and |d|~L^8. This is uniform in actual progression
pitch h, translation, and coefficient heights. It removes every
bounded-degree nonplanar rational k(x) chart on the macro carrier.
Dropping the h^r determinant divisibility would only give m^6<<U
for a spatial cubic and would miss the essential exclusion.

For PLANAR polynomials let b be a primitive rational plane normal,
K=|b|, and project d onto b^perp. If E>=4, the vectors V_E,V_3
are independent since d.V_E=0 and d.V_3=p3 h³!=0. Their cross has
norm >=K/(E!)², and |d_t|K<<h³ L/m^E by the 2D rotation identity.
Writing W<=U for actual root span, |d_t|>=c X² W/L and hm<<W
imply m^(E+3)<< L² W²/(X² K) << n^(-2s+O(sigma))/K. Hence these
charts too yield only O_E(1) roots per progression. For E=3 the
previous physical-cross-area lemma instead gives
                    m << 1+(L n^(-s+O(sigma))/K)^(1/5).             (3)
E<=2 cannot produce the nonconstant score P(x). A line coefficient
image with nonconstant rational x is impossible for the same reason.

## Uniform generic curves up to full-coefficient degree five
On the generic locus of a mixed surface x is rational in the full
coefficient coordinates, but its degree as a function on a subsidiary
curve can exceed one. For a curve of coefficient-image degree e, the
linear score z=P(x) has degree 3 deg(x)<=e. Thus for e<=5 either x
is constant or deg(x)=1: all k_i are rational functions of x and
the preceding argument applies without additional hypotheses. If
e>=6, ordinary uniform affine integer curve counting gives L^(1/6+eps).
Therefore the count on EVERY such subsidiary true curve in any s-bin
is bounded by
 O(n^eps[1+L^(1/6)+(L n^(-s+O(sigma)))^(1/5)]).                   (4)
For s<2/9, both exponents 1/9 and 2/15-s/5 are strictly below
1/3-s (the second allows s<1/4). Thus good second-determinant bins
cost a strict saving even with this substantially finer, weight-
independent binning. The original coarse base curves remain charged
only at their originally established coarse scale, never once per
fine bin.

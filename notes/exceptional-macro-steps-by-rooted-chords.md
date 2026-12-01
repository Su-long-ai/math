# Almost every balanced macro triple, uniform in every translation

This counts the exceptional integer generator triples; it is not an
exclusion of every individual triple. Fix an integral cubic P of
true degree 3, M asymptotic to n^2, and three coefficient lengths
at most L asymptotic to n^(2/3). For integer d=(d1,d2,d3), let m(d)
be the largest number of distinct scores P(x), 1<=x<=M, in any
integer translate of the coefficient box d.[0,L)^3.
For nearlinear threshold m, and indeed m >> M^eta L for any chosen
small loss, the following estimate is **absolute in d**:

  #{d in Z^3: m(d)>=m} <<_(P,eta) M^eta L^11 M^4 / m^6.      (1)

Thus if m=n^(1-delta) with 0<=delta<1/3, the bad set has size
O(n^(28/3+6delta+eta)); among the n^16 comparable triples of
height D~n^(16/3) its fraction is O(n^(-20/3+6delta+eta)).
No box of prescribed d-size is needed to count the exceptional set
itself. In particular there are no infinitely tall bad nonproper
presentations of truly balanced near-critical dimensions.
The finite initial nonmonotone segment and coincident P-values
can also be handled by assigning a single root per occupied value;
any single score has at most three roots.

## 1. Every orientation has a lot of actual transverse chords

Give one representing coefficient point s(x) to each of m distinct
actual scores in a common translate. Two different scored endpoints
then have a nonzero chord value P(x)-P(y)=d.(s(x)-s(y)).
For any nonzero t of size O_P(M^3), the number of ordered pairs of
integer roots in [1,M] with P(x)-P(y)=t is O_(P,eta)(M^eta):
x-y divides t, and for each nonzero gap the remaining equation in y
is quadratic with nonzero leading coefficient. In particular each
displacement in coefficient space accounts for at most O(M^eta)
ordered pairs, even if the GAP is not proper.

For any slab of ordinary Euclidean thickness r>=0 around any real
affine plane, the number N of occupied coefficients in it obeys

    N <<_(P,eta) 1+M^eta L sqrt(1+r).                           (2)

Its nonzero pair displacements are in [-L,L]^3 and lie in a slab
of thickness <=2r about the parallel plane through 0. For a unit
normal, solve for the coordinate with component >=1/sqrt(3) in
absolute value: after fixing the other two integers, there are
O(1+r) choices. The chord bound proves (2). It applies to arbitrary
planes, not just rational normals. It also applies to a tube around
a line by containing the tube in a slab.

Choose any small eta and take r=c_P m^2/(M^eta L^2) with a
sufficiently small constant and suitably smaller intermediate eta.
For m >> M^eta L, (2) allows each slab of radius r to contain at most
m/2 of the true coefficients. Start at any fixed occupied s0; select
s1 away from a plane through s0, s2 away from a plane through the
line s0s1, then s3 away from the plane through s0s1s2. There are
>>m^4 such ordered quadruples, all with nonzero determinant satisfying

   Delta=|det V| >> r^3,     V_rows=(s1-s0,s2-s0,s3-s0).       (3)

This is Gram--Schmidt: the three successive perpendicular distances
are individually at least r. All entries of V have magnitude <=L,
so Delta<=6 L^3=O(M). This setup uses no root or coefficient
probabilistic independence.

## 2. A forced cubic Hermite divisibility cut on each rooted specification

For a fixed nondegenerate V, the four chosen roots uniquely determine
d through

    Vd = (P(x1)-P(x0), P(x2)-P(x0), P(x3)-P(x0))^T.             (4)

They can only do so if the RHS is in the integer column lattice
V Z^3. By a unimodular column change take its lower triangular
Hermite basis with diagonal h1,h2,h3>=1 and product Delta. Starting
with fixed x0, choose x1, x2, x3 in order. Conditional on the
previous successful choices, each right-hand coordinate must lie in
a *single specified residue* modulo the corresponding h_i:
earlier coordinates pin the earlier basis coefficients in order.
In particular P(x_i) is now prescribed mod h_i.

For any h<=6L^3=O(M) a fixed cubic residue of P contains
O_(P,eta)(M^(1+eta)/h^(1/3)) possible x<=M. For completeness, at
p^e||h the content valuation b_p of P(T)-r is at most the fixed
v_p(lc P). If the polynomial has roots from four distinct residue
classes modulo p^ell for ell=max(0,ceil((e-b_p)/3)), interpolate
from those four integer nodes. Every Lagrange denominator has
valuation <=3(ell-1), forcing all coefficients to have valuation
>=e-3(ell-1)>b_p. Contradiction. Hence there are at most three
classes at each prime; their combined pitch is >= c_P h^(1/3) and
the number of combinations is <=3^omega(h). This proves the count
(including ell=0 directly). Positive fixed multiples in h<=O(M)
do not affect it. The three sequential constraints bound the number
of ordered root quadruples compatible with a fixed V by

    O_(P,eta)(M^(4+eta)/Delta^(1/3)).                            (5)

There are O(L^9) possible V. Every qualifying d supplies >>m^4
distinct specifications (V,x0,x1,x2,x3), even if many translated
boxes work: fix just one such translated box and one representation
for each of its distinct scores. No specification can give two
different d, by full rank. Sum (5) over V satisfying (3), use
Delta^(-1/3) << 1/r, and divide by m^4. This proves (1).

A trivial first-moment alternative already saves two powers in the
typical full macro case. The additional four-plus-two-thirds powers
in (1) are from shared endpoints, three genuinely independent
directions, and integrality of the resulting generator. The estimate
does not say a particular algebraically specified coefficient triple
avoids the exceptional set, and no genericity of inverse-problem
output can be presumed. A generic-in-generators statement is not a
proof of a universal eighth moment.

## 3. Five roots do better; a fiberwise hierarchy

Take five true roots in affine general position in coefficient space
(every four affinely independent). There are >>m^5 choices once
m >> M^eta L, by (2): after the first three noncollinear points,
avoid the O(1) planes determined by earlier triples; the first line
can also be contained in a plane. Now fix the four coefficient
difference rows v1,...,v4 relative to the first root, in O(L^12)
ways. The integral affine dependency vector of the five coefficients
is determined up to scalar by those v alone. All five coefficients
lambda_i are nonzero by affine general position. It gives the
necessary scalar cubic equation

              sum_(i=0)^4 lambda_i P(x_i)=0.

For f(alpha)=sum_(1<=x<=M) e(alpha P(x)), orthogonality and Holder,
using preservation of Lebesgue measure by each nonzero integer
multiplication lambda_i, bounds the number of root tuples for the
fixed template by int |f|^5. From the fourth divisor moment
O(M^(2+eta)) and the eighth full interval
O_P(M^(5+eta)), we have int |f|^5 << M^(11/4+eta) by interpolation.
The latter full-interval input is for example [Hughes--Wooley,
Theorem 4.1](https://arxiv.org/abs/1911.12262) applied to [1,M].
The first four root values and their rows already pin d uniquely.
Counting the compatible specifications and dividing by m^5 gives

       #{d: m(d)>=m} << L^12 M^(11/4+eta)/m^5.                  (6)

At the balanced macro critical scale this is n^(17/2+5delta+eta);
the bad proportion is n^(-15/2+5delta+eta). Formula (6) uses genuine
affine dependence, but does not assume the extra character cancellation
in the fifth moment independent of the earlier Hermite constraints.

There are also bounds **conditioning on arbitrary fixed generators**.
If d1 is fixed, require four chosen coefficient points in general
position after projection on coordinates (2,3); lifted collinearity
is an affine plane in the original 3-space and hence costs (2).
Fix three complete rows of differences (O(L^9) possibilities).
Their projected affine dependency has four nonzero integral weights;
after inserting d1 times the fixed first coordinates on its RHS we
have an *inhomogeneous* four-root cubic equation. Its count by the
same argument is at most int |f|^4 << M^(2+eta), with no effect from
the scalar phase due to the inhomogeneous RHS. The first two
projected independent rows with three root values pin d2,d3. Hence

   #{(d2,d3): m(d)>=m | d1 fixed} << L^9 M^(2+eta)/m^4.         (7)

Finally fix two generators d1,d2 of at most polynomial height in M,
and take candidate d3 nonzero. The same third-coordinate fibers have
at most O(M^eta L) roots each by (2); hence >>m^2 ordered pairs
have nonzero third-coordinate gap c. For given roots x,y and
given first two gaps a,b, the integer

                T=P(x)-P(y)-d1 a-d2 b=d3 c

is nonzero. Thus it supplies at most O(M^eta) possible d3 by
divisor bounds, uniformly over these prescribed generators if
their polynomial degree cap is fixed. A single bad d3 supplies
>>m^2 different specifications (x,y,a,b), since distinct ordered
root pairs already distinguish them. Consequently

     #{d3: m(d)>=m | d1,d2 fixed} << M^(2+eta)L^2/m^2.          (8)

One zero d3 can always be added harmlessly in this enumeration.
With each unfixed generator in a macro range of size n^(16/3),
the three exceptional fractions (two/one/no fixed coordinates) are
respectively at most

  n^(-2+2delta+eta), n^(-14/3+4delta+eta), n^(-15/2+5delta+eta).

Permuting the fixed axes is immaterial. All these bounds are uniform
over the translational parameter; they count generator choices, not
just presentations of a fixed translated set.

## 4. Local determinant on one specified macro triple; projection caveat

Here is a different, deterministic statement for an individual pairwise
coprime comparable macro triple. Write q=|d1|, gcd(d2,q)=1. Localize
x to a translated interval of length U, keeping all j,k of length L;
set u=x-x0. On actual points
j=a P(u+x0)+bk+c mod q for appropriate integers a,b,c. Take monomials
u^i j^h k^e with i+3h+3e<=W. The change j -> j-aP(u+x0)-bk-c
preserves the weighted monomial space and has integer determinant one,
by sorting in j-exponent. Therefore every square evaluation determinant
on true points has divisibility q^S where S=sum h=sum e. Its size,
after centering all three coordinates, is O_W(U^(sum i)L^(2S)).
As sum i/S tends to 3 with W, if U^3 L^2 <= q n^(-tau), for fixed
tau>0 one can take W a sufficiently large fixed constant to make every
such determinant zero. If fewer points occur than columns the rank
conclusion is automatic. Hence all true points in this local root bin
lie on a nonzero bounded weighted-degree Q(u,j,k). At the balanced macro
scale this permits U<=n^(4/3-tau) after adjustment of the fixed slack.

Caveat: repeating with d2,d3 does **not** give three independent
auxiliary surfaces. For the fixed score center B the graded filtration
of Q[u,i,j,k]/(P(u+x0)-B-d1 i-d2 j-d3 k), with weights (1,3,3,3),
has the respective complete monomial bases obtained by deleting *any*
one coefficient coordinate. They are exactly three bases of one filtered
vector space and have the same evaluation kernel dimension on the
same actual points. Replacing, for instance, the basis that uses j,k
by that which uses i,k substitutes
i=(P(u+x0)-B-d2 j-d3 k)/d1: the determinant change is exactly
(-d2/d1)^S from the diagonal entries after sorting in exponent.
Accordingly the q=|d1| divisibility for a basis using j,k becomes
the |d2| divisibility in the equivalent basis using i,k, modulo
the same common factor. No multiplication of the three gains is valid.
This conclusion does not exclude another dependent filtration, a
second determinant inside Q, or a new count on the resulting loci.

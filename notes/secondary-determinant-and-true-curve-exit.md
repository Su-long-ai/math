# Second local determinant and uniform true-root exit on bounded-degree curves

**Partial theorem, not the unrestricted scalar bound.** Work on the
balanced macro branch: M~n^2, L~n^(2/3), three coefficient lengths at
most L, all |d_i|~n^(16/3), and |d1|=q coprime to d2. Fix any integer
translation B. Bin roots in intervals of width U=n^(4/3-s), for a
sufficiently small fixed s>0. On each bin use u=x-x0, and the
actual row/column indices j,k. The exact condition includes

  P(x0+u)-B-d2 j-d3 k = d1 i,  0<=i,j,k<L.                       (1)

The previous note gives a first auxiliary surface on the bin, of bounded
degree and polynomially bounded height (bounded-size minors of the
integer evaluation matrix). The results here are:

* Every bounded-degree algebraic **curve** in (u,j,k) of polynomial
  height contains O(n^(1/3-c+eta)) true roots of (1) in the bin, with
  an absolute positive c independent of the degree, and degree-dependent
  constants. The exponent remains valid for all sufficiently small s.
  No second modulus, elliptic rank assumption, random coefficients,
  or factorization of q is imposed in this curve exit.
* A true irreducible auxiliary **surface** with enough good reduction
  at q, as specified below, gives a second independent auxiliary
  equation, so its true roots obey the curve exit.
* No assumption that any fixed input has enough good reduction is
  justified. A separate high-degree cover removes surfaces of sufficiently
  high fixed degree without any reduction assumption. Low-degree
  exceptional surfaces remain.

Whenever used, heights of bounded-degree factors, projections, rational
maps and resultants below are M^O(1), with exponent depending on the
degree bound: the standard elimination procedures use minors and arithmetic
of bounded-size coefficient matrices and bounded-degree factorization.
For curve components over a nontrivial field of definition, intersecting
distinct conjugate curves leaves finitely many rational points of
degree-bounded cardinality. An irreducible-over-Q auxiliary surface
which is geometrically reducible likewise already puts all rational
points on bounded-degree intersections of its conjugate components.

## 1. A second determinant on an individual surface

Fix an absolutely irreducible primitive Q(u,j,k) of weighted degree
d>0, weights (1,3,3). Let Y=j-aP(x0+u)-b k-c with integer coefficients
chosen from (1) so that q divides Y at every actual point. Let qgood
be the product of those full prime powers p^e||q such that the
weighted degree d survives modulo p and the reduction of Y is a
nonzero divisor of F_p[u,j,k]/(Q mod p). Equivalently Q mod p is not
divisible by Y mod p, a monic linear graph in j. Choose any
weighted-leading monomial b=(b_u,b_j,b_k) of Q in a fixed graded
monomial order over Q. Put l=log_n L, v=log_n U. A second independent
bounded-degree auxiliary on the surface follows when, with fixed slack,

    log_n qgood > 3v+2l-3(v b_u+l b_j+l b_k)/d.                   (2)

In particular the RHS is no larger than 3v+l when v>=l/3, so
qgood>=n^(14/3+epsilon) suffices on the present scale.

Proof. Write A_z for the space of polynomials of weighted degree <=z
and N(z)=dim A_z - dim A_(z-d). For fixed d its leading coefficient is
N(z)~3C d z^2, where dim A_z=C z^3+O(z^2). The leading asymptotics
here and below follow by summing integer slices; possible periodicity
of lower terms from weight 3 does not affect the displayed cubic
leading totals. On removing multiples of the weighted-leading monomial
b the surviving monomials are a basis for R_z=A_z/(Q A_(z-d)).
The list of these monomials at z=W yields a square N(W)-by-N(W)
evaluation determinant on any N(W) true points. By column sizes its
log_n absolute upper bound is
     
    C [d(v+2l/3)-(v b_u+l b_j+l b_k)] W^3 + O_(Q)(W^2) + o_n(1)
     
at fixed W, where the bounded constant from determinant expansion is
immaterial. E.g. subtract the sum over columns translated by b from
the unrestricted simplex sum. The main terms are equally obtained by
summing the three boundary slabs of thickness b_u,b_j,b_k; this
also avoids differentiating an unspecified error in a lattice sum.

At each good p the integral filtered module R_W over Z_p is free with
the same rank: use a weighted-leading term of unit coefficient at p
for division, choosing among the top terms an order with such unit
if necessary; equivalently use the degree-filtered multiplication map
by Q, whose mod p image has full column rank and hence is a saturated
submodule. This latter argument does not require any prescribed
monomial to lead at p. Mod p the nested subspaces
Y^h R_(W-3h) in R_W have dimension N(W-3h), by the good nonzero
divisor assumption and the multiplicative filtration. Choose a basis
adapted to these subspaces over F_p and lift the basis elements from
the corresponding Y^h spans. The lifts form a basis over Z_p and their
values on true points are divisible by p^(eh) at the indicated level.
The determinant for ANY original integer columns is consequently
divisible by p^(e sum_(h>=1) N(W-3h)); they need not be the same
integral basis at p as the Archimedean monomials. Multiplying over p,
the log_n lower bound for any nonzero determinant is

    (log_n qgood) [C d W^3/3+O_(Q)(W^2)].

Condition (2) therefore forces all such minors to vanish for sufficiently
large fixed W. The resulting relation in the standard monomial basis
is not divisible by Q. If there are fewer than N(W) points, either
the count is already O(1), or use the same linear-dependence statement.
Cramer's rule supplies polynomial height; Bezout gives bounded-degree
curves and points in the common zero set.

## 2. Generic projection of the curve onto the transverse coefficient plane

We use the unequal-box plane curve estimate of
[Browning--Heath-Brown, equation (3)](https://arxiv.org/pdf/math/0506497),
with homogenization and the constant coordinate fixed to 1:
in a U-by-L box a primitive absolutely irreducible F(x,t) has
O_eta(n^eta exp(log U log L / log T)) integer points, with
T=max U^i L^j over its nonzero monomials. This includes any translated
integer box by changing variables first. In particular degree_x>=3
costs only O(n^eta L^(1/3)), and degree_t>=5 costs only O(n^eta U^(1/5)).
A finite degree-bounded projection multiplicity is harmless.

Let C be an absolutely irreducible curve with x nonconstant. If j,k
are both constant then P(x) has a fixed q-residue, in O(n^eta) classes
of pitch >=c_P q^(1/3)>U; see the cubic interpolation argument in
the previous note. Otherwise let K be the function field of C and
choose a bounded integer lambda so t=j+lambda k both generates K
together with x and has the generic pole divisor. Only boundedly many
lambdas are excluded: each pair of distinct embeddings of K over Q(x)
can coincide on j+lambda k for at most one lambda in characteristic
zero, and cancellation of leading poles excludes at most one lambda
per pole. Such a choice may also exclude the projective plane image's
finitely many points at infinity as intersection points for a generic
fiber. If the coefficient-plane image has degree e and the map to this
image has degree f, the generic t has total pole degree e f, by
intersecting the plane image with a generic affine line of that slope
and pulling it back. Thus its irreducible plane equation with x has
degree_x=e f. When e f>=3 this gives O(n^(2/9+eta)) points. The only
other nonconstant images are a line with cover degree 1 or 2, or
a conic with degree 1 map to it.

## 3. Conics and complete integral parametrizations

A primitive absolutely irreducible affine conic with two distinct
points at infinity has O(n^eta) integral points of polynomial height,
uniformly for coefficients of polynomial height. Indeed by a bounded
integral linear change one may take its quadratic coefficient in the
first variable nonzero. Complete the square twice to obtain an
injective affine map up to bounded multiplicity into an equation
A^2-d B^2=C, with nonzero integers d,C of polynomial height (a zero
constant would make the original conic geometrically reducible).
For square d use the ordinary divisor count. Otherwise A+B sqrt(d)
is a quadratic algebraic integer with nonzero norm C. The number of
ideals of this norm in the maximal order is <=tau(|C|)^2 by prime
factorization. Generators of a fixed ideal differ by units; in an
imaginary quadratic field there are at most 6. In the real case
their logarithmic sizes lie in an interval of length O(log M) by
the two embedding bounds and the fixed norm. Positive logarithmic
spacings of absolute unit size >1 are uniformly bounded below, e.g.
by log((1+sqrt(5))/2), by the quadratic integral trace and norm.
This proves the count independently of primality or primitivity
of the vector (A,B). A conic with a unique point at infinity is a
parabola over Q as soon as it has any relevant rational smooth point:
its top quadratic is a rational multiple of (a j+b k)^2 with a,b
coprime integers. Its nonconstant linear part is independent of this
linear form, or it would factor geometrically. Setting w=a j+b k
therefore gives j=J(w), k=K(w) of degree <=2 over Q, with w integral.
These assertions also apply to a conic in the (x,t) plane.

The following counting detail is useful when denominators have arbitrary
polynomial height. For any bounded number of univariate rational
polynomials of bounded degree and polynomial coefficient height,
the integers on which they are all integral form a union of O(n^eta)
complete arithmetic progressions. Indeed, clear denominators and
for each p^e solve a bounded number of polynomial congruences.
For one nonconstant polynomial with roots alpha_i over the algebraic
closure of Q_p, choose a root nearest a given x. Writing t=v_p(x-alpha_i),
one has v_p(x-alpha_j)=min(t,v_p(alpha_i-alpha_j)) for every j
(with the convention infinity for equal roots), since when the two
valuations tie no other root is nearer. Thus the valuation of the
polynomial depends monotonically on t within that choice; the entire
solution set is the union of at most deg(F) algebraic balls, one per
root. Conversely satisfying one such threshold suffices even if a
different root is nearer, by the ultrametric inequality. Each ball
intersects Z_p in at most one ordinary residue class, of possibly
different pitch. Intersections of finitely many balls are balls or
empty. CRT over p gives O(1)^omega(H)=M^eta total full progressions,
where H is a common denominator of polynomial height. Constant and
identically zero congruences are immediate.

Suppose x=X(w) is a nonconstant rational polynomial with h=deg X,
and j,k are rational polynomials of degrees <3h. Include the polynomial

     i=(P(X(w))-B-d2 J(w)-d3 K(w))/d1

among the integrality conditions. Each complete progression w=w0+H z
makes i and x genuine integer-valued polynomials in every integer z.
The degree of i is 3h, and (3h)! times its leading coefficient is
a nonzero integer by finite differences. As a result

  |lc_z X(w0+Hz)|^3 >= |d1| / ((3h)! |lc P|).

The preimage in Z of any real interval of length U=o(q^(1/3))
has O_h(1) z-values for this polynomial. For instance the h-th
divided difference of h+1 separated arguments bounds the leading
coefficient by O_h(U) for integer distinct arguments (subtract the
center of the output interval); the threshold eventually contradicts
even h+1 distinct arguments. This proves O(n^eta) actual hits across
all APs, regardless of the initial denominators.

In the conic coefficient-image case f=1, hence x=X(w) is a rational
function of the parabola parameter w. A genuine nonconstant reduced
denominator B1(w) must divide the nonzero fixed polynomial resultant
of its integer numerator and denominator at every integral hit;
the number of w is O(n^eta) by bounded degree and height. Otherwise
the preceding polynomial argument applies, since j,k have degrees
<=2<3h. Two-point-at-infinity conics are already done by the norm
argument. A finite exceptional branch of a birational map contributes
only boundedly many points by degree.

## 4. Line images and the content--leading-coefficient alternative

Parametrize the integral affine coefficient line by
(j,k)=(j0,k0)+(r,s0)t with primitive integer direction; t occupies
an interval of length O(L). Its true points satisfy

    P(x)-B'-D t == 0 (mod q),       D=d2 r+d3 s0.                 (3)

The irreducible curve has an equation F(x,t)=0 of x-degree <=2,
since (x,t) gives its function field and generic fibers over t have
<=2 points. All polynomial coefficients can be taken to have at most
polynomial height. If D=0 use the single cubic residue in x. Degree_x=1
means that x is a rational function of t, handled by the divisor or
polynomial-parametrization argument, since j,k are linear functions of t.
Constant t or constant x was disposed of above. We assume degree_x=2.
Write d=degree_t F; d>=5 is disposed of by the unequal-box estimate.

Let R(t)=Res_x(P(x)-B'-D t,F(x,t)), primitive-normalize F so content(F)=1,
and define D0=3d+2, q'=q/gcd(q,content(R)). R is a nonzero polynomial:
the first graph is irreducible over Q(t), of x-degree 3 and primitive
in Q[t][x]. Its resultant has degree <=D0. Actual t satisfy R(t)=0
mod q. The same prime-power interpolation bound as for cubics, in
degree D0, puts all t in O(n^eta) APs of pitch >= q'^(1/D0).
For q'>=n^gamma (any fixed gamma>0) reparametrize t on these APs,
then the unchanged degree_x=2 gives O(n^eta (1+L/q'^(1/D0))^(1/2))
on each, a fixed saving relative to n^(1/3). This version uses the
congruence and the unequal-box improvement *together*.

For auxiliary use let g=gcd(q,D). One always has a usable t pitch
>=c_P q^(1/D0)/g. To see this at p with p not dividing lc P,
rescale T=Dt, multiply F(x,T/D) by D^d and divide out all p-content.
The resulting p-primitive polynomial has x-degree <=2. It is coprime
mod p to the irreducible cubic graph P(x)-B'-T. Their resultant is
therefore p-primitive, including if the F-degree drops (the fixed
leading coefficient of P is a unit). Changing back shows that the
p-valuation of the content of R is at most D0 v_p(D): if the content
removed was p^b, then b<=d v_p(D) and some coefficient R_i has valuation
3 b +(i-3d)v_p(D)<= D0 v_p(D). At the finitely many primes dividing
lc P one obtains the same bound with an additive O_P,d(1): over
the compact set of B' in Z_p and p-primitive coefficient vectors
for the rescaled polynomial, the fixed-size resultant coefficient
vector never vanishes identically over Q_p, by cubic irreducibility
of P(x)-B'-T and the x-degree gap (a degree drop of the other input
costs only a power of the fixed nonzero leading coefficient).
Continuity and compactness give the bound. Multiplication over p
proves the stated pitch, since max(0,e-D0 v_p(D))/D0
>=e/D0-min(e,v_p(D)). If g<=n^gamma for sufficiently small fixed gamma,
the pitch thus has a fixed power, and the preceding argument applies.
If g>=n^gamma, (3) gives a fixed cubic residue for x modulo g,
putting x on O(n^eta) APs of pitch h>=c_P g^(1/3). In this case the
new first-coordinate box is O(1+U/h) and the t-width is still O(L).

If d=4 the last AP saving and degree_t=4 give a strict savings below
n^(1/3). If d=1, the curve gives a rational t(x); the nonpolynomial
case is a divisor restriction, while for the polynomial case its
degree is at most 2 (degree_x F=2); the integer parametrization works
with x as parameter. Retain only d=2,3. A term x^2 t^j, j>=1, gives a
strict unequal-box saving immediately: take the highest such j, which
survives integer re-centering, and use
   (4/3)(2/3)/(2(4/3)+2/3)=4/15<1/3.
When it is absent, the x^2 coefficient is constant. Any term x t^j,
j>=2 (take the highest) then survives the AP change in x and
re-centering in t. In the middle/large g>=n^gamma case, the decisive
exponent bound is
    ((4/3-gamma/3)(2/3))/(4/3-gamma/3+4/3)<1/3;
small g already gave a genuine t AP saving. Thus only
     
   F(x,t)=A x^2+(B1 t+C)x+C_d t^d+...+C_0,  A C_d !=0
     
remains. When d=2 this is a conic in (x,t). The norm estimate handles
two places at infinity. For a parabola integral w yields rational
polynomials x(w),t(w) of degrees <=2; either x is constant or
deg t<=2<3 deg x, so the complete AP argument with (3) again applies.

For d=3 the *top ordinary form* is C_3 t^3. The leading coefficient of
R(t) at t^9 is exactly (lc P)^2 C_3^3: the three roots in x of
P(x)-B'-D t have size O(|t|^(1/3)) as |t| tends to infinity at
fixed coefficients, and each F(x,t)=C_3t^3+o(t^3). The resultant
product formula proves the claim. If q'>=n^gamma, use the t AP and
degree_x=2 as before. Otherwise q/n^gamma divides in size the content
of R and thence its leading coefficient, so
|C_3| >>_P (q/n^gamma)^(1/3). Integer translations leave this top
form unchanged and preserve primitivity. The coefficient-sensitive
square-box estimate of [Ellenberg--Venkatesh, Remark 2](https://math.stanford.edu/~akshay/research/tdd.pdf)
therefore bounds the number by
   O_eta(U^(1/3+eta) |C_3|^(-1/9) + U^eta)
   <= n^(20/81+gamma/27+O(eta)).
This pays the last curve branch without distinguishing its genus or
bounding an elliptic rank.

Choose gamma a sufficiently small absolute constant (e.g. 1/100).
All strict exponents above can be bounded by 1/3-c for a fixed c>0;
the most economical small saving need not be optimized. Choose s>0
smaller than this c/4 and eta arbitrarily smaller again. The total
over O(n^(2/3+s)) bins still saves a fixed power. These constants
are exponent-wise independent of a fixed curve degree, which only
affects representation counts, constants and AP loss factors.

## 5. High degree removes another exceptional case

The same Ellenberg--Venkatesh Remark 2 in dimension 2 covers all
integer points of a primitive irreducible degree-D surface in a
box of side length U by
  O_(D,eta)( U^(2/sqrt(D)+eta) ||Q_D||^(-D^(-3/2)) + U^eta )
proper bounded-degree subvarieties, where Q_D is its top ordinary
homogeneous part. Its norm is >=1. Hence when D is larger than a
sufficiently large fixed threshold depending only on the curve-exit
power margin, the total cover loss is n^o(1) in the *power-budget*
sense: at most n^(c/3) on choosing D appropriately (not literally
n^o(1) for a fixed D). Even without any good reduction at q, the
curve exit pays all such surfaces. A bounded-degree covering curve
can be chosen or replaced, for the actual points, by one of polynomial
height: intersect with the bin's known polynomial-height surface and
interpolate bounded-degree equations of the actual points via minors;
if the needed independent equation exists over Q, these rational
point evaluation kernels admit a polynomial-height basis. It is
enough to apply this on each bounded-degree proper cover element/as
many components as the degree bounds allow, not to one product of
all the covering equations. Alternatively a single proper hypersurface
equation for the cover component can be replaced by a polynomial-height
representative nonmultiple of Q using the preceding minors.

This leaves genuinely low-degree auxiliary surfaces of bad reduction
as the deterministic worst-case branch. For example eliminating an
axis from an intrinsic plane in all three coefficient coordinates
can make its primitive projected equation reduce to a multiple of
Y at many primes of that axis. Neither the first determinant nor
the high-degree escape alone prevents that phenomenon.

## 6. Bad reduction cannot protect an intrinsic affine hyperplane

Work on a high dyadic root shell x~X with X>=n^(2-sigma), for
0<sigma much smaller than s. **Every individual affine hyperplane in
the original four coordinates (x,k1,k2,k3)** has only
O(n^(1/3-c+eta)) actual roots per bin (decrease c harmlessly).
The hyperplane may be arbitrarily oriented; if it has enormous
coefficients one can first choose a polynomial-height hyperplane
containing the affine span of its genuine integer inputs, by computing
minors of the size-O(M) input coordinates. If the affine span has
codimension >1 this remains enough. All coefficient lifts then have
polynomial height. This result is informative for an individual
bounded list of such hyperplanes in each bin, not for a union of
arbitrarily many.

First suppose a.k=b is independent of x. Coefficient differences of
rank at most one put all scores in an AP of length O(L). Its standard
integer-cubic root cap O(M^eta L^(1/3)) suffices (or use directly the
nonzero chord and rank-one local root lemma in the previous work).
For rank two, parameterize the saturated plane lattice by a reduced
basis: its vectors have lengths O(L) and the two coordinate ranges
of our cube's points have lengths O(L), since the plane contains
two independent differences of length O(L), the first minimum is
at least 1 and a two-dimensional Gauss-reduced basis has angle
bounded away from zero. Thus the true equation becomes
P(x)=b'+s1 t1+s2 t2 with |t1|,|t2|<<L after centering;
pick D=|s1|>=|s2|. If D=0 there is just one score. On our monotone
shell the actual physical horizontal span is at most
   V << min(U,D L/X^2).
Consequently V^3 L/D << U^2 L^2/X^2 << n^(-2s+2sigma).
For g=gcd(s1,s2)>0 the congruence P(x)=b' mod g puts x on
O(n^eta) complete APs x=r+h z with h>=c_P g^(1/3): use the full
balls of section 3, or partition further into complete balls, and
the interpolation fact that a ball consisting of roots must have
h^3 divisible by g up to the fixed factor 6 lc P (apply the third
finite difference on that ball). Now (P(r+hz)-b')/g is an
integer-valued polynomial for every integer z. Divide z by residue
classes modulo 6: in the resulting parameter it is an integral
polynomial, since the power-basis denominators of an integer-valued
cubic divide 6. The true second parameter t2 is congruent to this
cubic times a modular unit modulo D/g (trivial modulus allowed).
If V/h=O(1) the AP already contributes O(1) true roots.
Otherwise for horizontal scale Z<<V/h we have
    Z^3 L/(D/g) << V^3 L/D << n^(-2s+2sigma).
The same two-variable weighted determinant, now with weights (1,3),
gives a second curve in (z,t2) on each AP: monomials z^i t2^j
with i+3j<=W have sum i / sum j tending to 3, and substituting the
congruence gives divisibility (D/g)^(sum j). Lift each bounded-degree
equation back to the original coordinates: x is affine in z,
t1=(P(x)-b'-s2 t2)/s1, and the three coefficient coordinates
are affine in t1,t2. The image is an algebraic curve of bounded
degree and polynomial height, or a point. Apply the curve exit
already proved. The cases of a constant remaining axis also reduce
directly to the above AP cap.

Next consider a.k=h x+b with h!=0, gcd(a1,a2,a3,h)=1 (existence
of actual integer points allows this normalization). If a=0 there
is at most one x. If a and d are proportional over Q, substituting
the hyperplane into the score gives a nonzero cubic in x and at most
three roots. Otherwise consider first max|a_i|>=n^(4/3-epsilon)
for sufficiently tiny fixed epsilon>0. In the coefficient box
of side O(L) the true k satisfy the primitive normalization of

    G=h^3 [P((a.k-b)/h)-B-d.k]=0.

This is an absolutely irreducible cubic since a.k and d.k are
independent linear forms and it is a graph linear in the latter.
Its top form is (lc P)(a.k)^3. For primes not dividing gcd(a_i)
the top coefficient in a coordinate with unit a_i bounds possible
content by v_p(lc P). For p dividing all a_i, h is a unit modulo p
and a coordinate of d is a unit (our coprimality assumption);
the linear part from the cubic substitution vanishes mod p, but
-h^3 d does not. Thus primitive normalization costs O_P(1) and
the top norm is >>_P n^(4-3epsilon). The surface version of
Ellenberg--Venkatesh in the *coefficient* box of width L=n^(2/3)
gives at most n^(epsilon/sqrt(3)+O(eta)) bounded-degree curves:
the leading exponents 2(2/3)/sqrt(3) and 4/(3 sqrt(3)) cancel.
The linear lift x=(a.k-b)/h takes those curves back to the true-root
curve exit, with heights as in section 5. Choose epsilon below its
saving margin.

Finally suppose max|a_i|<n^(4/3-epsilon), fix alpha with a_alpha!=0
and eliminate its coefficient coordinate. One obtains the equation

  F(x)=a_alpha P(x)-h d_alpha x+const = S j+T k

with S,T integers (the corresponding mixed determinants). Since
|h d_alpha|>=n^(16/3+o(1)) and |a_alpha| M^2<<n^(16/3-epsilon),
the derivative of F has size >>|a_alpha| X^2 across the high shell
with constant sign. If D=max(|S|,|T|)>0, the actual horizontal
span V is << min(U, D L/(|a_alpha| X^2)). For g=gcd(S,T) the same
complete-AP argument gives root pitch h0^3 >>_P
g/gcd(g,6 a_alpha lc P); this follows on each ball from its third
finite difference. The tuple height bound keeps the number of balls
subpower. After normalization and splitting the parameter modulo 6,
the two-variable determinant applies because

  Z^3 L/(D/g) <<_P V^3 L |a_alpha|/D
              <<_P U^2 L^2/X^2 << n^(-2s+2sigma),

or the AP has only O(1) roots. The other coefficient is recovered
by an affine expression in x,j,k and the final true-root curve
exit again applies. If D=0 the equation has at most three roots.
Thus intrinsic affine hyperplanes, including tangencies to the
large physical derivative, are not outstanding bad surfaces.

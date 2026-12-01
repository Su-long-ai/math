# Intrinsic saturated determinant; every irreducible coefficient-only component

Keep the balanced macro notation of the secondary curve exit. Let
L~n^(2/3), X>=n^(2-sigma), x in one high dyadic shell, and use a
short root bin of width U~n^(4/3-s) with 0<sigma much smaller than s.
Let D=|d1|~n^(16/3), all three steps comparable and primitive as a
triple. Work on the graph P(x)-B-d.k=0 as in the mirror Newton note.
Take a canonical primitive H(x,k), deg_x H<=2, generating an intrinsic
irreducible hypersurface, of weighted degree d for weights (1,3,3,3).
All degree bounds are fixed; external constants may depend on them.
For each bin choose an integer center x0 within O(U) of every actual
root, translate the remaining coefficient coordinates if desired and
make the exact substitution
     
   x=x0+U u,   k2=b2+L v,   k3=b3+L w,
   k1=[P(x)-B-d2 k2-d3 k3]/d1.                                      (1)

Denote by Hloc the resulting polynomial in u,v,w, with its ordinary
bounded-degree coefficient norm. The following uniform sufficient
criterion is independent of modular good-reduction subsets:
     
 ||Hloc|| >= n^tau (U^3 L^2/D)^(d/3),     tau>0 fixed.              (2)

It puts all actual points of the intrinsic hypersurface in the bin
on bounded-degree curves. Thus any exceptional canonical component
in this approach must be anomalously small *on the entire continuous
local graph*, not merely vanish at the selected integer extremes.
In particular **every genuinely coefficient-only intrinsic component**
is closed, including near-tangencies and without the angular condition
of the preceding direct change-of-basis note. Irreducibility on the
graph still matters; if a coefficient surface splits in the cubic
preimage, its individual mixed components must instead be tested.
Every absolutely irreducible coefficient quadric not in a constant
score plane has irreducible preimage for the relative-constant-field
reason in the tangential determinant note.

## Exact lattice and orthogonal quotient argument

Write E_z for the free integer module on x^a k^nu with 0<=a<=2 and
a+3|nu|<=z. Over Q these are exactly canonical representatives for
the filtered graph ring. Under (1) they map bijectively over R onto
the entire weighted-degree <=z polynomial space in u,v,w with
weights (1,3,3). Indeed the leading horizontal term of x^a k1^i
after substitution has coefficient (lc P/d1)^i U^(3i+a) on its
new horizontal degree 3i+a; after adjoining k2^j k3^k, sorting by
horizontal degree and then the two other exponents makes the matrix
triangular, with additional diagonal factors L^(j+k). Denote the
linear change by T_z, and put euclidean monomial metrics on both
domain and codomain. Its absolute determinant is therefore
     
  product_wa [(|lc P|/D)^i U^(3i+a) L^(j+k)]
  over a+3(i+j+k)<=z, 0<=a<=2.                                    (3)

The original integer multiplication map for H may be taken as
A -> canonical reduction of c H A on the graph, with c=(lc P)^2,
so E_(W-d) maps to E_W. Both factors have x-degree at most two
before multiplication, so reducing powers x^3,x^4 uses at most
two divisions by lc P. Denote the image lattice by I. Its saturation
in E_W has index bounded by O_(P,W)(1), independently of H,d_i,B.
For p not dividing lc P its mod p multiplication map is injective:
some d_i is a unit, the graph is a domain as a linear graph in k_i,
its still-degree-three x-polynomial makes the nonzero canonical H
remain nonzero, and different canonical A's inject as well. For each
of the finitely many p dividing lc P, range B,d_i and the coefficients
of H over their p-adically compact primitive parameter sets, retaining
a p-unit among the d_i and a p-unit in H. Over Q_p the matrix has full
column rank in every limit, by the same graph argument, irrespective
of any weighted-degree drop. Its maximal-minor coefficient vector
therefore has p-adic norm bounded below by a fixed positive constant.
This bounds the p-part of the saturation index. For monic P the
injection already holds at all primes and I is saturated.

Let r=rank E_(W-d). By exact multiplicativity of substitution, T_W I
is the image of the lattice T_(W-d) E_(W-d) under *ordinary polynomial
multiplication by c Hloc* in the bounded Euclidean polynomial spaces
in u,v,w. The r-dimensional volume expansion of multiplication by a
nonzero polynomial Q is between c_W||Q||^r and C_W||Q||^r: on the unit
coefficient sphere it is a continuous positive function since no
nonzero polynomial has a nonzero annihilator. Thus
     
 covol(T_W I_sat) >= c_(P,W) |det T_(W-d)| ||Hloc||^r.              (4)

In the normalized coordinates every true point has |u|,|v|,|w|<=O(1),
so each evaluation functional on the target polynomial space has
bounded Euclidean norm O_W(1). It kills T_W I_sat. For any N=rank E_W-r
true points, evaluate representatives of an integral basis of E_W/I_sat;
the determinant is an integer (all representative polynomials have integer
coefficients). Their projections to the orthogonal complement of T_W I_sat
in the scaled Euclidean space have full parallelepiped volume exactly
|det T_W|/covol(T_W I_sat), since a basis of the saturated sublattice
extends to a basis of E_W. Restricting the true-point evaluation
functionals to that orthogonal complement and applying Hadamard bounds
the integer determinant above by
     
  C_(P,W) |det T_W| / (|det T_(W-d)| ||Hloc||^r).                  (5)

No arithmetic independence of three projected determinants and no
approximation of an individual coefficient of H was used.

For fixed d and W large, r=C W^3+O_d(W^2), C=1/54. In each total
weight layer s' the exponent a is fixed by s' mod 3; the number of
triples i+j+k=floor(s'/3) is binom(floor(s'/3)+2,2), and the mean
of any one of i,j,k is floor(s'/3)/3. Applied to the d layers between
W-d and W in (3), this gives
     
 log_n |det T_W/det T_(W-d)|
  = C W^3 (d/3) log_n(U^3 L^2/D) + O_d(W^2)+o_n(1),

with W fixed in the last limit. Polynomial height and degree bound
keep log_n||Hloc|| bounded above in absolute value if nonzero: a fixed
integer-coordinate expansion after (1) has only bounded products of
polynomial-height rational denominators if integer U,L are used
(rounding their scales to integers is harmless); use the finite
inverse change for an equivalent lower bound. Under (2), first take
W sufficiently large in terms of d,tau and the parameter caps; then
all determinants in (5) are smaller than one in absolute value.
The resulting integral relation is not a multiple of H on the graph:
its quotient class is nonzero, and the full rational space of
multiples of H in E_W is H E_(W-d) over Q. The latter assertion
follows from additivity of filtered degrees, since the associated
graded graph lc(P)x^3-d.k is again an integral domain. The original
surface and this independent relation meet in bounded-degree curves.
Choose a polynomial-height representative by minors on the original
integer monomials if an abstract saturated basis is not height
controlled. This proves the criterion.

## Coefficient-only H: the entire macroscopic slice has real thickness

Suppose H=H(k) is integer of degree m>0, so d=3m. The range of
(1) for u,v,w in a fixed expanded real cube contains, around the
coefficient triple of any true witness, a real 3-ball of radius
   c_P min(1, X^2 U/D)
(the center can move within the original bin; a fixed expansion
of the parameter cube is enough). Indeed a perturbation of each k_i
by this radius changes d.k by O(X^2U); the monotone inverse on the
high dyadic branch changes x by O(U) because |P'|~X^2 and U=o(X).
The transverse coordinates k2,k3 stay within O(L), as needed.
If there is no true point the count is zero to start with.

On any translate of a real radius-r ball, 0<r<=1, a nonzero integer
polynomial of degree m with some degree-m coefficient of absolute
value at least one has sup norm >=c_m r^m: translate and scale a
product subbox and apply fixed-degree equivalence of coefficient and
sup norms; translation leaves its top homogeneous coefficients unchanged.
Consequently
  ||Hloc|| >= c_(P,m) min(1,X^2U/D)^m
             >> n^(-(s+2sigma)m+o(1)).
This beats (U^3 L^2/D)^m=n^(-3sm+o(1)) by a fixed power if
sigma<s. It proves the stated coefficient-only exit independent
of the height, signature or direction of the top form.

The proof uses the actual high chart and coefficient integrality.
For a genuinely mixed H(x,k), the local graph is three-dimensional
in four-dimensional space and does not contain a true four-ball;
plugging the real thickness into a four-dimensional coefficient norm
argument in that case would be incorrect. The unexplained residual
is quantitative mixed-polynomial flatness, in addition to the other
unrestricted branches outside this balanced macro carrier model.

## A one-dimensional jet test for genuinely mixed components

Write H=sum_(i in I) x^i H_i(k), with I a nonempty subset of {0,1,2},
m_i=deg H_i, d=max(3m_i+i), N=sum_(i in I)(m_i+1), and
A=max_(i in I)(3i+m_i). Then (2) follows if
     
      A>N-1,       or       A=N-1 and d>N-1.                         (6)

This includes every canonical intrinsic factor of weighted degree
at most 6, hence every intrinsic affine or ordinary quadratic
hypersurface, even after taking factors on the graph. To see the last
claim about low degree: for d<=6 we have m0<=2, m1<=1, m2<=1 when
present. If m2=1 then A>=7 and N-1<=6; if m2=0 with 2 present,
A>=6 and N-1<=5. Without 2 the worst mixed profile (m0,m1)=(2,1)
has A=N-1=4<d=6; (1,0) likewise has A=3>N-1=2. A single coefficient
block is immediate (the constant case has no points). Weighted
degree is additive on the graph as above, so factors do not acquire
larger weighted degree.

To prove (6) fix an actual integral anchor (x*,k*) in the bin and
choose a bounded integer direction e for which |d.e|~D and for which
the leading homogeneous parts of every H_i are nonzero at e. This is
uniform for bounded degree: take the first component a sufficiently
large positive bounded offset so |d.e|~D throughout a fixed 3D integer
grid qualifying for the polynomial nonvanishing lemma; the grid sides
may each exceed the sum of the degrees. Then all the leading
coefficients H_(i,m_i)(e) are nonzero integers. On the continuous
line in the coefficient domain put
     
 k=k*+t e,  x=x*(1+z),
 t=[P(x*(1+z))-P(x*)]/(d.e)=T0 psi(z),  T0=x*^3/(d.e).

For |z|<=c U/x*, the other coordinates in (1) stay in a fixed
expanded cube, because t=O(X²U/D)=O(1), and the graph equality holds
exactly. Thus the sup on this line is bounded by O(||Hloc||).
Writing H_i(k*+t e)=sum_j b_ij t^j, we have |b_(i,m_i)|>=1.
The N polynomials
        (1+z)^i psi(z)^j,  i in I, 0<=j<=m_i
have a uniformly invertible jet matrix at z=0 using orders
0,...,N-1, for all sufficiently large x*. In the limit x* tends to
infinity, psi(z) tends coefficientwise to lc(P)((1+z)^3-1).
For each i the consecutive j's form a triangular change to the
distinct powers (1+z)^(i+3j), whose jet matrix is a Vandermonde
matrix in the distinct integers i+3j, using falling factorials.
Continuity proves the finite-parameter assertion and uniform inverse.
Except for this check, the a priori polynomial degree remains d, not
N-1. If its sup on the small interval |z|<=theta is S, all coefficients
through order N-1 have modulus O_d(S theta^(-(N-1))) by elementary
fixed-degree coefficient interpolation on the unit interval after scaling.
Hence the inverse jet estimate implies
     
 ||Hloc|| >> (U/X)^(N-1) max_(i in I) X^i (X³/D)^m_i.

At X~n² this becomes at least a constant times
n^(-s(N-1)) L^(A-(N-1)); using X>=n^(2-sigma) costs only
n^O_d(sigma), so take sigma sufficiently smaller than s relative
to the bounded degrees. The two alternatives in (6) both beat the
required n^(-sd) with a fixed power. Sparse large coefficients can
sharpen this test further. Note d>=N-1 always, since the N distinct
exponents i+3j are between 0 and d.

## The monic root-graph cubic x=C(k)

Another low-complexity case not paid by (6) alone is the intrinsic
graph x=C(k), with C a degree-three integer polynomial. Suppose (2)
fails, in the sense that ||Hloc||<=E=n^(-9s+tau), for a tiny fixed
tau much smaller than s. This upper envelope is what is used below,
even if the actual norm is much smaller. Use a witness as center.
The continuous coefficient graph domain over the short bin contains
a rectangular box of longitudinal width c w, w~X²U/D, and tangential
width c L in *two* orthogonal directions normal to d. In an enlarged
parameter cube in (1), choose c fixed small and use |P'|~X²; all spans
and any shifts from the initially chosen center remain bounded.
On this box C(k) differs by at most O(E) from phi(B+d.k), phi the
real inverse on the high cubic branch. Replacing the latter by its
degree-three Taylor polynomial along d costs
O_P(D^4 w^4/X^11)=O_P(U^4/X^3)=n^(-2/3-4s+O(sigma)), negligible
relative to E. Its third normalized tensor is a scalar multiple of
the third tensor power of the unit vector d/|d|, of norm
O_P(D^3/X^8)=n^O(sigma). Differentiate the polynomial comparison
on this rescaled rectangular box. The norms of all three-linear
tensor components with at least one unit tangential argument and
two arbitrary unit arguments are O(E/(L w²)), since w<=L.
The total tensor norm of the integer polynomial C is O(n^O(sigma)
+E/w³)=n^O(sigma).

Thus the nine integer row vectors of third partial derivatives lie
within O(E/(L w²)) of the same real line R d and have norms at most
n^O(sigma). The cross product of any two is an integer vector of norm
<1, hence zero. At least one row is nonzero as deg C=3. All rows are
multiples of a primitive integer vector b of size n^O(sigma); by
taking a nonzero row, dist(b,R d)<=O(E/(Lw²)). It is not essential
to invoke the full symmetric rank-one tensor identity. On the original
bin the length of the range of the integer label b.k is at most
O(|b|w+L dist(b,R d))<1 when sigma and tau are sufficiently small
relative to s. Hence all actual coefficients are on one affine plane.
The planar-lattice/determinant exit of the previous note applies.
This uses the coefficient of x equal to 1 (a subpower coefficient
can also be allowed with the corresponding margins); it is not an
assertion for every high-denominator rational root graph.

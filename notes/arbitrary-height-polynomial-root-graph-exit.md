# All bounded-degree rational polynomial root graphs on the balanced macro branch

In the balanced macro/high-root/short-bin setting above, take any
nonzero integer a of polynomial height, any integer C(k) of fixed
degree m and polynomial height, and consider the surface
         
                      a x=C(k).
         
Together with the true equation P(x)=B+d.k and the coefficient
box of size L~n^(2/3), it costs O(n^(1/3-c)) roots per short bin
U=n^(4/3-s) with a fixed margin sufficient to sum the bins. Constants
and the needed separation between sigma and s may depend on m.
This conclusion uses the local norm exit if the component generator
is ax-C. The statement below is directly for that intrinsic
irreducible component. If the displayed polynomial is reducible on
the graph one must select the actual component when invoking the
saturated determinant; for merely containing graphs without this
irreducibility qualification, the small-norm argument itself remains
valid, but a large norm for a reducible product is not a certificate
for every factor. The scalar theorem is still open.

For degree <=2 the preceding jet test applies. Assume now m>=3
and set d=3m. We may assume ||Hloc||<=E=n^(-3ms+tau), where
tau>0 is sufficiently small relative to s; otherwise the preceding
saturated determinant already supplies bounded curves. Write X for
the actual dyadic root scale and w=X^2 U/D with D~n^(16/3). All
power displays below allow losses O_m(sigma+tau+eta), chosen smaller
than the relevant fixed multiples of s.

## 1. Top tensor and the number of integer labels

The one-dimensional jet bound with the two blocks m0=m,m1=0
gives |a| X(U/X)^(m+1) << E. Hence on the continuous coefficient
box of tangential widths cL and longitudinal width cw, inside the
local graph chart, the Taylor polynomial of degree m of
a phi(B+d.k) along the longitudinal coordinate approximates C(k)
to error O_m(E). Indeed the inverse derivatives of the fixed cubic on
the high branch satisfy |phi^(r)|<<_r X^(1-3r); the (m+1)-st Taylor
remainder is << |a| X(U/X)^(m+1). The actual m-th derivative tensor
of phi has size << D^m/X^(3m-1) and is a rank-one tensor in direction d.
For an integer derivative-row vector of C's constant m-th tensor
(fix m-1 Cartesian coordinate indices), the distance to R d
is therefore << E/(L w^(m-1)): apply bounded-degree derivative
bounds to the comparison polynomial on the rectangular box, with
one tangential and m-1 arbitrary unit derivatives. Each row has norm
           
 << |a| D^m/X^(3m-1) + E/w^m
 << L n^(-s(2m-1)+O_m(sigma+tau)).
           
The last inequality follows from the jet estimate, X~L^3 n^O(sigma)
and D~L^8. Each two rows have integer cross product of norm strictly
less than one for large n: multiply the row length by the transverse
error, using w=n^(-s+O(sigma)) and E=n^(-3ms+tau). Thus all rows
are parallel to one primitive integer vector b. By symmetry the
nonzero top form of C is c(b.k)^m. Indeed an m-linear symmetric
tensor whose contractions on one unit tangent to b all vanish is
a scalar multiple of b to the m-th tensor power. The coefficient c
is an integer: (b.k)^m is primitive by Gauss's lemma and C_m integral.
We obtain
           
 |b| << L^(1/m) n^(-s(2-1/m)+O_m(sigma+tau)),
 dist(b,R d) << E/(L w^(m-1)).
           
The integer label b.k of any true point hence has at most
           
 J << 1+L^(1/m)n^(-s(3-1/m)+O_m(sigma+tau))                     (1)
           
possible values in the whole root bin. Here the longitudinal width is
O(w), and the tangential part contributes O(L dist(b,R d))=o(1).
If b is parallel to d, each label fixes the cubic score, immediately
giving O(1) real roots per label.

## 2. A cubic coefficient-plane image costs only n^eta, not L^(1/3)

Fix a label b.k=s0 and now assume b,d independent. On its
coefficient plane use z=B+d.k as a nonconstant affine coordinate.
The intersection with the true graph projects to curves (or points):
P(C(k)/a)-B-d.k cannot vanish identically on this plane, by
the respective degrees of a nonconstant cubic of a polynomial versus
a nonconstant linear form. Every nonconstant-root curve component
is rationally identified with its coefficient image since x=C(k)/a.
The coordinate x is regular on the affine curve, and the pole-degree
of z=P(x) is 3 deg(x), at most the image degree e. A generic
coefficient linear form has pole degree e on the normalization,
and its pole divisor dominates that of a fixed linear form. Thus e>=3.
Components with bounded many x need no further work: each distinct
constant x counts just one root, regardless of presentations.

For e=3 there is an equality in this pole inequality. The function x
has degree one on the normalization, hence is a parameter. The affine
coefficient functions k_i are polynomials in x of degrees <=3:
all their poles are at the sole infinity of x and the total generic
pole order is 3. In the coefficient plane take the additional affine
linear coordinate y independent of z, and subtract a scalar multiple
of z to make y(x) of degree <=2. If y is quadratic, replace x by
u=x+c so y is affine in u^2. Then
   Qbar[y,P(x)] = Qbar[u²,u(c3 u²+c1)]
up to subtracting the even part of P, with c3 nonzero. The odd part
of every element has its u-coefficient divisible in Qbar[u²] by
c3 u²+c1. It cannot contain u, whereas x=C(k)/a belongs to this
coordinate algebra. Constant y would make the plane image a line.
Consequently y(x) is linear. All coefficient coordinates are thus of
the form
               k_i(x)=lambda_i P(x)+mu_i x+nu_i,
with at least one lambda_i nonzero. For Q-defined components the
coefficients are rational, since x is a rational coordinate and the
functions are defined over Q. Non-Q components have boundedly many
rational points in conjugate intersections. Coefficient heights are
polynomial, either by bounded elimination or by interpolating each
coordinate from four distinct actual rational x's; fewer roots
are already harmless.

Split into the O(n^eta) complete APs x=r+Hz on which all three
coordinate polynomials are integer-valued as in the earlier exact
p-adic ball lemma. For a nonzero lambda_i, the cubic leading
coefficient gives |lambda_i lc(P) H^3|>=1/6 by third finite
differences on all integers. H>O(U) already gives O(1) roots.
Otherwise, for three distinct integer arguments z_j in the bin
the second divided difference of k_i(r+Hz) on these arguments equals
           
   lambda_i H^2 [p2+p3(x1+x2+x3)] ,
           
where p2,p3 are the coefficients of P. It has absolute value
>>_P X/H >= c X/U >> L since sigma<s. On the other hand the same
second divided difference is a sum of three terms with denominators
products of nonzero integer differences and numerators of size
O(L), after subtracting the center of the coefficient interval.
This is a contradiction. Thus each degree-3 component has at most
O(n^eta) roots on the label, uniformly in s0,a and in all slopes.

All degrees e>=4 can be counted by the usual plane square-box
Bombieri--Pila estimate O(n^eta L^(1/e)). Delete a coefficient
coordinate with nonzero b-coordinate to realize the plane as an
affine bijection over Q with the other two variables; both are
original integral coordinates of size L, and the affine change
preserves degree. This estimate applies to each bounded-degree
absolutely irreducible component, with bounded intersections of
distinct conjugates as above.

## 3. Cubic graph, all denominators: no hidden quartic/quintic branches

For m=3 the top c(b.k)^3 is constant after fixing the label,
so C restricts to a plane polynomial of degree at most two.
Choose as second affine coordinate y an original integer coefficient
coordinate independent of z on the plane; it has polynomial height
at all actual points. Up to a harmless constant translation in P,
write the restricted polynomial
           
 C_2(z,y)=A y²+(B1 z+C1)y+D2 z²+D1 z+D0.
           
If A!=0, in coordinates (x,y) substitute z=P(x). Completing
the square in y gives as discriminant
  alpha P(x)^2 + beta P(x)+gamma+4 A a x.
This cannot be a square in C[x], and hence cannot be a square in
C(x). For alpha!=0, subtract
(sqrt(alpha)P(x)+beta/(2 sqrt(alpha)))²; the remaining polynomial
has degree one with nonzero linear coefficient. Two distinct
squares with degree-three square roots of matching leading sign
cannot differ by a nonzero polynomial of degree one. For alpha=0
the degree is three or one, both odd. Thus the curve is absolutely
irreducible in (x,y). Eliminating x returns the irreducible
coefficient-plane equation P(C_2(z,y)/a)-z: the two coordinate
rings are isomorphic through x=C_2/a, z=P(x). If C_2 is genuinely
quadratic its degree is six, so the per-label cost is O(n^eta L^(1/6)).

If A=0, B1!=0, the y-coordinate is instead the rational function
 (a x-D2 P(x)^2-D1 P(x)-D0)/(B1 P(x)+C1).
Modulo its cubic denominator its numerator is congruent up to
nonzero constant to a x-constant. Their gcd has degree at most one;
the reduced denominator is nonconstant. The bounded-height
integer-resultant divisibility argument gives O(n^eta) possible
integer x for which y is integral. Zeros of the original denominator
are only O(1) additional roots. If A=B1=0 but C1!=0, the graph
is a polynomial in (x,y) and is irreducible. A true quadratic
D2!=0 again gives a degree-six coefficient image. If C1=0 as
well, a x=D2 P(x)^2+D1 P(x)+D0 pins finitely many x. Finally, a
genuinely affine C_2 gives only constant x or a cubic image,
already paid in section 2. Thus the uniform cost in the m=3
case is O(n^eta(1+L^(1/6))) per label, rather than the generic
L^(1/3). This proof does not require first showing that the
quadratic term depends solely on the label.

## 4. Summation and scope

For m=3 multiply (1) by L^(1/6): the worst L-power is 1/2 and
the extra saving in n is -8s/3, more than the +s number-of-bins
loss. For m=4 and 5 the degree-three exception of section 2 is
subpower; all higher degrees cost at most L^(1/4), and
1/m+1/4<=1/2 with room (or the extra (1) margin at equality).
For m>=6 the merely generic L^(1/3) bound already gives
1/m+1/3<=1/2, with the same strict n^(-s(3-1/m)) margin at m=6.
Here L^(1/2)=n^(1/3), and the total number of bins is O(n^(2/3+s)).
Choose tau,sigma,eta sufficiently small relative to fixed s and m.
The resulting sum saves a fixed power. This closes this entire
bounded-degree graph class, not all mixed algebraic surfaces and
not the unrestricted n^5 moment.

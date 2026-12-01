# Fixed score-unit regular square cells in a large-centroid degree-nine chart

Let \(C\) be an integral degree-nine large-centroid one-place pure
triple-score curve on the score surface
\[
 F=4z^3+s(3t^2+s^2)-4L=0.
\]
Thus \(C\) is a complete intersection with an independent cubic
section \(\Phi=\alpha s^3+Q_2(s,z)+a t^2+(b s+c z+d)t\), where
the affine \(Q_2\) has degree at most two. Here the pole pattern
is \((6,8,9)\); see
[the actual affine section](one-place-elliptic-degree-nine-poles-and-cyclic-cut.md).
All coordinates considered have absolute value \(O(M)\).

For each fixed prime \(p\gg M^{1/4}\) and fixed actual source in
the chart with \(s,t,z\) units modulo \(p\), assume also that the
actual signed roots and the exact score \(L\) are \(p\)-units.
Then the whole true
coordinatewise \(p^2\)-residue cell in \(C\) has \(O(1)\) integral
points. This holds even if the normalization or the section has
bad reduction at \(p\), and imposes no coefficient-height
hypothesis. Away from a fixed finite prime set, the same proof
works at \(p\gg M^{2/9+\epsilon}\) for each fixed \(\epsilon>0\).
It is not a bound after summing over arbitrary freely varying
primes.

## 1. The reduction section has local multiplicity at most four

Rescale the coefficients of \(\Phi\) so they are integral and
primitive over \(\mathbb Z_p\), including at genuinely bad
primes of \(C\). We need only its restriction to \(F=0\).
At a residue point with all three coordinates units, this surface
is smooth and \(t\) is an integral analytic function of \(s,z\)
since \(\partial_tF=6st\) is a unit for \(p>3\).
Work first in the residue field and scale the source \(s\) to 1.
Write \(t=T,z=Z\) at the source, with \(T,Z\) units. For translated
variables \(u,v\), the local formal functions are
\[
  s=1+u,\quad z=Z+v,\qquad
  R=t^2=\frac{4Z^3+3T^2+1-4(Z+v)^3-(1+u)^3}{3(1+u)},
  \quad t=T\left(1+\frac{R-T^2}{T^2}\right)^{1/2}.
\]
Terms of total degree at most two from \(Q_2\) can absorb
arbitrary such jets but nothing in degrees three and four.
Make a matrix with the nine coefficient rows of degrees three
and four of
\[
                  s^3,\quad R,\quad t,\quad u t,\quad v t .
\]
Within each degree \(n\), order rows by \(u\)-exponent from \(0\)
to \(n\), and index from \(0\). Use the seven maximal minors
from the following row sets. The no-common-zero statement below
is on the stated observed-unit locus, outside a fixed finite
set of rational primes:
\[
  (0,1,2,3,4),\ (0,1,2,3,5),\ (0,1,2,3,6),\
  (0,1,2,3,7),\ (0,1,2,3,8),\ (0,1,3,4,5),\ (0,1,3,4,6).
\]
For an exact certificate, expand the displayed functions by
the degree-four truncation of the geometric and binomial series.
Clear the denominators \(2,3,T\) and the monomial factors in
\(T,Z\) of each minor. Each resulting polynomial \(f_j\) is
in \(U=T^2,V=Z^3\). The rational Gröbner basis check is
\[
 \operatorname{GB}_{\mathbb Q}\big(f_1,\ldots,f_7,\,R_0UV(U-1)(3U+4V+1)-1\big)
                                   =[1].
\]
The linked checker computes this identity over exact rationals,
not from finite-field samples. Clearing denominators in the
ideal relation gives a fixed nonzero integer, so the assertion
survives outside its finitely many prime divisors, together
with 2 and 3. We need no explicit bad list since \(p\) grows
as a power of \(M\). The two extra inverted factors here are
truthful: \(T^2=1\) would make one of \((s+t)/2,(s-t)/2\)
vanish modulo \(p\), and \(3T^2+4Z^3+1=4L/s^3\) is a unit by
hypothesis.

Thus the five higher coefficient columns are independent
at every such point. If the reduction of \(\Phi\) vanished to
order five, their coefficients would all be zero. The remaining
degree-two polynomial \(Q_2\) would have zero entire translated
jet and be zero too, contrary to primitivity. In particular
the reduction is not identically zero in this surface chart,
and its local order \(\mu\) is between one and four.

## 2. Weierstrass division gives a uniform determinant gain

Now work over \(\mathbb Z_p\), using the true source, not just
its reduction, as the origin in the two surface coordinates.
Solve the score for \(t\) by the integral formal implicit
function theorem at this true source, using \(\partial_tF\)
a unit. For an actual partner congruent modulo \(p^2\), its
\(t\) is the unique root congruent to the source branch modulo
\(p\), and therefore given by that power series. Every
translated coordinate of the surface chart is in \(p^2\mathbb Z_p\).

A linear unimodular change of the two local variables \(u,v\)
makes the first nonzero homogeneous term of the reduced
section have nonzero coefficient \(v^\mu\): the homogeneous
polynomial is nonzero of degree \(\mu\le4\), and \(p>4\).
The formal series defining the lifted section then has exact
order \(\mu\) in \(v\) after reduction by \((p,u)\).
Formal Weierstrass preparation and division over the complete
local ring \(\mathbb Z_p[[u]]\) fixes a remainder representation
for each local restriction of a physical integer monomial:
\[
                   \sum_{j=0}^{\mu-1} G_j(u)v^j,\qquad
                                     G_j\in\mathbb Z_p[[u]].
\]
The representation agrees on the lifted section. All series
converge at each actual cell point because \(u,v\in p^2\mathbb Z_p\).
In particular the determinant with \(h\) cell points as rows
and \(h\) such monomials as columns has valuation at least
\[
               2\sum_{i=0}^{h-1}\left\lfloor i/\mu\right\rfloor
                              \ \ge\ h^2/\mu-O(h).
\]
Indeed truncate the univariate series at arbitrarily high
degree, expand the evaluation matrix by Cauchy–Binet, and
observe that a nonzero summand uses distinct monomials in the
basis \(u^iv^j\), \(j<\mu\). There are at most \(\mu\) at each
total degree, and their evaluation column has at least twice
that degree in valuation. Taking the limit preserves the bound.

Use a monomial basis of restrictions of physical affine
polynomials of degree \(\le m\), extending the basis in each
degree. The complete-intersection Hilbert polynomial gives
\(h=9m-9\) for \(m\ge6\), and the sum of chosen degrees is
\[
                (9/2)m^2+O(m)=h^2/18+O(h).
\]
Consequently the integer determinant has absolute value at
most \(O_m(M^{h^2/18+O(h)})\). At \(p\gg M^{1/4}\) its
divisibility lower bound when nonzero is at least
\(p^{h^2/4-O(h)}\), with leading exponent in \(M\) equal to
\(h^2/16>h^2/18\). Fix a sufficiently large absolute \(m\)
and then \(M\) large. All these determinants must vanish.
Similarly any prime band of fixed exponent greater than \(2/9\)
has the same conclusion by taking \(m\) sufficiently large.

Therefore a nontrivial linear combination of the independent
monomial basis vanishes at all cell points. It does not vanish
identically on \(C\), so Bézout bounds the number by \(9m=O(1)\).
This argument uses physical coordinates directly, including
singular affine points if present. The only \(p\)-good
requirements are the observed unit conditions at the chosen actual
source and on \(L\), not good normalization or good reduction of
the chart.

## 3. What can be charged

After fixing a genuine source and choosing one of its boundedly
many curves off the usual
[incidence-exceptional locus](one-place-elliptic-triple-incidence.md),
every regular prime attached by a nonzero polynomial-height
integer (depending on that source and curve) costs \(O(1)\)
partners. This includes the score-unit members of the fixed list of chart-bad primes
once attached by a nonzero chart discriminant/denominator factor.
The standard \(O(n^2)\) exceptional-source budget can be used
as before, without asserting that every pair chooses this chart.
The still-unattached good native primes cannot be summed over
by this fixed-cell bound alone. At \(p\mid L\), the reduced score
surface is a cone. The quartic jet statement genuinely fails for
its homogeneous osculating conic sections; the fixed-prime
bound for those singular residue cells is not asserted here.

[Exact characteristic-zero jet rank check](../experiments/sheared_degree_nine_local_jet_rank.py).

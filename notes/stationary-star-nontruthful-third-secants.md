# A real stationary star need not provide a truthful third secant

For pure cubes, two exact six-distinct hexagons can have the
same real \(x,y,a\) and the same \(p,q\), while their subtracted
six-root hexagon is also fully regular. All three retain
genuine exact-depth-two \(q\)-matchings, but none of the
three native \(q\)-matched secants has its third affine
parameter in \(q^2\mathbb Z\). This is a finite exact
obstruction to a deterministic collinear extraction from
such a star. The rational tangent step can increase height;
it is **not** an asymptotic example at critical \(q\)-scale,
nor a lower bound for an averaged count.

## 1. The score-preserving perturbation

Start with the [real two-anchor pure-cube family](anchored-deep-third-length-and-sharp-fibre.md):
\[
 (x,a,b)=(Xs,Ys+243u,Zs+1600u),\qquad
 (c,y,d)=(Xs+1587u,Ys,Zs+484u)
\]
with \(X=3078657,Y=3700033,Z=3239964\).
Here \(W=x^3+a^3-y^3=c^3+d^3-b^3>0\) in the
small positive \(u/s\) interval used there. Take \(p=19\)
as in the family, and a good \(q>7\) with \(q^2\parallel u\).
There are three distinct own \(p\)-rows and three distinct
unit \(q\) derivatives. As noted below, the original secant
has its third parameter a \(q\)-adic unit.

Put \(R=(c,d,b)\) and use the signed cubic \(F(Z,U,V)=Z^3+U^3-V^3\).
For a rational tangent direction \(v=(v_1,v_2,v_3)\), with
\(c^2v_1+d^2v_2-b^2v_3=0\), set
\[
 B=3(cv_1^2+dv_2^2-bv_3^2),\qquad
 A=v_1^3+v_2^3-v_3^3 .
\]
When \(A\ne0\), the third intersection on the tangent line is
\(R'=R+\sigma v\), \(\sigma=-B/A\), and \(F(R')=W\) exactly.

No tangent direction has \(A=B=0\) over a characteristic-zero
field. In the signed coordinates \(R=(c,d,-b)\), divide the
direction components by the nonzero corresponding \(R_j\).
The resulting \(t_j\) would satisfy
\(\sum R_j^3 t_j^m=0\) for \(m=1,2,3\). Grouping distinct
nonzero \(t_j\)'s and applying Vandermonde shows each group
has zero total weight. A group of one is impossible, a group
of two would require two equal opposite magnitudes among
\(c,d,-b\), and a group of three would give \(W=0\).
Thus there would be no nonzero direction. In particular
real isotropic directions of \(B\) on the tangent plane
have nonzero \(A\). Their existence follows from the
determinant \(-cd W/b^3<0\) of the quadratic form
\(B/3\) after eliminating \(v_3\). Take a nearby real
direction, not isotropic, so \(R'\) is as close to \(R\)
as desired but different. Avoid the finitely many directions
whose components vanish, or for which the perturbed
ordinary/square subtotal is unchanged. For the ordinary
subtotal, the exceptional direction is the vanishing
of a nonzero linear form on the tangent plane. For
the square subtotal, use that the signed square gradient
at \(R\) is not proportional to the cubic gradient;
a real isotropic line with its directional derivative
nonzero has nonzero square change in a punctured neighbor.
The two isotropic tangent lines are distinct, so at least
one has that directional derivative nonzero.

## 2. Obtaining a new q-row, not merely perturbing within the old row

Let \(h=q^2\), \(\delta=(d-b)/h\), a \(q\)-unit. Take the
local tangent direction
\[
 v=\left(ht,1,\frac{c^2ht+d^2}{b^2}\right)
\]
and put \(D(t)=2\delta/b+(c^2/b^2)t\).
At \(q\), reduction after cancellation of \(h\) gives
\[
 \frac{B}{3h}\equiv -3\delta-\frac{2c^2}{b}t,\qquad
 \frac{A}{3h}\equiv-D(t),\qquad
 \sigma(t)\equiv -\frac{3\delta+2(c^2/b)t}{D(t)}\pmod q .
 \tag{1}
\]
The last expression is a nonconstant fractional linear
map, since \(bc\delta\) is a unit. Where \(D(t)\ne0\),
\(\sigma\) is \(q\)-integral, and for
\(R'=(c',d',b')\) the true residues give
\[
 \begin{aligned}
 c'&\equiv c\pmod{q^2},&
 d'&\equiv b'\equiv b+\sigma(t)\pmod q,\\
 (c'-c)/q^2&\equiv \sigma(t)t\pmod q,&
 (d'-b')/q^2&\equiv\delta-\sigma(t)D(t)
                  =4\delta+2(c^2/b)t\pmod q .
 \end{aligned}
\]
Also \(d'\equiv b'\pmod{q^2}\).
The last expression is nonzero off the pole. Thus one can
choose a new third derivative, avoid the finitely many
residues where either \(c'-c\) or \(c'-x\) has depth above
two, and keep the other exact contacts. These are
fixed-degree excluded conditions; over sufficiently large
allowed \(q\) they leave admissible \(t\).

Independently at the own prime, apply the same calculation
with \(c,d\) interchanged and \(h=p^{v_p(c-b)}\). This
uses the genuine collapse \(c\equiv b\pmod p\).
A local direction with second component \(ht\) and first
component \(1\) has \(d'\equiv d\pmod p\), while \(c',b'\)
share a freely varying regular own row modulo \(p\).
Choose it distinct from the old own rows.
The real and these two nonempty \(p\)- and \(q\)-adic open
conditions on the rational projective tangent line are
compatible by weak approximation. One can implement this
by an ordinary CRT for the numerator of a rational
parameter, then enlarge a denominator coprime to the
local moduli to meet the real interval; an initially
necessary fixed \(p\)-power in the denominator is harmless.
In particular all three coordinates of \(R'\) are locally
integral at both marking primes. Clear their denominators
with one factor coprime to \(pq\), scaling all nine roots.
This preserves the exact homogeneous cubic equalities,
the valuation conditions, and the row separations.

The two original triples of positive/negative roots and
their subtracted exact output, in genuine \(q^2\) order, are
\[
 (x,a,b)\ ;\ (c,y,d),\qquad
 (x,a,b')\ ;\ (c',y,d'),\qquad
 (b,c',d')\ ;\ (d,c,b').
\]
The third pair's own \(p\)-matching is
\((b,c),(c',b'),(d',d)\). This is exactly the regular
[stationary-star subtraction](stationary-score-triangle-derivative-rank.md),
with both p and q row conditions retained.

## 3. All three third secants can fail

On the original \(q\)-matched secant, the primitive direction
is \(v=(529,-81,-372)\) with step \(g=3u\). For the all-positive
cubic form the directional coefficients are
\[
 A=96025600,\qquad B=4002508644678s+669026169u .
\]
For good \(q\), after omitting primes of the fixed constants
and using \(q\nmid s\), both coefficients are units. Thus its
third parameter \(-B/A-g\) is a \(q\)-adic unit.

For the perturbed original secant, use the difference
vector divided by \(h=q^2\) (which is primitive at \(q\))
for reduction modulo \(q\). At the parameter where
\(\sigma(t)=0\) its reduced source and direction are exactly
the old ones, so each of its \(A,B\) is a nonzero rational
function of \(t\) over \(\mathbb F_q\). Exclude their
finitely many zeros in addition to the other exclusions;
that secant also has \(q\)-unit third parameter.

For the subtracted output the normalized direction modulo
\(q\) is
\[
 (\delta,-\sigma(t)t,-\delta'),\qquad
 \delta'=4\delta+2(c^2/b)t.
\]
Its \(A\) at \(t=0\) equals \(-63\delta^3\ne0\bmod q\)
(although \(t=0\) itself will be excluded).
Its \(B\) at the zero of \(\sigma\) is
\(6b\delta^2\ne0\bmod q\).
Thus one can also keep these two coefficients \(q\)-units.
Replacing a direction normalized by \(h\) with the final
primitive integer direction changes the third parameter
only by a \(q\)-adic unit because each actual matched gap
is of exact depth two. Hence all three third parameters
fail \(q^2\)-divisibility.

The [deterministic exact check](../experiments/stationary_star_nontruthful_secant_checks.py)
uses one rational direction at \(p=19,q=101\).
It verifies three six-distinct positive exact equalities,
nonzero ordinary and square totals, distinct true own
rows, derivative-separated unit \(q\)-rows, exact depth two
on each of the nine marked contacts, and all three unit
third secant parameters after integral scaling.

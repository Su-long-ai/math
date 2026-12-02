# Mixed-degree shared-hub trigonal charts: rational closure and a finite-pole test

This is a chart exclusion on a true shared-hub strip, not an extraction
of charts from all remaining eighth-moment records. Work over \(\mathbb Q\)
in signed integral depressed coordinates with polynomial heights,
\(f(X)=X^3+\kappa X,\ \kappa\ne0\). A common chart \(C\) for the two
private target chords has function field of degree three over
\(\mathbb Q(z)\) and satisfies
\[
 f(X_i)+f(Y_i)=f(z)+k_i,\qquad i=1,2.
\]
The offsets are distinct, both pencils have smooth compactifications,
and both \(f(z)+k_i\) are irreducible. These are available cuts on
the relevant true source; see the
[section theorem](support-nonpure-cubic-pencil-sections.md) and
[irreducible pin cut](support-four-root-adaptive-chord-divisor.md).
All four target endpoints vary and all five moving physical
magnitudes are distinct in the designated private chart. A chart
may be assumed geometrically integral and defined over \(\mathbb Q\);
for bounded degree a distinct Galois conjugate would otherwise
intersect it at only boundedly many actual rational points.

Neither projected affine point can descend to \(\mathbb Q(z)\) by
the section theorem. Primality of the degree therefore means each
projection \((z,X_i,Y_i)\) generates the full common function field.
In particular their normalizations are the same smooth projective
curve, and projective degrees below concern their **birational**
images, not a multiple parametrization.

## 1. A rational projected image cannot support a growing private chart

If one projected image is rational (in particular, an irreducible
singular plane cubic), then the common normalization is
\(\mathbb P^1\), provided actual smooth rational points exist.
There are only boundedly many other points at fixed chart degree.
If the full affine chart has two or more places at infinity on
its normalization, the uniform bounded-degree integral
[denominator argument](support-triangular-rational-endpoint-chart.md)
gives \(n^{o(1)}\) integer hits **per chart**. One uses all five
coordinates, not only the projected rational image. Specifically
the integer evaluations of the homogeneous projective forms
force the denominator form to divide a fixed nonzero
polynomial-height resultant. With at least two distinct
geometric zeros of the denominator, a Thue equation, a
nonzero quadratic norm, or two linear factors give the
subpower bound uniformly. Bounded-degree coefficient height can
be recovered from enough actual samples as in the linked note.
This is sufficient to rule out a power-sized fan contained
in a single such chart, or a subpower chart menu per fan;
it does not give zero cost for an arbitrary collection of
isolated marks on different curves.

If there is just one place at infinity, it is rational.
Take it to infinity in the common parameter \(t\). All five
coordinate functions are then polynomials over \(\mathbb Q\)
and \(\deg z=3\). For either target put \(d=\max(\deg X,\deg Y)\).
If \(d>3\), the leading cubic terms cancel, both endpoints
have degree \(d\) and opposite leading coefficients, and the
nonzero sum \(S=X+Y\) has degree \(s<d\). The identity
\[
 4(f(z)+k)=S(S^2+3(X-Y)^2+4\kappa)
\]
then forces \(s+2d=9\). The only \(d>3\) is \(d=4,s=1\).
A rational root of \(S\) would give a rational root of
\(f(z)+k\), impossible. Thus \(d=3\). There cannot be two
degree-three target polynomials: their two nonzero leading
cubes would have sum equal to the nonzero leading cube of \(z\).
By exponent-three Fermat, just one has degree three, with
the same leading coefficient as \(z\). Label it \(X\).
If \(X=z\), then \(Y\) is constant and the physical endpoint
\(z\) is repeated. Otherwise coefficient degrees in
\(f(X)-f(z)=(X-z)(X^2+Xz+z^2+\kappa)\) give
\(X=z+\beta\) with \(\beta\ne0\) constant, and \(\deg Y=2\).

Completing the square now yields
\[
 f(Y)+3\beta (z+\beta/2)^2=C_0.
\]
A nonconstant rational parametrization forces this plane cubic
to be singular. At infinity the cubic is smooth (its quadratic
term in the other coordinate is nonzero), and affine singularity
means \(f(Y)-C_0\) has a repeated root \(r\). One has \(r\in\mathbb Q\)
because it is the unique repeated root, \(\kappa=-3r^2\), and
\[
 (Y-r)^2(Y+2r)=-3\beta(z+\beta/2)^2.
\]
Put \(v=(z+\beta/2)/(Y-r)\). The identity
\(Y=-2r-3\beta v^2\) shows \(v\) is a polynomial (no finite
poles) of degree one. Hence
\[
 z=-\beta/2-3r v-3\beta v^3.
\]
Both target columns give this shape for the **same** polynomial
\(z(t)\). Their affine-linear parameters differ by an affine
change. Comparison of the quadratic coefficients forces
this change to have zero translation. Then their constants
give the same \(\beta\). This repeats \(X=z+\beta\) across
the two targets, incompatible with actual privacy. Thus the
one-place rational case cannot occur, even with the top off
the chart. This also handles a rational image of higher
projective degree, provided the chart degrees stay bounded
for the multipole numerical assertion.

## 2. A smooth plane first image forces a primitive finite pole in a higher image

Suppose the first projected image is a smooth plane cubic.
Write \(D=(z)_\infty\) on the normalization. Since its
projection in \(z\) has degree three, \(D\) is exactly its
infinity hyperplane section (with multiplicity). No point
over \(D\) has its residue field containing a primitive cube
root \(\zeta\).

Here is the assertion about residues in detail. The infinity
line meets the fixed Fermat cubic \(E_\infty:X^3+Y^3+Z^3=0\).
A field of one closed point in this degree-three divisor can
contain \(\zeta\) only if it equals \(\mathbb Q(\zeta)\).
Over this quadratic field the Fermat cubic has just its nine
flexes. Indeed \(E_\infty(\mathbb Q)\) is finite by exponent-three
Fermat. With a rational flex as origin, multiplication of
two coordinates by \(\zeta\) is an order-three endomorphism
\(\alpha\); \(\alpha-\alpha^{-1}\) is nonzero and changes sign
under conjugation. The anti-invariant subgroup therefore maps
with finite kernel into the finite rational subgroup.
Any quadratic-field point is torsion after multiplication
by 2 and hence torsion. At the two split good primes 7 and
13 the Fermat curve has exactly nine points; prime-to-residue-
characteristic torsion injectivity bounds its whole quadratic-
field torsion by nine. These nine are its explicit flexes.
The two conjugate nonrational flexes in any quadratic pair
share the same zero coordinate. Their line is that coordinate
line. For \(Z=0\) this would lower the \(z\) projection degree;
for \(X=0\) or \(Y=0\) it would make a target endpoint constant
on the affine plane. Neither is allowed. Multiplicities cause
no issue since a quadratic closed point would already use
two of the three degrees.

Consider the second target \(X,Y\), set \(S=X+Y\ne0\),
and let \(m_Q\) be the multiplicity of \(D\) at \(Q\).
At \(Q\in D\) let \(d_Q\) be the maximum of the two pole
orders; it is at least \(m_Q\) since \(f(z)\) has pole order
\(3m_Q\). If \(d_Q=m_Q\), then \(S\) has pole order \(m_Q\):
cancellation in \(S\) would cancel both cubics at leading order.
For \(d_Q>m_Q\), both target pole orders equal \(d_Q\), and
their leading coefficient ratio must be \(-1\), since the
two cubes cancel and there is no primitive cube root in
the residue field. The factorization in §1 gives
\(\operatorname{ord}_Q S=2d_Q-3m_Q\).
At a finite pole \(Q\notin D\) with leading ratio \(-1\),
the same computation gives
\(\operatorname{ord}_Q S=2d_Q+\operatorname{ord}_Q(f(z)+k)\ge 2d_Q\).
Consequently if **every** finite pole had ratio \(-1\) (or
if there were no finite poles), set
\(E=\sum_Q(d_Q-m_Q)[Q]\) over \(D\) and all finite poles, with
\(m_Q=0\) at the latter. The divisor
\[
                \operatorname{div}(S)+D-2E
\]
is effective. Its degree gives \(2\deg E\le3\).
The second projective degree equals \(3+\deg E\), by the
common polar divisor of \(1,z,X,Y\) and birationality.
On the second smooth cubic surface the invariant Picard
rank is one by the section proof. Every rational curve
class there is a rational multiple of the hyperplane H;
its intersection with any geometric line shows the multiple
is an integer. Thus the **degree is divisible by three**,
and \(\deg E=0\). The second image then has degree three
and is planar (its invariant class is H). It is a smooth
plane cubic by the common genus, so the
[double-plane exclusions](support-double-plane-elliptic-three-covers.md)
and the [max-level moving-pair transfer](support-max-level-two-moving-line-transfer.md)
apply. Any genuinely higher second image therefore has
a finite pole with leading ratio \(-\zeta\) or \(-\zeta^2\).

## 3. Examples of thin denominators and a degree-six structural refinement

Trace of the three conjugates is the origin by the section
theorem. On a plane elliptic cubic a degree-three effective
divisor adds to the origin exactly when it is a line
section, using the rational flex. Thus the three points
of the generic second fibre lie on the unique rational
line \(a(z)X+b(z)Y+c(z)=0\), with polynomial coefficients
after clearing denominators and dividing their common
polynomial factor. At a finite value of \(z\) where the
line is not the infinity line, its unique infinity point
is defined over the residue field of that value.
A partial primitive finite pole therefore lies above
a **nonrational** finite value of \(z\) whose field
contains \(\zeta\). In particular all finite poles
above rational base values are either of ratio \(-1\)
or in fibres where the whole line is infinity.

If \(G=\gcd(a,b)\) is nonconstant, the whole-line infinity
fibres are thin: at actual integral \(z,X,Y\), the
polynomial \(G(z)\) divides a fixed multiple of \(c(z)\).
Since \(G,c\) are coprime over \(\mathbb Q\), an integral
Bézout identity gives a fixed divisor menu for \(G(z)\),
so \(n^{o(1)}\) possible actual rows per bounded-degree
chart of polynomial height. More generally, if a
bounded-degree nonconstant polynomial \(H\) in the first
affine plane coordinates vanishes on the first chart
only at actual poles of second coordinates, the affine
graph has no point with \(H=0\). The [arithmetic Nullstellensatz of Krick–Pardo–Sombra, Theorem 1](https://arxiv.org/abs/math/9911094)
gives a certificate of polynomial height for bounded degrees
and a polynomial-height graph definition, making \(H\) a unit off a fixed
polynomial-height denominator. The actual integer
evaluations of \(H\) are then signed divisors of a fixed
integer; Bézout bounds the remaining fibres. This includes
whole extra plane-line sections, not merely full \(z\)
fibres. It does not apply to two poles on a line whose
third intersection is an ordinary affine point.

A further thin class occurs when **both** second coordinates
factor through the same nonconstant \(u\in H^0(C,\mathcal
O(D))\), as rational functions of \(u\). Actual values of
\(u\) are fractions with a fixed polynomial-height
denominator, since \(1,z\) and any independent first
affine coordinate span this space. If one output has a
nonconstant reduced denominator, a univariate resultant
after substituting \(u=v/N\) gives the subpower divisor
bound in integer \(v\). If both outputs are polynomials,
then \(f(z)+k\) is polynomial in \(u\). Its pole degree
\(9\) forces \(\deg(u)=3\) (the first genus is one and
\(2\le\deg(u)\le3\)) and polynomial degree three.
The common polar divisor of \(u,z\) is \(D\).
Any output polynomial degree \(d>1\) would require leading
cancellation of the two degrees \(d\) and then \(2d+s=3\)
for a polynomial sum of degree \(s\ge0\), impossible.
Thus the second image would be planar, not higher.
These thin statements assume bounded degree and
polynomial-height chart data; they do not bound the
number of arbitrarily selected such charts at fixed fan.

In the smallest possible higher projective degree,
six, the second image has divisor class \(2H\) on its
smooth cubic surface, so is a complete intersection
with a rational quadric. Its generic elliptic fibre
intersects that quadric in the three moving points
and three residual points supported at the fixed
infinity base points \(O,P_\zeta,P_{\zeta^2}\).
The required primitive finite pole implies both
conjugate nonidentity base points occur; Galois
and degree leave one of each and the rational base
point. The quadric therefore contains the entire
base line \(Z=W=0\). Its moving trace line can be
written with \(\deg a,\deg b\le1,\ \deg c\le2\).
Outside the full-fibre cut the ratio \(a/b\) is a
nonconstant Möbius function, and there is exactly
one conjugate quadratic pair of primitive partial
finite base values. This structure does not by
itself pay such a pair.

## 4. An exact true higher projection, with its limitation

Use the two marked moving rows of the
[off-top non-pure fixture](support-double-plane-elliptic-three-covers.md):
\((t,z)=(25,493),(29,530)\), \(\kappa=50505\), the first
target as before, and the second point
\(P(t)=(16t,-9t)\) on \(f(X)+f(Y)=U(t)\), where
\(U(t)=3367t^3+353535t=f(z)-83274372\).
On this **same** varying elliptic curve replace its second
target by \([10]P(t)\) with the rational infinity flex
as origin. This gives rational second endpoint
functions on the common smooth genus-one chart;
the second level has not changed.
The exact doubling formula gives a pole at \(t=0\):
for \(x=16t,y=-9t\) use tangent direction
\((\kappa+243t^2,-\kappa-768t^2)\).
Its nonzero third parameter begins \(1/(75t)\);
after swapping coordinates (negation), the doubled
point tends to the origin at infinity with simple
formal parameter. The origin is a smooth point
of the fibre \(U=0\); multiplication by five in
its formal group has linear coefficient five,
so \([10]P\) still has a pole there. These \(t=0\)
places have finite \(z\), hence the new second
image has degree greater than three. Its function
field still cannot descend to \(\mathbb Q(z)\)
by the section theorem, as the specialization
is affine on the two true rows.

The exact chord-tangent recurrence verifies that
the two new signed pairs have opposite signs in
the original orientation, and their 17 underlying
physical magnitudes (only the actual hub repeats)
remain residue-, score-, and derivative-injective
at all five original primes \(263,599,197,1097,1051\).
After clearing one positive common denominator \(N\)
of 2048 bits, multiply all physical coordinates by
\(N\) and use \(\kappa'=N^2\kappa\). This yields
**integer** true top and moving roots, with all
original score shifts multiplied by \(N^3\);
the five primes are units on \(N\), so their exact
depth-one transverse marks are unchanged. It is
a finite geometric and marked obstruction, **not**
a counterexample on the primitive extremal source:
all scores share a factor \(N^3\), and the new
coordinates in fact rationally factor through the
single \(t\), the paid subclass of §3.

[Exact regression](../experiments/check_support_shared_hub_mixed_three_covers.py)
replays the true marked multiplication, local pole
coefficient, and Fermat residue point counts. No
general exclusion of partial primitive finite poles,
or arbitrary chart extraction, is asserted.

# Closed CRT paths on parabolas with a supplied transverse infinity direction

This is a bound for actual integer points of all parabolas with a
specified direction at infinity, not an assumption that points in
a general cubic fibre come from parabolas. It applies after the
[affine-line cut](rational-affine-cubic-line-square-mean.md), with
a stronger normalization for the marked closed branch.

Write
\[
 X_d:\ X_1^3+X_2^3-Y_1^3-Y_2^3=dT^3\quad(d\ne 0)
\]
in projective space. A *parabolic conic* is a geometrically integral
plane conic in \(X_d\), defined over \(\mathbb Q\), meeting \(T=0\)
at one point with multiplicity two. Let \(v\in\mathbb Z^4\) be a
specified primitive vector of polynomial height in \(M\) giving
that point \([v:0]\). Consider all such conics with at least one
positive four-distinct, line-free integral point in \([1,M]^4\).
Line-free here means on no rational projective line contained in
\(X_d\). No coefficient bounds for the conics are assumed.

For distinct odd primes \(p,q\), impose the true closed square
matchings on each counted point
\[
 p\mid X_1-Y_1,\ X_2-Y_2;\qquad
 q\mid X_1-Y_2,\ X_2-Y_1 .
\tag{1}
\]
Assume either that at each prime at least one of its two
corresponding coordinate differences of \(v\) is nonzero
modulo that prime, or that the signed leading ordinary defect
\(H_v=v_1+v_2-v_3-v_4\) is nonzero over \(\mathbb Z\).
Then the union of **all** the indicated conics contains at most
\[
  O_\eta\!\left(M^\eta\bigl(1+\sqrt{M/(pq)}\bigr)\right)
\tag{2}
\]
such actual line-free points at the specified \(d,p,q,v\). The
loss depends on the fixed polynomial height exponent for \(v\);
in particular \(v\) can be chosen after the full real outer block
and after the prime labels are known. This is not a claim that
such a direction is forced, nor that either sufficient condition
holds for all directions.

## 1. Counting the conics

Let \(C\) be one of the conics, \(\Pi\) its rational plane and
\(L\) its residual rational line in the plane cubic section.
The plane is not contained in the smooth cubic threefold:
the two transverse partial derivatives along any putative plane
are ternary quadratics with a common geometric zero, at which
all the other derivatives already vanish. The polynomial on
\(\Pi\) is thus nonzero and its irreducible conic factor leaves
exactly one rational line.

First \(L\) cannot be at infinity. The three rational lines on
the infinity Fermat cubic are the rational pairwise cancellation
lines (see [the rational-line classification](quadratic-directions-in-cubic-fibres.md#1-counting-rational-lines-without-an-integer-point)).
In signed coordinates, one of them has equations
\(z_1+z_2=z_3+z_4=0\), \(T=0\), up to permutation. An affine
plane through this line has the two pair sums fixed to \(h,k\).
Both are nonzero at any allowed point, since an opposite
signed pair would repeat an actual root and a same-sign pair
does not cancel. Along the infinity line the residual conic
therefore cuts out the rank-two binary form obtained from the
quadratic part of
\[
 z_1^3+(h-z_1)^3+z_3^3+(k-z_3)^3-d .
\]
It has two distinct roots over \(\mathbb C\), not a parabolic
double infinity point.

Write \(V=[v:0]\), and choose one actual line-free point \(x\)
on \(C\). If \(V\notin L\), the projective secant \(xV\) meets
\(C\) simply at \(x\) and \(V\), because its two points are
distinct and \(C\) is integral of degree two. Its third
intersection \(R\) with \(X_d\) belongs to \(L\), is distinct
from \(x,V\), and has polynomial rational height: restrict the
cubic to a basis \(x,V\) and remove its two known linear
factors. When \(R\) has at least three nonzero homogeneous
coordinates, the [finite directional-scheme height argument](quadratic-directions-in-cubic-fibres.md#5-a-target-scale-cut-for-pairs-on-a-common-rational-conic)
shows that the rational line \(L\) through \(R\) has
polynomial projective height (and hence polynomial-height
affine base and primitive direction). Otherwise \(R\) has
exactly two nonzero coordinates; there are only a bounded
number of such rational points on \(X_d\), by the diagonal
two-coordinate cube equation. For each one the fixed line
\(RV\) gives at most one possible actual \(x\) beyond \(R,V\),
since the section on this line has the three indicated
intersections and cannot vanish identically. We may count
those points directly. For each of the other \(L\)'s,
\(\Pi=\langle L,V\rangle\) is unique.

If \(V\in L\), then at \(V\) the section is singular as it
contains both conic and line, so its plane is contained in
the projective tangent hyperplane to \(X_d\) there. A rational
Fermat point \(V\) has either two or four nonzero coordinates:
one is impossible, and three are ruled out by Fermat's theorem
for exponent three. In the two-coordinate case the tangent
hyperplane requires a cancelling pair of signed coordinates
at \(x\), which is excluded. In the four-coordinate case the
line height argument applies directly at the polynomial-height
point \(V\). Its possible infinity lines \(B=\Pi\cap\{T=0\}\)
have triple cubic contact at \(V\), because \(L\) meets
infinity at \(V\) and \(C\) is tangent to \(B\) there.
In signed coordinates a tangent vector \(w\) for \(B\) must
satisfy \(\sum_i v_i^2 w_i=0\), \(\sum_i v_i w_i^2=0\).
The diagonal quadratic form \(\sum_i v_i w_i^2\) is
nondegenerate ambiently, and on \(v^\perp\) has radical
the isotropic vector \(v\). There are thus at most two
directions in the projective binary quotient
\(v^\perp/\langle v\rangle\), with bounded-height rational
roots when the directions are rational. The same argument
applies with signs explicitly in the actual coordinates.
For each \(L,B\) the plane is \(\langle L,B\rangle\),
since \(L\) is affine and \(B\) at infinity.

In all nonexceptional cases, the
[polynomial-height rational-line theorem at fixed \(d\)](quadratic-directions-in-cubic-fibres.md#1-counting-rational-lines-without-an-integer-point)
now supplies \(O_\eta(M^\eta)\) options for \(L\), and
for each \(L\) at most two conics. The plane and its
residual conic equation have polynomial-height rational
coefficients: construct the plane from bounded-size minors
and obtain the conic by dividing the restricted cubic
by the known linear factor. The directly counted sparse-third
points cost only \(O(1)\). If a conic has both kinds of
points, count the sparse-third points once and apply the
bounded-height argument to a remaining point.

## 2. True integer-valued quadratic progressions

Choose a polynomial-height integral linear functional \(U\)
on the affine coordinates, vanishing on \(v\), nonconstant
on the affine plane \(\Pi\). In affine plane coordinates
\(u=U(x),z\) with the \(z\)-direction \(v\), the quadratic
homogeneous part is a nonzero constant times \(u^2\), because
the conic has its one double infinity point on the
\(z\)-direction. The coefficient of the linear \(z\) term
is nonzero by geometric integrality. Consequently each
actual coordinate is the polynomial
\[
 X_i=a_i u^2+b_i u+c_i\quad(1\le i\le4),
 \qquad (a_i)_i=\lambda_0 v,\quad \lambda_0\ne0
\]
with rational polynomial-height coefficients, and actual
integral points have \(u\in\mathbb Z\).

The integrality of all four values restricts \(u\) to a
union of \(O_\eta(M^\eta)\) ordinary arithmetic progressions.
For one coordinate with numerator \(a u^2+b u+c\) and
positive denominator \(D\), criterion \(D\mid a u^2+b u+c\)
is linear if \(a=0\). Otherwise it is exactly
\[
 (2au+b)^2\equiv b^2-4ac \pmod {|4a|D}.
\tag{3}
\]
At a prime power, a square congruence is a union of at
most two residue progressions (four at 2): a zero target
gives one lower pitch; for a nonzero target of even
valuation \(2s\), divide the square variable by the
\(s\)-th prime power and use unit square roots at the
reduced modulus. Odd target valuation gives no roots.
Combining these progressions by CRT and pulling back the
linear map \(2au+b\) keeps a subpower number. Intersect
four such lists. All original moduli have polynomial
height, so the \(O_\eta(M^\eta)\) claim follows from the
divisor bound. This explicitly retains the large common
denominator cases, without assuming primitive parameters
for the integer points.

Write \(u=u_0+h j\) on one of these progressions. As a function
of \(j\in\mathbb Z\), all four coordinates are now
integer-valued quadratics, with leading vector \(\lambda v\).
An integer-valued quadratic has twice its leading
coefficient integral, by the second finite difference.
Since \(v\) is primitive, \(2\lambda\) is a nonzero integer.
All its coefficients have denominators dividing 2.
For each coordinate with \(v_i\ne0\), the condition
\(|X_i|\le M\) restricts \(j\) to at most two real intervals,
each of length \(\ll\sqrt{M/(|\lambda|\cdot |v_i|)}\), by
completing the square.

## 3. Exact savings from transverse axes or nonzero leading defect

For a marked prime \(r\in\{p,q\}\), reduce the two
matched-gap polynomials in \(j\) modulo \(r\) (their
coefficients have denominators dividing 2). If one
is not identically zero, the label restricts \(j\) to
at most two classes modulo \(r\). If both vanish
identically, their leading coefficients also vanish.
Under the transverse assumption this forces
\(r\mid 2\lambda\), shrinking the available interval
rather than selecting a class. Alternatively their
sum is the ordinary defect polynomial, so
\(r\mid 2\lambda H_v\), without any transversality.
Put \(B\) equal to the product of primes of the second
type and \(C_1\) equal to the product of the primes
of the first type. Thus \(B C_1=pq\). In the transverse
case \(B\mid 2\lambda\). In the nonzero \(H_v\) case,
\(B\mid 2\lambda H_v\ne0\) and
\(|H_v|\le4\max_i|v_i|\), which implies
\(|\lambda|\max_i|v_i|\ge B/8\).
Either argument gives interval length \(O(\sqrt{M/B})\).
The remaining \(j\)'s lie in at most four classes
modulo \(C_1\). This gives
\[
 O\!\left(1+\frac{\sqrt M}{\sqrt B\,C_1}\right)
       \ll 1+\sqrt{M/(pq)}.
\]
Combining with the subpower conic and progression counts
proves (2).

The same proof allows an additional coprime squarefree
modulus \(m\) with both crossed actual gaps divisible by
\(m\), replacing \(pq\) by \(pqm\). In the transverse
case require the stipulated direction difference condition
for every prime factor of \(m\) in its actual matching;
in the \(H_v\ne0\) case no condition is added. At most
\(2^{2+\omega(m)}\) combined classes occur, absorbed
by \(M^\eta\) at polynomial modulus height. The actual
coherent closed block has precisely these \(m\)-edges.

For balanced \(p\asymp q\) there is also a useful
one-axis refinement even if \(H_v=0\). If any marked
gap polynomial at either prime is nonzero modulo its
prime, then that one residue restriction already gives
\(O(1+\sqrt M/\min(p,q))\) at every progression. If
both pairs of gap polynomials vanish identically and
one axis is transverse, its prime divides \(2\lambda\).
The same savings hold unless the other axis agrees on
both matched infinity differences **over the integers**:
if it only agrees modulo its prime, its nonzero
difference forces \(\max_i|v_i|\) to be at least half
that prime, and the quadratic coefficient size has
both prime factors as a lower bound up to a constant.
The case where neither axis is transverse and \(H_v=0\),
or where a whole matching is exactly parallel to \(v\)
and both local gap polynomials give identities, is not
asserted closed by this refinement.

## 4. The closed-path normalization and limitations

At \(n=|A|\asymp\sqrt M\), in the balanced coherent marked
branch \(p,q\asymp P_0=n^{1/2+\delta/8}\), \(m\asymp n^\kappa\),
each actual outer block of exact nonzero score \(d\) has
subpower many possible \(p,q,m\): \(pq\mid d\) on a closed
path, and \(m\mid d\) from the outer actual strides.
For each outer block and label triple one can give
any list of at most \(J\) bounded-height directions.
Estimate (2) gives a total cost
\[
     O_\eta\bigl(M^\eta J n^4(1+\sqrt M/P_0)\bigr)
        \ll M^\eta J n^5/P_0.
\]
At an assumed excess \(T\ge n^{5+\delta}\), this is
negligible versus the
[balanced coherent lower \(T/(P_0 n^{2\kappa})\)](coherent-third-modulus-crt-path.md)
up to logarithms when \(J\le n^{\delta-2\kappa-\xi}\)
for a fixed \(\xi>0\) and the usual small auxiliary
exponents. Using \(pqm\) in (2) instead gives
\(O_\eta(M^\eta J n^5/(P_0 n^{\kappa/2}))\) and permits
\(J\le n^{\delta-3\kappa/2-\xi}\). Thus even a growing
adaptive list of parabolic directions of the stated type cannot account
for a dominant closed subcount. The result uses real
height and integrality in addition to residue geometry;
it is neither a finite-field model nor a theorem on
a supplied integer parametrization only.

No analogous pruning of the **open** varying-\(q\) sum
follows, since \(q\) need not divide the outer \(d\).
There is also no claim that a general closed path lies
on a rational conic, that a short list of its directions
can be supplied, or that a direction with zero leading ordinary
signed defect meets the transverse tests.

See the [uniform constant-ordinary-defect classification](constant-ordinary-defect-parabolic-square-mean.md) for the stronger cut with no prescribed curve or leading direction.

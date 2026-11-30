# Low-height true even degree-nine charts: all regular square contacts

This is a full shared-chart sixth-scale cut in a concrete
coefficient-height window. It handles opposite real and local
profiles and source-attached exceptional primes. The genuine
contact coefficient may vary freely in this height window.
No low-height conclusion is asserted for the unrestricted
family.

Use the canonical rational even-\(t\) chart of the
[degree-nine quotient](even-degree-nine-integral-parameter-square-contact.md):
\[
 s=S(u),\quad z=Z(u),\quad t^2=P_9(u)=V(u)^2W(u),\qquad
 4Z^3+S(3P_9+S^2)=4L .
\]
The canonical rational polynomials \(S,Z\) have degrees \(3,4\);
\(P_9\) has degree \(9\). The geometric elliptic normalization
is immersed in the affine chart. Keep actual ordered signed
roots with \(|s|,|z|,|t|\ll M\); \(q\gg M^{1/4}\) is a genuine
regular native prime. In particular \(s,t\) are \(q\)-units
because the two flex-coordinate derivatives \(3x^2,3y^2\) are
distinct modulo \(q\). All corresponding actual root gaps are
multiples of \(q^2\), so this also holds for \(s,z,t\) differences.

**Height assumption.** One may allow **any** common integer scale
\(1\le g\ll M\). Put \(S_0=S/g,\ Z_0=Z/g,\ P_0=P_9/g^2\).
Assume every coefficient of \(S_0,Z_0,P_0\) has (reduced rational)
multiplicative height at most \(H=M^{1/10000}\). This exponent is
deliberately conservative. The canonical parameter \(u\) is
unchanged by the common root scaling. The condition includes
\(g=1\), but allows macroscopic actual scores and varying
\(\lambda\) on a fixed scale range.

## 1. Global rational-parameter separation, without profiles

The inverse parameter \(u\) at a smooth plane quotient point is
rational. Clear the denominators of \(P_0\) by \(D\le H^{10}\).
Each integer coefficient \(a_j\) of \(D P_0\) has magnitude at
most \(H^{11}\), and \(a_9\ne0\). Write \(u=m/d\) in lowest
terms, \(d>0\), and put
\[
 N_u=\sum_{j=0}^9 a_j m^j d^{9-j},\qquad P_0(u)=N_u/(D d^9).
\]
For a prime \(\ell\mid d\), if \(v_\ell(d)>v_\ell(a_9)\),
the leading term in \(N_u\) has the unique smallest valuation.
Otherwise \(9v_\ell(d)\le9v_\ell(a_9)\). Therefore
\(\gcd(N_u,D d^9)\le D |a_9|^9\le H^{109}\).
If \(|u|>18H^{11}\), then \(|N_u|\ge |m|^9/2\)
by dominance of the leading term. Otherwise
\(d^9\gg H^{-99}\max(|m|,d)^9\). These two facts give
\[
 H(P_0(u))\gg H^{-208}\max(|m|,d)^9 .
\]
Here \(H(v)\) denotes the ordinary reduced rational height,
distinct from the coefficient threshold \(H\) without argument.
Since \(P_0(u)=(t/g)^2\) and \(H(t/g)\ll M\), one has the
genuine uniform bound
\[
                 |m|,d\ll H^{24} M^{2/9}.            \tag{1}
\]
Without any scale the rational-root theorem also gives the
stronger elementary bound \(d\le H^{11}\). No real interval or
local integrality branch is chosen in (1).

At every band prime \(q\), the coefficients of \(S_0,Z_0,P_0\)
are \(q\)-integral and the leading coefficients of \(S_0,Z_0\)
are units. All three actual \(s,z,t\) are \(q\)-units, using
regularity of the third root \(z\) as well as the derivative
separation of the two flex roots. If \(q\mid g\), then \(u\)
could not be \(q\)-integral because \(s=g S_0(u)\) is a unit.
But at negative \(v_q(u)\), the two leading powers would force
\[
 0=v_q(g)+3v_q(u)=v_q(g)+4v_q(u),
\]
a contradiction. Thus \(g\) is a \(q\)-unit and \(u\) is
\(q\)-integral (again by leading-term dominance if it were
not). The normalized \(S_0,Z_0,t/g\) inherit all true \(q^2\)
matches and their regular unit values.

If two relevant inverse parameters are congruent modulo
\(q^2\), their cross product has size
\(O(H^{48}M^{4/9})<q^2\) by (1), and is divisible by \(q^2\).
Hence the two rationals are equal. At a fixed parameter,
\(s,z\) are fixed and the two signs of \(t\) are equal
or opposite. The equal case repeats the actual ordered
triple, and an opposite sign fails the square congruence
for \(t\), since \(q\nmid t\).

## 2. Uniform simple lifting on regular actual residues

There is an exact polynomial identity
\[
 A_1(u)S_0'(u)+A_2(u)Z_0'(u)=N(S_0(u)P_0(u))^2
 \tag{2}
\]
after clearing fixed rational denominators, with a nonzero
integer coefficient multiplier of size \(O(H^{200})\).
More precisely, one can use integral versions
\(F=D_S S_0'\), \(G=D_Z Z_0'\), \(K=(D_S D_9)S_0 P_0\),
and get integral \(A_1,A_2,N\) such that \(A_1F+A_2G=NK^2\).
Here all \(D\)'s are products of the corresponding finitely
many coefficient denominators.

Indeed, a geometric common root of \(S_0',Z_0'\) with
\(S_0 P_0\ne0\) would make \(P_0'=0\) by differentiating the
true score identity. At either normalization point there
\(y^2=W\), \(y\ne0\), \(V\ne0\), so \(u\) is a local
coordinate and \(t'=P_9'/(2t)=0\). This contradicts
affine immersion. Thus every root of \(\gcd(F,G)\) is
a root of \(K\); since \(\deg F=2\), \(\gcd(F,G)\mid K^2\).
The Euclidean relation then gives (2) over \(\mathbb Q\)
with degrees of \(A_1,A_2\) at most \(26\). To clear them,
solve the degree-coefficient system, choosing a nonzero
square pivot minor from the matrix of multiples of \(F,G\).
There are at most \(30\) rows and every matrix entry is
\(O(H^6)\), so its determinant is \(O(H^{200})\).
The right side is an integral polynomial and adds no
further denominator.

All these fixed denominators and the multiplier are units
at the critical band primes, by the stated height limit.
At an actual regular residue \(K(u)\) is a unit, so one of
\(S_0',Z_0'\) is a unit. Given the two target residues for \(S_0,Z_0\)
modulo \(q^2\), there are at most three \(u\bmod q\) candidates
from the unit-leading cubic \(S_0\). At each regular candidate
use whichever one of \(S_0',Z_0'\) is a unit to lift uniquely to
one class modulo \(q^2\). Thus at any fixed actual \(q\)
there are boundedly many possible partner parameters.
By §1 each class contains at most one actual rational
parameter and the sign of \(t\) also lifts uniquely,
since \(q\nmid t\).

## 3. Summing the source-attached primes

Assume first that both plane quotient images are smooth. The
two polynomials
\[
 \frac{S_0(U)-S_0(u_0)}{U-u_0},\qquad
 \frac{Z_0(U)-Z_0(u_0)}{U-u_0}
\]
have nonzero resultant: a distinct common root would give
a second normalization preimage of a smooth plane point,
and a common root at \(u_0\) would make the normalization
derivative there zero. Clear rational denominators and
attach to the source and chart the nonzero resultant times
any clearing factors. Its height is polynomial in \(M\)
by (1) and bounded-degree arithmetic. At a prime not
dividing this integer, \(q^2\)-matching in \(S,Z\) forces
\(u'\equiv u_0\bmod q^2\); no distinct regular partner
then exists by §1. The omitted native primes are
boundedly many in a fixed-power band, and §2 gives
boundedly many actual partners **also at those primes**.
This is not simply a divisor bound on the number of
bad primes leaving their partners uncounted.

If exactly one point has singular plane image, orient the
smooth point first **only to select a chart**. There are
boundedly many possible singular partner triples per chart,
by its bounded plane degree and the finite sign lift. Count
these directly, then attach \(q\) to an actual nonzero gap;
no rational inverse parameter at the singular point is
assumed. If both have singular plane image, both are from
these bounded lists on a selected chart and are charged
similarly. The rational-parameter count above is applied
only to smooth–smooth plane points.

The [bounded geometric chart list through a first actual triple](one-place-elliptic-triple-incidence.md)
charges these assertions at \(O(M^\eta n^3)\) even though
no chart was supplied initially. Its exceptional first-triple
locus already costs \(O(M^\eta n^3)\) after exact-score
completion. Nonrational charts with boundedly many actual
points have the same immediate charge. This proves the
full regular native square-contact count at the indicated
coefficient-height cut, including all opposite profiles.

The [exact height and lifting regression](../experiments/even_degree_nine_low_height_cut_checks.py)
checks the elementary projective-height denominator calculation,
the simultaneous \(q^2\) lifting, and the unequal leading
degree mechanism under common scaling. It does not supply a
geometric chart or assert that these bounds select every chart.

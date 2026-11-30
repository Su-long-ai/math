# Chart-good primes with different parameter residues

In the true affine-immersed rational even-\(t\) degree-nine
chart, there is a full shared \(O(M^\eta n^3)\) cut at
polynomial chart height for genuine regular \(q^2\) matches
with **different parameter residues modulo \(q\)**, provided
\(q\) is good for the chart. This does not restrict the contact
label or require either point to have a small coefficient
height. It is different from the [same integrality-profile
exclusion](even-degree-nine-integral-parameter-square-contact.md).
The remaining chart-good sector is same residue modulo
\(q^2\) in different profiles; chart-bad primes remain open
in this unrestricted-height argument.

Use the genuine fixed denominator \(D\) per curve for the
inverse plane parameter \(u\), and write \(r=D u\in\mathbb Z\).
On smooth plane points define the actual polynomials
\(S_*(r)=S(r/D), Z_*(r)=Z(r/D), P_*(r)=t^2\).
All have polynomial height by the [canonical chart
argument](even-degree-nine-integral-parameter-square-contact.md#1-canonical-integral-parameter-on-the-actual-quotient);
\(P_*=V(r/D)^2 W(r/D)\).
A polynomial-height nonzero integer depending only on
the chart can be attached to:
* the denominators of the three polynomials and \(D\);
* the numerator of the leading coefficient of \(S_*\);
* the denominator-clearing multiplier in a Bézout identity
  \(A S_*'+B Z_*'=N (S_*P_*)^2\), in integral coefficient forms.

For the last condition, every common geometric root of
\(S_*',Z_*'\) with \(S_*P_*\ne0\) would give affine
nonimmersion, by the exact differentiated scalar identity
and the fact that the parameter is locally uniformizing
there. Thus the derivative gcd divides \((S_*P_*)^2\)
and the identity comes from bounded-degree rational
linear algebra; see the [simple-lift proof](even-degree-nine-low-height-cross-profile-cut.md#2-uniform-simple-lifting-on-regular-actual-residues).
There are only boundedly many band primes dividing the
attached integer. We call the others chart-good,
with no claim about the partners at the omitted primes.

At a fixed chart-good \(q\), any actual target has
\(S_*,t\) units by the true regular derivative separation.
Thus at least one of \(S_*',Z_*'\) is a unit at its
parameter residue. Given both actual \(S_*,Z_*\) targets
modulo \(q^2\), there are \(O(1)\) lifts for \(r\bmod q^2\):
first solve the nonzero cubic \(S_*\) modulo \(q\) and then
use a unit derivative at each admissible solution. The
\(t\)-sign permits at most one actual lift, since \(q\nmid t\)
and the two points have their true \(t\bmod q^2\) fixed.

The [real and local profiles](even-degree-nine-integral-parameter-square-contact.md#2-the-real-and-local-widths-cancel-the-leading-denominator)
cover all actual integer parameters by \(O(M^\eta)\) pieces.
Each has a true progression of pitch \(B\), coprime with
chart-good \(q\), and real diameter \(O(B M^{1/3})\).
As \(q^2\gg M^{1/3}\) with a fixed margin, any one
\(q^2\)-residue has at most one actual \(r\) per piece.
This gives \(O(M^\eta)\) partners **at each fixed
chart-good prime**, including all opposite profiles.

To sum over the native prime band in the different-residue
sector, fix the first actual smooth plane point \(r_0\)
and its actual chart. The two difference quotients
\[
 \frac{S_*(U)-S_*(r_0)}{U-r_0},
 \qquad
 \frac{Z_*(U)-Z_*(r_0)}{U-r_0}
\]
have nonzero resultant by the smooth normalization
property. At any true matched pair with \(r'\not\equiv
r_0\pmod q\), both these quotients vanish at \(r'\bmod q\)
after clearing their chart denominators, so \(q\) divides
the corresponding nonzero integral resultant. Its height
is polynomial in \(M\), hence only boundedly many such
band primes attach to the first actual point and chart.
The previous per-prime bound now sums at subpower cost.
The same derivative test also shows that if \(r'\equiv
r_0\bmod q\) at a chart-good prime, then their two true
target residues imply \(r'\equiv r_0\bmod q^2\).

If either actual point has singular plane image, count
that singular partner directly from the bounded list
per chart, with genuine \(q\) attached to a nonzero gap.
This does not use a rational parameter at that image.
Finally the [geometric finite chart list](one-place-elliptic-triple-incidence.md)
through an actual first triple, and its already paid
exceptional locus, give the \(O(M^\eta n^3)\) claim for
this new different-residue sector.

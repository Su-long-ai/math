# Integer parameter profiles for the even-t elliptic degree-nine quotient

In the [actual even-\(t\) degree-nine chart](one-place-elliptic-degree-nine-poles-and-cyclic-cut.md#4-a-genuine-projection-constraint-in-the-large-centroid-chart),
there is a canonical rational parameter on the genus-zero plane
quotient. At genuine bounded integer points its denominator can
be cleared **once per curve**, and real and local polynomial
profiles then have relative diameter \(\ll M^{1/3}\).
The true regular \(q^2\) correspondence has no distinct mate
in the **same** profile at any good prime \(q\gg M^{1/6}\),
even with a freely varying leading coefficient.
Opposite profiles and the finite attached bad primes are
not absorbed by this statement.

## 1. Canonical integral parameter on the actual quotient

The actual even-\(t\) equation is
\(t^2=\kappa s^3+Q_2(s,z)\), \(\kappa\ne0\);
the rational plane quotient at its only inverse infinity place
has \(\operatorname{pole}(s,z)=(3,4)\).
Choose its order-one rational function \(\nu\) with the same leading
term as \(z/s\) at infinity, and choose its additive constant
to make the \( \nu^2\)-coefficient in \(s=S(\nu)\) zero.
This fixes \(\nu\) uniquely. Both functions \(S,Z\) are rational
polynomials in \(\nu\) of degrees 3 and 4, with the same
nonzero leading coefficient by the choice of \(\nu\).
From the actual leading relation \(4Z^3+3\kappa S^4+\cdots=4L\),
that coefficient is \(-4/(3\kappa)\).

The quotient coefficients and \(S,Z\) can be assumed
polynomial-height when a genuine chart has more than boundedly many
actual points. In the normalized section \(s^3+F_2(s,t,z)=0\),
the difference between two choices \(F_2\) has degree at most two,
whose intersection with the cubic surface cannot contain the true
degree-nine image unless the difference is zero. Thus boundedly
many plus one actual points and linear interpolation give
polynomial heights of the actual section coefficients (otherwise
there are already boundedly many companion points on that curve).
After eliminating \(t^2\), the actual quotient equation is of
bounded degree and polynomial height. The polynomial parametrizations
\(S,Z\) with the degree and canonical leading/translation conditions
above are solutions to a bounded polynomial identity. Each such
parametrization is degree one onto the base normalization:
the actual \(s\) map has degree three on both sides. The canonical
leading term and additive constant leave just one solution.
Bounded zero-dimensional elimination therefore gives coefficient
heights, as in the
[canonical sextic normalization](singular-elliptic-sextic-canonical-normalization.md#1-a-canonical-rational-normal-form-by-the-genuine-pole-orders).
There is no extra arbitrary-height choice of source coordinate.

At a smooth actual plane point \((s,z)\) its inverse parameter
\(\nu\) is rational. It satisfies the monic cubic obtained from
\(S(\nu)-s=0\) by division by its constant nonzero leading
coefficient. Since \(s\) is an actual integer, those coefficients
have a fixed polynomial-height denominator clearing \(D\).
Thus \(D\nu\) is an algebraic integer by rescaling the monic
polynomial, and is rational, so \(r=D\nu\in\mathbb Z\).
Cauchy's root bound now makes \(|r|\) polynomial in \(M\).
We work with the genuine polynomials \(S_*(r)=S(r/D)\),
\(Z_*(r)=Z(r/D)\), of degrees 3 and 4. A singular plane quotient
point has only boundedly many possible companion \((s,z,t)\) values
per curve and is separately excluded when using its inverse.
The argument below concerns smooth plane points.

## 2. The real and local widths cancel the leading denominator

Here is an elementary general observation. Let \(P(r)\in\mathbb Q[r]\)
be a degree-\(d\) polynomial of polynomial-height coefficients
with leading coefficient \(a/b\) written in lowest terms,
\(b>0,\ a\ne0\). Restrict integer inputs \(r\) to
\(P(r)\in\mathbb Z,\ |P(r)|\le C M\).

* In the reals, \(P(r)=(a/b)\prod_{i=1}^d(r-\alpha_i)\),
  so for each actual \(r\) at least one complex root satisfies
  \(|r-\alpha_i|\le(CMb/|a|)^{1/d}\). Thus its real range
  sits in a union of at most \(d\) intervals, each of diameter
  \(O_d((Mb/|a|)^{1/d})\). This is **not** necessarily a bound
  on the distance between different intervals.
* At each prime \(\ell^e\Vert b\), integrality implies
  \(\sum_i v_\ell(r-\alpha_i)\ge e\) over
  \(\overline{\mathbb Q}_\ell\). Hence some root has distance
  valuation at least \(e/d\); all integer \(r\)'s in that
  root disc lie in one residue class of pitch
  \(\ell^{\lceil e/d\rceil}\) (if the disc has any integer point).
  There are at most \(d\) such classes, independently of
  the field of those roots or their ramification.
  The actual inputs are covered by at most \(d^{\omega(b)}\)
  congruence profiles of pitch
  \(B=\prod_{\ell^e\Vert b}\ell^{\lceil e/d\rceil}\ge b^{1/d}\).

Thus in each *same real interval and actual local profile*
the integer differences are multiples of \(B\), and their
range divided by \(B\) is \(O_d(M^{1/d})\).
For \(P=S_*\), \(d=3\). The number of profiles is subpower,
but the sharper difference bound requires the two inputs
to belong to the same one. Treating arbitrary cross-profile
pairs as one class would be false.

## 3. True q-square matching at a good prime

Clear the denominators of \(S_*,Z_*\) by a fixed polynomial-height
positive integer \(J\). Fix the actual integer parameter \(r_0\)
of one smooth plane quotient point. Set
\[
 H_S(U)=J\frac{S_*(U)-S_*(r_0)}{U-r_0},\qquad
 H_Z(U)=J\frac{Z_*(U)-Z_*(r_0)}{U-r_0}.
\]
Both are integer polynomials, and their resultant
\(\mathcal R(r_0)\) is a nonzero integer of polynomial height.
Indeed a distinct common root would give another preimage of the
same smooth plane point under normalization. A common root at
\(r_0\) would make its normalization differential vanish at a
smooth plane point, also impossible. Thus for \(q\nmid J\mathcal R(r_0)\)
the two quotients cannot both vanish modulo \(q\) at any parameter.
Since actual \(q^2\)-matching of all signed roots includes
\(s'\equiv s,\ z'\equiv z\bmod q^2\), for *different* parameters
this implies
\[
                             q^2\mid r'-r_0 .
\]
Neither \(q\) nor an independent denominator is added as a
free label. The omitted primes really attach to the displayed
nonzero integer after the first actual source and curve;
at the critical polynomial \(q\)-band there are only boundedly
many of those primes. We do not claim their partner count to
be bounded on the basis of this fact alone.

Suppose the two actual parameters are in the **same** real
and local profile from §2 for \(S_*\). The good \(q\) is
coprime to its pitch \(B\), which is supported on the denominator
of its leading coefficient (dividing \(J\)). The true nonzero
difference would be at least \(Bq^2\), whereas the range is
\(O(BM^{1/3})\). Thus for a fixed-margin \(q^2\gg M^{1/3}\) there
is no such pair.
If the two points instead have the *same* rational plane
parameter, their actual \(t\)'s can only be opposite or equal
from the true even-\(t\) equation. The equal case is the same
actual triple. The opposite case cannot give regular q-square
matching, since the regular distinct original derivative rows
give \(q\nmid (x+y)(x-y)=st\) for the two flex coordinates and
hence \(q\nmid t\) at odd \(q\). The whole common-profile
regular good-prime sector is therefore empty for distinct mates.
This does not imply a uniform shared-curve bound on different
real/local profiles or the remaining bad-prime pitches, and it
does not apply to genuinely sheared \(t\).

An [exact regression](../experiments/even_degree_nine_parameter_profile_checks.py)
verifies the good-prime resultant mechanism and an opposite-disc
warning. These small polynomial checks do not assert a global
even-\(t\) cubic witness.

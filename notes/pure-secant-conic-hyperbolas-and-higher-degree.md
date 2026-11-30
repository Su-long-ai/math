# Further pure-cube forecasts: a supported ratio for secant hyperbolas

Continue the [fixed-support cube-class cut](pure-secant-conics-cubic-score-class-closure.md)
on the same regular pure-cube anchors \(P_1,Q_1,P_2\), true
secant labels \(K,r\), and the genuine score \(G(v)\).
The absolute \(O_\eta(M^\eta(1+J)n^3)\) bound, with an
arbitrary \(J\)-menu chosen after the three anchors, also holds
for the two additional forecast families below. No critical-gcd
bound or native residue restrictions are needed.

## 1. Pure top degree in K

A nonzero supplied polynomial \(\Phi(K,r)\) of any fixed true
total degree \(d\) qualifies whenever it has a nonzero \(K^d\)
coefficient and its restriction \(\Phi(0,r)\) is a nonzero
polynomial of degree at most two. If there is a formal \(K\)
factor, the independent exact \(K=0\) selector handles that
branch, and the stated hypotheses can be checked on the
remaining factor. The coefficient of \(K^d\) is constant,
and it is a unit outside a fixed support. The proof of the
prior cut works verbatim:

* At any good prime dividing the true \(w\), \(r\) specializes
  to the actual cubic element \(\theta=C_0/A_0\) at a root
  of \(G\). The constant-in-\(K\) term is a unit (degree at
  most two in \(\theta\)), as is the top term's coefficient.
  Thus \(K\) has valuation zero.
* At a prime dividing \(G(v)\) with \(w\) a unit, a pole of
  either \(K\) or \(r\) forces \(K\) to have strictly larger
  pole order than \(r\). Then \(K^d\) is the unique least
  valuation monomial of the whole degree-\(d\) polynomial,
  impossible. If both \(K,r\) are integral, the original
  pure-cube calculation again forces the impossible
  \(r^2-r+1=0\) at the specialization of \(\theta\).

Thus \(v_\ell(G(v))=3v_\ell(w)\) at every prime outside the
fixed resultants, yielding the same class menu and the same
binary cubic norm proof. No fixed-\(w\) incidence estimate
or degree assumption on the \((v,P_3)\) score curve is used.

As usual coefficients may be taken of polynomial height.
With arbitrary coefficients, interpolate the occupied actual
evaluation rows in the monomial vector space restricted to
the prescribed zero coefficients. The rational kernel has a
polynomial-height basis by bounded minors. A rational element
avoiding the \(K^d\)-coefficient hyperplane and the constant-in-
\(K\)-coefficient zero subspace exists and can be obtained
from a bounded number of small integer combinations of basis
vectors. If there are no occupied actual rows there is
nothing to count.

## 2. K-linear with both coefficient polynomials of degree at most one

Let
\[
                 a(r)K+b(r)=0,\quad
 a(r)=a_1r+a_0,\ b(r)=b_1r+b_0,\quad a_1\ne0.
\]
Discard exact constant-\(r\) branches and affine lines by the
earlier selectors; assume \(a,b\) are coprime. If \(b\) is zero
the factor cuts only the already counted \(K=0\) and exact
ratio branches. Choose integral polynomial-height
coefficients. For an arbitrary real equation whose actual
rows are occupied, one takes a rational kernel basis in the
same four monomials \(Kr,K,r,1\). Either a basis vector gives
an already counted nonzero simpler forecast, or the original
nonzero coprime determinant condition and \(a_1\ne0\) can be
retained by a bounded small linear combination (avoid the
degree-two determinant zero set and the coefficient
hyperplane). The fixed integer support contains \(6a_1\),
the nonzero coefficient determinant of \(a,b\), and the
resultants from the
[exact pure valuations](cross-contact-critical-gcd-and-conic-valuations.md#3-on-a-conic-exact-outside-support-valuations),
including \(a(\theta)\) and \(b(\theta)\) after their
denominators are cleared. All are nonzero: \(\theta\) has
degree three. Let \(r_0=-a_0/a_1\).

There is no pole of \(r\) at primes outside this support.
Indeed an \(r\)-pole implies \(a(r)\) has that same valuation
while \(b(r)\) has no worse valuation, so \(K=-b(r)/a(r)\)
is integral. If \(\ell\mid w\), \(r\) was integral at a good
prime already; otherwise \(w\) is a unit and
\(K=w[3P_3+(1+r)w]/D_3\) would have a pole, a contradiction.

Now suppose a good prime divides \(G(v)\) but not \(w\).
Then \(K\) has a pole: if \(K\) were integral, the same
virtual quadratic contradiction as in §1 would apply.
It follows from \(a(r)K=-b(r)\) that \(r\equiv r_0\bmod\ell\).
The score identity \(KG=(1+r)A_0+B_0\) shows \(KG\) is a unit:
otherwise \(r\equiv\theta\bmod\ell\), contrary to the
resultant for \(a(\theta)\). Thus
\[
 v_\ell(K)=-v_\ell(G(v)),\qquad
 v_\ell(a(r))=v_\ell(G(v)),
\]
using that \(b(r_0)\) is a unit. Conversely any good prime
dividing \(a(r)\) makes \(K\) have a pole, so it divides
\(G(v)\) and not \(w\). At good primes dividing \(w\),
\(a(r)\) is a unit and \(v_\ell(G(v))=3v_\ell(w)\) by the
prior pure valuation proof. These exhaust the good primes.

Consequently the nonzero rational number
\[
                       \Lambda=\frac{a(r)w^3}{G(v)}
\]
is supported, in both numerator and denominator, on the fixed
support. Its height is polynomial in \(M\), so it belongs to
a menu of \(M^{o(1)}\) possible rational values for the actual
three anchors and chosen forecast. This is not the same as
a fixed support for the cube class of \(G(v)\).

Set \(z=P_3/w\), \(D(z)=3z^2+3z+1\). Since
\(G(v)=-w^3D(z)\), one has \(a(r)=-\Lambda D(z)\).
Substitute \(K=(3z+1+r)/D(z)\) into the conic:
\[
             b(r)-\Lambda(3z+1+r)=0,\qquad
             r=\frac{-\Lambda D(z)-a_0}{a_1}.
\]
For a fixed \(\Lambda\) this is a nonzero polynomial in
\(z\) of degree at most two. If \(b_1\ne\Lambda\), its
quadratic coefficient is nonzero; otherwise its linear
coefficient is \(-3\Lambda\ne0\). Thus there are boundedly
many actual \(z\)'s, each of polynomial height.
For each, \(G(v)=-D(z)w^3\), a prescribed signed rational
cube class, and \(G(v)=(P_2+v)^3+B\) with \(B\ne0\).
The earlier uniform cubic norm counts divisor-many \(v,w\)
and therefore true last rows. This proves the same absolute
count for the stated hyperbolic forecast.

## 3. Actual limits of the direct score-support proof

The [exact regression](../experiments/pure_secant_conic_pole_holdouts.py)
uses positive six-distinct roots and two true irreducible conics.

* \((P,Q)=((1,2,10),(4,6,9))\) gives
  \(r=-27/10,\ K=-317/2710\) and solves
  \((10r+2737)K+317=0\).
  At \(\ell=271\), \(w=-1\) is a unit,
  \(v_\ell(G(v))=1,\ v_\ell(K)=-1\), and \(r\) is integral.
  The fixed bad resultants are units at \(\ell\).
  This is in §2: it obstructs only a fixed cube class for
  \(G(v)\) **itself**, not the supported ratio argument.
* \((P,Q)=((4,14,48),(15,42,33))\) gives
  \(r=-344/79,\ K=-3655/6241\) and solves
  \(K-991r^2+18791=0\).
  At \(\ell=79\), \(w=-15\) is a unit, and
  \(v_\ell(G(v)),v_\ell(A),v_\ell(r),v_\ell(K)\)
  are respectively \(1,1,-1,-2\), where \(A=A_0(v)+w^3\).
  Again the fixed bad resultants are units.

Thus the direct exclusion of every good score prime outside
\(w\) cannot be generalized to these other Newton types. The
proof in §2 does not cover a degree-two \(b\) if \(a\) is
linear: at a prime outside \(G(v)\) and \(w\), \(r\) and
\(K\) can have poles of equal order, which invalidates the
support of \(\Lambda\). The quadratic graph with constant
\(a\) and the moving nonzero depressed linear term are likewise
not settled here. The finite fixtures are not evidence of
excess mean mass.

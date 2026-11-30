# Faltings cuts the full rational nonzero-b singular sextic chart

The **entire** shared rational singular one-place genus-one
degree-six pure-cube sector with \(b\ne0\) has absolute
\(O_\eta(M^\eta n^3)\) six-root count, with no restriction on
\(j\), its 2-division field, or native prime-square contacts.
After two exact normalizations, the rational shapes lie over
a fixed geometrically irreducible plane curve of genus at least
seven. Faltings' theorem makes the original genuine scores lie
in a **fixed finite list of rational cubeclasses**. This is an
ineffective finiteness assertion, not a claimed enumeration of
those classes. Together with the [global quadratic-jet count](singular-elliptic-jet-global-square-contact-count.md),
it closes the whole shared pure one-place genus-one **degree-six**
regular square-contact branch at critical height. Generic
sextuples need not share a curve, and the unrestricted cubic
eighth target remains open.

We use the [canonical rational normalization](singular-elliptic-sextic-canonical-normalization.md)
and its [trace and norm form](singular-sextic-trace-norm-and-cubeclass.md).
Here \(s,t,z\) are the actual signed affine root coordinates
after the initial common rational scaling by the nonzero
quadratic coefficient. Thus
\[
       t=s^2+bz+cs+d,\qquad 4z^3+3s t^2+s^3=4L,\qquad bL\ne0 .
\]
In those notes \(U\) is the trace-zero order-two function over
\(\mathbb Q(s)\), and
\[
 U^3=P(s)U+Q(s),\qquad
 z+b^2s/4=(s+\Gamma)U+A(U^2-2P/3).
\]
On the genuine rational chart the previously proved exclusions
are \(A\ne0,\ b-3A\ne0,\ \Gamma\ne0\); also \(P(0)\ne0\) by
the exact score identity.

## 1. A fixed polynomial for every rational normalized shape

Make another rational scaling, this time by the genuine pole
weights:
\[
 (U,s,z,t,L)=(b^2\bar U,b^3\bar s,b^5\bar z,b^6\bar t,b^{15}\bar L).
\]
The \(\bar t\) relation now has coefficient \(1\) of \(\bar z\),
and the \(\bar s^3\) term of the cubic score relation has
coefficient \(j_0=b^{-6}\), **not** \(1\).
For this section omit bars on the polynomial variable \(s\).
Write
\[
 a=A/b,\quad R=\Gamma/b^3,\quad v=P(0)/b^4,\quad
 \theta=v/R,\quad p=9a/4-3/2 .
\]
These symbols are normalized chart parameters, not original
root lengths. In particular \(a(3a-1)R v\ne0\).
The calculation at the **actual** fibre \(s=0\) gives
\[
  P=ps+v,\quad
  Q=-3s^2/4+\lambda s-\frac{v(3R^2+a^2v)}{9aR},
       \qquad
  \bar L=-\frac{v(3R^2-a^2v)^3}{81aR^2}\ne0 .
\]
Put \(r=s+R\), and use the polynomials
\[
 \begin{split}
 J&=-Pr^2-3aQr-a^2P^2/3,\\
 N&=Qr^3+(2/3)aP^2r^2+a^2PQr+a^3(Q^2-2P^3/27),\\
 T&=s^2+\bigl(1/8+(2/3)[s^2]J\bigr)s+(2/3)[s]J .
 \end{split}
\]
These are respectively the true trace coefficient, norm
coefficient, and \(t\)-offset, by the minimum equation for
the actual \(z+s/4\). All coefficients of the following
polynomial vanish identically on a real chart:
\[
 E(s)=N+\frac34 s(T-s/4)^2+\frac{16j_0-1}{64}s^3-\bar L.
                                                               \tag{1}
\]
In particular, the \(s^4\)-coefficient determines
\[
 \lambda=-\frac{36Ra-12R+27a^4-72a^3+66a^2-24a+16v+3}
                       {16(3a-1)} .                         \tag{2}
\]
The \(s^3\)-coefficient determines \(j_0\) uniquely (its
coefficient of \(j_0\) is exactly \(1/4\)).
Now substitute (2) and \(v=R\theta\) into the \(s^2,s\)
coefficients of (1). Take the primitive numerators and remove
powers of \(R\), legitimately since \(R\ne0\). Denote the two
resulting cubics in \(R\) by \(F_2,F_1\), up to nonzero rational
constant factors. This is an exact short definition of the
polynomials, and the regression computes them over \(\mathbb Q\).
Their resultant is
\[
 \operatorname{Res}_R(F_2,F_1)
   \doteq a^{11}(a-1)^3(3a-1)^6\theta
          \bigl(4a\theta-9a^2+12a-3\bigr)^4\Psi(a,\theta) .  \tag{3}
\]
Here \(\doteq\) means equality up to a nonzero constant;
\(\Psi\) has total degree 22 and degree 10 in \(\theta\).
This is a fixed plane polynomial, not a family depending on
the initial sextuple or its actual score. The exact
[resultant certificate](../experiments/singular_sextic_shape_faltings_checks.py)
generates the left side from (1), strips the stated factors
with multiplicities, and verifies the properties below.

The extra rational factors in (3) do not provide another
moving family on the genuine branch. The factors \(a\),
\(3a-1\), and \(\theta\) were already excluded. At \(a=1\)
the equations after nonzero \(R,\theta\) removal reduce to
\[
 6R\theta-36R+4\theta^2+21\theta=0,\quad
 9R^2\theta-108R^2+12R\theta^2+72R\theta+4\theta^3-12\theta^2=0.
\]
Their resultant is proportional to
\(\theta^2(16\theta^2-27\theta+36)\), with the quadratic
strictly positive on the reals. Thus this case is impossible.

If \(4a\theta-9a^2+12a-3=0\), the two specialized equations
both have a factor \((-4R+3a^3-4a^2+a)^2\). Its vanishing
would give \(3R^2=a^2v\), hence the excluded score
\(\bar L=0\). After removing it the two remaining factors
are the linear equations in \(R\)
\[
 (2-10a)R+3a^4-3a^3=0,\quad
 (3-11a)R+6a^4-8a^3+2a^2=0 .
\]
Their resultant, after the already excluded factors, is
\(27a^2-23a+4\), whose discriminant \(97\) is not a rational
square. This is another exact *rational* exclusion, not
an assertion about all geometric real points.
Consequently **every** genuine rational normalized shape
has \(\Psi(a,\theta)=0\) with \(a\ne0,1,1/3\).

## 2. Absolute irreducibility and geometric genus at least seven

The following finite and characteristic-zero polynomial
computations are checked in the regression. They provide
one certificate, rather than a genus inferred from the
degree of a singular plane closure.

* Modulo 211, the \(\theta\)-coefficient polynomials of
  \(\Psi\) have gcd one (no vertical factor) and the total
  degree stays 22. At \(a=3\) its monic specialization is
  \[
   \theta^{10}+18\theta^9+100\theta^8-13\theta^7
       -53\theta^6-40\theta^5+\theta^4-9\theta^3
       -16\theta^2-26\theta-34 .
  \]
  The exact degree-ten finite-field irreducibility test has
  \(X^{211^{10}}\equiv X\) modulo this polynomial and the
  gcds with \(X^{211^2}-X\) and \(X^{211^5}-X\) equal one.
  The specialization does not lower the \(\theta\)-degree.
  Thus any factorization with both factors of positive
  \(\theta\)-degree would specialize to a factorization,
  and degree-zero factors were excluded by content.
  This proves irreducibility over \(\mathbb F_{211}\).
  The reduction has a smooth rational point \((1,3)\)
  with partial derivatives \(76,187\bmod211\) in the
  leading-coefficient normalization of the certificate.
  A finite-field irreducible curve with a smooth rational
  point is geometrically irreducible: Frobenius permutes
  its geometric components transitively, and a rational
  point on one then lies on all, contradicting smoothness
  if there is more than one. Reduction of the homogeneous
  equation at unchanged total degree now proves
  geometric irreducibility over \(\mathbb Q\).
  Indeed a homogeneous factorization over a finite
  extension of \(\mathbb Q\) may be scaled primitively
  at a place over 211; both factors then reduce to
  nonzero homogeneous polynomials of their original
  degrees, which is impossible.
* The characteristic-zero discriminant in \(\theta\) has
  the exact shape
  \[
      \operatorname{disc}_{\theta}\Psi
       \doteq a^{34}(a-1)^{72}(3a-1)^{72} B_{32}(a)B_{34}(a)^2.
  \]
  The 32-degree polynomial \(B_{32}\) is squarefree, is
  coprime to the rest of this discriminant, and is
  coprime to the leading \(\theta\)-coefficient.
  These are exact polynomial gcds; no numerical root
  separation is used. At each of its 32 geometric
  zeros the projection to \(a\) consequently has a
  simple branch point. In characteristic zero a unit
  leading coefficient and a simple discriminant zero
  give one double residual root and all others simple:
  two double roots or one triple would put nullity
  at least two into the resultant matrix and make
  its determinant vanish at least twice. Factor the
  simple roots off over the local completion; the
  remaining monic quadratic has discriminant of
  valuation one, so its normalization ramifies with
  index two. Each of these 32 distinct base values
  therefore contributes at least one to ramification.

The degree-ten nonconstant projection of the smooth
projective normalization to \(\mathbb P^1_a\) is separable;
Riemann–Hurwitz yields
\[
                         2g-2\ge -20+32=12.
\]
Thus \(g\ge7\). No smoothness is assumed of the raw
degree-22 projective plane closure.

## 3. Finitely many scores up to a cube, and the absolute sixth cut

By [Faltings' finiteness theorem](https://geodesic.mathdoc.fr/item/IM_1983__73_143051/)
a fixed smooth projective curve over \(\mathbb Q\) of genus
at least two has finitely many rational points. Apply it
to this normalization. Each smooth rational plane point
lifts rationally, and the original singular points are
finite. Hence \((a,\theta)\) has only finitely many
possibilities. There is no extra fibre of arbitrary
\(R\): the constant coefficient of \(F_2\) in \(R\)
is a nonzero constant times
\(a^4(a-1)^4(3a-1)^4\), which is nonzero on the actual
remaining branch. Thus \(F_2=0\) gives at most three
values of \(R\) for each observed rational pair.
Now \(v=R\theta\), the exact \(s=0\) score formula,
(2), and the \(s^3\)-coefficient show in particular
that \(\bar L\) ranges over a fixed finite set.
There is no need to actually determine these rational
points, nor to enumerate the shapes integrally at a
bounded height.

Both normalizations changed the actual score by rational
cubes: the initial common affine scaling changes by a cube,
and \(b^{15}=(b^5)^3\). The original nonzero integer
scores therefore lie in a **fixed finite** menu of
cubeclasses. Choose positive cubefree integer representatives
\(e\), with the real sign absorbed into a signed cube.
For an actual score in one such class, \(L=e j^3\)
with \(j\in\mathbb Z\). Expose the first two signed
actual roots \(x,y\) in \(O(n^2)\) ways. When
\(x^3+y^3\ne0\), the
[uniform binary pure cubic norm](pure-secant-conics-cubic-score-class-closure.md#2-exact-ideal-norm-completion)
applied to \(e j^3-z^3=x^3+y^3\)
leaves divisor-many actual \(z,j\). The cancellation
\(x=-y\) itself costs at most \(O(n^2)\) actual triples.
Thus **all** actual source triples at a score admitting
a rational genuine \(b\ne0\) chart cost \(O(M^\eta n^2)\),
even before asking the target to lie on the same chart.
For each exact nonzero score select one true target root
and use the binary cubic factorization for the remaining
two (the zero residual only permits cancellation and is
again \(O(n)\) at that fixed score). This gives the absolute
\(O(M^\eta n^3)\) count. Any requested genuine band marks
are divisors of true nonzero gaps, not independent prime
sums.

In applications to shared geometric curves, nonrational
images have only boundedly many rational points by
intersection with a distinct conjugate. With the
[actual finite curve list](one-place-elliptic-triple-incidence.md)
after a real first triple, those and its exceptional
first triples were already paid at the absolute sixth
scale. Cube scores and zero are also already cheap by the
same elementary binary completion. The remaining truly
rational degree-six chart falls into \(b\ne0\) here or
\(b=0\) in the global square-contact count. This does not
handle degree-nine or greater singular images, generic
pairs on no common curve, or the main unrestricted
eighth estimate.

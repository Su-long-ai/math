# True score–ratio curves and sparse power packets

**Proved receivers, not an unrestricted scalar moment upper.**
For \(G(x)=x^3+\kappa x\), with \(\kappa\) fixed, consider the true
word \((x,y,u,v)\) in an integer alphabet \(A\) of size \(n\) and
height \(M\). Any fixed integral cubic reduces to this by the
fixed affine/scalar normalization in the
[paired-factor receiver](original-paired-sum-rational-contour-receiver.md).
Use its notation:
\[
 t=G(x)+G(y),\quad z=t+G(u)+G(v),\quad
 U=x+y=d a,\quad V=u+v=d b,\quad (a,b)=1,\ d>0,
 \qquad R=a/b.
\]
Only \(t(z-t)z\ne0\) is considered. In the original full stock
the omitted totals and central dyads have the usual separate
fifth-scale payment. In particular \(d\mid z,\ a\mid t,\ b\mid z-t\).
Throughout \(L=M^{o(1)}\) means an arbitrarily small fixed power,
with constants allowed to depend on the degree bounds and the
fixed cubic, and coefficients described as polynomial-height
have a fixed exponent bound. A nonzero binary score has at most
\(L\) true dyads by its raw-sum factorization.

## 1. All genus-zero score–ratio contours

At a fixed true score \(z\), any bounded-degree geometrically
irreducible genus-zero curve in the two *physical* readings
\((t,R)\), with an equation of polynomial height, contains
at most \(Ln\) actual words. This includes curves having
both boundary points \((0,0),(z,\infty)\), and curves that
are not rational graphs over the ratio coordinate.

First assume a proper rational parametrization of polynomial
height, written with paired coprime homogeneous forms
\[
 t=T(c,e)/D(c,e),\qquad R=A_0(c,e)/B_0(c,e),
 \qquad (c,e)=1.
\]
Constant \(t\) is already \(L\) by the binary score divisor
bound. Work away from singular points (only a bounded number
of \((t,R)\), each costing \(L\) by \(t\) alone). Each pair of
forms has a nonzero homogeneous resultant, and their common
integer value divisor at a primitive \((c,e)\) divides
a polynomial-height nonzero integer. For example dehomogenize
on both axes; the two integral resultant identities give
a scalar times a power of \(c\) and a scalar times a power of
\(e\), respectively. Primitivity gives the claimed fixed
divisor. This argument permits any positive bounded degrees,
and a constant coordinate is written in degree zero.

Since \(t\) is an integer, \(D(c,e)\) divides one fixed nonzero
integer. If \(D\) has at least three distinct projective factors,
the [coefficient-uniform Thue–Mahler bound, Theorem 6](https://ir.cwi.nl/pub/2463/2463D.pdf#page=14)
gives \(L\) primitive parameters: its bound is exponential
only in the number of relevant primes at bounded degree.
For exactly two distinct rational factors choose both
nonzero linear values by divisors; for two conjugate factors
use the quadratic norm and its unit bound. The parameter
height needed in the real quadratic case is polynomial:
the same homogeneous resultant identities bound
\(\max(|c|,|e|)^{\deg D}\) by a polynomial-height multiple
of \(\max(|T(c,e)|,|D(c,e)|)\). The right side is polynomial
since \(|t|\ll M^3\) and \(D(c,e)\) divides a fixed integer.

The leftover \(D\) is a power of one rational linear form.
Its actual linear value is among a divisor menu. Each such
integer line is \((c,e)=(c_0,e_0)+w(c_1,e_1)\), with bounded
height integer offsets and directions. The common divisor of
\(A_0,B_0\) ranges over a second, fixed divisor menu. On each
choice, actual \(t(w),a(w),b(w)\) are polynomials in \(w\)
with rational coefficients and bounded degrees (remove any
constant contents/sign once and for all). Pay the divisor
choices \(d\mid z\); then \(U(w)=d a(w)\) is a polynomial too.
For one actual first root \(x\), the remaining \(w\)'s satisfy
\[
 t(w)=G(x)+G\bigl(U(w)-x\bigr).                         \tag{1}
\]
If \(U\) is nonconstant, (1) can be an identity for at most
one \(x\): subtracting the two right sides for distinct
\(x,x'\) gives a nonzero quadratic polynomial in \(U\).
For every other \(x\), choose a bounded number of \(w\)'s
and use the binary score divisor bound on the complement.
The exceptional \(x\) can instead choose its true companion
in \(n\) ways and use that same complementary bound.
If \(U\) is constant and \(t\) is not, (1) is always a
nonzero equation in \(w\); if both are constant use the
constant-score bound. This proves \(Ln\).

The low-height proper parametrization can in fact be obtained
uniformly. If there are fewer than three smooth actual
\((t,R)\) points there is nothing to show. Otherwise the
smooth rational point makes the genus-zero normalization
a projective line over \(\mathbb Q\), and prescribe three
such actual points of polynomial height as the images of
\(0,1,\infty\). In projective coordinates make a bounded-height
linear change sending some rational point off the curve to
\([0:0:1]\) (a fixed finite grid contains one). A parametrization
is given by three binary forms \(H_0,H_1,H_2\) of degree equal
to the degree of the projective curve. Impose the coefficient
equations of \(F(H_0,H_1,H_2)=0\), the three specified images,
one chosen nonzero coefficient normalized to \(1\), and an
auxiliary equation inverting \(\operatorname{Res}(H_0,H_1)\).
That resultant really is nonzero since its common zero would
map to the chosen exterior point. Conversely its nonvanishing
makes a basepoint-free map, and the degree formula makes it
birational. The three prescribed smooth points remove the
Möbius ambiguity. The resulting bounded-size algebraic system
over \(\mathbb Q\) has exactly one complex solution, rational.

Here is a direct height argument for that solution. For each
unknown \(X_i\), add \(X_i-s=0\) over \(\mathbb Q(s)\).
There is no common zero, so the effective Nullstellensatz
has an identity with degree bounded in terms of the original
degree and the bounded number of unknowns only (see
[Krick–Pardo–Sombra](https://arxiv.org/abs/math/9911094)
for such degree bounds). Solving its fixed-size coefficient
system over \(\mathbb Q(s)\) and clearing a nonzero minor
gives an integer polynomial \(P_i(s)\) of bounded degree and
polynomial height, vanishing at the actual \(X_i\).
Rational root bounds give the required polynomial height.
Undo the coordinate change and separately clear the two
pairs of forms of the affine parametrization. No bounded
height of a parametrization is simply presumed.

## 2. Both-boundary binomials

Consider a chart
\[
 A_1(t)a^D+B_1(t)b^D=0,\qquad D\ge1,
 \qquad A_1(z)=B_1(0)=0 .
\]
Strip common polynomial factors first, placing their bounded
list of true roots in the \(L\)-cost fixed-score branch.
Hereafter \(A_1,B_1\) are coprime. For a real surviving point,
\[
 |B_1(t)|=g|a|^D,\qquad |A_1(t)|=g|b|^D,
 \qquad  g\mid\operatorname{Res}(A_1,B_1)\ne0 .
\]
Write \(B_1=t^m B_2,\ A_1=(z-t)^k A_2\) with maximal \(m,k\).
If \(m\le D\), every prime dividing \(B_2(t)\) divides \(g\)
or \(a\); a prime dividing \(a\) divides \(t\), and hence
divides the fixed nonzero \(B_2(0)\). If \(m>D\), directly
\(B_2(t)\mid g\), since \(a\mid t\). There are divisor-many,
or \(L\) smooth, possible polynomial-height values \(B_2(t)\).
In the smooth case, for fixed small \(\epsilon>0\) use
Rankin's bound \(M^\epsilon\prod_{\ell\mid N}(1-\ell^{-\epsilon})^{-1}\)
with a polynomial-height \(N\); since \(\ell_j\ge j+1\)
the product is \(M^{o(1)}\). If \(B_2\) is nonconstant,
this leaves only \(L\) true \(t\)'s. The same holds using
\(A_2\) at \(z\). In particular this treats one direction
of rational graphs without requiring that \(t\) be a rational
function of \(R\).

In the pure binomial remainder, outside the primes dividing
\(g B_2 A_2 z\), the exponents of \(t,z-t\) are multiples of
\(e_1=D/(D,m)\) and \(e_2=D/(D,k)\), respectively.
If \(m>D\), these same valuations force \(t\) smooth outright;
if \(e_1=1\) and \(m\le D\), then \(m=D\) and \(t/a\) is smooth.
In the latter case \(t/(d a)\) is a member of a subpower
menu of true quadratic factors (the divisor \(d\mid z\)
is already known), hence \(L\) words via the norm bound.
The analogous statements hold for \(k,e_2\).

In the remaining \(e_1,e_2\ge2\) case, peel off powers of
the fixed-support primes to obtain
\[
 C_1 X^{e_1}+C_2 Y^{e_2}=z ,
\]
with \(L\) possible coefficient pairs and coprime \(X,Y\).
If the exponents have a common divisor \(j\ge2\), absorb the
extra powers into \(X,Y\). For \(j=2\) use a quadratic norm,
and for \(j\ge3\) use the same uniform binary Thue–Mahler
bound. For unequal exponents one may also use
[Pila's uniform integral curve bound](https://www.numdam.org/item/AST_1995__228__183_0/):
the curve is absolutely irreducible (Eisenstein at a simple
root of \(C_2 Y^{e_2}-z\) in \(\mathbb C[Y]\)), its degree
is \(\max(e_1,e_2)\) and the enclosing box has side
\(O(M^{3/\min(e_1,e_2)})\). This gives \(L M^{3/(e_1e_2)}\),
enough for \(Ln\) at the critical \(M\asymp n^2\) since
\(e_1e_2\ge6\). At other heights this estimate has exactly
its stated loss; it is not an all-height assertion.

## 3. One power dyad saves the height cutoff in additional cases

Suppose the absolute first dyad score is a perfect \(e\)-th
power outside a fixed polynomial-height prime support, \(e\ge2\).
The following estimates count **actual** dyads on the original
alphabet (and then use the true complementary score to pass
to complete words). Both are \(Ln\) at all heights.

**Every fixed cubic, \(e\) even.** Fix one actual root \(x\),
and put \(V_1=x+y\), \(B=x^2-xy+y^2+\kappa\). Their gcd
divides \(3x^2+\kappa\) by reducing \(B\) at \(y=-x\).
A zero of this fixed quadratic gives only \(O_\kappa(1)\) roots
\(x\), which cost \(O_\kappa(n)\). Otherwise add its primes
to the fixed support. Outside that support each nonzero factor
of \(t=V_1B\) separately has \(e\)-divisible valuations.
Thus \(B=v_0 s^e\) for one of \(L\) signed support coefficients
\(v_0\) (just retain each exceptional valuation modulo \(e\)).
The exact norm identity
\[
 (2V_1-3x)^2-4v_0(s^{e/2})^2=-3x^2-4\kappa
\]
has nonzero right side except at another \(O_\kappa(1)\)
roots. The uniform ordinary quadratic norm estimate in the
[paired-factor receiver, §8](original-paired-sum-rational-contour-receiver.md#8-true-projection-fibres-and-same-native-adaptive-conic-pencils)
gives \(L\) possibilities for \(V_1\), hence for \(y\), for
each remaining actual \(x\).

**Pure cubic, all \(e\ge2\).** Write
\(B=N_{\mathbb Q(\omega)/\mathbb Q}(x+\omega y)\) in the
fixed Euclidean Eisenstein ring, \(\omega^2+\omega+1=0\).
Fix \(x\ne0\). After adding primes of \(3x\) to the support,
\(V_1,B\) are coprime outside it, and the two conjugate
Eisenstein factors of \(B\) are coprime outside it too:
a common prime ideal away from \(3\) divides both \(y\)
and \(x\). Inert primes outside the support cannot occur.
Unique factorization gives
\[
                 x+\omega y=\sigma (c_1+\omega c_2)^e
\]
for \(L\) coefficient choices \(\sigma\) (units and prime
exponents modulo \(e\) above that support). The coefficient
of \(1\) on the right is the prescribed integer \(x\ne0\).
As a binary form in \(c_1,c_2\), this coefficient is a
linear combination with nonzero coefficients of two
independent \(e\)-th powers, the form and its conjugate.
Thus it has \(e\) distinct projective roots. For \(e\ge3\)
apply the uniform Thue–Mahler result in §1 (the common gcd
of \(c_1,c_2\) divides \(x\)); \(e=2\) was just proved.
This gives \(L\) actual companions per root. The discarded
case \(x=0\) costs at most \(n\).

For a nonpure cubic and odd \(e\) these arguments do **not**
give an \(L\) bound per root. From the same coprimality
decomposition one obtains
\(v_0s^e=u_0^2r^{2e}-3xu_0r^e+3x^2+\kappa\)
at a fixed root \(x\). Outside the two fixed quadratic
exceptional sets the right side has a simple root, so this
curve is absolutely irreducible by Eisenstein. The enclosing
box has maximum side \(M^{2/e}\) and its degree is \(2e\);
Pila gives \(M^{1/e^2+o(1)}\), not a subpower bound.
Attempting to replace the fixed Eisenstein field in the proof
by the varying quadratic field introduces odd class-group
torsion; no uniform subpower estimate is used here.

These estimates do not supply an early curve on the original
arbitrary stock. The genus-zero theorem does not cover arbitrary
positive-genus multi-term both-boundary contours. All current
tests distinguish a true score or ratio from a congruence and
from a frequency chosen after the targets are observed.


## 4. A positive-genus square-discriminant branch

There is an all-height \(L\) (not just \(Ln\)) receiver when the
actual score–ratio equation is quadratic in \(R\) and its
discriminant polynomial \(\Delta(t)\) has three distinct
odd-multiplicity roots \(\rho_1,\rho_2,\rho_3\) in a number field
\(K\) that is a bounded quadratic tower over \(\mathbb Q\).
Use the field generated by the chosen roots if it has this
property. In particular three rational roots, or a rational
root plus a conjugate quadratic pair, suffice. The coefficient,
root, and field-discriminant heights of this bounded-degree
data are polynomial in \(M\). The last assertion follows, for
a field generated by the roots, by taking a small integral
primitive combination after clearing root denominators and
bounding the discriminant of its polynomial.

A rational ratio at true integer \(t\) forces \(\Delta(t)\)
to be a rational square. Zeros of \(\Delta\), and of the
quadratic leading coefficient, already give a bounded list
of true scores. Otherwise, choose a set \(S\) of places of
\(K\) over the archimedean place and over the primes of one
nonzero polynomial-height integer. It can clear the original
coefficient denominators, root denominators and all inverse
differences \((\rho_i-\rho_j)^{-1}\), and ensure that the
cofactor of each root in \(\Delta\), evaluated at that root,
is a unit outside \(S\). The latter cofactor is nonzero even
if its root has multiplicity greater than one, by removing
the full multiplicity first. It follows by taking valuations
of the square \(\Delta(t)\) that each \(t-\rho_i\) has even
valuation outside \(S\).

There are at most \(L\) such square classes in \(K^\times\),
uniformly here. The square classes with even outside valuation
map to \(\mathrm{Cl}(\mathcal O_{K,S})[2]\) by halving the outside
principal divisor, with kernel a quotient of the \(S\)-units
modulo squares. Unit rank is bounded by \([K:\mathbb Q]+|S|\).
For completeness the quadratic-tower class-group bound needs
no uniform conjecture on arbitrary moving fields. In a
quadratic extension \(L'/K'\), write \(\sigma\) for conjugation.
On \(V=\mathrm{Cl}(L')[2]\), \((\sigma-1)^2=0\) over
\(\mathbb F_2\), so \(\dim V\le2\dim V^\sigma\).
Strongly ambiguous classes are generated by extended ideals
of \(K'\) and the ramified primes. The quotient of ambiguous
by strongly ambiguous classes injects into
\(\mathcal O_{K'}^\times/N\mathcal O_{L'}^\times\):
if \(\sigma\mathfrak a/\mathfrak a=(\alpha)\), use \(N\alpha\);
triviality after altering by a unit gives a norm-one generator
and Hilbert 90 makes the class strongly ambiguous. This unit
quotient is killed by squaring and has bounded rank. Thus each
quadratic step bounds the new \(2\)-rank by twice the old rank
plus a bounded multiple of the number of ramified primes.
Iteration gives \(O(1+\omega(N))\) throughout the bounded
tower, after including its discriminant primes in \(N\).
Localizing the class group cannot increase its \(2\)-rank.

Fix the three square-class choices, adjoin their square roots,
and in this bounded-degree field write \(\alpha_i^2=t-\rho_i\).
The three differences \(\alpha_1-\alpha_2,\alpha_2-\alpha_3,
\alpha_3-\alpha_1\) are nonzero \(S\)-units: each multiplied
by the corresponding sum is \(\rho_j-\rho_i\), and both
factors are integral outside \(S\) (all statements are made
after increasing \(S\) to its places upstairs). Their sum is
zero, so the [uniform three-term unit bound, Theorem 5](https://ir.cwi.nl/pub/2463/2463D.pdf#page=14)
gives only \(L\) projective triples. Put \(u=\alpha_1-\alpha_2\),
\(v=\alpha_2-\alpha_3\), \(\lambda=u/v\). Because
\[
 (\rho_2-\rho_1)/u-(\rho_3-\rho_2)/v=u+v ,
\]
one gets
\(v^2=((\rho_2-\rho_1)/\lambda-(\rho_3-\rho_2))/(\lambda+1)\),
where \(\lambda+1\ne0\). This recovers at most two triples
of \(\alpha_i\) and hence \(O(1)\) true \(t\)'s per projective
triple. Once \(t\) is known, both physical dyad scores are
fixed and have \(L\) realizations. Arbitrary moving root
fields not covered by the tower, or equations with no such
square-discriminant structure, do not follow from this
argument.

[Finite Actions regression](../experiments/original_rational_dyad_ratio_and_power_contours.py)
checks genuine rational chart words, reciprocal denominator divisibility,
power packets, and the original binomial valuation identities. It is not
used for the asymptotic estimates.

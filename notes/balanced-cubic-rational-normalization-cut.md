# Removing rational auxiliary curves at the balanced cubic endpoint

This is a local cut in the balanced continued-fraction argument, not a
uniform exclusion of the endpoint. Let \(P\in\mathbb Z[x]\) be a fixed
cubic with leading coefficient \(p_3\ne0\), \(M\asymp n^2\), and let
\(a/q_0\) be a reduced convergent to \(\omega\), followed by \(q_1\).
In the balanced case both denominators are \(n^{5+O(\zeta)}\), where
\(\zeta\) is small. Write \(\lambda=q_0\omega-a\). The actual
selected root and integer index satisfy
\[
 |\,\lambda P(x)-q_0\theta-k\,|\le q_0\epsilon,\qquad
 aP(x)+k\equiv0\pmod {q_0},\qquad \epsilon\le n^{-4+O(\zeta)}.
 \tag{1}
\]
Local counting boxes have \(x\)-side \(X\le n^{4/3+O(\zeta)}\) and
\(k\)-side \(L\le n^{1+O(\zeta)}\). Suppose an auxiliary factor
\(F(x,k)\in\mathbb Z[x,k]\) has bounded degree, polynomial coefficient
height, is absolutely irreducible, and has geometric genus zero.
Apart from horizontal or vertical factors and the already negligible
low-\(x\)-degree cases, the balanced endpoint leaves
\(\deg_x F=3\), \(1\le\deg_k F\le4\).

* If \(\deg_k F\ge2\), the contribution of this rational factor
  is \(O_{P,W,\eta}(M^\eta)\) per box, where \(W\) bounds its degree.
* If \(\deg_k F=1\), a factor with \(K\ge n^{1/3-\delta}\) actual
  points, for sufficiently small fixed \(\delta,\zeta\), supplies a
  new convergent of denominator \(n^{3+O(\delta+\zeta+\eta)}\)
  whose successor is in \(n^{5+O(\delta+\zeta+\eta)}\).
  Thus it is excluded by the smaller-predecessor exit, applied
  to the original near-full arc. This is not asserted to be a
  standalone subpower bound on every such graph without that exit.

The same-modulus argument for the first assertion is elementary except
for standard fixed-degree height/Thue facts detailed below. There is
no assertion here about factors of positive geometric genus.

## 1. A polynomial-height rational normalization

Assume both coordinates are nonconstant; a constant-coordinate factor
can be counted directly in (1), using the usual root-pitch bound when
\(k\) is fixed. Singular points contribute \(O_W(1)\) by Bézout.
With fewer than three nonsingular rational points in the box there
is nothing to show for the local count. Otherwise choose three
actual nonsingular integral points. The smooth projective normalization
has genus zero and a rational point, so it is \(\mathbb P^1_{\mathbb Q}\).
Fix its parameter by making \(0,1,\infty\) map to the three
chosen points in a fixed order.

Write the maps for \(x\) and \(k\) as two coprime pairs of homogeneous
binary forms, of respective degrees \(r=\deg_k F\) and \(s=\deg_x F\).
These are the exact degrees of the coordinate functions on the
normalization, by looking at their generic fibers. In one of finitely
many coefficient charts, normalize a specified nonzero coefficient of
each pair to one. Encode each coprimality condition by adjoining a
variable times its homogeneous resultant equal to one. Substitute the
pairs into \(F\) and set every coefficient of the cleared numerator
to zero. Evaluating at \(0,1,\infty\) and cross multiplying gives the
prescribed three pairs of affine coordinates; the nonzero-resultant
conditions ensure these are not indeterminate or poles.

In this chart the polynomial system has a unique complex point.
Indeed any solution gives a nonconstant rational map to the
curve of the prescribed coordinate-function degrees, hence has
covering degree one. Such a map lifts to an isomorphism of the
normalizations; two maps differ by a projective transformation of
the parameter. It is uniquely fixed by the three nonsingular
images. The two coefficient scales and resultant witnesses are
also unique. The system has a fixed bounded number and degree of
equations and variables, and all its input coefficients have
height \(M^{O_W(1)}\).

Here is one justification that the unique rational point of this
system has polynomial height, without needing normalization
algorithms of uncontrolled size. For a coordinate \(Z\) whose
value is \(z\), adjoin \(1-Y(Z-z)=0\). There is no common complex
zero. The usual degree part of the effective Nullstellensatz
(e.g. [Krick–Pardo–Sombra](https://arxiv.org/abs/math/9911094))
gives an identity of bounded degree, uniformly in the coefficients.
Substitute \(Y=(Z-z)^{-1}\) and clear denominators. This expresses
\((Z-z)^B\) in the original ideal by coefficients of bounded degree,
with \(B=O_W(1)\). We only use existence of this bounded identity.
Now find a bounded-degree ideal combination whose output is a
polynomial in \(Z\) alone with coefficient one on \(Z^B\) and
zero at higher powers. This is a consistent rational linear system
of fixed size made from the original input coefficients, with no
use of \(z\) as input. Minors give one such combination and
output polynomial of height \(M^{O_W(1)}\); the rational-root
theorem applied to the nonzero output gives the claimed bound
on \(z\). Thus all parameter coefficients can be cleared to
integral binary forms of polynomial height.

For later counting, any rational parameter \((u:v)\) of an
actual point has a primitive representative of polynomial height.
For example the nonconstant \(x\)-map \(A/B\) gives
\(A(u,v)-xB(u,v)=0\), a nonzero homogeneous polynomial of fixed
degree and polynomial height. Dehomogenize and apply the rational
root theorem, allowing the one point \(v=0\) separately.

## 2. At least two poles: a binary-form count

Consider one coordinate \(A(u,v)/B(u,v)\) in coprime integral
homogeneous form. At a parameter giving an affine integral value,
\(B(u,v)\ne0\) and \(B(u,v)\mid A(u,v)\). Dehomogenize at \(v=1\)
and \(u=1\) separately. In each chart the two polynomials are
coprime, including when one degree drops. Univariate Bézout and
homogenization give identities of the form
\[
 U_1A+V_1B=c_1v^{j_1},\qquad U_2A+V_2B=c_2u^{j_2}
\]
with nonzero integral \(c_i\) of polynomial height. Because
\(\gcd(u,v)=1\), these two identities imply
\(B(u,v)\mid c_1c_2\). Apply this to both coordinate denominators.

If an irreducible binary factor \(C\) of either denominator has
degree at least two, then \(C(u,v)\) is a nonzero divisor of
one of the same fixed polynomial-height integers. This remains
true for repeated factors: use integral primitive factors and drop
their multiplicities. Their heights are polynomial by the
fixed-degree factor bound (or univariate Kronecker substitution
and the Mahler bound). For degree at least three, the uniform
primitive-solution theorem of
[Bombieri–Schmidt, On Thue's equation](https://doi.org/10.1007/BF01405092)
bounds each value by \(O_W(W^{\omega(|C(u,v)|)})\); including the
divisor choices costs \(O_{W,\eta}(M^\eta)\).

For an irreducible quadratic \(C=A_2u^2+B_2uv+C_2v^2\), complete
the square:
\[
 (2A_2u+B_2v)^2-(B_2^2-4A_2C_2)v^2=4A_2 C(u,v).
\]
The discriminant is nonsquare and the right side nonzero.
Writing the discriminant as a square times its squarefree part
gives an algebraic-integer norm equation in a quadratic field.
Principal ideals of that norm number at most divisor-size
(by prime ideal factorization). Generators of the same ideal
differ by a unit; the two embeddings are polynomially bounded
and bounded away from zero by an inverse polynomial, so there
are \(O(\log(2M))\) possible real unit multiples, using the
uniform lower bound \((1+\sqrt5)/2\) for a nontrivial positive
absolute value above one. Imaginary quadratic fields have at
most six units. This gives the same bound uniformly in the field.

If instead all denominator factors are rational linear and
two distinct ones occur across the two coordinates, choose
their nonzero values from the fixed divisor lists; two
independent linear forms determine \((u,v)\). This handles
all cases with at least two geometric poles, including poles
at infinity (the homogeneous linear factor \(v\)).

## 3. One pole: polynomial parametrization and exact cubic lifting

With a single geometric pole shared by the two nonconstant
coordinate maps, both binary denominators are powers of the
same rational linear form. Its coefficients have polynomial
height, as a primitive factor of a bounded-height binary form.
A projective transformation sends that pole to infinity with
polynomial-height coefficients. For instance if the line is
\(c u+d v=0\) with \(c\ne0\), set
\(u=v'-d u'\), \(v=c u'\), so that \(c u+d v=c v'\).
The other case is already at infinity. The transformed maps
are rational polynomials of the same degrees \(r,s\).

We prove a general congruence lemma for these parametrizations.
Suppose
\[
 x=R(t)/D,\qquad k=S(t)/E,\qquad
 \deg R=r\ge1,\quad \deg S=s<3r,
\]
with polynomial-height integral data and positive denominators.
If \(t=u/v\) is reduced and \(x\) integral, then
\(v\mid\operatorname{lc}(R)\) by multiplying through by \(Dv^r\)
and reducing modulo \(v\). Hence there are divisor-many possible
\(v>0\); fix one and work with the integer numerator \(u\) as
parameter, changing the polynomials and denominators accordingly.
Denote the leading coefficient of the resulting \(R\) by \(c\).
On every actual parameter, (1) implies the exact congruence
\[
 H(t)=a E D^3P(R(t)/D)+D^3 S(t)\equiv0\pmod {D^3E q_0}.
 \tag{2}
\]
Its top coefficient is \(a E p_3c^3\), with no cancellation since
\(s<3r\). At a prime \(\ell^e\Vert q_0\), remove the
coefficient content of \(H\) from the modulus, capped by
the modulus valuation. The effective exponent is at least
\[
 3v_\ell(D)+e-3v_\ell(c)-v_\ell(p_3),
\]
clamped at zero, since \(a\) is a unit.
A polynomial primitive modulo \(\ell\), of degree at most \(d\),
has at most \(d\) root classes of pitch \(\ell^{\lceil e'/d\rceil}\)
modulo \(\ell^{e'}\): otherwise interpolate all coefficients at
\(d+1\) root representatives distinct modulo that pitch, and
every coefficient has positive \(\ell\)-valuation. Apply this
with \(d=3r\). At primes dividing \(D\) but not \(q_0\), use
integrality \(R(t)\equiv0\pmod D\) and the same lemma with
\(d=r\), having first chosen \(D,R\) primitive together.

CRT therefore restricts \(t\) to \(O_{W,\eta}(M^\eta)\) progressions
\(t=t_0+Tj\) satisfying
\[
 |c|T^r/D\gg_P q_0^{1/3}.
 \tag{3}
\]
Indeed the inequality of valuations follows prime by prime
from the displayed effective exponents, with only the fixed
\(p_3\) factor lost. The quantity on the left of (3) is the
absolute leading coefficient of \(x(t_0+Tj)\). If a real
polynomial of degree \(r\) and leading coefficient \(L_0\)
falls in an interval of width \(X\), its argument is in a
union of at most \(r\) intervals of length
\(O_r((X/|L_0|)^{1/r})\): factor after subtracting the interval
center, and at least one distance to a complex root is
small. Thus the count per progression is
\(O_r(1+(X/q_0^{1/3})^{1/r})\). At the endpoint
\(X\ll q_0^{1/3}\), this is bounded. In our hard shape
\(s=3,r=\deg_k F\ge2\), so \(s<3r\) holds.

## 4. The degree-one-in-\(k\) endpoint

Here \(F=A(x)k+B(x)\), with \(A,B\) coprime. If \(A\)
is nonconstant, the same univariate Bézout argument gives
\(A(x)\mid\operatorname{Res}(A,B)\) up to a nonzero fixed
polynomial-height constant; divisor-many values each allow
at most \(O_W(1)\) roots. Otherwise \(k=R(x)/D\)
with \(R,D\) primitive together, and only \(\deg R=3\)
is needed in the hard shape. Let \(c=\operatorname{lc}(R)\).
Equation (1) implies \(H(x)=DaP(x)+R(x)\equiv0\pmod{Dq_0}\).
Put \(g=\gcd(q_0,\text{all coefficients of }H)\).
For every prime dividing \(D\) the polynomial \(H\) is primitive
modulo that prime, so \((D,g)=1\). CRT and interpolation give
pitch \(T\) with \(T^3\ge Dq_0/g\), in divisor-many classes.
If \(H\equiv0\), then \(D=1\), \(g=q_0\), and the same
assertion holds with no congruence restriction.

If the graph has at least \(n^{1/3-\delta}\) points,
some class has \(K\ge n^{1/3-\delta-O(\eta)}\) distinct \(x\)'s.
From their \(x\)-span and the cubic sublevel bound for \(k\),
\[
 Dq_0/g\ll (X/K)^3\le n^{3+O(\delta+\zeta+\eta)},\qquad
 |c|q_0/g\ll L/K^3\le n^{O(\delta+\zeta+\eta)}.
\]
The rational number
\[
 \frac{Da p_3+c}{D p_3q_0}
\]
has reduced denominator \(q_*\le D|p_3|q_0/g\), since
\(g\mid Da p_3+c\). Its normalized distance to \(\omega\)
is at most \(|c|/g + q_*/(q_0q_1)\ll n^{-5+O(\delta+\zeta+\eta)}\).
By the continued-fraction criterion it is an earlier convergent
with denominator \(q_*\ll n^{3+O(\delta+\zeta+\eta)}\).
Its successor is \(\gg n^{5-O(\delta+\zeta+\eta)}\) from
the normalized error bound, and is at most \(q_0\) because
\(a/q_0\) is already a convergent. This is the small-predecessor
case of the balanced-denominator argument on the original Bohr arc.

Thus rational irreducible components cannot sustain the balanced
endpoint. Non-absolute rational factors have at most a bounded
number of rational points by intersecting conjugate components.
The unresolved local curves are absolutely irreducible of positive
geometric genus; Siegel's qualitative finiteness theorem supplies
no uniform count in this moving family.

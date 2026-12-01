# Rational one-place even nonics on the cyclic quotient axes

Consider the actual pure cubic score surface
\[
4z^3+s(3t^2+s^2)=4L,\qquad L\in\mathbb Q^\times\setminus\mathbb Q^{\times3}.
\]
Suppose an integral nonconstant curve defined over \(\mathbb Q\) has
rational normalization with one pole place, pole orders
\(\operatorname{pole}(s,z,t)=(6,8,9)\), and is invariant under the
**actual** involution \(t\mapsto-t\). Let \(u\) be the coordinate on
the resulting rational plane quotient. In the
[canonical noncube quotient](even-degree-nine-noncube-quotient-and-cyclic-shapes.md),
the value of \(u\) at the flex-plane point \((s,z)=(0,\theta)\),
\(\theta^3=L\), has the form
\[
u=A_0\theta+B_0\theta^2.
\]
The linear cyclic axis \(B_0=0\) is impossible, allowing arbitrary
rational quotient shift. This is an exclusion of rational images in
one supplied chart, not an assertion about genuinely sheared
images or about cover of arbitrary ternary stars.

## 1. Normalization and the exact branch requirement

The quotient has a rational pole (the unique place is Galois
invariant). The two functions \(s,z\) descend with pole orders
\(3,4\) and can be written
\[
s=\sigma(u^3-j),\qquad
z=(u+\lambda)\sigma(u^3-j)+d u,\qquad
j=A_0^3 L,\quad d=1/A_0.
\]
Indeed at \(s=0\) the three images \((0,\theta)\) are simple
points of the plane equation, as its \(z\)-derivative there is
\(12\theta^2\). Their inverse \(u\)'s are the three conjugates
of \(A_0\theta\). The leading coefficients of \(s,z\) agree
after scaling \(u\); polynomial division leaves a remainder
of degree at most two with value \(d u\) on these three
distinct parameters. In particular \(\sigma,d,j\ne0\).

With \(b=d/\sigma\), substituting into the actual score equation
gives \(t^2=-(4\sigma^2/3)P(u)\), where
\[
 P(u)=\big((u+\lambda)^3+1/4\big)(u^3-j)^2
    +3b(u+\lambda)^2u(u^3-j)+3b^2(u+\lambda)u^2+b^3 .
\]
For example the constant last term uses \(L=d^3j\), so that
\((d^3u^3-L)/(u^3-j)=d^3\). The double cover of the quotient
has a branch at infinity because \(\deg P=9\). If its smooth
normalization has genus zero, Riemann--Hurwitz leaves precisely
one finite branch point. That point is rational because it is
the unique root occurring with odd multiplicity. Thus
\[
 P(u)=(u-a)Q_4(u)^2
\]
for \(a\in\mathbb Q\) and a monic rational quartic \(Q_4\).
This permits collisions within the square factor and even a
multiple root at \(a\); no immersivity is assumed.

## 2. Nonzero quotient shift

Start with \(Q=u^4\) and successively add its four lower terms.
For \(i=3,2,1,0\), adding
\[
 \tfrac12[u^{5+i}]\{P-(u-a)Q^2\}\,u^i
\]
cancels that coefficient, without changing any higher
coefficient. The only denominators here are fixed powers
of two. The remaining five coefficients of \((u-a)Q^2-P\),
in powers \(u^4,\ldots,1\), all must vanish. In the polynomial
ring over \(\mathbb Q\) in \(a,\lambda,j,b,w\), they generate
the unit ideal together with \(w\lambda jb-1\). The
[exact regression](../experiments/rational_even_nonic_cyclic_axis_checks.py)
constructs this ideal from the displayed polynomial. It checks
both a singleton Gröbner basis \(1\) and a lifted combination of
the original generators equal to \(1\), over \(\mathbb Q\).
Thus the whole nonzero-shift case is empty, not only its
rational points.

## 3. Zero quotient shift

For \(\lambda=0\), put \(x=A_0s\), \(J=A_0^3L\),
\(e=1/(\sigma A_0)\). Then
\[
 u^3=J+ex,\qquad
 3(A_0t)^2=-P_3(x),\qquad
 P_3=4ex^3+(1+4J+12e)x^2+12(J+e)x+12J+4e .
\]
Every odd-multiplicity root of \(P_3\) other than \(-J/e\)
lifts to three distinct odd-multiplicity roots in \(u\).
The only possible odd root of \(P_3\) is therefore
\(a=-J/e\), so
\[
 P_3(x)=4e(x-a)(x-v)^2 .
\]
The repeated root \(v\) is rational, including the triple-root
case. Solving \(P_3(v)=P'_3(v)=0\) gives
\[
 J=-\frac{v(v-2)}{4(v^2+4v+6)},\qquad
 e=-\frac{3v(v+2)}{4(v+1)^2(v^2+4v+6)}.
\]
The excluded pivot \(v=-1\) gives inconsistent original
equations; \(v=0,-2\) would imply \(e=0\). These identities
and the \(x^2\)-coefficient show
\[
 a=\frac{2-v^2}{v(v+2)},\qquad
 J+ea=-\frac{v^4-6v^2-2v+6}{4(v+1)^2(v^2+4v+6)} .
\]
The monic quartic has no rational root, as none of
\(\pm1,\pm2,\pm3,\pm6\) is a root. This contradicts \(J+ea=0\).

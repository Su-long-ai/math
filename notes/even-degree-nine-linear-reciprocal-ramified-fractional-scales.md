# Fractional weighted scales are impossible at ramified primes

At any \(p>3\) supporting the true score cubeclass (that is,
\(v_p(L)\not\equiv0\bmod3\)), the minimum \(\theta\) defined in
the [weighted reduction](even-degree-nine-linear-reciprocal-ramified-weighted-reduction.md)
is in fact an integer. This pays only for the nonintegral
weighted minima with denominator two or three, not for all
nonintegral charts.

Use the rescaled integral variables of that note but omit primes
on their names. If \(\theta\) is fractional, the preceding
reduction proves that \(h,k,K,d\) have positive valuation.
Of the remaining parameters, only \(a\) is a unit in the
denominator-two case, and only \(b\) in the denominator-three
case. Define the exact reference cubic
\[
 B=x^3+l x^2+a x+b .
\]
The exact monic polynomial \(P\) of that note becomes \(B^3\)
when \(h=k=K=0\), with the remaining parameters untouched.
We have
\[
 P=J^3-3d^2Q^2J+2d^3Q^3,\qquad J=V+dQ ,
\]
where \(d\) is the rescaled coefficient and all polynomials
are integral.

## 1. First-order corrections about the cubic

Write \(\rho=v_p(d)>0\) in the rescaled variables and
\(t_0=\min(v_p(h),v_p(k),v_p(K))>0\).
The coefficient valuation of \(J-B\) is at least
\(\min(t_0,2\rho)\): otherwise the leading difference
\(J^3-B^3\) would be \(3B^2(J-B)\) at its strictly lowest
valuation, while \(P-B^3\) starts at valuation \(t_0\)
and the other affine terms at \(2\rho\). The residue coefficient
3 is nonzero.

At the lowest grade \(t_0\), the correction to \(P-B^3\)
is linear in \(h,k,K\). Its components modulo the square of the
residue cubic \(\bar B\), in that order, are as follows. We
omit bars on coefficients in this table:
\[
 \begin{array}{c|c|c|c|c}
 &B & \partial_h P &\partial_k P &\partial_K P\\ \hline
 a\ne0,\ b=l=0 &x(x^2+a)&a(x^2+a)^2&-3a x(x^2+a)^2&-a x^2(a+2x^2)\\
 b\ne0,\ a=l=0 &x^3+b&b(2b+x^3)&3b x(2b+x^3)&-b(b+2x^3)
 \end{array}
\]
In each row the three classes are linearly independent over the
residue field. In the first row the odd column is nonzero and
the even columns differ in their constant term. In the second
row the \(h,K\) columns are independent in \(1,x^3\) since
the two-by-two determinant is \(-3b^3\), and the \(k\) column
is supported on \(x,x^4\). The polynomials are remainders of
degree below six, so coefficient comparisons here are literal.

If \(t_0<2\rho\), divide by an element of valuation \(t_0\)
and reduce. The exact comparison would place a nonzero linear
combination of those three classes in the zero class, since
this grade of \(J^3-B^3\) is divisible by \(\bar B^2\).
This is impossible. Thus \(t_0\ge2\rho\) and
\(v_p(J-B)\ge2\rho\) coefficientwise.

Now divide the exact comparison by \(d^2\) and reduce modulo
the maximal ideal and \(\bar B^2\).
The affine correction is \(-3\bar Q^2\bar B\).
When only \(b\) is a unit, \(\bar Q=x^2\) by the formula for its
constant term. The correction is \(3b x(x^3+b)\) modulo
\(\bar B^2\). It is not in the span of the three displayed
classes: its part on \(x,x^4\) is not proportional to the
\(k\) column. This excludes denominator three.

When only \(a\) is a unit, \(\bar Q=x^2+a\). The correction
is \(-3a x(x^2+a)^2\), exactly the \(k\) column.
Independence therefore forces
\[
 v_p(k)=2\rho,\quad k/d^2\equiv1,\qquad
 v_p(h),v_p(K)>2\rho .
\]

## 2. Exact root comparison excludes denominator two

Continue in the latter case. Put \(s=v_p(b)>0\) and
\(t=v_p(h)>2\rho\).
Since \(H=k(a/b)^2\) is in the score cubeclass and is invariant
under the weighted coordinate rescaling,
\(s=\rho\) would give \(v_p(H)=0\), not a ramified score prime.
Thus \(s\ne\rho\).
The field relation
\(a^2k^2+abh+kb^2=0\), with \(a\) a unit, gives exactly
\[
 t=2\rho+s\quad(s<\rho),\qquad
 t=4\rho-s\quad(s>\rho).
\]
For example the first and third terms have valuations
\(4\rho\) and \(2\rho+2s\), distinct; the middle must equal
their minimum. In particular \(2\rho<t<3\rho\).

Let \(w\) be the Hensel root of \(B\) reducing to zero. It
exists since \(B'(0)\equiv a\) is a unit, and
\(v_p(w)=s\) from \(w(w^2+l w+a)=-b\).
By \(v_p(J-B)\ge2\rho\), we have \(v_p(J(w))\ge2\rho\).
The exact affine expression for \(P\) therefore gives
\(v_p(P(w))\ge3\rho\), since \(Q(w)\) is integral.

On the other hand put \(R=x^3-3kx-h\), \(T=ax^2+bx-2ak\),
\(Z=(x+l)R+T\). A division identity on the exact field relation is
\[
 RP=Z^3+KR^3-C,\qquad
 C=a^3h^2-8a^3k^3-3a^2 b h k+b^3h .
\]
Indeed the remainder of \(T^3\) modulo \(R\) has just this
constant term on the field relation.
At \(w\), the identity for \(B(w)=0\) gives
\(Z(w)=(w+l)(-3kw-h)-2ak\), of valuation at least \(2\rho\).
If \(s<\rho\), the unique lowest term of \(R(w)\)
is \(w^3\), of valuation \(3s\), and the unique lowest term
of \(C\) is \(b^3h\), of valuation \(4s+2\rho<6\rho\).
The term \(K R(w)^3\) has valuation greater than \(2\rho+9s\).
If \(s>\rho\), the unique lowest term of \(R(w)\) is \(-h\),
of valuation \(t\), and the unique lowest term of \(C\)
is \(a^3 h^2\), of valuation \(2t<6\rho\). Then
\(K R(w)^3\) also has strictly larger valuation.
In both cases the right side of the division identity has
the valuation of \(C\), hence
\(v_p(P(w))=t<3\rho\). This contradicts the affine expression.

The remainders and the exact division identity are reproduced
by the [symbolic check](../experiments/even_degree_nine_linear_reciprocal_fractional_scales.py).

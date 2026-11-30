# Exact denominator charts for the pure quadratic secant graph

At fixed three genuine anchors take the generic irreducible
\(G(V)\), true \(r,K,w\) and field element \(\theta\) from
the [adaptive selectors](adaptive-exact-secants-and-absolute-sixth-cut.md).
On the pure-cube branch prescribe
\(K=\psi(r)=b_2r^2+b_1r+b_0\), \(b_2\ne0\), with rational
polynomial-height coefficients. Set \(z=P_3/w\) and
\(D(z)=3z^2+3z+1\). The exact relations are
\[
 G(v)=-w^3D(z),\qquad K=(3z+1+r)/D(z),\qquad
 KG(v)=(1+r)A_0(v)+B_0(v).
\]
Here \(A_0,B_0\) are the genuine two-anchor polynomials, not
new variables to be summed. These formulas concern actual
rational ratios, and \(D\) never vanishes over the reals.

## 1. All extra good score primes are exactly the true ratio poles

Omit the finite support \(S\) of the fixed nonzero polynomial-height
product consisting of coefficient denominators, \(6b_2\)'s numerator,
\(\operatorname{Res}(A_0,G)\), and the two cleared resultants
testing \(\psi(\theta)\) and \(\theta^2-\theta+1\).
Both are nonzero by the degree-three nature of \(\theta\).
This is the same support logic as the
[pure leading-square cut](pure-secant-conics-cubic-score-class-closure.md).

For any prime outside \(S\) with \(e=v_\ell(w)>0\), \(A_0(v)\)
is a unit and \(r\equiv\theta(v)\bmod\ell\), so \(K=\psi(r)\)
is a unit. Then \(v_\ell(P_3)\ge e\): otherwise the true
numerator \(w(3P_3+(1+r)w)\) has valuation \(e+v_\ell(P_3)\)
and the true difference quotient has valuation \(2v_\ell(P_3)\),
making \(K\) a nonunit. With \(z\) now integral, \(D(z)\) is a
unit, since a simultaneous zero with \(3z+1+r\) would force the
omitted \(\theta^2-\theta+1\) zero. Thus \(v_\ell(G)=3e\).

If \(w\) is a unit and \(d=v_\ell(G(v))>0\), then \(r\) cannot
be integral. Otherwise \(K=\psi(r)\) would be integral, and
the exact eliminant \(KG=(1+r)A_0+B_0\) would force
\(r\equiv\theta\), while \(D(z)\equiv0\) and \(K\) integral
would again force \(r^2-r+1\equiv0\). If \(r\) has pole order
\(h>0\), the true \(K\)-ratio has pole order \(h+d\) and the
quadratic \(\psi(r)\) has pole order \(2h\). Hence \(h=d\).
Conversely, any pole of \(r\) outside \(S\) has \(w\) a unit,
by the first paragraph; \(G(v)\) cannot be a unit, since
\(KG=(1+r)A_0+B_0\) would then give pole order at most \(h\),
contrary to \(2h\). This proves the two supports are identical,
with their entire valuations.

## 2. Two supported denominator coordinates

Let \(d_r>0\) be the reduced denominator of the actual \(r\).
By §1,
\[
                     \Lambda=d_r w^3/G(v)=-d_r/D(z)
\]
is a rational number supported on \(S\). There are only
\(M^{o(1)}\) such possibilities at polynomial height: for a
given \(S\) with product at most a fixed power of \(M\), the
bounded-height supported-integer count applies to numerator
and denominator separately. Since \(d_r\) is an integer,
\(D(z)=-d_r/\Lambda\) is integral outside \(S\). If \(z\) had
a pole outside \(S\), the leading \(3z^2\) would be of
unique least valuation and \(D(z)\) could not be integral.
Thus the actual reduced denominator of \(z\) is also
supported on \(S\), another subpower menu. This does **not**
bound its numerator.

A second rational coordinate
\[
                    R=b_2 r-1/D(z)
\]
has reduced denominator supported on \(S\). Write
\(r=c/d_r\) with \((c,d_r)=1\). At any good pole of \(r\)
of order \(a\), clear \(d_r^2\) in
\((3z+1+r)/D(z)=\psi(r)\) using \(D(z)=-d_r/\Lambda\).
Modulo \(\ell^a\) this gives \(c(b_2 c+\Lambda)=0\), where
\(z\) is already integral and \(c\) is a unit. Thus the
numerator \(b_2c+\Lambda\) cancels the good part of \(d_r\)
in \(R=(b_2c+\Lambda)/d_r\). At any other good prime \(r\)
and \(1/D=-\Lambda/d_r\) are already integral. The exact
equation on this true remaining chart is
\[
 D(z)\bigl[R^2+b_1 R+b_2b_0\bigr]+R+b_1=b_2(3z+1).
\]
This removes the moving prime support from both denominators,
not from the numerators. Its smooth moving genus-one case
is not reduced to uniform divisor-size by these implications.

For the exceptional \(b_1^2-4b_2b_0=0\) singular cubic
discriminant, a genuine one-place algebraic chart is possible.
For instance \((b_2,b_1,b_0)=(1/4,1,1)\) gives discriminant
\(3z^2(3z+2)\) and hence a squarefree linear part. This is an
identity for the chart, not a bulk six-root example. The
[fixed-\(j\) and singular quartic cuts](fixed-j-rational-points-and-pure-secant-forecasts.md)
apply to different sectors and do not assume that this
linear part is quadratic.

# Weighted leading reduction at every ramified score prime

Consider a true mixed affine reciprocal chart in its original
coordinate \(u\), **before** setting \(d=1\), where
\(d=[u^2](W-V)/3\ne0\). Thus \(K=1/4\), and use
\[
 R=u^3-3ku-h,\quad T=au^2+bu-2ak,\qquad
 P=((u+l)^3+K)R^2+3(u+l)^2RT+3(u+l)T^2+\operatorname{quo}_u(T^3,R)
   =V^2W.
\]
The [affine normal form](even-degree-nine-linear-reciprocal-pure-axis.md)
writes \(W-V=3dQ\) for \(Q=u^2+qu+q_0\) and
\(V=(u-p_0)Q+\gamma,\ W=(u-r_0)Q+\gamma\).
The comparison of upper coefficients gives
\(q_0=a-2k+d^2+(q-l)q\).

Fix \(p>3\) at which the rational score cubeclass is ramified,
that is \(v_p(L)\not\equiv0\bmod3\), and write \(\nu=v_p\).
Put
\[
 \theta=\min\{0,\nu(d),\nu(l),\nu(q),\nu(k)/2,\nu(h)/3,
                       \nu(a)/2,\nu(b)/3\}.
\]
There are the following two alternatives:

1. \(\theta=0\) and \(\nu(d)=0\). In this case the chart
   normalized by \(u=dx\) is integral, and reduces to the
   [unique affine specialization](even-degree-nine-linear-reciprocal-ramified-reduction.md).
2. \(\theta<0\) and
   \[
       \theta<\min\{\nu(d),\,\nu(h)/3\}.
   \]
   In this case the minimum comes from \(l,q,a,b\), not from
   \(d,h,k\). The weighted leading reduction has \(h=k=K=d=0\)
   after scaling as below. If \(\theta\) has denominator two,
   only \(a\) can attain the minimum. If it has denominator three,
   only \(b\) can attain the minimum.

Choose \(\pi\) in a finite extension of \(\mathbb Q_p\)
with valuation \(\theta\), rescale \(u=\pi x\), and divide
\(P,V,W,Q\) by \(\pi^9,\pi^3,\pi^3,\pi^2\) respectively
to keep them monic. The rescaled coefficients are
\[
 (l',q',d')=(l,q,d)/\pi,\quad
 (a',k')=(a,k)/\pi^2,\quad
 (b',h',K')=(b,h,1/4)/\pi^3 .
\]
All are integral by the choice of \(\theta\), and the
\(q_0\) formula gives integrality of \(Q'\).
The rescaled \(P'\) is monic integral; so are its monic factors.
The affine relation also reduces: \(p_0/\pi,r_0/\pi\)
are integral by comparison of degree two, and the constant
then gives integrality of \(\gamma/\pi^3\).
In particular if \(d'\) reduces to zero, we have
\(\overline V'=\overline W'\) and \(\overline P'=\overline V'{}^3\).

The valuations of the two true terms in
\(h=A_0^3L+B_0^3L^2\) differ modulo three, and their sum of
valuations is \(3\nu(k)\) for \(k=A_0B_0L\). Hence
\[
 \nu(h)\not\equiv0\bmod3,\qquad 2\nu(h)<3\nu(k).
\]
In particular \(k'\) always reduces to zero.
We claim \(\theta\ne\nu(h)/3\). Otherwise this minimum is
noninteger with denominator three and negative, since it is
at most zero. For that valuation the integral raw variables
in weight one cannot give nonzero \(d',l',q'\) in the reduction,
and the weight-two variable \(a'\) likewise vanishes because
\(2\theta\) is not integral. Also \(K'\) vanishes.
Use bars implicitly in the residue field and put \(y=x^3\).
The resulting polynomial is
\[
 P'=y^3+(3b'-2h')y^2+(h'^2-3b'h'+3b'^2)y+b'^3 .
\]
Because \(d'=0\), this polynomial must be the cube of a
monic cubic. Its invariance under \(x\mapsto\zeta_3x\)
forces that monic cube root to be \(x^3+c\), since a monic
polynomial has at most one monic cube root.
Comparing coefficients gives
\(c=b'-2h'/3,\ h'(b'-h'/3)=0,\ c^3=b'^3\).
With \(h'\ne0\), we get \(b'=h'/3\) and \(c=-b'\), impossible
in characteristic greater than three. This proves
\(\theta<\nu(h)/3\), and now \(h',k'\) both vanish.

If \(\theta=0\), then \(K'\) is a unit. It is impossible
for \(d'\) to vanish, since
\[
 \overline P'=(x^3+l'x^2+a'x+b')^3+K'x^6
\]
is not a cube. For \(b'\ne0\) it factors into three pairwise
coprime cubics \(x^3+c x^2+a'x+b'\), for the three distinct
solutions \((c-l')^3=K'\). A cube would force each factor to
be the cube of a linear polynomial, so \(a'=c^2/3\) would
hold for three different \(c\), impossible.
For \(b'=0,a'\ne0\) the three quadratics after removing
the \(x^3\) factor have disjoint nonzero roots of multiplicity
at most two. If \(a'=b'=0\) the remaining cubic factor after
removing \(x^6\) is squarefree, with some nonzero roots.
So the polynomial is still not a cube in either case.

Conversely if \(d'\) is a unit, rescale once more by that
unit to obtain \(d''=1\). The
[unique affine reduction](even-degree-nine-linear-reciprocal-ramified-reduction.md)
implies that \(K''\), hence \(K'\), is a unit, which gives
\(\theta=0\). This finishes both alternatives. The assertions
about fractional denominators follow from the weight list and
the strict inequalities for \(d,h,k\).

This is a support restriction on the weight causing the
nonintegral case, not a proof that the nonintegral case is empty.

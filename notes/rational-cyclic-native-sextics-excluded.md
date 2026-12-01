# No rational normalization in the cyclic native sextic chart

This closes the \(b=0\) **genus-zero** chart, not the genus-one
chart or the \(b\ne0\) genus-zero chart. In particular, the genuine
elliptic example at score 56 in the
[degree-six jet note](singular-one-place-elliptic-degree-six.md)
is compatible with this result.

Let \(L\ne0\) and \(a,c_1,c_0\in\mathbb Q\), \(a\ne0\), and put
\[
t(s)=as^2+c_1s+c_0,\qquad
P(s)=s(3t(s)^2+s^2)/4.
\]
The smooth projective normalization of \(z^3=L-P(s)\)
does not have genus zero. In particular, a rational one-place
sextic on the noncube pure cubic surface, in the notation of
the linked chart, cannot have \(b=0\). For the chart itself the
assertion does not require that \(L\) be a noncube.

Indeed \(L-P(s)\) has degree five, so the cubic map to the
projective \(s\)-line is geometrically connected and ramifies
with index three at infinity. Each distinct finite zero whose
multiplicity is not a multiple of three contributes exactly two
to the ramification divisor; the other zeros contribute zero.
Thus Riemann–Hurwitz at genus zero requires exactly one such
finite zero. The only multiplicity partitions are \((5)\)
and \((3,2)\). The root \(\sigma\) of multiplicity at least
three is unique and rational, and
\[
P(\sigma)=L,\qquad P'(\sigma)=P''(\sigma)=0 .
\]
In particular \(\sigma\ne0\), and \(t(\sigma)\ne0\) by
\(P'(\sigma)=0\). Set \(S=s/\sigma\), \(u=t(\sigma)/\sigma\).
The two derivative equations give
\[
T(S):=t(s)/\sigma
=u-\frac{u^2+1}{2u}(S-1)
    +\frac{(u^2-1)(3u^2+1)}{8u^3}(S-1)^2 .
\]
For example the first equation is \(u^2+2uT'(1)+1=0\);
the second is \(2uT'(1)+T'(1)^2+uT''(1)+1=0\).
Thus \(u\notin\{0,1,-1\}\), since \(t\) has degree two.

Let \(Q_u(S)\) be the quadratic obtained by dividing
\(\bigl(3u^2+1-S(3T(S)^2+S^2)\bigr)/4\) by \((S-1)^3\).
Direct expansion gives
\[
Q_u(1)=-\frac{(3u^2+1)(5u^4+3)}{32u^4},
\quad
\operatorname{disc}(Q_u)
=-\frac{3(u^2-1)^2(3u^2+1)^2}{65536u^{12}}
  (405u^8-140u^6-42u^4+36u^2-3).
\]
The evaluation is nonzero, rejecting partition \((5)\).
For \((3,2)\) the discriminant must vanish. The final
factor has no rational root: on writing \(u=A/B\) in
lowest terms, the homogenized factor is nonzero modulo 7.
If \(7\mid B\), its leading coefficient \(405\) and \(A\)
are units. Otherwise set \(v=(A/B)^2\) in \(\mathbb F_7\);
\(v^4=v\), including \(v=0\), and the factor becomes
\(6v^4+v+4=4\). This rejects \((3,2)\).

The [exact regression](../experiments/rational_cyclic_native_sextic_checks.py)
checks the jet, the quadratic discriminant, and all projective
parameter directions modulo 7. The proof does not rely on
enumerating bounded rational heights.

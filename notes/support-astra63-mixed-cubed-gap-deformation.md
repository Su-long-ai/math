# Mixed cubed-gap deformations on the original eight-root book

**Proved:** exact rational progression transfers for a signed real deformation
of the same single-slot eighth book, and uniform first and eighth bounds for an
independent bank of actual deformation coefficients. A power-size increase in
the complete grid sum comes from a raw residue projection; it is not an
increase of the original scalar winner at the nonzero teeth. The unrestricted
fifth-scale bound remains open.

Let \(S=f(A)\), \(n=|A|\), \(T=\int_0^1|F|^8\), \(T_6=\int_0^1|F|^6\), and
\(F(\theta)=\sum_{x\in A}e(\theta f(x))\). Roots are kept as labelled actual
integers, even if their scores coincide. Define \(r_3(H)=\#\{(x_1,x_2,x_3)\in
A^3:\sum f(x_i)=H\}\) and
\[
 A_{xy}=\sum_H r_3(H-f(x))r_3(H-f(y)),\quad
 u=x-y,\quad \Delta=f(x)-f(y).
\]
Thus \(0\le A_{xy}\le T_6\), \(\sum A_{xy}=T\), and
\(H_1(s)=\sum A_{xy}e(s\Delta)=\int|F(\theta)|^6|F(\theta+s)|^2\).
In particular \(H_1(s)\ge0\), \(H_1(0)=T\), and the exact diagonal is \(nT_6\).
This is a different tested displacement from the two-slot \(H(s)\); its
values must not be substituted for \(H(s)\).

## 1. Actual depths, the stationary part, and the primitive progression

For fixed odd \(h\ge3\) and actual integral \(\lambda\), use
\[
 K_{\lambda,s}(t)=\sum_{x,y} A_{xy}e(s\Delta+t(u^h+\lambda\Delta)).
\]
It is real, but need not be nonnegative. Let \(q\) be squarefree, \(1\le r<h\),
and \(\lambda=q^{h-r}\ell\) with \(\ell\) any integer. For **each** actual
\(a_0\bmod q^r\), there is an exact identity
\[
 \frac1{q^{h-r}}\sum_{\substack{a\bmod q^h\\a\equiv a_0\;(q^r)}}
 K_{\lambda,s}(a/q^h)=
 \sum_{x\equiv y\;(q)} A_{xy}e\big((s+a_0\ell/q^r)\Delta\big). \tag{1}
\]
Indeed the sum over \(a=a_0+q^r j\) tests \(q^{h-r}\mid u^h\), which is
equivalent to \(q\mid u\); for those terms the \(u^h\) phase is exactly one.
For nonsquarefree \(q\) the individual projection is instead
\(p^{\lceil (h-r)v_p(q)/h\rceil}\mid u\) for all \(p\mid q\); the \(u^h\)
phase need not vanish then. If \(a_0\) is a unit, every point on the left is a
primitive, genuinely nonzero deformation setting. After summing over \(a_0\),
\[
 \frac1{q^h}\sum_{a\bmod q^h}K_{\lambda,s}(a/q^h)=
 \sum_{\substack{q\mid x-y\\q^r\mid\ell\Delta}} A_{xy}e(s\Delta). \tag{2}
\]
The right side is nonnegative by grouping the actual \(r_3(H-f(x))e(sf(x))\)
by the pair of residue labels \(x\bmod q,\ell f(x)\bmod q^r\).
For \(r=1\), (2) tests only \(q\mid u\), and even for arbitrary nonsquarefree
\(q\) this follows directly: if \(j=v_p(q)>i=v_p(u)\), \(u^h\) has strictly
smaller valuation than \(q^{h-1}\ell\Delta\), which has valuation at least
\((h-1)j+i\). Consequently
\[
 \sum_{a\bmod q^h}K_{q^{h-1}\ell,s}(a/q^h)
 = q^h\sum_{H,v\bmod q}
    \left|\sum_{x\equiv v\;(q)}r_3(H-f(x))e(sf(x))\right|^2
 \ge q^{h-1}H_1(s). \tag{3}
\]
When \(q\) is squarefree and \(r=1\), the right of (1) is identical for
**all** \(a_0\), since \(\Delta\equiv0\bmod q\) inside a raw class. For \(r>1\)
it is a genuine deeper original *raw-matched* displacement, not the
unrestricted old displacement. Pure inert cubic score images have a
singular fibre, and neither interpolation nor removal of this fibre
promotes (2) to a weighted lower for the unrestricted old book.

For comparison, the separable phase \(e(t((x-v)^h-(y-v)^h))\) at modulus
\(q^h\), \(q\) prime, tests a positive residue projection. It retains
\(x,y\equiv v\bmod q\) in its zero polynomial class. Averaging over \(v\)
supplies some \(v\) with sum at least \(q^{h-2}H_1(s)\). The extra \(q\) in
(3) arises from retaining every raw class at once, not from cancellation
of the original unmarked zeroth mode.

## 2. Independent-bank bounds at arbitrary genuine old displacement

Let \(J\) distinct nonzero integers \(\lambda\) be of polynomial height.
Fix any measure \(\mu\) with \(\sum_z|\widehat\mu(z)|<\infty\) and bounded
total variation. At a nonzero integer frequency \(d_*=u^h+\lambda\Delta\),
outside \(\Delta=0\), one has \(u\mid d_*\), and then
\(\lambda\mid d_*/u-u^{h-1}\ne0\). With \((u,\lambda,d_*)\) fixed,
\(\Delta/u\) is a quadratic with nonzero leading coefficient in \(x+y\);
there are at most two actual root pairs. This is \(M^{o(1)}\) bank-wide
multiplicity per nonzero integer frequency. For a fixed \(\lambda\),
\(\Delta=0\) costs \(O_f(n)\) pairs. At \(d_*=0\) the remaining equation
after removing \(u=0\) is \(u^{h-1}+\lambda(\Delta/u)=0\).
For \(h>3\) it is nonvanishing as a polynomial in \(y\) for each \(x\).
For \(h=3\), the full polynomial in \(y\) has leading coefficient
\(-1-\lambda a\), where \(a\) is the leading coefficient of \(f\);
if that vanishes, its quadratic coefficient \(3x-\lambda b\), with
\(b=[X^2]f\), vanishes for at most one \(x\). Thus the zero-frequency
contribution is \(O_f(nT_6)\) per \(\lambda\), in total with the \(\Delta=0\)
exception, even for the one resonant \(\lambda\). In particular
\[
 \mathbb E_\lambda\left|\int K_{\lambda,s}\,d\mu\right|
 \ll_f nT_6+\frac{M^{o(1)}T_6}{J}\|\widehat\mu\|_1 . \tag{4}
\]
The implied constant also depends on \(h,\|\mu\|_{\rm TV}\), and the
polynomial height cutoff. Signs, \(s\), or a fixed bounded pair weight
depending on \(\lambda\) have no effect on the upper bound.

Let \(m_u=\#\{(x,y)\in A^2:x-y=u\}\) and \(E_{\rm raw}=\sum_u m_u^2\).
Expanding the eighth power under continuous \(dt\), every original
sixteen-endpoint weight is counted for at most one \(\lambda\) unless both
\(\sum_{\pm}u_i^h=\sum_\pm\Delta_i=0\). For the common-zero part drop the
score equality and majorize individual weights by \(T_6m_u\) on the
physical raw gaps. By [Hughes–Wooley, Theorem 4.1](https://academic.oup.com/imrn/advance-article-pdf/doi/10.1093/imrn/rnab113/40394702/rnab113.pdf),
the one-dimensional weighted restriction theorem for the fixed monomial
\(u^h\), normalized by \(T\), gives
\[
 \mathbb E_\lambda\int_0^1 |K_{\lambda,s}/T|^8
 \ll_\epsilon
 M^{1+\epsilon}(T_6/T)^8 E_{\rm raw}^{\,4}+\frac1J . \tag{5}
\]
This applies to each fixed \(s\) and arbitrary pair masks with modulus at
most one, including one mask per \(\lambda\). At \(M=n^{2+o(1)}\) with
\(T=n^{6-o(1)},T_6\le n^{4+o(1)},E_{\rm raw}\le n^{2+o(1)}\), the first term
is \(n^{-6+o(1)}\). It does not imply an upper on the dependent rational
grids in (1); their scale is the usual stationary cubic major-arc scale.

There is also a real large-sieve check on this distinction. Set
\(P_s(u)=T^{-1}\sum_{x-y=u}A_{xy}e(s\Delta)\), so
\(\sum |P_s|^2\le(T_6/T)^2E_{\rm raw}\). For true primes \(q\asymp Q\),
\[
 \sum_q\sum_{j\ne0\bmod q}\left|\sum_uP_s(u)e(ju/q)\right|^2
  \ll (M+Q^2)(T_6/T)^2E_{\rm raw}. \tag{6}
\]
In the regime just stated with \(Q\le n\) this is \(n^{o(1)}\). Parseval
therefore bounds the typical sum over \(v\bmod q\) of squared discrepancies
from \(H_1(s)/(qT)\) by \(n^{o(1)}/Q^2\). This is for each fixed genuine \(s\);
it is not a single good-prime list valid for every \(s\), and does not give
a power-relative error for a specified residue class.

The [exact program](../experiments/support-astra63-mixed-cubed-gap-deformation.py)
checks (1) in the cyclotomic ring on actual sparse root books, (2) using
literal frequency divisibility, and the two homogeneous mixed frequency
cases in (5). It does not test an original nonzero displacement lower.

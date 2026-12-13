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

## 4. The two-slot anisotropic variant and its exact normalization floor

Keep actual ordered pairs of roots \(P=(x_1,x_2), Q=(y_1,y_2)\) and put
\(B_{PQ}=\sum_H r_2(H-f(x_1)-f(x_2))r_2(H-f(y_1)-f(y_2))\).
Thus \(\sum B_{PQ}=T\), and \(\sum_P B_{PP}=n^2T_4\). Old phases and
fixed pair masks can be included in \(B\) without changing the identity below.
Take a prime \(q\equiv1\bmod3\) and a noncube \(c\), allow each true source
\(P\) to give two actual field coefficients \(\ell_1,\ell_2\) and an
actual field intercept \(b\), and test the deformation frequency
\[
D_{PQ}=u_1^3+c u_2^3+q(\ell_1\Delta_1+\ell_2\Delta_2)+q^2 b,
\qquad
u_i=x_i-y_i,\quad \Delta_i=f(x_i)-f(y_i).
\]
Modulo \(q\) the leading form is anisotropic, so \(q\mid D_{PQ}\) only if
both real gaps are multiples of \(q\). On that stock \(q^2\mid D_{PQ}\)
automatically and \(D_{PQ}/q^2\bmod q=b+\ell_1\Delta_1/q+\ell_2\Delta_2/q\).
The exact primitive mean is therefore
\[
 \frac1{\varphi(q^3)}\sum_{\substack{a\bmod q^3\\q\nmid a}}
        \sum_{P,Q} B_{PQ}e(aD_{PQ}/q^3)
 =
 \frac{q S_{\rm hit}-S_{\rm marked}}{q-1}, \tag{7}
\]
where \(S_{\rm marked}\) is the stock with \(q\mid u_1,u_2\), and
\(S_{\rm hit}\) is the part with
\(b+\ell_1\Delta_1/q+\ell_2\Delta_2/q=0\bmod q\).
This is a primitive test on the same original roots, but (7) itself
only measures a slope discrepancy. At \(s=0\) the positive unrestricted
marked stock is at least \(T/q^2\), by partitioning the two ordered
coordinates into \(q^2\) raw residue cells within each exact total and
using Cauchy–Schwarz.

For example if every marked single-root raw cell has at most \(m\)
roots and \(m^2<q-1\), a source can choose a nonzero intercept that
misses every actual target of its two marked cells. Then (7) is
\(-S_{\rm marked}/(q-1)\), and even the exact pair diagonal receives
\(-1/(q-1)\). This is a deliberately empty affine line, **not** a supply
of an earlier valid intercept from the unmodified physical high set.
An upper uniform in such intercepts cannot improve the \(1/q\) factor:
on this actual tested support the primitive average is literally that
constant. When \(b=0\), uniform projective directions \((\ell_1:\ell_2)\)
give instead \(1\) at the zero vector and \(-1/(q^2-1)\) at every nonzero
vector of the two lifted field gaps. The scaling loss is forced for
any combination of nonzero two-dimensional field characters whose
real part has one common negative floor on *all* nonzero vectors:
total mean zero gives magnitude at most the value at zero divided by
\(q^2-1\).

At near-six size \(M\asymp n^2\), \(q=n^\beta\), typical cell occupancy
\(m\le n^{1-\beta+o(1)}\), a naive early empty direction is only assured
when \(\beta>2/3\). A genuine fixed proportional deficit of the hit
stock below \(S_{\rm marked}/q\) would instead be visible above the full
pair diagonal at \(\beta<2/3\). Under \(b=0\), uniform directions
cost an extra \(q\) and cannot open that window. No such deficit of
the actual weighted hit stock has been shown here.


The same arithmetic gives a simpler deeper two-slot test without a chosen
slope: with \(D=u_1^3+cu_2^3\) and primitive denominator \(q^4\), one has
\(q^3\mid D\) precisely on the two raw \(q\) matches, and \(q^4\mid D\)
precisely on the two raw \(q^2\) matches. Hence (7) holds with these two
stocks. With \(D=u_1^2-cu_2^2\) for any nonsquare \(c\) at an odd prime,
the same identity holds at primitive denominator \(q^3\). For the latter,
adding \(q(\ell_1\Delta_1+\ell_2\Delta_2)+q^2 b\) inserts genuine old
per-slot score phases at depth \(q^2\). On the two raw \(q\) matches,
write \(v_i=u_i/q\bmod q\), \(r_i=x_i\bmod q\), \(c_1=1,c_2=-c\).
When \(f'(r_i)\ne0\bmod q\), the early choices
\(\ell_i=-2c_i z_i/f'(r_i)\), \(b=\sum_i c_i z_i^2\)
make the hit condition exactly \(v_i=z_i\) for both slots. On individual
primitive points the remaining \((v_i-z_i)^2\) phase contains genuine
bilinear Fourier polarization in the two lift slots.

## 5. Valuation-resolved forced probes, with no raw-injectivity hypothesis

Suppose \(T\ge n^{5+\delta}\), and \(\mathcal H_{\mathbf s}=
\int\prod_{i=1}^4|F(v+s_i)|^2\ge T/L\) for fixed actual real offsets
\(\mathbf s\), where \(L=M^{o(1)}\). For instance \((0,0,d,d)\) gives the
usual signed old displacement with both original layers. As usual we
may assume \(M=n^{O_\epsilon(1)}\) in the potentially excessive range of
the target; \(n^{o(1)}\) below absorbs fixed-power-height divisor losses.
For an integer \(l\), put \(U_l(t)=\sum_{x\equiv y(l)}e(t(f(x)-f(y)))\)
and \(V_l(t)=U_l(t)-n\). These are respectively the raw-matched intensity
and its true distinct-pair part. In particular \(U_l\ge |F|^2/l\).

Select small powers \(q_i\asymp Q=n^\beta\), primes \(1\bmod3\), independently
for \(k\le4\) actual slots. The complete raw-matched lower from \(U_{q_i}\)
is \(\mathcal H_{\mathbf s}/\prod_iq_i\).
To remove all equal-root pairs in those slots, expand \(U_{q_i}=V_{q_i}+n\).
A term in which \(r\) of the marked slots supply \(n\) has absolute average,
over the independently chosen banks, at most
\[
 L n^r T_{8-2r}\Big/\prod_{\text{remaining marked }i} Q .
\]
Each remaining true nonzero gap has \(O_{\beta}(1)\) qualifying primes,
hence the indicated product divisor saving, uniformly in the fixed real
offsets after taking absolute values of the fixed original coefficients.
Here \(T_j=\int|F|^j,\ T_0=1,\ T_2=n,\ T_4\ll Ln^2\), and
\(T_6\le(TT_4)^{1/2}\). Relative to \(\mathcal H_{\mathbf s}/Q^k\),
the losses are power-small for \(\beta<\min(1/10,\delta/12)\). One can
choose a tuple of distinct primes: most tuples have the small sum of
losses, and collisions themselves have negligible proportion. Thus
the actual product of the \(V_{q_i}\)'s on the same original signed book
retains \(\gg\mathcal H_{\mathbf s}/Q^k\) in real part. This argument needs
no low-fold model and no integer lifting of a residue.

Write each true gap valuation by
\[
 V_{q_i}=\sum_{j\ge1}\big(U_{q_i^j}-U_{q_i^{j+1}}\big).
\]
There are \(O_\beta(1)\) levels at the actual root height. Hence some
fixed tuple of valuation levels retains \(\gg\mathcal H_{\mathbf s}/Q^k\).
If \(\chi\ne1\) is a cubic character on \(\mathbb F_q^\times\), with its
extension by zero and \(\tau=\sum_{a\ne0}\overline{\chi(a)}e_q(a)\),
\[
 \frac{1}{q-1}\sum_{a\ne0}\overline{\chi(a)}
 \sum_{q^j\mid x-y}e\big(t\Delta+(a/q^{3j+1})(x-y)^3\big)
 =\frac{\tau}{q-1}\big(U_{q^j}(t)-U_{q^{j+1}}(t)\big). \tag{8}
\]
This is exactly the original raw-matched book and a genuine primitive
gap-phase exponent, not division of a congruence substituted for a raw
gap. Since \(|\tau|=\sqrt q\), product averaging supplies at least one
joint genuine nonzero probe with amplitude
\(\gg\mathcal H_{\mathbf s}/(L\prod_i q_i^{3/2})\). For all four slots
and the specified \(\beta\) this exceeds \(n^{5+\delta/2-o(1)}\).
Legendre characters and square gaps give the analogous identity.
Neither is a nonzero displacement of the old ordinary score angle.
Also, subtracting the complete zero-additive-mode component
\(q^{-1}\sum_z e_q(az^3)\,U_{q^j}\) from the inner book in (8) changes the
right side to
\[
 \frac{\tau}{q-1}\big(U_{q^j}/q-U_{q^{j+1}}\big).
\]
Its opposite sign is exactly the squared deviation of the child raw
class amplitudes from their parent mean. The demonstrated large
primitive response need not survive this subtraction.

## 6. One fixed unmasked norm-square probe, with all four actual gaps

There is a one-numerator version on the **proper** original book (all
four gaps nonzero). Take \(K=\mathbb Q(\zeta_5)\) in its integral basis
and the fixed homogeneous integer polynomial
\[
 P(\mathbf u)=N_{K/\mathbb Q}(u_1+u_2\zeta_5+u_3\zeta_5^2+u_4\zeta_5^3)^2 .
\]
For primes \(q\equiv2,3\bmod5\), the residue field of \(K\) has degree 4,
so \(v_q(P(\mathbf u))=8\min_i v_q(u_i)\) for \(\mathbf u\ne0\). Put
\[
 C_P(t)=\sum_{\substack{\text{actual proper original octets}\\
                \sum_i(f(x_i)-f(y_i))=0}}
 e\big(\sum_i s_i(f(x_i)-f(y_i))+tP(\mathbf x-\mathbf y)\big).
\]
This is the same test for all primes and depths, with no prime-dependent
weights or congruence cuts inside its definition. Let
\(B=q^{8j+1}\), and average \(C_P(a/B)\) over all \(a\bmod B\) with \(q\nmid a\),
weighted by the Legendre character \(\overline{\chi(a\bmod q)}\).
Summing over the lifts of \(a\bmod q\) first tests \(q^{8j}\mid P\);
then the Gauss identity returns exactly
\[
 \frac{\tau}{q-1}
 \sum_{\substack{\text{same original proper octets}\\
              \min_i v_q(u_i)=j}}
 e\big(\sum_i s_i(f(x_i)-f(y_i))\big). \tag{9}
\]
Indeed \(P/q^{8j}\) in this layer is a unit square. Start with the
one-prime \(U_q^4\) lower. In removing equal-root terms, counting one
surviving nonzero marked gap costs at least \(1/Q\) on average, even
though repeating the same prime does not give a product saving.
A term with \(r\) equal gaps, \(1\le r<4\), costs at most
\(L n^r T_{8-2r}/Q\); a term with all equal gaps costs \(n^4\).
For the above small \(\beta\), these are power-small relative to
\(\mathcal H_{\mathbf s}/Q^4\). Thus for most primes of this bank some
actual \(j\ge1\) has a weighted primitive mean of modulus
\(\gg\mathcal H_{\mathbf s}/(Lq^{9/2})\) in (9). This is one real
deformation parameter, on various primitive rational grids, still
not the old scalar angle.

At any fixed nonzero integer value \(P(\mathbf u)=w\), the number of
actual \(\mathbf u\) is \(L\): choose an integral principal ideal of
norm \(\sqrt w\) by factoring it in the fixed field; the unit ambiguity
in the polynomial-height box has only logarithmic multiplicity.
For the unit estimate, all embeddings of the integral candidate are
\(O_f(M)\); since its nonzero integer norm has absolute value at
least 1, every embedding also has a reciprocal polynomial bound.
The unit logarithms therefore range over a fixed-dimensional
\(O(\log M)\) box in a fixed unit lattice, with finite torsion.
For each such fixed \(\mathbf u\), pick two same-sign gaps in the four
nonzero entries, fix the remaining two actual starting roots, and
complete the square in the exact cubic-score equation. The two
remaining unknowns satisfy a definite binary norm equation, costing
\(L\) choices uniformly by ideal divisors (and the zero target is
one point). Thus the fixed-frequency coefficient of \(C_P\) is at most
\(Ln^2\) in absolute value. Since all \(P\) are positive squares, the
sum-of-two-squares divisor estimate gives, after absolute-value
majorization of the coefficients,
\[
 \int |C_P/T|^2\ll L n^2/T,\qquad
 \int |C_P/T|^4\ll L(n^2/T)^2. \tag{10}
\]
For the fourth bound, at any fixed sum of two positive squares there
are \(L\) choices for the pair of frequencies. Apply Cauchy first in
each sum fibre, then use the squared second-moment bound.

On the full grid of spacing \(1/B\), Cauchy on each congruence class of
the physical Fourier support of \((C_P/T)^2\) multiplies the last bound
in (10) by at most \(1+O(M^8/B)\). Its lower from the primitive part of
(9) is \(\gg L^{-1}q^{-18}\). Since \(q\) is a sufficiently small power of
\(n\), this forces
\[
 q^j \ll L\,M(n^2/T)^{1/4}q^{17/8}. \tag{11}
\]
At \(M\asymp n^2\) and near-six size this removes the very deepest
raw valuations but still admits the earliest ones. No uniform
primitive-grid bound below the stationary amplitude in (9) is proved.

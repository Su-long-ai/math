# Separable true two-root readings and exact sign contrasts

2026-12-15 UTC. This continues the [powered two-root carrier](polylog-friable-energy-powered-two-root-carrier.md).
These are precision and signed-receiver results, **not** a proof
of the frozen additive-energy bound.

Let \(a=c_1 A,d=c_4 D\) be the same true endpoint stocks
in \((T/2,T]\), with fixed \(c_i=T^{o(1)}\) and with
\(A,D\asymp T^{1-o(1)}\) from two globally disjoint
squarefree prime palettes. Retain a fixed stock \(B\subseteq[1,T]\)
for both inner legs. Write \(g=a-d,\ h=b-c\),
\(r(h)=\#\{(b,c)\in B^2:b-c=h\}\),
\(E_B=\sum_h r(h)^2\), and \(F_B(\theta)=\sum_{b\in B}e(b\theta)\).
There is no \(g=0\) in this full-mark sector for sufficiently
large T: coprimality would force \(A\mid c_4\).
Independent real rational reads are complete periods of the
finitely many displayed rational frequencies; finite ordinary
modular reads require the stated bank or size conditions.

## 1. A lossless scalar decoder and a lossless two-axis decoder

For any fixed positive power m set \(f=A^{-m}-D^{-m}\).
The scalar frequency
\[
       \omega=(g+h)f
       =\frac{(g+h)(D^m-A^m)}{(AD)^m}
\]
has physical zero exactly at \(g+h=0\); its coefficient is
\(\mathcal E=\sum_{a,d}r(d-a)\). On a nonzero frequency the
numerator \(D^m-A^m\) is a signed divisor of the **reduced**
numerator, because it is a unit at all prime factors of \(AD\).
The numerator has bounded power height, hence there are
\(T^{o(1)}\) choices. If \(m\ge2\), choose \(D-A\ne0\)
as one of its signed divisors. For that fixed shift the
function \(A\mapsto(A+(D-A))^m-A^m\) is strictly monotone on
its positive domain, determining A. If \(m=1\), let R be
the reduced denominator. We have
\[
 R=\frac{AD}{(g+h,AD)}\ge T^{1-o(1)}.
\]
The two fixed palettes split R uniquely as \(R_A R_D\);
\(A\equiv0\pmod{R_A}\), \(A+(D-A)\equiv0\pmod{R_D}\)
give one literal CRT class modulo R. There are \(T^{o(1)}\)
allowed A in \([1,T]\). In either case h is then fixed.
Thus the exact real off-zero squared mean is
\[
                   \ll T^{o(1)} |\mathcal A|\,|\mathcal D|\,E_B. \tag{1}
\]
There is **no power loss in m** in this scalar second
moment. This decoding also works for any fixed weight
substock, since it bounds the frequency fibres first.

For two independent rates the vector
\(((g+h)/A^m,(g+h)/D^m)\) has even **unique** nonzero
decoding: its coordinate ratio determines \((A/D)^m\),
and the fraction \(A/D\) is reduced. Hence (1) then holds
with constant one. On ordinary primes \(p\asymp R\), the
two-axis modular alias in nonzero H additionally requires
\((A_1D_2)^m=(A_2D_1)^m\bmod p\). Divisor averaging of the
nonzero integer determinant gives, on a density-one bank
with a \(T^{o(1)}\) loss, at most
\(T^{o(1)}(T^{2/3}+T^{4/3}/R)\) admissible endpoint pairs
of pairs. Independently the folded true gap squared norm
is \(\ll T^{o(1)}(E_B+T^{4/3}/R)\) by divisor averaging;
Cauchy works for each pair and imposed residue relation.
Actual nonzero \(H\equiv0\bmod p\) contribute
\(\ll T^{4/3+o(1)}/R\) to the mean. As for the common-rate
retune in the earlier note, \(R>T^{7/12+\epsilon}\)
therefore suffices at \(E_B\asymp T^{3/4}\), with a
joint uniform-rate average, not a prescribed line.

## 2. Same-stock sign contrasts, with no gap-zero coefficient

For \(u=t_1/A^m,\ v=t_2/D^m\), define
\[
 S_-=\sum_{a,d}e(g(u-v))\,|F_B(u-v)|^2,\qquad
 S_+=\sum_{a,d}e(g(u+v))\,|F_B(u-v)|^2.
\]
The second sum has vector tag
\(((g+h)/A^m,(h-g)/D^m)\) (with the second rate
entering with a minus). Its two coordinates cannot both
vanish. At \(m=1\) each vector frequency \((s,t)\)
determines the reduced ratio by the exact identity
\[
               (s-2c_1)A=(t-2c_4)D.
\]
Both coefficients vanishing would give \(h=a+d\),
impossible on this endpoint dyad. Thus the complete
two-axis second moment of \(S_+\) is at most
\(|\mathcal A||\mathcal D|E_B\), including singular axes.
Along the common scalar axis \(u=t/A,v=t/D\), its tag
minus \(2(c_1-c_4)\) is
\((h-(a+d))(D-A)/(AD)\). The same scalar decoder
applies, including all frequencies after this shift.
The shifted denominator is \(T^{1-o(1)}\), so the
original tag is never the zero integer for large T.
For higher m, two nonzero axes recover A, D up to
two smooth missing factors \(\le (2T)^{1/m}\), giving
multiplicity \(T^{2/(3m)+o(1)}\); a single zero axis
requires \(h=\pm g\) and costs only
\(T^{1/(3m)+o(1)}\min(|\mathcal A|,|\mathcal D|)E_B\)
in the squared moment. One should not pretend the
single symplectic flip itself retains the reference.

There is a stronger **common-rate** contrast at every m
with neither a degree penalty nor a changed inner stock.
Write \(W=|F_B(tf)|^2\) and put
\[
 C=\sum_{a,d} W\{\cos(2\pi t(a-d)f)
                       -\cos(2\pi t(a+d)f)\}
   =2\sum_{a,d} W\sin(2\pi t a f)\sin(2\pi t d f).
\]
The first cosine has mean \(\mathcal E\) (the two
opposite physical orientations have the same r), and the
second has no zero, since \(|h|<a+d\). All four nonzero
scalar readings have the decoder in (1). Moreover the
fixed even k bound of the earlier note applies to each:
use \(H=h\pm a\pm d\) and note the new numerator
\(D^m-A^m\) is a unit at every incident private prime.
Thus
\[
 \|C-\mathcal E\|_{k}
   \ll T^{1/3+O_k(1/m)+o(1)}\sqrt{E_B+T^{2/3}}
\]
on the complete scalar torus, with the appropriate
ordinary-prime alias budget if used instead. For clarity:
for each nonzero H, all singleton incidence primes have
total log-height \(\le1/m+o(1)\). For heavy non-singleton
I reducing the exact relation gives a unit-coefficient
conditional partial matching of any two h's. Its
probability under independent weights \(r(h)/|B|^2\)
is \(\le E_B/|B|^4\). Finner weights
\(\log_T(p_I)/(2+o(1))\) sum to at most one at each slot.
If heavy union weight is w, the genuine
endpoint-bank count is \(T^{w/3+O_k(1/m)+o(1)}\).
Combine and use \(\max(E_B,T^{2/3})\) as in the
original proof. The \(h=0\) term has no protected
harmonic in this **unmasked** signed contrast. This
does not remove the \(h=0\) constant that a further
one-sided phase mask can create.

The separate original two-axis flip also gives the exact
sine Gram
\[
 |F_B(u-v)|^2-|F_B(u+v)|^2
  =4\sum_{h>0}r(h)\sin(2\pi hu)\sin(2\pi hv).
\]
It is positive semidefinite as a kernel in the two rates.
It is not pointwise nonnegative, nor can the cross
weight depending on \(a-d\) be replaced by independent
row and column masks.

## 3. What joint common-row mixing does not prove

On the original difference rate, let
\(G_{a,b}=e(u(b-a)),\ J_{d,b}=e(v(b-d))\), extending
the columns only to read \(G_{a,d},J_{d,a}\).
Then \(|(GJ^*)_{ad}|^2=|F_B(u-v)|^2\) and the
outer phase is exactly \(\overline{G_{a,d}J_{d,a}}\).
The same typed Fourier graph exists if the row rates
\(u_a,v_d\) are independent Haar variables on the
real circle. In that comparison, the distinct cell
differences \(u_a-v_d\) are pairwise independent,
even for cells sharing a row. The full sum has
\[
 \mathbb E S_-=\mathcal E,\qquad
 \operatorname{Var} S_-
  =\sum_{a,d}(E_B-r(d-a)^2)
  \le|\mathcal A||\mathcal D|E_B.
\]
Thus good separate matrix norms or even ideal row mixing
are not an independent small signed bound for the six
edges using the same entries. These reproduce the
positive signal, rather than reduce it. A proof must
use further arithmetic of the genuine smooth palettes
(or another carrier), not an independence assumption.

Falsifiable next test: find a signed upper for the
actual sine-contrast on a phase region of polynomial
density exceeding its true exceptional-moment cost.
Keep the same outer and inner rows. In particular,
restricting a very large prime grid to one fixed rate,
or taking a tiny full-torus arc, is not paid by
calling that restriction dense. The original energy
remains OPEN.

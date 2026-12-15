# Real arc removal by the off-zero Ramanujan ledger

2026-12-15 UTC · **Proved arc bounds, plus genuine coefficient lower
bounds. No bound on the remaining full moment.**

Let \(G(\theta)=\sum_n w_n e(n\theta)\) be a nonnegative weighted
genuine smooth stock, for instance the [common independent
majorant](polylog-friable-energy-one-witness-complement.md).
Assume polynomial root height \(X^{1+o(1)}\) and coefficient
max \(X^{o(1)}\); then its mass \(N=\sum w_n\le X^{1/3+o(1)}\).
Write \(E=I_4(G)\) and put
\(R(h)=\sum_{n_1+n_2-n_3-n_4=h}w_{n_1}w_{n_2}w_{n_3}w_{n_4}\);
thus \(R(0)=E\), \(R(h)\ge0\), \(\sum_h R(h)=N^4\).
For the same real \(t\), exact additive orthogonality at each
ordinary denominator gives
\[
 \sum_{\substack{b\bmod q\\(b,q)=1}}|G(b/q+t/X)|^4
 =\varphi(q)E+\sum_{h\ne0}c_q(h)e(th/X)R(h).
\]
In particular, subtract only the actual zero integer shift
when using this identity, not a rounded real cell.

Since \(c_q(h)=\sum_{d\mid(q,h)} d\mu(q/d)\), for each \(h\ne0\)
\[
 \sum_{q\le M}|c_q(h)|\le M\tau(|h|),\qquad
 \sum_{q\le M}|c_q(h)|/q\le (1+\log M)\tau(|h|).
\]
Each bound holds for **all ordinary denominators**, not just smooth
ones. Integrate the same \(t\)-offset separately on each real arc;
overlaps give an upper bound because the original integrals are
nonnegative. The union of arcs of radii \(T/X\) centered at reduced
\(b/q\), \(q\le M\), contributes
\[
 \ll (TM^2/X)E+X^{1/3+o(1)}TM .
\]
For radii \(T/(qX)\) the parallel budget is
\[
 \ll (TM/X)E + X^{1/3+o(1)}T .
\]
For \(T=1\) and \(M<X^{5/12-\epsilon}\) the first estimate therefore
pays all such ordinary rational arcs at the frozen target scale,
absorbing the \(o(E)\) term. In the second, \(T\le
X^{5/12-\epsilon}\) and \(TM\ll X^{1-\epsilon}\) also pay the arcs.
For example, outside the latter family with \(M\ge 2yD\) and
\(T\asymp D\), the true samples \(q\theta\) from \(q\in[D,yD]\) are
separated by \(\gg D/X\), by applying the exclusion to the
nonzero physical integer \(q-q'\). Separation alone is not an
upper bound of the size needed for the complementary spectrum.

A slight wide-arc extension for **smooth** denominators is available.
Fix a sufficiently small polynomial genuine marker scale \(Q\) from
the [Bourgain weighted inventory proof](polylog-friable-energy-bourgain-fixed-power.md).
The total \(R(h)\) for \(h\ne0\) with \(y\)-smooth part at least
\(yQ\) is \(\ll X^{4/3-\eta_4}\) for some \(\eta_4>0\):
cover by a true smooth divisor \(q\in[Q,yQ]\) of \(h\) and use
the complete fourth congruence moment, one complete second moment
and two primitive suprema exactly as in the general higher-moment
extension. A subpower bounded weight may be discarded in this
nonnegative integer count. For other \(h\), the bound
\[
 \sum_{\substack{m\le M\\m\ \rm smooth}} |c_m(h)|
 \le \sum_{\substack{d\mid h\\d\ \rm smooth,\ d\le M}}
        d\,\Psi(M/d;y)
 \ll X^{o(1)} M^{1/3}(yQ)^{2/3}
\]
uses only true smooth divisors. Thus the smooth-denominator arc
contribution is at most
\[
 X^{o(1)}\,\frac{T}{X} M^{4/3}E
 + X^{1/3+o(1)} T M^{1/3}(yQ)^{2/3}
 + X^{1/3-\eta_4+o(1)}TM.
\]
For \(T=1\), this permits \(M\) a little beyond \(X^{5/12}\)
with fixed power margins. It does not transfer to all arbitrary
denominators for that larger exponent.

## Genuine primitive large coefficients on the original dyadic stock

Choose squarefree \(m=X^{\lambda+o(1)}\), \(0<\lambda<1\)
fixed, with all primes in \((y/2,y]\), and use the original even
dyadic indicator \(n\in F_X\). Write
\(M_d=\#\{n\in F_X:d\mid n\}\). For real \(Z=X/(2m)\),
\(M_m=\Psi(Z,y)-\Psi(Z/2,y)\asymp\Psi(Z,y)\).
Indeed the [Hildebrand–Tenenbaum saddle point formula and fixed
multiplicative ratio](https://www.numdam.org/article/JTNB_1993__5_2_411_0.pdf#page=10),
Theorem 1.6 and Corollary 1.7, apply since \(Z\) is a fixed power
of \(X\) and \(y\) a power of \(\log X\).
At any such height the saddle \(\alpha\) has
\(\alpha=1/3+O(1/\log y)\): partial summation with the prime
number theorem in its saddle equation gives
\(\log Z\asymp y^{1-\alpha}\), with \(\alpha\) first bounded away
from 0 and 1. For \(1\le e\mid m\), the ratio of saddle prefactors
between \(Z e\) and \(Z\) is bounded (their second derivatives
are of order \(\log X\log y\)). The minimum of
\(v^s\zeta(s,y)\) at the height \(v=Z e\) is no greater than
its value at the saddle for \(Z\).
Consequently
\[
 M_{m/e}\le\Psi(Z e,y)\ll M_m\,e^{1/3+O(1/\log y)}
\]
uniformly, with a fixed constant. Here \(e\) stands for the
positive integer divisor; the last expression is a power of \(e\).

The exact primitive average is
\[
 \frac1{\varphi(m)}\sum_{(b,m)=1} F_{F_X}(b/m)
 =\frac m{\varphi(m)}
   \left(M_m+\sum_{\substack{e\mid m\\e>1}}
               \frac{\mu(e)}e M_{m/e}\right)
 =(1+o(1))M_m.
\]
The remainder is \(O(M_m/\log\log X)\), since
\(\sum_{p\mid m}p^{-2/3+O(1/\log y)}
 \ll \omega(m)/\log X\ll1/\log\log X\).
In particular there are genuine positive-real Fourier peaks
\(\gg X^{(1-\lambda)/3+o(1)}\) at **primitive** denominators \(m\),
and at least \(X^{2\lambda/3+o(1)}\) of those primitive numerators
per \(m\), by the trivial full mass bound. If a high-coefficient
argument pays only arcs with denominators below a smaller fixed
exponent, these peaks need not be in any paid arc: distinct
reduced centers are separated by the reciprocal denominator
product. This is a statement for the original full dyadic stock,
not for every independently weighted product majorant.
It does not contradict the integrated broad-arc bound above.

## A single ordinary denominator scale and negligible real offsets

Fix \(0<\eta<1/24\), \(D=\lfloor X^{7/12+\eta}\rfloor\)
and a sufficiently small absolute \(c>0\). Use the **narrow**
real arcs \(|\theta-b/q|\le 1/(qD)\), not the fixed-width
family above. For \(q\le cD\), the diagonal contribution from
the exact primitive ledger is bounded by
\[
 \frac2D\sum_{q\le cD}\frac{\varphi(q)}{q}\,E\le 2cE.
\]
The entire off-zero contribution, **with these same real
offset integrals**, is \(O(X^{4/3+o(1)}/D)=
O(X^{3/4-\eta+o(1)})\) by the absolute weighted divisor bound.
One may also remove any designated set \(\mathcal B\subset[1,D]\)
of at most \(c' D\) exceptional denominators with \(c'>0\)
a sufficiently small absolute constant: it contributes at
most \(2c'E\) to the diagonal, and the same bound for off-zero
shifts. Take \(2c+2c'<1/2\) so the two diagonals can be absorbed.

Dirichlet now covers each remaining \(\theta\) with one reduced
\[
 cD<q\le D,\qquad q\notin\mathcal B,\qquad |\theta-b/q|\le 1/(qD).
\]
This is a single scale. Direct amplitude comparison, which
would not work with the earlier lower cutoff \(X^{.41}\), now
has ample margin:
\[
 |G(\theta)-G(b/q)|\ll N X^{1+o(1)}D^{-2}
 \le X^{1/6-2\eta+o(1)}.
\]
The same statement for true cofactor lanes uses the identity
that the mark times cofactor height is \(X^{1+o(1)}\);
the reduced cofactor denominator is \(q/(q,d)\) for mark \(d\).
The cover can be integrated even if an angle admits several
approximants, using the union bound for the **positive actual
real integrals**, or simply using their bounded overlap from
the Farey spacing. In particular
\[
 E\ll X^{3/4-\eta+o(1)}
   + \frac1{D^2}\!
       \sum_{\substack{cD<q\le D\\q\notin\mathcal B}}
       \sum_{(b,q)=1}|G(b/q)|^4 .
\]
The fourth power of the amplitude comparison error is
\(X^{2/3-8\eta+o(1)}\), below the first term. The rational
average itself is also at most \(O(E+X^{4/3+o(1)}/D)\), by
the same signed identity at offset zero. Thus this is a
concrete equivalent receiver at target scale, not itself a
bound for the rational average. A uniform amplitude bound
\(X^{5/24-\epsilon}\) there is also sufficient, by multiplying
its square by \(I_2(G)\).

One convenient exceptional set removes moduli whose **full**
prime-power part supported on \(p\le D^\alpha\) exceeds
\(D^\kappa\), \(\alpha\ll c'\kappa\). Over \(q\le D\), the mean
of the logarithm of this part is at most
\(\sum_{p\le D^\alpha}(\log p)/(p-1)\ll\alpha\log D\).
Markov pays the specified fraction. Removing also the
\(O(D^{1-\alpha})\) multiples of squares of primes \(>D^\alpha\)
leaves \(q=q_0\prod_j p_j\), \(q_0\le D^\kappa\), with a bounded
number of distinct genuine primes \(p_j>D^\alpha\).
This does not replace a composite conductor by an arbitrary
prime or turn CRT into independent weighted numerator phases.

The old reciprocal-dilate large coefficients with above-threshold
mass all use true reduced centers with denominators below
\(X^{3/8+o(1)}\); their width \(O(1/X)\) fits the new hyperbolic
arcs with room. Indeed for such \(q\), \(qD<X^{1-\gamma}\) for
some \(\gamma>0\) at the present small \(\eta\).
The genuine archimedean wings of \(0\) at
\(|\theta|\le X^{-1+\vartheta}\) with small fixed \(\vartheta\)
are also paid now, unlike under a width \(O(X^{-1})\) alone.
At a remaining exact rational \(b/q\), an isolated reciprocal
witness on a smooth substock of height \(Z\) has
\(\lfloor qm/(10Z)\rfloor\ge1\) to supply a nonzero harmonic,
so the captured single-dilate stock is at most
\(X^{o(1)}(Z/m)^{1/3}\ll D^{1/3}X^{o(1)}\).
For small \(\eta\) this is below \(X^{5/24}\).
This statement excludes only that explicit one-dilate
mechanism, not other sources of intermediate amplitude.

## Artifact and next test

[Exact branch CI](https://github.com/Su-long-ai/math/actions/runs/49512413893/job/152430297062)
checked 1,032,192 Ramanujan values against the prime-power formula,
36 full-spectrum evaluations at literal real offsets against
their integer-shift expansions, and a small primitive-mean
divisor replay at three true dyadic heights. Not every finite
primitive mean is positive (the smallest fixture has two
nonpositive cases). It is not an asymptotic numerical claim.

Next: bound the genuine middle multi-lane amplitudes outside
these already-paid arcs, or derive their native rational witnesses.
The major arc work only pays an explicit sector of the fourth
moment.

# Paying the strong multiplicative spectrum on all ordinary denominators

2026-12-15 UTC · **Proved spectral-sector reduction; the small signed
modes still contain the unknown fourth moment.**

Use the same nonnegative genuine \(y=(\log X)^{3/2}\)-smooth stock
\(G(\theta)=\sum_n w_n e(n\theta)\) as in the
[ordinary Ramanujan arc reduction](polylog-friable-energy-real-ramanujan-arcs.md).
The roots are at most \(X^{1+o(1)}\), \(w_n\le X^{o(1)}\), and
\(N=\sum_n w_n\le X^{1/3+o(1)}\). The argument does not require
prime-only moduli, counting artificial residues as smooth roots, or a
prime character bound.

Fix \(\eta=1/36,\ \zeta=1/1000,\ \epsilon=1/10000\),
\(Q=\lfloor X^{7/12+\eta}\rfloor=\lfloor X^{11/18}\rfloor\) and
\(t=X^{-79/1000}\).
The same sufficient residual estimate from the earlier arc note is
now
\[
 I_4(G)\ll X^{749/1000+o(1)}
 + Q^{-2}\sum_{\substack{cQ<q\le Q\\q\notin\mathcal B}}
                   \sum_{(a,q)=1}|G_{\rm weak}(a;q)|^4 . \tag{1}
\]
Here \(|\mathcal B|=o(Q)\) and \(G_{\rm weak}\) is specified below,
on the **same actual moduli and gcd lanes**. All modes with normalized
multiplicative coefficient of magnitude at least \(t\), including
principal modes, and all light gcd lanes are already paid. The omitted
part has integrated fourth moment at most \(X^{749/1000+o(1)}\).
The normalization is by the full genuine lane weight, not by the
number of unit residues after projection.

## 1. All-modulus alias ledger

For \(q=dm\), the exact gcd-\(d\) lane is
\[
 f_{d,m}(u)=w_{du}\mathbf1_{(u,m)=1},\qquad W_d=\sum_{d\mid n}w_n .
\]
Remove moduli with smooth part above \(X^\zeta\). An actual
\(y\)-smooth divisor \(d_0\in[X^\zeta/y,X^\zeta]\) then exists by
greedy factoring; there are at most
\[
 Q\sum_{\substack{X^\zeta/y\le d_0\le X^\zeta\\d_0\ {\rm smooth}}}
     d_0^{-1}\ll Q X^{-2\zeta/3+o(1)}
\]
such moduli by the smooth count. On the remainder every nonempty
lane has \(d\le X^\zeta\).

For each such \(d\) with \(W_d>0\), sum over all
\(cQ/d<m\le Q/d\). The total nonzero additive aliases
\(u\ne v,\ m\mid u-v\), weighted by \(w_{du}w_{dv}\), are at
most \(X^{o(1)}W_d^2\), since each true nonzero difference has at most
\(X^{o(1)}\) divisors. The analogous nonzero additive-fourth and
multiplicative-fourth aliases, weighted by the four weights, cost
\(X^{o(1)}W_d^4\) each (the nonzero integer tested is respectively
\(u_1+u_2-u_3-u_4\) or \(u_1u_2-u_3u_4\)).
There is no coprimality condition here, so these also majorize true
unit lanes. For each alias ledger with \(j=2,4\), discard
\(q\) where the corresponding alias mass exceeds
\(X^\epsilon(d/Q)W_d^j\). For each \(d\) this removes at most
\(X^{-\epsilon+o(1)}Q/d\) moduli; summing the harmonic series gives
\(|\mathcal B|=o(Q)\). This is one exceptional set for all the actual
gcd lanes, not a density-one assertion for separate primes only.

Exact integer additive second and fourth diagonals cost
\(X^{o(1)}W_d\) and \(X^{o(1)}W_d^3\), respectively, by bounded
weights and fixing all but the last root. The exact multiplicative diagonal costs \(X^{o(1)}W_d^2\), since
each true positive integer product has at most \(X^{o(1)}\)
factorizations, and individual weights are bounded. Thus the absence
of nonzero aliases is not assumed; both types are paid separately.

## 2. Primitive unit expansions and the quantitative cut

On \(U_m=(\mathbb Z/m\mathbb Z)^\times\), put
\[
 C(\chi)=\sum_u f_{d,m}(u)\chi(u),\qquad
 G_d(a;q)=\frac1{\varphi(m)}\sum_{\chi\in\widehat U_m}
             C(\chi)\tau_m(\bar\chi)\chi(a).
\]
The identity follows by expanding \(e(au/m)\) on units; it equals
the original integer lane of \(G(a/q)\). Reduction of
\(a\in U_q\) to \(U_m\) is onto with equal-size fibres. For the
Gauss bound no primitive-character hypothesis is necessary:
if \(\chi\) has conductor \(h\mid m\), its Gauss sum is zero
unless \(m/h\) is squarefree and coprime to \(h\), and otherwise has
magnitude \(\sqrt h\). This follows by inclusion--exclusion over
the primes of \(m\) absent from \(h\), then summing over residues
above one class modulo \(h\), and using the ordinary primitive
Gauss norm. In particular \(|\tau_m(\chi)|\le\sqrt m\).

If \(W_d<X^{99/400}\), put the whole lane in \(G_{\rm paid}\).
Restricting the complete additive fourth moment to primitive
frequencies costs at most \(m/\varphi(m)=X^{o(1)}\), so the light
lane pays \(X^{o(1)}(W_d^3+X^\epsilon W_d^4/m)
\le X^{297/400+o(1)}\). Its complete normalized primitive second moment is
\[
 \ll X^{o(1)}(W_d+X^\epsilon W_d^2/m)\ll X^{o(1)}W_d.
\]
Indeed the normalized primitive second moment is at most
\(m/\varphi(m)\) times the complete additive congruence count.

In each other lane, set \(c_\chi=C(\chi)/W_d\). Orthogonality
and the multiplicative alias ledger give
\[
 \sum_\chi|c_\chi|^4\ll X^{\epsilon+o(1)}(1+m/W_d^2).
\]
Put exactly \(|c_\chi|\ge t\) in \(G_{\rm paid}\) and the rest in
\(G_{\rm weak}\). On the unit group, Hausdorff--Young
with **normalized Haar in \(a\)** and counting measure in \(\chi\)
gives the fourth moment of the paid part of the lane as at most
\[
 W_d^4 m^{-2+o(1)}
       \bigg(\sum_{|c_\chi|\ge t}|c_\chi|^{4/3}\bigg)^3
 \ll X^{8(79/1000)+3\epsilon+o(1)}
       \left(W_d^4/m^2+m/W_d^2\right).
\]
Here \(|c_\chi|^{4/3}\le t^{-8/3}|c_\chi|^4\);
no pointwise phase domination is asserted. Since
\(X^{99/400}\le W_d\le X^{1/3+o(1)}\) and
\(m=X^{7/12+\eta-\log_X d+o(1)}\),
the exponent is at most
\[
 0.632+3\epsilon+
 \max\{4/3-2(11/18-\zeta),\ 11/18-99/200\}
 <749/1000.
\]
Each \(q\) has \(X^{o(1)}\) lanes. Minkowski on \(U_q\), and then
the \(Q^{-2}\) normalized union, give the advertised paid bound.
The original positive fourth moment on small/bad arcs is absorbed
by the prior Ramanujan ledger; the original real offset error is
also paid there. Only after that reduction do we split the rational
spectrum. There is no claim that a signed weak function is a
positive Fourier majorant of the original stock.

## 3. Why the remaining sector is substantial

If \(\sum_n w_n^2\ge X^{1/4}\), this cut loses almost no second
moment. In each heavy lane direct unit Parseval bounds the removed
second moment by
\[
 X^{2(79/1000)+\epsilon+o(1)}(1+W_d^2/m).
\]
Light lanes cost \(X^{99/400+o(1)}\), so the paid aggregate second
moment is \(o(X^{1/4})\). The complete primitive second moment on
the remaining denominators, in the \(Q^{-2}\) normalization,
is \(\asymp\sum_n w_n^2\): the diagonal coefficient is
\(Q^{-2}\sum_{cQ<q\le Q,\ q\notin\mathcal B}\varphi(q)\asymp1\),
and every nonzero shift has total Ramanujan absolute mass
\(QX^{o(1)}\). The off-zero total is thus \(O(N^2X^{o(1)}/Q)\).
The same triangle argument in the second norm gives
\(\asymp\sum_n w_n^2\) for the signed weak spectrum itself.

A **non-smooth** countermodel shows that these estimates plus the
usual per-progression bound do not force a useful signed fourth
moment. Use base \(29\), \(r\) digits in \(\{0,1,2\}\), and
translate and double into an even dyadic window with \(X\asymp29^r\).
No carries occur in a pair sum, so its integer energy is
\(19^r=X^{\log_{29}19+o(1)}\), with \(\log_{29}19>3/4\).
An arithmetic progression of \(J\) terms sees at most
\(3^{\lceil\log_{29}J\rceil}\) points: write the step as
\(29^v d'\) with \(d'\) a unit and inspect the next
\(\lceil\log_{29}J\rceil\) digits after the fixed lower \(v\);
if this overruns the height, just count remaining digit choices.
Hence it meets the same \(O(J^{1/3})\) progression cap.

On density-one primes in \((cQ,Q]\), the unit lane for this model
has exactly the same multiplicative moment and alias bounds by the
integer divisor argument; the nonunit lane is light by the
progression cap (its conductor may be one, but it is constant
in \(a\) and has pointwise height at most
\(X^{o(1)}(X/Q)^{1/3}\)). The rational primitive fourth moment
on these primes is \(\gg 19^r/\log Q\):
its diagonal is \(Q^{-2}\sum_q(q-1)19^r\) while the actual
off-zero error is \(O(N^4X^{o(1)}/Q)\). The paid part has
fourth moment \(o(19^r/\log Q)\); Minkowski then puts this same
power in the small characters alone. This countermodel is not
a set of smooth roots. It blocks an estimate using only the
norms above, clean integer aliases and a 1/3 progression cap;
the next estimate needs actual positive prime-factor structure
or an independent route.

## Finite regression

[Branch GitHub Actions replay](https://github.com/Su-long-ai/math/actions/runs/49525167281/job/152474717200) passed 378 actual gcd lanes, 3,900 conductor-sensitive Gauss norm checks, and 29,268 primitive lane expansions at three genuine dyadic heights over 23 composite or prime-power denominators. Integer alias counts are exact; evaluations of roots of unity use long-double tolerances. Both computed signed pieces reconstruct the original lane and their unit second norms partition it. These finite checks do not verify the asymptotic signed residual.

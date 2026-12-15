# Two genuine prime roles and a positive full-circle covariance receiver

2026-12-15 UTC · **Exact receiver and some paid sectors; the
primitive filtered gaps remain open.**

Use the [fixed-cutoff extremal envelope](polylog-friable-energy-primitive-envelope.md)
with exponent \(\beta\) near \(3/4\) from below. In the reflected
notation of that reduction, \(E=E^+(\mathcal S(X;y))\), and
\(E^+(\mathcal S(H;y))\le E(H/X)^\beta\) for all \(H\le X\).
No result about the full target is assumed here.

## Exact positive receiver at polynomial mark scales

Take \(D_i=X^{a_i}\) with fixed \(a_i>0\) and
\(a_1+a_2<1/4\), and two genuine banks \(\mathcal Q_i\) of smooth
integers in \([D_i,yD_i]\) on disjoint prime palettes. Keep the
same physical circle and form the actual product stock
\[
 G(t)=\sum_{q_1\in\mathcal Q_1,\ q_2\in\mathcal Q_2,\
              b\le X/(D_1D_2),\ b\ {\rm smooth}} e(q_1q_2bt).
\]
For a suitable coloring, positive coverage has \(E\ll I_4(G)\):
make the two marking probabilities high by the same actual log
concentration and positive fourth-word covering as in the
[six-role version](polylog-friable-energy-one-witness-complement.md).
One can use two colors with means \(1/2\), so the displayed
restriction leaves room for the covering after root trims. The
tilde weights are never arbitrary signs; the maximum coefficient
of the enlarged product at each root is \(X^{o(1)}\).

Write \(B_i=|\mathcal Q_i|\), and the **same** \(G\) in role \(i\)
as \(\sum_{q\in\mathcal Q_i}F_i(qt)\), with \(F_i\) the actual
complementary product stock, of height \(X^{1-a_i+o(1)}\).
Let \(r_i(h)\) be its weighted true integer difference inventory and
\(U_i(t)=B_i^{-1}\sum_{q\in\mathcal Q_i}|F_i(qt)|^2\).
Then pointwise
\[
 |G(t)|^4\le (B_1B_2)^2 U_1(t)U_2(t).
\]
Both \(U_i\) are nonnegative; no real minor-arc sign
inequality or positive cutoff is needed. For the full circle
\[
 \int U_1U_2=r_1(0)r_2(0)
  +\frac1{B_1B_2}\sum_{\substack{q_i\in\mathcal Q_i\\ \ell\ne0}}
                   r_1(q_2\ell)r_2(q_1\ell).
\]
The common index is a literal integer \(\ell\): the two genuine
marks are coprime. Put
\[
 J_i = \sum_{q\in\mathcal Q_{3-i}}\;
       \sum_{\substack{h\ne0\\q\mid h}}r_i(h)^2.
\]
Cauchy bounds the nonzero term in the previous equation by
\(\sqrt{J_1J_2/(B_1B_2)}\). The zero term in \(I_4(G)\) is at most
\(X^{(2+a_1+a_2)/3+o(1)}\). Thus a sufficient new estimate is
\[
 J_i\le X^{o(1)} E D_i^{-\beta}D_{3-i}^{-\xi},
 \qquad \xi>1-\beta .
\]
Indeed \(B_i\le X^{o(1)}D_i^{1/3}\) yields an \(o(E)\) covariance.
Choose the fixed mark scales so that \((2+a_1+a_2)/3<\beta\).
The required relative off-zero gain in this receiver is only
a little above the \(D^{-1/4}\) scale in the summed true bank;
no separate fourth-root transfer or nonprincipal-frequency
moment is being postulated.

For example its subinventory in which both roots in a lane
share \(g=(q,u)=(q,v)\ge D_{3-i}^{\lambda}\) is already paid
if \(\lambda\beta>1/3+\xi\). First split by the actual
\(g\mid q\) before squaring, losing only a divisor factor.
Then the selected square has all four cofactor roots divisible
by \(g\); apply the envelope at the reduced height, then sum
over the \(X^{o(1)}D_{3-i}^{1/3}\) genuine marks.
It is false to deduce common divisibility of all four roots
from the integer-gap filter alone.

## Microscopic prime banks: the shared-root part is cheap

For comparison, let \(L=\log X\), choose two disjoint prime
banks in fixed multiples of \([P,2P]\), \(P=L^b\), and keep the
same true product stock with its cofactor height \(X/P^2\).
Suppose an \(E\)-comparable portion of the original equality
words has all roots with \(\ge K=L^{1-o(1)}\) **distinct**
prime factors in each bank. This last statement is a coverage
hypothesis; typical prime counts at the lower band
\(b<3/2\) need not satisfy it. Normalize \(G\) by \(K^2\), and
its two cofactor polynomials by \(K\). Their pointwise weight
max is \(L^{o(1)}\), by the elementary upper bound
\(\omega_{[P,2P]}(u)\ll L/\log P\).
Then the positive covariance bound above shows that the
following **logarithmic** saving in each filtered gap stock
would suffice:
\[
 J_i\ll E\, P^{-\beta} L^{\gamma+o(1)}
 \quad \text{with}\quad \gamma<4-b(3-\beta).
\]
Indeed the nonzero coefficient relative to \(E\) is at most
\(L^{3b-4+\gamma-b\beta+o(1)}\), and the diagonal is
\(X^{2/3+o(1)}\). At \(b=3/2,\ \beta=3/4-o(1)\), the
threshold is \(\gamma<5/8-o(1)\), rather than a
polynomial saving in \(X\).

For each bank prime \(p\), split \(r_i(h)\) on \(p\mid h\)
into its two actual sectors, both cofactor roots divisible
by \(p\), or both units modulo \(p\). Use \((u+v)^2\le
2u^2+2v^2\); thus only the two clean squared sectors are needed.
The **divisible** one obeys the required logarithmic bound:
its total is \(\ll E P^{-\beta} L^{\tau+o(1)}\) for any
fixed \(\tau>b(1-\beta)\). To see this, in the corresponding
cofactor energy words let \(d_0\) be the actual four-root gcd.
For \(\omega_{[P,2P]}(d_0)\le L^\tau\), charge at most \(L^\tau\)
to the whole cofactor energy. In the other case, choose an
actual divisor \(d\mid d_0\) that is the product of
\(j=\lceil L^\tau\rceil\) distinct primes from the band. There
are at most \(\exp((b-\tau+o(1))j\log L)\) choices, by the
binomial upper bound, and each costs at most
\(E P^{-\beta}P^{-\beta j}L^{o(1)}\) by the envelope at the
true shorter height. The remaining multiplicity
\(O(L/\log P)\) is harmless against
\(\exp(-(\tau-b(1-\beta)+o(1))j\log L)\).
At \(b=3/2\) the divisible threshold is about \(3/8\), below
\(5/8\). The **unit** part can still carry the weighted gap
mass; no suitable small logarithmic exponent is known.

If \(b<4/3\) by a fixed margin and the same \(K=L^{1-o(1)}\)
coverage is available, even the crude \(\gamma=1+o(1)\)
suffices for both sectors. That conditional observation is
not a reduction of the full stock: the typical bin count
below the top is only \(L^{2b/3+o(1)}\), which is too small
to infer the coverage hypothesis from smoothness.

## Thin gap-representation levels at the top cutoff

There is a separate valid pair-tail bound which pays the
low-representation portion of the microscopic gap stock. Take
\(P\asymp y=L^{3/2}\), \(K_0=L^\tau\) with \(1/2<\tau<5/8\),
and the actual fixed-cutoff cofactor height \(H\asymp X/P\).
The total weight of pairs of cofactor roots with nonzero
difference \(h\) having at least \(K_0\) distinct top-band prime
divisors is
\[
 \ll \Psi(H,y)^2\exp(-c K_0).
\]
For a selected divisor \(m\mid h\) of \(j=\lfloor K_0/C\rfloor\)
distinct such primes, the endpoint gcds with \(m\) coincide.
Fix this actual common \(d\mid m\), divide both endpoints by
\(d\), and apply [Harper–Matthiesen–Shparlinski, Lemma 2.4](https://arxiv.org/html/2612.05935v1#S2.SS3)
to one endpoint in its unit class modulo \(m/d\), after
choosing the other endpoint. The assumption on the number of
prime factors holds since \(j\ll y/\log y\), and the modulus
is \(X^{o(1)}\), below the cofactor height. Their displayed
saddle ratio (2.4) supplies a shrink factor \(d^{-2\alpha}\)
for the two cofactor counts, \(\alpha=1/3+O(1/\log y)\).
Summing over \(d\mid m\) gives, up to a fixed polylogarithmic
factor,
\[
 \Psi(H,y)^2\prod_{p\mid m}
   \left(p^{-2\alpha}+p^{-1}(2\log m)^{\log p/\log y}\right).
\]
On the top band the sum of the first per-prime term is
\(O(L^{1/2}/\log L)\); the second is \(O(j)\), since
\((2\log m)^{\log p/\log y}\le O(j\log y)\) and the
sum of the reciprocal band primes is \(O(1/\log y)\).
Summing over \(m\) of length \(j\) costs
\((O(j))^j/j!\). Each true gap in the tail supplies at least
\(\binom{\lfloor K_0\rfloor}{j}\) distinct choices, so large
fixed \(C\) gives the stated decay. The polylogarithmic positive
cofactor weights preserve it.

This pays the part of the high-\(\omega\) tail whose actual
\(r_i(h)\) is at most
\[
 E\,P^{-\beta}\Psi(H,y)^{-2}\exp(cK_0/2)
\]
by multiplying the pair mass by that bound and using also the
general \(\omega_{[P,2P]}(h)=O(L/\log L)\).
The remaining gaps may simultaneously have many top primes and
larger genuine multiplicity. The pair-tail estimate alone does
not pay their squared weight.

## What to measure

Use the literal complementary **same** weighted product
stock, and report \(J_i\) separately for the all-unit and
all-divisible sectors at cross-bank primes. Summing
identities in the original dyadic root table, or dropping
arithmetic rank constraints on randomly marked gaps, does
not assert the needed weighted filtered square estimate.
The finite test directly compares the two real-frequency
expansions by exact integer orthogonality and no numerical
frequency grid. It does not verify the limiting gain.


[Exact branch CI](https://github.com/Su-long-ai/math/actions/runs/49515133470/job/152439683883)
checked 1,924 nonzero literal cross-bank index cells over five
heights, and the common stock identity, positivity/Cauchy budget,
and unit/common-divisor separation at each height. Both sectors
are present in the larger fixtures. No finite exponent is fitted.

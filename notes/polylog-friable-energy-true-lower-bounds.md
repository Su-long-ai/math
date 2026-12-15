# True lower bounds at the original cutoff

2026-12-15 UTC · **Sanity bounds from genuine smooth integers.**
Neither is a counterexample to the fixed exponent of \(3/4\).

Write \(L=\log X\), \(y=L^{3/2}\), and \(N=|F_X|\) for the actual
even dyadic stock. At a height \(Z\) with \(t=\log Z\), write
\(\alpha(t)\) for the saddle point and
\[
 S(t)=\alpha(t)t+\log\zeta(\alpha(t),y),\qquad
 \zeta(s,y)=\prod_{p\le y}(1-p^{-s})^{-1}.
\]
We use [Hildebrand--Tenenbaum, Theorem 1.6 and Corollary 1.7](https://www.numdam.org/article/JTNB_1993__5_2_411_0.pdf#page=10),
with the same \(y\) at all heights. The saddle identity gives
\(S'(t)=\alpha(t)\). In the two regimes below, prime partial
summation gives
\[
 t=(1+o(1))\frac{y^{1-\alpha(t)}}{1-\alpha(t)},\qquad
 \log\zeta(\alpha(t),y)=(1+o(1))t/\log y.
\]
The prime powers beyond the first are lower order in both
sums, since the saddles stay away from zero and one.
The same formula gives fixed-ratio dyadic counts by comparing
the saddles at the two endpoints; the prefactor is polynomial
in \(t,\log y\) and changes by \(1+o(1)\) over a fixed
multiplicative ratio. Equivalently one may use the local
corollary for fixed endpoint ratios.

## 1. The diagonal rules out a polylogarithmic-loss exponent \(2/3\)

At \(Z=X/2\), \(\alpha(t)=1/3+(\log(3/2)+o(1))/\log y\).
The factor 2 is removed exactly because \(F_X\) is even:
\(N=\Psi(X/2,y)-\Psi(X/4,y)\). Thus
\[
 \log N=L/3+(1+\log(3/2)+o(1))L/\log y.
\]
The \(2N^2-N\) exact permutation equalities alone give
\[
 E^+(F_X)\ge X^{2/3}\exp\left(
  \left[\tfrac43(1+\log(3/2))+o(1)\right]\frac{L}{\log L}
 \right).
\]
This is above \(X^{2/3}\) times any fixed power of \(\log X\),
but still \(X^{2/3+o(1)}\).
More generally at \(y=(\log X)^k\), fixed \(k>1\), the
diagonal log-count is
\((2-2/k)L+(2/k)(1+\log k+o(1))L/\log L\).
Already \(k=8/5\) contradicts a below-\(3/4\) uniform bound;
one may not silently enlarge the exponent of the cutoff.

## 2. A proper four-distinct lower at a subpower template height

Fix \(0<a<2e\) and let \(U=\exp(a\sqrt y)\), still using
the original cutoff \(y\). At \(t=\log U\), the saddle is
\(1/2+(\log(2/a)+o(1))/\log y\). The true narrow dyad
\(3U/4<m\le U\) has smooth cardinality \(R\) with
\[
 \log R=\tfrac12\log U+
      (1+\log(2/a)+o(1))\frac{\log U}{\log y}.
\]
In particular \(R/\sqrt U\to\infty\).
A positive fraction of its ordered pairs have gcd
\(\le y^C\), for a sufficiently large fixed \(C\).
Indeed the mean log-gcd is at most a constant times
\(\sum_{p\le y}\log p/(p^{2\alpha}-1)\ll\log y\).
For this estimate the [uniform smooth quotient inequality
quoted as (2.4) by Harper--Matthiesen--Shparlinski](https://arxiv.org/html/2612.05935v1#S2.SS1)
applies to each \(U/p^j\); the local stock is comparable
to \(\Psi(U,y)\). The bound on the prime sum uses
\(2\alpha=1+O(1/\log y)\).

Cauchy on the \(O(U)\) actual sums of these pairs gives
\(\gg R^4/U\) genuine ordered equalities. The words with a
repeated root cost \(O(R^2)\), which is negligible since
\(R/\sqrt U\to\infty\). All retained local words have total
gcd \(\le y^C\). Now multiply each by an actual even smooth
\(d\in(2X/(3U),X/U]\); every physical root lies strictly above
\(X/2\) and at most \(X\). The available \(d\) stock has
cardinality \(N\exp(-(\tfrac13+o(1))\log U)\), since
\(S'(t)=1/3+O(1/\log y)\) uniformly for
\(t=L-\log U+O(1)\) through \(L+O(1)\).
Each resulting ordered word counted this way has at most
\(y^C\) representations: \(d=\gcd(x_1,x_2,x_3,x_4)/g_0\)
for some integer \(1\le g_0\le y^C\).
Therefore for every fixed \(c<4e/3\),
\[
       E_{\rm four\ distinct}(F_X)
          \ge N\exp(cL^{3/4})
\]
for sufficiently large \(X\), by choosing \(a\) close enough to
\(2e\). These words contain a **large common dilation**;
their count has only exponent \(1/3+o(1)\) and does not give
primitive high energy near the original fixed-height gate.

The template calculation also shows why a cofactor at
\(\log U=L^\rho\) cannot be assigned the original energy
upper uniformly in the frozen cutoff: its effective
cutoff exponent is \(1.5/\rho\), already at least \(8/5\)
if \(\rho\le15/16\). Fixed **polynomial** cofactor heights
are different and do not have this obstruction.

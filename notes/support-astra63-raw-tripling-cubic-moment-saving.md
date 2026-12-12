# A fixed eighth-moment power saving when the true raw tripling is small

**Proved, conditional on raw tripling.** Fix an integral cubic \(f\). Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\ge1\), \(M\ge3\), \(L=\log(3M)\) and let \(F(\theta)=\sum_{x\in A} e(\theta f(x))\). Then
\[
 T_8(A)\ll_f L^2 n^6
       \min\!\left(1,\left[\frac{|A+A-A|^4}{n^5}\right]^{1/381}\right).
 \tag{1}
\]
In particular \(|A+A-A|\le n^{1+\eta}\) with \(\eta<1/4\) gives a fixed power \(n^{-(1-4\eta)/381}\) saving over the \(L^2 n^6\) bound. The unrestricted fixed-power saving and the original fifth-scale theorem remain **open** in this argument. No score rank or prescribed amplitude appears. Unlike the [single-log result](https://github.com/Su-long-ai/math/blob/6fdc1c5f63f6af853c56cfb83d1cfff360a250c6/checkpoints/original-short-bohr-rank-and-single-log-eighth-saving.md), the extra hypothesis is on the raw variables, not their integer scores.

## 1. A genuine four-root score host at the shorter moment ratio

Put \(t_j=\int_{\mathbb T}|F/n|^j\), \(\sigma=t_4\), and \(\rho=t_{16}/t_4\in(0,1]\). Let \(P\) be the actual integer distribution of \(f(x)-f(y)\) under independent uniform raw roots from \(A\), and \(Q=P*P\). Thus \(\widehat Q=|F/n|^4\), \(\|Q\|_\infty=Q(0)=\sigma\), and \(\int|\widehat Q|^4=\rho\sigma\). Also \(\sigma\ge n^{-2}\) by the trivial \(T_2\ge n\) and Cauchy–Schwarz.

At the true level \(S=\{t:Q(t)\ge \rho\sigma/16\}\), the discarded tail satisfies
\[
 \|\widehat {Q1_{S^c}}\|_4^4
 \le \|Q1_{S^c}\|_1^2\|Q1_{S^c}\|_2^2\le \rho\sigma/16 .
\]
The triangle inequality and absolute positivity of the additive energy expansion on \(S\) imply \(E(S)\ge \rho/(16\sigma^3)\). Write \(\lambda=\sigma|S|\le16/\rho\). The [Reiher–Schoen quantitative Balog–Szemerédi–Gowers theorem, Theorem 1.2](https://arxiv.org/abs/2308.10245), with fixed slack, gives \(B\subset S\) with
\[
 |B|\gg \frac{\rho^{1/2}\lambda^{-1/2}}{\sigma},\qquad
 |B-B|\ll \frac{\lambda^{12}}{\rho^4}|B|\ll \rho^{-16}|B|.
\]
Here the applicable quotient is \(|S|^3/E(S)\ll\lambda^3/\rho\). Retaining \(\lambda\) in the first estimate until multiplying by the true lower weight gives
\[
 Q(B)\ge \rho\sigma |B|/16\gg \rho^{3/2}\lambda^{-1/2}\gg \rho^2 .
\]
Pin **three** actual raw roots in this four-fold convolution, including both on the negative side. A translate of \(B\) then contains \(f(X)\) for a genuine \(X\subset A\) with \(|X|\gg n\rho^2\). With \(|B|\le |S|\le16/(\rho\sigma)\), Plünnecke's sum–difference bound (use \(B\) as the base set and \(-B\) as the summand) gives
\[
 |4f(X)-3f(X)|\le |4B-3B|
       \ll \rho^{-112}|B|\ll \rho^{-113}n^2 .                         \tag{2}
\]

## 2. Growth from the same raw roots; no assumption about score coordinates

For the lower bound, use [Bradshaw, Growth in Sumsets of Higher Convex Functions, Theorem 1.2](https://doi.org/10.1007/s00493-023-00035-6), with \(k=2\). To ensure its hypotheses, negate \(f\) if necessary so the leading coefficient is positive. Outside a bounded \(f\)-dependent interval, on the right tail \(f,f',f''\) are all increasing, and on the left tail use \(-f(-x)\) after negating the input. Reflection preserves both relevant cardinalities. If \(|X|\) is bounded by an \(f\)-dependent constant the lower bound below is trivial after changing that constant; otherwise one tail retains a fixed positive fraction of \(X\). Bradshaw's exact tripling exponent is four:
\[
 |4f(X)-3f(X)|\gg_f \frac{|X|^7}{|X+X-X|^4}
             \gg_f \frac{n^7\rho^{14}}{|A+A-A|^4}.                   \tag{3}
\]
The denominator is bounded by the raw tripling of \(A\), not by the score tripling of \(B\). Combine (2)–(3) to obtain
\[
 \rho^{127}\ll_f |A+A-A|^4/n^5 .
\]
Finally \(t_8\le t_4^{2/3}t_{16}^{1/3}=t_4\rho^{1/3}\) by Hölder and [the logarithmic cubic fourth-moment bound](https://github.com/Su-long-ai/math/blob/3c7e1ece/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md#2-a-fourth-moment-with-arbitrary-weights) gives \(t_4\ll_f L^2/n^2\). This proves (1). One can apply (3) to \(|X+X-X|\) itself after the true extraction, if a stricter estimate for that pinned set is known.

## 3. A genuine fixed-shift test directly inside any putative compressed host

Here is a separate sufficient condition on the actual \(X\), not a condition on arbitrary synthetic replacements. Suppose \(X\) contains all three points \(u_i,u_i+h,u_i+2h\) for \(1\le i\le q\), with the same \(h>0\), with \(u_{i+1}-u_i\ge2h\), and all on one tail where \(f,f',f''\) are increasing (the left tail has the same conclusion by reflection as above). Then
\[
                   |4f(X)-3f(X)|\ge \binom{q+1}{3}.              \tag{4}
\]
In fact for \(1\le l\le j<i\le q\) consider
\[
 s_{i,j,l}=f(u_i)+\Delta_h f(u_j)+\Delta_h^2 f(u_l).
\]
Each uses four positive and three negative actual scores, counting repeated entries. Here \(0<\Delta_h^2 f(u_l)\le \Delta_h^2 f(u_j)\), and it is strictly increasing in \(l\), since the leading cubic coefficient is positive. For each \(i,j\) the points belong to the interval
\[
 (\,f(u_i)+\Delta_h f(u_j),\ f(u_i)+\Delta_h f(u_j+h)\,].
\]
For fixed \(i\) these intervals are disjoint across \(j\). For fixed \(i\) all of them lie in \((f(u_i), f(u_i+h)]\), using \(j<i\). Those outer intervals are themselves disjoint. This gives (4). The same argument works for genuine packed rectangles of a common pair of positive steps \(h,k\), replacing \(\Delta_h^2\) by \(\Delta_k\Delta_h\) and separating starts by at least \(h+k\).

Consequently a host \(B\) with \(|B|=n^{2+o(1)}\) and \(|B-B|\le n^{o(1)}|B|\) cannot contain a translate of scores of a true \(X\) with \(q\gg n^{2/3+\epsilon}\) such packed triplets. Likewise it cannot carry \(n^{1-o(1)}\) roots with raw tripling at most \(n^{5/4-\epsilon}\), by (3). Neither retention of these triplets after the three-root pin nor a favorable raw tripling bound is supplied for arbitrary sparse input. The dense interval \(A=[n]\), \(f(x)=x^3\), is a real fifth-scale check: it has linearly many such triplets, while Cauchy's inequality on its four-fold score sums gives \(T_8\gg n^5\). These are tests of an almost-sixth-scale compressed host, not a claim that the genuine fifth-scale examples must be excluded.

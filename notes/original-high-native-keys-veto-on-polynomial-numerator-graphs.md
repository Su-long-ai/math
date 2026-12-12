# A fixed-degree graph of actual prime-power numerators cannot carry a full high phase bank

**Unrestricted eighth moment open.** This extends the original reciprocal-lag calculation in [f32d1758](https://github.com/Su-long-ai/math/blob/f32d1758/notes/support-astra63-cross-prime-reciprocal-lag-upper.md). A physical key may vary with the new denominator by a fixed-degree numerator polynomial. Even its coefficients can be chosen after examining the bank, if true integer numerators lie exactly on that graph. No extraction of such a graph from arbitrary genuine keys is asserted.

Let \(X\subset[-M,M]\cap\mathbb Z\), \(n=|X|\), with \(|x|\ge c_0 M\) on \(X\), \(f\) a fixed cubic. Use the original
\[
 F(\theta)=\sum_{x\in X}e(\theta f(x)),\quad T=\int|F|^8,\quad
 H(s)=\int |F(\theta)|^4|F(\theta+s)|^4\,d\theta
     =\sum_t r(t)^2e(ts),
 \qquad r=\widehat{|F|^4}.
\]
All \(r(t)\) are nonnegative exact counts. Fix an integer \(h\ge1\) and constants \(A_0,C_0\) and \(0\le\gamma<\eta\). Let \(M\le P^{C_0}\) and
\[
 s(x)=U(x)+\sum_{j=1}^{h}c_j x^{-j}\quad(P\le x\le2P),
 \qquad |c_j|\le P^{A_0},\quad \max_j|c_j|\ge P^{-\gamma},
                                                               \tag{1}
\]
where \(U\) is any real polynomial of fixed bounded degree, including an arbitrary common center. There is no height bound on \(U\). Then for fixed \(\kappa>0\) depending only on the displayed constants and the degree bound,
\[
 \sum_{p\sim P,\ p\ \mathrm{prime}} H(s(p))
 \ll P n^5(\log(3M))^2(1+P^{h+\eta}/M^2)+P^{1-\kappa}T.          \tag{2}
\]
The same holds over **all** integers \(m\in(P,2P]\), and hence over every prime subbank by pointwise positivity. No individual additive cancellation assertion over primes is needed.

## 1. Uniform cancellation even when the reciprocal terms cancel each other's derivatives

For a fixed high lag \(|t|>P^{h+\eta}\), put
\[
 \mathcal A=|t|\max_j |c_j|P^{-j};
 \quad P^{\eta-\gamma}\ll\mathcal A\ll P^{3C_0+A_0+O_f(1/\log P)} .
\]
After scaling \(x=Pu\), write \(b_j=t c_j P^{-j}/\mathcal A\), so \(\max|b_j|=1\). Take a fixed integer \(k>\max(3,\deg U,3C_0+A_0+2)\). For \(m=k,\ldots,k+h-1\), normalized derivatives are
\[
 \frac{P^m(ts)^{(m)}(Pu)}{\mathcal A}
       =(-1)^m \sum_{j=1}^h (j)^{\overline m} b_j u^{-j-m}.
\]
The \(h\)-by-\(h\) coefficient matrix is uniformly invertible on \(u\in[1,2]\). Indeed, factor \(u^{-m}\) from each row and \(u^{-j}(j)^{\overline k}\) from column \(j\). Up to row signs, the resulting rows are monic polynomials in \(j\) of consecutive degrees \(m-k\), evaluated at \(j=1,\ldots,h\), so the determinant is a nonzero fixed Vandermonde. Thus at every \(u\) at least one normalized derivative has absolute value \(\gg_{k,h}1\), with all upper bounded.

Split \([1,2]\) into \(O_{k,h}(1)\) intervals by all crossings of these derivatives with a fixed small positive and negative threshold. After multiplication by \(u^{m+h}\) the crossing conditions are polynomial equations of bounded degree. On each interval one permitted derivative has constant sign and magnitude between two fixed positive multiples of \(\mathcal A/P^m\). Remove intervals of \(x\)-length \(Y<P^{1-\xi_0}\) trivially, with \(0<\xi_0<(\eta-\gamma)/(2(k+h))\). On the remaining intervals the two derivative-scale bounds are
\[
 0<\lambda\asymp\Lambda\asymp\mathcal A/P^m\ll P^{-1}, \qquad
 \lambda Y^m\gg P^{(\eta-\gamma)/2}.
\]
[Arias de Reyna's explicit \(m\)-th derivative theorem](https://arxiv.org/pdf/2407.02094) applies (conjugate for negative derivative). Its three normalized terms are bounded by fixed powers of \(Y^{-1}\), \(\Lambda^2/\lambda\) and \((\lambda Y^m)^{-1}\), respectively. We obtain
\[
 \left| \sum_{P<m\le2P} e(t s(m)) \right|\ll P^{1-\kappa}
\]
uniformly for every such true \(t\) in the physical support \(|t|\ll_f M^3\), including all cancellations among the \(c_j\) and any real polynomial part \(U\).

## 2. The real original low lags and the sum over a prime bank

For \(Y=P^{h+\eta}\), choose the first three actual roots in a signed quartet of lag \(t\) with \(|t|\le Y\). On either high raw shell, \(f\) is monotone with \(|f'|\gg M^2\) for all large \(M\). Thus there are \(O(1+Y/M^2)\) possible fourth raw roots, and
\(\sum_{|t|\le Y}r(t)\ll n^3(1+Y/M^2)\).
The true coefficient bound \(r(t)\le T_4\ll_f n^2(\log(3M))^2\) pays their square mass in (2). Expand the original \(H(s(m))\) and use §1 on every other **exact integer** lag \(t\). Finally restrict the positive quantity to primes or any subbank.

Exactly the same calculation applies to any fixed-at-the-start positive physical correlation \(\sum_t\nu(t)e(ts)\) with \(\nu(t)\ge0\), polynomial height of its integer lags, and independently verified low-lag mass \(\sum_{|t|\le Y}\nu(t)\). This includes the old frozen marked crossing ledger from the original reciprocal-lag note. It does not assert that the same result holds after reselecting the ledger at each prime. Preassigned positive same-owner squares can be summed without a menu-size penalty if their fixed coefficient measures are dominated by one global ledger, as in that note.

## 3. Data-dependent *exact polynomial graphs* of primitive true integer numerators

Suppose \(M\asymp n^2\), \(P\asymp n^\beta\) with fixed \(\beta>0\), \(\beta h<4\), and \(T\ge n^{5+\delta}\) for fixed \(\delta>0\). Fix a degree bound \(r\ge0\). There are positive constants \(\sigma,\xi\) depending only on these fixed data such that, for every real \(\theta_0\) and **every** real polynomial \(R\) of degree \(\le r\), there are fewer than \(P^{1-\sigma}\) primes \(p\sim P\) simultaneously satisfying
\[
 a_p=R(p)\in\mathbb Z,\quad 0\le a_p<p^h,\quad p\nmid a_p,\quad
 H(\theta_0+a_p/p^h)\ge T P^{-\xi}.                              \tag{3}
\]
The polynomial need not be named before seeing the data. This is an ordinary mathematical uniformity, not a free union over a different polynomial at each prime.

To see this, suppose that \(K\ge P^{1-\sigma}\) successes occurred. Among their ordered prime arguments choose \(r+1\) in a span \(O_r(P/K)\) by averaging consecutive \(r\)-spans; \(r=0\) uses one point. Interpolation using their actual integer ordinates gives a common rational coefficient denominator \(D\) dividing their Vandermonde product, so
\[
 D\ll_r(P/K)^{r(r+1)/2}.
\]
All coefficients of \(R\) have absolute value \(O_{r,h}(P^{h+r})\), by the same Lagrange formula with nonzero integral denominators and ordinates of size at most \((2P)^h\). Fix \(0<\eta\) with \(\beta(h+\eta)<4\), and set \(\gamma=\eta/2\). Take \(\sigma\) sufficiently small that \(D\le P^\gamma\) and \(D<P\). Some coefficient of \(R\) below order \(h\) is nonzero, since otherwise \(DR(p)\) is divisible by \(p^h\), and \(p\nmid D\) would contradict the real primitive numerator in (3). Hence \(\theta_0+R(x)/x^h\) has the Laurent form (1) with a nonzero negative coefficient of magnitude at least \(D^{-1}\ge P^{-\gamma}\). Apply (2), with \(Y/M^2\ll1\). Its right side is \(O(PT[P^{-\delta/\beta+o(1)}+P^{-\kappa}])\), which contradicts \(K T P^{-\xi}\) after choosing \(\sigma,\xi\) even smaller. All constants of (2) have been fixed before the final choices of \(\sigma,\xi\). A polynomial congruence with unbounded unreduced coefficients is **not** an exact graph as in (3).

The argument can also receive a polynomial with a small common rational coefficient denominator and a short integer residual menu. If \(D\le P^\alpha\), \(DR\in\mathbb Z[x]\), and the actual integer numerator \(a_p\) satisfies \(|a_p-R(p)|\le P^\tau\), then \(v=D a_p-DR(p)\) is one genuine integer of size \(O(P^{\alpha+\tau})\). For each fixed \(v\) use \(R(x)+v/D\) as the exact curve. A negative part that is identically zero contributes no primitive success when \(p\nmid D\). The menu loss is \(O(P^{\alpha+\tau})\); it is useful when that cost fits the same derivative margin. This does not assume that an arbitrary high native numerator can be fit by a short polynomial menu.

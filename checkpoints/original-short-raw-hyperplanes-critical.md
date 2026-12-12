# Short arbitrary raw linear readings on the original binary-score match

**Critical-height receiver.** At the original real phase and old binary prime \(p\), a second independent prime sees few targets on any raw hyperplane whose actual four coefficients are chosen from a sufficiently small predeclared library. The right side and the coefficient choice may depend on the complete true source and on both primes. This uses bivariate restriction for a single fixed linear reading and two prime-divisor averages; unlike the same-prime geometric secant tests, it does **not** cover all field directions or unconstrained input height.

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), \(M\le n^{C_0}\), \(f\) a fixed integral cubic, \(T=T_8\ge n^{5+\delta}\). Fix a finite library \(\mathcal V\subset\mathbb Z^4\setminus\{0\}\) of polynomial-height primitive vectors **before** choosing primes; write \(J=|\mathcal V|\). A true owner \(P\) has integer \(z(P)=\sum \epsilon_i f(P_i)\), native binary mark \(t(P)=\epsilon_1 f(P_1)+\epsilon_2 f(P_2)\), and \(D_\alpha(P)=\sum_i\alpha_i P_i\). A fixed signed pattern \(\epsilon_i\in\{\pm1\}\) is allowed on both owners; its energy is still \(T\). At \(p\asymp n\), \(i=(z,t\bmod p)\), \(m_i\) counts true owners and \(W_p=\sum m_i^2\). Let \(q\asymp Q=n^\gamma\) be independent, with fixed \(\gamma>0\).

Assume \(M^{7/15} n^4/T\le n^{-\nu}\) for some fixed \(\nu>0\). At critical \(M=n^{2+o(1)}\) one may take \(\nu=\delta+1/15-o(1)\). The key fixed-vector collision bound is
\[
 E_\alpha=\#\{P,P':z(P)=z(P'),D_\alpha(P)=D_\alpha(P')\}
             \ \ll L T n^{-\nu/4}.
\]
Indeed write \(F(\theta,u)=\sum_{x\in A}e(\theta f(x)+ux)\). The true twofold Fourier expansion is
\[
     E_\alpha=\int_{\mathbb T^2}
                  \prod_{i=1}^4 |F(\epsilon_i\theta,\alpha_i u)|^2\,d\theta\,du .
\]
If \(k\) entries \(\alpha_i\) vanish, apply Hölder to obtain
\[
 E_\alpha\le T^{k/4}\{\ll_{f,\epsilon}M^{7/15+\epsilon}n^4\}^{(4-k)/4}.
\]
For a nonzero integer entry, multiplication by it preserves Haar measure in \(u\). The bivariate estimate follows from [Lai–Wu v2, Theorem 1.1](https://arxiv.org/html/2611.32210v2) for \((x,x^3)\). To apply it to the present input, use the integer depressed root coordinate \(3ax+b\); equality of the linear coordinate removes the remaining lower linear term, and split positive/negative transformed roots (negative has the same norm after changing both angles). For zero entries use \(\int |F(\theta,0)|^8=T\). The displayed saving is uniform in the sizes of the nonzero coefficients. The bivariate theorem is **not** being applied as a theorem on the unmarked cubic moment.

The old exact mark identity \(t(P)=t(P')\) contributes at most \(T_4^2\ll Ln^4\) to the full equal-score inventory, also for a signed pattern: it fixes both exact binary sums/differences and their independent collision counts. For unequal true marks, sum their nonzero divisors in the old prime bank. Thus the expected exact \(D_\alpha\)-collision weight in the old native cells is \(\ll L(E_\alpha/n+n^4)\). On each fixed original \(p\) ledger, make the analogous independent \(q\) average for \(D_\alpha(P)-D_\alpha(P')\). A nonzero true difference costs \(L/Q\) on average; for a true zero difference use the preceding native exact bound. Also \(\mathbb E_p W_p\le LT/n\), since unequal old marks average as divisors and the true integer mark equality costs \(Ln^4\). If \(b_{i,r,\alpha}\) counts owners with \(D_\alpha=r\bmod q\), these estimates give
\[
 \mathbb E_{p,q}\sum_{\alpha\in\mathcal V}\sum_{i,r} b_{i,r,\alpha}^2
         \ll L J\frac{T}{n}\left(Q^{-1}+n^{-\nu/4}+n^{-\delta}\right).
\]
Here the library size has been paid **once** before applying Markov, not again to force typicality separately for every test. It follows, with subpower factors and arbitrary small fixed power margins if needed, at typical \(p\) and then typical \(q\), \(W_p\le LT/p\) and
\[
 \#\{\text{accepted original }P\sim_p P'\}
        \ll L\frac{T}{p}
                \sqrt{KJ\left(Q^{-1}+n^{-\nu/4}+n^{-\delta}\right)} .
\]
For each true source \(P\) one may choose any \(K\)-entry menu of pairs \((\alpha,r)\) with \(\alpha\in\mathcal V,\ r\in\mathbb F_q\); accept if any chosen \(D_\alpha(P')=r\bmod q\). To see the last inequality, in its one actual cell the accepted target count is at most \(\sqrt K(\sum_{\alpha,r}b_{i,r,\alpha}^2)^{1/2}\); sum over the \(m_i\) actual sources and apply Cauchy. Primitive vectors ensure no displayed hyperplane is identically zero modulo \(q\). This is an absolute signed-mass deletion at the same old \(p\) with the same real phase (or any bounded weights). For all primitive vectors of sup norm \(\le H_*\), take \(J\le(2H_*+1)^4\), and keep \(KJ\) a fixed power below \(\min(Q,n^{\nu/4},n^\delta)\). If coefficient directions grow with the second prime so much that this condition fails, or if \(M^{7/15}n^4\) is not power below \(T\), no saving is claimed.

This receiver does not supply such a hyperplane on any large original subset. In particular a generic dependence on the four actual source roots may yield a much larger direction library.

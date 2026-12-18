# A relative height-product trim for the true singleton increment

18 December 2026 UTC. **This pays an unbalanced-height sector in the random-order reduction, not the balanced singleton term or the S01 energy bound.**

Fix \(2/3<\lambda<3/4\), \(V\ge2\), \(L=\log V\), and a frozen allowed prime palette contained in \([2,CL^{3/2}]\). For a fixed old palette \(B\), let \(F_{H,B}(\theta)=\sum_{n\le H,\ n\;B\text{-smooth}}e(n\theta)\) on the positive stock, with \(F_{H,B}=0\) for \(H<1\), and put
\[
 d\mu_\lambda(H,\theta)=H^{-\lambda}\frac{dH}{H}\,d\theta,\qquad
 M(B)=\|F_{H,B}\|_{L^4(\mu_\lambda)}^4\quad(1\le H\le V).
\]
As in the [Mellin prime increments](polylog-friable-energy-mellin-prime-increments.md), a specified first-power singleton for \(p\notin B\) is the actual word
\[
 (n_1,n_2,n_3,n_4)=(pa,b,c,d),\quad
 pa+b=c+d,\qquad a\in A(H/p;B),\quad b,c,d\in A(H;B).
\]
Take a dyadic band \(J\subset[P,2P]\), \(P\ge2\), and retain only the height slices of these words satisfying
\[
                         \prod_{i=1}^4 n_i\le H^4P^{-\gamma}.
                         \tag{1}
\]
For any fixed \(\gamma>(1-\lambda)/\lambda\), the sum of their expected relative singleton rates over all bands in the [random cutoff order](polylog-friable-energy-private-mellin-random-order.md) is \(o(L)\). The estimate is uniform in the allowed palette and uses no shorter-height extremal energy envelope.

## A positive height weight for each true root

Choose a fixed \(0<u<\lambda/4\) with \(u\gamma>(1-\lambda)/4\). Write
\[
 F^{[u]}_{H,B}(\theta)=\sum_{n\le H,\ n\;B\text{-smooth}}(H/n)^u e(n\theta).
\]
Coefficientwise integration, including \(n=1\), gives
\[
 F^{[u]}_{H,B}=F_{H,B}+u\int_1^\infty r^{u}F_{H/r,B}\,\frac{dr}{r}.
\]
The angular variable is unchanged. In the joint norm \(\|F_{H/r,B}\|_4^4=r^{-\lambda}\int_1^{V/r}\int_{\mathbb T}|F_{U,B}|^4\,d\theta\,U^{-\lambda}dU/U\le r^{-\lambda}M(B)\), where the integral is zero when \(V/r<1\). Minkowski therefore gives
\[
 \|F^{[u]}_{H,B}\|_4\le C_{\lambda,u}M(B)^{1/4},\qquad
 C_{\lambda,u}=1+\frac{u}{\lambda/4-u}.
\]
For the marked root the weighted polynomial is **exactly** \(F^{[u]}_{H/p,B}(p\theta)\): the coefficient weight is \((H/(pa))^u=((H/p)/a)^u\), the cofactor cutoff is still \(H/p\), and the polynomial is zero if \(H<p\). Dilation on the circle and \(H\mapsto H/p\) give its joint \(L^4\) norm at most \(p^{-\lambda/4}C_{\lambda,u}M(B)^{1/4}\). All three old roots keep their true cutoff \(H\) and \(p\) remains absent from \(B\). Nothing is added to either actual library by weighting.

A word in (1) contributes weight \(\prod_i(H/n_i)^u\ge P^{u\gamma}\). All coefficients in the resulting orthogonality count are positive, so one may remove (1) only in that weighted upper bound, at the price \(P^{-u\gamma}\). For \(G^{[u]}=|F^{[u]}|^2F^{[u]}\), one has \(\|G^{[u]}\|_{4/3}\le C_{\lambda,u}^3M(B)^{3/4}\) and the same angular Fourier support as for the unweighted cubic.

## Full relative band ledger

Put \(J'=J\setminus B\), \(m=|J'|\). The marked polynomial pairs only with nonzero multiples of \(p\), so the projection step applies to \(G^{[u]}\) with no sharp smooth eligibility projection. The operator \(g\mapsto(\mathcal P_p^\circ g)_{p\in J'}\), with unnormalized counting measure on \(J'\), has \(L^1\) bound \(O(m)\) and \(L^2\) bound \(O(D^{1/2})\) after a bounded smooth Fourier cutoff, where \(D\ll L/\log P\) bounds the number of divisors from \(J\) of a nonzero frequency of size \(O(V)\). The cutoff acts in \(\theta\), is one on the support of the cubic, and is uniformly bounded on \(L^1\). Interpolation gives \(O(m^{1/2}D^{1/4})\) on \(L^{4/3}\). Hölder against the family of marked polynomials contributes \(O_{\lambda,u}(m^{1/4}P^{-\lambda/4}M(B)^{1/4})\) on \(L^4\). Thus the total restricted singleton count \(S_J^{\rm def}(B)\) satisfies
\[
 \frac{S_J^{\rm def}(B)}{M(B)}
       \ll_{\lambda,u} P^{-u\gamma-\lambda/4}D^{1/4}m^{3/4}.
\]
The proof is uniform at every actual \(B\) and \(V\), including \(m=0\). In the random ordering, at time \(s\) the unchanged palette \(B_s\) is Bernoulli-\(s\) and each receiving prime is conditioned absent. Integrate the last bound with \(ds/(1-s)\) and \(\mathbb E m^{3/4}\le |J|^{3/4}(1-s)^{3/4}\). The band cost is at most
\[
             O_{\lambda,u}\!\left(
              \frac{L^{1/4}P^{(3-\lambda)/4-u\gamma}}{\log P}\right).
\]
For \(P\le CL^{3/2}\) the sum over the dyadic bands is \(o(L)\): if the exponent of \(P\) is positive, a geometric sum suffices and the top exponent of \(L\) is strictly smaller than \(1\); if it is nonpositive, the sum is at most \(O_{\lambda,u}(L^{1/4}\log L)\).

For example, with \(\lambda=.748\) and \(\gamma=.34\), two opposite-shore roots each at most \(HP^{-.18}\) already put the word in (1), even if neither is \(\le HP^{-(1-\lambda)/\lambda}\). Thus the product condition includes cases not reached by requiring any one slot to meet the single-slot threshold. The proof uses the actual **integration height** \(H\), not the word's maximum root; the intrinsic event \(\prod n_i\le(\max n_i)^4P^{-\gamma}\) is only a subset. In the complementary slices every \(n_i>HP^{-\gamma}\) and \(a>(H/p)P^{-\gamma}\). These are multiplicative height inequalities, not short additive intervals. The full remaining balanced incidence with the same genuine old triple and marked root is still open.

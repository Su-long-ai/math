# A height-weighted prime cutoff leaves only the single first-power incidence

18 December 2026 UTC. **A reduction of the full fourth moment to one actual cutoff increment. No bound on that remaining increment is proved here.**

Fix \(2/3<\lambda<3/4\). Use the full positive stock \(A(H;p)\) of integers at most \(H\) whose primes are at most \(p\), its Fourier polynomial \(F_{H,p}\), and the exact energy \(E(H;p)=\int_{\mathbb T}|F_{H,p}|^4\). For a fixed top height \(V\ge2\) define
\[
                   M_p=\int_1^V E(H;p)H^{-\lambda}\,\frac{dH}{H}.
\]
At every prime step \(p\), \(p^-\) means the palette immediately before \(p\). Empty palettes have the one root \(1\), so \(M_{\varnothing}=(1-V^{-\lambda})/\lambda\). Every root \(n=p^j a\) belongs to its literal \(p\)-adic layer; \(a\) is in \(A(H/p^j;p^-)\), not in a stock with additional \(p\)-powers.

## Every total valuation at least two has subpower total cost

In a genuine four-root word mark the four exact valuations \(j_i=v_p(n_i)\). Fourier orthogonality gives its count by the four corresponding layer polynomials, with the actual signs. For \(G_j(H,\theta)=F_{H/p^j,p^-}(p^j\theta)\), regarded as zero for \(H<p^j\), integer dilation and the change of variable \(U=H/p^j\) give
\[
 \int_1^V\int_{\mathbb T}|G_j(H,\theta)|^4\,d\theta\,H^{-\lambda}\frac{dH}{H}
    =p^{-\lambda j}\int_1^{V/p^j}E(U;p^-)U^{-\lambda}\frac{dU}{U}
    \le p^{-\lambda j}M_p .
\]
The integral on the right is zero if its upper endpoint is below \(1\); otherwise the lower endpoint is exactly \(1\) because the smooth positive stock below it is empty. Hölder on the joint height–angle measure bounds a whole valuation tuple by \(p^{-\lambda(j_1+\cdots+j_4)/4}M_p\). There are \(\binom{k+3}{3}\) tuples of total valuation \(k\), hence the actual positive increment \(R_p\) from all \(k\ge2\) satisfies
\[
                             R_p\ll_\lambda p^{-\lambda/2}M_p .
\]
This pays all words using the new prime in at least two slots, and also a single occupied slot of valuation at least two. Exactly three occupied slots are impossible in an equal sum modulo \(p\), though excluding them is not needed for the bound.

For the relative recurrence, grouping all positive-exponent layers exactly gives
\(F_{H,p}=F_{H,p^-}+F_{H/p,p}(p\theta)\). The same joint Hölder space gives by Minkowski
\[
       M_{p^-}^{1/4}\ge (1-p^{-\lambda/4})M_p^{1/4}.
\]
This is a uniform one-sided comparison in the needed direction. Define \(S_p\) for the increment with a specified one of the four slots occupied, of exact valuation \(1\); symmetry of the two shores and of slots makes the remaining increment \(4S_p\). Positivity and the exact log split now give
\[
 \begin{split}
 \log\frac{M_p}{M_{p^-}}
   &=\log\left(1+\frac{4S_p}{M_{p^-}}\right)
      +\log\left(1+\frac{R_p}{M_{p^-}+4S_p}\right),\\
 0&\le \log\left(1+\frac{R_p}{M_{p^-}+4S_p}\right)
                  \ll_\lambda p^{-\lambda/2}.
 \end{split}
\]
Thus for \(y\le C(\log V)^{3/2}\), the total of the second log terms is
\(O_\lambda(y^{1-\lambda/2})=o(\log V)\), even summing over integers instead of primes. There is no need to compare growth between different prime bands or to assume a shorter-height extremal envelope.

## Exact remaining term and the top-height implication

For the occupied slot on the first shore, \(S_p\) counts **\(p a+b=c+d\)**, with \(a\in A(H/p;p^-)\) and \(b,c,d\in A(H;p^-)\), integrated against \(H^{-\lambda}\,dH/H\). Equivalently, writing \(G_H=|F_{H,p^-}|^2 F_{H,p^-}\), its integrand is the true signed Fourier inner product \(\int F_{H/p,p^-}(p\theta)\overline{\mathcal P_p G_H(\theta)}\,d\theta\), where \(\mathcal P_p\) keeps the nonzero Fourier modes divisible by \(p\). This keeps the actual cofactor and the phase of the same old cubic, not just a count of three roots modulo \(p\). Plain Hölder only gives \(S_p/M_p\le p^{-\lambda/4}\), not a summable cutoff cost of the required strength.

It suffices to show \(\sum_{p\le y} S_p/M_p=o(\log V)\), since \(M_{p^-}\gg_\lambda M_p\). For example a uniform bound \(S_p/M_p\ll p^{-1/3}\) would suffice by the prime counting bound. Conversely a fixed power excess over \(T^\lambda\) forces a sum of order at least \(\log T\) here. One may skip the small primes up to \(p_0=(\log V)^{K_0}\) with any fixed \(K_0<(1-\lambda/3)^{-1}\): Rankin gives \(M_{p_0}\le(\log V)\zeta(\lambda/3,p_0)^3=\exp(o(\log V))\).

Finally take \(V=2T\) with the **same frozen cutoff** \(y\) used at the requested height \(T\). By positivity and monotonicity, the integral over \([T,2T]\) is at least a constant depending on \(\lambda\) times \(T^{-\lambda}E(T;y)\). Hence \(M_y=(2T)^{o(1)}\) would give the original-stock bound \(E(T;y)\le T^{\lambda+o(1)}\), which implies the dyadic substock bound. The single first-power incidence is still unresolved.

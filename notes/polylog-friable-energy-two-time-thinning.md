# Real two-time thinning: fourth-moment concentration and Mellin shift

18 December 2026 UTC. These comparisons concern the actual smooth stock and the actual equal-sum measure. They calibrate a time change in the [random prime cutoff order](polylog-friable-energy-private-mellin-random-order.md), but do not improve the cumulative singleton bound.

Fix the true palette \(\mathcal C\) of allowed primes up to \(y\le C(\log V)^{3/2}\). Write \(L=\log V\), \(2/3<\lambda<3/4\), \(d\mu_\lambda=d\theta\,H^{-\lambda}dH/H\) for \(1\le H\le V\), and \(M_\lambda(\mathcal C)=\|F_{H,\mathcal C}\|_{L^4(\mu_\lambda)}^4\).

## A micro-time fourth-moment bound

Thin a fixed bank \(J\cap\mathcal C\) by retaining each prime independently with probability \(\rho=1-\epsilon\); leave the other primes unchanged. Let \(F_B\) be the resulting actual sum, \(\bar F=\mathbb E F_B\), and \(U_j=\sum_{q\in J\cap\mathcal C}q^{-j\lambda/4}\). Then
\[
 \frac{\mathbb E\|F_B-\bar F\|_{L^4(\mu_\lambda)}^4}
      {M_\lambda(\mathcal C)}
 \ll_\lambda \big(\epsilon U_4+(\epsilon U_2)^2\big)\exp(C_\lambda\epsilon U_2).
\]
In each root's inclusion coefficient, write \(\xi_q=\rho+(\xi_q-\rho)\) on its actual distinct bank primes. Subtracting the mean leaves only nonempty selected subsets. Expansion of the fourth power and angular integration retain the actual equal-sum equation. Each selected prime must be selected in at least two different slots, since its singleton centered expectation is zero; all four slots must be covered. For a prime mask of size \(j=2,3,4\), the centered Bernoulli moment has absolute value \(O(\epsilon)\). Imposing the corresponding actual divisibilities in the real word and applying the joint height–angle Hölder dilation costs \(q^{-j\lambda/4}M_\lambda(\mathcal C)\) for one mask; the factors multiply for prescribed simultaneous masks. The covering patterns either have a size-four mask or at least two distinct selected primes. Summing these distinguished masks gives the two displayed terms; the remaining positive sum is bounded by \(\exp(C_\lambda\epsilon U_2)\).

For \(\epsilon=\log L/L\) and \(J\subset[P,2P]\), \(P\asymp L^{3/2}\), prime counting gives \(O_\lambda(L^{-2a})\) for the relative fourth moment, where \(a=3\lambda/4-1/2>0\). As \(\lambda\) tends to \(3/4\), this exponent tends to \(-1/8\). This controls \(F_B-\bar F\), not the drift \(\bar F-F_{\mathcal C}\), which can be order one. In \(J\subset[P,(1+\Delta)P]\) the mean factor \(\rho^{\omega_J(n)}\) differs from \(\operatorname{rad}_J(n)^{-\alpha}\), \(\alpha=-\log\rho/\log P\), by a relative \(O(\Delta/\log L)\) at this micro-time scale. Here \(\operatorname{rad}_J\) only uses the actual distinct primes in \(J\); this is not a full \(n^{-\alpha}\) weight.

## Full-palette power thinning

Now retain every allowed prime \(q\in\mathcal C\) independently with probability \(q^{-\alpha}\) for fixed \(\alpha\ge0\). The mean energy has the exact word multiplier \(\operatorname{rad}(\prod_{i=1}^4 n_i)^{-\alpha}\). Let \(M^{\rm pow}\) be the actual energy with deterministic coefficients \(n^{-\alpha}\) at height exponent \(\lambda\). Then
\[
 M^{\rm pow}\le \mathbb E M_\lambda(B)
 \le M^{\rm pow}\exp\left(O_{\lambda,\alpha}\Big(\sum_{q\le y}q^{-\lambda/2-\alpha}\Big)\right).
\]
Indeed, relative to the original four \(n^{-\alpha}\) coefficients, a prime of total valuation \(k\ge2\) supplies a boost \(q^{\alpha(k-1)}\). Expand the positive product over such primes. A prescribed valuation vector contributes at most \(q^{-(\lambda/4+\alpha)k}\) by factoring the true prime powers in each slot and carrying the cofactor's actual \(n^{-\alpha}\) weight through joint Hölder. With the boost the local sum is \(O_{\lambda,\alpha}(q^{-\lambda/2-\alpha})\), using the \(\binom{k+3}{3}\) possible vectors.

The fully weighted norm is compared to a Mellin shift:
\[
 M_{\lambda+4\alpha}(\mathcal C)
 \le M^{\rm pow}
 \le (1+4\alpha/\lambda)^4 M_{\lambda+4\alpha}(\mathcal C).
\]
The lower bound is positivity on each true word. For the upper bound, Abel summation writes the weighted sum as \(H^{-\alpha}F_H+\alpha\int_1^H U^{-\alpha-1}F_U\,dU\). Put \(v=H/U\) in the integral. In the joint \(L^4(\mu_\lambda)\) norm, the factor \(H^{-\alpha}F_{H/v}\) costs at most \(v^{-\lambda/4-\alpha}M_{\lambda+4\alpha}^{1/4}\) by true height change. Integrating \(\alpha v^{-1-\lambda/4}\) gives \(4\alpha/\lambda\).

A single palette bit changes \(\log M_\lambda\) by at most \(O_\lambda(q^{-\lambda/4})\) by the [one-sided prime increment comparison](polylog-friable-energy-mellin-prime-increments.md). The bounded-difference exponential moment bound gives \(0\le\log\mathbb E M_\lambda(B)-\mathbb E\log M_\lambda(B)\ll_\lambda\sum_{q\le y}q^{-\lambda/2}=o(L)\). Therefore
\[
       \mathbb E\log M_\lambda(B)
         =\log M_{\lambda+4\alpha}(\mathcal C)+o(L).
\]
The complete palette is essential to the global Abel shift: thinning only a bank gives a partial multiplicative weight.

## What the time comparison does not buy

For one top bank, restrict attention to its arrival times and maximum true degree \(4L/\log P\); all other palette information can remain fixed in that degree comparison. At a fixed early time the subsequent true retention loss is \(o(L)\), but the existing projection bound is too large at that time. At \(t_0=L^{-c}\), the old early projection bound is \(o(L)\) with a fixed power margin only for \(c>3(1-\lambda)/8\) at \(P\asymp L^{3/2}\) (the limiting \(c\) is \(3/32\) as \(\lambda\) tends to \(3/4\)). The elementary terminal retention comparison then costs up to \((8c/3)L\). Together the two bounds only give the trivial limiting exponent \(\lambda+8c/3=1\). Full power thinning calibrates the same trade on its natural time scale: \(q^{-\alpha}\) for top \(q\) corresponds to \(c=(3/2)\alpha\), and the exact Mellin drift is \(4\alpha\). Neither the micro-time fluctuation estimate nor the macro shift shows an independent saving on the true high-amplitude singleton term.

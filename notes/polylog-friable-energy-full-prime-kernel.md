# Full prime kernel in the true high-angular singleton pairing

18 December 2026 UTC. A replacement in the normalized pairing, and payment of its literal zero-frequency quadratic term. The nonzero physical correlations \(pa-qb\) remain unbounded at the required level.

Use the [random prime cutoff](polylog-friable-energy-private-mellin-random-order.md) with \(L=\log V\), \(y\le C L^{3/2}\), \(2/3<\lambda<3/4\), and a bank \(J\subset[P,2P]\) of \(N\) primes. All norms and pairings are on the joint height–angle measure \(d\mu_\lambda=d\theta\,H^{-\lambda}dH/H,\ 1\le H\le V\). For one actual old palette \(B\), write
\[
 F=F_{H,B}(\theta),\quad M=\|F\|_4^4,\quad
 K_p=F_{H/p,B}(p\theta),\quad
 K=\sum_{p\in J}K_p,\quad K_{\rm in}=\sum_{p\in J\cap B}K_p .
\]
In \(K\), the same exact old cofactor stock is used with full primes:
\[
 K(H,\theta)=\sum_{\substack{a\le H/P\\a\text{ in the }B\text{-stock}}}
                     \ \sum_{\substack{p\in J\\p\le H/a}} e(pa\theta).
\]

## 1. Replace forced absence only inside the expectation of the actual pairing

Let \(G_B=|F|^2F\), or its high-amplitude part \(|F|^2F\,\chi(|F|/A_B(H))\), with bounded smooth \(\chi\) and \(\sup_x |x\chi'(x)|<\infty\). Assume the positive threshold \(A_B(H)\) changes in logarithm by \(O(p^{-\lambda/4})\) on flipping the bit \(p\), uniformly in \(H\). Additional fixed height masks are allowed; a bounded stage mask Lipschitz in \(\log M\) is also allowed. Write \(W_p(B)=\langle K_p,G_B\rangle/M\).

Condition on all bits except \(p\), comparing \(B_0\) without \(p\) and \(B_1=B_0\cup\{p\}\). The exact differences in the two polynomials are \(F_{H/p,B_1}(p\theta)\) for \(F\), and \(F_{H/p^2,B_1}(p^2\theta)\) for \(K_p\). Their respective \(L^4\) norms are \(O_\lambda(p^{-\lambda/4}M(B_0)^{1/4})\) and \(O_\lambda(p^{-\lambda/2}M(B_0)^{1/4})\), using the [one-sided height and norm comparison](polylog-friable-energy-mellin-prime-increments.md). The masked cubic map at a fixed threshold has derivative bounded by \(C|F|^2\); changing \(\log A_B\) changes the mask by \(O(p^{-\lambda/4})\). Thus the \(L^{4/3}\) difference of masked cubics is \(O_\lambda(p^{-\lambda/4}M(B_0)^{3/4})\). The paired numerator changes by \(O_\lambda(p^{-\lambda/2}M(B_0))\); the factor from changing the denominator is also \(O_\lambda(p^{-\lambda/2})\), since \(|W_p|\ll_\lambda p^{-\lambda/4}\) and \(M(B_1)/M(B_0)=1+O_\lambda(p^{-\lambda/4})\).

With Bernoulli-\(t\) old palettes, the exact conditional identity gives
\[
 \frac{1}{1-t}\mathbb E\!\sum_{p\in J\setminus B_t}W_p(B_t)
    =\mathbb E\,\frac{\langle K,G_{B_t}\rangle}{M(B_t)}
           +O_\lambda\!\left(t\sum_{p\in J}p^{-\lambda/2}\right).
\]
The integral of the error is \(o(L)\) even with all primes up to \(y\). This does not replace the random kernel pointwise or assume that high angles are independent of the old palette. The present-prime polynomial \(K_{\rm in}\) has the true coefficient \(\omega_{J\cap B}(n)\) on the old stock. By the positive whole-circle fourth moment, \(\|K_{\rm in}\|_4\le (L/\log P)M^{1/4}\). Its contribution in this normalized pairing, even after a bounded angle mask, is therefore \(O(L/\log P)\) for the top bank. Over \(O(\log L)\) disjoint dyadic banks with \(P\ge L^c\) for fixed \(c>0\), the sum of the fourth powers of the corresponding present-polynomial norms is at most \((L/(c\log L))^4 M\), by expanding the true positive words and using \(\sum_J\prod_{i=1}^4\omega_J(n_i)\le\prod_{i=1}^4\sum_J\omega_J(n_i)\). Thus the sum of the masked normalized pairings over those banks is still \(O_c(L/(\log L)^{1/4})=o(L)\) by Hölder over the banks. This is not an upper bound for the localized quadratic Gram.

## 2. A matched height cutoff and the exact zero term

For \(1/3<s<\lambda/2\) put \(Z_s=\int_1^V\Psi_B(H)H^{-s}dH/H\). Use
\[
 A_B(H)=A_0 H^{(\lambda-s)/2}(M/Z_s)^{1/2}.
\]
The prime flip changes \(Z_s\) by a ratio at most \((1-p^{-s})^{-1}\), from the exact prime-power slices. This cutoff satisfies the flip condition above. With \(\chi=0\) up to \(1\) and \(\chi=1\) from \(2\) on, the low part in the actual missing-prime pairing is \(O(A_0|J\setminus B|^{1/2}P^{-s/2}M)\): use disjoint marked frequencies in \(L^2(d\mu_s)\) for that sum, then the dual weight \(H^{-(2\lambda-s)}\) for the low cubic. Thus \(A_0=P^{1/6+s/2-\eta}\), for a small fixed \(\eta>0\), is summably below the top-bank budget.

For the remaining high part, the zero frequency of \(|K|^2\) at each height is exactly
\[
 D(H)=\sum_{p\in J}\Psi_B(H/p)
         +\sum_{\substack{p,q\in J\cap B\\p\ne q}}\Psi_B(H/(pq)).
\]
The second sum is ordered; equality \(pa=qb\) for distinct primes requires \(a=qu,\ b=pu\) with \(u\) in the real old stock, so it must not be dropped by a disjointness claim. In the localized quadratic integral \(\int |F|^2\chi^2 |K|^2\,d\mu_\lambda\), the zero contribution is \(\int |F|^2\chi^2 D(H)\,d\mu_\lambda\).

Take \(s/2<\sigma<(\lambda-s)/2\) and \(1.5(1-s)<\xi<1\). At \(H\ge \exp(L^\xi)\), the actual support of the high mask above lies in \(|F|\ge H^\sigma\) for large \(V\): \(M\) has the fixed contribution of the root \(1\), and \(Z_s\le\zeta_y(s)/s=\exp(O_s(L^{1.5(1-s)}))\). Rankin gives \(D(H)\le (N+N^2)H^s\zeta_y(s)\), so \(D(H)/|F|^2\ll\exp(-cL^\xi)\) on this support. The zero term is therefore exponentially small relative to \(M\). Heights below \(\exp(L^\xi)\) have absolute counts and integrals \(\exp(O(L^\xi))\); in the log-growth ledger they can be set aside before the first \(\exp(C L^\xi)\) stage (itself \(o(L)\) in log) and bounded absolutely after it, taking \(C\) sufficiently large and smoothing the stage mask on a fixed interval of \(\log M\).

After this reduction, Cauchy at high amplitude still requires a bound on the **nonzero** physical \(pa-qb\) Fourier terms against the actual angle weight \(|F|^2\chi^2\). Paying the zero term or the present part in the normalized linear pairing supplies no such bound.

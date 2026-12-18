# Unit cancellation on flat or single-amplitude singleton orbits

18 December 2026 UTC. **A signed subregion, including some arbitrarily thick rotation orbits. General nonflat orbits and S01 remain open.**

Use the [Mellin singleton increment](polylog-friable-energy-mellin-prime-increments.md) and the [true angular orbits](polylog-friable-energy-singleton-angular-orbits.md). Fix \(2/3<\lambda<3/4\), top height \(V\), old palette \(B\), actual receiving prime \(p\notin B\), and \(d\mu=H^{-\lambda}dH/H\,d\theta\) on \(1\le H\le V\). Put \(F=F_{H,B}\), \(A=|F|\), \(M=\int A^4d\mu\), \(K_p=F_{H/p,B}(p\theta)\), and let \(\mathcal U_p\) be the average of rotations by \(r/p\). Every physical old root is a unit modulo \(p\), whereas every true marked frequency is a positive multiple of \(p\). Thus
\[
                 \mathcal U_pF=0,\qquad \mathcal U_p K_p=K_p .
\]
The phase of \(F\) is essential to the first equality. No character distribution hypothesis is used.

## Same true orbit, two choices of center

Define the orbit-invariant quantities
\[
       V_p=\mathcal U_p A^2,\qquad W_p=\mathcal U_p A^4,
       \qquad U_{6,p}=\mathcal U_p A^6.
\]
Let \(G_f=f(A^2)F\), where \(f:[0,\infty)\to\mathbb C\) is Lipschitz with uniformly bounded Lipschitz constant, independently of \(H,B,p\). The function \(f\) can depend on these parameters, or on other parameters constant on this \(p\)-orbit. In particular \(f(v)=v\) gives the original cubic, and \(f(v)=v\chi(\sqrt v/A_0)\) is admissible for any positive height/old-palette threshold \(A_0\) and a bounded differentiable \(\chi\) with \(\sup_x|x\chi'(x)|<\infty\). Its Lipschitz constant is bounded by \(\|\chi\|_\infty+\frac12\sup_x|x\chi'(x)|\).

For any nonnegative orbit-invariant center \(c\) we can subtract \(f(c)\mathcal U_pF=0\). With \(c=V_p\), Cauchy bounds the square of the resulting average by \(\operatorname{Lip}(f)^2 V_p(W_p-V_p^2)\). Alternatively use Cauchy against the constant function \(1\), with \(c=W_p/V_p\) when \(V_p>0\); then the bound is \(\operatorname{Lip}(f)^2(U_{6,p}-W_p^2/V_p)\). In summary
\[
 |\mathcal U_p G_f|^2\le \operatorname{Lip}(f)^2\,D_p,\qquad
 D_p=\min\{V_p(W_p-V_p^2),\ U_{6,p}-W_p^2/V_p\}.
\]
Set \(D_p=0\) at \(V_p=0\). The second term is the variance of \(A^2\) weighted by \(A^2\) in this orbit. It is zero if all **nonzero** amplitudes coincide, even if arbitrarily many other shifts are zero. In particular the result is not merely a small-occupation bound.

Take any fixed small \(\epsilon>0\) and the invariant event
\[
                D_p\le p^{-2/3+\lambda/2-\epsilon}W_p^{3/2}.
\]
On it, the \(L^{4/3}(d\mu)\) norm of \(\mathcal U_p G_f\) is at most
\(O_f(p^{-1/3+\lambda/4-\epsilon/2}M^{3/4})\) because \(\int W_p\,d\mu=M\).
The true marked norm \(\|K_p\|_4\le p^{-\lambda/4}M^{1/4}\) follows by integer dilation and the exact substitution \(H/p\), including the empty range \(H<p\). Therefore the corresponding normalized pairing costs \(O_f(p^{-1/3-\epsilon/2})\). This is pointwise in the actual old palette when \(p\) is missing; summing the expected rates in the random order through \(y\ll(\log V)^{3/2}\) costs \(o(\log V)\).

These are bounds on signed angular contributions, not on positive subsets of physical singleton words. An arbitrary noninvariant angular mask cannot be inserted before subtracting \(f(c)\mathcal U_p F\); for example \(\mathcal U_p(F1_\Omega)\) need not vanish. The conclusion does apply to subregions invariant along this same \(p\)-orbit and to the stated smooth radial amplitude cutoffs. Previously paid **absolute** angular regions can be removed separately.

## Nonflat thick orbits still require a genuine long-gap estimate

At one height let \(r(h)\) count differences of two actual old roots and \(N_H=r(0)\). The first variance is exactly
\[
 W_p-V_p^2=\sum_{j\bmod p,\ j\ne0}\left|\sum_{h\equiv j\bmod p}r(h)e(h\theta)\right|^2.
\]
Thus the \(h=0\) term is absent from this variance. Its product by \(V_p\) is nonnegative and its full-circle integral is precisely
\[
 N_H\sum_{p\nmid h}r(h)^2+
 \sum_{\substack{h_1+h_2=h_3\\h_1\ne0,\ p\mid h_1\\
                                  p\nmid h_2,\ p\nmid h_3}}
                         r(h_1)r(h_2)r(h_3).
\]
There is no claim that an arbitrary angle restriction preserves this coefficient identity. A nonflat orbit with more than \(p^u\) true shifts in an amplitude dyad of size \(A_0=H^\sigma\) has \(W_p\gg p^{u-1}A_0^4\); failure of the first variance bound forces \(V_p(W_p-V_p^2)\) to exceed a polylogarithmic factor times \(A_0^6\). On a dyad with fourth mass \(H^\beta\), the corresponding six-root scale is \(H^{\beta+2\sigma}\) up to such factors (about \(H^{1.19}\) at \(\beta=.75,\sigma=.22\)).

The diagonal above costs \(N_H E(H)\). For \(0<|h_1|\le H^\rho\), Cauchy bounds the sum over \(h_2,h_3\) at fixed \(h_1\) by \(E(H)\); the actual short-window pair count is \(\ll V^{o(1)}H^{(1+\rho)/3+O(\epsilon')}\) using the [true smooth short-window cap](polylog-friable-energy-mixed-cell-ap.md) with any fixed \(\epsilon'>0\). At polynomial-scale heights the short range is strictly below the indicated scale if \(\rho<6\sigma-1\), with a fixed margin as in the earlier long-gap reductions. The general long \(h_1\) with its actual modulo-\(p\) conditions is not bounded by this calculation. The two significant orbit amplitudes in the weighted variance must both be retained; a generic radial or full-circle replacement does not estimate this long contribution.

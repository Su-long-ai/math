# Balancing the two frozen cross-coprime Euler costs prime by prime

19 December 2026 UTC. **An improved comparison with the strict
cross-coprime receiver, not a bound for that receiver or a proof of
S01.** The weights here are deterministic and depend only on the
frozen scale and the actual prime, not on support sampled from a word.

Use \(V,L=\log V,y\le C L^{3/2}\), \(B\subseteq\{p:p\le y\}\),
and the actual positive stock \(A_B(H)\) through each real height
\(1\le H\le V\). This may throughout be the full smooth stock or
throughout its squarefree substock, including the rough
squarefree stock. For \(2/3<\lambda<3/4\), use the true normalized
integral \(M\) and supremum \(D\) and the unweighted strict
cross-coprime norms \(M_\perp,D_\perp\) of the
[original comparison](polylog-friable-energy-cross-coprime-reduction.md).
Put
\[
             \kappa=\frac{5-3\lambda}{4},\qquad
             Z=\frac{L^\kappa}{\log L}.
\]
For every fixed \(\tfrac32(1-\lambda/2)<\kappa_d<1\), one has
\[
 \begin{split}
 M &\le \exp(O(Z))\,M_\perp+\exp(O(L^{\kappa_d})),\\
 D &\le \exp(O(Z))\,D_\perp+\exp(O(L^{\kappa_d})).             \tag{1}
 \end{split}
\]
All palette and height choices are uniform for fixed
\(C,\lambda,\kappa_d\). In the rough squarefree case this
improves the limiting exponent \(12/17\) in
[the previous comparison](polylog-friable-energy-squarefree-mellin-comparison.md#4-remove-the-low-primes-and-compare-within-the-remaining-stock)
to \(11/16\) as \(\lambda\uparrow3/4\). No lower cutoff on
the prime support is needed for (1) itself.

## 1. The literal divisor and true height budgets

On actual \(B\)-supported integers take the completely
multiplicative weight
\[
   w(p)=\max\{L^{-1/2}p^{(1-\lambda)/2},\,p^{-3\lambda/4}\}.
\]
Let \(\delta\) be either \(0\) or \(1/\log L\), and set
\[
 \begin{split}
 {\cal A}_\delta
 &=\sup_{1\le |d|\le V}
   \sum_{\substack{s\mid |d|\\s\ {\rm supported\ on}\ B}}
                      2^{\omega(s)}s^\delta w(s),\\
 {\cal B}_\delta
 &=\sum_{r\ {\rm supported\ on}\ B}
                      \frac{2^{\omega(r)}r^{\delta-\lambda}}{w(r)} .
 \end{split}
\]
Here \(d\) is a literal nonzero integer. It need not be
smooth. Its included divisors **are** supported on \(B\).
Then
\[
             \log{\cal A}_\delta,\ \log{\cal B}_\delta
                         \ll Z.                              \tag{2}
\]
Indeed the threshold between the two branches is
\(p_0=L^{1/(1+\lambda/2)}\), and \(p^\delta\ll1\) on the
frozen palette. The local geometric ratios are bounded
away from \(1\) uniformly for large \(L\): below \(p_0\)
use \(p^{\delta-3\lambda/4}\) in \({\cal A}_\delta\);
above \(p_0\) its ratio is \(O(L^{(1-3\lambda)/4})=o(1)\).
For \({\cal B}_\delta\) the ratio is everywhere at most
\(p^{\delta-\lambda/4}\). The \(2^{\omega}\) factor
is twice each positive-valuation geometric sum and is not
a factor \(2\) for each power of a prime.

The log contribution below \(p_0\) is, respectively,
\(O(L^{(1-3\lambda/4)/(1+\lambda/2)})\) and
\(O(L^{(1-\lambda/4)/(1+\lambda/2)})\), even summing
over all integers there. These exponents are at most \(3/8\)
and \(5/8\), strictly below \(\kappa\). For the higher primes
of a nonzero \(d\), the integer bound
\(\omega(|d|)\ll L/\log L\) gives
\((L/\log L)L^{(1-3\lambda)/4}=Z\).
For the high-prime Euler sum of \({\cal B}_\delta\), use
\[
 \sum_{p\le y} L^{1/2}p^{-(1+\lambda)/2+\delta}
       \ll L^{1/2}\frac{y^{(1-\lambda)/2}}{\log(2y)}
       \ll Z
\]
when the high part is nonempty (then \(\log y\asymp\log L\)).
Here the first bound is partial summation of the prime upper
bound with fixed \((1+\lambda)/2<1\); the bounded multipliers
\(p^\delta\) do not change it. This proves (2).

## 2. Reweight the actual common-GCD bins and the genuine tail

On each nonzero original difference \(h\), separate the
actual \(g=\gcd(x,z)\mid |h|\) of its witnesses. Apply
Cauchy to the real bin sizes using \(w(g)\) in the first
factor and \(w(g)^{-1}\) in the second. The first factor
is bounded by \({\cal A}_0\). The same-row fair-color
Jensen comparison after true division by \(g\) is
unchanged. In the norm the exact height change \(H/g\)
multiplies the second weight by \(g^{-\lambda}\), so
summing its palette costs at most \({\cal B}_0\).
All real shortened height ranges terminate no later than
\(V\). Thus it remains to bound the weighted strict
receiver with weight \(2^{\omega(rs)}\), where \(r,s\)
are the two same-shore GCDs after division by \(g\).
The zero original difference and the coincident normalized
witnesses are still separate positive diagonal terms.

At height \(H\) in the normalized strict receiver,
\(r,s\) are coprime and divide the same literal nonzero
gap \(k=rsj\). Write \(R_U(d)\) for the ordered difference
count at height \(U\), and
\(\mathcal D_U(s)=\sum_{j\ne0}R_U(sj)^2\).
For fixed \(r,s\), after actual division, the positive
enlargement of the strict contribution is
\(\sum_{j\ne0}R_{H/r}(sj)R_{H/s}(rj)\).
If \(rs>J\), multiply this upper by \((rs/J)^\delta\)
and use \(2uv\le (w(s)/w(r))u^2+(w(r)/w(s))v^2\).
After the symmetric enlargement and interchange of \(r,s\),
the weighted high tail \(T_J\) is bounded by
\[
 T_J(H)\le J^{-\delta}
   \sum_{r,s\ {\rm supported\ on}\ B}
        2^{\omega(r)+\omega(s)}
        \frac{r^\delta s^\delta w(s)}{w(r)}
        \mathcal D_{H/r}(s).                                 \tag{3}
\]
For fixed \(r\), sum over actual \(s\) dividing the literal
nonzero \(sj\) to get \({\cal A}_\delta E_B(H/r)\).
Taking the integral or supremum and making the true
height changes gives \({\cal B}_\delta\) from \(r\).
Thus even after the original factors
\({\cal A}_0{\cal B}_0\), the high tail costs at most
\(J^{-\delta}\exp(O(Z))\) relative to the original
energy norm.

Choose \(J=\exp(C_1L^\kappa)\) with one sufficiently
large fixed \(C_1\), and \(\delta=1/\log L\). The high
tail is absorbable since \(J^{-\delta}=\exp(-C_1 Z)\).
On the remaining \(rs\le J\), use the elementary
factorial bound for distinct primes:
\[
        2^{\omega(rs)}
          \le \exp(O(\log J/\log\log J))=\exp(O(Z)).
\]
This upper does not need the rough minimum prime. The
strict small-\(rs\) part is therefore at most the
unweighted strict receiver times \(\exp(O(Z))\),
with no new \((r,s)\)-menu. For either original diagonal
use the established bound
\((\sum_{n\in A_B(H)}2^{\omega(n)})^2\), followed by
weighted Rankin at \(\sigma<\lambda/2\) with
\(\tfrac32(1-\sigma)<\kappa_d\). It is still additive
at the size in (1) after the Euler factors and absorption.
No divisor bound was applied at zero.

One may first apply the
[ordered-shore and radius transfer](polylog-friable-energy-ordered-shore-radius-reduction.md)
to the weighted strict \(C_*\), then use (3) to pay
the high tail of that restricted set by positive enlargement.
Its logarithmic mesh cost, or the mesh
\(\epsilon=\exp(-L^\theta)\) for fixed \(\theta<\kappa\),
does not change \(\exp(O(Z))\) or the separate additive
diagonal exponent. In the latter case
\(\log J_\epsilon=O(L^\theta+\log L)=o(Z)\).

## 3. Scope of the improvement

For example \(\lambda=.7495\) gives \(\kappa=.687875\).
A true \(\exp(-cL^\kappa)\) relative contraction in the
**same** norm, with fixed \(c>0\), would already dominate
the multiplicative loss in (1) in a macroscopic-growth
regime where the additive term is negligible.
The comparison proves no such contraction.

The \(Z\) scale is also a limitation of balancing these two
*unrestricted* Euler budgets alone. In a complete fixed
proportion band of top primes (so its size \(n\asymp
L^{3/2}/\log L\)), every subset of \(m\asymp L/\log L\)
primes, with sufficiently small implied constant, has
product at most \(V\). For any viable completely
multiplicative weight with \(0<w(p)<1\) and
\(p^{-\lambda}/w(p)<1\), the maximum-divisor log is
at least a constant times \(m\sum w(p)/n\) on this
band, by averaging these \(m\)-subsets. The height-Euler
log is at least a constant times \(\sum p^{-\lambda}/w(p)\).
Their product is \(\gg (m/n)(\sum p^{-\lambda/2})^2
\asymp Z^2\) by Cauchy. This uses all possible literal
integers for the divisor maximum, not the much smaller
set that may be supported by actual extremal rows.
It is not an optimality assertion about the cross-coprime
comparison by other methods or about true additive energy.

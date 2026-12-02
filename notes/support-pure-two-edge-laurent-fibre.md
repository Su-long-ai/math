# A divisor-thin two-edge fibre for the actual B04 Laurent subtotal

**Proved with paired-gap primitivity on the positive pure-cube branch.** This is an exact local arithmetic fibre, not an aggregate cycle estimate. It uses the traversal orientation of [the actual A05 cycles](integrator-two-transition-cycle-code.md); using both native and traversal signs naively would introduce a spurious double-constant exception.

Let the stored native edge \(x\to y\) have actual companions \(b,a\) and fixed exact level \(t=a^3-b^3-y^3+x^3\ne0\). Put
\[
    h=y-x,\qquad H=a-b-h\ne0,\qquad \alpha=(a-b)/h .
\]
In the unit-multiplier exact B04 branch, the coefficient at the first nontrivial inverse power is a fixed scalar multiple of \(t/(\alpha-1)= t h/H\). This follows directly from \(t=3(\alpha-1)W^2\Delta+3A_1W\Delta^2+A_2\Delta^3\): as \(W\to\infty\), the coefficient of \(W^{-2}\) in the small branch \(\Delta\) is \(t/[3(\alpha-1)]\). Its inverse map reverses that sign. Divide by the common fixed \(t/3\) factor.

At a traversal edge from \(X\) to \(Y\), write \(\varepsilon=+1\) for the stored orientation and \(-1\) for its inverse. Let \(g=Y-X\) be the **traversal** physical gap, while \(H\) is always the **stored** signed ordinary defect. The signed Laurent coordinate is then \(g/H\); the true traversal companion gap is \(g+\varepsilon H\). In a bipartite native path, \(\varepsilon\) alternates. Assume on each actual edge
\[
       \gcd(|g|,|H|)\le n^\theta .
\]
Compute \(g,H\) in original physical coordinates (or divide out the same fixed affine slope in both). The Laurent ratio and its reduced denominator are scale-invariant. This condition is exactly the original \(\gcd(|h|,|a-b|)\le n^\theta\), inherited from the paired divisor cut on the two disjoint actual score chords of the same original atom when that cut is present. It must be verified on the input, not inferred from a generic cycle.

## Exact local bound

Fix distinct literal endpoints \(x,y\), parity for the traversal, and any prescribed rational sum \(C\). There are \(O(M^{o(1)} n^{2\theta})\) true two-edge paths \(x\to z\to y\) with
\[
    (z-x)/H_1+(y-z)/H_2=C .
\]
The true middle endpoint and both real companion records are counted. If \(C\) is attained its numerator and denominator have polynomial height since it is the sum of two genuine edge fractions; otherwise there is nothing to count.

First reduce each rational summand. Let \(\beta_i=|H_i|/\gcd(|g_i|,|H_i|)\) be its positive denominator. For every prime outside the support of the denominator \(B_C\) of \(C\), the two negative valuations must coincide if either exists: the smaller valuation cannot cancel by itself in a sum whose right side is integral at that prime. Thus the full exterior prime-power parts of \(\beta_1,\beta_2\) agree; write that common factor as \(D\). Their remaining components are \(B_C\)-smooth of polynomial height. Relative to a fixed nonzero polynomial-height integer \(B_C\), the number of such numbers at most \(M^{C_*}\) is subpower uniformly: for fixed \(s>0\), Rankin bounds it by
\[
 M^{C_*s}\prod_{p\mid B_C}(1-p^{-s})^{-1}=M^{C_*s+o(1)}.
\]
The little-o follows by placing the at most \(O(\log M/\log\log M)\) support primes at the smallest possible primes (even replacing them by distinct integers makes the logarithm of the product \(o(\log M)\)). Then take \(s\) arbitrarily small. The bounded gcd factors and signs leave at most \(n^{2\theta}M^{o(1)}\) possibilities for \(\lambda_i=H_i/D\).

With these two signed integers fixed, the exact relation is
\[
       C D=(z-x)/\lambda_1+(y-z)/\lambda_2 .
\]
If \(C=0\), this fixes \(z\) unless \(\lambda_1=\lambda_2\), in which case it would force \(x=y\). Once \(z\) is determined, both real companion scores are fixed nonzero and are divisor-sized binary completions.

If \(C\ne0\) and \(\lambda_1=\lambda_2\), \(D\), hence \(H_1\), is fixed. At fixed literal \(x,H_1,t\), the three remaining signed roots of the first edge have fixed ordinary and cube sums, so their exact binary-sum product is fixed and nonzero on an internally distinct positive edge. Thus they too are a divisor-size completion, and the second companion then is fixed at binary cost.

Finally, if \(C\ne0\) and \(\lambda_1\ne\lambda_2\), \(D\) is a fixed rational affine function of the moving root \(z\). The true companion gaps are now
\[
      g_1'=z-x+\varepsilon_1\lambda_1D,\qquad
      g_2'=y-z+\varepsilon_2\lambda_2D,\qquad
      \varepsilon_2=-\varepsilon_1 .
\]
At least one is nonconstant: both slopes zero would give
\[
 C=\varepsilon_1(\lambda_1/\lambda_2-1)
   =\varepsilon_2(\lambda_2/\lambda_1-1),
\]
forcing \(\lambda_1/\lambda_2+\lambda_2/\lambda_1=2\) and hence \(\lambda_1=\lambda_2\). The actual score of that nonconstant gap's companion chord is \(\pm P(z)+C_0\) for a known exact constant from the corresponding fixed endpoint and true \(t\), with \(P\) the given affine pure cube; passing to its positive pure-cube root coordinate preserves a nonconstant affine gap. Invoke [the genuine nonconstant affine-gap divisor lemma](support-shared-root-rational-gap-forecast.md#1-full-closure-of-one-exact-affine-forecast-and-a-rational-classification) at this actual root. Its two underlying cases are integer polynomial division (nonzero remainder pays the gap by divisors), or the divisible linear factor where the center satisfies a quadratic norm; the square degeneration forces a repeated/opposite physical root by Fermat. Thus \(z\) and the first forced chord have only divisor-many possible lifts. The other real binary score is then fixed, again with divisor-many completions. This finishes the uniform two-edge bound, with no exception \(C=-2\).

This gives a genuine short erasure on exact unit-branch obstructions. A cycle count obtained by exposing all but two consecutive edges still loses the factor of the number of possible endpoints, and in the known small-excess A05 degree range cannot be compared with the total cycle supply by itself. More edges must be erased jointly, or one must exclude a genuine rational potential on a dense native graph. Neither is assumed here.

# Live critical-square forecast for arbitrary factorized original positive weights

This is a weighted version of [the live Jacobian critical-square terminal](https://github.com/Su-long-ai/math/blob/504ba2f7f3f21bff972b6818a40cc6e8a74c06d5/notes/support-live-critical-square-fixed-original-forecasts.md), not a new spectral lower or a change in the [raw CRT mark ledger](https://github.com/Su-long-ai/math/blob/0c220861588f127365f056859446f616cffb24c8/notes/support-live-critical-square-original-book-ledger.md).

On one actual root-private synchronized complete book, take arbitrary possibly different nonnegative probability weights \(\mu_c,\mu_L,\mu_R\) on the true physical leaves (one center distribution, two outer distributions). Assume all their atoms have size \(\le K_*^{-1}\). All weights below are on actual leaves before phase or boundary projection. A pair of distinct outer leaves \(b=(s,u)\) has weight \(\omega_b=\mu_L(s)\mu_R(u)\); use \(\omega\) without renormalizing after any holes. Set \(c_b=\sum_{r\in\operatorname{Crit}(b)}\mu_c(r)\) for live critical centers in the original canonical roles. The following implication holds for any fixed \(0<\alpha<1/3\), at large \(K_*\):
\[
 \sum_b\omega_b c_b^2\ \ge\ K_*^{-\alpha}
 \quad\Longrightarrow\quad
 \mu_c\{\text{actual centers obeying one fixed forecast of the terminal}
          \}\ \gg\ \frac{K_*^{-2\alpha}}{(1+\log K_*)^2}.
\]
These fixed forecast polynomials are independent of the weight choices and attached primes. All multiplicities in the proof are on the old book, not freshly sampled auxiliary records.

## 1. Weighted geometric inverse

Removing \(O(1)\) critical derivative-root leaves costs \(O(K_*^{-1})\) in the normalized square. After the finite target chord role refinement retaining maximum center **mass** at each boundary, weighted Cauchy and \(c_b^2\le c_b\) give incidence mass \(\gg \eta=K_*^{-\alpha}\). Define \(d_r=\sum_{b:r\in\operatorname{Crit}(b)}\omega_b\). Discard \(d_r\le c\eta\) with a sufficiently small absolute \(c\), and choose one dyad by \(d_r\), of \(\mu_c\)-mass \(m\) and degrees \(\ge d\) with \(md\gg\eta/(1+\log K_*)\). Thus \(d\gg\eta/(1+\log K_*)\).

Begin in the full center space and repeat the original dimension drop, keeping a set of actual centers on one irreducible component. At a step, if the boundaries containing that component, generically live, have weight at least \(d/2\), stop. Otherwise after deleting those boundaries every center in the current set has \(\omega\)-degree at least \(d/2\). Since total boundary weight is at most one, a noncontaining boundary has at least \(d/2\) of the current center mass as real incidences. Its proper intersection has bounded component count, so retain a fixed fraction on one component. If there were three proper steps the resulting zero-dimensional set would carry \(\gg m d^3\) of the original center probability, but at most \(O_D(K_*^{-1})\) since all atoms have size \(\le K_*^{-1}\). This is impossible because \(m d^3\ge(md)^3\gg\eta^3/(1+\log K_*)^3\) and \(3\alpha<1\). Hence some \(X\) of dimension at least one has actual center mass \(\gg m d^2\gg \eta^2/(1+\log K_*)^2\) and generically live containing boundary weight \(\gg d\). The mass lower implies polynomially many center leaves, so the same intrinsic nonconstancy checks on \(X\) apply.

## 2. The geometric terminal counts weighted curves at the right scale

In the fixed forecasts proof, there are only two kinds of purely geometric payment:
- \(O_D(1)\) actual left heads per right target, or a fixed bounded list of exceptional right heads; their weighted cost is \(O_D(K_*^{-1})\).
- An incidence bound against a family of actual target curves with \(O_D(1)\) duplication, and distinct curve supports meeting in \(O_D(1)\) actual first targets. Its weighted cost is \(O_D(K_*^{-1/2})\), as follows.

Expose actual target chord roles, using at most four copies of the measure at each leaf, a fixed factor. If \(f(a)\) and \(g(b)\) are the exposed weights on first points and second curves, their total masses are \(O(1)\), maximum atoms \(O_D(K_*^{-1})\), and the two raw and gap-score dictionaries have bounded fiber. Cauchy gives
\[
 I^2=\left(\sum_a f(a)\sum_{b:a\in C_b}g(b)\right)^2
 \ll \sum_{b,b'}g(b)g(b')\sum_{a\in C_b\cap C_{b'}}f(a).
\]
If \(C_b,C_{b'}\) are not duplicates, the inner sum is \(O_D(K_*^{-1})\). The duplicate or self contribution is also \(O_D(K_*^{-1})\) since for each \(b\) there are at most \(O_D(1)\) duplicate occurrences and each \(g(b')\ll K_*^{-1}\). This proves the stated incidence bound, with no unweighted-to-weighted projection or mode selection. Such geometric payments cannot exhaust the \(\gg d\) containing weight. The terminal's finite fixed forecast alternative therefore holds on the very same \(X\) and center probability retained in §1.

For the actual original positive boundary word, each of the four raw vertex factors is \(N_{g(R)}^{-2}\) (\(r,r'\) each contributes a center factor and each outer leaf appears in both walks). Thus taking all three probabilities proportional to \(N_{g(R)}^{-2}\) on their declared static supports gives precisely this product-factorized normalization. An arbitrary additional pre-boundary pair mask is not a probability-vector factorization; for an upper it can be deleted, but a lower comparable to the full product scale still has to be independently verified. Likewise this local weighted statement concerns book-resolved squares; it gives no permission to merge different books before computing a square or to replace the raw full-exponent extraction by a different weighted one.

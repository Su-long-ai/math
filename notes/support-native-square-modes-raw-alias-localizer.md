# A legal primitive test can localize its lower to raw congruence aliases

On the very same old positive graph and normalizers as the [simultaneous native phase construction](support-native-rainbow-multiphase-lower-and-small-place-alias.md), there exists an admissible collection of true square-valued phases for which **all rectangles that avoid opposite-shore raw alias on enough prime product are negligible**. This strengthens the earlier existence of an isolated alias example: it identifies exactly what the extra primitive modes can project onto. It is a diagnostic for this particular new legal test, not an upper on the original unaugmented matrix and not a bound on the true count.

Let \(i,j,s,t\) denote two actual old rows and two actual target columns, not independent formal residues. Identify each vertex with its four ordered integer raw slots \(v_0,\dots,v_3\). Fix a constant \(K\) and \(L_c(v)=\sum_{d=0}^3v_dc^d\), \(c=0,\ldots,K-1\). Retain the actual old graph and its proper source/target weights. Use the extra square-valued edge functions
\[
 B_c(i,s)=(b+L_c(i)+L_c(s))^2
\]
with fixed integer \(b\) of polynomial height exceeding all the absolute linear sums, so the rational labels are everywhere genuinely nonzero. Use the same allowed original small-prime screening and CRT, \(r>K,\ r\) odd. These are new modes placed simultaneously **before** applying the primitive lower, not retrofitted to an already chosen signed vector. For fixed \(K\) its projection losses per prime are absorbed in the original \(n^{o(1)}\) where the original lemma permits this. The old source divisor marks can differ from the test primes.

For any actual rectangle its literal curl is
\[
 B_c(i,s)-B_c(i,t)-B_c(j,s)+B_c(j,t)
 =2(L_c(i)-L_c(j))(L_c(s)-L_c(t)).
\]
If neither ordered pair coincides slotwise mod \(r\), the two difference polynomials have degree at most three and are both nonzero; at most six of the distinct \(c\)'s give zero curl. If one of the pairs coincides, all curls vanish. In the full-denominator primitive sum the average of an extra mode at prime \(r\) equals \(1-1/r\) for zero curl and \(-1/r\) otherwise. Thus the absolute factor after averaging these \(K\) frequencies is at most \(r^{-(K-6)}\) in the former nonalias case and at most one in the raw alias case. With the conditioned-on-nonzero normalization simply replace \(1/r\) by \(1/(r-1)\) in the nonzero-curl bound. Arbitrary remaining genuine phases, including the old \(H,Q\), have modulus at most one and cannot invalidate the upper. Their values may depend on the same roots; only the freshly introduced frequencies are independent.

For squarefree \(R\), write \(R_{\mathrm{dis}}\) for the product of its primes where **both** shores are nonaliased. If \(g(v,w)=\gcd_d|v_d-w_d|\), taking gcd zero for identical tuples, exactly
\[
 R/R_{\mathrm{dis}}=\gcd(R,g(i,j)g(s,t)).
\]
In the weighted fourth-trace expansion the absolute contribution of rectangles restricted by \(R_{\mathrm{dis}}\ge R^\alpha\), after averaging the extra modes, is at most
\[
 (W_S W_T)^2 R^{-(K-6)\alpha}.
\]
This even bounds the sum of the absolute values of the averaged terms. It uses the full unrestricted four-vertex product as an upper; no deletion or dedication of the old edges/sources to new divisors occurs. In contrast the genuine simultaneous primitive fourth lower is at least
\[
 n^{-o(1)}(W_SW_T)^2 \rho^4 R^{-4},\qquad
 \rho=L_{\rm full}/(W_SW_T).
\]
Whenever \(R^{-(K-6)\alpha}=o(n^{-o(1)}\rho^4R^{-4})\), the restricted alias-rich part has the remaining real lower by subtraction (and at least that much unsigned weighted mass). For instance on subpower-density banks with \(R=n^{\theta+o(1)}\) for a fixed \(\theta>0\), take \(K>6+4/\alpha\). With nontrivial polynomial density loss the displayed comparison, not this simpler choice, is the test. The conclusion is at product scale: a single nonalias prime need not suffice. For an exact uniform average over *all* extra additive frequencies at just one \(r\), their product is exactly the indicator of a source-or-target raw alias when \(K>6\); the primitive lower itself is for the nonzero-mode average, not this projector.

**Interpretation.** Merely increasing the number of same-place physical phases can *remove*, rather than force, evidence for a surviving lower on nonaliased rectangles. Their signed contribution in the original, unaugmented \(H,Q\) test was not bounded by this argument. The finite-place alias mass, old source rank or an independent lower on genuinely distinguished sources remains unpaid.

[Regression](../experiments/check_support_raw_alias_projector.js): 442,368 exact curls on 36,864 prime rectangles, attainment of six simultaneously vanishing evaluations by nonalias data, and 40,991 squarefree alias-divisor identities. These are polynomial/CRT checks; they do not assert an extremal original source population.
# The large native-divisor forecast also controls individual physical endpoints and every partial score

This strengthens [the native adaptive second-block theorem](support-native-adaptive-row-forecast.md), on the same optimising input \(T\ge n^{5+\delta}\) with polynomial scale \(M\). The old largest-bin proof only mentioned a binary chord score. The new statement applies to each of the four genuine endpoints of the second native four-root block; it does not assume the prime is near \(n\), prime, or globally injective on the whole untrimmed set.

Write the equal actual native blocks as
\[
  t=\sum_{i=1}^4 \sigma_i P(x_i)=\sum_{i=1}^4\sigma_iP(y_i)\ne0,\qquad
  \sigma=(+,+,-,-)
\]
in any order. For every nonempty proper subset \(I\subset\{1,2,3,4\}\), set \(J_I(y)=\sum_{i\in I}\sigma_i P(y_i)\).
At some divisor \(m\mid |t|,\ m\ge n^\gamma\), suppose the first four actual roots \(x\) predict a subpower menu for \(J_I(y)\bmod m\). The menu may depend arbitrarily on \(x,m,t/m\) and the whole input, just not the unseen \(y\). **All such original eight-root records are paid.** In particular it is enough to predict a residue of one actual \(y_i\bmod m\), as that predicts \(P(y_i)\bmod m\). A supplied one-variable polynomial congruence in one actual second endpoint, even different for each complete first physical block, is paid whenever its effective modulus after coefficient specialization/division remains a fixed positive power (coarse root lifting to a divisor of \(t\) as in the previous note). This does not include an unrestricted graph linking two independent unknown endpoints of the second block.

### Mixed-gcd upgrade on true same-level blocks

Put \(W_m=\#\{(u,v)\in A^2: P(u)\ne P(v),\ m\mid P(u)-P(v)\}\). Separate into light \(W_m\le n^{1+\tau}\) and heavy, where \(0<\tau<\delta\); the heavy collection has ≤\(n^{1-\tau+o(1)}\) elements by the nonzero-score divisor sum. The original injective, one-sign depressed sector and established genuine-score cleanups may be used. A nonzero opposite signed pair has divisor-size multiplicity. A same-sign pair has the same bound on this sector: after integral depression the sum \(f(X)+f(Y)\) factors via \(X+Y\); at zero, the same-sign \(X,Y\) preclude \(X+Y=0\), and \(X^2-XY+Y^2+\kappa=0\) is a definite quadratic-norm level with divisor-size multiplicity. All parameters have polynomial height. Repeated or zero opposite chords cost \(n^{5+o(1)}\) before adding \(n^{o(1)}\) labels \(m\mid t\).

Count true eight-root records with \(m\mid t\) and \(m\mid J_I(x)-J_I(y)\) for some \(m\ge n^\gamma\). Complementing \(I\) changes the compared difference only by sign, so it suffices to treat \(k=|I|=1,2\).

* At an *exact* zero difference with \(k=1\), the equal \(P\)-values give one repeated endpoint on the injective source: total at most \(n\int |S|^6\le n^{5+o(1)}\), using the fourth moment and the sup norm. For \(k=2\), the two selected pairs have equal exact values and so do their complementary pairs. Away from repeated endpoints the two binary divisor bounds give total \(n^{4+o(1)}\). Any \(m\mid t\) on this subfamily is charged only divisor-many times.
* On the light collection and \(k=1\) fix the two distinguished actual endpoints (\(n^2\)) so their nonzero exact score difference attaches \(m\) divisor-many ways. Choose one more root in each block (\(n^2\) together) leaving an opposite-signed pair in each. Complete the first pair with its prescribed sum/difference residue from \(m\mid t\), at cost \(n+W_m\le 2n^{1+\tau}\): any pair-residue population, including same-sign sums, is bounded by the collision population at zero difference by Cauchy over the single-root residue counts. The other pair is now exact and divisor-thin. On the light collection and \(k=2\), first fix all four selected roots (\(n^4\)); their nonzero compared partial score attaches \(m\). Now the unexposed first pair has the same light-modulus bound, and the unexposed second pair has its exact two-slot bound. Thus \(n^{5+\tau+o(1)}\) in either case. This counts actual four-tuples, not unrestricted residue coordinates.
* For heavy \(m\), use orthogonality on the full integer equality and the two residues. With \(F(\alpha)=\sum_{z\in A}e(\alpha P(z))\), absolute values of the four shifted root phases have exponents \(k,4-k,k,4-k\), at coefficient directions \((1,1),(1,0),(0,1),(0,0)\), after reflecting the dummy characters if necessary. The four phases share the original integral in \(\alpha\) and two complete averages modulo m. Denote their magnitudes \(A,B,C,D\). For \(k=1\) use
\[
 A B^3 C D^3\ \le\ (A^2 B^2 D^4+B^4 C^2 D^2)/2;
\]
for \(k=2\) use
\[
 A^2B^2C^2D^2 \ \le\ (A^4B^2D^2+C^4B^2D^2)/2.
\]
Every term has three directions with unimodular difference matrix, and exponents \(4,2,2\) in some order. Translating \(\alpha\) and reparameterizing the two complete averages gives exactly
\[
        \int |F|^4 (\operatorname{Av}_m|F|^2)^2
        =\int |F|^4(n+U_m)^2 .
\]
Expanding the square may instead be upper-bounded by \(2n^2+2U_m^2\). Over the heavy collection, the first part costs \(n^{5-\tau+o(1)}\); the remaining part is paid by Cauchy and the genuine [common-modulus square function, (5)](extremal-affine-long-primitive-reduction.md). Orthogonality enlarges to all actual root tuples only when the original integer count is nonnegative; the ensuing absolute-value estimate works for every indicated sign pattern. This adapts the [native/recut heavy comparison](support-positive-recut-kummer.md) to arbitrary integral cubics and to either singleton and either two-slot direction, before any claim on row-conditioned phases.

### Return to the adaptive original row

Let \(B^I_{t,m}\) be the largest mass of second four-root blocks at the exact nonzero t in any one bin of \(J_I\bmod m\). Its squared maximum is ≤ the sum of all squared bin masses. That sum counts exactly the just-proved mixed-gcd sector after summing \(t,m\), including the explicitly paid exact coincidences. Moreover \(\sum_{t,m|t}V_t^2\le n^{o(1)}T\). Thus the original predicted mass is ≤ the menu size times \(\sum V_tB^I_{t,m}=O(T n^{-c})\) by Cauchy. This proof never equates a predicted scalar to an original raw root: prediction of a root residue implies prediction of its score, not conversely. The list may be chosen by any of the four real first roots, not just by \(t\) or a globally fixed formula. Reuse on true reclosed faces is as in [the three-prime path transfer](support-triangular-strip-and-physical-gap-primitivity.md).

An important boundary: \(J_{\{1,2,3,4\}}=t\) is *always* known, so the proper-subset assumption cannot be removed. In particular the exact integer t/m may enter a forecast, but it must actually predict some additional residue of a proper second-block subset. For a globally injective near-n prime some of these consequences have the elementary terminal-fibre proof; this argument is for the whole composite and noninjective range. No main-theorem closure is claimed.

[Exact signed integral and raw-row regression](../experiments/support_partial_native_rows.js).
# Five exposed physical roots can forecast a light modulus

This is a boundary strengthening of the four-root adaptive-menu square-function argument. It applies to a positive family of original eight-root equalities, a fixed opposite-sign true chord \(v=P(x)-P(y)\ne0\), and **five** of the six other actual slots. This note does not assert the analogous theorem for arbitrary heavy labels.

Let \(A\) have size \(n\), height \(M\le n^{O(1)}\); assume \(P\) is an injective integral cubic on the working source, with coefficients of polynomial height, and that the original eighth count is \(T\ge n^{5+\delta}\). Let \(F(\alpha)=\sum_{z\in A}e(\alpha P(z))\). Each five-root exposure is allowed to give an arbitrary list of at most \(D_0=n^{o(1)}\) integer moduli, before the two chord roots and the remaining spectator root are seen. After taking the union of those lists, retain those original counts with at least one listed \(m\mid v\) and
\[
 W_m=\#\{(z,z')\in A^2:P(z)-P(z')\ne0,\ m\mid P(z)-P(z')\}\le n^{1+\tau},
 \qquad 0\le\tau<\delta .
\]
The resulting original eight-root count is at most \(T n^{-(\delta-\tau)/2+o(1)}\), with no additional height-extremality hypothesis for this light sector. The menus may depend arbitrarily on all five exposed actual roots. Their chosen modulus can be composite or have arbitrary prime-power depth. Since it divides a true nonzero chord score, it is automatically polynomial-height; formal larger moduli can be ignored.

## Exact square tradeoff at five slots

For each light \(m\) let \(B_m(\alpha)\) sum the signed exact scalar phases of all exposed five-root tuples whose list contains \(m\). Preserve their original five signs. Let \(U_m(\alpha)\) be the real exponential sum of all original nonzero \(m\)-divisible signed binary chord scores, including the reverse ordered chord in the same bank. Put
\[
               H=\sum_m |B_m|^2,\qquad V=\sum_m U_m^2 .
\]
The potentially overlapping menu labels only enlarge the marked positive count. By orthogonality and two applications of Cauchy the enlarged count is at most
\[
        \int \sqrt{H V}\,|F|
           \le \left(\int H\right)^{1/2}
                \left(\int V|F|^2\right)^{1/2}.             \tag{1}
\]
This uses no coefficientwise comparison for a fractional exponent. The nonnegative Fourier coefficients of \(H\) are dominated by \(D_0 |F|^{10}\): a specified pair of five-tuples shares at most \(D_0\) eligible labels, regardless of the five signs. Hence
\[
                 \int H\le D_0\int |F|^{10}\le D_0 n^2 T.  \tag{2}
\]

For the second factor of (1) count the **actual** six-root equality after opening \(U_m^2\) and the remaining \(|F|^2\). If the sum of its two true nonzero \(m\)-divisible chord scores is nonzero, the remaining binary chord has that opposite nonzero score, so has only \(n^{o(1)}\) actual lifts: its true nonzero ordinary gap divides its score, and fixing the gap leaves a quadratic in one physical root. This costs at most \(n^{o(1)} W_m^2\) per \(m\). If the sum is zero, the second chord is divisor-thin after the first is known and the remaining diagonal has exactly \(n\) choices, for total at most \(n^{1+o(1)}W_m\) per \(m\). Every true nonzero chord attaches only divisor-many \(m\), so
\[
 \sum_m W_m\le n^{2+o(1)},\qquad
 \sum_{\rm light\ m}W_m^2\le n^{3+\tau+o(1)},\qquad
                         \int V|F|^2\le n^{3+\tau+o(1)}.
\]
Combining with (1)–(2) gives \(T^{1/2}n^{(5+\tau)/2+o(1)}\), as required. In particular the typical near-large prime banks with \(W_m\le n\) in the [actual two-axis links](support-anchored-private-theta.md#1-input-exact-link-and-a-safe-common-label-selection) are light for any fixed positive \(\tau\).

## Scope and the sixth exposed-root obstruction

With arbitrary heavy \(m\), the direct \(\sum W_m^2\) budget need not have the above size. Even the affine Eighth-norm estimate for \(\sum U_m^2\), paired with \(|F|^2\), merely gives a bound of order \(T^{1/2} n\) times its height saving, not automatically \(n^{3+\delta-o(1)}\) when \(\delta\) is small. Thus the cutoff does not remove the heavy sector for a general adaptive five-root menu.

If **all six** complementary actual roots are exposed, an arbitrary larger-than-constant forecast is not generally prunable even on a hypothetical power-excess source: their exact signed sum already determines the missing nonzero chord score \(v\). Choose the one-element list \(\{\,|\sum_{\mathrm{six}}\pm P(z)|\,\}\); then every true long-score equality is marked. A six-root theorem would need independent restrictions on the list, not just its length. This is a logical obstruction conditional on excess, not a claim to have constructed excessive cubic data.

[Finite integer regression](../experiments/support_light_five_slot_checks.py) checks the exact positive count in the two factors of (1), including the nonzero and zero six-root subtotals, on genuine pure-cube sources and two unrelated five-slot menu rules.

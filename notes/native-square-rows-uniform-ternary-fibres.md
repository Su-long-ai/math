# Uniform ternary score fibres in true native square rows

A genuine unit row of actual roots at the native critical scale has a
sharp weighted sixth moment with no short-span or density assumption.
The argument extends to common-derivative rows with a precise count of
their possible constant score labels. It does not control generic
different-derivative overlaps.

Let \(f(x)=x^3+kx\) be the integral depressed cubic in the actual
signed model, with polynomial-height \(k\). Let the actual roots be
positive, bounded by \(CM\), in literal rows \(b_i\bmod m\).
Use rows with \(f'(b_i)\equiv\delta\bmod m\), \(\gcd(\delta,m)=1\).
For a fixed target \(W\), three ordered role signs \(\epsilon_j\), and
a supplied list of allowed row triples, write \(\mathcal R(W)\) for
the number of row triples in that list compatible with
\(\sum_j\epsilon_j f(b_{i_j})\equiv W\pmod m\).
Then the ordered, noncancelling actual representations satisfy
\[
 \#\left\{(a_1,a_2,a_3):\ \sum_{j=1}^3\epsilon_j f(a_j)=W\right\}
                \ll_\eta M^\eta(1+M/m^2)\mathcal R(W).
\]
Noncancelling means no exact opposite-sign pair of the same actual
root. All-positive representations automatically qualify.

Fix one row triple, put \(a_j=b_{i_j}+mn_j\),
\(W_0=\sum_j\epsilon_j f(b_{i_j})\), \(S=\sum_j\epsilon_j a_j\).
Exact Taylor expansion gives
\[
                 (W-W_0)/m\equiv\delta\sum_j\epsilon_j n_j\pmod m .
\]
The derivative is a unit, so the **literal** \(S\) belongs to one
residue class modulo \(m^2\). Since \(|S|\ll M\), there are
\(O(1+M/m^2)\) possibilities. In particular the ordinary carry is
retained without assuming that the individual quadratic terms are small.
For each actual \(S\), put \(X_j=\epsilon_j a_j\). Oddness of \(f\) and
the ternary product identity give
\[
       3(X_1+X_2)(X_1+X_3)(X_2+X_3)=S^3-W+kS .
\]
All three factors are nonzero. Divisor enumeration on the exact
right side determines the three actual roots in \(O_\eta(M^\eta)\)
ways, since a specified ordered signed factor triple determines
them uniquely. In the excluded case \(X_i+X_j=0\), the last signed
root solves \(f(X_k)=W\) and in the other two roles a genuine root
repeats; the noncancelling fibre bound is not asserted there.

For weights \(c_a\) on a single such row, or on common-derivative rows
with all-positive compatible triple count \(\mathcal R(W)\le B_0\)
uniformly in \(W\), Cauchy--Schwarz on the exact triple-score fibres gives
\[
 \int_{\mathbb T}\left|\sum_a c_a e(\alpha f(a))\right|^6d\alpha
     \ll_\eta M^\eta(1+M/m^2) B_0
                             \left(\sum_a|c_a|^2\right)^3 .
\]
No coefficient signs are ignored: one expands by scalar score
and uses Cauchy at that exact score. Similarly an arbitrary fixed
shift between two actual three-role convolutions is bounded by the
geometric mean of their two squared coefficient sums by Cauchy
in the score. Mixed signed triples may be used when their role masks
exclude actual cancellation.

For one regular native square row \(m=r^2\), \(B_0=1\) and
\(M/m^2\ll1\) at the native critical or supercritical prime band.
The index span can be as large as \(M/r^2\), rather than below
\(\sqrt{M/r^2}\) as in the distinct
[short progression theorem](short-ap-sixth-and-adaptive-long-score-bands.md).
At odd native \(r>3\), in the unit-root sector each derivative fixes
at most two literal \(r^2\)-rows, because equality of derivatives
makes the two classes agree up to sign modulo \(r^2\).
This assertion is not made for rows with \(r\mid b_i\).
For genuinely distinct derivatives the first congruence fixes
a weighted ordinary combination, not \(S\), so a new ingredient
is needed to pay the general signed cross-book fourth.

[Exact Taylor and product regression](../experiments/native_square_row_ternary_checks.py).

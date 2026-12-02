# No bounded-degree curve catches two distinct nonlinear odd displacement moments

On the same true matching-quartet source as [the nonvertical (first, third) moment theorem](support-nonvertical-displacement-curve-fibres.md), put \(D_j=\sum_{i=1}^4d_i^j\) with four nonzero genuine signed slot increments \(d_i\). Fix **two distinct odd integers \(3\le k<l\)**. Then for EVERY fixed bounded-degree complex plane algebraic curve \(C\), with no vertical exception and no coefficient-height bound,
\[
 \#\{\text{actual scalar-eight collisions}: (D_k,D_l)\in C\}
                    \ll_{\epsilon,k,l,\deg C}M^\epsilon n^4.
\]
The proof is for arbitrary integral cubics admitting the polynomial-height scalar normalization and all fixed endpoint pairings. It counts integer comparisons, not a merely generic dimension. This result has no implication that the arbitrary counterexample image must lie on few such curves.

Split into irreducible components and interpolate a bounded-height integral equation \(H\) through the actual hits exactly as in the linked proof. Components with at most \((\deg C)^2\) distinct actual hits are already paid by the [odd single-moment bound](support-odd-displacement-moment-fibres.md). Define
\[
 B(x,y)=H(x^k+y^k,x^l+y^l).
\]
This is not identically zero; the two-power map has nonzero Jacobian \(kl\,x^{k-1}y^{k-1}(y^{l-k}-x^{l-k})\) generically.

### Complement has nonzero boundary

Omit two same-sign displacements \(r,t\), exposing four physical roots at the complementary pair \(x,y\); write \(c=x^k+y^k,e=x^l+y^l,\ s=r+t\ne0\). If \(H(c,e)\ne0\), then \(s\mid H(c,e)\) because \(s\) divides both odd pair sums. At each of the divisor-many \(s\), either
\[
  H(c+X^k+(s-X)^k,\ e+X^l+(s-X)^l)
\]
is nonzero as a polynomial in \(X\), in which case both missing shifts have boundedly many possibilities and the same-sign midpoint conic pays, or the ENTIRE translated \(s\)-curve lies on \(C\). We must price this second possibility rather than claiming every specialization is nonzero.

For \(s\ne0\) the polynomially parametrized curve
\[
  \Gamma_s=\{(X^k+(s-X)^k,\ X^l+(s-X)^l)\}
\]
denotes its algebraic closure; it is irreducible, nonlinear, with one place in its polynomial parameter lying above infinity. Nonlinearity follows from the strictly different degrees \(k-1,l-1>0\). If \(C=(c,e)+\Gamma_s\), the intrinsic limit of \(Y^{k-1}/X^{l-1}\) on its infinite branch is
\[
   \frac{l^{k-1}}{k^{l-1}}s^{k-l}.
\]
Indeed the leading coefficients of the two parameter polynomials are \(ks,ls\); adding finite constants changes neither. The limit is independent of the chosen parametrization: on its projective normalization there is only one place at infinity (the polynomial map from \(\mathbf P^1\) is surjective on the normalization, and only its parameter infinity can lie above an infinite place). Thus there are only \(O_{k,l}(1)\) possible nonzero \(s\) for the fixed component. For each such \(s\) at most one translation \((c,e)\) is possible: two translations would give a nonzero translational period of \(\Gamma_s\), which is impossible on a nonlinear irreducible plane curve in characteristic zero since the integer multiples of the period through any point are Zariski dense in a line.

We can now fix \((c,e)\) globally in this exceptional case. If \(c\ne0\), \(x+y\mid c\), and for fixed \(x+y\ne0\) the polynomial \(x^k+y^k=c\) has bounded degree and nonzero leading coefficient in \(x\). Hence both exposed displacements are fixed up to \(M^{o(1)}\); their actual pair of base roots costs \(n^2\). The remaining fixed scalar four-root block costs \(M^{o(1)}n^2\) (choose one actual chord and complete the other at its prescribed score; a nonzero physical shift with zero score is itself a definite norm). If \(c=0\), oddness implies \(x=-y\). The whole opposite-gap census costs \(M^{o(1)}n^4\), without using the curve: choose the other four true roots. When the prescribed score \(K\) of the opposite shifts is nonzero, \(4K=3h x(m_+-m_-)(m_++m_-)\) gives all their data by integer divisors. When \(K=0\), choose the other first real chord, finishing its partner by a prescribed score difference, at total cost \(M^{o(1)}n^2\). Choose either of the opposite-shift actual chords in \(n^2\) ways; its opposite then has known shift and midpoint equal up to sign. This covers zero-score nonzero-shift reflections as well.

### Every usable same-sign complement has zero boundary

Thus \(B(x,y)=0\) on the complement of every same-sign omitted pair. If an occurring actual displacement \(a\) has \(B(a,X)\equiv0\), then \(C\) is the translate of the irreducible monomial curve \((X^k,X^l)\) by \((a^k,a^l)\). This translation is unique by the same no-period argument (the monomial curve is nonlinear), so there is at most one such real \(a\). Since the whole \((D_k,D_l)\) is on that curve, for the three other actual shifts \(b_i\) there is a **real** \(w\) with \(\sum b_i^k=w^k\) and \(\sum b_i^l=w^l\). To see the real assertion even if \(k,l\) have a common divisor, let \(g=(k,l)\). The equation is \(Y^{k/g}=X^{l/g}\); all exponents are odd, so real signed roots are unique, including zero.

The four real numbers \(b_1,b_2,b_3,-w\) have zero signed power sums at \(k,l\). They consist of opposite pairs, ignoring zeros: put \(q=l/k>1\) and replace each magnitude by its \(k\)-th power. On each side of the sign partition we have the same sum and the same sum of \(q\)-th powers. One against two/three nonzero magnitudes contradicts strict convexity; two against two forces equality of the unordered pairs since \(t^q+(T-t)^q\) strictly increases with distance from \(T/2\) on \([0,T]\). Hence two of the three nonzero original shifts are opposite. This case is already paid by the preceding opposite-gap count.

If no occurring specialization is identically zero, the remaining case is exactly the combinatorial midpoint argument in §4 of the (first, third) theorem and uses no special formula for \(B\). Three of one sign and one of the other: expose the lone full chord; each remaining gap has boundedly many possibilities from \(B\), then choose a base and solve the definite conic. In the 2+2 and same-sign cases group into two like-sign pairs, both constrained by \(B\); choose a full actual chord from each group. All four increments are pinned up to bounded multiplicity. For any cross-group missing pair with nonzero midpoint-square subtotal, uniform quadratic norms finish. If all such subtotals vanish at once, the two within-group midpoint-square contributions agree, fixing each missing midpoint up to sign even in the zero case. The total is \(M^{o(1)}n^4\).

Thus in contrast to \((D_1,D_3)\), even a vertical line in \((D_3,D_5)\) is paid, as are all tilted nonlinear curves. For instance, for \((k,l)=(3,5)\), writing \(X=r^3+t^3,\ Y=r^5+t^5\) and \(r+t=s\), the entire exceptional curve is the nondegenerate parabola \(9sY=5X^2+5s^3X-s^6\). The intrinsic coefficient \(5/(9s)\) recovers \(s\), preventing a family of moving parabolas from masquerading as the same fixed curve. [Regression](../experiments/check_support_nonlinear_odd_moment_pairs.js) verifies this parabola, the relevant real sign pairing on finite integers, and both kinds of genuine zero-norm endpoints omitted by the naive conic proof.

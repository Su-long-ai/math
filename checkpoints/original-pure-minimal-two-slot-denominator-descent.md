# Minimal-height two-slot descent and the first single-recut double-boundary receiver (pure cube)

**Unrestricted scalar theorem still OPEN, including for pure cubes.** This is an inverse reduction for an arbitrary *least-height counterexample*, and a positive absolute bound on its clean rows, not an assertion that all lower heights have already been proved. On this stock a hypothetical excess cannot be explained even by one completely source-adaptive rational graph
\[
             K_C(s,q)=R_E(G),\quad
 K_C=3q^2+s^4-4Cs,\quad G=a^3-c^3,\quad C=a^3+b^3-c^3-d^3 .
\]
Degrees are fixed. A different rule may be selected by each entire true opposite quartet; only **one** true target pairing must hit it. No second negative-slot recut needs to predict the same value. The new case is a polynomial \(R(G)\) divisible by \(G(G-C)\), invisible at both cancellation boundaries. More strongly, in that case an early short menu of *denominators*, not an early menu of actual numerator values, suffices.

## A genuine scale induction, only used contrapositively

Fix \(\eta>0\). Suppose a pure-cube estimate \(T(A)\le K M^\eta n^5\), \(n=|A|\), \(M=\max(1,\max_{x\in A}|x|)\), fails; consider a counterexample of smallest integer \(M\) for that \(K\ge1\). If the desired inequality fails for every \(K\), such examples have arbitrarily large \(n\) and \(M\); \(n\le 2M+1\) and \(T\le n^7\) give \(M\le n^{2/\eta}\) there. Thus \(L=M^{o(1)}=n^{o_\eta(1)}\) covers divisor, dyadic and fixed-degree costs. If nonnegative original weights are subsequently selected, we use that they are at most the full unweighted counts; we never assume an arbitrary graph restriction is itself a counterexample.

A zero root in a given slot costs at most \(T^{7/8}\) by Hölder on \(F(\theta)=\sum_{x\in A}e(\theta x^3)\). Exclude it when counting divisors. Fix \(u>0\), and let \(m_g=\#\{x\in A\setminus\{0\}:g\mid x\}\). For *any two specified physical slots*, of either sign, the mass where both roots are divisible by an integer \(g\ge n^u\) has upper
\[
 \begin{split}
 \sum_{g\ge n^u}\|F_g\|_8^2\,\|F\|_8^6
 &\le K^{1/4} M^{\eta/4} n^{-u\eta/4} T^{3/4}
       \sum_g m_g^{5/4}\\
 &\le L K^{1/4} M^{\eta/4} n^{5/4-u\eta/4} T^{3/4}
 \ \le\ L n^{-u\eta/4} T .
 \end{split}
\]
Indeed \(F_g\) uses just these actual multiples and \(\|F_g\|_8^8\) is exactly the pure-cube moment on their scaled-down integer set of height at most \(M/g<M\); integer dilation of the integration variable does not change normalized Haar measure. The minimality above is precisely what bounds this smaller moment. Also \(\sum_{g\le M}m_g\le Ln\) by the divisor bound on each true nonzero root. The other six slots were **not** divided by \(g\). A union over the 28 pairs is harmless. Thus a least counterexample has almost all its positive excess on pairwise small-gcd roots (at most \(n^u\) for every distinct slot pair). This does not claim such an estimate uniformly for an arbitrary marked graph, or that general \(x^3+\kappa x\) is closed under the same dilation. The clean row count below is unconditional given those gcd cuts.

## The denominator itself forces a whole adaptive restriction

Work on the private one-sign chart with nonzero actual differences, zero/repeated exceptions in the original ledger. Put
\[
 Q_1=a^2+ac+c^2,\quad Q_2=b^2+bd+d^2,\quad
 \mu={(a-d)(b-c)\over Q_1Q_2}.
\]
Then \(K_C/[G(G-C)]=-12\mu\). Suppose each true opposite quartet may name up to \(J\) positive integers \(D\le M^{O(1)}\). Count rows with \(\operatorname{den}(\mu)\mid D\) for a named \(D\), **with no constraint on the numerator**. The exact level \(C\ne0\) and the named \(D\) are now known. Divide the four target roots by their actual common content \(h\); there are just \(L\) possible \(h\)'s since \(h^3\mid C\). The new reduced denominator \(v=\operatorname{den}(h^2\mu)\) still divides \(D\), so we can name \(v\) in \(L\) ways. All positive roots in either original chord have gcd at most \(n^u\) on the clean stock, hence so do the scaled chords.

Apply the [whole reduced denominator / four-anchor CRT receiver, section 2](https://github.com/Su-long-ai/math/blob/ff3cae243728e740eaf1a1636f6143c9f6f29d81/notes/support-single-recut-whole-reduced-denominator.md) to that **same** \(C/h^3\) and \(v\). Its enumeration after fixing \(v\) never asks for the numerator of \(h^2\mu\). Specifically in dyadic ranges let \(X\) denote the smaller of the two chord maximum root heights. The actual cross numerator is bounded by a constant times the square of the larger height, so \(v\gg X^2\). Allocate \(v=v_1v_2\), \(v_i\mid Q_i\), in \(L\) ways. Each chosen root constrains its real mate both by its own quadratic norm and by the complementary cubic score congruence modulo the other factor. At split primes where both cofactors vanish, primitivity and the genuine valuations give total CRT step at a *single* winning orientation at least \(\gg\sqrt{v/H_*}\), where \(H_*\mid\gcd(a,c)\gcd(b,d)\) on the scaled row. The bounded ramified loss at 3 and the inert-prime treatment are in that proof. All valuation/orientation tags together cost \(L\). Whichever of the four heads wins, its mate is in an interval of length \(O(X)\): for a large chord use the score of the entire small chord, confined to an interval of length \(O(X^3)\), before taking the real cube root. Each of the \(n\) heads then has at most
\[
                   L(1+X\sqrt{H_*/v})\le L(1+n^u)
\]
candidate integer mates; the other nonzero binary score costs just \(L\). Therefore the original clean hit total costs
\[
                       W_{\rm den,clean}\ll LJn^{5+u}.            \tag{1}
\]
Only two **target** chord gcds are used in this receiver; the all-pair descent was a convenient way to obtain them on an unchanged near-full population. Choose \(u<\eta/3\) and \(J\le n^{\eta/3}\), for example. Then (1) and the exceptional gcd/zero-root ledgers together are \(o(T)\) for the hypothetical least example. This is not an unconditional \(Ln^5\) bound per arbitrary nongeneric individual layer.

### Every bounded-degree rational graph of K against one real score

For a non-polynomial \(R=P/Q\in\mathbb Q(G)\), with coprime integer numerator/denominator, integrality of the actual \(K_C\) implies \(Q(G)\mid\operatorname{Res}(P,Q)\) up to the chosen primitive integer normalization. Only \(L\) possible \(G\)'s result when \(\deg Q>0\); every nonzero exact first and complementary binary score has \(L\) physical lifts. See [the exact integral rational terminal](https://github.com/Su-long-ai/math/blob/f58f144a0a52ed4f21376816928705c6f1cfab4a/notes/support-critical-double-recut-rational-terminal.md). For a polynomial \(R\) with \(R(0)\ne0\) or \(R(C)\ne0\), the [two-boundary resultant theorem](original-native-two-boundary-moment-surfaces.md) already gives \(Ln\) per layer. For the remaining \(R(G)=G(G-C) B(G)\), any common denominator of the coefficients of \(B/12\) is a valid \(D\) above. This is the new positive elimination even when the polynomial numerator \(B(G)\) takes many different values. In fact the denominator theorem also rules out a polynomial forecast of \(\mu\) in any fixed list of polynomial-height integral features (for example \(G,s,q\) together), once a common coefficient denominator of polynomial height is named. For a bounded-degree real polynomial fit one obtains such a denominator using linear equations with the observed rational \(\mu\) values on the right-hand side and integer feature evaluations. This does not require a numerator-menu bound. Constant zero fits have no private points. If a real rational rule of bounded degree is selected on actual rows, rationalize \(P(G)-K_C Q(G)=0\) by its integer evaluation kernel. Ensure nonvanishing denominator at every asserted regular hit: the real witness shows each excluded denominator-hyperplane is proper in the kernel, and a polynomial-sized integer grid avoids the at most \(O(n^4)\) hyperplanes. Bounded-size minors and this grid give polynomial height, before cancellation of common factors. A short list of actual rational poles carries only boundedly many \(G\)'s if the modular polynomial rather than the graph is being counted.

### Genuinely late native application

On the old singly assigned bank, first discard the large-gcd/zero roots using the full positive estimate above. Choose the old \(Q\)-exponent sufficiently small relative to \(u\eta\), and suppose the original branch has the established \(W\gg T/(LQ)\); the deleted absolute mass is then \(o(W/(LQ))\). Use the surviving rows as a subroster of their old boxes, without changing the assignments or the old signed winner. For every nonzero rational test \(\sum_{i=0}^d G^i(\alpha_i+\beta_iK_C)=0\), including its vertical common factors, its exact true hits in any such target shore of a box are at most \(L n^{1+u}\) by the conclusions above, uniformly in the fitted coefficients. In the \(m=2(d+1)\) integer monomial embedding the divided-determinant argument therefore gives, for \(J\) independent rules fitted **after** \(B,p\) are known, the physical hit fraction
\[
                \ll LJ\{\, n^{1+u}/U+P^{-1/m}\,\}.              \tag{2}
\]
Here \(P\) is the original superlinear prime scale, not a polynomial; \(U\gg n^{1+\delta/2-o(1)}\) on a fixed-power excess \(T\ge n^{5+\delta}\). Choose \(u\ll\min(\eta,\delta)\) and the menu below both savings. Thus even the previously double-critical rational graph in the **same** native score may be selected late at each old box and prime, though not independently in every microcell or simultaneously per whole opposite row. The marked prime is real; no divisibility by that prime is inferred from an unrelated chart.

[Integer regression](../experiments/check_pure_minimal_two_slot_descent.js): exact eight-moment dilation on ten nonempty integer subpalettes and twenty two-slot Hölder checks (opposite and equal signs). At \(C=597\) the very same denominator 3193 supports two different reduced numerators in genuinely private positive quartets; regarding one denominator as a single ratio would be wrong. The [separate local regression](https://github.com/Su-long-ai/math/blob/c47fce7a37a4e64493aa4554619f04bb1f085848/experiments/check_single_recut_whole_reduced_denominator.js) checks the split valuation deficit in both orientations on actual integers. **Still missing:** no proof that the unrestricted positive excess supplies such a denominator menu or rational graph; a generic high-degree two-variable relation and the actual above-self signed lower both remain open.

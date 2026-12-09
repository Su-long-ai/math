# Four genuine matched output pairs on powerful, and then arbitrary, common moduli

**Unrestricted scalar eighth still OPEN.** This prices real eight-root integer records, without small-prime character averaging or guessing a lag. Let \(A\subset[-M,M]\), \(n=|A|\), \(G=\max(1,M/n)\), \(L=M^{o(1)}\), and \(f(X)=aX^3+bX^2+cX+e\in\mathbb Z[X]\) be fixed. Put \(\mu=2\) if \(\Lambda=b^2-3ac\ne0\), and \(\mu=3\) otherwise. Retain \(\sum_{i=1}^4 f(x_i)=\sum_{i=5}^8 f(x_i)\) if the eight slots can be split into four disjoint pairs such that **within each pair the two real scores agree modulo one common \(d\)**. Both the matching and \(d\) may be picked after seeing the entire octet. No limit on the four actual colors, their mutual separations, any primitive moduli of individual roots, or heights of their quotient steps is imposed. Four opposite-sign color pairs give no supplemental modular relation among the colors in the original equation. It is precisely this case that was left out by the previous [nonbalanced four-color Young bound](support-actual-three-moving-root-clusters-and-independently-moving-four-ports.md).

1. If one such \(d\ge Y\ge1\) is **powerful** (every prime divisor occurs at least squared), the original unit-weight count is
\[
                 \ll L n^4\big(n+M Y^{-1/\mu}\big).                    \tag{1}
\]
In particular *every* such freely moving powerful modulus \(d\ge G^\mu\) costs \(Ln^5\). Nonsquare mixtures of exponents, e.g. \(2^3 3^2\), qualify. No number of individually forecast divisor names is part of the bound.
2. With **arbitrary** modulus \(d\ge G^\mu n^\beta\), \(0\le\beta\le\tfrac12\), the unconditional price of these real records is
\[
                        \ll_\beta L\, n^{5+(1-2\beta)/(2\mu+1)}.       \tag{2}
\]
In particular \(d\ge \sqrt n\,(M/n)^\mu\) suffices at the fifth power (with \(G\) understood in the dense constant-ratio regime). At \(M\asymp n^2\) the all-modulus fifth-power thresholds are \(n^{5/2}\) for nonpure and \(n^{7/2}\) for pure; for powerful moduli alone they are \(n^2,n^3\). At the smaller baseline \(d\ge G^\mu\), arbitrary moduli cost at most \(Ln^{5+1/5}\), respectively \(Ln^{5+1/7}\); this is **not** a fifth-power result in the mixed-factor transition. Every original nonnegative weight bounded by one is admissible.

The input raw-gap operator (3) of the [tilted ledger](original-tilted-chord-layers-and-late-native-graphs.md) already prices two raw chords with a large common raw divisor. It does not silently identify outputs coalescing on different inverse sheets. [Exact physical fixtures](https://github.com/Su-long-ai/math/blob/941833b0fcc8dad7dbb8a87c5ddab3a78ef7b52f/experiments/check_native_four_balanced_pairs_powerful_moduli.js) include five actual octets for \(f=x^3-3x\) with four distinct, genuinely matched colors; in every fixture **none of its four displayed raw pairs** agrees modulo the supplied \(d\). Four of the five moduli are powerful but not squares. The same test checks 35,476 congruence representatives and 12,942 real residue/type cells, including pure and nonmonic cubics.

## Root-dependent local spacing, then an endpoint summation without assuming independent colors

Use the sparse cubic moment \(L H m^4\) for any \(m\) true roots on a progression of \(O(H)\) positions, \(H\ge1\), with the uniform induced coefficients justified in [the peer-checked primitive-span proof](../checkpoints/original-fresh-prime-progression-test-on-true-octets.md). Remove repeated physical scores, any fixed exceptional roots satisfying \(f'(x)=0\), and pairs whose signed binary score is exceptional for that pair of signs. All these cost \(Ln^5\) by the ordinary nonzero binary divisor estimate: after pinning an exceptional binary score its two real roots have \(O_f(n)\) choices, and the other six satisfy a fixed six-sum relation costing \(Ln^4\); to see the latter, fix four roots, use the last binary divisor estimate away from its exceptional score, and on that exceptional level three of the four fixed roots determine the fourth up to degree three. Pinning one fixed raw root leaves seven slots, bounded by fixing five and treating the last binary level the same way. For arbitrary sign pairs and arbitrary cubic the one possibly exceptional sum is understood after the fixed affine depression; score equality between slots of the same sign is also \(Ln^5\) as in the preceding three-color note. There are a bounded number of roles/exceptional values. In particular each surviving endpoint has a companion with **unequal actual score**, and any witnessing \(d\) divides its nonzero pair difference, so \(d\le M^{O_f(1)}\). Each matched pair's *signed contribution to the scalar equation* has only \(L\) real representations when it is used later in (2); this is a different assertion from its two scores' agreement modulo \(d\).

Fix a large integer \(C_0>2\), chosen at the end depending only on the permitted arbitrarily small height loss. At an actual \(x\) and \(d\), allocate each entire \(p^\nu\Vert d\) with \(\nu\le C_0 v_p(f'(x))\) to \(B=B_d(x)\); all other full prime powers form \(u=d/B\), so \((B,u)=1\). For this very endpoint \(B\mid f'(x)^{C_0}\); hence there are only \(L\) possible \(B\)'s when the endpoint is fixed. At fixed \(d\) also only \(L\) possible \(B\)'s occur. For fixed \(d,B,r\), the real roots with \(B_d(x)=B,\ f(x)\equiv r\bmod d\) occupy at most \(L\) raw progressions of lengths
\[
          L\big(1+M/(B^{1/\mu}u)\big)=L H_{d,B}.                     \tag{3}
\]
Here and below every use of \(L\) may be made within any prescribed final \(M^\epsilon\) by choosing \(C_0\) and the divisor losses appropriately.

To check (3), on \(p^\nu\Vert B\) use the cubic-root ball \(p^{\lceil(\nu-v_p(a))/3\rceil}\) if \(\mu=3\), or the two-root ball \(p^{\lceil \nu/2-v_p(\Lambda)/4\rceil}\) if \(\mu=2\), taking exponent at least zero. There are at most three such classes at each \(p\), as proved by [the translated discriminant calculation](support-actual-three-moving-root-clusters-and-independently-moving-four-ports.md#explicit-moduli-with-a-stronger-spacing-for-nonpure-cubics). The product spacing is \(\gg_f B^{1/\mu}\). On \(p^\nu\Vert u\) one has \(\nu>C_0v_p(f'(x))\ge2v_p(f'(x))\). For the integral polynomial \(f-r\), strict Hensel lifting provides a genuine \(p\)-adic root \(\alpha\) with \(v_p(x-\alpha)\ge \nu-v_p(f'(x))\). The same statement for any integer representative of \(r\) works, including an exact integral root. There are at most three centers and all underlying classes can uniformly use modulus \(p^{\lceil\nu(1-1/C_0)\rceil}\). Their product spacing is at least \(u^{1-1/C_0}\); since \(u\) is polynomial height, the remaining factor \(u^{1/C_0}\) costs arbitrarily little. CRT and \(3^{\omega(d)}\le L\) complete (3). Minkowski and Cauchy's inequality over pieces prove the local eighth moment \(L H_{d,B} m_{d,r,B}^4\), where \(m_{d,r,B}\) is the true cell population. Overlapping classes can be broken into disjoint true pieces.

For every \(d\) discard colors with no unequal-score partner and let \(S_{d,B}=\sum_r m_{d,r,B}\) on these active colors. For proof of the upper it suffices that a root has *some* other score of that color in the full \(A\), not in its own derivative type. In particular, for all moduli together,
\[
                   \sum_d\sum_B S_{d,B}\ll L n^2.                    \tag{4}
\]
Give each counted \(x,d\) any true unequal-score partner \(y\); \(d\mid f(x)-f(y)\ne0\), and there are at most \(L\) such divisors per ordered pair. No independent extrapolation from two roots to eight is allowed.

Expand the true positive witness count separately for each \(d\), the eight endpoint types \(B_i\), and the four pair colors \(r_j\). Apply eight-factor Hölder to the actual integer exponential sums (regardless of the original slot signs), using (3). The two \(\sqrt m\) factors of each pair have the **same true color** and may have different types. Summing that flavor over colors by Cauchy costs \((S_{d,B_i}S_{d,B_j})^{1/2}\), not a count of color names. Define \(q_{d,B}=H_{d,B}^{1/8}S_{d,B}^{1/2}\). The total over this matched family is at most
\[
       L\sum_{d\ {\rm powerful},\ d\ge Y}\Big(\sum_{B\mid d}q_{d,B}\Big)^8
       \ \le\ L\sum_{d,B} H_{d,B} S_{d,B}^4.                         \tag{5}
\]
The second inequality costs \(\tau(d)^7\le L\) by convexity, harmless since the divisors are of actual polynomial-height differences. This handles all eight different, adaptively occurring endpoint types without identifying their derivatives.

In (5) bound \(S^4\le n^3S\). The \(1\) term of \(H\) is paid by (4). For the remaining term fix one true \(x\), enumerate \(B\mid f'(x)^{C_0}\), and enlarge the possible complementary \(u\)'s. A **unitary divisor** of a powerful integer is powerful: every prime power was allocated intact. Any powerful number is \(j^2k^3\) with \(k\) squarefree (write each odd exponent as \(2a+3\)). Thus there are \(O(\sqrt X)\) up to \(X\), by summing \(\sqrt X k^{-3/2}\); dyadic summation yields
\[
         \sum_{u\ {\rm powerful},\,u\ge Z}1/u\ll\min(1,Z^{-1/2}).
\]
Include \(u=1\) when allowed. Consequently for each \(B\),
\[
 B^{-1/\mu}\sum_{u\ {\rm powerful},\,u\ge Y/B}1/u
              \ll Y^{-1/\mu},
\]
since \(1/2\ge1/\mu\); separate \(B\le Y\) and \(B>Y\). This gives \(L M Y^{-1/\mu}\) per root, and \(L n^4 M Y^{-1/\mu}\) after the remaining factors. The \(1\) term gives \(Ln^5\), proving (1). The same proof admits any previously fixed family stable under taking unitary divisors for which the stated harmonic tail is \(O(L Z^{-1/\mu})\); it does not admit the whole set of integers on that basis.

## Crossing the threshold for arbitrary moduli

For arbitrary \(d\), let \(P\) be the product of its \(p^\nu\Vert d\) with \(\nu\ge2\), and \(R\) the product of its exponent-one powers, \(d=PR\). A color modulo \(d\) lies in \(L\) raw progressions of step \(\gg_f P^{1/\mu}R\): use the generic root balls on \(P\), and all at most three roots modulo each \(p\mid R\). If every nonconstant coefficient vanishes modulo one such \(p\), drop it from \(R\); the product of these finitely many fixed primes costs only a constant. Thus every active color has local eighth moment \(L H m_r^4\) if \(1+M/(P^{1/\mu}R)\ll H\). Let \(V_d\) denote the number of ordered distinct-score pairs in a common color, so \(\sum_d V_d\le L n^2\). For each such \(d\), the matched eight-root count is at most
\[
                        L\min(V_d^3,Hn^4).                             \tag{6}
\]
For the first, three ordered physical pairs determine the required signed binary score of the fourth; its nonexceptional divisor bound applies. For the second, at fixed \(d\) sum the opposite (or arbitrary-sign) eighth norm factors of each pair by Cauchy across its shared color; four factors of \(n\) result. Therefore over any band with a uniform \(H\),
\[
                 \sum_d L\min(V_d^3,Hn^4)
                    \ \ll\ L n^{14/3} H^{2/3},                        \tag{7}
\]
using \(\min(z^3,K)\le z K^{2/3}\). This is an original counter of genuine partner coincidences, not a density hypothesis.

If \(P\ge G^\mu\), all congruences already hold modulo that one powerful divisor and (1) pays this entire set of octets once. Otherwise dyadically split \(P/G^\mu\asymp x\le1\), with only \(L\) choices. On this band the original matching has a powerful witness \(P\gg xG^\mu\); by (1) its count is \(\ll Ln^5 x^{-1/\mu}\) (allow \(P=1\)). Also \(d\ge G^\mu n^\beta\) forces
\[
                 H\ll_f 1+n^{1-\beta}x^{1-1/\mu}.
\]
Use (7) as an independent upper; either the \(1\) term gives \(Ln^{14/3}\), or the upper is \(Ln^{16/3-2\beta/3}x^{2(\mu-1)/(3\mu)}\). Take the lesser and split at \(x=n^{-\mu(1-2\beta)/(2\mu+1)}\). The two exponents agree there, yielding (2). In the endpoint \(\beta=1/2\) the same direct bound applies even when the formal split is \(x=1\). No choice of an early \(P\) per modulus or bound on the number of actual colors is needed.

**Frontier.** This result is a price on actual reciprocal divisibility of four pairs; neither a common native divisor of their total signed lag nor a nonprincipal sign on that lag implies that the four individual differences share such a divisor. General four matched colors with moderate unrestricted modulus, and the unrestricted scalar count without any such matching, remain open.
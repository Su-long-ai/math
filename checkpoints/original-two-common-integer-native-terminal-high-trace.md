# No seeded Mellin policy is needed for the pooled high trace: the original common integer works

**Main eighth moment OPEN.** Keep the actual old and new bank of the [two-port physical theorem](./original-two-port-pooled-seeded-native-moment.md). Discard the auxiliary Vandermonde policy entirely: on every edge with assigned native \(p\mid t\), use precisely \(e_p(AH')\chi_{p,b}(I)\), where \(A,b\) are just the **same two ordinary integers** at every prime, and \(\chi_{p,b}(g_p)=e(b/(p-1))\) for a fixed generator. No auxiliary target words, recut sources, higher digits, additional field, or prime-dependent pseudorandom index. For every fixed \(k\ge2\), on the very same superlinear bank scale \(R=n^e,\ P=U/R\) with \(R^2\le U\),
\[
 {\bf E}_{A,b}\sum_{\text{old boxes }B}{\rm tr}(K_BK_B^*)^k \ \le\ L_k N U^{k+1}.
\]
Here entries are normalized by \(w_0^2\). The fourth trace of the earlier [uncorrelated-color upper](./original-pooled-native-fourth-trace-and-high-walks.md) held even with arbitrary fixed tame/background factors. The gain here is at all orders **for the actual canonical Mellin character**, whose dependence across \(p-1\) is kept exactly.

### Freeze the prime tuple before walking

Fix an ordered collision pattern on the \(2k\) directed steps, with \(c\) distinct actual prime names. First take exact periodic Haar in the two common indices. The additive mean kills every singleton prime, since its numerical \(h=H'\bmod p\ne0\); hence \(c\le k\). It forces one specified signed \(h\)-sum at each prime by CRT. For **fixed** pairwise different names \(p_1,\ldots,p_c\), write \(m_i=p_i-1\), and \(z_i\in\mathbb Z/m_i\) for the signed sum of the discrete logarithms of \(I\) along its edges. The common tame test is zero unless
\[
             \sum_i z_i/m_i=0 \quad\text{in }\mathbb Q/\mathbb Z.
\]
The number of admissible *vectors*, not just coordinates, is exactly \(\prod_i m_i/{\rm lcm}(m_1,\ldots,m_c)\), since the image is cyclic of order the lcm. Equivalently this is \(\prod_{i=2}^c\gcd({\rm lcm}(m_1,\ldots,m_{i-1}),m_i)\). The kernel need not be bounded for fixed prime names; an \(L\)-sized fibre assertion here would be false.

For any one admissible vector and fixed prime tuple, choose the starting physical vertex in \(O(U)\) ways. Every step except the last occurrence of its color has next-vertex cost at most \(LR\), by its prime's actual incident \(G\bmod p\) roster. At a last occurrence, earlier edges of the same color plus \(z_i\) specify the multiplicative value \(I\) and the additive value \(H'\) at that step, also when the direction in the walk is reversed. The [180-target/90-source genuine two-port receiver](./original-literal-mixed-uniform-two-way-fibres.md) bounds the next physical vertex by an absolute constant in either direction. The final edge closes to a known vertex; overcounting it by that constant is harmless. This gives \(L_k U R^{2k-c}\) possibilities. Unlike the independent-index argument, the first occurrence is *not* charged \(U\) here: we have fixed the tuple **up front** and pay its full coupled menu below.

Given earlier \(m_i\), put \(D={\rm lcm}(m_1,\ldots,m_{i-1})\le(2P)^k\). Uniformly in them,
\[
 \sum_{P\le q\le 2P\ {\rm prime}}\gcd(D,q-1)
 \le \sum_{\substack{d\mid D\\d\le2P}}\varphi(d)(2P/d+1)
 \ll P\tau(D)\le L_kP .
\]
No equidistribution of shifted primes is used. Sum the last prime first, then backwards. Including the first prime this bounds the sum of the full kernel sizes over all possible prime tuples by \(L_kP^c\). Total per pattern and box is thus \(L_k U R^{2k-c}P^c=L_k U^{c+1}R^{2k-2c}\le L_k U^{k+1}\). This is an actual global price for the *phase-constrained closed walks*, not for the underlying positive scalar octets.

### Actual high-order and numerical-nonzero modes

One may first drop whole primes whose local \(b\)-character has order \(\le p^{1-\epsilon}\). The indicator of good order on each local exponent group has Fourier algebra norm \(L\), by the finite subgroup/Möbius decomposition. Expand **after fixing** the tuple: for each vector of Fourier shifts, the tame condition is a translated kernel with exactly the same cardinality. Sum the absolute shift weights (product \(L_k\)). This justifies the same trace bound *after* this correlated \(b\)-dependent deletion; pretending the local conditional tame laws are independent does not.

The ordinary shared integer intervals for \(A\) and \(b\) can both have length \(\lceil(2P+2)^{4k+8}(2U+1)^{2k+4}n^{12}\rceil\). For any monomial the joint masks/characters at the involved primes have periods at most \((2P)^{2k}\) in each index. The total variation errors are negligible after summing \(O(U^{2k})\) walks per box. Holding any fixed edge background (in particular an old winning phase) and all physical weights is allowed. Hölder gives separated upper \(L_kW/U^{1/2-1/(2k)}\) outside an arbitrarily small subpower exceptional fraction by Markov. To require a nonprincipal additive character at *every retained prime*, additionally drop whole primes \(p\mid A\): expected lost **positive** weight is \(\ll W/P\), and this bounds the change in every separated sum, uniformly over its final unary gauges. Do not repeat the singleton orthogonality argument *after conditioning* on \(A\bmod p\ne0\); use this restoration bound instead. Since \(R\ll\sqrt U\), even subpower Markov amplification leaves \(LW/P=o(W/\sqrt U)\). Prespecified polynomial-power exceptional failure probabilities need their corresponding quantitative Markov factor, not an automatic \(L\).

In particular a diagonal-scale lower that has subpower success probability for this same original common-index law may be imposed together with this high-trace upper at every fixed order, with subpower loss. This does not identify that lower at a pre-chosen previous numerical index. Nor does near-square-root decay of a separated oscillatory matrix count unrestricted *positive* octets. The theorem makes explicit which global count is done and which is not.

[Common-kernel regression](../experiments/check_pooled_common_mellin_terminal_kernel.js) enumerated 170,016 shifted exponent vectors on four layouts of noncoprime tame moduli, including the shared high-order-mask identity via Fourier shifts (maximum kernel 216). The independent [true physical rectangle regression](../experiments/check_pooled_ordinary_colored_rectangles.js) supplies actual cubic bank/assignment provenance; the two tests validate different mechanisms.

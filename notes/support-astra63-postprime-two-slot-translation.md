# Two independent post-prime translations on the true native angular ledger

**Conditional signed receiver, not a central estimate or an unrestricted proof.** This strengthens the fixed integer single-/double-slot test of [the literal-translation ledger](https://github.com/Su-long-ai/math/blob/a33410ec3492339192e871fa0b7f8621f3841865/checkpoints/original-ordinary-physical-translation-on-marked-rows.md#4-a-single-prescribed-nonzero-integer-shift). Suppose \(M=n^{2+o(1)}\), \(S=f(X)\) has \(|kS|\le n^{2+o(1)}\) for every fixed \(k\), and the actual weights and real joint-angle law are precisely those of that test. For a typical native \(p\asymp n\) and **any two distinct slots** \(i,j\), we can use any two individually chosen nonzero integral \(h_i,h_j\in p^2\mathbb Z\) of polynomial height. They need not have the same sign, magnitude or bounded ratio, and can be chosen **after** the prime. Use the same pair of translations at all original source and target rows in the test; arbitrary different choices per source are not claimed. The original sourcewise signed RMS is still at most \(n^{-1+o(1)}\).

## 1. True square kernel and the exact Cauchy cut

Write \(g_h(x)=f(x+h)-f(x)\), an integral quadratic of nonzero leading coefficient \(3a h\). Its values are multiples of \(p^2\). In the original row Cauchy after expanding the square, the real angular integral can only retain target pairs \(Q,Q'\) for which
\[
 g_{h_i}(y_i)+g_{h_j}(y_j)-g_{h_i}(y'_i)-g_{h_j}(y'_j)
                         \in Z\cap p^2\mathbb Z,\qquad
 Z=(5+2k)S-(5+2k)S .
\]
The true weight frequencies belong to \(kS-kS\) as in the cited test; the other original factors are either absent or in the fixed old score fold, so the constant \(5+2k\) is sufficient. This is exact original integer-frequency support in the same real angle, regardless of the fixed physical offsets in that law or in the weights. At a typical \(p\asymp n\), \(|Z\cap p^2\mathbb Z|\le n^{o(1)}\) by translating distinct representatives of \(2S\bmod p^2\) into \(Z+2S\), and using the [prime-power projection theorem](https://github.com/Su-long-ai/math/blob/61206379cf31c04c4ea4a6433dd260dd6b8e8998/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md). This one uniform true kernel depends neither on the two translations nor on any particular target.

## 2. Uniform binary quadratic fibre, including the split exception

For two integral quadratics \(g_{h_i},g_{h_j}\) with polynomial-height coefficients, complete their squares and clear denominators. Their equation at a fixed output becomes
\[
               U^2-d V^2=R
\]
with polynomially bounded integer inputs \(U,V,d,R\), \(d\ne0\), and \(R\) a nonconstant affine function of that output. The coordinate maps from the two raw roots are injective. If \(d\) is a positive square and \(R\ne0\), count literal signed divisors of \(R\). For nonsquare \(d\), remove its square factor and use the quadratic field of squarefree part \(d_0\): \(U+V'\sqrt{d_0}\) is an algebraic integer of norm \(R\). At \(R\ne0\) there are at most \(\tau(|R|)\) ideals of that norm, by the split/inert/ramified prime-ideal factorization. The generators of one principal ideal differ by a unit. The two absolute embeddings of each candidate real generator are between inverse-polynomial and polynomial in \(n\), by its nonzero integral norm and the height cap. A real quadratic unit \(u>1\) is at least \((1+\sqrt5)/2\), by its integral trace and norm \(\pm1\), so there are only \(O(\log n)\) available unit powers. There are at most six units in an imaginary quadratic field. Thus the number of pairs for every nonexceptional output is \(n^{o(1)}\), uniformly in the two chosen coefficients.

The only exceptional output is the one yielding \(R=0\). In the nonsplit case this gives at most one solution. In the split case it lies on two affine lines, each with at most \(n\) genuine pairs (each coordinate on either line determines the other). For one exact difference in §1, use the divisor bound on the second pair if its output is nonexceptional. If its output is exceptional but the first output is nonexceptional, count in the other order. If both outputs are exceptional, pay \(O(n^2)\). Thus at each relevant difference there are at most \(n^{2+o(1)}\) literal ordered pairs of pairs on the two translated slots, including different-signed shifts.

## 3. Read back on the original rows

Their complementary four roots have at most \(T_4\le n^{2+o(1)}\) choices, by Cauchy on the actual binary score coefficients and the prescribed true score difference. Hence there are only \(n^{4+o(1)}\) eligible literal target–target comparisons, even **before** demanding their original match at \(p\). The original sourcewise Cauchy row weights cancel as in the cited proof; divide by \(W\ge T_8/p=n^{5-o(1)}\). This proves the stated saving simultaneously at this good \(p\). No divisor average over primes of a late-selected difference was used, nor was a new shifted root inserted in the original roster.

If one translates no slot, the support condition gives no such quadratic fibre and the argument does not prove the central estimate. Also, the actual high angular difference at a rational denominator \(p^2\) from [phase erasure](support-astra63-mixed-prime-phase-erasure.md) is not an absolute angle within \(o(M^{-2}p^{-2})\) of such a rational. Replacing the real angle by that rational simply because the phase offset has denominator \(p^2\) is not allowed.

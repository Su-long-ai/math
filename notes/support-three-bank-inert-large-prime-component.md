# A prime-order component beyond \(2/3\) on the same genuine three-bank CM source

**Pure cubes only; unrestricted cubic \(E_8\) remains open.** In [the genuine three-bank CM comparison](https://github.com/Su-long-ai/math/blob/39b52883da820b3a3b77b9dc30109548e5a6805f/notes/original-three-bank-elliptic-matching-contact.md), the fresh common elliptic reduction can be required to have an actual prime-order component \(>p^\beta\) at every fresh factor, for any fixed \(2/3<\beta<0.679\). This uses a shifted-prime sieve on an explicitly inert bank and the same uniform unary height ledger. It does not replace the genuine equality of the full group reductions by a projected one.

## 1. An actual dyadic **inert** shifted-prime reservoir

Fix \(2/3<\beta<\vartheta<0.679\). For every sufficiently large \(X\) there are \(\gg X/\log X\) primes
\[
          X\le p<2X,\qquad p\equiv-1\bmod3,\qquad
          \ell_p=P^+(p+1)>X^{\vartheta}>p^\beta.
 \tag{1}
\]
The argument uses Runbo Wei's [average Brun–Titchmarsh upper in arXiv:2508.18285v3](https://arxiv.org/pdf/2508.18285v3), specifically (4), the dyadic sieve interval in §2 and the upper constants in §6, whose integral in the interval \([1/2,0.679]\) is strictly below \(1/2\) as used in (15). This input concerns almost all ordinary moduli in a dyadic range, with a fixed nonzero residue and \(O_A(Q/\log^A X)\) exceptions at modulus size \(Q\). The prime interval used by its sieve is the whole \([X,2X)\). We use the upper estimate itself, not an unrestricted shifted-prime corollary with \(p-1\) relabelled.

Indeed the actual logarithmic mass \(\sum_{X\le p<2X,\ p\equiv-1(3)}\log(p+1)\) is \(X/2+o(X)\) by the prime number theorem in that fixed progression. For any prime \(q\ne3\), the restriction \(q\mid p+1\) on this inert bank is the **single progression**
\[
                                  p\equiv-1\bmod 3q.
\]
The modulus \(3q\) is among the ordinary moduli of the mean upper bound (it need not be prime). Its fixed residue \(-1\) is a unit. The factor \(2\) in \(\varphi(3q)=2(q-1)\) is essential; an unrestricted bound at modulus \(q\) alone would not give this proof. If \(q\in[Q,2Q)\), the original mean theorem is applied at modulus range \([3Q,6Q)\); this changes the logarithmic exponent only by \(O(1/\log X)\).

Prime powers with exponent at least two contribute \(o(X)\) to the logarithmic sum: up to \(X^{1/2}\), ordinary Brun–Titchmarsh and \(\sum_{q,k\ge2}\log q/\varphi(q^k)<\infty\) give \(O(X/\log X)\); above \(X^{1/2}\), trivial progression counting and the \(O(\sqrt Y\log Y)\) bound on the number of prime powers up to \(Y\) give \(O(X^{3/4}\log^{O(1)}X)=o(X)\). These upper bounds can ignore the extra restriction modulo 3. The fixed prime \(3\) itself also contributes \(o(X)\), by the same argument for its powers and the fixed exponent-one term.

For the remaining first powers up to \(X^{1/2-\epsilon_0}\), use Bombieri–Vinogradov on \(3q\), with a fixed small \(\epsilon_0>0\), and Mertens' weighted prime sum. This contributes \((X/2)(1/2-\epsilon_0+o(1))\). The thin bridge \(q\) between exponents \(1/2-\epsilon_0\) and \(1/2+\epsilon_0\) has contribution \(O(\epsilon_0 X)\) by ordinary Brun–Titchmarsh on \(3q\). Above that, up to \(X^\vartheta\), the dyadic average upper and the same weighted Mertens sum give at most
\[
                        \frac X2\int_{1/2+\epsilon_0}^{\vartheta} C(\theta)\,d\theta + o(X),
\]
with arbitrarily small additional fixed sieve slack. The bounded monotone upper constants can be integrated by upper Riemann sums; the \(3q\)-shift of the exponent is absorbed by the partition and slack. For each dyadic range, the exceptional \(O_A(Q/\log^A X)\) moduli cost at most \(O_A((Q/\log^A X)(1+X/Q)\log X)\) by the trivial count in a progression. Summed over all dyadic ranges this is \(o(X)\) for \(A>3\), also when restricted to the subfamily \(3q\).

Choosing \(\epsilon_0\) and the sieve slack below the strict integral gap, all factors \(q\le X^\vartheta\) contribute at most \((1-c)X/2\) for a fixed \(c>0\). A positive proportion of the logarithmic mass is therefore from a prime \(q>X^\vartheta\). Since \(\vartheta>1/2\), a given \(p+1\le2X+1\) has at most one such prime, and it occurs only to exponent one for large \(X\). This proves (1) in the whole requested dyad, unconditionally, with the inert condition built into each progression. Only the stated primary average upper is used; no GRH or elliptic distribution estimate is needed.

## 2. A uniformly eligible prime-order component for every actual transition

In the original comparison each true unary transition determines a nontorsion algebraic point \(Z\) in a bounded-degree field, with \(\widehat h(Z)=O(\log M)\). Keep the same unit, good-reduction and nonlevel exclusions, then take the bank from (1) at the same fresh scale. At the actual canonical inert reduction the fixed Fermat elliptic curve has group size \(p+1\).

If \(\ell_p\nmid\operatorname{ord}(\bar Z)\), the order divides the cofactor \((p+1)/\ell_p\ll X^{1-\vartheta}\). For each integer \(1\le j\ll X^{1-\vartheta}\), \([j]Z\ne O\) and its polynomial-coordinate logarithmic height is \(O(j^2\log M+1)\). At a good prime where it reduces to \(O\) in the actual embedding, some prime ideal above \(p\) divides the denominator of its fixed Weierstrass \(x\)-coordinate. The height hence bounds the number of rational primes in the dyad in this condition by \(O((j^2\log M+1)/\log X)\), uniformly in the actual transition. Summing over \(j\) loses at most
\[
      O\!\left(X^{3(1-\vartheta)}\log M/\log X\right)
      =o(X/\log X).
\]
For the small fresh bank \(X\asymp\exp(\sqrt{\log n})\) this is still power-small in \(X\) times a polylogarithm of \(n\), so the same marginal survives the union over \(O(\sqrt{\log n})\) factors in a growing fresh product. The bound also holds for a single fresh superlinear or sublinear polynomial-scale \(p\) in the original allowed range. The large prime \(\ell_p\) is a deterministic label of the already named \(p\), not a free extra prime mark.

Use the entire true group point \(\bar Z\), as before, in the actual old-normalized-digit/fresh group co-bin. The reservoir has the same density order and each actual transition still has \(1-o(1)\) eligible choices; the Jensen birth, true old outer \(D\)-weight, noncoincident-trio pruning and bounded attachments of a successful fresh conductor therefore carry over literally. At each fresh factor the common actual point has order divisible by \(\ell_p>p^\beta\). One could instead retain just its \(\ell_p\)-component, but that would replace true vanishing of the group difference by \([s_p]\)-torsion with varying \(s_p=(p+1)/\ell_p\); the original fixed-difference divisor attachment would no longer follow. That projection is not used.

[Exact check](../experiments/check_support_three_bank_prime_order_component.js) uses the earlier independent bracket of true pairs \((428,521),(62,114)\) and \((144,918),(102,823)\) at \(t=218103641\), with genuine old \(23,47\) and separate lag factor \(37\), and \(p=7691\nmid t\). Its common actual point \((5661,2668)\) has exact order \(2564=4\cdot641\), with \(641\) the prime factor of \(7692\) beyond \(p^{0.674}\); multiplication by the true cofactor 12 gives the nonzero prime-order component \((3876,3783)\). One finite fixture is not an asymptotic argument for the reservoir or a solution of the scalar closure.

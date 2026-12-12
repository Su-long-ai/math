# Absolute fourth-scale bound for an exact cubic difference of two true shores

**Status.** An exact \(O(M^\epsilon n^4)\) receiver, including the true infinity self term. It does not give an upper bound for the modular event without knowing the actual integer difference value.

Let \(A\subset [1,M]\cap\mathbb Z\), \(n=|A|\), and fix \(f(u)=a u^3+b u^2+c u+e\) with \(a\ne0\). For every specified integer \(k\), the number of real ordered \((P,Q)\in A^4\times A^4\) obeying
\[
 \sum_i f(P_i)=\sum_i f(Q_i),\qquad
 \sum_i(Q_i-P_i)^3=k                                      \tag{1}
\]
is \(O_{f,\epsilon}(M^\epsilon n^4)\). In particular \(k=0\) is the actual infinity self in the antisymmetric native marking, including all repeats, not merely a rank-two bound on arbitrary source affine lower terms.

## A uniform elementary binary norm input

For nonzero integers \(a_1,a_2,N\) of polynomial height, the number of \(O(M^{O(1)})\)-bounded integers \(X,Y\) solving \(a_1X^2+a_2Y^2=N\) is \(M^{o(1)}\) uniformly. Multiply by \(a_1\) and set \(D=-a_1a_2\). If \(D\) is a positive square, factor into two integer factors with product \(a_1N\). Otherwise \(D=d^2D_0\) with \(D_0\) squarefree and nonsquare. In the maximal order of \(\mathbb Q(\sqrt{D_0})\), \(\alpha=a_1X+dY\sqrt{D_0}\) is integral of nonzero norm \(a_1N\). Its principal ideal divides \((a_1N)\). Rational prime factorization gives at most \(\tau(|a_1N|)^2\) such ideals (including ramified primes). On a fixed ideal the generators differ by units. The imaginary case has at most six units; in the real case a nontrivial archimedean absolute unit \(>1\) is at least the golden ratio, by integral trace and norm \(1\) or \(-1\). The polynomial upper bounds on both conjugates and the nonzero fixed norm give a polynomial interval for one absolute value and therefore \(O(\log M)\) generators per ideal. This is uniform in the varying discriminant and does not use a small fundamental unit. If the right side is zero, use only that fixing either variable leaves at most two choices for the other, as both coefficients are nonzero.

The binary pure cubic sum with specified nonzero value has \(M^{o(1)}\) solutions at polynomial height: the nonzero sum of its raw coordinates divides the value and then the product, hence both roots up to interchange, is fixed. A zero pure cubic sum gives opposite coordinates.

## Four nonzero shifts

Put \(D_i=Q_i-P_i\) and \(m_D=\#\{P\in A:P+D\in A\}\). Thus \(m_{-D}=m_D\) and \(\sum_D m_D=n^2\). Dyadically localize the four nonzero shift multiplicities to \(R_1\le R_2\le R_3\le R_4\), permuting the slots for the estimate. The shift set \(H_i\) has size at most \(n^2/R_i\). In the second part of (1) fix \(D_3,D_4\). If their complement has a nonzero target \(k-D_3^3-D_4^3\), there are only \(M^{o(1)}\) literal choices for \(D_1,D_2\). Thus there are at most \(M^{o(1)}n^4/(R_3R_4)\) shift vectors in this case.

For a fixed vector let \(Z_i=6aP_i+3aD_i+2b\). The first part of (1) is the exact diagonal quadratic
\[
 \sum_i D_i Z_i^2=-3a^2k-(12ac-4b^2)\sum_iD_i .              \tag{2}
\]
This follows by completing the square in \(12a(f(P_i+D_i)-f(P_i))\); the coefficient of \(Z_i^2\) is \(D_i\ne0\). The actual alphabet imposes at most \(O(R_i)\) choices on \(Z_i\). Split (2) into the first two and last two terms. On the part where the last two terms are a nonzero value, first choose \(Z_1,Z_2\) and use the binary norm input: at most \(M^{o(1)}R_1R_2\). Where the last value is zero, the first pair also satisfies one fixed quadratic equation; choose \(Z_1,Z_3\), and solve both other roots, at most \(O(R_1R_3)\). Both bounds are at most \(M^{o(1)}R_3R_4\), cancelling the corresponding denominator in the shift count.

If \(k-D_3^3-D_4^3=0\), then \(D_1=-D_2\), so \(R_1\asymp R_2\). If \(k=0\), also \(D_3=-D_4\), so \(R_3\asymp R_4\); choose \(D_1,D_3\) in at most \(n^4/(R_1 R_3)\) ways. The previous source-root upper is at most \(M^{o(1)}R_1R_3\) on both branches. If \(k\ne0\) there are only \(M^{o(1)}\) choices of \(D_3,D_4\), by the nonzero cubic pair bound, leaving \(O(n^2/R_1)\) choices for \(D_1\) and \(M^{o(1)}R_1R_3\) for the raw source. This is smaller than the stated bound.

## Zero shifts, including the exact self term

If exactly one \(D_i=0\), fix its identical physical root in \(n\) ways and order the remaining three shift multiplicities as \(R_1\le R_2\le R_3\). Fix \(D_3\). A nonzero residual \(k-D_3^3\) gives divisor-many \(D_1,D_2\), hence at most \(M^{o(1)}n^2/R_3\) shift triples. For (2), first choose \(Z_1\) and solve the other two by the norm upper if their target is nonzero. If their target is zero, \(Z_1\) lies in an at most two-point set because \(D_1\ne0\), then choose \(Z_2\) and solve \(Z_3\). The bound is \(M^{o(1)}R_2\le M^{o(1)}R_3\), yielding even \(M^{o(1)}n^3\) after the identical root. If \(k-D_3^3=0\), there is at most one nonzero \(D_3\), and \(D_1=-D_2\) gives \(R_1\asymp R_2\) and cancels the new \(n^2/R_1\) cost by the same bound.

With two zero shifts, the other two shifts have nonzero cubic target \(k\ne0\) or are \(D,-D\). A nonzero target gives divisor-many shift pairs, then choose one actual raw source and solve the other from a nonconstant quadratic, at most \(O(n)\); the equal roots cost \(n^2\). For \(k=0\), choose \(D\) and the corresponding first source in at most \(\sum_D m_D\le n^2\) ways, and again solve the other, giving \(O(n^4)\). With three zero shifts there is at most one last shift for \(k\ne0\) and at most \(n\) last source choices; four zero shifts are the usual \(n^4\) exact self. Dyadic and permutation losses are subpower. This proves (1) for all actual words.

## What this buys for the native label

In the depressed integral coordinates \(f(u)=u^3+\kappa u\), let \(g(s,t)=(3st+\kappa)(t-s)\). It is genuinely antisymmetric and
\[
 g(s,t)=f(t)-f(s)-(t-s)^3 .
\]
For two actual alternating CRT layers \(X,Y\) as in the [full-scale sampler](support-astra63-full-scale-crt-unique-feature-receiver.md), matching \(g(x_0,x_1)+g(x_2,x_3)\) against the same reading of \(Y\) modulo \(p\) gives exactly \(A_3=0\bmod p\) in the all-plus/all-minus recut. Its **exact integer self** now costs \(M^\epsilon n^4\) without any raw-doubling assumption, so it can be removed at \(p\asymp n^{1+\sigma}\), \(\sigma<\delta\), under an excess of exponent \(5+\delta\). The nonzero-mark divisor pruning of improper words applies to this still-fixed integer reading. This is not automatically the old separate matched binary-score test at \(p\), nor does modular infinity imply \(A_3=0\) in the integers. The latter exact lift, or a sharp modular receiver not requiring an independent native match, is still missing.

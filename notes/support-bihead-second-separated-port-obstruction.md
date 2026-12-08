# A two-head score board does not automatically carry a second separated port

**Unrestricted scalar eighth moment remains open.** This note audits the exact interface of the [physical two-head private-prime board](https://github.com/Su-long-ai/math/blob/c5b24ffb110e23ce9b57bd9c133ba670167d5480/checkpoints/original-bihead-private-prime-shifted-cubic-board.md). It neither changes the original signed weights nor supplies a rectangular board with a second independent congruence. In particular, an additional coprime divisor of the **same** lag is not a new scalar coordinate.

Use original quartets \(E=(a,u;X,Y)\), \(F=(b,v;U,V)\), fixed actual heads \(a\ne b\), and common exact level
\[
 C=G(E)-f(X)+f(Y)=G(F)-f(U)+f(V),\qquad
 G(E)=f(a)-f(u),\quad G(F)=f(b)-f(v).
\]
Retain the actual nonzero binary scores on each row. Write \(j=a-u,\ r=X-Y,\ k=b-v,\ s=U-V\). A genuine board entry has its own old \(p\mid(G(E)-G(F))/Q\), unchanged old outer tag, and clean literal native phase. A proposed second port would require a polynomial-height scalar \(w_a(E)\), respectively \(w_b(F)\), read on its own shore, and a **single same modulus** \(m\) dividing both \(G(E)-G(F)\) and \(w_a(E)-w_b(F)\). For the determinant application the \(m\)'s on different entries must be pairwise coprime and at least \(n^\epsilon\). No assumption of this kind is made in the board theorem.

## 1. Algebraic scope of the primary congruence

Over an algebraically closed field of characteristic different from 2 and 3, suppose the leading coefficient of \(f\) is nonzero and \(\Delta=f(a)-f(b)\ne0\). Regard the common upper score \(z\) as transcendental. The top plane curve \(f(u)-f(v)=\Delta\) is geometrically integral: a reducible projective cubic contains a line; the line at infinity and vertical/horizontal affine lines are not factors, and a nonvertical line \(u=\lambda v+\mu\) would force \(\lambda^3=1\). In depressed coordinates the quadratic coefficient forces \(\mu=0\); then the constant shift along the line is zero. This proof works for any nonzero difference on the right, with any extension of the coefficient field.

Both \(K_a=\bar k(u)\) and \(K_b=\bar k(v)\) have degree 3 over \(K_0=\bar k(z)\). Their intersection inside \(L=\bar k(u,v)\) is \(K_0\). Indeed a larger intersection would make the fields equal and \(u\) a Möbius function of \(v\). The equation for the top scores then prevents a finite pole of \(u\), so the function would give one of the excluded affine lines.

Over \(L\) the two lower equations \(f(X)-f(Y)=z-C\) and \(f(U)-f(V)=z-C\) define independent geometrically integral curves; in the common compositum their function fields intersect in \(L\). If a separated rational word on the \(E\) shore equals one on the \(F\) shore **identically** under the primary score equation, its value lies in \(L\). Each shore's lower-curve extension is regular over its own top field, so that value is in \(K_a\cap K_b=K_0\). Thus any universally forced separated rational identity is a function of the already shared score. This is a generic function-field statement, not an assertion that an additional relation cannot be imposed on a specially sourced subvariety. In particular it applies on any nonempty open obtained merely by deleting poles, aliases and zeros of native phases; such deletions do not create further identities.

## 2. What the literal observables say on the same physical rows

Put \(A=a-b,\ B=u-v,\ c=X-U,\ d=Y-V\). The vertical score port and the alternate literal additive word on the unchanged rows satisfy
\[
 w_{\mathrm v}(E)=f(a)-f(X),\quad w_{\mathrm v}(F)=f(b)-f(U),\quad
 H'=(w_{\mathrm v}(E)-w_{\mathrm v}(F))
       \left[\frac c{A-c}+\frac B{B-d}\right].
\]
In a unit chart the bracket is \((AB-cd)/[(A-c)(B-d)]\). A simultaneous horizontal/vertical match modulo \(m\) is exactly the affine translation by \(\Delta\) between the four corresponding *scores*, since the fourth congruence follows from the common exact \(C\). At the clean **old** \(p\), the nonzero \(H'\) gate rules out this vertical match. A genuinely different \(m\) might allow it, but no existing old-phase gate imposes it.

Even fixing the top arms at generic \(a,u,b,v\) does not turn the displayed \(H'\) into a sum of two unary functions of the lower arms. The divisor \(X-U=A\) projects dominantly to each lower curve (one can solve the opposite cubic over its algebraic closure). The score factor there is the nonconstant quadratic \(\Delta-[f(X)-f(X-A)]\). The other denominator \(B-(Y-V)\) is not identically zero on any such component: if \(Y-V=B\), the lower score equality would give a quadratic equation in \(Y\) over \(L(X)\) with nonzero quadratic coefficient, while \(Y\) has degree 3 there. Hence the first fraction has an uncancelled mixed pole; unary sums have only poles on pullbacks of fixed points of their respective curves.

For the literal product coordinate
\[
 I=C(j-r)ks(k-s)(jk-rs),
\]
after removing unary factors on the fixed-top-arm chart, the remaining \(jk-rs\) has nonzero crossed \(2\times2\) determinant \(-jk(r-r')(s-s')\) for distinct lower-gap values on either shore. Thus it is not a product of unary scalars on the old board, either. A regrouping that changes which four roots constitute a row can give separated coordinates on **other** shores, not a second unary coordinate for these same rows. Combining two distinct marked congruences by multiplying columns by the other prime only inserts known determinant factors; it does not supply the extra same-modulus coordinate.

## 3. Exact terminal if the additional congruence is actually supplied

Suppose the second scalar on the target after its genuine first head \(b\) is \(w_b(F)=W_b(v)\), a fixed bounded-degree polynomial with polynomial-height integer coefficients; a bounded-degree rational expression also works when the target denominator is a unit at the actual mark, with numerator and denominator coprime and height bounded. For each fixed full source \(E\), form the integer resultant in the true target mate \(v\) of \(f(b)-f(v)-G(E)\) and \(W_b(v)-w_a(E)\) (clear denominators in the latter). A same-modulus match forces its modulus to divide this integer, by the polynomial Bézout identity for the resultant. Thus on an actual row of a supplied rectangular board, more pairwise coprime marks \(m\ge n^\epsilon\) than the fixed height exponent divided by \(\epsilon\) force the resultant to vanish over \(\mathbf Q\). The source pair \((G(E),w_a(E))\) then lies on the true target's exact rationally parametrized plane curve. At any fixed first-head type, if the exact source and target curves are different irreducible curves and the source parameter is finite over \(G\), the same argument bounds the number of genuine source scores by a constant. No name is guessed at this stage, but the extra same-modulus matches are indispensable.

For instance, write \(f(x)=A_3x^3+B_2x^2+D_1x+D_0\), \(A_3\ne0\). For own upper gap squared \(w=j^2\), the exact curve for a head \(a\) is
\[
 [G+(3A_3a+B_2)w]^2=w[A_3 w+f'(a)]^2 .
\]
This plane polynomial is geometrically irreducible by the nonsquare \(w\) in \(\bar{\mathbf Q}(w)\); the coefficient of \(Gw\) distinguishes the two physical heads. For own upper cofactor \(w=G/j\), the curve is
\[
 w^3-f'(a)w^2+(3A_3a+B_2)Gw-A_3G^2=0 .
\]
On \(w\ne0\), \(j=G/w\) makes this the rational parametrization and produces the whole open curve. There is no extra \(w=0\) component, so it is geometrically irreducible; again the \(Gw\) coefficient distinguishes \(a\). These are exact receivers, not known second matched ports. There is also a mixed option: if the target uses its upper raw gap, while the source uses its lower raw gap \(r\), the exact condition is \(G=f(b)-f(b-r)\). Both this score and the physical source lower score are multiples of \(r\), so \(r\mid C\). On \(C\ne0\) there are only divisor-many such \(r\), then \(G\) is fixed and the two true nonzero binary differences cost only divisor ambiguity.

For the complementary raw score \(w=f(X)\), any fixed nonzero bounded-degree equation \(\Gamma(G,w)=0\) at exact \(C\) costs \(Ln\) full rows, where \(L=M^{o(1)}\): fix \(X\) and either solve for \(G\) with bounded degree (the two actual nonzero binary differences complete), or \(f(X)\) is one of finitely many vertical specializations annihilating the entire polynomial and one can choose \(Y\) instead. This is not a saving on an arbitrary fixed-head stripe of width less than \(n\). In the pure cubic, the exact *affine* graph \(f(X)=\lambda G+\mu\) is stronger at a fixed true head \(a\):
\[
 X^3+\lambda u^3=\lambda a^3+\mu,\qquad
 Y^3+(1+\lambda)u^3=(1+\lambda)a^3+\mu-C.
\]
For \(\lambda\notin\{0,-1\}\), if either right side is nonzero and the coefficients have polynomial height, that binary cubic equation has \(L\) physical solutions by the uniform primitive Thue bound after dividing by the gcd (its cube divides the nonzero right side); in the reducible case an integer linear factor divides that side, and a fixed nonzero linear value leaves a nonconstant cubic equation. The other cubic then determines its remaining raw root. If both sides vanish, one gets \(X^3-Y^3=u^3\), impossible for all three roots nonzero by Fermat in exponent three. For \(\lambda=0\) or \(-1\) use the other binary score, with its zero forcing a signed-reflection or a duplicate actual root. This strengthened stripe estimate only claims the nonzero, signed-private pure physical sector.

## 4. Actual arithmetic regression and the positive-source gap

Use the pure cube, \(C=6,\ Q=2\), heads \(38,45\), and real rows
\[
 E_1=(38,127;19,126),\ E_2=(38,19;127,126),\qquad
 F_1=(45,124;7,122),\ F_2=(45,106;70,113).
\]
Old assigned primes in row-major order are \(191,491,311,59\), each private relative to all other true lags, with signed raw and score isolation at that entry and clean literal native \(H',I\). On the very same four octets the joint gcds of the upper score difference and the vertical score difference are \(1,4,1,4\). There is no same-modulus second vertical match of modulus at least 5 in any cell, not just no match at the old prime. The set of 11 distinct physical roots itself has signed raw and score isolation at **all four** assigned primes, not just in the eight slots at the assigned entry; every prime exceeds the support cardinality. Same-shore row overlaps are allowed by the original board. The [exact regression](../experiments/check_bihead_second_separated_port_obstruction.js) checks the signs, old liveness, modulus privacy and every failed vertical match. This is a finite no-implication example, not a counterexample to a new extraction on a hypothetical excess stock.

One-edge positivity by an early joint co-bin of \((G,w)\) at a small auxiliary prime does not in itself give a private-modulus board. Its Jensen bound is per edge and positive; insisting on that common color across a rectangle can give a much larger contribution than the modeled independent distinct-color probability. For example, a shared uniform pair-color with \(m^2\) possibilities has two-vertex collision probability \(m^{-2}\), but the collision on every entry of a complete \(r\times t\) board has probability \(m^{-2(r+t-1)}\), strictly larger than \(m^{-2rt}\) when both sides exceed one. The common-color board itself has no distinct labels. There is also no uniform divisor-level one-slot cap just from a small-prime raw congruence. A real positive or old-signed extraction must control this branch on the actual weighted source, before claiming private names. Existing two-axis positive marks on other regroupings do not resolve it.

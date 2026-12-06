# Valuation-one CRT packets on a fixed-CM translation, with a four-root squareclass receiver

**Main unrestricted scalar eighth moment OPEN.** This is an independent actual addition-abscissa calibration on the same fixed CM curve, not the already measured elliptic multiplier \(I_m\). The calibration is a **single global integer** selected by averaging, not a per-octet auxiliary label. The retained positive packet has all valuations exactly one in its actual unscaled integer, but its prime names remain late.

## 1. True Kummer addition polynomial

Keep the full symmetric weighted original roster at each exact nonzero cubic score \(s\); each row weight is in \([0,1]\), and write \(T=\sum_s U_s^2\ge n^{5+\delta}\) with \(M\le n^C\). The true two curvature integers are \(x=N_E,y=N_F\), and set \(X=x/s,Y=y/s\). On \(Y_{\rm CM}^2=X_{\rm CM}^3-X_{\rm CM}\) let \(P_E,P_F\) be the two actual algebraic points up to sign. Remove \(X,Y\in\{0,\pm1\}\) and equal exact \(x=y\) at \(Ln^4\) positive mass using the [fixed exact-score divisor receiver](https://github.com/Su-long-ai/math/blob/070ec7d2b561bce9a48c559677b7e19469543c47/notes/support-unary-curvature-fixed-cm.md), where \(L=M^{o(1)}\). The unilateral branch deletions can be done before the Gram. The equal-pair deletion is paid later in the reciprocal sum.

The two actual addition abscissae, in either order, are the roots in \(Z\) of
\[
 (X-Y)^2Z^2-2(X+Y)(XY-1)Z+(XY+1)^2=0.
\]
This follows either from the literal chord addition formula or by multiplying its two conjugate expressions; the discriminant is \(16(X^3-X)(Y^3-Y)\). With denominators left unnormalized, the single integer for an integer calibration \(t\) is
\[
        K_t=s^2(x-y)^2t^2-2s(x+y)(xy-s^2)t+(xy+s^2)^2.               \tag{1}
\]
In particular \(p\nmid s(x-y)xy(x^2-s^2)(y^2-s^2)\) and matching actual Legendre signs of \(X^3-X\) and \(Y^3-Y\) imply that \(K_T\), as a polynomial in the formal calibration variable, has **two distinct simple roots modulo \(p\)**. These are the reductions of the two genuine addition abscissae after choosing signs in their common Frobenius eigenspace. Here \(Y_{\rm CM}\) is the ordinate, not the other original abscissa.

## 2. Valuation one for every prime in a long packet

Fix an arbitrarily small positive upper-window exponent \(\xi_0\) and \(\eta>0\). As in the [ordinary multiplier CRT packet](https://github.com/Su-long-ai/math/blob/d2bfe8690106cc7cd06b4052dd14971285a45c6b/notes/support-smooth-original-multiplier-packets-and-forecast-avoidance.md), choose fixed \(k,\epsilon,\xi\) with
\[
  1+\delta-\eta < k\epsilon < k\xi<1+\delta,\qquad 0<\epsilon<\xi<\xi_0.
\]
Let \(Q\) range over products of \(k\) different ordinary primes \(p\in[n^\epsilon,n^\xi]\); one may use any fixed positive-density progression bank. The reciprocal sum \(\sum_Q Q^{-1}\) is bounded above and below by fixed positive constants. At each \(Q\), symmetrically remove nonunit unilateral flags on the physical rows; fixed nonzero flags lose reciprocal total \(O(n^{-\epsilon}T)\) as \(\sum_{Q:p\mid Q}Q^{-1}\ll p^{-1}\). At the remaining true level \((s,Q)\) co-bin by the full vector of \(k\) quadratic signs of \(X^3-X\). Its at most \(2^k\) bins give same-vector pair weight at least \(2^{-k}\) times the retained original square. This is the only Cauchy on pair weights.

Now remove actual equal integers \(x=y\) at a cost \(Ln^4\sum_Q1/Q\), and remove unequal physical pairs with \(p\mid x-y\) for any \(p\mid Q\). The latter reciprocal weight is \(O(n^{-\epsilon}T)\), because the nonzero polynomial-height difference has \(O(1)\) such prime divisors per actual pair. No such pair mask is put **inside** the sign Cauchy. Similarly one may, if needed, require both addition points to have order \(>n^\beta\) at all these primes with \(3\beta<\epsilon\): first delete the exact same quadratic-field pairs and individual global torsion, at \(Ln^4\) by the [fixed-CM twist terminal](https://github.com/Su-long-ai/math/blob/070ec7d2b561bce9a48c559677b7e19469543c47/notes/support-unary-curvature-fixed-cm.md). For each other actual pair the two addition points are globally nontorsion, live over fixed degree at most four, and of logarithmic height \(O(\log n)\). For \([m]\) of either point with \(m\le n^\beta\), the norm of its abscissa-denominator ideal has log size \(O(m^2\log n)\), by the fixed-curve height comparison; good-prime reduction to infinity requires one of the primes over it in that denominator. Thus each physical pair has \(O(n^{3\beta})\) additional bad primes in the bank. This is again a paid post-Cauchy deletion, not an assumption that a named prime is independent.

For each remaining real pair and \(Q\), two simple roots modulo \(p\) each have exactly one lift modulo \(p^2\) with valuation at least two, and \(p-1\) lifts with valuation exactly one. Thus the density of \(t\bmod Q^2\) with \(\forall p\mid Q,\ v_p(K_t)=1\) is exactly
\[
              \frac{2^k}{Q}\prod_{p\mid Q}(1-1/p).
\]
The optional high-order cut guarantees the translate itself is not a branch point at any selected prime. Pick \(t\) uniformly from an interval \([B,2B)\) of integers with \(B=n^{D}\) rounded up for a fixed \(D>2k\xi+1\). For every \(Q\) all residue weights are within \(1+O(Q^2/B)\) of the uniform weight, simultaneously. Average the true marked mass using the density above. The \(2^k\) exactly offsets the \(2^{-k}\) sign Cauchy cost, up to the harmless gates and \(1+o(1)\), and the result is \(\gg T\). A fixed choice of the **same integer** \(t\) for all actual levels and pairs therefore marks \(\gg T\) weighted pair-packet mass. An edge with \(K_t=0\) never contributes to valuation one; all nonzero \(K_t\)'s have polynomial height and hence \(O_{C,D,\epsilon,k}(1)\) packet attachments. Thus a positive proportion of the original weighted **octets**, not just marked tuples, has
\[
        Q\mid \operatorname{rad}_{\rm odd\ valuation}(K_t),\qquad
        Q>n^{1+\delta-\eta},\qquad
        \forall p\mid Q\ \ p\le n^{\xi_0}.
\]
The notation \(\operatorname{rad}_{\rm odd\ valuation}\) means the product of the distinct rational primes with *odd* exponent, not the odd-prime radical convention. At every named \(p\) an actual signed difference or sum \(P_F\pm P_E\) reduces to one of the two signs of the point \(Q_t=(t,\sqrt{t^3-t})\). The signs and place can vary **across primes**, no global signed group relation is asserted. If signed-private raw octets are needed, the same bounded-attachment repeated-root deletion from the ordinary packet proof applies after the counting. All statements refer to original nonnegative same-\(s\) weights, not uniform raw-root completion.

Optional quantitative refinement: conditional on valuation one and one identified simple root, the first nonzero digit \(K_t/p\bmod p\) is uniform on \(\mathbb F_p^\times\) in the full sample \(t\bmod p^2\), since the derivative is a unit. One may prescribe one quadratic sign at each packet prime (even depending on the already fixed true raw edge), losing the fixed factor \(2^{-k}\), and still choose a common \(t\). This is only a positive *digit-filtered* conclusion. It is not a signed lower on the unfiltered true whole stock; plus and minus digits cancel in the complete conditional model.

## 3. Four real roots and the exact global squareclass read the rest

Given the first full true row \(E\), \(s,x\) are known. For the common \(t\), the integer \(K_t\) is quadratic in the other true numerator \(y\), with leading coefficient \((st-x)^2\) and discriminant
\[
                \Delta_y=16 t(t^2-1)s^3 x(x^2-s^2).
\]
To see it directly, the constant term is \(s^2(tx+s)^2\); if \(B_1\) is the middle coefficient, its half plus/minus \((st-x)s(tx+s)\) gives respectively \(2ts(s^2-x^2)\) and \(2(1-t^2)s^2x\). This also checks the sign. Our chart has \(\Delta_y\ne0\) since \(t>1\). The leading-zero branch \(x=st\) costs \(Ln^4\) original weight by the \((s,x)\) receiver and thus can be deleted after fixing \(t\), with only bounded packet attachments.

If \([K_t]_2\) is supplied, write \(K_t=d z^2\) in its signed squarefree integer representative. Completing the square in \(y\) gives
\[
            (2A_1 y+B_1)^2-d(2(st-x)z)^2=\Delta_y,\qquad
                 A_1=(st-x)^2.
\]
For \(d\ne1\) this is a fixed-nonzero norm in a quadratic field; uniform bounded-height divisor/ideal counting and unit packing give \(L\) true integer \(y\)'s, also for imaginary fields. For \(d=1\) split by ordinary factorization. Thus there are \(L\) possible real opposite rows at fixed \((s,y)\), independent of whether any prime name was supplied. In particular a menu of \(J\) exact squareclasses predicted after the first four roots costs \(LJn^4\) on the original positive stock. Every genuinely supplied \(p\) in §2 is seen by this **same exact-priced squareclass**. This does not give a short menu of its moving class or prime names. Nor is it a squareclass terminal for the different numerator \(I_m\).

[Regression](../experiments/check_support_cm_translate_valuation_one.js) checks the true integer identity/discriminants, the two-root lift counts and uniform primitive digits over actual physical octets, and simultaneous distinct-prime packets of the same globally selected translation in finite examples.

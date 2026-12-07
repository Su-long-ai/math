# Any fixed bounded-degree true gap curve, and a one-coordinate forecast of the literal P

**Attribution.** The fixed curve receiver in §1 was already proved, including arbitrary fixed two-gap polynomials, in [the older fixed-level joint ordinary/curved curve cut, §6](https://github.com/Su-long-ai/math/blob/97076cb1aa56edcbb56044423c1122968474c4c4/notes/long-affine-cubic-projection-witnesses.md#6-a-fixed-level-joint-ordinarycurved-curve-cut). The proof below independently rechecks it in the exact orientation and states its scope for the new literal (P) forecasting application. See the [actual regression](https://github.com/Su-long-ai/math/blob/457a79702b756b1b7d015149ae2aba4327e6070d/experiments/check_fixed_C_gap_curve_rational_predictors.py) (170,840 genuine rows, 47,179 curve hits, 192 zero-resultant hits and 1,614 noncollinear rational forecast hits).

This extends the [real fixed-C affine line receiver](https://github.com/Su-long-ai/math/blob/23722718f6098e3c002c9313eaf813733c9fe781/notes/support-fixed-C-affine-gap-lines-and-bilinear-gauge-pricing.md) without changing the level, the genuine physical roots, or the original weighting. It is an exact integer receiving theorem, not a proof that hypothetical excess produces a forecast.

Use the same notation: \(f(x)=x^3+\kappa x\) is the fixed integral depressed cubic, \(A\) consists of \(n\) actual integer roots of polynomial height, and \(L=M^{o(1)}\). True source \(E=(x,y;X,Y)\) and target \(F=(u,v;U,V)\) have the same **exact** crossed score \(C=g(x,y)-g(X,Y)=g(u,v)-g(U,V)\), where \(g(a,b)=f(a)-f(b)\). The true gap pairs are \((j,r)=(x-y,X-Y)\), \((k,s)=(u-v,U-V)\) with all gaps nonzero, and \(P=jk-rs\).

## 1. Uniform fixed real curve in the actual two-gap plane

**Lemma.** Fix \(C\ne0\). A supplied nonzero real polynomial \(\Psi(k,s)\) of degree at most \(D\) contains at most \(O_D(Ln)\) actual target rows in its zero set. Its coefficients may depend on the opposite complete source, the actual \(C\), or the entire original roster, but the same polynomial must be used across the target rows counted by the lemma. In particular it is not selected as a function of the missing upper head \(u\) of the target.

First replace the real polynomial on all its actual integer gap-pair hits by a nonzero integral polynomial of no larger degree and height \(M^{O_D(1)}\). To do so use the matrix of degree-\(\le D\) monomial evaluations on all these pairs. The real vector implies its rational rank is smaller than the column count. A nonzero rational kernel vector of polynomial coefficient height follows by taking a maximal independent row subset and an invertible minor, then solving with one additional free column. This procedure can introduce additional algebraic points, which is harmless for an upper bound. Strip all powers of \(s\) from the resulting polynomial (the actual \(s\) is nonzero); call it \(Q\) and put \(Q_0(k)=Q(k,0)\ne0\).

There are at most \(D\) horizontal exceptional coordinates \(s_0\) with \(Q(\cdot,s_0)\equiv0\), and at most \(D\) vertical exceptional coordinates \(k_0\) with \(Q(k_0,\cdot)\equiv0\). Indeed use any nonzero coefficient when viewing \(Q\) as a polynomial in the other coordinate. The entire true fixed-\(s_0\) and fixed-\(k_0\) branches cost \(O_D(Ln)\) by the earlier affine bound. This removes all such components without factoring the coefficients or assuming the supplied curve is integral or nonsingular.

Fix one actual upper head \(u\). Write \(D_u(k)=f(u)-f(u-k)\). Every remaining true point satisfies
\[
             s\mid Q_0(k),\qquad s\mid D_u(k)-C.
\]
The first congruence is \(Q(k,s)\equiv Q_0(k)\bmod s\); the second uses the actual lower chord gap. Therefore
\[
       s\mid {\cal R}(u):=\operatorname{Res}_k(Q_0(k),D_u(k)-C).
\tag{1}
\]
This implication uses the integral Sylvester identity (or reduction of the resultant), and does not require a squarefree modulus. The polynomial \({\cal R}\) in \(u\) is nonzero: for any fixed complex root \(k_0\) of \(Q_0\), \(D_u(k_0)-C\) is a nonzero quadratic in \(u\) if \(k_0\ne0\), and the constant \(-C\ne0\) otherwise. For \(Q_0\) constant, its resultant with the monic cubic in \(k\) is its nonzero cube. In all cases \(\deg_u{\cal R}\le2D\) and \({\cal R}(u)\) has uniform polynomial height.

For each ordinary \(u\) with \({\cal R}(u)\ne0\), first choose \(s\) by divisors, at most \(O_D(L)\); then \(Q(k,s)\) gives at most \(D\) values \(k\). Restore \(v=u-k\) and solve \(g(U,U-s)=D_u(k)-C\), a genuine quadratic in \(U\) because \(s\ne0\). This last assertion includes the exact lower score zero. At any of the at most \(2D\) exceptional actual heads \({\cal R}(u)=0\), use the \(n\) actual possible \(v\)'s instead; then \(Q(k,s)\) gives \(O_D(1)\) values of \(s\) since the vertical cases were already removed, and proceed with the same quadratic. This proves the lemma.

The [one-root-adaptive gap-curve result](https://github.com/Su-long-ai/math/blob/97076cb1aa56edcbb56044423c1122968474c4c4/notes/one-root-adaptive-pinned-gap-curves.md) allows the supplied selector to vary after seeing \(u\), and then needs separate hypotheses on boundary factors, long gaps and derivative gcds. Here the boundary resultant may be analyzed as **one fixed nonzero polynomial in \(u\)**. The target polynomial may instead be completely arbitrary, any bounded degree, and no long-gap or gcd hypothesis appears. These are not interchangeable hypotheses.

## 2. A bounded-degree rational latent target coordinate after true unary addition

At each true \(C\), let \(\beta(F),\psi(F)\) be arbitrary real functions of the complete actual target; for every complete actual source \(E\), let \(R_E(T)\) be an arbitrary real rational function of bounded degree \(d\) (numerator and denominator degree both \(\le d\)). The functions may be chosen using the input alphabet and vary freely by \(C\) or physical row. Count original octuples for which
\[
                    P(E,F)=R_E(\beta(F))+\psi(F)
\tag{2}
\]
and the displayed rational function is defined at the actual \(\beta(F)\). Then their total is
\[
                    O_d\big(L n^4+L n^{5/3}T^{2/3}\big),
 \qquad T=T_f(A).
\tag{3}
\]
Thus at any fixed positive-power original excess this prediction covers a power-small fraction. It includes nonlinear rational curves, and in particular the [rank-one plus arbitrary unary gauges](https://github.com/Su-long-ai/math/blob/23722718f6098e3c002c9313eaf813733c9fe781/notes/support-fixed-C-affine-gap-lines-and-bilinear-gauge-pricing.md#2-rank-one-across-the-genuine-rows-after-arbitrary-two-unary-gauges) for \(R_E(T)=\alpha(E)T+\varphi(E)\).

For audit, at a fixed \(C\) take three genuine sources whose gap vectors \((j_i,r_i)\) are not collinear. Subtract the two equations comparing \(E_2,E_3\) to \(E_1\), removing the **same** \(\psi(F)\). The \(2\times2\) matrix with rows \((j_i-j_1,-r_i+r_1)\) is invertible. Consequently each common real target has \((k,s)\) equal to two rational functions of the same \(\beta(F)\), each with a common denominator of degree at most \(3d\), and numerators likewise of degree at most \(3d\). There is a nonzero real polynomial of bounded degree vanishing on this plane image. For example, test all monomials in the two outputs of total degree at most \(6d+2\); after a single common-denominator clearing they all have degree at most \(3d(6d+2)\) in the parameter, fewer than the number of tested monomials. A nonzero relation follows. This reasoning also covers constant images, poles excluded as in the hypothesis. The plane-curve lemma thus bounds the original common targets by \(O_d(Ln)\).

As in the affine proof, the \(C=0\) and source \(K_E=0\) rows cost \(O(Ln^4)\) absolutely in the original octuples. After that removal one true source gap value has \(O(L)\) raw multiplicity, and at most \(O(Ln\,m_C^2)\) triple sources are collinear; here \(m_C\) is the full four-root roster in the exact \(C\) layer. The possible targets of these triples are all allowed. Summing codegrees gives \(\sum_F\deg(F)^3\ll_d L n m_C^3\). Hence \(e_C\ll_d L n^{1/3}m_C^{5/3}\). Apply \(\sum_Cm_C=n^4,\ \sum_Cm_C^2=T\) and Hölder to finish. All estimates include arbitrary further fixed positive substock deletions or weights bounded by one.

There is a useful algebraic variant: replace each rational \(R_E\) by a bounded-degree algebraic relation \(\Pi_E(\beta,z)=0\), permitting among its actual finite values \(z=P(E,F)-\psi(F)\) any branch chosen by the record. Require the specialized polynomial \(\Pi_E(b,z)\) not identically zero in \(z\) for every actual \(b=\beta(F)\) on which that source is used. This prevents an entire vertical fibre of artificial predictions. The three simultaneous \(z_i\)'s form a bounded-degree algebraic set finite-to-one over a constructible subset of the common parameter axis, with dimension at most one on the allowed open. Forming their two differences and the invertible linear map above gives an image closure of dimension at most one and bounded degree (Bézout plus projection). Equivalently it admits a nonzero equation of degree \(O_d(1)\), possibly reducible. The same receiver and tripling argument then apply. No algebraicity of the input choices of \(\psi,\beta\) or branch-selection functions is assumed.

## 3. What this does not change

For the literal old integer
\[
 {\cal A}=C(j-r)\,ks(k-s)\,P
\]
the conclusion applies if a predictor of the form (2) is given for the exact quotient by the **displayed actual factors**. It does not follow from merely taking the same shape of a predictor for bare \({\cal A}\) before this division; in general division by a target-specific function changes the prediction class. For instance \(P/k=j-r(s/k)\) is already in a one-coordinate class for every true pair, while the raw \(P\) is not. Likewise the old literal normalized phase \(\lambda=P/[(j-r)(k-s)]\) is already exactly additive in source and target separately. A residue of an actual phase is not an exact predictor for \(P\), and no mechanism is shown here to force (2) on true excess. The unrestricted scalar eighth moment remains open.

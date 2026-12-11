# Audit of the full old-additive ledger, real rotations, and the product-modulus limit

Scope: one balanced exact original recut, all untrimmed true octets on one \(n\)-root alphabet, any fixed cubic, polynomial height. This audit adds the real scalar transfer and a conditioned-product limitation; neither positivity nor a rotated near-full band proves the unrestricted upper.

## Exact physical recut and coefficient cap

Write an ordered four-root row as \(X=(A_1,A_2;A_3,A_4)\), with true upper binary score \(\beta(X)=f(A_1)+f(A_2)\) and level \(c(X)=\beta(X)-f(A_3)-f(A_4)\). Let \(u_c\) be the full real row count and \(m_{ct}\) its residue count by \(\beta\bmod q\). Then \(T=\sum_cu_c^2\), and
\[
 N_q(h)=\sum_{c,t}m_{ct}m_{c,t+h}\le N_q(0)=W_q
\]
by Cauchy for every offset \(h\), even at composite \(q\). The exact nonsummarized lag is \(k=\beta(X)-\beta(Y)\); folding its actual integer counts gives \(N_q\) up to an irrelevant sign. No Euclidean signs, prime splitting characters or integral lifts of a secant are involved.

Precisely the same indicator of the original exact equality can be expanded in the physical real autocorrelation
\[
 H(d)=\int_{\mathbb T}|F(\theta)|^4|F(\theta+d)|^4d\theta.
\]
Rotate the upper binary pair of \(X\) and the corresponding conjugated upper pair of \(Y\), leaving both other pairs unrotated. Hence \(H(d)=\sum_k N(k)e(kd)\), where \(N(k)=u_k^2\), by the literal balanced recut into those two four-root shores. \(H\) is real nonnegative, \(\sum_{a\bmod q}H(a/q)=qW_q\), and the probability on the cyclic residue set has atom cap \(W_q/T\) at **every** residue, not just zero.

For distinct true moduli in an ordinary fixed-power prime window or products of a fixed number of primes from fixed disjoint power windows, with minimum prime exponent bounded below and \(q_{\max}\le n^{1+\delta-\xi}\), the divisor sum gives \(\sum_qW_q\ll_{C,\xi} T\) under the fixed excess \(T\ge n^{5+\delta}\). Every nonzero integer lag has only boundedly many such divisors; exact lag zero costs \(Ln^4\) per modulus. If one exact pair score is centered, \(r_2(0)=O(n)\) and the opposite \(L^2\) mass costs \(Ln^2\), giving the same \(Ln^4\) upper. Consequently harmonic Markov keeps all but \(O(1/K)\) of the reciprocal mass with \(qW_q\le KT\). A dyad has reciprocal mass \(\asymp 1/\log n\), so it requires a logarithmic \(K\) to obtain a comparable statement.

On such a common modulus, for every *unit* \(a\), the phase \(e_q(ah)\) has at most \(q\rho+1\) possible labels in an arc of normalized length \(\rho\). Taking \(\rho\asymp K^{-1}\) proves \(H(a/q)\le(1-c K^{-2})T\) when \(q\gg K\). More intrinsically, if \(\epsilon=1-H(a/q)/T\), a fixed fraction of its true \(k\)-law lies in an arc of width \(O(\sqrt\epsilon)\) by Markov; thus
\[
 \sum_q \frac{1}{q\sqrt{1-H(a_q/q)/T}+1}\ll_{C,\xi}1
\]
for arbitrary unit winners, without optimizing a different root subset in the actual H. The exact finite grid inequality is \(H(a/q)\le W_q+(T-W_q)\cos(2\pi/q)\) for unit \(a\), \(q>2\). A nonunit is of its actual reduced order and the claimed uniform gap at the larger \(q\) can fail.

The unmarked binary-score law has mass \(\sum_c u_cm_{ct}/T\). For any postselected level menus \(|S_c|\le\rho q\), the captured mass is at most \(\sqrt{\rho q W_q/T}\). This gives a gap of order \(K^{-2}\) for the actual complex two-shifted-slot integral \(\int F(\theta+d)^2F(\theta)^2\overline{F(\theta)}^4/T\), and for the analogous one-shifted-slot integral (if both roots were in their compatible individual arc, their true sum would be in its doubled arc). If one wants remaining **crossing edges**, Cauchy on each remaining level fiber gives \(\sum_{c,t\notin S_c}m_{ct}^2\ge (1-\sqrt{\rho K})^2T/q\); this remains valid after the original unary pre-pruning with the corresponding \((1-o(1))T\) second moment. The existing [native transverse graph](https://github.com/Su-long-ai/math/blob/3aa12b2368448e8ac4d7f930f3e6a9335b201269/checkpoints/original-generic-native-single-match-transverse-secants.md) and [third-cell escape proof](https://github.com/Su-long-ai/math/blob/da3cd27301a95c9c72f04d5e664e568dabf11dba/notes/support-original-native-third-leaves-matched-binary-cell.md) then pay their absolute errors on the same full rosters. The phase law in the retained crossing stock loses one factor \(K\) from its different normalization. There is no assertion on a double \(p\mid c\) mask.

For any genuine dominant band \(\Omega\), with \(\mu V^8\ge T/L\), the **actual** number of ordinary-grid neighbours of a real anchor has mean at most \(KL\) under \(\theta\in\Omega\), since
\[
 V^8\sum_{a\bmod q}|\Omega\cap(\Omega-a/q)|\le qW_q\le KT.
\]
This does not require near-unit amplitude. It is an upper on long ordinary axes, not a matching lower. Ordinary fourth moment gives \(\mu q\le Lq n^4/T\), below one on the power-safe bank, so simple orbit pigeonholing cannot produce the forbidden long axes on that very band.

## Actual real near-unit interface, and where a product loses it

If the fixed input is ratio-extremal at a constant exponent \(s>0\), every true subset \(D\) obeys \(T(D)\le (|D|/n)^sT\). Two actual physical angles \(\theta,\theta+a/q\) with both root amplitudes \(\ge(1-\epsilon)n\) give one arc of width \(O(\sqrt\epsilon)\) containing the true score phase of all but a sufficiently small fixed root fraction: the two unit-phase RMS errors are \(O(\sqrt\epsilon)\), so their pointwise quotient has the same RMS bound. The retained \(K\) satisfies \(T(K)^{1/8}\ge T^{1/8}(1-(|D|/n)^{s/8})\) by Minkowski. Its true \(\beta\)'s all lie in the doubled arc, so \(W_q\gg T/[q\sqrt\epsilon+1]\) by Jensen. This alone gives the same exceptional harmonic upper for actual two-angle near-unit hits. The earlier [ratio-extremal real correlation transfer](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-robust-modular-progression-four-root-receiver.md) also connects the same physical root phases to \(H\), but its large-\(q\) inverse has a different bank and precision.

In particular, on an old good \(p\), at most one \(a\bmod p^3\) in each class modulo \(p^2\) can give a sufficiently near-unit root value at \(\theta+a/p^3\) on the same extremal input (near-unit \(H\) has the same separation by its \(L^2\) translation triangle, without extremality). This still allows \(p^2\) labels, above the old BSG finite grid scale \(p^3/W\) where \(W=n^8/T\). Similarly, on \(pq\) with *both* once-prime factors good, those near-unit numerators project injectively to both factors. One genuine near-unit product phase does not give near-unit factors: the two CRT components can cancel on all the same roots, as the check below illustrates. If \(p,q\asymp P,Q\) with \(p,q\) both superlinear, then \(pq\) already exceeds the safe \(T/n^4\) cutoff for all \(\delta<1\).

More precisely, fix the same old real p-matched stock. Its lag quotient \(k/p\) is an autocorrelation of the **actual** labels \((\beta-t)/p\) within each \((c,\beta\bmod p=t)\) cell. At an independent \(q\), its residue atom cap is exactly \(W_{pq}\). But over a dyad \(q\asymp Q\), integer divisors give
\[
 \sum_q W_{pq}\ll_C W_p+Q N(0).
\]
When \(W_p\) is at the original \(T/p\) scale, the harmonic near-unit deficit test in the \(Q N(0)\) regime only consumes \(\sqrt\epsilon\) smaller than \(T/(pQ n^4)\) up to subpowers (using the usual \(Ln^4\) exact self budget). The old squarefree high-angle supply instead needs \(pQ\gg W\), and even a rank-one grid precision of scale \(W/(pQ)\) does not *guarantee* the requisite accuracy: their ratio is \(W^2/n^4=n^{2-2\delta}\). Rank-two critical precision is coarser. This is a limitation of the stated lower guarantee, not an impossibility theorem for every particular product phase.

For actual properly cut weights \(w_t\ge0\), \(U_p=\sum_{p\mid t\ne0}w_t\), fixed before sampling the new q, the separate signed-response criterion has no true exact-zero term:
\[
 \mathbb E_{q\asymp Q}\#\left\{a:\left|\sum_{p\mid t\ne0} w_t e_q(at/p)\right|\ge \lambda U_p\right\}
 \ll L\lambda^{-2}\left(1+Q\frac{\sum_t w_t^2}{U_p^2}\right).
\]
This is Parseval on q and bounded genuine q-divisor multiplicity of a nonzero difference of two exact quotient lags. A putative bank output of \(pQ/W\) numerators with subpower signal would therefore need a fixed-power saving in the *actual conditional collision* relative to \(p/W\) to be contradicted by this approach. Discarding exact lag zero alone does not provide such a saving; repeated nonzero true lags remain. Positivity at one chosen numerator is not evidence of such a saving or of near-unit amplitude.

## Independent GitHub audit

[Exact-source run PASS](https://github.com/Su-long-ai/math/actions/runs/48887147895/job/150343853742) on [the independent fixture](https://github.com/Su-long-ai/math/blob/0b5566a818174a49a5479c72ed5a7405bae407ba/experiments/support-native-full-additive-correlation-ledger.js). It folds 4,138 shifts of actual integer four-root lags (ordinary primes, squares and products), checks 3,378 level-adaptive menu/outside-Jensen inequalities and all their offset extremizers, 18 direct circle computations of full \(H\) and both marginal phases, and thousands of primitive grid gaps. It includes pure cubes and \(x^3-7x\) with signed roots and true centered degeneracies. At the nonunit example \(q=335,a=67\) the actual real \(H=18594\) equals full \(T\), even though \(W_q=5158<T\). A separate primitive example uses 39 *distinct actual roots* given by cube inversion modulo \(17\cdot23\): the joint normalized amplitude is 0.983725, while its two exact CRT components separately give only 0.017595 and 0.031144. Asymptotically the same construction can take \(\asymp P^{3/2}\) consecutive nonzero score residues modulo two inert primes of size \(P\); the phase at the product has deficit \(O(P^{-1})\) and each true CRT factor amplitude is \(O(P^{-1/2})\). This example concerns the CRT inference, not fixed-power eighth-moment excess or ratio extremality.


## An actual higher positive moment reaches the critical product scale, not beyond it

For a genuine dominant **near-full** band \(V=n^{1-o(1)}\), take \(G=|F|^8\) on the actual original alphabet. Its Fourier coefficients are the actual signed eight-root representation counts, and \(J(d)=\int G(\theta)G(\theta+d)d\theta\) is a true sixteen-root scalar correlation. The same tensor recut with quartets in place of binary pairs gives the offset cap and the divisor bound
\[
 \sum_q W^G_q\ll_C T_{16}+\#\{q\}T_8^2,\qquad
 T_{16}=\int|F|^{16}\asymp_L n^8T_8.
\]
Thus its safe ordinary composite order increases from \(T_8/n^4\) to \(T_{16}/T_8^2\asymp_L W\). The actual old two-high-angle overlap transfers directly as \(J(d)\ge |\Omega\cap(\Omega-d)|V^{16}\). This is \(\gg T_{16}/L\) at the old near-full overlap but is still not a near-unit assertion.

There is an exact high-precision phase transfer when separately supplied: on a ratio-extremal input, the cited real correlation proof gives
\(\|F(\cdot+d)-cF\|_8\ll_s\sqrt{\epsilon}\,T_8^{1/8}\) if \(|F(d)|\ge(1-\epsilon)n\), for the appropriate unit \(c\). Root-phase Cauchy gives the sup norm \(\ll n\sqrt\epsilon\); interpolate to \(L^{16}\) and compare \(T_{16}\) using the **same** near-full dyad. The relative \(L^{16}\) difference is \(\ll L\sqrt\epsilon\), so \(1-J(d)/T_{16}\ll L\epsilon\) by the \(L^2\) difference of eighth powers. However for products \(\asymp Y>W\), the diagonal in the displayed average requires \(\sqrt\epsilon\ll W/Y\) up to subpowers to force the new exceptional-bank test. The old rank-two simultaneous precision of order \(\sqrt{W/Y}\) does not meet it where \(Y/W\) is a fixed power; even rank one is at the critical scale. Below near-full, this use may also lose \((V/n)^8\) between the same old overlap and \(T_{16}\).

The obstruction is not special to the particular positive power: every nonnegative real cutoff \(G\) with values \(\ge g\) on the very same true band has exact zero-frequency self term \((\int G)^2\ge\mu^2g^2\). A supply of about \(q\mu\) ordinary-grid shifts each of size \(\mu g^2\) reaches exactly that unavoidable total \(q\mu^2g^2\), not a fixed power above it. A signed contrast or an extra true-lag collision estimate is needed to turn such a supply into a contradiction; changing positive powers alone does not furnish one.

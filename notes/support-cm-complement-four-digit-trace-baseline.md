# Exact CM bias of four primitive digits on the same early-readable complementary prime

**Main unrestricted scalar \(E_8\) OPEN.** This gives an unfiltered-in-the-lifts signed lower on the same true early-readable small packet and the two private long packets. It does **not** give excess over the correct complete conditional model: the leading bias is exactly its fixed-CM fourth correlation.

## 1. Four true primitive digits share an exact Hensel centre

Use the [two complementary genuine translations](https://github.com/Su-long-ai/math/blob/e5f4c82b4a0d00bb4cc7ca492738fc9fabe11088/notes/support-cm-complements-paid-small-and-private-long-packets.md). At an actual ordinary \(p\) use the same exact integer \(s\), \(X=x/s,Y=y/s\), the true four-root early polynomials \(\Phi(s,x),\Phi(s,y)\) and the two actual integers \(K_{t_1},K_{t_2}\). Write \(f(Z)=Z^3-Z\) and \(M_E=L_2(X),M_F=L_2(Y)\). Impose the unit chart where \(X,Y,M_E,M_F\) and the addition abscissae are finite and nonbranch and \(X-Y\ne0\bmod p\). This costs no new power: the branch tests are fixed actual numerator polynomials. For example any addition branch at \(0,1,-1\) implies \(F_{X,Y}(c)=0\bmod p\) for that \(c\); its exact-zero original pairs cost \(Ln^4\) by a fixed-source finite abscissa receiver (equivalently translating by rational two-torsion). The remaining pair-dependent primes are boundedly many. One may also use the previously verified small-order screen for the two original points and the addition points. All pair gates are imposed after the symmetric sign Cauchy with the same small relative reciprocal removal.

For a fixed agreed quadratic-sign actual \((E,F)\) at \(p\), choose one unit twist \(d\) with that Legendre sign and actual lifts of the points modulo \(p^2\) in \(d y^2=f(x)\); the ordinary branch roots lift by Hensel because the square roots of \(f(X)/d,f(Y)/d\) are units. Choose the local signs. Write \(A=P_F+P_E,\ B=P_F-P_E\). They have distinct reductions of their abscissae, and the two Hensel roots \(a_*,b_*\bmod p^2\) of \(K_t\) are exactly those abscissae in some order. With the order \(A,B\) define the lift coordinates
\[
                   t_1=a_*+p u,\qquad t_2=b_*+p v .
\]
At \(u=v=0\bmod p\), all four original polynomials
\[
                   K_{t_1},\ K_{t_2},\ \Phi(s,x),\ \Phi(s,y)
\]
vanish modulo \(p^2\): the first two by construction, and the latter from the chord group-law identities \(A-B=2P_E,\ A+B=2P_F\) in the smooth twist, with unit denominators on the chart. Thus their first divided digits are **homogeneous** linear forms in \(u,v\bmod p\); there is no ignored phase translation or constant.

Let \(U_A,U_B,U_{2E},U_{2F}\) be the nonzero ordinates in the common twist of \(A,B,2P_E,2P_F\). By the invariant differential (a fixed twist scalar cancels),
\[
    dM_E=U_{2E}(du/U_A-dv/U_B),\qquad
    dM_F=U_{2F}(du/U_A+dv/U_B).
\]
The two addition abscissae of \(A,B\) are themselves distinct: equality of the abscissae of \(A+B\) and \(A-B\) would force \(2A=0\) or \(2B=0\), already removed. The derivatives in \(Z\) of \(F_{a_*,b_*}(Z)\) at \(M_E,M_F\) multiply to a negative nonzero square. Implicit differentiation shows that the linear forms for \(\Phi(s,x)/p,\Phi(s,y)/p\) are \(-dM_E,-dM_F\) multiplied by those two derivatives and by their respective known denominator squares. Similarly the two \(K_t\)-derivatives at the simple roots multiply to a negative square. The two signs therefore cancel in the product. These formulas prove all four forms have pairwise different directions, including in the nonsplit physical twist. In particular each of the four labels can legitimately be required to be a unit at this *actual same prime*. A prescribed collection of their four signs has the usual constant-density conclusion (see §2), but the signed theorem below imposes no such sign filter.

## 2. Exact complete conditional correlation and split unary phase

Write \(\chi=\chi_p\), extended by \(0\) on zero. For \(p\equiv1\bmod4\) choose a quartic character \(\eta_p\) with square \(\chi_p\). The fixed calibration quartic factor and the two unary terms give
\[
 G_p=\eta_p(f(t_1)f(t_2))\,\eta_p(f(M_E))\,\eta_p(f(M_F)).
\]
On the live complementary cell this is real \(\pm1\): each argument is \(d\) times an ordinate square, and the common \(d\) occurs four times. Equivalently \(G_p=\chi(U_A U_B U_{2E} U_{2F})\), independent of the signs chosen in the twist. In the lift count set \(u=U_A U,\ v=U_B V\). By the four derivatives just computed the product of the four ordinary quadratic primitive digits becomes
\[
     G_p\,\chi\!\left(UV(U^2-V^2)\right).
\]
The exact complete average over \(u,v\in\mathbb F_p\), conditional on either fixed complementary assignment at the previous digit, is consequently
\[
 \mathbb E\,\chi\!\left(\frac{K_{t_1}}p\right)
            \chi\!\left(\frac{K_{t_2}}p\right)
            \chi\!\left(\frac{\Phi(s,x)}p\right)
            \chi\!\left(\frac{\Phi(s,y)}p\right)
          = G_p\,\frac{p-1}{p^2}J_p,\qquad
             J_p=\sum_{z\in\mathbb F_p}\chi_p(z^3-z).                 \tag{2}
\]
Indeed the terms \(U=0\) vanish; put \(z=V/U\) in the rest and use \(\chi(-1)=1\). Swapping the two complementary assignments has the same result. At inert \(p\equiv3\bmod4\) the analogous complete fourfold correlation is zero by oddness of the cubic character sum, independent of its harmless scalar.

For clarity the size of this baseline requires no distribution theorem on moving fields. On \(p\equiv1\bmod4\), substituting \(w=z^2\) gives
\(J_p=J(\eta_p,\chi_p)+J(\overline{\eta_p},\chi_p)\) with the ordinary Jacobi sums. The first Jacobi sum is a Gaussian integer of absolute value \(\sqrt p\) by the Gauss-sum identity, and the second is its conjugate. Thus \(J_p=2a\), where \(p=a^2+b^2\). In a fixed dyad, the number of primes for which \(|a|<p^{1/2-\lambda}\) is \(O_\lambda(P^{1-\lambda})\) by counting integer lattice pairs, negligible against the prime number theorem in the progression \(1\bmod4\). The same conclusion holds for the other coordinate if desired. On the remaining split bank \(|J_p|\gg p^{1/2-\lambda}\).

The four primitive signs are not independent at order \(p^{-1/2}\). All proper nontrivial unconditional sub-correlations are zero: a pair of distinct directions is a bijective linear map, and an odd-size subproduct cancels under multiplying both lift coordinates by a nonsquare. Removing the union of four kernel lines changes these normalized statements by \(O(1/p)\), so any one full prescribed sign pattern costs only a constant probability. Formula (2), however, provides a genuinely nonzero **signed**, unfiltered lift average after the known split gauge \(\overline{G_p}\operatorname{sgn}(J_p)\).

## 3. Compose with the real early-name and private-long packet suppliers

In the [joint positive extraction](https://github.com/Su-long-ai/math/blob/e5f4c82b4a0d00bb4cc7ca492738fc9fabe11088/notes/support-cm-complements-paid-small-and-private-long-packets.md#2-positive-joint-stock-not-an-intersection-of-independently-selected-subgraphs) choose the \(Q\)-bank from the above split primes in its small dyad, \(Q\asymp n^\beta\); this still has positive-density size. The two private \(R_i\) banks can stay as before. Sum the actual weighted physical pair-packet incidences, but at each \(p\mid Q\) insert the four-product **with** its split gauge \(\overline{G_p}\operatorname{sgn}(J_p)\). Outside a complementary assignment the kernel is zero; inside it there is no primitive sign trimming. The zero extensions already suppress all nonunit first digits, including \(v_p(K_{t_i})>1\) or \(v_p(\Phi)>1\). Thus this is the actual primitive \(p^2\) statistic with the specified complementary projector, not an arc-filter lower fed to an untrimmed norm. Its unary pieces depend on the two physical rows separately and on the common calibrations, not on a hidden selected lift.

For a given live \(Q,R_1,R_2\) the lift average factors over CRT. At \(p\mid Q\) the two complementary root assignments cost \(2/p^2\), and their common signed mean is at least \(c p^{-1/2-\lambda}\) by (2). At \(R_i\) use the actual valuation-one/opposite-unit event unchanged. In the interval sample for the two common calibrations enlarge the fixed power \(B\) so the relative uniform residue error \(O((Q R_1 R_2)^2/B)\) is \(o(Q^{-1/2-\lambda})\), not just \(o(1)\); this controls cancellation relative to the small signed mean. Then a single global choice of \(t_1,t_2\) has gauged signed sum
\[
                             \gg T\,n^{-(3/2+\lambda)\beta}/L .
\]
The original nonnegative weights and real pair projection are untouched, and the prime count is on the same chosen pair of calibrations. Choose \((3/2+\lambda)\beta<\delta\) to keep this stock above \(n^5\) with fixed slack. The two \(\Phi\)'s are independently early-readable from the two true four-root shores, and the surviving nonzero signed terms have valuation one in both. No actual late long-packet names are paid.

The signed fourth moment computed here is **already the correct field-conditioned baseline**. To derive a genuine fifth-power scalar theorem would require a signed surplus beyond (2), or a stronger terminal with a lower on these same original weights. A claim that “four primitive nonprincipal factors should cancel” on this complementary physical chart is incorrect.

[Exact finite regression](../experiments/check_support_cm_complement_four_digit_trace.js) uses the actual integer calibrations and all \(p^2\) digit pairs in each checked cell. It verifies the common Hensel centre, four distinct tangent directions, gauge separation and the exact fourth correlation in physical split and nonsplit twists, as well as exact zero on inert primes.

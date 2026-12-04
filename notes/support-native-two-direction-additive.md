# A fixed two-direction additive residual on four genuinely native words

Use the [four same-old-prime native recuts](original-four-native-recuts-and-denominator.md), with horizontal and vertical within-row chord conventions and their actual reversals. This gives an old-additive-Haar power upper for the **fixed** residual \(\lambda H_h+\mu H_v\) with both coefficients nonzero, without a row-adaptive choice of orientation, any extra label, or a third cut at a level not divisible by the old prime. It works on the same thick original p,t rosters, with any fixed old Mellin character and unchanged weights. The accompanying full four-word compound also has separately prescribable additive and Mellin angles at the same old prime and one typical additive frequency. This is dispersion and an averaged upper, not the old coherent signed lower or a solution of the scalar eighth.

## 1. The combined genuine additive word and its poles

Write an actual original row \(x,a,b,c\), with raw gaps
\[
 U=x-a,\quad V=x-b,\quad d=x-a-b+c,\quad
 W=U-d=b-c,\quad Z=V-d=a-c,\quad
 G_U=f(x)-f(a),\quad G_V=f(x)-f(b).
\]
Use the original ambient signed raw and score isolation at \(p\mid t\). In the second row use a prime on each notation and \(\Delta\) for first minus second. The two literal additive words, modulo their original unary vertical terms (in fact these terms vanish natively at \(p\mid t\)), are
\[
 H_h=\Delta G_U\left(\frac{U'}{\Delta U}+\frac{W}{\Delta W}\right),
 \qquad
 H_v=\Delta G_V\left(\frac{V'}{\Delta V}+\frac{Z}{\Delta Z}\right).
                                                               \tag{1}
\]
Their complements along the other actual chords have these same score differences, by the equal actual \(t\). Fix \(\lambda,\mu\in\mathbb F_p^\times\) and put \(J=\lambda H_h+\mu H_v\). At any fixed E each of the four extra live denominator holes costs \(Ln\) true partners (fix one raw target endpoint, read its mate from the given native gap and actual isolation, then read the opposite exact score). They are static old chart holes.

Consider bounded-degree irreducible native old-row carriers on two shores. If some true chord projection is not dominant, that shore already has \(O_D(Ln)\) actual rows by one raw-coordinate slicing on its chord image and lifting the complementary exact score. Otherwise on a geometric generic raw-gap fibre the actual chord head varies, and its score \(P_g(x)=f(x)-f(x-g)\) at a fixed nonzero gap \(g\) is a genuine quadratic in that head. Thus at equality of one gap across the two carriers, the corresponding pole of (1) has nonzero generic residue unless another gap equation also meets this divisor. For sufficiently large p the raw-gap maps are separable, so these equality poles are simple. One-sided rational gauges cannot cancel such poles, nor can an Artin–Schreier correction (nonzero pole orders divisible by p).

If \(J\) is unary on the product of the two carriers, each raw gap must therefore be algebraically dependent with at least one other gap, on both shores. This implication uses the generic fibre product over the indicated gap: equality of a second gap on the same component forces it to be constant on that component of both geometric fibres, hence algebraic over the base gap. If all four gaps lie in a single transcendence class, their bounded-degree raw image is a curve and the [true fixed-head quadratic-level receiver](support-third-cut-additive-carrier.md#3-the-one-class-case-is-truly-thin) already gives \(O_D(Ln)\) actual rows. Otherwise there are exactly two independent pairs with common pairing on the two shores.

* **Parallel \((U,W),(V,Z)\).** The defect \(d=U-W=V-Z\) is algebraic over both independent gaps, thus constant on each shore. The two constants must match or the W-pole would not coincide with the U-pole. Their residue is \(\lambda(2U-d)\Delta G_U\) along the matching U, nonzero generically. Both terms have the same sign in (1).
* **Adjacent \((U,V),(W,Z)\).** The raw difference \(h=U-V=W-Z\) is constant, and equal across the two shores. Along the U,V pole, the residue is the difference of the evaluations at the two variable true heads \(x\) of the polynomial
\[
                   \lambda U P_U(x)+\mu V P_V(x).
\]
Its quadratic/linear coefficients could both vanish only if \(\lambda U^2+\mu V^2=\lambda U^3+\mu V^3=0\). Since both gaps and both coefficients are nonzero, this forces \(U=V\), the forbidden native raw coincidence \(a=b\).
* **Crossed \((U,Z),(V,W)\).** Here \(s=U+Z=V+W=x-c\) is constant, equal across the shores, so the U and Z poles have opposite gap differences. Use the actual lower V-chord score \(f(a)-f(c)\), equal to \(G_V-t\). On the U,Z pole the residue is the difference of the evaluations of
\[
                   \lambda U P_U(x)-\mu Z P_Z(x-U).
\]
Its \(x^2\) coefficient would require \(\lambda U^2=\mu Z^2\), after which the \(x\) coefficient is \(3\lambda U^2(U+Z)=3\lambda U^2s\). This is nonzero because \(x=c\bmod p\) is forbidden on the true chart.

None is possible. Thus any supplied geometric unary realization of this **fixed** \(J\) has a thin true shore. For \(\lambda=0\) or \(\mu=0\) one cannot use the conclusion: the corresponding single \(H\) really can lose its two poles on a reciprocal \(jk=\mathrm{constant}\) carrier. That situation is bypassed here, not paid as a universally small old native product bucket.

## 2. Old additive Haar on the same weighted source

The [relative rich-surface argument](support-third-cut-old-additive-haar.md#1-a-genuinely-sparse-relative-level-set-bound-via-two-actual-surfaces) applies with \(J\) in place of \(H_3\), with no change of conductor, old weights or complete physical rows. Here are the needed checks. Outside pairs of genuine references with the same U (of mass \(\ll Ln/b\) on a b-row true roster), the relative function \(J(E,F)-J(E',F)\) is nonconstant: it has a private simple pole at target \(U=U(E)\), since \(\lambda\ne0\) and the remaining raw gaps vary there on the full native old row variety. That ambient threefold is geometrically integral by the smooth leading cubic in four raw variables, and is dominant over the three raw gap coordinates \((U,V,d)\) by the score equation in the exposed head, with generically nonzero quadratic coefficient \(3d\). Intersections of distinct bounded-degree relative level surfaces have actual mass \(O(Ln/b)\) by a nonconstant raw-coordinate slice; constant-U and nondominant chord projections are genuinely thin by the true dyadic decoder. If a mean largest relative atom \(\rho\) exceeded a fixed multiple of \((Ln/b)^{1/3}\), the same rich-surface pigeonhole produces two actual thick surfaces of weights \(\gg\rho,\rho^3\) on whose product \(J\) is unary. This is excluded by §1, with its live simple-pole conditions.

Writing \(W_B=(\sum_E w_E)^2\) and retaining any fixed bounded multiplicative phase or static complex pair decoration on the true live chart, the average over **one** shared old \(\xi\) of the corresponding \(S_4^4\) is therefore \(\ll W_B^2(Ln/b)^{1/3}\): orthogonality imposes the true relative J equality, and no multiplicative parameter is averaged. The resulting normalized rank-\(R\) correlation upper, with arbitrary mode-dependent complete-row unary gauges included, is
\[
                      L R^{1/4}(n/b)^{1/12}.
\]
Requiring \(\xi\ne0\) only costs an absolute factor. At \(R=1\) these are true whole-record gauge bounds. This is an average on the actual sparse original row stock, not a complete-field Fourier transform substituted for it.

## 3. Four native words, one residual frequency, independent angular tests

For \(\lambda=\mu=1\), on the four genuinely native \(t,-t,t,-t\) words choose additive frequencies \((2\xi,\xi,2\xi,\xi)\) in forward/reverse order and take the two Mellin reversal quotients with the same fixed \(\chi\). All four additive entries may be nonprincipal simultaneously. Their net literal additive word is \(e_p(\xi J)\), since the literal reversals give \(H_h^-=-H_h\) and \(H_v^-=-H_v\). The fixed [four-native-word identity](original-four-native-recuts-and-denominator.md) gives their net Mellin field word, up to actual true unary factors, equal to \(\chi^2(d_0/d_3)\) for the two actual diagonal score differences (or \(d_2/d_1\) for the alternative ratio); on the adopted chart \(\chi^2\) is nonprincipal. Removing these unary calibrations does not change the actual positive weights.

Exactly as in the [third-cut same-stock angular count](support-third-cut-old-additive-haar.md), one can prescribe separate cyclic arcs of the genuine additive phase (order p) and calibrated Mellin phase (order \(\operatorname{ord}(\chi^2)\)), on each edge of a fixed simple graph of true original records. In a graph monomial, if the selected additive harmonic is nonzero, apply §2 with the same Haar \(\xi\) multiplied by that nonzero exponent and the fixed corresponding Mellin power (even if it is principal). If only a Mellin power is nonzero, it is a genuinely nonprincipal power of \(\chi^2\), and the exact old Paley tensor upper of the native reversal applies. All other edges become unary after freezing the already actual other vertices. A bounded test of the complete auxiliary q-state tuple has rank at most \(q^2\) in the two undeclared shores. Bounds are thus uniform with relative averaged error
\[
                 L\left[q^{1/2}(n/b)^{1/12}+(p+n)q/b\right],
\]
suppressing fixed-graph polylogs from the exact discrete interval Fourier coefficients. For the Mellin-only term keep the known payable actual chart holes and the auxiliary state masks, not arbitrary extra static physical Schur masks. Both errors are power-small on the original sufficiently small-\(q\) thick dyads, e.g. \(7\sigma+\varepsilon_1<\delta\) and \(\beta+2\sigma+\varepsilon_1<\delta\). One common old additive frequency per prime suffices for the simultaneous patterns in the resulting weighted typical-mode comparison.

Neither this dispersion nor any of its postselected positive angular patterns gives the old linear signed lower with a static mask: such a postselection would depend on the tested mode. It concerns a **fixed, all-native four-word compound** on the original physical population, not a preferred single recut resolved under its own prescribed additive and Mellin characters.

[Independent exact regression](../experiments/support-native-two-direction-additive.py) uses all twelve directed ordered pairs of the original true \(p=30029,\ q=37,\ t=-43992485\) sixteen-root fixture, checks both native t-preserving orientations and their real reversals, the rational score/unary quotient and additive equalities, and the exact adjacent/crossed coefficient determinants \(9U^2V^2(U-V)\) and \(9U^2Z^2(U+Z)\). The finite test verifies roles and signs, not the asymptotic carrier or spectral estimate.

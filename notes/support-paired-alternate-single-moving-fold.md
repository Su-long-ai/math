# A moving single fold for the paired literal alternate scalar

**Unrestricted scalar theorem OPEN.** This supplies the original full-raw side with a fully active positive mixed signal for the **same-recut scalar** \(\mathcal A'\), which is different from the old scalar in the [previous diffuse filter](https://github.com/Su-long-ai/math/blob/af48d39dee8fcdf30f05a209d3d9c72456695027/checkpoints/original-both-native-branches-primitive-mixed-signal.md). It excludes principal and quadratic Mellin characters, on the same original weights, at the natural \(W/Q\) size. The [direct rootwise upper](https://github.com/Su-long-ai/math/blob/4cb4018564994d9edab6fb93b15a9769d143ed81/notes/support-literal-alternate-scalar-rootwise-crt.md) uses this same pair of labels but cannot absorb an arbitrary crossed-source gauge or arbitrary trimmed row mass. The two statements do not yield an unrestricted comparison.

## 1. Physical coordinates and the boundary fold

Keep the native source and target products \(C_a\times C_b\), \(C_a:f(u)-f(v)=a\), \(C_b:f(U)-f(V)=b=a-C\), \(abC\ne0\). Work in characteristic zero or truly good large characteristic, excluding the finitely many \(a,b\) for which a cubic chord curve has a singular finite point. The cubic is \(f(t)=t^3+\kappa t\). Use source \(E=(x,y;X,Y)\) and four actual crossed gaps
\[
 a_0=x-u,\quad b_0=y-v,\quad c_0=X-U,\quad d_0=Y-V .
\]
The subscripts distinguish them from the two actual native scores. Put
\[
 A=a_0-c_0,\quad B=b_0-d_0,\quad
 S=f(x)-f(X),\quad C'=S+f(U)-f(u).
\]
Exact \(C\) implies also \(C'=f(y)-f(Y)+f(V)-f(v)\). The two literal observations obey
\[
 H=C'\left(c_0/A+b_0/B\right),\qquad
 R=\mathcal A'/H=A^2B^2 b_0d_0.                              \tag{1}
\]
Use the rational chart \((H,R)\) near \(H\ne0\); later the literal pair is \((H,\mathcal A')=(H,RH)\).

On \(b_0=0\) choose the actual branch \(u=x,v=y\), so \(a_0=0\) and \(H=f(X)-f(U)\). Pick a critical point \(U_0\) of \(f\), and let \(V_i\) be the three mates satisfying \(f(V_i)=f(U_0)-b\). For nonpure \(f\) the excluded critical-score values ensure \(V_i\) are distinct noncritical mates; in the pure case \(U_0=0\) and \(b\ne0\) ensure this too. On a genuine generic source the three \(d_i=Y-V_i\), \(c=X-U_0\), and \(h_0=f(X)-f(U_0)\) are all nonzero. Thus \(R\) is a local coordinate in the \(b_0\) direction since its first derivative is \(c^2d_i^3\). In the other coordinate \(U\), the expansion is
\[
 H(U,R)=f(X)-f(U)+R\,J_i(U)+O(R^2),\qquad
 J_i(U)=\frac{-f'(y)+(f(X)-f(U))\big(\rho/(X-U)+1/(Y-V_i(U))\big)}
                   {(X-U)^2(Y-V_i(U))^3},
 \quad \rho=f'(y)/f'(x).
                                                               \tag{2}
\]
Indeed \(a_0=\rho b_0+O(b_0^2)\), and \((a_0b_0-c_0d_0)/(AB)=-1-a_0/c_0-b_0/d_0+O(b_0^2)\). This proves (2) with its actual signs. Dominance and generic finite degree of (1) already follow because \(R\) is a local coordinate and the restriction of \(H\) along \(b_0=0,u=x\) is nonconstant.

For \(\kappa\ne0\), \(f''(U_0)\ne0\), so each selected point is a simple fold. The slopes \(J_i(U_0)\) are distinct and nonzero generically: the leading term as the true source \(x\) goes to infinity on its chord is \(-f'(y)/(c^2d_i^3)\); \(\rho\) stays bounded, and \(d_i^3\ne d_j^3\) for generic \(Y\). Thus the three critical-value graphs through \((h_0,0)\) separate for nonzero \(R\).

For \(\kappa=0\), at \(U_0=0\) each ramification starts with \(-U^3\). Along \(V_i(U)\) the derivative at zero is zero, and
\[
                   J_i'(0)=d_i^{-3}\left(-2f'(y)/X^3+3\rho/X+2/d_i\right)
\]
is nonzero generically by the same source infinity test. Over \(R=\tau^2\), the critical equation \(H_U=-3U^2+R J_i'(0)+\cdots\) gives two simple critical points \(U=\pm\tau\sqrt{J_i'(0)/3}+O(\tau^2)\). Their \(H\) values are distinct because their order-\(\tau^3\) terms are nonzero opposites; across different \(i\) their order-\(\tau^2\) terms \(J_i(0)\) already differ. This is an algebraic Puiseux check of geometric simple folds at nonzero \(R\), not an assertion that cubic inertia itself is a transposition.

## 2. No other nonvertical ramification at these branches

It suffices to inspect every point where \(R\to0,\ H\to h_0\) on a proper compactification: the finite/completed branches constructed in §1 are distinct, and all other nearby contributions will be unramified there except possibly along the vertical boundary \(R=0\).

**Other genuine \(b_0=0,d_0=0\) components.** With \(b_0=0\), the variable \(u\) is one of the roots of \(f(u)=f(x)\). If \(u\ne x\), putting \(a_0=x-u\), the equation \(H=h_0\) for \(U\) is
\[
 (f(U)-f(X))(X-U)-h_0(a_0-X+U)=0 .
\]
As the true first source chord varies, \(a_0\) is nonconstant and moves only its constant term, so generically its roots in \(U\) are all simple. At finitely many \(V\)-critical values of \(U\), the resulting \(H\) tends to zero as \(a_0\to\infty\), and hence does not identically equal \(h_0\). On the \(u=x\) branch the only other critical outputs along \(C_b\) are the other \(U\)-critical value and the \(V\)-critical values; all miss \(h_0\) by the same critical-score exclusions.

For \(d_0=0\) the constant mate \(U\) satisfies \(f(U)=f(X)\). If \(U=X\), the restriction is \(H=f(x)-f(u)\) and its \(u\)- or \(v\)-critical values avoid \(h_0\) generically as \(x\) varies. If \(U\ne X\), put \(c_0=X-U\ne0\); the equation is
\[
 a_0^2(3x^2-3xa_0+a_0^2+\kappa)-h_0(a_0-c_0)=0 .
\]
It has two small distinct roots with \(a_0 x\to\pm\sqrt{-h_0c_0/3}\), and two long distinct roots with \(a_0/x\) the roots of \(\zeta^2-3\zeta+3=0\), as \(x\to\infty\). Thus it is generically separable in the \(u\) direction. At a fixed \(v\)-critical value, \(u\) is bounded in this limit and \(H\) has a pole as \(x\to\infty\), so cannot be identically \(h_0\). The case \(c_0=0\) above does not require this quartic limit. Since \(R\) is a submersion at the ordinary points considered, simplicity in \(H\) along the boundary excludes any other horizontal branch through the given point.

**Finite indeterminacies of the denominator.** The map \(F\mapsto(u-U,v-V)\) is dominant and generically finite separable: on the two independent nonlinear chords their tangent directions vary and are generically different. The source \((x-X,y-Y)\) moves dominantly as well. Hence at all the finitely many intersections \(A=B=0\) on a generic source, \(A,B\) are local coordinates. Single-denominator components used below are also generically smooth at the relevant fixed places; for fixed ordinary \(u,U\) the old two mate maps are étale when neither actual mate is critical, guaranteed by a generic source guard.

At \(A=0,B\ne0\), finite \(H\) requires \(C'=0\), i.e. the fixed-gap cubic difference with \(u=x,U=X\) or the reflected two heads \(u=-X,U=-x\). It is simple along this \(A=0\) component: the derivative of the cubic difference is a nonzero multiple of \((x-X)(x+X)\). Near the reflected point \(c_0\ne0\) and \(b_0,d_0\) are units generically. Solve the equation \(H=h\) for the transverse \(u\)-parameter with \(A\) kept as coordinate, by its nonzero derivative in that \(u\)-parameter after multiplication by \(A\). Then \(R\) is \(A^2\) times a unit for every \(h\) near \(h_0\), a purely vertical tame ramification. Near \(u=x,U=X\), \(c_0\) vanishes simply along \(A=0\), so with local parameter \(s=u-x\) the same equation solves \(A=s^2\) times a unit for every such \(h\), because \(h_0\ne0\). If one of \(b_0,d_0\) vanishes there, it contributes one further simple \(s\)-factor by the actual unramified mate map; simultaneous vanishing would be \(B=0\). Again \(R=s^e\) times a unit depending on \(h\), and only \(R=0\) ramifies. The \(B=0,A\ne0\) case is symmetric for the finite \(H\) calculation by using \(C'=f(y)-f(Y)+f(V)-f(v)\); the factor \(b_0d_0\) either is a unit or contributes its two simple factors near the ordinary common tail.

At \(A=B=0\) with \(C'\ne0\), both \(c_0,b_0\) are units. Finite \(H\) requires same order for \(A,B\) and unique cancellation \(B/A\to-b_0/c_0\). Solve \(hA=C'(c_0+b_0/(B/A))\) for this ratio. Its derivative is a unit at the cancellation, so \(R\) is \(A^4\) times a unit for varying \(h\) near \(h_0\). If \(A=B=C'=0\), the only generic point is \(F=E\): the two possible head pairs and two possible tail pairs from the preceding quadratic equations must recombine to the actual top score \(a\); any reflection forces \(a+b=0\) or a nongeneric \(f(x)+f(X)=0\) or \(f(y)+f(Y)=0\). At \(F=E\), \(C'\), \(c_0\), \(b_0,d_0\) all have first order. In each direction \(A=0\) and \(B=0\) their leading needed coefficients are nonzero generically, from distinct chord tangent slopes and \(f'(x)\ne f'(X)\), \(f'(y)\ne f'(Y)\). When \(A,B\) have the same order \(H\to0\). If \(A\) has larger order than \(B\), the leading term is a nonzero multiple of \(B^2/A\); finite \(h_0\ne0\) forces \(A=B^2\) times a unit. Solve for that ratio and get \(R=B^8\) times a unit. The mirror gives \(R=A^8\) times a unit. These are again purely vertical. In each monomial chart a root of the varying unit can be taken étale-locally, and the exponents are bounded and prime to all sufficiently large characteristics.

**Infinity.** If one chord's pole order dominates the other, (1) is dominated by the corresponding cubic score, with a unit bracket, so \(H\) has a pole. This includes a single infinite chord with the other finite. Otherwise both have the same pole order, and \(b_0,d_0\) have poles. For \(R\to0\) either \(A\) or \(B\) must tend to zero. They cannot both do so: at unequal infinity multipliers cancellation in one leaves a pole in the other; with coincident multiplier \(\lambda\), their difference \(B-\lambda A\) tends to the nonzero generic \(y-Y-\lambda(x-X)\). If \(A\to0\), the actual two long heads have fixed nonzero limiting gap \(u-U=x-X\); then \(C'\) has a genuine quadratic pole and \(c_0/A\) dominates \(b_0/B\), forcing \(H\to\infty\). If \(B\to0\), use the exact tail formula for \(C'\) and obtain the same result. Thus no boundary at infinity contributes a competing ramification with \((H,R)\to(h_0,0)\).

This classification is in the true product of smooth old score cubics and applies on ordinary reductions. The nonzero generic equations employed have bounded degrees, checked by explicit derivatives, generic tangent maps, or a fixed leading coefficient at the actual chord infinities. The local vertical exponents in this proof are at most eight. Exceptional affine indeterminacies have not been ignored: their monomial charts show they do not give moving branches at the selected \(h_0\).

## 3. Actual fully high-order Mellin source and its exact limitation

The folds in §1 now have one single transposition at a generic point of an isolated moving branch. Both \((H,R)\) axes move there. In the literal coordinates \((H,\mathcal A')=(H,RH)\), \(\mathcal A'\) has derivative \(h_0\ne0\) with respect to \(R\) at the chosen approach; \(H\) has nonzero initial slope by (2). The branch therefore dominates both *literal* axes and is generically away from their zero or infinity divisors. This verifies the geometric hypothesis used by the [two-axis derangement filter](https://github.com/Su-long-ai/math/blob/27af3bc906e5517147bda36573fb164452155372/notes/original-two-axis-derangement-and-mellin-envelope.md), with this new scalar instead of its old one.

There is one useful strengthening of that filter here. Smooth in the multiplicative coordinate **over its group of squares** rather than all its units. This kills both the principal and the quadratic Mellin coefficient. The coset mean of its bounded Frobenius derangement witness is still \(1+O(p^{-1/2})\) separately on squares and nonsquares of each good additive fibre: apply the same curve-wise twist argument after the tame Kummer base changes \(\mathcal A'=\lambda z^2\) in the two classes. The relevant new axis group contains the same normal group \(N\) generated by conjugates of the moving transposition. Indeed the quadratic extension is unramified at the generic branch (away from \(\mathcal A'=0,\infty\)); its subgroup is normal, and all the conjugates of that inertia survive. Arithmetic cosets of any new group containing \(N\) therefore have the same mean-one calculation. Ordinary averaging in the additive coordinate is unchanged. The resulting witness still takes \(-1+O(p^{-1/2})\) on actual good hits. Its source-uniform coefficient envelope can only shrink when these two Mellin types are removed, so it remains \(O(p)\).

On the genuine full-raw inverse branch transport it across each common old prime \(p\mid Q\) just as in the original diffuse filter. All guards are bounded-degree genuine source/target equations on the actual native geometry: the nonzero source guards cost \(O(p^2)\) on the whole four-root score slice, or \(O(p)\) per ordinary native co-bin; exceptional \(a,b\) values are finite; the bad output curves have \(O(p)\) raw preimages per fixed good source. The genuine \(B^k m_C/Q^3\) caps and the original opposite weights pay these at the scale of the **bounded witness pairing**, not by subtracting a much larger error from a signed upper. Exact repeated and zero-lag rows are priced separately as in the old stock. There is one common \(\xi,\chi\) at all primes, with \(\xi_p\ne0,\ {\rm ord}(\chi_p)>2\), whose source-only-gauged original sum is \(\gg W/(C_0^kQ)\). The source does not see its target before choosing a gauge.

This is a natural-scale sign on the current true stock. The same-recut upper on the *untrimmed root-product* tracks \(\mathcal D_{Q;\varphi}\) and permits only truly root-factorizable inputs, whereas this lower allows an arbitrary crossed-source gauge and comes after an actual raw co-refit. Neither that gauge transfer nor \(\mathcal D_{Q;\varphi}\ll T/Q^3\) is asserted here. Even with both, the expected comparison is at the natural scale, not a contradiction without a further excess-dependent argument.

# Fixed real anchors pay a heavy one-port derivative pair

**Result.** In the genuine root-private, exact-level and fixed exact score-displacement strip of [main 2c8b5453](https://github.com/Su-long-ai/math/commit/2c8b5453f738e8c4e3fd71748811a73dbff9153a), fix a center port and its derivative value. Reading **any one physical endpoint from each of the two target ports** leaves \(O(1)\) residue completions of both directed target chords, including mixed endpoint roles. The true fixed exact score displacement then gives divisor-many lifts of their complementary roots. In particular an arbitrary subpower-sized supplied menu of **one partial exact signed score difference across the two target ports** pays the entire corresponding one-port derivative fibre. No source of that menu is claimed.

This is not the companion-derivative placement inference ruled out by [C01 74eda797](https://github.com/Su-long-ai/math/commit/74eda797c1359864a7a95b3c43c19d2d4b5add31). It is a positive integer count on precisely the same ordered pair with its original \(h,U\), using no extra signed lower or extra character.

## 1. One endpoint frozen, on either role

Work at a good prime \(q>3,\ q\equiv2\bmod3\) with \(f(z)=z^3+\kappa z\); coefficients are units where needed after the usual depression. All displayed formulas are over \(\mathbf F_q\) or its algebraic closure. Take one fixed actual source chord \(c=(x,y)\) with \(j=x-y\), \(G=f(x)-f(y)\) both nonzero. Use the actual one-port \((\zeta,\theta)\) of [the integrator's curve note](https://github.com/Su-long-ai/math/blob/2c8b5453f738e8c4e3fd71748811a73dbff9153a/notes/integrator-two-port-voltage-phase-label-curve.md). For a directed target chord \((a,v)\), \(r=a-v,\ D=f(a)-f(v)\), these are
\[
 \zeta=\frac{r(G-D)}{j-r},\qquad
 \theta=\frac{(f(a)-f(x))(j^2R(a,v)-Gr)}
 {Gj[(a-x)R(v,y)-(v-y)R(a,x)]},\qquad
 R(z,u)=z^2+zu+u^2+\kappa .
\tag{1}
\]
All terms counted below are live and signed-clean in physical roots and scores; in particular no target root equals either signed source endpoint.

**Freeze the first endpoint \(a\).** With \(v\) varying, \(\zeta=-v^3+jv^2+O(v)\) has one pole of order three at infinity and one simple pole at \(v=a-j\), because
\[
 f(a)-f(a-j)-G=3j(a-x)(a+y)\ne0.
\]
The phase \(\theta\) has degree at most 2 as a function of \(v\). It is nonconstant apart from at most two possible first anchors \(a\): equality of the linear coefficients of the two monic quadratic polynomials in its ratio already forces
\[
 (a-y+G/j^2)(a-x)+R(a,x)=0,
\]
a quadratic with leading coefficient 2. This requires \(f(a)-f(x)\ne0\) and \(a\ne x\), both given by the live signed clean chart. These at most two anchor residues each label at most one leaf on a root-private signed-injective strip, hence at most two starting or ending pairs for a fixed exact displacement.

Outside them the map \(v\mapsto(\zeta,\theta)\) is birational onto its image. Indeed the common subfield degree divides \(\deg\zeta=4\) and the nonconstant \(\deg\theta\le2\). A degree-two quotient would factor \(\zeta\) into two degree-two maps, and the multiplicative pole order would then be \(1,2\), or \(4\), not \(3\).

**Freeze the second endpoint \(v\).** With \(a\) varying, \(\zeta=a^3+ja^2+O(a)\) has order three at infinity and a simple pole at \(a=v+j\), by the analogous identity
\[
 f(v+j)-f(v)-G=3j(v-y)(v+x)\ne0.
\]
The phase \(\theta\) now has degree at most 5, has a pole of **exact** order three at infinity by the degree-five numerator and degree-two denominator, and is regular at \(a=v+j\). In fact the bracket in its denominator there is
\[
 -3j(v-y)(v+x)\ne0 .
\]
Hence the joint map is again birational. A degree-two common quotient is excluded by the same order-three argument. A degree-four common quotient would make \(\theta\) a Möbius function of \(\zeta\) (since its degree is \(\le5\)), and its pole at infinity would force that Möbius function to be affine. It would then have a finite pole at \(a=v+j\), contradiction. No phase-critical anchor exclusion is needed on this role.

## 2. Same-source discrete derivatives and the mixed pole rigidity

Suppose \(F_c(d')F_c(d)^{-1}=(b,m)\) with \(F_c=(\zeta,\theta)\). Let \(z\) be the variable endpoint of \(d\), \(z'\) that of \(d'\). On the frozen-anchor residue chart a positive-dimensional derivative fibre requires the two label image curves to coincide under \((Z,Q)\mapsto (Z+b,mQ)\). The preceding birationality gives an isomorphism of their normalized \(\mathbf P^1\)'s. The distinct pole orders of \(Z=\zeta\) force the isomorphism to be \(z'\!=\alpha z+\gamma\), mapping the order-three pole at infinity and the unique simple pole respectively.

To compare its quadratic coefficient, put \(\epsilon=-1\) if the first endpoint \(a\) is frozen (the variable is \(v\)), and \(\epsilon=+1\) if the second endpoint \(v\) is frozen (the variable is \(a\)); write \(b_0\) for the fixed endpoint. Then \(\zeta=\epsilon z^3+jz^2+O(z)\), and its finite pole is \(z_0=b_0+\epsilon j\). Subscripts 1,2 denote the two compared curves. Cubic leading and quadratic coefficients give
\[
\alpha^3=\epsilon_1/\epsilon_2,\qquad
\alpha^2(3\epsilon_2\gamma+j)=j,\qquad
\gamma=b_{0,2}+\epsilon_2j-\alpha(b_{0,1}+\epsilon_1j).
\]
Equivalently,
\[
\boxed{\quad 3b_{0,2}+4\epsilon_2j
=\alpha(3b_{0,1}+4\epsilon_1j).\quad}
\tag{2}
\]
Both anchors and \(j\) really lie in \(\mathbf F_q\). If the two brackets are nonzero then \(\alpha\in\mathbf F_q\), whose only cube roots of \(+1\) and \(-1\) are \(+1\) and \(-1\), respectively. Thus (2) forces equal frozen anchors in the same role or opposite frozen anchors in the mixed role. If one bracket vanishes, both do, and the same two conclusions follow without any claim that \(\alpha\) is rational. Either case violates genuine signed root privacy across the two leaves. This avoids trying to discard non-base-field \(\alpha\) without checking the two-zero case.

Thus the live intersection is zero-dimensional. The cleared voltage equation has total degree at most 5; the cleared phase equation has total degree at most 4 for two first-role anchors, and at most 7 in all cases. Denominator components do not contain live points. Bézout therefore gives at most 20 ordered active residue completions in the first/first role and 35 in any role. One may allow a bounded physical role menu before applying the same estimate. This is a specific same-source strengthening of the generic affine-alignment argument: it removes the ordinary pole-cancellation and birational exceptional hypotheses on signed-clean second anchors and treats both mixed endpoint roles.

## 3. True exact carry and supplied partial score increments

Write the two real records, in one fixed physical role convention, as \((a,v;z,w)\) and \((a',v';z',w')\), with upper and lower score respectively \(P(a)+P(z)\) and \(P(v)+P(w)\). Here \(P\) denotes the single original fixed cubic after the usual affine change of integral coordinates; use the original exact scores in the following equations. They have a common exact integer level \(h\) and upper score displacement \(U\). The active residue solutions from §2 lift uniquely when using the genuine signed root mask of the strip. With the four active roots now read, the two complementary differences are exactly
\[
P(z')-P(z)=U-[P(a')-P(a)],\qquad
P(w')-P(w)=U-[P(v')-P(v)].
\tag{3}
\]
They are nonzero by the signed score injection and physical root privacy. A nonzero polynomial-height fixed binary cubic difference has \(M^{o(1)}\) physical solutions: the integer difference of roots divides the score difference, and for each nonzero root difference the remaining cubic difference is a quadratic equation in one root. Thus after reading the two actual anchors, counting both (3) and the original flags gives \(M^{o(1)}\) full pair completions.

If instead a deterministic menu of \(J\) values is supplied for \(P(b_{0,2})-P(b_{0,1})\), for any of the four physical anchor roles, the same divisor argument gives at most \(JM^{o(1)}\) pairs of actual anchor roots. The total derivative fibre satisfying that menu is therefore at most \(JM^{o(1)}\), plus \(O(1)\) exceptional first-role anchor leaves at fixed displacement. For depressed odd score one may equally use \(P(b_{0,2})+P(b_{0,1})\), writing the sum as a difference with the signed partner; zero is excluded by genuine signed score injection. The menu must be supplied before examining the unknown anchor values. A menu made by collecting all realized increments gives no saving.

This is not a criterion that forces a histogram of score increments to be small. [The two-center residue obstruction](support-native-one-port-derivative-residue-no-go.md) is compatible with this fixed-anchor theorem. Its models already realize arbitrarily many distinct anchors and deliberately do not impose the two characteristic-zero equalities needed for (3). The genuinely open gate is concentration or some other power-saving bound on the same exact ordered pairs without an increment menu.

The [regression](../experiments/check_support_native_one_port_fixed_anchor_completion.js) checked 1,447,238 actual prime-field comparisons across pure/nonpure cubics and all four role combinations (maximum observed fixed-anchor fibre seven), and independently checks (3) on a true eight-root ordered pair at \(q=743\), \(h=212498\), \(U=-1058933\), both directed nonzero companion differences. The finite sweep only checks arithmetic and scope; the constants follow from the argument above.

# Several tilted native packets recover all eight roots of the same actual pair

Follow-on to [the original multi-prime positive theorem](https://github.com/Su-long-ai/math/blob/8c2d6b9f948ecf48aa6541ffe7c72c44b490cef8/notes/support-native-global-marks.md), [single-direction over-height CRT](https://github.com/Su-long-ai/math/blob/c6a1f54821cc8c85823be297de27c5b036685d00/notes/support-native-multivalue-crt.md), and the [all-singular tangent-tube theorem](https://github.com/Su-long-ai/math/blob/c5712804ad5ebe3f84c90f462e9cad4cc1c28182/notes/support-horizontal-tangent-tube-psd.md). This is a **same-record positive supplier and decoder**. Given a bounded collection of fixed finite direction/test labels and their actual polynomial-size prime names, it recovers all eight roots up to swapping the two original rows at the supplied exact old \(t\). It does **not** bound how many name packets occur or prove the unrestricted scalar eighth moment. The transformed statistic is typed explicitly below and is not an old B09 cofactor.

## 1. The shifted distinguished-line spectral variant

The all-singular theorem still applies to a bounded-degree geometrically integral surface depending positively on \(G\), with \(\deg_J,\deg_K\ge2\), containing the line \(\{K=K_0,G=G_0\}\) for arbitrary fixed field constants \(K_0,G_0\), not necessarily zero raw gap. Only the formal Puiseux branch supplier changes. The generic row-integrality, tangent discriminant/transversality, diagonal-tube component argument, geometric-component fixed-point kernel and PSD least-eigenvalue estimate are the same for the literal equation \(B_h=0\) in these coordinates.

Indeed for source \((j,k,g)\) the restriction of its neighbour equation to the distinguished line is affine in \(J\), with coefficient
\[
 D_E=(G_0-g)K_0-h(K_0-k).
\]
This is nonzero generically as a function on the carrier. The rational boundary coordinate
\[
 a(E)=j\big[(G_0-g)k-h(K_0-k)\big]/D_E
\]
is nonconstant: otherwise \(F\) divides a nonzero polynomial of degree at most one in \(J\), contrary to \(\deg_JF\ge2\). It is separable in the same large-characteristic range by bounded-degree pole order. Two independent generic endpoints therefore have distinct \(a,b\).

In the local branch introduce \(\ell=K_0(G-G_0)-h(K-K_0)\). When \(K_0\ne0\), for all but \(O_D(1)\) test values \(h\), its order at a generic normalized branch equals the minimum of the two positive orders of \(K-K_0,G-G_0\): cancellation would require \(h\) to be precisely the constant leading-coefficient ratio for that branch. At \(K_0=0\) use \(\ell=-hK\), regardless of the order of \(G-G_0\). Write \(\ell=u^e\) on both outer curves with a common bounded tame denominator exponent \(e\), first choosing the same geometric Puiseux branch in the two copies of the endpoint cover. The affine coordinate \(J\) of the boundary is now the coefficient parameter over which one chooses this finite cover, and the outer equations solve \(J\) using \(D_E\ne0\). This is the same bounded finite étale coefficient construction over the constant-\(J\) function field as in the all-singular proof, now applying the invertible linear coordinate change \((J,K,G)\mapsto(J,\ell,G-G_0)\), and keeping either geometric local branch with the prescribed boundary in the limit. Both ends use the same arithmetic cover evaluated at \(a(E),a(F)\).

The middle difference is exactly
\[
 B_h(Z,W)=(J_W-J_Z)(\ell_W-\ell_Z)
       +(G_W-G_Z)\big[J_W(K_W-K_0)-J_Z(K_Z-K_0)\big].
\]
After substituting the second parameter \(v=u\Omega\) and dividing by \(u^e\), the second term has positive \(u\)-order: when \(K_0\ne0\) each factor has order at least \(e\), and when \(K_0=0\) the bracket has order at least \(e\) while the \(G\) difference has positive order. The initial equation is \((b-a)(\Omega^e-1)=0\), giving the same simple root \(\Omega=1\). The resulting branch is live: \(J_W-J_Z\) is a unit at the limit; if the other gap difference vanished identically then \(B_h=0\) would imply \(G_W=G_Z\) since the common \(K\) is not identically zero. This would make the two independent generic projected neighbour curves in \((K,G)\) share a component, hence coincide, inconsistent with dominance of that projection and each source lying in its own neighbour curve. Other unit restrictions hold at generic points of the outer curves.

In the generic diagonal endpoint deformation \(F=E+s\eta+O(s^2)\), choose both endpoint covers with the same specialization; set \(v=u(1+sT)\). After dividing the middle equation by \(u^e s^2\) the first term at \(u=s=0\) is \(a_1 eT\), \(a_1=\partial_\eta a(E)\ne0\). The residual term is also divisible by \(s^2\) (both factors are differences sharing the same branch at \(s=0\)) and retains the strictly higher \(u\)-order just shown. Thus the same formal branch specializes to the same smooth strict tangent tube. Its geometric uniqueness and the simultaneous arithmetic deck action yield the same PSD Frobenius count. This gives degree \(q+O_D(\sqrt q)\) and least eigenvalue \(\ge-O_D(q^{5/6})\) on the same good open. All coefficient conditions and exceptional \(h\)'s have bounded complexity in degree, uniformly also in \(K_0,G_0\). No new geometric assertion for a prescribed singleton \(h\) is assumed.

## 2. One family whose exact directions determine the two actual four-root rows

Choose finitely many distinct positive integers \(c\) in advance and a height-polynomial positive integer \(D_{\rm sh}\) bigger than every possible raw \(|K|\). For each direction \(c\), apply to each actual row the rational port
\[
 \widehat J=1/(J+c),\qquad \widehat K=K+D_{\rm sh} c^3,\qquad
 \widehat G=(G-t)/(J+c).
\]
This is a chart bijection over good primes and in characteristic zero on unit denominators. Exact \(J=-c\) for a fixed \(c\) costs at most \(M^{o(1)}n\) original rows: choose the actual head at that fixed gap, then the complementary nonzero score has divisor-many lifts. Delete all these finitely many exact poles once. \(\widehat K\ne0\) exactly by choice of \(D_{\rm sh}\). The old raw gaps were nonzero and can also stay units at every accepted prime. For each direction the finite-field tested statistic is exactly
\[
             \widehat H(c)=\frac{\Delta\widehat G\,\Delta(\widehat J\widehat K)}
                                   {\Delta\widehat J\,\Delta\widehat K}.
\]
On any genuine marked pair both original gap differences are nonzero modulo \(q\), by \(\Delta\widehat J=-\Delta J/[(J+c)(J'+c)]\) and \(\Delta\widehat K=\Delta K\).

For an actual pair with all these differences and \(\Delta G\) nonzero, put
\[
 r=\Delta K/\Delta J,\quad v=\Delta G/\Delta J,\quad
 b=K-rJ,\quad a=G-t-vJ .
\]
Then the two original rows both obey exactly \(K=rJ+b,\ G-t=vJ+a\). Consequently
\[
 \widehat G=v+(a-vc)/(J+c),\quad
 \widehat J\widehat K=r+(b+D_{\rm sh}c^3-rc)/(J+c),\quad
 \widehat H(c)=\frac{(vc-a)(b+D_{\rm sh}c^3-rc)}{r(c+J)(c+J')}.                \tag{1}
\]
Neither pole cancels. At \(c=-J\) the first factor is \(-(G-t)\ne0\), the second \(K+D_{\rm sh}(-J)^3\ne0\) since \(J\) is a nonzero integer and \(D_{\rm sh}>|K|\); similarly at the other row's \(J'\). The denominator is thus exactly the monic quadratic \((c+J)(c+J')\) after normalizing the numerator by \(r\). Seven distinct finite exact values uniquely determine this rational function of numerator degree four and denominator degree two: cross-multiplication of any two candidates has degree at most six. The denominator recovers unordered \(J,J'\). The normalized numerator coefficients of \(c^4,c^3,c^2,c\) are respectively
\[
             D_{\rm sh}v/r,\quad -D_{\rm sh}a/r,\quad -v,\quad a+vb/r .
\]
They recover \(r,v,a,b\) and hence both \(K,G\). In the original one-sign chart these two triples and the supplied \(t\) recover the ordered root pair at each row by its exact gap and directed score. This does not require a pre-exposed head but does use the supplied exact level \(t\); it is not a claim to decode \(t\) itself.

## 3. The seven over-height directions hold on the same original pairs

Use the original hard fixed-\(t\) \(U^2\) product and no arbitrary signed or pair-dependent masks. Choose the physical margin and fixed carrier degree \(D_0\), then the early/later polynomial bands \([n^\alpha,n^\beta]\) and \([n^\gamma,n^\sigma]\), as in the global mark theorem. These exponents depend on the fixed excess and height range, but **not** on the sizes of the finite direction/test lists below. All transformed coordinates and fractions have explicit polynomial height uniformly over any fixed direction list after increasing the asymptotic \(n\) threshold. Choose a fixed exponent \(A\) so a CRT product \(>M^A\) reconstructs any \(\widehat H(c)\) of those heights. Choose the test values as a consecutive finite list outside the real range for all directions. With this choice, for each direction and each label the log of the absolute nonzero cleared integer for that congruence is at most \(B_0\log M\), with fixed \(B_0\) independent of the eventual finite list sizes. The polynomial envelope can absorb the fixed list sizes asymptotically. At a given direction the primes exceed the span of the consecutive test list, so a prime has at most one label. Reusing a prime at two different directions is allowed; its product is used independently at each direction, and no doubled factor is used for any one rational reconstruction.

Early: define nondeficiency for each \((c,h,q)\) as actual transformed edge density \(\gg1/q\) on the original product. If summing nondeficient mass over directions and labels has enough log weight (a fixed fraction of the available total), then the actual log-mark sum on that same product is \(\gg m L U^2\log M\), with \(m\) directions and \(L\) tests. Otherwise one fixed \((c,h)\) has a deficient dyad. Apply the ambient split cone to its transformed unit triples. Every transformed residue cell used in the light/heavy inference identifies exactly one original residue triple, because the port is a bijection on its unit domain modulo \(q\). Consequently the heavy-cell interpolation is performed in the **original integer coordinates**, as in §2 of the global marks note. The few primes losing an original vertex to a direction-specific gap or denominator divisor are averaged per row, by the divisor bound for that row's nonzero polynomial-height integer, not assumed absent. This supplies one original carrier on a fixed fraction of the original rows; it does not generate a different product for each direction.

Later: apply the earlier true bounded-degree four-head and axis cuts and per-component/ambient heavy-mass argument to the original carrier. A retained fixed-degree component transforms birationally to one containing the complete line \(\widehat K=D_{\rm sh}c^3,\widehat G=0\). Its \(\deg_{\widehat K}\ge2\) is preserved. Its \(\deg_{\widehat J}\ge2\) is preserved for all but \(O_{D_0}(1)\) directions on each component. In detail, after substituting \(G=t+v_*(J+c)\) and \(K=K_*-D_{\rm sh}c^3\), the degree in \(J+c\) over the other variables is at least the original \(J\)-degree: expand \(F\) in powers of \(J+c,G-t\) and note that distinct powers of \(v_*\) distinguish terms. The only lost degree after inversion could be a power of \(J+c\) in the substituted equation, which requires \(F(-c,K,t)\equiv0\) as a polynomial in \(K\). There are only bounded many such \(c\), since the polynomial \(F(J,K,t)\) is not identically zero on a carrier of positive \(G\)-degree. The transformed degrees and heights remain bounded/polyheight. Standard geometric coefficient exclusions cost only divisor-many more primes per component and fixed direction.

If the component mass is concentrated, apply §1's shifted-line spectral bound within each assigned component for all its good directions and all but bounded many tests at each sufficiently good prime. The light bound in **original** residues also bounds each transformed residue weight. The \(O_{D_0}(q)\) direction/label-specific excluded cells cost negligible original light mass. Every resulting lower is an actual subset of the **same assigned component product**, so the open sets need not coincide across directions or labels. Each component separately gives \(\gg m L U_i^2\log M\) total log mass once the palette sizes dominate the bounded exceptional menus.

If the component mass is diffuse, use the already disjoint light original reduction supports after deleting their intersection curves and rare bad-component mass. For each direction separately remove its extra coordinate boundary cells (\(O_{D_0}(q)\) per component) and map injectively to the transformed chart. The ambient spurious degree is \(O(q)\) there, independent of any transformed coordinate-fibre saturation. Thus the ambient min-eigenvalue lower works for all directions and all test labels on their respective retained weights, and yields \(\gg m L U_*^2\log M\) count when summed on the same original product. Concentrated components are later summed disjointly; their square-mass loss is at most the previous \(\log^4(2M)\). No common geometric chart chosen according to a particular edge is used.

Finally let \(\Xi(E,F)\) be the actual sum of \(\log q\) over that ordered pair's triples \((c,h,q)\) in the bank under consideration. For any one \(c\) its contribution is at most \(B_0 L\log M\): at each label the primes divide one explicit nonzero integer of log height at most \(B_0\log M\). If fewer than seven directions exceed the individual reconstruction threshold \(A\log M\), then
\[
                  \Xi(E,F)\le m A\log M+6 B_0 L\log M .
\]
The proved mean in the relevant product is \(\gg c_1 m L\log M\), with \(c_1>0\) depending on the **already fixed** exponent bands and height ratio, not on \(m,L\). Choose \(m\gg B_0/c_1\) (also larger than twice the bounded direction exclusions) and then \(L\gg A/c_1\) (also larger than twice the test exclusions). The displayed bad-pair bound is then less than half the mean; the pointwise upper \(\Xi\le m B_0 L\log M\) gives fixed positive fraction of the relevant true pairs with at least seven individually over-height directions. These are the **same pairs**, not seven pair marginals. Each direction's recorded bounded list of polynomial-size prime names and its finite test labels reconstructs that exact value by CRT. Apply §2 to obtain the eight original roots, up to swapping rows. The private cross-root exceptions can again be paid by \(M^{o(1)}Un\) on a hard true roster.

No step shows a short set of possible marked prime names. Thresholds, tests, and transformations are fixed in advance; individual prime names are selected from the actual congruence on each original pair. Neither the CRT height nor the bounded decoder multiplicity is a charge to the full positive scalar sum.

[Exact eight-root regression](../experiments/check_support_native_direction_decode.js) reconstructs two truly private same-\(t\) pure-cubic rows using only seven directional packets of actual prime/test congruences, interpolation, and exact chord readout. The height/modulus choices in the toy test are not the quantitative row-count proof.

# Variable-defect matched parabolas: bounded direction height and a genuine stride upper

Let \(X_d\) be the pure cubic level
\[
                X_1^3+X_2^3-Y_1^3-Y_2^3=d T^3,\qquad d\ne0 .
\]
A rational parabolic conic is a geometrically integral rational plane conic whose intersection with \(T=0\) is a double point. A *matched* infinity point is one on a rational line of \(X_d\cap\{T=0\}\) given by two paired signed cancellations. Assume the actual positive roots are all distinct and in one set \(A\subset[1,M]\), \(n=|A|\). This note handles **all** parabolic conics whose affine ordinary defect \(X_1+X_2-Y_1-Y_2\) is nonconstant linear in a quadratic affine parametrization. Their leading ordinary defect is zero. Indeed, in the signed slots \((X_1,X_2,-Y_1,-Y_2)\), the four leading coefficients have both sum and sum of cubes zero. The identity obtained after eliminating the fourth,
\(\sum_{i=1}^4 w_i^3=-3(w_1+w_2)(w_1+w_3)(w_2+w_3)\),
pairs the four into two cancellations. Permuting signed slots and writing the pairs with opposite signs gives the matched direction \((a,b,a,b)\) in recast actual coordinates, which may now be signed copies of \(A\). The ordinary defect and cube score are unchanged. The matched infinity direction itself is not supplied in advance.

There are \(O_\eta(M^\eta)\) such conics at fixed \(d\) that contain a positive all-distinct integer point not on any rational affine line in the level, and their actual points therefore cost \(O_\eta(M^\eta n)\) per level. If a true large own-stride prime \(p\) is additionally nonautomatic on the integer parameter lanes defined below, the fixed-level upper improves to
\[
                    O_\eta\bigl(M^\eta(1+\sqrt M/p)\bigr).
\]
This gives \(O_\eta(M^\eta n^5/P)\) for the marked mixed open-path comparisons at \(n\asymp\sqrt M,\ p\asymp P<n\), even after summing their true \(q\) and smaller coherent marks. For the **closed** branch the pointwise result already gives a squared profile bound \(O_\eta(M^\eta n^4)\), including the automatic lanes. Neither assertion forces a general actual coherent block onto a conic.

## 1. A finite direction scheme at a single positive point

Fix one actual point and let \(x,y\) be its paired midpoint coordinates and \(u,v\) the paired half-gaps after the signed relabeling above. All four are real nonzero: each pair consists of signed versions of two distinct positive actual roots. Moreover \(v^2\ne y^2\), since both underlying endpoints are nonzero. We do not require the recast centers to be positive. On a rational parabolic conic, take a rational quadratic polynomial parametrization vanishing in parameter at the given point. The matched leading role makes both gap polynomials linear. If one midpoint has a nonzero quadratic leading term and the other has no quadratic term, the top degree-five equation forces the first gap to be constant; the degree-four coefficient then forces that constant zero. This repeats a root and is excluded. Thus both midpoint leading terms are nonzero. The degree-five comparison implies both gap slopes are nonzero if the ordinary defect is variable. After scaling the parameter, the four polynomials are expressed by
\[
 U(t)=u+t,\qquad V(t)=v-\rho^2 t,\qquad
 S(t)=x+b t+A t^2,\qquad
 W(t)=y+e t+(A/\rho)t^2
\]
with \(A,\rho\ne0\), \(\rho^2\ne1\), and integer-point data at \(t=0\) as above. The gap slope ratio follows exactly from degree five, and \(\rho\) is the ratio of the two midpoint quadratic leading coefficients. The score identity is
\[
 U S^2+V W^2+(U^3+V^3)/3=d/6.
\tag{1}
\]
The fourth and first degree equations respectively give
\[
 e=(b+A c/2)/\rho,\quad c=u+v/\rho^2,\qquad
 b=\frac{\rho^2(v^2+y^2)-(u^2+x^2)-v y A c/\rho}
             {2(u x+v y/\rho)}.
\tag{2}
\]
The exceptional case \(\rho ux+vy=0\) already fixes one rational \(\rho\) of polynomial height. Otherwise substitute (2) into the degree-three and degree-two equations of (1); these are degree-at-most-two polynomials in \(A\), with coefficients rational in \(\rho\) of bounded degrees and polynomial height in the given actual point.

**Their resultant in \(A\), after clearing denominators, is not the zero polynomial in \(\rho\).** If it were zero, for all sufficiently large real \(\rho\) the two quadratics would have a common complex \(A\). Put \(A=\rho^3 a\). The normalized degree-three equation (divide by \(\rho^6\)) tends coefficientwise to
\[
                -u^2 a^2/4-1/3=0 .
\]
Indeed \(b/\rho^2\to B_0=(v^2+y^2-v y u a)/(2ux)\) and \(e/\rho^2\to u a/2\). The only other leading term at degree three is the signed cubic gap slope \(-\rho^6/3\); all terms with \(b^2\), \(A b\), \(A e/\rho\) or fixed midpoints are lower order. The nonzero quadratic limit shows that along a subsequence the common roots have a bounded limit \(a\), satisfying \(a^2=-4/(3u^2)\). The normalized degree-two equation (divide by \(\rho^4\)) would also have the limit
\[
              u B_0^2+v u^2 a^2/4-y u a+v=0.
\]
As \(a\) is nonzero imaginary, its imaginary part gives \(2ux^2+v(v^2+y^2)=0\). With that identity and the value of \(a^2\), its real part is \((v^2-y^2)(v^2+3y^2)=0\) up to a nonzero factor. This contradicts \(v^2\ne y^2\), since \(v^2+3y^2>0\). The calculation therefore also holds in the recast signed slots when the original matching did not itself cross the original signs.

It follows that \(\rho\) has only boundedly many rational options at each actual point and is of polynomial height there by the rational-root theorem. The matched leading point \([\,\rho:1:\rho:1:0\,]\) therefore has polynomial height without a prior supplied chart. Note that “boundedly many per point” here does not imply one small list of \(\rho\)'s for arbitrary many points.

## 2. Small residual lines and finitely many conics per line

Each conic spans a rational plane \(\Pi\); its section of the smooth cubic threefold is the conic plus a residual rational line \(L\). A smooth cubic threefold contains no plane (the two partial derivatives normal to a putative plane would have a common projective zero there). The residual line cannot be at infinity: rational lines at infinity are the three signed cancellation lines, and every affine plane with one as its infinity line has constant ordinary defect. Use the [polynomial-height line count and direction-height lemma](quadratic-directions-in-cubic-fibres.md) as follows.

Write \(V_\infty\) for the now bounded-height matched infinity point. If \(V_\infty\in L\), then its four coordinates at infinity are nonzero, so the rational line \(L\) through that point has polynomial height by finiteness of the directional scheme at a point of support at least three. Otherwise choose an actual line-free point \(x_0\) of the conic. The secant \(x_0V_\infty\) has rational third intersection \(R\in L\) of polynomial height: divide its cubic equation by the two known linear factors. Here \(R\) cannot have support two. A two-support \(R\) at infinity could not share this line with an affine point. An affine two-support \(R\) has only one nonzero affine coordinate; adding any multiple of the matched direction \(V_\infty\) keeps an entire other matched pair equal in the recast coordinates, hence equal in absolute value in the original coordinates, contradicting the all-distinct actual \(x_0\). Thus \(L\) again has polynomial height. The uniform fixed-level theorem counts \(O_\eta(M^\eta)\) such rational lines; it allows the residual line to lack any positive integral point.

For a fixed \(L\) let \(\ell_\infty=L\cap\{T=0\}\), and let \(\Gamma\) be the specified matched cancellation line. If \(V_\infty\ne\ell_\infty\), the line \(\Pi\cap\{T=0\}\) joins \(\ell_\infty\) to \(V_\infty\) and is tangent to the infinity cubic surface at \(V_\infty\). The condition on \(V_\infty=(a,b,a,b)\in\Gamma\) is
\(a^2(\ell_1-\ell_3)+b^2(\ell_2-\ell_4)=0\).
If \(\ell_\infty\notin\Gamma\) this has at most two solutions, and \(\Pi\) is determined by \(L,V_\infty\). If \(\ell_\infty\in\Gamma\), the infinity line would be \(\Gamma\) itself, supplying another component in the plane section besides \(L\) and the irreducible conic, impossible. In the remaining case \(V_\infty=\ell_\infty\), the infinity line has triple contact at that point. In the tangent plane quotient by \(V_\infty\) the second differential is the nondegenerate binary quotient of the diagonal quadratic (all four coordinates are nonzero), giving at most two possible line directions. Each determines \(\Pi\) together with the affine \(L\). Coefficients are polynomial-height by the same bounded-degree operations. The resulting \(O(1)\) conics per \(L\) each have \(O(n)\) points in \(A^4\), by fixing a coordinate nonconstant on the conic and applying the degree-two projection bound. This proves the fixed-level assertion.

## 3. The true nonautomatic-stride part and its scope

Use the actual moving signed gap \(U=X_1-Y_1\) itself as parameter; it is affine linear and nonconstant on the original parametrization, and is an integer on every actual tuple. The four root polynomials in \(U\) are rational quadratics of polynomial height. Their simultaneous integrality is the union of \(O_\eta(M^\eta)\) true ordinary progressions, by the [quadratic congruence normalization](closed-crt-parabolic-infinity-cut.md#2-true-integer-valued-quadratic-progressions). On each progression \(U=U_0+h j\), the four polynomials in the actual integer \(j\) are integer-valued quadratics, with coefficients having denominators dividing two. Some quadratic leading coefficient has absolute value at least \(1/2\), so the positive interval constraint bounds \(j\) to a bounded number of intervals each of length \(O(\sqrt M)\).

For a prescribed odd prime \(p\), call a lane nonautomatic when at least one of its two true marked \(p\)-gap polynomials is nonzero over \(\mathbb F_p\). In the original slots they have degree at most two (degree at most one if the marked pairing has the same cancellation direction as the recast pairing). Thus the actual \(p\)-condition selects at most two residue classes of \(j\bmod p\) on a nonautomatic lane. This proves the advertised \(\ll M^\eta(1+\sqrt M/p)\) bound over **all** the variable-defect conics in this slice. If \(U\) itself is one of the true marked \(p\)-gaps, \(p\)-unit coefficient denominators in the \(U\)-chart are a sufficient condition for this conclusion on every lane: the integrality progressions can then be taken of pitch prime to \(p\), and \(U\) is nonautomatic. No guarantee is made for the other coefficient patterns.

In an actual marked mixed comparison fix the four genuine outer roots first, determining \(d\ne0\). The true prime \(p\) divides \(d\) and has bounded multiplicity, \(q\) divides a true nonzero contact gap, and \(m\mid d\) by the genuine coherent outer condition; these are bounded/divisor-many labels rather than independent unconstrained sums. For \(n\asymp\sqrt M\), \(p\asymp P<n\), the fixed-level count now gives \(O_\eta(M^\eta n^5/P)\) comparisons in this specific nonautomatic slice. This is below the forced coherent lower \(T/(P R_0^2)\) when \(T\ge n^{5+\delta}\) and \(R_0^2\ll n^{\delta-\epsilon}\). It does not count automatic lanes or imply all actual marked paths lie on these conics.


## 4. A closed-path square mean without any nonautomatic condition

For each fixed \(p,q\), a true closed CRT square in the actual simple \(pq\)-grid can be enumerated by one of its \(n\) roots, its two actual neighbors in the \(p\)- and \(q\)-rows, and their uniquely determined last cell. Thus light capacities \(B_p\ll n^{1+\epsilon}/P\) and \(B_q\ll n^{1+\epsilon}/Q\) give \(O(nB_pB_q)\) raw actual squares per pair. Summing over prime bands of sizes \(O(P),O(Q)\) gives \(O(n^{3+2\epsilon})\); nonzero \(d\) allows divisor-many \(m\)'s and no extra scale factor. Take any subset of these squares lying on the variable-defect conics of this note and let \(C_d\) be its actual labelled profile. At fixed \(d\) the pointwise \(O_\eta(M^\eta n)\) estimate applies to the true points, and their labels have at most divisor-many choices from their own nonzero matched gaps and the actual level. Consequently
\[
 \sum_d C_d^2\ll_\eta M^\eta n^{4+2\epsilon}.
\]
This includes automatic lanes, and is meaningful even if the closed set uses other mark restrictions. In the balanced coherent normalization, taking \(\epsilon,\eta\) sufficiently small proves its mixed negligibility by Cauchy against the true scalar outer profile. This argument does not claim the raw \(n^3\) budget for an open three-edge path, whose last actual cell is different.

## 5. What an actual variable-defect example would require at infinity

There is a sharper structural equivalence for existence of this type of parabola (over \(\mathbb Q\), without a prescribed scalar \(d\)). Use the recast signs throughout. Its residual line cannot have the same infinity point \(\ell_\infty=V_\infty=(a,b,a,b,0)\). Indeed the only other potential infinity line of triple contact at this point, besides the whole cancellation line \(\Gamma\), is the span of \(V_\infty\) and a pure-gap direction \(w\) with gaps in ratio \(-a^2/b^2\). To verify this, the linear tangent equation gives \(a^2\Delta_1+b^2\Delta_2=0\) for the two gaps of a direction \(w\); the quadratic zero equation then factors as \(\Delta_1(a\Sigma_1-a^2\Sigma_2/b)=0\) in its gaps and pair sums. In the second branch its pair centers can be made zero by subtracting a multiple of \(V_\infty\). An affine \(L\) itself with direction \(V_\infty\) has constant paired half-gaps in that same ratio, and its two centers can be written \(a t,b t\) after translating \(t\): the degree-two and degree-one coefficients of its fixed scalar level give those statements. In the plane spanned by \(L\) and the pure-gap direction the two gaps remain proportional in the same ratio. Thus the center contributions to the score cancel everywhere in that plane, and the level's plane equation depends on the gap variable alone. It splits into lines over \(\mathbb C\), not an irreducible conic.

If \(\ell=(\ell_1,\ell_2,\ell_3,\ell_4)\) is the direction of the remaining possible residual line, set \(e=\ell_1-\ell_3,\ f=\ell_2-\ell_4\). The geometry above forces
\[
  \sum\epsilon_i\ell_i^3=0,\qquad
  -f/e=(a/b)^2\in\mathbb Q^{\times2},\qquad (a/b)^2\ne1.
  \tag{3}
\]
Here \(e,f\ne0\), since otherwise \(\ell_\infty\in\Gamma\). No direction with exactly two nonzero slopes can satisfy these conditions: if they are in one matched pair the direction lies in \(\Gamma\), and otherwise their magnitudes agree and hence \(|f|=|e|\). One or three nonzero slopes is excluded by Fermat exponent three (or immediately for one). In particular \(\ell\) has four nonzero slopes and nonzero ordinary sum \(e+f\). The [rational-line minor invariant](affine-line-cubic-fibre-cut.md#3-a-separate-exact-invariant-and-examples-pure-cubes-only) adds the condition
\[
                        \ell_1\ell_2\ell_3\ell_4\in\mathbb Q^{\times2}.
  \tag{4}
\]

Conversely, any rational \(\ell\) with four nonzero entries satisfying (3) and (4) constructs a genuine degree-two variable-defect chart at some nonzero scalar. Choose \(a,b>0\) with the ratio in (3), and write \(V=(a,b,a,b)\). The nondegenerate quadratic \(Q_\ell(x)=\sum\epsilon_i\ell_i x_i^2\) has isotropic vector \(\ell\); its induced binary form on the orthogonal quotient by \(\ell\) has square discriminant by (4), so there are two rational totally isotropic planes containing \(\ell\). Their span is the orthogonal complement of \(\ell\). The linear form \(J(x)=\sum\epsilon_i V_i^2x_i\) cannot vanish on both planes: otherwise \(V_i^2\) would be proportional to \(\ell_i^2\), giving \(\ell_3=-\ell_1,\ell_4=-\ell_2\) as \(e,f\ne0\), and the cube relation would force \(e+f=0\). On neither plane can \(\sum\epsilon_i x_i^3\) vanish identically, since at infinity this would put \(\ell\) on a rational Fermat cancellation line, again with zero ordinary sum. Choose a rational \(x\) in one plane with \(J(x)\ne0\) and \(d=\sum\epsilon_i x_i^3\ne0\). Then \(L(t)=x+t\ell\) is a rational line in that level and the other plane-section points are given explicitly by
\[
                 L(t)-V\,\frac{\sum_i\epsilon_i V_i L_i(t)^2}{J(x)}.
\]
Here \(J(L(t))=J(x)\) by (3), so expanding the cubic verifies the identity. The numerator has a nonzero quadratic leading term: if it vanished, the linear and quadratic tangent conditions at \(V\) would force the two slope sums to be in ratio \(a/b\); together with \(f=-(a/b)^2e\), the Fermat cube equation would then give \((1-(a/b)^6)e^3=0\), contrary to (3). Simultaneously changing the sign of \(x\) and the resulting \(d\) if needed makes the leading term in each actual coordinate positive. The ordinary sum has slope \(e+f\ne0\). Thus (3)–(4) are a concrete low-dimensional arithmetic criterion for this construction, not a claimed universal obstruction or construction of its rational solutions.

The [exact coefficient regression](../experiments/matched_parabola_direction_checks.py) verifies the asymptotic limiting polynomial calculations in §1.

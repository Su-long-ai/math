# A bounded geometric exception menu for a true companion derivative

**Result.** In the [same-actual-target companion setup](support-native-same-target-affine-gap.md), fix the two actual source ports, their inert prime \(q\), and their two additive derivatives \(b_1,b_2\). Outside the pivot \(A=0\) or \(A'=0\), if \((b_1,b_2)\ne(0,0)\), only **\(O(1)\)** ordered multiplicative derivative pairs \((m_1,m_2)\) can have a positive-dimensional geometric fibre. For every other pair, the active residue fibre has \(O(1)\) points, without a gap stencil or any predicted binary sum. On the true signed-injective \(h,U\) strip this costs \(M^{o(1)}\) literal completions. With both additive derivatives zero there are no genuine root-private pairs. The bound on the exceptional *menu size* does not bound the mass on those exceptional values.

This applies to the still conditional CP94 same-target companion, not to the old differently targeted second port. All source and prime parameters are allowed, subject only to the original live units \(q>3,\ q\equiv2\bmod3,\ j_1j_2 G_1G_2(j_1-j_2)\ne0\). In particular it does not require \(\gamma_1\ne\pm\gamma_2\), no-critical-source, or shared-pole exclusions from the affine gap result.

## 1. The actual two-variable map

Use the source notation and port formula (1) of the [affine gap note](support-native-same-target-affine-gap.md): \(c_i=(x,y_i)\), \(j_i=x-y_i,\ G_i=f(x)-f(y_i)\), \(f(Z)=Z^3+\kappa Z\). Set \(J=j_1-j_2\), \(\gamma_i=G_i/j_i^2\). The two actual voltages give \(A=G_1-G_2+z_1-z_2,\ B=j_1z_1-j_2z_2\), with inverse
\[
 r=B/A,\quad
 \frac{D}{r}=A H(r)+\frac{C(r)}r,\qquad
 H(r)=\frac{(r-j_1)(r-j_2)}{Jr^2},\quad
 C(r)=G_1+\frac{j_2(G_1-G_2)(r-j_1)}{Jr}.
\tag{1}
\]
The true additive derivatives give \(A'=A+\alpha,\ B'=B+\beta\) with \(\alpha=b_1-b_2,\ \beta=j_1b_1-j_2b_2\). On the live open set \(r'=(B+\beta)/(A+\alpha)\). The two physical oriented target pairs are determined by the two midpoint squares; writing \(u=a+v,\ u'=a'+v'\),
\[
 u^2=\Delta(A,r):=\frac{4AH(r)+4C(r)/r-r^2-4\kappa}{3},\qquad
 u'^2=\Delta(A+\alpha,r'),\qquad a=(u+r)/2,\ v=(u-r)/2 .
\tag{2}
\]
The same formulas with primes hold for the other leaf. Work over \(k=\overline{\mathbf F}_q\). The field components of this bounded-degree residue cover all dominate the base \((A,r)\) chart: over the open localization they are the reduced factors of the compositum of the quadratic extensions in (2). Equivalently the chart is finite and flat there, with independent signs over a geometric generic point. Base denominators and non-live phase factors are retained as open conditions; no vertical components of improperly cleared equations enter the argument.

On each live component we study the rational functions
\[
 {\cal M}_i=\frac{\theta_i(a',v')}{\theta_i(a,v)},\qquad i=1,2 .
\]
The desired claim is algebraic independence of \({\cal M}_1,{\cal M}_2\) on **every** surviving component. When \(\alpha=\beta=0\) this is false, but (1) gives \(r'=r,D'=D\), so (2) identifies signed roots up to the two possible midpoint signs. Real root privacy excludes both signs.

## 2. Additive difference of port voltages changes: \(\alpha\ne0\)

Use \(r=\infty\) with \(A\) generic (constant field here \(k(A)\)). Then
\[
 r'=\lambda r+\mu,\quad \lambda=A/(A+\alpha),\ \ \mu=\beta/(A+\alpha),
 \qquad D=(A/J)r+O(1),\quad D'=((A+\alpha)/J)r'+O(1).
\tag{3}
\]
There are two midpoint signs in each pair. Write their primitive cube roots as \(\omega,\omega'\), so unprimed \(a/r=\omega/(\omega-1)+O(r^{-2})\), \(v/r=1/(\omega-1)+O(r^{-2})\). The primed expansion is analogous in \(r'\). These expansions apply at any place over this generic boundary, including on any reduced field component of (2). Let \(K_i(\omega)=-y_i-(x+y_i)\omega\).

Formula (5) in the affine gap note was established from the single-port expansion for \(D=dr+O(1)\), with no relation to any other target. Apply it separately with \(d=A/J\) and \(d'=(A+\alpha)/J\). In particular the leading phase has no \(d\)-dependence: \(R(a,v)=D/r\) is bounded, whereas the other summand \(-G_i r\) of its cofactor grows linearly. The leading factor \(A_\omega^2/V_\omega=(\omega-\omega^2)/3\) changes sign on conjugation. Thus both ratios have the same leading \(\epsilon\lambda\), with \(\epsilon=1\) for the same \(\omega\) and \(-1\) for opposite \(\omega\)'s, and
\[
 \frac{{\cal M}_1-{\cal M}_2}{\epsilon\lambda}
 = \frac1r\left[
    (\gamma_1^{-1}-\gamma_2^{-1})\left(-\frac{2\alpha}{J}-\frac{\alpha^2}{JA}\right)
     + J\left((1+\omega)-(1+\omega')(1+\alpha/A)\right)
   \right]+O(r^{-2}).
\tag{4}
\]
The term \(\mu/\lambda\) cancels, so this works for every \(\beta\). The \(1/A\) coefficient in the bracket is nonzero: its non-base-field term is \(-J\alpha\omega'\), while all other terms in that coefficient lie in \(\mathbf F_q\). This uses \(\omega'\notin\mathbf F_q\) and the true source coefficients in \(\mathbf F_q\); the component itself is not assumed defined over that field. Accordingly \({\cal M}_2\) has nonconstant residue \(\epsilon\lambda\) and \({\cal M}_1-{\cal M}_2\) has strictly positive valuation. These imply algebraic independence: in any relation polynomial in the second quantity with coefficients rational in the first, every nonzero coefficient has valuation zero, so the summand of least valuation cannot cancel. This argument requires no characteristic-zero differential test.

## 3. The remaining nonzero additive shift: \(\alpha=0,\ \beta\ne0\)

Here \(r'=r+\beta/A\). To use the same midpoint sign at \(A=\infty\) we check there is one geometric field component. The unprimed discriminant \(\Delta(A,r)\) is linear in \(A\) over \(k(r)\), with simple zero \(A=A_0(r)\) and \(A_0(r)=Jr^2/4+O(r)\) at \(r=\infty\). The primed discriminant is also nonsquare, by the field automorphism \(A\mapsto A,\ B\mapsto B+\beta\) on \(k(A,B)\). But it has no zero or pole on the generic \(\Delta=0\) divisor: along \(A=A_0(r)\),
\[
 r'-r=\frac{4\beta}{Jr^2}+O(r^{-3}),\qquad
 \Delta(A_0(r),r')-\Delta(A_0(r),r)
 =-\frac{8\beta}{3Jr}+O(r^{-2}) .
\tag{5}
\]
For the second relation, hold \(A\) fixed when expanding in the increment: the derivative of \(-r^2/3\) is \(-2r/3\) whereas \(A_0(r)H'(r)=O(1)\), and the remaining \(C(r)/r\) derivative is smaller. No denominator vanishes identically on that divisor. Valuation there therefore proves the two discriminant classes independent in \(k(A,B)^\times/k(A,B)^{\times2}\). The compositum (2) is a degree-four field.

Now use the place \(A=\infty\) with \(r\) generic. Both midpoint squares start with \(4AH(r)/3\), and their quotient has residue one. In the completed local field after adjoining the unprimed square root, the square root of the quotient can be chosen with residue \(+1\) (characteristic is odd); irreducibility of the global cover shows this is a valid place of the one component. The common sign gives
\[
 \frac{u'}u=1+\frac{\beta}{2A}\frac{H'(r)}{H(r)}+O(A^{-2}) .
\]
At finite generic \(r\) and large midpoint \(u\) the phase is
\[
 \theta_i(a,v)=-\frac{3j_i}{8G_i(2j_i+r)}\,u^3\bigl(1+O(1/u)\bigr).
\]
The first factor follows from the order-two cross-bracket coefficient \(-(2j_i+r)a^2\) at fixed \(r\). The \(O(1/u)\) after taking the ratio with the primed pair contributes only \(O(A^{-3/2})\): its coefficients are rational functions of \(r\) and \(u\) through the same formulas and \(r'-r=O(A^{-1})\), \(u'/u-1=O(A^{-1})\). Consequently
\[
 {\cal M}_i-1=\frac{\beta}{A}\,L_i(r)+O(A^{-3/2}),\qquad
 L_i(r)=\frac32\,\frac{H'(r)}{H(r)}-\frac1{2j_i+r}.
\tag{6}
\]
The ratio \(L_1/L_2\) is not constant: the residue of both \(L_i(r)\,dr\) at \(r=0\) is \(-3\), so proportionality would make the constant one, but their last summands differ. Thus \(({\cal M}_1-1)/({\cal M}_2-1)\) has transcendental residue and \({\cal M}_2-1\) has positive valuation. The same least-valuation argument proves independence. Geometric irreducibility, rather than freely choosing incompatible signs on a reducible cover, was essential at this step.

## 4. From dominance to a genuinely bounded menu

For each fixed \((q,c_1,c_2,b_1,b_2)\) the graph of the map to \(({\cal M}_1,{\cal M}_2)\) has bounded ambient dimension and bounded defining degrees. Compactify each irreducible graph in a product of two projective spaces (the target is \(\mathbf P^2\)); its projective degree, and the number of components, have absolute bounds by Bézout on the fixed equations. Its projection is proper and dominant. The set of points with positive-dimensional fibre is closed and finite: a curve in that set would have inverse image dimension at least two inside the irreducible graph surface, which would then fail to dominate the target. The open live chart can only decrease the exceptional set.

For a uniform cardinal bound, cut the compactified graph by a general hyperplane in the first projective factor. Its projected image has dimension at most one and bounded degree. Every positive-dimensional fibre meets that hyperplane, since each fibre is embedded in the first projective factor. For each curve component of that first image choose one point with finite fibre (possible by finiteness just proved). A second hyperplane can avoid the finitely many corresponding finite fibres simultaneously, while again meeting every positive-dimensional fibre. The two projected images therefore have no common curve, and bounded-degree Bézout bounds their finite intersection. Projected degrees are bounded directly by intersecting with general target lines and using the fixed ambient product degrees. This proves an absolute bound on the exception menu independent of \(q,\kappa\) and source height. The ordinary isolated-fibre bound likewise follows by bounded-degree Bézout on the graph.

Finally, each regular active residue solution lifts uniquely on the stated signed-injective root strip, and the two true complementary differences at common exact \(h,U\) give \(M^{o(1)}\) integer completions as in [the fixed-anchor lift](support-native-one-port-fixed-anchor-completion.md). We have not replaced the exact \(h,U\) by residue values. This result requires no supplied affine stencil on the regular menu complement, but proving that this complement contains enough of the original mass, or paying the exceptional multiplier pairs, is a separate problem. The independent source or genuinely common-target condition cannot be manufactured by changing old weights or matching distinct old targets.

The [formal Laurent regression](../experiments/check_support_native_companion_exception_menu.js) tests (4) in 1,944 actual field/sign configurations, (6) in 1,674 same-sign configurations, and (5) in 90 loads, across six inert primes and three pure/nonpure coefficient choices. These tests check expansions only; the independence, uniform fibre and menu bounds use the arguments above.

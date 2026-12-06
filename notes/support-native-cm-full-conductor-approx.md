# A rational unified addition chart gives fixed deep contact on the whole old conductor

This is an alternative calibrated third point on the **same actual pure unit matching lag**. It is **not** the literal physical Vieta secant point of the [doubled jet](support-native-vieta-shape-and-cm-jet.md). It has a different advantage: no distinct-endpoint secant gate is needed at any old factor. A fixed Taylor truncation gives any prescribed fixed depth on the **whole** old inert conductor. The calibrated point's arithmetic height grows with the truncation order, so this does not bound the number of prime names or close the unrestricted scalar eighth moment.

## 1. Construction on the real integers

Use the original pure-cubic matching with common unit score modulo a squarefree \(D\) of inert primes \(p\equiv2\bmod3\), \(p>3\). At every old factor assume the old head and tail raw residue roles are disjoint. For an actual physical lag \(P=(x,y),Q=(u,v)\) write exact \(a=x^3+y^3\), \(b=u^3+v^3\), \(t=a-b\ne0\). The actual two signed-positive root pairs are unchanged. Use the standard twist \(E_a:Y^2=X^3-432a^2\) and the true mapped coordinates
\[
    X_P=\frac{12a}{x+y},\quad Y_P=\frac{36a(x-y)}{x+y}
\]
and similarly \(X_Q,Y_Q\) on \(E_b\). These denominators are units at every actual old factor since \(a,b\) are.

For a fixed integer \(h\ge1\) set
\[
 \lambda_h=\sum_{j=0}^{h-1}\binom{1/3}{j}(t/b)^j,\qquad
 X'_Q=\lambda_h^2 X_Q,\quad Y'_Q=\lambda_h^3Y_Q.
\]
These are literal rational functions of the four old raw integers. Use the rational sum formula
\[
 \sigma=\frac{X_P^2+X_P X'_Q+(X'_Q)^2}{Y_P+Y'_Q},\qquad
 X_*=\sigma^2-X_P-X'_Q,\qquad
 Y_*=\sigma(X_P-X_*)-Y_P .
\]
For true points on the same short Weierstrass curve this formula is the standard slope whenever \(X_P\ne X'_Q\) and \(Y_P+Y'_Q\ne0\), by subtracting their cubic equations. For equal points it is the true tangent slope if \(2Y_P\ne0\). Thus it works also in a native alias chart. Use the inverse Weierstrass coordinates of the **negative** resulting pair to define the calibrated rational point
\[
 \Lambda_*=12a/X_*,\quad H_*=-Y_* /(3X_*),\qquad
 R_h=((\Lambda_*+H_*)/2,(\Lambda_*-H_*)/2).
\]
Set \(S_h=R_{h,x}^3+R_{h,y}^3\) as its own actual rational score and take its real cube root when normalizing on the fixed \(E_1\). Let
\[
          {\cal C}_h=\widehat P+\widehat Q+[R_{h,x}:R_{h,y}:\sqrt[3]{S_h}] .
\]
The hats use the genuine exact scores \(a,b\), not the rational approximations.

## 2. It is defined and contact holds at every real old prime, even with native equality

Fix any actual \(p\mid D\) and \(\nu=v_p(t)>0\). The rational \(\lambda_h\) is congruent to the canonical local unit cube ratio \((a/b)^{1/3}\) to precision \(p^{h\nu}\). This follows from the Taylor binomial series in \(p\mathbb Z_p\); for \(p\ne3\) its coefficients are \(p\)-integral since \(\alpha\in\mathbb Z_p\Rightarrow\binom{\alpha}{j}\in\mathbb Z_p\) by continuity from nonnegative integers. The genuinely scaled \(Q\) is now an exact point of \(E_a\), whereas the rational pair \((X'_Q,Y'_Q)\) is its approximation to this precision. Their old mod \(p\) scaling is one.

The displayed slope denominator is a unit. Otherwise, in the common old native \(E_a\), the two reduced \(Y\) coordinates are negatives, and therefore their \(X^3\)'s agree. Cubing is bijective at the actual inert \(p\), so their \(X\)'s agree: they are opposite elliptic points. In affine Fermat coordinates that says the two given native pairs are simultaneous swaps, which the old disjoint raw roles prohibit. The equal-point special case cannot have \(Y=0\), since that would give equal raw head and tail coordinates, also prohibited. In particular the construction permits the two *ordered* native pairs to coincide. Consequently the genuine sum is finite. Its resulting \(X_*\) is a unit as well: a zero \(X\) on \(E_a\) would give \(Y^2=-432a^2\equiv -3(12a)^2\bmod p\), impossible since \(-3\) is nonsquare at an inert prime \(p>3\).

Thus the approximate inversion formulas are defined, with the same unit denominators, at every old factor. Their rational outputs are congruent to the actual affine Fermat inverse of the **negative** genuine exact elliptic sum at precision \(p^{h\nu}\). In particular \(S_h\equiv a\pmod {p^{h\nu}}\) is a nonzero unit, and normalizing by its own unique local cube root keeps the congruence to the negative sum of the actual normalized old points. Therefore
\[
                   {\cal C}_h\in E_1^{(h\nu)}(\mathbb Q_p)
                           \qquad\hbox{for every actual }p\mid D ,
\]
where \(E_1^{(j)}\) denotes the formal group points of local parameter valuation at least \(j\). No conditioning on \(\gcd(x-u,y-v)\), selection of a smaller live subproduct, or equality co-bin of a literal Vieta coefficient is used. All the algebraic radicals can be embedded compatibly at each old inert place, as in the [true comparison theorem](support-native-cm-comparison-transfer.md): choose the independent rational cubeclass generators and their unique local roots.

The height of \(R_h,S_h,\mathcal C_h\) is \(O_h(\log M)\) in logarithmic height (indeed the rational function degrees grow at most linearly with \(h\)); all are defined over bounded radical degree once \(h\) is fixed. If the two original normalized endpoint points are nontorsion and have distinct score cubeclasses, the [same precise eigenspace argument](support-native-cm-comparison-transfer.md#2-global-noncollision-does-not-require-independence-of-the-two-vieta-levels) applies: the one added point of score \(S_h\) can cancel at most one of the two original characters. Thus \({\cal C}_h\ne O\) globally; two lag values have globally nonzero difference (and sum) once the four original classes are distinct and nontorsion. The exact-group-label receiver and whole-point fresh inert comparator of the same theorem work here as well, with \(S_h\) replacing \(S\). This is a priori simultaneous deep local contact on the entire old level-marking product, but with a different rational calibrated expression from the earlier literal Vieta jet. There is no argument that increasing \(h\) makes the prime-product pressure outrun the growing global height.

The [real native-alias fixture](../experiments/check_support_native_cm_full_conductor_approx.js) uses \((113,222),(44,153)\) and \((18,227),(104,123)\), all four scores \(9\bmod(23\cdot47)\), true \(t=8717184\). The first lag has identical ordered native points at \(23\), with its real two gaps both \(69\) and \(v_{23}(t)=1\); hence the usual distinct-native secant gate is indeed unavailable there. On these same eight actual roots both trios and their globally nonzero difference have formal orders **exactly** \(h\) at both \(23,47\) for \(h=1,2,3,5\), via actual Hensel and Jacobian computation. This is a finite check of the replacement chart, not a claim that the literal Vieta point has these orders.

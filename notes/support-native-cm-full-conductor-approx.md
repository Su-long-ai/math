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

## 3. Nonconstant target dependence at both actual measuring banks

Fix a complete first matched edge \(P\) and a true exact lag \(t\). Then \(a=x^3+y^3\) and the second exact score \(b=a-t\) are fixed. We now describe the target second edge as a variable **on the true score curve \(E_b\)**. This verifies that the calibrated value is not a mere constant forecast on that genuine fibre after removing its forced old order. It still does not price the successful prime names.

In coordinates normalized to \(E_1:y^2=x^3-432\), write \(P=(x_1,y_1)\) and use the true second point \(Q=(x_2,y_2)\) of \(E_1\), after giving the fixed cube root of \(b\). Consider a variable scale \(\mu\) on the second coordinates, replacing them by \((\mu^2 x_2,\mu^3 y_2)\), and write \((x_3(\mu),y_3(\mu))\) for the rational sum in §1 now on the normalized model. The physical substitution is \(\mu=\lambda_h b^{1/3}/a^{1/3}\). At the infinity flex of the **target curve** set \(z=-x_2/y_2\). The short Weierstrass Laurent expansions are \(x_2=z^{-2}+O(z^4)\), \(y_2=-z^{-3}+O(z^3)\). Substitution into the rational slope gives
\[
 \sigma=-\mu z^{-1}-x_1\mu^{-1}z-y_1\mu^{-2}z^2
                       -x_1^2\mu^{-3}z^3+O(z^4),
 \qquad
 \begin{cases}
  x_3=x_1+2y_1\mu^{-1}z+O(z^2),\\
  y_3=y_1+3x_1^2\mu^{-1}z+O(z^2).
 \end{cases}                                                     \tag{3}
\]
This is also the first tangent displacement by formal group parameter \(z/\mu\) from \(P\). At \(z=0\) the rational inverse to Fermat is defined if \(x_1\ne0\); the true calibrated third score is the fixed nonzero \(a\) there, hence its Kummer cover is unramified locally with three possible formal cube-root choices.

**Fresh comparison with a specified full point.** Consider a good inert fresh \(q\nmid t\), excluding primes dividing the known rational constants \(a,b,\lambda_h\) and \(\lambda_h^3b-a\). The last expression is exactly nonzero when the two actual original cubeclasses differ, because \(\lambda_h\) is rational; all exceptions are from polynomial-height data known to the first pair and \(t\). Thus \(\mu^3\ne1\) at the good \(q\). By (3), on each geometric local branch with its own cube choice \(\omega_3^j\), the invariant derivative of the actual group sum \({\cal C}_h\) at the target infinity point is \(1-\omega_3^j/\mu\) (or with the common inverse character convention); translation of the constant term does not change a group derivative. In particular every branch has nonzero derivative, since \(\mu^3\ne1\). To see this derivative directly, the calibrated inverse Fermat/normalization sends the first tangent increment of the sum to its negative; the first tangent already lies on the fixed model by (3), so re-normalization does not change it. Multiplying the chosen cube root by \(\omega_3^j\) then acts on this tangent by the corresponding CM unit. Since every component of the degree-at-most-three Kummer normalization over the target score curve has a branch above the infinity point, \({\cal C}_h\) is nonconstant on each such component. All rational formulas have bounded degree on this true fibre: the \(\lambda_h\) here is a fixed scalar, even though its coefficients depend on the given \(t\). The map to the projective elliptic curve extends over the smooth projective normalization. Thus any one specified full native value of \({\cal C}_h\) gives at most \(O_h(1)\) possible native target pairs \(Q\). One can count over the algebraic closure, then restrict to the actual field points and their uniquely normalized inert cube-root choices.

**Old comparison after dividing by its forced order.** For a prime \(p\mid t\) of the actual unit old bank write \(s\) for the common native score. The physical \(\mu=1-c_h(t/b)^h+O(p^{(h+1)\nu})\) in the normalized local neighborhood, where \(c_h=\binom{1/3}{h}\ne0\). Discard the finitely many prime divisors of the fixed nonzero numerator and denominator of \(c_h\) if one wants the derivative assertion (they do not affect the contact theorem). For the group logarithm using the earlier differential \(\omega=dX/(3Y^2)\) on \(E_1\) in affine Fermat coordinates, the actual coefficient on the unit native chart is
\[
 \frac{\log_\omega {\cal C}_h}{t^h}
 \equiv \frac{2c_h}{3s^h}\cdot
     \frac{\partial_\mu y_3(1)}{x_3(1)^2}\pmod p.                 \tag{4}
\]
Indeed the ordinary sum and difference of the raw inverse Fermat pair on the normalized model are \(\Lambda=12/x_3\), \(H=-y_3/(3x_3)\). The pullback to normalization by its own score \(S\) of \(\omega\) is \((Y\,dX-X\,dY)/(3S^{2/3})\). At the exact scale \(\mu=1\) the own score is \(1\); the numerator determinant is \((\Lambda\,dH-H\,d\Lambda)/2=-\Lambda^2\,dy_3/72\). This gives derivative \(-2\,dy_3/(3x_3^2)\), and multiplication by \(-c_h(t/b)^h\) gives (4). Formula (3) shows that, at the target infinity flex, the rational factor \(\partial_\mu y_3(1)/x_3(1)^2=-3z+O(z^2)\). It is nonconstant even on primes where the physical ordered target can alias the source natively; no division by \(x_1-x_2\) was used. Hence specifying a value of (4) gives only boundedly many actual native target pairs on the true same-score fibre.

The prior exact group-label receiver remains a different integer assertion, given the whole algebraic group value and the true \(t\). Equations (3)–(4) only price native fibres **after the prime is given**. At fresh \(q\) it is the full point; at old \(p\) it is the scaled nonvacuous first coefficient. The two measured primes have not been identified nor priced by five physical roots.

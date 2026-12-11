# What the same native prime's second score digit does not control, and a central third-digit upper

This concerns the unchanged matching-cell inputs of the [original binary star determinant](https://github.com/Su-long-ai/math/blob/3df0ca60af8435953c94c4f8a838c552d6fc80af/notes/support-original-binary-matching-cell-star-determinant.md). The key distinction is between a score **congruence** and a genuine **exact vertical equality**. Neither the countermodel below nor the positive third-digit receiver is a solution of the unrestricted eighth moment.

Use \(f(X)=X^3+\kappa X\) in integral depressed coordinates; \(\kappa\) is fixed. At an old good prime \(p>3\) a matching cell consists of genuine unordered binary pairs with score \(w=f(x)+f(y)\equiv r\bmod p\), using true raw and unary-score injectivity, and excluding \(s=x+y\equiv0\bmod p\).

## 1. Noncentered, genuine same-prime second-digit freedom: even with one near-full real angle

Fix a nonzero integer \(r\) for which the projective cubic \(C_r:f(x)+f(y)=r\) over \(\mathbb Q\) is smooth (avoid the finite sums of the two critical values). For all sufficiently large primes it stays smooth: at infinity the leading equation \(x^3+y^3=0\) has distinct roots, and in the affine chart singularity would require both derivatives to vanish. It is geometrically integral and has \(p+O_\kappa(\sqrt p)\) affine points at good \(p\). Delete \(x=y,\ x+y=0,\ \alpha=f'(x)=0,\ \beta=f'(y)=0,\ \alpha=\beta\), at most \(O_\kappa(1)\) points by Bézout.

For native residues \(x_0,y_0\) on this one **actual** \(C_r\), take their ordinary integer representatives and write potential true roots \(x=x_0+pX,\ y=y_0+pY\), \(0\le X,Y<K<p/2\). Give this native pair **any** desired second score digit \(u\), taking the first score digit \(r_0=r\bmod p\) in \([0,p)\). Then
\[
w\equiv r_0+pu\bmod p^2
\quad\Longleftrightarrow\quad
Y\equiv t-(\alpha/\beta) X\bmod p,
\qquad
t=\beta^{-1}\!\left(u-\frac{f(x_0)+f(y_0)-r_0}{p}\right).
\]
This is the actual carry and exact first Hensel linearization, not two independently postulated digits.

The original head angle at \(\theta=1/p^2\) is
\[
 e(f(x)/p^2)=e(f(x_0)/p^2)e_p(\alpha X).
\]
Thus to have \(Y\) in the real prescribed box and the head angle in a prescribed arc, we need the length-\(K\) two-dimensional rotation
\[
 X\longmapsto ((-\alpha/\beta)X,\ \alpha X)\pmod p
\]
to hit a translated coordinate rectangle. The following mean discrepancy estimate is uniform over **every** choice of the two cyclic intervals and their translations, even if chosen after the address. For any nonzero pair of Fourier indices \((a,b)\in\mathbb F_p^2\), the frequency \(d=\alpha(b-a/\beta)\) takes each value at \(O(1)\) native addresses. Indeed the equation
\[
 b\alpha\beta-a\alpha-d\beta=0
\]
has no \(C_r\) component. For \(b=0\) it is a nonzero quadratic. For \(b\ne0\) its highest form \(9b x^2y^2\) cannot be \(x^3+y^3\) times a linear form (compare the \(x^4,y^4\) coefficients first). Bézout gives at most 12. For a cyclic interval the normalized finite Fourier coefficients are bounded by \(O((1+\|a\|_p)^{-1})\), independent of endpoints. Expanding the two interval indicators, use their uniform coefficient envelopes, then average the normalized geometric sum \(K^{-1}\left|\sum_{X<K}e_p(dX)\right|\) over \(d\). Its average is \(O(\log p/K)\) by the elementary geometric progression bound. The resulting mean *uniform* discrepancy over \(C_r\) is \(O(\log^3p/K)\).

Let \(p\asymp n^{1+\sigma}\), \(0<\sigma<1/3\), \(K\asymp n^2/p\), and \(\epsilon=n^{-\tau}\) with \(\tau<1-3\sigma\) fixed and positive. The positive rectangle of size \((K/p)\epsilon\) dominates mean discrepancy by a power (\(\epsilon K^2/p\to\infty\) by a power). By Markov, all but \(o(p)\) addresses have discrepancy less than half of this rectangle's area. At every remaining address and for **every** specified second digit and every head arc of length \(\epsilon\), at least \(\gg\epsilon K^2/p\) true lifts exist. They give different horizontal sums \(s\): if two lifts had the same sum, their difference is \((a,-a)\), and the displayed old tangent relation and \(\alpha\ne\beta\bmod p\) force \(a\equiv0\bmod p\); \(K<p\) then forces equality. Thus the true head angle gate does not remove the horizontal freedom.

From the good native addresses greedily select \(n/2\) disjoint pairs with all raw and unary-score residues distinct. A selected score or root forbids only \(O(1)\) more addresses, since \(f\) has degree 3 and a binary score determines the other unary value on \(C_r\). Additionally delete the points \(f(x_0)=f(y_0)=r/2\) (bounded by 9). This greedy choice is allowed since \(n=o(p)\). Fix arbitrary prescribed digits for these pairs, choose the head angles near 0, and choose one genuine lift for each pair. The resulting actual alphabet has \(n\) roots, height \(O(pK)=O(n^2)\), unchanged old \(p\), and one noncentered original matching cell containing the chosen pairs.

If the prescribed digits all lie in a cyclic interval of length \(O(\epsilon p)\) near 0, the mate phases are also within \(O(\epsilon)\) of 0 by the literal binary score congruence. Consequently
\[
 \Re F_A(1/p^2)\ \ge\ n(1-O(\epsilon^2)).
\]
One can use the same digit for all pairs, or choose every digit distinct if \(\tau<\sigma\) also (so \(\epsilon p\gg n\)). In the distinct case **every** true nonzero inter-pair vertical score gap has \(p\)-valuation exactly 1. This works for fixed pure and nonpure cubics and a fixed noncentered \(r\). It does not assert the high angle lies in an eighth-moment dominant band, or manufacture many **exact** vertical score parallelograms. It rules out a deterministic near-unit-angle second-digit procedure that purports to force a horizontal lift from just those data.

## 2. Third-digit curvature for the individual true Hensel options

For one fixed native pair and fixed second score digit, the integer lift options form an affine lattice coset of
\(\{(X,Y):\alpha X+\beta Y\equiv0\bmod p\}\), of determinant \(p\). Along a true direction \((a,b)\) of this lattice, the change in \((w-r_0-pu)/p^2\bmod p\) is a quadratic polynomial in the walk parameter whose leading coefficient is \(3(x_0a^2+y_0b^2)\). To verify this, substitute the literal physical path \((x,y)+p(a,b)T\) into \(f(x)+f(y)\); the first term is divisible by \(p^2\) and the cubic-in-\(T\) term divisible by \(p^3\).

On a nonzero tangent direction modulo \(p\), put \((a,b)\propto(\beta,-\alpha)\). For \(s=x_0+y_0\) and \(P=x_0y_0\), direct expansion gives
\[
x_0\beta^2+y_0\alpha^2=s\{9P(x_0^2-x_0y_0+y_0^2)+6\kappa P+\kappa^2\}.
\]
After using the true \(r=s(x_0^2-x_0y_0+y_0^2+\kappa)\), vanishing is exactly
\[
 -\kappa s^4+3rs^3+4\kappa rs-3r^2=0.
\]
Thus except for the pure center \(\kappa=r=0\), which has genuinely zero curvature, at most four possible \(s\) native addresses are exceptional. There is at most one unordered physical pair at each \(s\bmod p\) in the old matching cell.

This gives an upper on **candidate lifts per native address**, not yet on the chosen full alphabet: in a reduced lattice basis of successive lengths \(\lambda_1,\lambda_2\) with \(\lambda_1\lambda_2\asymp p\), fix the second coordinate (there are \(O(1+K/\lambda_2)\) options in the physical \(K\)-box). Along the shortest vector, nonzero modulo \(p\) as \(\lambda_1\ll\sqrt p\), any fixed third digit cuts to at most two points (the parameter interval is \(O(K/\lambda_1)<p\) for the indicated sub-\(p\) windows, up to a harmless fixed split). Thus the third digit has cap \(O(1+K/\sqrt p)\) *within any one good native address*. An injective original roster has at most one lift at that address anyway; there is no automatic per-cell saving from this estimate alone.

## 3. A valid old-prime upper on the genuinely center-deep pure stock

Assume now \(\kappa=0\), \(s\not\equiv0\bmod p\), and fix \(e\ge2\) with the true original \(w=x^3+y^3\) divisible by \(p^e\). Write \(\omega^2+\omega+1=0\) and \(\alpha=x+y\omega\), so \(w=sN(\alpha)\). At a split \(p\), \(p\mid N(\alpha)\) while \(\alpha\not\equiv0\bmod p\). Its entire \(p\)-valuation is borne by **exactly one** split prime ideal. In the Euclidean Eisenstein ring, write \(\alpha=\pi^e\zeta\) with the generator \(\pi\) of the relevant ideal and \(N\pi=p\), \(N\zeta=w/(p^es)\). The integer coefficients of \(\zeta\) belong to a box of side \(O(M/p^{e/2})\). The two split branches are treated separately; for inert \(p\) there are no such unit-sum pairs.

For a prescribed final digit \(v=w/p^e\bmod p\ne0\), view the reduction of \(\zeta\) on the two \(\mathbb F_p\) factors as \((\zeta_1,\zeta_2)\). In the branch where \(\pi\) vanishes on the first factor, the surviving raw sum \(s\bmod p\) is a nonzero fixed multiple of \(\zeta_2\): on that one-dimensional raw subspace it is nonzero, because \(y=-x\) would give norm \(3x^2\). Thus the genuine equation is
\[
 \zeta_1\zeta_2^2=\text{a prescribed nonzero residue}
\]
(up to exchange of factors). This is a rational affine curve on which every nonzero additive linear Fourier mode has complete sum \(O(\sqrt p)\), by [Weil's rational-function character sum estimate](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/): substituting \(\zeta_1=c/\zeta_2^2\) leads to phase \(a c/\zeta_2^2+b\zeta_2\), with a pole of order 1 or 2 prime to \(p\). Completing the true integer box in the two coefficient coordinates of \(\zeta\) gives, when \(M/p^{e/2}=O(p)\),
\[
 \#\{(x,y): w\equiv p^e v\bmod p^{e+1},\ s\not\equiv0\bmod p\}
 \ll 1+\frac{M^2}{p^{e+1}}+\sqrt p\log^2p .
\]
The split-coordinate change on the coefficients of \(\zeta\) is invertible modulo \(p\); multiplication back by \(\pi^e\) is deliberately rank one modulo \(p\). If the coefficient box is larger than \(p\), split into boxes of length \(p\); only the stated small-box range is needed here. For \(v=0\) use instead the literal ideal \(\pi^{e+1}\), obtaining \(O(1+M^2/p^{e+1})\), by its Euclidean lattice minimum \(\asymp p^{(e+1)/2}\). At \(M\asymp n^2,\ p\asymp n^{1+\sigma}\), \(0<\sigma<1/3\), \(e=2\), all these caps are power smaller than \(n\).

For any original matching stock inside this actual center-depth branch, put nonnegative weights \(\mu(P)\le1\) on its physical pair points, of mass \(W\). Let \(m_*\) be the preceding uniform cap of the weight in a final digit modulo \(p^{e+1}\). Summing true original edges gives
\[
 \sum_{p^{e+1}\mid c} r_\mu(c)\le m_*W,\qquad
 \sum_{p^{e+1}\mid c}r_\mu(c)^2\le Lm_* W^2,
\]
where \(r_\mu(c)=\sum_{w'-w=c}\mu(P)\mu(P')\) over actual vertices. The second follows from the divisor-small exact noncentral binary score fiber, so \(\sup_c r_\mu(c)\le LW\). No extra prime, raw projection, or arbitrary mask correlation was substituted for this **vertical-only** input. The \(v=0\) upper also works for every fixed nonpure depressed cubic, since \(s\) a unit reduces it to \(x^2-xy+y^2\equiv-\kappa\bmod p^{e+1}\) and each exact norm value costs \(L\).

This is a real upper at a **supplied** center-depth \(p^e\). The generic unit residue and the generic old \(p\)-marked scalar equality do not imply \(p^2\mid w\) for all four constituent binary vertices. The noncentered construction in §1 is not countered by this upper.

## 4. A compensated two-coordinate count on the same old prime (pure center, next digit changing)

In the pure center \(r=0\) with noncentered raw sums, orient each actual unordered pair uniquely so that \(y/x\equiv\lambda\bmod p\) for one fixed nontrivial root of \(\lambda^3=-1\), \(\lambda\ne-1\). The other nontrivial root is its inverse; the old unit-sum gate excludes the root \(-1\). Both raw roots are units. Suppose all vertices considered have \(p^e\mid w\), for any fixed \(e\ge1\). Since the other cubic factors are units on this branch, for its compatible Hensel lift \(\lambda_{e+1}\) there is a genuine raw correction
\[
 t=\frac{y-\lambda_{e+1}x}{p^e}\bmod p .
\]
Expanding the true equality \(w=x^3+y^3\) modulo \(p^{e+1}\) gives \(u=w/p^e\equiv3\lambda^2x^2 t\bmod p\). Thus at each fixed next digit \(u\) the two native raw coordinates lie on the graph \(t=u/(3\lambda^2x^2)\); this is not free room for a second residue coordinate.

For an actual vertical edge of score difference \(c=w'-w\) with valuation exactly \(e\), fixing its first digit \(u\) determines the second digit \(u'=u+c/p^e\), hence \(u'\ne u\bmod p\). A prescribed **one compensated displacement** \((d,b)=(x'-x,t'-t)\bmod p\) requires
\[
 u'x^2-u(x+d)^2=3\lambda^2 b x^2(x+d)^2 .
\]
This polynomial is nonzero, including at \(d=0\) or \(b=0\), since \(u'\ne u\). It has at most four roots; old raw injection reads the actual oriented physical pairs after their native heads are found. Hence for the true edge histogram \(N_{c,u}(d,b)\) on any full selected matching-center stock of \(m\) physical pair points,
\[
 \sum_{v_p(c)=e}\sum_{u,d,b}N_{c,u}(d,b)^2\le 4m^2 .
\]
A \(J\)-element prediction for this displacement after \((c,u)\) therefore meets at most \(4J\) such edges per named \((c,u)\) slice. This is a compensated modular two-coordinate receiver for an **unchanged exact vertical lag**, not an upper on its scalar-only squared multiplicity.

For \(e=1\) there is also a no-switch gate. Two distinct proper vertices with the same nonzero \(u\) cannot simply be recut to the deep center by using the raw difference pair \((x'-x,y'-y)\). Its \(p^2\)-zero score would require \(t'=t\), then \(x'=\pm x\bmod p\). The plus sign violates physical raw injection and the minus sign would give \(f(x')=-f(x)=f(y)\bmod p\), violating unary-score injection across the original private pair vertices. Thus a natural recut does not silently turn the nonzero second digit into the state of §3.

[Focused GitHub Actions #48870694294](https://github.com/Su-long-ai/math/actions/runs/48870694294/job/150286045820) verifies the noncentered \(p=1009,r=1\) case with 116 pure and 166 nonpure actual raw roots, all with distinct old raw and unary-score residues. Each selected true address can realize every second digit while retaining a prescribed head arc; for the chosen actual digit it has at least three (pure) or four (nonpure) distinct real horizontal sums. The chosen distinct digits give 1653/3403 actual vertical differences of valuation exactly one, and \(|F_A(1/p^2)|/n=0.99129\ldots,0.98778\ldots\). The independent deep pure finite scan at \(p=31,M=631\) restores 3212 actual pairs by their literal split-prime-square factorization and checks the \(XY^2\) formula for all third digits. The finite alphabets are not asymptotic examples of large exact scalar energy.

## 5. A native two-coordinate price on every residue stratum

For \(r\ne0\), the curve \(C_r:\ f(x)+f(y)=r\) is absolutely irreducible in characteristic \(p>3\), without the smoothness needed in §1. A line component would have \(y=ax+b\); comparison of leading and quadratic coefficients gives \(a^3=-1,b=0\), then the constant coefficient gives \(r=0\). There is no vertical line component. For nonpure \(r=0\) at good primes, the unit-sum portion lies on the smooth norm conic \(x^2-xy+y^2=-\kappa\). On either proper curve a nonzero native translation cannot stabilize the whole curve: iterating over \(\mathbb F_p\) would place \(p\) points of a full affine line on that proper nonlinear irreducible curve. Hence any actual nonzero raw displacement \((d_x,d_y)\bmod p\) is realized by at most nine ordered native address pairs on \(C_r\) (four for the conic), by Bézout. Old raw injection identifies the actual pairs. For genuine \(c\ne0\) and a consistent pair orientation the displacement cannot be zero, since that would identify both original roots.

For the remaining pure center use §4 with the actual edge-dependent \(j=\min(v_p(w),v_p(w'))\), rejecting no edges. The scores are nonzero, as their \(s\)'s are units. With the first measured digit \(u\) and \(u'=u+c/p^j\bmod p\), the two digits are not both 0. Even if \(u'=u\), \(d\ne0\) by old matching and raw injection, so the displayed quartic is nonzero. Thus the same four-choice cap holds for \((c,j,u,d,b)\) across the pure center as well.

Let \(N\) be the genuine histogram in these appropriate two-dimensional raw displacements (keeping the extra \(j,u\) labels only in the pure center), restricted to \(c\ne0\) and its literal marked \(p\mid c\). Over the whole bank, \(\sum N^2\ll Ln^4\), because each true choice of the two actual binary pairs names only \(L\) primes from its nonzero exact \(c\). For any fixed \(p\), convex or bounded positive physical edge weights may be inserted without increasing the pointwise cap. This provides the inexpensive same-native *two-dimensional recipient*, with no need to approximate the ordinary raw sum. It does not force two opposite scalar-equal edges to have equal native displacement. In the ordinary raw chart their \(\Delta s\bmod p\) preserves only \(d_x+d_y\); forgetting the other coordinate costs up to \(p\) in the worst-case projection bound, precisely the sort of price one cannot assume refunded.

[Focused GitHub Actions #48870992577](https://github.com/Su-long-ai/math/actions/runs/48870992577/job/150287115434) also checks 18 actual old \(p=109\) pure-center matching pairs, 216 literal valuation-one vertical lags, all compensated projection cells of size one in this specific test, and 60 distinct same-unit-digit pairs whose actual raw recut fails the deeper center \(p^2\). The exact score labels and raw roots are used in every count.

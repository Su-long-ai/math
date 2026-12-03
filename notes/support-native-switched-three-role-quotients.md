# Switched-q source-role quotients: finite raw fibres and a high-degree line exception

This is separate from the [live recut two-port \(H,Q\) fibres](support-native-fixed-carry-literal-two-port-fibres.md) and the [exact phase-squareclass cut](support-native-phase-swap-exact-squareclass.md). It counts a different, small **modular** menu by using three specified role charts of the **same** actual source. There is no assumed lift of a residue to a rational squareclass. For two actual source centres the only positive-dimensional exception is a concrete \(q\)-line in the unordered binary **score code**; its raw root inverse has degree at least twelve. In particular it cannot absorb a rich genuine sextic carrier. The original excess is not yet known to supply short menus on these three charts.

Use the [original transverse selector \(p\mid t,q\mid h\)](support-two-native-root-scale-primes-on-transverse-score-shifts.md) and, when converting to physical tuple bounds, the frozen globally \(q\)-raw/score-injective source. Fix an actual common-\(h\) carrier, with vertices \(i=(x,u;a,b)\) and \(j=(Y,W;V,Z)\) in raw-root notation. In the formulas in this file we use the **individual cubic scores** of those slots modulo \(q\) and denote them by the corresponding lower- or upper-case symbols, so \(x,u,a,b,Y,W,V,Z\) in the algebra below all belong to \(\mathbb F_q\). The original exact \(h\ne0\) is unchanged. Since \(q\mid h\), the source sums \(x+u=a+b\) and target sums \(Y+W=V+Z\) agree in this field; their common switching difference \(T\ne0\) because \(q\nmid t\). On a clean comparison the eight individual \(q\)-scores are distinct. All ratio factors that are differences of individual distinct slots are therefore units.

## 1. One actual source, three source-role reads, and a quadratic decoder

Write
\[
 A=Y-x,\quad B=W-u,\quad C=V-a,\quad D=Z-b,\quad
 S=x-u,\ R=a-b,\quad L=A/B,\ K=D/C,\quad T=A+B=C+D .
\]
By the exact column-swap identity and \(q\mid h\), its normalized ratio on this chart is \(\mathcal R_{00}=LK\). Take two formal alternate **source** roles on the same actual tuple: swap just \(x,u\) or just \(a,b\), keeping \(Y,W,V,Z\) fixed. Apply the same exact normalized ratio to each, obtaining \(\mathcal R_{10},\mathcal R_{01}\) modulo \(q\). These are legitimate numerical readings of the same physical roots, not extra signed occurrences in a different frozen port mask. Equivalently define the readings by the exact cancelled quotient formula (1) of the prior note; all denominators of that formula are units under the present clean residue conditions. It is not necessary for every unreduced phase before cancellation to be a retained live port.

Set \(\lambda=\mathcal R_{00},\ \rho=\mathcal R_{10}/\mathcal R_{00},\ \tau=\mathcal R_{01}/\mathcal R_{00}\). All are nonzero. The source U-swap replaces \(L\) by \((A+S)/(B-S)\), while the source V-swap replaces \(K\) by \((D-R)/(C+R)\). Thus \(\rho=1\) would force \(L=-1\) and \(\tau=1\) would force \(K=-1\), contradicting \(T\ne0\) (use \(S,R\ne0\)). More explicitly,
\[
  T=\frac{S(1+L)(1+\rho L)}{L(\rho-1)}
   =\frac{R(1+K)(1+\tau K)}{K(1-\tau)},\qquad K=\lambda/L .
\]
Consequently \(L\) satisfies the quadratic
\[
 S(1-\tau)\lambda(1+L)(1+\rho L)
   = R(\rho-1)(L+\lambda)(L+\tau\lambda).                \tag{1}
\]
It is not an identity. Its two root multisets on the two sides would have to coincide; since \(\rho,\tau\ne1\), this gives either \(\lambda=1,\ \tau=1/\rho\), or \(\lambda=1/\rho,\ \tau=\rho\). The leading coefficient in the first case would force \(S=R\), and in the second \(S=-R\). Together with the actual equal source sums these are respectively the same or crossed aliases of the two source score pairs, both forbidden by original \(q\)-privacy. Hence the three inputs determine at most two \(L\)'s. They then determine every target score by the displayed equations and \(A=LB,\ D=KC\). On the actual injected support this means at most two physical target tuples.

For fixed actual source \(i\), \(q\mid h\), and any genuine \(p\), a prescribed menu of \(J\) triples \((\mathcal R_{00},\mathcal R_{10},\mathcal R_{01})\) therefore costs at most \(2J\) comparisons, **without specifying the alternate target score plane modulo \(q\)**. The full original source count is \(n^4\), the eligible \(q\)'s for that source are bounded in number since \(h\ne0\), and there are at most \(O(n)\) first-prime labels. Thus even a \(p\)-dependent rooted menu incurs \(O(J n^{5+o(1)})\) on the original positive raw scale. Three independently specified menus of cardinality at most \(L_0\) give \(J\le L_0^3\). If the menus do not depend on \(p\), it can be attached after the target at bounded true-divisor cost and the upper becomes \(O(J n^{4+o(1)})\). These are positive upper cuts: no unchanged signed weights on the alternate source orientations are assumed.

## 2. Two actual centres: relative modular menus and the one exceptional label triple

Fix actual sources \(i,k\) in the same frozen true \(h,p,q,C,D\) list, in distinct \(q\)-columns, with pairwise clean \(q\)-score slots. Use the three relative readings
\[
 \Lambda=\frac{\mathcal R(i,j)}{\mathcal R(k,j)},\qquad
 \Lambda_U=\frac{\mathcal R(s_U i,j)}{\mathcal R(k,j)},\qquad
 \Lambda_V=\frac{\mathcal R(s_V i,j)}{\mathcal R(k,j)},
\]
where \(s_U,s_V\) are the respective single-shore source swaps above, and the target \(j\) and other source \(k\) never change. In particular \(\rho=\Lambda_U/\Lambda,\ \tau=\Lambda_V/\Lambda\) specify the same two responses of \(i\) as before but do not specify \(\mathcal R(i,j)\) itself. Let \(\alpha,\beta,\gamma,\delta\) be the score shifts of source \(k\) from source \(i\) in the four slots. Put
\[
 a_0=S/(\rho-1),\quad a_1=\rho a_0,\quad
 c_0=R/(1-\tau),\quad c_1=\tau c_0 .
\]
All four constants are units. The two formulas for the fixed roles give
\[
 A=a_0+a_1L,\ B=a_1+a_0/L,\qquad
 C=c_1+c_0/K,\ D=c_0+c_1K .
\]
The relative ratio has the special product shape
\[
 \Lambda=F(L)G(K),\qquad
 F(L)=\frac{a_0+(a_1-\beta)L}{a_0-\alpha+a_1 L},
 \qquad
 G(K)=\frac{c_0+(c_1-\gamma)K}{c_0-\delta+c_1 K}.          \tag{2}
\]
Indeed its U ratio is \(L\,(B-\beta)/(A-\alpha)\), and its V ratio is \(K\,(C-\gamma)/(D-\delta)\). These are either genuine Möbius maps or nonzero constants on the live chart.

If just one is constant, the other fixes its own variable from \(\Lambda\), and the remaining sum equation is quadratic in the other. If both are nonconstant, (2) determines \(K=\phi(L)\) by a Möbius map. Imposing the unchanged sum reduces to the rational equality
\[
 a_1L+a_0/L+(a_0+a_1)
   =c_1\phi(L)+c_0/\phi(L)+(c_0+c_1).
\]
Its cleared degree is at most four. An identity would require \(\phi\) to preserve the unordered \(\{0,\infty\}\) pole set and hence be \(cL\) or \(c/L\). Then coefficient comparisons give \(a_0+a_1=c_0+c_1,\ a_0a_1=c_0c_1\), hence the two unordered pairs of coefficients agree. This would give \(S=\pm R\), already forbidden. Thus at most four literal target residue tuples occur for any such nondegenerate relative triple. As a consequence, in a list of size \(F\), a supplied short \((\Lambda,\Lambda_U,\Lambda_V)\)-menu per **two** actual sources contributes \(O(J F^2)\) nonexceptional ordered triples. A global \(n^5\) estimate on a different unnormalized two-centre trace is not inferred from this count.

The only exceptional pair \((\rho,\tau)\) has both Möbius determinants zero. By the actual source privacy all of \(\alpha,\beta,\gamma,\delta,\alpha+S,\beta-S,\gamma+R,\delta-R\) are nonzero. Solving the two determinant equations gives the unique pair
\[
 \rho_*=\frac{\beta(\alpha+S)}{\alpha(\beta-S)},\qquad
 \tau_*=\frac{\gamma(\delta-R)}{\delta(\gamma+R)} .
\]
These are exactly the responses of source \(i\) when \(k\) is the literal target. They are nontrivial because the \(i,k\) columns differ. Both maps in (2) are then constants, so \(\Lambda\) also has a single possible value for these fixed two centres. The exceptional fibre can be genuinely one-dimensional, not a missed root of the quartic.

## 3. What the double-constant locus is: a straight line in actual q-score codes

Write the common q-score total \(P_j=Y+W=V+Z\), similarly for \(i\), and the U-gap \(s_j=Y-W\) in **score** coordinates. Since \(T=P_j-P_i\),
\[
 \rho_i(j)=\frac{(T+S)^2-s_j^2}{(T-S)^2-s_j^2}.
\]
This is an injective fractional-linear function of \((T^2+S^2-s_j^2)/T\) on the live chart with \(S,T\ne0\). Equality with \(\rho_i(k)\) is therefore equivalent to equality of the secant slopes of \((P,s^2-P^2)\), since
\[
 (T^2+S^2-s_j^2)/T=-\frac{(s_j^2-P_j^2)-(S^2-P_i^2)}{P_j-P_i}-2P_i .
\]
But \(s_j^2-P_j^2=-4YW\). On the V-side the formula is the reciprocal version with gap \(R\), so equality of the \(\tau\)'s is the analogous statement for \(VZ\). Thus the double-constant locus is **exactly the modular line** through the two actual source score-code points in
\[
                       (P,\; YW,\; VZ)\in\mathbb F_q^3 .
\]
The line has nonzero \(P\)-projection, since the actual two source \(q\)-columns differ. This is collinearity of these three finite-field **score** coordinates. It is not asserted to be a straight line in the actual raw root space, nor to lift to exact collinearity or a finite rational class menu.

## 4. The raw inverse of this true q-line has degree at least twelve

Let its equations in the q-score variables be \(YW=\lambda_U P+\mu_U\), \(VZ=\lambda_V P+\mu_V\), with the exact q-sum relation \(Y+W=V+Z=P\). Write \(\eta_U=\lambda_U^2+\mu_U\) and \(\eta_V=\lambda_V^2+\mu_V\). Both are nonzero: otherwise one score in each of the two source pairs of that shore would equal the same \(\lambda\), contrary to source privacy. The two quadratic covers of the \(P\)-line have branch polynomials
\[
 (P-2\lambda_U)^2-4\eta_U,\qquad (P-2\lambda_V)^2-4\eta_V .
\]
They have distinct branch sets: equality would give the same \(\lambda,\eta\) on both shores, and therefore equal unordered source-score pairs, also forbidden. Thus over \(\overline{\mathbb F_q}\) the joint score curve is geometrically integral of degree four. Indeed it is the irreducible degree-four cover of \(P\) from two distinct quadratic extensions. Its projective closure in coordinates \((P,Y,V,J)\) is the degree-\((2,2)\) intersection, with homogeneous equations \(Y(P-Y)=\lambda_U P J+\mu_U J^2\) and \(V(P-V)=\lambda_V P J+\mu_V J^2\). At \(J=0\) there are only the four points \(P=1,\ Y,V\in\{0,1\}\); no infinity component is lost. On its normalization these give four unramified places over \(P=\infty\), according to which score coordinate on each shore has a simple pole. The other score on that shore tends to \(\lambda_U\) or \(\lambda_V\); if that limit is zero, it has a simple zero because the corresponding \(\eta\ne0\).

Consider any geometric raw curve component over this score curve under the four literal cubics \(f(X_r)\). The score projection is finite, so a raw curve component dominates the integral score curve. Its function field degree over that score curve is at least nine:

* If \(\kappa\ne0\bmod q\), take the two score coordinates of the U shore. Each cubic field defined by \(f(X)=Y\) or \(f(X)=W\) has degree three: at a simple pole of the given score every root has valuation \(-1/3\). Their sets of order-three ramification at the four infinity places are disjoint. At a place where the other score is finite, the residual cubic has root multiplicities at most two (the two critical points are simple in characteristic greater than three), so no cubic root of that other polynomial needs ramification index three there. The two irreducible cubics cannot have a root field conjugate to one another. A cubic could become reducible over the other degree-three field only by having a root in it, forcing such conjugacy. Thus adjoining any one root of each already costs degree nine.
* If \(\kappa=0\bmod q\) and either \(\lambda\ne0\), use the two scores of that shore: they have independent cubic Kummer classes since one has a simple pole where the other has a nonzero finite value, and vice versa. If both \(\lambda\)'s vanish, use one score from each shore. Their pole/zero signs at the four infinity places vary independently as \((\pm1,\pm1)\); these rows have rank two modulo three. The same degree-nine lower follows. These cubic class tests are geometric, over a field containing the cube roots of unity.

A generic score-space hyperplane pulls back to a cubic in the physical raw coordinates. The base curve has degree four, and all maps here are generically separable (individual characteristic-\(>3\) cubics over nonconstant score functions); the pulled hyperplane therefore sees at least \(4\cdot9\) geometric raw points. Bézout bounds this by three times the raw component degree. Hence
\[
                             \deg(\text{each raw curve component})\ \ge12 .
\]
In particular, for any supplied characteristic-zero physical curve \(X\) of degree \(d\le11\), its q-special reduction of total geometric degree \(\le d\) has no affine component contained in that line inverse. The individual score-product equations in the raw slots have degree six. Intersect a reduced component with whichever one is nonzero on it, and use the exact h equation for the common \(q\)-sum. This gives at most \(6d\) distinct raw reductions on the line inverse, i.e. at most \(6d\) genuine target tuples on the q-injective native source. No good-reduction assumption on \(X\) is needed. In particular the canonical \(d=6\) residue of [the non-pure sextic theorem](support-nonpure-translated-sextic-frontier.md) cannot hold many simultaneous two-centre-exceptional target points of this type.

The remaining modular task, absent an already supplied low-degree exact candidate or the plainer single-source menus, is to pay actual mass on this \(q\)-score-code line across the original \(p\) partitions. An arbitrary potential \(q\)-line has order \(q\) residue points and is not a bounded one-sided target menu depending on two hidden sources. A generic absolute-incidence statement over \(\mathbb F_q\) does not reattach the exact \(t,h\) scales by itself. No claimed scalar closure.

[Regression](../experiments/check_support_native_three_role_quotients.js) tests 350608 clean q-score target tuples against fixed true \(p=47,q=83\) literal vertices, the at-most-two single-source and at-most-four nondegenerate relative fibres, all 52 actual modular exceptional targets in this test's unique label triple and their exact score-code collinearity, and the rank of the pure infinity valuations. “Actual modular” there means score residues consistent with the formal graph, not additional true integer lifts beyond the specified physical fixtures.

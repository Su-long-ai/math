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

The remaining modular task, in the absence of a genuine voltage label or an already supplied low-degree exact carrier, is to pay actual mass on this \(q\)-score-code line across the original \(p\) partitions. An arbitrary potential \(q\)-line has order \(q\) residue points and is not a bounded one-sided target menu depending on two hidden sources. A generic absolute-incidence statement over \(\mathbb F_q\) does not reattach the exact \(t,h\) scales by itself. No claimed scalar closure.


## 5. The literal relative \(q\)-voltage also pays the modular line, with no assumed exact carrier

One more already typed label suffices even without the degree-\(\le11\) hypothesis. This is the **original shared-translate graph relative voltage**, read on the switched \(q\)-axis by the [literal crossing](support-native-shared-translate-signed-fibres.md#1-exact-graph-transport-including-both-fourier-axes), not a new function of the three ratio labels. We show that for fixed two-source quotient menus and fixed this relative voltage, the double-constant line sector has at most \(756\) live target residues, outside an independently paid physical source-pair exception.

In this paragraph use raw root variables again. Set \(s_i=x_i-a_i,\ t_i=u_i-b_i\) and analogously for the other source \(k\); write \(A_0=s_i-s_k,\ B_0=t_i-t_k\) in \(\mathbb F_q\). Take any geometric raw curve component over the exceptional q-score-code line of Section 4, and a place of its normalization above the **mixed** score infinity \(f(Y),f(Z)\sim P\), \(f(W),f(V)\) finite. At this place \(Y,Z\) have poles of the same order and \(Z/Y\to\zeta\) with \(\zeta^3=1\), whereas \(W,V\) are finite. In fact for each such geometric raw component one may read any of the three \(\zeta\)'s at a suitable place above that same score infinity:

* For pure cubes the two chosen opposite-shore large-score cubic roots \(Y,Z\) have independent cubic classes over the score curve. Along the four infinity points each chosen score has a simple pole in its own dominant branch, and either a nonzero finite value or a simple zero in its other branch. The two dominant choices are independent, so the resulting two-column valuation matrix has rank two modulo three in each case. Their Galois Kummer group thus independently changes the leading choices of \(Y,Z\).
* For non-pure cubes, the two splitting fields of \(f(Y)-\text{score}_Y\), \(f(Z)-\text{score}_Z\) over the geometric score curve have no common quotient field of degree divisible by three. Each has group \(C_3\) or \(S_3\), and its inertia contains a \(3\)-cycle at the two branch choices where its own score has a simple pole. At the score infinity where \(Y\) has a pole and \(Z\) does not, the other splitting field has inertia of order at most two (finite cubic roots have residual multiplicity at most two, as in Section 4). Any normal quotient of \(C_3\) or \(S_3\) whose degree is divisible by three still retains that \(3\)-cycle, so there is no such common quotient. One may therefore use an automorphism fixing the first splitting field and cycling the three \(Z\)-roots in the second. At a mixed pole these three roots have distinct cube-root leading coefficients.

Extend the indicated automorphism to a common splitting field of all four root equations, and move the chosen valuation by that automorphism. Its restriction to the original raw component field gives the claimed three possibilities. It is not necessary for the automorphism to send that component to itself as a chosen embedded subvariety: the valuation is restricted back to its fixed function field. The two other score coordinates remain finite because the automorphisms fix the base score curve.

Now put \(q_1=Y-V,\ q_2=W-Z,\ D_1=f(Y)-f(V)\), and \(g_i=f(x_i)-f(a_i)\). The exact formula for the literal graph voltage is
\[
 H_i(j)=(g_i-D_1)\!
     \left(\frac{q_1}{q_1-s_i}+\frac{t_i}{q_2-t_i}\right).
\]
At the above mixed pole \(D_1\sim Y^3\), \(q_1\sim Y,\ q_2\sim-\zeta Y\), and the bracket is \(1+s_i/q_1+t_i/q_2+O(Y^{-2})\). Consequently \(H_i-H_k\) has leading pole term
\[
                  -Y^2(A_0-B_0/\zeta)
\]
whenever that coefficient is nonzero. If \(A_0,B_0\) are not both zero, choose one of the three places making it nonzero. This proves nonconstancy on **every** geometric raw component of the modular code line, without requiring \(\mathbb F_q\)-rational cube roots or a rational parametrization of that line. Since that line's two score-product constraints have degrees at most six in raw coordinates and the q-level has degree three, the sum of degrees of its affine curve components is at most \(3\cdot6^2=108\). The relative voltage equation after clearing live denominators has degree at most seven. Hence each fixed relative \(q\)-voltage hits at most \(756\) target residues in the exception. A fixed single-source \(H_i\), if genuinely supplied instead, already has a cubic pole at this same mixed branch and its degree-five equation gives at most \(540\) hits. These are counts for the native recut voltage since its rational crossed expression has the corresponding sign reversal.

It remains to pay the source pairs with \(A_0=B_0=0\bmod q\), and this can be done on the full original positive marked comparison count. At a fixed \(q\), choose the four literal first-shore roots \(x_i,u_i,x_k,u_k\), and let \(e=x_i-x_k,\ d=u_i-u_k\) in raw q residues. When the two cross-shore raw gaps are equal as supposed, all four opposite raw roots are determined by choosing their common \(s,t\) modulo \(q\). Let
\[
 G_i(s,t)=f(x_i)+f(u_i)-f(x_i-s)-f(u_i-t),
 \qquad G_k(s,t)\ \text{analogous}.
\]
Their actual shared \(h\) is a multiple of \(q\), so \(G_i=G_k=0\bmod q\). The cubic leading form of \(G_i\) is \(s^3+t^3\), and the quadratic leading form of \(G_i-G_k\) is \(-3e s^2-3d t^2\). If \(e^3+d^3\ne0\), these two leading forms have no common projective direction over \(\overline{\mathbb F_q}\). Hence the two equations have no common affine curve and give at most six residue choices by Bézout. If \(e^3+d^3=0\), pick only three literal first-shore roots: the fourth raw residue has at most three possibilities and gives at most three actual roots by q-injection, so there are \(O(n^3)\) such first-shore quadruples. For each there are \(O(q)\) choices of \(s,t\) by the nonzero cubic \(G_i=0\). In either case this costs \(O(n^{4+o(1)})\) for that true \(q\). The original first selector \(p\) is recovered from \(t=T_{\mathbb Z}(U_i)-T_{\mathbb Z}(U_k)\ne0\) on the chosen four literal first-shore roots, with bounded actual divisor cost. Summing \(q\asymp n\) gives the promised fifth-scale deletion of all simultaneous equal raw source gaps. It is a raw positive source-pair estimate and is not asserted as an unnormalized fourth-trace bound.

Thus the three actual **relative** modular source-role ratios plus a fixed literal relative switched voltage have bounded live target fibres on the clean original set. This removes the line obstruction for this joint signature, rather than asserting that the original signed/positive argument already supplies short menus on all three relative quotient charts. The modular line still can have many points if the voltage is left unpinned.


## 6. With the original voltage, a single source needs only two role reads

For one fixed full true source, freeze \(\lambda=\mathcal R_{00}\) and one source-U reordering value \(\mathcal R_{10}=\lambda\rho\), but do not specify \(\mathcal R_{01}\). Keep the actual \(-H_i\) recut voltage as the third coordinate. Section 1 gives \(\rho\ne1\). With \(a_0=S/(\rho-1),a_1=\rho a_0\), the exact q-score formulas are
\[
 A=a_0+a_1 L,\quad B=a_1+a_0/L,\quad
 C=\frac{(1+L)(a_0+a_1 L)}{L+\lambda},\quad D=\frac{\lambda}{L}C.
\]
The exceptions \(\lambda=1\) or \(\lambda\rho=1\) are exactly the [unit-ratio same-plane cutoff](support-native-phase-swap-exact-squareclass.md#1-the-actual-quotient-including-both-endpoint-gauges) before or after the specified source-only reordering. Each is paid on the original positive source.

Otherwise at \(L=-\lambda\) the two V-shore scores \(C,D\) have opposite simple poles, while the U-shore scores \(A,B\) are finite. Every positive-dimensional live raw-root component maps nonconstantly to \(L\) (fixed \(L\) fixes all scores and leaves finitely many cubic lifts), so its normalized projective curve has a place above \(L=-\lambda\). There both V roots diverge and both U roots stay finite. Hence \(D_1=f(Y)-f(V)\) has a pole, while \(q_1,q_2\) diverge and the bracket in the exact formula
\[
 H_i=(g_i-D_1)\left(\frac{q_1}{q_1-s_i}+\frac{t_i}{q_2-t_i}\right)
\]
tends to one. Thus \(H_i\) is not constant on any such component. The common q-score equation has degree three in the physical raw target slots, the two role ratios each clear to degree at most six, and the literal voltage clears to degree at most five. The isolated-intersection bound gives at most \(3\cdot6\cdot6\cdot5=540\) live q-root targets, hence true targets on the injected source.

An actual rooted short menu for these **two** ratio values and the existing voltage therefore uses the same \(n^5\) source/selector budget times the genuine menu cardinality. The modulo-q voltage cannot be treated as fixed if the original operator has actually summed it out. This is a finite-fibre improvement, not a new menu supply.

[Regression](../experiments/check_support_native_three_role_quotients.js) tests 350608 clean q-score target tuples against fixed true \(p=47,q=83\) literal vertices, the at-most-two single-source and at-most-four nondegenerate relative fibres, all 52 actual modular exceptional targets in this test's unique label triple and their exact score-code collinearity, and the rank of the pure infinity valuations. “Actual modular” there means score residues consistent with the formal graph, not additional true integer lifts beyond the specified physical fixtures.

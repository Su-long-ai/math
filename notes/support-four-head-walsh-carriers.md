# The weighted Walsh carrier reduces to bounded-degree four-head webs

**The unrestricted scalar theorem is open.** This is a further narrowing of the actual arithmetic alternative in the [robust prescribed-horizontal dichotomy](https://github.com/Su-long-ai/math/blob/2cebf8a437b0ca187a8e3da52f309dfc14e973c9/notes/original-robust-walsh-prescribed-horizontal-dichotomy.md). It does not discard all surfaces containing both distinguished lines or all fixed-degree four-webs. It does remove **growing-degree irreducible components** uniformly, with no coefficient-height assumption, by using both genuine signed heads of **both** chords and Guth–Zahl's surface-local (not ambient point-count) theorem.

## 1. Statement on the actual integer rows

Use the usual strict positive-score cubic tail, with \(f(x)=x^3+\kappa x\), \(A\subset[1,M]\), \(|A|=n\). Work at the genuine nonzero exact row level \(t=f(x)-f(y)-f(u)+f(v)\), with all four distinct physical roots and nonzero directed scores. Set
\[
   j=x-y,\quad k=u-v,\quad g=f(x)-f(y),\qquad
   G_z(J)=f(z)-f(z-J)=J^3-3zJ^2+(3z^2+\kappa)J .
\]
The true map from a row to \((j,k,g)\) is injective on this one-sign tail (or bounded-to-one on the usual signed charts). No residue or abstract scalar graph is being counted.

For any supplied nonzero surface \(F(J,K,G)=0\) of total degree \(D\), and every \(\epsilon>0\), there is a fixed \(d_0=d_0(\epsilon)\) and a fixed \(D_0=O_\epsilon(1)\) such that, apart from at most
\[
                         O_\epsilon(M^\epsilon D^2 n+D^4)              \tag{1}
\]
true rows, all rows on \(F=0\) lie on complex-irreducible components \(Z\) of degree at most \(D_0\) with the following property. On a Zariski-open part of \(Z\), through each point pass **four distinct** irreducible curves in \(Z\) of degree at most \(3d_0\): two in the upper family \(G=G_z(J)\) with \(J\) nonconstant, and two in the lower family \(G=t+G_w(K)\) with \(K\) nonconstant. The generic family parameters \(z,w\) here are complex, not claimed to be actual roots; their finite input at the real points is from the four genuine signed endpoints.

This can be intersected **componentwise** with the earlier two-distinguished-line and multi-slope necessary conditions. In particular the [all-endpoint local slope refinement](https://github.com/Su-long-ai/math/blob/f52f46fc42f7397adb0ceb32da0416cdcdc92eb7/notes/original-all-signed-head-local-slope-obstruction.md) lets the two curve families in the conclusion themselves be restricted to the true bounded-degree, full-cubic multi-slope patterns, as explained below. On the logarithmic Walsh bank (\(D=O((\log M)^2)\)), (1) is negligible on the original hard \(U\ge n^{1+\delta_0}\) levels with fixed \(\delta_0>0\), \(M\le n^C\), after choosing \(\epsilon\) sufficiently small.

## 2. Pay everything except regular low-degree slices at each physical endpoint

Fix a complex-irreducible component \(Z\) of degree \(d_Z\), with defining polynomial \(F_Z\). At each actual signed upper head \(z=x\) or \(-y\), its trace is the plane curve
\[
             F_Z(J,K,G_z(J))=0
\]
of degree at most \(3d_Z\). The trace at a signed lower head \(w=u\) or \(-v\) is analogous with \(G=t+G_w(K)\). An identically zero upper trace implies the irreducible factor \(G-G_z(J)\) equals \(F_Z\) up to a constant; at most one upper signed head causes this (and likewise one lower). At any particular actual signed head there are at most \(M^{o(1)}n\) true rows: choose its true mate, then the nonzero complementary cubic score reads the other pair at divisor cost. Pay these exceptional heads.

For an upper trace, remove its components with \(J\) constant: each fixes the actual upper chord at the known signed head, and then the complementary nonzero directed score has \(M^{o(1)}\) lifts. The same argument discards constant-\(K\) components in a lower trace. Do **not** discard a horizontal-\(K\) component of the upper trace by claiming this cap; it need not fix the upper chord. Next pay components of degree \(d>d_0\) by [Binyamini–Cluckers–Novikov, Theorem 1](https://arxiv.org/html/2302.04209v2#S1.SS1), on the actual \((J,K)\) plane with height \(O(M)\). This is precisely the coefficient-uniform high-degree slice bound used in [the one-slope theorem](https://github.com/Su-long-ai/math/blob/d9f118e882602544bfdf36ec2c435c32aabc9303/notes/original-one-slope-gap-score-carrier.md). Taking \(d_0\) large enough in terms of \(\epsilon\), the cost is \(O_\epsilon(M^\epsilon d_Z^2)\) per signed head by summing squared degrees; a physical point has only boundedly many lifts once its head and both gaps are given. Complex components not defined over \(\mathbb Q\) have at most \(d^2\) integer points, by intersection with a nontrivial conjugate (or recover the unique equation from more points by Bézout and rational monomial evaluations).

Lift each remaining upper plane curve with \(J\) nonconstant to the graph \(G=G_z(J)\) in \(\mathbb C^3\). The graph embedding is an affine isomorphism onto its image, and the lifted curve has degree at most \(3d_0\): a generic plane pulls back to a polynomial of degree at most three in the plane coordinates. The same holds for the lower family. Each slice has \(O(d_Z)\) components and there are at most \(2n\) possible signed heads per family. Curves singular at the counted point can be removed for \(O_\epsilon(d_Z n)\): for an irreducible complex plane curve of bounded degree the affine singular points are bounded by Bézout with a nonzero partial derivative, and the graph lift preserves regularity. Thus, after \(O_\epsilon(M^\epsilon d_Z^2n)\), each true point remaining has a regular low-degree curve at all four actual signed heads.

Different upper signed heads cannot give the same lift with \(J\) nonconstant, since
\[
       G_z(J)-G_{z'}(J)=3J(z-z')(z+z'-J).
\]
Similarly different lower heads cannot give a common lift with \(K\) nonconstant. There is one further real mixed coincidence cost: if an upper lift is also a lower lift, it lies in \(G=G_z(J)=t+G_w(K)\) for two fixed heads \(z,w\in A\cup(-A)\). Its actual signed mates have the exact score difference
\[
                    f(z-j)-f(w-k)=f(z)-f(w)-t .
\]
The right side cannot vanish on a private physical row (the odd cubic is injective on the declared signed score palette). A nonzero score difference of polynomial height has \(M^{o(1)}\) signed actual lifts. Because both variables \(J,K\) are nonconstant on a common lift, its upper and lower heads are unique, so charging once per such curve costs \(M^{o(1)}d_Z n\). This establishes that **four distinct regular curves** pass through each remaining true point, not two labels on one physical curve.

## 3. Contagion on one actual component

Use [Guth–Zahl, *Algebraic curves, rich points, and doubly-ruled surfaces*, arXiv:1503.02173](https://arxiv.org/pdf/1503.02173), Proposition 10.2, Corollary 12.1 and Proposition 3.5. Their \(\mathscr C_{3,e}\) is a fixed-complexity constructible parameter space for irreducible curves of degree \(\le e=3d_0\). The subfamily which has \(J\) nonconstant and is contained in some graph \(G=G_z(J)\) is also constructible of bounded complexity, uniformly in \(\kappa\): express the containment as absence of a violating point on the curve, project it, and then project \(z\). The graph is of fixed degree. The analogous lower subfamily and their union have the same property uniformly in \(t,\kappa\). This uses the actual curve parameter/incidence construction in their §3 and Chevalley's theorem, not a field-size count. Work over \(\mathbb C\), so the characteristic hypothesis causes no loss. If the actual carrier has both multiple global slopes, use the all-endpoint refinement to pay its one-slope slice factors first. In the upper family now also require that the projected nonzero plane equation \(C(J,K)\), of the fixed degree cap, has at least two lower ties in \([0,1]\) for the orders of its true coefficients at the **whole** monic cubic \(G_z(J)-t\); likewise use \(G_w(K)+t\) after exchanging the roles in the lower family. This extra condition is constructible of fixed complexity: record the finite pattern of coefficient degrees and the orders of divisibility by powers of a monic degree-three polynomial, using polynomial remainder division in fixed degree. The accepted order patterns are a fixed finite union of cases, and the plane equation and head are finite-dimensional existential parameters. At every physical retained head this is exactly the local condition of the cited all-endpoint theorem. On the generic complex family it is a full-cubic divisibility condition, not an assertion of irreducibility of this cubic over \(\mathbb C\).

Choose the fixed jet order used by Corollary 12.1 for these families and \(s=2,4\). At a true point each appropriate regular curve **is contained in** \(Z\), so it is a valid tangent jet of that order. Accordingly each remaining point is a 2-flecnodal point for each typed family and a 4-flecnodal point for the union. Proposition 10.2 says that if at least \(C d_Z^2\) curves of the appropriate family in \(Z\) each carry at least \(C d_Z\) such points, then the same flecnodal condition holds on a nonempty Zariski-open subset of this very \(Z\). Corollary 12.1 promotes those generic finite jets to actual contained curves. Constants depend only on \(d_0\) and fixed family complexity.

Here is why the threshold can be used even on a roster much smaller than \(n^{3/2}\). For each typed family declare its physical lifts rich at threshold \(C d_Z\). The true points lying on any nonrich curve cost \(O_\epsilon(d_Z^2 n)\) since there are \(O(d_Z n)\) available signed lifts. If one typed family has fewer than \(C d_Z^2\) rich curves, its surviving true points lie in intersections of pairs of its rich curves, costing \(O_\epsilon(d_Z^4)\) by bounded-degree Bézout. Otherwise both typed families pass the surface-local contagion threshold; the union does too, because each remaining point lies on four distinct curves. Intersect the three generic opens. There are at least two curves of each type and at least four distinct total, so one can choose two of each with no repetition. Proposition 3.5 for the doubly ruled surface now gives \(d_Z\le D_0=O((3d_0)^2)\). This does **not** apply the ambient three-dimensional \(O(n^{3/2})\) two-rich bound (which would be too large at tiny excess); it uses a single supplied irreducible component and the \(d_Z\)-dependent local threshold.

Pay all losing components with \(\sum d_Z^2\le D^2,\ \sum d_Z^4\le D^4\), proving (1). The retained fixed-degree four-web is not eliminated by the algebraic argument alone; no new estimate for its number of truly private original cubic rows is claimed. In particular an actual successor must use the \(j\mid g,\ k\mid g-t\) arithmetic or some further structure of these **same** four head families, not just the fact that the curves are low degree.

## 4. A genuine four-web with all four multi-slope patterns really exists

The narrowing is not an automatic algebraic exclusion. For any \(t\ne0\) set
\[
                      F_c(J,K,G)=G(G-t)-JK(c+J+K).
\]
This surface is irreducible over \(\mathbb C\): it is monic quadratic in \(G\), and its discriminant \(t^2+4JK(c+J+K)\) has odd total degree, hence is not a square even in \(\mathbb C(J,K)\). It contains both entire distinguished lines. Put \(Q_z(J)=G_z(J)/J\). On the upper trace, after deleting \(J=0\), the projected curve is
\[
               Q_z(J)(G_z(J)-t)-K^2-(c+J)K=0.
\]
It is irreducible over \(\mathbb C\): its quadratic discriminant in \(K\) has degree five in \(J\), again odd. Its three coefficient orders at the monic cubic \(G_z(J)-t\) are \(1,0,0\), since that cubic is coprime to \(Q_z\) for \(t\ne0\). The ties are exactly \(0,1\). The lower trace is symmetric with \(G_w(K)+t\). These projected slice curves have degree five. A common upper and lower lift would project into \(G_z(J)-G_w(K)=t\), a nonzero degree-three equation, which cannot contain such an irreducible degree-five curve. Thus the four families are genuinely distinct at generic points and all have the required multiple ties. For a true pure-cube instance take \((x,y,u,v)=(8,19,29,12)\), \(t=-29008\), \(c=769135\). The row lies on this \(F_c\), and even the four local monic cubics are irreducible over \(\mathbb Q\). This is **not** a rich-corpus counterexample. It shows that a successful exclusion of the residual four-webs must use arithmetic occupancy, not just algebraic existence, irreducibility or the stated boundary slopes.

[Exact slice regression](../experiments/check_support_four_head_walsh_carriers.js) checks the two actual signed heads, the common-curve binary readout, and distinctness of the four typed slices away from the explicit paid loci, on genuine nonzero cubic rows. It does not check the external algebraic-geometric contagion theorem by finite simulation.

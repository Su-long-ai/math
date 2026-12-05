# Sparse native supersaturation on every scale-invariant both-boundary carrier

Follow-on to [the genuine partial spread reduction](https://github.com/Su-long-ai/math/blob/4b467b7d94d18bd45d27c8f78cdb2fa837fc207b/notes/support-horizontal-partial-spreads.md) and [the weaker general ramification result](https://github.com/Su-long-ai/math/blob/9322431b5660b3c00d6dcc4e0b57d2179569d426/notes/support-native-carrier-ramification.md). This note proves a **sparse** bound, for arbitrary actual subsets, on the entire homogeneity class. It is not a complete-spread classification and is not a scalar theorem on the nonhomogeneous carriers.

## 1. Statement and literal collision

Let \(q\) be a prime of sufficiently large characteristic in terms of \(d\), and \(h,t\in\mathbb F_q^\times\). Let \(F(J,K,G)\) be absolutely irreducible of total degree \(\le d\), positive degree in \(G\), with \(F(0,K,0)=F(J,0,t)=0\), **homogeneous in \(J,K\) jointly while \(G\) has weight 0**. In the unit chart the native horizontal collision is
\[
 \Delta G\,\Delta(JK)=h\,\Delta J\,\Delta K,\qquad \Delta J\,\Delta K\ne0
\]
at a unique finite nonzero \(\lambda=\Delta G/\Delta J\), with \(\lambda J-h,\lambda J'-h\ne0\). Any subset of pairwise noncolliding actual points of \(F\) has size \(O_d(q^{7/4})\). On the explicitly retained open chart, for any nonnegative weights \(w\) there is the quantitative inequality
\[
 \sum_{a,a'} w(a)w(a')\,1_{\mathrm{retained\ live\ collision}}(a,a')
 \ \ge\ {(\sum w)^2\over q-1}-O_d(q^{3/4})\sum w^2 .
\]
Removing \(O_d(q)\) possible vertices suffices to enter the open chart, with no claim on the total of arbitrary weights supported solely on removed vertices. The graph edge test remains the original \(H=h\) on the two genuine rows, with only fixed algebraic vertex/edge deletions.

To see the radial action, put \(Z=J+K\), \(r=J/Z\), and \(a(r)=r(1-r)\). In \(Z\ne0\) the equation becomes a plane base curve \(B(r,G)=F(r,1-r,G)=0\), independent of \(Z\in\mathbb F_q^\times\); this curve is absolutely irreducible by the chart isomorphism. Both \(r\) and \(G\) are nonconstant, since the curve contains \((0,0)\) and \((1,t)\). Let \(\mathcal C\) be its smooth projective normalization, and on both ends delete the finitely many chart boundary, singular, or ramified points when needed (see below for additional exceptions). The retained base points embed bijectively in the actual coordinates, and their fibres have scale \(Z\). Each fixed base-coordinate divisor of bounded degree costs \(O_d(1)\) base points and hence \(O_d(q)\) total vertices.

Take bases \(b=(r,g), b'=(s,g')\) with \(r\ne s,g\ne g'\), and scales \(Z,T\). Put \(x=T/Z\), \(u=g-g'\). The original collision minus its right side, divided by \(Z^2\), is the quadratic \(A+B_0 x+C x^2\), where
\[
 A=(u-h)a(r),\quad
 B_0=h(r+s-2rs),\quad
 C=(-u-h)a(s),\qquad
 \mathcal D=B_0^2-4AC=h^2(r-s)^2+4a(r)a(s)(g-g')^2.
\]
There are at most two qualifying \(x\in\mathbb F_q^\times\) (for \(a(r)a(s)h\ne0\), \(A,C\) cannot vanish simultaneously). If either actual difference \(\Delta J\) or \(\Delta K\) vanishes, the equation with \(u\ne0\) forces the other to vanish as well, hence \(r=s\), which is excluded. It also cannot have \(\lambda J=h\) or \(\lambda J'=h\): from \(K(\lambda J-h)=K'(\lambda J'-h)\) both would have to vanish, contrary to distinct \(J,J'\). Thus this is a literal, not spurious, intersection. The excluded base pairs with equal \(r\) or \(g\) have degree \(O_d(1)\) in both directions, even when \(G\) is multi-valued over \(r\). The same is true of pairs with \(A C=0\) on \(a(r)a(s)\ne0\). These pair deletions cost \(O_d(1)\) operator norm on each radial character block, not \(O(q)\).

## 2. The discriminant has a genuinely mixed simple moving zero

Work over the algebraic closure, and normalize \(\mathcal D\) by \((r-s)^2\) where possible. A pole of \(g'\) exists on \(\mathcal C\) since \(g'\) is nonconstant. Fix one of order \(m>0\) and let \(z\) be a parameter there. We produce a simple mixed zero of the rational function
\[
 \delta=h^2+\frac{4a(r)a(s)}{(r-s)^2}(g-g')^2
\]
on \(\mathcal C\times\mathcal C\).

* If the \(s\)-value at the pole is finite other than \(0,1\), let the source approach a point over \((r,g)=(0,0)\). With source parameter \(w\), \(r\) vanishes to some order \(e>0\) and \(g\) stays finite, while \(a(s)/(r-s)^2\) tends to a nonzero constant at \(w=z=0\). The leading terms under \(w=z^{2m/e}y\) are \(h^2+c y^e\), \(c\ne0\). If \(s\) has a pole, the same assertion follows from \(a(s)/(r-s)^2\to-1\).
* If the pole of \(g'\) lies above \(s=b_0\in\{0,1\}\), use the source boundary point over \((r,g)=(b_0,0)\) when \(b_0=0\) and over \((1,t)\) when \(b_0=1\). Write \(r-b_0\) of order \(e\) in \(w\), \(s-b_0\) of order \(e_s\) in \(z\). Put \(w=z^{(e_s+2m)/e}y\). Then \(r-b_0\) has strictly higher order in \(z\) than \(s-b_0\), and \(a(r)a(s)/(r-s)^2\) has leading term \(c_0 w^e/z^{e_s}\), \(c_0\ne0\). Again the leading normalized discriminant is \(h^2+c y^e\).

These computations can be made in power series after adjoining an \(e\)-th root of \(z\). The limiting equation has simple nonzero roots as the characteristic exceeds \(O_d(1)\). Hensel lifts them to actual simple zeros in the target Laurent-series extension; its derivative in \(w\) is nonzero for generic \(z\), and the derivative in \(z\) is also generically nonzero since the leading exponent numerator is \(\le O_d(1)<\operatorname{char}\). Equivalently the mixed divisor obtained is reduced and its two projections are generically separable. Its points have \(w\ne0\) of positive valuation, so the divisor dominates **both** curves, and at its general point \(r\ne s\), \(a(r)a(s)\ne0\), and the original discriminant \(\mathcal D\) has the same simple zero. This is independent of whether any normalization point is \(\mathbb F_q\)-rational. In particular it covers a pole of \(g'\) on a different normalization branch over the *same* axis, not just the rational graph.

All degrees are bounded in terms of \(d\): divisors of the fixed rational functions \(r,g,s,g'\) and their bounded-degree expressions, their intersections on the product, and ramification of the fixed-degree projections. Consequently one can delete \(O_d(1)\) source points so every remaining source \(b\) has a geometric target point \(c_b\) at which \(\mathcal D_b\) has a simple zero. The target may be chosen outside all fixed boundary and pole divisors. The function \(b'\mapsto\mathcal D(b',c_b)\) is not identically zero: substitute one of the two boundary points of the source, with \(r\ne r(c_b)\), to obtain \(h^2(r-r(c_b))^2\ne0\). Its number of zeros or poles is \(O_d(1)\). Thus for each good \(b\), except \(O_d(1)\) other \(b'\), their discriminants define geometrically **different** quadratic fields over the target curve. For the principal block this same simple odd zero proves that \(\mathcal D_b/\mathcal D_{b'}\) is not geometrically a square.

## 3. A simple Kummer zero on a true quadratic sheet

For each source \(b\) outside another \(O_d(1)\) vertices, there is a geometric target \(c\) with \(g(c)=g(b)-h\), at which \(A\) has a simple zero and \(B_0 C\ne0\). Avoid the fixed target poles, the ramification values of \(g\), and \(r=0,1,\infty\) by deleting the \(O_d(1)\) corresponding source points. The only remaining concern is \(B_0=0\), equivalently \(r(c)=\tau(r(b))\) for \(\tau(r)=r/(2r-1)\) (the projective interpretation at \(r=1/2\) only affects finitely many vertices). Suppose every target in the generic fibre of \(g(c)=g(b)-h\) had this value. Then \(r\) is constant on general fibres of the separable \(g\)-map; thus \(r=T(g)\) for a rational \(T\) of bounded degree. We obtain \(T(g-h)=\tau(T(g))\), and \(\tau^2=1\) gives \(T(g-2h)=T(g)\). A nonconstant rational function invariant by a nonzero translation in characteristic \(p\) has degree at least \(p\) (a generic fibre contains the length-\(p\) orbit); contradiction. The characteristic-zero version is also immediate since its orbit is infinite. The bounded exception assertion follows by taking a component of the fixed correspondence \(g(c)=g(b)-h\) not contained in \(B_0=0\): by separability each such component dominates both base curves, and its intersections with \(B_0=0\) and the other excluded loci have bounded degree.

At this chosen point \(c\), the two roots of the scale quadratic are distinct, one with a simple zero, the other a finite unit. For any other source \(b'\), aside from \(O_d(1)\) choices, its row discriminant \(\mathcal D_{b'}(c)\) is a unit and \(A_{b'}(c)C_{b'}(c)\ne0\). The latter gives finitely many \(g(b')\) values and the former follows from the boundary test just as in §2. On its quadratic cover both scale roots at \(c\) are therefore finite units. On the normalized **geometrically integral** fibre product of the two different quadratic covers, the quotient of the scale roots has a simple zero. The covers are both unramified over \(c\); thus passing to the product does not double the zero. This simple zero detects every nontrivial multiplicative character, including the quadratic one.

## 4. The Mellin norm and the physical inverse-sieve payment

For each multiplicative character \(\chi\) of \(\mathbb F_q^\times\), Mellin transform in the radial coordinate (orthonormal normalization \((q-1)^{-1/2}\)) gives the exact block
\[
 K_\chi(b,b')=\sum_{x\in\mathbb F_q^\times:\,A+B_0 x+C x^2=0}\chi(x)
\]
up to replacing \(\chi\) by its conjugate, with the base-pair deletions from §1. This is a decomposition of the original incidence, not a free average over added weights. The principal block is the all-ones matrix plus \(\chi_2(\mathcal D)\) and a bounded-degree entry error. The exceptional pairs \(A C=0\) and equal base coordinates are bounded in each row and column as explained in §1; at \(\mathcal D=0\) each nondegenerate quadratic has exactly one root, matching \(1+\chi_2(0)\).

For the principal error block, the row Gram away from \(O_d(1)\) other rows is \(O_d(\sqrt q)\) by the bounded-degree curve character bound applied to the nonsquare quotient of discriminants. For every nonprincipal block, the row Gram is the complete sum of \(\chi(x/x')\) on the appropriate quadratic fibre product, up to \(O_d(1)\) points above removed pairs, poles or singular chart values. The curve has bounded genus by Riemann--Hurwitz and the zeros/poles of its function have bounded total degree. By §3, the rank-one Kummer sheaf is geometrically nontrivial, so the sum is \(O_d(\sqrt q)\). For the uniformity in \(\operatorname{ord}\chi\), use [Deligne, Weil II, Thm. 3.3.1](https://www.numdam.org/item/PMIHES_1980__52__137_0/), the compact-support trace formula, and the tame rank-one Euler characteristic formula: \(H_c^2=0\) by nontrivial geometric character, and the \(H_c^1\) dimension is bounded by the genus and number of missing points, not by the cover degree \(\operatorname{ord}\chi\). A simple geometric zero guarantees that nontriviality for all orders.

There are \(O_d(q)\) possible base points and entries are bounded by 2. For a fixed row the finitely many bad Gram entries, including diagonal, are \(O_d(q)\) individually, and every other entry is \(O_d(\sqrt q)\). Thus the Gram row sum in absolute value is \(O_d(q^{3/2})\), giving
\[
 \|K_\chi\|\ll_d q^{3/4}\quad(\chi\ne1),\qquad
 \|K_1-\boldsymbol1\boldsymbol1^*\|\ll_d q^{3/4}.
\]
Parseval on the **actual** weight vector then gives the claim of §1: only the principal rank-one supplies \((\sum w)^2/(q-1)\). An independent set with unit weights on each retained distinct point must satisfy \(|A|^2/(q-1)\ll_d q^{3/4}|A|\). Adding the discarded \(O_d(q)\) possibilities leaves \(O_d(q^{7/4})\).

On a fixed bounded-degree polynomial-height integer carrier, a nonzero fixed-degree Noether form for geometric irreducibility and the nonzero height-bounded constants exclude only prime divisors of a polynomial-height integer; outside those and a bounded-characteristic cutoff this proof runs directly on the reduced curve, not by selecting primes splitting a branch. Now apply [the original physical inverse-sieve lemma, §1](https://github.com/Su-long-ai/math/blob/4b467b7d94d18bd45d27c8f78cdb2fa837fc207b/notes/support-horizontal-partial-spreads.md) to the remaining actual Walsh-independent stock, with \(\eta=1/4\) and \(Q=(\log M)^B\), \(B>8\). Its required bank size is \(O(Q^{7/8}\log M/\log Q)\), smaller than the available bank, and the actual per-level cost becomes \(L n Q^{7/8}\), \(L=M^{o(1)}\). Hence all scale-invariant both-boundary carriers are excluded from a hard \(n^{1+\delta_0}\) residual at polynomial height. No invariance under scaling \(J,K\) has been shown for the other carriers; their native operator does not split into these Mellin blocks.

## 5. Exact algebraic (degree four in \(G\)) regression model

Use \(F=J(G^4-G+1)-(J+K)G^2\), \(t=h=1\). This is a true scale-invariant irreducible carrier chart: the base curve parameter is \(g\), with \(r=g^2/(g^4-g+1)\). At source \(g=y z^2\) and target \(g'=1/z\), both \(r,s\) tend to zero, but \(r\sim y^2z^4\) and \(s\sim z^2\); the normalized discriminant tends to \(1+4y^2\). These are the simple roots in the same-axis pole case. Some \(r=s,g\ne g'\) have \(J=J',K=K'\) at equal scales; they really are spurious infinity meetings, explicitly removed in §1. The model is an exact test of the native chart, not a claim that its special equation alone supplies a hard physical stock.

Standalone regression: `node experiments/check_support_native_scale_mellin.js`.

# B10 switched-class fan: multiquadratic covers leave only lines or arithmetic cells

A refinement of the [large-gcd fan inverse](support-b10-fan-squareclass-large-gcd-inverse.md) and its [two-sheeted payoff](support-b10-fan-switched-square-double-cover.md). For a fixed class, or a sufficiently small power-size menu of actual classes, **every nonlinear geometric carrier** detected by that inverse can be paid on the same fan. What is still open is the true same-line or arithmetic residue carrier. On two simultaneous small-class columns the remainder really lies on two true individual column lines on the same records, not necessarily on one four-slot affine line.

## 1. A choice of real base rows gives independent classes on any nonlinear carrier

Fix one actual fan of \(F\) rows, one lower column, and its raw ternary level
\[
        f(x)-f(y)-\varepsilon f(z)=C_0.
\]
Let \(C\) be a geometrically integral curve in that level of bounded degree \(e\), with irreducible plane projection \(Q(x,y)=0\). Fix a positive integer \(r\), depending only on fixed power exponents. The base rows may be drawn from **the entire actual fan**, not just \(C\). The local slot cap gives \(M^{o(1)}\) rows for each prescribed literal coordinate.

If one coordinate is constant, then \(C\) allows only \(M^{o(1)}\) actual rows and is not thick. The exceptional nonlinear \((1,1)\)-bidegree projection is also divisor-sized: write \(Q=a xy+b x+c y+d=0\), where \(a\ne0\), \(ad-bc\ne0\), and
\[
       (a x+c)(a y+b)=bc-ad .
\]
A rich such projection has an integral equation of polynomial height. Indeed any five distinct actual \((x,y)\) on it with these coordinate degree restrictions determine its coefficient kernel by Bézout (another independent polynomial of total degree two could have at most four common points without sharing this integral component), and use integral minors in the four monomials. Thus the right side is a genuine nonzero integer of polynomial height; choose each factor by divisors, and \(z\) and the last column then cost bounded/divisor multiplicity. A smaller recovered set cannot count as a rich carrier. If a geometric component is not defined over \(\mathbb Q\), its true rational points lie in a finite intersection with a distinct conjugate, so are likewise harmless.

Otherwise, for a nonlinear \(Q\) one can choose orientation so \(\deg_Y Q\ge2\). Write the selected true base rows as \((s_i,t_i)\), \(1\le i\le r\), and discard selections with any of the following defects:
* some \(s_i\) is an exceptional value for the \(x\) projection of \(Q\) or the normalization of \(C\);
* two \(s_i\) coincide;
* \(Q(s_i,t_j)=0\) for any \(i\ne j\).

There are only \(O_d(1)\) exceptional projection values; the set of candidate \(t_j\) at any supplied \(s_i\) in the third item has bounded size because \(Q\) is not vertical, and the coordinate multiplicity is divisor-sized. Consequently the number of excluded **ordered base tuples** is \(O_{d,r}(M^{o(1)}F^{r-1})\), independently of how their neighbors are selected. The same argument may choose the other orientation if both degrees are large. For an affine line target, use the same conditions but draw base rows **off that target line**; constant/varying coordinates on the line are dealt with as above. For a bounded union of genuine lifted components over one such line, include the finitely many branch exceptions of all components in the first item.

For every surviving tuple, the \(r\) functions
\[
        G_i=(x-s_i)(t_i-y)
\]
are independent squareclasses over \(\overline{\mathbb Q}(C)\). Indeed at \(x=s_i\) choose among the at least two distinct finite resulting \(y\)'s one not equal to \(t_i\), and lift to a genuine geometric point of \(C\). No other anchor's \(t_j\) equals any \(y\) of that fibre, and its \(s_j\) is different. Thus \(G_i\) has a simple zero there and all \(G_j\), \(j\ne i\), have valuation zero. This separately witnesses every parity vector. On a target affine line the one candidate \(y\) is different from \(t_i\) because the base row was chosen off the line. A base row *on* the target line instead gives a square times a constant and is the real residual.

## 2. Simultaneous actual squareclasses have degree \(2^r e\), not just \(2e\)

For each target whose actual signed products have specified classes \(D_1,\dots,D_r\), use the exact \(r\) integer conditions
\[
        D_i w_i^2=G_i(x,y),\qquad |w_i|\ll_P M .
\]
They concern the actual same target root tuple. The independent parities give a geometrically integral multiquadratic extension of degree \(2^r\). Over the affine ring the monic relations in the new \(w_i\)'s define a free module of rank \(2^r\); it embeds in the same generic field extension, so no additional affine curve components are hidden. The cover has degree exactly \(2^r e\): intersect generically with a hyperplane in the old coordinates for the lower bound; the degree-\(e\) cylinder intersects \(r\) quadrics for the upper bound. Coefficient height does not occur in the following uniform integral estimate.

By [Paredes–Sasyk, Theorem 1.9, number field \(K=\mathbb Q\)](https://arxiv.org/pdf/2101.12174), each fixed class tuple has \(O_{d,r}(M^{1/(2^r e)}\log(2M))\) true integer points in this exact lifted curve. The real last-column completions are divisor-sized because its score is already known from \(z\). If each base row supplies its own list of at most \(J\) genuine integer classes, a surviving base tuple therefore has at most \(M^{o(1)}J^r M^{1/(2^r e)}\) common actual target rows. The conclusion holds for arbitrary adaptive base menus; no bound on an unexposed target-hashed class was used.

## 3. Actual dense pair loss and line-cell decomposition

Let a target carrier contain \(K\) genuine rows, and let \(E\) be the number of flagged ordered edges into it from the whole \(F\)-row fan, or only from off-line base rows if its projection is a line. Flagged edges use the actual class menus. If \(E\ge FK F^{-\xi}\), then by Jensen, if \(d_t\) is the degree into target \(t\),
\[
    \sum_t d_t^r\ge K(F^{1-\xi})^r .
\]
The total contribution from the excluded anchor tuples is at most \(M^{o(1)} K F^{r-1}\), because each tuple can contribute at most \(K\) targets. For \(r\xi<1\) and \(F\ge M^\nu\), this is a fixed power smaller. Some admissible \(r\)-tuple has therefore \(\gg K F^{-r\xi}\) real common targets. This contradicts the lifted estimate whenever \(K\ge F^{1-\rho'}\), \(J\le F^\theta\), and
\[
             \rho'+r(\xi+\theta)+\frac{1}{2^r e\nu}<1
\]
by any fixed margin. Thus in that range the genuine pair loss for removing this target carrier is at most \(O(F^{1-\xi}K)\) (off-line only for a line). It is immaterial whether its internal subgraph was dense. The same bound for an affine line projection is valid for its **whole** set of target rows over that line: there are only boundedly many exact cubic lift components, apply the admissible-anchor test to all at once and sum; take the worst \(e\ge1\).

For example choose \(r\) with \(2^r\nu>8\); the inequality simultaneously holds for all degrees with \(0\le\theta\le1/(4r)\), \(\xi=1/(4r)\), and \(\rho'<1/8\). This includes all fixed small-class menus. The bounds are insensitive to small fixed slack changes in these numbers.

Now assume the original real fan has \(\gg F^{2-e_0}\) **symmetric** bad pairs with \(|D|\le F^\theta\) on this column. After the adaptive individual-class cut they have actual squarefree gcd \(\ge F^\eta\), for any fixed \(0<\eta<1-\tau-\theta/2\), with \(e_0\) chosen smaller than the original \(\tau/2\) loss. Apply the large-gcd inverse to its still uncovered row subfan as long as a fixed fraction (say one tenth) of the original bad pairs remain. Its size is then \(\gg F^{1-e_0/2}\); use the inverse with \(\nu/2,\eta\) and an arbitrarily small fixed \(\rho\), then \(e_0\) much smaller than its determinant-density threshold and \(\xi\). Any recovered genuine carrier has \(K\ge F^{1-\rho-e_0/2-o(1)}\). If the output is an actual arithmetic cell, preserve it as an unresolved alternative. If the output is nonlinear, remove its recovered rows at cost \(O(F^{1-\xi}K)\) in the *original flagged pair count*. If the output is a line, record the true pairs internal to all the actual rows on that line, and strip the whole such line subfan; its pairs to outside the line cost \(O(F^{1-\xi}K)\). Symmetry of class magnitude justifies using incidence in either direction for deletion. Summing over the disjoint removed row sets costs at most \(O(F^{2-\xi})\), irrespective of the number of peeled carriers; this is \(o(F^{2-e_0})\). Therefore, unless an actual arithmetic output was found, at least a fixed large fraction of the originally marked real pairs is internal to a disjoint list of real affine-line subfans. These are same projected line pairs, not just a point on some arbitrary algebraic carrier.

If the **same original flagged pairs** have both column products small and both true gcd thresholds, do this twice, once for each column's actual projection. Without an arithmetic outcome, choose the one-tenth stopping threshold in each, so the two retained pair sets have a positive actual intersection; compare against their one common input graph, not independently reselected rows. Each line list has at most \(F^{\rho+e_0/2+o(1)}\) entries by the true sizes at extraction. By pigeonhole, one intersection of line cells has \(\gg F^{2-2\rho-2e_0-o(1)}\) real pairs. These real rows lie on one fixed affine line for each literal lower column. This is *two* individual lines, not the four-slot line already covered; the [two constant *internal* gaps](support-b10-fan-switched-square-double-cover.md#4-two-fixed-internal-lower-gaps-are-already-payable) are a paid subcase. No claim is made that the arithmetic alternative can always be avoided or that the same fan supplies both small-class labels.

[Regression](../experiments/check_support_b10_fan_squareclass_inverse.js) checks three independent odd zeros in the actual nonlinear Mahler parametrization by exact arithmetic (its parameter is birationally recovered by \(z/(x-2)\)), and checks the existing raw line saturation. It does not claim to construct a marked exception or the global unrestricted upper.

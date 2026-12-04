# A third crossed-star relative test: pole-order separation and the remaining cross-parallel corner

**Proved conditional full-space separation for the literal short-panel kernel.** At fixed independent physical left anchors \(i,k\), a curve of actual candidate star states with a generic two-long place at its right head infinity cannot carry a rank-one product with a reference star curve unless the reference curve has a very specific opposite parallel-infinity degeneration over **both** anchor faces. This rules out finite-witness anchor branches, including finite diagonal critical specializations. When both curves have a generic two-long place, the remaining boundary has two explicit opposite equal-score requirements. This is a genuine extra relative test after the earlier two-slice finite-over-head theorem; it does not assert that every physically rich curve avoids the residual or close the original scalar eighth.

## 1. The exact crossed kernel, not a replacement of two independent ports

Use the actual [two-anchor panel](https://github.com/Su-long-ai/math/blob/47e48a9f10c9691c730ef4c4860bac15ade19086/notes/c4-double-holonomy-true-four-column-panel.md) and the [finite-over-head crossed-star target theorem](support-b09-crossed-star-target-image-rigidity.md). Work over the algebraic closure of a good native field of characteristic \(>3\); in particular take the selected mark \(p\mid t\), with distinct regular anchor scores. Use depressed \(f(X)=X^3+\kappa X\), \(Q(X,Y)=X^2+XY+Y^2+\kappa\); a common leading scale does not affect the degrees below.

A reference star \(J=(j;\alpha=(x,y),\beta=(X,Y))\) has exactly the actual witness chords at anchors \(i,k\), respectively. A candidate \(L=(z;c=(a,b),d=(u,v))\) has the same roles. With \(d(s)=f(s_1)-f(s_2)\), true marked scores in this convention are
\[
 d(\alpha)=f(i)-f(j),\quad d(\beta)=f(k)-f(j),\quad
 d(c)=f(i)-f(z),\quad d(d)=f(k)-f(z).
\]
This is the native reduction of the fixed exact original increment, not an extra relation between the two separately chosen witnesses. Write \(\phi_s(t)\) for the original directed literal B09 factor,
\[
 \phi_{(x,y)}(a,b)=
 \frac{[((x-y)Q(a,b)-(a-b)Q(x,y))][f(a)-f(x)]}
      {(a-x)Q(b,y)-(b-y)Q(a,x)} .
\]
The anti-symmetry is exact, \(\phi_s(t)=-\phi_t(s)\). The reduced panel kernel \(B_{LJ}/B_{JL}\) thus is
\[
 T_J(L)=A_j(z)\frac{\phi_{\beta}(c)}{\phi_{\alpha}(d)},\qquad
 A_j(z)=-\frac{\phi_{(i,z)}(k,j)}{\phi_{(i,j)}(k,z)}.       \tag{1}
\]
The actual vertical gauges are not inserted in any of the four crossed edges. A rank-one product means \(T_J(L)=U(J)V(L)\) rationally on a product of normalized irreducible star curves; this is precisely the obstruction when all relative tests from a reference curve are constant on a candidate curve.

## 2. Generic reference specialization versus a two-long candidate place

Consider a candidate curve with a place \(z=\infty\) where each of the two physical witness pairs has **nonzero distinct leading slopes with respect to \(z\)**: \(a/z,b/z,u/z,v/z\) are finite units, with \(a/z\ne b/z\) and \(u/z\ne v/z\). Then \(r_c=a-b,r_d=u-v\) have the same pole order as \(z\). Their literal \(Q\)'s have twice that order by the score identity \(rQ=f(i)-f(z)\) or \(f(k)-f(z)\). Below use units of that common pole order. For a fixed finite source of nonzero gap and score, the original literal \(\phi\) has pole order two at this place: its ordinary factor is dominated by \(j_s Q\), its head score has order three, and its switch denominator has order three with leading coefficient depending only on the two distinct nonzero target slopes. This last leading coefficient is the product of the two slopes times their difference, and is independent of the source coordinates. These arguments work for ramified Laurent places as well; all compared orders are integral multiples of the pole order of \(z\).

For generic reference \(J\) on a curve with nonconstant head \(j\) the two reference scores are nonzero and source endpoints are finite over the function field of that reference curve. The anchor factor \(A_j(z)\) has pole order zero at \(z=\infty\), so \(T_J(L)\) has order zero there.

Now specialize the reference curve at any place \(j=i\). On the generic part of the candidate curve (away from its few fixed coordinates) calculate the **leading reference-place residue** of \(T\), after first removing its vertical \(J\)-valuation. If \(T=U(J)V(L)\), this residue must still have the same pole order zero at the previously chosen candidate \(z=\infty\): it is a nonzero scalar multiple of \(V(L)\). The literal factorization rules this out in almost every possible reference branch.

* The anchor \(A_i(z)\) has order \(+1\) at \(z=\infty\) after specialization. The ordinary numerator for \((i,z)\to(k,j)\) stays quadratic in \(z\), while that for \((i,j)\to(k,z)\) drops to \(-(k-z)f'(i)\) of degree one. The two switch brackets have common nonzero quadratic leading term \((k-i)z^2\). The \(f\)-head differences are nonzero fixed units. Symmetrically \(A_k(z)\) has order \(-1\).
* The opposite reference witness \(\beta\) at \(j=i\) has nonzero finite score. If both endpoints are finite their raw gap is a unit, and its \(\phi_\beta(c)\) residue has order 2. If it goes to infinity, its score stays finite, so both endpoints pole at the same order with their ratio a cube root of unity. Use anti-symmetry to put the diverging chord into the target slot. In the **parallel** branch its raw gap tends to zero, and \(\phi_{\mathrm{fixed}}(\beta)\sim-\tfrac32 X^3\), with leading term independent of the fixed source. After reference normalization the resulting target function has order 0. In a **primitive** branch \(\rho\ne1\) it leads with \(\rho^{-1}Q(\mathrm{fixed})X\), so the normalized target function has order 2. These asymptotics follow directly from the score factor: precisely, \(Q(\beta)=d(\beta)/r_\beta\), and in the parallel case the leading switch coefficient is \(-2j_{\mathrm{fixed}}X^2\); in the primitive case it is \((\rho^2-\rho)X^3\).
* The same-side \(\alpha\) has finite score tending to zero. If its endpoints diverge, the two preceding parallel/primitive conclusions still give orders 0 or 2 in the candidate variable (the smaller target score does not change the leading terms). If its finite gap is a unit, the order is 2 even at zero score. If its endpoints limit to the same finite \(\eta\), divide out the minimum reference valuation of its two ordinary coefficients \(j_\alpha=x-y,Q(\alpha)\). The normalized ordinary expression is then \(J_0Q_d-Q_0r_d\) with \((J_0,Q_0)\ne(0,0)\). Its target order is two unless \(J_0=0\), when it is one. The head and switch leading orders in \(L\), and their source-place residue, stay as above, even if \(f'(\eta)=0\). In particular this is not a claim that a critical virtual endpoint was removed by an actual root cutoff.

Consequently after normalizing at \(j=i\) the order of \(T_J(L)\) is
\[
 1+v_\beta-v_\alpha,\qquad
 v_\beta\in\{0,2\},\quad v_\alpha\in\{0,1,2\}.
\]
Order zero forces **only** \(v_\beta=0,v_\alpha=1\). Thus rank one requires, at every place over \(j=i\), opposite \(\beta\) parallel infinity and same-side \(\alpha\) finite diagonal with smaller valuation for \(Q_\alpha\) than for \(j_\alpha\). At every place over \(j=k\) the roles swap. This proves the extra cut whenever the reference component has even one place failing that exact degeneration; in particular **any all-finite anchor place** suffices. No sign argument or assumption of a rational boundary point is needed.

## 3. The remaining crossed-parallel specialization forces two head-score matches

Suppose both reference and candidate curves have one generic two-long infinity place of the preceding kind. By reciprocity \(T_L(J)=T_J(L)^{-1}\) (with the natural orientations from (1)), both curves must have the stated \(i/k\) crossed-parallel regime if the product is rank one. Fix a place of the reference curve at \(i\), where \(\alpha\) limits to the finite diagonal \((\eta,\eta)\); and one at \(k\), where \(\beta\) limits to \((\theta,\theta)\). Their smaller \(Q\)-valuation normalizations give, up to nonzero constants, the actual residue function
\[
 F_\eta(a,b)=\frac{f(a)-f(\eta)}
                       {-ab+\eta(a+b)+2\eta^2+\kappa},
\]
because the specialized switch bracket for a diagonal source factors as
\((a-b)[-ab+\eta(a+b)+2\eta^2+\kappa]\). This formula after normalization is valid also at a critical virtual \(\eta\). The other witness, parallel at infinity, contributes a scalar. Therefore the two normalized reference residues at \(i,k\), which have to be proportional on the candidate curve, force
\[
        F_\eta(d)\,F_\theta(c)
               =\mathrm{constant}^{\times}\,A_i(z)/A_k(z).       \tag{2}
\]

The last quotient has **no pole** at \(z=i,k\) when \(f'(i),f'(k)\ne0\) and \(f(i)\ne f(k)\). To see the \(z=i\) case put \(\delta=k-i\). The \(j=i\) anchor factor is a unit at \(z=i\). In \(A_k(z)\) its first ordinary factor \((i-z)f'(k)\) has a simple zero, the other ordinary factor is \(-2\delta Q(i,k)\ne0\), its switch numerator is \(2\delta Q(i,k)\ne0\), and its switch denominator has at least a simple zero at \(z=i\). So \(A_k\) is a unit or has a pole, not a zero there. Interchange the anchors for the other case.

On the candidate curve at \(z=i\), \(d\) is parallel infinity, hence \(F_\eta(d)\) has a pole of the order of its leading endpoint regardless of \(\eta\). The other witness \(c\) has finite diagonal limit \((\eta',\eta')\); to satisfy (2), \(F_\theta(c)\) must have a zero, requiring
\[
 f(\eta')=f(\theta).
\]
Likewise at \(z=k\), the finite diagonal limit \((\theta',\theta')\) of \(d\) must satisfy \(f(\theta')=f(\eta)\). In particular if either curve has two distinct such finite diagonal **head scores** among the places over one actual anchor, this contradicts rank one. All such virtual head scores are constant on each anchor fibre in a surviving pair of curves; for curves defined over the base field these constants are fixed by Galois. This is an additional necessary condition, not an arithmetic bound for those remaining curves.

## 4. Exact placement and remaining gate

For three genuinely chosen row stars and two specified relative tests, the existing full-space theorem locates potential common columns in finitely many bounded-degree curves. A bad fourth row on one such curve is a reference on which \(T_J(L)/T_{J_0}(L)\) is constant as a function of \(L\). A curve of such bad fourth rows produces exactly the product separation considered here. The assertions above therefore eliminate any putative bad component with the specified compatible infinity/anchor branches; they do not assert that the physical positive source already supplies those branch types, that a finite field reference can be put on an arbitrary virtual place, or that the remaining matched scores are actual roots. The genuine short ratio still needs coverage of the other candidate infinity branches and either exclusion or payment of the cross-parallel equal-score regime. No new full panel exponent is claimed.

[Regression](../experiments/check_support_crossed_star_pole_orders.js) checks the original anchor pole change, the finite-diagonal and diverging literal B09 asymptotes and the mixed corner anchor quotient on 588 exact anchor Laurent cases, 1,176 corner valuations and over a thousand finite normalized-reference comparisons in both types of primes; geometry and actual-carrier coverage are distinguished.

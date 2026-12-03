# Native gap windows force affine ordinary-sum bins at a fixed positive level

This is a no-supplied-curve cut on the [real fixed-diagonal CRT source](support-native-crt-single-pair-matrix.md). It differs from a bounded-degree tracker assumed to be known: when two **real oriented gap windows** are given, the integer sums in each short physical bin are automatically collinear. The resulting bound is independent of the prime graph.

Fix the monic depressed cubic \(f(X)=X^3+\kappa X\) with fixed integer \(\kappa\), and a root set \(\mathcal A\) of size \(n\) in \([1,M]\). Fix a real margin \(\alpha>0\). Consider only actual quadruples \((x,w,y,z)\) with roots in \(\mathcal A\cap[\alpha M,M]\) and
\[
 f(x)+f(w)+f(y)+f(z)=K>0,\qquad
 |x-w-G_1|\le W_1,\quad |y-z-G_2|\le W_2.
\]
The ordinary-gap centers are arbitrary real numbers; both widths are nonnegative. One can intersect with \([-M,M]\) first and use shorter windows if available. Define
\[
 E=\frac{(|G_1|+W_1)W_1+(|G_2|+W_2)W_2}{M},
 \qquad W=\min(W_1,W_2).
\]
Then the number of actual middle quadruples is
\[
 \ll_{\alpha,\kappa,\epsilon}
 nM^\epsilon\left(1+\frac{W}{M^{1/3}}+WE\right).
 \tag{1}
\]
It is also trivially \(\ll nM^\epsilon(1+W)\); take the better bound. The same theorem applies when the windows refer to absolute gaps, by at most four separate choices of orientations. Changing from a general fixed integer cubic to the depressed model by a fixed affine scaling only changes the fixed constants on a positive macroscopic tail; no source of such windows for the unrestricted proof is claimed here.

In particular in the pure-cube problem, when both absolute internal gaps are at most \(H\le M\), the per-anchor bound is
\[
 \ll_{\alpha,\epsilon} nM^\epsilon(1+H^3/M).
\]
Here \(1+H/M^{1/3}\ll1+H^3/M\). For \(H\le M^{1/3}\) this is the linear target, and for \(M\le n^C\) the region \(H\le M^{1/3}n^{\delta/3-\eta}\) cannot carry a power-rich \(n^{1+\delta-o(1)}\) fixed-anchor graph, for any fixed \(\eta>0\) and sufficiently small divisor exponent. With distinct nonzero original shifts, the same count includes the original bounded marked-prime multiplicity. Thus one supplied such gap-window pair per diagonal anchor costs \(n^5M^\epsilon(1+W/M^{1/3}+WE)\) globally. A large menu chosen after seeing hidden middle roots is not paid by (1).

## 1. The affine carriers come from actual sums, not an ansatz

Let \(S=x+w\), \(U=y+z\), \(g=x-w\), \(h=y-z\), and
\[
 \Phi_i(V)=V^3+(3G_i^2+4\kappa)V.
\]
The literal score formula is
\[
 4K=\Phi_1(S)+\Phi_2(U)+3S(g^2-G_1^2)+3U(h^2-G_2^2).
 \tag{2}
\]
The last two terms are \(O(M^2 E)\) on true rows. We can take the centers of nonempty gap windows to be \(O(M)\) after intersecting with the physical range. On the positive macroscopic ranges, \(\Phi_i'\asymp_{\alpha,\kappa} M^2\) and \(\Phi_i''\asymp_\alpha M\) once \(M\) is sufficiently large (the other \(M\) are harmless for fixed \(\alpha,\kappa\)).

Interchange the two sides to arrange \(W_1=W\). Partition the integers \(S\) into consecutive disjoint bins of integer length
\[
 L=\max\!\left(1,\left\lfloor c_\alpha \min(M^{1/3},E^{-1})\right\rfloor\right)
\]
with \(E^{-1}=+\infty\) if \(E=0\). A bin of length one is already vertical, so assume \(L\ge2\). In every nonempty bin choose one actual pair \((S_*,U_*)\). By monotonicity and the error in (2), the real solution of \(\Phi_1(S_*)+\Phi_2(\psi(S_*))=4K\) exists within \(O(E)\) of \(U_*\) on an enlarged positive macroscopic interval. It extends to the whole bin by the implicit monotone inverse (the displacement is \(O(L)\), much smaller than \(M\)). Uniformly there \(\psi'\ll1,\ \psi''\ll M^{-1}\); every actual \(U\) satisfies \(|U-\psi(S)|\ll E\). These estimates use the same branch for all actual points, since \(\Phi_2\) is strictly increasing on the entire positive macroscopic range.

Subtract the tangent at \(S_*\). All sum pairs in the bin lie in a sheared rectangle of widths \(O(L)\) and \(O(L^2/M+E)\). The area determinant of any three points is therefore \(O(L^3/M+LE)<1\) with \(c_\alpha\) small enough. The determinant before shearing is an integer because both ordinary sums are literal integers. So every triple is collinear. If there are at least two distinct sum pairs this gives an actual affine line rational over \(\mathbb Q\) with coefficients of polynomial height recovered from the two points; if there is just one sum pair, use the vertical line through it.

## 2. Each line has a true local-root cost

For any positive score of a pair, \(f(y)+f(z)=c_0>0\), its ordinary sum \(U=y+z\) divides \(c_0\). Given \(U\), the product \(yz\) is determined by \(c_0=U^3-3Uyz+\kappa U\), so the pair has at most two orders. All pair scores here are positive for sufficiently large \(M\) in the fixed macroscopic tail. Thus every exact positive pair-score fibre has size \(M^\epsilon\).

In a bin \(I\), only roots \(x\) lying in \((I+[G_1-W_1,G_1+W_1])/2\) are eligible as first roots; mates \(w\) lie in the analogous opposite translation. Denote the two counts by \(n_{x,I},n_{w,I}\). For a vertical sum line the mate \(w=S-x\) is fixed by \(x\), and the second pair is determined up to exact score fibre cost; this is \(\ll n_{x,I}M^\epsilon\).

For a line \(D U=A S+B\) with integers \(D\ne0,A\ne0\), fix \(x\). Every true row satisfies
\[
 U\mid K-f(x)-f(w),\qquad U\mid A(x+w)+B .
\]
The resultant in \(w\) of the displayed cubic and linear forms is a nonzero integer of polynomial height except at \(O(1)\) literal \(x\). Indeed common roots require \(K=f(x)+f(-B/A-x)\). If \(-B/A\ne0\), this is a nonconstant quadratic in \(x\); otherwise the right side is zero since \(f\) is odd and \(K>0\). On every other \(x\), the companion sum \(U\) has a divisor menu, and then \(w\) is fixed by the line. For each such \(w\), its companion roots have divisor cost (or at most two orders via the now known \(U\)). The exceptional first roots together have at most \(O(n_{w,I})\) actual mates. This line therefore costs \(\ll (n_{x,I}+n_{w,I})M^\epsilon\), not a cost in ambient interval length.

For a horizontal line \(U=U_0\asymp M\), fix \(x\) and use the genuine congruence \(f(w)\equiv K-f(x)\pmod{U_0}\). The roots of a monic cubic congruence modulo a positive integer \(U_0\) lie in \(\le3^{\omega(U_0)}\) progressions of common pitch at least \(U_0^{1/3}\). In fact for each \(p^e\Vert U_0\), factor the monic cubic in \(\overline{\mathbb Q}_p\) into three integral roots with multiplicity. A congruence solution is within valuation \(e/3\) of some root. All integer solutions associated to that root lie in at most one class modulo \(p^{\lceil e/3\rceil}\), by the ultrametric inequality. Combine the classes by CRT. Since \(w\in I-x\) has length \(L\ll_\alpha U_0^{1/3}\), every \(x\) admits at most \(M^\epsilon\) possible physical \(w\) here. The companion true pair pays the same divisor bound; thus horizontal is also \(\ll n_{x,I}M^\epsilon\).

Summing the true local counts costs \(O(n(1+W_1/L))\), since a fixed input root can belong to at most \(O(1+W_1/L)\) first or mate windows as \(I\) varies. This proves (1), including \(L=1\). A [finite exact regression](../experiments/check_support_gap_windows_affine_local.js) checks the pure/linear term identity, the monic cubic horizontal residue clusters, and the physical-bin membership worst case. It does not certify any case outside the stated ordinary gap windows.

# Cross-column arithmetic cuts for exact cubic score grids

Use the grid model
\[
x_i^3-y_j^3+c_{ij}^3-d_{ij}^3=t,
\qquad i,j\le3,
\]
with all 24 actual roots distinct in \(A\subset[1,M]\), \(n=|A|\). Each companion score is nonzero; imposing it lifts in \(O_\eta(M^\eta)\) ways by factoring a difference of cubes. The baseline is \(O_\eta(M^\eta n^8)\). A same-column row comparison between rows \(i,k\) carries the **cross-row** lengths
\[
h=c_{ij}-c_{kj},\qquad k'=d_{ij}-d_{kj}.
\]
Write \(\rho=h/k'\); these are not the within-cell lengths \(c_{ij}-d_{ij}\).

## 1. A repeated slope in two different columns costs \(n^6\)

Fix two comparisons in different columns \(j,j'\); their row pairs may differ. Fix all the row roots they use (or all three row roots). For each comparison the score difference of its two companion labels is the known nonzero \(W=x_k^3-x_i^3\). Writing \(S_c=c_{ij}+c_{kj}\) and \(S_d=d_{ij}+d_{kj}\), it reads
\[
3\bigl(h S_c^2-k' S_d^2\bigr)=4W-h^3+(k')^3 .
\tag{1}
\]
An unrestricted comparison has at most \(O_\eta(M^\eta n^2)\) possible label quadruples: choose the two label roots in one row, then use the prescribed score difference and divisor counting in the other row. At one prescribed signed ratio \(\rho=h/k'\), write \(h=gr,\ k'=gs\) in primitive signed coordinates, with \(g>0\); \(g\mid W\), giving divisor-many length choices. If the right side of (1) is nonzero, the [uniform binary norm bound](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform) leaves divisor-many label quadruples. If that side is zero, call the comparison resonant. Across **all** ratios at fixed \(W\), there are divisor-many pairs \((h,k')\) with \(h^3-(k')^3=4W\), and then choosing one actual \(c\)-root fixes its center while the homogeneous norm equation fixes at most one positive \(S_d\). Thus the unrestricted resonant label budget is \(O_\eta(M^\eta n)\). These estimates retain all actual endpoint restrictions.

If the two slopes coincide, the number of joint label choices for the two comparisons is \(O_\eta(M^\eta n^2)\). If neither is resonant, choose the first comparison, then the second is divisor-bounded by the fixed ratio. If either is resonant, start with that comparison (budget \(n\)), and its partner costs at most \(n\) for the now fixed ratio, including resonance. The same reasoning allows equality of the absolute slopes or any bounded-to-bounded list relation between them.

In each chosen column, the completed comparison fixes a scalar \(Q_j=x_i^3+c_{ij}^3-d_{ij}^3\), independent of \(y_j\). Since the ultimate level is common, \(Q_j-y_j^3=Q_{j'}-y_{j'}^3=t\), hence
\[
y_j^3-y_{j'}^3=Q_j-Q_{j'}\ne0 .
\tag{2}
\]
This fixes **both** distinct column roots in divisor-many ways. The third column root is then free and the remaining five labels divisor-lift. Thus any repeated signed or absolute cross-row slope in comparisons from two different columns costs
\[
O_\eta(M^\eta n^6)
\]
exact grids, by \(n^3\) row-root choices, \(n^2\) joint labels and \(n\) remaining column-root choices. This is not an assertion that the generic grid has a repeated slope.

More generally the same \(n^6\) nonresonant count holds for a prescribed nonzero bounded-degree polynomial \(F(\rho_j,\rho_{j'})=0\). The polynomial may be chosen after all row roots and the remaining third column root, but before these two comparisons or their two column roots. If a specialization in \(\rho_j\) does not vanish identically as a polynomial in the second slope, it permits only boundedly many second slopes. Otherwise the first slope is in a bounded exceptional list; that first comparison has divisor-many labels, and the second can be unrestricted, still costing \(n^2\) joint labels. The unrestricted resonance error is \(O_\eta(M^\eta n^7)\): fix all six outer roots, one resonant comparison costs at most \(n\) labels, and it determines the true level. If \(F\) has no horizontal or vertical component, its specializations in both directions always have only boundedly many roots; the \(n^6\) argument then includes both resonance cases by choosing a resonant side first.

If only one cross-row **length** agrees or lies in a list of \(J\) lengths selected after the first comparison and the allowed outer anchors, the second comparison costs at most \(O_\eta(M^\eta J n)\) labels: one \(c\)-root fixes its other root along the specified length, then the \(d\) cross-chord score is prescribed. Applying (2) gives \(O_\eta(M^\eta J n^7)\) exact grids.

## 2. Across true levels and for power classes

In an \(r\times s\times L\) multilevel box, choose cross-row comparisons from two distinct actual levels with a repeated signed/absolute slope. All outer roots may now be fixed. The two label comparisons have \(O_\eta(M^\eta n^2)\) joint choices as above, determining both true levels from their respective known columns. Every other level starts with one companion pair (\(n^2\) choices). Thus this box stratum costs \(O_\eta(M^\eta n^{r+s+2L-2})\), saving two powers of \(n\) independently of whether the selected columns or row pairs coincide. Repeating just a length saves one power instead. A bounded-degree relation between slopes saves two powers on its nonresonant part; a vertical/horizontal component on a resonant comparison may cost one power instead.

There is a weaker cut for a prescribed power class of one slope or a product across different columns. For fixed \(q\ge3\), a prescribed class of \(|\rho|\) in \(\mathbb Q_{>0}^\times/(\mathbb Q_{>0}^\times)^q\) permits \(O_{q,\eta}(M^{2/q+\eta})\) reduced ratios of integer height at most \(M\). In fact the two coprime \(q\)-power-free parts of numerator and denominator can be enumerated from the class: each prime in its support can occur on either side with the prescribed exponent or its negative mod \(q\); all other factors are \(q\)-th powers. This costs divisor-many allocations (if the class is possible, its prime support divides the product of a numerator and denominator of size at most \(M\)). Then enumerate the two \(q\)-th powers from ranges of size \(M^{1/q}\). At a single prescribed slope class from the six outer roots, this gives \(O_{q,\eta}(M^\eta(n^7+n^6 M^{2/q}))\) grids. The same bound holds for a prescribed class of \(|\rho_1\rho_2^a|\) across two distinct columns, when \(\gcd(a,q)=1\), chosen before those two column roots: choose the first comparison, then its slope determines the class of the second (taking the \(a\)-th power is invertible on this exponent-\(q\) group). Apply (1) away from resonance and then (2) to eliminate both column roots. Handle the unrestricted resonance by the \(n^7\) budget above. At \(n\asymp\sqrt M\), each \(q>2\) gives a fixed saving. This concerns the cross-row directions, not the vertical score classes.

## 3. An adaptive plane-curve cut in a third column

Fix the three row roots. Independently choose a whole two-row comparison in each of the first two columns without observing either column root, at cost \(O_\eta(M^\eta n^4)\) joint labels. Use (2) to recover the two column roots and hence the common level, then fill both columns' remaining labels by divisors. For one specified row \(i\) in the third column, a nonzero bounded-degree plane curve \(F(c_{i3},d_{i3})=0\) chosen from this entire history (before \(y_3,c_{i3},d_{i3}\)) gives
\[
O_{D,\eta}(M^{1/3+\eta}n^7)
\tag{3}
\]
grids. In particular this handles the condition that one row's three points \((c_{ij},d_{ij})\) are collinear, by taking the line joining its first two now exposed points.

For the count in that third column, set \(z_1=c_{i3},z_2=-d_{i3},z_3=-y_3\), so \(z_1^3+z_2^3+z_3^3=S=t-x_i^3\) and the positive absolute values are nonzero and pairwise distinct. There are no such points if \(S=0\), by Fermat for exponent three. For \(S\ne0\) the projective cubic surface is smooth. The cut by \(F\) gives curves of bounded total degree, because projection to \((z_1,z_2)\) is surjective over \(\mathbb C\), so no nonzero \(F\) vanishes identically on the surface. Replace \(F\) by an integer polynomial of the same degree from its evaluation kernel on actual points, if needed. Non-rational absolute components contribute only boundedly many rational points (intersect a distinct Galois conjugate). For a component of degree \(D_0\ge3\), a generic bounded-integer projection \((z_1,z_2,z_3)\mapsto(z_1,z_2+\lambda z_3)\), permuting coordinates first so \(z_1\) is nonconstant, is birational on the component. Indeed its function field has degree at most \(D_0\) over \(\mathbb Q(z_1)\), and at most one \(\lambda\) per pair of embeddings fails to separate their values of \((z_2,z_3)\). Choose \(\lambda\ge2\); the projective center \([0:-\lambda:1:0]\) is off the cubic surface, hence off the component, so its plane image retains degree \(D_0\). Fibres meet the cubic in at most three points. Apply [Bombieri–Pila, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf) in the \(O_D(M)\) box for an \(O_{D,\eta}(M^{1/3+\eta})\) bound.

For completeness, a rational affine line on this cubic surface has one constant coordinate and two coordinates cancelling identically, by Fermat for exponent three on its rational slope vector, followed by comparison of the quadratic coefficient along the line. It therefore contains none of the marked distinct-absolute-value points. There is no line at infinity since the plane Fermat cubic there is smooth. A rational conic spans a rational plane; the residual line in its plane cubic section is rational. After permuting coordinates that line is \(z_1+z_2=0,\ z_3=k\), with \(k^3=S\) and \(k\) an integer. The plane \(z_1+z_2=0\) has no allowed points; any other plane through the line has equation \(z_3=k+\lambda(z_1+z_2)\). With \(u=z_1+z_2,\ v=z_1-z_2\), removing the line yields the conic equation
\[
3v^2+(1+4\lambda^3)u^2+12k\lambda^2u+12k^2\lambda=0 .
\]
The discriminant of the quadratic in \(u\) is \(-48k^2\lambda(1+\lambda^3)\), nonzero for rational \(\lambda\notin\{0,-1\}\). The leading coefficient \(1+4\lambda^3\) cannot vanish rationally. If there is an allowed point then \(u\ne0\) and \(\lambda=(z_3-k)/u\) has polynomial height, so completing the square and clearing denominators gives a nonzero binary norm equation with divisor-size point count. The case \(\lambda=0\) has no nonzero real \(u,v\); \(\lambda=-1\) is split into lines and does not give an absolute conic. This proves the uniform signed triple-surface cut. With \(y_3\) now determined, the other two labels in the third column divisor-lift, proving (3). The argument generalizes the [positive triple-curve cut](sixth-moment-inverse-and-triple-curves.md#extension-to-any-bounded-degree-algebraic-curve), not by assuming positivity of all signed variables but by excluding cancellation through distinct absolute values.

### Square classes of cross-row slopes

The \(q=2\) case also saves a power, by a graph estimate rather than by counting possible rational directions. For any fixed positive integer \(b\), put an edge between distinct \(a,a'\in A\) when \(|a-a'|=b v^2\) with \(v>0\) integral. Two distinct vertices \(a,a'\) have \(O_\eta(M^\eta)\) common neighbors. Indeed, for any common neighbor the two signed differences have magnitudes \(b v^2,b w^2\), and their difference is the prescribed nonzero \(a-a'\). For each of the four sign choices this is a nonzero binary quadratic norm equation in \(v,w\), with divisor-size count. Thus \(\sum_z \deg(z)(\deg(z)-1)=O_\eta(M^\eta n^2)\), and Cauchy gives \(O_\eta(M^\eta n^{3/2})\) edges, uniformly in \(b\).

For a definite row pair the exact comparison score difference is \(W\ne0\). Its length pair \((h,k')\) has gcd \(g\mid W\). For a fixed positive square class of \(|h/k'|\), the square-free parts of \(|h|/g\) and \(|k'|/g\) are coprime and allocate the class support by divisors. Consequently choose divisor-many \(g\)'s and allocations, then one cross-row \(c\)-chord via the graph bound, then the other \(d\)-chord via its prescribed nonzero cubic difference. The resulting label-quadruple bound is \(O_\eta(M^\eta n^{3/2})\) at each fixed class, including resonance. At one prescribed class on an exact \(K_{3,3}\), fix six outer roots and obtain \(O_\eta(M^\eta n^{15/2})\) grids. For a prescribed product-class on two comparisons in different columns selected before those column roots, fix all other outer roots, choose the first comparison in \(O_\eta(M^\eta n^2)\) ways, use the resulting square class on the other comparison as above, and lift both column roots by (2). This is again \(O_\eta(M^\eta n^{15/2})\), a saving of \(n^{1/2}\), with no separate resonance loss.

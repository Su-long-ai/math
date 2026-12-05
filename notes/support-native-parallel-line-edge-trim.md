# Old comparison-edge deletion and two exact full-slot shifts

Support only. All rows, levels and marks below are the original physical integer ones. There is no new modulus, signed lower, or scalar-eighth closure.

Use the positive strict tail of the fixed cubic, depress and clear its fixed rational affine denominators, and absorb the two negative coordinate signs into the actual coordinates. Thus \(S_t\) now has equation \(F(x)=\sum_i (x_i^3+\kappa x_i)=t\), equivalent to the four-root \((+,+,-,-)\) level in physical coordinates. All height bounds are \(M^{O(1)}\), and \(L=M^{o(1)}\) denotes divisor/subpower losses. Row-private means the four **raw physical** roots are distinct.

## 1. Globally inexpensive deletion: parallel-line endpoint pairs, not all their vertices

For each exact \(t\ne0\), call an affine line rich if it is contained in \(S_t\) and contains at least two distinct genuine row-private rows from the actual signed grid. Its direction \(d\) is rational and may be taken integral. All four of its coordinates are nonzero: one live term cannot sum to zero in the leading cubes; three nonzero terms contradict [Fermat exponent three](https://leanprover-community.github.io/mathlib4_docs/Mathlib/NumberTheory/FLT/Three.html); in the two-term case they are opposite and the quadratic coefficient forces the two signed raw coordinate functions to be opposite. On the strict tail this either repeats a physical root or violates the fixed coordinate signs.

Fix one actual full direction \(d\). The necessary leading condition is \(\sum_i d_i^3=0\); the next two coefficients say that the base of any contained line satisfies
\[
 H_d:\ \sum_i d_i^2 x_i=0,\qquad
 Q_d(x)=\sum_i d_i x_i^2=-\frac{\kappa}{3}\sum_i d_i .
\]
The restriction of \(Q_d\) to \(H_d\) has radical exactly \(\mathbb R d\): its ambient diagonal matrix is invertible and \(H_d=(\mathbb R d)^\perp\) for its bilinear form. So the quotient \(H_d/\mathbb R d\) has a nondegenerate binary quadratic form. Take a linear section of the quotient, and evaluate \(F\) there. This is an **odd** cubic-plus-linear function, well-defined on the chosen quadratic level because \(F\) is constant along each associated line. Consequently there are at most six lines in direction \(d\) at this \(t\): over \(\mathbb C\) the nonzero-level quadratic is an irreducible centrally invariant conic, and the zero-level quadratic factors as two invariant lines. None can be contained in the nonzero level of an odd function, and Bézout applies.

The [genuine whole-level line pair lift](support-full-level-weighted-raw-cube.md#3-full-level-rich-real-lines-pure-and-nonpure-statements-differ) at threshold two yields
\[
 \sum_{t\ne0}\sum_{\ell\ {\rm rich}\subset S_t} N_\ell^2\ll L n^4,\qquad
 N_\ell=|\ell\cap A_{\rm signed}^4|_{\rm private}.
\]
In particular delete only those original ordered comparison **edges** \((x,y)\) with endpoints on two rich lines at that same exact \(t\) and having the same direction; the two lines may coincide. For each \(t,d\), at most \((\sum_{\ell\parallel d}N_\ell)^2\le6\sum_{\ell\parallel d}N_\ell^2\) such edges exist. Summing costs \(L n^4\) genuine edges over all levels. Attaching the genuine old \(p\mid t\) and boundedly many divisor choices of other actual nonzero labels costs at most another subpower; this does not apply to a fresh free modulus not determined by a physical integer. The cost is \(Ln^4\), **not** \(U\) times the number of deleted vertices. The operation is an admissible static non-product old edge mask; no re-extraction, independent new full book, or shifts of positive weights are assumed.

## 2. Whole-level weighted cube with an absolute line cap on each surviving translation fibre

For a fixed exact actual nonzero shift \(\sigma\), consider the old weighted edge support of \(x\mapsto(x,x+\sigma)\) after §1. Its base points lie on
\[
 \Gamma_\sigma=S_t\cap(S_t-\sigma).
\]
An affine line not contained in \(\Gamma_\sigma\) contains at most three of these points. If a contained line held two such points, both it and its translate by \(\sigma\) would be genuine rich parallel lines on \(S_t\); both old edges would have been deleted. Thus the line cap **on this fibre** is at most three, with no restriction on the line cap of the full roster \(S_t\) itself.

Apply [the whole-level weighted cube argument](support-full-level-weighted-raw-cube.md) with this absolute cap. If \(c(x,y)\) are the actual retained nonnegative edge weights, \(c(x,y)\le a(x)b(y)\), \(W=\sum c,\ A_0=\sum a,\ B_0=\sum b,\ \beta=\max c\), then
\[
 \sum_\sigma\left(\sum_x c(x,x+\sigma)\right)^2
 \ll L\,\beta^{2/3}(W A_0B_0)^{2/3}.
\]
This is for **every** fixed cubic, including fixed nonpure cubics with actual varying-defect rich lines. It retains the old static mask and weights and does not reduce the width \(U\) via vertex deletion. Complex weights may be majorized in absolute value for the upper; only the actual nonnegative weights are used by the cube lower.

## 3. A pointwise arithmetic proof on two independent full exact shifts

Let \(u,v\) be linearly independent nonzero actual shifts, every coordinate of both nonzero. Any four true corners \(x,x+u,x+v,x+u+v\) have center \(y=x+(u+v)/2\). Their four scalar equations give, by their mixed difference, the two mean directional differences, and the mean,
\[
 \sum_i u_i v_i y_i=0, \quad
 Q_u=\sum_i u_i\bigl(3y_i^2+\kappa+(u_i^2+3v_i^2)/4\bigr)=0,\quad
 Q_v=0,\quad
 F(y)+\tfrac34\sum_i(u_i^2+v_i^2)y_i=t. \tag{1}
\]
Here \(Q_v\) interchanges \(u,v\). In the hyperplane \(H:\sum_i u_i v_i y_i=0\), \(Q_u,Q_v\) have nonproportional homogeneous parts. In fact restriction of a diagonal form of rank four to this hyperplane has rank at least two; if its diagonal rank is at most three, its restriction retains that rank since \(H\) projects surjectively onto its support. Thus a pencil member with identically zero homogeneous restriction would force the independent shifts to be proportional. If these two quadrics have a shared factor, it is an affine plane given by a linear polynomial. The common plane is unique (a second would force proportionality), hence reflection invariant and through the origin. Its two-dimensional tangent space \(W\) is totally isotropic for both ambient nondegenerate diagonal forms \(D_u,D_v\). Thus \(W=W^{\perp_{D_u}}=W^{\perp_{D_v}}\). The equation of \(H\) says \(v\in W^{\perp_{D_u}}\), \(u\in W^{\perp_{D_v}}\); so \(W=\operatorname{span}(u,v)\). The diagonal operator \(D_u^{-1}D_v\) preserves \(W\), and \(D_u^{-1}D_v(u)=v\) makes \(u\) cyclic on the two-dimensional \(W\). All coordinates of \(u\) are nonzero, so the ratios \(v_i/u_i\) take exactly two distinct values; each associated coordinate restriction of \(u\) belongs to \(W\) by the two spectral projectors. Isotropy gives a zero sum of \(u_i^3\) separately within each ratio group. Each group must have at least two indices, hence both have exactly two and \(u\), and then \(v\), are opposite by pairs. On \(W\) the last polynomial in (1) vanishes identically by the same pairs, since both squared shifts are pairwise equal. This common plane supplies no nonzero \(t\). Away from it the residual common zero set is the intersection of the two remaining planes, so at most a line, paid by the same old rich-edge cut.

If the quadrics in \(H\) share no factor, their complete intersection has degree four in projective \(\mathbb P^3\). Reflection \(y\mapsto-y\) preserves the quadrics and interchanges the distinct levels of the last, odd, expression in (1), so every positive-dimensional component on which it is the nonzero constant \(t\) has a distinct reflected mate. Its degree is therefore at most two. A line needs no arithmetic to impose the old edge deletion; rich base points would force actual parallel lines as in §2. A geometrically irreducible conic and its reflection span different projective planes (otherwise both quadrics vanish on their shared plane, impossible here). The planes have forms \(A(y)=\pm b\) with \(b\ne0\). A pencil member of the two quadrics vanishes on the first plane, since their restrictions are both multiples of its conic equation. It is even, so it vanishes on both, and its homogeneous restriction is proportional to \(A(y)^2\), of rank one. The diagonal rank test above now forces it to have exactly one nonzero coordinate coefficient **before restriction**, so the two shifts have equal coordinate ratios in the other three slots and the conic fixes the fourth actual centered coordinate.

In those three slots, the linear form \(H\) has coefficients proportional to \(u_i^2\), and the induced binary quadratic from \(\sum u_i y_i^2\) has nonzero determinant: degeneracy would imply \(\sum_{i\text{ in those slots}}u_i^3=0\) by the inverse diagonal matrix, forbidden for three nonzero integer shifts by FLT3. Therefore this is an honest nonparabolic affine conic. Fixing its fourth coordinate from any one actual point makes all other coefficients rational of polynomial height. Eliminate one variable and translate to the centre; geometrically irreducible means the resulting affine binary norm has nonzero right-hand side. It has \(O_\epsilon(M^\epsilon)\) integer points at the original height, uniformly: after clearing denominators a divisibility equation \(X^2-DY^2=N\ne0\) has divisor-many integral ideal factors in the quadratic field, and in each factor the bounded-height generators form a unit orbit with \(O(\log M)\) possibilities (rank one, uniformly positive minimum positive log-unit height). The split case is the ordinary two-integer divisor argument. If the fixed coordinate had no actual rational point, there are no actual points to count. All remaining zero-dimensional components are bounded by Bézout.

In particular for independent **full** shifts, each prescribed pair \((u,v)\) has \(O_\epsilon(M^\epsilon)\) actual bases surviving the original comparison-edge deletion (with its \(u\)-directed edges used as the old edges). Auxiliary shifts with a zero coordinate or collinear shifts are not covered by this pointwise assertion. The arbitrary-shift weighted cube in §2 is valid independently of the pointwise proof.

The [exact integer regression](../experiments/support-native-parallel-line-edge-trim.js) verifies 32 true varying-defect line rows with 988 fully private ordered deleted comparison edges, and an independent full-shift rectangle testing all equations in (1) at the exact nonzero scalar level −234230535, on a separate finite fixed-cubic chart. It gives no asymptotic lower.

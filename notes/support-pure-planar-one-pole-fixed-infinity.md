# Pure planar one-pole cubics with a supplied infinity line

Let \(V_t:\sum_{i=1}^{4}X_i^3=tW^3\) with \(t\in\mathbb Z\), \(0<|t|\le4M^3\). The true ordered rows have raw coordinates of absolute value \(\le M\), each in its signed palette of size \(n\). Fix one polynomial-height rational line \(\ell\subset\{W=0\}\). At fixed \(t\), the number of rational geometrically integral **plane cubic** curves in \(V_t\) with \(\Pi_\infty=\ell\), on which at least one true row lies, and of genus zero with exactly one point over infinity on the normalization, is \(O_{\eta,C}(M^\eta)\) for \(\ell\) of Plücker height \(\le M^C\). Thus all their true rows cost \(nM^{o(1)}\), and a subpower menu of actual \(\ell\)'s per exact \(t\) pays that one shore against the unrestricted opposite shore: \(n^5M^{o(1)}\) overall. **No carrier and no second true row are needed once \(\ell\) has been supplied.** For a supplied polynomial-height rational pole \(P\) with full support, at most two admissible \(\ell\) are possible and their heights are polynomial, so the same applies. This does not supply the menu, and does not force a geometric plane cubic to be rational.

## 1. The singularity is uniquely determined and affine

Let \(\Pi\) span such a cubic \(C_3\), so \(V_t\cap\Pi=C_3\). The line \(\ell=\Pi\cap\{W=0\}\) is not contained in the boundary Fermat surface \(B\), else the plane cubic splits. The unique pole \(P\) is rational, and \(\ell\cdot B=3P\). Write a basis of its raw vector span as \(P,A\). In particular
\[
 \sum P_i^3=\sum P_i^2 A_i=\sum P_i A_i^2=0,\qquad \sum A_i^3\ne0. \tag{1}
\]
The irreducible plane cubic has geometric genus zero, so its arithmetic genus one gives exactly one geometric singular point \(R\), defined over \(\mathbb Q\).

If \(P\) has full support, write a raw affine-plane intercept \(B_0\) with \(W=1\); coordinates on the plane are \(Y P+X A+W B_0\). If \(P\) were singular, \(\sum P_i^2 B_{0i}=0\). As there is only one normalized pole at \(P\), its tangent cone cannot have two distinct lines, so \(\sum P_i A_i B_{0i}=0\): in coordinates \(Y=1\) the quadratic cone is \(6(\sum P_i A_i B_{0i})XW+3(\sum P_i B_{0i}^2)W^2\) by (1), and if the cross coefficient is nonzero there are two branches. The two vanishings say \(B_0\) is orthogonal to the maximal totally isotropic plane \(\langle P,A\rangle\) for the nondegenerate form \(\operatorname{diag}(P_i)\). This plane equals its orthogonal complement, so \(B_0\) lies in it. Then by (1) the whole cubic equation on \(\Pi\) depends only on two independent homogeneous coordinates \(X+cW,W\) and splits into lines over the algebraic closure. Contradiction.

A rational \(P\) on \(B\) with fewer than four nonzero coordinates has exactly two, by Fermat for exponent three; after reorder take \(P=(1,-1,0,0)\). By (1) we can take \(A=(0,0,a,b)\) with \(a^3+b^3\ne0\). If \(P\) were singular then \(\sum P_i^2 B_{0i}=B_{01}+B_{02}=0\), so all of \(\Pi\) has \(X_1+X_2=0\); its cubic equation depends only on the remaining linear coordinate and \(W\), and again splits. Thus \(R\) is affine in both cases. There is no need for \(R\) to be an observed row.

## 2. One true row bounds the planes; the two quadrics price the remaining names

Write \(R=(R_1,\ldots,R_4,1)\). Singularity of the plane section at \(R\) gives
\[
 \sum P_i R_i^2 = \sum A_i R_i^2=0,\qquad \sum R_i^3=t. \tag{2}
\]
The data of one actual \(x\in C_3\) and \(\ell\) determine \(\Pi=\langle x,\ell\rangle\). Hence \(\Pi\) and its cubic equation have polynomial heights. Its unique singular \(R\) has polynomial height by fixed-dimensional zero-dimensional elimination. Conversely, \(\Pi=\langle R,\ell\rangle\) also, so it suffices to enumerate the polynomial-height rational \(R\)'s in (2) for the given direction. The pole \(P\) and a second \(A\) of polynomial heights on \(\ell\) are obtained by fixed-size linear elimination and the rational triple-root equation. For a given full-support \(P\), the choices of \(\ell\) are roots of the rank-two binary form induced by \(\sum P_i A_i^2\) on its tangent direction quotient, and rational choices have polynomial heights by the same fixed-degree elimination.

For full support put \(\alpha_i=A_i/P_i\). They are pairwise distinct. Otherwise grouping equal \(\alpha\)'s and inverting the Vandermonde system of moments 0,1,2 in (1) forces each group to have cancelling sum of \(P_i^3\), hence no singleton. A single group gives \(A\) proportional to \(P\). Two groups of two give cubic cancellation at every point of \(\ell\), also impossible. This proves the nondegenerate case even when some \(A_i=0\).

The squares \(Z_i=R_i^2\) define a rational projective line \(\sum P_i Z_i=\sum A_i Z_i=0\). Parameterize it by binary linear forms \(Z_i=L_i(U,V)\) of polynomial heights. All \(L_i\) are nonzero and their projective roots are distinct: if two coordinates on the line simultaneously vanished, the minor of the two remaining columns is nonzero by the distinct \(\alpha_i\)'s, forcing the zero vector. Thus the map
\[
        [R_1:R_2:R_3:R_4]\longmapsto
        (U:V:\textstyle\prod R_i),\qquad W_E^2=\prod_i L_i(U,V)
\]
in weighted projective coordinates has bounded fibres (choose signs after taking proportional squares), and its target is a split four-branch genus-one curve. Use one rational branch as infinity, by a polynomial-height change of basis on the projective line, and scale to a monic cubic Weierstrass equation. Its equation height and all the actual image heights are polynomial; it has full rational 2-torsion, as the three other distinct rational branch points are its nonzero 2-torsion. [Dujella, arXiv:2312.03655, Theorem 1.1 and Corollary 1.3](https://arxiv.org/pdf/2312.03655) therefore give \(M^{o(1)}\) rational projective \(R\)-directions at the indicated heights. For each projective direction \(\sum R_i^3=t\ne0\) gives at most one rational scale. The branch coordinates, including any zero raw \(R_i\), are simply in this finite-fibre description.

In the two-support case (2) forces \(R_1=\pm R_2\); the minus sign would put the whole \(\Pi\) in \(X_1+X_2=0\) and is impossible. The remaining condition \(aR_3^2+bR_4^2=0\) either fixes one coordinate zero, forces both zero, or gives one of at most two rational ratios \(R_3=\lambda R_4\). A nonzero-ratio branch with \(1+\lambda^3=0\) would have \(\lambda=-1\), so \(b=-a\) and \(\ell\subset B\), already excluded. The level equation becomes a diagonal ternary cubic after homogenization, e.g. \(2R_1^3+(1+\lambda^3)R_4^3=tW^3\). Clear denominators and use the polynomial-height primitive projective bound in [Heath-Brown, arXiv:2601.07817, Theorem 1.3](https://arxiv.org/pdf/2601.07817), with all three coefficients nonzero (if both stationary coordinates zero just take the single possible cube root). This yields \(M^{o(1)}\) names also in this case. The \(3n\) bound per resulting cubic is projection to a varying actual coordinate.

### Extra: the two-support pole reads its direction from one row up to degree six

This is a local receiver, not a short global menu. Fix the two-support \(P=(1,-1,0,0)\) and a true row \(x\). Put \(h=x_1+x_2\), fixed on any corresponding plane. The affine node has \(R_1=R_2=h/2\). If \(R_3 R_4\ne0\), put \(r=R_3/R_4\), then \(b/a=-r^2\), and on the plane \(X_4+r^2X_3=(1+r^3)R_4\) in the affine chart. Hence
\[
      (x_4+r^2x_3)^3=(t-h^3/4)(1+r^3)^2 .
\]
Here \(t-h^3/4=(1+r^3)R_4^3\ne0\), by the direction noncontainment. Consequently the polynomial is not identically zero (its coefficient at the odd \(r^3\) is nonzero), and there are at most six rational slopes, with rational-root heights polynomial in the true row. Zero exactly one of \(R_3,R_4\) forces an axis direction, at most two further candidates. If both vanish, then \(t=h^3/4\) fixes \(h\) to at most one value per \(t\); the entire true slice \(X_1+X_2=hW\) is payable by the sparse hyperplane part of the [one-pole log cut](support-pure-hyperplane-log-one-pole-twisted-rulings.md). Thus even a varying rational \(\ell\) at a two-support pole has bounded ambiguity and polynomial height *per true row* after the payable terminal. This does not allow summing the row-dependent labels as if globally fixed.

## 3. A genuine positive-sign-sector fixture and remaining hinge

[Regression](../experiments/support_pure_planar_one_pole_fixed_infinity.js): take
\[
 P=(243,1600,-484,-1587),\quad
 A=(-2073280,185757,-1507380,0),\quad
 R=(-243,-1600,-484,-1587).
\]
The two tangent-direction identities (1) hold, \(F(A)\ne0\) for \(F=\sum X_i^3\), and \(R\) is an affine node in the plane-section at \(t=F(R)\). Put \(a=F(A)\) and \(q(m)=3\sum R_i(A_i+mP_i)^2\). The scaled polynomial row
\[
                  aR-q(m)(A+mP)
\]
has literal pure score \(a^3F(R)\), has two positive and two negative roots with distinct absolute values for all sufficiently large integers \(m\), and lies on the same rational one-pole nodal planar cubic. The polynomial parameter evaluates at height \(\le M\) upon choosing the corresponding finite palette; the scaling fixes integrality before that choice. The regression also checks a two-support live nodal family, for 400 exact 2+2 true rows in total, 1,386 homogeneous restrictions, six branch minors and 200 actual sextic readouts. This shows the direction receiver is genuinely different from the [nonplanar twisted case](support-pure-hyperplane-log-one-pole-twisted-rulings.md) or the [conic case](support-pure-cubic-one-pole-conic-rulings.md).

For a moving pole or an arbitrary unknown \(\ell\), the argument does not bound the number of direction labels. In particular the rational full-support pole must satisfy a square-product discriminant, but mere bounded height plus that fixed-surface condition is not a proved subpower menu. This note pays the exact conditional receiver, not the unsupplied planar ruling branch or the scalar theorem.

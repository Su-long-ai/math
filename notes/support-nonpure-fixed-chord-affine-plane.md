# Genuine nonpure affine families with a fixed first chord and quadratically many exact product words

This is a growing obstruction to an **unconditional** short exact first-chord menu, not an obstruction to the original scalar eighth conjecture or to a menu conditioned on the independent prime masks. It fixes one integral cubic, one actual first chord, and gives \(\gg n^2\) distinct literal additive product words on positive endpoint-disjoint eight-root collisions. It does not supply those words with the own/transverse primes of the [positive marked product source](https://github.com/Su-long-ai/math/blob/7ac5c8c6f0cf74dfe6caa4be7a936acf245f5e65/notes/support-single-additive-product-word.md), and claims neither a lower for its marked subpopulation nor an exact power-class count.

## 1. A fixed cubic and the real two-dimensional identity

Use
\[
 (a,b,c,d,e,g)=(124,248,496,124,635,251),\quad
 h=-(2a+e-2c-g)=360,
\]
\[
 z=g^2h=22680360,\qquad w=e^2h=145161000,\qquad
 \kappa=-3eg(e^3-g^3)h=-41352979189939200.
\]
Put \(F(X)=X^3+\kappa X\). The homogeneous identities
\[
 ab^2=cd^2,\qquad 2a^3+e^3=2c^3+g^3
\]
are direct integer checks. For one way to find the second, the line tangent at \((5,1)\) to \(X^3+Y^3=126\) has third point \((635/124,-251/124)\): in the parametrization \((5+\tau,1-25\tau)\), its third parameter is \(15/124\). Then scale the four symmetric cubic forms and these two coefficients by \(124\).

At any integer parameters \(u,v\), the following exact identity holds:
\[
 F(au+bv)+F(au-bv)+F(eu+z)
 -F(cu+dv)-F(cu-dv)-F(gu+w)=F(z)-F(w). \tag{1}
\]
The cubic terms cancel by the two homogeneous identities; the \(u^2\)-term cancels by \(e^2z=g^2w\), and the \(u\)-term is \(3(ez^2-gw^2)+\kappa(2a+e-2c-g)=0\). Set the same fixed first chord \(E=(w,z)\), and take
\[
 I=(cu+dv,au+bv),\quad C=(cu-dv,au-bv),\quad D=(eu+z,gu+w).
\]
Write \(G,I_*,H,J\) for their literal directed scores and \(j,k,r,s\) for their literal gaps. Equation (1) gives \(t=G-I_*=H-J\) and \(\Delta=G-H=I_*-J\). The anchor score is nonzero (\(-2017814750655963807744000\)). Given any sufficiently small positive ratio interval for \(v/u\) away from the finite coincidences of the six leading forms, all eight roots are positive and distinct when \(u\) is sufficiently large. In a parameter box of side \(N\) centered at a point of size \(R\gg N\), all six integer linear forms each take only \(O(N)\) distinct values, so the combined palette has size \(\Theta(N)\). It contains the two fixed anchors. The large variable roots are on the injective tail of \(F\), and the scores of the two small fixed anchors are distinct from them and each other. There are \(\gg N^2\) actual ordered records in this palette (by an injective pair of linear forms); positivity and root-distinctness were not achieved by sign reflection.

This phenomenon does not depend on using unresolved finite-field or elliptic heuristics. It is also specific to the option of a nonzero linear term. For comparison, for pure cubes and six nonconstant affine forms with fixed two anchors and nonzero anchor score, there is no comparable genuinely two-dimensional full-plane identity away from opposite root cancellations. The cubic Veronese images of at most seven distinct projective classes of linear forms (including the constant) are independent unless five are collinear: to separate a point if no five are collinear, pair the at most six other points on three lines avoiding it, using that no one direction from this point contains four of them. Taking the product gives the separating cubic. If five are collinear, each of the at most two off-line points can be separated by a cubic containing that line. Thus a relation with every coefficient nonzero forces all remaining points collinear, including the constant, and only one active affine parameter. Before applying this, aggregate proportional forms. A zero aggregate involving true positive nonconstant roots requires at least four physical forms (two would be a cancelled equal root, three would contradict Fermat for exponent three). At most two physical forms and the nonzero constant would remain, whose distinct projective classes are independent; in the six-nonconstant case the constant cannot cancel within a proportional group.

## 2. Quadratically many distinct exact product words

On (1) take the **literal** product from the marked-product note, without imposing its marks:
\[
 Z(u,v)=\frac{t\Delta\,(jk-rs)(ks-jr)}
 {(j-r)(k-s)(k-j)(s-r)}.
\]
All factors used here are actual nonzero integers on a sufficiently small ratio interval chosen below. We prove injectivity on a suitable entire \(N\times N\) parameter box at the polynomial height \(R\asymp N^7\). This greater height is used only for the distinct-word statement; the positive identity itself also gives a growing family at \(R\asymp N^2\).

Let \(t_0,\Delta_0,k_0,r_0,s_0\) denote the top homogeneous parts of the corresponding exact quantities. The leading homogeneous rational part of \(Z\), of degree six, is
\[
 Z_0(u,v)=\frac{t_0\Delta_0\,s_0^2}{(k_0-s_0)(s_0-r_0)},\qquad
 k_0=372u-124v,\quad r_0=372u+124v,\quad s_0=384u .
\]
Indeed \(j\) is constant, \(H_h/\Delta\) has leading part \(s_0/(k_0-s_0)\), and \(H_v/t\) has leading part \(s_0/(s_0-r_0)\). At \(v/u=\pm3/31\), where the respective denominator factors vanish, both variable directed chords \(I,C\) have positive unequal leading endpoints, so \(t_0,\Delta_0,s_0\) are nonzero. These are genuine poles. In particular the gradient ratio \((\partial_v Z_0)/(\partial_u Z_0)\), as a rational function of \(\rho=v/u\), is nonconstant. Otherwise \(Z_0\) would depend on a single fixed linear combination of \(u,v\); homogeneity would make it a scalar multiple of its sixth power, contradicting the poles. Choose a compact positive ratio subinterval avoiding roots, poles, coordinate coincidences and criticalities of that gradient ratio, on which its image has a fixed positive length and \(|\partial_u Z_0(1,\rho)|\) has a fixed positive lower bound.

For each \(N\), exclude gradient-ratio intervals of radius \(N^{-4}\) around the \(O(N^2)\) rationals \(-A/B\) with \(|A|,|B|\le N,\ B\ne0\). The excluded image length is \(O(N^{-2})\), so choose an allowed ratio \(\rho\) from the compact interval. Take \(u_0=R=N^7,\ v_0\) an integer nearest \(R\rho\). For any nonzero integer \((A,B)\) of coordinate size at most \(N\),
\[
 |A\,\partial_u Z_0(R,R\rho)+B\,\partial_v Z_0(R,R\rho)|
      \gg R^5 N^{-4},
\]
including \(B=0\) by the choice of interval. On the full box of side \(N\), the difference of two exact \(Z\)'s is this corresponding linear term plus \(O(R^4 N^2)\). This is Taylor's theorem on the fixed pole-free interval: both second derivatives of the degree-six leading part are \(O(R^4)\), and the first derivatives of \(Z-Z_0\) are \(O(R^4)\) by the lower-order rational expansion with all fixed coefficients. Rounding \(v_0\) changes the error by at most the same margin. Since \(R=N^7\), the error is smaller than the lower bound by a fixed power. Hence every exact product word on the box is distinct. The palette still has \(\Theta(N)\) distinct actual roots, at polynomial height, so a universal \(o(n^2)\) exact word list at this particular first chord cannot follow merely from the integral scalar identity.

[Exact regression](../experiments/support-nonpure-fixed-chord-affine-plane.js): the signed identities are checked with integer coefficients, and a single true positive-root palette of size \(422\) gives \(576\) different rational words on its fixed-first-chord records. This finite check is separate from the asymptotic box argument. No prime labels or class multiplicities are asserted.

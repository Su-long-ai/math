# Near-diagonal genuine root-vector energy on fixed ordinary-defect cubic surfaces

**Status:** an application of [Jing–Wu, *Near diagonal additive energy bound for points on algebraic surfaces*, arXiv:2608.14467v2, Theorem 1.1](https://arxiv.org/pdf/2608.14467) to the true cubic layers. The geometric theorem is cited at its stated preprint version; the cubic specialization, line budget, and no-loss exact-defect grouping are below. This is a **raw four-coordinate vector energy** receiver; it does not assert a scalar-to-raw-vector lift or the unrestricted scalar eighth.

Let \(f(X)=X^3+\kappa X\) be fixed and work on the original positive one-sign tail \(A\subset[1,M]\), of size \(n\). A real row \(R=(x,w;y,z)\) has four distinct actual roots, exact nonzero cubic level \(t=f(x)+f(w)-f(y)-f(z)\), and true ordinary defect \(d=x+w-y-z\). Denote an arbitrary true subroster at \(t,d\) by \(B_{t,d}\).

## 1. The true level with exact ordinary defect is a real irreducible cubic surface

Use the invertible affine parametrization of the fixed-\(d\) 3-plane by
\[
 s=y+z,\qquad u=x-y,\qquad v=x-z.
\]
The exact equation is
\[
 4suv+d(s-u-v+d)^2+C=0,\qquad
 C=(d^3+4\kappa d-4t)/3.
\tag{1}
\]
For example, on \(d=0\) the cubic numerator without the \(\kappa d\) term is \(3suv\); then add the ordinary expansion of \((s-x+d)^3-(s-x)^3+\kappa d\). A reducible real cubic polynomial would have a linear factor. Its homogeneous linear term must be a multiple of \(s\), \(u\) or \(v\), since the top cubic form is \(4suv\). But if \(d\ne0\) setting one coordinate constant leaves a nonzero remaining pure quadratic term. If \(d=0\), (1) has nonzero constant term \(C=-4t/3\), and no coordinate constant can make it vanish identically either. This proves real irreducibility for every actual \(t\ne0,d\).

## 2. All line obstructions in all defect slices cost only \(Ln\) at a fixed \(t\)

The leading form of (1) forces any contained line to have at least one coordinate direction zero. When \(d=0\), the nonzero product \(suv= t/3\) has no nonconstant affine line (a product of affine linear polynomials is constant and nonzero only if each is constant). For \(d\ne0\), the following are the only line cases that meet the strictly positive, root-private chart:
- With \(s=s_0\) fixed, use \(P=u+v,\ Q=u-v\). Equation (1) becomes
\[
 (s_0+d)(P-d)^2-s_0Q^2+C+d s_0(s_0+d)=0.
\]
Both \(s_0=y+z\) and \(s_0+d=x+w\) are positive, so a real affine line requires \(C+d s_0(s_0+d)=0\). Equivalently
\[
 4t=(s_0+d)^3-s_0^3+4\kappa d .
\]
For fixed nonzero \(t\), the last cubic difference has divisor-many exact pairs \((s_0,d)\), uniformly in all \(d\). One direct proof: \(d\mid4t\) after choosing the fixed integral normalization, then the remaining nonzero divided-difference is quadratic in \(s_0\) (and \(d\ne0\)). For a fixed such pair choose the actual \(y\), obtaining \(z\) from \(s_0-y\), and the now fixed exact \(f(x)+f(w)\), \(x+w=s_0+d\) determine the positive pair up to two orders.
- With \(u=u_0\) fixed, use \(P=s+v,\ Q=s-v\). Equation (1) becomes
\[
 u_0 P^2+(d-u_0)(Q+d)^2 +C-d u_0(d-u_0)=0.
\]
The two coefficients are nonzero in the true chart: \(u_0=x-y\ne0\), \(d-u_0=w-z\ne0\). Thus a line requires \(C=d u_0(d-u_0)\), or
\[
          4t=u_0^3+(d-u_0)^3+4\kappa d .
\]
Factor as \(d\{u_0^2-u_0(d-u_0)+(d-u_0)^2+4\kappa\}\): at fixed \(t\ne0\) there are divisor-many exact gap pairs \((u_0,d-u_0)\), again across all \(d\) at once. Also \(P=x+y\), \(Q+d=w+z\). Fixing any actual \(x\) reads \(y=x-u_0\), and the equation \(u_0(x+y)^2+(d-u_0)(w+z)^2=0\) gives at most two second midpoints, hence at most two true completions with the second gap.
- With \(v\) fixed, interchange the two negative roots in this argument.

The elementary bounds are uniform at polynomial height. They show that the genuine row exceptions (the union of those three line lanes, not just one line per defect) are \(\ll L n\) at fixed \(t\), \(L=M^{o(1)}\). Therefore the original scalar comparisons incident to them cost \(\ll Ln\sum_t|B_t|\ll Ln^5\). Old divisor-attached marks on nonzero exact quantities do not increase this beyond a subpower factor; an extra arbitrary unpriced mark is not covered. Deleting this explicitly paid set leaves **no** actual point on any affine line contained in the surface (1). This is how the line concentration loss in the theorem is removed without a new hypothesis on the sparse positive roots.

For the resulting physical subroster, Jing–Wu Theorem 1.1 thus gives
\[
  E_2^{\rm vec}(B_{t,d})\ll_\epsilon |B_{t,d}|^{2+\epsilon},
\tag{2}
\]
with degree-uniform constant. The energies in the three actual affine coordinates of (1) are exactly the same as full physical four-root vector energies **within a fixed defect**. These are exact integer difference identities, not reductions to real approximate roots or projection of cubic scores.

A related simpler application: for any true fixed positive ternary star \(f(y)+f(z)+f(w)=L_0\), the full leading Fermat cubic is irreducible (its projective plane form is smooth, so no component intersection); the full surface is therefore irreducible. Since the real Hessian is positive definite on the physical positive orthant, there is no contained affine line with any physical point in that open orthant. The same theorem gives near-diagonal full **three-root vector** energy there, without assumptions on \(L_0\) or the size of the diameter.

## 3. Keep the exact ordinary shift when lifting the full four roots

Let \(w_t\) be arbitrary complex native weights on the actual clean physical rows at \(t\). For a defect slice write \(\nu_{t,d}\) for its actual weighted measure in \(\mathbf Z^4\); let \(\widetilde\nu(a)=\overline{\nu(-a)}\). The weighted form of (2) is
\[
 \|\widehat{\nu_{t,d}}\|_4\ll_\epsilon M^\epsilon b_{t,d},
 \qquad b_{t,d}=\|w_{t,d}\|_{\ell^2}.
\]
To see this for arbitrary complex weights, order coefficients by magnitude, use dyadic blocks in rank and replace each magnitude by its block maximum for the fourth-power count. The unweighted bound gives a block norm \(\ll a_{2^j}2^{j(1/2+\epsilon')}\). Sum these block norms by Cauchy, using \(\sum 2^j a_{2^j}^2\ll\sum|w|^2\). Hence no assumption on the dynamic range or sign of the actual coefficients is needed.

Now split the **physical** difference distribution by the exact linear ordinary defect shift \(k=d_1-d_2\). Minkowski, followed by Parseval and Cauchy on each real slice, gives the following bound for arbitrary distinct or equal nonzero scalar levels \(t,t'\), any exact \(k\):
\[
 \bigg\|\sum_d\nu_{t,d+k}*\widetilde\nu_{t',d}\bigg\|_2^2
   \ll_\epsilon M^\epsilon
       \left(\sum_d b_{t,d+k}b_{t',d}\right)^2
   \le M^\epsilon\|w_t\|_2^2\|w_{t'}\|_2^2 .
\tag{3}
\]
Different \(k\)'s are disjoint on the full four-vector difference space since \(k=\Delta x+\Delta w-\Delta y-\Delta z\) is read from the full vector, so their **squared norms** may be added exactly. Summing over all \(k\), the right side is the ordinary weighted cross energy \(\|b_t*\widetilde b_{t'}\|_2^2\). For example one unweighted level with \(U\) rows in \(D\) defect strata has full raw vector energy \(\ll_\epsilon M^\epsilon D U^2\). On an essentially uniform defect dyad this reads \(\ll_\epsilon M^\epsilon (U/D)^2 E(\{d\})\); if the true ordinary set is Sidon-like it gives the near-diagonal power. If a priori only a menu of \(J\) exact defect shifts may occur, (3) costs \(J\), not the size \(D\) of the set of defect values.

For a **given original** modulus \(q\), keeping the full genuine vector but restricting its actual ordinary shift to \(k\equiv\gamma\bmod q\) costs at most \(1+O(M/q)\) in (3), by the number of exact lifts in the fixed-height interval. At critical \(M\asymp n^2\) and an actually supplied \(q\asymp U n^{-\eta}\) with \(U\ge n^{1+\delta}\), this uses \(1+O(n^{1-\delta+\eta})\) instead of an unrestricted factor \(n\). This is conditional on that existing, properly matched transverse mark and on actually retaining the full four-root displacement. Three true coordinates and exact \(k\) also read the last coordinate. **Three coordinates and a residue of \(k\) alone do not**: if projection merges distinct exact \(k\)'s *before* squaring, a second Cauchy can cost another \(1+O(M/q)\). Neither equality of raw first two moments nor a scalar score identity is a substitute for the real vector equality here.

The [regression](../experiments/support-fixed-ordinary-defect-raw-surface.js) verifies 57,120 true positive ordered rows' cubic identities, explicit genuine line cases including \(t=126\) and \(15750000\), the \(d=0\) check, and the exact separation and Cauchy combination of real difference histograms at two original scalar levels. It does not treat that finite fixture as proof of the cited general incidence theorem.

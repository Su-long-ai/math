# Paying every signed-coefficient coincidence on a true raw hyperplane

This completes a complementary low-height sector of the [large primitive hyperplane bound](./support-large-primitive-raw-hyperplanes.md) inside the [actual three-slot carrier alternative](./support-raw-three-slot-hot-carrier.md). It is an exact integer resultant argument, needs no smoothness and no a priori normal or offset height bound.

For fixed \(f(w)=w^3+\kappa w\), consider original four-root rows with \(x_\ell\in A\subset[-M,M]\cap\mathbb Z\), actual score level \(\sum_\ell s_\ell f(x_\ell)=t\ne0\), \(s=(1,-1,-1,1)\), and \(|x_\ell|\) pairwise distinct. Impose one supplied rational affine hyperplane \(\sum_\ell a_\ell x_\ell=C\). If any two signed coefficients \(b_\ell=s_\ell a_\ell\) coincide, this hyperplane contains \(O_\varepsilon(M^\varepsilon n)\) rows, \(n=|A|\). The same result holds for other fixed signs. On a one-sign stock the distinctness assumption is just distinct roots.

## 1. Normal and offset height may be recovered only when needed

If the actual admitted rows do not affinely span their hyperplane, their affine span is a rational plane, line or point. A genuine line with nonconstant raw coordinate already has at most \(n\) rows. A rational affine plane containing an actual private row is not contained in the exact score cubic: through that row it contains a rational line on which one raw coordinate is fixed. An identically constant score on such a line would contradict the signed no-line proof of the [large-normal note, §1](./support-large-primitive-raw-hyperplanes.md#1-physical-affine-lattice-count). Thus the plane intersects the score level in a proper curve of bounded degree; count each component with a nonconstant raw coordinate against \(A\). This costs \(O(n)\).

Otherwise four affinely independent actual rows determine the whole hyperplane. Take the primitive integer normal from the three-by-three minors of the three raw difference vectors. Then \(|a_\ell|\ll M^3\), \(|C|\ll M^4\), and it is proportional to the normal supplied by the hypothesis, so the signed equality is unchanged. The needed polynomial height is therefore a consequence of the actual rows, not an additional hypothesis.

## 2. One equal pair suffices

Put \(X_\ell=s_\ell x_\ell\), so the score equation is \(\sum_\ell f(X_\ell)=t\). Rearrange the slots so that \(b_1=b_2=b\) and write
\[
 U=X_1+X_2\ne0,\qquad bU+rX_3+sX_4=C.
\]
The first displayed inequality follows from genuine sign privacy. If at least one of the two remaining coefficients is nonzero, swap their places if necessary to assume \(s\ne0\). Fix the actual head \(X_3=z\) and set \(B=C-rz\). Since
\[
  U\mid f(X_1)+f(X_2)=t-f(z)-f(X_4),\qquad sX_4=B-bU ,
\]
a substitution in the cubic, clearing the single denominator \(s^3\), gives the integer divisibility
\[
                U\ \bigm|\ R(z):=s^3(t-f(z))-B^3-\kappa s^2B .       \tag{1}
\]
This is valid whether or not \(U,b,s\) have common factors; no modular division was used. The actual integer polynomial \(R\) has bounded degree and polynomial height. It is not identically zero: an identity \(f(z)+f(\alpha+\lambda z)=t\) forces first \(\lambda=-1\) by the cubic coefficients, then \(\alpha=0\) by the quadratic coefficient, and then \(t=0\) by oddness. In (1), \(\alpha=C/s,\ \lambda=-r/s\), and the actual level is nonzero.

Outside at most three exceptional actual \(z\) where \(R(z)=0\), there are only \(M^{o(1)}\) possible signed \(U\) by its divisors. Then \(X_4\) is exactly fixed by the displayed linear equation, and \(X_1,X_2\) have known sum \(U\ne0\) and known cubic score sum. Their product is determined by
\[
 f(X_1)+f(X_2)=U^3-3U X_1X_2+\kappa U .
\]
This gives at most two ordered pairs. For each exceptional \(z\), use the original fixed-head bound \(O(M^\varepsilon n)\): after exposing its same-chord mate in the original signed representation, a fixed nonzero complementary difference has divisor-many lifts, while one fixed zero score has at most \(3n\) lifts and can occur for at most three choices of the exposed mate.

If \(r=s=0\), then \(b\ne0\) and the hyperplane itself fixes \(U\). Choose the first displayed real root, determine the second from \(U\), and use the fixed required score of the two other roots. When nonzero this score is the difference of two values on sign-modified integer domains, so it has only divisor-many lifts. A zero score sum with no opposite raw roots reduces to \(X_3^2-X_3X_4+X_4^2+\kappa=0\) and has \(O_\kappa(1)\) solutions by positive definiteness. There are therefore \(O(M^\varepsilon n)\) rows also in this last case.

Combining these cuts, a supplied rich raw hyperplane surviving both actual bound families must have **all four signed coefficients distinct**, and must escape the high primitive norm and head-pitch bounds. When all signed coefficients are distinct, the cubic in the remaining two integer lattice coordinates after **any** actual head pin has no rational direction at infinity, as in the large-normal note. The proof here does not pay all such remaining hyperplanes; for example a small generic primitive normal need not give either a sparse raw residue or a split binary cubic at a fixed physical head. No source forcing a supplied hyperplane or pricing its name is claimed.

[Exact regression](../experiments/check_support_signed_coefficient_hyperplanes.js) checks signed reorderings, \(b=0\), vanishing individual coefficients, genuine exceptional \(R(z)=0\) returns, the divisor sign in (1), and the product readback.

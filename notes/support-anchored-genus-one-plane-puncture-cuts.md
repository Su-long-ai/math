# Genus-one anchored curves: integral Weierstrass eligibility and exact payable plane sections

**Unrestricted scalar eighth theorem OPEN.** The [rational boundary-halving alternative](https://github.com/Su-long-ai/math/blob/8a97f6dc0df786fabb4b4b744807e4e40d3e865a/notes/original-elliptic-boundary-halving-rank-alternative.md) handles a general genus-one *arithmetic alternative*, including nonrational punctures. This complementary note shows exactly when a more direct integral elliptic receiver is valid, and pays several actual plane-section cases **without** any assumed uniform rank bound.

On a true fixed physical head \(x\) within its original nonzero score \(C\), let \(K=f(x)-C\) and place the specified signs in the remaining actual raw roots of
\[
     f(z_1)+f(z_2)+f(z_3)=K,\qquad f(z)=z^3+\kappa z .
\]
The raw integer coordinates have height \(\le M\); \(L=M^{o(1)}\). Standard nonzero binary score divisor estimates are uniform on signed roots, with true zero scores counted separately. If \(K=f(d)\) for a rational root \(d\), then \(d\in\mathbb Z\) by monicity. The identity \(f(x)-f(d)=C\ne0\) gives \(L\) actual heads at each \(C\); all their remaining triples cost \(Ln\) by selecting one actual root and solving the deterministic opposite binary score. This bound is for an entire exceptional head, not one hypothetical curve.

## 1. Precisely when the raw integer points give integral Weierstrass points

A geometrically integral bounded-degree affine curve with smooth projective genus-one normalization \(\widetilde{\mathcal C}\) has a reduced geometric boundary \(D\) lying over the actual hyperplane at infinity. Suppose one point \(O_\infty\) of \(D\) lies in one **fixed** number field \(F\) (in particular a rational puncture suffices). Then its bounded-height integer points are
\[
                        \ll_{d_0,F} L\, 2^{\operatorname{rank} E(F)},             \tag{1}
\]
where \(E\) is the elliptic curve over \(F\) with origin \(O_\infty\). If one chooses an existing smooth true rational point as the origin over \(\mathbb Q\), the new \(E\) is the base change of that elliptic curve after translating the origin. The rank in (1) is over \(F\) as explicitly stated. This is a rank criterion, not an unconditional \(L\) bound.

Choose one integral linear form \(\ell\) in the actual raw coordinates which has a pole at every geometric boundary point. At each point avoid the one leading-coefficient cancellation for a linear combination achieving the maximum available pole order. One can choose coefficients in a fixed box depending only on the curve degree (or use \((1,c,c^2)\), trying \(2d_0+1\) integers \(c\)). The rational function \(\ell:\widetilde{\mathcal C}\to\mathbb P^1\) is finite and its inverse image of \(\mathbb A^1\) is exactly the normalization minus \(D\). Choose Weierstrass \(x_W,y_W\) over \(F\) with sole poles at \(O_\infty\). They are regular on this affine normalization, hence **integral over \(F[\ell]\)** by the finite morphism. Thus both satisfy monic equations with coefficients polynomials in the raw integral function \(\ell\). They need not already be integers without clearing a common denominator.

Here are the uniformity details. For a curve carrying more than the bounded isolation threshold of true smooth integer points, its Chow parameter has polynomial height by the fixed-degree argument in [the rational-boundary model calculation](https://github.com/Su-long-ai/math/blob/8a97f6dc0df786fabb4b4b744807e4e40d3e865a/notes/original-elliptic-boundary-halving-rank-alternative.md#uniformity-of-the-model-and-its-bad-primes). Otherwise there are already boundedly many points. Use its finite normalization/étale-boundary atlas and base change to the finite étale boundary to mark \(O_\infty\); this is not an affine point chosen with unknown height. In each fixed chart the boundary mark solves bounded-degree fiber equations with polynomial-height coefficients and a finite fiber, so its \(F\)-height is polynomial in \(M\), by the same isolated-point bound. Over the generic field of each marked irreducible stratum, choose Riemann–Roch Weierstrass functions with poles \(2O_\infty,3O_\infty\), choose the pole-detecting \(\ell\) from its finite set, and their two monic dependence equations just proved. Spread these functions, the equations, and the Weierstrass equivalence after shrinking; recurse on the closed complements. This is a fixed finite algebraic atlas over \(F\) at fixed degree, so all specialized coefficients have polynomial height in \(M\). In particular the denominator primes and coefficients are not bounded by assuming a small representative of an arbitrary point or class group.

Clear all monic-equation coefficient denominators by a single integer \(D_0\ne0\) of polynomial height: over fixed \(F\), the norms of the finitely many denominator ideals have that height. At every actual raw integral point whose normalization lift is rational, \(D_0 x_W,D_0 y_W\) are algebraic integers, by the two monic dependencies. The elliptic scaling \(x'=D_0^2 x_W,\ y'=D_0^3 y_W\) then gives **both integral coordinates on one fixed integral short Weierstrass model**, after enlarging \(D_0\) for its two coefficients. Singular raw points were bounded; the remaining actual integer points have unique rational lifts. Apply [Alpöge–Ho, Theorem 1.1 and Theorem 1.2/Remark 1.3](https://arxiv.org/pdf/1807.03761). The polynomial-height model discriminant contributes a subpower factor, and the field-degree/class-group terms are constant because \(F\) is fixed. This proves (1). Using an individual varying field of bounded degree instead would leave a variable class-group factor and is not the same theorem.

Independently, if the normalization with a true rational origin has rational prime-order torsion over a fixed field \(F\), [Dujella, Theorem 1.1](https://arxiv.org/pdf/2312.03655) pays all these points by \(L\) with no boundary assumption: the true raw points map to rational points of polynomial height by the corresponding finite marked-normalization atlas. This includes the twists considered below, but a rational 3-isogeny alone is not the promised rational 3-torsion.

## 2. Every oblique smooth plane section with a rational puncture is paid

A smooth genus-one plane section has an actual \(\mathbb Q\)-rational puncture iff its plane's homogeneous direction coefficients have two equal entries. Indeed the only rational points on the smooth Fermat infinity \(Z_1^3+Z_2^3+Z_3^3=0\) are permutations of \([1:-1:0]\), by Fermat for exponent three. This criterion holds with a fixed linear cubic deformation as well. Smoothness makes the plane section itself the normalization; we are not using arithmetic genus in place of geometric genus for a singular section.

After permuting actual signed slots, write such a rational plane
\[
                          A(z_1+z_2)+Bz_3=D_1 .
\]
When \(B\ne0,\ A\ne0\), put \(a=z_1+z_2\). On every actual integral row, \(a\mid K-f(z_3)\) since \(f\) is odd and \(f(z_1)+f(z_2)\) is divisible by \(z_1+z_2\). Also \(Bz_3=D_1-Aa\). Reducing \(B^3(K-f(z_3))\) modulo \(a\) gives
\[
                        a\mid B^3 K-D_1^3-\kappa D_1B^2.                        \tag{2}
\]
The divisibility is used only for \(a\ne0\); \(a=0\) lies at an already paid head \(K=f(z_3)\). If the constant in (2) vanishes, \(K=f(D_1/B)\) is likewise a paid exceptional head. Otherwise there are only \(L\) signed actual \(a\)'s. Each reads \(z_3\) and the other two roots have the fixed sum \(a\) and fixed cubic score: the nonzero \(a\) reads their product, leaving at most two possibilities. The plane coefficients have polynomial height by taking determinants of three noncollinear actual integer points; if none exist, the geometrically integral cubic has only boundedly many actual points. For \(A=0\) just read the actual singleton \(z_3\) and use the same zero-vs-nonzero binary score rule.

Thus every supplied oblique smooth plane cubic with rational infinity costs only \(L\) true points except at the already globally paid heads. The one remaining rational-puncture planar direction is the **true flex pencil** \(B=0,\ z_1+z_2=a\) (constant paired sum). A supplied \(J\)-menu of these oblique curves at each head costs \(O(L(J+1)n)\) per actual score. We do not assert that a point cannot lie on an arbitrary oblique plane when arbitrarily many planes are permitted.

## 3. A payable *whole* flex-pencil subfamily for pure cubes

Now \(\kappa=0,\ a\ne0,\ K\ne0\). On the actual flex-plane curve \(z_1+z_2=a\) the elementary identity
\[
              3a(2z_1-a)^2=4K-a^3-4z_3^3
\]
gives the genuinely integral short model
\[
       X=-12a z_3,\quad Y=36a^2(2z_1-a),\qquad
       Y^2=X^3+D_a,\quad D_a=432a^3(4K-a^3).
 \tag{3}
\]
The transformation is injective on the actual triples (including their ordered sign of \(2z_1-a\)). The degenerate \(4K=a^3\) gives \(a=2b,\ K=2b^3\) with \(b\in\mathbb Z\), so at a fixed nonzero \(C\) the fixed cubic norm \(x^3-2b^3=C\) leaves \(L\) actual heads by ideal divisors and bounded-height units in the fixed pure cubic field. The \(a=0\) and \(K=0\) cases likewise pay entire heads at \(Ln\) per \(C\).

Fix **any finite globally fixed list of signed squarefree integers \(d\ne0\)**. For each true \(K\ne0\), all actually attained \(a\ne0\) with \([D_a]_2=d\) are only \(L\), without a supplied menu of planes. Indeed \(D_a/(12a)^2=3a(4K-a^3)\), so there is a bounded-height rational \(w\) with \(w^2=3d\,a(4K-a^3)\). Put \(u=1/a,\ v=w/a^2\). Then
\[
       v^2=12dK\,u^3-3d,\quad
       X_0=12dK\,u,\ Y_0=12dK\,v,\qquad
       Y_0^2=X_0^3-3d(12dK)^2 .
 \tag{4}
\]
The last elliptic curve has a point of exact order 3 over the fixed field \(\mathbb Q(\sqrt{-3d})\): take \(X_0=0\) and use the nonzero constant square root there (horizontal triple tangent). Thus Dujella pays \(L\) possible \(a\)'s. For each of those actual planes, the model (3) has the same fixed-field 3-torsion property over \(\mathbb Q(\sqrt d)\), giving \(L\) actual triples per \(a\). All coefficients and transformed points have polynomial height. Thus the **whole** switched flex family satisfying these true global classes costs \(Ln\) per nonzero \(C\), with constants depending on the fixed class list. Neither an arbitrary varying \(d(C,x)\) nor merely a local quadratic sign supplies a fixed field.

## 4. A real no-rational-infinity plane and the remaining rank gate

Nonrational infinity cannot be dismissed even for genuine smooth plane carriers. On \(z_3=z_1+2z_2+a\) the infinity equation in \(t=z_1/z_2\) is
\[
       2t^3+6t^2+12t+9=2(t+1)^3+6(t+1)+1 ,
\]
irreducible over \(\mathbb Q\) by the rational root test. This plane section is smooth for every real \(K\) and \(a\ne0\). Indeed at affine criticality the nonzero \(z_3\) would give \(m=z_1/z_3=\pm i,\ q=z_2/z_3=\pm i\sqrt2\), so its critical value would have to be \(K=a^3/(1-m-2q)^2\), nonreal. At infinity the \(W\)-derivative forces \(z_3=0\) if singular; the other gradient terms then force all coordinates zero. For instance the two actual distinct triples
\[
        (1,30,-29),\quad (7,28,-27)
\]
lie on the same \(K=2612,\ a=-90\) curve; the actual head \(x=51\) supplies \(C=130039\). More generally any actual signed triple with the first two positions positive and the third negative lies on some such smooth plane, with \(a<0\). Hence literal curve geometry/true raw points do not force rational infinity. This is not a construction of polynomially many integral points on one such curve.

The \([2]\)-cover rank alternative remains the correct unconditional statement for arbitrary bounded-degree genus-one carriers, and can be stronger than (1) when the boundary field varies. The oblique and fixed-class cuts above give genuine payable exceptions, not a proof that every rich carrier falls into them. The raw-diffuse branch would still need a matching signed lower even if one paid all anchored curves.

[Exact regression](../experiments/check_support_anchored_genus_one_plane_puncture_cuts.js) checks the actual oblique divisibility, the true integral and fixed-field cubic models, the exceptional cube head, and the two distinct triples in the irreducible-infinity example.

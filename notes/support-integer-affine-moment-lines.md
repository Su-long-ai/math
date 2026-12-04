# Exact swapped-prefix integer moment lines: six boundary directions and a Thue count for cubic components

Use the original integer depressed \(f(Z)=Z^3+\kappa Z\), fixed actual pivot \(x\), and private actual remaining roots \(y,u,v\). Put \(Y=x-y,\ U=x-u,\ V=x-v\), and impose the literal nonzero score
\[
 \Delta=f(x)-f(y)-f(u)+f(v)
    =g(Y)+g(U)-g(V),\qquad g(W)=W^3-3xW^2+(3x^2+\kappa)W.
\]
For the two true ordinary marks
\[
 q_1=Y(V-U),\qquad q_2=U(V-Y),
\]
fix an actual nonzero-normal affine line \(a q_1+b q_2=c\) with integer coefficients. All integers considered have height \(M^{O(1)}\), with \(x,y,u,v=O(M)\); line coefficients may be obtained from two distinct true moment points by the usual determinant. The claims below are upper bounds on the exact receiver, not a claim that modular measurements or the scalar positive mass necessarily supply one such line.

**Results.** The special directions \(a b(a+b)=0\) are divisor-thin on the private nonzero-score sector (assuming the established single-mark bounds). For all other lines the unconditional uniform exact count is
\[
                         \ll M^{1/6}(\log(2M))^{C}.
\]
Every geometrically integral degree-three component defined over \(\mathbb Q\), if present, separately has the stronger \(\ll_\varepsilon M^\varepsilon\) count. This includes pure or singular cubic surfaces without the Picard trimming. In the retained smooth null-rational-root cubic surface, only a genuine degree-six component can contribute unboundedly. The uniform subpower bound for that last positive-genus case is not proved.

## 1. Special directions and the six genuine infinity directions

The exact linear equation is
\[
             (aY+bU)V=(a+b)YU+c.                              \tag{1}
\]
For \(a=0\) or \(b=0\) use the true single-mark fibre. If \(a=-b\ne0\) then \(a V(Y-U)=c\). If \(c=0\), \(V=0\) or \(Y=U\) violates private disjointness. Otherwise read \(V,Y-U\) from the nonzero divisor \(c/a\) (or no solutions if nonintegral) and substitute \(Y=U+(Y-U)\) into the exact score. The resulting polynomial in \(U\) is cubic with leading coefficient 2. In particular this branch is \(M^\varepsilon\), including arbitrary true offsets and no sign assumption.

Now \(a b(a+b)\ne0\). Projectivize the actual score cubic and (1) in \([Y:U:V:W]\). The quadric has rank 4 for \(c\ne0\) and rank 3 for \(c=0\): the doubled matrix has \(3\)-by-\(3\) off-diagonal block with determinant \(-2ab(a+b)\), and fourth diagonal \(-2c\). It contains no projective plane even over the algebraic closure. At \(W=0\) the section is precisely
\[
                  Y^3+U^3=V^3,\qquad V(aY+bU)=(a+b)YU.        \tag{2}
\]
No coordinate is zero there (the three possibilities would respectively force \(b,a,a+b=0\)), and \(aY+bU\) cannot vanish. In particular the affine \(r=Y/U\) direction has exactly the roots of
\[
              H(r)=(r^3+1)(ar+b)^3-(a+b)^3r^3,
\]
with \(V/U=(a+b)r/(ar+b)\), so the point and its parameter have the same exact field. By the classical exponent-three Fermat theorem no such point is rational.

There is no point of degree two either. Its two conjugates would make a rational line, whose residual third intersection with the Fermat cubic is rational (neither nonrational point can be tangent, since both would then be tangent). The only rational Fermat points have a zero coordinate. If the residual point is \([1:0:1]\), the line has \(V=Y+mU\) for rational \(m\), or is \(U=0\) (which has no direction (2)). The remaining Fermat quadratic in \(r\) is \(3m r^2+3m^2 r+(m^3-1)\), while the quadric restricted to the line is \(ar^2+a(m-1)r+bm\). Having the same irreducible quadratic factor forces \(m=m-1\) from the first two coefficients; \(m=0\) gives no such residual quadratic. The point \([0:1:1]\) is the interchanged calculation. For residual point \([1:-1:0]\), use \(V=m(Y+U)\); the omitted \(Y+U=0\) is merely the Fermat flex tangent there. The two quadratics are
\[
 (1-m^3)(r^2+1)-(1+2m^3)r,\qquad
 ma r^2+(m-1)(a+b)r+mb.
\]
As \(m=0,1\) cannot give an irreducible quadratic, comparison forces \(a=b\) and \(2m^3+3m-2=0\), which has no rational root (signed divisors of 2 in the numerator and denominator). Thus no boundary point has degree 1 or 2.

All six points are **simple**. At a repeated \(H\)-root, logarithmic differentiation of the equality of its two nonzero terms gives \(ar^4=b\). Since no root has degree 1 or 2, a repeated root of the sextic would have degree precisely 3. But \(X^4-b/a\) cannot have an irreducible cubic factor: its remaining rational root \(t\) would make it \(X^4-t^4\), with factors of degrees \(1,1,2\). Contradiction. In particular the projective complete intersection has six reduced directions at infinity. If \(a,b\) have the same sign, all these directions are nonreal: normalize both positive. For \(r\ge0\), \(V/U\) lies between \(r\) and 1, so \(V^3/U^3<r^3+1\) and \(H(r)>0\). For \(r=-t\), \(t>0\), the positive \((a+b)^3t^3\) dominates a possible negative first term: if \(t>1\) and \(b-at>0\), its magnitude is \(<(bt)^3\); if \(t<1\) and \(b-at<0\), its magnitude is \(<(at)^3\). Thus in that sign sector \(H\) is irreducible over \(\mathbb Q\): without degree 1 or 2 the only other factorization is two cubics, which would have real roots. Ordinary Runge cannot rely on two rational infinity orbits even in this large sign sector.

## 2. Uniform count and the actual small-degree decomposition

The score cubic and quadric have no common surface component. If they shared the irreducible quadric, their homogeneous \(W=0\) forms would share the smooth Fermat cubic and the nonzero quadratic there, impossible by degrees. Their complete intersection is a projective curve of total degree 6, with no component contained in infinity because (2) is finite.

Any geometrically integral component fixed by Galois has an infinity intersection containing a closed point of degree \(\ge3\). Its degree is therefore at least 3. Only degrees 3 or 6 are then possible: an isolated degree 4 or 5 fixed component would leave total degree at least 1 and at most 2, but the remaining infinity intersections would form a nonempty Galois-invariant divisor of degree below 3, impossible. Repeated components also cause no difficulty in counting (the infinity section is reduced). If a rational point belongs only to a component not fixed by Galois, it belongs to at least two distinct geometric components and can be paid among their boundedly many intersections. The bound is uniform by Bézout, or by projecting the components with bounded degrees to a generic plane so that their images remain distinct.

For a degree-six component apply [Binyamini–Cluckers–Kato, Corollary 8, equation (23)](https://arxiv.org/pdf/2401.03982), directly to the original affine integer grid \((Y,U,V)\) of height \(O(M)\) and dimension 3. It gives \(O(M^{1/6}(\log(2M))^C)\) with absolute logarithmic exponent. Alternatively the original [Bombieri–Pila Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf) after bounded linear projection gives \(M^{1/6+\varepsilon}\). To see such projection preserves the degree, choose a smooth affine point, and a projection center at infinity outside its secant direction curve (including its tangent) and outside \(C_\infty\). The bad direction curve has bounded degree because it is the linear projection of the original bounded-degree curve from that point. A fixed-size integer grid provides a bounded center outside it. The selected fibre is singleton and unramified, so the projection is birational, and its base-point-free linear system preserves degree. The direct affine theorem avoids needing a particular projection in the physical proof.

## 3. Uniform Thue bound on a degree-three component, without a known parameter menu

A degree-three geometrically integral component \(C\) cannot lie in a plane: the quadric restricted to that plane would otherwise vanish on a cubic, hence on the entire plane. If \(C\) has few rational integral points it is already paid; discard its bounded singular set and choose two distinct smooth actual integral points \(P_0,P_\infty\). The pencil of planes through their secant line has degree-one residual intersection with \(C\). Indeed the base multiplicity on the normalization is at least two, and cannot be three because the pencil is nonconstant on a nonplanar curve. Thus it gives a birational parameter \(t=L_1/L_2\) with \(L_1,L_2\) integer linear forms of height \(M^{O(1)}\), obtained by linear algebra on those two witnessed triples. On all remaining actual points the resulting primitive parameter \((s,t)\) has height \(M^{O(1)}\) (discard the bounded parameter exceptions).

The normalization map to \(C\) can be written as homogeneous cubics \([W(s,t):X_1(s,t):X_2(s,t):X_3(s,t)]\) with no common zero, since its complete plane-hyperplane pullback has degree 3. Its coefficients may be taken integral of height \(M^{O(1)}\), with no uniform parametrization theorem needed. Take seven distinct actual finite parameter values, or pay the bounded set if there are not seven, and impose the linear equations \(X_i(s_j,t_j)=x_{ij}W(s_j,t_j)\) for the three actual integral coordinates. Their nullspace has dimension one: for any two solutions, their cross products with the true \(W,X_i\) are binary sextics vanishing at the seven parameters and hence are identically zero; the true four cubics have no common factor. Solving the fixed-size integer linear system by minors proves the stated coefficient height.

The denominator \(W\) is an irreducible binary **cubic** over \(\mathbb Q\): a degree-one or two parameter root would yield a boundary point in a field of degree at most two, because the homogeneous forms never all vanish there. At a primitive integer parameter pair of an actual affine integer point, \(W(s,t)\ne0\) and divides each \(X_i(s,t)\). Choose one nonconstant coordinate numerator not proportional to \(W\). Its homogeneous resultant \(B=\operatorname{Res}(W,X_i)\) is a nonzero integer of height \(M^{O(1)}\), and \(W(s,t)\mid B\). Indeed the two dehomogenized resultant identities yield divisibility into \(B s^k\) and \(B t^k\) (or into the analogous product of two fixed chart resultants); \(\gcd(s,t)=1\). Therefore \(W(s,t)\) ranges over only \(M^\varepsilon\) possible nonzero divisors. For each such value, [Bombieri–Schmidt, *On Thue's equation*](https://doi.org/10.1007/BF01405092), with [the published correction](https://doi.org/10.1007/BF01389050), gives a uniform bound \(\ll_d d^{1+\omega(|W(s,t)|)}\) on primitive solutions for fixed irreducible degree \(d=3\). The usual divisor/subpower estimate yields the claimed \(M^\varepsilon\), after decreasing intermediary epsilons. No coefficient, parametrization or divisor label was assumed supplied in advance.

## 4. Picard trimming and a separate homogeneous Thue specialization

For the retained original nonpure sector write \(F=f(x)-\Delta\) and take the raw signed surface \(f(y)+f(u)-f(v)=F\). The earlier [nonpure Picard computation](support-nonpure-cubic-pencil-sections.md) applies to \(\kappa\ne0\), smoothness \(4\kappa^3+27F^2\ne0,\ 4\kappa^3+3F^2\ne0\), and irreducibility of \(f(Z)+F\). The latter is exactly that \(F\) is not \(f(k)\) for a rational \(k\) (integer for monic integer \(f\)). It gives invariant Picard rank one. If a geometry-fixed component were proper in the quadratic section, its class would be \(H\): the rational multiple of \(H\) is integral since it intersects each geometric line integrally, and total class is \(2H\). An effective divisor of class \(H\) is a hyperplane section, which would force the quadric to contain that plane. Thus after that actual global trimming, the non-bounded branch really is degree six. The result in §2, unlike this argument, did not need any of that trimming.

The pure retained analogue \(\kappa=0,\ F\ne0\) not a rational cube also has invariant Picard rank one. In symmetric signs its smooth diagonal surface has all 27 lines described by the choice of one coordinate axis \(X_i=\alpha W\), \(\alpha^3=F\), and \(X_j+\zeta X_\ell=0\) with \(\zeta^3=1\). The pure irreducible cubic root field has group \(S_3\) with discriminant quadratic field \(\mathbb Q(\sqrt{-3})\); for each axis the \(\zeta=1\) orbit has size three and sums to \(H\), and the nontrivial \(\zeta\) orbit has size six and sums to \(2H\) (two plane sections). These orbit sums generate the invariant rational vector space since the 27 lines span Picard. Again the local argument in §2 also covers the removed pure exceptions without invoking this.

There is additionally an elementary whole-line subpower specialization even for geometrically degree six: \(\kappa=x=c=0\), \(\Delta\ne0\). Write \(Y=m y_0,\ U=m u_0\) with coprime \(y_0,u_0\), and \(L_0=a y_0+b u_0\ne0\) (if it vanishes, (1) forces a repeated/private-zero root). Let \(N_0=(a+b)y_0u_0\) and \(D_0=\gcd(L_0,N_0)\). The latter divides a fixed integer of height \(M^{O(1)}\), for example \(|ab(a+b)|\), since the two input coordinates are coprime. From \(V=mN_0/L_0\), set \(g_0=\gcd(Y,U,V)\) and obtain
\[
       (Y,U,V)=\pm(g_0/D_0)\,(L_0y_0,L_0u_0,N_0)
\]
with a harmless sign. Here \(g_0^3\mid\Delta\). Substituting into \(Y^3+U^3-V^3=\Delta\) gives the homogeneous binary sextic with leading chart \(H\), equal to a fixed nonzero integer for each \(D_0,g_0\) and sign (discard nonintegral right sides). Every irreducible factor has degree at least 3 by §1; taking one factor, its value divides the right-hand side, so the same uniform primitive Thue theorem and divisor estimate give \(M^\varepsilon\). This specialization need not occur after the project's positive-pivot trim; it is not a uniform argument for \(x\ne0\), \(\kappa\ne0\), or affine \(c\ne0\).

## 5. Remaining integer obligation

Effective Runge inequalities can bound the height given a sufficient number of infinity orbits, but a height polynomial in the coefficient height is not an \(M^\varepsilon\) **count**, and the same-sign chart has only one rational infinity orbit. The broad uniform subpower assertion with no rational direction is formulated as a conjecture in [Cluckers et al., *Improvements on dimension growth results and effective Hilbert irreducibility theorem*, Conjecture 1.8](https://doi.org/10.1017/fms.2025.10096). The degree-six positive-genus subpower for these very special exact line fibres is therefore a genuinely additional arithmetic question, not a corollary of the absence of polynomial or Pell parametrizations. The uniform \(M^{1/6}\) times polylog upper above already applies to adapted actual moment lines, with no claim here that the old positive weights provide a rich line.

As a concrete same-sign fully private example, take \(x=11,\kappa=7,\Delta=366\). The two actual triples \((y,u,v)=(2,12,9)\) and \((1,19,18)\) give moment points \((27,7),(10,136)\) on \(129q_1+17q_2=3602\), with all six other roots distinct and different from \(x\). The literal opposite score is \(F=1042\), not a value of \(z^3+7z\) at an integer, so even this true two-record line lies on the irreducible-infinity, Picard-rank-one degree-six sector. It is a finite witness, not a rich counterexample to the subpower bound.

[Companion regression](../experiments/check_support_integer_affine_moment_lines.js) checks the literal moment algebra and sextic elimination, including the finite modular degree-three exclusion for sampled opposite slopes, plus a homogeneous arithmetic parametrization check. The finite sample is not used in place of the characteristic-zero proofs.

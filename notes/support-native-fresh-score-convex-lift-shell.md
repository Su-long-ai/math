# Exact absolute-score lift tests on the coloured native sixteen-root law

This note works with the **same** positive conditional law $\mu$ of [d66b2641 §4](../checkpoints/original-early-colorful-native-signed-sixteen-root-rectangles.md#4-three-genuine-score-coordinates-escape-every-late-surface-at-the-same-fresh-prime): the original $p$, actual signed high angle, actual head and fifteen early bins are unchanged. The three reads $v,y,z$ are the actual three lower binary scores specified there. These are deterministic tests for a proposed real or algebraic lift-shell bridge, and an actual critical-height obstruction to using only the linearized real shell. No such shell is shown to contain a positive fraction of the original source.

## 1. Arbitrary tilted convex volume, with late geometry at the same prime

At each fresh $q\asymp Q_f$, independently and after knowing $q$, take at most $J$ convex bodies in actual score space $\mathbb R^3$ of total Euclidean volume at most $V$. Then their captured mean original conditional mass is
\[
 \mathbf E_q\,\mu\{(v,y,z)\text{ belongs to their union}\}
 \ll L\left[
         (J/Q_f)^{1/2}
         +\left((J+V)/Q_f^3\right)^{1/4}
       \right].
\]
Here the same $q$ reads the entire triple. In the first term take $J<q$ as usual (otherwise the trivial bound suffices). This holds for arbitrary irrational tilts and extremely flat bodies; there is no fixed-rank assumption on coordinate projections.

For each body, take the finite set of **actual** integral score triples it contains. If the affine rank is at most two, it lies in a genuine integer plane: rationalize the exact affine dependence and choose a primitive integer normal with the corresponding integer target. Its reduction is nonzero at every prime. The product of the at most $J$ such planes is a late degree-$J$ surface, paid by (11). For a full-rank set of $N$ triples, triangulate its convex hull using all $N$ points, with at least $N-3$ tetrahedra. Each nonzero integral tetrahedron has volume at least $1/6$, so $N\le 3+6\operatorname{Vol}(K)$. Even if many of these actual triples alias modulo $q$, there can be only fewer residue cells. Summing the body volumes and applying the original arbitrary-cell bound (12) proves the second term. In particular a subpower union of lifted convex shells with total volume $Q_f^{3-\epsilon}$ cannot carry positive subpower mass. Do not replace a small *raw* shell by a small *score* shell in this inference.

Similarly, if the six actual raw coordinates of the three lower binary pairs reduce into at most $J$ affine two-planes modulo the same $q$, their score images lie on a degree-$24J$ surface. On each plane, parametrize by at most two variables. Substitute the three cubic binary scores into all monomials in $v,y,z$ of degree at most $24$. There are $\binom{27}{3}$ such monomials and only $\binom{74}{2}$ possible coefficient slots in the two parameters, so one nonzero dependence exists in the score variables over the fresh field. If the raw geometry is instead a true real plane of exact integral points, rationalize the affine span, perform the same argument over $\mathbb Q$ and take primitive coefficients before reduction. This is a genuine q-adaptive algebraic route **if** the small-dimensional raw geometry is supplied. It is not valid to infer this from two q-adic digits.

## 2. What Taylor or fixed-c elimination does and does not give

For the six relevant raw positions write $\mathbf x=\mathbf a+\mathbf h$, and let $\Pi$ take the three actual binary cubic scores. Let the real raw lift shell be an ellipsoid $\{\mathbf h=A\mathbf u:\|\mathbf u\|_2\le1\}$ with each coordinate $O(H)$, and $D=1+\max_i|a_i|$. If $s_1,s_2,s_3$ are the three singular values of $(D\Pi)_{\mathbf a}A$ (including zeros), then its score images are contained in an oriented convex box of volume
\[
                 \ll_f\prod_{i=1}^3 (s_i+D H^2+H^3).
\]
Indeed cubic Taylor gives an error of Euclidean norm $O_f(DH^2+H^3)$, in any orientation, and the linear image ellipsoid has the displayed singular widths. This can be plugged directly into §1. At a single fresh-q raw digit $H\asymp q$, $D\asymp n^2$, even complete Jacobian rank collapse does not make the quadratic remainder small on the score scale $q$. One needs an independent true second- or third-order cancellation or a genuinely much smaller physical raw shell.

Likewise a bounded-degree eliminant involving only the score residues cannot follow from the bare exact same-$c$ equations. Over an algebraic closure the projection of the four actual structural equations
\[
  f(U_i^{(1)})+f(U_i^{(2)})=c+
            f(L_i^{(1)})+f(L_i^{(2)}),\qquad i=1,2,3,4,
\]
onto the three displayed lower scores is dominant, even with one first-row raw head fixed and $c$ fixed. For an arbitrary specified lower score, choose one root freely and solve the remaining monic cubic; do likewise for its upper score. There is a positive-dimensional fibre, so any fixed old raw collisions can be avoided on a dense open. In good large finite characteristic, for every noncritical target each binary-sum curve is a smooth plane cubic and has $q+O(\sqrt q)$ residue points, so the same local obstruction applies quantitatively at almost every field score triple. An old prime cannot be invoked as another polynomial constraint over this unrelated fresh field. These are algebraic-local observations only: CRT lifts of arbitrary residues at the two primes need not lie in the actual height, actual raw alphabet, or solve the old exact integer gap. This argument does not claim a real source counterexample.

## 3. A true critical-height tangent-collapse countertype, with its exact limitations

Even under the same **exact integer gap**, the quadratic remainder issue occurs on honest cubic values. Let $h$ be even with $h\asymp m^2$ and set, for $t=h+s$, $1\le s\le m$,
\[
 U(t)=(t+8h,\ -4t-h/2),\qquad L(t)=(t-8h,\ -4t+h/2).
\]
Use the genuine four signed raw bands as a fixed integer alphabet of $4m$ roots at height $\asymp m^2$. Their four absolute bands are disjoint, and they are spaced by order $h$ from one another. Direct pure-cubic expansion gives the actual integer common gap $c=4095h^3/4$ and
\[
 b(t)=F(L(t))=-63t^3+189h^2t-4095h^3/8,\qquad
 b(h+s)-b(h)=-189h s^2-63s^3 .
\]
The lower score is stationary at the centre $t=h$ and changes by order $h m^2\asymp m^4$ across the true shell of width $m<q$. With a fixed actual first row and three free distinct parameters, the resulting genuine private sixteen-root boxes have zero linearized score rank at the centre of the entire raw affine product shell, but the convex hull of their true score triples has volume $\asymp m^{12}$. One may omit finitely many repeated score constraints: $b(t)$ is injective on this parameter range, and each prohibited equality among different pair sums determines one unread score, costing $O(m^2)$ triples. Physical overlaps are exactly repeated parameters here.

At every prime $q>m$ with $q>7$, each score residue reads at most three true parameters, since the displayed cubic in $s$ retains nonzero leading coefficient. The complete true three-coordinate product therefore occupies at least $(m/3)^3$ residue cells; a bounded-degree late surface has only $O(d/m)$ true mass by the same leading-coefficient argument as §4 of d66b2641. This is a genuine critical-height obstruction to trying to infer small score volume or an extra polynomial solely from low Jacobian rank on a raw lift shell. It is a **matched affine-line family**, already payable in the pure-cube line stratum, and it supplies only $(m/3)^3$, not the considerably stronger $q^{3-o(1)}$ for power-superlinear $q$. It is not asserted to satisfy the old-prime score-injective signed source; no unrelated angle is relabeled as that source. A genuinely line- and parabola-free wide fixed-gap example is known [here](support-cayley-wide-line-free-fixed-gap.md), but at noncritical raw height and also at only linear depth.

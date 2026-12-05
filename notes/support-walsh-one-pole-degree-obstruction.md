# Raw one-pole fibres: a three-degree obstruction and the low-degree positive payment

This is an exact original-root cut in the bounded-degree carrier setting, complementary to the [two-or-more-poles genus-zero receiver](https://github.com/Su-long-ai/math/commit/243c0f0e). It does not apply to a low-degree ruling whose four raw coordinates all vary: at least one **actual raw head must already be fixed on the curve**. It is not a supplier of such fibres or a proof that positive-genus slices disappear.

Use a fixed monic depressed integral cubic \(f(z)=z^3+\kappa z\), strict positive raw roots of polynomial height, private actual rows, and exact nonzero \(t=f(x)-f(y)-f(u)+f(v)\). We count original octets with two complete rows at the same actual level. At each level a fixed actual head has at most \(Ln\) partners in its own row (one other root arbitrary and the remaining nonzero exact binary score paid by divisors), and the whole level has at most \(Ln^2\) actual rows. Here \(L=M^{o(1)}\).

**Proposition.** Suppose one actual row is on an absolutely integral genus-zero curve defined over \(\mathbb Q\) of raw projective degree at most five, with one geometric place at raw infinity and with one actual coordinate fixed on that curve. Allow all such curves; no finite menu, coefficient-height bound, or preselected frozen slot is assumed. The total paired **original** octet mass of this case is \(\ll Ln^5\). For arbitrary degree, two explicit paid branches below still apply; every remaining polynomial raw fibre has largest raw polynomial degree divisible by three and at least six, and its high-pair signed gap has only irreducible factors of degrees divisible by three.

## 1. From the real integer row to the exact polynomial problem

The rational field of definition is important. Without it a rational point of a geometric curve might be only one of its intersections with conjugates. In a fixed bounded-degree slice this separate locus is bounded by Bézout, but an arbitrary menu of non-rational curves is not being granted. For a \(\mathbb Q\)-defined geometrically rational curve, the **unique geometric point at infinity** on the normalization is itself rational, so the normalization is \(\mathbf P^1_\mathbb Q\) and all four affine coordinate functions are polynomials in the complementary parameter. The degree comparison is made globally on those polynomials; the final conclusions (on the fixed head, or on the constant signed gap) also hold at actual singular points of this same rational curve even if the singular point has no rational lift.

The maximum degree of the polynomial raw coordinate functions **equals the raw projective curve degree** (the pole divisor of the hyperplane system, and the normalization is birational), not a degree computed in the projected score coordinates.

Freeze one genuine physical raw head \(z\) which is constant on the curve, with sign \(\epsilon=\pm1\) in the original scalar equation. Use the literal signs of the remaining slots to write
\[
                       f(A)+f(B)+f(Q)=C,\qquad
                  C=t-\epsilon f(z)\in\mathbb Z .                     \tag{1}
\]
Here \(A,B,Q\in\mathbb Q[T]\) are signed versions of the three actual nonconstant-eligible raw coordinate functions, not a selectable rational curve at every tuple. The oddness of \(f\) justifies the sign rewrite exactly.

## 2. Degrees and the field condition at every actual gap factor

Let \(m\) be the largest degree among the three polynomials. It occurs exactly twice: once cannot cancel at order \(3m\), and three times would be a nontrivial rational sum of three nonzero cubes equal to zero. Reorder \(A,B,Q\) to make \(A,B\) the two largest. Their leading coefficients are opposites. Put \(P=-B\), \(c=A+B\), so that
\[
       f(A)+f(B)=f(P+c)-f(P),\quad
       \deg P=m,\quad \deg c<m.
\]
The possibility \(c=0\) identically gives a same/opposite exact raw identity among the two large slots, ruled out by the original private positive rows. If \(Q\) were constant, the nonzero difference \(f(P+c)-f(P)\) has degree \(2m+\deg c>0\), another impossibility. Thus \(d=\deg Q\) is positive, strictly smaller than \(m\), and the exact degree comparison gives
\[
                e=\deg c=3d-2m,\qquad 0\le e<m .                     \tag{2}
\]
The leading difference is \(3P^2c\); all other terms are of strictly lower degree because \(\deg c<m\).

Suppose \(c\) is nonconstant and let \(\beta\) be a root of any irreducible rational factor of \(c\). Evaluation at \(\beta\) gives \(f(Q(\beta))=C\). Hence **either** \(f(X)-C\) has a rational root, **or** every irreducible factor of \(c\) has degree divisible by three: in the latter situation \(f(X)-C\) is an irreducible cubic with a root in \(\mathbb Q(\beta)\), forcing the divisibility by the tower degree. This applies to every factor separately, not just the total degree, and doesn't require simple roots of \(c\).

If \(f(X)-C\) has a rational root \(w\), it is an integer (monic integral cubic). At fixed physical \(t\) the relation
\[
                            f(\epsilon z)+f(w)=t
\]
then has \(L\) possible actual heads: factor the left as \((\epsilon z+w)((\epsilon z)^2-(\epsilon z)w+w^2+\kappa)\) and use \(t\ne0\). It follows that **all** such true marked-side rows over **any** collection of curves cost \(Ln\) per actual level, and \(Ln^5\) after pairing across levels (\(\sum_t U_t\le n^4\)). This is a fixed-exact-level divisor argument, not enumeration of curves or algebraic parameters.

Otherwise \(e\) is a positive multiple of three, so (2) implies \(m\equiv0\bmod3\). The possibility \(m=3\) gives \(d\le2\) and \(e\le0\), so \(m\ge6\). This proves the stated restriction for the nonconstant signed-gap case (and pays all nonconstant signed-gap curves of raw degree at most five).

## 3. Constant high-pair gap is globally paid, including nonpure rational critical values

Suppose \(c\) is a nonzero constant. Completing the square in the exact difference gives
\[
          3c(P+c/2)^2+f(Q)=C-c^3/4-\kappa c .
\]
As \(Q\) is nonconstant, this defines a nonconstant rational map from \(\mathbf P^1\) into the normalization of the plane cubic \(3c W^2+f(Z)=C-c^3/4-\kappa c\). A smooth cubic would give a genus-one curve, contradicting Riemann–Hurwitz. Thus some critical point \(q_0\) of the fixed cubic satisfies
\[
        C=c^3/4+\kappa c+f(q_0),\qquad 3q_0^2+\kappa=0 .                \tag{3}
\]
This criterion allows the genuine nonpure case of rational critical values; we do not assume \(\kappa=0\) or positive. It is not necessary to prove a subpower bound for the two-variable nonpure elliptic curve in \((z,c)\) at each fixed \(t\).

Indeed, globally choose the two actual large-pair slots, expose their actual raw values (\(n^2\)), and read their signed sum \(c\), which is an actual nonzero integer. Formula (3) determines \(C\) up to two fixed critical values; then (1) reads the remaining actual low raw point via a cubic. The frozen head can be any of the \(n\) true roots and the resulting exact \(t\) is now known. This gives \(O(n^3)\) original marked-side rows across all levels before pairing, and \(Ln^5\) after the \(Ln^2\) true opposite-level receiver. For the pure cubic one may additionally pay this arm per level by the coefficient-uniform [Evertse binomial theorem](support-exact-four-recut-thue-ratios.md#2-pure-one-ratio-receiver-including-its-real-homogeneous-ray) on \(4(\epsilon z)^3+c^3=4t\), but it is not needed for the global nonpure result.

The subtle cases not covered are positive-genus fibers, one-pole fibers of degree \(m\ge6\) as restricted in §2, and determinant-method rulings on which no raw head is fixed. The mere existence of one-pole polynomial curves cannot be dismissed: the examples below are genuine even with all moving roots positive and private.

## 4. Fixed-head genus-zero one-pole families are isolated, not absent

For each actual frozen head \(z\), the compactification of (1) is a cubic surface \(S_{C}\), smooth unless \(C\) is a signed sum of three fixed cubic critical values; the exceptional values at a true exact \(t\) give only \(O(1)\) possible heads and can be paid separately. The boundary \(W=0\) is the smooth Fermat plane cubic, hence a smooth anticanonical divisor. On the smooth complement there is a nonzero two-form extending with a simple logarithmic pole along that boundary.

A positive-dimensional family of *distinct* images of polynomial maps \(\mathbb A^1\to S_C\setminus\{W=0\}\) cannot exist in bounded degree. Otherwise restrict its parameter space to a smooth curve \(B\) on which the evaluation \(B\times\mathbb A^1\to S_C\) is still dominant (use a transverse derivative at a general point in characteristic zero). Shrink \(B\) so the maps extend simultaneously over the input \(\infty\) via their homogeneous polynomial coordinates. The pullback of the two-form has no poles on \(B\times\mathbb A^1\) and at most a simple logarithmic pole along \(B\times\{\infty\}\): in a boundary chart \(d\log w\) pulls back to \(e\,d\log s+d\log u\) with unit \(u\). Contract with a base derivative and restrict to a general parameter fiber. This is a differential on \(\mathbf P^1\) with at most one simple pole, hence is zero. It contradicts dominance in characteristic zero. Since the coefficient space of polynomial maps of fixed degree satisfying (1) is cut out by bounded-degree equations in boundedly many parameters, it has boundedly many irreducible components. Each yields at most one image, so the number of these polynomial curve images at fixed \(z,C\) is uniformly bounded. This does not bound the number of integer points on one such image or pay the higher-degree surviving case of §2.

[Exact polynomial regression](../experiments/support-walsh-one-pole-degree-obstruction.js) checks a genuine pure degree-four linearly vanishing high-gap family with \(C=-1\), a pure degree-three constant-gap family with \(C=2\), and a nonpure constant-gap family with \(\kappa=-3\), rational critical point \(q_0=1\), \(C=-6\), all on real private positive tuples and at exact nonzero levels. The classical two pure examples are instances of the [Mahler/Werebrow polynomial families](https://ericrowland.github.io/papers/Known_families_of_integer_solutions_of_x%5E3%2By%5E3%2Bz%5E3%3Dn.pdf). They test the exceptional terminal algebra, not hypothesized dense data.


## 5. Pure cubic: *all bounded degrees* of rational one-pole raw fibres are paid

For \(\kappa=0\) there is a stronger conclusion than the degree-five comparison: for every fixed degree bound \(D\), all these \(\mathbb Q\)-defined genus-zero one-pole raw curves with one actual fixed head give only \(L n\) true original rows per exact nonzero level \(t\), even if \(m\) is a multiple of three and all factors of the high gap are cubic-degree. There is no preassigned list of the actual curves. The uniform constant is allowed to depend on \(D\); we do not let it grow with \(M\). This pays the pure \(m=6\) case and every bounded-degree pure successor.

Write the three true signed polynomial coordinates at the frozen head as
\[
                           A^3+B^3+Q^3=C,\qquad C=t-\epsilon z^3 .
\]
If \(C=0\), the head is immediately one of \(O(1)\) possibilities for fixed \(t\ne0\). Otherwise choose \(\gamma\in\overline{\mathbb Q}^\times\) with \(\gamma^3=C\). Scaling all three coordinates by \(\gamma^{-1}\) sends the actual curve to a one-pole polynomial image on the **fixed** affine Fermat surface \(U_1:A^3+B^3+Q^3=1\). This geometric normalization does not scale the set \(A\) in the scalar count or replace any of its integer rows.

By §4, the fixed \(U_1\) has only finitely many geometric images of polynomial maps of degree at most \(D\). The coefficient parameter space is of finite type over \(\mathbb Q\), each of its geometric irreducible components has constant nonconstant image, and a representative parameter can be taken over \(\overline{\mathbb Q}\). Consequently we may choose one **fixed finite normal number field** \(K\) containing \(\omega\) and fields of definition for all those curves. Its existence depends only on \(D\), not on \(C,t,z\). No quantitative field-height bound is required.

On \(U_1\), no one-pole rational curve \(B_0\) is invariant under multiplication of all three affine coordinates by a nonidentity cube root of unity. If it were, the action would lift to its normalization and preserve the unique point at infinity. On the normalized affine line a nonidentity finite order automorphism has a finite fixed point (an affine linear map of order three has its unique affine center). The image would be fixed by scalar multiplication on \(U_1\), whose only ambient fixed affine point is the origin, not on \(U_1\). The argument works also for a singular curve, since automorphisms lift to the normalization. The lifted automorphism cannot be the identity either, because the image has no fixed point.

Now the original signed curve \(\gamma B_0\) is defined over \(\mathbb Q\) (the actual frozen coordinate is rational and the fixed sign changes are rational). For \(\sigma\in\operatorname{Gal}(\overline{\mathbb Q}/K)\), invariance of \(B_0\) under \(\sigma\) gives
\[
                         \sigma(\gamma)B_0=\gamma B_0 .
\]
The quotient \(\sigma(\gamma)/\gamma\) lies in \(\boldsymbol\mu_3\). By the no-stabilizer argument it is \(1\), so \(\gamma\in K\). This is why a fixed normal collection of geometric curve definitions can control the arithmetic twists, rather than just the number of curves at one fixed \(C\).

The rational \(C\)'s with a cube root in \(K\) belong to only finitely many rational cubeclasses. Explicitly, a class over \(\mathbb Q(\omega)\) with a chosen cube root in \(K\) gives an injective Kummer character into
\(\operatorname{Hom}(\operatorname{Gal}(K/\mathbb Q(\omega)),\boldsymbol\mu_3)\)
by \(\sigma\mapsto \sigma(\gamma)/\gamma\). Restriction from rational cubeclasses is injective, since the quadratic norm shows \(C^2\) rational cube if \(C\) is a cube in \(\mathbb Q(\omega)\). Choose fixed cube-free integral representatives \(c_\nu\) of the resulting finite rational list. If \(C\in\mathbb Z\), writing \(C=c_\nu r^3\) forces \(r\in\mathbb Z\) (the reduced denominator cubed divides \(c_\nu\)). Hence the **actual frozen head** \(z\) lies in the set of solutions of
\[
                              \epsilon z^3+c_\nu r^3=t\ne0
\]
over just those finitely many \(c_\nu\)'s. The coefficient-uniform Evertse bound again gives \(L\) possible heads, then \(Ln\) genuine rows at each \(t\). This is a proof of a finite cubeclass restriction at each fixed degree, **not** a classification claiming the list is just \(1,2\). No analogous fixed-geometric-surface assertion has been proved here for \(\kappa\ne0\), since the same scaling changes \(\kappa\) to \(\kappa/\gamma^2\). Positive-genus raw fibers also remain.

The expanded regression checks the obstruction to scalar stabilization for the two genuine normalized pure example images over several fields containing a nontrivial cube root of unity. The general affine fixed-point argument, not the examples' leading powers, proves absence of stabilizers for all bounded-degree images.

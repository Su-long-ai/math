# Disjoint elliptic translations: a true same-translate incidence saving

**PROVED, scoped.** This follows the [proportional cut](support-proportional-axes-and-elliptic-fibres.md) and [overlapping-pole cut](support-overlapping-pole-fermat-isogeny-cut.md). It concerns pure cubes, positive physical roots, and the actual native/switched label supply underlying the [two-colour trace](support-weighted-two-colour-trace.md). The crucial distinction is between (i) lying on *some* disjoint-pole translate, which imposes no constraint on a single pair of elliptic points, and (ii) **the same translation on two independently chosen physical tableaux at the same switched prime**, which has a fixed power saving on the excessive family. No bound on the possible translation order, curve menu, or slope height is used for (ii). The unrestricted scalar eighth remains open.

## 1. Actual dictionary and the degree-two ratio maps

Write the two native records as \(((x,y),(x',y'))\) and \(((z,w),(z',w'))\), each with the same nonzero true score defect
\[
t=x^3-y^3-(x'^3-y'^3)=z^3-w^3-(z'^3-w'^3).
\]
Thus the positive/negative grids are \(X=((x,w),(y',z'))\), \(Y=((y,z),(x',w'))\). The first axis is their column score difference t, divisible by p. The second axis is their row difference \(u=x^3+w^3-y^3-z^3\ne0\), divisible by the distinct switched prime q. The support uses genuine q pairs on nonzero smooth score curves and globally score-injective physical roots at the designated switched q; raw endpoint scores are units at q. We retain all ordinary finite masks, which can only reduce the incidence upper. The same q-bin h means that the two native records' first chord scores are both h modulo q, and the corresponding second scores are both \(h-t\). These are nonzero on the generic scope here, and q does not divide t.

If the normalized translation from the first q pair to the second is the same for X and Y, their normalized group differences between signs are equal. Taking the \(x/y\) quotient on the Fermat elliptic curve removes the arbitrary cube-root scaling from each pair score. For example, on the first q row let \(x^3+w^3=y^3+z^3\) modulo q. The quotient of \((x,w)-(y,z)\) is
\[
       [\,w^2z-xy^2:\ x^2y-wz^2\,] .
\]
This follows from the chord–tangent law, or the [Hessian addition formulas of Joye–Quisquater](https://marcjoye.github.io/papers/JQ01hess.pdf), equations (10)–(14), with \(-(y,z)=(z,y)\), after using the same projective third coordinate for both affine points. A finite verification against the Weierstrass law is included below. The simultaneous vanishing can only occur at \(z/w=x/y\) when the roots and native score are units. Such a case in a genuine co-bin fixes the same score residue for each physical endpoint, and hence repeats two physical roots on the globally score-injective q support; it is excluded by frozen distinctness. This is not an assertion about the diagonal \(i=j\), which is separately counted cheaply.

Put \(r=x/y,\ s=x'/y',\ k=z/w,\ l=z'/w'\). Using \(x^3-y^3=z^3-w^3\ne0\bmod q\), cancel the common factor \(k-r\) in the displayed quotient. The resulting projective degree-two function is the negative of
\[
       H(r,k)=\frac{rk(r+k)+1}{r^2 k^2+r+k}.
\]
It is symmetric in its arguments and \(H(r^{-1},k^{-1})=H(r,k)^{-1}\). The second q row uses the two inverse ratios. Therefore equality of the actual two translations at q **implies**
\[
                  H(r,k)H(s,l)=1\pmod q.                 \tag{1}
\]
The projective meaning is equality of the first \(H\) with the reciprocal of the second. We use only this necessary condition, which remains legitimate at split primes with coordinate cube-root choices in the algebraic closure. In the other orientation the same-translate condition at native p analogously gives
\[
                  H(r,s)H(k,l)=1\pmod p.                 \tag{2}
\]
These are two specific equations on the *same physical ratio pair* \((k,l)\), not eigenvalue comparisons detached from actual roots.

For \(r\ne0,\ r^3\ne1\), the two-to-one map \(-H(r,k)\) has deck involution \(k\mapsto1/(rk)\). Cross multiplication directly factors by
\((k-k')(r^3-1)(rk k'-1)\) up to sign. Its two branch values, in projective parameter \(\lambda\), are roots of
\[
        D_r(\lambda)=(1-4r^3)\lambda^2-6r^2\lambda+r^4-4r .
\]
The discriminant in \(\lambda\) is \(16r(r^3-1)^2\). For the reciprocal in (1) use \(D_s^\vee(\lambda)=\lambda^2D_s(1/\lambda)\), homogenized at 0 and infinity.

## 2. Global charge for all shared branch parameters

A shared branch of the two maps in (1) is detected by the homogeneous resultant of \(D_r,D_s^\vee\), a fixed bounded-degree polynomial on the ratios of the **first actual native record alone**. Clear the input integer denominators; they are units at the marks. If its exact value is nonzero, only boundedly many q in the polynomial prime bank divide that polynomial-height integer. With actual first record and fixed q, choose one root of the second record in at most n ways; the q row and global score injection fix its partner. The other chord then has its exact score fixed by t, at divisor cost. The p marks attach to the nonzero exact t. Summing over actual first records gives \(M^\eta n^5\).

If the resultant vanishes exactly, for each exact \(r\ne0,\ r^3\ne1\) there are only boundedly many possible exact s: for each projective branch root \(\lambda\) of \(D_r\), \(D_s^\vee(\lambda)\) is a nonzero polynomial in s, including at \(\lambda=0,\infty\). This produces at most \(O(n^3)\) actual first records (choose two first-chord roots, one of finitely many s, then one actual root on that s ray fixes its mate). Each first record has at most \(n^2D_M\) full exact-level partners, \(D_M\ll_\eta M^\eta\), before either label is counted. Both marks attach by the true nonzero t,u. This is again \(M^\eta n^5\). The assumptions \(r^3,s^3\ne1\bmod q\) follow from nonzero native chord scores. Consequently every retained curve in (1) is a smooth geometrically irreducible \((2,2)\) curve of genus one: the two degree-two covers have disjoint branch sets, so their fiber product is smooth and connected (or use Riemann–Hurwitz).

## 3. Positive incidence saving for same-translation records at switched q

Use the actual retained native reservoirs \(I=(p,t,R)\) from the switched supplier, including the dyadic row scale R as needed. For each eligible q in a bank of size \(O(Q)\), co-bin these records by h, their first q-chord score. Write \(B_j\) for one resulting actual q-bin, \(b_j=|B_j|\). Each record yields a point \((r,s)\in\mathbb F_q^2\) and a curve
\[
       \mathcal C_{r,s}=\{(k,l):H(r,k)H(s,l)=1\}.
\]
Within the bin the points are injective: the ratio r and first nonzero q score determine \(y^3\) and \(x^3\) modulo q, and the ratio s with the second score \(h-t\) does the same for the other two roots. The **global physical score injection at q** then lifts them uniquely, including in the split case where the raw cubic inverse may have three residues. If using raw residue injection only, the at most \(3^2\) cube-root lift candidates can instead be kept as bounded multiplicity.

The smooth curves for distinct parameters are distinct as geometric curves. Otherwise, fixing generic k and comparing their two l-solutions, the degree-two maps \(H(s,l)\) and \(H(s_1,l)\) have the same deck involution, so \(s=s_1\). Equality of curves then forces \(H(r,k)=H(r_1,k)\) and thus \(r=r_1\). Hence two distinct curves intersect in at most eight points by the \((2,2)\)-intersection formula. Counting pairs of curves through a point and applying Cauchy bounds the incidence sum in a bin of size b by \(O(b^{3/2}+b)\). No bound on the translate or on its order was used, and a q-bin may be entirely incomplete or selected by earlier masks.

The honest global accounting is
\[
 \sum_j b_j\ll M^\eta Q n^4,\qquad
 \sum_j b_j^2\ll M^\eta (T+Qn^4),\quad T=E_8(P,A).
\]
For the second bound, a pair with nonzero true u and nonzero t has only divisor-many marks, and its exact eight-root equality is counted in T. The zero-u pair in each labeled reservoir has at most \(D_M^{O(1)} b_I\) choices by the two fixed nonzero binary scores; this is the \(Qn^4\) term. A physical four-root record in the first sum can have only divisor-many native p labels; at a given p its dyadic row scale is unique or at most logarithmically many choices. Summing \(b^{3/2}\) by Cauchy gives total same-translation marked count
\[
     \boxed{\quad O_\eta\left(M^\eta\left[n^5+
        \sqrt{Q n^4(T+Q n^4)}\right]\right).\quad}
\]
The \(n^5\) term is the preceding shared-branch payment. In particular if \(T\ge n^{5+\delta}\), \(M\le n^{O(1)}\), and \(Q\le n^{1+\mu}\) with \(\mu<\delta\) fixed, this is \(Tn^{-c}\) for some fixed c after choosing eta with slack. Thus **a powered excessive two-colour reservoir may discard every actual same-translation pair at its switched q**. This is a positive counting estimate. Multiplying by the four padded reciprocal floors and the single outside \(n^{-4}\) makes it negligible relative to the established weighted lower, without replacing a signed sum by a pointwise deletion. Neither the supplier nor this argument says that two independently marked sides must have the same translation.

## 4. Two-axis algebraic discriminator and the exact-lift obstruction

The other modular equation (2) gives a second genuinely genus-one \((2,2)\) curve in the same unknown ratios. In fact the branch quartic \(D_k(-c)\) for \(H(k,l)=c\) has discriminant \(-6912(1-c^3)^4\). In the generic native marks \(c^3=1\) is already excluded by distinct unordered signed score residues: multiplying both arguments of \(H\) by a suitable cube root of unity reduces to \(H=1\), and the numerator-minus-denominator factors as \((1-r)(1-s)(1-rs)\). Nonzero native chord scores leave only \((rs)^3=1\); equal p chord scores then give \((x')^3=-y^3,\ (y')^3=-x^3\bmod p\). At an inert p the corresponding square-residue injection also excludes it.

If *both* equations (1),(2) instead hold over the integers as exact equalities in the ratios, they are globally affordable, even without (3). Clear denominators to get F,G of bidegree \((2,2)\) in \((k,l)\), with fixed actual first ratios r,s. The resultant in l is not identically zero as a polynomial in r,s,k: at \(r=2,s=3,k=1\), the two l polynomials specialize to \(-10(l^2+l+1)\) and \(-14(3l-1)(l-1)\). Choose a nonzero coefficient of the resultant in k. Its vanishing gives \(O(n^3)\) native first anchors by the same one-variable degree argument (including finitely many r at which it is identically zero). For other anchors the resultant gives boundedly many k and then boundedly many l (the first ratio map is nonconstant when \(k^3\ne1\), which holds for the exact positive distinct chord). Given such exact rational ratios, actual second-record magnifications solve a fixed nonzero weighted binary cubic \(a m^3-b n^3=t\). Their divisor bound is uniform at polynomial height: after multiplying by \(a^2\), take the norm in the cubic field of \(\sqrt[3]{a^2b}\); if this coefficient is a cube use ordinary factors. In the noncube case the factor ideal divides a polynomial-height nonzero integer and all embeddings have polynomial height. For a bounded field degree the non-torsion unit logarithms have uniform positive minimum distance by Northcott, so even varying cubic fields give \(O((1+\log M)^2)\) unit choices per ideal in the logarithmic box. This supplies \(M^\eta n^5\) including the exceptional anchor branch.

The two genuine primes in (1),(2) are distinct. CRT does **not** put F and G over the same field. There is even a fully frozen primitive example with **literal equality of the translations on both axes over their respective finite fields**, but neither equality lifts exactly:
\[
 X=((132,141),(256,363)),\quad
 Y=((105,322),(172,311)),\qquad p=167,\ q=29.
\]
The common sum of cubes is \(69{,}712{,}552\); the native column and switched row shifts are \(12{,}831{,}111\) and \(-29{,}440{,}684\), of gcd one. Their opposite labels do not divide them. On \(V^2=U^3-16/27\) after normalizing each pair to sum of cubes one, both signs give the row translation \((23,13)\) modulo 29 of order 15, and the column translation \((84,21)\) modulo 167 of full order 168. Modulo the additional inert prime 41 the two row translations are instead \((10,33)\), \((35,23)\) and the two column translations are \((17,0)\), \((31,27)\). This certifies failure of real exact equality: the compositum of the four real cube roots in either comparison has odd degree, because each adjunction has degree one or three. Some prime over 41 therefore has odd residue degree, in whose field cubing is bijective, and the reductions of all real cube roots are the unique \(\mathbb F_{41}\) roots simultaneously. All these congruence and frozen claims are independently checked in the regression. The example is a finite obstruction to an algebraic implication, not an energy counterexample, and lies in the globally thin same-translation sector above.

## 5. Additional rigorously limited exits

A disjoint-pole normalized translation of uniformly bounded order also gives a fixed finite algebraic menu: identify each Fermat score curve up to its score homothety with \(E_1\), and lift the bounded torsion through good reduction to one fixed torsion field \(K\) containing \(\zeta\). For coprime fixed multipliers \(\alpha,\beta\) of the previous note, the ratio map \(P\mapsto(\rho(\alpha P),\rho(\beta P+\tau))\) is birational in the disjoint-pole case. Indeed generically equal images must lift to a simultaneous deck automorphism \(P\mapsto\zeta P+R\), by the same Bézout calculation. If nontrivial, its fixed point maps to the infinity flex subgroup on both targets, contradicting disjointness. Its fixed coefficient equation on the outer ratios attaches q by a norm unless it holds exactly. In the latter case the birational inverse gives a point of polynomial height on the **single fixed** \(E_1(K)\), except finitely many slopes. Finite generation and the positive-definite canonical height on its fixed Mordell–Weil lattice give only polylogarithmically many points at polynomial height (see [Silverman, The Arithmetic of Elliptic Curves](https://www.math.brown.edu/johsilve/AECHome.html), VIII.6 and VIII.9). For an exact positive rational output slope with primitive pair \((A,B)\), the normalized point is \((cA,cB)\), so \(1/c\in{\cal O}_K\) satisfies \((1/c)^3=A^3+B^3\). The fixed total is a sum of two algebraic integer cubes in that same field, and factors via the three cube-root units. Counting ideals and fixed-degree unit logs gives \(M^\eta\) magnifications per recovered point. The finite exceptional slopes use the weighted binary norm above. Thus this is also a menu-free \(M^\eta n^5\) cut for a **single** bounded-order graph branch, even without same-translation pairing. There is no reason generic mod-q translates have bounded order.

At exact characteristic zero, a fixed normalized translation \(\tau=Q-P\) on \(E_1\) between the two unit-score pair points also has divisor-thin lifts at a fixed physical total C, even if the original pair score cube classes vary. To see this use \(K_0=\mathbb Q(\zeta)\) and the compositum of the score radicals from a fixed example and any candidate. Its Kummer group is elementary exponent three. The points \(P,Q\) are CM-character vectors in \(E_1(L)\otimes\mathbb Q\), with characters their respective score cube classes, because multiplying a score radical by \(\zeta\) sends the associated normalized point by the affine homothety. If both points are nontorsion in different classes, the two nonzero eigenspace components of \(\tau\) uniquely determine each point modulo torsion up to interchanging the slots; the torsion possibilities are a fixed finite set. Indeed all individual comparison fields have bounded degree; reduction at two fixed good primes bounds the torsion uniformly (the prime-to-residue-characteristic torsion embeds in a bounded-degree residue field at each chosen prime, Silverman VII.3.1). If one point is torsion, it comes from that same fixed finite set of bounded-degree torsion, and the other is determined by \(\tau\). If both physical pair scores are in the same rational cube class, their positive integer sum has the form \(C=k(a^3+b^3)\) for one common cube-free k, immediately divisor-thin; positive rational ratios of rational scores have the same cube class over \(K_0\) only when their ratio is a rational cube. Fixed pair slopes in the other cases are again paid by binary norms. This exact lift result does not manufacture a characteristic-zero relation from two finite-field coincidences.

**OPEN.** Unshared disjoint translates are generally automatic and can all be different. A valid comparison must synchronize at the same mark on actual paired records; doing so is now proved rare under excess, but is not forced. A new route would need a weighted aggregation over genuinely different translations, not a claim that two independent primes synchronize them or a free choice of one curve per tuple.

[Exact regression](../experiments/check_support_disjoint_translation_incidence.py) independently verifies the actual dual fixture, normalization, two ratio equations, the exact-curve resultant witness, and the finite \((2,2)\) incidence and deck controls in \(\mathbb F_{29}\).

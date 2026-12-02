# Uniform translated Fermat dispersion and composite switched marks

**PROVED, scoped.** Continue the [same-translation incidence cut](support-disjoint-translation-incidence.md). In the actual pure-cube switched prime bin, write a native record i as ratios \((r_i,s_i)\). This note bounds a **prescribed difference of translated elliptic points**, not just difference zero. For any q-bin of b actual records whose physical scores are injective at q, and any target \(T_0\) on the normalized Fermat elliptic curve, there are \(O(b^{3/2}+b)\) genuine pairs with that target, except for a globally affordable branch for one of the three flex targets. This is uniform in the order of \(T_0\) and allows the target to be picked after observing the bin. It is not an upper for the sum over all targets freely chosen for each pair.

## 1. The nonflex target geometry

Work geometrically over a field of characteristic greater than three, with \(E:x^3+y^3=W^3\). Let \(H_\infty\) be its order-3 subgroup of flexes at infinity, and \(\sigma(x,y)=(\zeta x,\zeta y)\) the order-3 endomorphism. The quotient map \(\rho:E\to\mathbb P^1\) has coordinate \(x/y\), degree three, and is ramified exactly at \(H_\infty\), with branch images \(\{-\zeta^j\}_{j=0}^2\). For a target \(T_0\notin H_\infty\), the map
\[
              E\longrightarrow \mathbb P^1\times\mathbb P^1,\quad
              P\longmapsto (\rho(P),\rho(P+T_0))
\]
is birational onto its image. If two generic points share both ratio values, write \(P'=\sigma^i P\) and \(P'+T_0=\sigma^j(P+T_0)\). Genericity forces \(i=j\), and a nonzero i would force \(T_0\in H_\infty\).

The actual translated-difference target implies that \((-H(r,k),-H(s^{-1},l^{-1}))\) lies on that image, up to changing the sign of \(T_0\) with the orientation convention. Here
\[
H(r,k)=N_r(k)/D_r^0(k),\quad
N_r(k)=rk(r+k)+1,\quad D_r^0(k)=r^2k^2+r+k
\]
and \(r,s,k,l\) are precisely the native physical chord ratios in the preceding note. Hence the incidence curve is obtained by pulling back the two coordinate maps on \(E\) through the two rational double covers \(R_r=-H(r,\cdot)\) and the negative reciprocal for the second ratio. Use \(R_r,R_s\) and replace the second coordinate map by \(\rho(-(P+T_0))\) if convenient; negation swaps the coordinates and does not alter the following arguments.

Each of the two pulled double covers of E is geometrically irreducible and has six simple branch points: translate/negate the preimage of the two branch values of the corresponding \(R_r\). The latter avoid the branch values of \(\rho\), because the branch-value quadratic \(D_r(\lambda)=(1-4r^3)\lambda^2-6r^2\lambda+r^4-4r\) satisfies \(D_r(-\zeta)=(r-\zeta^2)^4\) at each cube root of unity, and our true native chord scores imply \(r^3\ne1\). The fibre product of the two covers has either one irreducible component with bidegree \((6,6)\) in \((k,l)\), or two irreducible components each of bidegree \((3,3)\). Indeed two quadratic extensions of the function field of E are either distinct, with composite degree four, or equal, giving a split product of the two copies. The projections to each ratio have respective degree six or three, since the intermediate map \(\rho\) has degree three. The resulting components map birationally into the ratio pair plane, because the underlying E point is generically recovered from the two ratio values by the birational map above. The two \((3,3)\) images are distinct for the same reason. This dichotomy covers all target orders and does not assume that the two degree-two covers have disjoint branch sets.

## 2. No moving component concentration

In the irreducible case of degree \((6,6)\), the deck involution of \(R_s\), \(l\mapsto1/(s l)\), preserves every generic six-point l-fibre. If two such curves are identical, the composition with the other deck involution acts on that finite fibre by multiplication by \(s'/s\) (or its inverse), so its order divides 6. Likewise the order of \(r'/r\) divides 6. This gives at most 36 parameter pairs supplying the same component.

In the split case, a \((3,3)\) component is birational to the first pulled double cover and its degree-three projection to k is the base change of \(E\to\mathbb P^1\) by \(R_r\). Its exact branch support in k is therefore
\[
        R_r^{-1}\big(\rho(H_\infty)\big)
                  =\{k^3=1\}\ \cup\ \{k^3=r^{-3}\}.
\]
Indeed
\[
 N_r(k)^3-D_r^0(k)^3=(1-r^3)(1-k^3)(1-r^3 k^3),
\]
and the first factor is nonzero on the genuine native score. The two root sets are distinct and smooth because the quadratic map was unramified over those \(\rho\)-branch values. This branch support determines \(r^3\); the other projection analogously determines \(s^3\). Thus a given shared \((3,3)\) component can occur for at most nine parameter pairs. A \((6,6)\) irreducible curve cannot contain a component of this smaller degree. In particular, even in the case of coincident pulled extension fields, at most a fixed number of parameter pairs can share a component. Distinct components intersect at at most 72 points by bidegree Bézout.

At a flex target, translation on quotient ratios is only a cube-root rotation: a translation by a point of \(H_\infty\) preserves the infinity divisor and so acts by an affine monomial map on the Fermat cubic. An order-three map cannot induce the order-two swap on the ratio line. All three targets therefore lead to the ordinary \((2,2)\) case with a fixed cube-root rotation of the branch-value polynomial. Use the same global anchor resultant cut as in the preceding note for each of these finitely many rotations (norm down \(\mathbb Q(\zeta)\) if needed). For an inert q only its rational flex \(O\) is needed.

This proves the stated \(O(b^{3/2}+b)\) incidence count by counting pairs of distinct parameter curves through a point, with bounded multiplicities. More explicitly, the bounded exceptional *parameter pairs* sharing a component contribute only \(O(b)\) such pairs, and each contributes at most b intersections in the given point set, making the second moment \(O(b^2)\) just as for distinct curves. Ratio-to-physical-record injection in a bin is as in the preceding note. A menu of J arbitrary target values in a bin multiplies this count by at most J. For the two-colour supply \(Q\le n^{1+\mu}\), \(T=E_8\ge n^{5+\delta}\), \(\mu<\delta\), the actual sum of all these counts is
\[
 M^\eta\left[n^5+
    J\sqrt{Q n^4(T+Q n^4)}\right]
\]
for a common maximum J, using the prior bin totals. The same padded weight comparison applies; use only a menu within the fixed saving. Equivalently, if a power-size bin has \(\asymp b^2\) retained ordered pairs, their translated differences require \(\gg \sqrt b\) distinct values.

## 3. Fixed many-component switched products

There is a useful extension to the deliberately supplied many-component core (not to arbitrary badly prefiltered marks). Take a fixed k of disjoint polynomial-size prime banks, with switched product scale \(Q\ge n^{1+\mu_0}\) and \(Q\le n^{1+\mu}\), \(0<\mu_0\le\mu<\delta\). There is no need for a single large component. The switched co-bin uses the true first score modulo the whole product. Delete all originally duplicate **product** score classes to ensure global product-score injectivity; each physical root is lost for only \(O(n)\) labels (attach products to nonzero true score differences), a vanishing fraction of the available \(\gg Q/(\log n)^k\) labels. The prior hereditary cold per-component masks and divisibility budget must also be imposed. At each component and each fixed flex rotation, remove exact-zero branch-resultant native anchors, of total \(M^\eta n^5\) paired cost. Otherwise before co-binning per record exclude the component primes dividing its fixed nonzero resultant; there are only boundedly many, and this additional eligibility mask does not change the genuine lower, by the recordwise eligibility average and Jensen. This pays the flex degenerate branches in the product construction without assuming a large individual q-injective support.

Take a target vector in the component elliptic groups (one target per component) for an actual bin. Ratio points in the product \(\prod\mathbb F_{\ell}^2\) are injective on the physically supplied score support. If two parameter curves share a component at some \(\ell\), the previous rigidity implies \(r_i^3=\pm r_{i'}^3\bmod\ell\) in the first chord slot (and similarly s in the second). This statement includes the branch-separated flex curves, where equality of r is necessary. At the fixed native component score \(g=x_i^3-y_i^3\), a ratio cube \(r_i^3=u\) fixes \(y_i^3=g/(u-1)\). The sign change \(u\mapsto-u\) induces the **one-to-one Möbius relation**
\[
                y_{i'}^3=-g y_i^3/(g+2y_i^3)
\]
on its projective score bin; the excluded denominator would give a zero-score chord on the other side. Thus by the bounded-degree Schur inequality within each true (p,t,product,h) bin, its number of paired anchors with coincident curves at an individual component is at most a fixed multiple of the equal-\(y^3\) paired count. Equal-\(y^3\) forces equal-\(x^3\) since g is shared. These are two disjoint opposite-sign score aliases in the actual eight-root atom, and the hereditary cold paired-divisor estimate pays them at power saving. Real shared-root/frozen bad cases and the zero-u diagonal are handled separately by the existing \(M^\eta(n^5+Q n^4)\) costs. For nonzero t,u the true integer labels attach with bounded multiplicity, also after the Schur comparison, as the latter compares counts inside the same actual labeled bins. Sum the fixed number of components. Denote the total of these exceptional anchor pairs by \(\mathsf{Bad}\ll Tn^{-c_1}\) on the excessive input, with a fixed \(c_1>0\).

For the good anchor pairs the product curves intersect in at most \(72^k\) actual points. For each exceptional anchor pair use at most b points in its bin. Cauchy in the incidences then bounds a bin's count by a fixed multiple of \(b^{3/2}+b\sqrt{\mathsf{Bad}_{\rm bin}}\). Summing the second term costs \(\sqrt{(\sum b^2)\mathsf{Bad}}\ll T n^{-c_2}\) with slack. This proves the same power-saving conclusion for one prescribed target vector per bin on the supplied product core. A list of J such vectors is permitted only within the resulting fixed saving. The construction uses no assertion of generic root injection at an individual small component.

## 4. What a signed application still has to establish

For inert labels the normalized targets lie in \(E(\mathbb F_q)\) itself. The per-target bound controls the actual second moment of the translated-difference distribution. With physical weights \(w_i\), orthogonality of the characters of \(E(\mathbb F_q)\) gives
\[
 \frac1{|E(\mathbb F_q)|}\sum_\chi
 \left|\sum_{i,j}w_i\overline{w_j}\chi(\Delta_{ij})\right|^2
       \ll b^{3/2}\left(\sum_i|w_i|^2\right)^2
\]
after the stated cheap masks. This follows by Cauchy separately at each actual target. It is a signed saving for a character average, not an upper bound for the trivial character or for an independently prescribed nontrivial one. The target group law alone imposes no relationship between the second prime and a particular elliptic character. Thus the task still needs a new input tying the original weighted trace to this nontrivial character average or to a small target menu. **The unrestricted scalar eighth is OPEN.**

[Finite regression](../experiments/check_support_uniform_elliptic_dispersion.py) checks the exact branch factor, finite target variability, both deck reflections and the component Möbius alias map. The intersection and analytic bounds above are proved geometrically, not inferred from the finite checks.

# Original scalar payment of all exceptional nonpure mod-prime division levels

For the fixed actual nonpure cubic \(f(x)=x^3+\kappa x\), \(\kappa\in\mathbb Z\setminus\{0\}\), let
\[
 E_t:\quad y^2=x^3-12\kappa x^2-432t^2
\]
be the actual Eckardt elliptic factor at a smooth nonzero integer score level of the original quartets. Assume the usual polynomial physical height bound of those scores. Then
\[
 \sum_{\substack{t:\ \rho_{E_t,\ell}(G_{\mathbb Q})\ne {\rm GL}_2(\mathbb F_\ell)\\
                       \text{for at least one prime }\ell}}r_t^2
                    \ll_{\kappa,\epsilon} n^5M^\epsilon.                 \tag{1}
\]
The \(\ell\) in (1) may vary with the exact row, level, and height. This is a weighted counting exclusion, **not** a claim of uniform Serre open-image bounds for all levels, nor of maximal image at prime powers or in the adelic product. In particular for every fixed number field \(K\), the complete levels with an \(E_t\) cyclic prime-degree isogeny over \(K\) also satisfy (1), even without a general uniformity theorem for prime isogenies over \(K\). It neither names the Fano directions of general rows nor asserts that arbitrary excess lies on exceptional division levels.

Throughout, use [the original Sidon levels theorem](support-sidon-score-levels-and-nonpure-torsion.md), which retains the entire original sum \(r_t^2\) on each genuine score. Fix a small \(\eta>0\) (chosen relative to the desired \(\epsilon\)). Put
\[
             A_t=27t^2+16\kappa^3,\qquad
             \Delta_t=-16\cdot432^2 t^2 A_t,\qquad c_4=2304\kappa^2 .
\]

## 1. Two honest multiplicative places with bounded valuations

The levels with \({\rm rad}(|t|)\le M^\eta\) are contained in at most \(2M^\eta\) signed square classes, since \(t=d u^2\) with \(d\) signed squarefree, \(|d|\le{\rm rad}(|t|)\). For each fixed \(d\ne0\), the entire polynomial score sequence \(Q(u)=d u^2\) is paid by the Sidon theorem. Its constants are uniform for \(|d|\le M^\eta\); the difference divisor bound involves only the actual score height, not the coefficient \(d\). Summing the classes costs \(n^5M^{\eta+o(1)}\).

Likewise \({\rm rad}(|A_t|)\le M^\eta\) implies \(A_t=d w^2\) for one of at most \(2M^\eta\) squarefree \(d\), with
\[
                    (27t)^2-27d w^2=-432\kappa^3 .
\]
That nonzero right hand side is fixed. Each such \(d\) has \(O_\kappa(1+\log M)\) polynomial-height solutions uniformly in \(d\): if \(27d\) is a square factor the two linear forms; otherwise the algebraic integer \(27t+w\sqrt{27d}\) generates one of a bounded number of ideals of fixed absolute norm in its quadratic field. For each ideal all generators differ by a unit. Both conjugate absolute values are polynomially bounded above, and because their product is fixed nonzero also polynomially bounded below. Imaginary quadratic units have bounded order, and real quadratic fundamental units are bounded away from \(1\) uniformly (by their integral quadratic trace and norm), so a height interval contains \(O(1+\log M)\) allowable powers. The bound on the number of ideals follows by factoring each fixed rational integer prime in a quadratic field, with at most two prime ideals above it. Thus this second set costs \(n^4M^{\eta+o(1)}\) by the usual individual-level bound.

Outside these two paid sets, remove the fixed primes dividing \(6\kappa\). Both \(t\) and \(A_t\) have radical larger than \(M^\eta/O_\kappa(1)\) in the remaining primes, and these two sets of primes are disjoint since \(p\mid t,A_t\) forces \(p\mid 16\kappa^3\). As \(t,A_t\) have fixed polynomial height \(M^{O(1)}\), each prime set contains at least one \(p\) whose valuation in \(\Delta_t\) is between 1 and \(B=B(\eta)\), an absolute finite bound once the physical height exponent is fixed. Indeed, if all valuations of that factor exceeded \(B/2\), the large radical to that power would exceed its height. At these primes \(c_4\) is a unit; the displayed model is locally minimal and multiplicative.

## 2. Every large prime of division has full arithmetic image

For a prime \(\ell>\max(B,163)\), choose a prime of reduction from §1 other than \(\ell\), possible because there are two distinct ones. At that \(p\) the Tate parameter \(q\) has valuation \(v_p(\Delta_t)\), nonzero modulo \(\ell\). Over the maximal unramified extension the Tate coordinates give basis \((\mu_\ell,q^{1/\ell})\): an unramified splitting twist also handles nonsplit multiplicative reduction, \(\mu_\ell\) is unramified since \(p\ne\ell\), and \(q^{1/\ell}\) is ramified by its fractional valuation. Therefore inertia yields a nontrivial transvection on \(E_t[\ell]\); compare [Serre, *Propriétés galoisiennes des points d'ordre fini des courbes elliptiques*, §1.12](https://wstein.org/sage_summer/bsd_comp/Serre-properties_galoisiennes_des_points_dordre_fini_des_courbes_elliptiques.pdf). By [Mazur's prime isogeny theorem, Theorem 1](https://www.math.columbia.edu/~goldfeld/Mazur-Goldfeld1978.pdf), the arithmetic image cannot fix an \(\mathbb F_\ell\)-line for \(\ell>163\).

For completeness, an irreducible subgroup containing a transvection contains \({\rm SL}_2(\mathbb F_\ell)\): conjugate to a transvection with a different fixed line, then pass to the basis of the two lines. Nonzero upper and lower parameters generate both entire elementary root groups since \(\ell\) is prime. The determinant is the cyclotomic character by the Weil pairing, hence surjective. Thus the group is \({\rm GL}_2(\mathbb F_\ell)\), uniformly in every larger prime, not just in each preselected one.

## 3. The finite prime roster

The [actual level-monodromy calculation](support-nonpure-elliptic-torsion-level-cut.md) holds for **any** prime \(\ell\): the fibre types are \(I_2,I_1,I_1,IV^*\); geometric monodromy mod \(\ell\) is irreducible by the degree-four \(j\)-map and the degree \(\ell+1\) invariant-line test, including the mismatching cusp widths at \(\ell=3\). The \(I_1\) transvection then gives geometric \({\rm SL}_2(\mathbb F_\ell)\).

* Reducible arithmetic image is equivalent to a rational line, represented by a rational point on the projective-line cover of the literal \(t\)-family, of geometric degree \(\ell+1\). For \(\ell=3\) all four loops on this cover have deficit 2, giving genus 1. For \(\ell\ge5\) each of the three finite loops has one fixed line and one \(\ell\)-cycle. The infinity element fixes two projective lines if \(\ell\equiv1\pmod3\), none if \(\ell\equiv2\pmod3\), and all its other cycles have length 3. The genus is at least 3. Thus for \(\ell\ge3\) the exceptional **integer** levels are finite (see the integral argument below). For \(\ell=2\) a fixed line means a rational order-two point and all these levels are paid by the \(t=2f(r)\) Sidon theorem.
* An irreducible proper arithmetic subgroup \(H<{\rm GL}_2(\mathbb F_\ell)\) with full determinant cannot contain an element of order \(\ell\) by the transvection argument. For \(\ell\ge3\) use the finite étale cover of the smooth \(t\)-base with geometric fibre the cosets \({\rm GL}_2/H\) for the actual division local system. It is geometrically connected: \({\rm SL}_2\) is transitive on those cosets since \(H\) has full determinant. A specialized arithmetic image in a conjugate of \(H\) gives a rational point on this actual cover. Its degree is \(D=[{\rm GL}_2:H]\). For \(\ell\ge5\), all three finite loops have exclusively \(\ell\)-cycles, since no conjugate of \(H\) contains an order-\(\ell\) element. Riemann–Hurwitz already gives \(2g-2\ge D(1-3/\ell)>0\) without the infinity contribution. At \(\ell=3\) all four loops have exclusively 3-cycles, and \(2g-2=2D/3>0\). Faltings applies to every such fixed cover, and there are only finitely many subgroups of the fixed finite group.
* For \(\ell=2\), an irreducible proper subgroup of \({\rm GL}_2(\mathbb F_2)\simeq S_3\) is cyclic of order three. Its fixed discriminant character would require the discriminant of \(x^3-12\kappa x^2-432t^2\), namely \(-432^2 t^2 A_t\), to be a square. Necessarily \(A_t<0\) (smooth level), so only finitely many integer \(t\) for fixed \(\kappa\).

For the genus-one statement used above, the normalization \(C\) of the projective cover has a finite map to \(\mathbb P^1_t\), so \(C-\{t=\infty\}\) is finite over \(\mathbb A^1_t\). Choose finitely many coordinate-ring generators, integral over \(K[t]\) for the fixed field of interest (here \(K=\mathbb Q\)). Clearing denominators of the finitely many monic equations extends them to coefficients in \(\mathcal O_{K,S}[t]\) for a fixed finite \(S\). A \(K\)-point above integer \(t\) has all generator values \(S\)-integral by integrally closedness. Hence [Siegel's theorem](https://link.springer.com/book/10.1007/978-88-7642-520-2), in its \(S\)-integral (Siegel–Mahler) form, gives finiteness; there is at least one pole of the nonconstant function \(t\). One could instead use fixed genus-one Mordell–Weil packing for a subpower height menu, which is enough for (1).

Combining the paid sets, choose \(\eta\) smaller than the desired \(\epsilon\) and leave room for the elementary subpower factors. At very small \(M\) the constants suffice. The finite fixed set contributions, even ineffective, are multiplied by at most \(n^4M^{o(1)}\) per level.

## 4. Corollary for arbitrary fixed base fields

Outside the already paid levels in (1), the projective action over \(\mathbb Q\) is transitive on the \(\ell+1\) lines. If \(K\) has degree \(d_K\) and an \(\ell\)-line defined over \(K\), its \(\mathbb Q\)-orbit has size at most \(d_K\), so \(\ell+1\le d_K\). This last large-prime conclusion is uniform even if \(K\) varies with the record at bounded degree. For a **fixed** \(K\), only finitely many primes remain, and for each \(\ell\ge3\) the same positive-genus projective covers have only finitely many \(K\)-points over integer \(t\) by the integral argument. The exception at \(\ell=2\) cannot be paid by this geometry alone.

For that exception, \(E_t(K)[2]\ne0\) gives an algebraic integer \(u\in K\) satisfying \(u^3+4\kappa u-4t=0\) by the order-two substitution in the level calculation. If the cubic has a rational root, it is a rational order-two level already paid. Otherwise it is irreducible, so \(u\) generates one of finitely many fixed cubic subfields \(F\) of \(K\). In the trace-zero lattice of \(\mathcal O_F\), a rank-two lattice, the required trace form identity is
\[
                           {\rm Tr}_{F/\mathbb Q}(u^2)=-8\kappa .
\]
This quadratic form is nondegenerate: the trace pairing is nondegenerate and the constants are an orthogonal line on which its value is nonzero. Expressing \(u\) in a fixed integral lattice basis gives a binary quadratic of fixed nonzero value. Complete the square; a definite form has finitely many solutions, and an indefinite one reduces to the fixed-norm Pell argument of §1 (or a split product). The coefficients in that basis have polynomial height since the three conjugates of \(u\) are roots of the displayed polynomial with bounded coefficients. Thus there are \(O_{\kappa,K}(1+\log M)\) such \(u\) per fixed field, hence a subpower level menu. This argument does not fix record-dependent cubic fields for free.

[Exact regression](../experiments/support_nonpure_exceptional_division_levels.js) checks projective and irreducible coset ramification on genuine finite modules and discriminant identities. It does not stand in for the geometric monodromy proof or provide any forcing of exceptional levels on the original unrestricted mass.

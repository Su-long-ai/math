# Full-plane fixed-character B09 mixed spectrum from a vertical Kummer divisor

**Status.** Proved for the literal **one-port** B09 quotient and actual rational additive \(H=(D(b)-D(a))Z(b,a)\), on complete root residue planes and independently masked true banks. The result is uniform for one fixed nonprincipal multiplicative character and any fixed additive frequency; no character averaging, fixed score, bare-resultant substitution or frozen denominator. It is not a two-port positive-to-signed transfer and does not prove the scalar eighth.

## 1. Formula and result

Work over \(\mathbf F_p\), \(f(x)=x^3+\kappa x\), \(q(x,y)=x^2+xy+y^2+\kappa\). For source \(b=(X,Y)\) and target \(a=(z,w)\), let
\[
 J=X-Y,\quad h=z-w,\quad D_b=f(X)-f(Y),\quad D_a=f(z)-f(w),
\]
\[
 N_b=Jq(z,w)-h q(X,Y),\quad
 B_b=(z-X)q(w,Y)-(w-Y)q(z,X),\quad
 \phi_b=\frac{N_b\,[f(z)-f(X)]}{B_b}.
\]
This is the same literal \(\phi_b=D_b\theta(b,a)\) as in [the B09 antisymmetric gauge](https://github.com/Su-long-ai/math/blob/57ae727e/notes/support-parallel-ladder-b09-antisymmetric-kernel.md). The [actual additive coordinate](https://github.com/Su-long-ai/math/blob/57ae727e/notes/b09-mixed-native-relative-common-curves.md) at one port is
\[
 F_b(a)=(D_b-D_a)\frac{z-X}{J-z+w}.
\tag{1}
\]
Put \(K(b,a)=\chi(\phi_b(a)) e_p(\xi F_b(a))\) on the ordinary B09 live chart, and zero at its forbidden algebraic boundary. We also allow the simply untwisted case \(\xi=0\). Then
\[
 \boxed{\|K\|_{\ell^2(\mathbf F_p^2)\to\ell^2(\mathbf F_p^2)}\ll p^{3/2}}
\tag{2}
\]
for every nonprincipal \(\chi\) and every \(\xi\in\mathbf F_p\), uniformly in \(\kappa\). Fixed finite bad primes (below) obey the same estimate after enlarging its absolute constant by the trivial \(p^2\) bound. Replacing \(\phi_b\) by \(\theta(b,a)\) only multiplies rows by units on \(D_b\ne0\).

This is a \(p^{1/2}\) gain over the unrestricted complete \(p^2\) operator. It holds after restricting the two vertex sets independently, in particular on any genuinely raw-root-injective bank, and applies to arbitrary vectors with their original vertex weights. If a dense true bank supplies \(N_1,N_2\asymp p^2\) independent chord vertices it is a real rectangular gain. It is not stable under arbitrary pair-dependent masks, nor automatically useful on \(n\)-sized exact-level cohorts.

## 2. Isolate one vertical Kummer factor, over the algebraic closure

For two source rows \(b,b'\), their Hermitian Gram sum differs by \(O(p)\) from the complete rational trace sum on its generic chart, whenever all chart exclusions are nonzero bounded-degree polynomials in \((z,w)\). The true live zero conditions satisfy this for fixed live \(b,b'\); e.g. the individual scores, raw gaps, crossed root differences, \(D_b-D_a\), \(N_b,B_b\) and other named factors are not identically zero. Thus we may assess the good-pair sum before these further \(O(p)\)-point deletions. Its multiplicative factor is
\[
 V(z)\,R(z,w)
 =\frac{f(z)-f(X)}{f(z)-f(X')}\cdot
   \frac{N_b(z,w)B_{b'}(z,w)}{B_b(z,w)N_{b'}(z,w)} .
\tag{3}
\]

Take \(\alpha\) an algebraic root of \(q(z,X)\) with \(\alpha\ne X\), \(f'(\alpha)\ne0\). We will ensure \(f(X')\ne f(X)\), so \(V(z)\) has a simple vertical zero there. We need a **good family in \(w\) at this same \(\alpha\)**, not just a valuation in the total function field:

* The four \(w\)-quadratics \(N_b,B_b,N_{b'},B_{b'}\) at \(z=\alpha\) have nonzero leading coefficients, eight simple, pairwise distinct finite roots.
* For \(\xi\ne0\), the relative additive phase \(F_b-F_{b'}\) has ordinary simple poles at \(w=\alpha-J,\alpha-J'\), separate from those eight roots and from one another, and a pole of order two at infinity. Its leading coefficient in \(w\) at that pole is \(X'-X\). All these pole orders remain constant near this base point. For the untwisted case these extra exclusions may just be kept.

### Reference exceptional count

For a fixed \(\kappa\), the bad \(b\)'s number \(O(p)\). To see that the resultant tests are proper uniformly, scale \(X=L\), \(Y=\lambda L\), and take the two Laurent branches \(\alpha/L\to\omega,\omega^2\), where \(\omega^2+\omega+1=0\); coefficients \(\kappa/L^2\) disappear in the leading test. At \(X=1,Y=0,\kappa=0,\alpha=\omega\) the normalized \(N_b\) is
\[
 w^2+(\omega+1)w+\omega^2-\omega .
\]
Its discriminant is \(\omega(5-4\omega)\), nonzero away from \(p=61\). At this test \(B_b=(\omega-1)w^2\), and \(N_b(0)\ne0\), so the resultant is nonzero. For generic \(\lambda\) the discriminant of \(B_b=(\alpha-X)q(w,Y)\) is nonzero (its leading term in \(\lambda\) is a nonzero multiple of \(-3\lambda^2\)); the use of \(Y=0\) only checks the other discriminant and the resultant at a convenient limit. The additive pole at \(w=\omega-1\) is genuine since \(D_b-D_a=(\omega-1)^3\); both quadratics are nonzero there: \(h=J\) gives \(N_b=D_a-D_b\), and \(B_b=(\omega-1)w^2\). All tests hold also on the conjugate \(\omega^2\) branch. The product of the finitely many clearing polynomials, normed over the two roots of \(q(z,X)\), is therefore a nonzero bounded-degree polynomial in \(X,Y\), for every \(\kappa\) outside the indicated fixed bad characteristics. Include \(J D_b\ne0\) explicitly. The two-variable polynomial zero bound proves \(O(p)\) bad reference rows.

### Competitor exceptional count at every good reference

For the selected good \(b,\alpha\), the excluded \(b'\)'s also number \(O(p)\), now using polynomials in \(X',Y'\) over the algebraic closure. The witness is \(X'=L,\ Y'=2L\), and write \(w=Ly\) to test the moving roots. With this scaling the leading quadratics are
\[
 N_{b'}\leadsto y(7-y),\qquad B_{b'}\leadsto -(y+1)(y+2).
\]
They have simple disjoint roots, away from the fixed small exceptional characteristics, and both are nonzero at \(y=1\), the moving pole \(w=\alpha+L\) of \(F_{b'}\). Its additive numerator has nonzero leading residue, from \(D_{b'}-D_a\leadsto-6 L^3\). At any fixed finite \(w\) that is an old root or the old pole, \(B_{b'}\leadsto -2L^3\). Also \(N_{b'}\leadsto-7(\alpha-w)L^2\) unless \(w=\alpha\), where it is \(-L f'(\alpha)\ne0\). Thus none of the fixed old four roots or the fixed old pole causes a common factor or collision. The two finite poles are distinct, \(X'-X\ne0\), and \(f(X')\ne f(X)\) in the generic test. The discriminants, pairwise resultants, residue tests, and these last inequalities are consequently all nonzero polynomials; the degrees are absolute. A nonzero polynomial over the algebraic closure still has \(O(p)\) zeros on \(\mathbf F_p^2\) by ordinary slicing. All exceptional bounds are uniform in \(\xi\), since multiplying the additive phase by nonzero \(\xi\) does not change any pole/root test. For example one can exclude \(p\in\{2,3,7,61\}\).

## 3. Complete surface cancellation, with all character-order dependencies bounded

Let \(\pi\) project to \(z\) and work first over a native Zariski open \(U_z\) obtained by removing the finitely many bad \(z\)-values (the tests of §2 as polynomials in \(z\), also zeros/poles of \(V\)). Their number is bounded. Over the good locus the \(w\)-sheaf
\[
 \mathcal G=\mathcal L_\chi(R)\otimes\mathcal L_\psi(\xi(F_b-F_{b'}))
\]
is taken on its ordinary punctured affine \(w\)-line; for \(\xi=0\) the second factor is absent. The crucial fact is that \(R^1\pi_!\mathcal G\), **before the multiplication by the vertical Kummer factor**, is lisse through \(z=\alpha\). Here is a local justification that includes the moving rational additive denominator.

At \(\alpha\), the \(w\)-divisors of \(R\) give disjoint relatively étale sections after splitting étale-locally in the base. The additive poles are also disjoint sections, separated from the multiplicative ones, with constant orders \(m=1,1,2\) and invertible leading coefficients. Near one additive pole use a relative coordinate \(v\) and write the full additive rational function as \(u/v^m\) with \(u\) a unit. Since \(m\) is prime to \(p\), after an étale local root choice the coordinate \(\widetilde v=v/u^{1/m}\) is étale in the fiber direction and the Artin–Schreier cover is the base change of the fixed local model \(y^p-y=\widetilde v^{-m}\). Its smooth projective normalization therefore gives a smooth relative cover there; away from its poles the cover is étale. After this cover, the Kummer branch sections are still relatively étale and disjoint (they are away from the AS poles), with tame fixed local models at their simple roots/poles since the order of \(\chi\) is prime to \(p\). In the purely Mellin case take only the Kummer cover. Thus the proper normalized cover is smooth over a neighborhood of the geometric base point; its punctures form a relatively finite étale divisor, including the points over \(w=\infty\). Proper smooth base change and the puncture exact sequence give lissity with compact supports, including on the \((\chi,\psi)\) eigensummand. This argument only uses the explicit poles of (1), not a claim for arbitrary rational additive functions on the full plane.

The relative fibers have compactly supported cohomology only in degree \(1\): \(H_c^0=0\) on the open affine curve, and \(H_c^2=0\) because a simple multiplicative zero or pole has nontrivial tame inertia, with the additive factor regular there. After inserting \(\mathcal L_\chi(V)\), the resulting \(R^1\) has at \(\alpha\) nontrivial scalar inertia on its entire fiber, by the simple zero in (3) and the preceding lissity. Thus it has no geometric coinvariants, and its base \(H_c^2\) vanishes by duality. Leray for compact supports leaves no total \(H_c^3\) or \(H_c^4\) on the open surface.

All remaining dimensions are \(O(1)\) uniformly in the order of \(\chi\), and in \(\kappa,p,\xi\). One can apply [Sawin–Forey–Fresán–Kowalski, Quantitative sheaf theory (JAMS 2023), Thm. 6.8, Prop. 6.19, §7.3 and Cor. 7.7](https://javier.fresan.perso.math.cnrs.fr/conductors.pdf) directly. The surface and open sets are defined by bounded-degree polynomials; the rational morphisms to \(\mathbf A^1\) and \(\mathbf G_m\) have bounded-degree graph and form algebraic families, for example adjoining inverses of their denominators. The AS/Kummer input sheaves have bounded one-variable complexity uniformly in the characters (Prop. 7.5). Pullback, tensor product and extension by zero preserve bounded complexity by the cited theorem; the ambient-plane complexity includes ordinary compactly supported Betti numbers. This verifies the uniformity even when the order of \(\chi\) grows with \(p\). Deligne [Weil II, Cor. 3.3.4](https://numdam.org/item/10.1007/BF02684780.pdf#page=71) and the trace formula now give \(O(p)\) for the relative good-pair sum. Returning the lost finitely many entire \(z\)-fibers or the live algebraic chart changes the sum by at most \(O(p)\).

## 4. Schur, and the surviving original normalization gap

There are \(O(p)\) exceptional source rows, and their contribution to the operator norm is at most their Hilbert–Schmidt norm \(O(p^{3/2})\). On the retained rows the Gram diagonal is \(O(p^2)\). Each good reference has just \(O(p)\) competitor rows with the trivial \(O(p^2)\) bound, all others \(O(p)\), and the row count is at most \(p^2\). Thus the absolute row sum in the Hermitian Gram is \(O(p^3)\). Its square root proves (2), with the actual multiplicative numerator and moving denominator both retained.

At **fixed** two score slices the more refined [fixed-score analysis](support-b09-fixed-cubic-score-mellin.md) generally gives a better bound, and its arbitrary fixed-degree rational additive twist result remains distinct. Here the stronger complete-plane exponent comes from a specifically lisse family over a vertical zero of the literal phase. Neither (2) nor that finer slice theorem permits replacing full two-port CP47 by the product of two arbitrary independent positive tables: original exact-level matching and genuine cross-edge masks are still constraints, and a fixed nonprincipal character has no automatically coherent lower.

The [regression](../experiments/check_b09_full_plane_mixed_vertical_kummer.mjs) directly handles algebraic roots in the quadratic extension (including nonsplit (q(z,X))), and checks the good-reference/competitor conditions and some complete bare/mixed Gram sums. It found 184,838 good boundary sections (95,620 nonsplit), 720,278 good competitor tests and 216 direct complete Gram trials. These are checks of the formulas and boundary conditions, not a numerical replacement for §3.

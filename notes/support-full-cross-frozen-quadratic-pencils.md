# A growing full-cross squareclass alias satisfying the frozen opposite-pair tests

**Unconditional literal obstruction at the critical height, on one fixed strictly increasing positive cubic.** The [earlier centered obstruction](support-full-cross-squareclass-obstruction.md) had an exact equality of one positive and one negative pair's ordinary sums. The [affine classification](support-full-cross-centered-squareclasses.md) proves a strong bound for formally squareclass-constant affine pencils once that alias is forbidden. The following genuinely **quadratic** pencil still has a fixed whole sixteen-cross squareclass after imposing all the frozen raw opposite-pair tests and the left-three score exclusion. This disproves a divisor-sized full-cross decoder on that frozen raw support, not the scalar eighth or a high-prime normalized estimate.

## 1. A literal family for a single fixed cubic

Take the fixed cubic
\[
                         f(x)=x^3+5339x.
\]
The known positive and negative pairs are
\[
                   \widehat X=(4,11),\qquad \widehat Y=(1,19).
\]
For a large positive integer \(m\) use the actual two moving pairs
\[
          X_m=(m^2-1+m,m^2-1-m),\qquad
          Y_m=(m^2-4+2m,m^2-4-2m).
\]
The known ordinary and scalar defects are \(-5,-32160\). The two moving centers are \(A=m^2-1,\ B=m^2-4\) and respective half-gaps \(m,2m\). Hence the moving ordinary defect is \(6\), and its cube defect is
\[
         2(A^3-B^3)+6(A-4B)m^2=126 .
\]
The exact \(f\)-defect equals \(126+6\cdot5339=32160\), opposite to the fixed known defect. Thus the whole ordinary defect is always \(1\), and the true whole scalar is zero. The four unknown roots grow quadratically, not affinely, while their same-side ordinary sums vary.

All eight roots are positive and each literal record is internally distinct for large \(m\). For \(m\) in \([L,2L]\) in one fixed class modulo \(3\), all moving roots of one parameter lie strictly before all moving roots of the next one: for large \(m\) the extremes are \(m^2-4\pm2m\), and the next minimum minus the current maximum is \(2m+3>0\). Thus the moving roots are globally private across the retained parameters (the four known roots are intentionally common). Taking the union of the intended roots gives \(|A_{\rm phys}|\asymp L\) and height \(M\asymp L^2\). No filled residue box is used.

## 2. The whole cross product is a square, and the hidden internal classes genuinely grow

For any two opposite signed root sets use \(K(U,V)=\prod_{u\in U,v\in V}(u-v)\). In this family the whole product, the fixed known factor, and the moving internal factor satisfy
\[
 \begin{aligned}
 K_{\rm hat}&=K(\widehat X,\widehat Y)=3600,\\
 K_{22}(m)&=K(X_m,Y_m)=9(m^2-1)(m^2-9),\\
 K(\widehat X,Y_m)&=(m^2-4)(m^2-16)(m^2-9)(m^2-25),\\
 K(X_m,\widehat Y)&=(m^2-1)(m^2-4)(m^2-16)(m^2-25),\\
 K_{16}(m)&=[180\prod_{j=1}^5(m^2-j^2)]^2 .
 \end{aligned}
\]
Each equality comes by multiplying the actual linear-in-root factors. In particular the given exact first block, the moving exact scalar and ordinary defects, and the signed class of the full sixteen-cross tag (here \(1\)) are identical at every parameter.

On the other hand, a given unknown signed class \(D=\operatorname{sf}(K_{22}(m))\) forces
\[
                     (m^2-5)^2-D v^2=16 .
\]
The [uniform nonzero quadratic norm](support-projected-gap-squareclass-two-norms.md) pays this at \(M^{o(1)}\) literal \(m\)'s, with no fixed-field assumption on \(D\). Hence the growing family has \(M^{1/2-o(1)}\) different unknown internal classes at its one given whole class. Its two blocks are not on the intrinsic terminal \(4t=h^3+4\kappa h\); for the moving block the difference is \(288\), and for the known block it is \(-21735\). Neither native pairing in the moving block hits the older terminal \(gS^2=g'V^2\) for large \(m\), as its two residual expressions are \(450-18m^2\) and \(450-162m^2\). For the fixed block the two residuals are likewise nonzero by direct substitution.

## 3. Retain the actual frozen raw tests

An opposite-sign comparison of pair sums, square sums, or polynomial-score sums can be identically zero in the parameter only if the two pairs contain the same number of moving roots: their leading coefficients otherwise differ (degree \(2\), \(4\), or \(6\), respectively). For one moving root on each side, the next coefficients differ since the positive linear terms in the root are \(\pm m\) and the negative ones \(\pm2m\). With two moving roots on each side, the ordinary difference is \(6\), the square difference is \(6m^2-30\), and the exact score difference is \(32160\), none zero identically. For zero moving roots on both sides the fixed pairs have ordinary sums \(15,20\), square sums \(137,362\), and different exact scores. Consequently all such comparisons hold after deleting at most \(O(1)\) exceptional \(m\). This checks all opposite-sign pairs, not just the original native recuts.

For the three-positive-root exclusion, a triple with one moving root and both known positives has score \(f(x)+f(4)+f(11)\); \(f(4)+f(11)>0\) is fixed. If this equals \(f(z)\) for a positive integer \(z\), then \(z-x\) divides the fixed nonzero difference and the remaining equation in \(x\) is quadratic, so only divisor-many actual \(m\) are possible. For a triple with both moving positives and one known positive, its score \(Q(m)\) is degree six with leading coefficient \(2\). The equation \(f(z)=Q(m)\) is irreducible over \(\mathbb Q[m,z]\): a reducible monic cubic in \(z\) would have a root in \(\mathbb Q(m)\), hence in \(\mathbb Q[m]\) by integrality. Its degree would be \(2\), and its leading coefficient would have cube \(2\), impossible over \(\mathbb Q\). The [lopsided Bombieri–Pila bound, Chow–Dietmann Theorem 2.2](https://wrap.warwick.ac.uk/167876/1/WRAP-Towards-van-der-Waerdens-conjecture-Chow-22.pdf#page=6) applies with \(m=O(L),z=O(L^2)\), the latter forced for any positive root by the size of \(Q\). The \(z^3\) monomial gives \(O_\eta(L^{1/3+\eta})\) such parameters. This is \(o(L)\) with a fixed small epsilon. Both kinds of positive triples are handled, even without requiring \(z\in A_{\rm phys}\) or \(z\le M\).

Thus after trimming there are still \(\gg L\) real frozen eight-tuples with the same first block and whole squareclass, on one positive support of size \(\asymp\sqrt M\). This is a counterexample to any uniform divisor-size bound for that literal whole-tag fibre, even on the explained frozen raw branch. The total count is linear in the actual support, and \(t\) is a fixed nonzero integer (its largest prime divisor is \(67\)); no growing high-native-prime A05 cell, independent q-color bank, or scalar-energy excess is claimed. The obstruction complements, rather than invalidates, the separate intrinsic \(\operatorname{sf}(K_1K_2)\) decoder, which varies over a power-sized set here.

[Exact BigInt regression](../experiments/check_support_full_cross_frozen_quadratic.js) checks the factorization, true nonzero levels, absence of actual opposite-pair and triple aliases on a large window, and growth of the hidden internal classes.

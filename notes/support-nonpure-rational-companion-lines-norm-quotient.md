# All diagonal companion lines and a stronger nonpure bound off their directions

This sharpens [the exact Taylor no-carry receiver](support-arbitrary-gap-close-companion-nocarry.md) for **physical original vertices**. The diagonal part needs no companion height or rational host. Off the diagonal directions it uses a height on the **primitive direction**, not on the partner, or on the rational parameter of the motion. This is not an unconditional source of any rational line or any small direction on an arbitrary high-excess set.

Fix a cubic. By a fixed integral affine change of raw roots and fixed scaling of scores, use the depressed chart \(f(x)=x^3+\kappa x\), \(\kappa\in\mathbb Z\). In fact for the original \(a x^3+b x^2+d x+e\), set \(z=3a x+b\): the nonconstant part of \(z^3+(9ad-3b^2)z\) is \(27a^2\) times the original cubic's nonconstant part. Actual roots still have height \(O_f(M)\); properness means all four raw roots distinct and no centered same-shore binary pair. Work at actual nonzero balanced gap \(c=f(x_1)+f(x_2)-f(x_3)-f(x_4)\) (the zero gap is separately payable). Let \(q_c\) be its original genuine four-root population, \(\sum_c q_c\le n^4\), and \(Q_*\) be the maximum actual partner count on the population used, bounded by \(Ln^2\) from the scalar fourth moment. Write \(L=M^{o(1)}\) and take \(H\le M^{O(1)}\).

For \(\kappa\ne0\) all original octets with one vertex on a rational gap-conserving affine line of primitive direction height \(\le H\), **or on a diagonal-direction rational line of any height**, number at most
\[
       L n^5+L H^{4/3}n Q_* .\tag{1}
\]
In particular the bound is fifth-scale for \(H\le n^{3/2}\), irrespective of the other vertex's direction. On a restricted dyad with \(Q_*\le Ln^{1+\delta}\), the off-diagonal term alone is \(L H^{4/3}n^{2+\delta}\); it is power-small compared with \(n^{5+\delta}\) for \(H\le n^{9/4-\epsilon}\).

## 1. Homogeneous direction equations and the three rational diagonal lines

Write \(\epsilon=(1,1,-1,-1)\). Exact gap conservation under \(x+t u\) is equivalent to
\[
 \sum_i\epsilon_i u_i^3=0,\qquad
 \sum_i\epsilon_i u_i^2 x_i=0,\qquad
 \sum_i\epsilon_i u_i x_i^2=-\tfrac{\kappa}{3}\sum_i\epsilon_i u_i .\tag{2}
\]
These are unchanged by scaling \(u\ne0\). The Taylor no-carry hypothesis supplies them, but (2) suffices directly. By exponent-three Fermat there is no support-three direction; support-two directions force a repeated cross-shore root or an exact centered same-shore pair by (2), so do not meet the proper stock.

After changing signs on \(u_3,u_4\) the cubic of (2) is the smooth Fermat surface in \(\mathbb P^3\). Its only rational lines are the three pairings of the four signed coordinates into opposite pairs. One way to see exhaustiveness: all 27 geometric lines are obtained by taking one of the three pairings and independently choosing two third roots of unity in their proportionality relations. This gives 27 distinct lines and hence the complete classical list on a smooth cubic surface; Galois fixes a particular line precisely when both ratios are rational. The three rational lines are coplanar, exactly the section \(\sum_i\epsilon_i u_i=0\); on the latter plane the cubic factors into three corresponding linear forms. Thus off them, the right side of the last equation of (2) is nonzero if \(\kappa\ne0\).

[Heath-Brown, The Density of Rational Points on Cubic Surfaces, Acta Arith. 79 (1997), Theorem 1, p. 18](https://ora.ox.ac.uk/objects/uuid%3A04b73804-727f-43e4-bb2d-b99e175903e6/files/m9ec4d87761c586cdadad7b977f9b3bb8#page=2) applies to a nonsingular integer cubic form with three coplanar rational lines. He lists the three Fermat pairings explicitly. The number of integer solutions of Euclidean height \(\ll H\) off all rational lines is \(O_\eta(H^{4/3+\eta})\), so certainly this bounds our primitive directions. No claims about arbitrary cubic surfaces, congruence strengthening, or a sharper latest universal exponent are used.

## 2. All diagonal directions together, at arbitrary height

For one cross-shore matching let \(u=(U,V,U,V)\), and set
\[
 r=x_1-x_3,\quad s=x_2-x_4,\quad X=x_1+x_3,\quad Y=x_2+x_4 .
\]
Properness makes \(rsUV\ne0\). The last two equations of (2) reduce to \(r U^2+s V^2=0\) and \(r U X+s VY=0\), hence \(rX^2+sY^2=0\). In the within-shore pairing \(u=(U,-U,V,-V)\), use the same two chord calculation for chords \((x_1,-x_2)\) and \((-x_3,x_4)\), which preserve the old score since \(f\) is odd; their velocities are \(U,-V\), and their nonzero differences are \(r=x_1+x_2,\ s=-x_3-x_4\). The other cross matching just permutes the negative roots.

In every case the exact identities give
\[
                  4c=r^3+s^3+4\kappa(r+s).
\]
The integer \(r+s\) is nonzero and divides \(4c\); for each signed divisor it determines \(rs\) and hence gives at most two ordered pairs \((r,s)\). Once \((r,s)\) is fixed, choose the actual first root, fixing \(X\); then \(Y^2=-rX^2/s\), including \(X=Y=0\), gives at most two complete ordered original vertices. This counts the union across **all** diagonal directions by \(Ln\) per exact \(c\). Sum \(Ln\,q_c\), not the worst partner bound across artificially populated gaps: altogether \(Ln^5\). The proof works at \(\kappa=0\) as well.

## 3. For nonpure cubics each off-diagonal direction costs only \(Ln\), across *all* \(c\)

Consider the nondegenerate rational form \(Q_u(x)=\sum_i\epsilon_i u_i x_i^2\) and its associated bilinear form \(B_u\). The first two equations of (2) say \(Q_u(u)=0\) and \(B_u(x,u)=0\). Thus \(Q_u\) descends to a nondegenerate binary form on \(u^\perp/\langle u\rangle\): the radical on \(u^\perp\) is exactly \(\langle u\rangle\) by nondegeneracy in dimension four.

For a uniform **actual integer** count, set \(y_i=u_1 x_i-u_i x_1\). Then \(y_1=0\), \(B_u(y,u)=0\) and \(Q_u(y)=u_1^2 Q_u(x)\). Eliminate \(y_4\) via the coefficient \(\epsilon_4u_4^2\ne0\); clear \(u_4^4\), and if necessary the fixed factor 3. This realizes the quotient in integral variables \((y_2,y_3)\) of size \(O(MH)\), with nonzero discriminant and with all coefficients and nonzero right side of size \((MH)^{O(1)}\). The constant RHS is nonzero by §1. The number of these integer pairs is \(L\), **uniform** in the discriminant. For completeness, after choosing a nonzero leading coefficient, completing the square gives an injective integer map into \(R^2-D S^2=N\) with \(D,N\ne0\), both polynomial-height. If neither pure-square coefficient survives, use the product divisor directly, or the change of basis \((1,1),(0,1)\). A square \(D\) is ordinary factorization. Otherwise take the squarefree part of \(D\) and regard the left side as the norm of an algebraic integer of quadratic degree. There are at most \(\tau(|N|)^2\) possible principal ideals, by unique prime-ideal factorization and norm \(|N|\). In an imaginary quadratic field there are at most six unit multiples; in a real quadratic field the two archimedean bounds between reciprocal polynomial height and polynomial height give \(O(\log(2MH))\) unit multiples, since a positive fundamental unit \(>1\) is uniformly bounded away from 1. No class-group size bound is required. Reconstruction chooses \(x_1\in A\) and fixes all other \(x_i\), so a fixed off-diagonal direction costs at most \(Ln\) across all gaps, not \(Ln\) times the number of exact gaps.

Combine with Theorem 1 and the actual \(Q_*\) partner cap to obtain (1). In particular this is different from multiplying the general \(n^2\) fixed-direction grid bound by a direction count.

## 4. Pure distinction, and exact scope

When \(\kappa=0\), the same binary quotient has zero norm. For a nonzero-gap basepoint its class in \(u^\perp/\langle u\rangle\) is nonzero, since \(x\propto u\) gives zero cubic gap. Hence there must be a rational isotropic vector of the quotient. Equivalently \(Q_u\) has Witt index two: \(u\) lifts one hyperbolic plane and the quotient must be a second hyperbolic plane. Its determinant \(\prod_i u_i\) (two original negative signs) is then a rational square. The two null rays give two planes through \(u\), and on each plane the pure cubic gap only reads the cube of the remaining coefficient, by (2). This is a necessary exact square flag, not a bound for the square cover of the Fermat surface. For proper four positive pure-cube roots the stronger [existing Fano count](all-parabolic-fibres-via-fano-and-quartic-height.md#1-at-most-subpower-many-rational-lines-outside-the-eckardt-families) already pays all actual lines at a fixed nonzero gap: line families through rational affine or infinity Eckardt points have support-two direction, excluded in (2). The new use of the nonzero norm quotient is specifically **nonpure**, and needs no Fano rank estimate.

As an algebraic calibration off the diagonal: \(\kappa=-666\), \(u=(1,12,9,10)\) and \(x=(1,21,25,10)\) satisfy (2) and have true gap \(1295\). The gap is constant on the entire affine line, and \(\prod u_i=1080\) is nonsquare; this example therefore could not occur at any nonzero pure gap. No finite calculation here substitutes for the global oracle of a real rational line or an actual small direction.


## 5. The paired original vertices themselves on one conserving line

When the two actual four-root vertices forming the original octet lie on the **same** rational affine line of their true common gap, one need not pay a worst unrelated partner. For the nonpure off-diagonal class §3 counts at most \(L\) distinct rational lines for each primitive direction: the integer quotient data \((y_2,y_3)\) fix the whole affine coset, not just its exact \(c\). In a dyad of primitive height \(H\), all integer points on a line through an integer point are translates by integer multiples of its primitive direction. Hence at most \(O(\min(n,1+M/H))\) true vertices occur on any one such line. Two distinct true vertices force \(H\ll M\). Counting the ordered true pair on each line and using the primary Fermat-surface direction bound yields
\[
                 L\sum_{\text{dyadic }H\ll M} H^{4/3}\min(n,1+M/H)^2
                      \ \ll\ L M^{4/3}n^{2/3}. \tag{3}
\]
The sum peaks near \(H\asymp M/n\); for \(H\ll M\), the \(1+\) factor is absorbed harmlessly. This is an absolute original-octet count at all multiplicities, not a conditional dyadic \(Q_*\) estimate.

There is an elementary corresponding bound \(L M n^2\) for the three diagonal classes, pure or nonpure. In any of those matchings let the primitive two-chord velocity be \((U,V)\), \(\gcd(U,V)=1\), with both entries nonzero and \(H=\max(|U|,|V|)\). The pair differences satisfy \(r=V^2t,\ s=-U^2t\) for a nonzero **integer** \(t\) (their integrality and coprimality give this), so there are \(O(M/H^2)\) possible \(t\). For each \(t,U,V\), the linear midpoint relation is \(Y=(V/U)X\) by §2, determining exactly one entire affine line in the four raw coordinates, as the pair differences stay fixed. There are \(O(H^2)\) velocity pairs at each dyadic scale; hence \(O(M)\) lines per dyad and at most \(n^2\) true ordered pairs on any one of them. In particular at \(M\asymp n^2\) the total same-line count in the nonpure case is \(Ln^4\) (off-diagonal alone \(Ln^{10/3}\)). Separate lines at equal gap are not covered by this saving.

For a weaker mark where only one of the original vertices lies on such a line but another **integer** vertex in the raw \(O(M)\) box is independently supplied on that line, the direction is still \(O(M)\). At critical \(M\asymp n^2\), (1) costs \(Ln^{14/3+\delta}\) for the nonpure off-diagonal term on a natural partner dyad \(Q_*\lesssim Ln^{1+\delta}\), power-small against a putative \(n^{5+\delta}\) excess. A line with at least \(n^{1/2}\) original vertices instead has \(H\ll M/n^{1/2}\ll n^{3/2}\) and pays the fifth scale even against unrestricted exact-gap partners. These bounds require actual other integer vertices, not arbitrary rational points of the ambient fibre.

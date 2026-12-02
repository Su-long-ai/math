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

## 4. Why this formal quadratic mechanism stays at bounded native level

This is a classification for a **fixed polynomial pencil of degree at most two** whose four literal moving roots are positive on an unbounded parameter tail. It does not cover varying pencils with downward-opening centers that stay positive only in a finite interval depending on \(M\). Assume the exact moving \(t,h\) are constant and nonzero, the known roots are positive, and the whole cross product is formally squareclass-constant. Interchange the two complete sign sides to put \(h=2H>0\). Write the moving roots as \(A\pm U,\ B\pm V\) with \(B=A-H\), taking positive half-gaps on the tail. Set
\[
                C=(t-2\kappa H-2H^3)/6 .
\]
The exact moving score equation is
\[
                   A U^2-(A-H)V^2+H A(A-H)=C.           \tag{3}
\]

### Polynomial classification

If the two centers are constant, the nonstatic positive polynomial solutions must have a constant rational gap ratio: factor \(A U^2-B V^2\) over \(\overline{\mathbb Q}\); a nonzero constant product cannot have nonconstant polynomial factors. This is an affine geometric pencil in one actual half-gap, already covered by the [affine classification](support-full-cross-centered-squareclasses.md) when the opposite pair-center resonances are excluded. If \(\deg A=1\), positivity on the unbounded tail gives \(\deg U,\deg V\le1\), again an affine pencil.

Now let \(\deg A=2\). If either gap has degree two, both do by the leading degree-six terms in (3). Choose their common positive leading coefficient. A nonconstant degree-one \(U-V\) would create a degree-five term in \(A(U-V)(U+V)\) with no possible cancellation. Thus \(d=U-V\) is constant. The equation for \((A,V)\) is
\[
                   H V^2+2d AV+H A^2+(d^2-H^2)A=C .
\]
If \(d^2\ne H^2\), translate its center and factor its degree-two part into two independent linear forms over \(\overline{\mathbb Q}\). A nonzero constant product allows no nonconstant polynomial solution; at zero product the two coordinates are affinely related. If \(d^2=H^2\) the equation is already a single square equal to a constant. In either allowed case the root pencil is geometrically affine in \(A\), with rational affine coefficients from its actual rational polynomial data. It is again in the preceding affine classification.

It remains that \(U,V\) have degree at most one. In
\[
       A\left[U^2-V^2+H(A-H)\right]=C-HV^2
\]
the bracket is a constant \(k\), since the right side has degree at most two. The case \(k=0\) makes \(V\) constant and gives a negative leading coefficient for \(U^2\); it is impossible for positive \(H,A\). Hence \(V\) is nonconstant and \(k<0\), from \(A=(C-HV^2)/k\) and positivity. Combining both equations gives
\[
               U^2-(1+H^2/k)V^2=k+H^2-HC/k .
\]
If this quadratic coefficient is negative there is no polynomial solution. If it is positive it lies in \((0,1)\), and the constant-product argument gives \(U=\rho V\), \(0<\rho<1\) rational, with \(C=H^3\rho^2/(1-\rho^2)^2\). If it is zero, \(U\) is constant nonzero, \(k=-H^2\), and \(C=H U^2\). These are the two genuinely quadratic geometric possibilities.

### Proportional gaps: only bounded \(t,h\), and none in the pure case

Put \(c=1-\rho^2\). For \(U=\rho V\), writing \(q=V/H\) gives the actual roots divided by \(H\) as
\[
             X/H=cq^2\pm\rho q-\rho^2/c,\qquad
             Y/H=cq^2\pm q-1/c .
\]
In the absolute parameter-root coordinate scaled by \(c\), the internal cross factors have odd magnitudes \(1-\rho,1+\rho\). Each known positive anchor contributes a pair of positive magnitudes differing by \(1\), and each known negative anchor a pair differing by \(\rho\). If \(l\) is the smaller magnitude in one of these pairs, its actual known anchor value divided by \(H\) is respectively
\[
                 [l(l+1)-1]/c,\qquad [l(l+\rho)-\rho^2]/c .
\]
These are direct constant-coefficient comparisons in the corresponding quadratics, whose roots are nonzero real and have opposite signs before taking magnitudes. Positive anchors give \(l>\varphi=(\sqrt5-1)/2\) or \(l>\rho\varphi\), so \(1-\rho\) cannot be incident to any external edge if \(\rho\ge\varphi\). Thus \(\rho<\varphi<5/8\).

Think of the four pairs of magnitudes as edges in a finite graph. Distinct known roots and the different two lengths prevent repeated edges. Formal parity requires precisely \(1-\rho,1+\rho\) to have odd degree. A simple path between them of length at most two would leave repeated edges or one triangle plus a direct path. A direct edge would require \(2\rho=1\), but at \(\rho=1/2\) the positive edge \([1/2,3/2]\) gives a negative known anchor. A length-three path leaves one nonloop edge, which cannot have even degrees. Hence all four edges form a simple path between the odd endpoints.

Let \(m_1,m_\rho\) be the signed sums of orientations of its two length-\(1\) and two length-\(\rho\) edges. Necessarily \(m_1+(m_\rho-2)\rho=0\). Thus the steps are \(+\rho,+\rho,+1,-1\) in some order, except a possible \(+1,+1,-\rho,-\rho\) at \(\rho=1/2\). The latter cannot start: \(-\rho\) hits zero and \(+1\) gives the forbidden positive anchor \([1/2,3/2]\). The former has only three positive possibilities: adjacent opposite unit steps repeat an edge, and of the remaining six orders, those starting with \(-1\) and the order \(\rho,-1,\rho,+1\) have a nonpositive known anchor. This leaves
\[
           (\rho,+1,\rho,-1),\quad (+1,\rho,\rho,-1),\quad (+1,\rho,-1,\rho).
\]
The second and third require \(\rho<\varphi^2<2/5\) by the first positive edge. Reading off each anchor as above, the normalized whole score equation is
\[
                     H^2 D_3(\rho)+\kappa c^2 D_1(\rho)=0.
\]
Here respectively the exact polynomials \(D_3\) are
\[
\begin{aligned}
&-61-84\rho+30\rho^2+80\rho^3+30\rho^4+6\rho^5+\rho^6,\\
&-124+60\rho^2+60\rho^4+2\rho^6,\\
&-61+84\rho+30\rho^2-80\rho^3+30\rho^4-6\rho^5+\rho^6.
\end{aligned}
\]
In these expressions the moving cube sum contributes \(2c^3+6\rho^2c\), and \(D_1\) is the corresponding known signed sum in scaled numerators plus \(2c\). The given interval bounds show \(D_3\) stays bounded away from zero on the negative side (bound positive monomials at \(5/8\) or \(2/5\)). Also \(|D_1|\ll1\). Thus \(H^2\ll|\kappa|\); the exact \(t=2\kappa H+2H^3+6C\) is \(O_\kappa(1)\). No such formally constant pure cubic pencil of this type exists. Our \(\rho=1/2\) example realizes the first of those three orders.

### Constant positive gap: no formally constant squareclass

For the other genuinely quadratic case put \(u=U/H>0,\ q=V/H\). The scaled roots are \(q^2-u^2\pm u,\ q^2-u^2-1\pm q\). The internal odd magnitudes are \(a=|1-u|\), \(b=1+u\), except that \(a=0\) does not count as odd. Each known positive anchor contributes two magnitudes at distance \(1\) with smaller value \(l\) satisfying \(l(l+1)>1+u^2\), hence \(l>\varphi\). Each known negative anchor contributes a pair whose **squares** differ by \(2u\); their average square exceeds \(u^2\). Negative radicands cannot pair away: they can occur only in the smaller radicand for a known negative anchor, and distinct such anchors give distinct negative radicands. At \(u=1\) all external magnitudes are strictly positive and cannot yield just one odd vertex \(b\). If \(u>1\), none of the four external edges can touch \(a=u-1\) with a positive anchor: a positive-unit edge has too small a product, and the average square of a negative edge at \(a\) is at most \(a^2+u<u^2\).

So \(0<u<1\), and the two odd vertices are \(1-u,1+u\). Any zero external magnitude would have even degree by parity of the other vertices; it cannot occur twice (only a single smaller radicand can be zero for distinct anchors), so none occurs. The graph has no duplicate edges: a common edge of both types would be \([l,l+1]\) with \(2l+1=2u\), so \(l(l+1)=u^2-1/4\), impossible for a positive anchor. A direct edge would need \(2u=1\) (unit step), giving product \(3/4<1+u^2\), or square difference \(4u=2u\), impossible. As before all four edges must therefore form a simple path between the two odd vertices.

The two negative edges change the squared coordinate by \(2u n\), \(n\in\{-2,0,2\}\), and the total required change is \(4u\). If the unit edges have opposite signs, with lower endpoints \(l_+,l_-\), then \(l_+-l_-=(2-n)u\). For \(n=2\) they repeat the same edge. For \(n\le0\), if the plus edge precedes the minus edge, the intervening negative edges would need to decrease the square by at least \(2u(l_++l_-+2)>4u\), impossible. If the minus edge is first, they need to increase the square; \(n=-2\) is then impossible, and \(n=0\) allows only one \(2u\) increase, less than \(2u(l_++l_-)\). With both unit edges decreasing, their contribution is negative and cannot make \(4u\). With both increasing one needs \(l_1+l_2+1=(2-n)u\); since both \(l_i>\varphi\), only \(n=-2\) is possible and this requires \(u>1/2\). But from \(1-u\) neither a positive-anchor unit up-step nor a square down-step of size \(2u\) can start. This finishes the exclusion.

In particular the fixed-coefficient non-affine positive quadratic formal mechanism is completely confined to the bounded-level proportional case; the general frozen quadratic fiber obstruction above is real but cannot grow its native prime through this same mechanism. This reasoning does not rule out higher-degree or coefficient-varying short-window profiles, nor the arbitrary raw or normalized scalar problem.

[Exact BigInt regression](../experiments/check_support_full_cross_frozen_quadratic.js) checks the factorization, true nonzero levels, absence of actual opposite-pair and triple aliases on a large window, and growth of the hidden internal classes.

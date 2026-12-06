# Exact factor-coordinate curve receiver for true cubic binary-score rectangles

This is a genuine cubic count and a companion to the [dual native smooth secants](support-dual-native-cubic-secant-chart.md). It gives a coefficient-uniform fifth-scale payment for any supplied bounded-degree exact curve in two actual factor coordinates of a physical binary-score rectangle. It does not supply such a curve in unrestricted excess. It also gives an exact native-depth comparison of the two true factor ratio digits, not an extra uncontrolled \(p^2\) label.

Use \(f(x)=x^3+\kappa x\) on the usual sufficiently positive tail and actual \(n\) roots of height at most \(M\). For a head-tail **binary sum pair** \(X=(x,y)\) set
\[
 L_X=x+y,\qquad Q_X=x^2-xy+y^2,\qquad K_X=Q_X+\kappa,\qquad
 S_X=f(x)+f(y)=L_X K_X.
\]
Both \(L_X,K_X\) are nonzero integers on the tail. In this note the true four original pair locations are \(A,B,C,D\), where
\[
                 S_A+S_D=S_B+S_C,\qquad d_0=S_C-S_A\ne0 .
\]
These are actual binary pairs made from the eight physical slots. In the dual supplier this is exactly the true rectangle, so \(S_A-S_B=S_C-S_D=t\), \(d_0=-d\). For the count, no modular mark or independent clock is needed.

## 1. A preassigned exact curve in any two real factor coordinates costs \(L n^5\)

Choose \(z\) to be either \(L_B\) or \(K_B\), and \(w\) to be either \(L_D\) or \(K_D\). For each complete actual \(A,C\), allow at most \(J\) nonzero polynomials \(P(z,w)\) over \(\mathbb Z\), of bounded degree and polynomial coefficient height, fixed **before** either actual \(B\) or \(D\) is read. The menus can vary arbitrarily with complete \(A,C\). Then the number of original tuples with \(P(z,w)=0\) for one supplied polynomial is
\[
                         \ll M^{o(1)} J n^5.                 \tag{1}
\]
For the usual \(M^\varepsilon\) uniform version the implicit constant depends on the degree, polynomial-height exponent and chosen \(\varepsilon\). This includes both raw-factor multiplicative cross ratios and mixed coordinate relations, not only rational graphs.

Fix complete \(A,C\) (four true roots) and one \(P\). Strip any factor \(w^j\), since \(w>0\) on these actual pairs. Then \(U(z)=P(z,0)\not\equiv0\). Also
\[
                         w\mid S_D=S_B+d_0 .
\]
Now fix only the actual first root \(x\) of \(B=(x,y)\). There are two genuine univariate tests \(w\mid G_x(z)\):
\[
 \begin{array}{ll}
 z=L_B:& G_x(z)=f(x)+f(z-x)+d_0,\\[2mm]
 z=K_B:& G_x(z)=z^3-(3x^2+\kappa)z^2-3xd_0z-d_0^2 .
 \end{array}
\]
For the second, put \(L_B=x+y\). Its exact norm relation is
\(z=L_B^2-3xL_B+3x^2+\kappa\), and \(zL_B\equiv-d_0\bmod w\). Multiply the norm relation by \(z^2\) and substitute this congruence to get the displayed test. No division modulo a composite or local unit assumption was made.

In both cases \(G_x\) is monic in \(z\) and, for every root \(z_0\) of \(U\), \(G_x(z_0)\) is not identically zero as a polynomial in \(x\): if \(z_0=0\) it is respectively \(d_0\) or \(-d_0^2\), and otherwise it has a nonzero quadratic coefficient. Thus the integer resultant \(R_x=\operatorname{Res}_z(U,G_x)\) is nonzero except at at most \(2\deg(U)\) actual \(x\). For each nonexceptional \(x\), \(w\mid U(z)\) also follows from the actual curve, so \(w\mid R_x\) by the integer Sylvester resultant identity. Its height is polynomial in \(M\), giving only divisor-many \(w\).

The vertical values \(w\) for which \(P(z,w)\) is identically zero in \(z\) are a bounded independent menu; pay these once before fixing a \(B\) root. Indeed at a fixed \(w\) and one actual \(D\) root there are at most two \(D\) mates (linear or quadratic, according to its factor tag). Then the exact \(S_B=S_D-d_0\) gives divisor-many \(B\)'s by the original positive-tail binary sum bound. At each nonvertical \(w\), \(P(z,w)=0\) has boundedly many \(z\); the true fixed \(x\) and \(z\) read the other \(B\) root up to two, and its score \(S_B\) reads \(S_D\). The specified actual \(w\) and \(S_D\) give **both** positive integer factors \(L_D,K_D\); their sum/product identity leaves at most two ordered raw pairs. Finally an exceptional \(x\) has at most \(n\) choices of actual mate \(y\), then \(S_D\) gives divisor-many \(D\)'s. This pays the entire group by \(M^{o(1)}n\) for fixed \(A,C,P\), proving (1). The argument does not count free extra prime, carry or curve names.

For a ratio example, if the supplied exact relation is \(bL_A L_D=aL_B L_C\), the argument is simpler and allows the menu to depend on complete \(A,C\) **and** one genuine \(B\) root: \(L_B\mid b L_A S_D\) and \(L_B\mid S_B\), so \(L_B\mid bL_A d_0\ne0\). The same reasoning applies to the \(K\)-ratio, or a mixed ratio with \(z,w\) any of the two factors, as long as the cross-factor equality makes \(z\mid c(A,C)w\) for a known nonzero integer \(c(A,C)\) of polynomial height. It is the **exact** relation that gives (1); a congruence in a small actual native product does not.

### Polynomially varying at the actual exact native level, with no level enumeration

A useful genuine extension is an early prescribed polynomial \(P(z,w,T_0)\), with \(T_0\) evaluated at the **actual** native \(t=S_A-S_B=S_C-S_D\) after sampling. Its coefficients and shape are still chosen from complete \(A,C\), not the unknown \(t\); the degree in the variable \(T_0\) is bounded. The same \(LJn^5\) bound holds when both specializations
\[
         P(z,0,S_C)\not\equiv0,\qquad P(0,w,S_A)\not\equiv0
\]
are genuine univariate polynomials. These conditions are explicit; this is not an unrestricted menu of a different curve for each \(t\).

Indeed \(w\mid S_D\) makes the actual \(t\equiv S_C\bmod w\), so \(w\mid U(z)=P(z,0,S_C)\). Use exactly the earlier univariate resultant with \(G_x\) to name only divisor-many \(w\) for each good \(x\). Separately handle the finite early menu of \(w\)'s with \(P(0,w,S_A)=0\) by fixing one real \(D\) root and reading the complete other pair from its score. For other \(w\)'s, if \(z=L_B\) then substitute \(T_0=S_A-f(x)-f(z-x)\) into the plane polynomial. It is a bounded-degree polynomial in \(z\), nonzero since its formal value at \(z=0\) is \(P(0,w,S_A)\) by the actual odd \(f\). If \(z=K_B\), take the determinant norm of \(P(z,w,S_A-zL)\) in the free rank-two algebra defined by the monic relation \(L^2-3xL+3x^2+\kappa-z=0\). This is a bounded-degree polynomial in \(z\) for fixed \(x,w\), vanishes at any actual solution, and at \(z=0\) equals \(P(0,w,S_A)^2\), so it is nonzero. Thus there are boundedly many \(z\), and the same physical decoder applies. No exact \(t\) name or uncontrolled coefficient specialization has entered the count.

## 2. Two complementary true factor secants and the third point

For any actual corresponding native comparison \(X,Y\), write \(\Delta L=L_Y-L_X,\ \Delta Q=Q_Y-Q_X\), and \(\ell=S_Y-S_X\). The exact equation
\[
          \ell=K_Y\Delta L+L_X\Delta Q
\]
is a true bilinear factor identity. On nearly every selected old prime of the [smooth dual chart](support-dual-native-cubic-secant-chart.md), \(S_X=S_Y=s\ne0\bmod q\) and \(\Delta L\) is a unit. Therefore
\[
         \Delta Q=-\,\frac{s\,\Delta L}{L_XL_Y}\pmod q
\]
is also a unit, as are both individual \(L\)'s and \(K\)'s. This concerns the original actual binary pairs along both old axes.

For the actual rational Vieta third point \(W\) in that note there is also the exact simpler sum formula
\[
       L_W=-\,\frac{\Delta L\,\Delta Q}{Q(Y-X)}.               \tag{2}
\]
To verify it, parameterize the line by its midpoint \(M=(X+Y)/2\) and direction \(\mathbf d=Y-X\). Write \(h=d_1+d_2,\ r=d_1-d_2,\ H=M_1+M_2,\ R=M_1-M_2\). The symmetric Vieta parameter about that midpoint is \(-3(M_1d_1^2+M_2d_2^2)/(d_1^3+d_2^3)\). Hence \(L_W= H-3[H(h^2+r^2)+2Rhr]/(h^2+3r^2)=-2h(Hh+3Rr)/(h^2+3r^2)\). Now \(Q(Y-X)=(h^2+3r^2)/4\) and \(\Delta Q=(Hh+3Rr)/2\), giving (2). At inert \(q>3\), \(Q(Y-X)\) is a unit whenever the raw comparison is nonzero modulo \(q\); the exact arithmetic gives a unit third-point ordinary sum at all the good native factors. It does not give price or independent supply of that rational label.

## 3. A genuine complementary native-degree carry, not a free matching condition

For the two true original rows define the two actual univariate ratio observations
\[
 \lambda_E=L_A/L_B,\quad \lambda_F=L_C/L_D,\qquad
 \zeta_E=K_B/K_A,\quad \zeta_F=K_D/K_C.
\]
They satisfy
\[
  (\lambda_E-\lambda_F)-(\zeta_E-\zeta_F)
              =t\left(\frac{\lambda_E}{S_A}-\frac{\lambda_F}{S_C}\right)
\]
over \(\mathbb Q\), because \(S_B=S_A-t\) and \(S_D=S_C-t\). On any old \(q\mid t\) where \(q\nmid d_0\), the corresponding score and factor values are units and \(\lambda_E=\lambda_F\bmod q\), the parentheses on the right are a unit. Thus the valuation of the difference of observations is exactly \(e=v_q(t)\). In particular the two genuine ratios cannot both co-bin modulo \(q^{e+1}\). If the original rows do match \(\lambda\bmod q^e\), their \(\zeta\)'s automatically match to this same precision, and their two normalized next-digit differences differ by the nonzero residue
\[
    (t/q^e)\,
       \lambda_E\,\frac{d_0}{S_A S_C}\pmod q .
\]
This supplies a sharp conditional carry comparison on actual native inputs; there is no assumed joint supply of depth \(e\) co-bins or an identification of the two fields. An old small-product \(\lambda\) coincidence is a common unary label and admits a positive co-bin on a true live product. The separately available \(q\nmid d_0\) anti-alias stock need not stay full after enforcing that co-bin; we have not used Cauchy on the resulting edge-filtered support. The bounded-curve/menu conclusion (1) is an exact receiver and does not assert that such a menu is forced by these finite-digit constraints.

[Exact regression](../experiments/check_support_dual_native_factor_coordinates.js) checks genuine private integer rectangles, both factor tags and their mixed elimination tests, (2), and an actual \(q=11\), \(v_q(t)=2\) coherent first two digits with the two truly different next digits. The unrestricted scalar theorem remains open.

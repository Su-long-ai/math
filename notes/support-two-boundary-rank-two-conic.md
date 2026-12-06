# Removing the remaining rank-two real conic projection

This supplements [the actual line exclusion](https://github.com/Su-long-ai/math/blob/21e74377072c8eab5f1d2deda78f4c5efab47ea5/notes/support-two-boundary-no-line-ruling.md) on the identical double-boundary, two-slope carrier. It applies also to a nonpure fixed cubic. After this, a surviving moving family of actual rational conics must project with rank three from its span to both real chord planes.

Take the unique covering family of genuine conics on the original geometrically integral raw surface S of degree d>8, if such a family exists. Uniqueness and the birational incidence follow by Hodge on a resolution: a general conic has square zero and a pair of distinct moving conic families would have summed square at least two but at most \(16/d<2\). Let B be its normalized parameter curve. The exceptional locus where this generic incidence fails has bounded degree (or one may work on a fixed-degree Hilbert/Chow chart and eliminate); its original A-grid points cost \(O_{\deg F}(n)\). Thus we discuss actual rational conics, rational automatically at a genuine rational point off this locus. The same applies after interchanging physical sides.

Suppose the plane \(\Pi_b\) spanning a general conic projects with rank two to the upper pair plane. Its unique center \(e_b\) lies on the lower infinity-kernel line \(x=y=W=0\). The projected line is \(\ell_b\). The two modes with projection degree one or with projection degree two and \(\sigma\) fixing the conic were excluded in the original note. In the unresolved mode its projection degree is two, so \(e_b\) does not lie on the conic, and the true lower midpoint reflection \(\sigma\) takes the conic to a different one. The identity \(2r\deg C=4\), with \(C\) the upper projected dual curve and \(r=[B:C]\) even, forces \(r=2\), \(C\) a pencil, \(B/\sigma=C\). These are exactly true geometric counts over the original upper physical pair.

## 1. The three original kernel points on the level

If \(e_b\) generically belongs to \(V_t\), it is one of the three fixed points on the lower infinity line with \(u^3=v^3\). There is only one rational such point \(e_0=[u:v]=[1:1]\). The center of a rational conic plane is rational, so the other two cases have no true rational conics, except on the already isolated nongeneric locus. If \(e_b=e_0\), the two conic points in the fibre over a generic upper pair lie on a genuine line through \(e_0\) in the smooth lower directed score cubic. This is its flex origin, so these two points are inverses. Lower midpoint reflection is exactly inversion, hence fixes the conic rather than exchanging it, a contradiction.

## 2. The opposite centre is outside the level

The plane section \(\Pi_b\cap V_t\) is the conic plus its unique residual line \(L_b\), since the smooth cubic threefold has no plane. Generically \(e_b\notin V_t\) in this case, so \(L_b\) does not pass through the projection centre. It maps isomorphically to the true line \(\ell_b\).

Let \(\lambda\) denote the pencil parameter and \(a_0\) an affine coordinate on its generic upper line. On the residual line the lower gap \(k_R\) and midpoint \(m_R\) are affine-linear in \(a_0\) over the function field of B. Because the two conics over a given \(\lambda\) are precisely exchanged by the actual lower reflection, their residual lines are likewise exchanged, and \(k_R\) is unchanged. Thus \(k_R\) has coefficients in \(\overline{\mathbf Q}(\lambda)\), not in a genuinely quadratic lift of that field. Its exact opposite score is
\[
                  4(G-t)= k_R(k_R^2+3m_R^2+4\kappa).             \tag{1}
\]

If \(k_R\) varies along a generic \(\ell_b\), then its one affine zero \(a_0\) is rational over \(\overline{\mathbf Q}(\lambda)\). The residual point there is affine, and (1) shows that its upper pair is on the original smooth cubic \(E_t:G=t\). Varying \(\lambda\), these upper points give a rational map from the rational pencil to \(E_t\). The only potentially constant image is the common centre of the pencil.

If the zero is not O, it varies and provides a nonconstant map from \(\mathbf P^1\) to the smooth genus-one curve \(E_t\), impossible. Thus the only possibilities are \(k_R\) constant along a generic line, or a fixed affine center O that is precisely all the residual zeroes.

If \(k_R\) is constant along \(\ell_b\), (1) gives upper score of degree at most two along it. Every line of the pencil therefore has infinity direction satisfying \(x^3=y^3\), a fixed point because the direction belongs to a finite set. At a true rational generic conic the projected line and the rational direction are literal, so their common direction is \(Q_0\), and the pencil lines have constant J. Then \(k_R=k_R(J)\) is rational. If \(k_R\equiv0\) the generic upper pair lies on \(E_t\), contradictory. Otherwise writing \(m_R=A(J)M_++B(J)\) over the quadratic parameter field, the quadratic and linear coefficients in (1) give \(k_R A^2=J\), \(k_R A B=0\), thus \(B=0\). The remaining identity is
\[
                     k_R^3+4\kappa k_R=J^3+4\kappa J-4t .
\]
A rational \(k_R(J)\) with a finite pole could not satisfy this polynomial identity; hence it is a polynomial of degree one. Its top degree-three term forces a cube-root leading coefficient, its degree-two term forces intercept zero, and the constant term contradicts \(t\ne0\). This removes the constant-along-line branch.

## 3. Excluding the constant affine focus

In the residual alternative the affine pencil center O lies on \(E_t\) and is fixed by the genuine upper midpoint reflection, because this reflection preserves the complete conic family and its projected pencil. Consequently \(O=(J_0,0)\) in \((J,M_+)\), with \(J_0\ne0\), \(4t=J_0^3+4\kappa J_0\); in particular \(E_t\) has an actual nonzero rational point of order two.

The upper midpoint reflection excludes this alternative as well. Write the upper pencil as \(M_+=\lambda(J-J_0)\). On a residual line the linear gap vanishing at O has \(k_R=a(J-J_0)\), with \(a\in\overline{\mathbf Q}(\lambda)^\times\), and \(m_R=b(J-J_0)+c\) with \(b,c\) in the quadratic \(\sigma\)-extension. Match the three powers of \(Y=J-J_0\) in (1):
\[
\begin{split}
 a(a^2+3b^2)&=1+3\lambda^2,\\
 6abc&=3J_0(1+\lambda^2),\\
 a(3c^2+4\kappa)&=3J_0^2+4\kappa .
\end{split}                                                       \tag{2}
\]
The constant left coefficient is zero at O by construction. Put \(R=3J_0^2+4\kappa\) and write \(z=\lambda^2\). By eliminating \(b,c\) in (2) one obtains the quartic
\[
   (1+3z-a^3)(R-4\kappa a)
                         =\tfrac94 J_0^2(1+z)^2 .                \tag{3}
\]
The right coefficient follows by squaring the middle equation in (2) and dividing by four. By invariance under the lower reflection, \(a\) is rational in \(\lambda\), rather than in the quadratic parameter field. The distinct genuine upper reflection sends \(\lambda\) to \(-\lambda\) while preserving the upper gap J and lower gap K on residual lines. Thus it preserves \(a=k_R/(J-J_0)\), so \(a\) is even in \(\lambda\).

Equation (3), as an equation in \(a\), has constant nonzero leading term \(4\kappa a^4\) if \(\kappa\ne0\), or \(-R a^3\) if \(\kappa=0\), when \(R=3J_0^2\ne0\). No finite pole of \(a\) is possible. Thus \(a\) is an even polynomial. If constant, the left has degree at most two in \(\lambda\) and the right has degree four. If nonconstant, its degree is at least two, and the unique highest left degree is \(4\deg a>4\) for \(\kappa\ne0\) or \(3\deg a>4\) for \(\kappa=0\). Both contradict (3).

**Exact scope.** No covering family of actual rational conics can have a rank-two projection from its span to either original physical chord plane. Other noncovering conics and exceptional family members cost \(O_{\deg F}(n)\) by bounded-degree elimination and the coordinate grid count. The remaining case with both projections of rank three is not asserted here, nor is any positive carrier-supply argument.

# Linear-discriminant anti-lag fits cannot explain a thick two-head bank from both views

**Unrestricted cubic eighth moment OPEN.** This is a positive exclusion for a specific candidate forecast class on the original two-head bank. A single affine-in-\((p,d)\) fit with linear squarefree discriminant gives a true square condition on its hidden mate. Two source rows seeing the **same** target force their square charts to agree; a monic even sextic then excludes every noncritical chart. When the other physical view also has such fits, the residual critical charts are incompatible with a thick board, by a nonzero quadratic norm in the actual source mate. This does not prove that the original stock is supplied with any such fits, and one-sided critical charts remain open.

## 1. Strictly physical conventions and the charts

Use the [real two-head reference law](../checkpoints/original-bihead-private-prime-shifted-cubic-board.md) on the **positive**, regular low-native bank with the [single-view price](support-single-view-antilag-singular-reversal.md). Tag \((B,a,b)\) with probability \(m_a m_b/Z_0\), where \(B=(C,G\bmod Q)\), \(m_a,m_b\) the true stripe sizes, and \(Z_0=\sum_B |B|^2\asymp N U^2\). The true source and target heads are \(a,b\), respectively, with \(a\ne b\) on each surviving original physical edge. Given the tag, independently sample the actual source rows at \(a\) and target rows at \(b\). Let \(A(E,F)\in[0,1]\) be the normalized retained physical edge weight using **one common normalization** \(D_0\asymp w_0^2\). Every original marked edge has its actual \((p,d)\), \(pd=|t|\). In particular the entering mask does not change which prime is assigned to a physical pair. The assertions are conditional prices on this bank, not a claim that the low-native branch has an earlier signed winner.

From full \(E_i\) with physical mate \(u_i\) and the physical target head \(b\), the known affine scalar in the hidden target mate \(z_j\) is
\[
                   A_i=f(b)-G(E_i)=f(u_i)+f(b)-f(a).
\]
Thus \(p_{ij}d_{ij}=\epsilon\,(f(z_j)-A_i)\) with one of two physical signs. From full \(F_j\) and the source head \(a\), in the reverse view the scalar is \(f(z_j)+f(a)-f(b)\). On either view, allow a menu of \(J\) early affine equations \(a_0(Z)p+b_0(Z)d+c_0(Z)=0\), with coefficients rational functions of bounded degree and polynomial height. They may formally depend on the single as-yet-unread **marked chord mate** \(Z\). At a successful fit its discriminant, after substituting this literal sign of (1), is a rational square times a **nonconstant linear** polynomial in \(Z\). Ignore poles as invalid fits; finite roots or coefficient zeros of a nonzero polynomial cost \(L\) by the exact binary receiver. The square and nonsingular quadratic discriminants were separately paid in [the previous receiver](support-hidden-mate-rational-antilag-forecasts.md); we assume the present branch is linear. When two views are assumed, each one may have its own arbitrary menu.

Write a successful square chart as
\[
                            y^2=\alpha z+\beta ,
\tag{1}
\]
where \(\alpha,\beta\) are rational and \(\alpha\ne0\). Rescale by a rational square to make \(\alpha,\beta\) integers. Then the actual fulfilled square root \(y\) is integral. A finite root where the square factor vanishes is already paid. For two nonproportional linear charts on one \(z\), eliminating \(z\) gives
\[
                   \alpha_2 y_1^2-\alpha_1 y_2^2
                                      =\alpha_2\beta_1-\alpha_1\beta_2\ne0 .
\tag{2}
\]
This is the uniform bounded-height quadratic norm fibre (\(L\) solutions). The split case is also divisor-bounded. If the charts are proportional with nonsquare rational ratio, they cannot both have nonzero actual rational square roots. Thus a common exact target can satisfy both charts outside the \(L\)-cost case only when their ratio is a rational square. This is a fixed-height integer norm statement, not an upper for arbitrary rational points of moving unbounded denominator. The integer square-scaling is what supplies the denominator bound.

## 2. Antipodal cubic factors: the noncritical common chart has only divisor-many shifts

Exclude the rational-root prefix \(f(Z)-A_i\) reducible by the separate \(Ln^5\) cut, and exclude the finite algebraic poles. On the chart (1), solving the quadratic label equation gives actual \(p,d\) as rational functions of the parameter \(y\) (one branch for its sign). If one is a nonpolynomial rational function, requiring that label be an integer bounds \(y\) by a fixed numerator-denominator resultant. If one is constant, the usual named-prime or single-view named-complement receiver pays. These are all \(Ln^5J\) on the original bank before sampling; they apply just as well to an integral parameter \(y\) computed from the early chart. Thus assume both labels are nonconstant rational polynomials on the same chart.

Write \(f(Z)=a_f Z^3+b_fZ^2+c_fZ+e_f\), \(a_f\ne0\). Substitute \(X=a_f z\), \(V=a_f y\), so \(V^2=\widetilde\alpha X+\widetilde\beta\), \(\widetilde\alpha=a_f\alpha\), \(\widetilde\beta=a_f^2\beta\). The normalized polynomial
\[
\begin{split}
 S_i(V)&=(V^2-\widetilde\beta)^3+b_f\widetilde\alpha(V^2-\widetilde\beta)^2
       + a_f c_f\widetilde\alpha^2(V^2-\widetilde\beta)
       +a_f^2(e_f-A_i)\widetilde\alpha^3\\
       &=V^6+L_4 V^4+L_2 V^2+L_{0,i}
\end{split}
\tag{3}
\]
is monic integral and is a nonzero constant times the original lag as a polynomial in \(V\). Its two nonconstant physical label polynomials factor it up to constants. Every root \(V\) projects to a root of \(f(Z)-A_i\) of degree 3, and is at most quadratic over that field, so has degree 3 or 6. The existence of two nonconstant factors forces two degree-three irreducible factors over \(\mathbb Q\), monic integral by Gauss's lemma. The even involution \(V\mapsto -V\) exchanges them: an antipodally fixed monic factor of odd degree would be odd and have the rational root zero. Thus they are exactly
\[
              V^3+\lambda V^2+\mu V+\nu,\qquad
              V^3-\lambda V^2+\mu V-\nu ,
              \qquad \lambda,\mu,\nu\in\mathbb Z.
\]
Compare coefficients:
\[
           L_4=2\mu-\lambda^2,\quad
           L_2=\mu^2-2\lambda\nu,\quad L_{0,i}=-\nu^2,\quad
           8\lambda\nu=(L_4+\lambda^2)^2-4L_2 .
\tag{4}
\]

If \(\mathfrak D=L_4^2-4L_2\ne0\), then \(\lambda\ne0\) and \(\lambda\mid\mathfrak D\). The common chart, but not \(A_i\), determines \(L_4,L_2\). Thus (4) gives only \(L\) possible \(\lambda,\mu,\nu\), and only \(L\) actual opposite shifted scores \(A_i\). This uses integer factor coefficients of a monic polynomial; a general rational parameter in a coefficient quadric would not have divisor-many values.

If \(\mathfrak D=0\) and \(\lambda\ne0\), evaluating the monic cubic at \(V=-\lambda/2\) gives zero by (4), impossible after the early rational-root cut. So in the critical chart only \(\lambda=0\) survives, with
\[
 S_i(V)=(V^3+(L_4/2)V)^2-\nu^2,\qquad
 A_i-f(z_0)\ \text{in a fixed signed rational square class},\quad z_0=-\beta/\alpha .
\tag{5}
\]
The second assertion follows by evaluating (3) at \(V=0\); its variable square is an **integer** \(\nu^2\).

A critical chart has a specific actual center. The invariant \(L_4^2-4L_2=0\) gives
\[
                  f(z)-f(z_0)=a_f(z-z_0)(z-z_1)^2
\tag{6}
\]
with \(z_1\) rational, by taking the even difference \(S_i(V)-S_i(0)=V^2(V^2+L_4/2)^2\) and undoing the affine coordinate change. Thus \(z_1\) is a true critical point and \(z_0\) its residual preimage at the same critical value (possibly the same triple root). There are at most two such rational \(z_0\)'s for the fixed cubic. For pure \(x^3\) there is only \(z_0=z_1=0\). Everything here is over \(\mathbb Q\) and integral monic factors, not an assumption on splitting a reduced sextic at the actual native prime.

## 3. Prices on the original bank

Let \(U/n\ge n^c\), use stripes \(m_a,m_b\ge m_0=U n^{-1-\gamma}\) with \(0<\gamma<c\), and note that short stripes have reference probability \(O(n^{-\gamma})\). This is the direct bound using at most \(n\) physical heads per real box. A fixed exact \(G,C\) gives \(L\) physical rows by the two nonzero binary differences, and any fixed true head stripe satisfies \(m_a\ll Ln\) (one free mate and a nonzero complementary difference). Let \(\rho\) denote the original reference mean of the bounded positive kernel restricted to the claimed hits. If two actual sources are sampled independently at \(a\) and one target at \(b\), the weighted two-edge moment is at least \(\rho^2\): condition on the tag and target, square the one-source mean, and apply Jensen over the original remaining law. This uses no conditional equidistribution at the labelled native prime.

First take hits explained by a **noncritical** linear chart in one prescribed orientation. Sample two sources and one target as above. Freeze the two actual sources: \(O(J^2)\) ordered pairs of chart choices are now known at the still-hidden common target mate. The nonproportional pairs cost at most \(LJ^2/m_b\) by (2) and the true target complementary score. For proportional charts, fix only the first source and the other physical head, choose one of its \(J\) actual charts, and use (4): each such chart bounds the second source's **exact** \(A_i\), hence \(G(E_i)\), in a divisor-many set, with no sampling of the target raw mate needed at this step. This costs \(LJ/m_a\) in the genuine source stripe. Proportional nonsquare charts cannot both be live. The small receiver-paid branches discussed earlier contribute only the original single-view \(Ln^5J\) weight; they can be deleted before testing this restricted mask. Therefore the density of the remaining one-sided noncritical explanatory stock satisfies
\[
                         \rho^2\ll n^{-\gamma}+LJ^2/m_0 .
\tag{7}
\]
The symmetric estimate holds with the roles reversed.

Now take hits with successful fits in **both** views, after removing the already paid and noncritical classes from either view. All choices under consideration are critical. Again sample two original source rows at \(a\) and one target at \(b\). Nonproportional forward charts at the common target cost \(LJ^2/m_b\) as before. In the remaining case, freeze the first true source \(E_1\) and the whole target \(F\), and choose its forward common chart (known from \(E_1,b\)) and one reverse chart for the second source (known from \(F,a\)). These are two early finite menus, not values read from the still unknown \(E_2\). Put \(C_0=f(b)-f(a)\), and let \(u\) be \(E_2\)'s actual mate. The common forward chart and (5) force
\[
                  f(u)+C_0-f(z_0)\ \text{in a fixed square class};
\]
the reverse chart forces \(\alpha'(u-u_0)\) to be a square. By (6) at \(u_0\), the latter says \(f(u)-f(u_0)\) is in another fixed square class. The two square coordinates have denominators dividing fixed polynomial-height integers: the first coordinate is a fixed multiple of the monic \(\nu\in\mathbb Z\); the second is a fixed multiple of the reverse integer square root times \(u-u_1\), whose denominator is fixed by the known rational critical point \(u_1\). Therefore their difference equation
\[
  \bigl(f(u)+C_0-f(z_0)\bigr)-\bigl(f(u)-f(u_0)\bigr)
                              = f(u_0)+C_0-f(z_0)
\tag{8}
\]
is a fixed bounded-height integer quadratic norm after clearing these fixed denominators. If the right hand side is nonzero, it gives \(L\) actual source mates, then \(L\) complementary completions at the true \(C\). Its conditional cost in the source stripe is \(LJ^2/m_a\).

If (8) has zero constant, then the **physical** head pair satisfies \(f(b)-f(a)=f(z_0)-f(u_0)\), one of a bounded set of fixed critical-value differences. Zero is impossible for distinct physical heads in the monotone sector, and each other fixed nonzero difference has divisor-many true ordered head pairs. Since both stripes have size \(\ll Ln\), all these actual tags together cost \(L Nn^2/Z_0\ll L(n/U)^2\) in the original law. No assumption about an elliptic rank or genericity at the exceptional chart is needed.

Thus the remaining two-view linear explanatory density obeys
\[
                      \rho^2\ll n^{-\gamma}+LJ^2/m_0+L(n/U)^2 .
\tag{9}
\]
Take \(\gamma=c/2\) if \(U/n\ge n^c\). For a subpower early menu the right hand side is power-small, so the explained stock cannot account for the actual log-density positive bank (nor any subpower fraction thereof). These are inequalities for true normalized bank weights, not estimates after spending an extra guess of the two exact opposite quartets. They neither supply early forecasts nor rule out a single view in the one remaining critical class. The original main estimate remains open.

[Exact regression](../experiments/check_bihead_linear_discriminant_factors.py): verifies the monic antipodal formulas, 226 noncritical divisor fixtures, 24 critical nonzero-\(\lambda\) rational roots, 77 critical square factors, two integral normalizations with different leading coefficients, and numerical square-chart norm coordinates. These checks do not substitute for the true bihead density or the arithmetic norm proof.

# Two genuine rows: simultaneous projective recharts of the two unnormalized native words

The [direct relative kernel](https://github.com/Su-long-ai/math/blob/1438ce5d879acfc2fe0a60430296a5be75fb0e71/notes/support-direct-two-real-rows-relative-H-I-kernel.md) extends beyond additive differences and multiplicative ratios. At each actual nonzero exact lag \(t\) and its same good native \(p\mid t\), two genuine upper quartets may select **four nonconstant rational maps** over \(k=\overline{\mathbf F}_p\), without reading the lower quartet, even its first head \(A\). On the common genuine domain consider
\[
       U_1(H_1)=U_2(H_2),\qquad R_1(I_1)=R_2(I_2)
                          \quad\text{in }\mathbf P^1.
\]
Write \(s=\max\deg U_i,\ d=\max\deg R_i\), and suppose \(1\le d<p\). Outside \(\mathcal L n^5\) ordered marked upper-row pairs, there are \(O(sd\,n)\) actual lower quartets on these equations. The implied constant is absolute for the fixed-degree normalization. The maps may depend on the two rows, prime, lag and palette. A globally selected subgraph whose common columns satisfy at least one of at most \(m\) such pairs of chart equalities per row pair has size \(\ll\mathcal L\sqrt{(1+m s d)n^5 E_8}\), with uniform degree bounds. In particular arbitrary *independent* row-dependent Möbius transformations of each literal word, such that each transformed word depends only on the column on this subgraph, obey the square-root bound. This includes infinity as a possible transformed value. There is no conclusion for arbitrary bivariate algebraic correspondences, for arbitrary character phases, or for unrestricted \(E_8\).

## Setup and bad pairs

Use the notation, independent raw lifts and ordinary charts of the [direct kernel](https://github.com/Su-long-ai/math/blob/1438ce5d879acfc2fe0a60430296a5be75fb0e71/notes/support-direct-two-real-rows-relative-H-I-kernel.md). Briefly \(f(X)=X^3+\kappa X,\ p>3\);
\(B_r=b_r-a_r,\ u_r=v_r-y_r,\ j_r=a_r-y_r,\ k_r=b_r-v_r,\ g_r=f(b_r)-f(a_r),\ G_r=f(a_r)-f(y_r)\);
\(D=Z-A,\ w=V-Y,\ J=Y-A,\ K=V-Z=J+w-D,\ P_A(X)=f(A+X)-f(A)\). On the true open use
\[
  T_r=P_A(D)-g_r,\quad
  H_r=T_r (B_r u_r-Dw)/((D-B_r)(w-u_r)),\quad
  I_r=k_rK(P_A(J)+G_r)(J+j_r)(K+k_r)(JK-j_rk_r).
\]
The lag relation is \(f(A+J+w)-f(A+J)=P_A(D)\). Ordinary nonzero \(B_r,u_r,j_r,k_r,G_r,D,w,T_r,I_r\) and genuine finite \(H_r\) are imposed. Remove the negligible original-edge bins or marked occurrences before forming row pairs, exactly as in the linked argument; there is no per-row-pair charge for deleted edges. The following are *upper-row-pair* exclusions:

1. \(B_1=B_2,\ u_1=u_2,\ j_1=j_2,\ B_2^3=u_1^3,\ B_2^3=u_2^3\). These are the direct-kernel guards with the two lines interchanged.
2. \(B_2^6=(u_1 B_1)^3\). Fix the whole first row and \(p\mid t\) (\(\mathcal L n^4\) choices). There are at most six possible second gaps \(B_2\), then \(n\) choices for \(a_2\) and boundedly many for \(b_2\). The fixed exact lag leaves a fixed binary score \(f(v_2)-f(y_2)\); by the divisor bound it has \(\mathcal L\) solutions if nonzero. With score zero and distinct roots, the remaining conic \(v^2+vy+y^2=-\kappa\) has \(O_\kappa(1)\) integral solutions.
3. Exclude the **simultaneous** pair of equalities
\[
          B_1u_1^2=B_2u_2^2,\qquad
          (k_1-k_2)^3=-(j_1-j_2)^3 .
\]
No separate global price is assumed for either equality. Fix the first row, its exact lag and the same native prime. For one of at most three \(\zeta^3=1\), the second row has \(k_2+\zeta j_2=C_0=k_1+\zeta j_1\). Regard this second row itself as \((A,Y,Z,V)=(a_2,y_2,b_2,v_2)\). Then \(D=B_1u_1^2/w^2,\ (1+\zeta)J=D-w-C_0\). Here \(1+\zeta\ne0\). Its native lag relation is a nonzero bounded-degree polynomial in \(A,w\) after clearing powers of \(w\): its \(A^2\)-coefficient before clearing is \(3(w-D)\not\equiv0\). Thus the possible raw quartets lie in a bounded-degree curve, including any special constant-\(w\) components where \(A\) varies. One nonconstant raw coordinate per curve component gives \(O(n)\) actual solutions. Summing makes the price \(\mathcal L n^5\). This is a good-pair criterion independent of the four forecasts.

## No surface of columns on a good pair

At every fixed \(A\), the \(U\)-equality is not an identity in \(D,w\). Indeed at \(w=u_2\), generically \(H_2=\infty\) while \(H_1(D,u_2)=T_1 L_1(D)\), where \(L_1(D)=(B_1u_1-Du_2)/((D-B_1)(u_2-u_1))\). At \(D=\infty\), \(L_1\) tends to a nonzero constant and \(T_1\) is monic cubic, so \(U_1(H_1)\) is nonconstant. The lag equation is quadratic in \(J\) with leading coefficient \(3w\ne0\) on the live domain. Consequently any hypothetical surface must dominate \(A\); over \(\overline{k(A)}\) take a genuine curve of its generic fibre.

**If \(D\) varies**, take a place with \(D=B_2\). Both \(T_r(B_2)\) are nonzero in \(k(A)\). If \(w\) specializes to \(u_1\) or \(u_2\), retain this value. Otherwise \(H_2\) has a pole and \(H_1\) is finite (also at \(w=\infty\)); hence \(H_1=h_*\in k\) at this place, in the finite preimage of \(U_2(\infty)\) under nonconstant \(U_1\). Solving at \(D=B_2\) gives the residue
\[
     w=u_1\frac{T_1 B_1+h_*(B_2-B_1)}{T_1 B_2+h_*(B_2-B_1)}.
\]
Its denominator is nonzero over \(k(A)\). In each case the specialized \(w=w_0+O(A^{-2})\) with \(w_0\in\{u_1,u_2,u_1B_1/B_2\}\). In particular this is finite and nonzero; the lag equation forces \(J\) finite at that place and can be specialized. At a place over \(A=\infty\) put \(Y_0=A+J\); the quadratic \(f(Y_0+w)-f(Y_0)=P_A(B_2)\) gives \(Y_0/A\to\alpha,\ \alpha^2=B_2/w_0\). Guards 1–2 force \(\alpha^3\ne1\) and \(w_0-B_2\ne0\). Thus \(J\sim(\alpha-1)A\), \(P_A(J)\sim(\alpha^3-1)A^3\), \(K=J+\gamma\) with \(\gamma=\gamma_0+O(J^{-2}),\ \gamma_0=w_0-B_2\ne0\). Both specialized \(I_r\) grow as nonzero constants times \(J^8\).

The \(R\)-equality survives specialization as an equality of projective maps. If the values \(R_1(\infty),R_2(\infty)\) differ then it already fails. Otherwise apply a *single* fractional linear change at the common target, so \(R_r(z)=c_r z^{-e_r}(1+O(z^{-1})),\ 1\le e_r\le d<p\). Comparing valuations gives \(e_1=e_2=e\). The equality forces the ratio \(I_1/I_2\), divided by its nonzero leading constant, to be \(1+O(J^{-8})\): raise that unit to the \(e\)-th power and use that \(e\) is nonzero in the residue field. This uses only the standard discrete valuation at the chosen place, even when ramified. But the ratio apart from \(k_1/k_2\) is
\[
 (1+O(J^{-3}))W_1(J)/W_2(J),\qquad
 W_r(X)=(X+j_r)(X+\gamma+k_r)(X^2+\gamma X-j_rk_r).
\]
The coefficients of \(X^3,X^2\) in this monic quartic are \(j_r+k_r+2\gamma,\ \gamma(2j_r+k_r+\gamma)\). Vanishing of the first discrepancy gives \(\Delta j+\Delta k=0\), and the second then gives \(\gamma_0\Delta j=0\). This contradicts \(j_1\ne j_2\).

**If \(D=D_0\in\overline{k(A)}\) is constant on the generic-fibre curve**, \(w\) varies since the lag is finite in \(J\). The open ensures \(D_0\ne0,B_1,B_2\) and \(T_1T_2\ne0\). Evaluating the relative \(U\)-equality first at \(w=u_2\), then at \(w=u_1\), gives constants
\[
 T_1 L_1(D_0)=h_1,\qquad T_2 L_2(D_0)=h_2,\quad
  L_2(D)=(B_2u_2-Du_1)/((D-B_2)(u_1-u_2)).
\]
If \(D_0\in k\), both \(T_r(D_0)\) vary with \(A\), so both \(L_r(D_0)\) vanish. If \(D_0\notin k\), neither \(L_r(D_0)\) vanishes, so \(h_1h_2\ne0\). Then
\(g_1+h_1/L_1(D)=g_2+h_2/L_2(D)\) is an identity in transcendental \(D\); its two sides have unique simple poles at \(B_1u_1/u_2\) and \(B_2u_2/u_1\). In either case \(B_1u_1^2=B_2u_2^2\).

Finally go to \(w=\infty\) on that curve (now \(A,D_0\) are coefficients). The cubic lag forces \(J\sim\beta w,\ K\sim(\beta+1)w,\ (\beta+1)^3=\beta^3,\ \beta(\beta+1)\ne0\). Indeed if \(J/w\) has a pole then the dominating \(3wJ^2\) cannot cancel; a zero limit cannot cancel \(w^3\). Both \(I_r\) grow to order eight in \(w\), so the same \(R\)-chart calculation precludes a relative order-one discrepancy. In \(I_1/I_2\) the coefficient comes only from \(\Delta j/J+\Delta k/K\); the \(JK-j_r k_r\) ratio differs first in relative order two and the \(P_A(J)+G_r\) ratio first in relative order three. Thus \(\Delta k=-((\beta+1)/\beta)\Delta j\), giving the second part of excluded simultaneous case 3. This contradiction finishes the dimension bound.

## Count

Take coprime homogeneous numerator/denominator pairs for each map of projective lines. Their cross-product equations have total degrees \(O(s),O(d)\) after substituting the genuine literal formulas. This is valid also at common transformed poles because the individual homogeneous pairs have no base point on the true domain. Intersect the bounded-degree native lag with these two equations and the fixed-degree open; affine degree bounds (discard components missing the open) give total degree \(O(sd)\). Each genuine component has dimension at most one. On a curve take one nonconstant physical raw coordinate, with \(n\) values, and intersect with its slices; sum degrees over components. This proves \(O(sd\,n)\) actual lower choices including isolated components. The exact two-row Cauchy argument in the linked direct kernel, unchanged on the same actual bins, gives the asserted global count. It is an upper bound for common transformed data, not a proof that an unrestricted excess has such data.

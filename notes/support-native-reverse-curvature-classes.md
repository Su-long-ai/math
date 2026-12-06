# Five actual roots and the reverse or relative curvature squareclass

**Unrestricted cubic \(E_8\) is open.** This is an exact complement to the source-class receiver on the genuine [two-mark curvature product](https://github.com/Su-long-ai/math/blob/371f4598de10e19e262b8634cfa5da90a85fcb24/notes/original-two-mark-curvature-grid-and-sidon.md). There is no extra measurement prime in the integer receiver.

Use a fixed depressed cubic \(f(z)=z^3+\kappa z\), positive original roots in \([1,M]\), and \(L=M^{o(1)}\) (equivalently an arbitrarily small fixed power in the estimates). Let \(E=(x,y,u,v)\), \(F=(X,Y,U,V)\) be actual private old rows with
\[
t=f(x)-f(y)-f(u)+f(v)=f(X)-f(Y)-f(U)+f(V)\ne0 .
\]
Write \(Q(a,b)=a^2+ab+b^2\), \(P=(x,y)\), \(Z=(X,Y)\), \(N=Q(P-Z)\), and
\[
r_E=y-x,\quad s_E=Q(P)+\kappa,\quad k_E=s_E/r_E,\quad c_E=s_E^2-\kappa r_E^2,\quad C_E=c_E/r_E^2
\]
and similarly \(r_F,s_F,k_F,c_F,C_F\). On the actual chart \(C_E,C_F>0\), for \((r_E-2k_E)^2+3(x+y)^2=4C_E\) and similarly for \(F\). The two signed squareclasses are
\[
\mathcal J_E=[-3N(N-4C_E)],\qquad
\mathcal J_F=[-3N(N-4C_F)]\quad\in\mathbf Q^\times/\mathbf Q^{\times2}.
\]
Zero values are not classes and are discussed below.

**Claim.** For each fixed complete actual \(E\), outside a bounded number of target upper heads \(X\), any fixed value of either \(\mathcal J_F\) or \(\mathcal J_E\mathcal J_F\) has at most \(L\) genuine completions after \(X\) is also read. The class can be forecast arbitrarily from these five actual roots, with no height restriction on the forecast (only realized classes matter). The exception bound is absolute for a fixed chart and uniform in the four source values and their level.

## 1. Eliminate shared prime factors before taking squareclasses

Set
\[
 A_E=r_E^2 N-4c_E,\qquad T_F=(N+4\kappa)(Y-X)^2-4(Q(Z)+\kappa)^2.
\]
All three are integral polynomials in \(X,Y\). Updating \(Y\) does not update the source \(E\). Clearing squares gives exactly
\[
\mathcal J_E=[-3N A_E],\qquad
\mathcal J_F=[-3N T_F],\qquad
\mathcal J_E\mathcal J_F=[A_E T_F].
\]
To price the last two words, take \(A=N\) or \(A=A_E\), respectively (absorbing the fixed factor \(-3\) into a prescribed class).

Both \(R_A(X)=\operatorname{Res}_Y(A,T_F)\) are nonzero polynomials. Over \(\mathbf C\), the two component lines of \(N=0\) pass through \(P\), and \(T_F(P)=-4c_E\ne0\). The conic \(A_E=0\) is smooth and geometrically irreducible since \(C_E\ne0\) and the quadratic part is nondegenerate. On it, \(T_F=-4(s_F-k_E r_F)(s_F+k_E r_F)\). These factors are conics with leading quadratic part \(Q\) and centres \((-k_E,k_E)\) and \((k_E,-k_E)\) respectively; neither can be proportional to \(N-4C_E\), whose centre is \(P\) with \(x+y>0\). Thus neither shares that component. The polynomials in \(Y\) have nonzero constant leading coefficients, so this argument gives both resultant claims over \(\mathbf Q(X)\). The two quadratic discriminants are also nonzero polynomials in \(X\): for \(N\) it is \(-3(x-X)^2\), for \(A_E\) it is that expression times \(r_E^4\) plus \(16r_E^2 c_E\).

Discard the bounded root set of these arguments. For each remaining genuine head \(X\) the specialized integer resultant \(R\ne0\) has height \(M^{O(1)}\), and an integral Sylvester identity makes any common prime divisor of \(A(Y),T_F(Y)\) divide \(R\). If the nonzero product \(A(Y)T_F(Y)\) has a given signed squareclass \(b\), every prime occurring to odd order in \(A(Y)\) lies in the rational prime support of \(R\,\operatorname{sf}(b)\). A realized \(b\) has \(|\operatorname{sf}(b)|=M^{O(1)}\). Therefore \(\operatorname{sf}(A(Y))\) has at most \(2\tau(\operatorname{rad}|R\,\operatorname{sf}(b)|)=L\) possibilities. This step does not assert that a quartic splits over a quadratic extension, and does not need a class-group estimate for the quartic's splitting field.

Write \(A(Y)=aY^2+b_1Y+b_0\); if the squareclass of \(A(Y)\) is \(e\) then \(A(Y)=e w^2\) with \(w\in\mathbf Z\). The identity
\[
  (2aY+b_1)^2-e(2aw)^2=b_1^2-4ab_0\ne0
\]
gives at most \(L\) actual \(Y\)'s, uniformly in \(e\). In the split square case use ordinary integer factorization. Otherwise use the norm in \(\mathbf Q(\sqrt e)\): at most \(L\) possible principal integral ideals of the given nonzero polynomial-height norm; at most \(O(\log M)\) generators of polynomial height per ideal, since a nontrivial real quadratic unit has uniformly positive logarithmic length (and imaginary quadratic units have bounded order). This also works for negative \(e\). Given \(X,Y\), the genuine old \(t\) fixes the nonzero signed lower score difference and its integer solutions \((U,V)\) are divisor-many. A prescribed zero lower difference contributes nothing to the private, score-injective stock. The same bound \(L\) covers a fixed nonexceptional head and a zero of \(N A_E T_F\), by the bounded polynomial degrees in \(Y\).

## 2. Weight, exceptions, and the original local signs

For each given source \(E\), the bounded exceptional heads cost \(Ln\) targets: first choose \(Y\) in \(A\) and then use the same lower binary divider. Equivalently all exceptional heads over \(n^4\) possible full sources cost \(Ln^5\). Using prospective menus of size at most \(J\) on the good five-root prefixes similarly costs \(LJn^5\) globally. This is an integer upper and remains valid under arbitrary dominated original weights. On the original two-mark stock, attachments of the genuine \(D_0\) and \(q\) cost only \(L\), separately by the nonzero exact level and the nonzero alternating face divisor. Thus if that stock has mass \(T/L\) with \(T\ge n^{5+\delta}\), either of the two words can avoid arbitrary pre-five menus of size \(n^{\delta-\epsilon}\) at a negligible relative cost. Menus may depend on the five roots, not on the sixth target root nor on an extra free prime tag. In particular, given any polynomial-height early support \(B(E,X)\ne0\), the absolute signed squarefree outside-support radical of either word is \(>n^c\), simultaneously after deleting negligible mass, for each fixed \(0<c<\delta\): the contrary class list has size \(O(n^c\tau(|B(E,X)|))\).

At each actual second prime \(q\) on the unary sign-masked product, \(k_E=k_F=k\bmod q\), \(q>3\), \(C=k^2-\kappa\ne0\bmod q\), and \(r_E,r_F\) are units. Put \(c=(-k,k)\), \(P'=P-c\), \(Z'=Z-c\) in the field. Both belong to \(Q=C\). If \(B_Q\) is the polar bilinear form for \(Q\), the exact identity in this field is
\[
  N(N-4C)=4(B_Q(P',Z')^2-C^2)=-3\det(P',Z')^2.
\]
The determinant is nonzero: dependence and \(C\ne0\) force \(Z'=P'\) or \(Z'=-P'\), excluded by the genuine private injection or unary reflection mask. Thus (before taking rational squareclasses) each of the two values \(-3N(N-4C_i)\) reduces to the literal nonzero square \((3\det(P',Z'))^2\), and their product does also. All three local unit characters are \(+1\) at this same actual \(q\). This establishes the sign of the specified discriminants, not of another previously defined phase. Together with the source-class receiver for \(\mathcal J_E\), it excludes globally trivial classes or equality on a supercritical stock while allowing the genuine measured prime to split in the resulting biquadratic field. Neither its global field names nor the gap to a normalization-matched old signed upper is paid.

[Exact regression](../experiments/check_support_native_reverse_curvature_classes.js) includes the existing eight-integer fixture at actual \(D_0=39097,\ q=5693\), not a freely assigned field configuration.

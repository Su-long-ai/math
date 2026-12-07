# Nonnormal raw quartic with two double physical losses: exact third-head classification

**Unrestricted scalar eighth moment OPEN.** This is a structural cut on a supplied genuine nonnormal raw type \((3,4)\) concentrated carrier, not an upper for all nonnormal quartics. In the actual \((\mu_1,\mu_2,\mu_3)=(2,2,0)\), \(k_3=2\) case, the third Stein base is either rational multipole (previously priced), or its one-pole parameter is a specific raw quadratic-product function. In particular a positive-genus **Stein base** is impossible here. This does not rule out positive genus of the physical fibre curves, and does not yet price the surviving explicit one-pole family. The original row and exact opposite weights are not changed.

Work on a supplied geometrically integral \(S=V_C\cap Q_4\) over \(\mathbf Q\), with physical signed raw coordinates \(x_i=X_i/W\) and
\[
                 V_C:\quad\sum_{i=1}^4(X_i^3+\kappa X_i W^2)=C W^3 .
\]
Use the actual normalized/pushdown infinity losses \(3\mu_i\) of the [medium-degree physical head price](https://github.com/Su-long-ai/math/blob/f53ccbcbbccfc0676a881d2a5d4010e991b98b28/notes/support-unconditional-medium-raw-head-degree.md); \(k_3\) is the true degree of the relative algebraic field for the actual head \(x_3\). Here \(D_i=(X_i=0)\) on the smooth Fermat surface \(V_\infty\), and the three heads are the actually selected ones. Work after the singular affine-curve and isolated exceptional scores already paid in that price. Genus zero with any actual rational row off those curves has a rational base (and its rational non-one-pole case is paid by the [genuine denominator receiver](https://github.com/Su-long-ai/math/blob/e6b78c74262a54e11f5d599438770b18bf9e9ccc/notes/support-native-stein-rational-boundary-prices.md)). The present argument gives the classification over geometric constants for the residue tests, retaining rational coefficients for its exact one-pole relation.

## 1. The genuine boundary loss gives an exact discriminant

The two pushed losses consume all boundary degree, hence the actual boundary is \(H=2D_1+2D_2\). At the generic point of either \(D_i\), the affine coefficient in \(W\) of \(Q_4\) must vanish on that curve: otherwise the surface is smooth there, \(\operatorname{ord}_{D_i} X_i=1\) and the physical fixed loss is only one. This works even when there are multiple normal branches over the actual boundary; we only use the alternative in which the original local ring would have been smooth.

Normalize the nonzero top coefficient and subtract genuine multiples of the equation of \(V_C\) to write
\[
                   Q_4=(X_1X_2)^2+W X_1X_2 L+W^2 Q_2 .
\]
Indeed its restriction to \(V_\infty\) is proportional to \(X_1^2X_2^2\); the actual coefficient of \(W\) vanishes on both \(D_1,D_2\), so it is divisible by \(X_1X_2\) as a section on \(V_\infty\). The remaining linear section lifts. The only ambiguity of cubic and quartic tops is a multiple of the Fermat equation, removed by the true \(V_C\) equation. Here \(L\) is homogeneous linear (take it independent of \(W\), absorbing the latter term in \(Q_2\)) and \(Q_2\) is homogeneous quadratic in all five variables. Set \(\Delta=L^2-4Q_2\). On the true graph one has the exact relation
\[
                        (2X_1X_2+WL)^2=W^2\,\Delta .
\]

## 2. Three leading coefficients at six true physical contacts

At each of the three actual contacts \(P\in D_3\cap D_1\), work with \(X_4=1\), \(X_2=A\) and \(A_0^3=-1\) the value at \(P\). Replace \(X_3=tW\) for the **actual generic head** \(t\). The completed graph over \(\overline{\mathbf Q}(t)[[W]]\) has rank two by Weierstrass in \(X_1\): the special \(Q_4\) has order two at the contact. On all local branches \(X_1/W\) is integral, since if \(v_W(X_1)<1\) the \((X_1X_2)^2\) term alone has the lowest valuation. Put \(X_1=WV\), divide, and set
\[
                       Z=2 A V+L(WV,A,tW,1) .
\]
The \(Z\) coordinate is valid (the coefficient of \(V\) is a unit), as is the implicit \(A\) from the genuine cubic, whose derivative at \(A_0\) is \(3A_0^2\ne0\). The equation is \(Z^2=\Delta(WV,A,tW,1,W)\). This is an exact modification of the genuine graph, with no changed raw head. The other three contacts \(D_3\cap D_2\) give the same chart with indices 1 and 2 exchanged.

The residue extension at every normalized graph branch contains the true degree-two head Stein field. This is the [actual graph/contact mechanism](https://github.com/Su-long-ai/math/blob/4dffdc85f7289f6b64d1f89682a6605f27bd48e4/notes/support-raw-head-boundary-contact-divisibility.md): the finite head cover evaluated over this actual generic head restricts to an embedding in the residue field of the graph. Thus \(\Delta(P)=0\), for otherwise the two simple geometric leading roots give trivial graph residues (and \(k_3=1\)). When \(\Delta(P)=0\), use formal square completion in \(Z\): the second \(Z\) derivative of \(Z^2-\Delta\) at \(W=Z=0\) is \(2\), so there is a unique formal critical \(Z_c=O(W)\), and around it the exact unit square change makes the equation \(Z'^2=\widetilde\Delta(t,W)\), with \(\widetilde\Delta=\Delta|_{Z_c}-Z_c^2\).

The coefficient of \(W\) is affine in \(t\), with \(t\)-coefficient \(\Delta_{X_3}(P)\). Its vanishing is necessary: a nonzero leading \(W\) gives a ramified quadratic and residue degree one. The coefficient of \(W^2\) is a polynomial of degree at most two in \(t\), with \(t^2\)-coefficient exactly the literal coefficient \([X_3^2]\Delta\). To check this in the completed graph: \(A=A_0+A_2W^2+O(W^3)\) has \(A_2\) independent of \(t\) by the genuine cubic; \(V=V_0+V_1(t)W+O(W^2)\) on the critical section with \(V_0=-L(P)/(2A_0)\) and \(V_1\) affine in \(t\). Indeed \(\partial_Z\Delta=W\Delta_{X_1}(P)/(2A_0)+O(W^2)\), since \(A_Z=O(W^3)\), so the first \(W\)-coefficient of \(Z_c\) is constant. Thus the sole \(W^2t^2\) contribution is from \(X_3^2\); neither the shift \(Z_c^2\) nor another genuine raw jet changes it.

If this quadratic coefficient is nonzero, the leading ramification-normalized residue is the square root of an actual degree-two polynomial in \(t\). If that polynomial is a square geometrically the residue splits, impossible; otherwise the residue is genus zero with two geometric poles of the *actual* \(t\). Since its degree is already two, the original Stein field equals this residue field over geometric constants. This is exactly the handled rational multipole branch. Outside it we conclude
\[
           \Delta(P)=\Delta_{X_3}(P)=0\text{ at all six contacts},
                             \qquad [X_3^2]\Delta=0 .
\]

## 3. Read the exact one-pole model without any high jet

The two contact triads are three distinct roots on each of the two actual lines \(X_3=X_i=0\) in \(W=0\), for \(i=1,2\). The vanishing \(\Delta(P)=0\) forces the restriction of the quadratic \(\Delta|_{X_3=W=0}\) to either whole line to be zero (three distinct points, degree two). The vanishing linear polar \(\Delta_{X_3}(P)\) similarly removes all mixed \(X_3X_i\) terms at \(W=0\). Including \([X_3^2]\Delta=0\), this leaves exactly
\[
                  \Delta=c X_1X_2+W\sum_{i=1}^4\beta_i X_i+\gamma W^2 .
\]
Now return to the whole \(W\)-coefficient of the exact equation at \(D_3\cap D_1\), not just its \(t\)-coefficient. It is
\[
                  c V_0 A_0+\beta_2 A_0+\beta_4
                     = -\tfrac c2 (L_2 A_0+L_4)+\beta_2 A_0+\beta_4 .
\]
Its vanishing at the three actual roots gives \(\beta_2=cL_2/2,\ \beta_4=cL_4/2\); the other triad gives \(\beta_1=cL_1/2\). Thus with \(\lambda=\beta_3-cL_3/2\) the genuine affine relation on \(S\), equivalently the genuine quartic equation modulo \(V_C\), is
\[
                         Z_a^2-\tfrac c2 Z_a=\lambda x_3+\gamma,
                   \qquad Z_a=2x_1x_2+L(x_1,x_2,x_3,x_4).
\]
A zero \(\lambda\) gives a product of two geometric quadrics, incompatible with the geometrically integral genuine raw type \((3,4)\). If \(\lambda\ne0\), \(x_3\) is an actual quadratic polynomial of the polynomial \(Z_a\). The field over \(\overline{\mathbf Q}(x_3)\) generated by \(Z_a\) has degree exactly two (its discriminant is nonconstant linear), so it is the genuine degree-two head Stein field. This establishes the actual one-pole shape, not a rational parameter on a replacement curve. It also proves the stated positive-genus-base exclusion.

The residual still requires a true arithmetic bound on raw rows satisfying both the displayed product-quadratic relation and the genuine cubic at fixed \(C\); neither an independent \(O(n)\) menu for \(Z_a\) nor its value supplied after the row is an acceptable fifth-power price.

[Exact regression](https://github.com/Su-long-ai/math/blob/97157248ec02cf3c2736b4e24b41cd88b7c74209/experiments/check_support_nonnormal_double_double_quartic_graph.py) independently checks the leading \(W t\), \(W^2t^2\) coefficient identities, 29,791 split-triad quadratics, and the final true affine identity.

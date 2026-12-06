# Bounded-degree exact relative-diagonal forecasts are negligible on the true excess

**Unrestricted scalar eighth moment OPEN.** Any nontrivial bounded-degree plane algebraic condition on the two *literal* relative diagonals, chosen from the entire first row, has original true pair weight at most \(L_D\sqrt{nWT}+L_Dn^5\). This pays any subpower menu on a fixed-power excess. It includes parabolas: the [explicit two-splitting-bank parabola board](https://github.com/Su-long-ai/math/blob/8c5460895d1609df0bd3ed1aed6b8916de0c3ff3/notes/support-projective-splitting-banks-affine-obstruction.md) rules out affine forecasting from those bare conditions, but cannot rule out this wider receiver. No implication from the hypothetical excess to any such curve menu is proved. The existing exact affine receiver has the stronger absolute \(Ln^5\) bound.

Use the [same fixed cubic and screened physical four-root matrices](https://github.com/Su-long-ai/math/blob/ed35c1e97304cbb410daf018cd0a7659669d8bea/notes/original-projective-action-and-mutual-splitting-banks.md), with \(A\subset[-M,M]\), \(|A|=n\),
\[
 C_F=\begin{pmatrix}h&k\\K&H\end{pmatrix},\quad \det C_F=s,\quad
 X_E(F)=\operatorname{adj}(C_E)C_F=\begin{pmatrix}u&w\\z&v\end{pmatrix}.
\]
The two rows always have the **same exact** scalar \(s\), and \(u,v\) are the two exact relative diagonals. The usual exceptional scalar \(s=0\), zero actual gaps and ordinary resonance can be cut at total \(Ln^5\). All retained rows have both gaps nonzero. We use the existing uniform \(L=M^{o(1)}\) receiver for one exact projective correspondence at that level and the [arbitrary affine diagonal price](https://github.com/Su-long-ai/math/blob/f18975f59bd476ffde6671ca38cc01c9c6d0b6cb/notes/support-adaptive-affine-diagonal-fifth-power.md). Let \(U_s\) denote the original bounded nonnegative weight of its dominating row pool, and \(W=\sum_sU_s\le n^4\), \(T=\sum_sU_s^2\).

## 1. A source-independent bound for true points on any matrix curve

Fix nonzero \(s\), and let \(Z\) be any bounded-degree algebraic curve in the four matrix entries, over the complex numbers. Its true nonzero-gap rows number \(O_D(n)\). Indeed the inverse raw map after imposing \(hk\ne0\) is finite, because
\[
  x-y=h,\quad 3(x+y)^2=4H-h^2-4\kappa,\qquad
  v_0-w_0=k,\quad 3(v_0+w_0)^2=4K-k^2-4\kappa
\]
for the four genuine raw slots \((x,y,v_0,w_0)\). The affine system for this raw pullback has bounded degree and the bounded-degree closure on the open \(hk\ne0\) has uniformly bounded total degree (apply Bézout to the graph equations and discard components in \(hk=0\)). It has dimension at most one. On any irreducible raw curve component at least one of the four raw coordinates is nonconstant; each of its \(n\) possible values cuts at most boundedly many points by Bézout. Isolated points are uniformly bounded. This argument does not ask that the first raw coordinate be generic, that a prescribed raw projection be finite, or that the curve coefficients have bounded height.

## 2. A two-reference coincidence forces a column correspondence

Nominate for each source \(E\) a nonzero complex polynomial \(G_E(u,v)\) of degree at most \(D\). There are only boundedly many irreducible components. We can work with one component for each source and multiply the final bound by \(D\). Vertical/horizontal lines are already paid by the exact affine receiver. The curve \(uv=s^2\) is paid by \(z=0\) or \(w=0\), each a projective column correspondence. Other nonvertical and nonhorizontal irreducible curves \(C\) lift at fixed \(s\) to an irreducible surface in matrix space:
\[
       (u,v)\in C,\qquad wz=uv-s^2.
\]
In the curve's domain coordinate ring, \(g=uv-s^2\) is nonzero; the ring obtained by imposing \(wz=g\) embeds in its Laurent polynomial ring in \(w\) by taking \(z=g/w\). Indeed eliminate every mixed power \(w^iz^j\) and use distinct Laurent exponents; the nonzero factors \(g^j\) are not zero divisors. This proves irreducibility and also that no new surface arises on vertical fibres over \(g=0\).

For two actual sources \(E,E'\), define
\[
   P=\operatorname{adj}(C_{E'})C_E/s=\begin{pmatrix}a&b\\c&d\end{pmatrix}
       \in\operatorname{SL}_2(\mathbb Q),\qquad X_{E'}(F)=P X_E(F).
\]
Thus \((u',v')=(a u+b z,\ c w+d v)\) and, on one generic \((u,v)\)-fibre of the first surface with \(uv\ne s^2\), \(w\) varies freely through \(\mathbb G_m\), \(z=(uv-s^2)/w\). Suppose the two nominated surfaces coincide as algebraic surfaces in the original matrix space. Then the second forecast curve contains that entire varying image. If \(bc\ne0\), the image is the nondegenerate hyperbola
\[
                 (u'-a u)(v'-d v)=bc(uv-s^2).
\]
Its closure is irreducible and must equal the second curve for **every** generic \((u,v)\) in the first. The normalized coefficient of \(u'v'\) is 1; compare the two linear coefficients and force \(au\) and \(dv\) constant. Since \(u,v\) are both nonconstant on the first curve, this requires \(a=d=0\), i.e. \(P\) antidiagonal. (In that case the products must also be constant; it is not needed for the upper.)

If exactly one of \(b,c\) vanishes, \(ad=1\) and the generic image is dense in a vertical or horizontal line, contradiction to the second curve retained here. If both vanish, \(P\) is diagonal. Either diagonal or antidiagonal \(P\) fixes an actual projective column correspondence for \(C_{E'}\) from \(C_E\): since \(P=C_{E'}^{-1} C_E\), read its image of either coordinate line. Thus there are only \(L\) possible \(E'\) per \(E\) at the same scalar for which these chosen surfaces can coincide. This conclusion holds irrespective of their complex coefficients, and there is no proportional-normal hypothesis.

Two distinct irreducible surfaces meet in dimension at most one, of bounded degree by Bézout. Their common true targets are therefore \(O_D(n)\) by Section 1. All inverse changes of source above are linear algebra on the exact matrices at this very level.

## 3. Weighted original-scale consequence

For a fixed level let \(I_s\) be the ordered weight satisfying the nominated curves. Target-side Cauchy–Schwarz gives
\[
 I_s^2\ \le\ U_s\big(C_D n\,U_s^2+L U_s^2\big),
\]
since distinct surface pairs have \(O_D(n)\) targets, while each source has \(L\) coincident-surface partners of weights at most one, with target pool mass \(U_s\). The bound applies to dominating product row weights, hence to arbitrary subsequent masks by positivity. By Hölder across levels,
\[
 \sum_s I_s \ll L_D\sqrt{n W T},\qquad
             \sqrt{n W T}\le n^{5/2}\sqrt T .
\]
Restore the exceptional stock and the line and product exceptions at \(L_Dn^5\). On \(T\ge n^{5+\delta}\), both scale correctly: a list of \(J\le n^{\delta/2-\epsilon}\) nontrivial bounded-degree exact curves per source captures only a power-small fraction of the hypothetical excess (with all exceptions paid once, or even using a factor \(J\) for them). No replacement of physical rows, normalization or projection order enters.

For a **nondegenerate conic in the affine quadratic part**, one can do better: it already has only \(L\) possible exact diagonal pairs per source. If at most four true pairs occur there is nothing to prove; otherwise five distinct integer pairs on the irreducible conic determine its coefficients up to scalar by Bézout, with polynomial height by minors. Complete squares in the nonsingular affine quadratic part. Its norm level is nonzero, since the conic is irreducible; use the standard split binary divisor or bounded-height quadratic norm bound. Every one diagonal pair fixes two independent affine conditions on the matrix, costing \(Ln\) actual targets by the [true affine two-plane cap](https://github.com/Su-long-ai/math/blob/5abcbcb5a771fd32ae7f11742e9a9a6e1e73fc36/notes/support-affine-plane-sharp-arithmetic-price.md). This gives absolute \(Ln^5\) for the nonparabolic conics as well as for the lines handled by the affine receiver. The general higher-degree estimate and genuine parabolas here need only the excess-sensitive bound; a uniform absolute fifth-power bound for those inputs is not asserted.

[Regression](https://github.com/Su-long-ai/math/blob/584378e226aec2ad8b3d84cfec9e4beeecd6c3bb/experiments/adaptive-diagonal-curve-price-check.js) checks 10,944 actual three-row changes of source and 436,230 finite-field generically parameterized fibre evaluations, including diagonal/antidiagonal and one-zero-block cases. These verify the identities, not any positive curve supplier.

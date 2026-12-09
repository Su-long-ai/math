# The fourth-degree \(b\)-drop in the nonpure D9 index-two shape is paid

**Unrestricted scalar theorem OPEN.** On the nonpure raw-degree-nine, degree-six-sum, index-two fixed-head shape, after solving the \(q,p\) equations the remaining \(b^4\) degree-drop branch of \(g_1\) also has the absolute \(M^{o(1)}n^4\) physical price. This improves the actual remaining generic algebra chart, not the supply of shapes or the signed lower. Use the [normalized residuals](https://github.com/Su-long-ai/math/blob/89854d146c7d81f8b4474d1f8e571ba2edc3e40f/notes/support-nonpure-d9-r6-index2-vanishing-p-pivot.md); all of \(c,h,m\) are nonzero. Here \(c\) is the scaled \(C_0\) shape coefficient, not an original score.

## 1. The actual degree-drop locus and its genus-two projection

Put
\[
  K=-110592c^2+196608cv-768c+65536v^2-3584v-5,\qquad
  L=K-331776c^2,\qquad v=m^3 .
\]
The previous theorem pays \(K=0\). Off \(K=0\), solve the actual affine-\(p\) residual \(g_3=0\); call the result \(p=P(b,c,h,v)\). In the residual \(G_1=g_1|_{p=P}\), the \(b^4\) coefficient is \(9216L/K^2\). This note treats exactly \(L=0\). In particular \(K=331776c^2\ne0\) so no division in the \(p\)-solve is lost.

The discriminant of \(L=0\) as a quadratic in \(c\), at \(v=m^3\), is \(1179648(131072m^6-5632m^3-7)\). The degree-six polynomial has six simple roots. Giving the square-root variable its actual full discriminant (including the constant) produces a **fixed** genus-two curve, so [Faltings](https://geodesic.mathdoc.fr/item/IM_1983__73_143051/) gives finitely many rational \((c,m)\). It does not alone bound \((h,b)\).

## 2. The cubic fibre is absolutely irreducible and one infinity vetoes it

Fix one of those rational \((c,m)\); put \(v=m^3\). The equation \(G_2=g_2|_{p=P}=0\) is a plane cubic in \((h,b)\) with constant nonzero \(b^3\) coefficient. Its leading homogeneous form, evaluated at \(b=zh\) and divided by \(h^3\), is
\[
 -\frac{(c+12z)^2(-720c+256v+3456z-1)}{8957952c}.
\]
Thus the only slopes of a possible line factor are \(z_1=-c/12\) and \(z_2=(720c-256v+1)/3456\); a vertical line is excluded by the constant leading coefficient in \(b\). These slopes are unequal at every admitted rational \(c,v\): at their equality \(L(c,(1008c+1)/256)\) is a rationally irreducible quadratic.

The linked exact certificate proves that neither slope can yield a line \(b=z_i h+\beta\), even with algebraic \(\beta\). At \(z_1\), the substituted constant and linear \(h\) coefficients have degrees three and two in \(\beta\). Eliminate \(\beta\), reduce modulo \(L\) and eliminate \(v\) against \(L\). The resulting univariate \(c\)-numerator has no rational roots: its exact irreducible factor degrees are \(2,34\). At \(z_2\), the \(h^2\) coefficient solves for \(\beta\), since its slope is the derivative of the displayed leading cubic at simple \(z_2\). The \(h^1\)-coefficient then yields in the same way irreducible factor degrees \(2,14\) in \(c\). Neither elimination divides by a coefficient that can vanish in the retained branch. Every reducible plane cubic over the algebraic closure has a linear factor, so \(G_2=0\) is geometrically integral.

On that integral plane cubic the branch at infinity of slope \(z_2\) exists (it is a simple root of the leading homogeneous form). Along it \(G_1\) has leading \(h^4\) coefficient equal to the degree-four homogeneous part evaluated at \(z_2\). Its vanishing would give a resultant in \(c\), after eliminating \(v\) against \(L\), with exact irreducible factor degrees \(2,2\). Thus it is nonzero for every admitted rational \(c,v\). The cubic \(G_2=0\) is not contained in \(G_1=0\), so the fibre is finite by Bézout, with \(p,q\) then determined. This closes the whole degree-drop branch without using \(g_0\), or assuming its other infinity branches are smooth.

## 3. Original physical price

The ratio \(l^2/k^3\) has only finitely many values and equals the physical \(\ell^2/\kappa^3\). As in the [fixed-head price ledger](https://github.com/Su-long-ai/math/blob/a59e5a68b40a0f50d2d8ab42e5714edd7d806695/notes/support-nonpure-degree-nine-r3-shape-finite.md#4-real-count-and-limits), this gives the absolute \(M^{o(1)}n^4\) physical eight-root bound with the inherited real root and exact-score gates, even if the original nonzero \(\kappa\) varies. It is not a positive supplier. The remaining index-two generic equations now have \(c h m K L\ne0\); all index one is unaffected.

**Reproducible exact rational certificate:** [a8cd56a7: experiments/check_support_d9_r6_index2_b4_degree_drop.py](https://github.com/Su-long-ai/math/blob/a8cd56a77a7c175ce14bdd342f6b9e163fbe8edf/experiments/check_support_d9_r6_index2_b4_degree_drop.py).

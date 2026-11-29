# A digit-curve refinement using the lattice of the linear moment

This strengthens the generic smooth part of [the nonzero-coefficient digit-box cut](fiber-rank-two-gap-nonzero-coefficient.md). Use the same notation, $U\ge V$, fixed coefficients with $E\ne0$, and $(v,m)\ne(0,0)$. The lines and exceptional $y$ from that note already cost $O_\eta(M^\eta UV)$. For each remaining $y$ the projective curve in the affine hyperplane $L_y=A_1$ is a smooth geometrically integral complete intersection of degree six.

Write $R=\max_i y_i/\gcd(y_1,\ldots,y_4)$. The per-$y$ count improves to
\[
 \ll \log(2M)\left(1+\min\left\{U^{1/6},\frac{U^{3/7}}{R^{2/7}}\right\}\right).
\]
Consequently the total nonzero-coefficient bound can be stated as
\[
 \ll_\eta M^\eta\left(UV+\min\{V^2U^{1/6},\ U^{3/7}V^{12/7}\}\right).
\]
For balanced $U\asymp V$ this is $O_\eta(M^\eta(UV)^{15/14})$. It does not improve the earlier linear-range threshold $U\ge V^{6/5}$.

## The lattice and its coordinates

If there are any integer points, take one as an origin in the affine hyperplane. Differences belong to the kernel lattice of the primitive integral linear form $L_y/g^2$, where $g=\gcd(y_1,\ldots,y_4)$; the gcd of its four coefficients is one. Its covolume in its real three-space is the Euclidean length of the primitive normal vector, hence $\asymp R^2$. Indeed adjoining to a basis of the kernel a vector whose scalar product with this normal is one gives a unimodular four-dimensional basis, whose height perpendicular to the kernel is the reciprocal of the length of the normal.

Take Euclidean successive minima $\lambda_1\le\lambda_2\le\lambda_3$. There is an integral lattice basis with the $i$th basis length $O(\lambda_i)$. One construction chooses nested spans of independent successive-minimum vectors and the saturations in the lattice, and at step $i$ chooses a generator modulo the previous saturated sublattice. Its projection perpendicular to the previous span is no longer than the projection of a successive-minimum vector, and its component in the previous span can be reduced to a centered fundamental parallelotope. Induction gives the asserted fixed-dimensional bound. Minkowski's second theorem gives $\det\Lambda\asymp\lambda_1\lambda_2\lambda_3$; the dual basis then has lengths $O(1/\lambda_i)$ by the cofactor formula. Thus the actual integer box points have integral lattice coordinates bounded by $O(U/\lambda_i)$ in each of the three slots. In particular $\lambda_2\gg R/\sqrt{\lambda_3}$.

Slicing by the third coordinate gives $O(1+U/\lambda_3)$ points on the curve, since each affine plane slice meets it in at most six points and the curve is not contained in any plane. Alternatively, project along the first basis direction to the last two coordinates. Projection fibres are affine lines and meet the curve in at most six points. The image plane curve is integral and has degree at least three, as follows.

## The projected degree is at least three

The center of this projection is a rational point at infinity in the projective three-space of $L_y=A_1$. A complete intersection of type $(2,3)$ has a unique containing quadric (apply its Koszul resolution in degree two). This also shows it is not contained in a plane. If the center lies outside the curve and the image is a conic, its inverse image is a quadric cone with vertex the projection center and contains the space curve, hence must agree with that unique quadric. The unique quadric is either smooth (when $v\ne0$) or a cone whose vertex is affine (when $v=0$), since in centered coordinates its equation is a nondegenerate ternary quadratic form minus $vW^2$. Thus no degree-two image is possible. A line image would put the original curve in a plane and is also impossible.

If the center lies on the curve, then it is a smooth point, and a generic plane through the center cuts the curve there with multiplicity one. The intersection away from the center has degree five, which equals the degree of the image times the generically finite degree of the projection. Hence the degree is five, since the alternative degree-one image is impossible. This proves the required lower bound in either case.

## Point bound and summation

The image integer coordinates are bounded by $O(U/\lambda_2)$, and the [uniform affine-curve theorem](https://arxiv.org/pdf/1904.13109) gives $O((1+U/\lambda_2)^{1/3}\log(2M))$ points on this image. Together with slicing, and $\lambda_2\gg R/\sqrt{\lambda_3}$, this gives an upper bound (up to $O(\log(2M))$) of
\[
  1+\min\left\{\frac{U}{\lambda_3},\left(\frac{U\sqrt{\lambda_3}}R\right)^{1/3}\right\}
 \ll 1+\frac{U^{3/7}}{R^{2/7}} .
\]
The raw degree-six bound in the original box also remains available.

Finally $g^3\mid E$ gives only divisor-many scales $g$. At each such scale and each dyadic primitive range $\max_i y_i/g\asymp R$, the shifted four-cube level for the primitive vector is $E/g^3\ne0$. Choosing its first two coordinates and applying the binary divisor bound gives $O_\eta(M^\eta R^2)$ primitive candidates. Sum the refined bound over these dyadic ranges up to $V$ and the scales; the weighted sum of $R^2/R^{2/7}$ is $O(V^{12/7})$ up to subpower factors, while the additive constant contributes $O_\eta(M^\eta V^2)$. This proves the total stated above.

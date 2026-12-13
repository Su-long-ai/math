# Degree three: a triple plane or a single connected ninth

These are two **supplied surface** payments at the critical height
\(M\le n^{2+o(1)}\), under any fixed positive gap \(T\ge n^{5+\delta}\).
They do not force a surface concentration in the original ledger.
Use the original weights on true scores, the signed coordinates
\(g(x)=x^3+\kappa x\), and one dyadic \(R\le r_H<2R\) throughout, as in
[quadric anchor colours, §§1–2](original-quadric-anchor-colours.md).
Write \(L=n^{o(1)}\), \(Q_0=T/R^2\). Keep the usual bounded exceptional
anchors, repeated raw roots, dependent raw pairs, and singular scores
out of the ledger. A fixed raw value on one level costs \(Ln\) by the
ternary cap; a dependent pair on the whole level costs \(Ln\) by the
nonzero binary score cap. For a rich selected true ternary curve at each
of \(N\) genuine scores \(K\), the transfer gives
\[
   Nrs\ge T/(LR),\quad Nr\le n^3,\quad
   s\ge T/(LRn^3),\quad I\ge Ns/L,\quad
   T/(Ln^4)\le R\le Ln^2 .
\]
Here \(I\) is the number of actual \((H,K)\) incidences, \(r\) bounds the
true words on the selected curve up to \(L\), and the total number of
participating \(H\)'s is at most \(LQ_0\). Every restriction can repeat the
transfer without changing \(T,R\).

For a class-three surface, let \(v_i\) denote its multiplicity at
the head's fixed Fermat boundary \(E_i\). The movable geometric
degree per component is \(3(d-v_i)/b_i\), where \(b_i\) is the degree
of its Stein cover. The component types considered here are the smooth
planes, connected sextics and connected ninths, also allowing a
quadratic cover by planes in the mixed incidence case. This is the
same setup as the
[bounded divisor calculation](original-bounded-four-head-surface-divisor.md).
We use the boundary relation \(d\ge\sum_i v_i\) and the homogeneous
coordinate forms for \(E_i\).

## 1. A head with three conjugate planes

Such a head has \(v_i=0\). Write \(x=x_i\) and \(Y\) for the other
coordinates. Its boundary is independent of \(x\); geometric monodromy
fixes its finite support on the fixed Fermat curve, so each of the
three conjugate planes has the same boundary divisor. A linear form
restricted to that Fermat curve is injectively determined projectively
by its full zero divisor. It follows that each plane has an equation
\(\ell(Y)-a_j(x)=0\) with the same nonzero direction. The boundary
divisor and the resulting direction are rational: the whole divisor
is rational and equals three times one divisor, and a direction on
this curve is determined by that divisor. Normalize the first nonzero
entry of \(\ell\) to one.

The product of the three plane equations, as an equation on the
generic ternary-score cubic, cuts the same divisor as the restricted
global form \(P\). Their homogeneous equations of degree three
therefore agree up to scale and an ambient cubic multiple. Their
leading parts in \(Y\) determine both of these scalars: the product's
leading part is \(\ell^3\), not proportional to the Fermat polynomial,
and the leading part of \(P\) in \(Y\) is independent of \(x\).
Thus the two scalars are independent of \(x\). After subtracting a
constant multiple of the ambient cubic, the global row has the form
\[
                       Q_H(x,\ell(Y))=0,\qquad \deg Q_H\le3.          \tag{1}
\]
Indeed the lower coefficients of the normalized product are polynomial
in \(x\), by equality with the lower coefficients of a total-degree
three polynomial (read the coefficient of one fixed active variable
in each \(Y\)-degree). This also explains why one may use ordinary
bounded-degree plane coefficient charts, with no algebraic-function
height assumptions.

If \(\ell\) has only one active coordinate, (1) is a raw-pair
dependency. Otherwise use the
[direction-separated second crossing](original-signed-four-pencils.md#2-affine-hyperplanes-the-direction-separated-crossing),
just as for the
[double plane](original-three-five-divisor-and-double-plane-payment.md#3-a-d2-head-with-two-plane-components).
Its coefficient chart is the image of (1) under
\((x,t)\mapsto(K,t)=(H-g(x),t)\), with bounded degree and a bounded
number of components. The map is finite in the affine chart since
\(x\) satisfies the monic score equation. Constant-head components
charge only a bounded set of actual \(x\)'s. The remaining components
may be viewed via the nonzero resultant of \(K+g(x)-H\) and \(Q_H(x,t)\):
the first is irreducible as a polynomial in \(K,x,t\), and the second
is independent of \(K\). A pair of distinct marked \(K\)'s again has
only \(L\) owners by the nonzero true difference of head scores. For
the repeated-component correction, a nonzero polynomial in \((K,t)\)
remains nonzero after
\((K,t)=(\sum g(Y_j),\ell(Y))\); the two entries are algebraically
independent by the Jacobian test. Thus a repeated physical component
supports only \(O(n^2)\) words, and the refinement by directions has
the same cost as in the double-plane argument.

The required joint ternary bound is
\(\sum_{K,t}r_{K,\ell}(t)^2\le Ln^3\). If all three coefficients
are nonzero, mixed Fourier Hölder reduces this to the unidirectional
ternary sum with both true \(g\)-score and true raw sum prescribed;
the pair-sum product identity and the signed-tail deletion give its
divisor estimate. If exactly two coefficients are active, use the
[true mixed-binary estimate with one spectator, §4](../notes/support-astra63-separable-cubic-mixed-pencil.md).
These are identical to the inputs in the double-plane crossing.
In particular \(N_D r^2\le Ln^3\) in each fixed-direction graph,
and the same summed estimate forces \(T^2\le Ln^{10}\), contrary
to the fixed positive gap.

## 2. One connected ninth, with no triple-plane head

Suppose precisely one head, \(x_0\), is a connected ninth. It has
\(v_0=0\). Each other head has \(v_i\ge1\) since a different
\(v=0\) head in class three would be a connected ninth or a triple
plane. The boundary budget forces all three \(v_i=1\); each is
either a connected sextic or a double plane. The top polynomial is
\(\prod_{i=1}^3x_i\) after scale and modulo the ambient score, since
the three indicated coordinate divisor sections exhaust its class.
Use this exact gauge below.

At a double-plane leaf, the first normal form is \(x_i A_i+t C_i\),
where \(A_i\) is the product of the two other leaf coordinates on
\(E_i\). It has six distinct simple zeros. The ratio \(-C_i/A_i\)
is not constant: if constant, the fixed boundary of the conjugate
pair would be a multiple of this divisor, and so would fail the
even-order divisor condition. As in the
[quadratic Stein argument, §§1–2](../notes/original-quadratic-double-anchor-and-four-head-divisors.md),
the first-normal graph gives a rational nonconstant map from fixed
\(E_i\) to the quadratic Stein base, with actual head function
\(-C_i/A_i\). All poles are simple, so infinity cannot ramify in the
degree-two base map: at any preimage of a ramified base point the
pole order would be divisible by two. If the base has genus zero,
its liftable integer anchors are thus the two-finite-branch
Pell/divisor case of that argument, at most \(L\). If it has genus
one it is a translated isogeny image over \(\mathbb Q\) of the
rank-zero Fermat curve, so has bounded rational torsion and only
boundedly many true anchor values. Higher genus is impossible.
These anchor counts cost \(Ln\) per level even without a stronger
estimate on the exceptional ternary slices. Hence all three leaves
can be taken to be connected sextics.

Normalize the product coefficient to one and complete the three
leaf-pair coefficients by shifts \(\sigma_i\), writing \(X_i=x_i+\sigma_i\).
The resulting unique form is
\[
 P=X_1X_2X_3+\sum_{i=1}^3 d_i X_i^2
      +x_0\sum_{i=1}^3 q_i X_i+\sum_{i=1}^3 v_i' X_i+h(x_0),
          \qquad \deg h\le2.                                        \tag{2}
\]
At head 0, its normalized ternary cubic reads the unchanged colour
\((\sigma_i,d_i)_{i=1}^3\), regardless of the values of \(q_i,v_i'\).
A genuine selected ninth determines its ternary cubic section
projectively modulo score; the product gauge removes that ambiguity.
All coordinates of this colour are read from the surviving mixed
quadratic and diagonal quadratic entries. Thus the single-valued colour
rule of [anchor colours, §2](original-quadric-anchor-colours.md)
applies with \(r_9=M^{1/9}\), giving at most \(LJ_9\) classes on a
substantial stock, where
\[
                       J_9=1+\frac{r_9 n^6}{TR}.                    \tag{3}
\]
This rule needs only the second drawing and its repeated-component
correction, not a mixed coefficient that drifts on head 0. Its
error term relative to \(Ns\) is bounded, after squaring, by
\(L n^2/(Rs)\le Ln^{-\delta}\). Its incidence proof uses only degree
bounds, true nonzero score-difference codegree, and a genuinely
selected single physical curve per \(K\), so applies unchanged
to the degree-nine chart.

Suppose first that \(d_k\ne0\), and take a different leaf \(i\).
At its selected sextic the quadric is uniquely determined up to
scale. Normalize by the surviving \(d_k\). Its other-leaf product
coefficient is \(X_i/d_k\), so the palette (3) gives at most \(LJ_9\)
possible actual \(x_i\)'s for that selected \(K\). This contradicts
\(s\ge T/(LRn^3)\), since the constant term in \(J_9/s\) is at most
\(Ln^{-\delta}\), and the other term is
\(L r_9 n^9/T^2\le L n^{-7/9-2\delta}\).

Assume now all \(d_i=0\). If some \(q_j\ne0\), choose \(i\ne j\)
among the leaves. The same genuine specialized sextic reads the
ratio \(Z=X_i/q_j\) of its other-leaf product coefficient to its
\(x_0X_j\)-coefficient. If all \(q_j=0\) but some \(v_j'\ne0\),
use \(Z=X_i/v_j'\) from the normalized product and the \(X_j\)
coefficient, after centering the surviving leaf coordinates in
the known \(\sigma\)-class. In both cases write \(\alpha_H\) for
the nonzero denominator. Each is a rational of polynomial height:
bounded-degree rational evaluation minors supply a representative
for the full rich class-three surface, and the chosen product
normalization and leaf shifts have polynomial height in that
representative. Remove \(X_i=0\) at cost \(Ln\) per level.

For each fixed colour form the bipartite graph with left vertices
\(H\), right vertices the true selected \(K\)'s (with their determined
\(Z\) after centering), and edge colour \(x=x_i\) such that
\[
                  K=H-g(x),\qquad Z=(x+\sigma_i)/\alpha_H.
\]
Eliminating the two true right marks and middle left scale on a
four-edge walk with endpoint labels \(H,H'\) gives exactly
\[
 \frac{(a+\sigma_i)(b+\sigma_i)}{\alpha_H}
  =\frac{(c+\sigma_i)(d+\sigma_i)}{\alpha_{H'}},\qquad
 g(a)+g(b)-H=g(c)+g(d)-H' ,
\]
with edge colours \(a,c,b,d\) ordered along the walk. This is the
same additive and multiplicative four-walk bound as
[the dependent ninth note, §6](https://github.com/Su-long-ai/math/blob/8783403b93e6ea44b4465759f616ea31ae50745e/notes/support-astra63-dependent-ninth-fibre-cubic-tensors.md#6-an-isolated-top-ruler-and-three-linked-leaf-heads):
polynomial-height rational factorization and Poisson
hypercontractivity in prime-exponent characters bound the actual
walk count by \(Ln^2 q\) for \(q\) left labels, using the true
score Fourier coordinate at the same time. No freeness of
multiplicative scale values is required, and repeated walks are
included. A left starting vertex and four colours determine
at most one actual walk. For a class with \(I_0\) incidences
and \(v\) right nodes the walk lower bound is \(I_0^4/(qv^2)\)
by two Cauchy inequalities, even without pruning:
for its adjacency matrix \(A\), use
\(\mathbf 1^\top(AA^\top)^2\mathbf 1\ge
 (\mathbf 1^\top AA^\top\mathbf 1)^2/q\ge I_0^4/(qv^2)\).
Thus \(I_0\le L\sqrt{nqv}\). Sum over at most \(LJ_9\) classes;
each \(v\le N\) even though the same selected \(K\) can occur
in several classes, and the left labels partition. Therefore
\[
        \frac{(Ns)^2}{NQ_0}\le LnJ_9 .
\]
The transfer at the selected sextic leaf instead gives
\( (Ns)^2/(NQ_0)\ge T/(L M^{1/6}n^3)\). Its exponent is at least
\(5/3+\delta-o(1)\), while the upper right exponent is at most
\(\max(1,11/9-2\delta)+o(1)\). This is the required contradiction.

Finally if every \(q_i,v_i'\) also vanishes, fix \(x_0,H\).
The product \(X_1X_2X_3\) is then prescribed. For a nonzero
product the ordinary divisor bound after clearing the common
polynomial-height denominators gives \(L\) choices. A zero
product fixes one leaf raw value, and for all its other roots
combined costs \(Ln\) per level by the fixed-head ternary estimate.
This pays the last case.

No finite computation or statement about a general input's real
surface supply is used in this checkpoint.

# A true anchor gives a sextic menu for all rational cubic bisections

This complements the [infinite fixed-score three-place family](support-nonpure-two-sheet-physical-poles.md#6-sharpness-infinitely-many-different-three-place-plane-bisections-at-one-score): requiring a chart to pass through one full **actual** triple shrinks that infinite algebraic family to at most six candidates per physical axis. It applies to geometrically rational bisections of physical degree three, not all bisections.

Keep the smooth retained non-pure surface \(S:f(X)+f(Y)=h(z)=f(z)+k\) with \(f(U)=U^3+\kappa U,\ \kappa\ne0,\ h\) irreducible. By the [exact projection spectrum](support-nonpure-bisection-projection-spectrum.md), every geometrically rational degree-three bisection of this axis over \(\mathbb Q\) has \(s=X+Y=\ell(z)\), with \(\ell\) affine linear: the formula \(3(d-I)=3\) forces \(d=1,I=0\), since \(I=1\) would force \(\deg A\ge3\). Thus if \(\ell(z)=cz+b\), its curve is the integral plane section \(X+Y=cz+bW\) in homogeneous coordinates.

## 1. All such sections are tangents to the actual diagonal cubic

The section is singular as a plane cubic of geometric genus zero. Its unique geometric singular point is rational (the arithmetic genus is one, so more than one singularity is impossible). Moreover it is affine. If the slope \(c\) of \(\ell\) is nonzero, its three boundary intersections are distinct: there is \(O=[1:-1:0:0]\), and the other two are determined by \(v+w=c,\ v^3+w^3=1\) in the chart \(z=1\), with discriminant \((4-c^3)/(3c)\ne0\). Here \(c^3=4\) is impossible over \(\mathbb Q\). Reduced boundary intersection implies smoothness at those points. If \(c=0\) the only boundary point is \(O\) and is smooth on the plane cubic since its plane \(X+Y=\ell W\) is distinct from the tangent plane \(X+Y=0\) to \(S\) there; the latter plane gives no retained bisection.

At the affine singular point the plane equation implies \(f'(X)=f'(Y)\), hence \(X=\pm Y\). The minus case gives \(h(z)=0\) with rational \(z\), impossible. Thus the singular point is \((u,u,v)\) over the smooth plane cubic
\[
 \mathcal D:\quad 2f(u)=f(v)+k .
\]
Its tangent plane to \(S\), restricted to the diagonal plane \(X=Y\), is exactly the tangent line to \(\mathcal D\) at \((u,v)\). The smoothness of \(\mathcal D\) follows from the same critical values \(k\notin\{\pm a,\pm3a\}\) as for \(S\), and smooth infinity. Conversely an affine rational diagonal point supplies a tangent plane containing \(O\); if this intersects \(S\) geometrically integrally and has nonconstant \(z\), the resulting plane section is a rational bisection. The exceptional vertical tangent plane and reducible intersections are discarded, not counted as bisections.

## 2. Six candidates and a bounded-height algebraic test

An actual affine triple \(R=(X_0,Y_0,z_0)\) sets \(k=f(X_0)+f(Y_0)-f(z_0)\) and projects to \(q=((X_0+Y_0)/2,z_0)\) in the diagonal plane. A rational degree-three bisection through \(R\) corresponds to a tangent of \(\mathcal D\) through \(q\). The points of tangency lie on the polar
\[
 q_u\,\partial_u F+q_v\,\partial_v F+\partial_W F=0,\qquad
 F(u,v,W)=2u^3-v^3+\kappa(2u-v)W^2-kW^3.
\]
This polar conic is nonzero (its \(uW\) coefficient is \(4\kappa\ne0\)), so it meets the smooth cubic in at most six geometric points; they yield at most six planes. This argument needs no rational points supplied in advance besides the true affine anchor \(R\).

One can encode the menu in one explicit homogeneous sextic, useful for exact modular tests. Let \(s=(X_0+Y_0)/2,\ w=(X_0-Y_0)/2,\ q=z_0\), and parametrize a line through \((s,q)\) by \(u=s+\lambda U,\ v=q+\lambda V\), with direction \([U:V]\). Its intersection cubic has coefficients in descending powers of \(\lambda\)
\[
 A=2U^3-V^3,\quad B=6sU^2-3qV^2,\quad
 C=2f'(s)U-f'(q)V,\quad D=-6s w^2 .
\]
The constant formula here uses the **exact actual score** \(k=2f(s)+6sw^2-f(q)\), not an independent diagonal-point parameter. The binary sextic
\[
          \Delta(U,V)=B^2C^2-4AC^3-4B^3D-27A^2D^2+18ABCD
\]
vanishes exactly on geometrically tangent directions, including tangent intersections at infinity when applicable. It is not identically zero, by the preceding polar conic argument. A rational candidate direction can be recovered by finding rational roots of this single polynomial, with \([0:1]\) checked separately and \([1:0]\) discarded as a constant-\(z\) plane. For a rational line with nonzero discriminant no tangent plane is possible; conversely a rational candidate must still pass the geometric integrality and nonvertical checks of §1. For integer actual coordinates and polynomial-height \(\kappa\), bounded-degree rational-root bounds give polynomial height for the line coefficients, uniformly in the anchor; the fixed direction at infinity poses no height issue. This is a local menu bound, not an assertion that a majority of true triples lack a rational root of \(\Delta\).

## 3. An original sharp-scale anchored count

The previously classified one-place curves can be removed using the [original one-place record cut](one-place-triple-surface-record-cut.md). All other degree-three geometrically rational bisections have at least three physical boundary places. By the [height-free multipole bound](height-free-multipole-rational-curve-count.md), for any true first triple \(R\), there are only \(O_\eta(M^\eta)\) choices of a second true triple on any retained degree-three rational bisection through it, even when the axis and curve are adaptive (at most eighteen curves, three choices of axis). Thus across all exact scores the number of ordered pairs of such true triples sharing a retained cubic bisection is \(O_\eta(M^\eta n^3)\), the sixth-moment sharp scale. This conclusion does not state that all sixth collisions share a bisection, nor does it furnish the original eighth-moment inverse.

[Exact regression](../experiments/check_support_anchored_tangent_bisections.py) checks the actual-score expansion and an honest integral-chart anchor with a repeated tangent intersection.

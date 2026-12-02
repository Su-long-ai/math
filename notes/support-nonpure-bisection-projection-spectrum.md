# Exact physical projection degrees of a non-pure bisection

Work on the smooth retained symmetric cubic surface
\[
 S:\quad f(X)+f(Y)+f(Z')=k,\qquad f(T)=T^3+\kappa T,\quad
 \kappa\ne0,\quad Z'=-z,
\]
with \(h(z)=f(z)+k\) irreducible over \(\mathbb Q\). As usual use physical projective coordinates \([X:Y:Z':W]\). Let \(C/\mathbb Q\) be a geometrically integral curve, not necessarily rational, with degree two over the \(z\)-axis. The [rational-section theorem](support-nonpure-cubic-pencil-sections.md) forces the trace of its affine point over \(\mathbb Q(z)\) to vanish. Thus its deck involution swaps \(X,Y\) and
\[
 s=X+Y=A(z)/B(z),\quad \gcd(A,B)=1,\quad
 v=X-Y,\quad v^2=D=\frac{4h-s^3-4\kappa s}{3s}.
\]
The extension over \(\overline{\mathbb Q}(z)\) is still quadratic. All pole counts below are geometric and count multiplicity.

## 1. Exact degree and the two other projections

Write \(a=\deg A\), \(b=\deg B\), \(u=a-b\), \(d=\max(a,b+1)\), and \(I=\mathbf 1_{h\mid A}\). Then
\[
                    \deg C=3(d-I).                    \tag{1}
\]
The degree of each other physical projection \(X,Y\) equals \(\deg C\), with the sole exception \(u=1\) and leading coefficient \(s/z=1\) at \(z=\infty\). In this exceptional case both degrees equal \(\deg C-1\).

To prove this, compute the pole divisor on the normalization using \(X=(s+v)/2,\ Y=(s-v)/2\).

* At a finite pole of \(s\) of order \(j\), \(D/s^2\) tends to \(-1/3\), so both geometric lifted places have \(X,Y\) poles of order \(j\). There is no leading cancellation in either coordinate, since \(\sqrt{-1/3}\ne\pm1\). The total contribution is \(2b\).
* At a finite zero of \(s\) of order \(j\), a zero not belonging to \(h\) gives a pole of \(D\) of order \(j\). A zero belonging to \(h\) gives a pole of order \(j-1\) if \(j>1\), and no pole at \(j=1\), since the roots of \(h\) are simple. The degree of the pullback of one base place is two, which cancels the factor one-half on passage from \(D\) to \(v\). Both coordinates have the same poles, as \(s\) is regular. Since \(h\) is irreducible and \(A\) is rational, the total finite contribution here is \(a-3I\). There are no other finite poles.
* At infinity, if \(u\ge2\), \(s^2\) dominates in \(D\) and each of \(X,Y\) has total pole order \(2u\), without leading cancellation. If \(u\le0\), \(h/s\) dominates, giving each order \(3-u\) in total. In both cases this also exceeds the total order \(2\) of \(z\). If \(u=1\) and \(c\) is the leading coefficient \(s/z\), \(D/z^2\) tends to \((4/c-c^2)/3\ne0\), since \(4\) is not a rational cube. Infinity splits into two geometric places. Its joint pole sum is \(2\) regardless, because \(z\) always has order \(1\) at both. The respective leading terms of \(X,Y\) can cancel only when \((4/c-c^2)/3=c^2\), equivalently \(c^3=1\); over \(\mathbb Q\), \(c=1\). Then exactly one of the two places cancels for each of \(X,Y\), on opposite places, making each individual total \(1\) instead of \(2\).

The joint pole divisor is the pullback of the physical hyperplane \(W=0\) by the normalization map, so its degree is \(\deg C\). Adding the totals gives
\[
        2b+a-3I+\max(2,2u,3-u)=3\max(a,b+1)-3I,
\]
as claimed. This also proves the projected degree claims. In particular one bisection's other degrees are always \(0\) or \(2\pmod3\); they can never be \(4\). Combining (1) with [the bounded-pole argument](support-nonpure-two-sheet-physical-poles.md#4-the-number-of-joint-places-controls-the-degree-without-a-degree-hypothesis) improves the geometrically rational estimate to \(\deg C\le6J+33\) for \(J\) joint places. No degree assertion here requires irreducibility of the second Galois cubic \(G\).

## 2. Bisections along two physical axes

If one other physical projection also has degree two, §1 gives \(\deg C=3\) and forces slope \(c=1\). By (1), \(d-I=1\); the case \(I=1\) is impossible because \(a\ge3\) would force \(d-I\ge2\). Thus \(d=1\), \(B\) is constant, and \(s=z+\beta\). Equivalently, \(C\) is the constant-total-sum plane section
\[
                            X+Y+Z'=\beta W .
\]
Here is a second argument that identifies the plane without a rational expression for \(s\). Trace zero applies in each physical pencil by coordinate symmetry, so invariance under the two respective swaps generates the full coordinate \(S_3\). It follows that all three physical projection degrees are two. At each joint pole the maximal polar order is attained by at least two coordinates, because the leading cube could not otherwise cancel in \(\sum f=k\). Hence twice the physical curve degree is at most \(2+2+2=6\). On the smooth retained surface the preceding Picard computation gives \(\operatorname{Pic}(\overline S)^{G_{\mathbb Q}}\otimes\mathbb Q=\mathbb Q H\) for the hyperplane class \(H\). A curve defined over \(\mathbb Q\) has class \((\deg C/3)H\), and its intersection with a geometric line is an integer. Consequently its degree is a positive multiple of three, and degree three gives the hyperplane class itself (the geometric Picard group is torsion-free). A stable plane has a defining linear form fixed in projective dual space by \(S_3\). There is no sign subrepresentation in the dual permutation action on \(X,Y,Z',W\), so the coefficients of \(X,Y,Z'\) are equal. The boundary plane itself has no nonconstant affine projection, leaving the plane displayed above.

Such a geometrically integral plane section is geometrically rational **if and only if**
\[
                            k=3 f(\beta/3).              \tag{2}
\]
At infinity the plane cuts the Fermat boundary in three distinct points: on the line \(X+Y+Z'=0\), the cubic is \(3XYZ'\), with three simple zeros, so the section is smooth at the boundary. At any affine singular point, the three partial derivatives of \(f\) must agree. Thus its coordinates are choices of \(+r,-r\) for one \(r\) (this is true over the algebraic closure). If the signs are mixed, the sum is \(\beta=\pm r\), and then \(k=f(\beta)\), contradicting irreducibility of \(h\) because \(-\beta\) would be a rational root. If they are all the same, the coordinates are \(\beta/3\) and (2) is necessary. An integral smooth plane cubic has genus one, so this proves the necessity for a rational section curve.

Conversely, under (2), write \(r=\beta/3\), \(X=r+x,\ Y=r+y,\ Z'=r+z'\) in the affine chart and translate homogeneously. Then \(x+y+z'=0\), and the plane section reduces to the homogeneous equation
\[
     xyz'+rW(x^2+y^2+z'^2)=0,\qquad z'=-x-y.
\]
Here \(r\ne0\), as otherwise \(k=0\). The two binary forms multiplying \(1\) and \(W\) are coprime, so this polynomial is geometrically irreducible by linearity in \(W\). It is singular at the rational equal-coordinate point, hence geometrically rational. Each physical degree is two: holding one coordinate fixed gives the sum of the other pair and at most a quadratic for them; their interchanging transposition is nontrivial, so the degree cannot be one. For example \(\kappa=1,k=6,\beta=3\) gives the smooth retained surface and
\[
 z=\frac{5+3t^2}{1-t^2},\qquad
 X=\frac{t^2-t+4}{1-t},\qquad Y=\frac{t^2+t+4}{1+t}.
\]
All three projections really have degree two, with the cancellation at different infinity lifts indicated in §1.

## 3. Absolute actual-record cutoff

All the geometrically rational two-axis bisections across **all** retained exact scores, not a supplied curve menu, satisfy the nonzero score-free cubic
\[
        9(X^3+Y^3+Z'^3)-(X+Y+Z')^3=0.                    \tag{3}
\]
This is (2) after subtracting the identical linear terms. It costs \(O(n^2)\) when the three true signed coordinates are exposed first in their prescribed \(n\)-sets. Choose any suitable three of the other five true roots and leave an opposite-sign pair; the fixed nonzero score difference has divisor-many solutions, while the off-diagonal zero difference has the definite Eisenstein norm bound. This is the original [three-anchor completion](one-place-triple-surface-record-cut.md#2-the-original-unnormalized-record-bound), and gives \(O_\eta(M^\eta n^5)\). The separately payable reducible or singular strata remain excluded as before.

This does not pay the whole one-axis bisection family, nor the genus-one constant-sum sections, nor establish an inverse that forces a two-axis bisection. In particular the [sharp fixed-score one-axis obstruction](support-nonpure-two-sheet-physical-poles.md#6-sharpness-infinitely-many-different-three-place-plane-bisections-at-one-score) concerns a different stratum. The unrestricted scalar octic moment stays open.

[Exact regression](../experiments/check_support_bisection_projection_degrees.py) checks the constant-sum example, score-free factorization, and the degree summation identity.

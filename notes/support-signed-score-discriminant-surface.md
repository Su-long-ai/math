# Every exact early signed-score discriminant is payable at critical raw height

This extends [the actual norm and repeated-root terminal](./support-score-recut-resultant-norm.md) to **all** exact discriminants, including torsion-free polar curves. Fix the actual four-root source \(E\) in a true \(4+4\) cut, and before reading even one target root suppose the exact integer
\(\Delta=\operatorname{disc}(P_E-P_F)\) is given. Here \(P_E,P_F\) are the monic quartics of the actual signed cubic scores at the common integer subtotal, and the discriminant is for their quadratic difference. On the positive one-sign cubic chart, at \(M\le n^{2+o(1)}\) there are \(M^{o(1)}n\) true target rows per fixed forecast. The same proof allows \(M\le n^\gamma\) for any fixed
\[
 \gamma<\left(1/\sqrt{54}+1/4\right)^{-1}.
\]
A per-source early menu \(J\) costs \(M^{o(1)}J n^5\) globally. The degree-\(\le1\) and repeated-root cases were already paid in the linked norm note. **This does not supply a short exact \(\Delta\) menu on an excess stock; unrestricted scalar \(E_8\) is open.**

Use signed raw coordinates \(x_j\) with \(f(x)=x^3+\kappa x\) and signed scores \(z_j=f(x_j)\); there are only the specified \(n\) physical choices in a slot. Fix the actual four distinct real signed source scores \(\alpha_i\) and
\[
 t=\sum_i\alpha_i,\qquad P(X)=\prod_i(X-\alpha_i).
\]
Exclude source rows with any \(\alpha_i\) a critical value of \(f\). There are only \(O(1)\) such raw endpoints, so at most \(O(n^3)\) source rows; the true matching quartets at their own \(t\) are at most \(Ln^2\) by exposing two physical roots and reading the nonzero binary score. Their whole payment is \(Ln^5\), irrespective of the forecasts. The pure critical value 0 is already absent on the strict tail. In the rest \(\Delta\ne0\).

## 1. The score sextic has only six noncanonical boundary points and at most one further correction

Let \(w\) denote the score homogenizing coordinate. In the hyperplane \(\sum z_i=tw\cong\mathbb P^3\), use
\[
 P_h(X)=\prod_i(X-\alpha_i w),\quad Q_h(X)=\prod_i(X-z_i),
 \quad P_h-Q_h=aX^2+bX+c,\quad
 S_\Delta:\ b^2-4ac=\Delta w^6.
\]
This is a sextic. At \(w=0\), put \(x=z_1+z_2,\ A=z_1-z_2,\ B=z_3-z_4\). The boundary equation factors as
\[
 16(e_3^2-4e_2e_4)=(x^2-AB)(x^2+AB)(2x^2-A^2-B^2).
\]
All three conics are smooth. Every pair meets at two tangent points, with no triple intersection: the pairs respectively give \(x=0,AB=0\), \(A=B,x=\pm A\), and \(A=-B,x=\pm A\). These are the six points with two nonzero opposite scores and two zero scores. The surface is smooth at every other boundary point, by the nonzero tangential derivative in the boundary plane.

At one of the six points normalize \(z_1=1,z_2=-1,z_3=z_4=0\), and near it set \(s=z_3+z_4,d=z_3-z_4\); the local parameters of the ambient space are \(s,d,w\). Give them weights \(1,2,1\). The weighted principal part is
\[
                     d^2-4P_h(s/2).
\]
Indeed use \(b^2-4ac=R_h'(s/2)^2-4aR_h(s/2)\), \(R_h=P_h-Q_h\). At \(s/2\), \(Q_h\) has leading \(d^2/4\) in these weights (the other two factors have product \(-1\)); its derivative has weight at least five and \(P_h'\) has weight three. Also \(a=1+\) higher weight. Thus the weighted blowup \((1,2,1)\) resolves each point, with smooth elliptic exceptional curve the double cover of the squarefree binary quartic \(P_h(s/2)\). It avoids the singular point of \(\mathbb P(1,2,1)\), by its equation. The discrepancy is \(1+2+1-1-4=-1\), and \(w\) has exceptional order one.

For the affine singularities put \(w=1\), \(R=P-Q\) and let \(B_R(r,s)=2ars+b(r+s)+2c\). At any critical point of the discriminant on \(\sum z_i=t\), vary two **distinct** roots in opposite directions. The differential of \(R\) is a nonzero constant times the monic quadratic of the *other* two roots; differentiating the discriminant gives
\[
                    B_R(z_k,z_l)=0
\]
on each such complement. This is the literal differential: on a variation \(R\mapsto R+\epsilon(X-z_k)(X-z_l)\) the derivative is \(-2B_R(z_k,z_l)\).

* All distinct scores: the symmetric coefficient map is étale (Vandermonde), and the only affine critical point of \(b^2-4ac\) in coefficient space is \(a=b=c=0\), not on \(\Delta\ne0\).
* Exactly one double root \(r,r,s,u\): varying \(s,u\) forces \(R(r)=0\), and varying \(r,s\) forces \(B_R(r,u)=0\), hence \(R'(r)=0\). This contradicts \(\Delta\ne0\).
* Two distinct double roots \(r,r,s,s\): \(B_R(r,s)=0\) and \(B_R(r,s)^2-4R(r)R(s)=\Delta(r-s)^2\) imply \(R(r)R(s)\ne0\). Splitting each pair by opposite small gaps \(d,e\) makes the discriminant have nondegenerate transverse quadratic coefficients \(-4R(s)d^2,-4R(r)e^2\), with no cross term (the two quartic factors depend separately on gap squares). On the one-dimensional double-double locus \(r+s=t/2\), its discriminant function is nonconstant: after centering \(Q(Y)=(Y^2-z^2)^2\) its leading discriminant term is \(8z^6\). Thus each critical surface singularity here is Du Val \(A_k\), by the splitting lemma.
* One triple root \(r,r,r,s\), \(s\ne r\): \(P(r)=R(r)=0\), hence \(R'(r)=P'(r)\ne0\), \(B_R(r,s)=R'(r)(s-r)\ne0\). A zero-sum triple perturbation has nondegenerate quadratic form \(e_2\) in its two free internal deviations, multiplied in the discriminant by the nonzero \(2 B_R(r,s)\). The restricted triple critical function as \(r\) varies with \(s=t-3r\) has leading term \(-8r^6\). The splitting lemma again gives only Du Val \(A_k\).
* All four roots equal \(r=t/4\): write \(P(Y+r)=Y^4+a_0Y^2+b_0Y+c_0\), with \(a_0=-\frac12\sum(\alpha_i-r)^2<0\). In the three score deviations of sum zero, the discriminant minus its central value equals
\[
 4c_0 e_2+2b_0e_3+4a_0e_4+e_3^2-4e_2e_4 .
\]
If \(c_0\ne0\), the nondegenerate quadratic term is a node. Otherwise \(b_0=P'(r)\ne0\), and \(e_3\) is minus a product of three independent pair-sum linear forms. The ordinary blowup has reduced exceptional triangle. At each triangle corner the deviations in its direction are \((z,-z,-z,z)\) up to permutation, so \(e_4\ne0\); the \(4a_0e_4\) term gives a nonzero radial derivative on the strict transform. The blowup is smooth, with discrepancy \(2-3=-1\) along the three exceptional lines. This is at most one extra affine noncanonical point.

The singular set is finite, so the projective sextic is reduced and geometrically integral (distinct hypersurface components would meet along a curve). Its dualizing canonical class is \(2H\). Resolve the canonical singularities crepantly. If \(D_\infty\) is the strict boundary and \(E_{\rm aff}\) the exceptional divisor of the possible one ordinary triple point, then
\[
                      K_{\widetilde S_\Delta}\sim \pi^*H+D_\infty-E_{\rm aff}.
\]
If the affine correction is absent this is big. Otherwise hyperplanes through its original point give the moving class \(\pi^*H-E_{\rm aff}\), which is big: projection from this multiplicity-three point on an integral sextic is generically finite of degree three onto the plane. It has no residual basepoint at that blowup (the linear system generates the maximal ideal), and the curve of boundary extractions is disjoint from that affine point. In either case the resolved score surface is of general type.

## 2. The actual raw lift is a geometrically integral surface of degree 54

The degree-three score map \(z_i=f(x_i)\) is finite and dominant on the inverse image of \(S_\Delta\), with generically separable fibres. We check irreducibility rather than assuming all raw lifts stay in one component. Slice at a **generic** signed score \(v\) of one true target position. Work over the algebraic closure of the parameter field in \(v\). Let \(h=P(v)\ne0\); after the shift \(Y=z-v\), write
\(P(v+Y)=Y^4+A_3Y^3+A_2Y^2+A_1Y+h\). At a target with the first score \(v\), \(R(v+Y)=aY^2+\beta Y+h\), \(a=(\beta^2-\Delta)/(4h)\). The other three actual scores are roots of the cubic in \(Y\)
\[
 C_\beta(Y)=Y^3+A_3Y^2+
                 \left(A_2-\frac{\beta^2-\Delta}{4h}\right)Y+A_1-\beta .
\]
Its root curve is the polar quartic \(y^2=4P(v)P(z)+\Delta(z-v)^2\), where \(\beta=(y-2h)/(z-v)\). For this **fixed** \(\Delta\ne0\), it is generically smooth of genus one and generically has \(j\ne0\). Indeed take \(v\to\alpha\), a known simple real root with \(c^2=P'(\alpha)^2\ne\Delta\); such a root exists since the derivative magnitude at the smallest root is strictly larger than at the next root. Write \(v=\alpha+\epsilon\). The two short roots \(z=\alpha+\epsilon u\) have limiting quadratic \(\Delta(u-1)^2+4c^2u\) with distinct roots. The other two, on scale \(\epsilon^{-1/2}\), have opposite nonzero limiting values from \(4c\lambda^2+\Delta=0\). All four are simple and their cross ratio tends to \(0,1\), or \(\infty\) (one convention gives order \(\epsilon^{3/2}\)), giving a pole of \(j\).

The parameter \(\beta\) on this genus-one curve has three simple poles: the two points at \(z=\infty\), and the minus-sign point \(z=v,y=-2h\); the plus-sign point is regular. Thus the cubic is an irreducible degree-three function field extension, unramified over \(\beta=\infty\). Its normal closure has group \(S_3\): the transitive alternative \(C_3\) would give an order-three automorphism with ramification fixed points on the genus-one curve (Riemann–Hurwitz), forcing \(j=0\). The ordered score map has exactly two simple long poles and one finite score, equal to \(v\), above the infinity directions; all three choices of the short slot occur by the \(S_3\) action. This remains unramified over infinity on the ordered score cover.

* For the pure cubic, adjoining three raw cube roots has degree \(3^3\). At each infinity choice the Kummer valuation row is the pair of unit pole orders with the short slot zero (generic \(v\ne0\)); the three such rows have determinant of absolute value 2, invertible modulo 3.
* For a nonpure cubic, each individual inverse has geometric degree three by a simple pole of its true signed score, which excludes a rational root over the ordered score field. It owns a **private** tame transposition at an ordinary occurrence \(z=\gamma\) of a true cubic critical value. To check privacy for this same \(\Delta\), a second critical score \(\gamma'\) restricts the two remaining scores to fixed sum and variable product \(p_0\). The discriminant on this line is genuinely quadratic in \(p_0\) with leading \((\gamma-\gamma')^2\) if the two values differ, and affine nonconstant with slope \(4P(\gamma)\) if they coincide. Our source gate makes the latter nonzero. A repeated pair with one separately fixed value \(\gamma\) instead has leading discriminant \(4r^6\) in the variable repeated score (asymptotic ratios \(0,1,1,-2\)). All these events thus occur for only finitely many \(v\) at the given \(\Delta\). Also \(4P(v)P(\gamma)+\Delta(\gamma-v)^2\) is a nonzero polynomial in \(v\), so the polar value at \(z=\gamma\) is generically not a branch. The cubic \(C_\beta\) has three distinct roots there and its partial derivative in \(\beta\) at this score is nonzero by the nonzero polar value; \(z-\gamma\) is a local uniformizer on the ordered cover. In the joint raw splitting extension, tame inertia is a transposition in just this factor and identity in the other two. Conjugating it using the surjective projections to each \(S_3\) gives the full \(S_3^3\). The actual one-root-per-coordinate lift therefore has degree \(3^3\).

These are geometric proofs at the generic \(v\) for **each fixed nonzero** \(\Delta\). Passing to a generic first raw coordinate \(x\), \(v=f(x)\), preserves the geometrically integral generic fibre. Every two-dimensional raw component must dominate the first score (the finite score map sends its image to the integral score surface), so the full affine raw surface is geometrically integral. Its projective closure is the complete intersection of degrees \(3,18\): pullback in the raw projective coordinates via \((x_i,w)\mapsto(f_h(x_i,w),w^3)\), and at infinity the finite coordinatewise cubing map pulls back the score boundary curve to a curve, not an extra surface. Generic reducedness follows from the monic finite separable raw cover. Thus the degree is exactly \(54\).

## 3. Arithmetic on the actual raw surface

A smooth projective model of the raw surface is of general type, by pullback of pluricanonical forms along its generically finite dominant map to the resolved score surface. It has only boundedly many integral curves of degree at most 3 in the original raw embedding. Otherwise a positive-dimensional family of such distinct curves dominates this irreducible surface. After slicing the family to a curve and resolving the normalized universal family and its image, this would give a generically finite dominant map from a surface fibred in curves whose normalizations have genus at most one (generic plane projection of a degree-\(\le3\) curve). The source of this map has Kodaira dimension at most one: restrictions of every pluricanonical system to a general fibre have dimension at most one as vector spaces, so every pluricanonical map is constant on that fibre. This contradicts pullback of a big canonical divisor. Boundedness is uniform in the fixed-degree family via the bounded Hilbert/Chow schemes of integral curves of degrees \(1,2,3\), with uniformly finite geometric fibres on the good stratum. Nonreduced directions do not count as distinct curves.

Each of these finitely many curves costs \(O(n)\) actual rows: choose one nonconstant raw coordinate on the curve and use its degree to bound the number above each possible integer root; there are only \(n\) such roots. For the other actual raw rows use [Verzobio, *Counting Rational Points on Smooth Hypersurfaces with High Degree*, Lemma 2.2](https://academic.oup.com/imrn/article-pdf/2025/16/rnaf249/63999044/rnaf249.pdf#page=5), the coefficient-uniform Salberger affine **surface** estimate (the raw compactification need not itself be smooth). With \(D=54\), cutting out all degree-\(\le3\) curves, it gives
\[
          O_\epsilon(M^{2/\sqrt{54}+\epsilon}
                      +M^{1/\sqrt{54}+1/4+\epsilon}).
\]
This is \(o(n)\) in the claimed critical range with slack. That proves the uniform \(Ln\) actual fibre bound per source. As a weaker direct use, [CCDN, Theorem 3](https://arxiv.org/pdf/1904.13109) on the generic fixed-first-raw-coordinate curve gives \(O(M^{1/54}\log M)\) per such first coordinate: its degree-\((3,18)\) projective intersection has just finitely many points at infinity and is reduced. The surface argument above removes this \(M^{1/54}\) loss and does not charge one independent first coordinate per target.

The exact gate at \(\Delta=0\) still uses the four-root elliptic two-torsion argument of the earlier norm note. The new result uses no rational torsion for \(\Delta\ne0\); it includes the genuinely torsion-free pure-cubic fixture there. [Symbolic regression](../experiments/check_support_score_discriminant_surface.py) checks the full three-conic boundary and the general weighted principal part at all symmetric infinity points. The remaining obstruction is **supplying the early discriminant value(s) on sufficient actual excess stock**, not recovering integer targets once it is known.

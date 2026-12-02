# Non-pure bounded two-value capture for exact rooted switches

Fix a true normalized actual source \(X\) and a nonzero exact native level \(t\), with \(f(T)=T^3+\kappa T,\ \kappa\ne0\). For a true oriented row \((X,Y,A,B)\), put \(h=Y-X\ne0\), \(\alpha=(A-B)/h\ne0,\ L=(B-X)/h\), and
\[
  C=2\alpha L+\alpha^2-1,\qquad
  D=3\alpha L^2+3\alpha^2L+\alpha^3-1.
\]
In this note \(C,D\) are the **normalized shape coefficients** \(A_1,A_2\), not the unscaled physical moments; the latter are \(h^2C,h^3D\). The exact switch between physical variables \(W,W'\) is
\[
 D(W'-W)^3 +3C W(W'-W)^2+
        (\alpha-1)(3W^2+\kappa)(W'-W) =t
\]
by the [true switch expansion](support-b04-leading-discriminant-moment-bridge.md).

**Proposition.** Prescribe algebraic \(b,b'\) as candidate physical switch endpoints, with at least one nonrational. Then there are \(O(1)\) true rooted rows \((X,Y,A,B)\) at this \(t\) whose exact switch correspondence contains \((b,b')\). In fact at most twelve such ordered rows suffice. No condition that the pair itself be a ramification point, a real pair, or of bounded field degree is needed. The statement also applies in reverse with actual root \(Y\) and signed level \(-t\). Nothing here asserts a bound of this kind if both prescribed test endpoints are rational.

## 1. Two conjugate linear planes in the actual shape coordinates

If \(b=b'\) the exact score \(t\ne0\) makes the test impossible. Otherwise put \(d=b'-b\ne0\). The incidence equation is a linear equation in the *three rational shape coordinates* \((\alpha,C,D)\):
\[
         (3b^2+\kappa)d(\alpha-1)+3bd^2 C+d^3D=t. 
\]
Suppose all three displayed coefficients are rational. Then \(d^3\) and \(bd^2\) are rational, hence \(b/d\) is rational, and
\[
 (3b^2+\kappa)d=3(b/d)^2d^3+\kappa d
\]
forces \(d\) rational since \(\kappa\ne0\). Thus both \(b,b'\) are rational, contrary to the hypothesis. There is consequently a Galois conjugate equation differing from the first; with \(\alpha-1,C,D\) used as coordinates, their common nonzero right-hand side \(t\) prevents a nontrivial proportional scaling. The two conjugate affine hyperplanes are distinct. Every rational actual shape satisfying the first must satisfy the second. Their intersection is either empty or contained in an affine line in the shape coordinates. This uses only algebraicity of \(b,b'\) (the finitely generated extension they span is a number field); no new field degree is counted.

## 2. The genuine cubic shape surface contains no such line

Write \(\ell=L+\alpha/2\). Then
\[
            C+1=2\alpha\ell,\qquad
            D+1=3\alpha\ell^2+\alpha^3/4,
\]
hence the possible shapes satisfy
\[
                 4\alpha(D+1)-3(C+1)^2-\alpha^4=0.
\]
No affine line contained in this surface has \(\alpha\ne0\) somewhere. Indeed along an affine line the coefficient of its fourth parameter power is minus the fourth power of the slope of \(\alpha\), so \(\alpha\) must be constant. With constant nonzero \(\alpha\), the second parameter coefficient forces \(C\) constant, and the first then forces \(D\) constant. A line entirely in the excluded divisor \(\alpha=0\) cannot contain an actual shape. Thus the pertinent affine line meets the surface in at most four points. Each \((\alpha,C,D)\) fixes \(L\) since \(\alpha\ne0\). The actual \(h\) satisfies
\[
        Dh^3+3CXh^2+(\alpha-1)(3X^2+\kappa)h=t .
\]
The polynomial after subtracting \(t\) is not identically zero, so there are at most three choices of \(h\), each determining the actual ordered roots \(Y=X+h,\ B=X+Lh,\ A=X+(L+\alpha)h\). This proves the bound.

This is a **two-prescribed-value** rooted constraint. By itself it does not give a subpower count from only one supplied branch target, nor prove a target value on an unexposed edge belongs to a short prefix-dependent list. In the pure case the same hyperplane argument only fails when \(d^3\) and \(b/d\) are rational; \(\kappa\ne0\) is essential to removing those nonrational shared-scaling exceptions.

[Exact regression](../experiments/check_support_nonpure_two_value_capture.py) checks the true shape elimination and its line-leading coefficients. No claim on the main scalar bound is made.

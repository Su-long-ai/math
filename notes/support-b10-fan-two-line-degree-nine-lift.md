# Two genuine lower affine lines: exact degree-nine remaining lift

This sharpens the two-line branch of the [actual fan class decomposition](support-b10-fan-multiquadratic-line-reduction.md). It applies after obtaining two **literal** affine lines on the two lower physical columns of the same fixed top/hub fan. An arbitrary affine line in one column is not covered. For two cubic or mixed cubic/quadratic axis polynomials there is no hidden degree-three or degree-six rational lift; the surviving actual curve has exact degree nine. It can be paid when its actual fan is larger than \(M^{1/9}\) by a fixed power, not for arbitrarily small but polynomial fan size.

## 1. The exact horizontal plane curve comes before lifting \(z\)

Parametrize the two actual lower lines by
\[
 (x_i,y_i)=(a_i t_i+u_i,\ b_i t_i+v_i),\qquad
 G_i(t_i)=f(a_i t_i+u_i)-f(b_i t_i+v_i),\qquad i=1,2.
\]
Here \(a_i,b_i\) are primitive integer direction coefficients, and \(u_i,v_i\) a literal integral point on the line. They can be recovered from two actual points and the gcd. Every actual row then has integer \(t_i\) of height \(O_P(M)\): on the line subtract the actual origin and use coprimality of the two direction coefficients. Either zero direction coefficient would fix one literal slot in all rows, which is only divisor-many by the actual fan one-slot bound. Thus assume \(a_i b_i\ne0\).

The exact common-hub equations are \(G_i(t_i)=\varepsilon f(z)+C_i\), with \(C_i\) constant in this fan, and \(\ell=C_1-C_2\ne0\). The horizontal plane equation is
\[
             H:\quad G_1(t_1)-G_2(t_2)=\ell.                   \tag{1}
\]
If \(a_i=b_i\), the internal gap of column \(i\) is fixed and nonzero on the private branch, so \(G_i\) has degree two and nonzero quadratic coefficient \(3a_i^2(u_i-v_i)\). Otherwise \(G_i\) has degree three with leading coefficient \(a_i^3-b_i^3\ne0\). The case of two degree-two \(G_i\)'s is already [paid by the binary center norm or a true four-slot line](support-b10-fan-switched-square-double-cover.md#4-two-fixed-internal-lower-gaps-are-already-payable).

Suppose first both \(G_i\)'s have degree three. The boundary of the projective horizontal plane cubic consists of **three distinct geometric points**, all smooth: the binary leading equation is \(A_1 T_1^3-A_2 T_2^3=0\), \(A_1 A_2\ne0\), with nonzero derivatives at its three distinct roots. Both affine parameters have simple poles at each of them.

* If \(H\) is geometrically reducible, any genuine affine line component is neither vertical nor horizontal since \(G_1,G_2\) are nonconstant. Its actual rows are on one **joint four-slot affine line** at exact level \(\ell\), which is paid in the original \(U\)-path count by the [larger-level preoriented line proof](support-max-level-two-moving-line-transfer.md). Indeed two private true rows on it meet that precise interface; from a power-size literal subfan on it, choose a private counterpart avoiding the divisor-sized fixed-slot repeats. A line with at most divisor-many true rows is harmless without this deletion. A geometric conic component, if present, must meet the boundary in the remaining two distinct places: two components cannot share a boundary root because the homogeneous leading binary cubic has no multiple root. Its normalization is rational and [the uniform true multi-pole count](height-free-multipole-rational-curve-count.md) costs \(M^{o(1)}\) of the actual integer parameter pairs. A non-\(\mathbb Q\)-defined geometric component has only boundedly many actual rational points by intersection with a distinct conjugate.
* If \(H\) is geometrically integral but singular, its geometric normalization is rational (a singular plane cubic) with the three distinct smooth boundary places above. The same supported multi-pole estimate applies, before any \(z\) is chosen. Each actual \((t_1,t_2)\) has at most three actual \(z\) by its true cubic score. Thus an uncharged power-size fan in the two-cubic case requires a smooth horizontal genus-one curve.

In the mixed case, reorder so \(G_1\) is cubic and \(G_2\) quadratic. Complete the square of the actual quadratic variable: (1) is absolutely irreducible since a polynomial of odd degree three is not a square in \(\overline{\mathbb Q}(t_1)\). Its unique boundary point is \([T_1:T_2:W]=[0:1:0]\), smooth: the derivative in \(W\) there is the nonzero quadratic coefficient from \(G_2\). In a local coordinate \(T_1/T_2\), the ratio \(W/T_2\) has order three, from the leading homogeneous terms with nonzero coefficients. Hence \(t_1=T_1/W\) has pole order two and \(t_2=T_2/W\) order three. This remains true if the affine curve is singular. In that case the normalization is rational over \(\mathbb Q\) because the smooth boundary point is rational.

## 2. No rational function \(z\) on the surviving horizontal carrier

Suppose \(z\in\mathbb Q(H)\) solves the actual monic equation
\[
           f(z)=\varepsilon\bigl(G_1(t_1)-C_1\bigr).           \tag{2}
\]
All its poles are at the horizon: a pole at a place above an affine point would give a triple pole order on the left with the right regular, even when the affine model is singular. At the horizon the degree of the score fixes each \(z\) pole exactly (leading coefficients nonzero).

* In the smooth two-cubic case \(z\) has order one at the same three places as both \(t_i\). The divisor \(D_\infty\) of these three points has degree three on the genus-one model, and Riemann–Roch gives
  \[
                L(D_\infty)=\langle 1,t_1,t_2\rangle_{\mathbb Q}.
  \]
  Thus \(z=\alpha t_1+\beta t_2+\gamma\) with rational coefficients. Substitution of this expression in (2) gives a polynomial of degree at most three vanishing on the absolutely irreducible (1), hence a scalar multiple of its defining cubic. The latter has no mixed cubic terms. The mixed coefficients in \(f(z)\) force \(\alpha\beta=0\). Since \(z\) is not constant, it is affine in exactly one \(t_i\); use the corresponding exact equation \(G_i(t_i)=\varepsilon f(z)+C_i\). It is now an identity in a nonconstant transcendental \(t_i\). Its leading coefficient says \(a_i^3-b_i^3=\varepsilon\lambda^3\) for a nonzero rational \(\lambda\), impossible by exponent-three Fermat for \(a_i b_i\ne0\).
* In the smooth mixed case \(z\) has its sole pole of order two, like the cubic variable \(t_1\). Riemann–Roch gives \(L(2O)=\langle1,t_1\rangle_{\mathbb Q}\) on the genus-one normalization, and the same leading identity and Fermat contradiction.
* In the singular mixed case the unique boundary point is rational and the normalization is \(\mathbb P^1_{\mathbb Q}\); put that point at infinity. Both \(t_1,z\) are polynomials of degree exactly two in a rational normalization parameter. Comparing leading coefficients of their cubic scores again forces \(a_1^3-b_1^3\) to be a rational cube up to sign, impossible.

This applies to any fixed lower coefficients in the depressed cubic, not only pure cubes. We did not assume that the cubic over \(\overline{\mathbb Q}(H)\) has no rational function root; the contradiction is first over \(\mathbb Q(H)\), which is exactly enough for actual rational points.

## 3. The genuinely integral lift has degree nine

Over the surviving geometrically integral \(H\), the cubic polynomial (2) is irreducible and separable in \(\mathbb Q(H)[z]\). If it splits geometrically, the absolute Galois group permutes its geometric factors transitively: a proper orbit's product is a monic factor fixed over \(\mathbb Q(H)\). Hence they are three distinct conjugate linear factors, not a rational graph or a \(1+2\) split. On these conjugate geometric curves actual rational points are confined to bounded finite intersections. If it stays geometrically irreducible, its genuine lifted curve in \((t_1,t_2,z)\)-space has exact degree nine. The lower bound is the lift of a generic affine line in \((t_1,t_2)\)-space, meeting (1) in three unbranched affine points, each with three distinct geometric inverse images. The upper bound is Bézout for (1) and the cubic (2) in three-space; their genuine finite-over-\(H\) common curve has no common surface component. This argument also covers the mixed singular horizontal model.

By the [uniform Paredes–Sasyk affine curve bound, Theorem 1.9](https://arxiv.org/pdf/2101.12174), there are therefore \(O_P(M^{1/9}\log(2M))\) actual integer triples on this single real carrier. Each represents a unique actual lower pair and literal \(z\), or at most divisor-sized multiplicity from any separately attached genuine prime labels. This says nothing about a union of many independently chosen pairs of lines. In the actual two-line equal-fan-cell alternative, a power-size cell \(K\gg M^{1/9+\xi}\) cannot survive, in addition to the earlier line and norm deletions. At \(M\asymp n^2\) this is a usable \(K>n^{2/9+\xi}\) cap, not a resolution of the smaller fan or arithmetic-residue alternatives. For instance in a typical smooth transverse \(3+3\) example the double cubic lift may have genus ten; no subpower rational point count on it has been claimed.

[Finite regression](../experiments/check_support_b10_fan_squareclass_inverse.js) recovers both actual column directions and the linked nonzero horizontal level from two real rows of the earlier marked fixture, verifies smoothness of their \(3+3\) horizontal plane cubic by exact critical-discriminant calculation modulo a good prime, and tests the different \(3+2\) pole configuration on the earlier genuine pure-cube rows.

## 4. Unbalanced true line-parameter interval or an actual common residue helps

One can sharpen the uniform \(M^{1/9}\) bound in the same actual cell when one of its primitive physical directions is large. This uses the [Chow–Dietmann lopsided integral-curve bound, Theorem 2.2](https://wrap.warwick.ac.uk/167876/1/WRAP-Towards-van-der-Waerdens-conjecture-Chow-22.pdf#page=6). For either \(i\), let \(L_i\ge1\) be the length of an integer parameter interval for the actual \(t_i\), and write \(k_i=3\deg G_j\) for the other column \(j\). In the geometric integral degree-nine case the extension from \(\mathbb Q(t_i)\) to the full function field has exact degree \(k_i\): first the degree-\(\deg G_j\) horizontal equation, then the genuine degree-three \(z\) equation. Choose a small integral \(b\in\{1,\dots,37\}\) such that \(t_j+bz\) is primitive over \(\mathbb Q(t_i)\). Every pair of the \(\le9\) embeddings excludes at most one \(b\), since \(t_j,z\) already generate the extension. Thus a genuine plane projection has degree in its second coordinate exactly \(k_i\) and total degree bounded by nine. Every projected integral point lifts in at most nine ways by the actual separated equations. Its second coordinate has height \(O_P(M)\).

In the lopsided theorem the largest monomial weight is at least \(B_2^{k_i}\) for \(B_2\asymp M\) and the first coordinate in a translated interval of width \(O(L_i)\). The exponent \(\log B_1\log B_2/\log T\) is therefore at most \((\log B_1)/k_i\), giving
\[
           M^{o(1)}\min_{i=1,2} L_i^{1/(3\deg G_j)} .
\]
For \(3+3\) this is \(1/9\) in both directions; for \(3+2\) it is \(1/6\) in the cubic column's parameter and \(1/9\) in the quadratic column's parameter. The interval bound \(L_i\ll1+M/\max(|a_i|,|b_i|)\) follows from the actual physical line width; use the actual smaller coordinate spans if available. In a true *same* line cell already lying in specified physical residues \(x_i,y_i\pmod m\), primitivity of \((a_i,b_i)\) forces \(t_i\) into one class modulo \(m\), and replacing \(t_i\) by its integer parameter on that progression improves \(L_i\) to \(1+O(L_i/m)\). This uses a simultaneously present residue in the same true cell; it is not a new way to produce or assume that residue or a long direction. The lopsided improvement was independently recognized in the geometric audit.

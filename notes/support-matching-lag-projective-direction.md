# A fixed actual score lag and raw displacement direction leave subpower choices

This is a true integer receiver within the [high-energy matching quotient class](support-native-matching-pair-quotient-energy.md). Its two raw differences are between the **two matched physical pairs of a lag**, not the two signed chord gaps inside an arbitrarily recut four-root row. Any repeat of an exact rational direction on the two lags, or any sufficiently small adaptive menu of possible second directions, is already paid at the quadratic matching-energy scale. No result below forces such a menu from arbitrary excess.

Let \(A\subset[1,M]\) lie in the positive score-injective tail of \(f(X)=X^3+\kappa X\); use a true physical partial matching \(\mathcal P\) of \(m\) pairs \((x,y)\) with no repeated raw root, weighted if desired below by indicators. For a nontrivial oriented matching lag \((x,y)\to(x',y')\) write
\[
 t=f(x)+f(y)-f(x')-f(y'),\quad
 u=x-x',\quad v=y-y',\quad
 A_+=x+x',\ B_+=y+y'.
\]
We work on \(t\ne0\); \(u,v\ne0\) because the edges form a matching. Exact score multiplicities can be retained or removed at their usual subpower binary-divisor cost. The actual projective displacement is \([u:v]\in\mathbf P^1(\mathbb Q)\).

## 1. The degenerate norm costs subpower degree before any lag is fixed

The exact expansion is
\[
  3u A_+^2+3v B_+^2=4t-u^3-v^3-4\kappa(u+v).
 \tag{1}
\]
Consider genuine edges for which the right side of (1) vanishes. Since both midpoint sums are positive, the gaps have opposite signs and there are coprime positive integers \(p,q\) and a nonzero integer \(g\) with
\[
       u=g p^2,\quad v=-g q^2,\quad p A_+=q B_+ .
\]
This includes both physical orientations by the sign of \(g\). With the first actual pair \((x,y)\) held, the last equation is
\[
                   g(p^3+q^3)=2(px-qy).                        \tag{2}
\]
Set \(h=p+q\). Since \((p,h)=1\), (2) shows \(h\mid2(x+y)\), giving \(L=M^{o(1)}\) possibilities. Also, with \(q=h-p\), the genuine quadratic
\[
       P_h(X)=3X^2-3h X+h^2
\]
has value \(P_h(p)\) dividing \(2((x+y)p-yh)\). The resultant of the quadratic and this last linear polynomial is exactly \(4h^2(x^2-xy+y^2)\ne0\). In particular the quadratic value divides a fixed nonzero polynomial-height integer once \(h,x,y\) are named. There are at most \(L\) possibilities for \(p\), then \(q\) and \(g\) are read from (2), and the second true pair is read from \(u,v\).

This bounds by \(Lm\) the number of degenerate ordered lag edges, across **all** true levels together, independently of any prime labels or a presumed affine line menu. Combining one such exposed lag with another actual lag of the same nonzero score difference costs at most \(Lm\) partners (given one matched score the other exact score is read, up to subpower actual multiplicity). The entire exceptional contribution to exact fourth energy of the physical matching is thus \(Lm^2\).

## 2. A genuine uniform exact menu receiver

For a fixed actual \(t\ne0\) and rational direction \([u:v]\), write \((u,v)=g(p,q)\) with the primitive two integer coordinates \(p,q\) known, sign conventions absorbed in \(g\). The true score difference \(t\) is divisible by \(g\), as it is a sum of two actual polynomial differences. Hence there are only \(L\) possible \((u,v)\). On the nondegenerate (1), fixed \((u,v)\) leaves at most \(L\) actual integral \((A_+,B_+)\) at polynomial height. Multiply by \(u\) to get a nonzero norm
\[
 (u A_+)^2+uv B_+^2
    =\tfrac{u}{3}\big(4t-u^3-v^3-4\kappa(u+v)\big).
\]
Equivalently multiply again by a fixed integer to clear the displayed denominator. If the norm splits over \(\mathbb Q\), factor it and use divisors. Otherwise extract the square part of \(-uv\) and work in the quadratic ring of integers. The principal ideal of the algebraic integer lies over divisors of the fixed nonzero norm, hence has \(L\) possibilities uniformly in the varying quadratic field. Generators of a fixed principal ideal differ by a unit: the two conjugate sizes are polynomially bounded and bounded away from zero by a reciprocal polynomial, and the real quadratic unit logarithms have an absolute positive spacing (bounded-degree Northcott, or the quadratic trace inequality). Thus each ideal costs \(O(\log M)\) generators, and imaginary quadratic units are uniformly finite. Back-substitution reads both raw pairs. No assumption on the sign of \(uv\) was made beyond the correct norm branch.

Consequently, after the quadratic exceptional deletion of §1, **any** menu of \(J\) exact rational displacement directions for the partner of an exposed true lag costs at most \(LJm^2\) exact matching rectangles. The menu may depend arbitrarily on the fully exposed lag, fixed \(t\), and actual old prime names; it must be a list of **actual rational directions**, not one modulo a prime. This includes identical directions, any specified finite-valued rational direction predictor, or the set of all directions of primitive height \(\le H\), giving \(LH^2m^2\). In particular a fixed-power exact matching excess can be demanded to use unrelated high-height projective displacement directions on its two true legs. The native modulus alone has not been shown to force their rational equality, a short adaptive menu, or two compatible characteristic-zero projection curves.

[Finite regression](../experiments/check_support_matching_lag_projective_direction.js) verifies the exact norm identity and expanded vanishing-case divisor relation, including a true nonzero lag of four positive distinct integer roots, on pure and nonpure finite ranges. It is not an asymptotic supplier or a proof of the unrestricted scalar bound.

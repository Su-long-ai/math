# Arbitrarily many integer five-anchor lifts in general position

This is a direct obstruction to a deterministic bounded-list selector on the exact cubic residual, without a large-value hypothesis. It is not an obstruction to an \(M^\varepsilon\) list, not an \(n^5\) counterexample, and not another example in a CRT extraction.

Fix \(D\ge1\). For arbitrarily large \(M\) there is an \(A\subset[1,M]\), \(n\asymp\sqrt M\), and **one fixed choice of five actual anchors** consisting of an entire first four-root block and one specified root of its partner. The first block is held at one fixed exact nonzero cubic level within that input. There are \(K\to\infty\) genuinely different actual partner blocks satisfying all four public residual conditions, with exact unequal resultants and every intra-tuple root gap \(\gg M\). They cannot be covered by fewer than
\[
 \frac{K}{\binom{D+2}{2}-1}
  \ \gg_D\ \frac{\log M}{\log\log M}
\]
degree-at-most-\(D\) nonzero real polynomial curves in the partner's \((H,Q)\) plane, or in its \((H,\mathscr R)\) plane. Here \(H,Q\) are the partner ordinary and square defects, and \(\mathscr R\) is its cross resultant. The curves may depend on the whole input, all five actual anchors and their exact scalar level. In particular an arbitrary finite set of algebraic selectors is not forced by the exact admissibility conditions. Either orientation of the partner gives this conclusion.

## 1. A rational secant patch in the genuine residual

Before a common dilation, use first block \((1,8;2,3)\), with cubic defect \(478\) and resultant \(60\), and fix the additional negative root \(4\). The remaining signed roots \((x,y,z)\) must solve
\[
 x^3+y^3+z^3=-414,\qquad x,y>0>z .
\]
The partner is \((x,y;4,-z)\), with cubic defect \(-478\) in this orientation. We construct a rational patch on this signed affine cubic, using the two rational points \(P=(15,19,-22)\), \(Q_0=(19,15,-22)\). This is an explicit two-tangent secant construction, of the type discussed in [Kollár, *Unirationality of cubic hypersurfaces*, §6](https://arxiv.org/abs/math/0005146); no weak approximation statement is assumed.

For \(V=(v_1,v_2,v_3)\) on the signed cubic put
\[
 d_V(s)=\left(1,s,-(v_1^2+v_2^2s)/v_3^2\right),\qquad
 U_V(s)=V-\frac{3\sum v_i d_{V,i}(s)^2}{\sum d_{V,i}(s)^3}\,d_V(s).
\]
The vanishing linear coefficient \(\sum v_i^2d_{V,i}(s)=0\) proves by direct cubic expansion that \(U_V(s)\) is on the same cubic. Take \(U=U_P(s)\), \(V=U_{Q_0}(t)\), \(L=V-U\), and
\[
 W(s,t)=U+\frac{3\sum U_i^2L_i}{\sum L_i^3} L.
\]
It is the third point of the secant line: the cubic in the line parameter already has roots 0 and 1, and its derivative at 0 is \(3\sum U_i^2L_i\). Each numerator and denominator is a polynomial of fixed degree in \(s,t\) after clearing denominators.

At \(s=t=2/3\) the three rational \(W\)-coordinates are approximately
\((8.728565,\ 71.104952,\ -71.176019)\). The [exact regression](../experiments/five_anchor_integer_selector_barrier.py) verifies the following certificates with rational arithmetic:
* The full signed ordinary defect is nonzero, the minimum eight-root gap exceeds \(7/100\), the minimum absolute cross ordinary pair-sum gap exceeds \(1\), and the minimum absolute cross square pair-sum gap exceeds \(13\).
* The partner square defect is nonzero and the partner resultant is not \(60\).
* The three displayed secant denominators (one for each tangent and one for the joining line) are \((1,10,5)\bmod13\); the public marked triple \(1^3+8^3+x^3\) is \(6\bmod13\), not a cubic residue.
* The three denominators are \((14,14,18)\bmod19\). The Jacobian of \((H,Q)=(x+y+z-4,\ x^2+y^2-z^2-16)\) with respect to \((s,t)\) is \(3\bmod19\), hence nonzero over \(\mathbb Q\). The map to \((H,\mathscr R)\) also has nonzero Jacobian, since \(12\mathscr R=H^4+3Q^2+4\cdot478H\) and \(Q\ne0\).

Take a sufficiently small fixed real rectangle about \((2/3,2/3)\) on which both label maps have open image and all strict inequalities persist. Restrict rational parameters in it to be \(2/3\bmod13\) with denominators coprime to 13. The cubic denominators above remain 13-units, so the first positive triple never has a rational cube root. Indeed a rational cube root of a 13-unit must itself be a 13-unit and would give a cube modulo 13. This remains true after a common integer dilation, regardless of whether an external root is in \(A\).

## 2. General position after one actual common denominator

Write \(m=\binom{D+2}{2}\). For a prescribed \(K\), use a Cartesian grid of parameters \(s=2/3+13i/B,\ t=2/3+13j/B\) entirely inside the stated rectangle, with \(B\) coprime to 13 and \(B\asymp_D (K+1)^m\). Its two sides have lengths \(\asymp B\). For either label map, pullback of a nonzero real polynomial of degree at most \(D\) is a nonzero rational function: otherwise its real open image would lie in the zero set of that polynomial. It has a numerator of degree bounded in \(D\), hence only \(O_D(B)\) zeros on the grid by the elementary Cartesian polynomial zero bound.

Choose \(K\) parameter points inductively whose labels are in degree-\(D\) general position on **both** planes. Maintain independence of the evaluation vectors of all subsets of size at most \(m\), where an evaluation vector consists of all \(m\) monomials of degree at most \(D\). At a step with at least \(m-1\) previous points, use each \(m-1\) subset in each plane to give one nonzero testing polynomial vanishing on its labels. If fewer than \(m-1\) points are chosen, one nonzero polynomial per plane vanishing on all their labels suffices. A point outside the zero sets of these tests makes the required evaluation matrices independent: a dependence would make its evaluation vector lie in the previous span, where the selected test vanishes. There are only \(O_D((K+1)^{m-1})\) tests, so enlarging the constant in \(B\) leaves points available. Also avoid the finitely many previous individual physical roots in each of the three slots and repeated resultant values. Each of these extra tests has a nonzero bounded-degree pullback and there are \(O(K)\) of them. Nonconstancy follows from the two-dimensional secant patch and the nonzero label Jacobians. Thus the witnesses can use pairwise disjoint three-root completions. Every nonzero degree-\(D\) curve captures at most \(m-1\) selected labels in either plane.

All unscaled roots \(W(s,t)\) have rational numerator and denominator of height \(O(B^{C})\) for an absolute \(C\), by the fixed rational map. Let \(L\) be the least common multiple of the reduced denominators of all \(3K\) chosen coordinates. Then \(\log L\ll_D K\log K\). Multiply every actual root and all five anchors by this same integer \(L\). Choosing \(M=100L\) puts all roots in \([1,M]\); each original positive gap becomes a constant multiple of \(M\), with constants controlled by the fixed real patch. Dilation preserves the exact public inequalities, the lack of an external cube, and the distinction of resultants. In the label planes it is just the invertible scaling \((H,Q)\mapsto(LH,L^2Q)\), \((H,\mathscr R)\mapsto(LH,L^4\mathscr R)\), so general position is unchanged. The five anchors in this actual input are exactly \((L,8L,2L,3L,4L)\), and the common block level is \(478L^3\) upon reversing the second block.

The compact real patch and \(K\) distinct triples force \(L\to\infty\); only finitely many rational points there have denominators dividing a bounded \(L\). To ensure enough room for the padding, enlarge \(L\) to at least \(K^2\) by multiplying by a further integer \(\le K^2+1\). This keeps the logarithmic bound and allows an absolute-factor choice of \(n\asymp\sqrt{M}\) containing all \(5+3K\) witness roots. Add any other roots needed. As \(\log M\ll_D K\log K\), the claimed lower for the number of required curves follows.

## 3. What a power-sized version would require

This construction incurs a least common multiple and gives only the stated logarithmic obstruction. For the same five-anchor shape, a true \(M^\gamma\) obstruction cannot follow from a rational point count across unrelated denominators. In any one scaled input with five-anchor scale \(L\), every unscaled completion has a reduced common denominator \(d\mid L\). There are only \(L^{o(1)}\) such denominators, so a power-sized family would force \(L^{\gamma-o(1)}\) distinct integer triples at one exact denominator \(d\) with
\[
 X^3+Y^3+Z^3=-414d^3,\qquad |X|,|Y|,|Z|\ll d,\qquad
 \gcd(X,Y,Z,d)=1.
\]
One would also need suitable dispersion of their projected labels if \(\gamma\) is small. This is an independent denominator-fibre question on the signed cubic, not supplied by rational unirationality or the test.

The exact regression checks the rational patch, the auxiliary primes, general position of finite sets (via nonvanishing evaluation minors modulo a further prime), and the final scaled integer collisions. Its default run gives ten completions for \(D=2\) with a 3,537-bit common scale; the degree-three run with seed 414478 gives twelve with a 4,274-bit common scale.

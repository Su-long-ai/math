# Fixed-level and whole-eighth-moment bounds for separated root boxes

The arithmetic and geometric proofs for [zero](fiber-rank-two-gap-zero-coefficient.md) and [nonzero](fiber-rank-two-gap-nonzero-coefficient.md) leading digit coefficient show the following. Suppose \(U\ge V\) (interchange the two axes if needed), \(A\subset[1,M]\), and a proper digit presentation \(a=gx+hy\) places \(A\) in \([1,U]\times[1,V]\); assume the parameters have polynomial height in \(M\). For every fixed nonzero integer cubic level, the part of its fibre on any *specified* four mixed coefficients has size \(O_\eta(M^\eta UV)\). The same proof works uniformly for \(x\in\theta+[1,U]\) with a common rational \(\theta\) of polynomial-height numerator and denominator, provided the mixed coefficients are still specified and \(y\in[1,V]\) has positive integer digits.

The generic nonzero-top-coefficient step is worth spelling out. A fixed tuple of four leading digits produces a curve for the shorter arithmetic expressions in the other digits. Apart from \(O_\eta(M^\eta V)\) singular or cross-equal leading tuples and separately counted lines, the curve is a geometrically integral complete intersection of a quadric and a cubic, hence degree six. There are only \(O_\eta(V^{11/6+\eta})\) possible leading tuples by [Lemma 3.12 of Chen–Kerr–Maynard–Shparlinski](https://arxiv.org/pdf/2011.09306) (the signed inhomogeneous four-cube equation at a nonzero target). The uniform affine integral-point estimate of [Castryck–Cluckers–Dittmann–Nguyen, Theorem 3](https://arxiv.org/pdf/1904.13109) gives \(O(U^{1/6}\log(2U))\) actual lifts per generic tuple. Their product is \(O_\eta(M^\eta UV)\), as \(U\ge V\). Without the existing \(11/6\) theorem the bound from this argument is only \(O_\eta(M^\eta(UV+V^2U^{1/6}))\). The zero-top-coefficient branch has a different homogeneous-geometry proof; the \(11/6\) theorem is not assumed at zero.

## Counting integer coefficient lifts (carry multiplicity)

Divide out \(d=\gcd(g,h)\) from pitches and \(d^3\) from the score when needed, so we may write \(\gcd(g,h)=1\). In the unshifted box let the four integer labels be \(C=\sum\sigma_i x_i^3\), \(B=\sum\sigma_i y_i x_i^2\), \(A_1=\sum\sigma_i y_i^2 x_i\), and \(E=\sum\sigma_i y_i^3\). The fixed score is
\[
 g^3 C+3g^2h B+3gh^2 A_1+h^3 E=\ell.
\]
In this section \(g,h\) denote the normalized pitches. Put
\[
 \begin{aligned}
 J_h&=(1+U^3/h)(1+U^2V/h)(1+UV^2/h),\\
 J_g&=(1+V^3/g)(1+UV^2/g)(1+U^2V/g),\\
 J_{g,h}&=(1+U^3/h)(1+V^3/g)
                \min(1+U^2V/h,\,1+UV^2/g),\\
 J&=\min(J_h,J_g,J_{g,h}).
 \end{aligned}
\]
There are \(O(J)\) possible coefficient quadruples at one integer score. For \(J_h\), reduce modulo \(h\) to pick a residue class of \(C\) and enumerate its allowed size interval. Subtract its contribution, divide by \(h\), and repeat for \(B\) and \(A_1\). The factor \(3\) costs at most three residue classes modulo \(h\) on each of the last two steps, since \(g\) is a unit. The last label \(E\) is fixed. Reversing the pitch roles gives \(J_g\). For \(J_{g,h}\), determine possible \(C\bmod h\) and \(E\bmod g\) simultaneously and enumerate these extremes. For each pair the remaining equation is \(3gB+3h A_1=(\ell-g^3C-h^3 E)/(gh)\). The integer solutions have difference proportional to \((h,-g)\), so the shorter relative range controls their number. Strict no-carry thresholds in the zero-coefficient note give uniqueness; constant or subpower carry multiplicity now suffices for the same type of bound.

## The whole eighth moment, including the zero level and repeated roots

Let \(n=|A|\) and \(c_\ell\) count the ordered solutions \(a_1^3+a_2^3-a_3^3-a_4^3=\ell\), including repetitions. At nonzero \(\ell\) a repeated root across the two signs costs at most \(O_\eta(M^\eta n)\): choose the cancelled root, then use the nonzero difference-of-two-cubes divisor bound. Together with the pinned coefficient results,
\[
c_\ell\ll_\eta M^\eta J\,UV\quad(\ell\ne0).
\]
At zero, the ordinary difference-factor identity gives \(c_0\ll_\eta M^\eta n^2\). Since \(\sum_\ell c_\ell=n^4\), we conclude
\[
 \int_{\mathbb T}\left|\sum_{a\in A}e(\alpha a^3)\right|^8\,d\alpha
       = \sum_\ell c_\ell^2
       \ll_\eta M^\eta J\,UV\,n^4 .
\]
In particular this reaches \(M^\eta n^5\) for near-full boxes \(UV\le n M^{o(1)}\) with \(J=M^{o(1)}\). A simple genuinely two-dimensional regime is \(U\asymp V\), both axes occupied, and largest normalized pitch \(\gtrsim U^3\), where \(J=O(1)\). At critical density a balanced near-full unshifted root box with normalized span comparable to \(M\asymp n^2\) has precisely this property. Although \(c_0\) can actually be quadratic in \(n\), its square is still below the target.

## An unconditional \(n^{23/4+\eta}\) bound for balanced boxes even with many carries

For \(U\asymp V\asymp\sqrt n\) and an unshifted near-full box, put \(H=\max(g,h)\) after dividing the common pitch factor. All normalized roots lie in \([1,O(H\sqrt n)]\); dividing out the common root scale preserves the homogeneous moment exactly. [Hughes–Wooley, Theorem 4.1](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf) gives \(O_\eta(M^\eta n^4 H\sqrt n)\) there. The carry estimate independently gives \(O_\eta(M^\eta n^5(1+n^{3/2}/H)^3)\). If \(H\le n^{5/4}\), use the first bound, and otherwise use the second. Thus the whole moment is \(O_\eta(M^\eta n^{23/4})\) for every such box, including where the carry count is polynomially large. This improves the trivial \(n^6\) scale for a full balanced root presentation, but is weaker than the \(n^5\) target in that intermediate pitch regime. It does not assume a root AP cover inverse.

## Translation at pinned coefficients versus translation with carries

In the pinned proof replace \(x_i\) by \(\theta+k_i\), \(1\le k_i\le U\). Its affine curves are mapped back to the original \(k_i\) coordinates by translation, preserving degree. The rational line directions and \(O(1+U/r)\) lift count are unchanged. Scalar sum choices on same-side or cross-side repeated leading digits remain \(O(U)\), and on diagonal leading tuples the two differences of \(x\)'s are integers. The binary norm reductions and cubic quotients allow rational coefficient labels with polynomial-height denominator, cleared before applying divisor bounds. Therefore this rational translation does not change the uniform pinned estimate. If the actual positive roots are \(a=a_0+gk+hy\), put \(x=k+a_0/g\); the pinned estimate applies, but the integer carry factors just given do not automatically apply without modification to this rational labeling. A large arbitrary translation or many genuine carries can still obstruct conversion of a fixed scalar score into a short list of fixed mixed coefficient labels.

No inverse theorem placing arbitrary sparse \(A\) in these boxes is supplied. This closes the pure-cube target and the nonzero fibre on a definite root structure only, not the general cubic resultant off-diagonal.

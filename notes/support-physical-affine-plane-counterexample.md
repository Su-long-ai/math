# The fixed-score linear-plane receiver is genuinely not an affine-plane receiver

This is a scope counterexample to an **extension** of the true [linear-plane/projective receiver](https://github.com/Su-long-ai/math/blob/ed35c1e97304cbb410daf018cd0a7659669d8bea/notes/original-projective-action-and-mutual-splitting-banks.md), not a counterexample to its actual statement or to the original cubic fifth-power conjecture.

Take the fixed cubic \(f(X)=X^3-2730X\) and, for each integer \(t\in[T,2T)\) with \(T\ge200\), the actual row
$$
          (x,y,v,w)=(t,9t,10t+36,12t+25).
$$
All four roots are positive and distinct in each row, and the fixed cubic is strictly monotone on the full raw input. Let \(A_T\) be the union of these physical roots, so \(T\le|A_T|\le4T\), \(M=O(T)\). The original matrix entries are
$$
 (h,k,K,H)=\big(-8t,\ 11-2t,\ 91+2002t+364t^2,\ -2730+91t^2\big).
$$
Thus the literal score is \(hH-kK=-1001\), with both raw gaps nonzero. The old excluded resonance \(4s=h^3-k^3-10920(h-k)\) is a nonconstant cubic in t (leading coefficient \(-504\)), removing at most three rows. The other usual exact raw repetitions and signed reflections do not occur.

In matrix coordinates the \(T\) distinct rows lie on the one fixed affine plane
$$
 C_t=C_0+tC_1+t^2C_2,\qquad
 C_0=\begin{pmatrix}0&11\\91&-2730\end{pmatrix},\quad
 C_1=\begin{pmatrix}-8&-2\\2002&0\end{pmatrix},\quad
 C_2=\begin{pmatrix}0&0\\364&91\end{pmatrix}.
$$
The two directions are independent. The plane is not linear: the top row of \(C_0\) is not proportional to that of \(C_1\), while \(C_2\) has top row zero. Consequently an affine plane can contain \(\asymp n\) nonresonant physical rows at one fixed nonzero score, even for \(M\asymp n\). Bounding affine planes via the rank-two homogeneous determinant calculation would discard this real parabolic section.

For orientation, the raw tuple uses the familiar \(1^3+12^3=9^3+10^3\) slopes; the constants \(36,25\) kill the quadratic term, and the fixed nonzero linear coefficient of f kills the first-order term. No arbitrary matrices were substituted for real cubic chords. The single fixed-score family has only quadratic ordered-pair mass in n and is **not** evidence of scalar excess.

[Exact regression](https://github.com/Su-long-ai/math/blob/1d69c5c00bfe30ba37c30b88426550283d9a6ac6/experiments/support-physical-affine-plane-counterexample.js) checks 2,304 actual rows on this affine plane, the original score, raw privacy and the old resonance cut.

## A pure-cubic witness as well

The linear term of f is not necessary. Take \(f(X)=X^3\) and the actual rows
$$
 (x,y,v,w)=(484t+4389228,\ 243t-6356119,\ 1600t,\ 1587t-557271)
$$
for \(T+100000\le t<2T+100000\). These roots are positive and distinct, and their union has size between \(T\) and \(4T\) and height \(O(T)\) with a fixed constant. The literal identity is
$$
      x^3-y^3-v^3+w^3=341175620251648000000 .
$$
For instance, the signed sums of slope-cubes, slope-squares times offsets, and slopes times offset-squares are all exactly zero. The two positive slopes \(484,1587\) and the two negative-side slopes \(243,1600\) have exactly equal cube sum \(4110348907\); their product is \(546480^2\), the discriminant condition that allows both successive homogeneous cancellations with rational offsets. Either verify the displayed identity by expanding, or fix the fourth offset to zero and use the quadratic discriminant \(4abcd(cd)^2\) after the first linear cancellation.

Here \(h=241t+10745347,\ k=13t+557271\), while the genuine \(H,K\) are quadratics in t. Thus the true matrix parametrization again lies in one affine plane, with its quadratic direction having zero top row and nonzero lower row. The constant top row and linear top row have determinant \(5387200\ne0\), so the plane does not pass through zero. The old resonance polynomial has nonzero leading coefficient \(241^3-13^3\) and removes at most three rows. This yields \(\asymp n\) nonresonant physical rows even for the pure cubic. The [extended integer regression](https://github.com/Su-long-ai/math/blob/99fde8491351de73e5c8b2e69e4e1beffd26604f/experiments/support-physical-affine-plane-counterexample.js) checks another 2,304 true pure-cubic rows. Its scalar pair mass in this single level remains only quadratic.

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

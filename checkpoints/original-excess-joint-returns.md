# Absolute moments of marked original octets on the excess alphabet

**PROVED implication, not scalar closure.** Assume (1) of the
[proof note](../notes/original-excess-joint-returns.md).
Let \(G\) be either graph in its §4. Use \(r,k,J\) there and
take any permitted \(t\), so that for the full true-root law
\[
 B_t=\Pr(\Delta G=0)\le n^{-r-3}e^{-cJ},\qquad
                \log(1/B_t)=O(L).
\]
The second inequality follows from Cauchy and polynomial support
for \(t\le L\). We state the transfer for the estimates with
\(J=E\log(t/k)\); in the qualitative variant take its fixed start.

On the original uniform octets
\(f_1+f_2-f_3-f_4=f_5+f_6-f_7-f_8\), set
\(Z=G_1+G_2-G_3-G_4\). With \(T=T(A)\) and any fixed complex
multipliers \(|c_\omega|\le1\) let
\[
 W_c(\lambda)=T^{-1}\sum_\omega c_\omega e(\lambda\cdot Z).
\]
Then for some even integer \(j\ll t\log(2+L/J)\),
\[
 \int |W_c|^j\le n^{-r-3}e^{-c'J}.                                   \tag{1}
\]
Indeed use the [return operator (5)–(6)](../notes/original-balanced-octet-return-operator.md)
at exponent five with unit test, full torus, \(s=t,\ \kappa=1/6\).
Choose \(j\) so \((1-\kappa/t)^j O(L)\le cJ/4\);
its constant cost \(\exp(O(t))\) is absorbable for \(t=o(J)\).
For \(t\asymp J\) one instead uses the following monotonicity:
replace \(t\) by \(t'=\lfloor\sqrt{kt}\rfloor\) when \(t\)
exceeds \(L^{2/3}\). Then \(t'=o(E)\) and
\(E\log(t'/k)\ge J/3\) for large \(n\); use that earlier bound
in the operator. If \(t\le L^{2/3}\), already \(t=o(E)\).
In the fixed-start variant this also works by taking half the
logarithmic exponent, or the same \(D_*,h\) argument with the
halved parameter.

In particular the return law for sums of \(j\) independent
actual octets has every atom bounded by the right side of (1),
by Fourier inversion with \(c_\omega=1\).
The moment upper tolerates the same original-prime mark or any
prescribed true phase shift \(e(d(f_1+f_2-f_3-f_4))\) in the mask.
The normalization remains **\(T\)**, not the size of a marked slice.
For the three-coordinate law with rounding, an interval of width
\(W\) in the true third defect at fixed lower defects costs
\(O(j+1)\) rounded atoms by the triangle inequality.

**Next falsifiable test.** At \(M\le n^{2+o(1)}\), can one get a
fixed power below \(n^{-6}\) already at some fixed order on (1)?
That would exclude the simultaneous low-growth model in which
both \(x\) and \(x^2\) together occupy \(n^{4+o(1)}\) fixed-fold
positions while the cubic score occupies \(n^{2+o(1)}\).
The present fixed-order savings are subpower, and (1) is not
an upper bound on a single isolated central value.

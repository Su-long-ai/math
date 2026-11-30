# Genuine implicit conics in the actual polarized chart

The [five-anchor polarized chart](five-anchor-rational-polarized-forecasts.md) cuts all supplied bounded-degree rational graphs at the original affine-record scale. Genuine implicit conics in that same chart also have a short exact elimination. This does not claim that a short conic list exists.

Keep that note's notation and its irreducible \(D\) branch, paid for independently at the original absolute \(O(M^\eta n^5)\) cost. Put \(B_0(V)=A_2(V)/2\). The exact equation in the polarized labels is
\[
      (W-B_0(V))U=E(V),\qquad E(V)=-4D(-V/2)/3 .
\]
Here \(E\) is an irreducible rational cubic, of leading coefficient \(-1/6\); \(U=a+b\ne0\), and \(V,W,U\) are integers. A fixed rational-denominator multiple \(R_*\) of \(W-B_0(V)\) is integral, with the multiplier supplied from the known normalization. Fixed \(V\) already gives divisor-many genuine completions: in the original labels use \(R=2D(H)/(V+2H)\) integral, where \(D(-V/2)\ne0\). All ensuing divisor counts use bounded polynomial height.

The theorem also permits a supplied quadratic shear \(Y=W-\lambda V^2\) for rational polynomial-height \(\lambda\), so write \(L(V)=B_0(V)-\lambda V^2\). A nonzero supplied total-degree-\(\le2\) relation in \((V,Y)\) of degree at most one in \(Y\) is a rational graph (apart from boundedly many vertical labels). This is covered by the above relative rational forecast proof. Consider the genuine quadratic in \(Y\) and normalize it to
\[
                         F(V,Y)=Y^2+(aV+b)Y+c(V),
                         \qquad \deg c(V)\le2 .
\]

If \(E\nmid F(V,L(V))\), after clearing denominators \(R_*\) divides both a fixed scalar multiple of \(E(V)\) and an integral specialization of \(F(V,L(V))\). Their resultant then gives divisor-many \(R_*\)'s. When \(L\) has nonzero quadratic coefficient, for a fixed \(R_*\) the polynomial \(F(V,L(V)+R_*/k_0)\) has nonzero degree-four term, where \(k_0\) is its denominator-clearing multiplier. This gives a bounded list of \(V\)'s. When \(L\) is linear and that polynomial is identically zero, this is an actual fixed-\(R_*\) rational graph in \(W\), again covered at the relative scale. If \(L\) is linear and \(E\mid F(V,L(V))\), the latter polynomial is identically zero by degree; factoring out \(Y-L(V)\ne0\) on actual tuples again leaves a rational graph.

It remains to handle the genuine conic through the three virtual points when \(L\) has nonzero quadratic coefficient \(\mu=1/2-\lambda\), which is the difficult branch in the original coordinates \(\lambda=0\). Take the honest weighted label \(Z=6\mu U-V\). Then
\[
 Y=L(V)+\frac{6\mu E(V)}{V+Z}
     =\frac{(V+Z)L(V)+6\mu E(V)}{V+Z}.
\]
The numerator has degree at most two in \(V\) by cancellation of its cubic leading term. Clearing \((V+Z)^2\) in \(F(V,Y)\) gives a polynomial of degree at most four in \(V\) and two in \(Z\), divisible by \(E(V)\): the zero-order Taylor term in \(Y-L(V)\) is divisible by \(E\) by hypothesis, and the other two terms explicitly contain \(E\). Dividing leaves
\[
                        V P_2(Z)+J_2(Z)=0 .
\]
The coefficient of \(Z^2\) in the divided polynomial is \(F(V,L(V))/E(V)\), a genuine linear polynomial in \(V\). Thus \(P_2\) has degree two and \(\deg J_2\le2\). The two have no common rational zero \(Z_0\), because evaluating the original cleared polynomial at \(V=-Z_0\) leaves \((6\mu E(-Z_0))^2\ne0\).

Now \(V=-J_2(Z)/P_2(Z)\) and \(Z\) lies in a fixed polynomial-height denominator lattice. If the reduced denominator is nonconstant, integrality of \(V\) gives divisor-many values of that denominator from a fixed nonzero resultant and hence divisor-many \(Z\)'s. Otherwise \(V\) is constant since the numerator degree was at most the denominator degree. Both count \(O(M^\eta)\) actual completions per five anchors, with no record argument on this genuine quadratic branch. In particular all supplied (unsheared) genuinely quadratic polarized conics have an absolute upper, and lists including arbitrary lower \(Y\)-degree cases or the singular shear are negligible at the original record with the same margins as the rational forecasts. Neither a short list nor any smaller locked-prime error is asserted.

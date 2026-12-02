# A height bound for actual non-pure constant-level lines, with an unrestricted opposite quartet

Let the original integral cubic be written in depressed signed coordinates as \(f(Y)=Y^3+\kappa Y\), \(\kappa\ne0\), with \(Y=\pm(hx+b)\), \(x\in A\subset[1,M]\), \(n=|A|\). The coefficients and coordinates may have polynomial height in \(M\); count spacing in the **original** coordinates. On a clean nonzero exact level \(\tau=\sum f(Y_i)\), let \(\ell\) run over rational affine lines lying in that level, with four nonzero direction coordinates and nonzero ordinary signed direction sum. Let \(N_\ell\) count its actual ordered physical quartets of the prescribed sign pattern, and let \(L\ge2\). Then, across *all* exact levels,
\[
 \sum_{\ell:N_\ell\ge L}N_\ell
       \ll_\epsilon M^{4/3+\epsilon}(L-1)^{-1/3}.
\]
In particular true eighth-moment faces having one side on any such line of population \(\ge L\), the opposite side completely unrestricted within the true clean source, number
\[
 \ll_\epsilon n^2 M^{4/3+\epsilon}(L-1)^{-1/3}.
\]
No opposite-side line, shared endpoint, second compatible moving row, rank bound, or forecast line list is assumed. A fixed number of divisor witnesses on nonzero original gaps costs only \(M^\epsilon\). The zero-direction-sum and pure (\(\kappa=0\)) components are not included; the uniform fixed-direction nonzero-norm proof would fail there.

## Proof and the external exponent

Choose the primitive integer direction \(v\), up to sign, in signed raw coordinates \(\pm x_i\); diagonal translation and common scale \(h\) preserve the projective direction in signed centered coordinates. Constant cubic coefficients imply \(\sum v_i^3=0\). The three rational lines of the smooth Fermat surface are the cancellation pairings, all in \(\sum v_i=0\). [Heath–Brown, *The density of rational points on cubic surfaces*, Acta Arith. 79 (1997), pp. 17–18, Theorem 1](https://matwbn.icm.edu.pl/ksiazki/aa/aa79/aa7913.pdf#page=2) counts all off-line integer vectors in Euclidean height \(O(H)\) by \(O_\epsilon(H^{4/3+\epsilon})\), including precisely our directions. This is the unconditional three-coplanar-rational-lines theorem on the fixed Fermat cubic, not the conjectural \(1+\epsilon\), and we do not apply it to the moving four-root affine levels.

For each such primitive direction across **all** \(\tau\), the number of lines meeting a polynomial-height centered integer point is \(M^{o(1)}\) by the [fixed-direction norm lemma, §2](support-nonpure-line-fano-and-fixed-direction-caps.md). Briefly, line coordinates \(U_i=v_4Y_i-Y_4v_i\) obey \(\sum_{i\le3}v_i^2U_i=0,\ 3\sum_{i\le3}v_i U_i^2=-\kappa v_4^2\sum v_i\ne0\). Eliminating one coordinate yields a nondegenerate binary quadratic form (determinant \(-v_1v_2v_3^3v_4^3\)) at a nonzero polynomial-height level. Its completed-square norm gives the divisor bound also for varying discriminant, by integer ideal divisors of the rational level and polynomial-height unit multiples; in a split algebra use ordinary integer divisors. These invariants determine the translated line. No sum over levels is subsequently required.

On each such line the actual raw integer points differ by integer multiples of \(v\). If \(H\le\|v\|_\infty<2H\), population is at most \(1+(M-1)/H\), so \(H\le M/(L-1)\). Coordinate scalings after depressing must **not** be used in this spacing bound. Dyadic summation gives
\[
 M^{1+o(1)}\sum_{H\le M/(L-1)}H^{1/3+o(1)}
 \ll M^{4/3+o(1)}(L-1)^{-1/3}.
\]
On a clean opposite quartet choose its two appropriate actual slots, then its remaining signed chord is prescribed and has divisor-many actual lifts (select a nonzero chord/positive monotone chart, with frozen zero or reflection records handled separately). This gives \(n^2M^{o(1)}\) at any of these levels and proves the mixed bound.

## Use and limits

The baseline \(M^\epsilon n^5\) follows if \(M^4\le n^9(L-1)\). Already for two actual on-line points this works through \(M\le n^{9/4}\); at \(M\asymp n^2\) the bound is \(M^\epsilon n^{14/3}\). In a linked dyad \(U\) a known single-face budget is multiplied by at most \(2U\), not freely applied to unrelated moving rows. This direct height cut is complementary to the [max-level moving-pair transfer](support-max-level-two-moving-line-transfer.md), which is stronger at arbitrary heights when a second actual row shares the prescribed hub and top. Neither says that arbitrary surviving rows must follow a line. [Exact regression](../experiments/check_support_direction_and_displacement.js) checks the binary norm and a genuine nonzero-direction-sum example.

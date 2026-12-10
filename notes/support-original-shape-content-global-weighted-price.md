# A global weighted cost for large exact score-shape content

**Unrestricted cubic eighth moment OPEN.** This is an integer receiver on the actual eight-root equality, not a forecast for an extra label. It charges all large common score divisors at once without paying the number of divisor names. It also gives a conditional faster charge on derivative-clean proper octets, and a simple independent improvement for a fixed normalized score shape with large primitive span. None of the current scalar high-energy hypotheses forces this large-content branch.

Take the original true alphabet \(A\) of \(n\) roots of height at most \(M\le n^{C_0}\), with injective scores of one sign, and fixed integral cubic \(f\). All octets below have eight distinct true roots. Their shape content is the positive integer
\[
      g(x_1,\ldots,x_8)=\gcd_{2\le i\le8}|f(x_i)-f(x_1)|.
\]
For arbitrary complex root weights \(v\), charge an original true octet by the product of the eight absolute weights. Put \(L=M^{o(1)}\). In the nonpure depressed case \(f(x)=x^3+\kappa x\), \(\kappa\ne0\), the total weighted charge of original octets with \(g\ge G\) is
\[
      \boxed{\ \ll L(1+M/G^{1/2})^3 \|v\|_{\infty}^{4}\|v\|_2^{4}\ }.  \tag{1}
\]
In the pure case the same proof gives the exponent \(1/3\) in place of \(1/2\) inside the parentheses. Thus at critical \(M\asymp n^2\) all nonpure \(g\ge n^2\) are priced globally by \(Ln^5\) for unit weights, without enumerating those \(g\) names as independent labels.

## 1. Same physical score cell, all modulus names jointly

For each integer \(g\ge G\) and residue \(a\bmod g\), put \(B_{g,a}=\{x\in A:f(x)\equiv a\bmod g\}\). On the nonpure input every such \(B_{g,a}\) lies in \(L\) raw progression classes of common pitch at least \(\sqrt g/O_f(1)\), by the [actual square-root lift](https://github.com/Su-long-ai/math/blob/aec59c882016f95dfc1dedd7ba61e5a5313162a5/checkpoints/original-nonpure-affine-score-lines-and-growing-shapes.md#2-a-source-adaptive-nonpure-line-receiver-with-a-measurable-aperture). Indeed outside the fixed bad primes, for a simple root the pitch is \(p^e\); for a double root of \(f-a\bmod p\), each derivative-critical class has at most two lifts modulo \(p^{\lceil e/2\rceil}\) by the second divided difference. At the finitely many bad primes bounded initial refinement loses only a fixed pitch factor. The pure cube case uses pitch \(p^{\lceil e/3\rceil}/O(1)\) at each prime, equivalently the general fixed-cubic elementary residue bound. All statements are for the same integer residue \(a\).

Use \(H_g=1+ M/g^\nu\), \(\nu=1/2\) or \(1/3\) as applicable. Thus \(|B_{g,a}|\ll L H_g\). For a subset \(B_1\) of one of these true cells the local **weighted** price is
\[
       \left\|\sum_{x\in B_1}v_xe(f(x)\theta)\right\|_8^8
                 \ll L H_g\left(\sum_{x\in B_1}|v_x|^2\right)^4.       \tag{2}
\]
Here it is legitimate to use the ordinary input footprint theorem [Hughes--Wooley, Theorem 4.1 and its argument for (4.2)](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf), with an absolute subpower divisor loss even in these varying raw classes. To see the required uniformity, write each single raw class as \(r+Qz\) in an interval of length \(O(H_g)\) in integer \(z\). For the restricted weak-type estimate with indicator coefficients, introduce the ordinary \(z\)-offset of the first four true indices in an eighth equation. Its range has size \(O(H_g)\); all its Fourier coefficients are dominated by the zero ordinary offset, from the nonnegative complete integrand. On that zero offset the nonzero cubic score defect of the first four indices is the product of two nonzero ordinary gaps and a nonconstant linear cofactor in their remaining base. Thus any fixed nonzero defect has \(L\) representatives; its complementary unrestricted four-score word consumes at most \(|B_1|^4\) in total. At zero score defect the ordinary-offset count is \(O(|B_1|^2)\): either a gap vanishes or the linear cofactor determines the third index from two. The unrestricted zero score defect is \(\ll L|B_1|^2\) by the ordinary binary divisor bound. The transformed cubic coefficients need not be uniform: the counted defects are actual \(O_f(M^3)\) integers and their integer factorizations bound the requisite divisors by \(L\). Dyadic weight splitting via Minkowski gives the displayed \(\ell^2\) bound in one raw class; the union of \(L\) actual classes costs only a fresh \(L\). This is the same height scale as the [score-AP aperture](https://github.com/Su-long-ai/math/blob/517c6a77a771cfd1106d60ee2e6e2380d42b76b3/checkpoints/original-positive-chord-progression-hua-aperture.md), used here for the simultaneous true modulus-name charge.

Randomly split the **original physical roots** into two colours. Each proper octet survives with all four true plus roots in the first colour and all four true minus roots in the second with probability \(2^{-8}\). For one cell and one fixed colouring let \(U_+,U_-\) be the sums of \(|v|^2\) on its actual two parts. Hölder and (2) give a surviving octet count at most
\[
       L H_g\, U_+^2 U_-^2
       \ll L H_G^3 \|v\|_\infty^4 U_+U_- .
\]
Now sum over **all** possible \(g,a\). Every pair counted by \(U_+U_-\) is two different true roots, so its nonzero score difference admits \(L\) possible divisors \(g\); its common residue \(a\) is determined at each. Thus \(\sum_{g,a}U_+U_-\le L\|v\|_2^4\). Averaging the true vertex split proves (1) and bounds every further substock. The use of two different physical colours prevents the high weight of one root from entering a fictitious diagonal term \(U^2\) at every modulus.

The same divisor accounting applies to a ratio-extremal unweighted alphabet \(T_8(B)\le T(|B|/n)^{5+\gamma}\); trivially on proper tuples use only cells of size at least eight. With \(b_{\max}=\max_{g\ge G,a}|B_{g,a}|\), their total relative contribution is at most \(L(b_{\max}/n)^{3+\gamma}\).

## 2. A faster bound if the actual eight derivatives do not share large pair divisors

This part applies to an arbitrary fixed integral cubic. On the substock with
\[
                  \gcd(|f'(x_i)|,|f'(x_j)|)\le n^u\quad(i\ne j),
\]
and \(g\ge G\), a second true global upper for the unweighted count is
\[
 L n^2\sum_{j=0}^4
            \frac{M^j n^{28u j/(4+j)}}{G^{\,j(3+j)/(4+j)}} .           \tag{3}
\]
The same right side bounds unit-bounded arbitrary weights. At \(M\asymp n^2\), \(G\ge n^{10/7+4u+\epsilon}\) suffices for \(Ln^5\). This result does not supply the pairwise gcd condition. In the pure case it follows from a corresponding pairwise raw gcd condition with its exponent doubled.

For completeness, on a fixed class \(f(z)\equiv a\bmod g\), subdivide by the named \(\gamma_z=\gcd(g,f'(z))\). At each \(p^e\Vert g\), the roots in this particular subfamily lie in at most three classes of raw pitch \(p^e/p^{v_p(\gamma_z)}\). In fact factor \(f(Y)-a\) over an algebraic closure of \(\mathbb Q_p\); the ultrametric inequality on the derivative implies
\[
 \max_\alpha v_p(z-\alpha)\ \ge\
             v_p(f(z)-a)-v_p(f'(z)).
\]
Indeed all differentiated factors have valuation at least \(v_p(f(z)-a)-\max_\alpha v_p(z-\alpha)\). The exact root and derivative-zero cases are harmless by a direct singleton or pitch-one bound as appropriate. Each cluster at a chosen geometric root fixes at most one integer class of the desired pitch. CRT gives at most \(L\) classes of actual raw pitch \(g/\gamma_z\), with no assumption that a geometric root be integral rational.

For the true eight roots write \(\gamma_i=\gamma_{x_i}\). Prime by prime, the sum of all valuations less their maximum is bounded by the sum of pairwise minima. Consequently \(\prod_i\gamma_i\le g n^{28u}\). Choose the true two early roots among the four numerically largest \(\gamma_i\), then use their known nonzero score difference to read the \(L\) possible \(g\) names. Reveal the four numerically smallest \(\gamma_i\) roots next: their four divisors of \(g\) cost only \(L\), and their true completion ranges are \(\prod_{i=1}^4 L(1+M\gamma_i/g)\) in increasing order. The two last true roots are determined up to \(L\) by the original nonzero signed binary score equation. Their binary score cannot vanish on our injective one-sign, all-distinct input. All choices of physical positions have constant total multiplicity.

For any term of degree \(j\) in the expansion of the four factors, the selected product of \(\gamma_i\)'s is at most the product of the \(j\) largest among those four. If its logarithm is \(s\), each of the excluded four large \(\gamma\)'s has logarithm at least \(s/j\). Thus it is at most \((g n^{28u})^{j/(4+j)}\). Sum the terms and the \(n^2\) genuine initial pairs to prove (3). In particular no fictitious almost-coprime assumption about selected \(\gamma_i\)'s is made.

## 3. Prime-free receiver for a fixed wide primitive affine shape

If a given ordered score pattern has any actual realization at two distinct marked slots, normalize it to a primitive integer vector \(b_i\) with \(b_1=0\) and \(\gcd_i b_i=1\); otherwise there are no relevant octets. Let \(W=\max b_i-\min b_i\). Every actual affine copy of that pattern has scores \(c+t b_i\) with \(t\in\mathbb Z\setminus\{0\}\), by Bézout on the primitive vector. Hence there are \(O_f(1+M^3/W)\) possible signed scales. At each scale a single genuine nonzero binary score difference reads the two anchors up to \(L\); their scores fix \(c\), and the remaining exact roots are read by injectivity. Thus the no-root-given count for this shape is
\[
                     \ll L(1+M^3/W).
\]
Taking the minimum with the [nonpure affine-cover estimate](https://github.com/Su-long-ai/math/blob/aec59c88/checkpoints/original-nonpure-affine-score-lines-and-growing-shapes.md) improves the **large primitive span** end without any genericity assumption on the real slope. Assigning a different arbitrary shape to each actual late record remains unpriced. The upshot is not a global shape upper: neither small exact content nor arbitrarily many shapes are ruled out.

[Exact finite regression](../experiments/support-original-shape-content-global-weighted-price.js) checks the score content, true modulus-name accounting, physical two-colour weighted identity, distinct-root derivative-cut ledger, and effective pitches for a nonpure input.

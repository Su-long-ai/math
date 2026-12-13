# A true CRT countermodel for arbitrary real quadratic modulation

**This is a barrier for a raw all-grid Fourier gate, not a counterexample to the cubic eighth moment or to the simultaneous near-sixth score hypotheses.** In particular it leaves intact the linear-real / native-prime polynomial modulation gate. Prime-wise quadratic modulation at the output prime has a finite-field sixth-moment bound; allowing an arbitrary real quadratic coefficient cannot follow from the raw all-grid estimate alone.

Fix an integral cubic \(f\) with nonzero leading coefficient. Negating \(f\) only conjugates its phases, so its leading sign is immaterial. Let \(0<\beta<1\), choose distinct good primes \(Q\asymp n\) and \(R\asymp n^\beta\), with \(R\) not dividing the leading coefficient and both primes bigger than \(3\). Put \(M=n^2\) and \(\tau=n^{-\delta}\) for any fixed
\[
                         0<\delta<\min(1/4,\beta/2).
\]
Work on the positive shell \(M\le x<2M\); its length is exactly \(M\). Define the full physical host
\[
      B=\{x\in[M,2M)\cap\mathbb Z:
             \|x^2/Q-f(x)/R\|_{\mathbb R/\mathbb Z}\le\tau\}.
       \tag{1}
\]
There is a genuine subset \(X\subset B,\ |X|=n\), with the following simultaneous properties:
\[
 \begin{split}
   &\sum_{0<|j|\le K}m_X(Dj)^2\ll (\log n)^{O(1)}\max(n,K)
                \quad\text{for every }D,K\ge1;                    \tag{2}\\
   &\left|\sum_{x\in X}e\bigl(\alpha f(x)/R-\alpha x^2/Q\bigr)\right|
                 \ge 0.9n
       \quad\text{for each }1\le\alpha\le c/\tau;                  \tag{3}\\
   &|3f(X)|\ge n^{3-o(1)}.                                        \tag{4}
 \end{split}
\]
Here \(m_X(h)=\#\{x,x+h\in X\}\), \(c>0\) is a sufficiently small absolute constant, and \(e(u)=\exp(2\pi i u)\). In (3) there are \(n^{\delta+o(1)}\) distinct output characters modulo \(R\). The mask is constant, there is no linear modulation, and the adaptive quadratic coefficient \(-\alpha/Q\) is allowed as a real number; it is **not** a quadratic coefficient modulo \(R\).

## 1. All physical pair counts before thinning

The conditions in (1) are on exact residues of actual \(x\), with period \(QR\); Chinese remainder gives separate \(x\bmod R\) and \(x\bmod Q\). For fixed \(r\bmod R\) the latter condition is a circular interval of length \(2\tau Q+O(1)\) on \(x^2\bmod Q\). A quadratic Gauss sum over the prime \(Q\) and finite interval completion give \((2\tau+o(\tau))Q\) choices in every such interval, uniformly in the center, since \(\sqrt Q\log Q=o(\tau Q)\). As \(QR=o(M)\), the true shell has \(|B|\asymp M\tau\).

Fix a nonzero \(h\) with \(|h|<M\). On a full period, if \(Q\nmid h\), for each \(r\bmod R\) both admissibility tests constrain the pair
\((x^2,(x+h)^2)\bmod Q\) to two prescribed circular intervals. For any nonzero character pair \((u,v)\bmod Q\), the phase \(u x^2+v(x+h)^2\) is either a genuinely quadratic phase or a nonconstant linear phase: in the latter case \(u+v=0,\ 2vh\ne0\). Two interval completions thus give at most
\[
                       O(\tau^2Q+\sqrt Q\log^2 Q)=O(\tau^2 Q)
\]
choices per \(r\). Because there are \(O(M/(QR))\) periods intersecting the shell, this gives \(m_B(h)\ll M\tau^2\).

If \(Q\mid h\) but \(R\nmid h\), both quadratic residues at \(Q\) are identical; meeting both intervals requires that \(f(r+h)-f(r)\bmod R\) be within \(2\tau R+O(1)\) of zero. This true polynomial in \(r\) is nonconstant quadratic modulo \(R\), so there are \(O(R\tau+1)=O(R\tau)\) possible \(r\)'s since \(\delta<\beta\). For each, the single \(Q\)-interval has \(O(Q\tau)\) roots. Again \(m_B(h)\ll M\tau^2\). The remaining case \(QR\mid h\) needs only \(m_B(h)\le |B|\ll M\tau\). All these estimates concern actual shell pairs and do not replace them by CRT residues for the final tally.

## 2. Thinning and the universal grid bound

Retain every \(x\in B\) independently with probability \(\pi=2n/|B|\asymp n/(M\tau)\). The total selected size is between \(n\) and \(3n\) with probability \(1-o(1)\). For a fixed positive \(h\), the graph of potential edges \(\{x,x+h\}\) in the shell is a disjoint union of paths, hence can be divided into two matchings. On each matching the survivor-edge indicators are mutually independent. By §1 their mean is \(O(1)\) if \(QR\nmid h\), and \(O(\tau^{-1})\) otherwise. Chernoff and a union bound over \(h\) therefore give simultaneously
\[
     m_X(h)\ll\log n \quad(QR\nmid h),\qquad
     m_X(h)\ll\tau^{-1}\log n \quad(QR\mid h,\ h\ne0)
\]
with probability \(1-o(1)\), initially on the larger sample. Every grid \(D[-K,K]\setminus\{0\}\) contains \(O(K)\) of the first type and at most \(O(M/(QR))\) of the second (regardless of \(D,K\)). Thus its square sum is
\[
       O\!\left((\log n)^2\left(K+\tau^{-2}M/(QR)\right)\right)
                        \ll (\log n)^2 \max(n,K)
\]
since \(1-\beta+2\delta<1\). Restricting to any \(n\) survivors can only reduce it. Formula (1) makes all summands in (3) lie in the same arc of angular width \(O(c)\), giving (3) by their real parts.

## 3. The same sample can certify high true threefold growth

The construction can be made to fail low-fold growth affirmatively rather than merely leaving it untested. For true integer score values let \(E_3\) be the number of equalities between sums of three scores. All tuples with a cross-shore shared root can be bounded deterministically on \(O(n)\) survivors: cancel matching roots. On this high positive shell \(f\) is injective, and any given sum of two remaining scores has \(M^{o(1)}\) representations. To see the latter, depress the cubic by writing \(u=3ax+b\), with \(a,b\) the leading two coefficients. Up to a fixed affine change of score, \(f(x)\) is \(u^3+\kappa u\); the two-term score factors as \((u+v)(u^2-uv+v^2+\kappa)\). On the shell \(u,v\) have the same nonzero sign and this product is nonzero. Divisor bounds and the remaining quadratic give the asserted multiplicity. After cancellation, the shared-root part of \(E_3\) is \(n^{3+o(1)}\).

For proper tuples (no cross-shore shared root), six distinct roots in the full shell contribute \(O(M^{7/2+o(1)})\), by Cauchy between the classical cubic Hua fourth and eighth moments on the full interval. The expected number surviving this thinning is \(O(n^{1+6\delta+o(1)})\). Five distinct roots mean a repeated root in exactly one shore; fix that shore's two roots and one target root, and solve the remaining pair by the same divisor bound. This gives expectation \(O(M^{3+o(1)}\pi^5)=O(n^{1+5\delta+o(1)})\). For four or three distinct roots, fix all but one, which is determined up to \(O_f(1)\) choices by a cubic equation, giving expectations \(O(M^3\pi^4)=O(n^{2+4\delta})\) and \(O(M^2\pi^3)=O(n^{1+3\delta})\). Proper two-root solutions are absent by injectivity. As \(\delta<1/4\), the expected proper count is \(o(n^3)\). Markov, the high-probability grid events, and thinning down to \(n\) simultaneously give \(E_3\le n^{3+o(1)}\). Cauchy on true threefold sums then gives (4).

Thus this example has the required genuine cubic phases and the full raw estimate (2), along with exceptionally many high output characters under arbitrary real quadratic tuning, **but its true threefold growth is large**. It cannot adjudicate a strengthened Fourier gate which also uses the near-sixth low-fold score information.

The [finite runner](../experiments/original_real_quadratic_modulation_barrier.py) checks exact CRT membership, several genuine high modulations and every finite raw grid on two samples; it does not test the asymptotic thinning or (4).

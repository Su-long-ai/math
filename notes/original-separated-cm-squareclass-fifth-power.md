# Native CM squareclasses: an unconditional fifth-power bound for arbitrary separated forecasts

**Unrestricted eighth moment OPEN.** This is an absolute count of actual positive-weight octets whenever their *unreduced numerator squareclass* is a product of two arbitrary separately assigned shore classes. Neither forecast is required to have a short range. No claim that most octets have such a separated class is made.

Write \(L=M^{o(1)}\) (an arbitrary \(M^\epsilon\) loss), \(n=|A|\), and \(f(a)=a^3+\kappa a\), \(\kappa\) fixed. At nonzero physical score \(s\), take the original list of ordered shores \(E\) with four actual roots and that score. Let \(U_s\) be its size, \(W=\sum U_s\le n^4,\ T=\sum U_s^2\). One may keep separate identical copies for upper and lower. The [native split divisor identities](https://github.com/Su-long-ai/math/blob/070ec7d2b561bce9a48c559677b7e19469543c47/notes/support-unary-curvature-fixed-cm.md) give a polynomial-height integer \(N_E\) of multiplicity at most \(L\) for fixed \(s\). Use nonzero gap shores as in that result. Repeated zero-gap shores, if initially included, are harmless **as an octet count**: for \(s\ne0\) a zero gap gives a free equal root and a chord \(f(a)-f(b)=\pm s\), with \(L\) choices by factoring \(a-b\); thus their contribution is at most \(LnW\). At \(s=0\), the four-shore count is at most \(Ln^2\) by the same sum/difference-of-two-cubics divisor bound, so its square costs \(Ln^4\).

For each fixed \(c=0,\pm1\) set \(x=N_E,y=N_F\) and
\[
 A_c(E,F)=2(x+y)(xy-s^2)-cs(x-y)^2.
\]
Use the [integer](https://github.com/Su-long-ai/math/blob/8918943a159b1fae38b4ef0e9ff958ea4d406f94/notes/original-three-unreduced-cm-trace-numerators.md), **not** the reduced Abel trace or its numerator. For \(A_c\ne0\) let brackets denote its class in \(\mathbb Q^\times/\mathbb Q^{\times2}\). All forecasts below are arbitrary nonzero rationals of uniformly polynomial height, not scores or roots to be guessed after the two shores have been read together.

1. For **every** assignment \(D(E),H(F)\), at most \(Ln^5\) real octets have \([A_c]=[D(E)H(F)]\).
2. Let \(r(F)\) be one specified raw root of the second shore (indeed any unary colour taking at most \(b\) values). For arbitrary \(D(E,r(F)),H(F)\) the matching count is at most \(L\sqrt b\,n^2\sqrt T\) when \(T\ge n^5\); for a fifth root this yields the unconditional bound \(L n^{5/2}\sqrt T\) (when \(T\le n^5\) it is trivial). In particular any \(J\) such five-plus-four templates covering a constant proportion of the full nonzero-gap stock force \(T\ll LJ^2n^5\). Pair-dependent deletion from a Cartesian ambient stock is allowed in the **counted matches**, not in the spectral upper.
3. Write \(\mathcal R_s\) for the ordered whole-shore rectangles \((E,F,E_0,F_0)\) whose four nonzero native \(A_c\)'s have square product. Then \(\sum_{s:U_s>0}|\mathcal R_s|/U_s^2\le Ln^5\). This concerns factorization of an integer squareclass around the complete four-root-shore graph, not an older bare-chord rectangle.

**Proof.** On a fresh measuring prime \(p\equiv1\bmod8\), \(p\nmid s\), set \(u=x/s,v=y/s\). Then \(A_c=s^3 k_c(u,v)\), where
\[
 k_0=2(u+v)(uv-1),\qquad k_{\pm1}=(u+v+2c)(2uv-c(u+v)).
\]
The matrix \(K_{c,p}(u,v)=(k_c(u,v)\mid p)\), with Legendre zero at zero, has unnormalized Euclidean operator norm \(O(\sqrt p)\). Its two zeros are graphs of the projective isomorphisms \(v=-u,1/u\) for \(c=0\), or \(v=-u-2c,cu/(2u-c)\) for \(c=\pm1\). Their two source coincidence points are \(\pm\sqrt{-1}\) or \(-c\pm\sqrt{2}\); images are distinct from each other. Straighten these two points on each side to \(0,\infty\). Both maps become multiplication by distinct nonzero constants \(\lambda_1,\lambda_2\). The two bihomogeneous forms of bidegree \((1,1)\) transform with separate projective denominator factors, which are squared in their product. Thus on the torus the kernel is a constant/unitary unary gauges times the multiplicative convolution with \(\chi((t-\lambda_1)(t-\lambda_2))\). Restriction to an affine submatrix does not increase its norm; the boundedly many excluded boundary rows or columns have norm \(O(\sqrt p)\) by Frobenius. For every multiplicative character \(\psi\), the eigenvalue
\[
 \sum_{t\ne0}\psi(t)\chi((t-\lambda_1)(t-\lambda_2))
\]
is \(O(\sqrt p)\) by the [Weil character-sum bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/): writing both characters as powers of a primitive character of order \(p-1\), the exponent at \(\lambda_1\) is exactly \((p-1)/2\) and cannot be cancelled by the other factors. Only three finite roots enter, uniformly in \(\psi\). At distinct such \(p,q\) the CRT kernel for both characters has norm \(O(\sqrt{pq})\) by tensoring.

For \(d=pq\) define the **unweighted actual-root collision**
\[
 P_d=\sum_{s:(s,d)=1}\ \sum_{u\bmod d}
       \#\{E\text{ in the original }s\text{-list}:N_E/s\equiv u\bmod d\}^2.
\]
For distinct uniformly sampled primes \(p,q\equiv1\bmod8\) in \([Q,2Q]\),
\[
 \mathbb E P_{pq}\ll L(W+T/Q^2).
\]
Exact \(N_E=N_{E'}\) costs \(LW\) by the true integer receiver. Otherwise \(pq\) must divide the nonzero polynomial-height difference \(N_E-N_{E'}\); it has \(O(\log M/\log Q)\) prime divisors in the dyad. Use the prime number theorem in the fixed progression \(1\bmod8\) and absorb logs into \(L\). The analogous prime bound is \(L(W+T/Q)\). In the residual \(n\) is a fixed power of \(M\) or larger; more generally arbitrarily subpower \(n\) costs \(L\) trivially. All dyads used below then have many more measuring primes than the bad divisors of any fixed record.

For every squareclass match put
\[
 w_p=1_{p\nmid s}\chi_p(A_c)\chi_p(D(E,r))\chi_p(H(F))
\]
and use the same definition on all nonmatches (rational character set to zero if its numerator or denominator is divisible by \(p\)). All but \(O(\log M/\log Q)\) of these symbols are \(+1\) on a match. With \(P\) the number of primes in the dyad, the match indicator is therefore bounded by \(O(P^{-2})(\sum_p w_p)^2\), **including on nonmatches by positivity**. In the expanded full-stock sum the diagonal costs \(T/P\). For an ordered distinct pair \(p,q\), the two numerator character factors yield the above tensor kernel, the factor \(\chi_{pq}(s^3)\) a fixed sign on each allowed level, and the two forecast products are actual unary weights of absolute value at most one *after fixing the colour \(r\)*. At level \(s\) write \(P_{d,s}\) for its term in \(P_d\). For any colour the upper folded vector has norm \(\le\sqrt{P_{d,s}}\); on the lower side the sum over colours of squared folded norms is \(\le P_{d,s}\), since lower weights split a disjoint positive list. Cauchy in the \(b\) colours thus costs \(\sqrt b\), not \(b\). Summing over levels bounds the off-diagonal contribution by \(O(\sqrt{bpq}\,P_{pq})\), irrespective of gauges. With no fifth-slot dependence put \(b=1\).
Hence the number of matches is
\[
 \ll L\{T/Q+\sqrt b\,(QW+T/Q)\}.
\]
For (1) take \(Q=n\), using \(T\ll Ln^6\): Fourier's fourth-moment divisor bound is \(E_4(f(A))\ll Ln^2\) and \(|\sum_A e(\alpha f(a))|^4\le n^4\). The former follows by counting nonzero sums \(f(a)+f(b)=t\) using the divisor \(a+b\mid t\) then a quadratic, and the zero sum has \(O(n)\) pairs. For (2) take \(Q=\sqrt T/n^2\) when \(T\ge n^5\). For (3) choose independently a random real upper/lower anchor on each occupied level. Its three other edge classes give one template: \(D(E)=A_c(E,F_0)\), \(H(F)=A_c(E_0,F)A_c(E_0,F_0)\), replacing zero forecast factors by one. Only the all-nonzero rectangles are requested. Average (1) over all such anchored templates. This proves all assertions.

The actual zero label \(A_c=0\) has only \(O(Ln^4)\) same-level octets on the divisor charts, since it is a nonidentical polynomial of degree at most two in \(y\) for each \(x,s\ne0\). The same estimates work on a fixed independent upper/lower recut by bounding both collision menus separately; no arbitrary mixed mask was inserted into an operator. The [torus and five-slot regression](https://github.com/Su-long-ai/math/blob/f1373861a3ee83656f1d530b8eb07e7805b78663/experiments/original-cm-numerator-five-slot-weil.py) checks exact graph straightening at five primes and folded signed counts on original roots. **No assertion that the genuine squareclass matrix is flat, or that its full tilted cover has subpower size.** Either would require a new positive theorem; the signed upper by itself cannot establish unrestricted \(E_8\).

The [exact square-sieve regression](https://github.com/Su-long-ai/math/blob/a9bb77f16d4e153af5605c83b038eef2ee2e9c45/experiments/original-cm-squareclass-sieve-on-real-octets.py) also checks the expansion with genuinely lower-dependent rational gauges for both cubics, all three numerators and all five individual probes; it includes more than 29,000 true tilted square matches. These finite tests check conventions, not the asymptotic bound.

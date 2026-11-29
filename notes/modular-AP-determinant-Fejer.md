# Simultaneous-prime obstruction to rank-one modular cubic concentration

Let \(A\subset[1,M]\cap\mathbf Z\) have \(n\) elements, \(B=\{x^3:x\in A\}\), and let \(\mathcal P\) be primes in a dyadic range \(P<p\le2P\), with \(P\ge M^\kappa\) for a fixed \(\kappa>0\); assume all other sizes below have polynomial height in \(M\). The statements about full histograms use \(P>M\) or omission of at most \(O_\kappa(n^2)\) primes for which two distinct actual cubes alias. This last bound follows because each nonzero \(x^3-y^3\) has only \(O_\kappa(1)\) such prime divisors. The single modular AP statements merely require distinct occupied residues.

The arithmetic input is the elementary rank-one cube bound: an integer progression of polynomial-height step and endpoints with \(D\) terms contains at most \(C_\eta M^\eta D^{1/3}\) actual cubes from \([1,M]\), uniformly in its translate. This is the [integer progression bound](cubic-scalar-progression-cuts.md). In particular, a nonvertical real line through two integer points \((i,x^3)\) of distinct index is rational; its integer points with \(i\) in an interval of length \(D\) map into an integer progression of at most \(D+1\) terms. If one also restricts \(i\) to one congruence class modulo \(q\), multiply or divide the index by \(q\): the same bound then uses \(1+\lfloor D/q\rfloor\). Vertical or horizontal degenerate lines contain at most one of the distinct-index/distinct-value points.

## 1. The elementary determinant witness, including an auxiliary-divisor gain

Suppose for each exceptional prime there is a modular arithmetic progression of \(H<p\) terms of nonzero step containing \(K\) distinct occupied cube residues. Select one progression and one actual cube representative per occupied index; this selection can vary arbitrarily with \(p\). Write the representatives as distinct-index points \((i,x^3)\), \(0\le i<H\), where \(x^3\equiv u+vi\bmod p,\ v\ne0\).

Take an integer \(Q\ge1\) with \(2Q\le H\) and
\[
C_\eta M^\eta H^{1/3}Q^{2/3}\le cK
\tag{1}
\]
for a sufficiently small absolute \(c>0\). For each integer \(q\in[Q,2Q]\), split the points into index classes modulo \(q\). In a class of \(k\) points, collinear ordered triples of distinct points are at most \(O(C_\eta M^\eta (1+H/q)^{1/3}k^2)\): take the first two points and use the line bound. Thus a class of size \(k\) above a suitable constant times \(C_\eta M^\eta(1+H/q)^{1/3}\) supplies \(\gg k^3\) noncollinear ordered triples. By (1), these classes together retain at least \(K/2\) points. Jensen yields \(\gg K^3/q^2\) witnessed triples.

Summing over \(q\in[Q,2Q]\) yields \(\gg K^3/Q\) pairs \((q,\text{triple})\) per prime. At the selected progression a fixed root triple appears at most \(M^{O(\eta)}\) times, since \(q\) divides its nonzero integer index gaps, bounded by \(H\). Each qualifying triple gives a nonzero integer
\[
D_{x,y,z,a,b}=a(z^3-x^3)-b(y^3-x^3),\qquad
a=(i_y-i_x)/q,\quad b=(i_z-i_x)/q,
\]
which is divisible by \(p\), since \(q<p\) is a unit modulo \(p\). The coefficient sizes are at most \(H/Q\), and \(D\) has polynomial height. A fixed \((x,y,z,a,b)\) can witness only \(O_\kappa(1)\) such primes. This proves
\[
\#\{\text{exceptional }p\}\ll_{\kappa,\eta}M^{O(\eta)}(n/K)^3 H^2/Q .
\tag{2}
\]
The largest allowed \(Q\) in the main range is \(\asymp M^{-O(\eta)}K^{3/2}/H^{1/2}\) (reduce it to ensure \(2Q\le H\)), giving \(M^{O(\eta)}n^3H^{5/2}/K^{9/2}\) whenever this choice is feasible and at least a constant. At \(n\asymp M^{1/2}\), \(K=M^{1/2-o(1)}\), \(H=M^{1+o(1)}\), all but \(M^{7/4+o(1)}\) primes admit no such progression. Here and below displayed subpower notation permits fixed \(\eta\) arbitrarily small in a quantitative version.

A useful unweighted alternative is to divide the index interval into consecutive blocks of length \(D\) satisfying \(C_\eta M^\eta D^{1/3}\ll KD/H\) and \(D\le H\). Exactly the same argument on occupied blocks yields \(\gg K^3D^2/H^2\) nonzero witnesses, each specified by its roots and two unnormalized index gaps at most \(D\). Thus \(\#p\ll(n/K)^3H^2\), weaker than (2) but valid for counting **modulus/dilation pairs**: for fixed prime and witnessed actual root pair and nonzero unnormalized index gap the modular dilation is recovered uniquely. After dividing out auxiliary \(q\), this last uniqueness is lost; the improved factor \(1/Q\) in (2) is asserted only for the number of primes admitting a model, not all models or all dilations.

## 2. Histograms and parallel short-interval covers of actual differences

Omit the alias primes if needed. For each prospective prime \(p\) and nonzero dilation \(a\bmod p\), partition \([0,p)\) into intervals of length \(H<p\) (last possibly shorter), and let \(k_i\) count the representatives of \(aB\bmod p\) in them. Suppose a prime has a dilation with
\[
\sum_i k_i^2\ge \sigma n^2 .
\tag{3}
\]
For a fixed \(q\in[Q,2Q]\), refine each bin by modulo \(q\); if refined occupancies are \(k_{i,r}\), Cauchy gives \(\sum_{i,r} k_{i,r}^2\ge \sigma n^2/q\). The bins with occupancy below \(C M^\eta(1+H/q)^{1/3}\) contribute at most this threshold times \(n\). Thus, provided
\[
1\le Q,\qquad 2Q\le H,\qquad C_\eta M^\eta H^{1/3}Q^{2/3}\le c\sigma n,
\tag{4}
\]
the rich bins retain at least half the square mass. Their sum of cubes is at least \((\sum_{\rm rich} k_{i,r}^2)^2/n\), hence \(\gg\sigma^2 n^3/q^2\). Their collinear triples are controlled as in Section 1. Consequently \(\gg M^{-O(\eta)}\sigma^2 n^3/Q\) distinct root triples per prime have both gaps divisible by some \(q\), with normalized gaps of absolute value at most \(H/Q\), with nonzero determinant. Global witness counting now gives
\[
\#\{p:\ (3)\text{ for some }a\}\ll_{\kappa,\eta}
M^{O(\eta)}\sigma^{-2}H^2/Q.
\tag{5}
\]
Take \(Q\asymp M^{-O(\eta)}(\sigma n)^{3/2}/H^{1/2}\) where admissible. Add \(O_\kappa(n^2)\) for the omitted alias primes if all primes are considered. Counting all \((p,a)\) without division is possible with \(Q=1\) and, where needed, short-block refinement; it does not have the \(1/Q\) improvement.

Now suppose \(a\) sends at least \(\delta n^2\) genuine marked ordered differences of \(B\) into a union of \(J\) intervals of length at most \(H\) modulo \(p\). Then (3) holds with \(\sigma\gg\delta/J\). Indeed for each target interval and every contributing pair of bins the difference of bin indices is in a fixed list of \(O(1)\) possible offsets (allowing the two possible integer wrap shifts by \(p\)). For each offset \(\sum_i k_i k_{i+s}\le\sum_i k_i^2\). Sum over the target intervals and offsets. This proof does not care whether the selected graph edges were produced by BSG or any other method; they are actual differences and their modular cover may depend on the prime. Therefore a large scalar chord component with small doubling and many actual endpoints cannot, on most polynomial-height primes past the right-hand side of (5), admit such a parallel cover. In the critical case \(\delta=M^{-o(1)}\), \(JH=M^{1+o(1)}\), one can take \(Q\asymp M^{1/4-o(1)}/J\) and (5) costs at most \(M^{7/4+o(1)}J\) primes if \(J\le M^{1/4-\epsilon}\). This includes covers by many long parallel rows, but not a balanced rank-two \(M^{1/2}\times M^{1/2}\) presentation.

## 3. Fejér interface for real cubic large values

Write \(F_p(k)=\sum_{x\in A}\exp(2\pi i kx^3/p)\). For any \(b\in\mathbf F_p\), \(a\ne0\), \(L\ge2\), and \(H\asymp p/L\), the Fejér identity and positivity give
\[
\sum_{|j|<L}(1-|j|/L)|F_p(b+ja)|^2
\le \sum_{x,y\in A} K_L\bigl(a(x^3-y^3)/p\bigr)
\ll L\sum_i k_i^2.
\tag{6}
\]
The first bound uses \(K_L(t)=L^{-1}|\sum_{\ell=0}^{L-1}e(\ell t)|^2\ge0\), with the initial phase \(e(b(x^3-y^3)/p)\) discarded by triangle inequality. For the second, \(K_L(t)\ll L/(1+(L\|t\|)^2)\); pairs with cyclic differences of size \(O(2^rH)\) cost \(O(2^r\sum_i k_i^2)\) by the same bin-offset argument, so sum the dyadic \(2^{-2r}\) bounds. One may fix \(H\) across the dyadic prime family and choose \(L\asymp p/H\) separately for each prime. Thus a weighted affine-frequency-AP mass \(\gg \sigma L n^2\) implies (3), and the number of primes supporting it obeys (5). In the critical case \(H\asymp M\), \(\sigma=M^{-o(1)}\), it is excluded for most primes of size \(M^{7/4+\epsilon}\).

The real eighth moment \(E=\int_{\mathbb T}|\sum_{x\in A}e(\alpha x^3)|^8d\alpha\) is no larger than the modular eighth moment for **every** prime, since all exact collisions survive. At \(n\asymp \sqrt M\), \(E\ge n^{6-o(1)}\) and \(P=M^{7/4+\epsilon}\), the zero-frequency modular contribution \(n^8/p\) is negligible. For almost all such primes the modular fourth moment is \(O_\eta(M^\eta n^2)\): its integer part follows from binary cube factorization, and its average nonexact part is \(O_\kappa(n^4\log P/P)\), since a nonzero four-cube score has only \(O_\kappa(1)\) prime divisors in the range. Positivity and Markov suffice. Truncating the eighth using the fourth then shows there are \((p/n^2)M^{-o(1)}\) nonzero individual large frequencies of amplitude \(nM^{-o(1)}\). This is comparable to the AP length \(p/H\), but it does not require concentration in an affine AP. Equation (6) and (5) actually show that those peaks, if near extremal, must be dispersed across these progressions. A rank-two Bohr model can be diffuse in precisely this sense; the complete argument does not force a rank-one model from real eighth energy and does not improve the generic eighth-moment bound.

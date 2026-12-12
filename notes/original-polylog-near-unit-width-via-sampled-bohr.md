# Near-unit width with merely polylogarithmic deficit

**Proved near-unit spectral restriction; unrestricted scalar eighth moment remains OPEN.** Let \(f\) be a fixed integral cubic, \(X\subset[-M,M]\cap\mathbb Z\), \(n=|X|\), \(n\le 2M+1\), and suppose \(M\le n^{C_0}\) for some fixed \(C_0\). Set \(L=\log(3M)\) and \(F(\theta)=\sum_{x\in X}e(\theta f(x))\) on the original circle. For each fixed \(0<\eta<1/2\), there is a fixed \(B_0\) depending on \(f,\eta,C_0\) such that for sufficiently large \(n\)
\[
 \boxed{\quad
  |\{\theta: |F(\theta)|\ge (1-u)n\}|
               \ll n^{-3+\eta}\qquad (0\le u\le L^{-B_0}).\quad}         \tag{1}
\]
This removes the need for a polynomially small deficit in the [previous fixed-rank RMS inverse](https://github.com/Su-long-ai/math/blob/c88b46909d23bf9c21c40d71d9d5af7279898b1d/notes/original-rms-lag-bank-long-range-inverse.md) at this near-unit endpoint. It does not give an upper for a fixed fraction of \(n\), or infer near-unit dominance for a general eighth moment.

The new step is a finite sample of the **same** physical almost-period set from the integer random walk. It converts its average phase control into a tremendously dilatable no-wrap chart, with only \(O(\log M)\) tested directions. This combines with the [short Bohr rank packing](https://github.com/Su-long-ai/math/blob/6fdc1c5f63f6af853c56cfb83d1cfff360a250c6/checkpoints/original-short-bohr-rank-and-single-log-eighth-saving.md) but does not invoke a polynomial-scale Nguyen--Vu inverse at polylogarithmic iterate length.

## 1. From true high frequencies to one ordinary prime bank

Put \(Q=\lceil n^{3-\eta}\rceil\) and \(\Omega=\{\theta:|F(\theta)|\ge(1-u)n\}\). If \(|\Omega|>1/Q\), then for each prime \(q\in[Q,2Q]\) there are two **actual** points of \(\Omega\) whose nonzero difference is \(a_q/q\bmod1\). Indeed the mean over the true \(q\)-orbit fibres is \(q|\Omega|>1\). Primality makes \(a_q\) a unit. On each of the two points, the vector \((e(\theta f(x)))_{x\in X}\) is at squared normalized \(\ell^2\) distance at most \(2u\) from a unit constant vector. The triangle inequality applied to their pointwise quotient gives
\[
                         |F(a_q/q)|\ge (1-4u)n.
\]
This uses a difference of two true high values, not arbitrary approximants to individual angles.

Let \(\nu\) be the probability of the genuine ordinary integer \(f(x_1)+f(x_2)-f(x_3)-f(x_4)\) for four independent uniform roots of \(X\). It has nonnegative characteristic function \(\phi=|F/n|^4\). Its largest atom is at most \(\nu(0)=T_4(X)/n^4\ll_f L^2/n^2\), using the [general-cubic weighted fourth-moment broadcast](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md). The largest-atom claim also follows by Fourier inversion and positivity of \(\phi\). By \(1-\phi(a_q/q)\ll u\) and the elementary cosine-to-square comparison on \([-1/2,1/2]\), the centered representatives of \(a_q t\bmod q\), \(t\sim\nu\), have root mean square at most
\[
                         R=\max(1,C_1 Q\sqrt u)
\]
at every prime in the bank, with a sufficiently large absolute \(C_1\). Symmetry allows the ordinary centered mean to be zero (randomize endpoint signs if needed).

Choose a fixed large parameter \(A>2\) below, \(N=\lfloor L^A\rfloor\), and let \(h=\lceil L^{2A+6}\rceil\). Choose \(B_0>2A+10\). The actual prime count \(K\gg Q/\log Q\) and polynomial score height ensure
\[
                         K\gg D\sqrt h\,R,
\]
with a margin tending to infinity. Here \(D=O_{f,C_0,\eta}(1)\) bounds the number of bank primes dividing any nonzero difference of two \(h\)-fold lag sums: each prime is at least \(Q\) and the difference has height \(O_f(h M^3)\). If \(R=1\), the displayed margin is even larger.

As in the original diffusive proof, if \(Z\) is a sum of \(h\) independent genuine integer lags, the centered representative sums lie with fixed probability in an interval of length \(O(\sqrt h R)\) by Chebyshev. Cauchy on that many residues gives \(\Pr(q\mid Z-Z')\gg(\sqrt h R)^{-1}\) for every bank prime, with \(Z'\) independent. Sum over the bank: its nonzero integer divisibility costs at most \(D\), whereas \(Z=Z'\) pays all \(K\). Hence
\[
                  \rho_h=\Pr(Z=Z')=\int \phi^{2h}
                              \gg (\sqrt h R)^{-1}.
\]
For some integer \(j\ge1\), the true set \(E=\{\theta:h(1-\phi(\theta))\le j\}\) has \(|E|\gg e^j\rho_h\). Otherwise sum the successive unit layers using \(\phi^{2h}\le e^{-2h(1-\phi)}\). Thus \(j=O(L)\). Averaging the genuine phase residual first in \(\nu\) and then on this same \(E\) gives a set \(S_0\) of lags of \(\nu\)-mass at least \(1/2\) with
\[
             \frac1{|E|}\int_E |1-e(\theta t)|^2\,d\theta\le4j/h
                         \qquad(t\in S_0).                       \tag{2}
\]

## 2. The finite sampled chart, its volume, and its true rank

Fix an integer \(H_0\) of polynomial height containing the whole actual lag support in \([-H_0,H_0]\), and put \(\delta=1/(100N)\). Sample \(J=\lceil C_2 L\rceil\) independent angles \(\theta_i\) uniformly from the **one same** set \(E\); the constant \(C_2\) may depend on the polynomial height exponents and \(A\). There is a sample with both of these properties:
* every integer \(z\) with \(|z|\le NH_0\) has its sample mean of \(e(z\theta_i)\) within \(1/10\) of its true mean on \(E\);
* the set \(P=\{t\in[-H_0,H_0]\cap\mathbb Z: |e(t\theta_i)-1|\le\delta \text{ for every }i\}\) retains at least \(1/4\) of the **same** \(\nu\)-mass.

The first assertion fails with probability \(<1/10\) by Hoeffding on the real and imaginary bounded coordinates and a union bound over polynomially many \(z\). For the second, (2) and Markov show that for each \(t\in S_0\) the probability some sampled phase exceeds \(\delta\) is \(O(J j/(h\delta^2))=o(1)\). The expected lost \(\nu\)-mass from \(S_0\) is \(o(1)\), so loss of \(1/4\) has probability \(o(1)\). Both events therefore hold at once; the angles are fixed from now on.

Every \(z\in NP\) has \(|z|\le NH_0\) and \(|1-e(z\theta_i)|\le N\delta=1/100\). Its true mean over \(E\) has modulus at least \(4/5\) by the sample certificate. Parseval for the indicator of \(E\) gives
\[
             |NP|\ll |E|^{-1}\ll \sqrt h R,\qquad
             |P|\gg_f n^2/L^2                                   \tag{3}
\]
(the lower bound uses the largest atom and the retained mass).

Let \(\beta=\arcsin(\delta/2)/\pi\), and use the vector
\[
                       v_t=(t/H_0,\ \langle t\theta_1\rangle,
                                      \ldots,\langle t\theta_J\rangle)
                            \quad (t\in P).
\]
The *first coordinate is real and is not wrapped*. As before \(\langle\cdot\rangle\) denotes the centered representative in \([-1/2,1/2)\). Let \(\Gamma\) be the integer span and \(V\) the real span of these vectors. On \(V\), \(\pi(v)=H_0v_0\) is an exact linear integer reading on \(\Gamma\); each other coordinate of a lattice vector is congruent to \(\pi(v)\theta_i\bmod1\). These statements show discreteness: a sufficiently small vector has zero first reading and integer remaining coordinates, hence is zero. Thus \(\Gamma\) is a full lattice on \(V\), and for
\[
 C=\{v\in V: |v_0|\le1,\ |v_i|\le\beta\ (1\le i\le J)\}
\]
we have \(P=\pi(\Gamma\cap C)\) exactly. Since \(N\beta<1/2\), distinct vector sums of at most \(N\) chosen lifts give distinct integer readings. No interval of continuity of the finite angular sample is assumed.

Let \(r=\dim V\le J+1\). In the case \(r>0\), take a maximum-determinant basis from \(P\)'s vectors, putting all these vectors in coefficient box \([-1,1]^r\). For each choice \(0\le a_i\le\lfloor(N-1)/(3r)\rfloor\), the translate by \(3\sum a_i v_i\) of that set is inside the same true \(N\)-fold sum and disjoint from all other such translates in coefficient coordinates. Consequently
\[
 r\log(1+\lfloor(N-1)/(3r)\rfloor)
 \le \log(|NP|/|P|).
\]
The right side is \(O(\log n)\) by (3); the left logarithm is at least a constant multiple of \((A-1)\log L\) since \(r=O(L)\). Hence
\[
                     r\ll \frac{\log n}{(A-1)\log L}.             \tag{4}
\]
The constant in (4) can be taken absolute (increase the large-\(n\) threshold depending on the fixed \(A\)); if \(r=0\) the lower bound in (3) already fails.

## 3. Return to genuine roots

The \(\nu\)-mass retained by \(P\) is at least \(1/4\), so by fixing the other three genuine roots one translate or reflection of \(P\) hosts the scores of at least \(n/4\) actual roots. Applying the [physical address-lattice cubic occupancy estimate](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-physical-dual-sieve-near-log-rank.md) gives
\[
 n\ll_f |P|^{1/3}\exp\big(O_f((r+1)\log L)\big)
       \ll n^{1-\eta/3+O_f(1/(A-1))+o(1)}
\]
by \(R\le O(Q+1)\), (3), and (4). First choose \(A\) sufficiently large depending on \(f,\eta\), then \(B_0>2A+10\). The right exponent is strictly below one. Thus the assumed genuine \(\Omega\) has measure \(\le1/Q\), which proves (1). In particular the eighth mass on this very-near-unit band is at most \(O(n^{5+\eta})\) by \(|F|\le n\). This is not a bound on the complementary band.

The [finite regression](../experiments/original-polylog-near-unit-width-via-sampled-bohr.py) checks the sampled-lift readback, true no-wrap repeated sums, divisor multiplicities, and exact transfer from pairs of high complex averages. Sampling estimates, rank growth and the asymptotic conclusion above are proved analytically; the fixtures do not prove a uniform spectral inequality by extrapolation.

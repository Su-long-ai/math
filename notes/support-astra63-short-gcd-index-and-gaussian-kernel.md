# Two genuine constraints on improving the short-read modulus sieve

This note records a primitive-index counterexample and an exact Gaussian reformulation. It does **not** solve the affordable-modulus supply in the [Hermite cubic occupancy theorem](https://github.com/Su-long-ai/math/blob/db9fc6d/checkpoints/original-cubic-occupancy-hermite-physical-kernel.md).

## 1. Full short span does not control the primitive reading gcd

For arbitrarily large rank \(r\) and any fixed \(R\ge1\), there is a Euclidean unit ball \(E\), a full lattice \(\Gamma\), and a primitive integral reading \(\pi:\Gamma\to\mathbb Z\), for which
\[
 \operatorname{span}(\Gamma\cap RE)=\mathbb R^r,\qquad 
 \pi(\langle\Gamma\cap RE\rangle)=q\mathbb Z,\qquad
 q=\exp(\Omega_R(r\log r)).
\]
Moreover, \(B=|\pi(\Gamma\cap E)|=3\). Thus this is an obstruction to **blindly bounding the short-generated index**, not a counterexample to the desired missing-modulus assertion when measured against \(B\).

For the construction choose a prime \(q\asymp(c\sqrt r/R)^r\) by Bertrand's postulate with \(c>0\) a sufficiently small constant, and choose \(a\) uniformly in \(\mathbb F_q^r\) conditional on \(a_1\ne0\). Put
\[
   \Gamma=\mathbb Z^r+\mathbb Z\,\widetilde a/q,\qquad \pi(z)=qz_1
\]
for an integer representative \(\widetilde a\). Each of the \(q-1\) noninteger cosets has residue vector distributed uniformly among the \(q^{r-1}(q-1)\) vectors with nonzero first coordinate. A noninteger coset meets \(RE\) only if its residue vector has an integral representative in \(q R E\). By the ordinary disjoint unit-cube comparison,
\[
 \#(\mathbb Z^r\cap q RE)
 \le\operatorname{vol}\big((qR+\sqrt r/2)E\big)
 \le (C qR/\sqrt r)^r
\]
for a numerical \(C\); the volume of the Euclidean unit ball is at most \((C'/\sqrt r)^r\) by the gamma-function formula. The expected number of noninteger cosets meeting \(RE\) is at most \(2q(CR/\sqrt r)^r<1\). Choose a realization with none. Since \(R\ge1\), the ordinary unit vectors already give full short span and generate precisely \(\mathbb Z^r\); because \(a_1\ne0\bmod q\), \(\pi(\Gamma)=\mathbb Z\). At unit radius the actual readings are \(0,\pm q\).

For a descending chain \(\Gamma_i=\{z\in\Gamma:q_i\mid\pi(z)\}\), fix one interval of stages with identical short span \(W\), and write \(H_i=\langle\Gamma_i\cap RE\rangle\), \(I_i=[\Gamma_i\cap W:H_i]\). A productive factor of prime index \(p\) in both \(\Gamma_i\cap W\) and \(H_i\) gives
\[
 I_{i+1}=I_i[H_i\cap\Gamma_{i+1}:H_{i+1}].
\]
If the prime-power step instead preserves every short point and has primitive index \(p^a\), then \(I_{i+1}=I_i/p^a\). Both identities are the sublattice index formula. The latter step can spend index newly created by productive steps without any short-span drop. Counting actual dimension drops alone does not prove a recharge bound.

## 2. Exact Gaussian elimination of the reading kernel

Milman's \(M\)-ellipsoid covering theorem lets one pass to Euclidean balls for the missing-modulus issue at cost \(e^{O(r)}\). To see the relevant direction, cover \(C\) by that many translates of \(E\). If there is no nonzero \(q\)-divisible reading in \(2E\), each translate has at most one such reading in \(C\). Its total set of surviving distinct readings has size \(e^{O(r)}\), so a final small prime avoids the nonzero values when readings have polynomial height. Conversely the cover of \(E\) by translates of \(C\) gives \(|\pi(\Gamma\cap E)|\le e^{O(r)}|\pi(\Gamma\cap C)|\), using differences within each cell and a fixed dilation for \(2C\). If only actual integer readings in \(C\) have bounded height, one can first intersect \(C\) with the corresponding symmetric \(\pi\)-slab; projection of an \(e^{O(r)}\)-translate cover then bounds the continuous width of \(E\) by \(e^{O(r)}\) times the slab width.

In Euclidean normalization let \(K=\Gamma\cap\ker\pi\), \(\Gamma_q=\{z\in\Gamma:q\mid\pi(z)\}\), and let \(\Theta_\sigma(S)=\sum_{v\in S}e^{-\sigma|v|^2}\) on a lattice or a lattice translate. For each integer reading \(y\) attained by \(\Gamma_q\), choose a shortest representative of norm \(N(y)\). Then, exactly,
\[
 \frac{\Theta_\sigma(\Gamma_q)}{\Theta_\sigma(K)}
   =\sum_y \frac{\Theta_\sigma(v_y+K)}{\Theta_\sigma(K)},\qquad
 e^{-\sigma N(y)^2}\le
 \frac{\Theta_\sigma(v_y+K)}{\Theta_\sigma(K)}
 \le 2^{\dim K/2}e^{-\sigma N(y)^2/2}.
\]
The lower bound is pairwise averaging over \(k,-k\), using \(\cosh\ge1\). For the upper bound split the Gaussian in half and use that the theta mass of any translate is maximized at the origin (Poisson summation on \(K\); an orthogonal component only decreases it), and
\(\Theta_{\sigma/2}(K)\le2^{\dim K/2}\Theta_\sigma(K)\) by Poisson at zero. With \(\sigma\asymp r+1\), these bounds compare the ratio to the distinct count in the unit ball up to \(e^{O(r)}\), from below and above: the lower follows from \(N\le1\), the upper by dyadic (or integer) shells and the fixed-subgroup covering inequality \(B_q(sE)\le(1+O(s))^r B_q(E)\). There is therefore no point-count loss from arbitrarily many kernel representatives.

Poisson on the full lattice expresses the \(\Gamma_q\) numerator by a dual sum on the cosets \(j\pi/q+\Gamma^*\), with the appropriate cyclic image order, not necessarily \(q\). This gives a well-posed alternative to taking a single very short \(p\)-unit step. It does **not** show that some affordable modulus avoids concentration in those dual cosets. Likewise, a signed symmetrization of Gaussian translations by a \(p\)-unit step costs \(O(\sigma p^2\|v\|^2)\) in the phase-free one-prime factor (or \(O(\sigma p^6\|v\|^2)\) if all \(p^3\) residues are filled at once); with \(\sigma\asymp r\), existing one-vector packing still has a rank-dependent cutoff.

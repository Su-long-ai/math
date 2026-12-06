# Ordinary gap dispersion for every large actual marginal of the weighted scalar optimizer

Let q=8/(5+κ), 0<κ<1, and w be the [global scalar optimizer](https://github.com/Su-long-ai/math/blob/ea37b272a528f7918ddf6677f65900202d1dccb9/notes/original-two-sided-hereditary-and-weighted-optimum.md), normalized by Σ w_x^q=1. Write K=T(w), μ(x)=w_x^q and π for the actual normalized weighted scalar eight-root law. By stationarity **each π-slot has marginal μ**. These are not an indicator extremizer and not an independently chosen measure. Take any subprobability 0≤σ≤μ, of mass s>0, p=σ/s, and effective size N=1/Σ p_x². For independent draws from the displayed **one-root** marginal p one has
```
E_raw(p):=Σ_h (Σ_{x−y=h}p_x p_y)^2
 ≤ M^{o(1)} N^{-1} (K s^{3−κ} N^κ)^{-2/11}.                (1)
```
One can take the minimum with the unconditional 1/N. In particular s=1 gives a power-saving relative to μ's own effective-size scale whenever the actual optimizing K is a fixed power of M. This transfers [the indicator inverse/peer bound](https://github.com/Su-long-ai/math/blob/363f40dfd45da8c95f867a9afa810f33eb312f84/notes/original-hereditary-raw-energy-diffusion.md) onto the same weights used by the independent native arithmetic work, not merely back to an unweighted set of similar size.

**Dyadic proof.** For every actual subset C, if W=max_{x∈C} w_x, the exact π-slot law and Hölder on the genuine mixed eight-fold integral give
```
K μ(C) ≤ T(w·1_C)^{1/8} K^{7/8},
T(C) ≥ K μ(C)^8/W^8.                                    (2)
```
Partition by dyadic sizes of σ and μ simultaneously. On a class B with σ_x≈a, μ_x≈b≥a up to constants, every C⊂B satisfies T(C)≳K |C|^8 b^{8(1−1/q)}≥c_q K |C|^8 a^{3−κ}. Apply the actual raw Reiher–Schoen theorem inside B: with n_B=|B| and J=n_B³/E_+(B), C can be taken of size ≫n_B J^{-1/2} and |C−C|≪J^4 |C|. The authentic scalar full-difference-layer bound T(C)≤M^{o(1)}|C−C| |C|⁴ was proved in the linked indicator note, including the l=0 term. Comparing gives
```
 J ≥ M^{-o(1)} [K a^{3−κ} n_B³]^{2/11}
   ≍ M^{-o(1)} [K s_B^{3−κ} n_B^κ]^{2/11},
```
where s_B=Σ_B σ. Let e_B=Σ_B σ_x²≈s_B²/n_B. Raw coefficients are nonnegative, so the actual energy of σ 1_B is at most (O(a))⁴ E_+(B). Substitution yields
```
 E_raw(σ 1_B) ≤ M^{o(1)} K^{-2/11} e_B^{1+2κ/11} s_B^{(16−2κ)/11}.  (3)
```
Hölder/Minkowski for the ordinary Fourier L⁴ norm sums the polylogarithmically many (σ,μ)-dyads, bounding e_B by e=Σ σ² and s_B by s. There is no minimum atom hypothesis: if K s^{3−κ} N^κ≤1, the elementary Young bound E_raw(p)≤1/N suffices outright. Otherwise s≥M^{-O(1)}, since N≤|A|≤M, K is polynomial (e.g. T(w)≤(Σw)^8≤|A|^8), and κ is fixed. Hence atoms σ≪M^{-C} have arbitrarily negligible total and Fourier norm by taking a large fixed C; larger σ ensure also μ≫M^{-C}. Divide (3) summed over dyads by s⁴ and use e=s²/N to obtain (1).

**Original-event use, without independence substitution.** For any event or mask 0≤W(octet)≤1 on the original weighted octets, take σ_i(x)=E_π[W·1_{X_i=x}]. Then σ_i≤μ and s=E_π W, so (1) applies to each conditional marginal, no matter how W was selected on all eight roots. For two such marginals p_i,p_j the collision probability of a nonzero integer linear combination uX−vY of their **independent** draws is at most √(E_raw(p_i)E_raw(p_j)), by the ordinary Fourier Cauchy–Schwarz bound. A genuine product of independent reference octets with that fixed entire mask is allowed. A pair of coordinates of *one* marked octet need not be independent and is not covered by this corollary. Nor is there a cost-free deduction at every exact t: for a rare conditioning one must keep s^{3−κ}, not erase it.

**A useful super-root prime law.** For normalized p let d(h)=Σ_{x−y=h}p_xp_y and d_ℓ its reduction at a prime ℓ∈[Q,2Q]. Parseval/large sieve at the nonzero fractions r/ℓ give
```
Σ_{ℓ∼Q} ||d_ℓ−1/ℓ||_2² ≤ C(M/Q+Q) E_raw(p).
```
This uses an interval of length O(M) for raw differences, and the [Montgomery–Vaughan additive large sieve](https://doi.org/10.1112/S0025579300004708). Consequently the average (over these primes) of ||d_ℓ−Haar||_1² is at most O(log(2Q))(M/Q+Q) E_raw(p). In the effective critical window M/Q+Q ≤ N (K s^{3−κ}N^κ)^{2/11} M^{-η} this is power small. This is a bank-wide law for the *independent raw pair marginal of the selected actual stock*; it is distinct from the already stronger [conditional original signed-gap law](https://github.com/Su-long-ai/math/blob/e310cc2408c2f4960a080507a7ffd161470045b8/notes/support-denominator-gap-overheight-packet.md) in its own original indicator problem. The modulus may not be identified with a level divisor or with a record-dependent prime without a separate comparison. No unrestricted cubic upper follows from (1).

# Smooth four-number energy: first durable frontier

2026-12-15 UTC · `L-goldbach-polylog-friable-dyadic-additive-energy`

**OPEN.** Need one fixed $\delta>0$ with $E^+(F_X)\ll X^{3/4-\delta}$.
No claim or submission to the upstream desk.

**PROVED.** [The primitive envelope note](../notes/polylog-friable-energy-primitive-envelope.md)
reduces a fixed-power excess to a single macroscopic height, a fixed
coefficient quadruple and four globally disjoint prime palettes.
Outside an $X^{-o(1)}$ selection cost and an $o(E)$ deletion, the
remaining actual numbers are squarefree, pairwise coprime and
supported on primes $(\log X)^{6/5}<p\le(\log X)^{3/2}$.
The coefficients are subpower and retain the signed integer equation.
The derived reduction uses matching-height $L^4$ bounds for
multiplicative divisibility classes. It does not use smoothness
of translated quotients. The large shared-gcd-product sector also
has an unconditional fixed power saving.

**Falsifiable next target.** Bound fixed-coefficient signed collision
counts on these private squarefree prime alphabets, invariant under
the *actual* order of two marked divisor splits and their CRT
projections. An ordinary AP cap or single-mark count only balances
the list of possible moduli; do not count two selected marks as
independent without evidence. Look for power-saving dispersion
or a truly fewer-degree-of-freedom decoder. Current paper and
finite work do not establish that missing bound.

[Exact verified Actions run](https://github.com/Su-long-ai/math/actions/runs/49481918246/job/152327243576)
passed all sum/difference and primitive gcd checks through the fixed
finite scale. At $X=2^{21}, y=55$ the run recorded 11,516 roots,
$E=30,493,956,988$ and diagonal term $265,224,996$. At these
heights the smooth count has substantial subpower factors; none
of the runs certifies an exponent.

The [geometric/sieve counterfeit](../notes/polylog-friable-energy-sieve-barrier.md)
describes exactly which non-smooth proxies cannot close the receiver.

[Reproducible ledgers](../experiments/polylog_friable_energy.cpp)
check exact integer counts, the diagonal term and primitive
pair-gcd identities. Finite energy sizes are not a theorem.

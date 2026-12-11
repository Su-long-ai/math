# Cubic-denominator physical spacing and an actual synchronized near-full endpoint

This gives two independent statements relevant to [the same-native-winner high-angle graph](https://github.com/Su-long-ai/math/blob/f11fc1fe662cf4bee65375ac443cc0ca03017a8b/checkpoints/original-one-native-winner-two-true-high-angles-and-ledger.md). The first applies an unconditional short-arc spacing bound to the genuine one-step neighbours. The second is an explicit original-cubic, primitive critical-height, genuinely near-full endpoint obstruction to any **undetuned** absolute joint upper or to treating a long rational-branching tree as separated peaks. The endpoint itself IS removed by the rich-lattice detuning test. Neither statement closes the unrestricted eighth moment.

## 1. Prime-power local spacing by true denominator energy

For e=2 or 3 take genuinely reduced fractions a/q^e with positive integer q≈P (in particular primes). In any arc of length ∆≪P^{-e} they have local multiplicity at most

    L (1+∆P^{2e})^{1/2},  L=P^epsilon.                       (1)

The fractions can wrap across the real origin; choose integer numerator lifts near a single anchor to avoid any artificial wrap problem. If the set is nonempty take one member b/p^e as anchor. There is at most one numerator in the arc for each q (subdivide the arc into O(1) smaller arcs if necessary). For its actual q set B, assign the integer

    k_q=b q^e−a p^e,             |k_q|≪∆ P^{2e}.

The number of genuine ordered four-tuples of q's with k_q1+k_q2=k_q3+k_q4 is at least |B|⁴/O(1+∆P^{2e}), by Cauchy on the support of the sum of two k labels. Reduction modulo p^e, and gcd(b,p)=1, force p^e | q1^e+q2^e−q3^e−q4^e. This last integer is at most O(P^e), so there are only O(1) exact signed levels. Each such level on the **actual B** contributes at most its true fourth moment by Haar and the triangle inequality. That fourth moment is at most L|B|²: a nonzero q1^e−q2^e factors by the true gap and fixing the gap leaves a degree at most two equation for one raw endpoint; the e=2 and e=3 zero terms have only the actual diagonal because q>0. Comparison proves (1). In particular the proof uses no assumption about approximate equidistribution of the rational numerators; it even works for composite denominator roots in the stated dyad.

For the f11 graph, each nonzero a mod p² has actual lifts (a+ip²)/p³, whose reduced denominators are p³ if p∤a and p² otherwise. In the latter case apply (1) separately with e=2. At critical height M≈n², P=n^{1+β} with 0<β<1, and physical spacing M^{-3}, the one-step multiplicity is at most L(1+P³/M^{3/2})≈L n^{3β}; direct Farey spacing would give 1+P⁶/M³. Thus if one actual high vertex has D distinct allowed numerators at each of ≫P/log P prescribed or actual typical primes, choose one actual high neighbour per numerator. At least

    P D / [L(1+P³/M^{3/2})]

of the chosen actual endpoints can be retained with physical separation comparable to M^{-3}. Identities across two different primes cannot merge reduced fractions. This does not count several aliases of a single numerator. It is only a first-generation statement: in a thick tree two adaptive paths with different prime prefixes can land near the same endpoint, and (1) is about an individual prime-power fraction, not adaptive sums of them.

For literature comparison, [Baier–Corrigan–Lynch–Zhao, arXiv:2611.38704, Proposition 6.1](https://arxiv.org/html/2611.38704#S6.SS1) already proves (1)'s short-arc bound even for arbitrary fixed polynomial moduli by direct divisor counting of denominator differences. The fourth-energy proof here is only a variant for the powers in use, not a new sparse large-sieve estimate. Their new stronger square-modulus theorem is not for cubes; bounds for cubed moduli described in §1.1 treat a single reduced denominator and arbitrary coefficients, not a nonlinear selected tree. Even an optimal usual sieve of size O_L(M³+P⁴) for one-step denominators would control ordinary sparse Fourier samples, not automatically this simultaneous weighted original ledger or the aggregate of adaptive long paths. No unseen theorem on product denominators or weighted selectors is used in (1).

## 2. Primitive critical input with coherent actual high graph and positive native proper/full ledgers

Let N tend to infinity, take m=N+1, and use the physically primitive alphabet

    A=m[1,N] ∪ {mN+1},       f(x)=x³.

Its n=N+1 roots have gcd one, height M≈n², and T8(A)≈_L n⁵ by the dense cubic interval estimate and the triangle inequality; Cauchy on true first-slab four sums supplies the lower. For fixed sufficiently small c>0 put

    E={ θ : ||m³ θ||<= c/N³ }.

At EVERY physical lift in E, the real part of the core sum is at least (1−O(c²))N, and the extra physical root changes its modulus by at most one. Thus this original fixed E has near-full amplitude and eighth mass ≫N⁵; the example does not rely on small amplitudes. It lies in O(m³) real cells of width O((mN)^{-3}) on the original circle.

Take P=N^{1+β}, 0<β<1, and inert primes p≈P, p≡2 mod 3, p∤m. These form a dyadic bank of size ≫P/log P. From the actual interval-bin proof in [the proper sixteen-root endpoint](https://github.com/Su-long-ai/math/blob/6473e210/checkpoints/original-four-root-prime-quotient-dense-endpoint.md), for all but a power-small part of this bank there are ≫N⁵/p true proper original core octets at its own prime with nonzero valuation-one lag t=m³D0. Here D0 is the ordinary signed four-cube subtotal of true roots in [1,N], not an artificial score. In detail the per-prime modular Cauchy lower is N⁴/p genuine quartets after zero/duplicate/deep deletions; bins with fewer than c1 N records cost arbitrarily little by the O(N³/p) lag range; the high-single-root occupancy bad bins cost only L N^{7/2} summed over the bank, so most primes retain ≫N⁴/p quartets in the rich bins. At each retained bin a fixed proportion of the ≥c1N companions are proper, by the rooted cap and the actual inert-prime Fermat two-root cutoff in the linked proof. Hence these are ≫N⁵/p actual original proper octets per retained prime.

For every unit integer j with |j|<=c' p³/N³, where c'>0 is a small fixed constant, choose the genuine physical lift

    b_p(j)=j(m³)^{-1} mod p³,        a_p(j)=b_p(j) mod p².

The latter are distinct nonprincipal unit numerators (the j range is shorter than p²). For θ shifted by b_p(j)/p³, its actual normalized phase m³θ shifts by exactly j/p³ mod 1. The actual angular overlap of E with this translate therefore has measure ≫N^-3. On this single lift alone, the p-averaged true h_E(a_p(j)) is ≫N⁵/p. For EVERY core native lag t=m³D0 with p|D0, the actual Fourier phase is e(j D0/p³); |D0|≤2N³, so each real phase is positive and ≥.9 after reducing c'. Thus at these same a_p(j) the proper native ledger is ≫N⁵/p (not its diagonal, which is excluded).

The full centred native ledger at the same a has the same order lower. Indeed, gcd(m³,(mN+1)³)=1; the true original conservation forces the excess of plus over minus positions of any outlier occurrences to be divisible by m³. Its absolute value is at most four, so it is zero. Any octet using it has a repeated raw root, and the proper ledger is exactly the eligible core ledger. For the full centred ledger, fixing one opposite pair of outlier slots leaves six actual physical roots and therefore total outlier cost ≤L N^{7/2} by the ordinary sixth interpolation (and the fully bounded dense interval eighth). The nonzero lag part has O(1) actual bank names per record. At almost all p its contribution has absolute value o(N⁵/p) by average/Markov. The self t=0 term is subtracted before this comparison. Thus both the full centred and proper actual ledgers can have genuinely same-numerator high endpoint synchronization of order N⁵/p, with no dependence on negative weights elsewhere.

Even a long actual tree can live entirely inside the N³ resolving cells described above. Start at any θ0 in the central half of E. For any list of K distinct retained primes allow, at its prime, the much smaller unit interval |j|<=c' p³/(K N³). The accumulation of normalized increments does not leave E. For fixed power-small K ≪P³/N³, each vertex has ≫P³/(K N³) choices at that level. CRT gives distinct terminal angles for each different choice list, since every chosen numerator is a unit modulo its own prime and all its other levels have distinct prime denominators. But all these actual near-full endpoints still lie in O(N³) cells of width O((mN)^{-3}), exactly the original physical resolving scale. Distinct exact rationals are not distinct real peaks.

**Detuning limitation.** This example leaves an explicit dense hidden lattice. The first-slab gcd of physical score differences is m³ (the differences 2³−1³ and 3³−1³ already have gcd one), with normalized span Θ(N³), and for every probe ||m³ a_p(j)/p²||=|j|/p²≪P/N³. Thus the [rich-score-lattice menu](https://github.com/Su-long-ai/math/blob/f11fc1fe662cf4bee65375ac443cc0ca03017a8b/checkpoints/original-proper-native-test-away-from-every-rich-score-lattice.md) catches these very same probes. It would be incorrect to use this endpoint as an obstruction to the DETUNED excess-only junction. It specifically refutes treating critical raw height, overall primitive gcd, proper nonzero stock, near-full amplitude, actual primitive shifts and even massive exact branching as sufficient for a physical separated-peak upper.

## 3. Finite verification

The companion script checks the short residue-label energy argument using actual reduced prime-cube fractions, the same phased p³ lift, full-centred and proper same-a ledgers, and literal joint near-full physical angles on a finite primitive alphabet. Finite values only verify the identities and sign; the large endpoint count and exponents rely on the proofs above. [GitHub Actions 48786710143, job 149988870007](https://github.com/Su-long-ai/math/actions/runs/48786710143/job/149988870007) passed at exact script [1ef8ca152](https://github.com/Su-long-ai/math/commit/1ef8ca15209bb7dd2efe3d9d0cb53fd8e5fa4706): 360 short-arc panels and 57,154 exact denominator tuples, six actual inert prime ledgers with simultaneous centered/proper positivity, all 134,592 proper marked octets shallow in the first-numerator summaries, and 1,080 paired genuine near-full angles. The outlier contribution is negative on some of the listed actual p's, so the full-centred check is not just a substitution of the proper ledger.

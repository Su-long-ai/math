# Hereditary paired-divisor pruning at the scalar eighth scale

This is a counterexample reduction, not a uniform eight-tuple bound, and contains no inference that an arbitrary unmarked eight-tuple must have a large divisor. It complements the direct effective-conductor pruning. The Fourier grouping and nonzero-label divisor attachment extend the earlier `notes/large-prime-chord-cut.md`.

Let F be a fixed integral cubic on an injective A⊂[−CM,CM] of size at most O(M), and E(B)=∫|S_B|⁸ where S_B=Σ_(x∈B)e(αF(x)). Nonzero score/intermediate label heights are polynomial in M. For any B write n=|B|. The binary-score bound is D(v)=#{x,y∈B:F(x)−F(y)=v}≪M^η for v≠0, D(0)=n, by divisors of the true horizontal difference and a quadratic. Thus ∫|S_B|⁴≪M^η n² and E(B)≪M^η n⁶. All free small η below can be chosen independently before being renamed.

Assume there are arbitrarily large M and A with E(A)≥M^δ |A|⁵ for some fixed δ>0. Fix κ∈(0,δ/2). Maximize K=E(B)/|B|^(5+κ) over nonempty subsets of A and write n=|B| for a maximizer. Then K≫M^(δ−κ), n≫M^c for a constant c=c(δ,κ)>0 by the preceding binary bound (shrinking δ to <1 if necessary). In particular
     
    E(C)≤K |C|^(5+κ) for **every** C⊂B, and E(B)=K n^(5+κ).

For m≥2 partition B into score cells H by the value F(x) mod m. Set W_m=Σ_H t(t−1), t=|H|. Each pair of distinct true endpoints attaches at most divisor-many m by its nonzero exact score. Therefore Σ_(m≥2) W_m≪M^η n², including all prime powers and composites. We only use moduli with W_m>0.

Fix σ∈(0,1). Call cells of mass t≤n^(1−σ) small. The full genuine chord phase G_m and its small-cell part G_s,m are sums of |S_H|²−t over the respective cells of size at least two. Fourier coefficients count actual chords, with no equal endpoint. Triangle and the hereditary bound give
     
    ∥G_m∥₄ ≤ Σ_(H:t≥2) (E(H)^(1/4)+t)
             ≤ 2 K^(1/4) Σ_(H:t≥2) t^((5+κ)/4).

Use t^(κ/4)≤n^(κ/4), or t^(κ/4)≤n^((1−σ)κ/4) on small cells, and (Σt^(5/4))⁴≤(Σt)³ Σt²≤2n³W_m. Summing over all m yields
     
    Σ_m ∥G_m∥₄⁴ ≪ M^η E(B),
    Σ_m ∥G_s,m∥₄⁴ ≪ M^η E(B)n^(−σκ).

A four-root block has two genuine opposite-sign chords with nonzero scores V₁,V₂ and signed total l=V₁+V₂. Mark a block if for some common divisor m≥2 of V₁ and V₂, at least one chord lies in a small score cell modulo m. For each fixed ordering in which the first chord is so small, the Fourier coefficient of G_s,m G_m at l counts actual marked blocks with that particular eligible m. At l≠0 all witnesses divide |l|, so by divisor-Cauchy, Parseval, then Cauchy over m and on the circle, the squared true union coefficient sum is bounded by
     
    M^η Σ_m ∥G_s,m G_m∥₂² ≪ M^η E(B)n^(−σκ/2).

When l=0 the unrestricted four-block coefficient is O(M^η n²) by the binary bound; its entire eighth energy contribution is O(M^η n⁴). Blocks using zero chords likewise cause only O(M^η n²) four-block l²-norm, via nD(l) at l≠0; pairing with the unrestricted other block costs O(M^η n² sqrt(E(B))), negligible relative to E(B). At nonzero l, pair the marked first block with any opposite four-block of scalar l by Cauchy. This bounds the original eight-tuple count with the mark by O(M^η E(B)n^(−σκ/4)), plus the negligible zero terms. Finite rearrangements of the four positive and four negative roles change only constants. Taking η small with respect to δ,κ,σ gives o(E(B)).

Consequently, outside o(E(B)) solutions, for **every** two vertex-disjoint opposite-sign edges and **every** common divisor m≥2 of their two true scores, **both** edges lie in actual score cells of size >n^(1−σ) modulo m. The only possible moduli are in one B-dependent set
     
    H(B)={m≥2: some true score cell has size >n^(1−σ)},
    |H(B)|≪M^η n^(2σ),

by the same sum of W_m. The statement holds for any fixed σ>0 with interdependent loss choices; it does not justify freely setting σ to an M-dependent value. In particular outside a set of this size in a whole moderate prime window a disjoint match needs no square lift to be discarded from a power counterexample.

**Unconditional simpler variant.** For arbitrary A, all marked pairs whose common divisor m has W_m≤n^(3/2) jointly have squared scalar-four-block coefficients ≪M^η n⁵ (directly, not just after regularizing). Indeed ∥G_m∥∞≤W_m and ∥G_m∥₂²≤M^η W_m by the true nonzero binary multiplicity, hence ∥G_m∥₄⁴≤M^η W_m³. Sum using ΣW_m≪M^η n² and use the same l attachment. The heavy m here are ≪M^η n^(1/2) in number, rather than the arbitrarily small fixed positive exponent available after hereditary selection.

**Middle-density, long-chord non-forcing family.** For H large take H²≤u<H²+H and 1≤s≤H with (u,s)=1. Use eight positive endpoints
     
    X=(u+s,u−s,12u+12s,12u−12s), Y=(9u+11s,9u−11s,10u+8s,10u−8s).

Every tuple has equal cube sums and ordinary defect −12u. All cross-sign horizontal gaps have order H². Each of the eight linear forms sweeps a separate or partly overlapping interval of diameter O(H), and the union A of their values has size Θ(H) (e.g. s=1). One may add {i,Hi:1≤i≤H}; then n still has order H, the ambient M has order H², and 2A−2A has size ≫H² via the mixed-radix difference set. At least (1−Σ_(d≥2)d^(−2))H²−O(H log H) parameter pairs are coprime. Different parameter pairs give distinct ordered eight-tuples. For the 72 pairs of disjoint opposite edges, the corresponding homogeneous cubic score forms have nonzero pairwise resultants (checked by `large_common_conductor_scalar_cut_check.py`). At primitive (u,s), each evaluated common divisor divides the nonzero homogeneous resultant: for each p use either u or s as a unit and apply the univariate Bézout identity on that chart. Both charts have the same absolute binary resultant. Thus all true common conductors for these pairs are bounded independently of H. This supplies Ω(n²) exact examples under the critical density and doubling conditions, but does not approach or refute the scalar n⁵ bound. It does not assert these tuples are unmarked by small-cell criteria in a hereditarily hard set.

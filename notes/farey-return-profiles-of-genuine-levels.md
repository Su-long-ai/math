# The aggregate return of a true high level to translated rational grids

Let E be an actual dyadic amplitude set V≤|F(α)|<2V of an integer-frequency polynomial F on the circle whose frequencies have magnitude ≤M^C. Assume its measure μ>0 is at least a fixed inverse power of M. Both hypotheses hold on the energy-carrying levels of interest. Define the normalized return to all translates of the denominator-m grid by
     
    R_m= sup_β (1/(m μ)) Σ_(a mod m) |E ∩ (E+β+a/m)|.
     
The following aggregate statement is about **returns**, not concentration of E itself on one family of Farey arcs:
     
    R_m≥μ,     Σ_(m≤M^J)(R_m−μ) ≪_(C,J,η) M^η                         (1)
     
for any fixed J and η>0 (also allowing constants from the polynomial lower bound on μ). No cubic factorization is used in (1). In the fixed-power cubic counterexample regularized by primitive width, one also has for every fixed σ>0
     
    Σ_(M^σ≤m≤M^J) [(R_m−n/V²)_+]⁴ ≪ M^(−b+η) log(2M)                (2)
     
with the fixed gain b>0 of [width pruning](primitive-width-broad-divisor-pruning.md). In particular polynomially large moduli with a single very heavy cell do not escape (2). The two baselines differ: μ is the random mean, n/V² arises from genuinely equal-score roots. Neither bound claims R_m∼μ pointwise.

**Harmonic measure and finite Fourier witnesses.** Set H=1_E and h(θ)=∫H(α)H(α−θ)dα. Its absolutely convergent Fourier series has coefficients |Ĥ(j)|² with total μ. Thus
     
    R_m= μ + μ^(−1) Σ_(j≠0:m|j) |Ĥ(j)|² .
     
The supremum is attained at β=0 since all the coefficients are nonnegative. Unless |F| is constant (trivial, as E is empty or the whole circle), E has O(M^C) interval components: the two trigonometric polynomials giving its boundaries have that degree, up to a fixed factor. Its bounded variation gives |Ĥ(j)|≪M^C/|j| off zero. Truncate at K=M^D for D sufficiently large in terms of the height, μ and J. The entire resulting error after summing m and dividing by μ is at most O(M^J μ^(−1) M^(2C)/K). Each retained nonzero frequency has at most O_η(M^η) divisors, proving (1). In particular the exact same error estimate holds for arbitrary shifts chosen independently for each denominator; there is no factor equal to the number of full grids. For primitive a alone and normalized by φ(m), the absolute departure from μ per m, uniformly over β, has aggregate O_η(M^η) on one dyadic m-band: use |c_m(j)|≤gcd(m,j), φ(m)≥m^{1−o(1)}, and Σ_(m≤Q) gcd(m,j)≤Q τ(|j|), with the same polynomial truncation.

More precisely all m≤M^J with R_m−μ≥ρ can be covered by the divisors of O(ρ^(−1)log(2M)) nonzero polynomial-height integers. For ρ≥M^(−D₀) with fixed D₀, choose K large enough that the tail probability is <ρ/2 for the distribution |Ĥ(j)|²/μ (which includes zero). Each significant m has probability ≥ρ/2 of being hit by a *nonzero* multiple of m with |j|≤K. Independently draw O(ρ^(−1)log(2M)) samples; a union bound over polynomially many m gives a realization hitting all. This supplies actual finite Fourier witnesses, not a claim that these integers are true cubic chord scores.

**Where the extra arithmetic gain comes from.** On the maximizing input of the linked width reduction let F=S_U for the primitive polynomial and n=|U|. Take E carrying a logarithmic fraction: μV⁸≥∫|F|⁸/L, L=O(log(2M)). Write the actual nonzero-score chord phase
     
    G_m(θ)=Σ_(x≠y:m|(P(x)−P(y))) e(θ(P(x)−P(y))).
     
Because the scalar scores are injective, m^(−1)Σ_a|F(θ+a/m)|²=n+G_m(θ). Markov on a shifted E, followed by Hölder over α in E, therefore gives R_m≤(n+μ^(−1/4)‖G_m‖₄)/V² uniformly in the offset. The proof of (*) and the subsequent divisor attachment in the linked note yield Σ_(m≥M^σ)‖G_m‖₄⁴≪M^(−b+η)∫|F|⁸. This proves (2) after division by μV⁸. There is no problematic infinite sum of zero chords: only the positive excess over n/V² is summed, and G_m is identically zero beyond every nonzero score difference.

**Interpretation for weighted arcs and the unresolved loss.** For all intervals of half-width w_m around a complete denominator-m grid with any common translation β_m, integrate h on their union (overlaps only help the upper). It is at most
     
    2 μ² Σ_m m w_m + 2 μ (max_m m w_m) O_η(M^η).                   (3)
     
Thus the aggregate error has no free number of denominators, but its multiplier is μ rather than μ². An arbitrary nonnegative bounded-on-each-grid kernel costs the analogous supremum of its weighted width m w_m. On a typically tiny excess-carrying level this does not yet buy the diagonal TT* budget (V²/n)μ² for all complementary Weyl denominators. The actual [sparse true-level obstruction](positive-ttstar-minor-obstruction.md) explains why dropping signs and aiming for all levels cannot fix that shortfall. The spectral witnesses from (1) cannot be treated as pinned arithmetic roots in a character-sum estimate.

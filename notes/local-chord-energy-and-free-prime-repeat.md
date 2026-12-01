# Local true-chord energy on comb covers and the free-prime repetition

Use the [all-denominator comb estimate and its AP corollary](translated-comb-local-restriction.md). Let P be a fixed integral cubic, injective on the chosen actual A⊂[1,M], n=|A|, and S(α)=Σ_(x∈A)e(αP(x)). The bound for replacing a bounded discarded integer head is separate. Write E=∫|S|⁸. For completely arbitrary complex pair weights |w_(x,y)|≤1 define the genuine ordered nonzero-chord phase
     
    H(α)=Σ_(x≠y)e(α(P(x)−P(y))) w_(x,y).
     
Let Ω be a union of N complete combs `union_{a mod m}(β+a/m+I)` with arbitrary independently chosen β, arbitrary positive integral denominators m, and one circular interval I of width ell per comb. Put Λ=Σ m ell (nominal measure, even when windows overlap). Then
     
    ∫_Ω |H|² ≪ M^η min(n², N n+n³Λ).                           (1)

There is no sign or separation hypothesis on w. The proof is not the pointwise claim |H|≤|S|². Its only input beyond the binary divisor bound is the alternate-label AP estimate for the actual four-root scalar coefficient.

For one comb put γ=m ell. If γ≥1/4 the global bound ∫|H|²≪M^η n² is sufficient: each Fourier coefficient of H is bounded in absolute value by the true binary multiplicity, which is divisor-sized when nonzero, and their sum of magnitudes is ≤n². If 0<γ<1/4, let θ₀ be the exact center of the projected m-grid interval. A tent on `||mα−θ₀||≤γ` of height two majorizes the true indicator. Its Fourier coefficients at integer step k m have magnitude O(γ(1+γ|k|)^(-2)), by convolution of two equal intervals. Let
     
    c(l)=#{(x,y,z,t)∈A⁴ : P(x)−P(y)−P(z)+P(t)=l}.
     
Exact frequency expansion gives |widehat{|H|²}(l)|≤c(l), since all actual chord weights have modulus at most one. Summing the main stretch |k|≤1/γ costs O(M^η (n+n³γ)) by Σ_(|k|≤K)c(k m)≪M^η(nK+n³). At dyadic larger stretches the tent bound gives summably the same total. This argument also works when the majorant coefficient phases come from arbitrary β. Null intervals can be ignored. Sum over the union for the second bound in (1).

**The true repeated family.** Consider the x=x' inner repeat of the [four-contact positive inverse](independent-cross-prime-four-contact-inverse.md): d=P(y')−P(y)≠0, p and s divide the same nonzero true gap y'−y, and q is now a free label. Suppose the retained p-row cap for the repeated root is `B_p≲M^η n/P_0` uniformly on the true retained sets, where P_0 is the own-prime scale. Allow q-, p- and s-dependent actual trims, local masks of modulus ≤1, and distinct finite root role conventions. Replacing the outer block by all of A is allowed **for bounding the original exact repeated count**, by positivity of true coefficient counts. At fixed y,y' and its p,s, the genuine inner repeated root has at most B_p choices. The pair attaches divisor-many p,s by its nonzero horizontal gap across the full label bands, and there are at most O(Q) free q labels. Thus the original exact repeated count is dominated by
     
    O(M^η Q n/P_0) · |∫ |S(α)|⁴ H(α) dα|
     
for some true H as above. To construct H, count eligible repeated-root/p/q/s completions of each ordered distinct y,y' after any relaxations needed to make the outer block all of A, and divide the weights by the displayed uniform bound. Since ∫|S|⁴ H is now an exact nonnegative completed scalar count, this also handles any further positive tuple-dependent trims by ignoring them before constructing H. It is not a positivity assertion about its phase density.

Writing E_Ω=∫_Ω |S|⁸, E_out=E−E_Ω, Cauchy inside and outside Ω, applied to this **exact full torus integral**, gives the bound
     
    M^η (Q n/P_0) [
        sqrt(E_Ω) sqrt(min(n², N n+n³Λ)) + n sqrt(E_out)
      ].                                                     (2)

The corresponding y=y' repeat has the same estimate with S_0, the other crossed prime scale, instead of Q. This avoids any argument in which a restricted phase integral is mistaken for an exact tuple subcount.

In particular if E≥n^(5+δ) and n≥M^c, both repeats are power-small relative to E/P_0 when the following sufficient conditions hold with fixed margins for both crossed scales (write Q for the larger):
     
    N+n²Λ ≪ n^(2+δ)/Q²,
    E_out/E ≪ n^(1+δ)/Q².                                     (3)

Here each `≪` in (3) means at least a fixed power improvement, not merely a choice of small constant. A polynomial number of cheap combs can satisfy (3), far more than would directly pay E at the target (the condition is *almost-all energy covered*, rather than claiming such a cover is automatic). For example at Q=n^0.65 one can allow N roughly n^(0.70+δ) before slack, provided Λ≲N/n² and the outside energy has the indicated small fraction. A condition only on one dyadic level or a fixed positive fraction of E does not suffice when Q>n^((1+δ)/2), since the complement term is then genuinely relevant. The full both-open inverse's other raw, same-sign repeat, and zero-level margins remain required. This is a conditional route to overcome the actual free-q upper, not a generic proof of confinement or an unconditioned signed moment bound.

**Only intermediate amplitudes need geometric coverage.** For V₀,V₁ positive, the same true H obeys
     
    ∫_(|S|≤V₀)|S|⁴ |H| ≪ M^η V₀² n²,
    ∫_(|S|≥V₁)|S|⁴ |H| ≤ n² E/V₁⁴.
     
The first is |S|²≤V₀² on this set then Cauchy on |S|² and H, using the unrestricted divisor-size fourth norm of S and the global second norm of H. The second uses |H|≤n². Thus when Q=n^b, the true repeats on these two regions are relatively negligible at E/P_0 without any comb hypothesis for V₀≤n^((2+δ−b)/2−epsilon) and V₁≥n^((3+b)/4+epsilon). In applying (2) it suffices to use E_out only from the **uncovered intermediate region**, not all of the energy outside Ω. One may similarly take E_Ω only from the intermediate intersection. If most E lies at the already paid extremely high amplitudes, the free-label repetition imposes no obsolete b<(1+δ)/2 restriction.

**Many very thin combs at different denominators.** For each denominator m put Γ_m=Σ_(combs with m) m ell and Γ*=max_m Γ_m. Another useful bound for the same genuine complex H is
     
    ∫_Ω |H|² ≪ M^η (n²Λ+n⁴Γ*).
     
Indeed expand all the same tent majorants. Their constant Fourier weights total O(Λ), multiplying ∫|H|²≪M^η n². Every nonzero frequency l of |H|² is supplied only when m|l and has polynomial height. The absolute sum of tent coefficients which can affect it is O(τ(|l|)Γ*) including different center phases. Finally `Σ_l |widehat{|H|²}(l)|≤(Σ_v |Ĥ(v)|)²≤n⁴`. Combs of nominal width ≥1/4 are still covered by the trivial bound for that comb, absorbed by the zero-frequency budget. Take the minimum of this bound and (1) in (2). This can be better when many extremely thin combs have different denominators.

The n term in the single-comb bound (1) cannot generally be replaced by o(n): for A=[1,n], P(x)=x³ and w=1 on every distinct pair, H=|S|²−n is ≫n² on |α|≤c/n³. This one 1-comb has ∫|H|²≫n and mixed signed integral ∫|S|⁴H≫n³. Dilating all roots yields the same genuine phenomenon at critical M≈n² with a higher common period.

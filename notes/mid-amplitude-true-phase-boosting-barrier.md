# A genuine whole-level obstruction to moderate-to-near-unit boosting

The example uses one actual input A=t[1,n] and the pure cubic, with t≈n to set M≈n². There are no assigned scores, formal labels, freely chosen root weights, or adaptively sampled fake phases. A true dyadic level strictly below the maximum contributes n^(5-o(1)) at amplitudes n/polylog(n). Nevertheless no bounded-density conditioning of that level can give near-unit dual Fourier correlation on almost n roots in any translated true-score row. A version holds at every fixed intermediate amplitude n^v, 3/4<v<1, with the honest lower energy n^(5v), not n⁵. Nothing here rules out a special theorem requiring a fixed-power excess above n⁵.

Let e(z)=exp(2π i z) and S_n(β)=Σ_(1≤j≤n)e(βj³). For t≥1 put F(α)=S_n(t³α). Fix 0<θ<1/10 and let σ=θ/100. Here is a stand-alone bound for this input:
     
    For every probability measure ν with Lebesgue density ≤n^(3+θ/4),
    every t≥1, and every integer b, the number of j∈[1,n] satisfying
     
        |ν̂(t³j³−b)| ≥ 1−n^(−2θ)
     
    is < n^(1−σ) for all sufficiently large n depending only on θ.      (1)

In particular ν need not be the uniform measure of a complete true level, or invariant under the phase dilation, or even possess any connection to the root sum. Its density cap is essential.

## 1. Remove the unknown Fourier directions by subtracting one actual phase

Suppose m≥n^(1−σ) indices satisfy the inequality. For each choose a complex unit λ_j such that the mean of λ_j e(α(t³j³−b)) has nonnegative real value at least 1−n^(−2θ). Writing a_j(α) for these actual unit phases, we have
     
    ∫ Σ_j |a_j(α)−1|² dν(α) ≤ 2m n^(−2θ).
     
Choose one α₀ whose sum is at most 2m n^(−2θ) (a harmless rounding factor also suffices). On a set of ν measure at least 1/2 the sum is ≤4m n^(−2θ), by Markov. For each such α the sum of squared differences |a_j(α)−a_j(α₀)|² is ≤12m n^(−2θ). Divide the two unit phases: the unknown λ_j cancels exactly. Consequently at least m/2 of the actual indices obey
     
    ||β j³ − c|| ≤ w,      β=t³(α−α₀) mod 1,
    c=b(α−α₀) mod 1,     w=n^(−θ/2).
     
Use |e(s)−1|≥4||s||. Multiplication of the phase by t³ preserves Lebesgue measure when pulling a set back to the full circle, irrespective of the original ν. Thus it suffices to bound the Lebesgue measure of phases β for which **some** center c has at least m/2 cubic hits in this short arc; the center may depend on α arbitrarily.

## 2. A dense cluster in a tiny phase window has a small rational period

Set L=ceil(C n^σ), with absolute C sufficiently large. The Fejér polynomial of order L is nonnegative and ≫L on ||s||≤w (since w≪L^-1). The hit count makes its sum over the full n roots ≫mL, which exceeds 2n. Expanding its Fourier coefficients of modulus at most one, some integer 1≤h<L satisfies |S_n(hβ)|≫m. In particular h≤n^(2σ) for n large. Use Dirichlet at N=floor(n^(3−8σ)) for hβ, with coprime a,q and q≤N. The classical [cubic case of Vaughan, The Hardy–Littlewood Method, Lemma 2.4](https://assets.cambridge.org/97805215/73474/excerpt/9780521573474_excerpt.pdf) gives
     
    |S_n(hβ)| ≪_ε n^(1+ε) (q^(-1)+n^(-1)+q/n³)^(1/4).
     
With ε=σ/10, the last two terms are negligible compared with n^(−4σ−4ε), so q≤n^(5σ) for large n. Therefore write β=a'/r+ζ on the circle with r≤n^(7σ) and U=n³|ζ|≪n^(8σ). No claim that r is the particular q from a previous comb or that the center c is rational is used.

If ζ=0 the conclusion below follows at once. Otherwise discard j<m/8; at least m/4 hits remain. In each class modulo r, the term a'j³/r is constant modulo one. As j ranges over [m/8,n], the increasing or decreasing real function ζ j³ crosses at most O(1+U) relevant integer translates of the target arc of width 2w. Each inverse interval has length O(w/(|ζ| m²)) by its nonzero derivative there. The arithmetic progression of pitch r contributes at most O(1+w/(r |ζ| m²)) hits per inverse interval. Summing all r classes gives the total bound
     
    O(r(1+U) + n^(1+2σ) w (1+U)/U).
     
The first summand is o(m) because r(1+U)≪n^(15σ). The part of the second with (1+U)/U replaced by 1 is also o(m), since θ/2>3σ. Therefore m/4 hits force U≪n^(3σ)w. The whole cluster locus for β, with arbitrary center, lies in arcs about all rationals of denominator at most n^(7σ), each of radius O(n^(−3+3σ−θ/2)). Its total measure is
     
    O(n^(−3+17σ−θ/2)) = O(n^(−3−0.33θ)).
     
The good α set has ν measure ≥1/2, so its Lebesgue measure is at least (1/2)n^(−3−θ/4) by the density cap. Its containment in the pullback of the above β set contradicts this at large n. This proves (1) with arbitrary normalized phase weights, including all actual uniform sublevels with enough measure.

## 3. An actual whole dyadic phase level with the required energy

Take either V=n/(log n)^L for some fixed L>0, or V=n^v for a fixed 3/4<v<1. The continuous integral near β positive and ≍V^(-3) satisfies
     
    ∫_0^n e(β x³) dx = C₃ β^(-1/3) + O((β n²)^(-1)),
    C₃ = Γ(1/3) exp(iπ/6)/(3(2π)^(1/3)) ≠0.
     
The constant follows by substituting u=2π x³ and evaluating the Gamma integral with exponential damping. One integration by parts gives the error for the integral tail after x=n. The difference between the actual integer sum and the finite integral is O(1+β n³), by partial integration against the discrepancy floor(x)−x, or one-interval telescoping and the derivative. Both errors are o(V) because V/n→0 and n³/V⁴→0. Choose two fixed constants 0<c₁<c₂ such that |C₃|c^(-1/3) stays between 1.2 and 1.8 for c∈[c₁,c₂]. All β in [c₁V⁻³,c₂V⁻³] belong to the true full dyadic level. With
     
    E={α on full circle : V ≤ |F(α)| < 2V},
     
the circle dilation is measure preserving, hence |E|≫V⁻³ and its actual eighth energy is ≥V⁸|E|≫V⁵. At V=n/(log n)^L this is n⁵/(log n)^(5L), the target exponent up to a logarithmic loss, although the relative amplitude V/n tends to zero. At V=n^v the bound is only n^(5v). The construction does not use a power-counterexample or an asserted upper bound on |E|.

If a re-extraction E'⊂E preserves at least a fraction n^(-θ/5) of its measure then its uniform probability has essential density 1/|E'| ≤ n^(3+θ/4) for n large. More generally any tilt of the uniform measure on E by Radon–Nikodym density at most n^(θ/5) satisfies the same cap. Thus (1) excludes substantial near-unit sharpening by **any** such re-extraction, not merely one canonical cutoff. Convolution of a probability law with any other probability law preserves an upper bound on its density, and its normalized Fourier coefficients multiply; reflected or ordinary convolution powers cannot boost any given nonunit Fourier coefficient. So conditioned/iterated approaches keeping the stated density scale cannot avoid this example. This does not rule out phase refinements losing much more mass, swapping to a highly sparse root row, or using an independently derived fixed-power excess hypothesis to get a quantitative effect absent here.

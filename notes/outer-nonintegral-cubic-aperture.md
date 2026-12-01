# Independent audit of the nonintegral cubic outer aperture

Fix a bounded constant B₀, real |z|,|c|≤B₀, J≥1, and f(x)=(x+z)³+cx on integer x∈[J,2J]. Assume 1≤V≤J, or more generally V≤C J with fixed C. For arbitrary complex weights (use absolute values for a count), the weighted number of eight-tuples on this genuine set of indices with |Σ_i ε_i f(x_i)|≤V, four signs each, is
     
    O_(B₀,η)(J^(1+η) (V+J^(6/7)) ||w||₂⁸).                 (1)

Using Bourgain's published exponent pair, 6/7 can be improved to **81/97**. All constants are uniform in the real z,c; no rationality or coefficient denominator bound is required. The two eighth norms below concern different real/compact coordinates, and the proof uses the correct full real Fourier transform for the nonintegral scalar phase.

## 1. Positive tent and ordinary-defect foliation

It suffices initially to take indicator weights of a genuine index set A of size m. Set ψ(t)=(1−|t|/(2V))_+; ψ≥1/2 when |t|≤V, ψ̂≥0, and ∫_R ψ̂=1. With S(α)=Σ_{x∈A} e(αf(x)), exact Fourier inversion gives the smoothed eighth moment ∫_R |S|⁸ ψ̂. Split the first two positive and first two negative slots by integer ordinary defect h (there are O(J) possibilities). Using F(α,β)=Σ_{x∈A}e(α f(x)+βx), the contribution at each h is the β-Fourier coefficient of |F(α,β)|⁴ integrated against |S(α)|⁴ ψ̂(α). By triangle and ψ̂≥0 its absolute value is bounded by the same nonnegative integral at h=0, exactly the shifted ordinary-defect foliation in [Hughes–Wooley, Section 4, equation (4.4)](https://arxiv.org/pdf/1911.12262), with the real tent inserted before making any Fourier comparison. Thus one needs only the following two halves:
     
    x₁+x₂=y₁+y₂=s,              score 3(s+2z)ab,
    otherwise unrestricted 2+2, score t,
    |3(s+2z)ab−t|≤2V,
    a=x₁−y₁, b=x₁−y₂.

This exact identity follows from factoring the cubic difference at fixed ordinary sum; the linear term c cancels. The first-half score vanishes precisely when ab=0 once J is large in terms of B₀, and these are the two literal permutations of the roots.

## 2. The ab=0 branch and its near-zero unrestricted partner

There are O(m²) ordered literal first-half permutations. In the other half at target t=0 within 2V, first expose its two actual roots on one sign, leaving a prescribed positive pair-sum target T. Uniformly in the real T, the number of all integer x,y∈[J,2J] with |f(x)+f(y)−T|≤2V is O(J^(2/3)).

Indeed all relevant points lie within vertical distance δ=O(V/J²) of the graph y=g(x)=f^{-1}(T−f(x)), using the inverse on [J/2,3J] for sufficiently large J. The admissible x range is an interval: f is strictly increasing, and T−f(x) is required to lie between f(J)−2V and f(2J)+2V. On that entire interval the inverse lies in the enlarged y range, including the endpoints of the interval, and implicitly
     
    g' = −f'(x)/f'(g) = −Θ(1),
    g'' = −[f''(x)+f''(g)(g')²]/f'(g) = −Θ(J⁻¹).

There is no vertical slope near the endpoints. When J is large, 2δ<1 so actual points have distinct x coordinates. Partition x into intervals of length L=c_* J^(1/3). The determinant for any three integer points in one interval has absolute value O(L³/J+Lδ), by Taylor's theorem about one endpoint and subtracting an affine function. With c_* sufficiently small this is <1, so the integral determinant is zero. Thus all points in a nontrivial box are on one line. For three collinear points with x₁<x₂<x₃, the discrepancy at x₂ between g and its chord is ≥c (x₂−x₁)(x₃−x₂)/J, by strict concavity. Collinearity and the δ approximations make it ≤2δ, hence the product is O(δJ)=O(1), since V≤CJ. Distinct integers imply O(1) points on the line (use first, third/second and last if necessary). There are O(J^(2/3)) boxes. For bounded J constants absorb the whole story.

After exposing the actual opposite pair this gives O(m² J^(2/3)) completions. The joint contribution before the outer J factor is therefore O(m⁴ J^(2/3)). It is important not to treat approximate zero as actual equal-pair permutation in the unrestricted half.

## 3. Nonzero ab via reciprocal discrepancy

Given s and nonzero v=ab, there are J^η signed divisor choices of a,b since |a|,|b|≤J. They determine the original integer quartet (or none): x₁=(s+a+b)/2, y₁=x₁−a, y₂=x₁−b, x₂=s−x₁. Hence for each fixed unrestricted actual t it suffices to count
     
    2J≤s≤4J integral, v≠0 integral,
    |v−t/(3(s+2z))|≤C V/J.                              (2)

Only |t|=O(J³) is relevant. If |t|≤J^(3/2) enumerate v, with |v|=O(J^(1/2)); for each v there are O(1+V/|v|) choices of s from the original linear inequality. This costs O(J^(1/2)+V log(2J)). If V/J is bounded below by a fixed constant, simply at most O(1+V/J) v per s gives O(V). Otherwise one may apply the standard Erdős–Turán interval-discrepancy inequality to the fractional parts of t/(3(s+2z)), with the wrapped interval at zero admitted as two intervals. For any H≥1 its bound is
     
    O(V+J/H+Σ_(1≤h≤H) h⁻¹ |S_h|),
    S_h = Σ_(2J≤s≤4J) e(ht/(3(s+2z))).

For J^(3/2)≤|t|≤J^(5/2), the second derivative test with λ≈h|t|/J³ gives Jλ^(1/2)+λ^(-1/2). At H=J^(1/7) these terms are at most J^(23/28) and J^(3/4). For J^(5/2)≤|t|≤C J³, apply one differencing with R=J^(2/7). The second derivative of the k-shifted phase is ≍ k h |t|/J⁴ and has constant sign on the actually shortened interval: use the third derivative and the mean-value theorem. Summing the second derivative estimates gives
     
    |S_h|² ≪ J²/R
           + J² (R h |t|/J⁴)^(1/2)
           + J R^(-1/2) (h |t|/J⁴)^(-1/2).
     
With 1≤h≤H their maxima have exponents 12/7, 12/7 and 45/28. Thus (2) is O(J^η (V+J^(6/7))). There are m⁴ choices of the unrestricted actual quartet; combining with §1 and §2 gives (1) for indicators.

Finally the smoothed count is an L⁸ norm on the fixed finite positive measure ψ̂(α)dα. Use decreasing rearrangement of the magnitudes and divide by rank into blocks 2^k≤i<2^(k+1). The k-th block has ≤2^k entries and maximum magnitude ≤2^(-k/2)||w||₂. Its smoothed eighth norm is bounded by the indicator-block norm times this maximum (all tent coefficients in the tuple expansion are nonnegative after taking magnitudes). Thus each block costs ≤const. ||w||₂ times the common multiplier to the one-eighth power, and Minkowski loses only O(log(2J)). This uses every coefficient, with no lower-magnitude cutoff or coefficient-height dependence. Since the tent majorizes the aperture coefficientwise after using |w|, arbitrary weight signs cause no issue and (1) follows.

## 4. Published exponent-pair refinement

[Bourgain, *Decoupling, exponential sums and the Riemann zeta function*, Theorem 6, Section 5](https://arxiv.org/pdf/1408.5794#page=20) explicitly states the exponent pair (13/84+η,55/84+η), not only a zeta-line application. In the high t range just used, the scaled parameter is T≈h|t|/J≥J, and the phase shape is a fixed constant times (x+2z/J)^(-1) on [2,4] (or rescale to [1/2,1]). Its derivative model is a constant multiple of x^(-2), with the permitted uniformly O(J^-1) perturbation through any fixed number of derivatives because z is bounded. Therefore the exponent-pair bound gives
     
    |S_h| ≪ J^η (h |t|/J²)^(13/84) J^(55/84)
          ≪ J^(17/21+η) h^(13/84).
     
Take H=J^(16/97). The ET error J/H balances J^(17/21)H^(13/84), both exponent 81/97. The middle second-derivative argument with this slightly larger H still has exponent at most 3/4+8/97=323/388<81/97 and its inverse derivative term exponent at most 3/4. Very small t and the permutation branch stay harmless. This proves the claimed replacement in (1).

## 5. Actual translated-comb substitution

For the input subset of the specified comb r+dj+u, 0≤r<d, H<d, normalizing the row center P(r+dj)/(a d³) for fixed P leading coefficient a gives (j+z)³+cj+constant, with real |z|,|c|=O_P(1); the constant cancels in the balanced aperture. On dyadic rows j≈L, the original orthogonality requires outer aperture V_L≈1+L²H/d. Per-row local sixth/twelfth interpolation from the prior translated-comb calculation costs (1+H²/(dL))(1+H³/(dL))^(1/3) in the eighth power. Multiplying the new outer factor by this gives
     
    L (1+L²H/d+L^ρ) (1+H²/(dL))(1+H³/(dL))^(1/3),
     
where ρ=6/7 or 81/97, whenever outer aperture V_L=O(L). The factor is bounded up to a constant by its value at L=J: rewrite as (L^(ρ−1/3)+(H/d)L^(5/3))(L+H²/d)(L+H³/d)^(1/3), and use ρ>1/3. Combining dyadic row pieces via Minkowski loses only logs.

At H≈n, dJ≈n², and J=n^(2/[3(1+ρ)]), V_J=1+J³/n≪J and the multiplier is O(n), since V_J≲J^ρ and the inner factors cost O(n^(1/3)). Hence the entire actual translated structure pays n⁵, independently of placement r. The elementary ρ=6/7 yields J=n^(14/39), box volume n^(53/39). The Bourgain refinement yields J=n^(97/267), box volume **n^(364/267)**. These are sufficient box theorems, not a covering for arbitrary A.

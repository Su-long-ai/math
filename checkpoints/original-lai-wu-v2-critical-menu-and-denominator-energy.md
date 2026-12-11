# Applying Lai–Wu v2 at the actual square-root density: a new adaptive raw-sum and denominator budget

The unrestricted scalar eighth moment is still open. This note uses the **10 December 2026 version 2 preprint** of [Lai and Wu, *An improved estimate for discrete L⁸ restriction on the cubic curve*](https://arxiv.org/abs/2611.32210v2), not its earlier exponent and not an upstream acceptance decision. The preprint bounds the *two-dimensional* linear-plus-cubic moment. Its hypotheses do not include arbitrary scalar-only octets; our consequence is a projection bound for a specified subset of the original true scalar population.

## 1. An indicator bound at the project's critical density

Set N comparable in exponent to the raw height M=n^(2+o(1)). For indicators of cardinality n=N^(1/2+o(1)) write the planar moment as n⁴N^(s+o(1)) on a subsequence. The [printed Theorem 1.1](https://arxiv.org/html/2611.32210v2#S1.Thmtheorem1) gives exponent 7/15 for arbitrary coefficients; Proposition 2.2 already gives 41/88 at this density for indicators. More specifically the **actual printed intermediate** [Propositions 2.3 and 2.4](https://arxiv.org/html/2611.32210v2#S2) and [Corollary 5.3, equation (5.4)](https://arxiv.org/html/2611.32210v2#S5) imply a cleaner stronger exponent here:
\[
                        s\le 9/20.
\]
This specialization is our inference from the intermediate inequalities, not a quotation of the headline theorem. Suppose s>9/20. Use their m=1/2, κ=9/20, β=1/8. Then m/2<s, 0<κ<s, 2m>1−κ. The first pruning test is 2β=1/4<2s+κ−1, since its right side is >7/20. The second is β<2s−m−(1−κ)/2, whose right side is strictly greater than 1/8. Their α₅=16(κ^{-1}+2) has α₅ β²=19/18>1, hence the strict determinant test also holds. Their conclusion gives
\[
          6s+\kappa-1\le 4m+\beta,\qquad
          s\le (3+1/8-9/20)/6=107/240<9/20,
\]
a contradiction. The margins are well-defined on any limiting subsequence with s>9/20; the density notation incurs only subpower losses.

One can sharpen 9/20 slightly without changing the method: choose κ and β arbitrarily close above the limiting value κ₀ and β₀=(5κ₀/2−1) respectively, where κ₀ is the root between 4/9 and 9/20 of
\[
                   16(1+2\kappa_0)(5\kappa_0/2-1)^2=\kappa_0 .
\]
More precisely fix s>κ₀, take **κ=κ₀** and β just above β₀. At the root β₀=α₅(κ₀)^{-1/2}; 2β₀=5κ₀−2<3κ₀−1, and 7κ₀−3>β₀ since κ₀>4/9. Thus both pruning tests, rank, and the contradiction 6s+κ₀−1>2+β hold with a sufficiently small increment. The elementary clean 1/10 saving below needs only the rational choices of the preceding paragraph.

For any fixed integral cubic f, the joint signed raw/cubic feature (x,f(x)) can be integrally depressed using z=3A₀x+B₀: on equal numbers of positive and negative slots its differences are invertibly linearly recoded in (z,z³). If z can have either sign, apply Minkowski on the two-dimensional torus after splitting positive and negative parts (use (−z,(−z)³)=−(z,z³)), treating zero separately. Each positive support can be padded to cardinality n in an interval of length O_f(M) for the indicator upper, by positivity of the representation count. This is not an arbitrary translation of the pure cubic curve. Consequently the number J₂ of original eight-root equalities in both the raw sum and f-score satisfies
\[
                       J_2\ll L n^{5-1/10}
\]
at M=n^(2+o(1)), with L=M^{o(1)}. Using the sharper choice above gives n^(4+2κ₀+o(1)).

## 2. One original four-root partner can forecast the other's raw difference

For an ordered balanced 2+2 vertex let c denote its cubic difference and h its raw linear difference. Define N_c(h) to be the number of genuine vertices with this data, q_c=Σ_h N_c(h), and E_c=Σ_h N_c(h)². Without any pruning the exact identities are Σ_c q_c²=T, the scalar eighth moment, and Σ_c E_c=J₂. Any positive true subroster can only decrease these absolute counts.

For each fixed c and **after seeing the complete first physical vertex** allow an independently chosen list of J predicted exact h-values for the other vertex. There are at most sqrt(J E_c) allowed partners for that first vertex. Therefore the number of meeting original edges is
\[
 W\le\sqrt J\sum_c q_c\sqrt{E_c}
       \le\sqrt{J T J_2}.
\]
This is not limited to the special condition h₁=h₂. For T≥n^(5+δ)/L and J≤n^(δ+1/10−ε) the relative share is power small. In particular a saving still remains at the critical endpoint δ=0 when T≥n^5/L. In contrast the earlier pointwise per (c,h)≤Ln cap alone reached only J<n^δ. Equivalently for the original c-law q_c²/T, the expected conditional probability that two real vertices have the same h is at most n^(−δ−1/10+o(1)). Taking arbitrary O(1) different balanced cuts only costs O(1). For the complete signed linear excess H=h₁−h₂ this also prices arbitrary short global fixed menus; at one fixed H the off-center planar Fourier coefficient is bounded directly by J₂.

On a proper nonzero-c roster the same threshold holds for the **other vertex's actual rational companion denominator v** or its prime support outside integers chosen after the first vertex: [exact reconstruction of the h-menu from c and v](https://github.com/Su-long-ai/math/blob/be9bfb616de3cc908b8e92a4e98978c8ff91413f/checkpoints/original-conservative-rational-companion-stars-and-pure-integer-projective-readings.md#5-a-single-postselected-polynomial-size-common-denominator-cannot-clear-a-deep-true-star) costs L h-values for each v. If the entire outside-prime-supported part of v is at most K, its v candidates number at most LK for each polynomial-height previously chosen obstruction, by the Rankin bound in that reference. Thus at the critical endpoint already, most original nonzero-gap proper octets need a genuinely new denominator component of size exceeding n^(1/10−ε) on these cuts, if the proper nonzero stock itself has mass comparable to n^5 up to subpower factors. This last scope is important: diagonal or centered exceptional stock is not secretly given a companion.

A different menu per old p|c can be unioned, because each nonzero c has at most L old-prime divisors. Summing marked lost edges over p similarly costs L; at a bank of ≥P/L primes the per-prime average has the additional 1/P. No second 1/P is obtained automatically for an already-fixed same-residue pair of rows. The planar argument only prices concentration of the horizontal readings; diffuse raw h-values can still carry the entire unbounded scalar stock. Lai–Wu's large horizontal graph uses actual horizontal vertex differences to identify prime raw chords. A scalar equality alone does not imply these linear identities. An unrestricted upper still requires a supply or a separate price for that diffuse case.


## 3. How far from the critical height is a *strict* endpoint saving still guaranteed?

The intermediate propositions can also prove a nonzero improvement over the elementary joint J₂≤Ln^5 at raw heights as large as n^(12/5), beyond using the printed 41/88 bound alone. For example uniformly for limiting logarithmic density m=log n/log M in [5/12,1], take κ=5/12−1/1000 and β=3/25. If s>m−1/1000 then κ<s and m/2<s. At the smallest m, the lower limits of 2s+κ−1 and 2s−m−(1−κ)/2 are respectively 1/4−3/1000>2β and 1/8−(5/2)/1000>β; for larger m these only improve. Also 2m>1−κ and 16(κ^{-1}+2)β²>16(12/5+2)(3/25)²>1. Equation (5.4) would then force 6s+κ−1≤4m+β, while already 2m−6/1000+κ−1>β at m=5/12. Contradiction. Thus J₂≤Ln^5 M^{-1/1000} throughout that range. As above, signed support is split and padded if necessary. The constant is a convenient safe choice, not an optimized exponent.

The same computation yields a sharp limiting sufficient condition for a strict margin within this j=5 argument: at any fixed m>1/3 with (3m−1)/2 greater than [16(m^{-1}+2)]^{-1/2}, take κ just below m and choose β strictly between these two quantities, then take a sufficiently small positive gap between s and m in the contradiction test. The two pruning conditions both have upper endpoint (3m−1)/2 at s=κ=m, while equation (5.4) would require β≥3m−1. Thus a density-specific strict saving, and hence a genuine adaptive-menu receiver via §2, continues for any fixed m above the relevant root of 4(1+2m)(3m−1)^2=m. These statements remain about the relief from the raw-coordinate constraint, not a proof that every scalar octet satisfies one.

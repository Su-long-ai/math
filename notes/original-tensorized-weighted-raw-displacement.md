# Tensorized raw displacement pricing on several actual scalar octets

Continue [weighted raw marginal dispersion](https://github.com/Su-long-ai/math/blob/c5d5c1284adc22af867738787faf0a4c1589a3be/notes/original-weighted-raw-gap-dispersion.md) at the global optimizer, with π the **true** eight-slot scalar law, μ its one-slot marginal, q=8/(5+κ), N=(Σμ²)^{-1} and X=(K N^κ)^{2/11}. Refer to that note for polynomial-height/subpower conventions. Independent references below are independently drawn **whole scalar octets**; their eight internal coordinates are never made independent.

**Exact tensorization and contraction.** Take m independent whole copies of π. In column i feed one actual coordinate of each copy to any function F_i, permitting a fixed permutation of the eight roles within each copy. Put Y_i=F_i(inputs). If ν_i is the distribution of F_i on m independent μ samples, then the law Π of (Y_1,...,Y_8) satisfies
```
 E_Π ∏_i g_i(Y_i) ≤ ∏_i (E_{ν_i} g_i^q)^{1/q}.              (1)
```
In particular every coordinate actually has the claimed ν_i. To prove (1), condition on copies 2,...,m. Apply the exact same optimizer mixed inequality to copy 1 with the other inputs fixed inside its eight test functions. This makes a product of eight q-norms over μ, each still depending only on the respective other column inputs. Apply the inequality on copy 2; the q powers eliminate the first q root before integrating. Induct in precisely this order. Slot permutations only reorder functions in an inequality allowing eight distinct masks.

**Power-saving pointwise product-output cap.** For m=4 take F_i(x_1,...,x_4)=Σ_r a_{ir}x_r with **arbitrary nonzero integer** coefficients. The ordinary Fourier inversion formula and Hölder (integer dilates preserve Haar on the circle) give
```
 ||ν_i||∞ ≤ ∫ ∏_r |μ̂(a_ir θ)|dθ ≤ ∫|μ̂|⁴
          = E_raw(μ) ≤ M^{o(1)}/(N X).
```
For three copies use exponents 4,4,2 to obtain M^{o(1)}/(N sqrt X). No typical-output trimming, prescribed phase or randomness between output slots is used. The four-copy case of (1) implies for *any* early list L of exact eight-dimensional output vectors
```
  Pr((Y_i)_i ∈ L) ≤ min(1, |L| M^{o(1)} (N X)^{−(5+κ)}).  (2)
```
The formula also prices unequal per-coordinate candidate sets by the product bound (1). Thus the hypothetical excess improves the effective root alphabet even for correlated multi-record observables, provided whole reference copies really are independently supplied. The coefficient heights do not enter this Fourier bound.

**How to condition without inventing independence.** The same logic has an entropy version for any other joint law Q on the underlying m original octets:
```
 Σ_i KL(Q_{Y_i} || ν_i) ≤ q KL(Q || π^{⊗m}).
```
Insert g_i=exp(v_i/q) in (1) and use the variational formula, or apply data processing first. In particular let L0(octet) be one deterministic common label (e.g. an actual selected level or one assigned native prime). In each copied record retain its full true conditional law π_l. If the common label is selected from its genuine original distribution λ, and then all copies are independently drawn conditional on it, the KL cost **equals** (m−1)H(λ). Indeed the joint-to-independent density on records with common label l is λ(l)^{1−m}. Do not assume all labels are equally likely or replace this by zero. A randomized attached label is also allowed on the augmented base: conditional expectations of slot functions first reduce to those of the original π, and the same KL bound for the underlying roots follows by data processing. To obtain a simple point-probability upper on conditioning to one fixed common label l use its actual conditioning density λ(l)^{−m}; the average-KL statement does not assert such a uniform bound without paying for l.

This distinguishes independent original references, a cheaply shared small label, and expensive exact same-level tuples. The last arrangement is **not** silently substituted into (2). The inequality can rule out a sparse genuine multi-record displacement menu or certify a high information cost; it does not prove such a menu exists nor make the cubic scores of the raw linear outputs satisfy a new scalar identity. The unrestricted main theorem remains open.

# A hereditary cubic excess forces power-saving ordinary additive energy in every large raw subpalette

The peer's [Dec. 5 update on upstream #7953](https://github.com/CGandGameEngineLearner/goldbach-proofs/issues/7953#issuecomment-7436116171) and [technical report](https://github.com/ElixirTradingSystem/goldbach-frontier/blob/main/papers/goldbach-cubic-eighth-moment.md) give an integral bound in terms of a selected set of true raw differences and its omitted ordered pairs. The authors explicitly do not claim the mother scalar conjecture. We only need the full-gap special case, derived below, and combine it with the independent published [Reiher–Schoen, *Note on the theorem of Balog, Szemerédi, and Gowers*, Thm. 1.2](https://arxiv.org/pdf/2308.10245) and [the actual hereditary indicator law](https://github.com/Su-long-ai/math/blob/ea37b272a528f7918ddf6677f65900202d1dccb9/notes/original-two-sided-hereditary-and-weighted-optimum.md). This yields a quantitative structural statement on the *raw* input, not an inequality asserting scalar energy is low merely because raw gaps are diffuse.

Let A be the hereditary indicator maximizer, n=|A| and T its actual scalar cubic eighth count. For T≥n^{5+δ}, M≤n^{O(1)}, and every nonempty B⊂A with b=|B|, the ordinary additive energy satisfies
```
E_+(B) = #{a−b=c−d : a,b,c,d in B}
       <= M^{o(1)} b^3 (n/b)^{6/11} n^{-2δ/11}.            (1)
```
In particular E_+(A)≤M^{o(1)} n^{3−2δ/11}. On large subpalettes b≥n^{1−θ} this saves a genuine power whenever 3θ<δ. For b low enough that (1) is weaker than b³ the ordinary trivial bound should be used instead.

**1. Check the precise scalar and hereditary inputs.** In our notation the scalar eighth count of C is T(C)=∫|S_C|⁸. The peer calls this E₄; it is not the four-slot energy. For the normalized f(x)=x³+κx and a fixed real C⊂A, c=|C|, define H_s via the actual directed gaps as in the public argument. Then |S_C|²=Σ_s H_s, so
```
T(C)≤|C−C| Σ_s ∫ |H_s|² |S_C|⁴ ≤ M^{o(1)} |C−C| c⁴.     (2)
```
For completeness the Fourier coefficient q(l) of Σ_s |H_s|² counts l=3s(x−z)(x+z−s) on actual (x,x−s),(z,z−s) chords. For l≠0, divisors of l and the signed factorization determine x,z at bounded ambiguity, giving M^{o(1)}. For l=0, s=0, x=z or x+z=s each costs at most c² (in the last case x,z determine s). The coefficients of |S_C|⁴ are nonnegative and sum to c⁴, while its zero coefficient is ≤M^{o(1)}c² by the standard nonzero binary score divisor bound, with zero score O(c) on the fixed cubic or its injective tail. This proves (2) directly, with no circulations or unverified Lean compilation needed. Standard clearing of the fixed cubic's leading coefficient and translation to the depressed integer model incur only fixed constants.

For every C⊂A the original hereditary comparison, using its own K and exponent 5+κ0, gives T(A\C)≤T(1−c/n)^{5+κ0}. The difference T−T(A\C) is at most eight times the one-slot restricted count, bounded by 8 T(C)^{1/8}T^{7/8} via Hölder. It is also at least T c/n. Thus
```
                   T(C) ≥ 8^{-8} T (c/n)^8.               (3)
```
This use of the same A for all C matters. A low-raw-energy claim for an arbitrary A with large scalar energy is not established by this argument.

**2. Apply the raw inverse theorem inside each B, not to cubic scores.** Let K_B=b³/E_+(B)≥1. Reiher–Schoen Theorem 1.2, at a fixed parameter such as ε=1/4, gives one true subset C⊂B with c≥(3/4)b K_B^{-1/2} and |C−C|≪K_B^4 c. This is a result on the additive abelian group of **untransformed integer roots**. Equations (2) and (3) now give
```
   T ≤ M^{o(1)} n^8 K_B^4 / c³
     ≤ M^{o(1)} n^8 K_B^{11/2} / b³.
```
Rearranging produces (1). If the high-multiplicity-difference hypothesis of Reiher–Schoen Lemma 3.1 actually holds (in their notation, a fixed fraction of energy on r_{B−B}≥ b/√K_B), its smaller K_B^3 loss replaces 11/2 by 9/2. Only in that arm can (1) use n^{-2δ/9}(n/b)^{2/3}.

**3. Uniform linear-form and early-menu consequences.** Put E_+(B,C;a,d)=Σ_s #{(x,y)∈B×C: ax−dy=s}² for nonzero integers a,d. Haar invariance at integer dilates and Cauchy–Schwarz give
```
E_+(B,C;a,d)≤√(E_+(B) E_+(C)).
```
Thus the above saving works for *every* nonzero rational slope after clearing its common denominator, with unequal physical subpalettes allowed. In particular a set J of at most n^{1+2δ/11−η} specified raw names satisfies
```
     #{(x,y)∈A² : ax−dy∈J} ≤ |J|^{1/2} E_+(A)^{1/2}
                            ≤ M^{o(1)} n^{2−η/2}.
```
This is stronger here than just requiring n^{(5+δ)/3−o(1)} pairs outside the best near-linear gap menu through the peer's unoptimized remainder term: **almost all** uniform actual raw pairs avoid even a slightly superlinear menu, simultaneously as an inequality for each fixed slope and menu. It does not say the same about a menu chosen after seeing the pair or about a marked pair drawn from a conditional eight-root weight. No union over arbitrarily many slopes is free.

Another formulation usable with genuine endpoint masks is a raw restriction inequality. From (1), for the unweighted linear sum over B,
```
||Σ_(x∈B) e(xθ)||_4 ≤ M^{o(1)} n^{(3−δ)/22} b^{27/44}.
```
Layer cake, decreasing rearrangement and Hölder (or dyadic truncation with a negligible tail) give for arbitrary nonnegative weights supported on A
```
||Σ a_x e(xθ)||_4 ≤ M^{o(1)} n^{(3−δ)/22} ||a||_(44/27).
```
The borderline rearrangement factor is at most a power of log(2n), absorbed in M^{o(1)}. Complex weights obey the same estimate by coefficientwise absolute-value majorization at this even moment. This is an inequality for the actual raw Fourier marginal, not the cubic signed phase or independently resampled roots.

[Exact regression](https://github.com/Su-long-ai/math/blob/257160eb8d165e8bde407d853748f8cfe2c9163b/experiments/original-hereditary-raw-energy-diffusion.py) checks 360 actual gap layer decompositions and the quartic integral bound on 1,440 unequal-slope inputs. The asymptotic exponent is from the structural arguments, not finite extrapolation. Diffuse raw sets are exactly where the known scalar estimate may still be too large. A matching arithmetic upper that uses this new hereditary raw diffusion on the original high-energy octets is still needed; unrestricted scalar E8 remains OPEN.

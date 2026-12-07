# A reciprocal own-source recut gives two additive and two Mellin shallow readings

**Unrestricted cubic E₈ OPEN.** This is a bounded pair-fibre theorem for a genuine **augmented** shallow probe. In contrast to [the three-Mellin decoder](https://github.com/Su-long-ai/math/blob/7bd21b457dd534a953f1c4f5f361652d29b9c928/notes/support-old-order-and-own-recut-shallow.md), replace one extra Mellin probe by a second additive reading at an exact reciprocal recut of the same source. The new reading does not have to be native for its own lag; the original main p mark stays unmodified. This is not a single-original-phase theorem, nor an excess above sparse noise.

Use the old ordinary p-adic score box, but all the new phases below are modulo p only: C, a=G mod p and d=a−C are units, j=x−y and r=u−v are the two real source gaps of E=(x,y;u,v), and h=j−r is a unit. Write A=(x+y)/2, B=(u+v)/2, z=j/r. The reciprocal recut E♯=(v,u;y,x) has gaps (−r,−j), source direction z₁=1/z, and the same **exact** C. Its true top score generally differs from a; all its probes below are numerical at the same old p. Take z≠1/z and A≠B. Use the usual actual raw signed-injective gates and target midpoints (m,n), gaps (k,s), direction λ=s/k.

For fixed E the four-label observable on F is

    (H'_E(F), H'_{E♯}(F), I(E,F), I(E♯,F)).

Each pair of genuine targets is read by summing the first two coordinates and multiplying the last two. On the chart with four live denominator/gap factors, there are O(1) **actual ordered target pairs** for every such reading, after the fixed-complexity original unary source flags specified below. All flags may be imposed before p is selected; they are not post hoc exceptional-source deletions.

## 1. A hypothetical curve of pairs must approach a very specific crossed boundary

For the two literal Mellin values write I_i=u_i V_F(z_i−λ) with z₀=z, z₁=1/z, u_i=C(j_i−r_i)r_i and V_F=λ(1−λ)k⁴. The ratio of the two prescribed nonzero Mellin products for targets F,F' of directions λ,μ fixes

    ((z₀−λ)(z₀−μ))/((z₁−λ)(z₁−μ)) = e,       e≠0.

Thus μ is a nonconstant Möbius function of λ (the determinant is nonzero since e(z₀−z₁)²≠0). If λ is fixed in any putative positive-dimensional component, then μ is fixed. The original H' sum and I₀ product already give finitely many pairs at these two fixed directions: the reflection (H,I)→(b−H,c/I) cannot match the image curve with pole ratio 3/8 at I=0 to one with an integer/4 pole ratio (or no pole) coming from I=∞. This is the ordinary full ray argument in the [existing three-centre proof](https://github.com/Su-long-ai/math/blob/1d403c5c4307b36ac692a05ff744d63e28cf2d4c/checkpoints/original-native-three-centre-shallow-sidon-and-literal-unary-factors.md). Its two target ray flags ensure the geometric integral model and the nonzero leading ratio on every branch.

Otherwise take a place of its projective normalization over λ=z₀. The Möbius equation gives μ→z₁ with the same order of proximity. Both original directions z,1/z avoid 0,1 and are distinct; the other factors of I₀ are units there. It follows that (kl)⁴(λ−z₀) is a unit, where l is the first gap of F'. At least one gap has a pole. The following unary flags are sufficient: z⁶≠1, and for both λ=z,1/z require (λa/d)³≠1. They guarantee the stated order-three large-gap leading terms and order-3/2 small-gap leading terms below. They are genuine fixed-degree rational conditions on the actual source only. Their cleared nonzero polynomials are nonidentically zero: for the score-dependent flags their top homogeneous parts are already nonzero in the pure cubic (vary source midpoints).

If one gap has pole order m and the other tends to zero of order n, then m>n because kl has a pole. The first original H' has principal pole order 3m and the second at most 3n/2, as follows from the old midpoint origin expansion. These cannot cancel, so the fixed H' sum is impossible on that branch. It remains to handle one finite nonzero gap or two diverging gaps.

## 2. Finite poles: the reciprocal source forces the two true target midpoints to agree

The literal two denominators at E are (x−u)−(X−U) and (y−v)−(Y−V), in target endpoint notation F=(X,Y;U,V). At E♯ their source constants are respectively −(y−v) and −(x−u). The two leading H' values at the diverging target coincide at order k³ (they depend only on its chosen direction and midpoint branch, not E). Both fixed additive sums therefore require poles at the finite target on both reference rows. Same-port simultaneous poles force (x−u)+(y−v)=2(A−B)=0, which is excluded. Crossed simultaneous poles give target midpoint difference zero, and target gap difference either 2(x−u) or −2(y−v).

For the finite target on the ray μ=1/z=r/j the common-midpoint condition is especially restrictive. With D=A−B the target gaps must be (qj,qr), q=1±2D/h. From the two actual directed score equations, with a=k(3m²+k²/4+κ) and d=s(3n²+s²/4+κ), equal midpoints then require

    12(A²−B²) = (q³−1)(j²−r²).                           (1)

This uses the source formulas for a and d and does not divide by q=0; that case would make both gaps zero, already not this boundary. At the other finite boundary swap E with E♯, which exchanges the roles of z and 1/z, to get the same nonzero unary conditions. For each sign in (1) it is a proper polynomial: view A+B as free with D fixed nonzero, and multiply away the displayed power of h. These flags exclude both finite-pole cases uniformly, regardless of ramification or coefficient cancellation in the target numerator.

## 3. Two infinite gaps: a certified unary resultant excludes every branch

Over an algebraic closure put τ=√(−3)/6. At k=∞ the target midpoints satisfy
m=ετk+O(k^−1), n=ε'τλk+O(k^−1), independently choosing ε,ε'∈{±1}. Write t=ετ, t'=ε'τ and define the following coefficients at the selected ray ν:

    a_±=t±1/2−ν(t'±1/2),  b_±=t±1/2+ν(t'±1/2),
    q=(2/3)(t'ν³−t),
    (d_+,d_−)=(x−u,y−v), (s_+,s_−)=(x+u,y+v),
    L=(q/2) Σ b_±/a_±,
    P=(q/2) Σ (b_±d_±/a_±²−s_±/a_±),
    Z=(q/2) Σ (b_±d_±²/a_±³−s_±d_±/a_±²).

For ν=z or 1/z the a_±, q and L are nonzero when z⁶≠1. For instance when t=t', the leading reciprocal factor is (1+ν)/(1−ν), and when t=−t' it is (1−ν²)/(ν²−ν+1). These equations follow directly from expressing the old rational bracket as one half the sum of two endpoint quotients; expand (b_±k−s_±)/(a_±k−d_±). Thus

    H'_E = L k³ + P k² + (Z plus a source-independent term) k + O(1),
    H'_E−H'_{E♯} = D₁ k² + B₁ k + O(1),

where D₁=P−P♯ and B₁=Z−Z♯, with the source ♯ substituted only in d_± and s_±. The O(k^−1) target midpoint corrections change the k coefficient of the absolute H' by a term independent of the source: the correction to the reciprocal bracket first enters at order k^−2, and its order k^−3 source-sensitive part contributes only O(1). The source-only cubic summand is bounded and also contributes only O(1). The actual directed scores contribute midpoint terms at order k^−2 and lower, so do not alter these coefficients.

Both infinite gaps must have the same pole order for the first true H' sum to be bounded. In this case λ=z+O(k^−8), μ=1/z+O(k^−8) from the first product valuation, so they may be replaced by their limiting directions in the displayed coefficients. Use L₁,P₁,D₁,B₁ at ν=z and L₂,P₂,D₂,B₂ at ν=1/z with each of the four choices of midpoint signs at the two places. From the first additive equality, l=βk+γ+O(k^−1) for β≠0: expand in l/k at its leading root, whose cubic derivative 3L₂β² is nonzero. Matching the two orders gives

    L₁+L₂β³=0,
    γ=−(P₁+P₂β²)/(3L₂β²).

Now match k² and k in the relative sum, substituting γ. This gives two further necessary equalities

    D₁+D₂β²=0,
    3L₂βB₁+3L₂β²B₂−2D₂(P₁+P₂β²)=0.                      (2)

For each of the 16 combinations of leading midpoint signs form the resultant of the first cubic with the sum of the last two displayed polynomials in β. This resultant is nonzero as a rational function of the raw source: a single exact witness E=(20,4;13,7), z=8/3, gives gcd degree zero in Q(√−3)[β] for every one of the 16 tests (see regression). Thus the norm of the product after clearing the fixed-degree denominators gives a nonzero integer polynomial in the four physical source roots. On its unit locus, (2) is impossible on **any** branch. This does not assert that the leading relative term alone suffices: four of the sixteen witness cases have a common root at that leading order, and the second-order condition is necessary.

This proves that no positive-dimensional component of the pair fibre can exist. Clearing denominators gives equations of uniformly bounded degrees, so affine Bézout bounds the remaining isolated states by a constant. Physical raw injection gives the same constant for actual targets. The nonzero unary polynomials above each have O(n³) actual exact zero source rows, by the elementary Cartesian polynomial bound, and at most Ln² opposite actual rows at fixed C. Their exact-zero contribution is Ln⁵. A nonzero value of any has only O(1) bank divisors, so impose its unit guard before actual prime selection, on both physical copies and all fixed sign reflections if desired.

## 4. Simultaneous live denominators and distinction from a lone original probe

The two reciprocal-source additive denominators can be live on a positive part of the same original population without assuming independent alternate edges. For the four true source reflections and four target reflections that preserve each ordinary gap and old directed score, take D_E in {±A±B} and D_F in {±m±n}; the two auxiliary/reference denominator tests together are ±D_E−D_F≠±ρ/2, ρ=h_E−h_F unchanged. The additional early nonzero flags AB(A²−B²), mn(m²−n²) cost the same Ln⁵ exact-zero amount and bounded per-row prime exclusions. If for one D_F all four D_E choices failed, the sets {±A±B} and {±D_F±ρ/2} would be equal. Squaring their two absolute pairs and comparing sum and difference gives the same unordered pair {A²,B²}={D_F²,ρ²/4}. But the two available distinct D_F² values cannot both give this same pair. Thus at least one of the sixteen honest original reflections makes both denominators live. Choose one on a constant physical fraction by bounded pigeonhole. Any orientation-sensitive certificate from §§2–3 is imposed on all source reflections before that choice; this is still a bounded product of nonzero unary polynomials.

On the original I₀-unit stock, I♯=0 only on the genuinely radial branch where λ=1/z. There each source already has a fixed actual ray, so its **original** shallow pair-fibre follows by the reflected pole-ratio argument of §1. On the nonradial branch, the two-I probes are both active. Radial equality is a true equality mask across the original shores, not a claim that a phase can be replaced on its complement. The usual old-weight discussion applies after distinguishing these alternatives: the new moment is four-coordinate and can use the [safe old harmonic retune](support-old-order-and-own-recut-shallow.md) if the old phase varies inside a shallow label group. This yields a sparse-scale conditional lower with this actual extra measurement, not an excess-sensitive contradiction. In particular one cannot delete the auxiliary H' and I readings from the fibre proof.

The [exact regression](../experiments/check_support_reciprocal_two_probe.py) tests the sixteen Laurent certificates over Q(√−3) and exhausts 42,040 simultaneous reflected sign-denominator cases at five small primes. These checks certify the indicated unary nonidentity and sign gate, not any main population lower.

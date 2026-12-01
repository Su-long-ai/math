# Primitive-width descent removes every polynomially large common divisor from a regularized power counterexample

The exact all-divisor deletion and the primitive Lagrange row lemma were already proved for affine-family records in [the long-primitive reduction](extremal-affine-long-primitive-reduction.md), §3, and their original both-open use and post-lock limitation in [the record both-open reduction](record-primitive-both-open-reduction.md). We give a version using only a hereditary subpopulation of a supplied fixed input, then the perturbation-stable extension (***) and its genuine counting obstruction. No new exact-gcd record cut is claimed.

Let F be an integral cubic, A a strict injective piece of an integer interval of length O(M), of at most O(M) points and with all F-scores polynomially bounded in M. Let E(A)=∫|Σ_(x∈A)e(αF(x))|⁸. This is a relative counterexample reduction. It is not an unconditional target bound for each marked family of the original arbitrary A.

For a finite integral set B with at least two members define W(B)=1+diam(B)/g(B), g(B)=gcd_(x,y∈B)(x−y)>0; set W(singleton)=1. It is integral, ≥|B|, and invariant under invertible affine scalings of rational sets whenever both sets are integral. Assume E(A)≥M^δ |A|⁵ for arbitrarily large M and a fixed δ∈(0,1). Fix positive κ,τ with κ+τ<δ. Take a nonempty subset B⊂A maximizing
     
    K=E(B)/(|B|^(5+κ) W(B)^τ).

Since W(A),|A|≪M, K≫M^(δ−κ−τ). The elementary binary divisor estimate gives E(B)≪M^η n⁶ (uniform polynomial heights, n=|B|), so n≥M^c for all sufficiently large M, e.g. c=(δ−κ−τ)/3 after shrinking η. Also W=W(B)≥n. Translate and rescale B=a+gU into its primitive integral coordinates (take a=min B, g=g(B)); W=1+diam(U). Write
     
    P(z)=(F(a+gz)−F(a))/G,
    G=gcd of the three nonconstant integer coefficients of F(a+gZ).

Take G>0. P remains a cubic; its three nonconstant coefficients have joint gcd one, even if its leading coefficient is not a unit at a particular prime. The shift and scalar dilation do not change the torus eighth norm or any exact balanced scalar equality. For every subset C⊂U, hereditary maximality and affine invariance give
     
    E_P(C) ≤ K |C|^(5+κ) W(C)^τ,     E_P(U)=K n^(5+κ) W^τ.

**Uniform p-adic coarse row decomposition.** For each m, every scalar cell H={u∈U:P(u)≡s mod m} splits into at most 3^ω(m) ordinary rows modulo m₀=∏_(p^e||m)p^ceil(e/3)≥m^(1/3). In fact if there were four solutions x₀,…,x₃ in different classes modulo p^ceil(e/3), the Lagrange interpolation formula for degree three, applied to P(X)−s, would make *each* coefficient divisible by p. Each numerator is an integral polynomial times P(x_i)−s of valuation ≥e; each denominator is a product of three differences of valuation ≤3(ceil(e/3)−1)<e. The polynomial may vanish identically as a function on F₂ or F₃, but the coefficient argument is still valid. One of its positive-degree coefficients is a unit, contradiction. Then combine the local classes by CRT. This is precisely the known primitive, not merely monic, form of the row lemma.

Fix **any constant** σ>0. Take m≥M^σ of polynomial height; in the first application m divides a genuine nonzero score. The following estimate applies to all cells, including singletons. A nonempty ordinary row C⊂H from the decomposition has
     
    W(C)≤1+W/m₀,    W(C)/W ≪ M^(−d),    d=min(c,σ/3)>0.

This includes singleton rows. By Minkowski in L⁸ across the M^η literal rows of H, their hereditary eighth bounds imply, writing t=|H|,
     
    E_P(H) ≪ M^η K W^τ M^(−τd) t^(5+κ).                    (*)

Indeed Σ_C |C|^((5+κ)/8)≪M^η t^((5+κ)/8), since (5+κ)/8<1. This is a saving in *all* cells, with no size, unit-derivative or leading-coefficient hypothesis.

As before put G_m=Σ_(H:t≥2)(|S_H|²−t) for the normalized polynomial P. To price the t term at the same saving, one may replace τd in (*) by b=min(τd,(δ−κ−τ)/2)>0: K W^τ M^(−b)≫1. Then t≤(K W^τ M^(−b))^(1/4)t^((5+κ)/4). Hölder gives
     
    ∥G_m∥₄⁴ ≪ M^η K W^τ M^(−b) n^(3+κ) W_m,
    W_m = Σ_H |H|(|H|−1).

Each distinct actual pair attaches at most divisor-many m to its nonzero normalized score, so Σ_m W_m≪M^η n². If two genuine normalized opposite-chord scores share m, their signed subtotal l is a multiple of m. At l≠0 Cauchy over divisors of |l| then Parseval yield
     
    Σ_(l≠0) c_mark(l)² ≪ M^η E(B) M^(−b).

At l=0 the entire unrestricted four-block coefficient is O(M^η n²) by the binary bound (the zero binary score has exactly n true representations). Zero chords can also be removed at relative cost O(M^η n²/√E(B)) by their nD(l) four-block coefficients. Pair the marked four-block with any other by Cauchy; handle all role re-orderings at constant cost. Outside o(E(B)) genuine eight-tuples, every two vertex-disjoint opposite edges e,f therefore satisfy
     
    gcd(|P(u_+)−P(u_−)|_e, |P(u_+)−P(u_−)|_f) < M^σ.         (**)

If a full pairwise-distinct family is wanted, any two equal same-sign roots cost at most n∫|S_U|⁶≪M^η n⁵, also negligible. There are 72 such edge pairs. One may intersect finitely many reductions by fixing their constants before choosing η; it is not legitimate to let σ depend on M without additional uniformity. The scores in (**) are divided by actual global G, which is essential: merely dilating an unnormalized root set can make every score divisible by a large common cube. In any fixed-power prime band there are at most O(1) primes dividing the polynomial-height gG; outside those primes both original/root congruences and scalar divisibility are unchanged by the affine normalization. This does not import the relative eight-root upper into a smaller forced six-root or derived-book scale.

The true homogeneous positive examples in the hereditary-pruning note already have all 72 gcds bounded absolutely before any normalization at primitive parameter pairs. Such a broad condition is meaningful in a proof only via counting or a global surplus mechanism, not by forbidding these tuples individually.

**Perturbation-stable broadness.** Condition (**) can be strengthened to every pair of integer shifts |a|,|a'|≤R=M^γ:
     
    gcd(|V_e−a|, |V_f−a'|)<M^σ,                               (***)

where V_e,V_f are the actual normalized signed chord scores and, for example, choose 0<γ<min(b/5,c/4,σ/2). First remove configurations with an edge |V|≤R. A zero edge has the previous bound. Among the O(R) nonzero scores each has M^η ordered lifts, and the three other chords at any specified target have at most ∫|S_U|⁶≪M^η n⁴ representations (the Fourier coefficient is bounded by that integral). Their total is o(E). Scalar pair subtotals |l|≤2R may likewise be removed: each unrestricted four-block coefficient c(l)≤c(0)≪M^η n² by Cauchy on the binary-score distribution, so their eight-count is O(M^η R n⁴).

Fix shifts a,a'. For a fixed m≥M^σ>2R let G_(m,a) count the true nonzero chords V≡a mod m, V≠a. If a=0 it is the earlier G_m. Otherwise sum S_j conjugate(S_(j−a)) over occupied score-cell pairs (j,j−a) with at least one retained chord, and remove the exact-score-a terms. Per such pair of masses t,u≥1, at most min(t,u) exact-score-a pairs are lost by injectivity. Thus tu≤2×(number retained), since the only case max(t,u)=1 has either one retained or zero (already omitted). The norm of the deleted Fourier monomial is at most min(t,u)≤(tu)^((5+κ)/8). From (*) the norm of the product is at most M^η (K W^τ M^(−b))^(1/4)(tu)^((5+κ)/8) by Hölder on L⁸ factors. For w_j=√(t_j t_(j−a)), Σw_j≤n and Σw_j²≤2W_(m,a), with W_(m,a) the number of true retained chords. The same Hölder step as above proves
     
    Σ_m ∥G_(m,a)∥₄⁴ ≪ M^η E M^(−b),

because each true fixed chord attaches m to its nonzero polynomial-height adjusted score V−a. For ordered disjoint chords with the respective shifts a,a', their scalar subtotal l has m|(l−a−a'); the small-l case was removed. Apply divisor-Cauchy to the coefficients of G_(m,a)G_(m,a'), then Cauchy in α and m, and pair with the unrestricted four-block. The relative cost is O(M^(−b/2+η)) for this pair of shifts. Summing the O(R²) choices preserves o(E) by γ<b/5. This proves (***). Thus the reduction excludes simultaneous divisibility even after small independent integer changes to the two scores. The exponent γ supplied here is much smaller than σ/2; no generic simultaneous approximation or contradiction is claimed.

**Even stable broadness is not a pointwise obstruction.** Reuse the homogeneous 8-root construction in `hereditary-scalar-gcd-pruning.md`: H²≤u<H²+H, 1≤s≤H, M≈H², n≈H. Each opposite-edge score is a binary integral cubic form V_e(u,s), with fixed nonzero coefficient of u³ (the cross slopes are distinct). Fix one of the 72 disjoint edge pairs e,f and |a|,|a'|≤M^γ. The polynomial
     
    D_(a,a')(s)=Res_u(V_e(u,s)−a,V_f(u,s)−a')

has degree nine in s with nonzero top coefficient independent of the shifts. In fact under u=sz each form becomes s³ times its dehomogenization at s=1 with constant shift divided by s³; the resultant is s⁹ times the resulting z-resultant, whose constant term at s^(-3)=0 is the nonzero leading binary resultant verified for each edge pair. For fixed shifts there are at most nine exceptional s with zero resultant, costing at most 9H parameter pairs. At every remaining s a common divisor m≥M^σ divides the polynomially bounded nonzero D_(a,a')(s), hence only M^η possibilities. For each m the actual u satisfy V_e(u,s)≡a mod m; by the leading-coefficient interpolation bound they lie in M^η rows of pitch ≫m^(1/3). At primes p dividing the fixed nonzero leading coefficient L of u³ use ceil(max(0,e−v_p(L))/3) in place of ceil(e/3), losing at most a fixed factor in total pitch. Thus only O(M^η(1+H M^(−σ/3))) candidate u occur in the length-H interval. After summing all s, shifts, and edge pairs the number of bad parameter pairs is at most
     
    O(M^η H² M^(2γ)(H^(−1)+M^(−σ/3))).

It is o(H²) whenever 2γ<min(1/2,σ/3), in particular for the γ delivered above with κ+τ<δ<1. The construction yields Ω(H²) primitive parameter pairs as well. The optional short mixed-radix grid makes the global input primitive with score content one, so the example passes the normalized test as stated. All cross chords are long and the ordinary defect is nonzero. Hence one cannot prove the global bound just by claiming that every genuine tuple fails (***), even in the critical size/doubling regime. The example count is still only Ω(n²).

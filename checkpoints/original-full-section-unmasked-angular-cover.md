# Unmasked angular cover from a full true score section

Scope: a deterministic conditional result on the actual one-parameter sum. It applies to the full section proposed at a saturated modulus d³, and also quantifies the cost below saturation. It does not establish a power bound at the critical sixth scale.

## 1. Full section, exact defect measure

Let f be integral, X a set of n actual roots, and D a positive integer. Suppose g:Z/DZ→Z is a full section (g(t)≡t mod D), with bounded true additive defect palette S containing all g(u)+g(v)−g(u+v). Suppose also all f(x)−g(f(x) mod D), x∈X, are in a fixed true palette B; B={0} is allowed. Write P for a set containing S−S−B, of size K, and assume all its elements have polynomial height in n. Set

    F(α) = Σ_{x∈X} e(α f(x)),
    φ_α(s) = e(αg(s)),
    ρ_α(s) = E_{v,w∈Z/DZ} φ_α(v)φ_α(w)overline(φ_α(v+w−s)).

The DFT of ρ is φhat |φhat|². Its ℓ¹ norm is at most 1 by Parseval and |φhat|≤1. At s=f(x) mod D the actual exponent of

    e(−α f(x))φ_α(v)φ_α(w)overline(φ_α(v+w−s))

is g(v)+g(w)−g(v+w−s)−f(x). This is one additive defect for v,w minus a second additive defect for v+w−s,s minus the true root residual. In particular it lies in P, and, because this is a section, is an actual multiple of D. Consequently

    A(α):=Σ_{x∈X}e(−αf(x))ρ_α(f(x) mod D)
         =Σ_{b∈P} c_b e(αb),       c_b≥0,   Σ c_b=n.            (1)

The coefficients do not depend on α. The ℓ¹ statement implies

    |A(α)|≤max_{ξ mod D}|F(α+ξ/D)|.                           (2)

In (2) conjugating F only changes the sign convention for ξ. There is no raw residue mask and no modification of any root value.

## 2. Uniform all-center translation, including a weighted small-q selection

Put I=Σc_b²≥n²/K. For any prime q, direct character orthogonality gives at every real center α₀

    E_{λ mod q}|A(α₀+λ/q)|² ≥ I−B_q,
    B_q=Σ_{b≠b', q|(b−b')} c_b c_{b'} .                       (3)

Taking q to avoid all pairwise differences gives B_q=0, but a weighted prime selection saves a factor K. Indeed for primes in [Q,2Q] the mean B_q is ≪ n² log^O(1)(n)/Q by divisor counting (height polynomial, choose Q above a fixed power of log n). If Q≥K log^C(n) with C a sufficiently large fixed constant, there exists q in this interval for which B_q≤I/2. The choice is independent of α₀. Then for every α₀ there exist λ mod q and ξ mod D with

    |F(α₀+λ/q+ξ/D)| ≥ √(I/2) ≥ n/√(2K).                    (4)

One may avoid primes dividing D, and if the nonzero b−b' are all multiples of D, only (b−b')/D matters. More generally the useful parameter is n²/I, not the raw size of P. Combining this exact cover with Markov gives, for any p>0,

    ∫|F|^p ≥ (I/2)^(p/2) / (qD).                              (5)

This proof uses just the full section and positive true defect coefficients. For instance, given a fixed genuine bounded-fold score set carrying representatives of all residues, choose g within it; additive defects and original residuals lie in the corresponding fixed-fold integer kernel of projection. But full projection coverage is a premise; n^(−o(1)) of all residues does not by itself give this section.

## 3. Saturation barrier and true generic endpoint

If D≈n² and K=n^o(1), (4) supplies an unmasked near-maximal-in-exponent bright angle in every translate of the same Dq comb. It does not force a fixed fraction of n there; n^−o(1) must not be replaced by a positive constant. The measure budget is n^−2+o(1), precisely consistent with both T4≈n² and T8≈n⁶. Below saturation D=n^(2−η), the usual kernel palette K≤n^(η+o(1)) gives qD≈n² again (and possibly an amplitude loss). A power improvement would require either an effective collision palette much smaller than this, or a genuinely cubic property of the translated bright set.

The abstract angular conclusion cannot by itself rule out the generic critical model even with near-Sidon T4. For prime n=p let Y={2p i+(i² mod p):0≤i<p}, using canonical remainders. A true two-sum first determines i+j because the two lower remainders have total in [0,2p−2], then determines i²+j² modulo p; the two residues are recovered as an unordered pair. Thus T4(Y)=2p²−p. Since |4Y|≪p², Cauchy gives T8(Y)≫p⁶ and T4 times p⁴ gives the matching upper bound. Choose D>max Y with D≍p² and g the canonical interval section. The defect palette is bounded, original residual zero, and for every α₀ the Dq grid intersects a width O((Dq)^−1) arc about zero. For fixed sufficiently large q, this produces constant-fraction, even near-unit, genuine bright angles. This is deliberately not a set of cubic scores.

## 4. Where cubic Taylor reads enter

For D=d³ and an actual raw class x=r+dh, the same exact formula gives

    f(x)−f(r)=d f'(r)h+d²(3a r+b)h²  (mod d³)
    g(f(x) mod d³)=g(f(r) mod d³)+U((f(x)−f(r))/d mod d²)+S',
    U(u)=g(du),

where a,b are the cubic and quadratic coefficients and the last error is an allowed signed defect. The one-variable U convolution uses frequencies ξ mod d², so its pullback has e_{d³}(ξ(f(x)−f(r))) and a mask depending only on r mod d, not r mod d². This standalone truncated identity has no small menu for the source of ξ and no lower bound on two true nonzero returns. Removing the r-mask by full-section smoothing recovers (4) while restoring the entire D grid.

## 5. Rootwise Fourier reconstruction and one common shift

There is a stronger conclusion if q is chosen to distinguish all palette values, for example with the earlier divisor count at q≤K² log^O(1)(n). For each actual x define p_{x,b}≥0 by the pointwise identity

    e(−αf(x))ρ_α(u_x)=Σ_b p_{x,b}e(αb),  Σ_b p_{x,b}=1,
    u_x=f(x) mod D.

For each center α set
    d_λ=(1/q)Σ_{b∈P}e(−(α+λ/q)b).
It follows by orthogonality that, simultaneously for every actual x,

    e(αf(x))=Σ_{λ mod q} d_λ e(−λ f(x)/q)ρ_{α+λ/q}(u_x).

Moreover Σ_λ|d_λ|≤√K by Cauchy and the injective q-projection of P. Thus the original cubic phase at every real center has an exact representation on X by residue characters of qD, with total absolute coefficient ≤√K. It also has a uniform ε-approximation on X with O(K ε^(−2)log(2n)) such characters by sampling the coefficient measure (sample its complex unit phase as well; Hoeffding and union bound). The dictionary is a dictionary in the *score*, not a low-dimensional convex chart in the raw roots or a short real Bohr translation. It gives a statement for all root weights without having to extract a different good section for each weight.

For a common-frequency bilinear form, let k run in Z/DZ and define

    C_θ(α;k)=Σ_x e((θ−α)f(x))ρ_α(u_x+k)overline(φ_α(k)).

For each k its pointwise exponent has one more true signed additive defect than in (1), so a fixed palette can again be separated by a single auxiliary q. Its coefficients w_{k,b}(θ) sum to F(θ), as probability weights per actual x still sum to one. Fourier orthogonality in k gives the exact identity

    E_k C_θ1(α;k) overline(C_θ2(α;k))
       =Σ_{ξ mod D}|φhat_α(ξ)|^6
           F(θ1−α+ξ/D) overline(F(θ2−α+ξ/D)),

with the same ξ in both factors. For each center α₀, averaging this over α=α₀+λ/q makes the left side E_k Σ_b w_{k,b}(θ1)overline(w_{k,b}(θ2)). In particular as a kernel in any finite list of θ, it dominates F(θ1)overline(F(θ2))/K in positive semidefinite order. The assertion follows by testing an arbitrary linear combination in θ and applying Cauchy to the b-sum for every k. This retains each actual θ1−θ2, but it is not a pointwise positive lower bound at that pair: positive semidefinite domination does not compare off-diagonal entries. Cross-term signs and sufficient charge on any specified real d remain unproved.

## 6. Actual fixed-fold simultaneous returns; a near-unit long-fold threshold

Use the same g, without assuming that a folded score is an original root. For any actual ordered r-tuple \mathbf x put y(\mathbf x)=Σ_j f(x_j). The true residual y−g(y mod D) is in a signed sum of r original residuals and r−1 additive defects, by telescoping. Therefore §§1 and 5 apply to the tuple ledger, for each fixed r, with a fixed enlarged true palette. In particular (for one auxiliary prime q_r separating that palette) any complex-valued tuple weighting produces a trigonometric polynomial P and obeys the uniform bound

    |P(θ)|≤√(K_r) max_{ξ mod D,λ mod q_r}|P(θ−α+ξ/D+λ/q_r)|,

at every center α. This follows by summing the rootwise reconstruction established in §5, not by an unsigned Parseval claim on arbitrary tuple weights.

For θ_j actual bright angles, put d_j=θ_j−θ_1 and use the product P(t)=∏_jF(t+d_j), weighting each actual tuple by e(Σ_j d_j f(x_j)). The translation on all factors is the same. Since |F|≤n, if every original amplitude is ≥n/L, each new amplitude is ≥n/(L^r √K_r). Thus, assuming D≈n² and the fixed palettes n^o, for every center and every fixed tuple of true original n^(1−o(1)) bright angles one can simultaneously move every angle into a possibly weaker n^(1−o(1)) bright set, without changing any difference d_i−d_j.

In particular, for EVERY real d∈E−E, E={|F|≥n/L} and L=n^o, use the captured actual pair with separation d. The set of t with |F(t)F(t+d)|≥n²/(L²√K_2) covers the circle after Dq_2 shifts. Therefore

    H(d)=∫_0^1 |F(t) F(t+d)|^4 dt
       ≥ n^8 / (Dq_2 L^8 K_2²) = n^(6−o(1)).

Integration in d gives ∫H=T4²; under T4≤n^(2+o(1)) it follows that |E−E|≤n^(−2+o(1)). Under the near-six hypothesis T8≥n^(6−o(1)), choose a subpower L so that this E carries a fixed proportion of the eighth moment (use T4 to pay the complement), hence |E|≥n^(−2−o(1)). For fixed r, the product conclusion also gives for each α at least one common comb displacement σ such that |E∩(E'−σ)|/|E|≥(Dq_r)^(−1/r) for the specified weaker E': apply the union bound to the r-tuples from E, covered by the product of one of the Dq_r matching sets. In this statement common displacement exists for every α; one must not equate it to a preassigned σ, or infer a lower bound for d outside the genuine difference set E−E.

There is a separate useful quantitative threshold if genuine growing-fold data become available. Use the unweighted word polynomial P(θ)=F(θ)^r with center θ=0 in the positive-coefficient argument, and let K_eff=n^(2r)/(Σ_b c_b²) be the actual effective defect size of that tuple ledger in (1). The weighted auxiliary-prime argument chooses q≈K_eff times polylog, and shows every center can be moved to an actual amplitude ≥n (2K_eff)^(-1/(2r)). Suppose D≤n^(2+o(1)), K_eff≤n^κ for a fixed κ<1 and r=C log n, C large depending on κ and the fixed near-unit threshold. Then this amplitude is ≥(1−u)n. The available near-unit n^(5+o(1)) bound makes the measure of that bright set at most n^(−3+o(1)), whereas Dq translates could not cover the whole circle. This forbids such a long-fold section under the stated bounds. Fixed-fold n^o palettes alone do not pay the required r≈log n or imply K_eff≤n^κ there.

## 7. Completing a near-full true projection

Full projection is not necessary. Suppose B is any bounded true score fold for which π_D(B) has size at least D/L and all fixed-fold true D-kernels have size n^o. A set of O(L log(2D)) translates of π_D(B) covers the entire group, by independent random translation or a greedy averaging argument. Lift each translating residue t_i to [0,D) and choose g(s)=b+t_i in every residue s. Original scores can be given priority whenever present; repeated original scores in one residue differ by a true fixed-fold kernel defect.

For each fixed triple of translates, the integer in any additive defect is b_1+b_2−b_3 plus one fixed translate combination, with b_i in a fixed true score fold. The base score is in one prescribed residue mod D; subtracting any fixed element of this fibre injects it into the corresponding true D-kernel. Thus there are n^o possible defects, counting all n^o translate triples. The same reasoning bounds original residuals. Neither the translates nor arbitrary synthetic values were counted as original scores. For growing r the residual of a word still has only one translate, and smoothing adds only three; it is better to check the genuinely growing true score fibre than to use a crude r-fold sum of the fixed translate palette.

## 8. A weaker growing-fold obstruction using the actual defect autocorrelation

Write normalized A(α)=Σ c_b e(αb) with Σ c_b=1 on the true r-word ledger. Put I=Σ c_b² and J=(∫|A|⁴)/I². For each prime q the nonnegative Z_q(α)=E_λ|A(α+λ/q)|² has mean I, and
    Var(Z_q)=Σ_{h≠0, q|h}|Σ_b c_{b+h}c_b|² .
Consequently, by averaging primes q≈Q and true divisor counts, some q has variance ≪I² J log^O(1)(n)/Q. At Q=J log^C(n), Chebyshev implies Z_q≥I/2 on a fixed positive proportion of the circle. Every such α can enter a shift of the genuine F bright set at amplitude n(I/2)^(1/(2r)), by P=F^r and the same DFT argument. If r=C' log n, the polynomial true score height bounds I from below by a fixed negative power of n even without lowfold (because the positive palette support has polynomial height). Thus with C' large the amplitude here is near-unit. If J≤n^(1−η) and D≈n², a positive measure covered by Dq such translates contradicts the known near-unit bound. This J condition is weaker than a raw collision-menu bound: J≤1/I, but can be much smaller for widely spaced weights with little additive collision. The finding is only a necessary obstruction; high J at growing r is not excluded here.

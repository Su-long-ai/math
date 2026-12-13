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

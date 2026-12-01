# Why shifted multiplicative rows are arithmetically clean but cannot improve the critical exponent

Let P(X)=aX³+bX²+cX+d be any fixed integral cubic with a≠0, A⊂[1,M] of size n, and F(α)=Σ_{x∈A}u_x e(αP(x)), allowing |u_x|≤1. For any real h set A'=A+h. Quotients may be considered on its nonzero points. Then on the **entire** circle

    ∫|F|⁸ ≪_{P,η} M^η n⁴ min( |A' A'|, |(A'\{0})/(A'\{0})|+1 ).          (1)

Even shifts can be chosen separately on the two sides of the minimum. Formally a smaller multiplicative footprint would improve the estimate. **At the actual polynomial density n=M^Ω(1) this cannot happen by a fixed power:** for any polynomial-height rational shift, clear the denominator first; a specified nonzero integral product has divisor-many ordered factorizations. A zero product contributes at most 2n pairs. Thus the number of equal-product quadruples is ≪M^η n², also for ratios by the same cross multiplication, and both footprints have cardinality ≥M^-η n² when n is large. Nonrational shifts give no nontrivial extra coincidences as shown below. This is a diagnostic for the general row method, not a new power saving in the main regime. Unlike constrained multiplicative rows, ordinary linear footprints really can be thin. A conditional sharp estimate at small **additive** support can already be traced to the factorization in Hughes–Wooley; the new arithmetic below uses a common **multiplicative** row across actual cubic scores, including arbitrary fixed shifts of the root origin.

First take h=0 (integer inputs may have either sign). For positive-score pairs define a true row by the product p=xy; let s=x+y, v=x-y. Two ordered pair records (x,y),(z,w) on the same row have respective ordinary sums s,s', difference j=s-s', and scalar difference
     
    t=P(x)+P(y)-P(z)-P(w)
     =j[ a(s²+s s'+s'²-3p)+b(s+s')+c ] .                                (2)

In particular if t≠0, j is a nonzero signed divisor of t. Substituting 4p=s²-v² and completing squares gives an exact definite binary norm:

    [3a(3s-2j)+4b]² + 3(3av)²
       = 36 a (t/j) +16b²-12abj-36ac.                                   (3)

There are O_η(M^η) choices of j, and for each one divisor-many lifts of (s,v): an integer of polynomial height has at most O_η(M^η) representations by X²+3Y², by factoring ideals in the fixed imaginary quadratic field Q(√-3) and using its finite unit group. Zero right side allows only (0,0); negative allows none. The first square root and the signed second one recover s,v, hence the first two roots, s' and p; the partner pair is then determined up to order. **Thus at each t≠0 there are divisor-many actual pairs of same-product records across all product labels combined**, not just within one fixed row. At t=0, for each fixed row and score, s satisfies a cubic with nonzero leading coefficient, since P(x)+P(y)=a(s³-3ps)+b(s²-2p)+cs+2d. A specified s then gives at most two orderings. Thus every row-level multiplicity at a fixed exact score is at most six. All constants here remain divisor-uniform for integer cubic coefficients and integer root coordinates of polynomial height.

For the quotient bank, remove the zero root if needed. Use the pair frequency P(x)-P(y) and the true row x/y. When two records (x,y),(z,w) have equal ratios, **rewire the four actual slots** to (x,w),(y,z). Now xw=yz and their positive-pair score difference equals the original t. This is a bijection of ordered slot arrays, so the same global nonzero multiplicity cap holds. At a fixed rational ratio r/s≠1, all pairs are (rℓ,sℓ), with r,s coprime; P(rℓ)-P(sℓ) is a cubic of nonzero leading coefficient and any fixed level has at most three lifts. At ratio 1 all scores are zero, but that entire row contributes just the constant Σ|u_x|² to |F|². Remove it first, rather than claiming the multiplicity bound there.

**Full moment and optimized weights.** General form: write V for F² for product rows and |F|² with its exceptional constant removed for quotient rows. Let the record coefficients be a_i (products of the original weights, with conjugation as appropriate); each row h has d_h=Σ_{i in h}|a_i|². Put L=Σ_h√d_h over its nonempty rows, and Q=Σ_x|u_x|²; Σ_h d_h≤Q². Choose Cauchy probabilities π_h=√d_h/L (discard zero d_h). With V_h the row polynomial and Z_h its exact zero Fourier coefficient in |V_h|², the Hermitian polynomial G=Σ_h (|V_h|²-Z_h)/π_h has only nonzero frequencies. The row-level multiplicity bound gives Z_h≤6d_h. Hence

    |V|² ≤ G+6 L²;
    ∫|G|² ≪_η M^η Σ_h d_h²/π_h² ≤ M^η Q² L².

Indeed after aggregating each true nonzero t, Cauchy costs at most the global multiplicity cap (2)-(3); before aggregation the sum of squared weights of same-row record pairs is at most d_h². Since |F|⁴≤2|V|²+2Q² and the actual cubic fourth obeys ∫|F|⁴≪M^η Q² (nonzero binary difference divisor bound and bounded multiplicity of each value of P), multiplying by |F|⁴ and integrating gives X=∫|F|⁸≤2√X||G||₂+O(M^η Q²(L²+Q²)). After absorption,

    X ≪ M^η Q² (L²+Q²).                                                  (4)

Removing a single zero root beforehand costs just O(|u_x|⁸) up to a fixed factor by Minkowski. The L²+Q² convention prevents a spurious zero bound for a singleton quotient bank. For unweighted n roots L²≤(#rows)n², Q=n; this proves (1). If multiplicities are very uneven (4) can be much stronger than the displayed cardinality bound.

**Moving the origin.** For h=k/q rational of polynomial height, replace x by X=qx+k and P by the integer polynomial q³P((X-k)/q); this common scaling of all frequencies preserves collision counts and torus moments, and (2)-(4) have polynomial heights. No fixed denominator is assumed. For truly arbitrary real h, a nontrivial equality of shifted products gives the exact linear equation
     
    h[(x+y)-(z+w)]=zw-xy .
     
If the coefficient on h vanishes, equal sum and product imply the original pairs are mere permutations. Otherwise h is rational of polynomial height. Thus in the remaining cases arbitrary real h has at least n(n+1)/2 distinct products. For ratios use the same cross-slot rewiring: a nontrivial equality outside the always-diagonal ratio 1 gives a nontrivial product comparison except when the ordered ratio records coincide. Thus with no polynomial-height rational h the nonzero off-diagonal quotient records are all distinct, and both sets have ≫n² labels. The unweighted universal O(M^η n⁶) bound then implies (1) for those h as well (a zero point would already make h a small integer). The weighted form also follows there because all but the diagonal quotient row are singleton and product rows have multiplicity at most two; alternatively the unweighted assertion suffices here.

The linear-footprint method leaves a genuine unconstrained inverse step: to get n⁵ for every A one needs a partition with sufficiently few or sufficiently well-weighted rows AND subpower collision multiplicity (or a strict averaged substitute). This example meets the arithmetic cost condition, but its number of occupied rows at polynomial density is already ≳M^-η n². The weighted statistic does not rescue an unweighted input: if m_h are its row populations, Hölder gives (Σm_h) ≤ (Σsqrt(m_h))^{2/3}(Σm_h²)^{1/3}, hence L≳M^-η n² after removing the diagonal/zero row. Geometric progression examples whose height is exponential in n do not contradict this calibration.

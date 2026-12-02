# A macroscopic divisor of a true chord cannot be prescribed by four other roots

This is an eighth-moment reduction on the same affine-height/hereditary record source as [the extremal primitive-chord reduction, equation (5)](extremal-affine-long-primitive-reduction.md). It does **not** require a polynomial law connecting the four selecting roots to the modulus. As usual the ambient/coefficients have polynomial height in n, T ≥ n^(5+δ), and "paid" means O(T n^(−c)) for some c>0. All statements count actual tuples with their original signs.

**Four-root adaptive divisor exclusion.** Choose any one opposite-signed genuine chord (x,y) with nonzero score v=P(x)−P(y). Select any four of the six other actual root slots. For each ordered quadruple of those roots, supply any list of at most n^o(1) positive integer moduli, with arbitrary dependence on the whole source and the four values. Then tuples for which a listed m≥n^γ divides v are paid, for every fixed γ>0. Lists are supplied before seeing the two chord roots or the last two slots. Selectors using fewer than four slots follow by ignoring dummy slots. No menu of **all** allowed moduli is needed, and they may be highly composite. Only the nonzero chord constrains m to polynomial height. In particular large common divisors of its ordinary gap or nonzero score with **any** bounded-degree nonzero polynomial of polynomial height in the four other actual roots can be discarded. The polynomial may be chosen separately for the whole source; its coefficients need not be primitive.

### Proof: the selectors do not have to have Fourier structure

Write S for the actual cubic phase, T=∫|S|⁸, and U_m for the phase of all original ordered nonzero chords divisible by m. U_m is real by reversal. For each m, write F_m for the trigonometric polynomial on the four selecting slots, with coefficient one on every actual quadruple whose list contains m and with its true sum/difference signs. Drop duplicate moduli within a list. The union count is at most the sum of these nonnegative exact counts, which before taking absolute values is the integral of Σ_m F_m U_m times the two remaining signed root phases. With dummy slots this also covers selections of zero through three roots.

We have
\[
 \int \sum_m |F_m|^2 \ \le\ n^{o(1)} T.
\]
Indeed its constant Fourier coefficient counts pairs of four-tuples of the same signed total, times the size of the intersection of their lists. That intersection is at most the single-list cap, even when two four-tuples are equal, and the unrestricted integral is exactly T for **any** sign pattern of these four slots. A collapsed representation as a scalar score instead of true selectors is not being used.

Equation (5) of the linked reduction, on this same source, gives for the original unweighted chord phases
\[
 \|\sum_{m\ge n^\gamma} U_m^2\|_2^2
 \ \ll_\eta M^\eta (T\min(M,n^\gamma)^{-\epsilon/3}+n^4).
\]
If the lower threshold exceeds the supported range of that estimate, just use the weaker lower bound min(M,n^γ). Sums run up to the polynomial size of a nonzero chord; its proof uses this height/divisor property, not a denominator cutoff on small primes. The fourth-power saving survives an arbitrarily small choice of η at the power-excess record. The sum is pointwise nonnegative, so a subcollection cannot worsen its norm. Cauchy in m then Hölder in phase with exponents 2,4,4, against the two remaining root phases, bounds the union count by
\[
 (n^{o(1)}T)^{1/2}
 \|\sum U_m^2\|_2^{1/2} T^{1/4}
   \ll T n^{-c}.
\]
For menus of size J the same bound explicitly loses only J^(1/2), not J. If counting a restricted chord condition, first enlarge it to m|v on positive actual tuples; no pointwise domination of oscillatory phases for asymmetric masks is required.

For polynomial G on the four selecting roots, at G≠0 list its divisors. At G=0 the grid-zero bound gives O_D(n³) four-tuples (induct on variables). Given these and any two of the other four values, the last two roots can be the selected opposite-sign chord: its exact score is now specified and is nonzero on the records counted, hence it has divisor-size multiplicity. Thus the exact-zero branch costs O(n^(5+o(1))) in absolute terms. This also handles a function of fewer roots, by adding dummy variables. A completely arbitrary zero set of a non-polynomial predictor has no such automatic cost.

### Root derivative and constant-gap payoff on every genuine face

Take one actual moving free root z in a [shared-endpoint strip](support-triangular-strip-and-physical-gap-primitivity.md) and one disjoint genuine chord (X,Y) in a different column. The face containing those columns has exactly eight real root slots. By the result above, after the same dyadic-path transfer every retained face may satisfy
\[
          \gcd(|X-Y|,|P'(z)|)<n^\theta .
\]
Here X−Y divides its chord score. One can test all roles/columns simultaneously, not just one role before learning which is the shared endpoint. Integer contents and even a moving polynomial P cause no problem; the original units of the roots are used. One may discard a true zero derivative by the grid argument. Do not apply this to an overlapping slot.

If a fixed ordinary gap g=X−Y is forecast at the fixed hub in the fan, then
\(P(z)\equiv C\bmod |g|\) for an actual fixed C (from the hub and horizontal shift). All retained gaps are long, |g| ≫ M^(1−ρ). Partition the original z by h=gcd(|g|,P'(z))≤n^θ. At each prime power p^e dividing |g|, let a be the capped valuation of h. For e>2a, Hensel gives an actual p-adic root congruent to z modulo p^(e−a); there are at most three choices. For e≤2a use no condition. The CRT pitch is at least |g|/h², with at most 3^ω(g) lanes and a divisor-sized h list. Thus the number of possible true z in an interval of diameter M is
\[
       \ll n^{o(1)}(1+M^\rho n^{2\theta}).
\]
A true z fixes the moving row score. The exponents ρ,θ can be chosen small against the prescribed rich-fan surplus. This closes the single constant-long-gap forecast, for arbitrary drifting cubics and without assuming that the hub-dependent offset avoids high cube powers. In particular the forecast need not contain the actual top-row gap.

### Every individual bounded rational gap graph is then thin at the physical hub

On either anchored face, first exclude reducible pins exactly as in [the one-root pinned-gap note, §2](one-root-adaptive-pinned-gap-curves.md): for fixed four actual top roots the nonzero horizontal shift t is known, and rational reducibility of D(z)=±(P(z)−P(w))+t gives a rational z0 with P(z0)−P(w)=±t. For polynomial-height leading coefficient A, Az0 is integral and the monic integer cubic A²P(X/A) (up to an immaterial rational constant if P was shifted) gives a nonzero binary integer-score divisor count, hence only n^o(1) possible w,z0. Choose the genuine free z in n ways; the remaining two roots have a prescribed nonzero score. This costs n^(5+o(1)) per orientation over the original four top roots; the third face has the same transfer. We can require D irreducible for all roles in advance.

Give any bounded-degree rational forecast g(z) for the genuine ordinary gap of the other moving chord, depending on the fixed fan but not the row. For more than 2d distinct integral samples with rational values a degree-d forecast, even with complex coefficients, descends to a rational one of polynomial height: use the evaluation equations and bounded-size integer minors for the reduced degrees, or compare two candidate fractions by cross-multiplication. In the linear-system argument choose a nonzero denominator solution; with >2d evaluations a reduced denominator cannot vanish at a true sample, since a reduced matching fraction is the original forecast. Polynomial height follows from minors of a fixed-degree matrix of actual sample heights. A nonconstant reduced denominator of g or of D/g permits only divisor-many integer hits (g is an integral gap and D/g an integral cofactor; use an integer Bézout identity). In the remaining case both are polynomials, so either g is constant, just paid, or irreducibility forces a nonzero scalar multiple of D. In the latter case P(X)−P(Y) divided by X−Y is constant on every hit. Completing the square in the original sum and gap gives a fixed definite binary quadratic norm, of polynomial height and divisor-size multiplicity (if zero there is at most one pair). Since a fixed X,Y fixes z up to three possibilities, this case also has only n^o(1) rows. See the equivalent depression calculation in [the rational gap forecast note](support-shared-root-rational-gap-forecast.md). We have not assumed a graph for either actual physical endpoint, only for their gap. A subpower list of forecasts costs its true list size.

These are reductions on forced high energy, not an assertion that the remaining gaps admit rational forecasts, nor that an arbitrary input is equidistributed. [Finite exact regression](../experiments/support_four_root_divisor.js) checks arbitrary four-slot signs, adaptive selector Gram multiplicities, and genuine primitive integer root pitches. The unrestricted scalar bound is still **OPEN**.
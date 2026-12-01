# Every fixed cubic and every allowed pitch: generic centers, using a nonsingular choice of the last two roles

**Not an all-centers statement.** Fix in advance a true index set A₀⊂[0,H] of m≈n elements, X=n², a fixed nonconstant cubic P(x)=ax³+bx²+cx+e and any individual pitch 1≤d≪X/H. For the actual integer sets N+dA₀, X≤N≤2X, the full scalar eighth is O_{P,η}(X^η n⁵) for all but a power-small fraction of centers if H≪n^(3/2). We do not require d=1, coprimality with N or a pure cube P. At H≤n^(3/2−σ) the exceptional fraction saves a power depending on σ even beyond the arbitrarily small losses in the target. At the endpoint the power can depend on the chosen target loss. The bound is uniform in the fixed index set and pitch, **not simultaneous over index sets chosen after the center**.

Depress the original cubic: C=3aN+b, D=3ad, κ=9ac−3b². Addition of a constant and a nonzero global scaling do not affect the 4+4 energy, so the score is (C+Dj)³+κ(C+Dj). After a common sign change if useful, |C|≈_P X and |D|≈_P d. Write H₁,K,L for the signed index moments of an actual eight-tuple. The equality is
     
    (3C²+κ) H₁ + 3CD K + D²L = 0 .                                  (1)
     
Therefore |H₁|≪_P |D|H²/X, and D divides (3C²+κ)H₁. When H₁≠0, for fixed D the tuple admits at most two values of C, and its integer v=6CH₁+3D K satisfies
     
    v² = D²(9K²−12H₁L) − 12κH₁².                                    (2)

**The opposite-pair conic is still exact with a lower-order term.** Pin all roles except a positive index x and a negative index y, and write h,k,l for the six pinned signed moments, δ=x−y, u=x+y. Then H₁=h+δ, K=k+δu, L=l+δ(3u²+δ²)/4. Expanding and completing squares gives
     
    (hv)² + 9hδ D²(hu−k)² = h(h+δ) F,
    F = D²(9k²−12h l−3hδ³) −12κ h(h+δ).                             (3)
     
If hδH₁F≠0, every choice of the six pins, D and δ yields O_{P,η}(X^η) possibilities for u: this is a nonzero [binary quadratic norm](pair-sum-norm-bands.md) with polynomially bounded coefficients, abscissas and target. Then x,y are determined. Plain ambient counts in every step majorize arbitrary bounded complex root weights.

**We may always use a nonsingular last pair after a uniformly paid deletion.** Opposite-side repetition costs mE₆≪X^η m⁵ (each positive triple sum has ≪X^η m representations). A same-side repeated slot costs ≪X^η m⁵ by choosing the repeated-side list and two slots on the other side, then using the binary same-sign cubic sum divisor bound. H₁=0 costs ≪X^η m⁵ via the two-phase sixth estimate (or the explicit three-root Newton product) times m². If any chosen last pair leaves h=0 on the remaining six slots, fix that pair in ≤m² ways. On the pinned six, ordinary defect zero and one specified scalar defect gives a Fourier coefficient of the two-phase sixth integrand, bounded by its zero coefficient O(X^ηm³). Sum over the finitely many role pairs. These statements apply independently at every center; none creates an exceptional parameter.

For each remaining actual tuple fix one positive x and let y range over its four pairwise distinct negative roots. At the *true totals* and the same v from (2), identity (1) reduces the F from (3) to
     
    F = v² −6v(x−y)(2C+D(x+y)) +9H₁(x−y)(2C+D(x+y))².              (4)
     
As a polynomial in y with x, v, H₁, C and D held fixed, this has degree three and leading coefficient −9H₁D²≠0. Thus one of the four negative endpoints actually gives F≠0. The other required factors in (3) are nonzero by the preceding deletion. This selection does not naïvely assume that *each* possible pair, or one preassigned pair, is generic. Counting the union of the four possible marked role choices loses only a factor four.

**Read the derivative conductor on a fixed pitch.** At a center put g=gcd(|D|,3C²+κ); hence D/g|H₁. Among centers with g≤G, after exposing the six pins, any good δ has h+δ in a fixed interval of length O(|D|H²/X) AND divisible by |D|/g. There are at most
     
    O_{P,η}(X^η (1+GH²/X))
     
such δ, *summed over all possible g* because g must divide |D|. Apply (3), and then the at-most-two-centers bound from (1). This bounds the sum of nondeleted eighth collisions over all of these centers by O_{P,η}(X^η m⁶(1+GH²/X)). Every summand is nonnegative after taking the true indicator counts. In particular the mean per ambient center for this group is O_{P,η}(X^η[n⁴+G n²H²]); no extra n⁵ exceptional-budget term from a conic singularity is present.

There are few g>G: since 3C²+κ=9aP′(N), and D=3ad, g≪_P gcd(d,P′(N)). For each g'|d, the number of residue classes N mod g' solving P′(N)=0 is ≪_{P,η}(g')^(1−ν+η), with ν=1/2 for any cubic and ν=1 if P′ has no multiple complex root. To see this, clear the fixed leading factors by completing the quadratic square. For fixed nonzero discriminant, square roots modulo every good prime power have ≤2 branches; at the finitely many bad primes the number is bounded by constants depending on that fixed discriminant and the leading factor. For zero discriminant, x²≡0 mod p^e has p^floor(e/2) choices, with fixed losses for the affine change. Combining prime powers permits an arbitrary small exponent. Since d≪X and only divisor-many g' occur, the fraction with g>G is O_{P,η}(X^η G^(−ν)).

For a threshold Z n⁵ on the nondeleted part, the fraction of bad centers is consequently
     
    ≪_{P,η} X^η [G^(−ν) + Z^(−1)(n^(−1) + G H²/n³)].               (5)
     
One can choose any 1≤G≤O_P(X); if d itself is smaller, its actual g bound applies without a rare-center loss. At H≤n^(3/2−σ) balance the displayed losses with a fixed small allocation of η to obtain a power saving. At H≤n^(3/2) choose the intermediate η sufficiently small compared to the target η, Z a small positive power of X, and G an even smaller one. Add the uniformly paid part. In the pure cube on primitive centers g=O_P(1), so (5) instead allows the original n^(2α−3+o(1)) exceptional fraction below α=3/2 even for each fixed pitch separately. The conclusion only concerns actual macro roots at most O_P(X). Controlling a specified exceptionally bad placement is a distinct obligation.

## Stronger result: the sharp scalar sixth on those same typical centers

In fact the entire fixed-pitch argument gives E₆≪_{P,η}X^η n³, with the same exception exponents. This implies the eighth assertion by the trivial supremum n, and more generally E_{2s}≪X^η n^(2s−3) for each s≥3, all on the same good centers. In particular any fixed fraction of the true peak has measure O_{P,η,c}(X^η n^(−3)) there. Here is why the potential singularities from only three negative slots do not cause a loss.

In a three-against-three tuple, opposite repetition costs m times the ordinary fourth bound. With a same-side repeated root, fix the two roots on that repeated side (including its distinct mate if present) and one root on the opposite side; complete the remaining positive-sign or remaining negative-sign pair by the uniform same-sign divisor bound. The total is O(X^ηm³). The total ordinary-zero contribution is itself just the joint ordinary-scalar sixth, O(X^η m³).

For the possible h=0 after pinning four roles, fix the two outer opposite endpoints. Their scalar gap is nonzero because they are distinct on the true monotone branch. The four remaining roots have equal ordinary sum s in depressed physical coordinates, with a fixed nonzero cubic discrepancy l₀ (the linear term cancels). If they are (a,b;c,e), then l₀=−3s(ab−ce). Hence s is one of divisor-many signed possibilities, and ab−ce is fixed nonzero. The difference (a−b)²−(c−e)²=−4(ab−ce) is nonzero and has divisor-many signed factorizations; each fixes the two pairs up to bounded ambiguity. Thus all such h=0 cases across the fixed pair cost O(X^η m²), not the generic joint-fourth bound m⁴ after multiplying by the pair count.

Finally F_x(y) in (4) has the same cubic leading coefficient −9H₁D² for every chosen x. Its coefficient of y² is −9H₁D²x−36H₁CD+6vD, injective in x. If all three distinct negatives were roots for each of two distinct positives x,x′, the two cubics would have those same three roots and the same leading coefficient, hence would be identical. Their y² coefficients disagree. Thus there is at least one actual opposite pair with F≠0 after deleting the paid cases. With only four pins, (3) now bounds the generic sum over small-g centers by O(X^η m⁴(1+GH²/X)). Divide by ≍X centers and normalize by n³: this gives exactly the right-hand side of (5) with the sixth threshold Z n³. All constants and exceptional-set qualifications are unchanged.

# Short native derivative ratios without derivative windows, and their true cubic costs

This is a deterministic modular ratio estimate and two applications to real roots. The first removes the compressed derivative hypothesis from the common-prime translated-core theorem. The second works on arbitrary alphabets at the actual original lag prime, without a sparse Weyl pointwise bound or full residue progression. The unrestricted eighth moment remains open.

Let p>3 be prime. For c∈F_p^× define its rational height ρ_p(c) as the least max(|u|,|v|) of a primitive pair with uv≠0 and u/v=c mod p, v unit. A shortest nonzero vector in the homogeneous index-p lattice gives this number: the shortest norm is <p (e.g. by the ordinary two-dimensional box pigeonhole), hence both coordinates are units, and a common divisor can be cancelled. For a labelled palette c_1,...,c_k∈F_p^× assume at most O(1) copies of each residue. Write

    ρ_ij=ρ_p(c_i/c_j),    B=sum_{i,j} 1/ρ_ij,
    A(R)=#{(i,j):ρ_ij<=R}.
    L=p^epsilon (any fixed epsilon>0) with the usual fixed degree losses.

## 1. A finite-field short-ratio graph, summed over all actual ordered pairs

We show

    B <= L [k + k^{7/4}p^{-1/4}],                            (1)
    sum_ij ρ_ij^{-1/4} <= L [k^{7/4}+k^{31/16}p^{-1/16}].
 
In particular p≳k³ suffices for the same summation k^{7/4} as on the small-integer derivative palette. This is uniform over fixed (not random) labelled palettes. For comparison, the classical [Ayyad–Cochrane–Zheng box-congruence problem](https://www.sciencedirect.com/science/article/pii/S0022314X96901055) prescribes four coordinate intervals; we need weighted control of pair ratios on an arbitrary palette. No asymptotic box-congruence result is used in this proof.

Fix 1<=R<=c sqrt(p), with a small numerical c. A common neighbour z of two given vertices a,b has a chosen primitive lift x/y of its ratio z/a of height at most R, and a chosen lift of z/b of height at most R. Their quotient is a primitive rational u/v of height at most R² reducing to a/b. The product need not be the only rational lift of this residue. For each fixed such reduced u/v, the second neighbour ratio must be exactly (u/v)*(x/y) as a rational number (choose the quotient from the two actual chosen lifts). Its reduction cancels e=gcd(|u|,|y|) and f=gcd(|v|,|x|), with no other factors, since (u,v)=(x,y)=1. Write x=fX,y=eY. The height bounds of both ratios give

    |X|<=min(R/f,R e/|u|),   |Y|<=min(R/e,R f/|v|).

Their product is at most R²/max(|u|,|v|). Nonzero integer coordinates in these intervals cost at most a constant times the product (not 1+product), and there are at most L choices of e,f by divisors. Each x/y maps to only O(1) actual neighbour labels.

Now real rational lifts u/v of a/b with height <=Q, Q=R²<p, are points of its index-p lattice in the square of side 2Q. If ρ is its smallest nonzero norm, there are no such pairs below ρ. At Q>=ρ a primitive shortest vector and the parallel determinant strips spaced by p give O((1+Qρ/p)(1+Q/ρ)) points, at most O(1+Q/ρ+Q²/p). Thus summing reciprocal heights of all possible quotient lifts up to R² costs <=L(ρ^{-1}+R²/p). This step explicitly permits multiple different reduced rationals reducing to the same element of F_p. The total ordered codegree of a,b at radius R is therefore at most

    L R² (ρ(a/b)^{-1}+R²/p).

Sum over a,b; Cauchy on degrees bounds

    A(R)/R <= L sqrt(k B) + L k^{3/2} R / sqrt(p).

Truncate the dyadic expansion of B at R*=c'(kp)^{1/4}, within c sqrt(p) after changing constants since k<=O(p). Its remaining tail is <=k²/R*. The preceding estimate yields B<=L[sqrt(k B)+k^{7/4}p^{-1/4}]. Solve the quadratic inequality (and absorb the rescaled L) for (1), and then apply Hölder to (1) and the trivial k² count. All terms are valid for signed rationals and for the diagonal ratio 1.

## 2. Full cubic bound on real translated common-prime cores, no compressed derivative hypothesis

Take distinct a_i mod p and actual full cores A_i=a_i+p(T_i+[1,m]), p>=8m, p≳k²m, k³<=m, with the usual polynomial-height condition and p∤6a3. Discard the at most three exceptional residues where f' or f'' vanishes mod p for the cross calculation; each of these actual leaves has its own complete bound <=Lm⁵, and their combined L8 is harmless by the ordinary triangle inequality.

Use the literal two-digit receiver proved in the [compressed-core version](support-common-step-translated-cubic-core-upper.md), which did not use compression until its separate lattice estimate. For a true quartet with actual moment defects (h,q2,q3) in leaf coordinates and given exact score t, the first p-adic digit fixes h in [-2m,2m]; the second leaves O(V) q2's where V=1+m²/p; then q3 is read exactly. The real noncancelling fibre at fixed three defects costs L by the squared-discriminant factorization and the opposite equality exclusion. At t=0 or for two cancelling quartets the exact cross count was already Lm⁴. Thus

    J_ij <= L[m⁴ + m³ V H_ij],
    H_ij = #{ |h|,|h'|<=2m : f'(a_i)h=f'(a_j)h' mod p }.

For the homogeneous h-lattice, directly use the determinant strip count from section 1, with no compression and shortest norm ρ_ij. If ρ_ij>2m (up to absolute changes to box size), the origin accounts for all points. Otherwise

    H_ij <= O(1+m²/p+m/ρ_ij).

The nonzero derivative labels have multiplicity at most two. Since p≳k²m and m>=k³ we can use the sharp branch of (1), and therefore

    sum_{i≠j} J_ij^{1/4}
      <= L[k²m+k²m^{3/4}V^{1/2}+k^{7/4}m V^{1/4}]
      <= L(km)^{5/4}.

The full original-circle cross fourth gluing now gives T8(A)<=L(km)^5 for these arbitrary choices of offsets and lifts. No additive-energy condition on the modular score palette, density or randomness condition on shifts, or assumed finite compressed derivative window remains. In particular the conclusion applies at actual critical height with p≈k²m, |T_i|=O(m).

The same receiver applies verbatim to actual sparse S_i⊂[1,H] of load at most m, with no fictitious completions inserted, on replacing H_ij,V by aperture H and V=1+H²/p, and using m³ choices at a fixed actual h. This gives the genuine sum bound

    L [ k²m+k²m^{3/4}V^{1/2}
          +(k^{7/4}+k^{31/16}p^{-1/16}) m^{3/4}(VH)^{1/4} ].

On the critical p≈(km)²/H this still loses a positive power for generic H≫m. It is NOT an aperture-free sparse proof. Conversely upper bounds on the cross Gram do not bound the original octets unless the individual true leaf eighth moments are also controlled (a dense complete envelope of length H would in general cost H⁵ per leaf).

## 3. Genuine old-lag primes on arbitrary actual alphabets

Let T=T8(A) for an arbitrary alphabet with true size n, polynomial height, any fixed integral cubic, and original signed-score octet equality. Fix an actual four-of-eight cut; its true nonzero lag t is the signed score sum of those four. At p|t the opposite physical quartet also sums to zero mod p. Exclude all opposite-sign equal-score pairs and same-sign pairs with f(x)+f(y)=2f(x_c), where x_c=-a2/(3a3) is the fixed rational cubic centre. The latter constant can be nonzero; the original t is NEVER translated. In each pair position there are O(n) actual ordered exceptional pairs, and the other six slots at their fixed signed level cost at most the ordinary T6<=n² T4<=Ln⁴. Thus these exclusions cost Ln⁵ on the original unmarked stock; on the nonzero-lag bank each record has only O(1) marks, and the cost at typical primes is at most Ln⁵/P with arbitrarily small slack. No assumption on raw residue injection is made here.

For p≈P=n^{1+β}, except a vanishing power-small portion of the prime bank (with slightly enlarged L at any prescribed power slack), the number of ordered physical pairs (x,y) with nonzero derivatives modp and ρ_p(f'(x)/f'(y))<=R is

    <= L (n R+n²R²/P).                                       (2)

Indeed, exact rational matches in characteristic zero cost LnR: in f'(x)/f'(y)=u/v with (u,v)=1, u divides the actual nonzero integer f'(x), and each of O(R) v's then gives at most two actual y. All other pairs carry a nonzero polynomial-height integer v f'(x)-u f'(y), with at most O(1) prime divisors in the dyad; sum over true pairs and the bounded rational witnesses. PNT (or the standard prime dyad lower) and Markov, and a union bound on dyadic R, prove (2) with arbitrarily small positive-power losses. Separately a fixed actual root with f'(x)=0 costs at most Ln⁴ proper completions at any good p; for all other roots, primes dividing their derivatives have total root incidence Ln over the whole bank.

Also at these same typical primes the true folded score residue counts s_v=#{x:f(x)=v modp} satisfy U2,p=sum s_v²<=Ln. Exact equal scores have at most three roots; each actual nonzero integer score difference produces O(1) prime divisors, so the claim again follows by averaging without deleting raw aliases.

Fix the positions and values of any two actual roots in the octet. Take a modular shore containing them both if they are on one shore; otherwise take either shore. For two unknown roots on that shore the modular signed-score relation has <=U2,p ordered pairs by Cauchy on the true score loads; for three unknown roots choose one freely to reduce to this case. On the other shore choose all but two roots, then its exact signed binary rest is specified and nonzero, hence has L choices by the usual signed pair divisor count. If signs are the same, subtract the fixed centre score and use the depressed-cubic sum factorization after clearing the fixed denominators. Its zero-centred exception was expressly excluded, whether or not the original pair's score sum itself is zero. For opposite signs the exact difference is nonzero by the separate equal-score exclusion. Overall this gives <=L n³ completions at every such p, uniformly for all placements of the two anchors, not just one prescribed shore pairing.

Combining with (2), genuinely marked octets with at least one short derivative ratio are at most

    L [n⁴R+n⁵R²/P] per typical p.                              (3)

When the real proper old-lag stock at typical primes is >=T/(PL) with T>=n^{5+δ}, (3) deletes a power-small portion for R<=n^{min(δ−β,δ/2)−epsilon}, 0<β<δ with slack. The same removal works if the actual old nonzero weights have comparable magnitude on the selected shell, by multiplying both budgets by the common weight scale. It neither supplies a nonprincipal Fourier lower nor treats arbitrary weights as comparable. This proves an unmarked-root price for a real short-ratio arithmetic obstruction at the native p, but not an upper on the remaining long-ratio population.

## 4. Common-step complete inverse tail without a derivative window

This is a separate high-only observation. For a fixed complete leaf and p∤f'(a_i)f''(a_i), with actual |T_i|=O(m), normalize the circle using θ'=p θ. At |F_i|>=m x, x>=m^{-1/4+η}, [BCS Lemma 5.5](https://arxiv.org/html/2108.10439#S5.SS3) gives a common denominator q containing its cube-free q2 and cube-full q3 components, with W=q2^{1/2}q3^{1/3}<=L/x. Let w3=L m^-3 x^-3 q/W³, w2=m w3 and w1=m² w3. Candidate centres are ell/(q a3 p²) in θ', of radius O(w3/(q p²)). At a centre the quadratic residue condition is on ell modp (and the fixed a3 factor); the linear residue condition, after that first digit, is on its top digit modulo p. Both are genuine unit affine maps in their respective digits. Taking a fixed a3 class costs O_f(1), and the actual shifts T_i=O(m) inflate these windows only by a constant, because the leading annulus error, multiplied by |f''(a_i+pT_i)|/p=O(m) or |f'(a_i+pT_i)|/p²=O(m²), is at most the respective gate width. There are at most L q(1+p w2)(1+p w1) centres. The ordinary cube-full count gives sum_q w3^b<=L m^{-3b}x^{-(3b+1)} for each b=1,2,3. This yields the single complete leaf bound

    μ_i(m x) <= L[m^-3 p^-2 x^-4 +m^-4 p^-1 x^-7 +m^-6 x^-10].

For the sum of all good complete leaves, the original positive amplitude dyad extraction at |sum F_i|>=N s chooses x>=s/L and at least k s/(L x) actual large leaves. The first-moment union over active leaves (no independence) then yields

    μ(N s)(N s)^8 <= L N⁸[m^-3p^-2 s⁴ +m^-4p^-1 s +m^-6 s^-2],
                s>=m^{-1/4+η}.

At p≈k²m this is sharp upper LN⁵ throughout the inverse-valid band if k<=m^{5/6}. Any excluded derivative-critical leaves contribute a separate ordinary complete eighth bound, so one can split by which part gives half the true amplitude. There is no result below the complete Weyl inverse threshold. Common leading cubic arcs do NOT imply the entire Weyl denominator is common: the reduced rational centre in the leading coordinate is forced to agree by separation, but different active leaves may multiply that reduced denominator by different integers. Any attempted pair-intersection refinement has to count those multipliers and their residues, rather than assigning the unmodified quadratic slope palette to all simultaneously.

## 5. Finite checks

The companion weighted spectral GitHub fixture checks actual derivative residues and multiple short rational lifts on prime fields, and reuses the full translated-core identity test for literal one-/two-digit same exact frequencies. It also enumerates actual original eight-root native-lag records and verifies the signed modular binary-completion gates. The finite regression validates those identities and arithmetic exceptional branches, not an asymptotic exponent or an amplitude hypothesis. [GitHub Actions 48783007088, job 149976054458](https://github.com/Su-long-ai/math/actions/runs/48783007088/job/149976054458) passed at exact script [fcfbc16265](https://github.com/Su-long-ai/math/commit/fcfbc162653a3e866b1efc1c64a397c040af4ae4): 2,927 tested derivative codegrees, 340 genuinely multiple primitive-lift codegrees, three actual uncompressed derivative palettes, and 9,576 pure / 30,376 nonpure true nonzero-lag octets at p=29/31. In the nonpure fixture U2,p=48>n=28, so the argument does not accidentally rely on score residue injection. The shifted cubic has an actual exceptional same-sign centred total 14, not zero.

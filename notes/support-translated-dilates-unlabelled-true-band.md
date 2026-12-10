# Complete translated cubic dilates: high bands and genuine unlabelled transfer

**Scope:** independently audited support, not an unrestricted cubic eighth-moment bound. Haar measure is normalized. Letters below denote the same physical rooted scores, not formal replacements. Throughout L can absorb powers of log M and M^epsilon, with a fresh arbitrarily small epsilon as usual and absolute/fixed degree constants. All actual raw coordinates, polynomial coefficients, auxiliary frequencies, and dilation sizes are polynomially bounded in the common height parameter M.

Let f be any fixed integral cubic with nonzero leading coefficient a3. For k distinct positive integers d, choose arbitrary (possibly different) integer offsets a_d, and let

    P_d={a_d+di:1<=i<=m},    N=km,
    F_d(theta)=sum_{x in P_d} e(f(x)theta),    F_*=sum_d F_d.
    A=union_d P_d,    w_x=#{d:x in P_d}.

F_* carries actual label multiplicities; F_A carries each actual root once. All arguments remain valid in overlapping or interleaving raw progressions. In particular no arbitrary sparse Weyl sum is inserted in an inverse estimate.

## 1. Inverse aperture and an unequal-period comb

Primary input: [Baker–Chen–Shparlinski, arXiv:2108.10439, Lemma 5.5 and (2.1)](https://arxiv.org/html/2108.10439#S5.SS3), the sharp denominator type form of large-value Weyl inversion. In degree 3, if |F_d|>=m x with x>=m^{-1/4+eta}, then with q=q2 q3, coprime factors, q2 cube-free, q3 cube-full, and W=q2^{1/2}q3^{1/3}, we have

    W<=L/x, q<=Lx^{-3},   ||q a3 d³ theta||<=w_q=L m^{-3}x^{-3} q/W³.

The leading coefficient of the PHYSICAL cubic in progression coordinate i is a3 d³, even after arbitrary translation and with nonzero lower coefficients. For an unshifted monomial block one can instead use the degree-three conductor weight in [Brüdern, A Montgomery–Hooley theorem, Lemmas 2.3–2.4](https://link.springer.com/article/10.1007/s40879-021-00495-4), with the same two weighted estimates below. The translated/general statement here uses BCS, not a translation of Brüdern’s pure main term. Using the elementary counting bound O(Y^{1/3}) for cube-full integers <=Y gives

    sum w_q <= L m^{-3}x^{-4},             w_q <= L m^{-3}x^{-3}.

Indeed q/W³=q2^{-1/2}; for fixed q2 the number of possible q3 is O((L/x) q2^{-1/2}), and sum_{q2<=(L/x)^2}1/q2 costs a logarithm. Also W³>=q.

For nonzero integer frequencies u,v and widths 0<=a,b<1/2, normalized Haar gives

    measure{||u theta||<=a, ||v theta||<=b}
       = 4ab+O(gcd(u,v) min(a/|u|, b/|v|)).

After dividing by the gcd, the relatively prime frequencies U,V produce U*V distinct differences of comb centres, on the 1/(UV) grid. The overlap of single intervals of radii a/U, b/V is a continuous piecewise-linear circle convolution whose total variation is at most 4 min(a/U,b/V); comparing grid sum to integral proves the identity. In particular the error depends on the smaller **physical angular** radius, not simply on the larger threshold.

For a pair (d_i,d_j) write A0=d_i/g and B0=d_j/g with g=gcd(d_i,d_j), B0>=A0. The factor |a3| cancels. We have

    gcd(q_i A0³,q_j B0³)<=gcd(q_i,q_j B0³) gcd(q_j,A0³).

Use the second comb's radius in the error. For each q_j, sum_{q_i<=Lx^-3} gcd(q_i,q_j B0³)<=Lx^-3 by divisor splitting. Then

    sum_{q_j} gcd(q_j,A0³)/W_j³
      <= sum_{q_j<=Lx^-3} gcd(q_j,A0³)/q_j <= L

by the same divisor splitting and harmonic sum. Consequently the intersection of the two genuine |F_d|>=mx events is at most

    L [m^-6 x^-8 + m^-3 x^-6 / B0³].                      (1)

## 2. The labelled large-value band

Write V=Ns. The triangle inequality and an amplitude dyad find, at each |F_*|>=V, some x>=s/L and at least r0=ceil(ks/(Lx)) distinct active scales, both taken over finite preassigned dyads. Require s>=m^{-1/4+eta}; after the logarithmic dyad loss inversion in section 1 applies with a slightly smaller fixed eta. For each genuine fixed d_i, the number of d_j with max(d_i,d_j)/gcd(d_i,d_j)<=R is at most R tau(d_i), since d_i/gcd must divide d_i and d_j/gcd<=R is an integer. Thus if r0 exceeds a suitable subpower constant, a constant fraction of the r0² active pairs have B0>=r0/L. Summing (1) over the at most k² true scale pairs gives, at this dyad,

    measure * V^8
      <= L[N⁸ m^-6 s^6 x^-6 + N⁵ s³/x]
      <= L[N⁸/m⁶+N⁵].

If r0 is subpower small, that dyad has some |F_d|>=V/L. Each true complete block has eighth moment at most Lm⁵: nonzero difference f(x)-f(y)=t has L pairs by x-y|t and the remaining quadratic equation, and the zero score has cubic multiplicity <=3. The fourth moment is thus Lm². Apply this to the low band of the block below m^{3/4+eta}, and use sum w_q<=Lm^-3 x^-4 for its remaining dyads. A union bound now costs only L k m⁵<=LN⁵ also in the small-r0 branch. This proves the labelled bound

    measure{|F_*|>=V} V⁸ <= L (N⁸/m⁶+N⁵),       V>=Nm^{-1/4+eta}.

When k<=m the right side is LN⁵ with no further amplitude condition. The older unweighted Weyl-window computation instead gives LN⁵+L N⁸m^-6 s^-8; the weighted summation is a genuine difference. For smaller amplitudes no conclusion of sharp eighth moment has been drawn.

## 3. Actual translated overlaps and even-moment transfer

For two physical progressions their common points, if any, are lcm(d_i,d_j)-spaced inside the shorter raw interval. Thus

    |P_i intersect P_j| <= 1+(m-1)/B0.
    sum_x w_x² = N+2 sum_{i<j}|P_i intersect P_j|
                    <= L N+O(k²).

To see the last inequality, at fixed i sum 1/B0 in log M bins using the same R tau(d_i) neighbor bound from section 2. This includes real raw coincidences caused by arbitrary offsets; no coprime hypothesis is made. In particular if k<=m, sum_x w_x²<=LN and Cauchy also gives N/L<=n=|A|<=N.

Absolute true-root multiplicities are then handled by the exact signed binary difference count:

    integral |F_*|⁴ = sum_t |sum_{f(x)-f(y)=t} w_x w_y|²
                      <= L (sum_x w_x²)² <= LN².

For t!=0 the actual ordered fibre has L roots-pairs as above; for t=0 every cubic score has <=3 different raw roots, and a separate Cauchy gives the displayed bound. This also permits zero derivatives, translations across the cubic centre, and exact score aliases.

For fixed integer j>=4, split at V0=Nm^{-1/4+eta}. Since F_* is bounded by N, section 2 yields

    integral |F_*|^{2j}
        <= L [N^{2j-3}+ N^{2j-2} m^{-(j-2)/2+O_j(eta)}],
                       for k<=m.

Thus j=7 absorbs the low contribution with a power margin as long as eta is a sufficiently small fixed constant (and works uniformly up to k=m). In the usual M^epsilon convention choose eta arbitrarily small and j=6 suffices after absorbing m^{8eta}: E12(F_*)<=L N^9. For j=5 there is the analogous E10<=L N^7 when k<=sqrt(m). No estimate for j<4 is inferred from this argument.

A pointwise comparison of |F_A| with |F_*| would be false and is **not** used. Instead for every even integer moment all physical score-sum coefficients can be majorized before orthogonality: for A' subset A and arbitrary fixed complex coefficients |b_x|<=1,

    integral |sum_{x in A'} b_x e(f(x)theta)|^{2j} <= integral |F_*|^{2j}.

This follows term-by-term after replacing each weight by its absolute value in the zero-frequency sum, then adding the actual labelled multiplicity. For j=6 and any V>0 the **unlabelled** physical band therefore satisfies

    integral_{|F_{A',b}|>=V} |F_{A',b}|^8 <= L N⁵(N/V)^4.

If |A'|=N^{1-o(1)} and V>=|A'|^{1-o(1)}, this is the sharp |A'|^{5+o(1)} at the same true angular band, without changing its weights or smoothing it. For a lower true amplitude the factor (N/V)^4 cannot be silently removed. Without the high-amplitude condition the elementary labelled low-band estimate remains L N^6/m, potentially a factor k above N⁵. This note does not turn an arbitrary sparse alphabet into complete progressions or identify a compact progression cover.

## 4. Regression

The scoped experiment in [the original physical weighted spectral script](../experiments/support-original-four-weighted-spectral-chords.js) constructs three actual complete progression collections (pure, nonpure with cubic-score aliases, and leading coefficient 2, with real overlaps). It checks labelled versus unique-root even moments by exact convolution; tests the unlabelled band transfer by a whole Haar grid with no alias at the twelfth moment; finds numerous angles where the true unlabelled absolute sum exceeds the labelled one; and checks the exact two-comb overlap remainder on 252 width/frequency tuples including unequal widths. These finite tests do not certify a Weyl inverse hypothesis or emulate a large-n excess. The official [Actions run 48633779096, job 149464469872](https://github.com/Su-long-ai/math/actions/runs/48633779096/job/149464469872) passed on exact script commit [31f3d457](https://github.com/Su-long-ai/math/commit/31f3d457a4c05f04ccc0e6c046c0bcb90aa95a34), finding 547 genuine sample angles that fail absolute pointwise majorization.

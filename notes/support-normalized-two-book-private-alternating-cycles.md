# Private alternating closed cycles on the same two hot physical books

**Proved conditional on the already-extracted hot ten-root layer, not on an assumed colored cycle.** This closes the alternating-walk caveat in §6 of [the common two-book hot graph](support-ten-root-hot-chord-graph-and-frequency-test.md). It preserves the actual root books and the original heat parameter. It does not bound the number of such arithmetic cycles or the unrestricted E8.

Let E6 be the ordinary sixth moment of the original fixed integral cubic on n true roots, with M≤n^C. Let H be an actual set of nonzero true chord labels with W≤V_d^∘<2W, and set
    Δ=W²|H|/E6.
Assume Δ≥n^{1+γ} for fixed γ>0. In the actual return comparison Δ has exponent δ+λ−δ_6 above n, with the notation and conditional premise of the preceding note; no stronger hypothesis on the original surplus is introduced. For any fixed β with 0<β<γ, and any fixed integer k>6/(γ−β), the construction below gives
    ≫ (Δ n^(-β))^{2k}
ordered based true alternating cycles of length 2k, with 4k anchor-chord roots and 4k bridge-chord roots all mutually distinct. The reflection pairs of true six-root secants may be taken pairwise disjoint. The constants depend on the fixed exponents and k; divisor epsilons can be chosen after their slack.

## 1. Hereditary kernel lower on the same two physical books

The [random three-book partition](support-ten-root-hot-chord-graph-and-frequency-test.md#6-two-independent-physical-books-on-the-same-hot-h) supplies disjoint actual root sets A_0,A_1,A_2 and a common H′⊂H of size ≫|H|. The canonical true anchor pair for every d∈H′ is in A_0, and each of A_1,A_2 supplies ≫W internally four-distinct true quartets at that exact d. The partition proof uses that W≥Δ≫n and the fixed true one-slot fibre bound. Fix this coloring and these actual canonical chords. In particular, no hot labels or root choices are replaced by an unrelated auxiliary set.

For i=1,2 define the complete kernel
    K_i(d,d′)=r_{A_i}(d−d′),                 d,d′∈H′,
where the nonnegative integer counts ordered binary bridges, including zero score. This is a real symmetric PSD Gram matrix from |S_{A_i}|², with positive diagonal because A_i is nonempty. For EVERY J⊆H′, Fourier Cauchy on the actual fourth Fourier coefficients at d∈J gives
    Σ_{d,d′∈J} K_i(d,d′) ≫ W² |J|²/E6 ≍ Δ |J|²/|H′|.
Indeed apply Schwarz to ∫ |S_{A_i}|⁴ Σ_{d∈J}e(−dα) as in the hot graph. Full-period E6(A_i)≤E6 by positivity of exact counts. Keeping the full kernel in this step protects PSD. No diagonal or other undesired edge is yet interpreted as valid.

## 2. Symmetric normalization and the large-scale tail

Each nonnegative symmetric matrix K with positive diagonal admits diagonal positive scaling L K L to row sums one. For completeness, minimize over real x the strictly convex function
    (1/2) Σ_{d,d′} K(d,d′) exp(x_d+x_d′) − Σ_d x_d.
It is coercive by the sum of the positive diagonal terms minus the respective x_d, and strict convexity follows already from the diagonal exponentials. At its unique minimum the equations are precisely that diag(exp x) K diag(exp x) is row-stochastic, and symmetry makes it column-stochastic. This scaling preserves both entrywise nonnegativity and PSD.

Write l_i(d) for the scaling of K_i, and put L_*²=n^β/Δ. If B_i={d:l_i(d)>L_*}, the normalized sum inside B_i² is at most |B_i| by row stochasticity and at least
    L_*² Σ_{d,d′∈B_i}K_i(d,d′) ≫ L_*² Δ |B_i|²/|H′|.
Thus each B_i has size O(|H′|n^(−β)). Remove their union B from BOTH colors and call the remaining principal matrices P_1,P_2 on G=H′\B the normalized kernels. Each is symmetric PSD, entrywise nonnegative, sub-stochastic in rows and columns, and has operator norm ≤1. Every physical bridge token in the remaining matrices has weight l_i(d)l_i(d′)≤L_*². No estimate on the original ratio of maximum to minimum degree is needed.

Let N=|G| and e=N^(−1/2)1. In each principal matrix mass from retained rows to removed columns was at most |B| by full column stochasticity, so ⟨e,P_i e⟩≥1−O(n^(−β)). By the spectral inequality (1−sqrt(t))²≤1−t on 0≤t≤1, P_i^{1/2}e is O(n^(−β/2)) from e. In fact their inner product is ≥1−O(n^(−β)) by the polarization identity and the two norm-squared lower bounds. Put F=P_1^{1/2}P_2^{1/2}, and let μ_j be the eigenvalues of FF* (the squared singular values of F). Then
    max_j μ_j≥1−O(n^(−β)),     0≤μ_j≤1.
The exact alternating trace T=tr((P_1P_2)^k)=Σ_j μ_j^k is at least 1−o(1) at each fixed k. This counts even based alternating walks with all physical labels and weights. Loops, shared physical endpoints, and bad secant choices are still in it for now.

## 3. A weighted, alternating prefix test

Suppose a rule after observing a specified h-step alternating *labeled* prefix may forbid next bridge tokens of total normalized weight ≤ε_*. Arbitrary dependence on the actual prefix, including the bridge identities, is allowed. Let A_h be the matrix product for those h steps and R_m the product for the final m=2k−h−1 steps (starting after the forbidden step). For each fixed prefix x→y the absolute weighted number of forbidden completions is at most
    (ε_* Σ_w P_i(y,w) R_m(w,x)²)^(1/2)
times the prefix weight, by weighted Cauchy. This remains true when only SOME of the actual tokens comprising one matrix entry are forbidden. Sum prefixes with endpoints x,y and apply Cauchy in x,y. Since Σ_y P_i(y,w)≤1, the total is at most
    sqrt(ε_*) ||A_h||_F ||R_m||_F.                         (1)

An alternating matrix product of length j≥1 is its first and final square roots sandwiching j−1 factors F,F* in alternation. The inner product has singular values μ_a^{(j−1)/2}; for j=1 read the inner factor as I. The outer operator norms are at most one, so its squared Frobenius norm is at most Σ_a μ_a^{j−1}. For h=k and m=k−1, use interpolation of each of these traces against T=Σμ^k to get
    weighted bad/T ≤ sqrt(ε_*) (N/T)^(3/(2k)).             (2)
More generally an arc having k+s edges, with h=k+s−1 and 1≤s≤k−1, allows
    weighted bad/T ≤ sqrt(ε_*) (N/T)^(max(3,s+1)/(2k)):   (3)
for s=1,2 interpolate both powers, and for s≥2 bound the prefix trace by T using μ≤1 and interpolate the suffix. The assumed rule budget must still be supplied on that arc. No claim is made for a rule seeing essentially the full walk and forbidding its one closing endpoint.

## 4. Pay all ghosts and all physical repeats on that same trace

The original binary divisor bound gives O(M^ε) actual ordered bridges at each nonzero assigned score. The zero-score diagonal has O(n) ordered tokens (on the injective sector it is exactly |A_i|). A specified old anchor root occurs in at most O(n) candidate canonical new vertex chords; all choices of bridges for those nonzero transitions cost at most O(n M^ε) tokens in total, plus the separate diagonal. A specified old bridge root belongs to at most O(n) prospective actual bridge tokens from the current vertex: choose its mate and its orientation, which pin the true score and hence the unique candidate neighboring vertex. Cross-conflicts between A_0 and either bridge book, and between the two different bridge books, are impossible by their disjointness. By [the local true secant count](support-ten-root-hot-chord-graph-and-frequency-test.md#5-put-the-existing-exact-six-root-secant-cut-on-these-same-bridges), asking for either member of one prescribed secant reflection class costs O(n M^ε) tokens from any fixed actual canonical anchor. Apply this only on transitions having six actual distinct roots, with the complementary ghost cases paid separately.

Each of these local forbidden lists therefore has normalized total weight
    ε_*≪ n M^ε L_*² ≤ n^(−γ+β+o(1)).
For any two cyclic vertex positions, or any two cyclic edge positions, the earlier can be observed before the later within a suitably based half-walk in one direction (choose the shorter cyclic separation, then pad to h=k before the proposed step). The wanted final equality of the starting and returning vertex is not counted as a repeat among the 2k cyclic positions. Rotations exchanging the starting color leave the alternating trace the same by cyclicity; reversal also preserves weights by symmetry and reversal of the literal ordered bridge token. The finite union of (2) thus removes ALL loops, reused anchor roots, reused same-book bridge roots, and repeated secant reflection classes with total relative error
    O_k(n^{−(γ−β)/2+3/k+o(1)})=o(1).
Here N≤n² and k>6/(γ−β). In particular the positive weighted trace after deletion is ≥1/2, not just a PSD computation on the full kernels. Since any retained labeled cycle weighs at most (L_*²)^(2k), the ordered true cycle lower stated at the top follows. Additional prescribed tests on arcs can be kept using (3) with their actual weighted budgets. At each visited d the original book counts ≫W are still available; the canonical chord may be reused while attaching any fixed polynomially smaller n^{γ/2} number of fresh genuine quartets at each vertex avoiding the entire cycle and previous alternatives, by the same one-slot actual fibre estimates.

This proof controls the previous maximum-degree loss by symmetric diagonal normalization plus hereditary expansion and treats the large scaling entries and diagonal tokens before using any physical conclusion. It gives genuine alternating cycles, not a bound ruling those cycles out.

[Finite regression](../experiments/check_support_normalized_alternating_trace.py) checks (1)–(3) against exact rational noncommuting matrix products with prefix-dependent lists, the scaling tail, and an actual one-cycle example with disjoint books and a separately computed ghost-contaminated trace.

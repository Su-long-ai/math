# True multi-comb overlap and an all-A broad ternary extraction

Two statements use exact integer Fourier support, not an assumption that arbitrary A fits in a single comb. Work with fixed integral cubic P and A⊂[1,M], |A|=n; signs of bounded weights may be discarded for positive counts. As usual M^η absorbs true polynomial-height divisor multiplicities and logarithms. A finite head can be treated separately or assigned singleton blocks.

## 1. Multiple supplied components do not cost a triangle factor when true scores separate

Assign any subpopulation of A disjointly to arbitrary true components A_i, e.g. many unrelated translated combs. Write F_i(α)=Σ_{x∈A_i}w_x e(αP(x)) and suppose
     
    ∫ |F_i|⁸ ≪M^η G_i |A_i|⁴.
     
At an exact scalar score t, let R_4(t) be the number of ordered group quadruples with t in P(A_i)+P(A_j)+P(A_k)+P(A_l). It is legitimate to bound this by overcounting with supplied intervals or reducing all sums modulo a common integer. For any set of **actual** target scores L where R_4(t)≤R,
     
    Σ_{t∈L} |widehat{(Σ_i F_i)^4}(t)|²
          ≪ M^η R (Σ_i G_i^(1/4)|A_i|)⁴.                         (1)
     
Indeed apply Cauchy at each exact score with its true support overlap, then extend each coefficient-square sum to the full torus. By Hölder this costs
     
    Σ_{i,j,k,l} ∫|F_i F_j F_k F_l|²
           ≤ (Σ_i ||F_i||₈²)⁴.
     
This proves (1). It is not the estimate obtained by Minkowski in L⁸, which assigns a spurious fourth power of the number of equally occupied combs. If G_i≤n and R subpower, the collective component is at the n⁵ benchmark even for polynomially many combs; if only a part B⊂A is covered this way, mixed Hölder gives O(M^η n^(5/8) T^(7/8)) for collisions using any one marked B-root. That is negligible relative to a fixed-power T excess and does not assert an unconditional standalone mixed n⁵ upper.

A useful narrow complement: for a single (possibly translated) integer progression of K actual levels, the local comb L⁴ bound implies Σ_AP r_4(t)≪M^η(nK+n³), where r_4 is the four-positive score count. This is the same triangular Fourier detector, but take the coefficient of F^4 rather than |F|⁴ before passing to its absolute bound. Since r_4(t)≪M^η n² by binary completion, the whole narrow part on that progression costs O(M^η(n³K+n⁵)). Thus no global supremum of overlap is needed: arbitrary high-overlap loci covered by a collection of narrow APs with Σ(1+K/n²) subpower are paid separately, with all other levels handled by (1).

**Genuine many-comb configurations.** In the critical box J=n^(97/267), H≈n, d≈n²/J, take a prime q≈n^κ dividing the actual d (choose d as a nearby multiple; q≪d), with κ>0 small. Allow many unrelated specified r_i modulo d, each comb restricted further to the single true ordinary residue u_i modulo q. If the P(u_i) form a B₄ set in F_q (distinct four-multisets have distinct sums), exact score levels determine at most 4! ordered group tuples. Such sets of size ≫q^(1/7) exist inside the cubic image for all sufficiently large primes outside fixed bad primes. The image has ≥q/3 elements; a greedy construction excludes O(K⁷) prospective roots by all potential relations of length 4 per side with a nonzero coefficient of the new label (±1,…,±4, invertible at q>4). No nontrivial relation with that coefficient zero is newly introduced, since then the new label cancels. Each actual comb retains ≍JH/q positions independent of its translation when H≫q. For small κ these disjoint comb classes can collectively contain n roots while assigning positive occupation to polynomially many of them. They can occupy the same macro region, and modular separation rather than disjoint ordinary ranges enforces (1). Another example uses unrelated physical intervals of width H0 near X. Choosing centers greedily so that four-center scores from distinct multisets are separated by a large constant times X²H0 excludes O(K⁷) intervals of length O(H0) in root space, yielding ≫(X/H0)^(1/7) actual choices. The latter uses the true monotone derivative lower bound and a score separation condition, not a random shift assumption.

## 2. All A admit a short-bin partition with a sharp local sixth estimate

For each high dyadic root scale [X,2X] split into ordinary physical intervals of width ≤c√X; put the finitely many small roots in singleton pieces. This partitions **any A**, all root scales at once. For each resulting true A_i,
     
    ||F_i||₆² ≪ M^η |A_i|.                                       (2)
     
To see (2), write the true roots in that window as c_i+u. Exact equality of the six scalar scores forces the signed ordinary u-defect into O_P(1+H²/X)=O_P(1) integer possibilities by Taylor expansion at c_i: |P'(c_i)|≈X² and the nonlinear remainder is O_P(X H²). The count for a prescribed first defect is bounded by the zero coefficient of the genuine phase |Σ e(αP(x)+βx)|⁶ integrated in α and β (before dropping the character). In the zero-first-defect joint moment, a prescribed ordinary sum and scalar score give divisor-many actual positive triple representations. Indeed use the fixed integral affine depression of P, choose the tail so its transformed roots have one strict sign, and apply the standard 3(x+y)(x+z)(y+z) identity. The known product is nonzero on this branch, and linear inversion fixes the roots once the factors are prescribed. Bounded heads are separate singletons. This gives (2) for arbitrary |w|≤1; using coefficient Cauchy at each joint label also gives the bound with Σ|w_x|².

For each integer ternary level t define r(t) as its full true positive triple count and R_3(t) as the number of ordered bin triples with **at least one actual representation** of t. With r_I(t) the contribution for actual ordered bin triple I, exact orthogonality and Hölder give
     
    Σ_{I,t} r_I(t)² = Σ_{i,j,k} ∫ |F_i F_j F_k|²
                     ≤ (Σ_i ||F_i||₆²)³ ≪M^η n³.                (3)
     
Here F_i has positive weight 1 when comparing actual counts. Consequently the entire set of levels R_3(t)≤L satisfies
     
    Σ_{R_3(t)≤L} r(t)² ≪M^η L n³.                               (4)
     
For any selected subset of those true triple records, its fourth-score convolution with the actual one-root measure has squared ℓ² norm at most n² times (4) by Young. Thus the whole contribution of zero/low geometric-window multiplicity can be removed from the original scalar eighth problem at scale M^η L n⁵. It does not assert that all ternary levels have low R_3, nor that a large R_3 is caused by the same ordinary sum on different bins.

The same controlled low sets from different deterministic partitions can be removed **simultaneously**: if p such partitions each satisfy (2), the union of their bad levels costs M^η p L n³ in (4), simply by positive measure summing on the **same true** r(t)², not a triangle factor p². For comparable-scale shifted ordinary grids, each window of one grid intersects only O(1) windows of another; hence a high R_3 in one implies high R_3 up to a constant in every such shift with no p cost. Refinement within already bounded physical windows has the same property in the needed direction.

## 3. Broad heavy true ternaries survive an actual fixed-power excess

The translated-comb p=3 estimate also pays arbitrary short progressions directly at the ternary level:
     
    Σ_{t∈AP of K terms} r(t) ≪ M^η (K+n²).                       (5)
     
Again use the triangular detector, now with F^3 and local |F|³, which gives n^0+γ n² at nominal measure γ≈1/K. Since r(t)≪M^η n by binary completion (fixed heads may be separately assigned), the selected AP's ternary squared mass is O(M^η n(K+n²)). Its fourth-score convolution therefore costs O(M^η(n³K+n⁵)), and subpower-many such APs of K≤n² can be deleted. The bound is uniform over the starting label and ordinary progression step.

If T=||r*1_{P(A)}||²₂≥n^(5+δ) at polynomial density and intermediate divisor errors are chosen small, one may delete all ternary scores with low R_3≤n^(δ/4) for any n^(δ/4) supplied valid partitions, and a subpower menu of APs of K≤n². The L² norm of all deleted convolutions is o(sqrt T) by (4)–(5) and positivity. On the nondeleted profile, dyadically cut to an actual multiplicity band U via triangle. The heavy ternary self-translation lower then holds using its actual marked scores, with each retained endpoint score independently satisfying
     
    R_3(t)>n^(δ/4) in each valid partition
     
and outside the specified score APs. This is actual arbitrary-set broadness that can be combined with the true cubic chord graph; the number and identities of the ordinary windows are **not** a supplied comb hypothesis. The reduction does not yet contradict the existence of many broad translated heavy levels. An argument showing that the high-overlap mixed-window ternary portion is small would require another arithmetic input across different physical bins, not another estimate on a single populated bin.

**A sharper broadness cutoff in a genuinely heavy U-band.** Suppose g is supported on r(t)≈U and on the union of low-R_3(t)≤L sets from p supplied partitions satisfying (2). Because r≥U on this band,
     
    Σ_t g(t) ≤ U^(-1) Σ_(t in the low union) r(t)²
              ≪ M^η p L n³/U.
     
The earlier exact self-translation formula has a global diagonal O(M^η n⁵), and its whole nonzero-shift portion has the alternative bound O(M^η(Σ_t g(t))²), since each *actual* nonzero cubic score difference has divisor multiplicity. Thus one gets the two simultaneous budgets
     
    ||g*1_B||²₂ ≪ M^η min(p L n⁵, n⁵+(p L)²n⁶/U²).          (6)
     
These are on the same genuine r and B as the original eighth problem. After dyadically choosing an actual U-band which still carries K n⁵ up to subpower, with K a fixed positive power, choose pL at a subpower or fixed-margin smaller scale than max(K, sqrt(K)U/sqrt(n)). Then (6) guarantees that the surviving band meets a larger necessary actual broadness cutoff. In particular when U≈n, each surviving endpoint level in the self-translation lower may be required to be represented by about sqrt(Kn) different ordered short-window triples, with the stated margins and p loss. This does not require specifying any one of those triples in advance, and does not infer an unrestricted sparse fibre saving purely from geometric shortness.

**Another unconditional all-A partition has larger interleaved pieces.** The existing fat-short-progression sixth theorem based on [Fu–Guth–Maldague, Theorem 8.1](https://arxiv.org/html/2104.00856v2#S8) allows alternate partitions in (3)–(6). At each dyadic root scale [X,2X], take an integer d≈X^(3/4) with sufficiently large fixed implied constant, split its residue set into intervals of H≈c√X consecutive residues, and split the macro indices in each such strip into consecutive blocks of J0≈c'X^(1/8) rows. These strips collectively **partition the whole dyadic input**. For each block, centers are literal r+dj≈X, physical width H per row, and J0²d≲X, H≲d²/X with the required fixed constants. Its individual true row restrictions have sixth bound (2) by Taylor, since H≲√X. The interval-frequency decoupling theorem then gives the same (2) for the entire interleaved block. Thus (3)–(6) hold with roughly X^(3/8) blocks of capacity X^(5/8), rather than approximately X^(1/2) intervals of capacity X^(1/2), for every input on this scale. At X≈n² these are n^(3/4) blocks of capacity n^(5/4). One can impose simultaneous high R_3 at this coarser interleaved partition and at the physical grid, or at multiple different admissible pitches; the positive low-mass union proof and its exact p budget remain unchanged. This invokes a proved local decoupling result, not a claim that arbitrary A is one fat progression.

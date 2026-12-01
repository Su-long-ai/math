# A side can see all four opposite roots and still cannot predict their partner's cells

This is a deterministic reduction for the *actual* eighth energy of every input, not a model for generic independent roots and not a pointwise conclusion about every level. It complements the fourfold bounded-overlap criterion and the broad true ternary extraction.

## 1. Universal exact budget

Let A be a finite set of n actual integer roots, P a fixed integer cubic (the main identity even works for any integer map), and s_1,...,s_4 arbitrary fixed signs. Write r(t) for the number of ordered actual quartets with sum_j s_j P(x_j)=t. Then T=sum_t r(t)^2 is precisely the original scalar eighth. Sample t with probability r(t)^2/T; given t, sample two *independent conditional on t* uniform actual representations X and Y. This is uniform sampling of an actual ordered eight-root equality, with no assumed independence between roots within either quartet. For example (++,−−) is the genuine signed two-plus-two level c_t, and (++++) is the positive four-root scalar.

Select k of the four positions in X, 1≤k≤4; their independently specified partitions of A are π_1,...,π_k. Write p_t(z) for the conditional mass of the k-vector of selected cell labels z. The collision probability of that vector is C_t=sum_z p_t(z)^2. Define F=sum_{a∈A}e(αP(a)), F_I the genuine subsum on a cell, and Q_j=sum_{I∈π_j} ||F_I||_8^2. Then

    E_t C_t ≤ Θ_k,       Θ_k = product_{j≤k} (Q_j/T^(1/4)).       (1)

Indeed if r_z(t) counts true representations with these selected cells, exact orthogonality gives
     
    sum_{z,t} r_z(t)^2
       = ∫ |F|^(8−2k) product_j (sum_{I∈π_j}|F_I|²).
     
Conjugating individual signed factors does not affect their moduli. Hölder and the L^4 triangle inequality for each square function yield (1). For independent positive bounded weights, the same identity applies with product weights and the corresponding weighted sampling.

**Arbitrary opposite-root-dependent prediction.** Let the list of k-vectors D(Y,t) depend on all four actual coordinates of Y, on the score, and on A. No coherence or functional-form assumption. At each conditioning, X is still sampled according to p_t. Thus

    Pr( label(X)∈D(Y,t) ) ≤ sqrt( E |D(Y,t)| · Θ_k ).             (2)

Apply Cauchy first to its mass under p_t and then in (t,Y). The number of predictions may have merely bounded mean. If both X and Y enter only through their specified cell vectors, a relation depending on t whose row and column degrees are L,L' has by Schur's test the stronger upper sqrt(LL') sqrt(Θ_X Θ_Y). This also follows by taking conditional l² norms of both distributions followed by Cauchy over the same weighted t. None of these bounds assumes a source-side filter preserves independence: a restricted family is dominated within the original full true equality population; its *relative* probability needs a separate normalization.

**Many simultaneous selectors without a cardinality tax.** A separate random partition Γ may be drawn with any distribution independent of (t,X,Y). In (2) replace Θ_k by E_Γ Θ_{k,Γ} and average the list size under the product law. In particular (1) and Markov imply t of energy mass ≥1−δ have conditional collision averaged over Γ at most (E_Γ Θ)/δ, so *most* geometries remain unpredictable at most of the heavy true levels. This is not a statement for every individual Γ simultaneously.

## 2. A fixed power of mixing at and above the fifth scale

On a high dyadic root range [X,2X], partition into intervals of physical length H≤X, or any refinement, and suppose X≈n². A cell I containing m roots satisfies

    ||F_I||_8^8 ≪ M^η m⁴ G,
    G=(1+H²/X)(1+H³/X)^(1/3).

This follows by the true sixth/twelfth interpolation and Taylor defect counts in [the arbitrary-residue note, §1](arbitrary-residue-comb-compact-moments.md), with direct unit-pitch physical center ≍X; no restriction is made on the sparsity within a cell. Hence Q≪M^η n G^(1/4). In particular if H≈n, then G≪n^(1/3). For every A supported on that macro branch with T≥n⁵, independently of whether there is a further fixed-power excess,

    E_t C_t ≪ M^η n^(−k/6).

Any list of n^(k/6−σ) cell k-vectors predicted after seeing the *entire actual opposite quartet* thus catches at most O(M^η n^(−σ/2)) of true collisions. With H≤X^(1/3) the exponent is k/4 instead, since G=O(1). For a global input spanning different dyadic scales one may set H≈sqrt(X) in every high branch, and give the finite head singleton cells: if M≲n² then Q≪M^η n^(13/12) globally as well. These are absolute quantitative bounds for all such A, not only for record maximizers of an affine family. Separation of individual ordinary gaps with a fixed center is a special case of much less adaptive predictions. The older [extremal short-gap reduction](extremal-affine-long-primitive-reduction.md) has a different advantage: it permits much larger fixed length cutoffs after an extremality reduction; this result is not a substitute for those larger scales.

**Singletons and rank cells.** There is also a sharp elementary alternative to (1) for fine or sparse cells. At singleton roots on k marked coordinates the exact numerator is n^k E_{8−2k}, where E_0=1 and E_j=∫|F|^j. On a monotonicity branch of a fixed cubic E_4≪M^η n² by actual binary divisors, E_2=n, and E_6≤sqrt(E_4 T). Thus at T≥n⁵ the singleton collision exponents are respectively at most −1/2, −1, −1, −1 for k=1,2,3,4. Any partition into cells of at most b_j actual roots in position j increases the joint collision numerator by at most product b_j, by Cauchy inside each cell vector. Take the minimum with (1). In particular, even without any height/cardinality comparison, no list of n^(1/2−σ) individual candidate roots predicted from the four actual opposite roots can capture more than M^η n^(−σ/2) of the fifth-scale eight-tuples; a fixed-power statement takes η sufficiently small at polynomial density. Dyadic subpower losses and the finite number of monotone branches can otherwise be handled in the original bounds.

## 3. Limitation relevant to the residual

This controls the true energy cost of adaptive menus, not the full fixed-level cardinality of c_t or the number of surviving t. For a uniformly well-distributed high scalar level no short list is presently available. In particular an algebraic correspondence in four coordinates does not automatically count as a small collection of populated cell vectors. The next arithmetic target is to force such a genuinely small menu (or a comparably low effective collision entropy of the score-conditioned representation) from the high-overlap ternary graph, or exclude its broad complement. Known two-phase estimates require a supplementary actual equation and do not provide that forcing.

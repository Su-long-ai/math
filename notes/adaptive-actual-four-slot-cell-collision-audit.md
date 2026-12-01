# Conditional cell collision audit on the full true eighth measure

Use a fixed positive monotone tail of any cubic P and actual A. The two four-root representations of the same exact scalar score t have the **same** prescribed sign pattern after permuting slots and reversing signs on one side of the original equality as appropriate. This covers 4+0, 3+1 or 2+2 among four slots. Take nonnegative true root weights (or simply w=1), write r(t) for representation mass and T=Σ_t r(t)². On the actual original pair law t has probability ν(t)=r(t)²/T; conditional on t the two representations are chosen independently with the given product weights.

In the first representation specify k≤4 coordinate slots and take any fixed separate partition for each one, with true partial phases F_{j,I}(α)=Σ_{a∈I}w_a e(α P(a)). All phase shifts dictated by signs are conjugations, harmless in the actual square. Put Q_j=Σ_I ||F_{j,I}||₈² and F=Σ_{a∈A}w_a e(αP(a)). For r_{mathbf I}(t) the true partial representation mass and p_t(mathbf I)=r_{mathbf I}(t)/r(t), let C_t=Σ_{mathbf I}p_t(mathbf I)². Then
     
    E_ν C_t = T^(-1) Σ_{mathbf I,t} r_{mathbf I}(t)²
             = T^(-1) ∫ |F|^(8−2k) ∏_(j=1)^k Σ_I |F_{j,I}|²
             ≤ ∏_(j=1)^k (Q_j / T^(1/4)).                          (1)
     
The equality is true exact integer Fourier orthogonality for each ordered real cell vector. Hölder with exponents 4/(4−k) and 4 for the factors (omit the first at k=4), and triangle in L⁴ for the squared partial phases, give the inequality. No modelling of ordinary bins as independent random variables is made.

## 1. A list may depend on an entire independently sampled true quartet

At score t, even after seeing all four actual roots y of the **other** representation, choose an arbitrary set L(t,y) of possible first-side cell vectors. This can also depend on all of A and on t. If its size is at most L, the conditional target probability is ≤sqrt(L C_t), since the first representation remains an independent draw at the same t. Averaging gives
     
    Pr{ mathbf I∈L(t,y)} ≤ sqrt(E|L(t,y)| × E C_t).              (2)
     
The mean-size form follows by one Cauchy after applying the pointwise bound. This does not require a uniform list cap, affine-linear shape, or one connected ordinary window. Seeing any microscopic data about the first representation when choosing L(t,y) would require its own justification; a list that uses the target cell is not a list in (2).

If instead the relation depends only on cell vectors on both sides, with row and column degrees bounded by L,L', the finite relation matrix has ℓ² operator norm ≤sqrt(LL') by Schur. For collision quantities C_t,C'_t associated with the two cell partitions, it gives
     
    Pr{cell relation} ≤ sqrt(LL') sqrt(E_ν C_t × E_ν C'_t).      (3)
     
In particular if both sides use the same k partitions, this is sqrt(LL') times the product in (1), rather than its square root. For example k simultaneous short-distance pairs between distinct target/other coordinates in equal ordinary-width windows have bounded forward and reverse degrees on the full specified vectors. The shell width and any map on cell labels can depend on t if the degree bounds are uniform.

Any supplied law of valid tilings independent of the target conditional on t and the other quartet can be averaged. If a tiling may itself be selected using the other quartet or t, an upper on the per-tiling **average over the full t measure** is not enough on its own; either take a joint average of the conditional C_t at that actual selected tiling, or union bound over eligible tilings. For tilings sampled independently of the whole pair, Cauchy can be taken on the joint t/y/tiling law; Markov then yields a statement for most tilings of most retained genuine pairs, not simultaneous deletion for a polynomial-size menu without paying for it.

If an additional genuine pair configuration is restricted or weighted, estimates (1)–(3) still bound the absolute marked contribution relative to the full original pair law by forgetting the extra positive restrictions. The same conditional law need not hold when conditioning again on that subpopulation; with different weights or different four-role supports on the two sides there is no automatic replacement of ν by r(t)r'(t)/T.

## 2. Quantitative macro estimates and an elementary atom cap

For roots on top dyadic scale X≈n² and ordinary window width H, row Taylor/critical moment bounds give
     
    ||F_{j,I}||₈⁸ ≪ M^η m_I^4 (1+H²/X)(1+H³/X)^(1/3),
     
where m_I is the actual population. In particular H≈n yields Q_j≲M^η n^(13/12) and Q_j/T^¼≲M^η n^(-1/6) already at T≥n⁵; finer H≲n^(2/3) yields Q_j≲M^η n and n^-1/4. The latter reaches the natural lower scale Q_j≥n for unweighted true roots, because ||F_{j,I}||₈²≥||F_{j,I}||₂²=m_I. Using the local sixth and sup for a row of width H≤sqrt(X) adds the refinement
     
    Q_j ≪ M^η Σ_I m_I min(m_I^(1/4), (1+H²/X)^(1/4)(1+H³/X)^(1/12)).
     
This matters on dispersed inputs with tiny real occupancy. No affine-record maximization is needed.

There is an extra heavy-level bound independent of (1): real Fourier coefficient domination and four factors in L⁴ give
     
    r_{mathbf I}(t)≪M^η n^((4−k)/2) ∏_{j=1}^k sqrt(m_{I_j}).
     
Thus on levels r(t)≥B and maximum actual cell populations μ_j, the list probability is additionally at most M^η L n^((4−k)/2) (∏_j sqrt(μ_j))/B, whichever of this and (2) is smaller. Any ell^p conditional collision with p≥2 on those heavy levels also gains the corresponding fixed atom upper to the power p−2 times the (1) bound. A fixed-power excess allows using B=n^(1+δ/2), outside o(T), because Σ_{r(t)<B}r(t)²≤B n⁴. This can be useful for the fully specified k=4 vector when each ordinary bin has small population.

The earlier [extremal affine long primitive cuts](extremal-affine-long-primitive-reduction.md) remove fixed ordinary-gap and score bands for special maximizing inputs. They do not subsume (2)'s arbitrary moving candidate vector selected by four independent actual roots at the common score. A bounded bi-degree rule or several short distances is treated more strongly by (3); no generic proof that actual excessive collisions must obey such a predictor is supplied.

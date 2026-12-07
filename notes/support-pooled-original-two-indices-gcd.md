# Two unchanged ordinary integer indices on the full singly assigned native bank

**Unrestricted cubic eighth moment OPEN.** This is an original (H',I) pooled diffuse-bank lower at its physical diagonal, with neither auxiliary character nor sampled target gauge. One common ordinary additive integer A and one common ordinary Mellin integer b are used, without a prime-dependent reindexing. Tame orders at different primes are **not** treated as independent. The gain below is in ordinary sparse moments of the original graph, not a proof of a positive signal above that diagonal.

## 1. True stock and the two indices

Use the same original old boxes and physical single assignment as in the [pooled wholly shallow bank](./../checkpoints/original-pooled-wholly-shallow-literal-sidon-bank.md). The N boxes have U to 2U actual rows, weights w_E,w_F comparable to w₀; W≫NU²w₀²/L. The large prime scale is P=U/n^e, and R=U/P with e sufficiently small. The number m_{E,p} of physical targets of E assigned to p is at most LR and total d_E=Σ_p m_{E,p}≤2U. Every actual marked edge has the same old weights and the actual Qp|(G(E)−G(F))≠0. Original numerical h=H' mod p is nonzero and i=I mod p is a unit. Ordinary source flags and signed residue injection ensure the [absolute (h,i) pair-fibre bound](./../checkpoints/original-literal-mixed-uniform-two-way-fibres.md) of 180 physical targets per exact label at each source and prime. The old covering test is rerun after single assignment, and can include the [fixed-order-safe Mellin deletions](support-old-order-and-own-recut-shallow.md#1-the-old-derangement-witness-survives-removal-of-its-low-order-mellin-modes) before choosing the large prime bank. Its fully active old winner ψ₁ satisfies X₁≫W/(LQ), with every local old Mellin order >J for any fixed J chosen in advance (take J=361). This does not make an already archived low-order numeric winner high-order.

At each prime fix any generator once. For each actual row let

    S_{E,p}(A,b) = Σ_{F assigned p} w_F ψ(E,F) e_p(Ah) χ_{p,b}(i),
    χ_{p,b}(g_p)=exp(2π i b/(p−1)),        S_E=Σ_p S_{E,p}.

Here ψ may be any static old unit phase for the upper, and later is ψ₁ or one fixed positive power of it. For the calculation use exact periodic averages in A,b. For every fixed moment order 2k these averages will be replaced by two independent ordinary integer intervals of sufficiently large fixed polynomial length. No exponentially large common period is required.

## 2. A divisor average prices the shared tame frequencies

At fixed E,p, group actual coefficients as v_{p,h,i}, and set B_p²=Σ_{h,i}|v_{p,h,i}|², B_E²=Σ_pB_p². The true absolute fibre bound gives B_p²≤180 Σ_{F→p}w_F²≤Lw₀²R. The conditional second moment

    V_p(b)=E_{A mod p}|S_{E,p}(A,b)|²
          =Σ_{h,i,i'}v_{p,h,i} conjugate(v_{p,h,i'}) χ_{p,b}(i/i')

has mean B_p². Every Fourier coefficient in b, indexed by a character parameter of order dividing p−1, has modulus at most B_p². Indeed for a fixed ratio i/i' and h, receiving i determines the other label uniquely, and Cauchy on the two label lists gives B_p². This can remain true even when a single row's ungrouped fourth moment is much larger than its physical diagonal.

For two distinct actual primes, the only possible joint tame frequencies in the common b average are shared rational frequencies with order dividing gcd(p−1,q−1). Hence

    E_b V_p(b)V_q(b) ≤ gcd(p−1,q−1) B_p² B_q².              (1)

More generally for c distinct primes the number of tuples of rational frequencies summing to zero in Q/Z is exactly

    ∏_{i=2}^c gcd(lcm(p₁−1,…,p_{i−1}−1),p_i−1).

The map sending a tuple to its sum has image the cyclic group of the indicated final lcm order; comparing the two group sizes proves the formula. Thus the average of ∏ V_{p_i} is bounded by that count times ∏ B_{p_i}². No equidistribution or independence of the ordinary tame orders is inserted.

For each fixed H₀=lcm of ≤2k previous tame moduli, and the **actually occupied** prime labels at any one E,

    Σ_{q~P} gcd(H₀,q−1) B_q²
      ≤ Lw₀²R Σ_{d|H₀, d≤2P} d·(P/d+1)
      ≤ L_k w₀² RP = L_k w₀² U.                            (2)

The first inequality allows all integers q in the interval in the residue class 1 mod d; no prime-counting lower or progression hypothesis is used. Fixed k gives H₀≤(2P)^(2k), hence a subpower divisor factor. In particular (1) and (2) sum conditionally over all signed two-prime quartets without paying R for each shared prime pair.

Expand the actual 2k-th row moment. A prime occurring only once vanishes by its own additive residue since numerical h is nonzero there. For c surviving distinct primes, each multiplicity r_i≥2; condition on b and take the independent additive averages across distinct primes. The absolute local r_i moment is bounded by (Lw₀R)^(r_i−2) V_{p_i}(b), whether its two remaining factors have equal or opposite signs. Apply the common-b bound above, and sum the distinct primes in reverse order using (2) at each final step. The first prime sums to B_E². Thus for R²≤U,

    E|S_E|² = B_E²,
    E|S_E|^(2k) ≤ L_k w₀^(2k−2) B_E²
                     Σ_{c=1}^k U^(c−1) R^(2k−2c)
                 ≤ L_k w₀^(2k−2) U^(k−1) B_E².             (3)

In the second moment the only surviving same-prime terms are exactly the grouped (h,i)-coefficients, which can have cancellation. In particular (3) is not a claim that they retain the raw diagonal for any old phase.

A monomial of up to 2k actual edges sees an additive period and a tame period separately bounded by (2P+2)^(2k), even if the full bank lcm is enormous. For k=2 the existing pooled-theorem interval ceil((2P+2)^16(2U+1)^4 n^12) is already sufficient (error O_k(w₀^(2k)n^−12)); these are precisely its same ordinary A and b indices. For any larger fixed 2k, taking two **ordinary** integer intervals of length ceil((2P+2)^(4k+8)(2U+1)^(2k+4)n^20) makes the aggregate error on each row O_k(w₀^(2k)n^−20) for that moment, and similarly for every lower fixed moment and the period indicators below. In a lower-norm use, rows with B_E<w₀n^−2 can be omitted from the estimate with negligible loss of Σ_Ew_EB_E²; their actual edges are not deleted from the graph. This explicitly treats cancellation even when a grouped coefficient is smaller than the finite averaging error.

## 3. Positive selection on exactly the same real bank and active modes

From (3) with k=2, row interpolation gives E|S_E|≫B_E²/(Lw₀√U), for the rows needed in the lower bound. Put X=Σ_Ew_E|S_E|, D=Σ_Ew_E w₀√d_E; D lies between W/(L√U) and LW/√U by the original physical degree and dyad bounds. Always ||X||₂≤LD.

* On the unchanged selected old ψ₁, Cauchy on the at most d_E true groups bounds B_E² below the square of its actual old row sum divided by d_E. Another Cauchy over sources gives Σ_Ew_EB_E²≫w₀W/(LQ²). This uses X₁ on the full original bank, not a new positive weight. Therefore E X≫ W/(LQ²√U).
* For the full sparse scale, use the original positive w_F in each true shallow group and choose one common harmonic ψ=ψ₁^l, 1≤l≤361. Fejér gives averaged grouped square ≫Σ_Fw_F² exactly as in the earlier order-safe proof: the group has at most 180 terms and the offdiagonal Fejér sum is nonnegative. Sum over the original p labels and all original sources before choosing l. Then Σ_Ew_EB_E²≫w₀W and E X≫W/(L√U). The old additive frequency and the old tame frequency are both powered; all their components remain nonprincipal by the prior order >361. This does not claim the initial old-only W/Q lower at the retuned l.

In either case the lower expectation and the unchanged L² bound give a set of simultaneous (A,b) choices of probability ≥1/L in the retuned case and ≥1/(LQ⁴) in the unchanged case, on which the target X threshold is attained. Interpret all subpower probabilities by fixed margins before fixing exponents.

Fix a requested ε>0 for ordinary tame orders and take e≪ε, old a≪e, as permitted by the original diffuse scale. At each p the event ord(χ_{p,b})≤p^(1−ε) has probability s≤P^−ε+o(1); it includes every principal tame component. In the same realization remove each such entire prime component, not individual edges. Expected removed positive mass ≤sW. For the removed signed rows, condition on b and take the independent A average: all distinct prime cross terms vanish by their nonzero h. At each p the conditional V_p is at most (Lw₀m_{E,p})² even on a rare b event, so

    E_{A,b}|removed tame signed row|² ≤ LsR w₀² d_E.

Thus the summed source-first absolute loss in expectation is ≤L(sR)^(1/2)D. For the additive-principal components A≡0 mod p, simply charge their original **positive** weights; their expected sum is O(W/P). This is much smaller than the sparse threshold even at unchanged ψ₁, since P=U/R and e is very small. In particular do not reject an entire A draw merely because it is 0 at some bank prime; the crude O(1/log P) probability for that event need not be below the subpower success probability.

All these errors, including finite-period errors, have fixed powers independent of L and are negligible on the same positive-probability set by Markov. Explicitly choose e<ε/16 and a≪e, so (ε−e)/2>6a in n-exponents; the ratio of expected signed loss to the unchanged threshold is then o(1/(LQ⁴)). The positive retained weight is (1−o(1))W, and the original old-only ψ₁ still has its old X₁ lower if kept (the same absolute mass cost is negligible compared with W/(LQ)). We thus obtain **one actual pair of common integer indices A,b**, after the stated whole-prime deletions, with the claimed lower, nonprincipal additive indices at every retained prime and all tame orders >p^(1−ε). No additional target bit, phase, old prime index or new native mark is supplied.

The completed ordinary two-score reference at a fixed admitted source and actual named prime, holding old labels/weights fixed before replacing the physical target state, has O(p^−2) per full raw target and at most 180 targets per label. Its ordinary square and hence expected absolute coefficient are respectively O(p^−2) and O(p^−1). Weighted summation gives O(W/P), small on the same selected amplitudes. This is a weaker reference than the empirical conditionally selected physical row distribution. In particular the lower here still can be accounted for by the physical row diagonal, not a contradiction to an original sixth/fifth-scale bound.

The [exact joint-period regression](../experiments/check_support_pooled_two_indices_gcd.py) tests 335 true integer rows and 7,432 assigned native edges. It plants two native primes 1061 and 1697 with a common genuinely nonzero tame frequency of order 106 at equal-h target pairs (using one fixed primitive generator per prime, not independent tame indices). It counts 16 nonconstant shared-tame contributions and checks the original two-index fourth moments. One common-index sample removes exactly primes 53 and 79, retains 6,710 original edges, and satisfies all active-order and absolute-signal tests simultaneously. It uses an actual nonpure constant-score integer family, exact pair frequency grouping, common (not independent) tame periods, and shows explicitly which bad prime components are removed in one successful common-index choice.

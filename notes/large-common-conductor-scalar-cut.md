# Pruning original scalar eighth energy by large effective common conductors

This extends the [large-prime chord cut](large-prime-chord-cut.md) and the prime-square marked-chord estimate. The same-modulus fourth-block gluing is not new; the extension is to arbitrary composite divisors (including smooth moduli), effective ramified rows and the nonforcing family. Let F(X)=X³+kX, |a|≤CM on an injective strict common-sign piece A of size n, with F-values of polynomial height in M. The scalar four-block has signs (+,−,+,−), chord scores V₁=F(a)−F(b), V₂=F(c)−F(d'), and exact scalar l=V₁+V₂. In this note m always denotes a positive integer conductor, not an endpoint. Constants C and the lower threshold c>0 below are fixed.

**First reading: unit version.** Mark a four-block whenever its nonzero V₁,V₂ have a common divisor m≥c√M which is coprime to all four F'(x). There is no restriction that m be prime, squarefree, a square, or fixed in advance. For the actual (unlabelled) multiplicities of the union,
    
    Σ_l c_mark(l)² ≪_η M^η n⁵.                                 (1)

Within each score fibre F(x)=s mod m, simple lifting for each prime power and CRT give ≤3^ω(m) literal rows x=b mod m. Each such row has ∥S∥₆⁶≪M^η |row|³: fixing W=F(x)+F(y)+F(z) fixes S=x+y+z mod m² by Taylor, and m²≳M. Every remaining exact S gives 3(x+y)(x+z)(y+z)=S³+kS−W≠0, so there are only divisor-many ordered triples. Here S_T(α)=Σ_(x∈T)e(αF(x)), and norms integrate on the unit circle. The proof gluing these rows is given below for the more general theorem.

**Effective version, permitting critical roots.** For each p^e exactly dividing m, choose s in Z representing this score fibre. At a root x of F(x)=s mod p^e, put v=v_p with v(0)=∞ and
     
    j = min{h≥0:v(F'(x))+h≥e, v(3x)+2h≥e, 3h≥e}.
    D = min(2j+v(3x),3j).
    T = max(j, D−v(F'(x))).                                    (2)

The precision attached to x,m is Q_m(x)=∏_(p^e||m) p^T. The estimate (1) holds for blocks with some common divisor m≥2 of their two nonzero scores such that Q_m(x)≥cM for **each of the four endpoints**. For unit endpoints j=e and T≥2e, so this includes the first theorem (changing the fixed threshold c). Maximizing over multiple eligible divisors or pairings is free up to the bounds below.

*Bounded number of compressed rows.* Fix p^e and s. The discs x+p^j Z_p indexed by integral roots of that score are identical or disjoint, and their number is at most three. To see this, expand the polynomial P(Z)=F(Z)−s at x. For any integer h, all coefficients of P(x+p^h Z) have valuation at least e exactly when its constant term does and h satisfies the three inequalities in (2). This property is invariant under replacing its centre by any point of the same disc (translate Z by a p-adic integer, including the reverse translation). The minimal-h discs therefore are identical or disjoint, by nesting of intersecting p-adic discs.

To see that there are at most three such discs, factor P(Z)=∏_(i=1)^3(Z−α_i) in a splitting field over Q_p, with the valuation normalized to v(p)=1. Assign x to a root of maximal v(x−α_i), breaking ties arbitrarily. Suppose x,y assigned to the same root α, and put t=v(x−α)≤v(y−α); the case t=∞ has x=y. Then v(y−x)≥t, and for h=ceil(t), h≥v(x−α_i) for all i. (Roots are integral by monicity and integrality.) Every coefficient of the product ∏_i[(x−α_i)+p^h Z] has valuation ≥Σ_i v(x−α_i)=v(P(x))≥e. Hence j(x)≤ceil(t)≤v(y−x) and y is in x's disc. Distinct discs cannot share a nearest-root label, as claimed. This also handles repeated algebraic roots and primes 2,3. Formula D uses only min(v(3x),j) and is constant on the disc. Likewise F'(y)−F'(x)=6x(y−x)+3(y−x)² has valuation ≥j+min(v(3x),j)=D−j, so T (including the convention at exact critical points) is constant there.

*Sharp ternary fibre on each eligible global row.* By CRT the score class splits into at most 3^ω(m) products of the preceding local discs, with the local j's, T's fixed on each product. Retain just the products where Q_m≥cM. Within such a product and at each p^e, Taylor at its root representative b gives W≡3F(b)+F'(b)(S−3b) mod p^D, as the quadratic and cubic terms have valuation ≥D. Also S≡3b mod p^j. Thus fixed W pins S to a residue mod p^T, even when F'(b)=0; use only the literal congruence if T=j. CRT pins S mod Q_m. There are O_(C,c)(1) exact S, and the ternary product-divisor and sixth-moment bound follow as above. Since m divides a nonzero polynomial-height score, m≤M^O(1); thus 3^ω(m)≪_η M^η. Minkowski and Cauchy on row masses give ∥S_H∥₆≪M^η |H|^(1/2) on an entire retained score cell H; its trivial sup norm gives ∥S_H∥₈⁸≪M^η |H|⁵. Exponents η can always be shrunk before multiple applications.

*Gluing without prime-count losses or a repeated-endpoint term.* Define G_m=Σ_(H:|H|≥2)(|S_H|²−|H|) from the retained score cells. Its Fourier coefficients are the nonnegative, actual nonzero chord multiplicities. The coefficient of G_m² at l counts ordered pairs of chords for m, allowing the two chords to use entirely different score residues. If l≠0, all witnesses divide |l|; Cauchy over its divisors and Parseval yield
     
    Σ_(l≠0)c_mark(l)² ≪ M^η Σ_m ∥G_m∥₄⁴.
    ∥G_m∥₄⁴ ≪ M^η(Σ_(H:|H|≥2)|H|^(5/4))⁴
              ≤ M^η n³ Σ_(H:|H|≥2)|H|².

For |H|≥2 absorb |H|²≤2|H|(|H|−1). Each true ordered unequal pair x,y in such a cell can occur for only divisor-many m, since m divides nonzero F(x)−F(y). This proves (1) at l≠0. At l=0 the full four-block count is at most O(M^η n²): the zero binary score has n representations, every nonzero binary score has divisor-many (x−y divides the score and fixes a quadratic for y), and the total mass at nonzero scores is ≤n². A block with at least one zero chord also has squared multiplicities O(M^η n⁴), by the same binary calculation. True bounded complex tuple weights are dominated after absolute values by the integer coefficients, without claiming G_m pointwise positive. Pairing permutations cost a fixed factor.

If only one four-block is marked and E is the original scalar eighth moment, Cauchy bounds the contribution by M^η n^(5/2) sqrt(E); it is relatively negligible in a fixed-power counterexample. Any cross-role reordering of all eight slots is allowed: after repartition, the opposite block has the same full coefficient counts by identical root domains (or domination by A). Thus an unmarked tuple has no two vertex-disjoint opposite score chords admitting the above common witness. This is a structural and energy cut, **not** a proof on the remaining tuples.

*Sharp warning: even exact nonzero ordinary defect does not force any large conductor.* For arbitrarily large positive integers t set
     
    X=(t+1,t−1,12t+12,12t−12),    Y=(9t+11,9t−11,10t+8,10t−8).

Their cubes have the same four-term sum: 1³+12³=9³+10³ and 1·1²+12·12²=9·11²+10·8². The ordinary defect is −12t, and all eight roots are positive and distinct for t large. For every two endpoint-disjoint opposite edges their chord-score polynomials V_ij=X_i³−Y_j³ and V_ab have nonzero resultant (all 72 checked exactly by the accompanying script; maximum absolute resultant 6975492433378656911360). Their common integral divisors divide this fixed nonzero resultant at every t. Since (2) implies T≤3j≤3e, Q_m≤m³, so even the effective marks eventually disappear for every disjoint pairing. These examples only falsify a pointwise forcing principle, not the cardinality estimate. They and the compressed-fibre invariants can be independently checked with `python large_common_conductor_scalar_cut_check.py` (Python with SymPy).

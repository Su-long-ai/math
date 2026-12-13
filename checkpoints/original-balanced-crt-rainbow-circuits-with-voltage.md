# Signed CRT circuits with polynomial voltage

Scope: a conditional source of true balanced relations at an actual CRT chart; not a bound for unmarked T8. It gives zero relations, not nonzero third-power defects, and the order is not necessarily four. This is a separate route from one-dimensional third differences in a single raw d-row.

## 1. Bipartite voltage form

Let B be a set of m actual roots, and let each x in B have two labels L(x),R(x) in finite sets of sizes U,V. Suppose x↦(L(x),R(x)) is one-to-one on B. Let K be a finite abelian group and let each root have any prescribed voltage ω(x)∈K. Construct a bipartite graph with left vertices (L,z), right vertices (R,z), and for each x and z an edge

    (L(x),z) to (R(x),z+ω(x)), coloured by the actual x.

It has m|K| edges and at most (U+V)|K| vertices. It is simple by the joint injectivity assumption, and the edge colouring is proper: at either endpoint, the other endpoint is uniquely determined by x. Oliver Janzer's primary theorem [Rainbow Turán number of even cycles, Theorem 1.4](https://arxiv.org/abs/2006.01062v3) gives a rainbow C_(2s) for each fixed s≥2 when

    m > C_s (U+V) ((U+V)|K|)^(1/s).                    (1)

The alternating roots x_1,…,x_(2s) are all distinct. The two sign shores have exactly matching L multisets and exactly matching R multisets, since one edge of each sign meets each cycle vertex. Summing voltages by walking the cycle proves ∑(-1)^i ω(x_i)=0 in K. Greedily delete all the actual labels of a found cycle, including all of their lifted edges. If m/2 still satisfies (1), this gives ≥m/(4s) pairwise root-disjoint cycles. No assertion of independence of distinct cycles is required.

In a partite CRT chart, put any fixed set of coordinates in L and its complement in R. Matching the tuples in each block is stronger than matching every individual coordinate. In an even k-uniform simple hypergraph without a fixed CRT partition, take left and right copies of the k/2-subsets of the N ground vertices. An actual hyperedge e gives edges from a half e_- to its complement e_+, with the same colour e and with voltage as above. There are at most 2 binom(N,k/2)|K| vertices and binom(k,k/2)m|K| edges. Simplicity and properness still hold. Each incident state's half-subset enters with opposite signs in its two adjacent edges; hence the resulting rainbow cycle balances the full integral incidence vectors ∑(-1)^i 1_{e_i}=0. This is exact multiset balance, not parity.

## 2. Actual score chart and two exact ways of paying a true relation

For fixed C, suppose |x|≤n^C. There is no need for a small defect palette if only existence of a long fixed-order relation is wanted. Put K=Z/QZ for a polynomial Q exceeding 2s max |ω_0(x)|, and set ω=ω_0 mod Q for any fixed integer polynomial readout ω_0. Then the voltage relation lifts to the actual integer relation. One may include, for example, x, x² and f(x) by taking a product of three cyclic factors. Specify in advance polynomial exponents bounding their sizes, choose s using (1), then choose moduli with these exponents and sufficiently large constants. This is not an injectivity assumption on the values of any power.

For a possibly shorter score relation use a fixed fold palette
    D_s = ((sY-sY)∩D Z)/D,   Y=f(B),
where D=p_1⋯p_k is the actual squarefree CRT modulus. Labels can use x mod p_i or f(x) mod p_i; either kind of same-coordinate equality implies a matching score residue on that axis. Thus the actual signed score difference is Dv with v∈D_s. If |D_s|≤n^(η+o(1)) and D and all true scores have polynomial height, choose an auxiliary prime q≤n^(η+o(1)) coprime to D dividing no nonzero element of D_s. This follows by divisor counting and the abundance of primes in a slightly larger power interval. Using score voltage f(x) mod q forces v=0. To avoid any circularity where s controls D_s, first pick an upper q exponent η+ε, choose s using that upper exponent, and only then pay for the palette at that exact fixed s. If η=0, any sufficiently small fixed positive exponent works. The same palette argument applies to a full g section with defect set S: exact per-axis multiset match forces the integer signed score sum into O_s(S) provided the original B really is on this section (or its residual colours have also been matched). A q avoiding nonzero defects then forces the sum to be zero. Neither proof substitutes a synthetic lift for an original root.

The raw joint tuple is automatically injective if D exceeds the diameter of B. At smaller D that property does not follow from CRT. One may retain a representative per occupied tuple if genuine root projection justifies enough representatives. Otherwise parallel edges violate the simplicity hypothesis: first handle such bins by a direct pair relation, or prove a representation bound. One cannot apply the theorem unchanged to a multigraph with artificial colour copies of one root.

An example of explicit parameters: four p_i≈n^((2-ε)/4) in two blocks of two give U+V≤n^(1-ε/2+o(1)) and D≈n^(2-ε). If after genuine injection there remain m≥n^(1-o(1)) roots, any polynomial |K|≤n^κ can be afforded by choosing
    s > 2(1-ε/2+κ)/ε.
Important: joint injectivity is a premise in this calculation, not supplied by checking separate prime marginals.

## 3. Limits and next discrimination test

All signs in the circuit alternate. The argument cannot choose a shore based on raw size, force a nonzero cubic defect, control the length at eight, make directions lie in one genuine short row, or conclude that a small prescribed source menu captures a fixed portion of the original eighth-moment stock. Multiple raw voltages only force extra zero identities; using enough to determine the entire shore would increase the graph exponent and the admissible circuit length.

One precise test is to vary (D_L,D_R) over two independent prime-product banks, keeping root distinctness and the *same integer* score relation. Every fixed true circuit word can occur for only divisor-many choices of each common axial divisor, using any one of its nonzero adjacent raw gaps when the CRT labels are raw. Establishing a bound on these *marked* PTE words below the resulting bank×circuit supply would be new. An unrestricted higher-moment bound at the order furnished by (1) does not by itself do so.

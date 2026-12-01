# A global long-range inverse on the true ultra-high scalar level

Let P be a fixed integral cubic, A⊂[1,M] a completely arbitrary set of n roots, and F(t)=∑_{x∈A}u_x e(tP(x)) with any |u_x|≤1. Fix 0<θ<D and n^θ≤k≤n^D. Normalize Lebesgue measure on the circle. For any fixed C₀>0 put
     
    E={t: |F(t)|≥n(1−C₀/k²)},    μ=|E|.

Without prescribing any rational or irrational packet, the **whole circle** satisfies
     
    μ ≪_{P,θ,D,C₀,ε} M^ε ( n^(-3)k^(-1) + n^(-2)k^(-2) ).       (1)

At critical physical height M≈n², there is a fixed δ₀>0 (depending on P and the comparability constants) such that the improved bound is
     
    μ ≪ M^ε ( n^(-3)k^(-1) + n^(-2−δ₀)k^(-2) + n^(-2)k^(-3) ). (2)

Thus for arbitrary M the very top slice |F|≥n−O(1) satisfies the eighth endpoint. At M≈n² there are fixed τ,σ>0 such that the full integral on |F|≥n−n^τ is O(n^(5−σ)), even for independently prescribed phases on the roots. For example take 0<τ<min(δ₀/2,1/6) and k=n^((1−τ)/2); choose ε sufficiently small. This is a global upper on a narrow amplitude band. It does not bound the merely constant-proportion level |F|≥0.9n or levels at amplitudes n^v, v<1.

**Almost coherent genuine scores force a long small sumset.** If E has positive measure, n−∑|u_x|≤C₀n/k². Replace all weights by their unit directions (choose 1 for a zero); the new polynomial has modulus ≥n(1−2C₀/k²) throughout the original E. Write a_x(t)=v_x e(tP(x)) for those unit phases. The exact identity ∑_{x,y}|a_x(t)−a_y(t)|²=2(n²−|∑a_x(t)|²) bounds the pairwise mean on E by O(C₀/k²). Use probability measure dt/μ on E. By averaging there is a single x₀ and a fixed A' of size ≥n/2 for which

    || a_x/a_{x₀}−1 ||_{L²(E,dt/μ)} ≤ C/k        (x∈A').

Adjoin x₀ to A', and put B={P(x)−P(x₀): x∈A'}. Then 0∈B and |B|≫n because an integral cubic has at most three preimages per value. Each b has a constant unit phase λ_b with ||λ_b e(bt)−1||₂≤C/k. Sums of m choices, repetitions allowed, have the analogous approximation error ≤Cm/k by telescoping products of unit phases and Minkowski. For m=⌊c k⌋ and a sufficiently small constant c=c(C₀), select any single representation of each integer s∈mB; its phase product is constant and the argument gives |∫_E e(st)dt|≥μ/2. Different representations need not have equal phase products. Parseval for the indicator of the *same actual E* now gives |mB|≤4/μ.

**External theorem used in exactly its long-range form.** [H. Nguyen and V. Vu, *Optimal inverse Littlewood–Offord theorems*, Theorem 3.2, pp. 9–10 of the authors' PDF](https://math.osu.edu/~nguyen.1261/cikk/optimalILO-final.pdf) states: in a torsion-free abelian group, 0∈B and |mB|≤m^γ |B| imply that B is contained in a proper symmetric GAP Q of bounded rank r=O(γ) and cardinality O_γ(m^(−r)|mB|). Here B⊂Z is the set of actual score differences from a *single root*. If μ<n^(−4−4D), both claimed upper bounds are already true. Otherwise m≥c n^θ, so the hypothesis holds for a fixed γ depending on θ,D, even without any doubling assumption at a bounded fold. Small n is harmless. We get a translate of an integer proper GAP covering ≥n/2 of the actual scores, of cardinality
     
    W ≪ k^(−r) / μ.                                              (3)

Rank zero is impossible for n large. For rank one, the [cubic root-in-ordinary-AP bound](translated-comb-local-restriction.md) gives n ≪ M^ε(1+W^(1/3)), hence W≫M^(−ε)n³ after redistributing ε. The modulus need not be small. For all r≥2, actual nonzero cubic differences have at most O_{P,ε}(M^ε) binary representations: x−y divides the difference, and fixing x−y≠0 leaves a genuine quadratic equation. Hence B−B has size ≫M^(−ε)n². Its containing Q−Q has cardinality at most 2^r W (coordinate lengths of a proper symmetric presentation), and r is bounded. This gives (1). Finally for r=2 and M≈n² the [integer rank-two cubic-score theorem](rank-two-integer-cubic-score-progression.md) says that a box of volume ≤n^(2+δ₀) cannot contain a fixed proportion of n actual cubic roots. Apply with the actual size scale n, not with the number of frequency samples or the volume W. This forces W>n^(2+δ₀); r≥3 alone retains W≫M^(−ε)n². These two cases and (3) give (2).

**Discriminating boundary.** If the rank ≥3 cases were excluded at progressively larger cubic-root GAP volumes, the same argument would enlarge the top slice. But the method intrinsically uses long-range growth m≫n^θ, obtained here from additive phase alignment of the actual individual roots. A level |F|≈V with V bounded away from n by a fixed fraction supplies only a bounded m by this argument. Ordinary BSG on a frequency set does not provide the missing long-range bound (3) there. The unrestricted scalar eighth moment remains open.

**Actual many-step cubic random walk.** The same method also gives estimates uniformly in every integer n^θ≤s≤n^D for the *full* normalized 2s-th moment, not just a subset of the circle:
     
    ∫ |F(t)/n|^(2s) dt ≪ M^ε ( n^(-3) s^(-1/2) + n^(-2) s^(-1) ),
     
with the last term replaced at M≈n² by n^(−2−δ₀)s^(−1)+n^(-2)s^(-3/2). Indeed write h=1−|F|/n, use (1−h)^(2s)≤e^(−2sh), and group h≤1/s or 2^j/s<h≤2^(j+1)/s. For 2^j≤s^(1/2), insert (1) or (2) with k≈√(s/2^j)≥n^(θ/4) (use slightly smaller θ if needed). The fixed powers of 2^j sum against e^(−2·2^j). The rest is exponentially negligible. For unsigned roots, the difference of two independent sums of s independently sampled true cubic scores has this maximum atom bound at every integer label by Fourier inversion; at zero, its probability is exactly the moment. This uses no independent randomness of the actual input set A. The original eighth moment is the walk of only four steps per sign; polynomial-time flattening does not imply a four-step endpoint.

**Dual statement on arbitrary actual levels, without a near-maximum assumption.** More generally let E be ANY measurable subset of the circle, μ>0, and b any integer (even adaptively chosen from E). Let m_b count roots x∈A with
     
    |widehat{1_E}(P(x)−b)| ≥ μ (1−C₀/k²).
     
Then, uniformly in b and E,
     
    m_b ≪ M^ε (1 + μ^(−1/3) k^(−1/3) + μ^(−1/2) k^(−1)).
     
Indeed each retained character is L²(E,dt/μ)-close up to phase to 1, by the unit phase achieving its mean. Form B of distinct retained P(x)−b together with 0. The same m-fold Parseval and long-range theorem apply; when μ<n^(−4−4D) the inequality is already trivial from m_b≤n. The bound for rank one uses cubic root occupancy in a translated ordinary progression, the rank≥2 case uses the divisor bound on actual differences as before. Under M≈n², m_b≥n^(1−c₀) for sufficiently small fixed c₀ similarly forces either rank one, or rank two of volume >n^(2+δ₀), or rank ≥3 of volume ≫M^(−ε)m_b². Thus this controls *near-total coherence* of each translated true-score row on an arbitrary medium-amplitude level as well. Moderate Fourier correlation |widehat{1_E}|/μ≈n^(−c) is not ruled out.

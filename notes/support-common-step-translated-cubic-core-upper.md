# All-amplitude upper for actual common-step translated cubic cores

This is a new deterministic **whole input** upper, not a closure on arbitrary cubic alphabets or a statement only about high arcs. The common-stride translated cores below need not be dilations centered at zero, and the score palette is not assumed to meet any modular restriction criterion. The translated individual ordinary sixth moment is not used.

Let f(X)=a3 X³+a2 X²+a1 X+a0 be a fixed integral cubic. Let k³<=m, N=km, and p be a prime with p∤6a3, p>=8m, and p comparable to k²m. Take k distinct actual raw residue classes a_i mod p and arbitrary actual offsets T_i; write

    A_i={a_i+p(T_i+x): 1<=x<=m},    A=disjoint union_i A_i.

All raw heights are polynomially bounded by M. Assume p∤ b_i=(f''(a_i)/2), and that for ONE common nonzero unit u mod p the true residues u f'(a_i) mod p admit signed representatives c_i with

    0<|c_i|<=C m

for an absolute/fixed f constant C. In particular this applies to any distinct |a_i|<=C_f sqrt(m) avoiding the at most three derivative exceptional residues, without evaluating any additive energy of f(a_i) mod p. With L=M^epsilon at any prescribed epsilon>0, we prove

    T8(A) <= L (km)^5.                                      (1)

The argument bounds the individual complete cores first, then their actual cross fourth moments on the entire original circle. If a true subalphabet A'⊂A has |A'|>=N/L, (1) also prices its complete eighth moment by the original zero-frequency positive-count majorization.

## 1. A literal three-moment receiver on one actual leaf

For any ordered physical quartet on a leaf label i, work in its actual coordinate x∈[1,m], and put

    h=x1+x2-x3-x4,  q2=x1²+x2²-x3²-x4²,
    q3=x1³+x2³-x3³-x4³.
    t=f(a_i+p(T_i+x1))+f(a_i+p(T_i+x2))
       -f(a_i+p(T_i+x3))-f(a_i+p(T_i+x4)).

For A_i0=a_i+p T_i, Taylor expansion is the exact integer identity

    t/p = f'(A_i0) h + p (f''(A_i0)/2) q2 + p² a3 q3.      (2)

Here t is always genuinely divisible by p. If the actual value t is given, h is read uniquely modulo p from its first digit, since f'(A_i0)≠0 mod p, and |h|<=2(m-1) with p>=8m. The next digit restricts q2 to ONE residue as b_i is a unit. Thus there are O(1+m²/p) possible actual q2; each then fixes q3 exactly.

Each fixed nontrivial (h,q2,q3) admits L actual quartets without a score cancellation between opposite slots. Here is a proof including the exceptional complete affine branches. Write s=x1+x2, r=x3+x4=s-h, P=x1x2, Q=x3x4. Then

    P-Q=h s-(h²+q2)/2,
    q3=(3/2)(q2-h²)s+h³-3hQ.

For h≠0 this expresses P and Q affinely in s, with rational coefficients of polynomial height. The root discriminant of each pair becomes a shifted rational square in s minus a fixed rational constant. Unless that constant vanishes, clearing bounded denominators gives an ordinary difference-of-squares factorization with fixed nonzero polynomial-height right side, and only L values of s. If BOTH constants vanish, write Q=λr−λ² and P=(λ+h)s−(λ+h)² for the same rational λ. The two pairs necessarily share their moving actual root s−(λ+h), so the branch was excluded. For h=0,q2≠0, q3 fixes s=(2/3)q3/q2 and the two gap squares differ by 2q2 nonzero, again a fixed difference-of-squares factorization. For h=q2=0 the unordered multisets are identical and no noncancelling quartet remains. Each valid sum and product decodes the ordered raw roots with a constant cost. No coefficient-independent quantitative paucity result is presumed here.

The ordinary nonzero **binary** score difference on any core has L actual root pairs: actual raw gap divides the difference and fixes the quadratic equation for its first endpoint. A score fibre has at most three roots even away from monotonicity. Therefore a quartet with an opposite score cancellation has total count O(m³), at most O(m²) at each prescribed h (first choose cancelling pair in <=3m ways), and at most Lm at each nonzero t (the remaining pair has the given true difference). The cancelling/cancelling cross contribution away from t=0 is at most Lm⁴ by those two bounds. At t=0 the fourth moment per leaf is <=Lm² by the same binary divisor argument, including zero score aliases, so the zero cross contribution is <=Lm⁴.

## 2. Pair lattice and fully summed genuine cross fourth cost

Let J_ij = integral |F_{A_i}|⁴ |F_{A_j}|⁴. Reversing one actual quartet if necessary, Fourier orthogonality matches the **same exact integer** t. In particular equation (2) forces the original normalized raw-sum defects to satisfy

    c_i h_i = c_j h_j mod p.

Let H_ij be the number of solutions of this congruence in the actual h-box |h_i|,|h_j|<=2m. Fixing h_i, there are at most O(m³) ways to choose the first physical quartet, and section 1 gives L(1+m²/p) choices of the second if it does not cancel. This also handles exactly one cancelling quartet by putting it first, with its smaller O(m²) bound at h. Keeping the zero case and both-cancelling case separate gives

    J_ij <= L[m⁴ + m³ H_ij (1+m²/p)].                      (3)

The next inequality uses all c_i, not only good pairs from a sampled graph. Put R_ij=max(|c_i|,|c_j|)/gcd(|c_i|,|c_j|). Then

    H_ij <= C'[1+m²/p+m/R_ij].                              (4)

In fact let v be a shortest nonzero vector of the index-p congruence lattice, with supremum norm r. If r>4m there is only the origin. Otherwise r<p (in the boundary p=8m also), so any common divisor of the coordinates of v is prime to p and we may take v primitive in the integer lattice by minimality. The determinant with v of any congruence lattice point is divisible by p. There are O(1+mr/p) parallel lines whose determinants can occur in the box, each with O(1+m/r) points. As r<=4m, this gives O(1+m²/p+m/r). If r>=p/(4(C+1)m), its last term has the same size as m²/p. If r is smaller, the actual integer difference c_i v_1−c_j v_2 has size <p and is divisible by p, hence is zero. Its shortest primitive solution has norm R_ij. This establishes (4) also when c_i or c_j is negative or they are equal.

For fixed i, at most L R indices j can have R_ij<=R: |c_i|/gcd divides |c_i|, and the second reduced integer has at most 2R signed choices. Each representative value of c_j occurs at most two times because f' has degree two modulo p and the a_j are distinct. Thus dyadic summation, using also the trivial k bound per i, gives sum_{i≠j}R_ij^{-1/4}<=L k^{7/4}. With V=1+m²/p, (3) and (4) imply

    sum_{i≠j} J_ij^{1/4}
       <= L[k² m + k² m^{3/4} V^{1/2}
                      + k^{7/4} m V^{1/4}]
       <= L (km)^{5/4}.                                    (5)

The last inequality uses V≪m/k² since p≈k²m and k³<=m. The first, second and third terms are bounded respectively by k² m, k m^{5/4}, k^{5/4}m^{5/4}; the first is permitted precisely at k³<=m.

Finally apply the actual cross fourth gluing inequality from [main's many-core upper](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-many-cubic-cores-global-upper.md): at angles where some |F_i|≥|sum F_i|/2 charge its true eighth; elsewhere charge the fourth power of sum_{i≠j}|F_i F_j| and apply Minkowski. This gives a constant times sum_i E8(F_i)+(sum J_ij^{1/4})⁴, with the full original input (no angle mask). Each full progression itself has E8<=Lm⁵ as verified by the [complete-interval inverse tail plus true E4](support-translated-dilates-unlabelled-true-band.md), uniform for the arbitrary offsets used here. Hence (5) proves (1).

## 3. Critical-height literal illustration and limitations

This works at genuine critical M≈N² when T_i=O(m) with ordinary positive lifts. For example take k prime, m=C_0 k⁴, fixed sufficiently large C_0, p≈k²m (Bertrand suffices), and true offsets a_i=D+2ki+(i² mod k), 0<=i<k, D a fixed positive multiple of k². Their magnitudes are O(k²)=O(sqrt(m)), derivatives are bounded as required and nonzero modulo p for large k, and the residues are distinct. Nonzero ordered raw offset differences are distinct: equality first recovers ordinary i−j by the 2k spacing, then i+j modulo k by dividing the difference of the quadratic digits by i−j mod k. At T_i=0 each such actual pair of residues supplies 2m−1 true raw differences; different ordered offset differences cannot alias mod p. Thus |A−A|≫k²m=Nk, and in particular the global short raw difference variant is not an explanation for (1). The Ruzsa triangle inequality also gives |A−λA|≫N sqrt(k) for every nonzero real λ. No claim is made that no other covering theorem can price this example.

There is also a critical example with k at the actual k≈m^{1/3} threshold for ANY fixed cubic. At each large p≈k²m, average over the common unit u. Each good raw residue a with f'(a)f''(a)≠0 has exactly m values of u for which u f'(a) lies in [1,m], so some fixed u gives at least c m genuinely eligible raw residues. In that same set choose a modular Sidon set of k≈c' m^{1/3} residues by greedily discarding at most O(j³) possible next residues after j choices: new ordered differences must not repeat old ones or each other. For the latter collision the only nonautomatic equation is 2x=a+b, and p>2. All nonzero ordered differences of the chosen raw residues are then distinct modulo p. Taking actual T_i=0 consequently gives |A−A|≫k²m≈N^{5/4} and every nonzero affine slope footprint |A−λA|≫N^{9/8}. Here the chosen raw residues themselves need not be in any short ordinary interval; the common scaled derivative window is what is actually used. This finite selection is only an existence illustration, not random sampling of the given input.

The general deterministic proof does not demand either particular Sidon construction and tolerates arbitrary equal/negative compressed derivative representatives, all congruence lattice correlations, and arbitrary translations of the actual core within its residue class. It does not assume the score palette itself is random or impose a cutoff on the original angles. It does not give a compressed derivative palette or a common-stride complete-core cover for arbitrary sparse cubics.

## 4. Regression

The physical experiment appends two complete progression families to the same GitHub Actions weighted spectral script. It checks exact nonzero cross score frequencies, both native digits and the literal h-lattice using the true lifted coefficients. It verifies profile and cancellation identities before any modulus reduction, then checks the cross fourth by complete exact enumeration. The opposite translated cores include reflected, concentrated and nonzero actual frequency alignments; these cannot be judged solely by raw disjointness. Small examples verify the identities and finite combinatorics, not the asymptotic unrestricted bound. [GitHub Actions 48781323788, job 149970231127](https://github.com/Su-long-ai/math/actions/runs/48781323788/job/149970231127) passed at exact script [d1db98f3](https://github.com/Su-long-ai/math/commit/d1db98f34fc2f7a7a8c0b275b4fc2217d6fc9c67). Each family checks 1,594,323 genuine quartets at both digits; the nonpure family has live cross aliases on all three unordered pairs of disjoint cores, with 8, 4 and 4 different nonzero exact frequencies.

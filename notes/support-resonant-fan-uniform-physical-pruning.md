# No density loss on equal-critical-value genuine cubic rows

This removes the square-class footprint cost from [three-resultant Pell reconstruction](support-pell-three-resultant-fan-reconstruction.md), by retaining one actual endpoint through a polynomial divisor argument. No condition on the starting point, diameter, or density of the root set is assumed. The exact resultant-menu estimate at the end remains an OPEN counting problem.

Let the fixed cubic be P(x)=Ax³+Bx²+Cx+D, A≠0, and let the actual set of n positive integers in [1,M] be denoted by S. Write s,q,t for the signed first three power sums of an ordered clean row (a,b;c,d), u=At+Bq+Cs and K=(a-c)(a-d)(b-c)(b-d)≠0. In particular the row has no cancellation between the two signs. Two fixed slots on internally distinct rows at a nonzero u have O_P(M^ε) completions, and one fixed (s,q,t) has O_P(M^ε) clean rows, by the two linked genuine divisor reductions.

**Uniform resonance lemma.** For a fixed actual scalar u and a fixed quadratic critical value v≠u, the number of internally distinct true rows having s≠0 and these u,v is O_{P,ε}(n M^ε). This holds without placing any restriction on how many first-moment differences lie in a square class.

Write λ=-2B/(3A) and γ=C-B²/(3A). As before,
    (3Aq+2Bs)²=12As(u-v),       K=s⁴/12 - s(v-γs)/(3A).
If the fibre is nonempty, all its s lie in one signed square class, so s=e r² for one signed squarefree integer e, and we can choose the sign of the nonzero integer r in each row so that
    q=λ e r² + ζr
for one fixed nonzero rational ζ. To see rationality and effective height, compute ζ=(q-λs)/r on one actual row and choose that value thereafter. Squaring the preceding identity shows that ζ² is the same for all rows. The integers e and the numerator/denominator of ζ and v are polynomially bounded in M; this follows from any row, |s|≲M, |q|≲M², |t|≲M³, and the explicit formula for v. Therefore all subsequent fixed-degree polynomial resultants and common denominator clearings have height M^{O_P(1)}.

Set H=(s²+q)/2 and define polynomials
    h(T)=(e² T³+λ e T+ζ)/2,   Δ_a(T)=e a T-h(T),
    k(T)=e⁴ T⁶/12 + γ e² T²/(3A) - e v/(3A).
Thus H=r h(r), K=r² k(r). The actual four roots satisfy
    (s a-H)(s b-H)=K.
Indeed c+d=a+b-s and cd=ab-s(a+b)+H, so (a-c)(a-d)=H-sb and (b-c)(b-d)=H-sa. After cancellation,
    Δ_a(r) (e b r-h(r))=k(r).

Fix an actual a. Except for at most six values of a, Δ_a and k are coprime in Q[T]. Any common root θ must be among the at most six complex roots of the nonzero polynomial k (leading coefficient e⁴/12). Such a θ cannot be zero since Δ_a(0)=-ζ/2≠0. Then a=h(θ)/(eθ) is uniquely determined. This counts exceptional physical a even when a polynomial has repeated roots.

For a nonexceptional a, choose a positive integer L=M^{O_P(1)} clearing all coefficients both of h and of k. Then f=LΔ_a, g=L²k are integral polynomials, coprime over Q, and at a true r
    g(r)=f(r) [L(e b r-h(r))].
The integer f(r) is nonzero because K≠0. The integer resultant R=Res(f,g) is nonzero and M^{O_P(1)} in size. The integral Sylvester adjugate gives U f+V g=R for some U,V in Z[T]. Thus f(r) divides R. There are at most O(M^ε) signed-divisor choices; deg f=3 gives at most three r per value. Each fixes s,q and then the integer t=(u-Bq-Cs)/A, hence O(M^ε) true rows. Sum over a∈S, allocating the divisor epsilons. For the at most six exceptional a, the one-slot bound O(M^ε n) applies directly at u≠0; at u=0 the same bound holds for internally distinct rows from the same two-slot bound, since equal scores of distinct positive roots have only boundedly many solutions for fixed P. This proves the lemma.

## Consequences for arbitrary original sets, all scales

Let J_j (j=2 or 3) count the number of distinct ordered j-tuples of native integer K-values occurring on a common scalar u≠0 in j internally and mutually vertex-disjoint actual rows whose first two rows have s≠0 and **distinct** quadratic critical values. The rows may additionally be required nonstationary and s≠0 throughout if desired. No menu is counted with multiplicity. Then
    E8(S)=Σ_u R_u² ≪ M^ε(n⁵ + J_2),
    Fan(S)=Σ_u R_u³ ≪ M^ε(n⁶ + J_3).
The constants can depend on P and ε. At zero the entire layer costs O(M^ε n^{2j}); internals with repeated endpoints or s=0 rows cost at most O(M^ε n^{j+3}) by the total mass n⁴ and nonzero-layer maximum O(M^ε n). Stationary rows u=v have total mass O(M^ε n²) by the squared-norm divisor argument, hence j-th moment ≤M^ε n^{2j}. Split into these families by the elementary j-th-power triangle bound. Among remaining rows, each v has at most O(M^ε n) rows per u by the lemma, and excluding any earlier endpoint likewise costs O(M^ε n). Above a sufficiently large constant times this threshold, greedily enforce distinct vertices and a different critical value from the first row in the second row while retaining at least half the choices each time. Below the threshold the j-th moment costs O(M^ε n^{j+3}). For each surviving K-tuple the nonzero-norm Pell argument in the preceding note bounds, ACROSS ALL u, its actual fan multiplicity by M^ε. This proves the displays.

These are exact-entropy reductions, not bounds on J_j. They show that equal quadratic critical values, even when many true first-moment differences share one square class in an arbitrarily sparse set, cannot by themselves create a power excess.

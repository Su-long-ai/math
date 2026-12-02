# Genuine fixed-scalar cubic rows escape every bounded-degree moment-plane curve

Fix a cubic P(x)=Ax³+Bx²+Cx+D, A≠0, an arbitrary n-element set of positive integers in [1,M], and a nonzero integer scalar u. Write s=a+b-c-d, q=a²+b²-c²-d², t=a³+b³-c³-d³ for actual signed quartet moments. Then:

**For every nonzero polynomial F(S,Q) of fixed degree over the rationals and primitive integer height at most M^O(1), the number of actual ordered quartets with At+Bq+Cs=u and F(s,q)=0 is O(M^ε n).** The implied constant depends only on P, degree, height exponent, and ε, not on the curve or u. Inputs with no actual row are vacuous. One may choose F after learning u, or after learning a previous row in a same-scalar fan. No rational-curve, smoothness, nonzero-constant, or dilute-range proviso is needed.

This generalizes the [resonant true fan pruning](support-resonant-fan-uniform-physical-pruning.md). Internally repeated roots at u≠0 already cost O(n M^ε), so henceforth all four vertices are distinct. Two fixed slots have O(M^ε) actual completions. A fixed (s,q,t) has O(M^ε) clean rows, as in the [true-vector note](support-true-vector-cubic-fan-compression.md). Only a fixed number of divisor losses is used, and their epsilons may be allocated in advance.

## Arithmetic identities and the origin

Put H=(s²+q)/2 and K=(a-c)(a-d)(b-c)(b-d)≠0, so
    (sa-H)(sb-H)=K,     12A K=A s⁴+3A q²-4s(u-Bq-Cs).
These follow by expanding or using cd=ab-s(a+b)+H. The Newton identity
    2t=-6s ab+3(s²+q)(a+b)+2s³-3(s²+q)s
also follows from the positive and negative pair sums and products. Consequently gcd(s,q) divides 2t and hence 2u. No coprimality of the original roots has been imposed.

Define the integral polynomial J(S,Q)=A S⁴+3A Q²-4S(u-BQ-CS). Divide F by any factors it shares with J (including full multiplicities of these factors in F): since J(s,q)=12AK≠0 on any row under consideration, they cannot vanish there. If the remaining polynomial is constant there are no such rows. Otherwise take its primitive integral form; fixed-degree factor bounds keep the height polynomial in M. It is coprime to J in Q[S,Q], hence shares no geometric curve component with J. Therefore the common zeros over the algebraic closure form a bounded finite set by Bézout. For S=0 any such point has Q=0, since J(0,Q)=3A Q².

## Freeze one real endpoint, use a univariate integer divisor

Write L=2sa-s²-q = 2(sa-H), nonzero. For an indeterminate T put q_a(T)=2aT-T², f_a(T)=F(T,q_a(T)), j_a(T)=J(T,q_a(T)). At true S=s, q_a(s)≡q (mod |L|). Hence L divides f_a(s); it also divides j_a(s) since 12AK is a multiple of L. The latter assertion holds even at 2 since 12AK=6A L(sb-H) and H is integral.

For each common zero (S_0,Q_0) of F and J with S_0≠0, only the single a=(Q_0+S_0²)/(2S_0) can make it a common root of the two univariate polynomials. Remove this bounded set of a. Also remove any a for which F contains an entire parabola Q=2aS-S²-c for some constant c: distinct such (a,c) yield distinct irreducible components, so at most deg F choices need be removed. In particular f_a is not identically zero. Each exceptional true a costs O(n M^ε) actual rows by the two-slot divisor bound (fix any second root).

At a remaining a, the polynomials f_a,j_a have no common nonzero root. The root 0 of j_a is simple, because the linear coefficient of j_a(T) is -4u≠0. Their monic gcd is either 1 or T. In the first case the ordinary integral Sylvester adjugate gives U f_a+V j_a=R_a for a nonzero integer R_a of polynomial height. In the second apply the same to f_a/T,j_a/T to obtain U f_a+V j_a=R_a T, also of polynomial height. Both conclusions cover a constant polynomial after division. Consequently |L| divides R_a or R_a s. Since gcd(L,s)=gcd(s,q) divides 2u, in both cases
    |L| divides 2u R_a.
Even a curve through the moment-plane origin produces only this genuine divisor cost, not a free large conductor.

There are O(M^ε) signed choices for L. For each, the polynomial F(T,2aT-T²-L) is not identically zero by the excluded parabola case. Its boundedly many roots give s, then q, then t=(u-Bq-Cs)/A. The true fixed-vector bound finishes for this a. Summing over the original n physical endpoints and the bounded exceptional set proves the theorem.

## What changes for the scalar problem

A fixed-power heavy native scalar layer (more than n times a fixed power) cannot be accounted for by any subpower collection of bounded-degree polynomial-height curves in the true first-two-moment plane. For the eighth moment in any fixed 2+2 cut, after the first row is known arbitrarily, prescribing a bounded-degree moment-plane curve for the second row costs at most n M^ε times the total n⁴ first rows. A subpower number of such prescriptions and all finitely many native cuts may therefore be discarded at the n⁵ baseline. For example, on the actual u layer this pays any nonzero fixed-degree relation between the second row's s,q and the first full physical row, provided the relation specialized in the second-row variables is nonzero. Algebraic identities, polynomially many prescribed curves, heights superpolynomial in M without another argument, or an upper bound on the joint number of true resultant labels do not follow. Thus neither this escape theorem nor its Pell application proves the unrestricted eighth moment.

## Physical endpoint + two moment variables, with an exact boundary test

There is a sharper formulation. Let Ψ(X,S,Q) be any bounded-degree polynomial of polynomial height, and suppose that
    Ψ(X,X−W,X²−W²) is not identically zero on P(X)−P(W)=u.
Then at this nonzero u there are at most M^ε n literal rows satisfying Ψ(a,s,q)=0, with one fixed named positive slot a. A negative slot is handled by reversing signs. Here the curve P(X)−P(W)=u is geometrically irreducible in characteristic zero: a reducible plane cubic has a line, and after depressing P independently of X,W a line X=mW+b first forces m³=1, then b=0, then u=0; vertical or horizontal lines are impossible.

In the one-variable argument use f_a(T)=Ψ(a,T,2aT-T²). The identity
    j_a(T) = 4T [P(a)-P(a-T)-u]
shows directly that a common nonzero root makes (a,a−T) a point on the boundary curve where the restriction vanishes. By Bézout there are only boundedly many such a. For nonexceptional a, f_a cannot vanish identically, since P(a)-P(a-T)-u has nonzero roots over the algebraic closure. The same simple-root and divisor argument gives L|2uR_a. To finish without even an assumption on parabola components: exactly
    L = -2(b-c)(b-d).
Holding a and L fixed leaves divisor-many ordered differences g=b-c and h=b-d. Then P(a)+P(b)-P(b-g)-P(b-h)=u is a polynomial equation of degree three in b with leading coefficient -A≠0, so there are at most three actual b per gap choice. This proves the assertion. The boundary test is a sufficient condition for this stronger three-variable conclusion, not a claim of many true rows if the test fails.

For a curve F(S,Q) independent of X, the boundary F might vanish identically (e.g. remove common components with J as in the first proof). The full two-variable theorem above has no boundary restriction. The same fixed-a,L completion observation simplifies its last Bézout step as well. For two same-u rows and any polynomial relation between both true moment pairs, nonzero on the full product of the moment planes at each relevant u, pick a nonzero coefficient in the second block of variables. The first rows where this coefficient vanishes number at most n M^ε, and all other first rows impose a nonzero curve on the second row. Summing each failure against the remaining row choices and then over u costs M^ε n⁵. If a preselected polynomial also depends polynomially on u and identically specializes at finitely many u, each such whole scalar layer costs M^ε n⁴. No similar disposal of an identically specialized relation on every u is implied.

## Coefficient-free version from finite interpolation

The polynomial-height qualification on the two-variable test can be removed entirely. Given any nonzero complex polynomial F of degree ≤d and the actual integer points it captures, form their evaluation matrix on the N=(d+1)(d+2)/2 monomials. The matrix is integral and has rank <N. A maximal independent row set has at most N−1 points. Pick an invertible rank-sized column minor; use one free column and Cramer's rule (or the constant basis when rank is zero) to construct a nonzero integer kernel vector. It vanishes on every captured point and its coefficients are at most M^{O_d(1)} by the bounds |s|=O(M), |q|=O(M²). The new curve might capture extra points, which is harmless for this upper bound. Thus every complex bounded-degree curve, even if chosen adversarially after observing the full layer, contains at most n M^ε genuine rows. For the mixed Ψ(a,s,q) test, use all the small-height rational basis vectors from the pivot minor and one per free column. If the original complex kernel vector has nonzero restriction to the boundary curve, at least one basis vector does too by linearity. The mixed bound is therefore coefficient-free under its stated geometric nonidentity test.

A modest increasing-degree refinement for the moment plane is also valid. For 1≤d≤log log(3M) the minor bound is M^{O(d³)} by Hadamard. Removing factors common with the degree-four J incurs only O(d²) extra in the logarithmic height in addition to log H(F): substitute (S,Q)=(T^{d+1},T) so no monomials in either factor coalesce, then use the univariate factor coefficient bound 2^{O(d²)} times the Euclidean norm of the encoded polynomial (Gauss for primitive factors). The exceptional-a count is O(d) by Bézout, and j_a has degree four and fixed polynomial height. In the Sylvester determinant there are ≤4 rows from f_a, whose height remains M^{O(d³)} after substitution, and O(d) rows from j_a, so |2uR_a|≤M^{O(d³)}. The uniform integer divisor estimate τ(m)≤exp(O(log(3m)/log log(9m))) gives at most exp(O(d³ log(3M)/log log(9M))) possibilities for L. Applying the fixed-a,L completion from the preceding section incurs only M^{o(1)} extra, uniformly in d. Consequently d³=o(log log M) still permits the bound n M^{o(1)} (with the fixed cubic P). In particular an excessive layer has an actual evaluation matrix of full rank through these degrees, not merely an ambient generic-rank statement.

# Flat posterior obstruction for an all-colour lock

This is an **abstract score-incidence** construction, not a common root set and not an example for a fixed cubic. It tests only the numerical inference from positive mixed mass, labelwise residue spread, and collision entropy. It cannot test a new cubic identity, a constraint on a jointly generated genuine Fourier phase, or a stronger estimate after conditioning on all real roots.

Take a large parameter n and fixed exponents a,b,c,δ with
     
    P≈n^a, Q≈n^b, S≈n^c, b+c>1, a+b+c<1+δ,
    min(b,c)>0, max(a,b,c)<1, 0<δ<1.

Use distinct actual integer primes in the three ranges, taking full-order bands (logarithms in their cardinalities are harmless), and denote their cardinalities by P₀,Q₀,S₀. Choose D₀≈n^(3−δ)/P₀. For each p label use a disjoint consecutive integer interval containing D₀ consecutive multiples of p, and let these actual integers be its exact levels d. The chosen values are positive and of polynomial height. No level is duplicated across p, and p always divides d. For each (p,d) set the outer multiplicity R(d)≈n^(1+δ). For each (q,s) with q,s not dividing d, allocate
     
    k≈n^(1+δ)/(P Q₀ S₀)
     
formal records of colour (q,s); other cells are empty. The positive exponent 1+δ−a−b−c allows integer rounding without changing any comparisons. Finally let K_{pqs,d} be these multiplicities. Excluding q,s dividing d costs o(1) of all cells: for each p,q,s, the proportion of d excluded is O(1/q+1/s+1/D₀). The raw/mixed/full lock budgets are consequently (up to fixed constants and the stated logarithms)
     
    T=Σ_d R(d)² ≍n^(5+δ),                    Σ_d R(d)≍n⁴,
    Σ_(p,q,s,d) K_{pqs,d} ≍ n⁴/P,
    H=Σ_(p,q,s,d) R(d)K_{pqs,d} ≍ T/P,
    Σ_(p,d) (Σ_(q,s) K_{pqs,d})² ≍ T/P²,
    Σ_(p,q,d) (Σ_s K_{pqs,d})² ≍ T/(P² Q₀),
    Σ_(p,q,s,d)K_{pqs,d}² ≍ T/(P² Q₀ S₀).

Thus every possible label loss in the norm is attained. At any fixed q, the mixed weight N_q(t) in one outer residue t=d mod q is at most O(1/q) of total m_q=Σ_tN_q(t): for each p the sequence d modulo q is periodic and equally distributed up to one, and D₀≫q. The same holds at the s end. Consequently
     
    Σ_q max_t N_q(t)≪H/Q,
    Σ_q [m_q/H]·[Σ_t N_q(t)²/m_q²]≪1/Q.

That is nearly the strongest possible marginal/conditional collision bound, rather than just the available small power.

**It can realize formal literal score congruences, too.** Allow a weighted record to carry a uniform distribution on auxiliary score coordinates, keeping its original total weight k. For a fixed p,d,q,s, the four inner integer scores A,B,C,D are arranged to satisfy
     
    A+B−C−D=d, 
    p|(A−C), (B−D),     q|(A−D),      s|(B−C).
     
In modulus pqs choose uniformly among assignments satisfying these constraints and the exact-level equation reduced modulo each prime. The space is nonempty by CRT because at p, p|d; at q and s the two constraints are independent. Then lift the first three coordinates to integers representing the chosen residue and solve exactly for the fourth, keeping polynomial height. If desired shift all four by a common big constant to make them positive and add differing multiples of pqs to the first three coordinates to avoid zero or equal actual integer scores and zero actual chord values. Outer coordinates, with multiplicity R(d), carry independent uniform assignments modulo q (or modulo pqs), subject only to their four-term sum equalling d, followed by the same exact lifting. At this stage the coordinates are assigned integer scores, not evidence of cubic values or even a common domain with n roots; the outer auxiliary residue distribution can be treated as independent uniform coordinates for each finite test rather than a common outer array modulo the product of all primes. The exact positive weight on the structural label array is unchanged.

For a fixed q and s, before freezing the d residue, the joint eight-coordinate score distribution modulo q is uniform on
     
    overall balanced sum = 0,  designated inner chord = 0,
     
except that the distribution of the outer total d mod q has mass O(1/q) in each permitted residue, with zero depending on the omitted d divisibility. This follows because for each d the affine fibre of that space is sampled uniformly and all its q fibres have equal size. Thus the actual probability measure has bounded density relative to uniform on the two-constraint eight-coordinate plane. In the moving-prime two-form test, let the original sign vector be fixed and write the two extra functionals using the per-slot coefficient points. The no-line-of-mass-eight condition alone implies their two linear rows are independent modulo the fixed overall balanced sum: an affine relation on all coefficient points would otherwise put them all on one line. On the two-constraint space their restricted rank is at least one, since the designated chord supplies only one further annihilating functional beyond the fixed sum. Any centers then have probability O(1/q), even allowing arbitrary per-q centers and coefficients. This holds for every test simultaneously at the level of the weighted posterior. Thus adding all the original transverse two-form average inequalities still does not improve the flat full-colour lock in this abstract model.

**Scope of additional tags.** An independent phase tag or an arbitrary tag generated solely from the known level and already observed residue can be appended at no entropy cost to the underlying label array: the test works on the same marginal and does not imply increased colour collision at an exact level. This does not model a phase tag whose construction uses the genuinely shared sparse cubic Fourier polynomial, with an additional lower/upper inequality tying the phase samples to true post-lock roots. A proof needs such an extra constraint or arithmetic input depending jointly on the two real blocks. No noncubic assigned-score array is a counterexample to that proof or to the original target.

**Maximal low-order sign bias is compatible with the same exponents.** Take the q band odd, and for each q keep only cells with d a nonzero quadratic residue modulo q. At fixed p,q, the consecutive multiples of p still give a proportion 1/2+o(1) of all levels satisfying this condition, and at fixed p,q,s the extra s-unit condition removes o(1). Therefore raw, mixed, and fully locked counts still have the displayed orders. The partial lock sums have exactly the same powers as well: their lower bounds follow from the preserved first moments by Cauchy, and their upper bounds follow from the former flat cell cap. Per-q residues and every rank-two detector are still dominated by a constant times the same uniform modular distribution, while at every q and under the actual abstract posterior the specified Legendre character of the outer total is identically +1. The sample did not use a full joint sparse Fourier polynomial; it proves a limitation of positive tests, not a genuine signed counterexample.

## Native asymmetric-prime optimization

This is separate from the model. For the literal original signed-character upper already proved on a fixed input, write q≈n^(1/2+β), s≈n^(1/2+β'), P=n^a. In the existing both-open inverse the strict constraints include β+β'>0, a+β+β'<δ, and β,β'<δ/2, even if one permits β'<0. After paying the specified character's √q factor and comparing to the true mixed lower E/P, the dominant upper exponent is
     
    a + 1/4 − δ/2 − β/2 + e,
     
with e>0 arbitrarily small. The other two exponents from the one- and two-zero ghost sectors are (a−1/4+β/2−δ/2) and (a−1/4+3β/2−δ). Thus the first inequality requires δ+β>1/2+2a+2e. Subject to β<δ/2 its infimum δ-threshold is exactly 1/3. Above 1/3 take β close enough to δ/2, β' sufficiently small (either sign if desired), then a,e small; the other two inequalities hold with strict margin. At or below 1/3 no possible asymmetry in the stated inverse can meet the first inequality. The cap β<δ/2 comes from the genuine x=x' inner repeat: q becomes an arbitrary label while the surviving d is a two-root difference with p and s both attached. The present bound for that entire repeated family is (O(M^η(n² Q/P)sqrt E)), as obtained by (n/P) Q times the true sixth moment, so it is negligible at E/P only for Q<n^((1+δ)/2) with a strict margin. Shortening the list of q labels by a factor also shortens the positive lower by the same factor, absent a new joint phase/label lower. This optimization does not establish an obstruction for every possible signed technique.

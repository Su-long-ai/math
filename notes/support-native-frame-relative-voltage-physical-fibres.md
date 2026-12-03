# Physical common targets in the joint native frame: a uniform 84 on branch-disjoint potentials

This is a statement about an actual shared-character agreement graph, not a new four-character tag. Use the live frame and reciprocal point-line coordinates of [the native Mellin lemma](support-true-native-mellin-frame-point-line-incidence.md). For two lines of reasoning below the **same** physical vertices are retained; there is no independent reassignment of roots.

**Claim.** Work in characteristic zero or p>720 at a native residue-injective scale, on the nonzero, nonparallel, nondegenerate ordering chart, with depressed P(t)=t³+κt (common additive constants drop out). Fix a live reference (i0,d0) for the joint TT* additive-relative and native-multiplicative rectangle. If different agreeing source-potential points i1,i2 have a shared extra target, its ordered potentials (A,B) are uniquely determined by the two original Mellin agreements. If A and B are nonzero and their following two branch-square sets are disjoint, at most 84 ordered physical residue targets can occur:

    S(A) = {(A+2κ)^3/27, A(A+6κ)^2/54},   S(A) ∩ S(B) = ∅.

Residue injectivity on actual root support transfers this to physical targets for one fixed ordering. To pin the potentials requires TWO incidences in an actual physical frame, not two independent Mellin characters on a single plain S4 rectangle. Only ONE of their original additive relative constraints is subsequently needed. The number of eligible source pairs sharing any extra live target, and the native lower bound, are not estimated here.

**True ordered curve.** With the ordering of the two chords (x,y),(z,w), the equality of native scores is
P(x)+P(w)=P(y)+P(z)=D. Ordered physical potentials are A=3(x²+w²), B=3(y²+z²); subtract the common shift if φ includes it. On the smooth projective conic E_A of (x,w), let s=x+w. Then

    (x−w)² = 2A/3−s²,      D = s(A+2κ−s²)/2.

The smooth conic has two simple points at infinity and D has a pole of order 3 at each. This gives a finite degree-six cover of the D-line. The finite branch values arise from the cubic critical equation 3s²=A+2κ or the double-cover critical equation s²=2A/3, giving exactly the two displayed possible squares (containment suffices even when some collide). Similarly for E_B, using coordinates (y,z). The two Galois closures have degrees dividing 6!, hence are tame in the stated characteristics. Their intersection is a tame Galois extension geometrically unramified off ∞. By Riemann–Hurwitz such an extension of the projective line over the algebraic closure is trivial. Thus the two function fields are geometrically linearly disjoint and the genuine fixed-(A,B) fibre product over D is irreducible. More explicitly the finite conic maps are flat; all components dominate the base, so no vertical components are hidden. The reduced affine target curve has degree ≤2·2·3=12.

**One real relative voltage, not two absolute voltages.** Write for target
u=(x+y)/2, v=(z+w)/2, r=x−y, t=z−w, h=P(x)−P(y); for source i use its fixed two midpoints m_i,n_i, gaps j_i,s_i and score g_i. The exact observed native gauge is

    H_i=(g_i−h) [(u−m_i)/(j_i−r)−(v−n_i)/(s_i−t)].

On an agreeing target, H_i−H_i0 equals its value at the reference target. Take i distinct in physical residues from i0 (the two different nonzero agreeing points each meet this condition). We show this difference is nonconstant on the *entire* irreducible curve by testing its poles.

Over D=∞ take opposite isotropic branches w/x=ρ, z/y=−ρ to leading order, ρ²=−1, and write y/x=λ. Matching the leading D coefficient gives λ³=(1−ρ)/(1+ρ)=−ρ. Both choices of ρ and all three cube roots per ρ occur: at each pair of the conic points over ∞ their tame local degree-three maps have three local branches in the fibre product. There is no assertion that these branches are rational over the ground field. In normalization x has pole order one on each. The six λ satisfy λ⁶=−1, in particular λ≠±1 and 1−λ³≠0.

Use Δ for source i minus source i0 in its actual coordinates (x_i,y_i,z_i,w_i) and derived midpoints/gaps. The order-two coefficient of H_i−H_i0, in powers of x, is −(1−λ³) times

    L= Δm/(1−λ) − (1+λ)Δj/[2(1−λ)²]
       +Δn/[ρ(1+λ)] + (1−λ)Δs/[2ρ(1+λ)²].

Indeed the baseline rational bracket is bounded, so the source score difference contributes no term of that order. Expanding the difference of the two brackets first cancels all common target-only corrections. Multiplying L by ρ(1−λ)²(1+λ)² gives exactly

    N(λ)=−λ³(1+λ)²(Δy−λΔx)+(1−λ)²(Δz+λΔw).

If N vanishes at all six λ it vanishes modulo λ⁶+1. Its λ and λ² coefficients give Δw−2Δz=Δz−2Δw=0; its λ⁴ and λ⁵ coefficients give Δx−2Δy=2Δx−Δy=0. Thus all four physical coordinates agree in residue, contrary to assumption. On at least one branch the actual voltage difference has a pole of order two. Consequently every value of this true relative voltage cuts the curve properly. After clearing its four linear denominators the level polynomial has degree ≤7 (each individual voltage has numerator degree ≤5 and denominator degree ≤2). Bézout gives the claimed 84 even for nongeneric level values. We only count the live chart; poles or cleared base points cannot enlarge this bound.

**What is left.** For each fixed A≠0 there are at most 12 nonzero B from an overlap S(A)∩S(B), since each of the four tests is cubic in B. This is not by itself a weight payment: A is not fixed globally, B=0 and A=0 need their own treatment, and a physical pair can genuinely have the frame's potential on the removed charts. Even the proved 84 common-target codegree is not a second character moment, an excess lower bound, or the scalar n⁵ theorem. Compare [the complementary fixed native score-shift result](support-c01-relative-rank-fixed-native-score-shift.md) if a score-shift localization is really present. Exact finite-field regression independently checks the physical cross-ratio and the full six-branch source coefficient; neither replaces the geometric proof.
The branch-overlap hypothesis is removed at inert native primes, up to finitely many individual coordinate slices, in [the continuation](support-native-inert-all-potential-fibres-including-equality.md). [Executable regression](../experiments/check_true_native_frame_voltage_pole.js).

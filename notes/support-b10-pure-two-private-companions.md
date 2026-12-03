# Two private companions determine a pure-cubic hidden lower line at divisor cost

**Scope.** On the original preoriented common-top/common-hub B10 supplier, for the pure cube and critical height (M=n^{2+o(1)}), the total mass of paths admitting a polynomial-sized cell on **two actual lower lines** with both switched classes of absolute size (J≤K^{2-γ}) is negligible at fixed excess. Here (K) is the population of the actual cell, not the number of different affine lines or the size of an ambient variety. The result needs neither a preselected list of directions nor a restriction on which of the two lines is steeper. This pays the shallow-pitch two-short-class line alternative of the [actual all-gcd flagged extraction](support-b10-all-gcd-anchor-inverse.md) when its original menu/extraction exponents give the indicated relation to the final cell size. The much smaller menu required by its multiquadratic geometric step is still required when invoking that extraction. General excess need not have either short class. The unrestricted theorem is OPEN.

## Recover a hidden physical line from two true third-score chords

Use the precise true upper/lower roles and top orientation of [the global two-line crossover](support-b10-global-two-line-crossover.md). On one hidden column fix its actual base row ((x,y)), a priori unknown. Its other two rows are ((x+a u,y+b u)) and ((x+a v,y+b v)) with primitive direction ((a,b)), nonzero unequal signed integer steps (u,v). Zero slope cannot support polynomially many true rows by fixed-slot multiplicity. The case (a=b) is already paid by the fixed-gap decoder. Write
```
 A=a³−b³≠0,  B=3(a²x−b²y),  C=3(ax²−by²),  P(s)=A s²+B s+C.
 d1=u P(u), d2=v P(v).
```
The signed (d_i) are the actual nonzero third-score chords from this same base to its two companions. They are known on exposing the three hub-column roots (z_0,z_1,z_2), in one consistent orientation, independently of the unknown hub. Thus (u∣d_1,v∣d_2): enumerate divisor-many signed pairs. Compute (W,Z) from (P(u)=W+Zu, P(v)=W+Zv). On any realizable pair they are integers with (Z=B+A(u+v)), (W=C-Auv). Let (g=u²-uv+v²>0, F=2Z(u+v)+3W). Put (D=sf(-ab)), signed squarefree, so (-ab=Dw²). Then
```
 g A²−FA+Z²=B²−3AC=9ab(ay−bx)²=−D H²,   H=3w(ay−bx).
 (2g A−F)²+4gD H²=Δ,  Δ=F²−4gZ²=3[4P(u)P(v)−W²].
```
When Δ≠0 each fixed D therefore gives divisor-many (A,H) by the [uniform nonzero quadratic norm estimate](support-projected-gap-squareclass-two-norms.md) at polynomial heights; signed indefinite and split cases are included. For every (A≠0), (a-b∣A); fixing its signed divisor fixes the quadratic determining (a,b), so the directions too cost only divisor-many. Recover (B,C) from the interpolation equations. The linear equation in (x,y) from (B), and the quadratic from (C), meet in at most two solutions: substituting for (y) makes the quadratic coefficient (a(1-a³/b³)≠0). Fixing the base and direction then restores all three hidden pairs.

For each genuine base and first companion, at most two further parameter values have Δ=0. Indeed the identity (4P(u)P(v)=(C-Auv)^2) is quadratic in variable (v) and cannot be identically true when (A,u,P(u)≠0). If (C≠0), comparison of constant, linear and quadratic terms would imply (P(u)=C/4, B=-2Au, C=Au²), hence (P(u)=0). If (C=0), the linear coefficient forces (B=0) and the quadratic coefficients give (4Au²=Au²), also impossible. A fixed (v) fixes hidden slots, hence represents only divisor-many actual rows. Excluding nonprivate mates or nonprivate pairs of mates also loses only divisor-many choices per previously selected row, by the actual one-slot fan bound. It follows that each original eligible base possesses (gg K²) ordered admissible witness pairs, **inside the same cell**, when (K) is a positive power. If a base has several cells one may select one; the decoder need not reconstruct a cell identifier.

## Count both private companions jointly on the original budget

The first two exposed-column pairs with their actual (z_0,z_1) cost at most the full (E_6): they are genuine sextuples satisfying one common nonzero signed difference. These two pairs determine their primitive line direction ((a_2,b_2)), up to sign, and the constant (C_2) of the ternary equation (G_2(s)=ε z^3+C_2); use the first pair as integer parameter origin. Write (P_2=max(|a_2|,|b_2|)). No hub or top is needed to identify this plane curve. The number of possible third exposed pairs together with (z_2) is
```
 M^o(1) (1+M/P2)^(1/3).
```
Indeed (z³=ε(G_2(s)-C_2)) is irreducible over (ℚ(s)): a rational root would be an affine polynomial, and its cubed leading coefficient would be (±(a_2³-b_2³)), impossible by exponent-three Fermat since (a_2b_2(a_2-b_2)≠0). Gauss's lemma gives irreducibility over (ℚ). In [Chow–Dietmann, *Towards van der Waerden’s conjecture*, Theorem 2.2](https://pure.royalholloway.ac.uk/ws/files/46856877/TowardsVanDerWaerden.pdf#page=6) take the true parameter width (B_1≪1+M/P_2), (B_2≍M); the (z³) monomial gives (T≥B_2^3). This theorem only requires irreducibility over (ℚ), not geometric irreducibility. Thus the stated bound is uniform for all the exposed pairs, including singular curves.

At fixed (d_1,d_2) the first section costs (J M^{o(1)}) for the hidden three rows. Recover the common hub in at most (n) ways and the top in at most (2U M^{o(1)}) by [preorientation](support-max-level-two-moving-line-transfer.md). All attached old prime labels divide the original nonzero differences; directions, mounts and signs have bounded choices. Divide by the (gg K²) actual witnesses per original base and compare against (U E_8). With (E_8=n^{5+δ+o(1)}), (E_6≤n^{1+o(1)}√E₈), the ratio for a dyadic (P_2) is at most
```
 M^o(1) J (1+M/P2)^(1/3) n^(−1/2−δ/2)/K².                 (1)
```

For the other side of the split, the number of primitive directions of height (le P_2) with (|sf(-a_2b_2)|≤J) is (M^{o(1)}P_2√ J). In fact for a fixed absolute class (d), split (d=d_1'd_2') along the coprime directions; writing their magnitudes as (d_i') times squares gives (O(P_2/√ d)) choices for each split. Sum over (d≤J), with divisor loss. In the one-partner argument of [the global crossover](support-b10-global-two-line-crossover.md) **hide this small-direction column** and expose the opposite full pair + third chord for (E_6); this interchange is legal since both are actual lower columns. Its zero-norm configurations have total B10 cost (M^{o(1)}n^4). Thus the small-direction path fraction is
```
 M^o(1) [n^(−δ)/K + P2 sqrt(J) n^(−1/2−δ/2)/K].
```
Choose a fixed (0<ξ<δ/2). This is power-small for (P_2≤K n^{1/2+δ/2-ξ}/√ J). Above that cutoff (1) at (M=n^{2+o(1)}) is at most
```
 n^o(1) J^(7/6) K^(−7/3) n^(−2δ/3+ξ/3).
```
We used (P_2≪M), which follows from two genuine actual rows. These bounds are power-small for the stated (J≤K^{2-γ}) (even (J≤K^{2+o(1)}) at fixed excess). The dyadic subdivisions cost only subpower. Do not use (K²) for a list of unrelated cells with one partner each, or infer the class bound from two arbitrary lines. For nonpure (f(x)=x³+κ x) the decoder contains the additional term (-3κ A(a-b)); dropping it would be incorrect.

[Exact BigInt regression](../experiments/check_support_pure_b10_two_companions.js): includes three actual ternary triples on the same level (-79444) with nine distinct positive roots, both ordered physical third chords, signed norm/discriminant checks and the nonpure correction sign. It checks the identities and fixture, not the asymptotic theorem.

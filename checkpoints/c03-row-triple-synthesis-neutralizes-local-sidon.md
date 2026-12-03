# C03 checkpoint 55 — fixed-row-triple Sidon gain is exactly neutralized by coherent row-pair synthesis

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED integration/exponent obstruction for the newest same-frequency two-port Sidon theorem. Scalar eighth remains OPEN at a genuine cross-row placement theorem.

C02 now proves a very strong local statement on one fixed original row triple:

- one genuine additive voltage frequency;
- one genuine B09 multiplicative character;
- the same spectral pair on both physical ports;
- a universal weighted Sidon map with fibre constant at most \(5\);
- local factor
  \[
  \boxed{
  \frac{\min(G,H)\min(G,K)}{p^2}
  }
  \tag{1}
  \]
  on a dyadic center/outer row triple
  \[
  N_g\asymp G,\qquad N_h\asymp H,\qquad N_k\asymp K.
  \]

This is fully compatible with the physical two-port kernel and is stronger than applying the one-port Plancherel theorem twice.

However, (1) is **not yet a global scalar saving**.

The original scalar operator coherently sums the distinct outer row labels. If one synthesizes the fixed-row-triple estimates by Cauchy or triangle inequality, the number of row pairs can exactly cancel the entire \(p^{-2}\) local gain.

This checkpoint records the sharp dyadic obstruction and identifies the only legitimate successor: a cross-row Bessel / large-sieve placement theorem.

## 1. Dyadic row budget

The original first-prime rows satisfy
\[
\sum_g N_g=n^2.
\tag{2}
\]

On one dyadic block
\[
N_g\asymp R,
\]
the number of active rows is therefore at most
\[
\boxed{
M_R\le n^2/R.
}
\tag{3}
\]

This is sharp at the bookkeeping level.

## 2. Symmetric row triple

Consider the hardest symmetric block
\[
G\asymp H\asymp K\asymp R.
\]

C02's same-frequency two-port theorem supplies the local spectral factor
\[
\boxed{
\eta_R
\asymp
\frac{R^2}{p^2}.
}
\tag{4}
\]

At the critical first-prime scale
\[
p=n^{2+o(1)},
\]
\[
\eta_R
=
\frac{R^2}{n^{4+o(1)}}.
\tag{5}
\]

Fix one center row \(g\).

The two outer ports may use
\[
M_R^2
\]
ordered row pairs
\[
(h,k).
\]

If those row-pair blocks are not orthogonal in the final scalar boundary space, Cauchy gives the sharp synthesis cost
\[
\boxed{
M_R^2
\le
\frac{n^4}{R^2}.
}
\tag{6}
\]

Multiplying (5) and (6),
\[
\boxed{
M_R^2\eta_R
\le
1\cdot n^{o(1)}.
}
\tag{7}
\]

Thus the complete local \(p^{-2}\) factor can disappear under coherent outer-row synthesis.

No exponent saving remains.

## 3. This is not a fake worst case

The obstruction is exactly the one already isolated by A01.

For one row \(g\), A01's dual-hyperbola transform is
\[
L_g(\gamma,r,s).
\]

The global three-code transform contains
\[
\boxed{
\sum_g
\frac{e_p(\gamma g)}{N_g}
L_g(\gamma,r,s)L_g(\gamma,s,r).
}
\tag{8}
\]

A01 proves every fixed row is already at optimal hyperbola scale. The only remaining harmonic obstruction is coherent summation over distinct \(g\).

The scalar zero-score projection selects
\[
\gamma=0
\]
in the switching coordinate. Hence the phase
\[
e_p(\gamma g)
\]
cannot simply be invoked as row orthogonality at the final scalar point.

Therefore treating the deterministic row labels as an external direct-sum coordinate would change the scalar object.

## 4. Abstract sharpness model

The loss in (7) is not an artefact of the inequality.

Let there be
\[
M=M_R
\]
outer rows on each port.

For every pair
\[
(h,k)
\]
let the fixed-row-triple spectral block be the same rank-one boundary vector
\[
v.
\]

Scale each block so that its local squared norm equals
\[
\eta_R.
\]

Then every individual row triple satisfies the C02 local theorem.

But after coherent scalar synthesis,
\[
\left\|
\sum_{h,k}
\sqrt{\eta_R}\,v
\right\|^2
=
M^4\eta_R\|v\|^2,
\]
whereas the orthogonal/direct-sum value would be only
\[
M^2\eta_R\|v\|^2.
\]

Cauchy precisely allows the factor
\[
M^2.
\]

With
\[
M^2\eta_R\asymp1,
\]
the local spectral saving is completely neutralized at the synthesis step.

Thus no theorem stated only “for each fixed \((g,h,k)\)” can close the global scalar without additional row decorrelation.

## 5. Relation to the new state-retained \(p^{-1}\) walk delocalization

C01/C02 also prove
\[
\sum_{r,a,b,Z,Q}
\mu_{r,a,b}(Z,Q)^2
\ll
p^{-1+o(1)}
\mathcal P_t^2
\tag{9}
\]
on the near-uniform \(J_t\) branch.

This is a genuine theorem on the correctly typed walk atoms.

But it deliberately retains
\[
(r,a,b)
\]
as Hilbert coordinates.

The scalar two-port matrix contracts the center state and then forms the boundary matrix. Forgetting
\[
r
\]
or the row triple before (9) acts can recreate the same coherent synthesis phenomenon as (7).

Therefore (9) also requires a nontrivial intertwining statement; it cannot simply be multiplied into an already-derived scalar upper as a free extra \(p^{-1}\).

## 6. What a sufficient cross-row theorem must look like

A successful placement must control the row-pair synthesis **before** the final scalar contraction.

One sufficient Hilbert-valued form is:

for fixed center row \(g\), one exact level and one physical \((\xi,\chi)\),
\[
\boxed{
\left\|
\sum_{h,k}
\mathcal B_{g,h,k}^{\xi,\chi}
\right\|_{\mathcal H}^2
\ll
M^{o(1)}
\sum_{h,k}
\left\|
\mathcal B_{g,h,k}^{\xi,\chi}
\right\|_{\mathcal H}^2,
}
\tag{10}
\]
with

- the true reciprocal row factors left inside each block;
- the full center record retained;
- exact level / lift / code labels retained as Hilbert coordinates;
- no absolute-value sum over \(h,k\).

A weaker averaged version over
\[
(\xi,\chi)
\]
would also suffice if it preserves the same \(p^{-2}\) local factor from C02.

Equation (10) is a genuine cross-row Bessel theorem. It is not a bookkeeping identity.

## 7. Existing inputs which can potentially prove (10)

The repository already supplies several pieces with the correct typing:

1. **A01 mutual-Sidon derivative-potential rows**
   \[
   \sum_d r_{g,h}(d)^2
   \ll N_gN_h.
   \]
   Thus no row pair has a hidden repeated potential-difference reservoir.

2. **A01 pair-gap collision budget**
   almost every exact
   \[
   (t,j,j')
   \]
   cell has subpower multiplicity.

3. **A01 endpoint-transition chirp frame**
   distinct endpoint gaps form a bounded complete-field quadratic-chirp frame.

4. **C02 same-frequency two-port Sidon**
   after the row triple is frozen, the physical voltage/Jacobi map is already optimally controlled.

The missing step is to combine 1--3 with 4 without erasing the row labels by absolute values.

## 8. Verdict

**PROVED locally:** the C02 same-frequency two-port map has the desired \(p^{-2}\) spectral scale.

**REFUTED as automatic:** deterministic original row labels make those blocks a direct sum in the scalar output.

**SHARP DYADIC LOSS:**
\[
\left(\frac{n^2}{R}\right)^2
\frac{R^2}{p^2}
=
1
\]
at
\[
p\asymp n^2.
\]

**EXACT LIVE TARGET:** cross-row Bessel/large-sieve placement of the fixed-row-triple two-port blocks.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.

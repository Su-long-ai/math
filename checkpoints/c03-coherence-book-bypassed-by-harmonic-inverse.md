# C03 checkpoint 91 — the difference-state coherence-book obstruction is bypassed by the harmonic-row inverse

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED dependency reduction. The four-state difference-state copy map remains a valid alternative route, but it is no longer a necessary C03 bottleneck.

C08 has correctly isolated a genuine operator-scope obstruction:
the fixed-row-pair diagonal theorem and the two-state cross-row Schur theorem
cannot be tensored through
\[
f\longmapsto f*\widetilde f
\]
for free.  C01/C02 likewise extract a polynomial row-pair coherence book from
a cross-row synthesis excess.

Those statements remain correct.

However, checkpoint 89 acts **one step earlier**, directly on the exact
centered native variance
\[
\mathcal Q_{\rm np}
=
\sum_\tau\sum_{c\ne0}
|N_{\tau,c}-\bar N_\tau|^2
\]
at one fixed \((p,t)\), before any row-pair coherence inverse or
vertex-to-difference factorization is attempted.

Because checkpoint 85 applies to *every* exact pair-score plane pair
\((C,D)\), not only to broad planes, checkpoint 89 proves:

> for every fixed \(\delta>0\),
> \[
> \mathcal Q_{\rm np}\ge n^{-2+\delta-o(1)}
> \]
> implies
> \[
> H_p(t)\ge n^{\delta/2-o(1)}.
> \]

Thus every fixed-power failure of the exact scalar nonprincipal block is
already routed to the existing same-level harmonic-row inverse.

Consequently the unresolved difference-state copy map is **not a logical
prerequisite** for the C03 contradiction route.  It is an alternative
analytic route which may still yield a cleaner direct bound, but a proof may
legitimately bypass it and continue on the harmonic-row cycle/theta branch.

## 1. Exact proof-order comparison

The difference-state route starts from the row decomposition
\[
N_{\tau,c}
=
\sum_{g,h}N_{\tau,c}^{g,h}
\]
and tries to control the coherent synthesis by:

1. fixed-row-pair diagonal energy;
2. row-pair coherence-book inverse;
3. one physical character;
4. a record-to-difference operator factorization.

The first non-isometric arrow is the fourth-state map
\[
f\mapsto f*\widetilde f.
\]

Checkpoint 89 instead starts from the already-synthesized scalar
\[
N_{\tau,c}
\]
and decomposes only by the deterministic alternate pair-score planes
\[
C,\qquad D=C+\tau.
\]

Checkpoint 85 gives, for every such pair,
\[
I_{C,D}(c)
\ll
\frac{M^{o(1)}}{n^2}
\min(\mu_CH_D,\mu_DH_C).
\]

The coherent sum over \(C\) is then performed *before squaring*.
No row-pair or difference-state label is declared orthogonal.

Therefore the conclusion
\[
\mathcal Q_{\rm np}^{\rm light}
\ll
M^{o(1)}Ln^{-2}
\]
is a theorem about the same scalar quantity which the coherence-book route
tries to bound.

## 2. Fixed-power failure necessarily enters the harmonic branch

Take
\[
L=n^{\delta/2}.
\]

If
\[
\mathcal Q_{\rm np}
\ge
n^{-2+\delta-o(1)},
\]
checkpoint 89 shows that a fixed-power part of the centered variance is
supported on plane pairs satisfying
\[
H_C,H_D>L.
\]

Hence
\[
H_p(t)
\ge
\max(H_C,H_D)
\ge
n^{\delta/2-o(1)}.
\]

No statement about the row-pair Gram matrix is needed.

## 3. Existing same-level continuation

Checkpoints 43--45 already give the correctly typed continuation:

\[
\boxed{
\text{power-large harmonic row load}
\Longrightarrow
\text{same-level superlinear distinct-row physical graph}
\Longrightarrow
\text{root-private polynomial-arm theta}.
}
\]

The same fixed exact level retains:

- the genuine first prime;
- the endpoint-disjoint/shared-root-light provenance;
- primitive determinant and lifted-shift labels;
- the A05/B03 bounded conflict palette;
- the full augmented path code.

So the harmonic inverse does not lose the scalar-selected level.

## 4. Role of checkpoints 87--90

The recent recoupling work is still useful:

- CP87 identifies the false separable phase shortcut;
- CP88 gives a legal native potential-axis forward Bessel;
- CP90 closes C01's exact normalized-axis recoupling fibre.

These may ultimately yield a direct difference-state proof.

But they are no longer needed merely to escape the row-pair synthesis
obstruction: CP89 already supplies the structural escape.

## 5. Updated C03 frontier

**NOT A REQUIRED BOTTLENECK**

- tensoring the two-state Schur theorem through
  \(f*\widetilde f\);
- closing the row-pair coherence book directly;
- finding a vertex gauge from \(W_\square\) to B09 quotient holonomy.

**REQUIRED STRUCTURAL FRONTIER**

On the same exact level selected by the scalar failure, exploit the
non-coboundary arithmetic of the polynomial-arm / native alternating
three-edge theta forced by the harmonic-row branch.

The strongest current downstream input is C08 checkpoint 38:

> a germ-rainbow theta contains a polynomial subtheta whose anchored
> relative returns all have one common first nonzero Laurent order
> \(2\le m\le17\) and pairwise distinct nonzero coefficient \(\Delta_m\).

The next C03 work should therefore target that fixed-order return fan, not
the already-bypassed difference-state synthesis.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.

# General private necklaces: row-weight-preserving edge-disjoint packing of true induced private necklaces

**Branch:** \`research/main-general-induced-necklace-code-budget\`  
**Date:** 2026-12-04  
**Status:** PROVED **geometric/edge-(L^1) packing only**; **not** a cycle-moment-preserving replacement. The selected cycles remain induced in full original (Gamma_t), endpoint-private, and retain translated rosters/holes, but main commit `b9466349b285600937c5234ea402cdbbc2f77766` shows an edge-disjoint family can carry only a fixed-power-small fraction of the multiplicative weighted (2k)-cycle moment.

This closes the provenance gap in the global chain-primary copy/trace argument:
the global packing can be made from the **same true private induced necklaces**
used by the code-budget branch, rather than from generic closed physical
cycles.

The only extra observation is that the private induced-cycle theorem may be
reapplied after deleting previously selected working edges.  Its ambient
sparsity input belongs to the fixed full graph \(\Gamma_t\), while its
witness-conflict bounds are edge-local and are unchanged by deletion.

## 1. Fixed hard scalar and dyadic row-weight block

Work on one typical hard scalar \(t\) in the paid-short-\(C_4\) branch of
\`support-few-rectangles-private-long-induced-necklaces.md\`.

Let \(G\) be the prepared working graph after:

- the bank-first globally root-injective physical restriction;
- the original vertex deletions;
- anchor/witness role colouring;
- one chosen genuine four-score-distinct witness for every working edge;
- endpoint-witness conflict preparation;
- optional true-edge-mark / ordinary-defect conflict colours.

All chord tests are still made in the fixed vertex-induced ambient
\[
\Gamma\subseteq\Gamma_t.
\]

Every edge keeps its original reciprocal row weight
\[
w_e=\frac1{N_{g(e)}}.
\]

Dyadically localize to one class
\[
w\le w_e<2w
\tag{1}
\]
retaining an \(n^{-o(1)}\) fraction of the row-normalized hard mass.
Let
\[
G^{(0)}
\]
be this weighted working subgraph and
\[
m_0=|E(G^{(0)})|.
\]

On the fixed-power long branch,
\[
m_0\ge n^{1+\delta-o(1)}
\tag{2}
\]
for the same positive \(\delta\) used in the private-necklace extraction.

Choose the same fixed
\[
k>1+32/\delta
\tag{3}
\]
as in the exact-length private-cycle theorem.

## 2. Deleting working edges does not change the ambient hypotheses

Suppose after selecting some cycles we have a remaining working subgraph
\[
H\subseteq G^{(0)}.
\]

Three key inputs of the private induced-cycle theorem are unchanged.

### Full-ambient holes

The ambient graph is still the original fixed
\[
\Gamma\subseteq\Gamma_t.
\]

Deleting edges from \(H\) never declares a deleted working edge to be a
hole.  The induced-cycle theorem tests every nonconsecutive positional pair
against \(\Gamma\), not against \(H\).

Therefore any cycle extracted from \(H\) and declared induced by that theorem
still satisfies
\[
\boxed{
\text{every off-cycle cross mark is absent from the full original support.}
}
\tag{4}
\]

### Witness privacy

Every remaining working edge keeps the same prechosen actual witness pair.
The fixed-vertex/fixed-witness conflict degree is unchanged or decreases
when edges are deleted.

The same is true for the equal-edge-mark and ordinary-defect conflict
palettes.

### Ambient local sparsity

The \((1-\epsilon,\tau)\)-sparsity input was proved for the fixed full
ambient \(\Gamma\) from the paid \(C_4\) budget.

It is therefore completely independent of which working edges remain in
\(H\).

Thus the private induced-cycle theorem is reusable on every sufficiently
dense remaining \(H\).

## 3. Re-decompose whenever the remaining graph is still dense

Do not require the original almost-regular pieces to remain regular after
deletions.

At each stage, if the remaining graph \(H\) still has average degree above
the fixed threshold used by the private theorem, rerun the
Jiang--Yepremyan almost-regular decomposition on \(H\).

The same proof gives an almost-regular piece \(H_i\subseteq H\) in which a
positive proportion of the \(C_{2k}\) homomorphism mass consists
simultaneously of:

- injective \(2k\)-cycles;
- cycles induced in the fixed full ambient \(\Gamma\);
- endpoint-private cycles for the actual integer witnesses;
- cycles obeying every already-frozen finite conflict palette.

In particular, if \(H\) is above the threshold then at least one such true
private induced \(C_{2k}\) exists.

Select one deterministically and delete only its \(2k\) **working edges**.

Then repeat.

## 4. The iteration stops only after a negligible edge remainder

The private theorem's density threshold is of the form
\[
e(H)
\ge
C_k\,n^{1+1/k}\,M^{o(1)}
\tag{5}
\]
with additional fixed-power slack for the witness/conflict parameter.

Because \(1/k<\delta/32\), the stopping threshold satisfies
\[
C_k n^{1+1/k}M^{o(1)}
=
o(m_0)
\tag{6}
\]
relative to (2).

Hence the greedy iteration produces a family
\[
\boxed{\mathscr P_{\rm priv}}
\]
of pairwise edge-disjoint true private induced necklaces whose union covers
\[
\boxed{
m_0-o(m_0)
}
\tag{7}
\]
working edges.

No vertex-disjointness across different necklaces is claimed or needed.

Each individual necklace has its own \(6k\) mutually distinct actual roots
in the required roles.

## 5. Row-normalized weight is preserved

All edges of the dyadic block satisfy (1).

Therefore
\[
\sum_{e\in E(\mathscr P_{\rm priv})}w_e
\ge
w\,(m_0-o(m_0)).
\tag{8}
\]

The original dyadic block has total weight at most
\[
2wm_0.
\]

Consequently
\[
\boxed{
\sum_{e\in E(\mathscr P_{\rm priv})}\frac1{N_{g(e)}}
\ge
\left(\frac12-o(1)\right)
\sum_{e\in E(G^{(0)})}\frac1{N_{g(e)}}.
}
\tag{9}
\]

Restoring the earlier dyadic / role-colouring subpower losses,
\[
\boxed{
\text{the edge-disjoint private-necklace packing retains }
M^{-o(1)}
\text{ of the original row-normalized hard mass.}
}
\tag{10}
\]

With the decorated atom \(1/(n^2N_g)\), the same statement holds after the
global \(n^{-2}\) normalization.

## 6. Every selected cycle retains the full requested arithmetic data

For every
\[
C\in\mathscr P_{\rm priv}
\]
we retain, simultaneously:

1. the actual integer graph-anchor roots;
2. the actual endpoint-private witness roots;
3. both original translated score/root rosters;
4. the true exact scalar \(t\);
5. all represented cycle-edge cubic marks;
6. every off-cycle cross mark absent from the **full original**
   difference support;
7. the original reciprocal row weight of every physical edge;
8. bank-first root/score injectivity at the frozen native prime;
9. any frozen rainbow true-edge-mark / ordinary-defect conflict palette.

Thus the packing is a packing of the exact objects requested by the general
induced-necklace project.

No abstract support cycle has replaced them.

## 7. Global chain incidence is now a partial isometry on the true induced carrier

Canonically orient each \(C\in\mathscr P_{\rm priv}\).

Because the cycles are pairwise edge-disjoint, for every physical position
\(j\) the map
\[
J_j:
\text{physical edge state}
\longrightarrow
\text{private induced necklace at position }j
\]
satisfies
\[
\boxed{\|J_j\|\le1.}
\tag{11}
\]

This is the same partial-isometry statement as in
\`support-general-private-necklace-global-edge-disjoint-chain-trace.md\`,
now proved **inside the full private induced carrier**.

All missing-corner and translated-roster data live as deterministic chain
coordinates and do not affect (11).

## 8. Consequence for P0-C

Compose (11) with the root-injective all-\(\delta\) physical operator
\[
\|K_{\rm all-\delta}\|\ll n^{-1}.
\]

For every pair of positions,
\[
\boxed{
\|J_iK_{\rm all-\delta}^{(i,j)}J_j^*\|
\ll n^{-1}.
}
\tag{12}
\]

Literal B09 phases, graph-gap/carry phases, endpoint privacy, holes and
translated-roster masks are all retained as contractions/unitaries or fixed
chain coordinates.

Hence the global, cross-word chain-primary contraction
\[
\boxed{
\|K_{\rm closed}^{\rm priv}\|
\le
M^{o(1)}n^{-1}
}
\tag{13}
\]
holds on a row-weight-dense family of **true induced private necklaces**.

This eliminates the only substantive provenance concern in the previous
global packing argument.

## 9. Branch structure

The theorem is conditional on the same paid-short-\(C_4\) branch used to
produce long induced necklaces in the first place.

That is exactly the intended dichotomy:

- if the short private \(C_4\) budget fails, continue P0-A on the short
  superwide labeled carrier;
- if the short budget is paid, the long branch admits the weighted
  edge-disjoint private induced packing above, and the P0-C copy/trace gate is
  target-safe.

Thus no branch is lost.

## 10. What remains

This still does not prove the standalone positive code inequality
\[
I_\ell(U)
\ll
M^{o(1)}n^3(U/n)^{2\ell-2}.
\]

It proves a stronger-for-the-main-proof **replacement**:

> on the actual excess-carrying paid-short branch, a subpower fraction of the
> original row-normalized mass lives on pairwise edge-disjoint true induced
> private necklaces, so the closed-word copy incidence is a contraction and
> the already-proved physical \(n^{-1}\) Schur gain survives globally.

The purely positive code-budget problem may continue independently.


## 11. Quantitative correction

The greedy theorem above really proves (and retains) almost all dyadic
**edge count / edge (L^1) weight**.  It does not prove that the selected
cycles retain a subpower fraction of
[
sum_Cprod_{ein C}N_{g(e)}^{-1}.
]

For (m) dyadic edges of weight (G^{-1}), every edge-disjoint packing has
weighted cycle mass at most (mG^{-2k}), while the full overlapping cycle
moment can be (M^{-o(1)}(m/(Gn))^{2k}).  Their ratio may be a negative fixed
power.

Thus the provenance result remains useful if a future **fractional** packing
or overlapping trace can retain the cycle moment, but it cannot by itself
close P0-C.

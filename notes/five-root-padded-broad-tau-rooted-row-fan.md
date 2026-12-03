# Broad-\(\tau\) padded residual: target-scale row synthesis or a superlinear rooted row fan

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** deterministic routing theorem obtained by combining exact-shift dispersion with the genuine C01/C03 cross-row Gram inverse.  Scalar eighth remains OPEN at the rooted-fan arithmetic inverse.

The padded-composite supplier route has now split into two branches:

1. exact cross-pair score shifts \(\tau\) compress — already fifth scale;
2. \(\tau\) remains broad at each exponent-relevant base — the generic residual.

For the second branch, the remaining coherent summation is across original
native row pairs.  The existing C01/C03 full-frequency Gram already gives a
sharp inverse for precisely that synthesis.  Restricting it to a
broad-\(\tau\) physical subfamily preserves all of its fixed-colour degree
bounds.

Thus the generic padded residual has a second dichotomy: either the
row-pair synthesis is already at target scale, or one actual rooted state
sees superlinearly many different opposite original rows.

## 1. Physical cross-row colours

Use the genuine C01 full-frequency conditional-state spaces
\[
                         \mathcal X,\mathcal Y.
\]
For one crossed original-row difference
\[
                         \delta=g-h,
\]
let
\[
                         E_\delta\subset\mathcal X\times\mathcal Y
\]
be the physical full-frequency Gram relation.

After the true \((\gamma,r,s)\) orthogonality, C01 proves the uniform
forward and reverse degree bound
\[
 \boxed{
 \deg_{E_\delta}^+(x),\ \deg_{E_\delta}^-(y)\le d_0,
 \qquad d_0=108.
 }                                                           \tag{1}
\]

C03 proves that refining the physical measure by \(\delta\) costs no
\(L^2\) power.

Every physical pair belongs to only one \(\delta\), because its two
original row labels determine \(g-h\).

## 2. Add exact-shift restrictions

Now restrict the physical states/edges to any prescribed family of exact
same-level score shifts
\[
                         \tau=C'-C.                         \tag{2}
\]

The restriction may be

* one exact \(\tau\);
* a source-dependent exact \(\tau\)-set;
* the broad-\(\tau\) residual after deleting every paid small menu;
* or the support selected by the padded composite label.

This restriction only deletes physical edges.  Therefore (1) remains true:
for every \(\delta\),
\[
 \boxed{
 \deg_{E_\delta^{(\tau)}}^\pm\le d_0.
 }                                                           \tag{3}
\]

No assumption of independence between \(\tau\) and \(\delta\) is needed.

All exact A02/B03/B09 labels may remain as Hilbert decorations.  Unit
phases do not affect the Schur bound below.

## 3. Weighted union operator

Each conditional state carries its true positive base weight
\[
                         0<\omega_x,\omega_y\le n^{-2}.
\]
Put
\[
 K_\tau(x,y)
   =
   1_{E^{(\tau)}}(x,y)\,
   u_{xy}\sqrt{\omega_x\omega_y},
 \qquad |u_{xy}|=1,                                       \tag{4}
\]
where
\[
                         E^{(\tau)}
     =\bigsqcup_\delta E_\delta^{(\tau)}.
\]

For one input state define its row-colour multiplicity
\[
 c_\tau(x)
   =
   \#\{\delta:\exists y,\ (x,y)\in E_\delta^{(\tau)}\},     \tag{5}
\]
and similarly \(c'_\tau(y)\) on the output side.

Let
\[
 C_X=\max_x c_\tau(x),
\qquad
 C_Y=\max_y c'_\tau(y).
\]

By (3)--(4),
\[
 \sum_y|K_\tau(x,y)|
 \le d_0n^{-2}c_\tau(x),
\]
and symmetrically on columns.  Schur gives
\[
 \boxed{
 \|K_\tau\|_{2\to2}
 \le
 d_0n^{-2}\sqrt{C_XC_Y}.
 }                                                           \tag{6}
\]

This is exactly the C01 cross-\(\delta\) inverse, now applied after the
broad-\(\tau\) restriction.

## 4. Target-or-fan dichotomy

Fix any \(\sigma>0\).

If
\[
                         \|K_\tau\|
 \le n^{-1+\sigma/2+o(1)},                                 \tag{7}
\]
the row-pair synthesis is already within that power of the desired
\(n^{-1}\) scale; in an iteration one may lower \(\sigma\) or combine the
remaining harmless factors with the fixed-row-pair all-score energy.

If instead
\[
 \boxed{
 \|K_\tau\|
 \ge n^{-1+\sigma-o(1)},
 }                                                           \tag{8}
\]
then (6) implies
\[
 \sqrt{C_XC_Y}
 \ge
 n^{1+\sigma-o(1)}/d_0.
\]
Hence one side contains an actual conditional state incident to
\[
 \boxed{
 n^{1+\sigma-o(1)}
 }                                                           \tag{9}
\]
different crossed row differences.

For an input state in original row \(g\), different
\[
                         \delta=g-h
\]
give different opposite rows \(h\).  Thus (9) is a genuine physical
**rooted multi-row fan**:
\[
 \boxed{
 \text{one fixed conditional state is compatible with }
 n^{1+\sigma-o(1)}
 \text{ distinct opposite original score rows.}
 }                                                           \tag{10}
\]

Every edge in this fan remains in the selected broad exact-\(\tau\) family.

## 5. Combine with local exact-\(\tau\) dispersion

The exact-shift theorem gives another independent broadness statement.

For one physical base record \(q_0\), one exact \(\tau\) has only
\(M^{o(1)}\) target records.  Hence on a super-fifth residual, after degree
pruning, an exponent-relevant base record sees
\[
                         n^{1+\delta-o(1)}
\]
different exact \(\tau\)'s.

The fan inverse says that if the cross-row Hilbert synthesis also remains
power-large, some rooted conditional state sees
\[
                         n^{1+\sigma-o(1)}
\]
different original row colours.

These two statements need not occur at the identical raw vertex without a
further pruning argument, so they must not simply be multiplied.

What is valid is the following routing:

* if broad-\(\tau\) mass disperses harmlessly across row pairs, the
  fixed-row-pair energy plus the synthesis operator reaches target;
* if it does not, the same selected physical mass contains a rooted
  multi-row fan, still carrying its exact \(\tau\), A02/B03 and B09
  decorations.

The generic residual has therefore been reduced from an unconstrained
two-parameter sum to a rooted fan inverse problem.

## 6. Interaction with the fixed-row-pair all-score theorem

For one fixed row pair
\[
                         (g,h),
\]
the new integrator theorem proves
\[
 \sum_{\tau,c\ne0}
 |\mathcal N_{\tau,c}^{g,h}|^2
 \ll
 M^{o(1)}
 {n^{-8}\over\max(N_g,N_h)}.                               \tag{11}
\]

So the fan cannot be explained by broad alternate score planes inside one
fixed pair: (11) has already paid those.

The only way to keep a power-large synthesis is to reuse one physical
conditional state across many **different** opposite rows.

This is exactly the situation where row-relative arithmetic becomes
available before any final Cauchy.

## 7. Strongest next arithmetic labels on the fan

On the rooted state of (10), the following non-coboundary labels may be
retained edgewise before summing the rows:

1. the paired B09 cofactor / moving-denominator phase;
2. the B01 first-lift line coordinate;
3. the C02 exact potential difference \(J\);
4. the A02/B03 exact lift-pair code;
5. any fixed-root full-moment transition label already attached to the
   physical edge.

A bare Fourier transform in \(\delta\) is forbidden: it is only a diagonal
gauge and gives no saving.

The correct successor is an arithmetic fan theorem:

> a fixed physical state cannot support
> \(n^{1+\sigma}\) distinct opposite original rows with all the retained
> exact non-coboundary labels remaining generic, unless the fan contains an
> already-paid repeated-root / repeated-line / fixed-carrier concentration.

A root-private multi-edge family with genuine nontrivial holonomy is an
equally acceptable output, because it can be passed to the existing signed
multi-edge machinery.

## 8. Supplier meaning

The generic padded route now has three clean exits:

\[
\boxed{
\begin{array}{rcl}
\text{short exact/modular }\tau
&\Longrightarrow&
\text{five-root / exact-shift payment},\\[1mm]
\text{broad }\tau+\text{small row synthesis}
&\Longrightarrow&
\text{target-scale Hilbert bound},\\[1mm]
\text{broad }\tau+\text{large row synthesis}
&\Longrightarrow&
\text{superlinear rooted multi-row fan}.
\end{array}
}
\tag{12}
\]

Thus no further generic prime search is justified on the padded branch.
The unresolved object is a concrete rooted physical fan carrying exact
row-relative arithmetic.

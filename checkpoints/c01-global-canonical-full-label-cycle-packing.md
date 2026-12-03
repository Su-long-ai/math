# C01 checkpoint — maximal superlinear cell admits a globally canonical-full-label-rainbow cycle packing

**Status: PROVED structural strengthening. Scalar eighth remains OPEN.**

Work on the maximal-band superlinear single-carry cell after the current
C01/A05 reductions. Put
\[
\gamma=\delta_*/4>0.
\]
After one-record-per-active-row selection and the usual role split, A05 gives
a simple physical graph on at most \(n\) graph roots with
\[
\boxed{e(G)\ge n^{1+\gamma-o(1)}}
\tag{1}
\]
and every edge lies in the same exact nonzero \((p,t)\) cell. Score-row
colors are globally distinct, and the existing rooted A05/A07 conflict
palette has local multiplicity \(M^{o(1)}\).

C01's canonical-axis pruning allows us to delete the \(U=0\), \(V=0\), and
split-direction sectors at cost only \(n^{1+o(1)}\). Thus on the remaining
superlinear edge family every edge has deterministic canonical single full
label
\[
\ell(e)=(a_e,U_e,V_e),
\qquad
a_e\not\equiv\pm1\pmod p,\quad U_eV_e\ne0.
\tag{2}
\]

C04 checkpoint 07 proves that, for fixed \((p,t,\ell)\),
\[
\boxed{
\#\{\text{physical records carrying }\ell\}\le M^{o(1)}
}
\tag{3}
\]
globally across all physical anchors.

The consequence below is that the whole A05 cycle packing may be taken
globally injective in \(\ell\), not merely rainbow cycle-by-cycle.

## 1. Thin once by the deterministic full label

Partition the edge set of \(G\) by \(\ell(e)\). By (3), every class has size
at most \(M^{o(1)}\). Choose one physical edge from every nonempty class.
The retained graph \(G_{\rm can}\) has
\[
\boxed{
e(G_{\rm can})\ge n^{1+\gamma-o(1)}.
}
\tag{4}
\]

By construction,
\[
\boxed{
e\ne f\quad\Longrightarrow\quad \ell(e)\ne\ell(f)
}
\tag{5}
\]
on the **entire retained graph**.

This is stronger than adding \(\ell\) as another local Janzer color: no two
retained edges anywhere in the graph share a canonical full label.

All previously imposed physical/arithmetic conflict conditions survive this
deletion, and their local conflict parameter can only decrease.

## 2. Re-run the fully-rainbow cycle extraction

Choose a fixed integer \(k\) with
\[
\frac1k<\gamma.
\tag{6}
\]
The conflict version of Janzer's rainbow-cycle theorem applies to
\(G_{\rm can}\), because
\[
e(G_{\rm can})=n^{1+\gamma-o(1)}
\gg
n^{1+1/k+o(1)}.
\]

Hence \(G_{\rm can}\) contains a physical \(C_{2k}\) in which:

- all graph roots are distinct;
- all companion roots are distinct and avoid the graph roots;
- every edge lies in the same exact \((p,t)\) cell;
- the A05 labels \(h,A,B,C,R,\Omega,N\) are rainbow after the existing paid
  resonances are removed;
- the score rows are distinct;
- the canonical full labels \((a,U,V)\) are distinct.

The last item in fact follows globally from (5), not merely from the
cycle theorem.

## 3. Pack edge-disjoint cycles without losing global label uniqueness

After finding one cycle, delete its \(2k\) graph edges and repeat.

Deletion preserves:

- the same exact \((p,t)\) cell;
- all local conflict bounds;
- the global injectivity (5).

Stop only when fewer than \(n^{1+1/k+o(1)}\) edges remain. Since the initial
edge count is \(n^{1+\gamma-o(1)}\) and \(1/k<\gamma\), the number of deleted
edges is
\[
n^{1+\gamma-o(1)}.
\]
Therefore we obtain
\[
\boxed{
n^{1+\gamma-o(1)}
}
\tag{7}
\]
pairwise edge-disjoint bounded-length physical cycles.

Across the **union of all packed cycles**, every canonical full label is
used at most once.

Equivalently, if \(\mathscr C\) is the packed cycle family and
\(E(\mathscr C)\) its edge union,
\[
\boxed{
e\mapsto(a_e,U_e,V_e)
\text{ is injective on }E(\mathscr C).
}
\tag{8}
\]

## 4. Exact interface with the current signed/mask problem

C01's phase/lift zero-mode audit proves that mere support spread in
\((a,U,V)\) cannot itself give cancellation. The value of (8) is different:
it removes **within-label replication** before any multi-edge trace is
formed.

C04 checkpoint 09 already proves that exact-carry/all-anchor replication
inside one fixed full label has \(M^{o(1)}\) operator norm. Equation (8)
shows that, on the maximal cycle carrier, even that diagonal replication
has been eliminated combinatorially.

Therefore every remaining high trace or equal-voltage obstruction on the
packed family is genuinely **cross-label**:
\[
\boxed{
\ell(e_1),\ldots,\ell(e_m)
\text{ are all distinct on every multi-edge word and globally across the
packing.}
}
\tag{9}
\]

This is compatible with A08.17/A08.20: their linear matching controls do not
supply the superlinear fixed-\((p,t)\) graph needed for (1).

## 5. Why the two-representative code is not being misused

The state in (2) is the **single** canonical full label
\[
(a,U,V).
\]
We do not use C04's retracted two-representative code as a projected-codegree
state. The full label is used only as a deterministic physical edge tag and
for the global fibre bound (3).

Thus no projected defect \(h\) is artificially frozen and no off-diagonal
term is erased.

## 6. Successor

The next useful step is to trade the second lift \(V\) for an already
physical non-coboundary cycle color.

On a fixed exact level, derive an exact formula for A01's Type-II determinant
\[
\Omega=jq'-j'q
\]
in terms of
\[
(a,U,V,h,T=t/p).
\]
On the generic branch, show the coefficient of \(V\) is nonzero away from
the already-pruned reflection direction \(a=-1\). Then
\[
(a,U,h,\Omega)
\]
determines \(V\), so the canonical full label can be reconstructed from the
existing A05 colors plus only the phase/first-lift coordinates.

That would put the globally label-rainbow packing directly into the current
Jacobi \(C_4\)/equal-voltage trace language without carrying an extra hidden
lift coordinate.

No global STATUS.md or HANDOFF.md edit is made.

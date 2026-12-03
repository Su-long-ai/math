# C01 checkpoint — a power-heavy matched four-state cell forces a bounded cycle in the original-row graph

**Status: PROVED native four-state inverse. Scalar eighth remains OPEN.**

Continue from c01-row-conditioned-four-state-cell-fibre.md.

Fix one good prime and one dyadic pair of genuine original-row populations
\[
N_g\asymp G,\qquad N_h\asymp H.
\]
Fix one nondegenerate physical four-state difference cell
\[
(\tau,c),\qquad \tau\ne0,\quad c\ne0.
\]

Assume its signed coefficient has power excess
\[
\boxed{
|\mathcal N_{\tau,c}^{G,H}|
\ge n^{-2+\sigma}
}
\tag{1}
\]
for some fixed \(\sigma>0\).

Then the bipartite graph of **original score rows**
\[
g\longleftrightarrow h
\]
supporting this same physical \((\tau,c)\)-cell contains a nonempty subgraph
whose minimum degree on both sides is
\[
\boxed{n^{\sigma-o(1)}}.
\tag{2}
\]

Consequently it contains a simple even cycle of length
\[
\boxed{2k=O(1/\sigma)}.
\tag{3}
\]

Thus a power-heavy native four-state cell is necessarily many-row and
cycle-rich. A row matching, bounded-degree row forest, or bounded menu of
opposite rows cannot support a power violation of the \(n^{-2}\) target.

## 1. Physical incidence count forced by a heavy signed cell

One physical conditional state in a \(G\)-row has absolute base weight
\[
\ll \frac{M^{o(1)}}{n^2G},
\]
and one state in an \(H\)-row has weight
\[
\ll \frac{M^{o(1)}}{n^2H}.
\]

Hence one source-target atom in the four-state correlation has magnitude
\[
\ll
\frac{M^{o(1)}}{n^4GH}.
\tag{4}
\]

Let \(I_{\tau,c}^{G,H}\) be the number of actual ordered physical
source-target state pairs in the cell, with multiplicity before the
three-code pushforward.

Triangle inequality and (1),(4) imply
\[
\boxed{
I_{\tau,c}^{G,H}
\ge
n^{2+\sigma-o(1)}GH.
}
\tag{5}
\]

This is only a necessary support lower bound; no positivity is being
mistaken for the signed estimate.

## 2. One original row pair supports only \(O(\min(G^2,H^2))\) incidences

Fix one source row \(g\) and one target row \(h\).

A row of population \(G\) contains at most
\[
O(G^2)
\]
ordered conditional states.

By the previous checkpoint, for one fixed source state and this prescribed
target row \(h\), the matched-\((\tau,c)\) target fibre has size at most
\(108\). Therefore
\[
I_{\tau,c}(g,h)
\ll G^2.
\tag{6}
\]

Apply the reverse 108-fibre theorem:
\[
I_{\tau,c}(g,h)
\ll H^2.
\tag{7}
\]

Hence
\[
\boxed{
I_{\tau,c}(g,h)
\ll
\min(G^2,H^2).
}
\tag{8}
\]

All bounded role/core multiplicities are absorbed in \(M^{o(1)}\).

## 3. Number of supported row pairs

Let
\[
E_{\rm row}
=
\#\{(g,h):I_{\tau,c}(g,h)>0\}.
\]

From (5),(8),
\[
E_{\rm row}
\ge
n^{2+\sigma-o(1)}
\frac{GH}{\min(G^2,H^2)}.
\]

Equivalently,
\[
\boxed{
E_{\rm row}
\ge
n^{2+\sigma-o(1)}
\max\!\left(\frac GH,\frac HG\right).
}
\tag{9}
\]

Suppose for definiteness
\[
G\ge H.
\]
Then
\[
E_{\rm row}
\ge
n^{2+\sigma-o(1)}\frac GH.
\tag{10}
\]

The numbers of available row vertices satisfy
\[
R_G\ll n^{2+o(1)}/G,
\qquad
R_H\ll n^{2+o(1)}/H,
\tag{11}
\]
because the original chord rows partition at most \(n^{2+o(1)}\)
physical directed chords.

Thus the average degrees obey
\[
\frac{E_{\rm row}}{R_G}
\ge
n^{\sigma-o(1)}\frac{G^2}{H}
\ge n^{\sigma-o(1)},
\tag{12}
\]
and
\[
\frac{E_{\rm row}}{R_H}
\ge
n^{\sigma-o(1)}G
\ge n^{\sigma-o(1)}.
\tag{13}
\]

The case \(H\ge G\) is symmetric.

## 4. Two-sided pruning

Start with the supported bipartite row graph.

Delete source vertices of degree below
\[
\frac{E_{\rm row}}{4R_G}
\]
and target vertices of degree below
\[
\frac{E_{\rm row}}{4R_H},
\]
iterating until stable.

Every source vertex is deleted at most once, so all source deletions remove
fewer than \(E_{\rm row}/4\) edges. Likewise all target deletions remove
fewer than \(E_{\rm row}/4\).

Hence at least half the original edges survive.

The final nonempty graph has
\[
\delta_G
\ge
\frac{E_{\rm row}}{4R_G}
\ge n^{\sigma-o(1)},
\]
\[
\delta_H
\ge
\frac{E_{\rm row}}{4R_H}
\ge n^{\sigma-o(1)}.
\]

This proves (2).

## 5. A bounded even cycle is forced

The pruned graph has at most
\[
R_G+R_H\le n^{2+o(1)}
\]
vertices and minimum degree
\[
d\ge n^{\sigma-o(1)}.
\]

Choose a fixed integer
\[
k>\frac{2}{\sigma}.
\]

For sufficiently large \(n\),
\[
d\gg (R_G+R_H)^{1/k}.
\]

By the standard Bondy--Simonovits extremal bound for \(C_{2k}\) (or the
corresponding bipartite even-cycle theorem), a graph with this many edges
cannot be \(C_{2k}\)-free after the harmless \(n^{o(1)}\) slack.

Therefore the supported original-row graph contains a simple even cycle of
bounded length
\[
\boxed{
C_{2k},\qquad k=O(1/\sigma).
}
\tag{14}
\]

Every edge of this cycle is backed by at least one **actual physical**
source-target state pair in the same matched nondegenerate
\((\tau,c)\)-cell.

## 6. Why this is the right inverse for the signed successor

The Mellin character
\[
\chi(c)
\]
is constant on this one cell, so it does not by itself cancel the edges of
the row cycle.

The gain must come from an additional already-present physical phase after
the original rows are retained, e.g. the paired B09/cofactor-character
holonomy or an equivalent native row-phase operator.

The present theorem supplies exactly the missing combinatorial input:

- not merely many row colours;
- not a matching-compatible linear family;
- but a bounded closed word of **distinct genuine original row vertices**
  all participating in the same physical four-state label.

This is the first point where a row-phase holonomy can be tested without
confusing a large support set with cancellation.

## 7. Mandatory controls

This theorem does not contradict the A08 linear matching examples. A
matching has row-graph minimum degree one and cannot satisfy (2) for fixed
\(\sigma>0\).

It also does not claim that an arbitrary phase on the extracted row cycle
is nontrivial. A phase which is a row coboundary can telescope around the
cycle and gives no saving.

The immediate successor is therefore:

> compute the actual paired B09/cofactor-character product around the
> matched-\((\tau,c)\) row cycle and determine whether unit holonomy forces
> one of the already-paid normalized-row / shared-root degeneracies.

No global STATUS.md or HANDOFF.md edit is made.

# C02 checkpoint 27 — shared-record anchor and subpower fibre of a fixed tau word

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED shared-anchor inverse theorem on the physical record graph. Scalar eighth remains open.

Checkpoint 26 packs

\[
\mathcal C\ge n^{2+\delta-o(1)}
\]

pairwise edge-disjoint exact-\(\tau\)-rainbow cycles of one fixed bounded
length

\[
L=2k=O_\delta(1)
\]

in the fixed-level physical record graph.

The graph has only

\[
n^{2+o(1)}
\]

record vertices.  Therefore one physical signed record belongs to
polynomially many packed cycles.

Moreover, once that anchor record and the ordered exact \(\tau\)-word of a
cycle are fixed, the whole physical record-cycle has only subpower
multiplicity.

Thus a maximal-band counterexample forces

\[
\boxed{n^{\delta-o(1)}}
\]

different exact \(\tau\)-words through one common physical record.

This removes the translation freedom that remains in any code built only
from transition differences.

## 1. Shared physical record

Let

\[
\mathcal C
\]

be the edge-disjoint cycle packing from checkpoint 26.

Every cycle has exactly \(L\) record vertices.  Hence

\[
\sum_{q\in V(G_{\rm rec})}
\#\{C\in\mathcal C:q\in C\}
=
L|\mathcal C|.
\]

Since

\[
|V(G_{\rm rec})|
\le n^{2+o(1)}
\]

and

\[
|\mathcal C|
\ge n^{2+\delta-o(1)},
\]

there exists one physical record

\[
\boxed{q_*}
\]

such that

\[
\boxed{
\#\{C\in\mathcal C:q_*\in C\}
\ge n^{\delta-o(1)}.
}
\tag{1}
\]

The packed cycles are edge-disjoint, so the two record-transition edges
incident to \(q_*\) are different for different cycles, except for the
trivial impossibility of reusing a packed edge.

No cross-cycle vertex-disjointness is claimed.

## 2. Exact tau determines the next record up to subpower multiplicity

Fix the common exact record level

\[
t_0.
\]

For a record

\[
q=(U,V)
\]

in the alternate B09 pairing,

\[
T(U)-T(V)=t_0.
\]

Suppose \(q\) is known and prescribe one exact switching frequency
\[
\tau.
\]

A target record

\[
q'=(U',V')
\]

must satisfy

\[
T(U')=T(U)+\tau,
\tag{2}
\]

\[
T(V')=T(V)+\tau.
\tag{3}
\]

Each prescribed positive binary cubic two-sum level has
\[
M^{o(1)}
\]
ordered physical pair representations on the present positive-root support.

Therefore

\[
\boxed{
\#\{q':q\to q'\text{ has exact switching frequency }\tau\}
\le M^{o(1)}.
}
\tag{4}
\]

Every support restriction used in the live first-prime/A05 cell only lowers
this multiplicity.

## 3. Fixed tau word from a fixed anchor has subpower fibre

Orient one length-\(L\) record cycle from the shared anchor:

\[
q_0=q_*,
q_1,\ldots,q_{L-1},q_L=q_*.
\]

Prescribe the ordered exact word

\[
\boldsymbol\tau
=
(\tau_0,\ldots,\tau_{L-1}),
\]

where

\[
\tau_i=A(q_{i+1})-A(q_i).
\]

Starting from the known \(q_0\), equation (4) gives \(M^{o(1)}\) choices for
\(q_1\).  Repeating for the fixed bounded length \(L\) gives

\[
\boxed{
\#\{\text{physical record paths from }q_*
\text{ with word }\boldsymbol\tau\}
\le M^{o(1)}.
}
\tag{5}
\]

Imposing the final closure

\[
q_L=q_*
\]

only deletes paths.  Hence the same bound holds for cycles.

The proof keeps the actual physical records.  It does not replace them by
abstract score states.

## 4. Many distinct exact words through one anchor

The cycles in the packing are edge-disjoint.

For one fixed ordered \(\tau\)-word, (5) gives only \(M^{o(1)}\) physical
cycles through \(q_*\).

Together with (1),

\[
\boxed{
\#\{\boldsymbol\tau:
\exists\,C\in\mathcal C,\ q_*\in C,\ 
\boldsymbol\tau(C)=\boldsymbol\tau\}
\ge
n^{\delta-o(1)}.
}
\tag{6}
\]

Every word separately has:

- pairwise distinct entries \(\tau_i\), because the cycle is
  \(\tau\)-rainbow;
- exact zero sum
  \[
  \sum_i\tau_i=0,
  \]
  because \(\tau\) is the record-potential coboundary.

Thus one common physical anchor supports polynomially many distinct
zero-sum rainbow exact-frequency words.

## 5. Why the anchor matters for non-coboundary successor codes

Any transition-difference code such as

\[
(\tau,J),
\qquad
(\xi,\zeta),
\qquad
W_\square=-\xi\zeta
\]

is translation-invariant in the corresponding record-coordinate plane.
A fixed closed difference word can therefore leave one absolute starting
record free.

Checkpoint 27 removes that freedom before any further coding: the starting
record is the same physical \(q_*\) on all selected cycles.

Consequently a future fixed-word theorem for a genuine path holonomy only
needs to control the bounded branching along the path; it no longer has to
pay an extra global factor \(n\) for an unpinned start.

## 6. Relation to B04 shared-anchor holonomy

B04's current successful noncommutativity witnesses are also formulated as
many closed physical words through one common anchor.  Their native graph,
however, treats signed records as **edges**, while the present record graph
treats signed records as **vertices**.

Therefore no B04 return-germ theorem is imported automatically.

The correct successor is to build the return correspondence directly for a
record transition

\[
q\longrightarrow q'
\]

or to prove an exact dictionary from such a transition to one of the
existing B04 switch correspondences.

Only after that role dictionary is proved may the shared-anchor jet/holonomy
machinery be reused.

## 7. Live frontier

The maximal-band survivor now forces one common physical record carrying

\[
n^{\delta-o(1)}
\]

distinct bounded exact-\(\tau\) cycle words, each with subpower physical
multiplicity.

The remaining theorem must distinguish these words by a genuinely
non-coboundary invariant before absolute values.

The leading candidates are:

1. a record-transition version of the B04 switch return germ;
2. a two-transition centered determinant/area code with the start record
   pinned;
3. the A02 exact switching code augmented by one absolute lift coordinate.

Another support bound for \(\tau\) or \(J\) alone is strictly weaker.

No scalar-eighth closure is claimed.

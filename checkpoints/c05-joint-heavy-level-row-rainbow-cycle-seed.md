# C05 checkpoint 13 — the jointly localized bad level already contains a superlinear row-rainbow physical cycle graph

**Status: PROVED fixed-level selector-retention bridge. Scalar eighth remains OPEN.**

Issue: #26.  
Branch: \`research/c05-interface-integration\`.

C08 checkpoint 13 shows that a scalar power failure by \(n^\delta\) selects
one exact nonzero level \(t_*\) satisfying, on the same physical family,

\[
A_{t_*}
=
\sum_g\frac{C_g(t_*)}{N_g}
\ge
n^{1+\delta-o(1)},
\]

together with

\[
B_{t_*}\le n^{-\delta+o(1)}D_{t_*}
\]

and a polynomial endpoint-disjoint record matching.

The integrated fixed-translation theorem also gives uniformly

\[
\boxed{
C_g(t_*)\le D\,N_g,
\qquad
D=M^{o(1)}.
}
\tag{1}
\]

This already forces a much stronger **row-selector** statement than the
matching count alone:

> after one dyadic row-size selection there are
> \[
> n^{1+\delta-o(1)}
> \]
> distinct active original rows at the same exact \(t_*\).

Choosing one generic four-distinct record in every such row and one fixed
physical chord role from that record produces a simple graph on the
\(n\) physical roots with \(n^{1+\delta-o(1)}\) edges, up to only a fixed
orientation factor.

Therefore, for any fixed integer

\[
k>1/\delta,
\]

the graph contains a physical even cycle \(C_{2k}\).  In fact greedily
deleting such cycles packs

\[
n^{1+\delta-o(1)}
\]

edge-disjoint cycle edges before the residual reaches the
\(O_k(n^{1+1/k})\) extremal threshold.

Every cycle edge comes from:

- the same exact nonzero level \(t_*\);
- a different original score row \(g\);
- a genuine four-distinct physical record;
- the same first-prime conditional;
- the same shared-root-light level selected by C08.

Thus the cycle is automatically **row-rainbow** and does not require the
older maximal-band/tiny-row selector.

Companion-root rainbow, B03 full-code rainbow and nonzero voltage are not
claimed; those are the next interface.  The point is that the first
structural cycle seed costs no polynomial selector loss.

---

## 1. Dyadic row selection keeps the superlinear exponent

Partition active rows into dyadic classes

\[
\mathcal G_G
=
\{g:G\le N_g<2G\}.
\]

There are only \(O(\log n)=n^{o(1)}\) nonempty classes.

Write

\[
A_G
=
\sum_{g\in\mathcal G_G}
\frac{C_g(t_*)}{N_g}.
\]

Since

\[
\sum_G A_G=A_{t_*}\ge n^{1+\delta-o(1)},
\]

some dyadic \(G\) satisfies

\[
\boxed{
A_G\ge n^{1+\delta-o(1)}.
}
\tag{2}
\]

By (1), every active row contributes at most \(D=M^{o(1)}\) to \(A_G\).
Hence the number

\[
R_G
=
\#\{g\in\mathcal G_G:C_g(t_*)>0\}
\]

obeys

\[
\boxed{
R_G
\ge
A_G/D
\ge
n^{1+\delta-o(1)}.
}
\tag{3}
\]

This uses the original reciprocal-row mass directly.  No unweighted
record-count pigeonhole is needed.

---

## 2. One physical chord per active row gives a superlinear simple graph

For every active row \(g\in\mathcal G_G\), choose one retained generic
four-distinct record

\[
q_g=(c_g,c'_g)\in\mathcal E_g(t_*).
\]

Use the same deterministic chord role for every record, say

\[
c_g=(x_g,y_g).
\]

Because \(c_g\in\mathcal R_g\),

\[
\omega(c_g)\equiv g\pmod p.
\]

Thus if

\[
g\ne h,
\]

the oriented physical chords

\[
c_g,\quad c_h
\]

are different.

Pass to the underlying undirected chord graph on the physical root set
\(A\).  One undirected edge can arise from at most its two orientations.
Deleting one orientation in every reversed pair loses at most a factor
two.

Therefore there is a simple graph

\[
\Gamma_{t_*,G}
\]

on at most \(n\) physical vertices with

\[
\boxed{
e(\Gamma_{t_*,G})
\ge
\frac12R_G
\ge
n^{1+\delta-o(1)}.
}
\tag{4}
\]

Every graph edge remembers the full selected record \(q_g\) as an external
decoration.

Since exactly one edge was chosen from each row, the row color

\[
e\longmapsto g(e)
\]

is globally injective on \(\Gamma_{t_*,G}\).

Hence every graph cycle is automatically row-rainbow.

---

## 3. Constant-length physical cycle

Fix an integer

\[
\boxed{
k>1/\delta.
}
\tag{5}
\]

Then

\[
1+\frac1k<1+\delta.
\]

The Bondy--Simonovits even-cycle extremal theorem gives

\[
\operatorname{ex}(n,C_{2k})
=
O_k(n^{1+1/k}).
\tag{6}
\]

By (4),

\[
e(\Gamma_{t_*,G})
\gg
n^{1+1/k+(\delta-1/k)-o(1)},
\]

so for sufficiently large \(n\),

\[
\boxed{
\Gamma_{t_*,G}\text{ contains a }C_{2k}.
}
\tag{7}
\]

This cycle is a genuine physical root cycle

\[
x_1-x_2-\cdots-x_{2k}-x_1
\]

whose edges carry \(2k\) distinct original row colors and \(2k\) original
four-root records at the same exact level \(t_*\).

No virtual graph vertex has been introduced.

---

## 4. Edge-disjoint cycle packing

Greedily remove one \(C_{2k}\) at a time.

Stop when the residual graph contains no \(C_{2k}\).  By (6), the residual
has at most

\[
O_k(n^{1+1/k})
\]

edges.

Initially there are

\[
n^{1+\delta-o(1)}
\]

edges, and \(1/k<\delta\).  Hence the removed edge mass is

\[
n^{1+\delta-o(1)}.
\]

Each cycle removes exactly \(2k=O_\delta(1)\) edges. Therefore the number
of packed cycles is

\[
\boxed{
n^{1+\delta-o(1)}
}
\tag{8}
\]

up to the fixed \(2k\) factor, and all packed cycles are pairwise
edge-disjoint in the selected-chord graph.

Cross-cycle vertex-disjointness is not claimed.

---

## 5. Record provenance costs only subpower on the denser selected-chord model

There is also a complementary weighted/provenance statement.

Instead of choosing one record per row, keep every record in the dyadic
block and map it to the same deterministic selected chord.

Checkpoint 12 proves that for fixed selected chord and fixed exact \(t_*\),
the number of original record decorations is only

\[
M^{o(1)}.
\]

Hence the number of distinct selected physical chords supporting all
records in the block is at least

\[
\boxed{
M^{-o(1)}
\sum_{g\in\mathcal G_G}C_g(t_*).
}
\tag{9}
\]

Since

\[
N_g\asymp G,
\]

\[
\sum_{g\in\mathcal G_G}C_g(t_*)
\asymp
G A_G
\ge
G n^{1+\delta-o(1)}.
\tag{10}
\]

Thus the full selected-chord graph is even denser; collapsing record
provenance loses only subpower multiplicity.

Equation (9) is useful if a successor theorem can exploit multiple edges
from one row without requiring row-rainbowness.

---

## 6. Compatibility with the C08 shared-root budget

The cycle seed above was constructed on the **same** exact level \(t_*\)
for which C08 proves

\[
B_{t_*}
\le
n^{-\delta+o(1)}D_{t_*}.
\tag{11}
\]

So no later argument needs to choose between:

- a heavy fixed level;
- a light shared-root level;
- a row-rainbow cycle level.

They are the same level.

This is important because a second level pigeonhole would destroy the
shared-root comparison.

---

## 7. What is not yet inherited

The selected cycle is already:

- physical;
- exact-\(t_*\);
- first-prime compatible;
- four-distinct record decorated;
- row-rainbow.

It is **not yet proved** to be rainbow in:

- companion-root labels;
- B03 four-coordinate turn code;
- A02 full code;
- B04 voltage;
- B09 quotient phase.

Nor is a nonzero return/commutator invariant claimed.

Those labels must be retained by a separate bounded-conflict or
hypersurface-avoidance argument.

The existing A05/B03 machinery is now being asked to refine a genuinely
superlinear row-rainbow physical cycle family, not to create the first
cycle from scratch.

---

## 8. Successor

Use the shared-root-light budget (11) to control companion-root conflicts
inside the packed cycle family.

The exact next quantitative target is:

> after deleting only \(n^{-\Omega(\delta)}\) of the selected cycle-edge
> mass, obtain a subfamily whose cycles are root-private in the companion
> coordinates required by B03/C02, or show that failure forces a weighted
> rooted concentration comparable to \(B_{t_*}\), contradicting (11).

Once companion-root conflicts are paid, B03's turn-code hypersurface
avoidance and C02's genuine multilevel voltage/shared-character return
theorems can be applied on the same exact level.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.

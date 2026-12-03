# C01 checkpoint — weighted prefix-load dichotomy: edge-disjoint voltage cycles or a fixed crossed-edge book

**Status: PROVED abstract/physical carrier dichotomy. Scalar eighth remains OPEN.**

The previous checkpoints give a weighted family of physical common-boundary
four-edge B04 words with total mass
\[
\Theta
\]
and show that, after fixing a prefix, the final crossed edge is paid by the
physical paired-B09 voltage transform at squared-energy cost
\[
12/p.
\]

The only remaining placement issue is that one physical crossed edge may
occur as the closing edge for many different prefixes.

This checkpoint isolates that issue exactly.

For every threshold \(\Lambda>0\), one of two things happens:

1. a power-large fixed physical crossed edge carries prefix mass at least
   \(\Lambda\); or
2. one can extract at least
   \[
   \Theta/(4\Lambda)
   \]
   pairwise crossed-edge-disjoint common-boundary closed words.

Thus there is no third diffuse replication mechanism.

---

## 1. Weighted physical cycle family

Let
\[
\mathscr C
\]
be any finite family of physical four-edge common-boundary B04 words
produced by the two-port construction.

Give every word \(C\in\mathscr C\) a positive weight
\[
w(C)>0.
\]

In the application, \(w(C)\) is the product of the genuine reciprocal-row
weights of the two constituent walks.

Put
\[
\boxed{
\Theta
=
\sum_{C\in\mathscr C}w(C).
}
\tag{1}
\]

Every word uses at most four physical crossed B04 edges.  Degenerate words
with fewer distinct edges only improve the estimates below.

---

## 2. Crossed-edge prefix load

For one physical crossed edge \(e\), define
\[
\boxed{
L(e)
=
\sum_{\substack{C\in\mathscr C\\e\in E(C)}}
w(C).
}
\tag{2}
\]

This is the exact weighted replication load of \(e\) across the
common-boundary family.

Since every word has at most four edges,
\[
\boxed{
\sum_eL(e)
\le
4\Theta.
}
\tag{3}
\]

The local paired-B09 voltage theorem has no problem with a fixed edge
itself.  The quantity (2) is precisely the obstruction to using a different
prefix label as an orthogonal Hilbert coordinate for every occurrence of
that edge.

---

## 3. High-load branch is a fixed-edge book

Fix a threshold
\[
\Lambda>0.
\]

If
\[
\max_eL(e)\ge\Lambda,
\]
then there is one physical crossed transition \(e_*\) such that
\[
\boxed{
\sum_{\substack{C\in\mathscr C\\e_*\in C}}
w(C)
\ge
\Lambda.
}
\tag{4}
\]

Every word in (4) is a common-boundary return word containing the same
four-root crossed transition.

Thus (4) is a genuine
\[
\boxed{\text{fixed-crossed-edge book / rooted theta family}.}
\tag{5}
\]

All row, exact-level, B09 phase, C02 code and original-record labels of
\(e_*\) are physically fixed.  The variation lies entirely in the
complementary prefixes/returns.

This is strictly more structured than the original prefix-replication
problem.

---

## 4. Low-load branch admits a large edge-disjoint packing

Assume instead
\[
\boxed{
L(e)<\Lambda
\quad\text{for every physical crossed edge }e.
}
\tag{6}
\]

Run the following greedy algorithm.

- choose any remaining word \(C\);
- keep it;
- delete every remaining word sharing a physical crossed edge with \(C\);
- repeat.

For one chosen word \(C\),
the total weight deleted at that step is at most
\[
\sum_{e\in E(C)}L(e)
<
4\Lambda.
\tag{7}
\]

The deleted sets at different greedy steps partition the original family.
If \(K\) words are retained, then
\[
\Theta
<
4K\Lambda.
\]
Therefore
\[
\boxed{
K
\ge
\frac{\Theta}{4\Lambda}.
}
\tag{8}
\]

By construction these \(K\) words are pairwise disjoint in their physical
crossed B04 edges.

Thus:

\[
\boxed{
\max_eL(e)<\Lambda
\Longrightarrow
\text{at least }\Theta/(4\Lambda)
\text{ edge-disjoint common-boundary words}.
}
\tag{9}
\]

No unweighted degree bound or uniform cycle weight is required.

---

## 5. Consequence at the maximal cross-code scale

The preceding common-boundary amplification gives, on a fixed-power bad
cell,
\[
\Theta
\ge
n^{2+4\eta-o(1)}
\tag{10}
\]
before the clean/rooted support split.

Hence for any fixed
\[
0<\rho<2+4\eta
\]
and threshold
\[
\Lambda=n^{\rho},
\]
either:

### fixed-edge book
\[
\boxed{
L(e_*)\ge n^\rho,
}
\tag{11}
\]
or

### edge-disjoint packing
\[
\boxed{
K
\ge
n^{2+4\eta-\rho-o(1)}.
}
\tag{12}
\]

The threshold may be chosen later to match the exponent of the available
fixed-edge book estimate.

---

## 6. Why the edge-disjoint branch removes prefix replication

On the packed branch, select one closing edge in each retained word by any
fixed role convention.

Because the words are edge-disjoint, the selected physical closing edges
are also distinct.

Therefore the map
\[
\text{closing edge}
\longmapsto
\text{its selected common-boundary prefix}
\]
has multiplicity one on the packing.

The prefix may be retained as an external Hilbert decoration without an
incidence-copy norm.

For every fixed source-row/crossed-residue block, the previous
voltage-carrier intertwining theorem then applies to the selected closing
edges with the exact \(12/p\) local energy factor.

This does not by itself convert the existence of many cycles into a scalar
upper bound; it removes the **carrier-placement** loss on this branch.

---

## 7. Exact successor on the high-load branch

Suppose (11) holds.

A cycle containing \(e_*\) may be cut at \(e_*\).  The remainder is a
physical return prefix joining the two endpoints/ports of \(e_*\).

Thus the high-load branch is a weighted family of many return prefixes with
one fixed physical crossed edge.

The strongest available inputs are now naturally aligned:

1. paired-B09 fixed-source phase fibre / voltage Plancherel;
2. B04 fixed-boundary return-germ trackers;
3. C02 fixed-prefix/fixed-voltage subpower closing fibre;
4. B03 turn-code near-injectivity on root-private prefixes;
5. A05 two-center / rooted-row-color structure if physical roots are
   heavily reused.

The next theorem should attack this **fixed-edge return book**, not return
to an unrestricted prefix sum.

---

## 8. Verdict

The physical voltage carrier now has an exact replication dichotomy:

\[
\boxed{
\text{prefix replication}
\Longrightarrow
\begin{cases}
\text{large edge-disjoint voltage-cycle packing},\\
\text{or a power-large fixed-crossed-edge return book}.
\end{cases}
}
\]

So the remaining obstruction is structural, not a hidden normalization
factor.

No global STATUS.md or HANDOFF.md edit is made.

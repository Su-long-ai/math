# C02 checkpoint — a score-distinct fixed-level transversal has cubic, not quartic, outer-label energy

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED exact sublinear codegree on the cross-plane root-private transversal. Scalar eighth remains OPEN at the mass-transfer step from the full concentrated state family.

Continue from c02-cross-plane-root-private-transversal.md.

Let
\[
\mathcal T=\{q_1,\ldots,q_R\}
\]
be any family of actual four-root records such that:

- all records have the same genuine exact nonzero level \(t\);
- all lie in one original row-denominator dyadic;
- their alternate score planes
  \[
  C_i:=C(q_i)\in\mathbf F_p
  \]
  are pairwise distinct.

The root-private transversal from the preceding checkpoint satisfies these
hypotheses, but root privacy is not even needed for the elementary label
bound below.

For an ordered pair \((q_i,q_j)\), let
\[
\tau_{ij}=C_j-C_i
\]
and let
\[
c_{ij}\ne0
\]
be the existing outer product-difference label of the four-state
difference code.

Define
\[
N_{\tau,c}
=
\#\{(i,j):i\ne j,\ \tau_{ij}=\tau,\ c_{ij}=c\}.
\]

Then for every fixed nonzero \((\tau,c)\),
\[
\boxed{N_{\tau,c}\le R.}
\tag{1}
\]

More precisely, for one fixed \(\tau\ne0\), the directed graph
\[
i\longrightarrow j
\quad\Longleftrightarrow\quad
C_j=C_i+\tau
\]
has indegree and outdegree at most one. Thus every fixed-\((\tau,c)\)
subgraph is a directed matching/path subgraph.

Consequently the complete nonzero outer-label collision energy of the
transversal satisfies
\[
\boxed{
\sum_{\tau\ne0}\sum_{c\ne0}N_{\tau,c}^2
\le R^3.
}
\tag{2}
\]

This is one full power below the completely coherent \(R^4\) scale.

---

## 1. Fixed shift is already a partial permutation

Because the \(C_i\) are pairwise distinct, for fixed \(i\) and fixed
\(\tau\) there is at most one \(j\) with
\[
C_j=C_i+\tau.
\]
Likewise, for fixed \(j\) there is at most one \(i\).

Therefore
\[
\#\{(i,j):C_j-C_i=\tau\}\le R.
\tag{3}
\]

Imposing the additional physical product label \(c_{ij}=c\) only deletes
edges, proving (1).

No incidence theorem and no forgotten-code fibre is used.

---

## 2. Cubic total label energy

For every cell,
\[
N_{\tau,c}^2
\le
R\,N_{\tau,c}
\]
by (1).

Sum over all nonzero labels:
\[
\sum_{\tau,c}N_{\tau,c}^2
\le
R\sum_{\tau,c}N_{\tau,c}.
\]

Every ordered pair \(i\ne j\) contributes to exactly one
\((\tau,c)\) cell on the retained nonzero-product branch. Hence
\[
\sum_{\tau,c}N_{\tau,c}
\le R(R-1).
\]

Therefore
\[
\sum_{\tau,c}N_{\tau,c}^2
\le R^2(R-1)
<R^3,
\]
which proves (2).

If zero-product pairs are retained separately, they stay in the already
separated axis/degenerate branch and are not part of the present nonzero
four-state energy.

---

## 3. Exact physical meaning

The previous concentration inverse gives, from a fixed-power failure,
\[
R\ge n^{\sigma/3-o(1)}
\]
actual records which are:

- pairwise root-disjoint;
- in pairwise distinct score planes;
- at the same exact \(t\).

On this physically genuine family the outer difference code has collision
energy at most
\[
n^{\sigma-o(1)}
\]
rather than the fully coherent
\[
n^{4\sigma/3-o(1)}.
\]

Thus the cross-plane codegree question posed by the previous checkpoint is
already answered positively: **one score-distinct transversal is
automatically sublinear at fixed outer shift.**

---

## 4. Why this does not yet close the concentrated endpoint

The full concentrated endpoint contains \(U_C\) records in one score plane,
not one.

Selecting one transversal is an inverse statement. It does not preserve a
fixed fraction of
\[
Q_G=\sum_CU_C^2.
\]

If the full state family is partitioned into many score-distinct layers,
then collisions between *different* layers are still present after the
layer colour is forgotten. The layer index is not an existing Fourier
coordinate and cannot be direct-summed for free.

Therefore (2) must not be inserted as though the whole fixed-\(t\) state
measure were already one transversal.

The missing object is the exact carry coordinate inside each plane.

---

## 5. Fixed target carry has subpower rooted fibre

Write
\[
t=pK
\]
and, in score plane \(D\),
\[
T(U')=\bar D+pk,\qquad
T(V')=\bar D+p(k-K).
\]

Fix:

- one source physical record \(q\);
- one target score plane \(D\);
- one target carry \(k\).

Then both exact integer target pair-scores are fixed.

Away from the unique binary zero-sum exceptional score, each ordered pair
fibre has \(M^{o(1)}\) physical realizations. The exceptional endpoint is
handled exactly as in the fixed-level state-plane domination theorem:
because \(t\ne0\), the opposite exact pair-score is nonexceptional.

Hence
\[
\boxed{
q,\ D,\ k\ \text{fixed}
\Longrightarrow
M^{o(1)}
\text{ target physical records at level }t.
}
\tag{4}
\]

Adding a prescribed outer product label \(c\) only thins this fibre.

Thus the only way a fixed source can have many partners in one target score
plane is through **many distinct exact carries**.

This identifies the genuine aggregation variable left after (1).

---

## 6. Updated nontypical-prime split

The fixed-level concentration route is now:

\[
\boxed{
\text{large }Q_G
\Rightarrow
\text{many broad score planes}
\Rightarrow
\begin{cases}
\text{long exact-score carry chains},\\
\text{many disjoint short carry arcs}.
\end{cases}
}
\]

The transversal theorem and (1)--(2) show that the outer score-plane
direction itself is not the remaining codegree obstruction.

The remaining concentration is internal to the exact integer carry
coordinate.

### Long-chain successor
A long component gives an actually occupied pair-score progression
\[
S_0,\ S_0+t,\ \ldots,\ S_0+\ell t.
\]
The next task is to import an existing pair-score progression / short-window
bound without confusing a cubic pair sum with a single chord difference.

### Short-arc successor
Many short components give many independent exact carry locations.
One must aggregate the subpower fixed-carry fibre (4) without inventing
carry orthogonality. A matching-cover or weighted interval decomposition in
the **actual carry graph** is the natural target.

No global STATUS.md / HANDOFF.md edit is made.

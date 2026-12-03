# Integrator checkpoint — quantitative parallel-bundle / rainbow-cycle dichotomy

**Status: PROVED combinatorial strengthening of the fixed-label multicarry reduction. Scalar eighth remains OPEN at arithmetic classification of the two terminal branches.**

This supersedes the coarse stopping rule that stopped as soon as two different carry colours used the same ordered boundary pair.

Let
\[
\rho=\eta/2>0.
\]
The fixed-label multicarry fan supplies a bipartite multigraph on
\[
N\le 8K
\]
physical boundary-role vertices with
\[
E\ge K^{1+\rho-o(1)}
\]
edges. Every edge is coloured by its literal exact carry \(D\), and every colour class is a matching. Hence parallel edges necessarily have distinct carry colours.

Fix an integer
\[
k>\frac{2}{\rho}=\frac4\eta.
\]
Then one of the following holds.

### A. Polynomial parallel-carry bundle

There is one ordered physical boundary pair
\[
(a,b)
\]
supporting at least
\[
K^{\rho-1/k-o(1)}
\]
pairwise distinct exact carries, all in the same literal
\[
(\tau_*,H_*,\nu_*)
\]
cell. Since \(1/k<\rho/2\), this is at least
\[
K^{\rho/2-o(1)}=K^{\eta/4-o(1)}.
\]

### B. Bounded carry-rainbow cycle

The simple boundary support contains a rainbow \(C_{2k}\) whose \(2k\) exact carry colours are pairwise distinct.

Thus the global multicarry obstruction cannot be discharged by finding a single accidental parallel pair. Either parallelism itself is polynomially rich, or the simple support remains dense enough for the rainbow-cycle theorem.

## 1. Collapse parallel edges

For an ordered boundary pair \(x=(a,b)\), let \(m_x\) be the number of selected coloured edges above it.

Because every carry colour is a matching, one colour contributes at most one edge to a fixed ordered pair. Therefore
\[
m_x=\#\{\text{distinct exact carry colours above }x\}.
\]

Let
\[
S=\#\{x:m_x>0\}
\]
be the number of distinct simple-support edges. Then
\[
\sum_xm_x=E.
\]

## 2. Small simple support forces one polynomial bundle

Suppose
\[
S<10^5k^3N^{1+1/k}.
\]
Then
\[
\max_xm_x
\ge
\frac ES
\gg_k
\frac{K^{1+\rho-o(1)}}{K^{1+1/k}}
=
K^{\rho-1/k-o(1)}.
\]

Because \(k>2/\rho\),
\[
\rho-\frac1k>\frac\rho2.
\]

Hence one fixed ordered boundary pair carries at least
\[
K^{\rho/2-o(1)}
\]
different exact carries.

Every one of those edges was selected from the same fixed physical word cell \((\tau_*,H_*,\nu_*)\).

Global book root privacy plus the finite role split means that fixing the two physical boundary roots fixes the corresponding two outer book records. Thus branch A is a genuine fixed-target polynomial multicarry family, not a moving-target artefact.

## 3. Large simple support gives a rainbow cycle

Suppose instead
\[
S\ge10^5k^3N^{1+1/k}.
\]

Choose one representative coloured edge above each simple boundary edge. Deleting parallel copies cannot violate properness: each carry colour was already a matching.

The resulting simple graph is properly edge-coloured and has at least
\[
10^5k^3N^{1+1/k}
\]
edges.

Kim--Lee--Liu--Tran's rainbow-cycle theorem gives a rainbow \(C_{2k}\).

All \(2k\) carry colours are pairwise distinct. As in the preceding rainbow checkpoint,
\[
D_1-D_2+\cdots+D_{2k-1}-D_{2k}=pq\,m.
\]

## 4. Why this is the correct global replacement

The old reduction "one parallel pair OR one short cycle" was useful only if every parallel pair could be proved impossible. It did not quantify how much of the no-saving fan was carried by parallelism.

The present dichotomy is mass-compatible:

- if the simple support is below the rainbow threshold, the missing edge mass forces a polynomial carry multiplicity at one fixed physical boundary;
- otherwise the simple support itself yields a bounded rainbow cycle.

No edge mass is discarded without being converted into stronger arithmetic structure.

## 5. Arithmetic successors

### Branch A: fixed-target polynomial multicarry bundle

After finite role refinement, fix the actual outer records \(s_*,u_*\). There are at least
\[
K^{\eta/4-o(1)}
\]
moving center pairs with one fixed native q-shift \(\tau_*\), one fixed complete physical word label \((H_*,\nu_*)\), one fixed ordered physical boundary / outer target pair, pairwise distinct literal exact carries
\[
D=d_{\tau_*}+pq\,\kappa,
\]
and fixed exact vertical \(h\) and original p-row pair.

The remaining arithmetic freedom is the absolute native center score / absolute one-port base shift. This is the correct input for C04 checkpoint 83 plus the main fixed-target center-rank theorem.

### Branch B: rainbow cycle

Retain the existing split:
- \(m\ne0\): characteristic-zero resultant/carrier elimination;
- \(m=0\): genuine bounded additive relation among pairwise-distinct exact carries.

Do not stop on a single parallel pair again.

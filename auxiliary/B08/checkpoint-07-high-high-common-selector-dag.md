# B08 checkpoint 07 — high-high common-selector supports overlap but form a DAG

> **Correction (2026-12-02): the DAG conclusion below is withdrawn.** The script collapsed the two bipartite vertex classes \(D_L\) and \(C_R\) into one integer vertex set and tested directed cycles \(D\to C\). That is not the A05 graph-cycle test: an A05 cycle alternates native-forward and native-backward traversal, and its graph vertices are typed left/right copies. The known B04 \(C_4\) already demonstrates why the collapsed directed-DAG test is invalid. The exact scan counts and the 359 shared-root support-pair count remain useful finite data, but neither the claimed DAG nor the claimed rainbow-subgraph acyclicity is evidence that the true bipartite graph is acyclic. See checkpoint 08 for the corrected bipartite \(C_{10}\) certificate.

**Status: exhaustive finite search through root bound 2,000.** This extends the B04 common-selector control. It is stronger than the earlier matching-only examples: after deduplicating orientations, high-high supports do share physical endpoints, and a large subset is rainbow in five labels. Nevertheless the entire high-high directed graph is acyclic. No asymptotic or critical-height theorem is claimed.

The standard-library regression is \`b04_high_height_common_selector_dag.py\`.

## 1. Exact search domain and selectors

Search every integer root \(1\le X\le M\), with
\[
P_0(X)=X^3+X,\quad p=20231,\quad t_0=40462=2p.
\]
For each ordered four-distinct record \((D,C,A,B)\), require
\[
P_0(A)-P_0(B)-P_0(C)+P_0(D)=t_0,
\]
\[
g_0=\gcd(A+D,B+C)=1,
\]
\[
h_0=\gcd(A^2-AD+D^2+1,\ B^2-BC+C^2+1)=2,
\]
all primitive entries p-units, and exact borrow
\[
\rho_A+\rho_D-\rho_B-\rho_C=0,\qquad
\rho_X=P_0(X)\bmod p\in[0,p).
\]
Thus every retained record has the same exact
\[
(p,t_0,T,\eta)=(20231,40462,20231,0)
\]
and lifted shift \((0,2)\).

At \(M=2000\), exhaustive ordered-pair joining gives
\[
1360\text{ ordered records},\qquad340\text{ unordered four-root supports},
\]
with exactly four orientations per support.

## 2. High-high subgraph after support deduplication

For each record, compute both projective heights
\[
H_1=H_p((A-B)/(C-D)),\qquad
H_2=H_p((A-C)/(B-D)).
\]
The threshold is \(16H_i^2\ge p\), i.e. \(H_i\ge\sqrt p/4\).

The complete scan finds:
- 1,060 high-high oriented records;
- 265 distinct high-high four-root supports;
- all four orientations of each high-high support pass both height tests;
- both height ranges are exactly \(36\ldots141\).

The high-high support sets are **not** disjoint. Among the 265 supports, 359 unordered pairs share exactly one physical root, and no pair shares more than one. Thus this is not a matching-only example.

But after keeping all 1,060 directed orientations, Kahn's exact topological-sort test gives
\[
\boxed{\text{high-high directed graph is a DAG on 778 vertices}.}
\]
In particular it has no directed cycle of any length.

The orientation count \(1060>778\) must not be mistaken for 1,060 independent physical supports. Deduplicating to one canonical orientation per support gives 265 edges on 417 graph vertices; this graph is still a DAG.

## 3. A large five-label rainbow subgraph is still acyclic

On the 265 canonical supports, greedily delete conflicts in the five B04 labels
\[
(g,\ \rho,\ \Omega/g,\ \beta,\ \ell),
\]
where \(\rho=P_0(C)-P_0(A)\) is the crossed transition colour. The deterministic minimum-current-degree selection retains
\[
\boxed{243\text{ supports}}
\]
with all five labels separately injective. Their directed graph has 387 vertices and 243 edges and is still acyclic.

So the finite obstruction is not caused by a lack of rainbow colours or by pairwise-disjoint supports: many supports overlap at actual roots, and a large five-label rainbow subset remains cycle-free.

## 4. Deep q-adic lift without changing the graph

Scale every root by \(\lambda=24\) and use
\[
P_\lambda(X)=X^3+576X,\qquad
P_\lambda(24X)=24^3P_0(X).
\]
The exact selectors become
\[
t=2p\lambda^3=559346688,\quad
g_0=24,\quad h_0=1152,\quad T=p=20231,\quad\eta=0,
\]
with common lifted shift
\[
(p\eta,K-\eta)=(0,2\lambda^3)=(0,27648).
\]
For every high-high record, both switch-gap minima after scaling lie in
\[
d_1,d_2\in\{3,4\},
\]
while
\[
\boxed{v_2(t)=10.}
\]
The projective heights and the directed graph are invariant under the common scaling. Thus the scaled high-high graph is still a DAG, now with both switch-gap pairs at q-depth at least 3 and scalar q-depth 10.

The largest scaled root is \(M_\lambda=48000\). This is a fixed-prime finite stress test, not a critical-height \(p\asymp n^2\) family.

## 5. Interpretation

We now have three distinct boundary behaviours under exact selectors:

1. B04's original small-root cycles: shared-anchor cycles and nonzero commutator, but low switch heights.
2. A08.20's scaled quadratic family: high in both switches, common borrow and q-depth, but root-disjoint matching supports.
3. This B04 \(M\le2000\) scan: high in both switches, deep q-depth, common exact selectors, overlapping supports, and a large rainbow subset, but the high-high directed graph is acyclic.

Therefore **endpoint overlap alone is not enough**. The next candidate must create genuinely cyclic high-high orientation structure, not merely many high-high supports with shared roots. It must also beat the current linear/sublinear support-to-vertex ratio after orientation deduplication.

The finite search is complete only for \(P_0=X^3+X\), \(p=20231\), \(t_0=2p\), and roots in \([1,2000]\). It is not a universal no-cycle theorem.

No primary owner or global file was changed.

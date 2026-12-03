# C08 checkpoint 36 — dense supergraph yields a rooted fan or a clean block-germ-rainbow physical cycle

**Status: PROVED Janzer-trace closure of branch C from checkpoint 35. Scalar eighth remains OPEN.**

Start in checkpoint 35, branch C.

There is a simple bipartite supergraph
\[
\mathcal G_{\rm sup}
\]
on at most \(n\) physical graph roots with
\[
E_{\rm sup}\ge n^{1+\gamma-o(1)}
\tag{1}
\]
superedges.  Each superedge is represented by one clean native B03
three-edge path with traversal levels
\[
(+t,-t,+t)
\]
or the reversed pattern, and is coloured by its exact six-jet/composite
germ.

Checkpoint 34 gives two-sided local germ multiplicity
\[
M^{o(1)}
\tag{2}
\]
at every supergraph endpoint.

Then one of the following holds.

### A. Rooted superpath concentration
There is a physical graph root \(v\) and another physical root \(u\) such
that
\[
n^{\gamma/2-o(1)}
\]
or more superedges incident to \(v\) have representative three-edge paths
also using \(u\) away from the allowed common endpoint role.

### B. Clean block-germ-rainbow cycle
For some fixed \(k>2/\gamma\), the supergraph contains a simple cycle of
length \(2k\) whose representative three-edge paths have:

- all supergraph endpoint roots distinct around the cycle;
- no physical-root collision between different blocks except the required
  adjacent shared supergraph endpoint;
- pairwise distinct exact six-jets/composite germs.

Concatenating the representatives gives a genuine clean physical cycle of
length \(6k\) in the original A05/B03 graph.

Thus the internal-root conflict in checkpoint 35 branch C is completely
reduced to one typed rooted fan.

---

## 1. Average superdegree

Let \(N_{\rm sup}\le n\) be the number of supervertices and put
\[
d=\frac{E_{\rm sup}}{N_{\rm sup}}.
\]

From (1),
\[
\boxed{
d\ge n^{\gamma-o(1)}.
}
\tag{3}
\]

The supergraph is bipartite because a native B03 block has odd length three:
its endpoints lie in opposite A05 graph parts.

---

## 2. Local physical-root conflict load

For a supervertex \(v\) and a physical root \(u\), define
\[
R(v,u)
=
\#\left\{
e\ni v:
u\in\operatorname{Phys}(P_e)
\setminus\{\text{the allowed endpoint }v\}
\right\},
\tag{4}
\]
where \(P_e\) is the three-edge physical path representing the superedge
\(e\).

The path length is fixed, so every \(P_e\) contains only \(O(1)\) physical
roots.

Set
\[
s=d^{1/2}.
\tag{5}
\]

If
\[
R(v,u)>s\,n^{o(1)}
\tag{6}
\]
for some pair \((v,u)\), branch A holds, since
\[
s=n^{\gamma/2-o(1)}.
\]

Assume from now on
\[
\boxed{
R(v,u)\le d^{1/2}n^{o(1)}
\quad\text{for every }v,u.
}
\tag{7}
\]

---

## 3. Regularize by cloning exactly as in the A05 trace argument

Use the standard A05/axis-diverse vertex cloning.

Split the incident superedges of every high-degree supervertex among clones
so that the clone graph \(G'\):

- has the same edge count \(E_{\rm sup}\);
- has
  \[
  N'=O(n)
  \]
  clones;
- has maximum degree
  \[
  \Delta\ll d;
  \]
- has average degree
  \[
  \gg d.
  \]

The assignments at the two endpoints of an edge are independent.

Because the original supergraph has at most one edge for every ordered
physical boundary pair, original simplicity implies:

> for a fixed clone and one prescribed underlying original graph root, at
> most one neighboring clone projects to that root.

Hence the forbidden vertex relation
\[
\text{same underlying physical graph root}
\]
has Janzer local parameter one.

Cloning only removes incident edges from a local bucket, so (7) remains true
for every clone.

The exact-germ local multiplicity (2) also remains \(M^{o(1)}\).

---

## 4. Forbidden edge relation

Declare two superedges incompatible if either:

1. their representative three-edge paths share a physical root other than a
   graph endpoint which is required to be common because the two superedges
   are adjacent in the supergraph cycle; or
2. their exact six-jet/composite-germ colours are equal.

Fix one superedge \(e\) and one clone vertex \(v\).

The representative path \(P_e\) contains only \(O(1)\) physical roots.
For one such root \(u\), (7) gives at most
\[
d^{1/2}n^{o(1)}
\]
incident superedges at \(v\) using \(u\).

Summing the \(O(1)\) roots of \(P_e\), and adding the germ-colour conflict
from (2), the forbidden edge relation has local parameter
\[
\boxed{
s_{\rm edge}
\ll
d^{1/2}n^{o(1)}.
}
\tag{8}
\]

This is exactly the type of local parameter used in the A05 hidden-root
Janzer trace estimate.

---

## 5. Trace estimate

Let \(X\) be the biadjacency matrix of the cloned bipartite supergraph and
put
\[
B=X^\top X.
\]

As in the A05 trace argument,
\[
\operatorname{hom}(C_{2k},G')
=
2\operatorname{tr}(B^k)
\gg_k d^{2k}.
\tag{9}
\]

Janzer's repeated-vertex / forbidden-relation trace bounds give, for the
fraction of closed \(2k\)-walks containing a forbidden vertex repetition or
a forbidden edge pair,
\[
O_k\left(
\sqrt{\frac{s_{\rm edge}}d}\,
(N')^{1/(2k)}
\right).
\tag{10}
\]

Using (8) and \(N'=O(n)\),
\[
\sqrt{\frac{s_{\rm edge}}d}\,
(N')^{1/(2k)}
\le
n^{-\gamma/4+1/(2k)+o(1)}.
\tag{11}
\]

Choose one fixed integer
\[
\boxed{
k>2/\gamma.
}
\tag{12}
\]

Then
\[
-\gamma/4+1/(2k)<0,
\]
so (11) is power-small.

Therefore a positive fraction of the homomorphic \(2k\)-cycles are good.
In particular one good simple \(2k\)-cycle exists.

---

## 6. Physical meaning of a good supercycle

The good cycle has no repeated underlying physical graph vertex.

Its superedges have pairwise distinct exact germ colours.

The forbidden edge relation also guarantees that two distinct representative
three-edge paths in the cycle do not share any other physical root.

Adjacent superedges share exactly their required common supergraph endpoint;
nonadjacent superedges share none.

Since every representative block is itself root-private, concatenating the
\(2k\) representatives produces a genuine physical path cycle with
\[
3\cdot 2k=6k
\]
native edges and all physical roots distinct except for the standard cyclic
identification of consecutive graph endpoints.

The traversal levels continue to alternate globally because reversing a
three-edge native block reverses
\[
(+t,-t,+t)
\]
to
\[
(-t,+t,-t).
\]

Thus branch B of the theorem is a legitimate same-\(t\) A05/B03 physical
cycle, not an abstract supergraph artefact.

---

## 7. Updated compression frontier

Combining checkpoints 35 and 36, the entire native B03
\(n^{1+3\gamma-o(1)}\) three-edge path family reduces to:

1. a common-boundary book with a typed rooted concentration;
2. a common-boundary theta of \(n^{\gamma-o(1)}\) pairwise internally
   root-private exact-germ-rainbow arms;
3. a rooted superpath fan of size \(n^{\gamma/2-o(1)}\); or
4. a clean \(6k\)-edge physical cycle whose three-edge blocks are pairwise
   exact-germ-rainbow.

All boundary-pair multiplicity, local exact-germ multiplicity, repeated
graph-vertex, and hidden/internal-root collision issues are now charged or
isolated.

The next arithmetic problem is genuinely distributed return coherence:
classify/pay an exact identity (or excessively coherent low-order return)
on branch 4, and on branch 2 compare the many distinct block germs between
the same two physical boundaries.

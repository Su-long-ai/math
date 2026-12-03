# C08 checkpoint 35 — native alternating three-edge paths compress to a germ-rainbow theta or a dense simple supergraph

**Status: PROVED combinatorial compression theorem on the native B03 path family. Scalar eighth remains OPEN.**

C08 checkpoint 34 repairs the exact six-jet Jacobian on the actual B03
traversal-level patterns
\[
(+t,-t,+t),\qquad(-t,+t,-t).
\]
After adding the resulting nonzero Jacobian-norm polynomial to the
B03/C06 bounded-degree avoidance menu, the retained native three-edge path
family has the following exact colour property:

> fixing one source graph root and one six-jet/exact composite germ leaves
> only \(M^{o(1)}\) physical three-edge paths; the same holds with the target
> graph root fixed by reversal.

Now start from the B03 generic root-private path family
\[
|\mathcal P|
=
n^{1+3\gamma-o(1)}
\tag{1}
\]
on at most \(n\) physical graph roots.

Then one of the following occurs.

### A. Rooted concentration
One nonboundary physical root belongs to
\[
n^{\gamma-o(1)}
\]
or more paths in one common-boundary book.

### B. Germ-rainbow common-boundary theta
There are
\[
n^{\gamma-o(1)}
\]
three-edge arms with the same ordered graph boundary, pairwise disjoint in
all physical roots outside that boundary, and pairwise distinct exact
six-jets/composite germs.

### C. Dense simple germ-coloured supergraph
There is a simple directed graph on at most \(n\) physical graph roots with
\[
n^{1+\gamma-o(1)}
\]
superedges, each superedge represented by one clean native three-edge path.
At every source vertex and every target vertex, one prescribed exact
six-jet/germ occurs on only \(M^{o(1)}\) incident superedges.

Thus the alternating three-edge algebra is now attached to a genuine global
combinatorial object.  The remaining work is no longer boundary-pair
multiplicity.

---

## 1. Boundary-pair multiplicities

For ordered physical graph roots \((x,z)\), let
\[
m(x,z)
=
\#\{\mathcal Q\in\mathcal P:
\partial\mathcal Q=(x,z)\}.
\tag{2}
\]

Set the natural three-path boundary threshold
\[
T=n^{2\gamma+o(1)}.
\tag{3}
\]

There are two cases.

---

## 2. Heavy boundary pair

Suppose some ordered pair \((x,z)\) has
\[
m(x,z)\ge n^{2\gamma-o(1)}.
\tag{4}
\]

Let
\[
\mathcal B_{x,z}
\]
be that common-boundary book.

Every path is individually clean/root-private by the B03 construction.
A three-edge physical path uses only \(O(1)\) physical roots; after removing
the two common graph-boundary roots, write
\[
R(\mathcal Q)
\]
for its set of nonboundary physical roots.  The cardinality of
\(R(\mathcal Q)\) is bounded by an absolute constant depending only on the
fixed path length.

Define
\[
\Delta_{\rm int}
=
\max_{u\notin\{x,z\}}
\#\{\mathcal Q\in\mathcal B_{x,z}:u\in R(\mathcal Q)\}.
\tag{5}
\]

If
\[
\Delta_{\rm int}\ge n^{\gamma-o(1)},
\tag{6}
\]
we are in branch A: a single typed physical root is reused by polynomially
many paths in one common-boundary book.

Assume instead
\[
\Delta_{\rm int}< n^{\gamma+o(1)}.
\tag{7}
\]

Build the conflict graph on \(\mathcal B_{x,z}\) by joining two paths when
their nonboundary physical root sets intersect.

Each path contains only \(O(1)\) nonboundary roots, and each such root occurs
in at most \(\Delta_{\rm int}\) paths.  Hence the conflict graph has maximum
degree
\[
O(\Delta_{\rm int})
=
n^{\gamma+o(1)}.
\tag{8}
\]

A greedy independent set therefore has size at least
\[
\frac{m(x,z)}
{1+O(\Delta_{\rm int})}
\ge
n^{\gamma-o(1)}.
\tag{9}
\]

Call the resulting family \(\mathcal T\).  Its paths share only the required
ordered graph boundary \((x,z)\); all other physical roots are pairwise
disjoint.

---

## 3. Exact-germ rainbow thinning in the heavy book

By checkpoint 34 and the finite B03 decoder, after the Jacobian exceptional
hypersurface has been avoided,
\[
x,\ \mathfrak G
\quad\Longrightarrow\quad
M^{o(1)}
\text{ physical native three-edge paths},
\tag{10}
\]
where \(\mathfrak G\) denotes either the six-jet or the complete exact
composite germ.

The source graph root \(x\) is common to every path in \(\mathcal T\).

Therefore every germ colour occurs only \(M^{o(1)}\) times in
\(\mathcal T\).  Choosing one path from each germ class preserves
\[
n^{\gamma-o(1)}
\tag{11}
\]
arms.

Thus branch B holds:
\[
\boxed{
\text{common boundary}
+
\text{pairwise internal-root privacy}
+
\text{exact-germ rainbow}
}
\tag{12}
\]
at polynomial scale.

Because all paths are the native B03 paths, their exact traversal levels are
the already-certified alternating triple
\[
(+t,-t,+t)
\quad\text{or its reversal}.
\]

No fixed-H multi-level substitution is being made.

---

## 4. Light boundary pairs

Now suppose
\[
m(x,z)\le n^{2\gamma+o(1)}
\tag{13}
\]
for every ordered boundary pair.

The total number of occupied ordered boundary pairs is at least
\[
\frac{|\mathcal P|}
{\max_{x,z}m(x,z)}
\ge
\frac{n^{1+3\gamma-o(1)}}
{n^{2\gamma+o(1)}}
=
\boxed{
n^{1+\gamma-o(1)}.
}
\tag{14}
\]

For every occupied ordered pair choose one representative physical
three-edge path.

Create a directed supergraph
\[
\mathcal G_{\rm sup}
\]
whose vertices are the physical graph roots and whose directed superedge
\(x\to z\) is the chosen representative path.

There is at most one superedge per ordered pair, so the graph is simple as a
directed graph, and
\[
\boxed{
e(\mathcal G_{\rm sup})
\ge
n^{1+\gamma-o(1)}.
}
\tag{15}
\]

It has at most \(n\) vertices.

---

## 5. Germ colour is locally bounded on the supergraph

Colour each selected superedge by its exact six-jet/composite germ.

Fix a source vertex \(x\) and one germ \(G\).

Every incident superedge of colour \(G\) is represented by a physical native
three-edge path with fixed source graph root \(x\) and fixed germ \(G\).
Checkpoint 34 gives only
\[
M^{o(1)}
\tag{16}
\]
such paths.

Therefore
\[
\boxed{
\deg_G^+(x)\le M^{o(1)}.
}
\tag{17}
\]

By reversing the three-edge path and using the reversed alternating
Jacobian certificate,
\[
\boxed{
\deg_G^-(z)\le M^{o(1)}
}
\tag{18}
\]
for every target vertex \(z\).

Thus branch C is a genuinely dense simple supergraph carrying a two-sided
locally subpower exact-return colour.

---

## 6. Why this compression is lossless at the target exponent

The natural B03 path count has three extension factors:
\[
n^{1+3\gamma-o(1)}.
\]

A fixed ordered boundary pair can absorb at most the chosen threshold
\(n^{2\gamma+o(1)}\) in the light branch.  Dividing by exactly those two
extension powers leaves
\[
n^{1+\gamma-o(1)},
\]
the same superlinear exponent as the original A05 edge carrier.

So the superedge compression does not consume the cycle-rich exponent.

In the heavy branch, the same threshold leaves
\[
n^{2\gamma}
\]
arms; removing one further \(n^\gamma\) possible internal-root conflict load
still leaves
\[
n^\gamma
\]
pairwise private arms.

These are precisely the scales in branches B and C.

---

## 7. Updated successor

Branch A is a typed rooted-load problem and should be pulled back through
the exact B03 roles to existing shared-root / rooted two-port budgets.

Branch B is already a true physical theta with an exact-germ rainbow arm
colour.  Every two distinct arms have different exact composite
correspondences; their relative exact return is nonidentity.  The next
problem is an aggregate return-energy bound on this theta, not another path
fibre.

Branch C is a dense simple graph with locally subpower exact-germ colour.
The remaining issue is physical-root conflict between different superedges
when applying Janzer/rainbow cycle extraction.  This can be attacked by the
existing B03 properized-root conflict relations or by a rooted-conflict
dichotomy; boundary multiplicity and germ multiplicity are already paid.

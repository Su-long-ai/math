# C06 checkpoint — globally rainbow edge voltages do not force distinct theta-arm voltages

**Issue:** #27  
**Branch:** \`research/c06-counterexample-stress\`  
**Status:** PROVED combinatorial no-go for a tempting A05-theta shortcut. Scalar eighth remains open.

A05 proves a polynomial-arm common-boundary theta inside the maximal-band
exact-selector cell.  The theta can be globally rainbow in the existing A05
palette, and later C01 work allows the exact B04 edge voltage itself to be
added to the conflict palette.

It is tempting to infer:

> globally distinct edge voltages across the theta
> \(\Longrightarrow\) polynomially many distinct arm voltages.

That implication is false even for pairwise internally disjoint fixed-length
arms.

Therefore the A05 theta still needs a genuinely algebraic/non-coboundary path
argument (for example B03 hypersurface avoidance).  Edge-color rainbowness
alone cannot supply the missing path-voltage dispersion.

---

## 1. Abstract theta model

Fix integers
\[
L\ge1,\qquad k\ge2.
\]

Take two common boundary vertices
\[
x_*,y_*.
\]
For each
\[
1\le i\le L
\]
create an internally vertex-disjoint length-\(k\) arm
\[
\mathcal P_i
=
(e_{i,1},\ldots,e_{i,k})
\]
from \(x_*\) to \(y_*\).

Thus the graph is exactly a \(\theta_{k,L}\), with no unintended
cross-arm vertex overlap.

Assign one scalar edge-voltage label
\[
v_{i,j}
\]
to every edge.

The arm voltage is the oriented sum
\[
\mathcal V_i
=
\sum_{j=1}^k v_{i,j}.
\tag{1}
\]

---

## 2. All edge labels may be globally distinct while every arm sum is equal

Choose pairwise distinct positive integers
\[
a_1,\ldots,a_L.
\]

For \(k=2\), put
\[
v_{i,1}=a_i,
\qquad
v_{i,2}=-a_i.
\tag{2}
\]

If the \(a_i\)'s are chosen with no relation
\[
a_i=-a_j,
\]
then all \(2L\) edge labels are globally distinct, while
\[
\boxed{
\mathcal V_i=0
\quad\text{for every }i.
}
\tag{3}
\]

For any fixed \(k>2\), first choose
\[
k-2
\]
additional arm-specific labels
\[
b_{i,1},\ldots,b_{i,k-2}
\]
so that all labels used over all arms are distinct.  Then choose one further
fresh label \(a_i\) and define the last edge label by
\[
v_{i,k}
=
H-a_i-\sum_{j=1}^{k-2}b_{i,j},
\tag{4}
\]
for one prescribed common arm voltage \(H\).

By choosing the positive labels recursively with rapidly separated
magnitudes, the values in (4) avoid every previously used edge label.
Therefore all
\[
kL
\]
edge voltages are globally distinct while
\[
\boxed{
\mathcal V_i=H
\quad(1\le i\le L).
}
\tag{5}
\]

The construction works over \(\mathbf Q\), over sufficiently large prime
fields after avoiding finitely many collisions, and for either alternating
orientation convention by absorbing the signs into the chosen edge labels.

---

## 3. Consequence for the A05 theta interface

A05's conflict-free theta guarantees that an edge-attached label with
subpower local multiplicity may be made globally rainbow.

C01 proves that fixed exact B04 edge voltage has subpower local multiplicity
on the relevant nonzero-carry branch, so edge voltage can indeed be placed
in that palette.

The abstract construction above proves that these two facts alone do **not**
imply
\[
\#\{\mathcal V(\mathcal P_i)\}
\gg L^{1-o(1)}.
\tag{6}
\]

In particular, the argument

\[
\text{edge-voltage rainbow}
\Rightarrow
\text{arm-voltage rainbow}
\Rightarrow
\text{nonzero return on most arm pairs}
\]
is invalid.

No amount of conflict-graph properization that sees only one edge at a time
can repair this logical gap.

---

## 4. Strongest surviving formulation

To force arm-voltage dispersion, one needs a label that is genuinely
attached to an entire path or to interacting consecutive turns.

The available physical mechanism is B03's four-coordinate code
\[
(D_1,Q_1,D_2,Q_2)
\]
on a root-private three-edge segment.

C06's augmented-code theorem proves that after also fixing the graph boundary
and middle graph anchor, this code determines the full three-edge path modulo
\(p\) up to at most 108 branches.

Therefore the correct successor is not another edge-color refinement.  It is:

> prove that the relevant arm return/voltage invariant is a nonconstant
> bounded-degree function of one bounded collection of consecutive B03 turn
> codes on the common-boundary theta.

Then B03 hypersurface avoidance can force many values.

The no-go above shows why the nonconstancy must be algebraic, not inferred
from rainbowness.

---

## 5. Scope

This is an abstract countermodel, not a physical cubic extremizer.

It refutes only deductions that use:

- common boundary;
- internal vertex-disjointness;
- fixed arm length;
- global edge-voltage rainbowness;

and no additional algebraic dependence between neighboring edge voltages.

The physical cubic problem may still force arm-voltage dispersion through
the B03/B04 equations.  That is exactly the surviving Route-B task.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.

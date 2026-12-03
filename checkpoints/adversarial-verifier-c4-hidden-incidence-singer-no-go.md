# Adversarial verifier — Singer realizes the hidden \(K_4\) incidence and all four induced \(C_6\)'s

**Audited main:** the new private-\(C_4\) hidden vertex-edge incidence reduction.  
**Status:** exact abstract countermodel at the additive-incidence level. The new hidden holes are real and useful, but their support pattern plus the two popular \(K_4\) marginals still does not close the branch without the actual integer/cubic raw-root structure.

Let
\[
S\subset G=\mathbf Z/v\mathbf Z,
\qquad
v=q^2+q+1,
\qquad
|S|=q+1=:n
\]
be a Singer perfect difference set.

Every nonzero group element has one unique ordered representation
\[
d=s'-s,
\qquad
s,s'\in S.
\tag{1}
\]

As proved in the preceding verifier checkpoint, there are
\[
\Theta(n^6)
\]
normalized four-vertex scalar configurations
\[
(v_0,v_1,v_2,v_3)
\]
for which the six directed differences
\[
v_j-v_i,\qquad i<j,
\]
have six unique representing root pairs which are pairwise endpoint-disjoint.

Fix one such tetrahedron.

## 1. The six unique difference pairs canonically define the six translate blocks

For every edge \(ij\), write the unique Singer representation
\[
v_j-v_i
=
s_j^{ij}-s_i^{ij},
\qquad
s_i^{ij},s_j^{ij}\in S.
\tag{2}
\]

Define
\[
\boxed{
b_{ij}
=
v_i-s_i^{ij}
=
v_j-s_j^{ij}.
}
\tag{3}
\]

Then
\[
v_i-b_{ij}=s_i^{ij}\in S,
\qquad
v_j-b_{ij}=s_j^{ij}\in S.
\tag{4}
\]

So the two intended incidences of every \(K_4\) edge column are positive.

The twelve positive scores
\[
\{s_i^{ij}:i\in\{j,k\},\ 0\le j<k\le3\}
\]
are pairwise distinct by the endpoint-disjoint choice of the six difference
representations.

## 2. Every nonincident cell is automatically a true hole

Take
\[
k\notin\{i,j\}.
\]

Suppose for contradiction that
\[
v_k-b_{ij}\in S.
\tag{5}
\]

Then
\[
v_k-v_i
=
(v_k-b_{ij})-(v_i-b_{ij})
\]
is an ordered representation of the nonzero difference \(v_k-v_i\).

By Singer uniqueness, it must be exactly the selected representation attached
to edge \(ik\).

But its second endpoint is
\[
v_i-b_{ij}=s_i^{ij},
\]
so the selected edge-\(ik\) root pair shares a root with the selected
edge-\(ij\) pair.

This contradicts the six-edge endpoint-disjointness.

Therefore
\[
\boxed{
v_k-b_{ij}\notin S
\qquad(k\notin\{i,j\}).
}
\tag{6}
\]

Hence the exact \(4\times6\) incidence matrix is
\[
\boxed{
1_S(v_k-b_{ij})=1
\iff
k\in\{i,j\}.
}
\tag{7}
\]

This is precisely the hidden vertex-edge incidence matrix of \(K_4\) from
main, with twelve positive and twelve negative cells.

## 3. All four face hexagons are induced

Restrict (7) to any triangular face
\[
\{i,j,k\}
\]
and its three edge columns
\[
b_{ij},b_{jk},b_{ik}.
\]

The six vertex-edge incidences are positive and the three cross-incidences
are negative.

Thus every face is a genuine induced \(C_6\) in the translate graph
\[
v\sim b
\Longleftrightarrow
v-b\in S.
\]

All four induced hexagons coexist on the same four positions, six blocks and
twelve distinct positive scores.

So the hidden-hole strengthening itself is fully compatible with a perfect
difference-set model.

## 4. The physical-position \(K_4\) is maximally popular

For Singer,
\[
r(d)=1\qquad(d\ne0)
\]
and
\[
R_t=n^2+n-1
\qquad(t\ne0).
\]

All six physical differences
\[
v_j-v_i
\]
are nonzero.

Therefore
\[
\boxed{
R_{v_j-v_i}=n^2+n-1
}
\tag{8}
\]
on all six physical edges.

Moreover every selected rooted anchor has
\[
B_{a',a}
=
n^2-O(n),
\]
so all six rooted proper books are also maximally broad.

Thus the physical-position popular \(K_4\) and the six-book condition both
hold automatically at the scale
\[
U\asymp n^2.
\]

## 5. The three genuine matching levels are nonzero

Define the three opposite-block differences exactly as in main:
\[
t_0=b_{23}-b_{01},
\qquad
t_1=b_{13}-b_{02},
\qquad
t_2=b_{12}-b_{03}.
\tag{9}
\]

Suppose, for example,
\[
t_0=0.
\]
Then
\[
b_{23}=b_{01}=b.
\]

By construction the one translate \(b+S\) contains
\[
v_0,v_1,v_2,v_3.
\]

Hence the six physical differences are represented by the six pairs among
the four roots
\[
v_0-b,\ldots,v_3-b.
\]

Those six representations share endpoints heavily, contradicting the chosen
pairwise endpoint-disjoint Singer representations.

Therefore
\[
t_0\ne0.
\]
The same argument gives
\[
\boxed{
t_0,t_1,t_2\ne0.
}
\tag{10}
\]

Thus
\[
\boxed{
R_{t_0}=R_{t_1}=R_{t_2}=n^2+n-1.
}
\tag{11}
\]

So the three matching star levels are simultaneously high as well.

Pairwise differences \(t_i-t_j\) need not be declared nonzero here; the new
double-\(K_4\) successor only requires the three star levels before any
additional high-fibre hypothesis.

## 6. Sharpened no-go for the new \(C_4\) frontier

The following entire package can coexist on
\[
\Theta(n^6)
\]
normalized scalar tetrahedra in the Singer model:

- nonzero chord multiplicity exactly one;
- six endpoint-disjoint rooted anchor secants;
- six rooted proper books of size \(n^2-O(n)\);
- all six physical-position scalar differences at \(R\asymp n^2\);
- the exact \(4\times6\) vertex-edge incidence pattern;
- twelve true nonincidences / holes;
- four induced incidence \(C_6\)'s sharing the same twelve positive cells;
- three genuine nonzero opposite-block levels with \(R\asymp n^2\).

Therefore neither of the following, by itself, can close the physical
private-\(C_4\) count:

1. a support-only induced-face-hexagon theorem;
2. a double-popular-\(K_4\) theorem using only the scalar \(R\)-weights and
   the \(0/1\) incidence pattern.

This is an abstract additive-incidence countermodel, not an integer cubic
counterexample.

## 7. What information is still absent from Singer

The new main raw-curl atlas keeps information which this model does not
possess:

- twelve **actual integer roots** of one fixed cubic;
- four true same-level records for each opposite matching;
- ordinary and quadratic raw defects;
- the Hamiltonian finite differences
  \[
  \Delta_H,\Delta_V
  \]
  on the same twelve roots;
- the pure-cubic relation tying the cubic curl to the ordinary curl;
- five-root adjacency geometry between neighboring atlas records.

Those are genuine new physical coordinates, not scalar/book marginals.

The verifier conclusion is therefore positive as well as negative:

> after the Singer test, the raw-curl / same-root moment atlas is the
> highest-value surviving \(C_4\) information.

Any next short-branch theorem should use that atlas or an integer
variable-horizontal incidence estimate. Recounting the hidden holes or the
two scalar \(K_4\)'s at the support level cannot distinguish the Singer
geometry.

No scalar-eighth closure is claimed.


---

## Addendum — broad rooted books do not amplify compatible hidden-\(K_4\) atlas multiplicity

The Singer model gives an even sharper obstruction to using the six book
sizes as multiplicity for the coupled-curl critical cut.

Fix one of the scalar tetrahedra from the construction and one physical edge
\[
(v_i,v_j),
\qquad
h=v_j-v_i\ne0.
\]

A hidden-\(K_4\) block column compatible with these two physical positions is
a translate parameter \(b\) such that
\[
v_i-b\in S,
\qquad
v_j-b\in S.
\tag{12}
\]

But then
\[
h
=
(v_j-b)-(v_i-b)
\]
is an ordered difference representation of \(h\) by two roots of the Singer
set.

Singer uniqueness says there is exactly one ordered pair
\[
(s_i,s_j)\in S^2
\]
with
\[
s_j-s_i=h.
\]

Hence
\[
\boxed{
b=v_i-s_i=v_j-s_j
}
\tag{13}
\]
is the **unique** compatible block column for the fixed physical edge.

This is true even though the rooted proper book attached to the same anchor
secant has
\[
B_{a',a}=n^2-O(n)
\]
marks.

Therefore:

\[
\boxed{
\text{rooted book size }\asymp n^2
\quad\text{but}\quad
\text{compatible hidden-block multiplicity }=1.
}
\tag{14}
\]

For the whole scalar tetrahedron, all six compatible block columns are
therefore uniquely determined. The compatible hidden-\(K_4\) atlas
multiplicity is one, not the product of the six broad book sizes.

### Verifier consequence

The coupled-curl critical carrier
\[
O_P(n^{11})
\]
cannot be amplified by simply multiplying by
\[
\prod_{e\in E(K_4)}B_e.
\]

A valid amplification theorem must prove that **physical proper switches**
from the six rooted books remain jointly compatible with one common
four-star / hidden-\(K_4\) incidence after the switch.

Marginal book cardinality gives no such statement.

This separates two notions which must not be conflated:

1. a rooted book mark supplies an alternative proper four-root record around
   one secant;
2. a compatible hidden-\(K_4\) block must contain the prescribed pair of
   physical position vertices in the same translate column.

The Singer model has many of the first and exactly one of the second.

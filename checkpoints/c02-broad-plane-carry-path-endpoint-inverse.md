# C02 checkpoint — broad fixed-level planes are physical carry paths, not two-dimensional clouds

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED endpoint-realized carry-path inverse for the nontypical fixed-level concentration branch. Scalar eighth remains OPEN.

The previous checkpoints reduce any genuine fixed-level failure to a large
actual state-plane concentration
\[
Q_G(t)=\sum_CU_C(t;G)^2.
\]

This checkpoint identifies the internal structure of every broad plane.

Fix
\[
t=pK\ne0
\]
and one alternate residue score plane \(C\).

Choose the representative \(\bar C\in\{0,\ldots,p-1\}\).  For an exact
integer carry \(k\), let
\[
\boxed{
r_C(k)
=
\#\{U=(u,v)\in A^2:
P(u)+P(v)=\bar C+pk\}.
}
\tag{1}
\]

Then
\[
d_C=\sum_kr_C(k).
\]

A physical state at exact level \(t\) joins one alternate pair of carry
\(k\) to another of carry
\[
k-K,
\]
because
\[
T(U)-T(V)=pK=t.
\]

Thus the fixed-level state family in plane \(C\) is supported on the
one-dimensional carry graph
\[
\boxed{
k\longleftrightarrow k-K.
}
\tag{2}
\]

After removing the unique exact pair-score value at which the depressed
binary cubic sum can have a large fibre, every active carry edge supports
only
\[
M^{o(1)}
\]
physical records, and every physical root belongs to only
\[
M^{o(1)}
\]
records of this fixed \((C,t)\)-plane.

Consequently a plane with
\[
U_C(t;G)=U
\]
contains
\[
\boxed{
U/M^{o(1)}
}
\tag{3}
\]
pairwise physically root-disjoint four-root records.

Moreover the active carry graph is a union of finite integer paths.  For
every threshold \(L\ge1\), after a subpower loss it obeys the exact
dichotomy:

1. **long-chain branch:** at least half of the active carry edges lie in
   components of length at least \(L\); or
2. **short-arc branch:** there are at least
   \[
   \boxed{
   U/(L\,M^{o(1)})
   }
   \tag{4}
   \]
   disjoint carry components of length \(<L\).

Every long component of length \(\ell\) supplies \(\ell+1\) actually
occupied exact pair-score values in one arithmetic progression
\[
\boxed{
S_0,\ S_0+t,\ \ldots,\ S_0+\ell t.
}
\tag{5}
\]

So the nontypical broad-plane residual is now an exact integer progression
problem, not a residue-plane incidence abstraction.

---

## 1. Exact carry representation

For one state
\[
q=(x,y,z,w)
\]
write
\[
U=(x,w),
\qquad
V=(y,z).
\]

At exact level \(t=pK\),
\[
T(U)-T(V)=t.
\]

If
\[
T(U)=\bar C+pk,
\]
then
\[
T(V)=\bar C+p(k-K).
\]

Thus every state is an edge of (2).

The original row restriction \(N_g\asymp G\), endpoint masks and all later
generic deletions merely remove some of these edges.

---

## 2. Uniform carry-edge multiplicity away from one exact sum

Use the affine depression from the preceding checkpoint:
\[
27a^2(P(u)+P(v))-2\mu
=
X^3+\kappa X+Y^3+\kappa Y.
\]

There is at most one exact pair-score
\[
S_*
\]
for which the right side has zero prescribed value.  For every
\[
S\ne S_*,
\]
the binary divisor argument gives
\[
\boxed{
r(S)\le D:=M^{o(1)}.
}
\tag{6}
\]

Hence if neither endpoint carry of one active edge corresponds to \(S_*\),
the number of physical ordered pair choices on that carry edge is at most
\[
D^2.
\tag{7}
\]

Only the two possible carry edges incident to the unique \(S_*\)-vertex can
violate (7).

They belong to the known zero-sum/rank-one exceptional sector and may be
kept separate.  Removing them changes the support of one \(C\)-plane by at
most one exceptional carry vertex and two carry edges.

Write
\[
U_C^{\rm clean}
\]
for the remaining state count.

Then the number \(E_C\) of distinct active carry edges satisfies
\[
\boxed{
E_C\ge U_C^{\rm clean}/D^2.
}
\tag{8}
\]

---

## 3. Fixed physical root degree inside one plane

Fix a physical root \(x_0\) and one of its four roles in a state of
plane \(C\).

The partner in the same alternate pair must satisfy
\[
P(v)\equiv C-P(x_0)\pmod p.
\]

On the standard root core a cubic congruence has only \(O(1)\) residue
solutions and subpower physical lifts.  Therefore there are only
\[
M^{o(1)}
\]
possible same-pair partners \(v\).

Once that alternate pair is fixed, its exact integer pair-score is fixed,
and the level relation \(t\) prescribes the exact pair-score of the opposite
alternate pair.

Away from \(S_*\), the opposite pair has only \(M^{o(1)}\) physical
realizations by (6).

Hence
\[
\boxed{
\deg_{\rm record}(x_0;C,t)
\le M^{o(1)}
}
\tag{9}
\]
on the clean branch.

This holds for each of the four roles.

---

## 4. Physical matching inside one broad plane

Consider the four-uniform hypergraph whose hyperedges are the clean
physical records in the fixed \((C,t,G)\)-plane.

By (9), its maximum physical-root degree is
\[
M^{o(1)}.
\]

Greedy matching therefore gives a pairwise root-disjoint record family of
size
\[
\boxed{
\gg U_C^{\rm clean}/M^{o(1)}.
}
\tag{10}
\]

Thus broad true-state population is witnessed by an equally broad
collection of genuine endpoint-disjoint records.

No Cartesian envelope is being substituted for the physical state set.

---

## 5. Carry components are paths

Because
\[
K\ne0,
\]
the full graph on \(\mathbb Z\) with edges
\[
k\leftrightarrow k-K
\]
is a disjoint union of bi-infinite paths, one for each residue class modulo
\(|K|\).

Any finite active subgraph is therefore a union of finite path components.

Let their edge lengths be
\[
\ell_1,\ldots,\ell_m,
\qquad
\sum_i\ell_i=E_C.
\]

Fix \(L\ge1\).

If
\[
\sum_{\ell_i\ge L}\ell_i\ge E_C/2,
\]
we are in the long-chain branch.

Otherwise more than \(E_C/2\) edges lie in components with
\[
\ell_i<L.
\]
Each such component contains fewer than \(L\) edges, so the number of short
components is at least
\[
\frac{E_C}{2L}.
\]

Using (8),
\[
\boxed{
\#\{\text{short carry arcs}\}
\ge
U_C^{\rm clean}/(2LD^2).
}
\tag{11}
\]

This proves (4) after absorbing subpower factors.

---

## 6. Exact arithmetic progression on a long component

Take a component
\[
k_0,\ k_0-K,\ \ldots,\ k_0-\ell K.
\]

The corresponding occupied exact pair-score values are
\[
\bar C+pk_0,\ 
\bar C+p(k_0-K),\ \ldots.
\]

Since
\[
pK=t,
\]
these are
\[
\boxed{
S_0,\ S_0-t,\ \ldots,\ S_0-\ell t.
}
\tag{12}
\]

Every vertex is actually occupied by at least one ordered physical pair.

Thus a long carry component is a genuine exact pair-score arithmetic
progression with step \(t\), not merely a modular progression.

---

## 7. Insert the L2 concentration inverse

Suppose, as in
\`c02-fixed-level-actual-state-l2-concentration.md\`,
one endpoint has
\[
Q_G(t)\ge n^{2+\kappa-o(1)}.
\]

Then polynomially many planes carry
\[
U_C\ge n^{\kappa-o(1)}
\]
and at least half of the \(Q_G\)-mass.

Choose any
\[
L=n^\lambda
\]
with \(0<\lambda<\kappa\).

For every such broad plane, after the one exceptional carry vertex is
separated, either:

### A. long exact-score chain
a positive fraction of its states lie on carry paths of length
\[
\ge n^\lambda,
\]
hence on actual pair-score arithmetic progressions of that length and step
\(t\); or

### B. many disjoint short arcs
the plane contains at least
\[
n^{\kappa-\lambda-o(1)}
\]
separate carry components, together with
\[
n^{\kappa-o(1)}
\]
root-disjoint physical records.

Thus the large-\(Q\) residual cannot hide in one amorphous broad plane.

---

## 8. What this distinguishes

The fixed shift
\[
\tau=D-C
\]
between two score planes is one outer difference label.

The fixed exact level
\[
t=pK
\]
inside one state plane is a **different** translation: it acts on the exact
integer pair-score carries within that plane.

This checkpoint keeps those roles separate.

In particular:

- many state pairs sharing the same outer \(\tau\) do not imply one carry
  arc;
- one long carry arc is an actual exact-score progression inside a single
  \(C\)-plane;
- many short carry arcs are genuinely disjoint exact-level state
  components.

This is the distinction requested by the current C02 owner routing.

---

## 9. Successor

The nontypical fixed-level branch now splits into two concrete arithmetic
tasks.

### Long-chain route
Apply the existing actual-score progression / short-window machinery to the
pair-score progression (12), keeping in mind that its vertices are sums of
two physical cubic values rather than single chord differences.  A valid
transfer must preserve that distinction.

### Short-arc route
Use the root-disjoint records from (10) across the polynomial family of
broad \(C\)-planes.  The next target is a cross-plane incidence bound for
the nonzero product-difference label which gains from the fact that each
plane contributes many disjoint physical states rather than a Cartesian
cloud.

No forgotten-code Jacobian or new Fourier projector is involved.

No global STATUS.md or HANDOFF.md edit is made.

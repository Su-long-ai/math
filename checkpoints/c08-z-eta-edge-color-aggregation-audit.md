# C08 checkpoint 03 — fixed-((z,eta)) fourth trace does not direct-sum for free

**Status: PROVED integration obstruction / exact successor isolated.**

Main commit `02bd3a0722b0f2dad2d8d1c337411eae59955f1f`
proves the weighted fourth-trace estimate at target scale on each fixed
physical graph
[
E_{D,z,eta},qquad z=DeltaTau,quad eta
e0.
]

The local theorem is accepted here.  This checkpoint audits only the next
integration arrow: whether different edge colors ((z,eta)) may be summed
as an orthogonal/direct-sum family on the original record Hilbert space.

They may not be, merely because they partition physical edges.

## 1. (z) and (eta) are edge labels

For two same-level records (q_0,q_1),
[
z=Tau(q_1)-Tau(q_0)
]
depends on the ordered pair.

The affine-center variable used by the natural-coordinate graph satisfies
[
eta
=
Theta-	au
=
rac{3igl((Delta k)^2-(DeltaTau)^2igr)}
     {8,DeltaSigma}
]
on the live (DeltaSigma
e0) branch.

Thus neither (z) nor (eta) is a label of one physical record alone.
A fixed record can participate in many different ((z,eta))-colored edges.

Therefore
[
E=igsqcup_{z,eta}E_{z,eta}
]
is an **edge partition**, not a vertex-space orthogonal decomposition.

## 2. Sharp matching countermodel

Let the physical vertex set be
[
X=mathbf Z/Nmathbf Z.
]
For each exact shift (zin X), define
[
A_z(i,j)=rac1N,1_{{j=i+z}}.
]

Every fixed-(z) graph is a perfect matching.  Hence it has:

- source and target degree (1);
- no nontrivial same-color (C_4);
- the strongest possible codegree bound;
- exact edge partition across the (N) colors.

Moreover
[
A_z^ast A_z=rac1{N^2}I,
]
so
[
oxed{|A_z|_{S_4}^4=rac1{N^3}.}
]

Summing the fixed-color fourth powers gives only
[
sum_z|A_z|_{S_4}^4
=
rac1{N^2}.
]

But
[
sum_z A_z
=
rac1Nmathbf 1mathbf 1^ast,
]
which has one singular value (1).  Therefore
[
oxed{
left|sum_zA_zight|_{S_4}^4=1.
}
]

So the all-color operator is larger than the naive fourth-power direct sum
by the full factor
[
N^2.
]

The exact regression is
[
	exttt{experiments/c08_edge_color_direct_sum_counterexample.py}
]
(commit `b8735975c2583a622bf0ed986d2580ae9dbb5b26`).

This model already has perfect-matching fixed-color graphs, so stronger
within-((z,eta)) codegree alone cannot repair the aggregation.

## 3. What main's weighted holonomy theorem still proves

The fixed-((z,eta)) theorem remains valuable:

[
rac1{p-1}
sum_chi
|mathsf A_{chi;z,eta}|_{S_4}^4
ll
n^{-2+o(1)}
]
at the true atom scale.

It correctly uses:

- the actual sparse physical mask;
- the true atom cap;
- exact multiplicative-character holonomy;
- (K_{2,13})-type codegree inside the surviving bucket exceptions.

Nothing in this C08 audit challenges that local estimate.

What is false is only the unproved implication
[
{	ext{target fourth trace for every }(z,eta)}
Longrightarrow
{	ext{target fourth trace after summing all }(z,eta)}.
]

## 4. Exact sufficient replacements

A valid global integration needs one of the following additional structures.

### A. A genuine Plancherel identity before edge duplication

If a surrounding transform gives operators
[
mathcal P_{z,eta}
]
satisfying a vertex-level square-function inequality
[
sum_{z,eta}
|mathcal P_{z,eta}f|_2^2
le
M^{o(1)}|f|_2^2,
]
then the fixed-color estimates may be inserted after that decomposition.

The transform must act before a record coefficient is copied into all
incident ((z,eta))-edges.

### B. Orthogonal initial/final spaces

A literal direct sum is valid if, for distinct colors (c
e c'),
[
A_c^ast A_{c'}=0
quad	ext{and/or}quad
A_cA_{c'}^ast=0.
]
The physical (DeltaTau) shift partition does not have this property
automatically.

### C. A weighted cross-color trace theorem

One may instead bound the cross terms directly:
[
sum_{c_1,c_2,c_3,c_4}
operatorname{Tr}
(A_{c_1}A_{c_2}^ast A_{c_3}A_{c_4}^ast)
]
using an additional exact label, signed phase, or energy theorem.
This is the non-orthogonal alternative.

## 5. Relation to the exact natural-shift theorem

Main commit
`e8b820e31f8967c5819802a06082b12941172501`
proves that a fixed exact triple shift
[
(DeltaSigma,DeltaTau,Delta k)=(u,z,y)
]
has at most (12n^4) physical pairs, and rewrites
[
W_square=rac94(y^2-z^2).
]

That is a genuine fibre bound, but it is still an edge-label theorem.
It does not by itself make the (z)-sum orthogonal.

The same warning applies to any exact-(	au) or exact-shift decomposition
unless its proof supplies a true Fourier/Plancherel norm identity on the
vertex coefficients.

## 6. Updated dependency ledger

| Arrow | C08 verdict |
|---|---|
| fixed ((z,eta
e0)) weighted character-averaged fourth trace | PROVED IN SCOPE |
| fixed-color graph codegree / holonomy classification | PROVED IN SCOPE |
| edge colors ((z,eta)) partition physical edges | PROVED |
| edge partition implies vertex-space direct sum | **FALSE** |
| fixed-color (S_4) estimates sum without cross-color terms | **FALSE** |
| exact triple-shift fibre bound alone pays color aggregation | INSUFFICIENT |
| vertex-level Plancherel / weighted cross-color trace | OPEN |

## 7. Highest-value successor

The precise next audit is the A02 exact-(	au) hybrid theorem.

The question is not whether it has a good scalar exponent.  The question is
whether its proof gives a **vertex-level square function before edge
replication** whose coordinates can carry (z) and (eta), or whether
(	au) is merely another edge label.

If the former holds, combine that Plancherel identity with main's fixed
((z,eta)) fourth trace.  If the latter, the same replication obstruction
remains and one needs a genuine cross-color trace theorem.

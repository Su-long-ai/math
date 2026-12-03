# C4 / ℓ=2: double popular K4 and four induced incidence hexagons

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** exact structural reduction.  The unrestricted (ell=2) count remains OPEN.

This note continues the switch-closed / six-rooted-book reductions on the same
canonical twelve-score hollow lift.

The key new observation is that the hollow lift itself contains an exact
**induced vertex-edge incidence graph of (K_4)**.  Thus the statement
“(ell=2) has no holes” is true only in the original (2	imes2) scalar
rectangle grid.  After retaining the six genuine translate blocks forced by
hereditary privacy, the same object contains twelve true missing score
incidences and four induced six-cycles.

No signed operator or same-prime transfer is used.

## 1. Exact (4	imes6) incidence matrix

Let
[
S=P(A).
]
A selected hollow lift consists of four physical positions
[
v_0,v_1,v_2,v_3
]
and six genuine positive translate blocks
[
b_{ij}=b_{ji},qquad 0le i<jle3,
]
with
[
v_i-b_{ij}in S,qquad v_j-b_{ij}in S.
	ag{1}
]

Hollowness says that no three of the four physical positions lie in one
translate of (S).  Therefore if
[
k
otin{i,j},
]
then
[
oxed{
v_k-b_{ij}
otin S.
}
	ag{2}
]
Indeed (1) together with (v_k-b_{ij}in S) would place
(v_i,v_j,v_k) in the single translate (b_{ij}+S), contradicting the
hollow condition.

Hence on the selected four rows and six columns,
[
oxed{
1_S(v_k-b_{ij})=1
iff
kin{i,j}.
}
	ag{3}
]

There are exactly twelve positive cells and twelve negative cells.  The
matrix is the vertex-edge incidence matrix of (K_4).

The twelve positive scores in (1) are pairwise distinct on the chosen
twelve-score lift.

## 2. Every triangular face is a genuine induced (C_6)

Fix three physical vertices, say (i,j,k), and the three block columns
[
b_{ij},quad b_{jk},quad b_{ik}.
]
Equation (3) gives the six positive incidences
[
egin{aligned}
&v_i-b_{ij}, v_j-b_{ij},\
&v_j-b_{jk}, v_k-b_{jk},\
&v_i-b_{ik}, v_k-b_{ik}
end{aligned}
in S,
	ag{4}
]
and simultaneously the three cross nonincidences
[
oxed{
v_k-b_{ij},quad
v_i-b_{jk},quad
v_j-b_{ik}

otin S.
}
	ag{5}
]

Thus the bipartite translate graph
[
vsim bquadLongleftrightarrowquad v-bin S
	ag{6}
]
contains an induced (C_6) on these six vertices.

There are four such induced hexagons, one for every triangular face of the
physical (K_4).  They are not independent: together they use exactly the
same four physical positions, six block offsets, and twelve positive scores.

This is stronger than merely saying that the selected face is a proper
six-distinct-root secant triangle.

## 3. High rooted proper degree makes every physical edge a high scalar level

For a selected actual ordered root pair ((a_{ij},b_{ij}^{m root}))
representing the physical edge
[
d_{ij}=v_j-v_i=P(a_{ij})-P(b_{ij}^{m root}),
]
the rooted proper book is
[
mathcal D_{a_{ij},b_{ij}^{m root}}(d_{ij}).
]

Every mark (q) in this book has genuine chord representations of
[
q,qquad q-d_{ij}.
]
Therefore in the scalar autocorrelation
[
R_{d_{ij}}
=
sum_q r(q)r(q-d_{ij})
	ag{7}
]
the mark (q) contributes at least one.

Consequently
[
oxed{
R_{d_{ij}}
ge
|mathcal D_{a_{ij},b_{ij}^{m root}}(d_{ij})|.
}
	ag{8}
]

After the six-edge pruning from the previous checkpoint,
[
|mathcal D_{a_{ij},b_{ij}^{m root}}(d_{ij})|
> cU/sqrt n
]
for all six physical edges.  Hence
[
oxed{
R_{v_j-v_i}>cU/sqrt n
qquad(0le i<jle3).
}
	ag{9}
]

So the four physical positions themselves form a second popular scalar
(K_4):
[
{v_0,v_1,v_2,v_3}
]
has all six pairwise differences in the level set
[
{d:R_d>cU/sqrt n}.
	ag{10}
]

## 4. The other scalar K4 comes from the three matchings

Normalize the six block offsets as in the four-star checkpoint:
[
b_{01}=0,quad b_{02}=x,quad b_{03}=y,
]
[
b_{23}=t_0,quad b_{13}=x+t_1,quad b_{12}=y+t_2.
	ag{11}
]

On the switch-closed minimal bad core,
[
R_{t_0}asymp U,qquad
R_{t_1}ge U,qquad
R_{t_2}ge U.
	ag{12}
]

For one exact three-level fibre of multiplicity (K), the previous
six-scalar-clique lemma further gives
[
R_{t_i-t_j}ge M^{-o(1)}K
qquad(0le i<jle2),
	ag{13}
]
where (t_0,t_1,t_2) are compared with the vertex (0).

Thus a surviving hollow object carries two coupled scalar configurations:

1. a **physical-position (K_4)** whose six differences have mass
   (>cU/sqrt n);
2. a **matching-level (K_4)** on
   [
   {0,t_0,t_1,t_2},
   ]
   whose three star edges have mass at least (U), while a high exact-fibre
   multiplicity forces the other three difference edges to be high too.

The two K4s are not independent: both are encoded by the same ten numbers
[
(v_0,ldots,v_3; b_{01},ldots,b_{23})
]
and the same twelve score incidences (3).

## 5. Why this is genuinely new relative to the original (ell=2) grid

The original induced-necklace reduction says correctly that an
(ell=2) scalar rectangle has no off-cycle cells in its (2	imes2)
cross grid.  Hence that representation alone supplies no missing-difference
constraint.

The hollow lift enlarges the state before forgetting the witnesses.  In the
translate graph (6), the same object has the twelve exact holes (2).
Therefore the short branch has a hidden induced structure that is destroyed
if the six block offsets are discarded.

This gives a new positive route:
[
oxed{
	ext{private }C_4
longrightarrow
	ext{hollow vertex-edge incidence of }K_4
longrightarrow
4	ext{ coupled induced }C_6.
}
	ag{14}
]

## 6. Why the existing (mathcal I_3(U)) theorem cannot simply be reused

The induced hexagons in (14) are cycles in the graph
[
vsim biff v-bin S.
]
The right vertices are translate-block offsets (b_{ij}), not the
right-shore score vertices (Y_i) of the original fixed-scalar graph
[
t-X_i+Y_jin V.
]

In particular:
- the six positive edges in (4) are individual scores in (S), not
  complementary chord marks in (V);
- there is no single inherited ancestor scalar (t) whose (R_t)-dyad
  supplies the six incidence edges;
- the old (mathcal I_3(U)) normalization therefore does not transfer
  verbatim.

So it would be a type error to call these old length-six necklace codes and
apply the (U^4/n) budget directly.

What *does* transfer is the philosophy: the missing cells are now literal
integer nonincidences in the full original (S), and all four induced
hexagons share a common twelve-root realization.

## 7. Exact successor

The highest-value successor is a new weighted transfer lemma for the induced
incidence pattern (3), retaining at least one of the two popular-K4
structures.

Two sufficient forms would close a substantial part of the short branch.

### A. Popular-face hexagon bound

Prove a target-scale upper for induced hexagons (4)--(5) whose three physical
side differences all satisfy
[
R_dge T,
qquad T=U/sqrt n,
]
and then exploit that a hollow (K_4) supplies four such faces sharing all
twelve positive scores.

### B. Double-K4 incidence bound

Directly bound the number of exact (4	imes6) patterns (3) under
[
R_{v_i-v_j}ge U/sqrt n
]
on all six physical differences and
[
R_{t_0},R_{t_1},R_{t_2}ge U.
]
This keeps the positive scalar information on both sides and avoids
separating the three-level map from the proper-book data.

A bound obtained after replacing the twelve zero cells by arbitrary entries
or after summing out all physical differences returns to the shifted cubic
sixth-moment barrier and is not a new closure.

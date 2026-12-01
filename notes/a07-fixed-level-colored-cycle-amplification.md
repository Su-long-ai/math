# A07 — fixed-level long-cycle amplification with rooted arithmetic colors

**Status: PROVED reduction.**  This specializes the repository's
endpoint-disjoint cycle transfer to one hypothetical bad nonzero fixed level
and strengthens the extracted cycles using A07's rooted (h,A,B) fibre
bounds.

It does **not** prove the fixed-level target.  Its purpose is to replace the
single-star obstruction by a bounded-length genuine-cycle obstruction with
extra arithmetic separation on every cycle edge.

Work in the depressed coordinate
[
f(u)=u^3+kappa u
]
and fix one nonzero level
[
	au=f(u_1)-f(u_2)-f(u_3)+f(u_4)
e0.
]
Let (mathcal E_	au) be a family of ordered four-distinct actual records
and write
[
m=|mathcal E_	au|.
]

For compatibility with
`notes/quantitative-disjoint-cycle-transfer.md`, reorder each record as
[
(x,y,c,d)=(u_1,u_2,u_4,u_3),
]
so its score is
[
f(x)-f(y)+f(c)-f(d)=	au.
	ag{1}
]

Define the A07 edge colors
[
h=x-y-d+c,
]
[
A=(x-y)(c-d),
qquad
B=(x-d)(c-y).
	ag{2}
]

## 1. Rooted arithmetic colors have subpower local multiplicity

The rooted A07 theorem
`a07-rooted-fixed-level-factorization.md` gives, in every physical slot,
[
d_{	au,h}(x)ll M^eta,
qquad
d_{	au,A}(x)ll M^eta,
qquad
d_{	au,B}(x)ll M^eta.
	ag{3}
]

Thus, after the four endpoint roles are separated as in the existing cycle
transfer, at either graph endpoint a prescribed value of any one of
[
h, A, B
]
occurs on only (M^{o(1)}) incident record edges.

The original cycle transfer already proves the same local subpower bound
for either complementary label component (c,d).

## 2. Simultaneous proper-color thinning costs only a subpower factor

At one fixed level, first perform the same role coloring and choose one
actual complementary label pair ((c,d)) per simple graph edge as in
`quantitative-disjoint-cycle-transfer.md`.

Form the conflict graph on these chosen record edges: two graph edges
conflict if they share a graph endpoint and agree in at least one of
[
c, d, h, A, B.
	ag{4}
]
By the original binary completion bound for (c,d) and (3), this conflict
graph has maximum degree (M^{o(1)}).

A greedy independent-set thinning therefore retains
[
egg_
u M^{-
u}m
	ag{5}
]
edges for every fixed (
u>0), while making **all five quantities in
(4) proper edge colors** at both graph parts.

This is only a finite enlargement of the color list in the original cycle
argument.

## 3. The Janzer conflict-cycle extraction survives unchanged

Put
[
D=e/n.
]
Delete low-degree vertices and split high-degree vertices into clones
exactly as in the existing endpoint-disjoint cycle transfer.  The split
graph has (O(n)) vertices, average degree (gg D), maximum degree
(O(D)), and the same chosen actual record on every split edge.

Extend the edge-conflict relation used in the Janzer step: two edges
conflict if they agree in **any** one of
[
c, d, h, A, B.
]
Because each of these is a proper edge color, its local conflict
multiplicity is (O(1)); adding three more fixed colors only changes the
constant in the bad-walk estimate.

Therefore, for every fixed (kge2), once
[
Dge C_k n^{1/k},
	ag{6}
]
the split graph contains
[
gg_k D^{2k}
	ag{7}
]
good ordered (2k)-cycles.

Projection back to the original graph is injective on these ordered good
walks.  Every projected cycle has:

1. the (2k) graph vertices all distinct;
2. the (4k) complementary label roots all distinct and disjoint from the
   graph roots;
3. hence all (6k) physical roots pairwise distinct;
4. all (2k) edge values of each one of
   [
   h, A, B
   ]
   pairwise distinct.

Thus A05's one-center rooted star obstruction cannot support these cycles.

## 4. Quantitative consequence for a bad fixed level

Combining (5)--(7), whenever
[
mge C_{k,
u}M^
u n^{1+1/k},
	ag{8}
]
the fixed level contains at least
[
oxed{
Z^{hAB}_{k,	au}
gg_{k,
u}
left(rac{M^{-
u}m}{n}ight)^{2k}
}
	ag{9}
]
ordered genuine (2k)-cycles with the four separation properties above.

At critical height
[
Masymp n^2
]
and under a fixed-power bad-level hypothesis
[
mge n^{1+delta},
	ag{10}
]
choose a fixed integer (k) with
[
rac1k<delta
	ag{11}
]
and then choose (
u>0) sufficiently small.  Equation (8) holds for large
(n), and (9) gives
[
oxed{
Z^{hAB}_{k,	au}
ge n^{2kdelta-o(1)}.
}
	ag{12}
]

So every fixed-power counterexample forces polynomially many bounded-length
true cycles, not merely many stars or isolated generic pairs.

## 5. Exact arithmetic carried by every cycle

Write the cycle in the standard order
[
(x_i,y_i,c_{2i-1},d_{2i-1}),
qquad
(x_{i+1},y_i,c_{2i},d_{2i}),
qquad x_{k+1}=x_1.
	ag{13}
]
Put
[
b_j=f(c_j)-f(d_j).
]
Subtracting the two fixed-level equations adjacent to (y_i) gives
[
f(x_{i+1})-f(x_i)=b_{2i-1}-b_{2i}.
	ag{14}
]
Similarly the other parity string obeys the corresponding (y)-transition
identity.  Summing (14) around the cycle gives the exact alternating
balance
[
oxed{
sum_{i=1}^k
igl(b_{2i-1}-b_{2i}igr)=0.
}
	ag{15}
]

The important extra A07 information is that the same (2k) records also
carry pairwise distinct values of (h,A,B).  Thus a future upper bound may
use the actual transition identities together with three rooted
near-injective arithmetic coordinates, rather than count arbitrary
alternating label identities.

## 6. Strategic consequence

The previous A05 obstruction shows that one rooted star may have linear
degree and broad (h,q,R) labels.  Equation (12) proves that a genuinely
superlinear fixed level cannot be explained by a bounded number of such
stars: after subpower thinning it must produce many genuine long cycles
whose roots and rooted arithmetic colors are separated.

This identifies the next arithmetic object:

> bound endpoint-disjoint fixed-level cycles satisfying (14)--(15) and
> pairwise distinct (h,A,B) edge colors.

The old global cycle transfer needed an upper for unrestricted
(Z_k).  A07 now supplies a narrower cycle class tailored to a single
nonzero level and already stripped of the main rooted repetitions.

A target-scale upper of the form
[
Z^{hAB}_{k,	au}
ll M^eta n^{o_k(1)}
]
would be far stronger than necessary.  Even any upper exponent below the
forced (2kdelta) scale for the chosen (k) would rule out that
fixed-power excess.

No such upper is claimed here.

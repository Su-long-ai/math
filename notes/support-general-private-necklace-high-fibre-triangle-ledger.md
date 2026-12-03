# General necklace high-fibre triangles: an exact weighted ledger

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Status:** PROVED exact triangle budget / no-go for a one-turn closure. The multi-turn estimate is OPEN.

This note continues
`support-general-private-necklace-scalar-clique-reduction.md`.
The scalar-clique reduction says that a (z)-fibre of size (K) makes
every pairwise offset difference high in the original (R)-weights.  At an
actual turn there is more information: the same (K) center marks lie in a
three-chord correlation attached to two **physical shore secants**.

## 1. Three-chord correlation

Let (r(v)) be the original ordered nonzero cubic-difference multiplicity.
For nonzero (u,v), define

[
C(u,v)
:=
\sum_d r(d)r(d-u)r(d-v),                                	ag{1}
]

with the private/hollow application restricted to terms for which all three
chord arguments are nonzero.

The elementary divisor bound gives

[
C(u,v)
\le
L\min\{R_u,R_v,R_{u-v}\},
qquad L=M^{o(1)},                                       	ag{2}
]

because one of the three nonzero (r)-factors is at most (L) and the
other two sum to the appropriate scalar autocorrelation.

## 2. A (K)-fold necklace fibre produces (K) common centers at every turn

Use the edge-offset word

[
A_i=h_i-g_i,qquad B_i=h_{i+1}-g_i.
]

At the turn based at the represented mark (c_i=z-A_i), the two physical
shore increments are

[
H_i=B_i-A_i=P(a_{i+1})-P(a_i),
]

[
G_i=B_{i-1}-A_i=P(b_i)-P(b_{i-1})
]

up to the harmless orientation convention for (G_i).

For every (z) in the same admissible fibre,

[
c_i,qquad c_i-H_i,qquad c_i-G_i
]

are all genuine original differences, while the double translate is the
full-support missing corner.

Hence if

[
Z(Q)\ge K,
]

then, even after forgetting the missing-fourth condition,

[
oxed{
C(H_i,G_i)\ge K
}
                                                               	ag{3}
]

for every one of the (\ell) turns.  The anchors realizing (H_i) and
(G_i) are the actual integer roots in the two translated rosters.

Thus a high fibre is not merely a high-(R) clique: all its alternating
physical turns lie in the high common-center relation (C\ge K).

## 3. Exact global weighted triangle identity

The physical anchor multiplicity of a secant value (u) is (r(u)).
Summing (1) against the two anchor multiplicities gives

[
\begin{aligned}
\sum_{u,v}r(u)r(v)C(u,v)
&=
\sum_d r(d)
   \left(\sum_u r(u)r(d-u)\right)
   \left(\sum_v r(v)r(d-v)\right)\\
&=
\boxed{
\sum_d r(d)R_d^2.
}
                                                               	ag{4}
end{aligned}
]

On the nonzero private domain (r(d)\le L), so

[
oxed{
\sum_{u,v}r(u)r(v)C(u,v)
\le
L\sum_dR_d^2.
}
                                                               	ag{5}
]

This is an exact conservation law between the physical two-shore triangle
budget and the original scalar eighth energy.

Consequently

[
oxed{
\sum_{\substack{u,v\\ C(u,v)\ge K}}
r(u)r(v)
\le
\frac{L}{K}\sum_dR_d^2.
}
                                                               	ag{6}
]

In words: the number of actual ordered pairs of shore-root secants that can
support (K) common represented centers is bounded by the original energy
divided by (K), up to the usual subpower factor.

## 4. Why one high turn cannot close the theorem

Equation (6) is sharp enough to expose a circular route.  If one assigns to
each long necklace only one turn and uses no compatibility with the other
turns, the right-hand side is exactly the unresolved quantity

[
\sum_dR_d^2.
]

Thus a proof of the scalar eighth theorem cannot come from:

1. selecting one hollow L from each necklace;
2. bounding its two physical secants by (6);
3. extending the rest of the necklace combinatorially.

That argument has only repackaged the target energy.

The same warning applies to the pointwise estimate (2): replacing
(C(H_i,G_i)) by one of the three (R)-values loses the extra information
that **all** turns of a common fibre satisfy (3).

## 5. The genuine successor is a multi-turn saving

A high fibre supplies a cyclic list

[
(H_0,G_0),\ldots,(H_{\ell-1},G_{\ell-1})
]

with

[
C(H_i,G_i)\ge K
]

at every turn, and the pairs are not independent:

- the (H_i)'s come from one actual (X)-root roster;
- the (G_i)'s come from one actual (Y)-root roster;
- their edge-offset word satisfies the exact closure
  (\sum_i(B_i-A_i)=0);
- all off-cycle cross marks are missing from the full (V);
- the same (K) values of (z) work simultaneously for every turn.

The needed improvement is therefore a **common-center multi-turn moment**,
not a stronger estimate for one (C(u,v)).

A natural exact quantity is

[
\mathcal W_m
=
\sum_{q_0=0,q_1,\ldots,q_{m-1}}
\left(
\prod_{j=0}^{m-1} r(q_{j+1}-q_j)
\right)
\left(
\sum_z\prod_{j=0}^{m-1}r(z-q_j)
\right),
qquad q_m=q_0,                                          	ag{7}
]

with (m=2\ell), followed by the alternating physical-roster and
missing-corner filters.

After the change of variables (x_j=z-q_j), this is the wheel moment

[
\mathcal W_m
=
\sum_{x_0,\ldots,x_{m-1}}
\prod_j r(x_j)r(x_j-x_{j+1}).                            	ag{8}
]

The unrestricted support/divisor bounds on (8) are too weak and reproduce
the known noncubic obstruction.  Any useful estimate must retain the cubic
root variables, or an equivalent ordinary/quadratic chord coordinate, before
summing.

This identifies the next arithmetic target precisely: obtain a power saving
for the **private cubic wheel moment** (8), or for a filtered version carrying
the exact missing-corner conditions, beyond the product of one-turn ledgers
(5).  Such a saving would feed directly into the weighted clique target of
the preceding note.

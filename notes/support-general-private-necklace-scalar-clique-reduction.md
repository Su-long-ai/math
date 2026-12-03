# General (2\ell) induced necklaces as scalar high-(R) cliques

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Status:** PROVED exact fibre/clique reduction. The weighted clique count is OPEN.

This note gives the length-(2\ell) analogue of the six-scalar (K_4)
phenomenon in the current short-(C_4) branch.  It uses the original scalar
weights (R_t), keeps the two translated rosters, and treats the missing
corners only as genuine deletions.

## 1. The edge-offset word

For a normalized induced-necklace code write

[
c_{ij}=z-h_i+g_j.
]

The (2\ell) represented cycle positions are (j=i) and (j=i-1).
Instead of their marks, record their offsets from (z):

[
A_i:=h_i-g_i,
qquad
B_i:=h_{i+1}-g_i,
qquad i\in\mathbf Z/\ell\mathbf Z.                  	ag{1}
]

Thus the actual represented marks are

[
z-A_i,qquad z-B_i.                                      	ag{2}
]

Since (h_0=g_0=0),

[
A_0=0.                                                    	ag{3}
]

The offset word

[
Q=(A_0,B_0,A_1,B_1,\ldots,A_{\ell-1},B_{\ell-1})
                                                               	ag{4}
]

already determines both normalized rosters.  Indeed, starting from (h_0=0),

[
h_{i+1}=h_i+B_i-A_i,                                     	ag{5}
]

[
g_i=h_i-A_i.                                             	ag{6}
]

The cyclic closure is exactly

[
\sum_i(B_i-A_i)=0.                                      	ag{7}
]

So there is no additional (n^{2\ell}) roster multiplicity after (Q) is
known.  The requirements that the (h)- and (g)-streams have common
translates into (P(A)) are retained as filters on the words (Q).

Moreover the alternating edges of the offset cycle are the actual shore
secants:

[
B_i-A_i=h_{i+1}-h_i=:H_i,                                	ag{8}
]

[
B_i-A_{i+1}=g_{i+1}-g_i=:G_{i+1}.                        	ag{9}
]

Hence (Q) is itself a (2\ell)-cycle whose consecutive increments are
the genuine two translated score rosters.

## 2. The (z)-fibre keeps every missing corner

For one admissible offset word (Q), let (Z(Q)) be the number of integers
(z) such that

[
z-A_i, z-B_i\in V
]

for all (i), every off-cycle mark

[
z-h_r+g_s
]

is nonzero and absent from the full original (V), and the two score
rosters have the required actual translates into (P(A)).

Thus (Z(Q)) counts only true induced code fibres.  Dropping any of these
conditions can only enlarge it.

Up to the fixed orientation convention,

[
oxed{
\mathcal I_\ell(U)
\le
C_\ell\sum_{Q\ {m arising\ from\ the\ }U{\rm -dyad}} Z(Q).
}
                                                               	ag{10}
]

The base secant lifts that connect these normalized codes back to the
original (t)-dyad remain the same (M^{o(1)}) multiplicity already paid in
the main reduction; no new ancestor scalar is inserted here.

## 3. Every pair of offsets controls the whole fibre by the original (R)

Take two distinct offset values (q,q'\in Q).  For every (z) counted by
(Z(Q)),

[
z-q\in V,qquad z-q'\in V.
]

Therefore, with (r(v)) the original ordered cubic-difference
multiplicity,

[
Z(Q)
\le
\sum_z 1_V(z-q)1_V(z-q')
\le
\sum_z r(z-q)r(z-q').                                   	ag{11}
]

After translating (z), the final sum is exactly the scalar
autocorrelation

[
R_{q-q'}.
]

Consequently

[
oxed{
Z(Q)
\le
\min_{\substack{q,q'\in Q\\q\ne q'}}
R_{q-q'} .
}
                                                               	ag{12}
]

If one keeps selected physical representations of all cycle marks, the
same statement holds with the usual subpower multiplicity convention.
The support-level inequality (12) itself needs no such loss.

Thus a fibre of size at least (K) forces

[
oxed{
R_{q-q'}\ge K
quad
\text{for every pair of distinct offset values }q,q'\in Q.
}
                                                               	ag{13}
]

Since (A_0=0), every nonzero offset occurring in (Q) itself lies in the
same high-(R) set.

Repeated nonadjacent offset values are allowed in (13); adjacent values
cannot coincide because (8)--(9) are nonzero actual shore secants.  One may
collapse repetitions when viewing the resulting clique.

## 4. C4 is exactly the four-vertex case

When (\ell=2), the offset word has four positions.  A fibre of
multiplicity (K) therefore forces all six pairwise scalar differences
between those four offset vertices to have (R\ge K).

This is precisely the six-scalar clique exposed in the current
`research/c4-l2-positive-closure-20261204` branch, written in the
necklace normalization rather than the hollow-tetrahedron block
normalization.

For (\ell\ge3), the same mechanism produces a scalar clique on the
distinct values among (2\ell) offset vertices.  At the same time, every
adjacent pair in that clique is typed by a genuine (X)- or (Y)-shore
root secant, and the off-cycle cross positions remain globally missing.

## 5. Dyadic layer formulation

For a dyadic (Kge1), define

[
\mathcal H_K:=\{\Delta\ne0:R_\Delta\ge K\}.         	ag{14}
]

From the original first moment,

[
\sum_\Delta R_\Delta\le n^4,
]

so

[
|\mathcal H_K|\le n^4/K.                               	ag{15}
]

But using (15) independently for the (2\ell-1) nonzero offsets loses far
too much.  The correct object is the ordered clique count

[
\mathfrak C_{2\ell}(K)
=
\#\left\{
Q:
A_0=0, 
\sum_i(B_i-A_i)=0,q-q'\in\mathcal H_K
\text{ for all distinct }q,q'\in Q,
\text{ both translated rosters are physical}
\right\}.                                               	ag{16}
]

The missing-corner restrictions may be included in
(mathfrak C_{2\ell}(K)); omitting them only makes an upper target harder.

Layering (12) gives the replacement target

[
oxed{
\mathcal I_\ell(U)
\ll
M^{o(1)}
\sum_{K\ {m dyadic}}
K\,\mathfrak C_{2\ell}(K),
}
                                                               	ag{17}
]

with the sum restricted to offset words actually supplied by the hard
(U)-dyad.

Therefore it is sufficient to prove

[
oxed{
\sum_K K\,\mathfrak C_{2\ell}(K)
\ll
M^{o(1)}n^3(U/n)^{2\ell-2}.
}
                                                               	ag{18}
]

This is a genuine replacement of the original code budget: no fake roots,
no surrogate graph, and no discarded (R_t)-weights occur.

## 6. Why the first-moment clique bound is not enough

The crude estimate

[
|\mathcal H_K|\le n^4/K
]

followed by an unrestricted tuple count ignores:

1. all pairwise high-(R) constraints, not just the edges from (0);
2. the alternating closure (7);
3. the fact that the (H_i) and (G_i) edges come from two actual root
   rosters with common translates;
4. the full set of missing cross corners.

It therefore reproduces the same loss already seen in the (C_4)
six-scalar-clique branch.

A useful successor must bound **cliques in the scalar superlevel Cayley
graph**, weighted by their two alternating physical rosters, rather than
bound the scalar superlevel set itself.

## 7. Immediate successor

The next test is a weighted triangle / common-neighbour estimate inside
(mathcal H_K).  Every (2\ell)-clique contains many scalar triangles,
and the exact three-chord correlation

[
\sum_d r(d)r(d-u)r(d-v)
\le
M^{o(1)}
\min\{R_u,R_v,R_{u-v}\}                               	ag{19}
]

is already valid whenever the three chord arguments are nonzero.

Thus the first nontrivial target is to control the number of physical
ordered pairs ((u,v)) with

[
R_u,R_v,R_{u-v}\ge K
]

after charging the actual root multiplicities of the two roster edges.
This is the general-necklace version of the C4 six-scalar-clique successor,
and it is strictly stronger than another pointwise rooted-book estimate.

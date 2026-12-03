# C08 checkpoint 01 — vertex/edge replication audit

**Status:** one current closure arrow is independently **FALSE**; one narrower C04 operator theorem is independently **PROVED in scope**.

This audit targets the newest C01/C04 interface, not the older B09 atom-level phase-slice partition.

## 1. Spaces must be separated

Let (mathcal Q_t) be the physical record set at a fixed nonzero exact carry (t).  
The actual Gram operator acts on the **vertex space**
[
ell^2(mathcal Q_t).
]

A Gram atom is an ordered comparison edge
[
e=(q,q')in mathcal Q_t	imesmathcal Q_t.
]
The compressed endpoint (V(e)), Mellin scaling (lambda(e)), and C02/Jacobi label (J(e)) are labels of the **comparison edge**, because (V(e)) uses roots from both (q) and (q').

Hence the proved copy theorem
[
(V,lambda)leftrightarrow (V,J)
]
is an operator on an edge-label space. It is not an analysis map from (ell^2(mathcal Q_t)).

Therefore the implication
[
|mathcal I_{m edge}|le M^{o(1)},qquad
sup_J|K_J|le n^{-1+o(1)}
]
[
Longrightarrowqquad
left|sum_J K_Jight|le n^{-1+o(1)}
]
is not justified without an additional vertex-to-edge Bessel/replication estimate.

## 2. Exact finite countermodel

Take physical vertices (X=mathbf Z/Nmathbf Z), each with weight (1/N), and define
[
K_J(i,j)=rac1N 1_{j=i+J}.
]
Each (K_J) is (1/N) times a permutation, so
[
|K_J|=1/N.
]

Give every physical edge (e=(i,i+J)) a private compressed label (V_e) and private Mellin label. Then the edge-label copy
[
(V_e,lambda_e)leftrightarrow (V_e,J)
]
has row and column degree exactly one.

But
[
sum_JK_J=rac1Nmathbf 1mathbf 1^ast,
]
whose norm is (1). The full factor (N) reappears because each physical **vertex** is copied into (N) incident (J)-edges.

The exact standard-library regression is
[
	exttt{experiments/c08_vertex_edge_replication_counterexample.py}
]
(commit `952b10c9d321854d24596998b75ad3c7d7807518`).

Thus:

> bounded edge-label copy degree + small fixed-label blocks does not imply a lossless direct sum on the original vertex space.

This independently confirms the correction in C01 commit
`43dd3438caa15cbf1cefb6cd0548e2b68724673d`.

## 3. What remains valid from C04

Main commit `2bfe716a7a39792714c3109c2040bf0db4a00eb8` proves a different statement.

For one deterministic full label
[
ell=(a,U,V),
]
the physical record incidence matrix
[
A_ell(c,t)
]
between compressed cross-anchor (c) and exact carry (t) has
[
sup_csum_t A_ell(c,t)le 2,qquad
sup_tsum_c A_ell(c,t)le M^{o(1)}.
]
Therefore Schur gives
[
|A_ell|_{2	o2}le M^{o(1)}.
]

This is a genuine vertex-attached physical-incidence theorem **while the full label (ell) remains an explicit coordinate**. It only pays within-label all-carry/all-anchor replication. It does not pay the later coherent collapse across distinct labels or across edge-comparison labels (J(e)).

So the C04 theorem is **PROVED IN SCOPE**, while the larger C01 edge-copy-to-vertex factorization is **FALSE**.

## 4. Correct sufficient replacement

A valid global use of (J) needs a map formed before a physical record coefficient is duplicated into Gram edges. One sufficient formulation is
[
sum_J|mathcal P_J f|_2^2
le M^{o(1)}|f|_2^2,
]
where each (mathcal P_J) is a vertex-anchored analysis operator on (ell^2(mathcal Q_t)).

Equivalently, for a vertex-to-channel incidence matrix
[
B(q,J),
]
one needs a Schur/Bessel bound at the weighted level actually used by A01:
[
|B|_{2	o2}=M^{o(1)}
]
or a signed substitute of the same strength after the original (1/N_g) factors are inserted.

A count performed only after an entire comparison edge has already been compressed cannot supply this bound.

## 5. Dependency ledger

| Arrow | C08 status | Reason |
|---|---|---|
| B09 atom-level deterministic phase-slice partition is free | PROVED/unchallenged here | atom is assigned once before endpoint compression |
| C04 fixed-full-label all-carry replication is subpower | PROVED IN SCOPE | two-sided physical incidence degrees + Schur |
| ((V,lambda)leftrightarrow(V,J)) edge-copy is subpower | PROVED IN SCOPE | bounded two-sided edge-label fibre |
| fixed (J) weighted block has small norm | PROVED IN SCOPE | existing C01 positive Schur estimate |
| edge-copy + fixed-(J) blocks give original vertex Gram closure | **FALSE** | cyclic-shift countermodel above |
| vertex-anchored (J)-Bessel inequality | OPEN | this is the missing operator arrow |

## 6. Immediate successor

Do not seek another edge-label fibre count. The next high-risk arrow is whether an already vertex-attached decomposition — natural potential line, genuine A01 row/first-prime color, or canonical full label — can be placed **before** the (J)-split so that:

1. the vertex-to-channel analysis map has subpower norm;
2. the fixed-channel kernel keeps the (n^{-1+o(1)}) row-normalized gain;
3. recombination does not collapse distinct labels coherently.

The next C08 pass will audit exactly that ordering.

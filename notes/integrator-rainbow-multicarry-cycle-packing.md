# Integrator checkpoint — proper edge colouring upgrades the multicarry fan to rainbow bounded carry cycles

**Status: PROVED using the published rainbow-cycle theorem of Kim--Lee--Liu--Tran. Scalar eighth remains OPEN at arithmetic classification of the rainbow carry cycles / parallel-boundary branch.**

This strengthens
`checkpoints/c02-fixed-label-multicarry-short-boundary-cycle.md`.

That checkpoint starts from the fixed physical word-label multicarry fan and constructs, for each distinct exact carry colour (D),

- a matching (mathcal M_D) of size (K^{1-o(1)});
- on (O(K)) physical boundary-role vertices;
- with total coloured edge count
  [
  Ege K^{1+eta/2-o(1)}.
  ]

If two different carry colours use the same ordered physical boundary-root pair, we are already in the explicit **parallel-boundary branch** and stop there.

Assume henceforth that no such pair occurs. Then the support is a simple graph.

Because every carry class (mathcal M_D) is a matching, the carry colouring is a **proper edge colouring** of this simple graph.

The published theorem of Kim, Lee, Liu and Tran, *Rainbow Cycles in Properly Edge-Colored Graphs*, Combinatorica 44 (2024), Theorem 1.2, states that a properly edge-coloured (N)-vertex graph with at least
[
10^5 k^3 N^{1+1/k}
]
edges contains a rainbow (C_{2k}).

## 1. Choose a bounded cycle length

Fix any integer
[
k>rac{2}{eta}.
]
Then
[
rac1k<rac{eta}{2}.
]

Our graph has
[
Nle 8K
]
and
[
Ege K^{1+eta/2-o(1)}.
]

Hence
[
rac{E}{N^{1+1/k}}
ge
8^{-1-1/k}
K^{eta/2-1/k-o(1)}
longrightarrowinfty.
]

Therefore for all sufficiently large (K),
[
Ege 10^5 k^3N^{1+1/k}.
]

The theorem gives a rainbow cycle
[
oxed{C_{2k}}
]
of bounded length depending only on (eta).

Since the colouring is by exact carries, the cycle carries
[
oxed{D_1,ldots,D_{2k} 	ext{pairwise distinct}.}
]

This strictly strengthens the previous checkpoint, which only guaranteed adjacent carry colours were different.

## 2. Exact CRT holonomy on the rainbow cycle

All carry colours in the fixed-label fan satisfy
[
D_jequiv d_{	au_*}pmod{pq}.
]

Therefore the alternating exact carry sum
[
Omega
=
D_1-D_2+cdots+D_{2k-1}-D_{2k}
]
obeys
[
oxed{Omega=pq,m}
]
for some integer (m).

The genuine word label is still the same literal
[
g_*=(H_*,
u_*)
]
on every edge, so its alternating group holonomy is (1). As before, this label identity alone is tautological and is **not** a contradiction.

The strengthened arithmetic alternatives are now:

### Nonzero exact holonomy
[
m
e0.
]
We obtain a bounded-length physical boundary cycle with:
- one fixed genuine word label;
- pairwise distinct exact carry colours;
- nonzero characteristic-zero CRT holonomy (pq,m).

### Zero exact holonomy
[
m=0.
]
Then
[
oxed{
D_1+D_3+cdots+D_{2k-1}
=
D_2+D_4+cdots+D_{2k},
}
]
and **all (2k) exact carries are pairwise distinct**.

Thus the zero-holonomy branch is a genuine nontrivial bounded additive relation, not one produced by repeating a carry colour.

## 3. Rainbow cycle packing

The theorem can be iterated.

After deleting one rainbow (C_{2k}), the remaining graph is still simple and properly carry-coloured. Continue while the remaining edge count is at least
[
10^5k^3N^{1+1/k}.
]

Because the initial edge count exceeds this threshold by a fixed power of (K),
the process yields
[
oxed{
K^{1+eta/2-o(1)}
}
]
pairwise **edge-disjoint** rainbow (C_{2k})'s, up to the harmless constant (2k).

No vertex-disjointness is claimed.

Hence the short-cycle residual is not a single accidental finite witness: a no-saving multicarry fan contains a power-sized packing of bounded rainbow carry cycles unless the parallel-boundary branch already occurs.

## 4. What this pays and what it does not

**Paid / strengthened**
- repeated-colour degeneracy inside the bounded cycle;
- the possibility that the previous short cycle only alternates two or a few carry values;
- the concern that the finite configuration is isolated: there is a power-sized edge-disjoint packing.

**Still open**
- turning nonzero (m) into a characteristic-zero resultant/carrier payment with the actual moving outer companions;
- converting the many (m=0) rainbow relations into sufficiently large exact-score additive energy or a paid low-doubling carrier;
- the parallel-boundary branch.

Carry-only phases still telescope, so the next arithmetic step must retain an absolute one-port shift / physical score coordinate or another non-coboundary observable.

## 5. Exact successor

Work separately on:

1. **parallel boundary:** fixed
   [
   (	au_*,H_*,
u_*,a,b)
   ]
   with at least two distinct exact carries;
2. **rainbow nonzero-holonomy cycles:** classify the bounded exact system with pairwise distinct (D_i) and (Omega=pq,m
e0);
3. **rainbow zero-holonomy packing:** quantify how many distinct carry-colour (2k)-tuples are forced by the edge-disjoint packing, and test whether the resulting higher additive energy reaches the existing joint exact-score BSG / rich-carrier threshold.

Do not reopen arbitrary short-cycle extraction or repeated-colour bookkeeping.

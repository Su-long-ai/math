# Root-injective marking is compatible with the private long-necklace extraction once edge retention is paid

**Status: PROVED compatibility theorem with an explicit retained-edge threshold.**
The unrestricted scalar eighth remains OPEN because the existing global
root-injective bank theorem has not yet been shown to meet this threshold on
a power-dense set of the same hard scalar fibres.

This note connects two already-proved pieces without changing either of their
objects:

1. `notes/support-bank-equalized-global-root-injective-two-prime-supply.md`
   supplies actual subsets (A_psubseteq A) which are globally root/score
   injective modulo a genuine root-scale prime (p);
2. `notes/support-few-rectangles-private-long-induced-necklaces.md`
   extracts endpoint-private long necklaces **induced in the full original
   score graph**, while allowing its working graph (G) to be a non-induced
   subgraph of that ambient graph.

The second point is exactly what is needed after a root-injective mask:
missing corners are still tested in the full original difference support, so
a root deleted by the mask can never create a fake arithmetic hole.

The only quantitative issue is how much of one hard scalar graph survives the
mask.

---

## 1. Original hard scalar and ambient sparsity

Use the notation of the private-necklace theorem.

Let
[
S=P(A),qquad V=operatorname{supp}r,
]
and for one exact nonzero scalar (t) let
[
Gamma_t
]
be the **full original** bipartite score graph
[
Xsim Y
iff
X
e Y,qquad t-X+Yin V.
]

Work on a hard dyad
[
R_tasymp U,qquad d:=U/n,
]
inside a fixed-power contradiction
[
sum_{t:R_tasymp U}R_t^2ge n^{5+delta-o(1)}.
]

Assume the short private-(C_4) branch is already paid:
[
mathcal I_2(U)
le
M^{o(1)}nU^2.
]

The existing theorem then gives, for all but a fixed small fraction of the
hard scalar mass,
[
#C_4(Gamma_t)
ll
M^{o(1)}d^4n^{-delta},
]
and hence full-ambient
[
(1-epsilon,	au)	ext{-sparseness}
]
with
[
oxed{
	aule M^{o(1)}d,n^{-delta/8}.
}
	ag{1}
]

Crucially, (1) belongs to the **unmasked** (Gamma_t).

---

## 2. Insert a globally root-injective physical mask only in the working graph

Fix a genuine prime (p) and an actual subset
[
A_psubseteq A
]
on which the physical root map is globally injective modulo (p), as in the
bank-equalized theorem.

Let
[
G_{p,t}subseteqGamma_t
]
be any working subgraph consisting only of original physical edges which have
a chosen four-root realization entirely inside (A_p).  Impose the same
role colours, nonzero-score cuts, and root/witness eligibility tests as in the
private-necklace theorem.

No ambient edge of (Gamma_t) is deleted for the purpose of deciding
inducedness.

Let
[
m_t
]
be the number of eligible value edges used by the unmasked working graph in
that theorem, and suppose the marked graph retains
[
oxed{
e(G_{p,t})ge eta,m_t
}
	ag{2}
]
for some (0<etale1).

Since
[
m_tgg M^{-o(1)}U,
]
the marked working graph has average degree
[
oxed{
d_{p,t}gg M^{-o(1)}eta d.
}
	ag{3}
]

Every anchor and every selected complementary witness on an edge of
(G_{p,t}) is an actual root from (A_p).

---

## 3. The ambient-hole argument is unchanged

The private-necklace proof first constructs a genuine working subgraph
[
GsubseteqGamma
]
where (Gamma) is a vertex-induced subgraph of the full original
(Gamma_t).  It explicitly permits (G) itself to be non-induced.

Its induced-cycle step uses the chord tests of the ambient graph (Gamma),
not the edge set of (G).  Therefore the identical proof may take
[
G=G_{p,t}
]
while retaining the same ambient (GammasubseteqGamma_t).

Consequently, if a selected long cycle has a nonadjacent cross pair
((X_i,Y_j)), the conclusion is still
[
oxed{
t-X_i+Y_j
otin V,
}
	ag{4}
]
where (V) is the **full original** cubic difference support.

Thus root masking never converts a represented original difference into a
fake hole.

This is the key typing point.

---

## 4. Witness privacy and conflict degrees do not worsen

The Janzer conflict step uses only upper bounds of the following form:

- one fixed witness value through one fixed graph vertex has
  (M^{o(1)}) possible partners;
- one prescribed ordinary defect through one fixed graph vertex has
  (M^{o(1)}) possible partners;
- the maximum working degree is controlled after the almost-regular
  decomposition.

Restricting to (A_p) only deletes possible physical partners.  Therefore
all local conflict parameters
[
D_{m conf}=M^{o(1)}
]
from the original proof remain valid, or improve.

The root-injectivity of (A_p) is additional structure; it is not used to
justify the conflict bound.

---

## 5. Quantitative retained-edge threshold

The private-necklace proof requires, for one fixed
[
k>1+32/delta,
]
the two working-density inequalities
[
d_{p,t}
gg_k
	au^{,1-1/k}n^{1/k},
	ag{5}
]
and
[
d_{p,t}
gg_k
D_{m conf},n^{1/k}.
	ag{6}
]

Insert (1) and (3).

For (5),
[
rac{d}
{	au^{1-1/k}n^{1/k}}
ge
M^{-o(1)}
left(rac dnight)^{1/k}
n^{rac{delta}{8}(1-1/k)}.
]
Since the hard branch has
[
dge n^{delta-o(1)},
]
and (1/k<delta/32),
[
oxed{
rac{d}
{	au^{1-1/k}n^{1/k}}
ge
n^{delta/16-o(1)}.
}
	ag{7}
]

For (6),
[
rac d{D_{m conf}n^{1/k}}
ge
n^{delta-1/k-o(1)}
ge
n^{31delta/32-o(1)}.
	ag{8}
]

Hence both thresholds survive whenever
[
oxed{
etage n^{-delta/32+o(1)}.
}
	ag{9}
]

The constant (1/32) is not optimized; any sufficiently small fixed
multiple of (delta) works after enlarging (k).

---

## 6. Marked private-necklace conclusion

Assume (9).  Then every step of the existing long-cycle proof applies to
(G_{p,t}) with the same ambient (Gamma_t).

Therefore, after the usual fixed/subpower losses, the marked graph contains
[
oxed{
gg_k
M^{-o(1)}
(eta d)^{2k}
}
	ag{10}
]
length-(2k) cycles which are simultaneously

- induced in the full original (Gamma_t);
- endpoint-private;
- witness-disjoint;
- root-disjoint outside the intended graph incidences;
- supported entirely on actual roots of (A_p).

In particular **all (6k) physical roots** in the selected four-root edge
records lie in the same globally (p)-root-injective set (A_p).

Every later deterministic decoration which only selects from these already
chosen roots—natural-coordinate tags, full transition labels, canonical
witness-chain selection, and parallel-chain pairing—preserves the same
(p)-root-injective provenance.

Thus any B09 ladder cell produced from these marked necklaces is physically
root-injective at that same prime (p).

---

## 7. Consequence for the corrected B09 principal-graph theorem

On a marked ladder produced by Section 6,
[
ho_p=1.
]
Therefore the corrected modular codegree theorem in
`notes/integrator-parallel-b09-principal-codegree-inverse.md`
applies with
[
oxed{
	ext{two-reference common principal degree }O_P(n),
}
	ag{11}
]
outside its dimension-two modular correspondence branch.

After thinning canonical chains to distinct local transitions, the modular
principal graph obeys
[
oxed{
e(G_{p,m prin})
ll_P
M^{o(1)}
left(N^{3/2}n^{1/2}+Night).
}
	ag{12}
]

So the geometric/Janzer compatibility problem is solved.

---

## 8. Exact remaining bridge from the global injective bank theorem

What is **not** yet proved is that the root-injective bank construction
supplies (9) on a power-dense set of the same hard scalar fibres after the
short-(C_4) dyad is fixed.

The bank theorem proves a large aggregate same-(t) corpus on globally
injective supports.  To invoke the present theorem one needs a localized
statement of the form:

> for a power-dense subfamily of the excess-carrying hard scalars (t), one
> of their genuine native primes (p) has a globally injective mask
> (A_p) whose eligible working graph retains at least
> (n^{-delta/32+o(1)}) of the original hard graph edges.

Equivalently, a sufficiently strong weighted average version is enough if
the private-necklace extraction is rerun before fixing (t).

This is now a **density-retention localization problem**, not an induced-hole
or witness-privacy problem.

---

## 9. Current verdict

**PROVED**

- a root-injective mask may be imposed on the private-necklace working graph
  without creating fake holes;
- all full-support holes remain holes in the original (V);
- witness/root conflicts remain within the old bounds;
- the original induced-cycle proof has enough fixed-power slack to tolerate
  an (n^{-delta/32+o(1)}) retained-edge fraction;
- all roots of the resulting necklace and its later parallel ladder remain
  globally (p)-injective;
- conditional on that retention, the modular B09 principal-graph (O(n))
  codegree is legally available on the same carrier.

**OPEN**

- localizing the global root-injective bank lower so that the retained-edge
  condition (9) holds on enough of the same hard scalar fibres.

The unrestricted scalar eighth remains OPEN.

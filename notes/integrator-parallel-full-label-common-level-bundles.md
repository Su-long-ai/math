# Main integrator — broad parallel full-label chains create genuine common-level record bundles

**Status: PROVED positive-to-common-level structural bridge. The unrestricted scalar eighth remains OPEN; no signed lower is claimed.**

Continue from
`notes/integrator-full-label-block-high-r-clique.md`.

Fix a bounded cubic increment word
[
mathbf D=(D_0,ldots,D_{m-1}),qquad D_j
e0,
]
and let (mathscr L(mathbf D)) be the set of exact full ((1,2,3))-transition label subwords realized by true endpoint-private witness chains
[
Xi_0,Xi_1,ldots,Xi_m,
qquad
Xi_j=(J_j,Q_j,d_j),
qquad
Xi_{j+1}-Xi_j=L_j.
]

The previous checkpoint shows that broad support of (mathscr L(mathbf D)) forces an original scalar high-(R) clique on the cubic partial sums.  The new observation is different:

> many distinct full-label chains with the **same** cubic increment word are parallel translates in the cubic score coordinate; two such chains therefore produce, position by position, a whole bundle of genuine four-root records at one common exact nonzero scalar level.

When the label support is larger than the physical root set by a fixed power, almost all chain pairs are root-disjoint, so this bundle is genuinely in the domain of the existing endpoint-disjoint fixed-level / B09 machinery.

---

## 1. Canonical one-chain representative per full-label word

For every
[
mathbf L=(L_0,ldots,L_{m-1})inmathscr L(mathbf D),
]
choose one canonical actual endpoint-private witness chain
[
mathcal C(mathbf L)
=
igl((u_0,v_0),ldots,(u_m,v_m)igr)
]
realizing it.

Write its witness scores as
[
d_j=P(u_j)-P(v_j).
]
Since the cubic increments are fixed,
[
d_j=d_0+p_j,
qquad
p_0=0,quad
p_j=sum_{a<j}D_a.
	ag{1}
]

Every selected chain has
[
2(m+1)
]
pairwise distinct physical roots because it comes from the endpoint-private long-necklace branch.

Put
[
K:=|mathscr L(mathbf D)|.
]

---

## 2. A fixed initial cubic score supports only subpower many selected chains

Fix one integer (d).

For a selected chain with (d_0=d), the (j)-th witness chord has prescribed nonzero score
[
d+p_j.
]
There are
[
r(d+p_j)le L=M^{o(1)}
]
actual ordered root pairs at that score.

Therefore the number of selected chains with the same initial cubic score is at most
[
oxed{
L^{m+1}=M^{o(1)}.
}
	ag{2}
]

Consequently the number of ordered pairs of selected chains with equal initial score is at most
[
oxed{
K,L^{m+1}=K,M^{o(1)}.
}
	ag{3}
]

So once (K) is polynomially large, almost every ordered chain pair has nonzero score displacement.

---

## 3. One physical root lies in only (nM^{o(1)}) selected chains

Fix a physical root
[
xin A.
]

Fix also a chain position (jin{0,ldots,m}) and one of the two roles in the ordered chord ((u_j,v_j)).

If (x) occupies that role, choose the other endpoint
[
yin A.
]
There are at most (n) choices.

The ordered chord ((x,y)) or ((y,x)) fixes the complete tag
[
Xi_j
]
and in particular the initial score (d_0=d_j-p_j).

At every other position (k), the witness score is now fixed:
[
d_k=d_0+p_k.
]
There are at most
[
r(d_k)le L
]
possible ordered witness chords at that position.

Hence for one fixed root, position and role,
[
#{	ext{selected chains containing }x	ext{ there}}
le nL^m.
]
Summing the (2(m+1)) position/role choices,
[
oxed{
deg_{m chain}(x)
le
2(m+1)nL^m
=
nM^{o(1)}.
}
	ag{4}
]

---

## 4. Root-conflicting chain pairs are only (KnM^{o(1)})

Each selected chain contains (2(m+1)=O_m(1)) roots.

For each chain, and for each of its roots, equation (4) gives only
[
nM^{o(1)}
]
other selected chains which can share that root.

Therefore the number of ordered pairs
[
(mathcal C,mathcal C')
]
which share at least one physical root is
[
oxed{
O_m!left(KnM^{o(1)}ight).
}
	ag{5}
]

Combine (3) and (5).  The number of ordered chain pairs which either

* share a physical root, or
* have equal initial cubic score

is
[
oxed{
O_m!left(KnM^{o(1)}ight).
}
	ag{6}
]

Thus if
[
Kge n^{1+eta}
]
for any fixed (eta>0), then
[
oxed{
(1-o(1))K^2
}
	ag{7}
]
ordered chain pairs are simultaneously root-disjoint and have distinct initial scores.

No matching extraction or loss of a factor (n) is needed; this is a pair count.

---

## 5. A good pair gives (m+1) records at one common exact scalar

Take a good ordered pair of selected chains
[
mathcal C,mathcal C'
]
from (7).

Write
[
d_j=d_0+p_j,qquad
d'_j=d'_0+p_j.
]
Their cubic-score displacement is independent of (j):
[
oxed{
Delta:=d'_j-d_j=d'_0-d_0
e0.
}
	ag{8}
]

At every position (j), form the ordered four-root record
[
q_j
=
(u'_j,v'_j;,u_j,v_j)
]
with scalar convention
[
P(u'_j)-P(v'_j)-P(u_j)+P(v_j).
]
Then
[
oxed{
D(q_j)=Delta
qquad(0le jle m).
}
	ag{9}
]

Because the two chains are root-disjoint and each chain is internally endpoint-private, all
[
4(m+1)
]
roots occurring in the bundle
[
(q_0,ldots,q_m)
]
are pairwise distinct.

Hence a good pair of parallel chains produces a genuine endpoint-disjoint
[
oxed{
(m+1)	ext{-record bundle on one common exact nonzero level }Delta.
}
	ag{10}
]

For (m=3), every good pair gives four endpoint-disjoint records on the same exact nonzero scalar.

---

## 6. The relative raw-state word is also exact

For the two chains put
[
Omega_j
=
Xi'_j-Xi_j
=
(J'_j-J_j, Q'_j-Q_j, Delta).
	ag{11}
]
The cubic coordinate is the same (Delta) for every (j).

Moreover
[
Omega_{j+1}-Omega_j
=
(Xi'_{j+1}-Xi'_j)-(Xi_{j+1}-Xi_j)
=
L'_j-L_j.
	ag{12}
]
Thus the variation of the common-level record bundle in its ordinary/quadratic raw coordinates is exactly the difference of the two original full-label words.

In particular, if
[
mathbf L
emathbf L',
]
then at least one relative transition in (12) is nonzero.

So broad positive full-label support does not merely create many same-level records; it creates many same-level bundles carrying an explicit nonconstant relative raw-state word.

---

## 7. Exact quantitative bridge

Let
[
K=|mathscr L(mathbf D)|.
]
Then the number of ordered endpoint-disjoint, nonzero-level common-scalar bundles obtained from pairs of selected chains is at least
[
oxed{
K^2-O_m(KnM^{o(1)}).
}
	ag{13}
]

Therefore, on any residual where
[
Kge n^{1+eta},
]
one obtains
[
oxed{
K^{2-o(1)}
}
	ag{14}
]
genuine common-level bundles.

For a three-transition block these are four-record bundles, exactly the length at which the repository already has common-frequency fourth / fixed-level record operators.

Equation (14) is a **positive extraction theorem**.  It preserves actual roots and exact scalar levels; it does not assume a post-target prime or declare auxiliary labels orthogonal.

---

## 8. What this does and does not give to the signed route

This checkpoint supplies the carrier that was previously missing from a broad full-label positive branch:

[
	ext{broad positive full-label support}
Longrightarrow
	ext{many endpoint-disjoint common-exact-level record bundles}.
]

It does **not** yet prove that these bundles carry a sufficiently large coherent nonprincipal additive--Mellin mode.

The existing signed theorems may now be tested on the actual bundle (10), because:

* all records use the same exact nonzero level (Delta);
* all roots are physical and pairwise distinct;
* the relative raw states are explicit in (11);
* no record weight has been replaced by a crossed-row population.

The next legal step is to compare the positive pair count (13) with the existing true-root common-frequency fourth / literal B09 upper **before** an outer-anchor square or shared-projector Cauchy loses the pair multiplicity.

---

## 9. Relation to the high-(R) clique bridge

The two new consequences of broad support are complementary.

For fixed cubic increment word (mathbf D):

1. **single-chain support:** broad (mathscr L(mathbf D)) forces the partial sums (p_j) to form an original scalar high-(R) clique;
2. **two-chain pairing:** broad (mathscr L(mathbf D)) forces (K^{2-o(1)}) root-disjoint parallel-chain pairs, each yielding a common exact-level record bundle.

Thus a surviving A2 broad-label sector simultaneously produces:

[
oxed{
	ext{high-}R	ext{ clique geometry}
quad+quad
	ext{a genuine common-level multi-record carrier}.
}
	ag{15}
]

This is a substantially narrower successor than an arbitrary multi-turn necklace operator.

**Main scalar theorem remains OPEN.**

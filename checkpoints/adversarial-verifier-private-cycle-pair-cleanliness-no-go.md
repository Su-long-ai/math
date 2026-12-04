# Adversarial verifier — individual private cycles do not imply a clean covariance pair-cycle source

**Status:** combinatorial countermodel to one possible shortcut in the final
pair-cycle lower gate.

A family may consist entirely of simple, endpoint-private, conflict-clean
cycles while every two cycles share one fixed physical record/root at a
distinguished position.  Thus individual cycle privacy cannot replace the
record-level shared-root/same-row/zero-phase payments in the pair-cycle
coherence argument.

This complements
`adversarial-verifier-pair-cycle-paid-sector-transfer.md`.

---

## 1. A fixed-length cycle fan

Fix (kge2).

Take two distinguished bipartite graph vertices
[
uin X,qquad vin Y
]
and one fixed physical graph edge
[
e_*=(u,v).
]

For each label
[
ain{1,ldots,L},
]
create a fresh internally vertex-disjoint path
[
P_a
]
of length (2k-1) from (v) back to (u).

All internal graph vertices and all complementary physical label roots of
different paths are distinct.

Then
[
oxed{
C_a=e_*cup P_a
}
	ag{1}
]
is a simple physical (2k)-cycle for every (a).

Each cycle individually has:

- no repeated graph vertex;
- no repeated complementary root;
- no repeated physical edge;
- any prescribed finite rainbow/conflict condition, after choosing the path
  labels generically.

So every (C_a) is individually a valid private/conflict-clean cycle.

---

## 2. But every pair of cycles shares the same physical record edge

Choose the canonical cycle start at the unique distinguished edge (e_*).
Then
[
e_0(C_a)=e_*
]
for every (a).

Hence for every ordered pair
[
(C_a,C_b),
]
the position-zero covariance state is
[
(e_*,e_*).
]

It is maximally non-clean:

- the two record states are identical;
- all four record roots are shared;
- the original score row is the same.

Therefore
[
oxed{
	ext{clean pair-cycle mass at position }0=0.
}
	ag{2}
]

Yet the positive individual-cycle source has (L) genuine private cycles and
the positive pair-cycle source has (L^2) ordered pairs.

---

## 3. Weighted version

Give the common edge weight (b_*) and give every path edge a common weight
(b).

Every cycle has
[
B_{C_a}=b_*b^{2k-1}.
]

Thus
[
W_{m cyc}
=
L,b_*b^{2k-1},
]
and the positive pair-cycle mass is
[
oxed{
W_{m cyc}^2
=
L^2b_*^2b^{4k-2}.
}
	ag{3}
]

All of (3) lies in the position-zero shared-record bad sector.

So positivity, cycle abundance, and individual privacy give no lower for the
clean covariance projection.

---

## 4. Why this does not contradict the scalar shared-root payment

The record-level shared-root theorem says the original covariance mass on
states such as
[
(e_*,e_*)
]
is target-scale after the native (1/(N_gN_h)) normalization.

The present fan only shows that a cycle construction can repeatedly revisit
that already-paid bad state.

The correct proof is therefore exactly the transfer theorem:
if the bad covariance state is paid before lift, its total pair-cycle
contribution is controlled by the rooted cycle load and remains paid.

One may not instead argue that the cycle family itself is private.

---

## 5. Canonical-start independence

The obstruction is not an artifact of choosing a target-dependent start.

The edge (e_*) may be given a deterministic globally minimal role/color, so
the canonical start rule chooses it before any B09 character, target record,
or frequency is known.

Thus target-independent canonicalization does not create pair-cycle
cleanliness.

---

## 6. Verifier verdict

**FALSE SHORTCUT**
[
oxed{
	ext{each cycle private/conflict-clean}
Longrightarrow
	ext{most cycle pairs are clean covariance states}.
}
]

**LEGAL ROUTE**
Use the original paid covariance bad-sector bounds and the rooted weighted
cycle-load transfer at each of the finitely many cycle positions.

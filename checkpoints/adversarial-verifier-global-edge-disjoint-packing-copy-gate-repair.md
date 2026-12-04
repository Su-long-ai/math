# Adversarial verifier — global edge-disjoint packing legitimately bypasses the closed-word copy-load countermodel

**Audited long branch:** `c50cd86165b267c67bd2996b492cb177c07395ee`,
with source theorem
`b09-a02-weighted-cycle-carrier-and-private-projector-no-go.md`
and root-scale all-(delta) Schur state
`integrator-root-injective-all-delta-root-scale.md`.

**Status:** survives. This is a scope correction to
`adversarial-verifier-closed-word-copy-load-sharpness.md`.

The earlier verifier countermodel remains correct for the incidence map into **all overlapping cycles**. It does not apply after one globally freezes a row-weight-preserving pairwise edge-disjoint cycle packing before any target/character/frequency is chosen.

---

## 1. What the sharpness countermodel actually says

For the full family of (2k)-cycles through physical graph edges,
[
|J_{m all}|^2
=
sup_e #{C:ein C},
]
which can be
[
asymp d^{2k-2}
]
on (K_{d,d}).

So
[
	ext{many cycles}

otRightarrow
	ext{small copy load}.
]

This remains true.

---

## 2. The old weighted carrier theorem proves a different object

The source theorem first dyadizes the original reciprocal row population
[
Gle N_g<2G.
]

Inside that one block it repeatedly:

1. extracts one clean bounded physical cycle;
2. deletes **all graph edges of that cycle**;
3. continues until the remaining graph falls below the Janzer threshold.

Because the initial edge count is superlinear by a fixed power and (k) is fixed with (1/k<delta), the leftover threshold is (o(E_G)).

Therefore the selected family (mathscr P) is genuinely pairwise edge-disjoint and its union covers
[
M^{-o(1)}
]
of the original physical edges.

Since all retained weights are comparable on the dyadic block,
[
sum_{ein E(mathscr P)}N_{g(e)}^{-1}
ge
M^{-o(1)}A_{t,G}.
]

So the packing is not merely an existence packing; it is a **mass-preserving globally frozen packing**.

---

## 3. The packing edge is the same state as the all-delta Schur atom

After slot colouring and simple-edge reduction, one graph edge has one selected complementary physical label, hence represents one unique exact-level four-root record.

The all-(delta) Schur state is exactly a physical conditional record
[
e=((x,y),(x',y'))inmathcal R_g^2
]
with atom
[
omega_e=rac1{n^2N_g}.
]

Thus the packing does not merely make a coarser graph projection edge-disjoint while the actual Hilbert state still replicates.

It makes the **same four-root record state** occur in at most one selected chain.

For every canonical cycle position (j),
[
J_j:f(e)mapsto f(e_j(C))
]
therefore obeys
[
oxed{|J_j|le1.}
]

Cycles may share graph vertices; this does not matter because the all-(delta) Hilbert atom is the full record edge, not a single graph vertex/root/chord projection.

---

## 4. Why the attached-cycle projector no-go is also avoided

The invalid construction chooses a cycle *after* seeing a target edge and hides the complementary graph-gap phase in a target-dependent coefficient.

The global packing is frozen before:

- any distinguished edge;
- any B09 character;
- any graph-gap frequency;
- any Mellin/carry frequency.

A deterministic orientation/start is then fixed from the already-selected physical cycle.

All cycle edges remain separate operator slots.

Hence no complementary phase is collapsed into a coefficient depending on the distinguished target, and the old pointwise gauge cancellation does not occur.

---

## 5. Word-free is type-correct here

The alternating closed-ladder identity
[
mathcal H_{m alt}(C,C')
=
mathfrak h(C)mathfrak h(C')
]
requires only two clean even closed physical chains of the same length.

It does **not** require their cubic increment words to agree.

Likewise the all-(delta) Schur relation already unions over all crossed row differences.

Therefore keeping many different cubic words inside one globally edge-disjoint packing does not itself create a word-copy factor or force a same-word pigeonhole.

Any later mask selecting same-word pairs would only thin the operator relation, but is not needed for the alternating one-chain invariant itself.

---

## 6. Remaining composition caveat

The packing/Schur theorem proves a legal chain-level (n^{-1}) operator **upper** once the actual centered scalar contribution has been represented on this packed chain-primary state.

It does not, by itself, prove that every earlier positive-to-centered reduction has preserved a fixed fraction of the bad scalar quadratic form.

The long branch itself correctly leaves this as final scalar-ledger bookkeeping.

So the verifier accepts:
[
oxed{
	ext{global packing}
+
	ext{all-}delta	ext{ Schur}
Longrightarrow
	ext{no closed-word copy loss}.
}
]

It does not yet certify the unrestricted scalar theorem.

---

## 7. Verdict

**OLDER SHARPNESS STILL VALID:** do not use all overlapping cycles.

**NEW LONG-BRANCH REPLACEMENT SURVIVES:** a globally frozen, row-weight-preserving edge-disjoint packing makes the physical record-to-chain incidence a partial isometry and bypasses the copy-map obstruction without target-dependent cycle attachment.

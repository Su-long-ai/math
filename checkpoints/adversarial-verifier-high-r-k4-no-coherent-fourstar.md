# Adversarial verifier — a high-(R) scalar (K_4) does not force a coherent alternate four-star

**Audited main:** `notes/integrator-full-label-block-high-r-clique.md` and the new A1/A2 handoff.

**Status:** the full-label-block (	o) high-(R) clique bridge is correct. This note gives a sharp fibre-to-global countermodel to the next tempting shortcut.

The main bridge proves that broad three-transition full-label support forces, outside short partial-sum returns, four distinct offsets
[
Q={q_0,q_1,q_2,q_3}
]
such that
[
R_{q_i-q_j}ge K M^{-o(1)}
qquad(i
e j).
	ag{1}
]

This is genuine original scalar autocorrelation information.

What (1) does **not** imply is a large coherent fourfold translate count
[
T_Q
:=
sum_z
prod_{i=0}^3 r(z-q_i).
	ag{2}
]

In fact all six pair correlations may be arbitrarily large while
[
T_Q=0.
]

Therefore pairwise high-(R) alone cannot manufacture the alternate private rectangle / four-star needed by the short-(C_4) switch machinery.

---

## 1. Explicit integer construction

Fix four distinct small offsets, for example
[
Q={0,1,3,7}.
	ag{3}
]

Let
[
H=max Q-min Q=7.
]

Choose a separation parameter
[
B>10H
]
and an integer (Kge1).

For every unordered pair
[
0le i<jle3
]
and every
[
1le mle K,
]
choose a separate base
[
Z_{ij,m}
=
B,N_{ij,m},
	ag{4}
]
with all integers (N_{ij,m}) distinct and sufficiently separated.

Put into the support exactly the two points
[
Z_{ij,m}-q_i,
qquad
Z_{ij,m}-q_j.
	ag{5}
]

Let (V_+) be the union of all these pair-clusters.

To match the symmetry of a genuine cubic-difference multiplicity, symmetrize:
[
V=V_+cup(-V_+),
qquad
r(x)=1_V(x).
	ag{6}
]

Choose the (N_{ij,m})'s so large that no positive cluster and reflected cluster lie within distance (2H) of one another.

Every connected (H)-window of (V) then contains at most two support points.

---

## 2. Every pairwise scalar autocorrelation is large

For one ordered offset difference
[
Delta=q_j-q_i,
]
each base (Z_{ij,m}) contributes
[
r(Z_{ij,m}-q_i),
r(Z_{ij,m}-q_j)=1
]
to the corresponding translate correlation.

Therefore
[
oxed{
R_{Delta}
=
sum_xr(x)r(x-Delta)
ge K.
}
	ag{7}
]

The reflected clusters also contribute to the opposite orientation, and the symmetry
[
R_{-Delta}=R_Delta
]
holds automatically.

Thus all six nonzero pairwise differences of the four offsets satisfy (1).

The pairwise high-(R) clique can be made arbitrarily high by increasing (K).

---

## 3. But there is no coherent fourfold translate

Suppose one term in (2) were nonzero.

Then
[
z-q_0, z-q_1, z-q_2, z-q_3
]
would all belong to (V).

These four distinct integers lie inside one interval of length
[
H=7.
]

By construction, every interval of length (H) meets at most one pair-cluster, and every cluster contains exactly two points.

Hence at most two of the four required support values can occur.

Contradiction.

Therefore
[
oxed{
T_Q=0.
}
	ag{8}
]

So even infinite pairwise (R)-richness does not force a single alternate translate realizing the whole scalar (K_4).

---

## 4. Weighted version

The obstruction is not tied to indicator weights.

Give the two points in the ((i,j,m))-cluster any positive common weight (w_{ij,m}).

Then
[
R_{q_j-q_i}
ge
sum_{m=1}^K w_{ij,m}^2,
	ag{9}
]
while the fourfold product in (2) remains identically zero because the support obstruction is unchanged.

Thus no inequality of the form
[
T_Q
gtrsim
Phi!left(
min_{i<j}R_{q_j-q_i}
ight)
	ag{10}
]
with (Phi(x)>0) for (x>0) can hold using only the six pairwise scalar correlations.

---

## 5. Relation to the new full-label block bridge

The main bridge itself remains valid.

A real broad three-transition witness block gives:

1. one actual original witness chain
   [
   d, d+q_1, d+q_2, d+q_3;
   ]
2. six high scalar autocorrelations among the four partial sums.

The actual witness chain supplies **one** coherent translate.

The high-(R) values say that every pair has many alternate representations, but those alternate representations may live in unrelated pools exactly as in the construction above.

Therefore the next desired conclusion

[
	ext{high-(R) clique}
Longrightarrow
	ext{many alternate four-stars / switchable private rectangles}
]

requires a genuine compatibility theorem. It cannot follow from the six (R)-marginals alone.

---

## 6. What extra physical information can beat the countermodel

The abstract construction deliberately discards the data still present in the real A2 block.

A successful theorem must use at least one of:

### A. The shared true witness chain

The four scores arise from consecutive actual witness tags
[
Xi_0,Xi_1,Xi_2,Xi_3,
]
not from four arbitrary scalar positions.

### B. Ordinary/quadratic full-label data

The broad support occurs in
[
L_j=(Delta J_j,Delta Q_j,Delta d_j),
]
so alternate score representations may be coupled by their first two raw moments.

### C. The two translated shore rosters

The cubic increments (D_j) alternate between true (X)- and (Y)-shore secants.

### D. The genuine hollow corner / inducedness

The local missing fourth cross mark remains absent from the full original difference support. A useful switch must preserve or exploit this, not merely build a scalar translate.

### E. Root-level compatibility of alternate representations

A representation chosen for one pairwise (R)-edge must share the correct physical roots with choices on neighbouring (R)-edges.

This is precisely what the pairwise scalar ledger forgets.

---

## 7. Correct successor statement

The new A1/A2 bridge has successfully unified the two routes at the level

[
oxed{
	ext{four partial sums}
+
	ext{all six original scalar pair weights high}.
}
]

The next theorem should be formulated as a **compatible high-(R) clique lifting theorem**, for example:

> Given the original true four-witness chain and broad full-label support, prove that a positive fraction of the six pairwise (R)-representations can be selected consistently on one alternate four-star; or else force a repeated-root / bounded-degree / raw-moment carrier already paid elsewhere.

A theorem about the six numbers
[
R_{q_i-q_j}
]
alone is impossible.

---

## 8. Finite regression

`experiments/adversarial_verifier_high_r_k4_no_fourstar.py` constructs the separated pair-cluster model for arbitrary (K), verifies all six pairwise (R)-values are at least (K), and verifies the fourfold translate count is zero.

---

## 9. Verdict

**SURVIVES**

[
	ext{broad three-transition full-label block}
Longrightarrow
	ext{short return or original high-(R) scalar (K_4)}.
]

**FALSE SHORTCUT**

[
oxed{
R_{q_i-q_j}gg1 orall i<j
Longrightarrow
	ext{coherent alternate four-star}.
}
]

**LIVE P0**

Use the retained full ((1,2,3))-labels, true witness-chain adjacency, two-roster geometry and hollow condition to synchronize the pairwise alternate representations.


---

## 10. Scope correction recorded after full-bridge audit

The finite regression in this note remains a valid sharpness example for the scalar marginal implication
[
(R_{Delta})_{Deltain Q-Q}
Longrightarrow T_Q.
]

It is **not** a countermodel to `integrator-full-label-block-high-r-clique.md`, because that theorem retains the chain count (mathcal C(mathbf D)). A family with broad full-label support cannot have (T_Q=0).

Accordingly the verifier now marks the complete full-label-block bridge **SURVIVES**. The countermodel is retained only as a guardrail against discarding the chain state and later attempting to reconstruct coherence from the six (R)-values.

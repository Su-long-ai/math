# Spectral branch — reversal is a unitary pair-cycle reindexing, not a new selector

**Branch:** `research/spectral-signed-positive-transfer`  
**Status: PROVED exact Hilbert-space legality of right-cycle reversal. Main scalar eighth remains OPEN.**

This note upgrades the orientation identity in
`spectral-reversal-principal-pairing.md` to the exact weighted pair-cycle
Hilbert spaces used by the current all-(delta) covariance bridge.

The point is bookkeeping but essential:

> replacing the right closed chain by its reversed physical orientation is a
> unitary permutation of the existing weighted cycle space. It does not
> alter a record, row weight, exact lift, first-prime mark, outer record, or
> sampling measure, and it introduces no projector or Cauchy loss.

Thus quotient-holonomy tensor energy and inverse-holonomy global-principal
pairing are the same operator object up to a norm-one reindexing.

---

## 1. Weighted cycle space and reversal

Let (mathscr C_{2k}) be the complete retained oriented physical cycle
family and
[
B_C=prod_{j=0}^{2k-1}b_{e_j(C)},qquad
b_e=(n^2N_{g(e)})^{-1}.
]

Let
[
mathsf H_C=ell^2(mathscr C_{2k},B).
]

For
[
C=(e_0,e_1,ldots,e_{2k-1})
]
define
[
RC=(e_0,e_{2k-1},e_{2k-2},ldots,e_1).
]

The underlying multiset of physical record-edges is unchanged, hence
[
B_{RC}=B_C.
]

Define
[
(mathsf R F)(C)=F(RC).
]
Then
[
oxed{mathsf R^*mathsf R=I,qquad |mathsf R|=1.}
	ag{1}
]

If the chosen oriented cycle family is represented by two orientation copies
rather than literally closed under (R), use the canonical bijection to the
reversed copy. Equation (1) is unchanged.

All deterministic labels attached to a physical record travel with that same
record. No label is regenerated from its new slot.

---

## 2. Pair-cycle reversal is unitary

On
[
mathsf H_{m pair}
=
mathsf H_Cotimesoverline{mathsf H_C}
=
ell^2(mathscr C_{2k}	imesmathscr C_{2k},B_CB_{C'}),
]
put
[
mathsf U_R=Iotimesoverline{mathsf R}.
]

Then
[
oxed{mathsf U_R	ext{ is unitary}.}
	ag{2}
]

Consequently every scalar quadratic form (Q) on pair-cycle space satisfies
[
|Q|=|mathsf U_R^*Qmathsf U_R|.
	ag{3}
]

This is the exact sense in which right-chain reversal costs no scalar power.

---

## 3. Reversal commutes with weighted position incidence up to slot permutation

Let
[
mathsf P_j^{(2)}
]
be the proved weighted pair-cycle incidence into the original covariance
state at common cycle position (j):
[
(C,C')mapsto (e_j(C),e_j(C')).
]

On the reversed right cycle,
[
e_j(RC')=e_{-j}(C')
]
with indices modulo (2k). Therefore
[
mathsf P_j^{(2)}mathsf U_R
]
is exactly the mixed-position incidence
[
(C,C')mapsto(e_j(C),e_{-j}(C')).
]

Denote that map by
[
mathsf P_{j,-j}^{(2)}.
]
Then
[
oxed{
mathsf P_j^{(2)}mathsf U_R
=
mathsf P_{j,-j}^{(2)}.
}
	ag{4}
]

The same rooted-load calculation used for (mathsf P_j^{(2)}) gives
[
|mathsf P_{j,-j}^{(2)}|
=
|mathsf P_j^{(2)}|
ll_k n^{-2k}
]
in the weighted convention of the pair-cycle theorem.

Thus reversal does not create a new copy norm. It only changes which existing
right-cycle slot is distinguished.

---

## 4. Physical covariance state is unchanged

At the distinguished pair of slots, the state remains an ordered pair
[
s=(e,f)
]
of actual same-level physical record-edges, with the same native atom
[
omega_s=b_eb_f.
]

Under right reversal the state becomes
[
(e_j(C),e_{-j}(C')),
]
which is another state in the same physical covariance Hilbert space.

The following data are untouched:

- original rows and (N_g^{-1}) weights;
- exact scalar level and carries;
- exact lifts;
- A02/B03 labels;
- B09 denominators and live-chart masks;
- bank-first root/score-injective prime provenance;
- endpoint/privacy/hole masks;
- outer records.

Hence any deterministic covariance-state projection already used by the
all-(delta) theorem can be placed before or after this reindexing with no
change of scalar measure. A non-invariant support mask is merely pulled back
to the corresponding reversed physical mask; it is not enlarged.

---

## 5. The tensor quotient becomes the physical principal product

For the alternating one-chain invariant
[
mathfrak h(C)
=
prod_jararphi(e_j,e_{j+1})^{(-1)^j},
]
the orientation lemma gives
[
mathfrak h(RC')=mathfrak h(C')^{-1}.
]

Therefore the tensor-square character
[
chi!left(
rac{mathfrak h(C)}{mathfrak h(C')}
ight)
]
can equivalently be written, after the unitary right reindexing, as
[
oxed{
chi!left(
mathfrak h(C)mathfrak h(RC')
ight).
}
	ag{5}
]

Averaging (5) over the single physical multiplicative character selects
exactly the existing alternating global-principal relation
[
mathfrak h(C)mathfrak h(RC')=1.
]

No second character has been added.

---

## 6. Projection order is preserved

The legal order is therefore

1. construct the original weighted pair-cycle vector;
2. optionally apply the fixed unitary right reversal (mathsf U_R);
3. retain the single physical B09 character / full-frequency phases;
4. perform the actual shared ((gamma,r,s)) Gramization;
5. enter the physical covariance block;
6. use the already-proved all-(delta) Schur contraction.

Because step 2 is a deterministic norm-one permutation, it can never be
counted as a spectral saving.

In particular this does **not** license moving the full-frequency Gram after
absolute values. The raw tensor transition is still broader than the
all-(delta) relation.

---

## 7. Exact remaining obstruction after the unitary audit

The following possible losses are now excluded on this branch:

- cycle reversal/orientation;
- outer-record replacement;
- reciprocal-row reweighting;
- cycle-copy replication;
- pair-cycle state typing;
- sampling normalization;
- a second B09 character.

What remains is genuinely one of two structural statements:

### A. Centered block identification

Show that the positive scalar excess controls the centered physical
global-principal quadratic form
[
mathcal P_{m rev}-rac{mathcal M^2}{p-1}
=
rac1{p-1}sum_{chi
e1}|S(chi)|^2
]
before the full-frequency Gram.

### B. Holonomy-flat payment

If the positive source may be almost uniform in the native B09 holonomy, pay
that branch by an independent physical/arithmetic theorem.

The rational-prime Haar/Schatten theorem does not by itself provide B:
its character is independent rational Haar, not the native fixed-(p)
multiplicative character.

So after the unitary reversal audit the spectral branch is reduced to a true
coherence/flatness problem, not another Hilbert-space normalization problem.

# C03 checkpoint 01 — exact normalization ledger and first unavoidable global gap

**Branch:** `research/c03-normalization-audit`  
**Issue:** #24  
**Status:** PROVED audit/correction. No scalar-eighth closure is claimed.

This checkpoint independently reconstructs the normalization chain from the row-normalized A01/A05 covariance through the B09/A02 endpoint-disjoint atom. It confirms that bounded phase/code multiplicities are not the current loss, corrects a raw-exponent ambiguity, and isolates the first exact place where the local one-anchor bound is insufficient.

## 1. Anchors used

The audit uses the following durable inputs.

- A05 shared-root covariance, integrated in main commit `2c94f4bc52495eb5147f5945607a8c08e0650c64`.
- B09 checkpoint 8, blob `1bca6b33d60eb2184fa5fd58826916a948fb38ec`.
- B09 checkpoint 11, blob `fa5a47e60ce3f20aea53f9e675477c2cae3dbd9f`.
- B09 checkpoint 12, blob `4f22e50fc5faa54c644fcb1155e0c752e27ab303`.
- Current global handoff/status only for scope; this branch does not edit them.

## 2. The exact row-covariance object and its raw target

Fix one cleaned first-prime family and write
[
mathcal R_g={c:g(c)=g},qquad N_g=|mathcal R_g|,
]
and
[
C_g(t)=#{(c,c')inmathcal R_g^2:omega(c)-omega(c')=t}.
]

After A05 pays the shared-root sector, the live positive row covariance is the endpoint-disjoint part of
[
oxed{
mathcal Q_{m cov}
=
sum_{g
e h}sum_{t
e0}
rac{C_g(t)C_h(t)}{N_gN_h}.
}
	ag{1}
]

The displayed normalized target is
[
oxed{
n^{-4}mathcal Q_{m cov}ll n^{-1+o(1)}.
}
	ag{2}
]

Therefore, for the object in (1), the exact pre-(n^{-4}) target is
[
oxed{
mathcal Q_{m cov}ll n^{3+o(1)}.
}
	ag{3}
]

This is a bookkeeping identity, not a new estimate.

### Correction of the current prose ambiguity

Several current summaries describe the same displayed row covariance as needing (n^{5+o(1)}) "before the outer (n^{-4})". That is arithmetically incompatible with (2) if the phrase refers to (mathcal Q_{m cov}) itself:
[
n^{-4}cdot n^5=n,qquad
n^{-4}cdot n^3=n^{-1}.
]

The (n^5) scale is the raw target for the full scalar eighth moment. If a prior reduction identifies the scalar eighth contribution with (n^2mathcal Q_{m cov}), or with some other quantity differing from (1), that (n^2) factor must be written explicitly. C03 will henceforth keep the two raw objects distinct:

- **scalar raw target:** (E_8^{m scalar}lesssim n^{5+o(1)});
- **row-covariance raw target:** (mathcal Q_{m cov}lesssim n^{3+o(1)}).

This prevents a two-power normalization error from being hidden by the phrase "before normalization".

## 3. Multiplicity ledger on one endpoint-disjoint eight-root atom

For the surviving generic atom, the currently proved multiplicities are:

| layer | multiplicity / cost | exponent cost |
|---|---:|---:|
| finite pairing/orientation choices | (O(1)) | 0 |
| first-prime overlap of one nonzero pair-score difference | (O_P(1)) | 0 |
| B09 phase-code fibre | at most 24 residue records | 0 |
| A02 generic fixed-outer transition code | at most 8 inner pair-pairs | 0 |
| lift switch (Kleftrightarrow-K) | permutation | 0 |
| ((delta,S)) and graph-colour refinement | deterministic partition / bounded overlap | 0 |
| complementary positive cubic two-sum fibre | (M^{o(1)}) | (o(1)) |
| fixed exact outer score sum (C) anti-diagonal | (n^{2+o(1)}) pair-pairs | 2 |

The B09 checkpoint-12 slice lemma is correct: after refining by deterministic phase labels, Cauchy–Schwarz resums all slices without a factor equal to the number of slices. Thus there is no (p), (p^2), number-of-(S)-values, number-of-code-values, 24, or 8 exponent loss.

## 4. The first non-bounded multiplicity: summing the exact score sum (C)

Checkpoint 8 proves that for a **fixed**
[
C=T(U_0)+T(U_1)=T(V_0)+T(V_1)
]
the inner anti-diagonal contains only
[
n^{2+o(1)}
]
pair-pairs.

But (C) partitions all ordered pair-pairs. Summing the corresponding endpoint energies over all (C) recovers the full pair-pair energy. In the unweighted worst case,
[
sum_C
#{(U_0,U_1):T(U_0)+T(U_1)=C}
=
|A^2|^2=n^4.
	ag{4}
]

Hence the fixed-(C) (n^2) compression is local; it does **not** globally remain (n^2) merely because the (C)-slices are disjoint. Disjointness lets one sum squared endpoint norms exactly, and that exact sum can be (n^4).

This is the first place where a local (n^2) endpoint count can regain an (n^2) factor globally.

## 5. Two normalization conventions are equivalent, but cannot be combined

Let the original coefficients satisfy (|u_x|le1).

### Convention A: unnormalised roots

Keep (u_x) and keep the explicit (n^{-4}) in (2).

### Convention B: (ell^2)-normalised roots

Set
[
w_x=u_x/sqrt n.
]
Then
[
sum_x|w_x|^2le1
]
and for every eight-root monomial,
[
n^{-4}prod_{j=1}^8u_{x_j}^{arepsilon_j}
=
prod_{j=1}^8w_{x_j}^{arepsilon_j}.
	ag{5}
]

Thus the outer (n^{-4}) is already absorbed in the (w)-convention. A proof may use either convention, but not the (ell^2)-normalised rank-one norm and then multiply by another (n^{-4}).

The row factors (1/(N_gN_h)) are independent of this change and must remain attached in either convention.

## 6. Why the local one-anchor inequality is not yet the global row-covariance bound

B09 checkpoint 12 correctly separates two different Hilbert objects.

The tensor-Bessel decomposition gives a positive endpoint-energy norm of schematic form
[
|mathcal Z|
le
left(
sum_rrac{|A_r|^2}{N_{g(r)}N_{h(r)}}
ight)^{1/2}
left(
sum_rrac{|B_r|^2}{N_{g(r)}N_{h(r)}}
ight)^{1/2}.
	ag{6}
]

After the alternate pairing, the A01 prime-colour estimate gives a signed class-square
[
sum_p
left|
sum_{Vinmathcal V_p(U)}b_{p,V}
ight|^2
le
n^{1+o(1)}
sum_{p,V}|b_{p,V}|^2,
	ag{7}
]
with the (n^{3+o(1)}) display in the counting convention obtained after inserting the corresponding (n^{2+o(1)}) coefficient norm.

There is no general inequality that bounds the positive energy (6) by the signed class-square (7). Taking absolute values before the prime-colour projection destroys precisely the cancellation/orthogonality that (7) exploits.

Therefore the first exact unproved arrow is:

[
oxed{
	ext{A01 genuine-prime projection}
quad	ext{must be inserted before/inside}quad
	ext{B09 partial-unitary/Bessel decomposition}.
}
	ag{8}
]

Equivalently, one needs a joint operator estimate, not another slice count.

## 7. Minimal sufficient successor statements

Any one of the following would remove the audited gap.

1. **Intertwining/contraction.** On the row-weighted pair Hilbert space, the B09 switching operator is a contraction after decomposing by the genuine A01 prime-colour projections.

2. **Small commutator.** If (P_{m col}) is the genuine-prime projection and (U_{m B09}) is the B09 partial monomial-unitary operator, prove
[
|[P_{m col},U_{m B09}]|_{m HS}
le n^{o(1)}
]
after the exact (1/(N_gN_h)) weights and bounded physical multiplicities are inserted.

3. **Weighted outer-score compression.** Prove directly that the row-weighted total outer anti-diagonal energy, summed over all (C), saves the missing (n^2) relative to the trivial (n^4) pair-pair mass. A fixed-(C) (n^2) bound alone is insufficient.

The successor should be attacked at the operator/weighted-energy level. Further enumeration of ((delta,S)), A02 code values, or finite orientations cannot supply a power saving because those multiplicities have already been audited to exponent zero.

## 8. C03 decision

**PROVED / corrected**
- outer (n^{-4}) versus (ell^2)-normalised-root bookkeeping;
- row-covariance raw target (n^{3+o(1)});
- bounded phase/code/orientation multiplicities contribute no power loss;
- fixed-(C) anti-diagonal compression does not sum globally for free.

**OPEN**
- joint prime-colour/B09 operator estimate;
- or an equivalent (n^2) saving in the fully row-weighted all-(C) outer energy.

**NEXT**
Construct the row-weighted operator explicitly and test whether the alternate-pairing prime-colour projection is invariant under each B09 phase-line partial permutation. If it is not invariant, compute the commutator support and seek a subpower Hilbert–Schmidt bound.
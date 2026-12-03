# C01 checkpoint — CP83 fixed-target q-geometry still has a one-dimensional partner fibre

**Status: PROVED dimension/typing no-go. Scalar eighth remains OPEN at the mixed exact-lift coupling.**

C04 checkpoint 83 fixes both physical outer target records across the terminal partner star. This makes the absolute one-port evaluations type-correct, but it does not by itself make partner-center recovery a finite-field problem.

The precise q-geometric obstruction is dimension-theoretic.

---

## 1. One live center record has dimension three

Fix the literal nonzero q-native vertical level h and work on one smooth live role chart.

The exact physical center record variety V_h is the cubic hypersurface in four root coordinates used throughout the determinant audit. Hence

  dim V_h = 3.

The genuine native score coordinate C on V_h is nonconstant. This also follows from the already-proved fixed-target rank-three theorem for the map

  r -> (C(r), Z(r), Q(r)),

whose Jacobian is generically nonzero.

---

## 2. A fixed native shift leaves a five-dimensional pair variety

A partner center edge is an ordered pair f=(r,r') in V_h x V_h.

Before fixing its q-column shift this product has dimension six.

The fixed-shift matching imposes

  C(r') - C(r) = tau.

Because C is nonconstant, the difference map V_h x V_h -> A^1 is dominant on the live component. Therefore the fixed-tau partner-pair variety

  X_tau = {(r,r'): C(r')-C(r)=tau}

has generic dimension

  dim X_tau = 5.

Any special component on which the shift equation loses rank is at least as bad for source recovery; it cannot improve the dimension argument below.

---

## 3. CP83's two fixed-target absolute labels have only four scalar coordinates

Checkpoint 83 fixes a genuine partner-side physical outer pair

  (s_*,u_*).

For f in X_tau the two one-port evaluations are

  ell_f(s_*) in G_q,
  rho_f(u_*) in G_q,

with

  G_q = F_q x F_q^x.

Thus the joint fixed-target evaluation map

  Psi_tau : X_tau -> G_q x G_q,
  f |-> (ell_f(s_*), rho_f(u_*))

has target dimension four.

By the fibre-dimension theorem, on every irreducible component where Psi_tau is defined and dominant onto its image,

  dim generic fibre >= 5 - 4 = 1.

If the image dimension is smaller than four, the generic fibre is even larger.

Hence

  fixed tau + fixed s_* + fixed u_* + fixed absolute one-port labels

cannot imply O(1) partner-center multiplicity by q-algebra alone.

This is independent of the detailed rational formulas for zeta and theta.

---

## 4. Why the exact translation T_* does not repair a q-Jacobian

On C04's repeated-translation branch one also fixes the literal integer relation

  S(r') - S(r) = T_*.

Modulo q this is exactly the already-fixed native shift tau.

Therefore T_* contributes no new scalar function on the residue variety X_tau. Its q-differential is zero after the fixed-tau restriction.

The same applies to the canonical wrap beta_* and lift jump d_* as purely residue data: once

  T_* = beta_* + p q d_*

is fixed, beta_* and d_* select arithmetic lifts of the same q-pair; they are not additional F_q normal coordinates.

Consequently a proposed finite-field Jacobian for

  f -> (T(f), ell_f(s_*), rho_f(u_*))

cannot have rank five on X_tau when T is reduced modulo q. The T-row is already the tau constraint.

---

## 5. Relation to the single-center rank-three theorem

The existing theorem

  fixed target pair + fixed (C,Z,Q) -> O(1) center residues

is not contradicted.

For one center record the domain has dimension three and (C,Z,Q) supplies three independent scalar coordinates.

Checkpoint 83 instead studies a PAIR of center records with only their score DIFFERENCE fixed. The two relative one-port labels supply four coordinates on a five-dimensional fixed-difference pair space.

The missing one dimension is exactly the absolute/base center column which disappears when one passes from two absolute center states to their pairwise relative labels.

This is the pair-level version of the absolute-shift a_f obstruction.

---

## 6. Consequence for the current absolute-shift frontier

Any bounded-fibre theorem for the repeated-T_* CP83 family must use information which is not already visible in the first residue field.

Legitimate possibilities are:

1. use the literal exact translation/lift jump to obtain a genuinely deeper q- or p-adic equation;
2. recover one absolute center score/column from the fixed physical anchor and the partner-dependent shift a_f;
3. derive a characteristic-zero polynomial relation from the exact lift data, reducing the five-dimensional pair ambient before the four label equations are imposed;
4. classify the residual one-dimensional q-fibre and show its actual integer points form a paid exact carrier.

Adding more relative q-label samples cannot solve this dimension deficit: C04 checkpoint 82 already proves their common base shift remains free.

Together with the separate fixed-target determinant audit, this pins the bridge precisely:

  the remaining dimension must be killed by mixed exact/CRT arithmetic, not by another finite-field fibre calculation.


No global STATUS.md or HANDOFF.md edit is made.
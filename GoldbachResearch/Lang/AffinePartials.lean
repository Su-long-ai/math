module

public import GoldbachResearch.Lang.BaseMap

/-! Formal chain rule in the affine chart, with the three translates fixed. -/

@[expose] public section

namespace GoldbachResearch.Lang

open MvPolynomial

variable {D : ℕ} {K : Type*} [Field K] [CharZero K]

theorem eval_chain_fixed_base (P : GraphRing D) (v : Fin 3 → K) (u : Fin D → K)
    (δ : Derivation ℚ K K) (hv : ∀ i, δ (v i) = 0) :
    δ (aeval (Sum.elim v u) P) =
      ∑ j : Fin D, aeval (Sum.elim v u) (pderiv (Sum.inr j) P) * δ (u j) := by
  classical
  induction P using MvPolynomial.induction_on with
  | C a => simp only [aeval_C, Derivation.map_algebraMap, pderiv_C, map_zero, zero_mul,
      Finset.sum_const_zero]
  | add p q hp hq =>
    simp only [map_add, add_mul, Finset.sum_add_distrib, hp, hq]
  | mul_X p j hp =>
    have hX : δ (aeval (Sum.elim v u) (X j : GraphRing D)) =
        ∑ k : Fin D, aeval (Sum.elim v u) (pderiv (Sum.inr k) (X j : GraphRing D)) *
          δ (u k) := by
      cases j with
      | inl i =>
        rw [aeval_X, Sum.elim_inl, hv]
        symm
        apply Finset.sum_eq_zero
        intro k _
        rw [pderiv_X_of_ne (by simp), map_zero, zero_mul]
      | inr i =>
        rw [Finset.sum_eq_single i]
        · simp
        · intro k _ hki
          rw [pderiv_X_of_ne (fun e => hki (Sum.inr.inj e.symm)), map_zero, zero_mul]
        · simp
    rw [map_mul, Derivation.leibniz, smul_eq_mul, smul_eq_mul, hp, hX,
      Finset.mul_sum, Finset.mul_sum, ← Finset.sum_add_distrib]
    apply Finset.sum_congr rfl
    intro k _
    rw [pderiv_mul, map_add, map_mul, map_mul]
    ring

theorem exists_nonzero_fibre_partial (P : GraphRing D) (v : Fin 3 → K) (u : Fin D → K)
    (N : K) (h : aeval (Sum.elim v u) P = N) (δ : Derivation ℚ K K)
    (hv : ∀ i, δ (v i) = 0) (hN : δ N = 1) :
    ∃ j : Fin D, aeval (Sum.elim v u) (pderiv (Sum.inr j) P) ≠ 0 := by
  by_contra! hn
  have he := eval_chain_fixed_base P v u δ hv
  rw [h, hN] at he
  simp [hn] at he

#print axioms exists_nonzero_fibre_partial

end GoldbachResearch.Lang

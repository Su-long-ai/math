module

public import Mathlib

/-! The linear algebra at the generic point in the differential argument.
This lemma does not assert that a morphism induces either required rank. -/

@[expose] public section

namespace GoldbachResearch.Lang

/-- Extend the independent vertical rows by rows chosen from B. -/
theorem exists_nonsingular_extending_rows {K : Type*} [Field K] {m r : ℕ}
    (v : Fin r → (Fin m → K)) (hv : LinearIndependent K v)
    (B : Set (Fin m → K))
    (hspan : Submodule.span K (Set.range v ∪ B) = ⊤) :
    ∃ A : Matrix (Fin m) (Fin m) K, A.det ≠ 0 ∧
      Set.range v ⊆ Set.range A.row ∧ Set.range A.row \ Set.range v ⊆ B := by
  classical
  have hs : LinearIndepOn K id (Set.range v) := hv.linearIndepOn_id
  have hst : Set.range v ⊆ Set.range v ∪ B := Set.subset_union_left
  have ht : ⊤ ≤ Submodule.span K (Set.range v ∪ B) := by rw [hspan]
  let b := Module.Basis.extendLe hs hst ht
  letI : Finite (hs.extend hst) := Module.Finite.finite_basis b
  letI : Fintype (hs.extend hst) := Fintype.ofFinite _
  have hcard : Fintype.card (hs.extend hst) = m :=
    (Module.finrank_eq_card_basis b).symm.trans (by simp)
  let e := Fintype.equivFinOfCardEq hcard
  let A : Matrix (Fin m) (Fin m) K := Matrix.of (fun i j => b (e.symm i) j)
  have hrow : LinearIndependent K A.row := by
    change LinearIndependent K (fun i => b (e.symm i))
    exact b.linearIndependent.comp e.symm e.symm.injective
  have hA_range : Set.range A.row = Set.range b := by
    apply le_antisymm
    · rintro _ ⟨i, rfl⟩
      exact ⟨e.symm i, rfl⟩
    · rintro _ ⟨i, rfl⟩
      refine ⟨e i, ?_⟩
      change b (e.symm (e i)) = b i
      rw [e.symm_apply_apply]
  have hsub : Set.range A.row ⊆ Set.range v ∪ B := by
    rw [hA_range]
    exact Module.Basis.extendLe_subset hs hst ht
  refine ⟨A, Matrix.nonsingular_iff_det_ne_zero.mp
    (Matrix.Nonsingular.of_linearIndependent_row hrow), ?_, ?_⟩
  · rw [hA_range]
    exact Module.Basis.subset_extendLe hs hst ht
  · intro w hw
    exact (hsub hw.1).resolve_left hw.2

#print axioms exists_nonsingular_extending_rows

end GoldbachResearch.Lang

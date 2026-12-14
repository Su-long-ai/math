module

public import Mathlib

/-!
A finite system of rational polynomial equations and inequations that
has a solution in an ultrapower of ℚ has a solution in ℚ.
We need only this elementary special case, not a model-theoretic transfer API.
-/

@[expose] public section

namespace GoldbachResearch.Lang

open Filter MvPolynomial

noncomputable section

/-- One rational witness for the truth pattern of each finite list of equations. -/
def ReflectsQ (K : Type) [Field K] [CharZero K] : Prop :=
  ∀ (n : ℕ) (z : Fin n → K) (P : Finset (MvPolynomial (Fin n) ℚ)),
    ∃ x : Fin n → ℚ, ∀ p ∈ P, eval x p = 0 ↔ aeval z p = 0

variable {ι σ : Type} (U : Ultrafilter ι)

/-- An ultrapower is used only as an auxiliary field. -/
abbrev QPower := Germ U.toFilter ℚ

theorem aeval_column (z : σ → ι → ℚ) (p : MvPolynomial σ ℚ) :
    aeval (fun i => (z i : QPower U)) p =
      ((fun t => eval (fun i => z i t) p) : QPower U) := by
  induction p using MvPolynomial.induction_on with
  | C a =>
    simp only [aeval_C, eval_C]
    let e : ℚ →+* QPower U :=
      (Germ.coeRingHom U.toFilter).comp (Pi.constRingHom ι ℚ)
    have he : algebraMap ℚ (QPower U) = e := Subsingleton.elim _ _
    rw [he]
    rfl
  | add p q hp hq =>
    simp only [map_add, hp, hq]
    rfl
  | mul_X p i hp =>
    simp only [map_mul, hp, eval_X, aeval_X]
    rfl

theorem aeval_column_zero (z : σ → ι → ℚ) (p : MvPolynomial σ ℚ) :
    aeval (fun i => (z i : QPower U)) p = 0 ↔
      ∀ᶠ t in U.toFilter, eval (fun i => z i t) p = 0 := by
  rw [aeval_column]
  exact Germ.coe_eq (g := fun _ : ι => (0 : ℚ))

theorem aeval_column_ne (z : σ → ι → ℚ) (p : MvPolynomial σ ℚ) :
    aeval (fun i => (z i : QPower U)) p ≠ 0 ↔
      ∀ᶠ t in U.toFilter, eval (fun i => z i t) p ≠ 0 := by
  rw [Ne, aeval_column_zero]
  exact Ultrafilter.eventually_not.symm

theorem qpower_reflects : ReflectsQ (QPower U) := by
  classical
  intro n z P
  have hr (j : Fin n) : ∃ a : ι → ℚ, (a : QPower U) = z j := by
    induction z j using Germ.inductionOn with
    | _ a => exact ⟨a, rfl⟩
  choose a ha using hr
  have hz : z = fun j => (a j : QPower U) := funext fun j => (ha j).symm
  rw [hz]
  have hs : ∀ᶠ t in U.toFilter, ∀ p ∈ P,
      eval (fun j => a j t) p = 0 ↔ aeval (fun j => (a j : QPower U)) p = 0 := by
    apply (eventually_all_finset P).mpr
    intro p _
    by_cases h : aeval (fun j => (a j : QPower U)) p = 0
    · exact ((aeval_column_zero U a p).mp h).mono fun _ he => iff_of_true he h
    · exact ((aeval_column_ne U a p).mp h).mono fun _ he => iff_of_false he h
  obtain ⟨t, ht⟩ := hs.exists
  exact ⟨fun j => a j t, ht⟩

#print axioms qpower_reflects

end

end GoldbachResearch.Lang

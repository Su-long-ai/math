module

public import Mathlib

/-! Scalar extension does not turn an individually dense sequence into
one with an infinite proper polynomial cut. -/

@[expose] public section

namespace GoldbachResearch.Lang

open MvPolynomial

variable {σ K L : Type*} [Field K] [Field L] [Algebra K L]

/-- Project the coefficients by any linear functional, without assuming
that the projection is a ring homomorphism. -/
theorem linear_project_eval (p : MvPolynomial σ L) (φ : Module.Dual K L) :
    ∃ q : MvPolynomial σ K, ∀ x : σ → K, eval x q =
      φ (eval (fun j => algebraMap K L (x j)) p) := by
  induction p using MvPolynomial.induction_on with
  | C a => exact ⟨C (φ a), fun x => by simp⟩
  | add p q hp hq =>
    obtain ⟨P, hP⟩ := hp
    obtain ⟨Q, hQ⟩ := hq
    exact ⟨P + Q, fun x => by simp only [map_add, hP, hQ]⟩
  | mul_X p j hp =>
    obtain ⟨P, hP⟩ := hp
    refine ⟨P * X j, ?_⟩
    intro x
    rw [map_mul, map_mul, eval_X, eval_X, hP, mul_comm _ (algebraMap K L (x j)),
      ← Algebra.smul_def, map_smul, smul_eq_mul, mul_comm]

/-- On scalar extension the same subsequence is still either contained in
a hypersurface or meets it only finitely often. -/
theorem polynomial_dichotomy_extend (a : ℕ → σ → K) (S : Set ℕ)
    (hd : ∀ p : MvPolynomial σ K,
      (∀ i ∈ S, eval (a i) p = 0) ∨ {i ∈ S | eval (a i) p = 0}.Finite)
    (p : MvPolynomial σ L) :
    (∀ i ∈ S, eval (fun j => algebraMap K L (a i j)) p = 0) ∨
      {i ∈ S | eval (fun j => algebraMap K L (a i j)) p = 0}.Finite := by
  by_cases h : ∀ i ∈ S, eval (fun j => algebraMap K L (a i j)) p = 0
  · exact Or.inl h
  push Not at h
  obtain ⟨i, hi, hn⟩ := h
  obtain ⟨φ, hφ⟩ := Module.Projective.exists_dual_ne_zero K hn
  obtain ⟨q, hq⟩ := linear_project_eval p φ
  rcases hd q with hz | hf
  · exact (hφ ((hq _).symm.trans (hz i hi))).elim
  · right
    apply hf.subset
    rintro j ⟨hj, hjp⟩
    exact ⟨hj, by rw [hq, hjp, map_zero]⟩

#print axioms polynomial_dichotomy_extend

end GoldbachResearch.Lang

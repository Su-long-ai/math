import Conjectures.Goldbach.PolynomialEighthMomentSupport
import Transfer

/-! Pinned upstream theorem, exact degree specialization and literal integral.
No additional mathematical assumption occurs in the final theorem. -/

namespace GoldbachResearch.Pinned

theorem natural_cubic (f : Polynomial ℤ) (hf : f.natDegree = 3) : NaturalBound f := by
  classical
  have h := Conjectures.Goldbach.PolynomialEighthMomentSupport f (le_of_eq hf.symm)
  simp only [if_pos hf] at h
  exact h

theorem sparse_cubic_eighth (f : Polynomial ℤ) (hf : f.natDegree = 3)
    (ε : ℝ) (hε : 0 < ε) :
    ∃ C : ℝ, 0 < C ∧ ∀ M : ℝ, 1 ≤ M → ∀ A : Finset ℤ,
      (∀ x ∈ A, 1 ≤ x ∧ (x : ℝ) ≤ M) →
      (∫ θ in (0 : ℝ)..1,
        ‖∑ x ∈ A, Complex.exp (2 * (Real.pi : ℂ) * Complex.I * (θ : ℂ) *
          ((f.eval x : ℤ) : ℂ))‖ ^ 8) ≤ C * M^ε * (A.card : ℝ)^5 :=
  real_height f (natural_cubic f hf) ε hε

#print axioms Conjectures.Goldbach.PolynomialTripleCollisions
#print axioms Conjectures.Goldbach.PolynomialEighthMomentSupport
#print axioms GoldbachResearch.Pinned.natural_cubic
#print axioms GoldbachResearch.Pinned.sparse_cubic_eighth
#check GoldbachResearch.Pinned.sparse_cubic_eighth

end GoldbachResearch.Pinned

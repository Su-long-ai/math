module

public import GoldbachResearch.Lang.Generic
public import GoldbachResearch.Lang.GraphPoly

/-! No change of translate or level in passing from generic columns to the integral. -/

@[expose] public section

namespace GoldbachResearch.Lang

open MvPolynomial

/-- A purely geometric input; it mentions neither heights, moment bounds,
exception degrees nor even a uniform open. -/
def GenericLiftBound (f : Polynomial ℤ) : Prop :=
  ∀ d : ℕ, 2 ≤ d → ∃ C : Fin 3 → Fin (3*d-2) → ℤ,
    NoGenericSequence (graphPoly f d (3*d-2) C)

theorem GenericLiftBound.rational {f : Polynomial ℤ} (h : GenericLiftBound f) :
    RationalGraphOpen f := by
  intro d hd
  obtain ⟨C, hC⟩ := h d hd
  obtain ⟨g, hg, b, hb⟩ := hC.principal
  refine ⟨C, Ideal.span {g}, ?_, b, ?_⟩
  · intro hz
    have hm : g ∈ Ideal.span ({g} : Set (GraphRing (3*d-2))) :=
      Ideal.subset_span (Set.mem_singleton g)
    rw [hz] at hm
    exact hg (Ideal.mem_bot.mp hm)
  · intro N v S hS
    apply hb N v S
    intro u hu
    obtain ⟨he, hz⟩ := hS u hu
    rw [eval_graphPoly]
    refine ⟨he, ?_⟩
    intro hzero
    apply hz
    rw [zeroLocus_span]
    simpa using hzero

/-- From the nonexistence of an infinite generic sequence to the literal integral. -/
theorem sparse_cubic_eighth_of_no_generic_sequence
    (f : Polynomial ℤ) (hf : f.natDegree = 3) (h : GenericLiftBound f)
    (ε : ℝ) (hε : 0 < ε) :
    ∃ C : ℝ, 0 < C ∧ ∀ M : ℝ, 1 ≤ M → ∀ A : Finset ℤ,
      (∀ x ∈ A, 1 ≤ x ∧ (x : ℝ) ≤ M) →
      (∫ θ in (0 : ℝ)..1,
        ‖∑ x ∈ A, Complex.exp (2 * (Real.pi : ℂ) * Complex.I * (θ : ℂ) *
          ((f.eval x : ℤ) : ℂ))‖ ^ 8) ≤ C * M^ε * (A.card : ℝ)^5 :=
  sparse_cubic_eighth_of_rational_open f hf h.rational ε hε

#print axioms sparse_cubic_eighth_of_no_generic_sequence

end GoldbachResearch.Lang

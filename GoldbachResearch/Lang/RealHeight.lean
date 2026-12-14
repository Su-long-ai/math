module

public import GoldbachResearch.Lang.Moment

/-! Real heights, integer inputs and arbitrary subinventories of the original cut. -/

@[expose] public section

namespace GoldbachResearch.Lang

/-- Any subsequent filtering of octets only decreases the count. -/
theorem scalar_subinventory_of_uniform_graph (f : Polynomial ℤ) (hf : f.natDegree = 3)
    (h : UniformGraph f) (ε : ℝ) (hε : 0 < ε) :
    ∃ C : ℝ, 0 < C ∧ ∀ M : ℕ, 1 ≤ M → ∀ A ⊆ Finset.Icc 1 M, ∀ S ⊆ collisions f A,
      (S.card : ℝ) ≤ C * (M : ℝ)^ε * (A.card : ℝ)^5 := by
  obtain ⟨C, hC, hbound⟩ := scalar_octets_of_uniform_graph f hf h ε hε
  refine ⟨C, hC, ?_⟩
  intro M hM A hA S hS
  exact (Nat.cast_le.mpr (Finset.card_le_card hS)).trans (hbound M hM A hA)

/-- The literal real-height version, including the empty alphabet. -/
theorem sparse_cubic_eighth (f : Polynomial ℤ) (hf : f.natDegree = 3)
    (h : UniformGraph f) (ε : ℝ) (hε : 0 < ε) :
    ∃ C : ℝ, 0 < C ∧ ∀ M : ℝ, 1 ≤ M → ∀ A : Finset ℤ,
      (∀ x ∈ A, 1 ≤ x ∧ (x : ℝ) ≤ M) →
      (∫ θ in (0 : ℝ)..1,
        ‖∑ x ∈ A, Complex.exp (2 * (Real.pi : ℂ) * Complex.I * (θ : ℂ) *
          ((f.eval x : ℤ) : ℂ))‖ ^ 8) ≤ C * M^ε * (A.card : ℝ)^5 := by
  obtain ⟨C, hC, hbound⟩ := eighth_of_uniform_graph f hf h ε hε
  refine ⟨C, hC, ?_⟩
  intro M hM A hA
  let B := A.image Int.toNat
  have hm0 : 0 ≤ M := zero_le_one.trans hM
  have hm1 : 1 ≤ ⌊M⌋₊ := Nat.le_floor (by simpa using hM)
  have hx (x : ℤ) (hax : x ∈ A) : (x.toNat : ℤ) = x :=
    Int.toNat_of_nonneg (zero_le_one.trans (hA x hax).1)
  have hinj : Set.InjOn Int.toNat (A : Set ℤ) := by
    intro x hax y hay he
    exact (hx x hax).symm.trans ((congrArg (fun b : ℕ => (b : ℤ)) he).trans (hx y hay))
  have hB : B ⊆ Finset.Icc 1 ⌊M⌋₊ := by
    intro b hb
    obtain ⟨x, hax, rfl⟩ := Finset.mem_image.mp hb
    obtain ⟨hl, hu⟩ := hA x hax
    refine Finset.mem_Icc.mpr ⟨by omega, Nat.le_floor ?_⟩
    have he : ((x.toNat : ℤ) : ℝ) = (x : ℝ) := by rw [hx x hax]
    rw [Int.cast_natCast] at he
    exact he.trans_le hu
  have hcard : B.card = A.card := Finset.card_image_of_injOn hinj
  have heq (θ : ℝ) :
      (∑ x ∈ A, Complex.exp (2 * (Real.pi : ℂ) * Complex.I * (θ : ℂ) *
        ((f.eval x : ℤ) : ℂ))) =
      ∑ b ∈ B, Complex.exp (2 * (Real.pi : ℂ) * Complex.I * (θ : ℂ) *
        ((f.eval (b : ℤ) : ℤ) : ℂ)) := by
    rw [show B = A.image Int.toNat from rfl, Finset.sum_image hinj]
    apply Finset.sum_congr rfl
    intro x hax
    rw [hx x hax]
  simp_rw [heq]
  refine (hbound ⌊M⌋₊ hm1 B hB).trans ?_
  rw [hcard]
  apply mul_le_mul_of_nonneg_right _ (by positivity)
  apply mul_le_mul_of_nonneg_left _ hC.le
  exact Real.rpow_le_rpow (by positivity) (Nat.floor_le hm0) hε.le

#print axioms sparse_cubic_eighth

end GoldbachResearch.Lang

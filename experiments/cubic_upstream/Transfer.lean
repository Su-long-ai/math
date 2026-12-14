import Mathlib

/-! Exact transfer to the requested real-height integer-alphabet integral.
There is no assumption that f is injective, or that A is nonempty. -/

namespace GoldbachResearch.Pinned

/-- Isolate the arithmetic theorem consumed by the transfer; it is proved,
not postulated, by the pinned import in Exact.lean. -/
def NaturalBound (f : Polynomial ℤ) : Prop :=
  ∀ ε : ℝ, 0 < ε → ∃ C : ℝ, 0 < C ∧ ∀ M : ℕ, 2 ≤ M →
    ∀ A : Finset ℕ, A ⊆ Finset.Icc 1 M →
    (∫ θ in (0 : ℝ)..1,
      ‖∑ x ∈ A, Complex.exp (2 * (Real.pi : ℂ) * Complex.I *
        ((f.eval (x : ℤ) : ℤ) : ℂ) * (θ : ℂ))‖ ^ 8) ≤
      C * (M : ℝ)^ε * (A.card : ℝ)^5

theorem real_height (f : Polynomial ℤ) (h : NaturalBound f)
    (ε : ℝ) (hε : 0 < ε) :
    ∃ C : ℝ, 0 < C ∧ ∀ M : ℝ, 1 ≤ M → ∀ A : Finset ℤ,
      (∀ x ∈ A, 1 ≤ x ∧ (x : ℝ) ≤ M) →
      (∫ θ in (0 : ℝ)..1,
        ‖∑ x ∈ A, Complex.exp (2 * (Real.pi : ℂ) * Complex.I * (θ : ℂ) *
          ((f.eval x : ℤ) : ℂ))‖ ^ 8) ≤ C * M^ε * (A.card : ℝ)^5 := by
  obtain ⟨C, hC, hbound⟩ := h ε hε
  refine ⟨C * (2 : ℝ)^ε, by positivity, ?_⟩
  intro M hM A hA
  let B := A.image Int.toNat
  have hm0 : 0 ≤ M := zero_le_one.trans hM
  have hm1 : 1 ≤ ⌊M⌋₊ := Nat.le_floor (by simpa using hM)
  have hx (x : ℤ) (hax : x ∈ A) : (x.toNat : ℤ) = x :=
    Int.toNat_of_nonneg (zero_le_one.trans (hA x hax).1)
  have hinj : Set.InjOn Int.toNat (A : Set ℤ) := by
    intro x hax y hay he
    exact (hx x hax).symm.trans ((congrArg (fun b : ℕ => (b : ℤ)) he).trans (hx y hay))
  have hB : B ⊆ Finset.Icc 1 (2 * ⌊M⌋₊) := by
    intro b hb
    obtain ⟨x, hax, rfl⟩ := Finset.mem_image.mp hb
    obtain ⟨hl, hu⟩ := hA x hax
    have hxf : x.toNat ≤ ⌊M⌋₊ := by
      apply Nat.le_floor
      have he : ((x.toNat : ℤ) : ℝ) = (x : ℝ) := by rw [hx x hax]
      rw [Int.cast_natCast] at he
      exact he.trans_le hu
    exact Finset.mem_Icc.mpr ⟨by omega, by omega⟩
  have hcard : B.card = A.card := Finset.card_image_of_injOn hinj
  have heq (θ : ℝ) :
      (∑ x ∈ A, Complex.exp (2 * (Real.pi : ℂ) * Complex.I * (θ : ℂ) *
        ((f.eval x : ℤ) : ℂ))) =
      ∑ b ∈ B, Complex.exp (2 * (Real.pi : ℂ) * Complex.I *
        ((f.eval (b : ℤ) : ℤ) : ℂ) * (θ : ℂ)) := by
    rw [show B = A.image Int.toNat from rfl, Finset.sum_image hinj]
    apply Finset.sum_congr rfl
    intro x hax
    rw [hx x hax, mul_right_comm _ (θ : ℂ)]
  simp_rw [heq]
  refine (hbound (2 * ⌊M⌋₊) (by omega) B hB).trans ?_
  rw [hcard, Nat.cast_mul, Nat.cast_ofNat, Real.mul_rpow (by norm_num) (by positivity),
    ← mul_assoc C]
  apply mul_le_mul_of_nonneg_right _ (by positivity)
  apply mul_le_mul_of_nonneg_left _ (by positivity)
  exact Real.rpow_le_rpow (by positivity) (Nat.floor_le hm0) hε.le

#print axioms real_height

end GoldbachResearch.Pinned

module

public import GoldbachResearch.SmoothEnergy.Definitions
public import Mathlib.Algebra.BigOperators.Intervals

public section

/-! The finite identity between additive energy and signed difference energy. -/

namespace GoldbachResearch.SmoothEnergy

private theorem sum_sq_fiber_card {α β : Type*} [DecidableEq α] [DecidableEq β]
    (A : Finset α) (B : Finset β) (f : α → β) (hf : ∀ a ∈ A, f a ∈ B) :
    (∑ k ∈ B, ((A.filter fun a => f a = k).card)^2) =
      ((A.product A).filter fun p => f p.1 = f p.2).card := by
  let C := (A.product A).filter fun p => f p.1 = f p.2
  have hC : ∀ p ∈ C, f p.1 ∈ B := by
    intro p hp
    exact hf _ (Finset.mem_product.mp (Finset.mem_filter.mp hp).1).1
  calc
    _ = ∑ k ∈ B, (C.filter fun p => f p.1 = k).card := by
      apply Finset.sum_congr rfl
      intro k _
      have h :
          C.filter (fun p => f p.1 = k) =
            (A.filter fun a => f a = k).product (A.filter fun a => f a = k) := by
        ext p
        simp only [C, Finset.mem_filter, Finset.product_eq_sprod, Finset.mem_product]
        constructor
        · rintro ⟨⟨⟨h₁, h₂⟩, heq⟩, hk⟩
          exact ⟨⟨h₁, hk⟩, ⟨h₂, heq.symm.trans hk⟩⟩
        · rintro ⟨⟨h₁, hk⟩, ⟨h₂, hk'⟩⟩
          exact ⟨⟨⟨h₁, h₂⟩, hk.trans hk'.symm⟩, hk⟩
      rw [h, Finset.product_eq_sprod, Finset.card_product, pow_two]
    _ = C.card := by
      simp only [Finset.card_eq_sum_ones]
      exact Finset.sum_fiberwise_of_maps_to hC (fun _ => 1)

private def offset (X : ℕ) (a : ℕ × ℕ) : ℕ := a.1 + X - a.2

private theorem sum_card_eq_offset_card (A : Finset ℕ) (X : ℕ)
    (hA : ∀ a ∈ A, a ≤ X) :
    (((A.product A).product (A.product A)).filter
      fun p => p.1.1 + p.1.2 = p.2.1 + p.2.2).card =
    (((A.product A).product (A.product A)).filter
      fun p => offset X p.1 = offset X p.2).card := by
  refine Finset.card_nbij'
    (fun p => ((p.1.1, p.2.1), (p.2.2, p.1.2)))
    (fun p => ((p.1.1, p.2.2), (p.1.2, p.2.1))) ?_ ?_ ?_ ?_
  · rintro ⟨⟨a, b⟩, ⟨c, d⟩⟩ h
    simp only [Finset.mem_coe, Finset.mem_filter, Finset.product_eq_sprod, Finset.mem_product] at h ⊢
    simp only [offset] at h ⊢
    rcases h with ⟨⟨⟨ha, hb⟩, ⟨hc, hd⟩⟩, heq⟩
    refine ⟨⟨⟨ha, hc⟩, ⟨hd, hb⟩⟩, ?_⟩
    have hbc := hA b hb
    have hcc := hA c hc
    omega
  · rintro ⟨⟨a, b⟩, ⟨c, d⟩⟩ h
    simp only [Finset.mem_coe, Finset.mem_filter, Finset.product_eq_sprod, Finset.mem_product] at h ⊢
    simp only [offset] at h ⊢
    rcases h with ⟨⟨⟨ha, hb⟩, ⟨hc, hd⟩⟩, heq⟩
    refine ⟨⟨⟨ha, hd⟩, ⟨hb, hc⟩⟩, ?_⟩
    have hbc := hA b hb
    have hdc := hA d hd
    omega
  · rintro ⟨⟨a, b⟩, ⟨c, d⟩⟩ _
    rfl
  · rintro ⟨⟨a, b⟩, ⟨c, d⟩⟩ _
    rfl

private theorem offset_count_above (A : Finset ℕ) (X k : ℕ)
    (hA : ∀ a ∈ A, a ≤ X) :
    ((A.product A).filter fun p => offset X p = X + k).card =
      ((A.product A).filter fun p => p.1 = p.2 + k).card := by
  congr 1
  ext p
  simp only [Finset.mem_filter, Finset.product_eq_sprod, Finset.mem_product]
  simp only [offset]
  constructor
  · rintro ⟨⟨h₁, h₂⟩, heq⟩
    refine ⟨⟨h₁, h₂⟩, ?_⟩
    have := hA _ h₂
    omega
  · rintro ⟨⟨h₁, h₂⟩, heq⟩
    exact ⟨⟨h₁, h₂⟩, by omega⟩

private theorem offset_count_below (A : Finset ℕ) (X k : ℕ) (hk : k ≤ X)
    (hA : ∀ a ∈ A, a ≤ X) :
    ((A.product A).filter fun p => offset X p = k).card =
      ((A.product A).filter fun p => p.1 = p.2 + (X - k)).card := by
  refine Finset.card_nbij' Prod.swap Prod.swap ?_ ?_ ?_ ?_
  · rintro ⟨a, b⟩ h
    simp only [Finset.mem_coe, Finset.mem_filter, Finset.product_eq_sprod, Finset.mem_product] at h ⊢
    simp only [offset, Prod.swap] at h ⊢
    rcases h with ⟨⟨ha, hb⟩, heq⟩
    have := hA b hb
    exact ⟨⟨hb, ha⟩, by omega⟩
  · rintro ⟨a, b⟩ h
    simp only [Finset.mem_coe, Finset.mem_filter, Finset.product_eq_sprod, Finset.mem_product] at h ⊢
    simp only [offset, Prod.swap] at h ⊢
    rcases h with ⟨⟨ha, hb⟩, heq⟩
    exact ⟨⟨hb, ha⟩, by omega⟩
  · rintro ⟨a, b⟩ _
    rfl
  · rintro ⟨a, b⟩ _
    rfl

private theorem zero_gap_count (A : Finset ℕ) :
    ((A.product A).filter fun p => p.1 = p.2 + 0).card = A.card := by
  refine Finset.card_nbij' Prod.fst (fun a => (a, a)) ?_ ?_ ?_ ?_
  · rintro ⟨a, b⟩ h
    exact (Finset.mem_product.mp (Finset.mem_filter.mp h).1).1
  · intro a ha
    exact Finset.mem_filter.mpr ⟨Finset.mem_product.mpr ⟨ha, ha⟩, by simp⟩
  · rintro ⟨a, b⟩ h
    have := (Finset.mem_filter.mp h).2
    simp at this
    simp [this]
  · intro a _
    rfl

/-- Additive energy is the zero-gap energy plus twice the positive-gap energy. -/
theorem energy_eq_card_sq_add_two_mul_sum_pos_differences (A : Finset ℕ) (X : ℕ)
    (hA : ∀ a ∈ A, a ≤ X) :
    (∑ k ∈ Finset.range (2 * X + 1),
      ((A.product A).filter fun ab => ab.1 + ab.2 = k).card ^ 2) =
    A.card ^ 2 + 2 * ∑ k ∈ Finset.range X,
      ((A.product A).filter fun ab => ab.1 = ab.2 + (k + 1)).card ^ 2 := by
  have hSum : ∀ p ∈ A.product A, p.1 + p.2 ∈ Finset.range (2 * X + 1) := by
    intro p hp
    obtain ⟨h₁, h₂⟩ := Finset.mem_product.mp hp
    have := hA _ h₁
    have := hA _ h₂
    simp only [Finset.mem_range]
    omega
  have hOff : ∀ p ∈ A.product A, offset X p ∈ Finset.range (2 * X + 1) := by
    intro p hp
    have := hA _ (Finset.mem_product.mp hp).1
    simp only [Finset.mem_range, offset]
    omega
  rw [sum_sq_fiber_card _ _ _ hSum, sum_card_eq_offset_card A X hA,
    ← sum_sq_fiber_card _ _ _ hOff]
  have hRange : 2 * X + 1 = X + (X + 1) := by omega
  let f : ℕ → ℕ := fun k =>
    ((A.product A).filter fun ab => ab.1 = ab.2 + k).card ^ 2
  let F : ℕ → ℕ := fun k => ((A.product A).filter fun p => offset X p = k).card ^ 2
  change (∑ k ∈ Finset.range (2 * X + 1), F k) =
    A.card ^ 2 + 2 * ∑ k ∈ Finset.range X, f (k + 1)
  rw [hRange, Finset.sum_range_add]
  have upper : (∑ k ∈ Finset.range (X + 1), F (X + k)) =
      ∑ k ∈ Finset.range (X + 1), f k := by
    apply Finset.sum_congr rfl
    intro k _
    simp only [F, f, offset_count_above A X k hA]
  have lower : (∑ k ∈ Finset.range X, F k) =
      ∑ k ∈ Finset.range X, f (k + 1) := by
    calc
      _ = ∑ k ∈ Finset.range X, F (X - 1 - k) :=
        (Finset.sum_range_reflect F X).symm
      _ = _ := by
        apply Finset.sum_congr rfl
        intro k hk
        have hlt := Finset.mem_range.mp hk
        have hle : X - 1 - k ≤ X := by omega
        have heq : X - (X - 1 - k) = k + 1 := by omega
        simp only [F, f, offset_count_below A X _ hle hA, heq]
  have hZero : f 0 = A.card ^ 2 := by simp only [f, zero_gap_count]
  rw [upper, lower, Finset.sum_range_succ', hZero]
  omega

/-- The finite exact energy decomposition on positive gaps `1 ≤ k ≤ X`. -/
theorem energy_eq_gap (X : ℕ) (A : Finset ℕ) (hA : ∀ n ∈ A, n ≤ X) :
    energy X A = A.card ^ 2 + 2 * ∑ k ∈ Finset.Ioc 0 X, (gapRep A k) ^ 2 := by
  have hGap : (∑ k ∈ Finset.range X, (gapRep A (k + 1)) ^ 2) =
      ∑ k ∈ Finset.Ioc 0 X, (gapRep A k) ^ 2 := by
    refine Finset.sum_bij (fun k _ => k + 1) ?_ ?_ ?_ ?_
    · intro k hk
      simp only [Finset.mem_range, Finset.mem_Ioc] at hk ⊢
      omega
    · intro k _ l _ h
      omega
    · intro k hk
      simp only [Finset.mem_Ioc] at hk
      exact ⟨k - 1, Finset.mem_range.mpr (by omega), by omega⟩
    · intro k _
      rfl
  rw [← hGap]
  exact energy_eq_card_sq_add_two_mul_sum_pos_differences A X hA

end GoldbachResearch.SmoothEnergy

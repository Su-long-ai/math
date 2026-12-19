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

section StrictGapTruncation

open Finset

/-- Pairs in increasing order, represented by their two actual endpoints. -/
private def increasingPairs (B : Finset ℕ) : Finset (ℕ × ℕ) :=
  (B.product B).filter (fun p => p.1 < p.2)

private theorem twice_increasingPairs_card (B : Finset ℕ) :
    2 * (increasingPairs B).card = B.card * (B.card - 1) := by
  let R := (B.product B).filter (fun p => p.2 < p.1)
  have hSwap : (increasingPairs B).card = R.card := by
    refine Finset.card_nbij' Prod.swap Prod.swap ?_ ?_ ?_ ?_
    · intro p hp
      simp only [increasingPairs, Finset.mem_coe, Finset.mem_filter, Finset.product_eq_sprod, Finset.mem_product] at hp
      exact Finset.mem_filter.mpr ⟨Finset.mem_product.mpr ⟨hp.1.2, hp.1.1⟩, hp.2⟩
    · intro p hp
      simp only [R, Finset.mem_coe, Finset.mem_filter, Finset.product_eq_sprod, Finset.mem_product] at hp
      exact Finset.mem_filter.mpr ⟨Finset.mem_product.mpr ⟨hp.1.2, hp.1.1⟩, hp.2⟩
    · intro p _
      exact Prod.swap_swap p
    · intro p _
      exact Prod.swap_swap p
  have hUnion : increasingPairs B ∪ R = B.offDiag := by
    ext p
    simp only [increasingPairs, R, Finset.mem_union, Finset.mem_filter, Finset.product_eq_sprod,
      Finset.mem_product, Finset.mem_offDiag]
    constructor
    · rintro (⟨⟨ha, hb⟩, ht⟩ | ⟨⟨ha, hb⟩, ht⟩) <;> exact ⟨ha, hb, by omega⟩
    · rintro ⟨ha, hb, hn⟩
      rcases lt_or_gt_of_ne hn with ht | ht
      · exact Or.inl ⟨⟨ha, hb⟩, ht⟩
      · exact Or.inr ⟨⟨ha, hb⟩, ht⟩
  have hDisj : Disjoint (increasingPairs B) R := by
    refine Finset.disjoint_left.mpr ?_
    intro p hp hR
    have h₁ := (Finset.mem_filter.mp hp).2
    have h₂ := (Finset.mem_filter.mp hR).2
    omega
  have h := Finset.card_union_of_disjoint hDisj
  rw [hUnion, Finset.offDiag_card, ← hSwap] at h
  rw [Nat.mul_sub_left_distrib, Nat.mul_one]
  omega

/-- Actual lower endpoints of the oriented pair with difference `h`. -/
private def gapStarts (A : Finset ℕ) (h : ℕ) : Finset ℕ :=
  A.filter (fun x => x + h ∈ A)

private theorem gapStarts_card (A : Finset ℕ) (h : ℕ) :
    (gapStarts A h).card = gapRep A h := by
  unfold gapRep gapPairs
  refine Finset.card_nbij' (fun x => (x + h, x)) Prod.snd ?_ ?_ ?_ ?_
  · intro x hx
    have hh := Finset.mem_filter.mp hx
    exact Finset.mem_filter.mpr ⟨Finset.mem_product.mpr ⟨hh.2, hh.1⟩, rfl⟩
  · intro p hp
    have hh := Finset.mem_filter.mp hp
    obtain ⟨h₁, h₂⟩ := Finset.mem_product.mp hh.1
    exact Finset.mem_filter.mpr ⟨h₂, hh.2 ▸ h₁⟩
  · intro x _
    rfl
  · intro p hp
    exact Prod.ext (Finset.mem_filter.mp hp).2.symm rfl

private theorem sum_gapStarts_eq_increasingPairs (X : ℕ) (B : Finset ℕ)
    (hB : ∀ n ∈ B, n ≤ X) :
    (∑ k ∈ Finset.Ioc 0 X, (gapStarts B k).card) = (increasingPairs B).card := by
  have hMap : ∀ p ∈ increasingPairs B, p.2 - p.1 ∈ Finset.Ioc 0 X := by
    intro p hp
    have hh := Finset.mem_filter.mp hp
    have h := hB _ (Finset.mem_product.mp hh.1).2
    exact Finset.mem_Ioc.mpr ⟨by omega, by omega⟩
  calc
    _ = ∑ k ∈ Finset.Ioc 0 X,
          ((increasingPairs B).filter (fun p => p.2 - p.1 = k)).card := by
        refine Finset.sum_congr rfl ?_
        intro k hk
        have hk' := (Finset.mem_Ioc.mp hk).1
        refine Finset.card_nbij' (fun x => (x, x + k)) Prod.fst ?_ ?_ ?_ ?_
        · intro x hx
          simp only [gapStarts, increasingPairs, Finset.mem_coe, Finset.mem_filter,
            Finset.product_eq_sprod, Finset.mem_product] at hx ⊢
          exact ⟨⟨hx, by omega⟩, by omega⟩
        · intro p hp
          simp only [gapStarts, increasingPairs, Finset.mem_coe, Finset.mem_filter,
            Finset.product_eq_sprod, Finset.mem_product] at hp ⊢
          have h : p.1 + k = p.2 := by omega
          exact ⟨hp.1.1.1, h ▸ hp.1.1.2⟩
        · intro x _
          rfl
        · intro p hp
          refine Prod.ext (by rfl) ?_
          simp only [increasingPairs, Finset.mem_coe, Finset.mem_filter, Finset.product_eq_sprod, Finset.mem_product] at hp
          dsimp only
          omega
    _ = _ := by
      simp only [Finset.card_eq_sum_ones]
      exact Finset.sum_fiberwise_of_maps_to hMap (fun _ => 1)

/-- Positive-quadrant strict cell: the same four actual roots carry both positive gaps. -/
def strictGapCell (A : Finset ℕ) (h k : ℕ) : ℕ :=
  (gapStarts (gapStarts A h) k).card

/-- The cell can be used directly as a count of four integer roots in `A`. -/
theorem strictGapCell_eq_card (A : Finset ℕ) (h k : ℕ) :
    strictGapCell A h k =
      (A.filter (fun x => x + h ∈ A ∧ x + k ∈ A ∧ x + h + k ∈ A)).card := by
  unfold strictGapCell
  congr 1
  ext x
  simp only [gapStarts, Finset.mem_filter]
  rw [Nat.add_right_comm x k h]
  tauto

theorem strictGapCell_comm (A : Finset ℕ) (h k : ℕ) :
    strictGapCell A h k = strictGapCell A k h := by
  unfold strictGapCell
  congr 1
  ext x
  simp only [gapStarts, Finset.mem_filter]
  rw [Nat.add_right_comm x k h]
  tauto

theorem strictGapCell_le (A : Finset ℕ) (h k : ℕ) :
    strictGapCell A h k ≤ gapRep A h := by
  rw [← gapStarts_card]
  exact Finset.card_le_card (Finset.filter_subset _ _)

/-- The positive second axis counts distinct unordered starts, with exactly two orderings in the full row. -/
theorem twice_sum_strictGapCell (X : ℕ) (A : Finset ℕ) (h : ℕ)
    (hA : ∀ n ∈ A, n ≤ X) :
    2 * (∑ k ∈ Finset.Ioc 0 X, strictGapCell A h k) =
      gapRep A h * (gapRep A h - 1) := by
  have hB : ∀ n ∈ gapStarts A h, n ≤ X := by
    intro n hn
    exact hA n (Finset.mem_filter.mp hn).1
  unfold strictGapCell
  rw [sum_gapStarts_eq_increasingPairs _ _ hB, twice_increasingPairs_card, gapStarts_card]

/-- Strict energy in the quadrant in which both actual gaps are positive. -/
def positiveStrictGapEnergy (X : ℕ) (A : Finset ℕ) : ℕ :=
  ∑ h ∈ Finset.Ioc 0 X, ∑ k ∈ Finset.Ioc 0 X, strictGapCell A h k

/-- Positive gaps with at least `T` represented pairs in the actual stock. -/
private def thickGaps (X : ℕ) (A : Finset ℕ) (T : ℕ) : Finset ℕ :=
  (Finset.Ioc 0 X).filter (fun h => T ≤ gapRep A h)

/-- Strict positive-quadrant mass with both axes above their specified thresholds. -/
def doubleThickStrictGapEnergy (X : ℕ) (A : Finset ℕ) (T S : ℕ) : ℕ :=
  ∑ h ∈ thickGaps X A T, ∑ k ∈ thickGaps X A S, strictGapCell A h k

/-- Strict positive-quadrant mass with the first gap's row below `T`. -/
def lightStrictGapEnergy (X : ℕ) (A : Finset ℕ) (T : ℕ) : ℕ :=
  ∑ h ∈ (Finset.Ioc 0 X).filter (fun h => gapRep A h < T),
    ∑ k ∈ Finset.Ioc 0 X, strictGapCell A h k

/-- The remaining light mass is exactly the restricted positive factorial moment,
with the same factor of two as the full positive row. -/
theorem twice_lightStrictGapEnergy (X : ℕ) (A : Finset ℕ) (T : ℕ)
    (hA : ∀ n ∈ A, n ≤ X) :
    2 * lightStrictGapEnergy X A T =
      ∑ h ∈ (Finset.Ioc 0 X).filter (fun h => gapRep A h < T),
        gapRep A h * (gapRep A h - 1) := by
  rw [lightStrictGapEnergy, Finset.mul_sum]
  exact Finset.sum_congr rfl (fun h _ => twice_sum_strictGapCell X A h hA)

private theorem sum_strictGapCell_comm (A : Finset ℕ) (F G : Finset ℕ) :
    (∑ h ∈ F, ∑ k ∈ G, strictGapCell A h k) =
      ∑ k ∈ G, ∑ h ∈ F, strictGapCell A k h := by
  rw [Finset.sum_comm]
  refine Finset.sum_congr rfl (fun k _ => Finset.sum_congr rfl (fun h _ => ?_))
  exact strictGapCell_comm A h k

private theorem thickGaps_bounds (X : ℕ) (A : Finset ℕ) (T : ℕ)
    (hA : ∀ n ∈ A, n ≤ X) (hT : 2 ≤ T) :
    T * (∑ h ∈ thickGaps X A T, gapRep A h) ≤ 4 * positiveStrictGapEnergy X A ∧
      T^2 * (thickGaps X A T).card ≤ 4 * positiveStrictGapEnergy X A := by
  have hFirst : T * (∑ h ∈ thickGaps X A T, gapRep A h) ≤
      4 * positiveStrictGapEnergy X A := by
    rw [Finset.mul_sum]
    calc
      _ ≤ ∑ h ∈ thickGaps X A T, 4 * (∑ k ∈ Finset.Ioc 0 X, strictGapCell A h k) := by
        refine Finset.sum_le_sum (fun h hh => ?_)
        have ht : T ≤ gapRep A h := (Finset.mem_filter.mp hh).2
        have hMul := Nat.mul_le_mul_right (gapRep A h)
          (show T ≤ 2 * (gapRep A h - 1) by omega)
        calc
          T * gapRep A h ≤ (2 * (gapRep A h - 1)) * gapRep A h := hMul
          _ = 2 * (gapRep A h * (gapRep A h - 1)) := by ring
          _ = _ := by rw [← twice_sum_strictGapCell X A h hA]; ring
      _ ≤ _ := by
        rw [← Finset.mul_sum]
        exact Nat.mul_le_mul_left 4 (Finset.sum_le_sum_of_subset (Finset.filter_subset _ _))
  refine ⟨hFirst, ?_⟩
  have hSum : (thickGaps X A T).card * T ≤ ∑ h ∈ thickGaps X A T, gapRep A h := by
    calc
      _ = ∑ _ ∈ thickGaps X A T, T := (Finset.sum_const_nat (fun _ _ => rfl)).symm
      _ ≤ _ := Finset.sum_le_sum (fun h hh => (Finset.mem_filter.mp hh).2)
  calc
    _ = T * ((thickGaps X A T).card * T) := by ring
    _ ≤ _ := (Nat.mul_le_mul_left T hSum).trans hFirst

private theorem doubleThickStrictGapEnergy_bound (X : ℕ) (A : Finset ℕ) (T S : ℕ)
    (hA : ∀ n ∈ A, n ≤ X) (hT : 2 ≤ T) (hS : 2 ≤ S) :
    T * S^2 * doubleThickStrictGapEnergy X A T S ≤ 16 * (positiveStrictGapEnergy X A)^2 := by
  have h1 := (thickGaps_bounds X A T hA hT).1
  have h2 := (thickGaps_bounds X A S hA hS).2
  have hCap : doubleThickStrictGapEnergy X A T S ≤
      (∑ h ∈ thickGaps X A T, gapRep A h) * (thickGaps X A S).card := by
    rw [doubleThickStrictGapEnergy, Finset.sum_mul]
    refine Finset.sum_le_sum (fun h _ => ?_)
    calc
      _ ≤ ∑ _ ∈ thickGaps X A S, gapRep A h :=
        Finset.sum_le_sum (fun k _ => strictGapCell_le A h k)
      _ = _ := (Finset.sum_const_nat (fun _ _ => rfl)).trans (Nat.mul_comm _ _)
  calc
    _ ≤ T * S^2 * ((∑ h ∈ thickGaps X A T, gapRep A h) * (thickGaps X A S).card) :=
      Nat.mul_le_mul_left _ hCap
    _ = (T * (∑ h ∈ thickGaps X A T, gapRep A h)) * (S^2 * (thickGaps X A S).card) := by ring
    _ ≤ (4 * positiveStrictGapEnergy X A) * (4 * positiveStrictGapEnergy X A) :=
      Nat.mul_le_mul h1 h2
    _ = _ := by ring

/-- The two asymmetric bounds, in division-free positive-quadrant normalization. -/
theorem doubleThickStrictGapEnergy_bounds (X : ℕ) (A : Finset ℕ) (T S : ℕ)
    (hA : ∀ n ∈ A, n ≤ X) (hT : 2 ≤ T) (hS : 2 ≤ S) :
    T * S^2 * doubleThickStrictGapEnergy X A T S ≤ 16 * (positiveStrictGapEnergy X A)^2 ∧
    T^2 * S * doubleThickStrictGapEnergy X A T S ≤ 16 * (positiveStrictGapEnergy X A)^2 := by
  refine ⟨doubleThickStrictGapEnergy_bound X A T S hA hT hS, ?_⟩
  have hSwap : doubleThickStrictGapEnergy X A T S = doubleThickStrictGapEnergy X A S T :=
    sum_strictGapCell_comm A _ _
  rw [hSwap, Nat.mul_comm (T^2) S]
  exact doubleThickStrictGapEnergy_bound X A S T hA hS hT

private theorem positiveStrictGapEnergy_le_light_add_doubleThick (X : ℕ) (A : Finset ℕ) (T : ℕ) :
    positiveStrictGapEnergy X A ≤
      2 * lightStrictGapEnergy X A T + doubleThickStrictGapEnergy X A T T := by
  let U := Finset.Ioc 0 X
  let F := thickGaps X A T
  let G := U.filter (fun h => gapRep A h < T)
  have hsplit (f : ℕ → ℕ) : (∑ h ∈ F, f h) + (∑ h ∈ G, f h) = ∑ h ∈ U, f h := by
    simpa only [F, G, thickGaps, not_le] using
      Finset.sum_filter_add_sum_filter_not U (fun h => T ≤ gapRep A h) f
  have hRow (h : ℕ) : (∑ k ∈ U, strictGapCell A h k) =
      (∑ k ∈ F, strictGapCell A h k) + ∑ k ∈ G, strictGapCell A h k :=
    (hsplit _).symm
  have hCross : (∑ h ∈ F, ∑ k ∈ G, strictGapCell A h k) ≤
      ∑ h ∈ G, ∑ k ∈ U, strictGapCell A h k := by
    rw [sum_strictGapCell_comm]
    exact Finset.sum_le_sum (fun h _ => Finset.sum_le_sum_of_subset (Finset.filter_subset _ _))
  change (∑ h ∈ U, ∑ k ∈ U, strictGapCell A h k) ≤
    2 * (∑ h ∈ G, ∑ k ∈ U, strictGapCell A h k) + ∑ h ∈ F, ∑ k ∈ F, strictGapCell A h k
  rw [← hsplit (fun h => ∑ k ∈ U, strictGapCell A h k)]
  have hF : (∑ h ∈ F, ∑ k ∈ U, strictGapCell A h k) =
      (∑ h ∈ F, ∑ k ∈ F, strictGapCell A h k) +
        ∑ h ∈ F, ∑ k ∈ G, strictGapCell A h k := by
    rw [← Finset.sum_add_distrib]
    exact Finset.sum_congr rfl (fun h _ => hRow h)
  rw [hF]
  omega

/-- The finite cubic truncation. In signed normalization the strict mass is `4 * Q₊`;
the hypothesis here is `16 * (4 * Q₊) ≤ T^3`. -/
theorem positiveStrictGapEnergy_le_light (X : ℕ) (A : Finset ℕ) (T : ℕ)
    (hA : ∀ n ∈ A, n ≤ X) (hT : 2 ≤ T)
    (hCube : 64 * positiveStrictGapEnergy X A ≤ T^3) :
    3 * positiveStrictGapEnergy X A ≤ 8 * lightStrictGapEnergy X A T := by
  let Q := positiveStrictGapEnergy X A
  let B := doubleThickStrictGapEnergy X A T T
  have hQ : Q ≤ 2 * lightStrictGapEnergy X A T + B :=
    positiveStrictGapEnergy_le_light_add_doubleThick X A T
  change 3 * Q ≤ _
  by_cases h0 : Q = 0
  · simp [h0]
  have hUpper : T^3 * B ≤ 16 * Q^2 := by
    calc
      T^3 * B = T * T^2 * B := by ring
      _ ≤ _ := doubleThickStrictGapEnergy_bound X A T T hA hT hT
  have h := (Nat.mul_le_mul_right B hCube).trans hUpper
  have hBB : 16 * (Q * (4 * B)) ≤ 16 * (Q * Q) := by
    convert h using 1 <;> ring
  have hB := Nat.le_of_mul_le_mul_left
    (Nat.le_of_mul_le_mul_left hBB (by decide : 0 < 16)) (by omega : 0 < Q)
  omega

/-- Exact interface to `energy`: the three summands are the two-diagonal union and the
strict fourfold contribution. This is a finite identity, without a smooth-number estimate. -/
theorem energy_eq_diagonals_add_positiveStrictGapEnergy (X : ℕ) (A : Finset ℕ)
    (hA : ∀ n ∈ A, n ≤ X) :
    energy X A = A.card^2 + A.card * (A.card - 1) + 4 * positiveStrictGapEnergy X A := by
  have hFirst : 2 * (∑ h ∈ Finset.Ioc 0 X, gapRep A h) = A.card * (A.card - 1) := by
    simpa only [gapStarts_card] using
      congrArg (fun n : ℕ => 2 * n) (sum_gapStarts_eq_increasingPairs X A hA) |>.trans
        (twice_increasingPairs_card A)
  have hSecond : (∑ h ∈ Finset.Ioc 0 X, gapRep A h^2) =
      2 * positiveStrictGapEnergy X A + ∑ h ∈ Finset.Ioc 0 X, gapRep A h := by
    rw [positiveStrictGapEnergy, Finset.mul_sum, ← Finset.sum_add_distrib]
    refine Finset.sum_congr rfl (fun h _ => ?_)
    rw [twice_sum_strictGapCell X A h hA, Nat.mul_sub_left_distrib, Nat.mul_one, pow_two]
    exact (Nat.sub_add_cancel (Nat.le_mul_self _)).symm
  rw [energy_eq_gap X A hA, hSecond, Nat.mul_add, hFirst]
  ring

/-- Cubic truncation for the existing S01 energy, keeping the true diagonal contribution
explicit. This does not bound the remaining light rows. -/
theorem energy_le_lightStrictGapEnergy (X : ℕ) (A : Finset ℕ) (T : ℕ)
    (hA : ∀ n ∈ A, n ≤ X) (hT : 2 ≤ T)
    (hCube : 64 * positiveStrictGapEnergy X A ≤ T^3) :
    3 * energy X A ≤ 3 * (A.card^2 + A.card * (A.card - 1)) +
      32 * lightStrictGapEnergy X A T := by
  rw [energy_eq_diagonals_add_positiveStrictGapEnergy X A hA]
  have h := positiveStrictGapEnergy_le_light X A T hA hT hCube
  omega
end StrictGapTruncation

end GoldbachResearch.SmoothEnergy

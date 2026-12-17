module

public import GoldbachResearch.SmoothEnergy.Difference
public import Mathlib.Data.Nat.ModEq
public import Mathlib.Algebra.Order.BigOperators.Ring.Finset
import Mathlib.Tactic.Ring

@[expose] public section

namespace GoldbachResearch.SmoothEnergy

/-- Height bin with lower endpoint `i * W` and width `W`. -/
def bin (A : Finset ℕ) (W i : ℕ) : Finset ℕ := A.filter (fun n => n / W = i)

open Finset

private theorem card_eq_sum_fibers {α β : Type*} [DecidableEq β]
    (A : Finset α) (B : Finset β) (f : α → β) (hf : ∀ a ∈ A, f a ∈ B) :
    A.card = ∑ j ∈ B, (A.filter fun a => f a = j).card := by
  simp only [Finset.card_eq_sum_ones]
  exact (Finset.sum_fiberwise_of_maps_to hf (fun _ => 1)).symm

private theorem card_match_fibers {α β : Type*} [DecidableEq β]
    (A B : Finset α) (R : Finset β) (f g : α → β) (hf : ∀ a ∈ A, f a ∈ R) :
    ((A ×ˢ B).filter fun p => f p.1 = g p.2).card =
      ∑ k ∈ R, (A.filter fun a => f a = k).card * (B.filter fun b => g b = k).card := by
  let C := (A ×ˢ B).filter fun p => f p.1 = g p.2
  have hC : ∀ p ∈ C, f p.1 ∈ R := fun p hp =>
    hf _ (mem_product.mp (mem_filter.mp hp).1).1
  calc
    C.card = ∑ k ∈ R, (C.filter fun p => f p.1 = k).card :=
      card_eq_sum_fibers C R (fun p => f p.1) hC
    _ = _ := by
      apply sum_congr rfl
      intro k _
      rw [← card_product]
      congr 1
      ext p
      simp only [C, mem_filter, mem_product]
      constructor
      · rintro ⟨⟨⟨h₁, h₂⟩, heq⟩, hk⟩
        exact ⟨⟨h₁, hk⟩, ⟨h₂, heq.symm.trans hk⟩⟩
      · rintro ⟨⟨h₁, hk⟩, ⟨h₂, hk'⟩⟩
        exact ⟨⟨⟨h₁, h₂⟩, hk.trans hk'.symm⟩, hk⟩

private def crossRep (A B : Finset ℕ) (k : ℕ) : ℕ :=
  ((A ×ˢ B).filter (fun ab => ab.1 + ab.2 = k)).card

private def offsetRep (X : ℕ) (A : Finset ℕ) (k : ℕ) : ℕ :=
  ((A ×ˢ A).filter (fun ab => ab.1 + X - ab.2 = k)).card

private theorem cross_eq_offset (X : ℕ) (A B : Finset ℕ)
    (hA : ∀ n ∈ A, n ≤ X) (hB : ∀ n ∈ B, n ≤ X) :
    (∑ k ∈ range (2 * X + 1), crossRep A B k ^ 2) =
      ∑ k ∈ range (2 * X + 1), offsetRep X A k * offsetRep X B k := by
  let P := A ×ˢ B
  let PA := A ×ˢ A
  let PB := B ×ˢ B
  let sumFn : ℕ × ℕ → ℕ := fun p => p.1 + p.2
  let offFn : ℕ × ℕ → ℕ := fun p => p.1 + X - p.2
  have hS : ∀ p ∈ P, sumFn p ∈ range (2 * X + 1) := by
    intro p hp
    have h₁ := hA _ (mem_product.mp hp).1
    have h₂ := hB _ (mem_product.mp hp).2
    simp only [sumFn, mem_range]
    omega
  have hD : ∀ p ∈ PA, offFn p ∈ range (2 * X + 1) := by
    intro p hp
    have h₁ := hA _ (mem_product.mp hp).1
    simp only [offFn, mem_range]
    omega
  simp only [crossRep, offsetRep, pow_two]
  change (∑ k ∈ range (2 * X + 1), (P.filter fun p => sumFn p = k).card *
      (P.filter fun p => sumFn p = k).card) =
    ∑ k ∈ range (2 * X + 1), (PA.filter fun p => offFn p = k).card *
      (PB.filter fun p => offFn p = k).card
  rw [← card_match_fibers P P _ sumFn sumFn hS,
    ← card_match_fibers PA PB _ offFn offFn hD]
  refine card_nbij'
    (fun p => ((p.1.1, p.2.1), (p.2.2, p.1.2)))
    (fun p => ((p.1.1, p.2.2), (p.1.2, p.2.1))) ?_ ?_ ?_ ?_
  · rintro ⟨⟨a, b⟩, ⟨c, d⟩⟩ h
    simp only [mem_coe, mem_filter, P, PA, PB, mem_product] at h ⊢
    simp only [sumFn, offFn] at h ⊢
    rcases h with ⟨⟨⟨ha, hb⟩, ⟨hc, hd⟩⟩, heq⟩
    refine ⟨⟨⟨ha, hc⟩, ⟨hd, hb⟩⟩, ?_⟩
    have h₁ := hB b hb
    have h₂ := hA c hc
    omega
  · rintro ⟨⟨a, b⟩, ⟨c, d⟩⟩ h
    simp only [mem_coe, mem_filter, P, PA, PB, mem_product] at h ⊢
    simp only [sumFn, offFn] at h ⊢
    rcases h with ⟨⟨⟨ha, hb⟩, ⟨hc, hd⟩⟩, heq⟩
    refine ⟨⟨⟨ha, hd⟩, ⟨hb, hc⟩⟩, ?_⟩
    have h₁ := hA b hb
    have h₂ := hB d hd
    omega
  · rintro ⟨⟨a, b⟩, ⟨c, d⟩⟩ _
    rfl
  · rintro ⟨⟨a, b⟩, ⟨c, d⟩⟩ _
    rfl

private theorem sum_offset_sq (X : ℕ) (A : Finset ℕ)
    (hA : ∀ n ∈ A, n ≤ X) :
    (∑ k ∈ range (2 * X + 1), offsetRep X A k ^ 2) = energy X A := by
  simpa only [energy, addRep, crossRep, product_eq_sprod, pow_two] using
    (cross_eq_offset X A A hA hA).symm

private theorem two_mul_cross_le (X : ℕ) (A B : Finset ℕ)
    (hA : ∀ n ∈ A, n ≤ X) (hB : ∀ n ∈ B, n ≤ X) :
    2 * (∑ k ∈ range (2 * X + 1), crossRep A B k ^ 2) ≤ energy X A + energy X B := by
  rw [cross_eq_offset X A B hA hB, ← sum_offset_sq X A hA, ← sum_offset_sq X B hB,
    Finset.mul_sum, ← Finset.sum_add_distrib]
  exact Finset.sum_le_sum (fun k _ => by
    simpa only [mul_assoc] using two_mul_le_add_sq (offsetRep X A k) (offsetRep X B k))

private def labels (H W k : ℕ) : Finset (ℕ × ℕ) :=
  (range H ×ˢ range H).filter (fun p => p.1 + p.2 = k / W ∨ p.1 + p.2 + 1 = k / W)

private theorem labels_card (H W k : ℕ) : (labels H W k).card ≤ 2 * H := by
  let f : ℕ × ℕ → ℕ × ℕ :=
    fun p => (p.1, if p.1 + p.2 = k / W then 0 else 1)
  have h : (labels H W k).card ≤ (range H ×ˢ range 2).card := by
    refine card_le_card_of_injOn f ?_ ?_
    · intro p hp
      simp only [mem_coe, labels, mem_filter, mem_product, mem_range] at hp ⊢
      exact ⟨hp.1.1, by dsimp [f]; split <;> decide⟩
    · intro p hp q hq heq
      simp only [mem_coe, labels, mem_filter, mem_product, mem_range] at hp hq
      have h₁ : p.1 = q.1 := by
        simpa only [f] using (congrArg (fun pq : ℕ × ℕ => pq.1) heq)
      have h₂ := congrArg (fun pq : ℕ × ℕ => pq.2) heq
      change (if p.1 + p.2 = k / W then 0 else 1) =
        (if q.1 + q.2 = k / W then 0 else 1) at h₂
      apply Prod.ext h₁
      by_cases h₃ : p.1 + p.2 = k / W <;>
        by_cases h₄ : q.1 + q.2 = k / W <;>
        simp [h₃, h₄] at h₂ <;> omega
  simpa only [card_product, card_range, Nat.mul_comm] using h

private theorem rep_eq_bin_sum {X W H : ℕ} {A : Finset ℕ}
    (hA : ∀ n ∈ A, n ≤ X) (hW : 0 < W) (hX : X < H * W) (k : ℕ) :
    addRep A k = ∑ p ∈ labels H W k, crossRep (bin A W p.1) (bin A W p.2) k := by
  let C := (A ×ˢ A).filter fun p => p.1 + p.2 = k
  let f : ℕ × ℕ → ℕ × ℕ := fun p => (p.1 / W, p.2 / W)
  have hC : ∀ p ∈ C, f p ∈ labels H W k := by
    intro p hp
    simp only [C, mem_filter, mem_product] at hp
    simp only [f, labels, mem_filter, mem_product, mem_range]
    obtain ⟨⟨ha, hb⟩, heq⟩ := hp
    have h₁ := (Nat.div_lt_iff_lt_mul hW).mpr ((hA _ ha).trans_lt hX)
    have h₂ := (Nat.div_lt_iff_lt_mul hW).mpr ((hA _ hb).trans_lt hX)
    have h₃ := Nat.div_add_div_le_add_div (x := p.1) (y := p.2) (z := W)
    have h₄ := Nat.add_div_le_div_add_div_add_one p.1 p.2 W
    rw [heq] at h₃ h₄
    exact ⟨⟨h₁, h₂⟩, by omega⟩
  change C.card = _
  rw [card_eq_sum_fibers C _ f hC]
  apply sum_congr rfl
  intro p _
  unfold crossRep
  congr 1
  ext q
  have hf : f q = p ↔ q.1 / W = p.1 ∧ q.2 / W = p.2 := by
    cases p
    simp [f]
  simp only [C, bin, mem_filter, mem_product, hf]
  constructor
  · rintro ⟨⟨⟨ha, hb⟩, hs⟩, hi, hj⟩
    exact ⟨⟨⟨ha, hi⟩, ⟨hb, hj⟩⟩, hs⟩
  · rintro ⟨⟨⟨ha, hi⟩, ⟨hb, hj⟩⟩, hs⟩
    exact ⟨⟨⟨ha, hb⟩, hs⟩, hi, hj⟩

set_option maxHeartbeats 600000 in
/-- An ordered sum sees at most `2 * H` bin pairs. Cauchy–Schwarz over
those pairs, followed by the mixed-difference identity, bounds the full
energy by a multiple of the sum of the individual bin energies. -/
theorem energy_le_bins {X W H : ℕ} {A : Finset ℕ}
    (hA : ∀ n ∈ A, n ≤ X) (hW : 0 < W) (hX : X < H * W) :
    energy X A ≤ 2 * H ^ 2 * ∑ i ∈ Finset.range H, energy X (bin A W i) := by
  let I := range H
  let B := bin A W
  let R := range (2 * X + 1)
  let F (p : ℕ × ℕ) (k : ℕ) := crossRep (B p.1) (B p.2) k
  let e (i : ℕ) := energy X (B i)
  have hb : ∀ i n, n ∈ B i → n ≤ X := fun _ n hn => hA n (mem_filter.mp hn).1
  have hterm (k : ℕ) :
      addRep A k ^ 2 ≤ (2 * H) * ∑ p ∈ I ×ˢ I, F p k ^ 2 := by
    rw [rep_eq_bin_sum hA hW hX]
    change (∑ p ∈ labels H W k, F p k)^2 ≤ (2 * H) * ∑ p ∈ I ×ˢ I, F p k ^ 2
    have hc := sum_mul_sq_le_sq_mul_sq (labels H W k)
      (fun _ => (1 : ℕ)) (fun p => F p k)
    simp only [one_mul, one_pow, ← card_eq_sum_ones] at hc
    exact hc.trans (Nat.mul_le_mul (labels_card H W k)
      (sum_le_sum_of_subset (filter_subset _ _)))
  have hsum : energy X A ≤ (2 * H) * ∑ p ∈ I ×ˢ I, ∑ k ∈ R, F p k ^ 2 := by
    calc
      _ ≤ ∑ k ∈ R, (2 * H) * ∑ p ∈ I ×ˢ I, F p k ^ 2 := sum_le_sum fun k _ => hterm k
      _ = _ := by rw [← Finset.mul_sum, Finset.sum_comm]
  have hmixed :
      2 * (∑ p ∈ I ×ˢ I, ∑ k ∈ R, F p k ^ 2) ≤ 2 * H * ∑ i ∈ I, e i := by
    rw [Finset.mul_sum]
    calc
      _ ≤ ∑ p ∈ I ×ˢ I, (e p.1 + e p.2) :=
        sum_le_sum fun p _ => two_mul_cross_le X (B p.1) (B p.2) (hb p.1) (hb p.2)
      _ = _ := by
        rw [sum_add_distrib, sum_product, sum_product_right]
        simp only [I, sum_const, card_range, nsmul_eq_mul, Nat.cast_id, ← Finset.mul_sum]
        ring
  have hmixed' : (∑ p ∈ I ×ˢ I, ∑ k ∈ R, F p k ^ 2) ≤ H * ∑ i ∈ I, e i := by
    rw [mul_assoc] at hmixed
    exact Nat.le_of_mul_le_mul_left hmixed (by decide)
  calc
    _ ≤ (2 * H) * ∑ p ∈ I ×ˢ I, ∑ k ∈ R, F p k ^ 2 := hsum
    _ ≤ (2 * H) * (H * ∑ i ∈ I, e i) := Nat.mul_le_mul_left _ hmixed'
    _ = _ := by change (2 * H) * (H * ∑ i ∈ I, e i) = 2 * H ^ 2 * ∑ i ∈ I, e i; ring

end GoldbachResearch.SmoothEnergy

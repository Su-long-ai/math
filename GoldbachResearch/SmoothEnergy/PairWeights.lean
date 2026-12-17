module

public import GoldbachResearch.SmoothEnergy.Localize
public import GoldbachResearch.SmoothEnergy.Primitive

public section

namespace GoldbachResearch.SmoothEnergy

open Finset

private theorem sum_bin_multiple_cards_le (A : Finset ℕ) (W H g : ℕ) :
    (∑ i ∈ range H, (((bin A W i).filter (fun n => g ∣ n)).card : ℝ)) ≤
      ((A.filter (fun n => g ∣ n)).card : ℝ) := by
  let D := A.filter (fun n => g ∣ n)
  let E := D.filter (fun n => n / W ∈ range H)
  have hE : Set.MapsTo (fun n : ℕ => n / W) E (range H) :=
    fun _ hn => (mem_filter.mp hn).2
  have h := card_eq_sum_card_fiberwise hE
  have hEq (i : ℕ) (hi : i ∈ range H) :
      E.filter (fun n => n / W = i) = (bin A W i).filter (fun n => g ∣ n) := by
    ext n
    simp only [E, D, bin, mem_filter]
    constructor
    · rintro ⟨⟨⟨ha, hd⟩, _⟩, hn⟩
      exact ⟨⟨ha, hn⟩, hd⟩
    · rintro ⟨⟨ha, hn⟩, hd⟩
      exact ⟨⟨⟨ha, hd⟩, hn ▸ hi⟩, hn⟩
  have hpart : E.card = ∑ i ∈ range H, ((bin A W i).filter (fun n => g ∣ n)).card := by
    rw [h]
    exact sum_congr rfl (fun i hi => congrArg Finset.card (hEq i hi))
  calc
    _ = (E.card : ℝ) := by rw [hpart, Nat.cast_sum]
    _ ≤ (D.card : ℝ) := by
      exact_mod_cast card_le_card (filter_subset _ _ : E ⊆ D)

/-- Group pairs in each height bin by their exact gcd. A uniform bound on the
weighted multiple count in one coordinate leaves only a disjoint sum of
multiple counts in the other coordinate. -/
theorem sum_bins_gcd_le {X W H : ℕ} {A : Finset ℕ} {w : ℕ → ℝ} {C : ℝ}
    (hA : A ⊆ stock X) (hw : ∀ g ∈ stock X, 0 ≤ w g) (hC : 0 ≤ C)
    (hb : ∀ i ∈ Finset.range H, ∀ g ∈ stock X,
      w g * (((bin A W i).filter (fun n => g ∣ n)).card : ℝ) ≤ C) :
    (∑ i ∈ Finset.range H, ∑ ab ∈ (bin A W i).product (bin A W i),
      w (Nat.gcd ab.1 ab.2)) ≤ C * ∑ g ∈ stock X, ((A.filter (fun n => g ∣ n)).card : ℝ) := by
  let B := bin A W
  let M (i g : ℕ) := (B i).filter (fun n => g ∣ n)
  let G (ab : ℕ × ℕ) := Nat.gcd ab.1 ab.2
  have hbin (i : ℕ) (hi : i ∈ range H) :
      (∑ ab ∈ B i ×ˢ B i, w (G ab)) ≤ ∑ g ∈ stock X, C * ((M i g).card : ℝ) := by
    have hmaps : ∀ ab ∈ B i ×ˢ B i, G ab ∈ stock X := by
      intro ab hab
      exact stock_of_dvd (hA (mem_filter.mp (mem_product.mp hab).1).1) (Nat.gcd_dvd_left _ _)
    rw [← sum_fiberwise_of_maps_to' hmaps w]
    apply sum_le_sum
    intro g hg
    let F := (B i ×ˢ B i).filter (fun ab => G ab = g)
    have hsub : F ⊆ M i g ×ˢ M i g := by
      intro ab hab
      obtain ⟨hmem, heq⟩ := mem_filter.mp hab
      obtain ⟨ha, hb⟩ := mem_product.mp hmem
      have h₁ : g ∣ ab.1 := heq ▸ Nat.gcd_dvd_left _ _
      have h₂ : g ∣ ab.2 := heq ▸ Nat.gcd_dvd_right _ _
      exact mem_product.mpr ⟨mem_filter.mpr ⟨ha, h₁⟩, mem_filter.mpr ⟨hb, h₂⟩⟩
    have hc : (F.card : ℝ) ≤ ((M i g ×ˢ M i g).card : ℝ) := by
      exact_mod_cast card_le_card hsub
    change (∑ _ ∈ F, w g) ≤ C * ((M i g).card : ℝ)
    calc
      _ = w g * (F.card : ℝ) := by simp only [sum_const, nsmul_eq_mul, mul_comm]
      _ ≤ w g * ((M i g ×ˢ M i g).card : ℝ) := mul_le_mul_of_nonneg_left hc (hw g hg)
      _ = (w g * ((M i g).card : ℝ)) * ((M i g).card : ℝ) := by
        simp only [card_product, Nat.cast_mul, mul_assoc]
      _ ≤ C * ((M i g).card : ℝ) := mul_le_mul_of_nonneg_right (hb i hi g hg) (by positivity)
  change (∑ i ∈ range H, ∑ ab ∈ B i ×ˢ B i, w (G ab)) ≤ _
  calc
    _ ≤ ∑ i ∈ range H, ∑ g ∈ stock X, C * ((M i g).card : ℝ) := sum_le_sum hbin
    _ = ∑ g ∈ stock X, ∑ i ∈ range H, C * ((M i g).card : ℝ) := sum_comm
    _ = C * ∑ g ∈ stock X, ∑ i ∈ range H, ((M i g).card : ℝ) := by simp only [← mul_sum]
    _ ≤ _ := mul_le_mul_of_nonneg_left (sum_le_sum fun g _ => sum_bin_multiple_cards_le A W H g) hC

end GoldbachResearch.SmoothEnergy

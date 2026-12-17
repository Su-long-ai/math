module

public import GoldbachResearch.SmoothEnergy.Definitions
public import Mathlib.Tactic.Ring

public section

namespace GoldbachResearch.SmoothEnergy

open Finset

private theorem sum_single_dilate_sq_le (X g : ℕ) (hg : 0 < g) (f : ℕ → ℝ) :
    (∑ k ∈ Ioc 0 X, (if g ∣ k then f (k / g) else 0) ^ 2) ≤
      ∑ k ∈ Ioc 0 X, (f k) ^ 2 := by
  let A := (Ioc 0 X).filter (fun k => g ∣ k)
  have hinj : Set.InjOn (fun k : ℕ => k / g) (↑A : Set ℕ) := by
    intro a ha b hb hab
    have ha' : g ∣ a := (mem_filter.mp ha).2
    have hb' : g ∣ b := (mem_filter.mp hb).2
    calc
      a = g * (a / g) := (Nat.mul_div_cancel' ha').symm
      _ = g * (b / g) := congrArg (fun v : ℕ => g * v) hab
      _ = b := Nat.mul_div_cancel' hb'
  have hsub : A.image (fun k => k / g) ⊆ Ioc 0 X := by
    intro n hn
    obtain ⟨k, hk, rfl⟩ := mem_image.mp hn
    obtain ⟨hk', hdiv⟩ := mem_filter.mp hk
    obtain ⟨hk0, hkX⟩ := mem_Ioc.mp hk'
    exact mem_Ioc.mpr ⟨Nat.div_pos (Nat.le_of_dvd hk0 hdiv) hg,
      (Nat.div_le_self k g).trans hkX⟩
  calc
    _ = ∑ k ∈ A, (f (k / g)) ^ 2 := by
      simp only [A, sum_filter]
      apply sum_congr rfl
      intro k _
      by_cases h : g ∣ k <;> simp [h]
    _ ≤ _ := sum_le_sum_of_injOn (fun k => k / g) hinj hsub
      (fun _ _ => le_rfl) (fun _ _ _ => sq_nonneg _)

/-- A nonnegative weighted sum of divisibility dilates has squared norm bounded
by the squared total weight times the original squared norm. -/
theorem sum_dilates_sq_le (X : ℕ) (G : Finset ℕ) (hg : ∀ g ∈ G, 0 < g)
    (w : ℕ → ℝ) (hw : ∀ g ∈ G, 0 ≤ w g) (f : ℕ → ℝ) :
    (∑ k ∈ Finset.Ioc 0 X,
        (∑ g ∈ G, w g * (if g ∣ k then f (k / g) else 0)) ^ 2) ≤
      (∑ g ∈ G, w g) ^ 2 * ∑ k ∈ Finset.Ioc 0 X, (f k) ^ 2 := by
  let u (g k : ℕ) : ℝ := if g ∣ k then f (k / g) else 0
  let W : ℝ := ∑ g ∈ G, w g
  have hW : 0 ≤ W := sum_nonneg hw
  change (∑ k ∈ Ioc 0 X, (∑ g ∈ G, w g * u g k) ^ 2) ≤
    W ^ 2 * ∑ k ∈ Ioc 0 X, (f k) ^ 2
  calc
    _ ≤ ∑ k ∈ Ioc 0 X, W * ∑ g ∈ G, w g * (u g k) ^ 2 := by
      refine sum_le_sum fun k _ => ?_
      refine sum_sq_le_sum_mul_sum_of_sq_le_mul G
        (r := fun g => w g * u g k) (f := w) (g := fun g => w g * (u g k) ^ 2)
        hw (fun g h => mul_nonneg (hw g h) (sq_nonneg _)) ?_
      intro g _
      exact (show (w g * u g k) ^ 2 = w g * (w g * (u g k) ^ 2) from by ring).le
    _ = W * ∑ g ∈ G, w g * ∑ k ∈ Ioc 0 X, (u g k) ^ 2 := by
      rw [← mul_sum, sum_comm]
      simp_rw [mul_sum]
    _ ≤ W * ∑ g ∈ G, w g * ∑ k ∈ Ioc 0 X, (f k) ^ 2 := by
      refine mul_le_mul_of_nonneg_left (sum_le_sum fun g h => ?_) hW
      exact mul_le_mul_of_nonneg_left (sum_single_dilate_sq_le X g (hg g h) f) (hw g h)
    _ = _ := by rw [← sum_mul, ← mul_assoc, ← pow_two]

end GoldbachResearch.SmoothEnergy

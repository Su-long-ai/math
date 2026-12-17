module

public import GoldbachResearch.SmoothEnergy.Window
public import GoldbachResearch.SmoothEnergy.SumRows
public import GoldbachResearch.SmoothEnergy.ShortStock

public section

/-!
Two counting bounds with the original smoothness cutoff. The second uses
the relative width of a sum row, not only its absolute width.
-/

noncomputable section

namespace GoldbachResearch.SmoothEnergy

open Finset

private theorem card_multiples_le {X g : ℕ} (hX : 0 < X) (hg : 0 < g) {s : ℝ}
    (hs : 0 ≤ s) {A : Finset ℕ} (hA : A ⊆ stock X) :
    ((A.filter (fun n => g ∣ n)).card : ℝ) ≤
      (X : ℝ)^s * (g : ℝ)^(-s) * mass X s := by
  let B := A.filter (fun n => g ∣ n)
  have hgp : (0 : ℝ) < g := by exact_mod_cast hg
  have hsub : B.image (fun n => n/g) ⊆ stock X := by
    intro v hv
    obtain ⟨n, hn, rfl⟩ := mem_image.mp hv
    obtain ⟨ha, hd⟩ := mem_filter.mp hn
    exact stock_of_dvd (hA ha) (Nat.div_dvd_of_dvd hd)
  have hi : Set.InjOn (fun n => n/g) B := by
    intro a ha b hb he
    simpa only [Nat.mul_div_cancel' (mem_filter.mp ha).2,
      Nat.mul_div_cancel' (mem_filter.mp hb).2] using congrArg (fun n => g * n) he
  have hcut : ∀ n ∈ B.image (fun a => a/g), (n : ℝ) ≤ (X : ℝ) / (g : ℝ) := by
    intro n hn
    obtain ⟨a, ha, rfl⟩ := mem_image.mp hn
    apply (le_div_iff₀ hgp).mpr
    rw [← Nat.cast_mul, Nat.div_mul_cancel (mem_filter.mp ha).2]
    exact_mod_cast (mem_stock.mp (hA (mem_filter.mp ha).1)).1.2
  have hh := card_le_real_scale hsub hs (by positivity) hcut
  rw [card_image_of_injOn hi, Real.div_rpow (by positivity) hgp.le,
    div_eq_mul_inv, ← Real.rpow_neg hgp.le] at hh
  exact hh

/-- Total number of smooth divisor marks on the stock. -/
theorem sum_multiples_le {X : ℕ} (hX : 0 < X) {s : ℝ} (hs : 0 ≤ s)
    {A : Finset ℕ} (hA : A ⊆ stock X) :
    (∑ g ∈ stock X, ((A.filter (fun n => g ∣ n)).card : ℝ)) ≤
      (X : ℝ)^s * (mass X s)^2 := by
  calc
    _ ≤ ∑ g ∈ stock X, (X : ℝ)^s * (g : ℝ)^(-s) * mass X s :=
      sum_le_sum (fun g hg => card_multiples_le hX (mem_stock.mp hg).1.1 hs hA)
    _ = _ := by rw [← sum_mul, ← mul_sum, mul_assoc, sq]; rfl

/-- A narrow primitive row is controlled by the number of possible first
coordinates in its actual relative window. -/
theorem nearPairs_short_le {X W r U : ℕ} {s Y : ℝ} (_hX : 0 < X)
    (hu : 0 < U) (hspan : (W : ℝ) * r ≤ (X : ℝ) * U)
    (hs : 0 ≤ s) (hY : 1 ≤ Y)
    (hp : ∀ n ∈ stock X, ∀ p ∈ n.primeFactors, (p : ℝ) ≤ Y) :
    ((nearPairs X W r).card : ℝ) ≤ ((U : ℝ) * Y)^s * mass X s := by
  let S := nearPairs X W r
  let B := S.image Prod.fst
  have hsub : B ⊆ stock X := by
    intro a ha
    obtain ⟨ab, hab, rfl⟩ := mem_image.mp ha
    exact (mem_product.mp (mem_filter.mp hab).1).1
  have hi : Set.InjOn Prod.fst (↑S : Set (ℕ × ℕ)) := by
    intro ab hab cd hcd he
    have h₁ := (mem_filter.mp hab).2.1
    have h₂ := (mem_filter.mp hcd).2.1
    exact Prod.ext he (by omega)
  have hclose : ∀ a ∈ B, ∀ c ∈ B, a < c + U := by
    intro a ha c hc
    obtain ⟨ab, hab, rfl⟩ := mem_image.mp ha
    obtain ⟨cd, hcd, rfl⟩ := mem_image.mp hc
    have h₁ := (mem_filter.mp hab).2
    have h₂ := (mem_filter.mp hcd).2
    have hl := h₁.2.2.2.2.2.2.1
    have hr := h₂.2.2.2.2.2.2.2
    have hsum : X * ab.1 + X * ab.2 = X * cd.1 + X * cd.2 := by
      rw [← Nat.mul_add, ← Nat.mul_add, h₁.1, h₂.1]
    have hb : W * r ≤ X * U := by exact_mod_cast hspan
    apply Nat.lt_of_mul_lt_mul_left (a := X)
    rw [Nat.mul_add]
    omega
  have hh := card_short_le_mass hsub hclose hu hs hY (fun n hn => hp n (hsub hn))
  rw [show B = S.image Prod.fst from rfl, card_image_of_injOn hi] at hh
  exact hh

end GoldbachResearch.SmoothEnergy

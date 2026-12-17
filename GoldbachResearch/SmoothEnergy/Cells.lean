module

public import GoldbachResearch.SmoothEnergy.Count
public import GoldbachResearch.SmoothEnergy.PairWeights

public section

namespace GoldbachResearch.SmoothEnergy

open Finset

private theorem bin_close {A : Finset ℕ} {W i : ℕ} (hW : 0 < W) :
    ∀ a ∈ bin A W i, ∀ b ∈ bin A W i, a < b + W := by
  intro a ha b hb
  have ha' : a / W = i := (mem_filter.mp ha).2
  have hb' : b / W = i := (mem_filter.mp hb).2
  have ha'' : a < (i + 1) * W := (Nat.div_lt_iff_lt_mul hW).mp (by omega)
  have hb'' : i * W ≤ b := (Nat.le_div_iff_mul_le hW).mp (by omega)
  rw [Nat.add_mul, one_mul] at ha''
  omega

/-- The finite midpoint-cell reduction, with the original smoothness cutoff
throughout. The sole input on primitive near-pairs is the specified bound
for the actual quotient sum and its possible gcd. -/
theorem energy_le_cells {X H W : ℕ} {s Y D M : ℝ}
    (hX : 0 < X) (hW : 0 < W) (hcover : X < H * W)
    (hs : 0 ≤ s) (hY : 1 ≤ Y) (hD0 : 0 ≤ D) (hM : 0 ≤ M)
    (hp : ∀ n ∈ stock X, ∀ p ∈ n.primeFactors, (p : ℝ) ≤ Y)
    (hD : ∀ k : ℕ, k ≤ 2 * X → (k.divisors.card : ℝ) ≤ D)
    (hb : ∀ g ∈ stock X, ∀ r ∈ Finset.Ioc 0 (2 * X), X ≤ g * r →
      ((nearPairs X W r).card : ℝ) ≤ M * ((min g W : ℕ) : ℝ)^s) :
    (energy X (dyadic X) : ℝ) ≤
      2 * (H : ℝ)^2 * D * M * (2 * (W : ℝ) * Y)^s * (X : ℝ)^s * (mass X s)^3 := by
  let A := dyadic X
  let B := bin A W
  let w (g : ℕ) : ℝ := ((min g W : ℕ) : ℝ)^s
  let Q := (2 * (W : ℝ) * Y)^s * mass X s
  have hA : A ⊆ stock X := dyadic_subset_stock X
  have hB (i : ℕ) : B i ⊆ A := filter_subset _ _
  have hB' (i : ℕ) : B i ⊆ stock X := (hB i).trans hA
  have hw (g : ℕ) (hg : g ∈ stock X) : 0 < w g := by
    have hg' : 0 < g := (mem_stock.mp hg).1.1
    apply Real.rpow_pos_of_pos
    exact_mod_cast (lt_min hg' hW)
  have hQ : 0 ≤ Q :=
    mul_nonneg (Real.rpow_nonneg (by positivity) _) (mass_nonneg X s)
  have hlocal :
      (energy X A : ℝ) ≤ 2 * (H : ℝ)^2 * ∑ i ∈ range H, (energy X (B i) : ℝ) := by
    have hAX : ∀ n ∈ A, n ≤ X := fun n hn => (mem_stock.mp (hA hn)).1.2
    exact_mod_cast energy_le_bins hAX hW hcover
  have henergy :
      (∑ i ∈ range H, (energy X (B i) : ℝ)) ≤ D * M * ∑ i ∈ range H, gcdMass (B i) w := by
    rw [Finset.mul_sum]
    exact sum_le_sum fun i _ => energy_le_near_weighted (hB i) (bin_close hW) hM hw hD hb
  have hgcd :
      (∑ i ∈ range H, gcdMass (B i) w) ≤ Q * ∑ g ∈ stock X,
        ((A.filter (fun n => g ∣ n)).card : ℝ) := by
    unfold gcdMass
    exact sum_bins_gcd_le hA (fun g hg => (hw g hg).le) hQ (fun i _ g hg =>
      multiples_short_le_mass (hB' i) (bin_close hW) (mem_stock.mp hg).1.1 hW hs hY hp)
  have hsum :
      (∑ i ∈ range H, (energy X (B i) : ℝ)) ≤
        D * M * (Q * ((X : ℝ)^s * (mass X s)^2)) := by
    apply henergy.trans
    apply mul_le_mul_of_nonneg_left _ (mul_nonneg hD0 hM)
    exact hgcd.trans (mul_le_mul_of_nonneg_left (sum_multiples_le hX hs hA) hQ)
  calc
    _ ≤ 2 * (H : ℝ)^2 * ∑ i ∈ range H, (energy X (B i) : ℝ) := hlocal
    _ ≤ 2 * (H : ℝ)^2 * (D * M * (Q * ((X : ℝ)^s * (mass X s)^2))) :=
      mul_le_mul_of_nonneg_left hsum (by positivity)
    _ = _ := by dsimp only [Q]; ring

end GoldbachResearch.SmoothEnergy

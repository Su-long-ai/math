module

public import GoldbachResearch.SmoothEnergy.Window
public import Mathlib.Tactic.GCongr

public section

namespace GoldbachResearch.SmoothEnergy

/-- Collect the two window losses and the three smooth-mass factors. -/
theorem window_budget {X : ℕ} {σ s θ ε K : ℝ} (hX : 1 ≤ X) (hσ : 0 ≤ σ)
    (hσ' : σ ≤ 1) (hs : 0 ≤ s) (hs' : s ≤ 1) (hK : 0 < K)
    (hm : mass X s ≤ (X : ℝ)^ε) :
    2 * (window X σ : ℝ)^2 * (X : ℝ)^ε * (K * (X : ℝ)^θ) *
        (2 * (window X (1-σ) : ℝ) * (X : ℝ)^ε)^s * (X : ℝ)^s *
        (mass X s)^3 ≤
      32 * K * (X : ℝ)^(2*σ + ε + θ + (1-σ+ε)*s + s + 3*ε) := by
  have hx : (0 : ℝ) < X := by exact_mod_cast (show 0 < X by omega)
  have hw := window_le hX hσ
  have hw' := window_le hX (sub_nonneg.mpr hσ')
  have hm0 := mass_nonneg X s
  have hb : 2 * (window X (1-σ) : ℝ) * (X : ℝ)^ε ≤
      4 * (X : ℝ)^(1-σ+ε) := by
    rw [Real.rpow_add hx]
    calc
      _ ≤ 2 * (2 * (X : ℝ)^(1-σ)) * (X : ℝ)^ε := by gcongr
      _ = _ := by ring
  have hpower : (2 * (window X (1-σ) : ℝ) * (X : ℝ)^ε)^s ≤
      4 * (X : ℝ)^((1-σ+ε)*s) := calc
    _ ≤ (4 * (X : ℝ)^(1-σ+ε))^s := Real.rpow_le_rpow (by positivity) hb hs
    _ = (4 : ℝ)^s * (X : ℝ)^((1-σ+ε)*s) := by
      rw [Real.mul_rpow (by positivity) (by positivity), Real.rpow_mul hx.le]
    _ ≤ _ := by
      apply mul_le_mul_of_nonneg_right _ (by positivity)
      simpa only [Real.rpow_one] using Real.rpow_le_rpow_of_exponent_le
        (show (1 : ℝ) ≤ 4 by norm_num) hs'
  calc
    _ ≤ 2 * (2 * (X : ℝ)^σ)^2 * (X : ℝ)^ε * (K * (X : ℝ)^θ) *
          (4 * (X : ℝ)^((1-σ+ε)*s)) * (X : ℝ)^s * ((X : ℝ)^ε)^3 := by
      gcongr
    _ = _ := by
      rw [show 2*σ = σ+σ by ring, show 3*ε = ε+ε+ε by ring]
      simp only [Real.rpow_add hx]
      ring

end GoldbachResearch.SmoothEnergy

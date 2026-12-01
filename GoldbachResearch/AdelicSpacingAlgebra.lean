import Mathlib.Tactic.Linarith
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.Ring

namespace GoldbachResearch

section OrderedField

variable {K : Type*} [Field K] [LinearOrder K] [IsStrictOrderedRing K]

/-- The two strict endpoint root balls are disjoint in the spacing argument,
so the combined reciprocal multiplicity gain is at least two. -/
theorem adelic_endpoint_gain_sum (d j₁ j₂ : K)
    (h₁ : 0 < j₁) (h₂ : 0 < j₂) (hdisj : j₁ + j₂ ≤ d) :
    2 ≤ (d - j₁) / j₁ + (d - j₂) / j₂ := by
  have hprod : 4 * (j₁ * j₂) ≤ d * (j₁ + j₂) := calc
    _ ≤ (j₁ + j₂) ^ 2 := by nlinarith only [sq_nonneg (j₁ - j₂)]
    _ = (j₁ + j₂) * (j₁ + j₂) := by ring
    _ ≤ _ := mul_le_mul_of_nonneg_right hdisj (add_nonneg h₁.le h₂.le)
  rw [div_add_div (d - j₁) (d - j₂) (ne_of_gt h₁) (ne_of_gt h₂)]
  apply (le_div_iff₀ (mul_pos h₁ h₂)).2
  nlinarith only [hprod]

/-- The reciprocal source-jet bound exceeds the degree-nine threshold
when the denominator is positive and the exponent lies below 5/4. -/
theorem adelic_source_jet_threshold (ρ : K) (hlo : -1 < ρ) (hhi : ρ < 5 / 4) :
    1 / 18 < 1 / (8 * (1 + ρ)) := by
  have hden : 0 < 8 * (1 + ρ) := by linarith
  apply (lt_div_iff₀ hden).2
  linarith

/-- The actual source-jet argument allows negative input exponents by
clamping to zero before using the reciprocal bound. -/
theorem adelic_source_jet_threshold_clamped (ρ : K) (hhi : ρ < 5 / 4) :
    1 / 18 < 1 / (8 * (1 + max 0 ρ)) := by
  apply adelic_source_jet_threshold
  · have hnonneg : 0 ≤ max 0 ρ := le_max_left _ _
    linarith
  · exact max_lt (by norm_num) hhi

end OrderedField

end GoldbachResearch

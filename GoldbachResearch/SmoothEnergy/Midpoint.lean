module

public import GoldbachResearch.SmoothEnergy.Height
public import GoldbachResearch.SmoothEnergy.Cells
public import GoldbachResearch.SmoothEnergy.Budget
public import GoldbachResearch.SmoothEnergy.Divisor

public section
noncomputable section
namespace GoldbachResearch.SmoothEnergy
open Finset

/-- A weighted large-height midpoint criterion for the exact frozen energy statement.
The uniform row bound is a hypothesis, not an axiom or a claimed estimate. -/
theorem of_midpoint_bound (σ μ θ K : ℝ) (hσ : 0 ≤ σ) (hμ : σ ≤ μ)
    (hμ' : μ ≤ 1) (hθ : 0 ≤ θ) (hK : 0 < K)
    (hmargin : 5*σ/3 + θ < 1/12) (hsmall : (2*μ-1-σ)/3 < θ)
    (hb : ∃ X₁ : ℕ, ∀ X : ℕ, X₁ ≤ X → ∀ r ∈ Ioc 0 (2*X), (X : ℝ)^μ ≤ (r : ℝ) →
        (r : ℝ)^(1/3 : ℝ) * ((nearPairs X (window X (1-σ)) r).card : ℝ) ≤
        K * (X : ℝ)^(1/3+θ)) : FrozenGoal := by
  let ε : ℝ := min ((1/12-5*σ/3-θ)/16) ((θ-(2*μ-1-σ)/3)/8)
  let s : ℝ := 1/3 + ε
  have he : 0 < ε := lt_min (by linarith) (by linarith)
  have he₁ : ε ≤ (1/12-5*σ/3-θ)/16 := min_le_left ..
  have he₂ : ε ≤ (θ-(2*μ-1-σ)/3)/8 := min_le_right ..
  have hs : 1/3 < s := by unfold s; linarith
  have hst : s < 1 := by unfold s; linarith
  have hp : (2*μ-1-σ+ε)*s + ε ≤ θ := by
    have h₁ := mul_le_mul_of_nonneg_right (show 2*μ-1-σ ≤ 1 by linarith) he.le
    have h₂ := mul_le_mul_of_nonneg_right hst.le he.le
    unfold s at h₂ ⊢
    linarith
  have hB : 2*σ + ε + θ + (1-σ+ε)*s + s + 3*ε < (3:ℝ)/4 := by
    have h₁ := mul_nonneg hσ he.le
    have h₂ := mul_le_mul_of_nonneg_right hst.le he.le
    unfold s at h₂ ⊢
    linarith
  obtain ⟨X₁,h₁⟩ := hb
  obtain ⟨X₂,h₂⟩ := mass_subpower s hs hst ε he
  obtain ⟨X₃,h₃⟩ := stock_prime_subpower ε he
  obtain ⟨X₄,h₄⟩ := card_divisors_subpower ε he
  apply of_dyadic_bound _ (32 * (4+2*K)) hB (by positivity)
  refine ⟨max 1 (max X₁ (max X₂ (max X₃ X₄))), ?_⟩
  intro X hX
  have hx : 1 ≤ X := by omega
  have hxp : (1:ℝ) ≤ X := by exact_mod_cast hx
  have hσ' := hμ.trans hμ'
  have hs0 : 0 ≤ s := by linarith
  have hm := h₂ X (by omega)
  have hpr := h₃ X (by omega)
  have hnear := promote_near_bound hx hσ' hμ hs hst.le he.le hK hp hm hpr (h₁ X (by omega))
  have hfinite := energy_le_cells hx (window_pos ..) (window_cover hx σ) hs0
      (Real.one_le_rpow hxp he.le) (show 0 ≤ (X : ℝ)^ε by positivity)
      (show 0 ≤ (4+2*K)*(X : ℝ)^θ by positivity) hpr (h₄ X (by omega)) hnear
  exact hfinite.trans (window_budget hx hσ hσ' hs0 hst.le (by positivity) hm)

/-- An explicit instance: only heights at least X^0.62 remain as analytic input. -/
theorem of_midpoint_620 (K : ℝ) (hK : 0 < K)
    (hb : ∃ X₁ : ℕ, ∀ X : ℕ, X₁ ≤ X → ∀ r ∈ Ioc 0 (2*X),
      (X : ℝ)^(31/50 : ℝ) ≤ (r : ℝ) →
        (r : ℝ)^(1/3 : ℝ) * ((nearPairs X (window X (999/1000)) r).card : ℝ) ≤
        K * (X : ℝ)^(31/75 : ℝ)) : FrozenGoal := by
  apply of_midpoint_bound (1/1000) (31/50) (2/25) K (by norm_num) (by norm_num)
    (by norm_num) (by norm_num) hK (by norm_num) (by norm_num)
  simpa only [show (1:ℝ)/3+2/25=31/75 by norm_num, show (1:ℝ)-1/1000=999/1000 by norm_num] using hb

/-- Failure of the frozen goal would give arbitrarily large, unusually crowded
coprime midpoint rows with a *fixed* power window and height threshold. -/
theorem crowded_midpoint_of_not_goal (h : ¬ FrozenGoal) (K : ℝ) (hK : 0 < K) (N : ℕ) :
    ∃ X : ℕ, N ≤ X ∧ ∃ r ∈ Ioc 0 (2*X), (X : ℝ)^(31/50 : ℝ) ≤ (r : ℝ) ∧
      K * (X : ℝ)^(31/75 : ℝ) <
        (r : ℝ)^(1/3 : ℝ) * ((nearPairs X (window X (999/1000)) r).card : ℝ) := by
  by_contra! h'
  exact h (of_midpoint_620 K hK ⟨N, h'⟩)

end GoldbachResearch.SmoothEnergy

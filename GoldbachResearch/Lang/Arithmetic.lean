module

public import Mathlib

/-! Choose the degree before the family constants, and the box after them. -/

@[expose] public section

namespace GoldbachResearch.Lang

theorem choose_lift_degree (ε : ℝ) (hε : 0 < ε) :
    ∃ d : ℕ, 2 ≤ d ∧ ∀ K : ℕ, ∀ M : ℕ, 1 ≤ M →
      ∃ Q : ℕ, 0 < Q ∧ 2*K ≤ Q ∧ M ≤ Q^d ∧
        (Q : ℝ)^2 ≤ (2*(K : ℝ)+2)^2 * (M : ℝ)^ε := by
  obtain ⟨d, hd⟩ := exists_nat_ge (max (2 : ℝ) (2 / ε))
  have h2d : (2 : ℝ) ≤ (d : ℝ) := (le_max_left _ _).trans hd
  have hdn : 2 ≤ d := by exact_mod_cast h2d
  have hdpos : 0 < (d : ℝ) := by linarith
  have hratio : (2 : ℝ) / (d : ℝ) ≤ ε := by
    apply (div_le_iff₀ hdpos).2
    have h0 : (2 : ℝ) / ε ≤ (d : ℝ) := (le_max_right _ _).trans hd
    simpa only [mul_comm] using (div_le_iff₀ hε).1 h0
  refine ⟨d, hdn, ?_⟩
  intro K M hM
  have hm1 : (1 : ℝ) ≤ (M : ℝ) := by exact_mod_cast hM
  have hm0 : (0 : ℝ) ≤ (M : ℝ) := zero_le_one.trans hm1
  let R : ℝ := (M : ℝ)^((d : ℝ)⁻¹)
  have hR : 1 ≤ R := by
    simpa only [R, Real.one_rpow] using
      (Real.rpow_le_rpow (show (0 : ℝ) ≤ 1 by norm_num) hm1
        (inv_nonneg.mpr hdpos.le))
  let Q : ℕ := Nat.ceil R + 2*K
  have hQsum : (Q : ℝ) = (Nat.ceil R : ℝ) + 2*(K : ℝ) := by
    simp [Q]
  have hRq : R ≤ (Q : ℝ) := by
    rw [hQsum]
    exact (Nat.le_ceil R).trans (le_add_of_nonneg_right (by positivity))
  have hQpos : (0 : ℝ) < (Q : ℝ) := zero_lt_one.trans_le (hR.trans hRq)
  have hQposN : 0 < Q := by exact_mod_cast hQpos
  have hK : 2*K ≤ Q := by dsimp [Q]; omega
  have hpow : R^d = (M : ℝ) := Real.rpow_inv_natCast_pow (n := d) hm0 (by omega)
  have hMqd : M ≤ Q^d := by
    have hreal : (M : ℝ) ≤ (Q : ℝ)^d := by
      rw [← hpow]
      exact pow_le_pow_left₀ (zero_le_one.trans hR) hRq d
    exact_mod_cast hreal
  have hQupper : (Q : ℝ) ≤ (2*(K : ℝ)+2)*R := by
    rw [hQsum]
    have hceil : (Nat.ceil R : ℝ) < R+1 := Nat.ceil_lt_add_one (zero_le_one.trans hR)
    have hmul : 0 ≤ (2*(K : ℝ)+1)*(R-1) :=
      mul_nonneg (by positivity) (sub_nonneg.mpr hR)
    nlinarith
  have hRtwo : R^2 ≤ (M : ℝ)^ε := by
    calc
      R^2 = (M : ℝ)^((d : ℝ)⁻¹ * (2 : ℝ)) := (Real.rpow_mul_natCast hm0 _ 2).symm
      _ ≤ (M : ℝ)^ε := Real.rpow_le_rpow_of_exponent_le hm1 (by
        simpa only [div_eq_mul_inv, mul_comm] using hratio)
  refine ⟨Q, hQposN, hK, hMqd, ?_⟩
  calc
    (Q : ℝ)^2 ≤ ((2*(K : ℝ)+2)*R)^2 := pow_le_pow_left₀ hQpos.le hQupper 2
    _ = (2*(K : ℝ)+2)^2 * R^2 := mul_pow _ _ _
    _ ≤ (2*(K : ℝ)+2)^2 * (M : ℝ)^ε :=
      mul_le_mul_of_nonneg_left hRtwo (by positivity)

end GoldbachResearch.Lang

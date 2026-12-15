import Mathlib

theorem Conjectures.Goldbach.EulerLossUnitDisc :
    ∀ z : ℂ, ‖z‖ < 1 → 1 - z ≠ 0 := by
  intro z hz hzero
  have hz1 : z = 1 := (sub_eq_zero.mp hzero).symm
  rw [hz1, norm_one] at hz
  linarith

import Mathlib

theorem Conjectures.Goldbach.CharacterOrthogonal :
    let E := fun x : ℝ => Complex.exp (((2 * Real.pi * x : ℝ) : ℂ) * Complex.I)
    let c := fun (M j k : ℕ) => E ((j : ℝ) * (k : ℝ) / (M : ℝ))
    ∀ M k, 0 < M →
      Finset.sum (Finset.range M) (fun j => c M j k) =
        if M ∣ k then (M : ℂ) else 0 := by
  dsimp only
  intro M k hM
  have hM_real : (M : ℝ) ≠ 0 := ne_of_gt (Nat.cast_pos.mpr hM)
  let z : ℂ := Complex.exp (2 * (Real.pi : ℂ) * Complex.I * (k : ℂ) / (M : ℂ))
  have hterm : ∀ j : ℕ,
      Complex.exp (((2 * Real.pi * ((j : ℝ) * (k : ℝ) / (M : ℝ)) : ℝ) : ℂ) * Complex.I) =
        z ^ j := by
    intro j
    dsimp only [z]
    rw [← Complex.exp_nat_mul]
    congr 1
    push_cast
    field_simp
    ring
  have hsum :
      Finset.sum (Finset.range M)
          (fun j =>
            Complex.exp (((2 * Real.pi * ((j : ℝ) * (k : ℝ) / (M : ℝ)) : ℝ) : ℂ) * Complex.I)) =
        Finset.sum (Finset.range M) (fun j => z ^ j) := by
    exact Finset.sum_congr rfl (fun j _ => hterm j)
  rw [hsum]
  by_cases hdiv : M ∣ k
  · rw [if_pos hdiv]
    have hz : z = 1 := by
      dsimp only [z]
      have harg :
          2 * (Real.pi : ℂ) * Complex.I * (k : ℂ) / (M : ℂ) =
            2 * Real.pi * Complex.I * k / M := by ring
      rw [harg]
      exact (Complex.exp_two_pi_mul_I_mul_div_eq_one_iff hM.ne').2 hdiv
    rw [hz]
    simp
  · rw [if_neg hdiv]
    have hz_ne : z ≠ 1 := by
      intro hz
      apply hdiv
      dsimp only [z] at hz
      have harg :
          2 * (Real.pi : ℂ) * Complex.I * (k : ℂ) / (M : ℂ) =
            2 * Real.pi * Complex.I * k / M := by ring
      rw [harg] at hz
      exact (Complex.exp_two_pi_mul_I_mul_div_eq_one_iff hM.ne').1 hz
    have hz_pow : z ^ M = 1 := by
      dsimp only [z]
      rw [← Complex.exp_nat_mul]
      have hexp :
          (M : ℂ) * (2 * (Real.pi : ℂ) * Complex.I * (k : ℂ) / (M : ℂ)) =
            ((k : ℤ) : ℂ) * (2 * (Real.pi : ℂ) * Complex.I) := by
        have hM_complex : (M : ℂ) ≠ 0 := by
          exact_mod_cast hM.ne'
        field_simp [hM_complex]
        ring
      rw [hexp, Complex.exp_int_mul_two_pi_mul_I]
    have hgeom :
        (Finset.sum (Finset.range M) (fun j => z ^ j)) * (z - 1) = 0 := by
      rw [geom_sum_mul z M, hz_pow, sub_self]
    exact (mul_eq_zero.mp hgeom).resolve_right (sub_ne_zero.mpr hz_ne)

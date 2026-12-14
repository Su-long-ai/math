module

public import GoldbachResearch.Lang.Octets

/-! Orthogonality for the literal scalar eighth moment. -/

open MeasureTheory
open scoped ComplexConjugate

@[expose] public section

namespace GoldbachResearch.Lang

noncomputable section

private def langOrthoCoeff (k : ℤ) : ℂ :=
  (k : ℂ) * (2 * (Real.pi : ℂ) * Complex.I)

private def langOrthoChar (θ : ℝ) (k : ℤ) : ℂ :=
  Complex.exp (langOrthoCoeff k * (θ : ℂ))

private theorem langOrtho_add (θ : ℝ) (r s : ℤ) :
    langOrthoChar θ (r + s) = langOrthoChar θ r * langOrthoChar θ s := by
  unfold langOrthoChar langOrthoCoeff
  rw [← Complex.exp_add, Int.cast_add]
  apply congrArg Complex.exp
  ring

private theorem langOrtho_conj (θ : ℝ) (k : ℤ) :
    conj (langOrthoChar θ k) = langOrthoChar θ (-k) := by
  unfold langOrthoChar langOrthoCoeff
  rw [← Complex.exp_conj]
  apply congrArg Complex.exp
  simp only [map_mul, map_intCast, Complex.conj_ofNat, Complex.conj_ofReal,
    Complex.conj_I, Int.cast_neg]
  ring

private theorem langOrtho_sum {α : Type*} (s : Finset α) (k : α → ℤ) (θ : ℝ) :
    langOrthoChar θ (∑ x ∈ s, k x) = ∏ x ∈ s, langOrthoChar θ (k x) := by
  classical
  induction s using Finset.induction_on with
  | empty => simp [langOrthoChar, langOrthoCoeff]
  | @insert a s ha ih =>
      rw [Finset.sum_insert ha, Finset.prod_insert ha, langOrtho_add, ih]

private theorem langOrtho_fourth (A : Finset ℕ) (f : ℕ → ℤ) (θ : ℝ) :
    (∑ x ∈ A, langOrthoChar θ (f x)) ^ 4 =
      ∑ q ∈ quads A, langOrthoChar θ (level f q) := by
  classical
  rw [Finset.sum_pow']
  refine Finset.sum_congr rfl ?_
  intro q _
  exact (langOrtho_sum Finset.univ (fun i : Fin 4 => f (q i)) θ).symm

private theorem langOrtho_norm (z : ℂ) :
    ((‖z‖ ^ 8 : ℝ) : ℂ) = z ^ 4 * (conj z) ^ 4 := by
  calc
    _ = ((‖z‖ : ℂ) ^ 8) := Complex.ofReal_pow _ _
    _ = (((‖z‖ : ℂ) ^ 2) ^ 4) := by ring
    _ = (z * conj z) ^ 4 := by rw [Complex.mul_conj']
    _ = _ := mul_pow _ _ _

private theorem langOrtho_expand (A : Finset ℕ) (f : ℕ → ℤ) (θ : ℝ) :
    ((‖∑ x ∈ A, langOrthoChar θ (f x)‖ ^ 8 : ℝ) : ℂ) =
      ∑ z ∈ quads A ×ˢ quads A, langOrthoChar θ (level f z.1 - level f z.2) := by
  classical
  let F : ℂ := ∑ x ∈ A, langOrthoChar θ (f x)
  have hf : F ^ 4 = ∑ q ∈ quads A, langOrthoChar θ (level f q) :=
    langOrtho_fourth A f θ
  change ((‖F‖ ^ 8 : ℝ) : ℂ) = _
  calc
    _ = F ^ 4 * conj (F ^ 4) := by
      rw [langOrtho_norm, map_pow]
    _ = _ := by
      simp only [hf, map_sum]
      rw [Finset.sum_mul_sum, Finset.sum_product]
      refine Finset.sum_congr rfl ?_
      intro x _
      refine Finset.sum_congr rfl ?_
      intro y _
      rw [langOrtho_conj, ← langOrtho_add, sub_eq_add_neg]

private theorem langOrtho_continuous (k : ℤ) :
    Continuous (fun θ : ℝ => langOrthoChar θ k) := by
  unfold langOrthoChar
  exact Complex.continuous_exp.comp (continuous_const.mul Complex.continuous_ofReal)

private theorem langOrtho_integral (k : ℤ) :
    (∫ θ in (0 : ℝ)..1, langOrthoChar θ k) = if k = 0 then 1 else 0 := by
  by_cases hk : k = 0
  · subst k
    simp [langOrthoChar, langOrthoCoeff]
  · have hkc : (k : ℂ) ≠ 0 := by exact_mod_cast hk
    have hp : (Real.pi : ℂ) ≠ 0 := by exact_mod_cast (ne_of_gt Real.pi_pos)
    have hc : langOrthoCoeff k ≠ 0 :=
      mul_ne_zero hkc (mul_ne_zero (mul_ne_zero (by norm_num) hp) Complex.I_ne_zero)
    have htop : Complex.exp (langOrthoCoeff k) = 1 :=
      Complex.exp_int_mul_two_pi_mul_I k
    simp only [langOrthoChar, ite_eq_right hk]
    rw [integral_exp_mul_complex hc]
    simp [htop]

private theorem langOrtho_moment_char (A : Finset ℕ) (f : ℕ → ℤ) :
    (∫ θ in (0 : ℝ)..1, ‖∑ x ∈ A, langOrthoChar θ (f x)‖ ^ 8) =
      ((((quads A ×ˢ quads A).filter fun z => level f z.1 = level f z.2).card : ℕ) : ℝ) := by
  classical
  have hc :
      ((∫ θ in (0 : ℝ)..1, ‖∑ x ∈ A, langOrthoChar θ (f x)‖ ^ 8 : ℝ) : ℂ) =
        ((((quads A ×ˢ quads A).filter fun z => level f z.1 = level f z.2).card : ℕ) : ℂ) := by
    rw [← intervalIntegral.integral_ofReal]
    simp_rw [langOrtho_expand]
    calc
      _ = ∑ z ∈ quads A ×ˢ quads A,
          ∫ θ in (0 : ℝ)..1, langOrthoChar θ (level f z.1 - level f z.2) := by
        apply intervalIntegral.integral_finsetSum
        intro z _
        exact (langOrtho_continuous _).intervalIntegrable _ _
      _ = _ := by
        simp_rw [langOrtho_integral, sub_eq_zero]
        calc
          _ = ∑ z ∈ (quads A ×ˢ quads A).filter (fun z => level f z.1 = level f z.2),
              (1 : ℂ) := by rw [Finset.sum_filter]
          _ = _ := by simp
  simpa only [Complex.ofReal_re, Complex.natCast_re] using congrArg Complex.re hc

/-- The actual real eighth moment counts exactly the original scalar octets. -/
theorem integral_eighth_eq_card_octets (A : Finset ℕ) (f : ℕ → ℤ) :
    (∫ θ in (0 : ℝ)..1,
      ‖∑ x ∈ A, Complex.exp (2 * (Real.pi : ℂ) * Complex.I * (θ : ℂ) * (f x : ℂ))‖ ^ 8) =
      ((((quads A ×ˢ quads A).filter fun z => level f z.1 = level f z.2).card : ℕ) : ℝ) := by
  have hphase (θ : ℝ) (k : ℤ) :
      Complex.exp (2 * (Real.pi : ℂ) * Complex.I * (θ : ℂ) * (k : ℂ)) =
        langOrthoChar θ k := by
    unfold langOrthoChar langOrthoCoeff
    apply congrArg Complex.exp
    ring
  simp_rw [hphase]
  exact langOrtho_moment_char A f

end

end GoldbachResearch.Lang

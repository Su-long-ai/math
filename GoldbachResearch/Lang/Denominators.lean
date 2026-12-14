module

public import Mathlib

/-! Pass from an affine rational open to one integral principal open. -/

@[expose] public section

namespace GoldbachResearch.Lang

/-- Clear all rational coefficients before restricting to integral points. -/
theorem exists_int_poly_nonzero_eval {σ : Type*}
    (p : MvPolynomial σ ℚ) (hp : p ≠ 0) :
    ∃ g : MvPolynomial σ ℤ, g ≠ 0 ∧ ∀ z : σ → ℤ,
      MvPolynomial.eval z g ≠ 0 →
      MvPolynomial.eval (fun i => (z i : ℚ)) p ≠ 0 := by
  classical
  obtain ⟨b, hb⟩ := IsLocalization.exist_integer_multiples_of_finset
    (nonZeroDivisors ℤ) p.coeffs
  let a : ℚ := algebraMap ℤ ℚ (b : ℤ)
  have hb0 : (b : ℤ) ≠ 0 := mem_nonZeroDivisors_iff_ne_zero.mp b.property
  have ha : a ≠ 0 := by
    intro hz
    apply hb0
    apply IsFractionRing.injective ℤ ℚ
    simpa [a] using hz
  have hC : MvPolynomial.C a * p ∈
      Set.range (MvPolynomial.map (σ := σ) (algebraMap ℤ ℚ)) := by
    apply MvPolynomial.mem_range_map_iff_coeffs_subset.mpr
    intro c hc
    obtain ⟨e, _, rfl⟩ := MvPolynomial.mem_coeffs_iff.mp
      (show c ∈ (MvPolynomial.C a * p).coeffs from hc)
    rw [MvPolynomial.coeff_C_mul]
    by_cases h : p.coeff e = 0
    · rw [h, mul_zero]
      exact ⟨0, map_zero _⟩
    · obtain ⟨n, hn⟩ := hb (p.coeff e) (MvPolynomial.coeff_mem_coeffs e h)
      exact ⟨n, by simpa [a, Algebra.smul_def] using hn⟩
  obtain ⟨g, hg⟩ := hC
  have hg0 : g ≠ 0 := by
    intro hz
    have hzero : MvPolynomial.C a * p = 0 := by simpa [hz] using hg.symm
    exact (mul_ne_zero (MvPolynomial.C_ne_zero.mpr ha) hp) hzero
  refine ⟨g, hg0, ?_⟩
  intro z hz hpz
  have harg : (algebraMap ℤ ℚ) ∘ z = (fun i => (z i : ℚ)) := by
    funext i
    rfl
  have hzeroQ : algebraMap ℤ ℚ (MvPolynomial.eval z g) = 0 := by
    rw [MvPolynomial.eval₂_comp, MvPolynomial.eval₂_eq_eval_map, hg, harg,
      map_mul, hpz, mul_zero]
  apply hz
  apply IsFractionRing.injective ℤ ℚ
  simpa using hzeroQ

theorem principal_inside_rational_open {σ : Type*}
    (I : Ideal (MvPolynomial σ ℚ)) (hI : I ≠ ⊥) :
    ∃ g : MvPolynomial σ ℤ, g ≠ 0 ∧ ∀ z : σ → ℤ,
      MvPolynomial.eval z g ≠ 0 → (fun i => (z i : ℚ)) ∉ MvPolynomial.zeroLocus ℚ I := by
  obtain ⟨p, hp, hp0⟩ : ∃ p ∈ I, p ≠ 0 := by
    by_contra! hn
    apply hI
    apply le_antisymm _ bot_le
    intro p hp
    exact Ideal.mem_bot.mpr (hn p hp)
  obtain ⟨g, hg, h⟩ := exists_int_poly_nonzero_eval p hp0
  refine ⟨g, hg, ?_⟩
  intro z hz hc
  apply h z hz
  simpa using (MvPolynomial.mem_zeroLocus_iff.mp hc p hp)

#print axioms principal_inside_rational_open

end GoldbachResearch.Lang

module

public import GoldbachResearch.Lang.Rank

/-! The infinity test for actual formal partial derivatives of the leading form. -/

@[expose] public section

namespace GoldbachResearch.Lang

open MvPolynomial

noncomputable section

variable {K : Type*} [Field K] [CharZero K] {D : ℕ}

def readingPoly (K : Type*) [Field K] (d D : ℕ) (i : Fin 3) : MvPolynomial (Fin D) K :=
  ∑ j : Fin D, C (fermatColumn K (j.val+1) i) * X j ^ d

def leadingPoly (K : Type*) [Field K] (d D : ℕ) : MvPolynomial (Fin D) K :=
  ∑ i : Fin 3, (readingPoly K d D i)^3

omit [CharZero K] in
theorem eval_readingPoly (d : ℕ) (u : Fin D → K) (i : Fin 3) :
    eval u (readingPoly K d D i) =
      ∑ j : Fin D, (u j)^d * fermatColumn K (j.val+1) i := by
  simp only [readingPoly, map_sum, map_mul, map_pow, eval_X, eval_C]
  apply Finset.sum_congr rfl
  intro j _
  exact mul_comm _ _

theorem eval_partial_reading (d : ℕ) (u : Fin D → K) (j : Fin D) (i : Fin 3) :
    eval u (pderiv j (readingPoly K d D i)) =
      (d : K) * (u j)^(d-1) * fermatColumn K (j.val+1) i := by
  rw [readingPoly, map_sum, Finset.sum_eq_single j]
  · simp only [pderiv_C_mul, pderiv_pow, pderiv_X_self, mul_one, map_mul,
      eval_C, map_natCast, map_pow, eval_X]
    ring
  · intro k _ hkj
    rw [pderiv_C_mul, pderiv_pow, pderiv_X_of_ne hkj, mul_zero, mul_zero]
  · simp

theorem eval_partial_leading (d : ℕ) (u : Fin D → K) (j : Fin D) :
    eval u (pderiv j (leadingPoly K d D)) =
      3 * ((d : K) * (u j)^(d-1) *
        (∑ i : Fin 3, (eval u (readingPoly K d D i))^2 * fermatColumn K (j.val+1) i)) := by
  simp only [leadingPoly, map_sum, pderiv_pow, map_mul, map_natCast, map_pow,
    eval_partial_reading, Finset.mul_sum]
  apply Finset.sum_congr rfl
  intro i _
  norm_num
  ring

/-- In the hyperplane at infinity the gradient of the leading form is zero
if and only if all three readings vanish. -/
theorem leading_partials_zero_iff (d : ℕ) (hd : 2 ≤ d) (u : Fin D → K) :
    (∀ j : Fin D, eval u (pderiv j (leadingPoly K d D)) = 0) ↔
      ∀ i : Fin 3, eval u (readingPoly K d D i) = 0 := by
  constructor
  · intro h
    have he := singular_readings_zero d hd u (fun i => eval u (readingPoly K d D i))
      (eval_readingPoly d u) (by
        intro j
        have hj := h j
        rw [eval_partial_leading] at hj
        exact (mul_eq_zero.mp hj).resolve_left (by norm_num))
    intro i
    exact congrFun he i
  · intro h j
    simp [eval_partial_leading, h]

/-- Delete a nonzero projective coordinate. The actual partials of the
three reading polynomials in the remaining coordinates have full row rank. -/
theorem reading_chart_rank (d : ℕ) (hd : 2 ≤ d)
    (u : Fin D → K) (i₀ : Fin D) (hi₀ : u i₀ ≠ 0)
    (H : ∀ i : Fin 3, eval u (readingPoly K d D i) = 0)
    (w : Fin 3 → K)
    (hw : ∀ j : Fin D, j ≠ i₀ →
      (∑ i : Fin 3, w i * eval u (pderiv j (readingPoly K d D i))) = 0) :
    w = 0 := by
  apply pivot_chart_full_rank d hd u i₀ hi₀ _ w
  · intro j hj
    rw [Finset.mul_sum]
    refine Eq.trans ?_ (hw j hj)
    apply Finset.sum_congr rfl
    intro i _
    rw [eval_partial_reading]
    ring
  · intro i
    rw [← eval_readingPoly]
    exact H i

#print axioms leading_partials_zero_iff
#print axioms reading_chart_rank

end

end GoldbachResearch.Lang

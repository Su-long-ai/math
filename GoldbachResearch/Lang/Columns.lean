module

public import Mathlib

/-! The actual integral sum-of-powers lift and its uniform translate bound. -/

@[expose] public section

namespace GoldbachResearch.Lang

noncomputable section

def L (d D : ℕ) (C : Fin 3 → Fin D → ℤ) (u : Fin D → ℤ) (i : Fin 3) : ℤ :=
  ∑ h : Fin D, C i h * (u h)^d

def Lp (d D : ℕ) (C : Fin 3 → Fin D → ℤ) (i : Fin 3) : MvPolynomial (Fin D) ℤ :=
  ∑ h : Fin D, MvPolynomial.C (C i h) * (MvPolynomial.X h)^d

@[simp] theorem eval_Lp (d D : ℕ) (C : Fin 3 → Fin D → ℤ)
    (u : Fin D → ℤ) (i : Fin 3) :
    MvPolynomial.eval u (Lp d D C i) = L d D C u i := by
  simp only [Lp, L, map_sum, map_mul, map_pow, MvPolynomial.eval_C, MvPolynomial.eval_X]

theorem bounded_L_translates (d D : ℕ) (C : Fin 3 → Fin D → ℤ) :
    ∃ K : ℕ, ∀ (Q : ℕ), 0 < Q →
      ∀ (x : Fin 3 → ℕ), (∀ i, x i ≤ Q^d) →
      ∀ (u : Fin D → ℤ), (∀ h, 1 ≤ u h ∧ u h ≤ (Q : ℤ)) →
      ∀ i, |(x i : ℤ) - L d D C u i| ≤ ((K * Q^d : ℕ) : ℤ) := by
  let s : Fin 3 → ℕ := fun i => ∑ h : Fin D, (C i h).natAbs
  refine ⟨1 + ∑ j : Fin 3, s j, ?_⟩
  intro Q _ x hx u hu i
  have hs : s i ≤ ∑ j : Fin 3, s j :=
    Finset.single_le_sum (fun j _ => Nat.zero_le (s j)) (Finset.mem_univ i)
  have hsz : (s i : ℤ) ≤ ((∑ j : Fin 3, s j : ℕ) : ℤ) := by exact_mod_cast hs
  have hpow (h : Fin D) : |u h|^d ≤ ((Q^d : ℕ) : ℤ) := by
    have hu₀ : 0 ≤ u h := le_trans (by norm_num) (hu h).1
    rw [abs_of_nonneg hu₀, Nat.cast_pow]
    exact pow_le_pow_left₀ hu₀ (hu h).2 d
  have hx' : |(x i : ℤ)| ≤ ((Q^d : ℕ) : ℤ) := by
    rw [abs_of_nonneg (Int.natCast_nonneg _)]
    exact_mod_cast hx i
  have hL : |L d D C u i| ≤ (s i : ℤ) * ((Q^d : ℕ) : ℤ) := by
    calc
      |L d D C u i| ≤ ∑ h : Fin D, |C i h * (u h)^d| := by
        exact Finset.abs_sum_le_sum_abs (fun h : Fin D => C i h * (u h)^d) Finset.univ
      _ ≤ ∑ h : Fin D, ((C i h).natAbs : ℤ) * ((Q^d : ℕ) : ℤ) := by
        apply Finset.sum_le_sum
        intro h _
        rw [abs_mul, abs_pow, Int.natCast_natAbs]
        exact mul_le_mul_of_nonneg_left (hpow h) (abs_nonneg _)
      _ = _ := by simp only [s, Nat.cast_sum, Finset.sum_mul]
  calc
    |(x i : ℤ) - L d D C u i| ≤ |(x i : ℤ)| + |L d D C u i| := by
      simpa only [sub_eq_add_neg, abs_neg] using
        (abs_add_le (x i : ℤ) (-L d D C u i))
    _ ≤ ((Q^d : ℕ) : ℤ) + (s i : ℤ) * ((Q^d : ℕ) : ℤ) := add_le_add hx' hL
    _ ≤ ((Q^d : ℕ) : ℤ) + ((∑ j : Fin 3, s j : ℕ) : ℤ) * ((Q^d : ℕ) : ℤ) :=
      add_le_add le_rfl (mul_le_mul_of_nonneg_right hsz (Int.natCast_nonneg _))
    _ = _ := by simp only [Nat.cast_mul, Nat.cast_add, add_mul, one_mul]

end

end GoldbachResearch.Lang

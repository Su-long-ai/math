module

public import Mathlib

/-!
The columns may be chosen as (1,h,h²), with no prime condition. All
parameter inequalities are used on integers, never on the geometric field.
-/

@[expose] public section

namespace GoldbachResearch.Lang

def fermatColumn (K : Type*) [CommRing K] (h : ℕ) : Fin 3 → K :=
  ![1, (h : K), (h : K)^2]

theorem fermatColumns_orthogonal_zero
    {K : Type*} [CommRing K] [IsDomain K] [CharZero K]
    (h k l : ℕ) (hhk : h ≠ k) (hhl : h ≠ l) (hkl : k ≠ l)
    (w : Fin 3 → K)
    (Hh : (∑ i : Fin 3, w i * fermatColumn K h i) = 0)
    (Hk : (∑ i : Fin 3, w i * fermatColumn K k i) = 0)
    (Hl : (∑ i : Fin 3, w i * fermatColumn K l i) = 0) :
    w = 0 := by
  have hsep {a b : ℕ} (hab : a ≠ b) : (b : K) - (a : K) ≠ 0 :=
    sub_ne_zero.mpr (fun e => hab (Nat.cast_inj.mp e.symm))
  simp [fermatColumn, Fin.sum_univ_three] at Hh Hk Hl
  have H₁ : ((k : K) - (h : K)) * (w 1 + ((h : K) + (k : K)) * w 2) = 0 := by
    linear_combination Hk - Hh
  have H₂ : ((l : K) - (h : K)) * (w 1 + ((h : K) + (l : K)) * w 2) = 0 := by
    linear_combination Hl - Hh
  have E₁ := (mul_eq_zero.mp H₁).resolve_left (hsep hhk)
  have E₂ := (mul_eq_zero.mp H₂).resolve_left (hsep hhl)
  have H₃ : ((l : K) - (k : K)) * w 2 = 0 := by
    linear_combination E₂ - E₁
  have Hw₂ : w 2 = 0 := (mul_eq_zero.mp H₃).resolve_left (hsep hkl)
  have Hw₁ : w 1 = 0 := by simpa [Hw₂] using E₁
  have Hw₀ : w 0 = 0 := by simpa [Hw₁, Hw₂] using Hh
  funext i
  fin_cases i <;> simp [Hw₀, Hw₁, Hw₂]

theorem fermatColumn_not_fermat
    {K : Type*} [CommRing K] [CharZero K] (h : ℕ) :
    (∑ i : Fin 3, (fermatColumn K h i)^3) ≠ 0 := by
  have hn : (1 + h^3 + (h^2)^3 : ℕ) ≠ 0 := by omega
  have he : (∑ i : Fin 3, (fermatColumn K h i)^3) =
      ((1 + h^3 + (h^2)^3 : ℕ) : K) := by
    simp [fermatColumn, Fin.sum_univ_three]
  rw [he]
  exact Nat.cast_ne_zero.mpr hn

theorem fermatColumn_pair_plane {K : Type*} [CommRing K]
    (h k : ℕ) (r s : K) :
    let z : Fin 3 → K := fun i => r * fermatColumn K h i + s * fermatColumn K k i
    z 2 = -((h : K) * (k : K)) * z 0 + ((h : K) + (k : K)) * z 1 := by
  dsimp [fermatColumn]
  ring

/-- Eliminate x,y without assuming an ordering on the coefficient ring. -/
theorem mixed_two_column_discriminant_identity {R : Type*} [CommRing R]
    (u v x y z : R) (hz : z = u * x + v * y)
    (hx : x^2 + u * z^2 = 0) (hy : y^2 + v * z^2 = 0) :
    (1 + u^3 + v^3)^2 * z^4 = 4 * u^3 * v^3 * z^4 := by
  have hxs : x^2 = -(u * z^2) := by linear_combination hx
  have hys : y^2 = -(v * z^2) := by linear_combination hy
  have hlin : (1 + u^3 + v^3) * z^2 = 2 * u * v * x * y := by
    calc
      (1 + u^3 + v^3) * z^2 = z^2 + (u^3 + v^3) * z^2 := by ring
      _ = (u * x + v * y)^2 + (u^3 + v^3) * z^2 :=
        congrArg (fun t : R => t^2 + (u^3 + v^3) * z^2) hz
      _ = 2 * u * v * x * y := by linear_combination (u^2) * hx + (v^2) * hy
  calc
    (1 + u^3 + v^3)^2 * z^4 = ((1 + u^3 + v^3) * z^2)^2 := by ring
    _ = (2 * u * v * x * y)^2 := by rw [hlin]
    _ = 4 * u^2 * v^2 * (x^2 * y^2) := by ring
    _ = 4 * u^2 * v^2 * ((-(u * z^2)) * (-(v * z^2))) := by rw [hxs, hys]
    _ = 4 * u^3 * v^3 * z^4 := by ring

def mixedTwoColumnDiscriminant (h k : ℤ) : ℤ :=
  (1 + (-(h*k))^3 + (h+k)^3)^2 - 4 * (-(h*k))^3 * (h+k)^3

theorem mixed_two_column_discriminant_pos {h k : ℤ} (hh : 0 < h) (hk : 0 < k) :
    0 < mixedTwoColumnDiscriminant h k := by
  have hneg : 4 * (-(h*k))^3 * (h+k)^3 < 0 := by
    rw [show (-(h*k))^3 = -((h*k)^3) by ring]
    exact mul_neg_of_neg_of_pos
      (mul_neg_of_pos_of_neg (by norm_num) (neg_lt_zero.mpr (pow_pos (mul_pos hh hk) 3)))
      (pow_pos (add_pos hh hk) 3)
  unfold mixedTwoColumnDiscriminant
  exact sub_pos.mpr (hneg.trans_le (sq_nonneg _))

/-- The mixed two-column section has no singular projective point. -/
theorem mixed_two_column_transverse {K : Type*} [Field K] [CharZero K]
    {h k : ℤ} (hh : 0 < h) (hk : 0 < k) {x y z : K}
    (hz : z = ((-(h*k) : ℤ) : K) * x + ((h+k : ℤ) : K) * y)
    (hx : x^2 + ((-(h*k) : ℤ) : K) * z^2 = 0)
    (hy : y^2 + ((h+k : ℤ) : K) * z^2 = 0) :
    x = 0 ∧ y = 0 ∧ z = 0 := by
  let u : K := ((-(h*k) : ℤ) : K)
  let v : K := ((h+k : ℤ) : K)
  have hDint : mixedTwoColumnDiscriminant h k ≠ 0 :=
    ne_of_gt (mixed_two_column_discriminant_pos hh hk)
  have hDcast : (mixedTwoColumnDiscriminant h k : K) ≠ 0 := by
    exact_mod_cast hDint
  have hD : (1 + u^3 + v^3)^2 - 4 * u^3 * v^3 ≠ 0 := by
    unfold mixedTwoColumnDiscriminant at hDcast
    push_cast at hDcast
    simpa [u, v] using hDcast
  have he := mixed_two_column_discriminant_identity u v x y z hz hx hy
  have hprod : ((1 + u^3 + v^3)^2 - 4 * u^3 * v^3) * z^4 = 0 := by
    rw [sub_mul, he, sub_self]
  have hz0 : z = 0 := eq_zero_of_pow_eq_zero ((mul_eq_zero.mp hprod).resolve_left hD)
  have hx0 : x^2 = 0 := by simpa [hz0] using hx
  have hy0 : y^2 = 0 := by simpa [hz0] using hy
  exact ⟨eq_zero_of_pow_eq_zero hx0, eq_zero_of_pow_eq_zero hy0, hz0⟩

/-- Translate the two actual directional derivative equations to the plane test. -/
theorem fermatColumn_pair_vanish {K : Type*} [Field K] [CharZero K]
    (h k : ℕ) (hh : 0 < h) (hk : 0 < k) (hne : h ≠ k) (r s : K) :
    let z : Fin 3 → K := fun i => r * fermatColumn K h i + s * fermatColumn K k i
    (∑ i : Fin 3, z i ^ 2 * fermatColumn K h i) = 0 →
    (∑ i : Fin 3, z i ^ 2 * fermatColumn K k i) = 0 → z = 0 := by
  intro z Hh Hk
  have hplane : z 2 = -((h : K) * (k : K)) * z 0 + ((h : K) + (k : K)) * z 1 :=
    fermatColumn_pair_plane h k r s
  have h₁ : z 0 ^ 2 + z 1 ^ 2 * (h : K) + z 2 ^ 2 * (h : K)^2 = 0 := by
    simpa [fermatColumn, Fin.sum_univ_three] using Hh
  have h₂ : z 0 ^ 2 + z 1 ^ 2 * (k : K) + z 2 ^ 2 * (k : K)^2 = 0 := by
    simpa [fermatColumn, Fin.sum_univ_three] using Hk
  have hsep : (h : K) - (k : K) ≠ 0 := sub_ne_zero.mpr (fun he => hne (Nat.cast_inj.mp he))
  have hprod : ((h : K) - (k : K)) * (z 1^2 + ((h : K) + (k : K)) * z 2^2) = 0 := by
    linear_combination h₁ - h₂
  have hy := (mul_eq_zero.mp hprod).resolve_left hsep
  have hx : z 0^2 + -((h : K) * (k : K)) * z 2^2 = 0 := by
    linear_combination h₁ - (h : K) * hy
  have hzero : z 0 = 0 ∧ z 1 = 0 ∧ z 2 = 0 := by
    apply mixed_two_column_transverse (h := (h : ℤ)) (k := (k : ℤ))
      (by exact_mod_cast hh) (by exact_mod_cast hk)
    · simpa using hplane
    · simpa using hx
    · simpa using hy
  funext i
  fin_cases i
  · exact hzero.1
  · exact hzero.2.1
  · exact hzero.2.2

end GoldbachResearch.Lang
